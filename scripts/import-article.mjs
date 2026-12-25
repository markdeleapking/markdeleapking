#!/usr/bin/env node
// Puts an approved article on the site: node scripts/import-article.mjs FILE [options]
// FILE is either a JobPilot website export (article-export-1) or a draft from content/drafts/ (site-article-1, no approval).
//   JobPilot export: --tag "AI" --topics ai,delivery [--published YYYY-MM-DD] [--kind case --kicker "..."] [--takeaway "..."]
//   Draft:           --approved YYYY-MM-DD --revision N [--published YYYY-MM-DD]
// It writes content/approved-writing/SLUG.json. Nothing goes live until the site is built and shipped.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FORMAT, checkArticle, parseApproved, siteHash } from '../src/approved-writing.mjs';

const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*|__|`/g, '').trim();

/** Turns an article body (## headings, ### subheadings, lists, tables, paragraphs) into sections of typed blocks. */
export function toSections(body) {
  const sections = [];
  let para = [];
  const cur = () => { if (!sections.length) sections.push({ h: 'Introduction', blocks: [] }); return sections.at(-1).blocks; };
  const flush = () => { if (para.length) cur().push({ p: plain(para.join(' ')) }); para = []; };
  const add = (type, v) => { flush(); const b = cur(); const last = b.at(-1); if (last?.[type] && add.open) last[type].push(v); else b.push({ [type]: [v] }); add.open = true; };
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map(plain);
  const lines = String(body).replace(/\r/g, '').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    let m;
    if (!l) { flush(); add.open = false; continue; }
    if ((m = l.match(/^#\s+/))) { flush(); continue; }
    if ((m = l.match(/^##\s+(.+)$/))) { flush(); add.open = false; sections.push({ h: plain(m[1]), blocks: [] }); continue; }
    if ((m = l.match(/^#{3,}\s+(.+)$/))) { flush(); add.open = false; cur().push({ h3: plain(m[1]) }); continue; }
    if ((m = l.match(/^[-*]\s+(.+)$/))) { add('ul', plain(m[1])); continue; }
    if ((m = l.match(/^\d+[.)]\s+(.+)$/))) { add('ol', plain(m[1])); continue; }
    if (l.startsWith('|') && /^\|?[\s:|-]+\|?$/.test(lines[i + 1] || '') && lines[i + 1].includes('-')) {
      flush(); add.open = false;
      const head = cells(l); const rows = []; i += 2;
      for (; i < lines.length && lines[i].trim().startsWith('|'); i++) rows.push(cells(lines[i]));
      i--;
      cur().push({ table: { caption: sections.at(-1).h, head, rows } });
      continue;
    }
    add.open = false; para.push(l);
  }
  flush();
  return sections.filter((s) => s.blocks.length);
}

/** A JobPilot export plus the site's own fields, as an unapproved site article. */
export function fromExport(x, o) {
  if (x.format !== 'article-export-1') throw new Error('not a JobPilot website export');
  if (!x.approvedAt || !x.revision || !/^[a-f0-9]{64}$/.test(x.contentHash || '')) throw new Error('the export carries no approval');
  let sections = toSections(x.body);
  const t = sections.find((s) => /^(key )?takeaways$/i.test(s.h));
  if (t) sections = sections.filter((s) => s !== t);
  const takeaways = o.takeaways?.length ? o.takeaways : t?.blocks.flatMap((b) => b.ul || b.ol || []) || [];
  const seo = String(x.seoTitle || '').replace(/\s*\|\s*Mark DeLeap King\s*$/, '').trim(); // the page adds the site name
  return {
    format: FORMAT, kind: o.kind || 'essay', slug: o.slug || x.slug, title: x.title, ...(seo && seo.length <= 43 ? { seoTitle: seo } : {}), description: x.seoDescription || x.summary,
    published: o.published, tag: o.tag, topics: o.topics, ...(o.kicker ? { kicker: o.kicker } : {}), summary: x.summary, takeaways, sections,
    ...(x.sources?.length ? { references: x.sources.map((s) => ({ title: s.label, url: s.url, publisher: new URL(s.url).hostname.replace(/^www\./, '') })) } : {}),
  };
}

export function approve(article, approval) {
  const a = { ...article };
  delete a.approval;
  checkArticle(a, a.slug || 'article');
  a.approval = { ...approval, siteHash: siteHash(a) };
  return parseApproved(JSON.stringify(a), a.slug);
}

function main(argv) {
  const file = argv[0];
  const o = {}; const takeaways = [];
  for (let i = 1; i < argv.length; i += 2) {
    const k = argv[i].replace(/^--/, '');
    if (!['tag', 'topics', 'published', 'kind', 'kicker', 'takeaway', 'slug', 'approved', 'revision'].includes(k) || argv[i + 1] == null) throw new Error(`unknown or empty option ${argv[i]}`);
    if (k === 'takeaway') takeaways.push(argv[i + 1]); else o[k] = argv[i + 1];
  }
  if (!file) throw new Error('usage: node scripts/import-article.mjs FILE [options]');
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
  const x = JSON.parse(readFileSync(file, 'utf8'));
  let article; let approval;
  if (x.format === 'article-export-1') {
    article = fromExport(x, { ...o, topics: (o.topics || '').split(',').filter(Boolean), takeaways, published: o.published || today });
    approval = { revision: x.revision, approvedAt: x.approvedAt, contentHash: x.contentHash };
  } else {
    const { questions, status, ...draft } = x;
    if (questions?.length) throw new Error(`${questions.length} questions are still open. Answer them, update the text and remove them first.`);
    if (!o.approved || !o.revision) throw new Error('a draft needs --approved DATE and --revision N');
    article = { ...draft, published: o.published || draft.published || today };
    approval = { revision: Number(o.revision), approvedAt: o.approved };
  }
  const out = fileURLToPath(new URL(`../content/approved-writing/${article.slug}.json`, import.meta.url));
  if (existsSync(out)) {
    const old = JSON.parse(readFileSync(out, 'utf8'));
    if (old.approval.revision >= approval.revision) throw new Error(`revision ${old.approval.revision} is already on the site`);
    article.published = old.published;
    article.modified = o.published || today;
  }
  const done = approve(article, approval);
  writeFileSync(out, `${JSON.stringify(done, null, 1)}\n`);
  console.log(`wrote content/approved-writing/${done.slug}.json (${done.kind}, revision ${approval.revision}). Next: node scripts/og.mjs ${done.kind}-${done.slug}, then build, check and ship.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(1); }
}
