// Approved articles: data-only JSON in content/approved-writing/. Drafts live in content/drafts/ and the build never reads them.
// Each file carries the approval it was published under. Any later edit changes siteHash and stops the build until it is approved again.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const FORMAT = 'site-article-1';
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FIELDS = ['format', 'kind', 'slug', 'title', 'seoTitle', 'description', 'published', 'modified', 'tag', 'topics', 'kicker', 'summary', 'takeaways', 'sections', 'references', 'related', 'essays', 'approval'];

const sorted = (v) => (Array.isArray(v) ? v.map(sorted) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sorted(v[k])])) : v);
/** Fingerprint of everything a reader sees. The approval itself is left out. */
export function siteHash(item) {
  const { approval, ...rest } = item;
  return createHash('sha256').update(JSON.stringify(sorted(rest))).digest('hex');
}

const realDate = (d) => typeof d === 'string' && DATE.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;

/** Checks an article's content. Throws with the file and the field that is wrong. */
export function checkArticle(a, file) {
  const bad = (m) => { throw new Error(`${file}: ${m}`); };
  const keys = (o, allowed, where) => {
    if (!o || typeof o !== 'object' || Array.isArray(o)) bad(`${where} must be an object`);
    for (const k of Object.keys(o)) if (!allowed.includes(k)) bad(`${where} has an unknown field "${k}"`);
  };
  const text = (v, where, max = 2000) => {
    if (typeof v !== 'string' || !v.trim()) bad(`${where} must be text`);
    if (v.length > max) bad(`${where} is longer than ${max} characters`);
    if (/<\/?[a-z!]/i.test(v)) bad(`${where} contains HTML`);
    if (/[\u2013\u2014]/.test(v)) bad(`${where} contains a long dash`);
    if (/\[confirm|\bTODO\b/i.test(v)) bad(`${where} still has an open question`);
  };
  const list = (v, where, min, max, each) => {
    if (!Array.isArray(v) || v.length < min || v.length > max) bad(`${where} needs ${min} to ${max} items`);
    v.forEach((x, i) => each(x, `${where}[${i}]`));
  };

  keys(a, FIELDS, 'article');
  if (a.format !== FORMAT) bad(`format must be ${FORMAT}`);
  if (a.kind !== 'essay' && a.kind !== 'case') bad('kind must be essay or case');
  if (typeof a.slug !== 'string' || !SLUG.test(a.slug)) bad('slug is invalid');
  text(a.title, 'title', 100); if (a.seoTitle != null) text(a.seoTitle, 'seoTitle', 43); text(a.description, 'description', 200); text(a.tag, 'tag', 40); text(a.summary, 'summary', 700);
  if (!realDate(a.published)) bad('published must be a real YYYY-MM-DD date');
  if (a.modified != null && (!realDate(a.modified) || a.modified < a.published)) bad('modified must be a date on or after published');
  if (a.kind === 'case') text(a.kicker, 'kicker', 200); else if (a.kicker != null) bad('kicker is for case studies');
  if (a.essays != null) { if (a.kind !== 'case') bad('essays is for case studies'); list(a.essays, 'essays', 0, 3, (x, w) => SLUG.test(x) || bad(`${w} is invalid`)); }
  list(a.topics, 'topics', 1, 3, (x, w) => SLUG.test(x) || bad(`${w} is invalid`));
  list(a.takeaways, 'takeaways', 3, 5, (x, w) => text(x, w, 300));
  const heads = new Set();
  list(a.sections, 'sections', 3, 12, (s, w) => {
    keys(s, ['h', 'blocks'], w); text(s.h, `${w}.h`, 120);
    if (heads.has(s.h.toLowerCase())) bad(`${w}.h repeats a heading`);
    heads.add(s.h.toLowerCase());
    list(s.blocks, `${w}.blocks`, 1, 40, (b, bw) => {
      const k = b && typeof b === 'object' ? Object.keys(b) : [];
      if (k.length !== 1) bad(`${bw} must have exactly one type`);
      const v = b[k[0]];
      if (k[0] === 'p' || k[0] === 'h3') text(v, bw, k[0] === 'p' ? 2000 : 120);
      else if (k[0] === 'ul' || k[0] === 'ol') list(v, bw, 1, 20, (x, xw) => text(x, xw, 600));
      else if (k[0] === 'table') {
        keys(v, ['caption', 'head', 'rows'], bw); text(v.caption, `${bw}.caption`, 300);
        list(v.head, `${bw}.head`, 2, 5, (x, xw) => text(x, xw, 80));
        list(v.rows, `${bw}.rows`, 1, 20, (r, rw) => list(r, rw, v.head.length, v.head.length, (x, xw) => text(x, xw, 300)));
      } else if (k[0] === 'diagram') {
        keys(v, ['title', 'desc', 'layers'], bw); text(v.title, `${bw}.title`, 120); text(v.desc, `${bw}.desc`, 500);
        list(v.layers, `${bw}.layers`, 2, 10, (l, lw) => {
          keys(l, ['boxes', 'via', 'accent'], lw); list(l.boxes, `${lw}.boxes`, 1, 4, (x, xw) => text(x, xw, 60));
          if (l.via != null) text(l.via, `${lw}.via`, 60);
          if (l.accent != null && !(Number.isInteger(l.accent) && l.accent >= 0 && l.accent < l.boxes.length)) bad(`${lw}.accent must be the position of a box`);
        });
      } else bad(`${bw} has an unknown type "${k[0]}"`);
    });
  });
  if (a.references != null) list(a.references, 'references', 0, 10, (r, w) => {
    keys(r, ['title', 'url', 'publisher'], w); text(r.title, `${w}.title`, 200); text(r.publisher, `${w}.publisher`, 100);
    let u; try { u = new URL(r.url); } catch { bad(`${w}.url is not an address`); }
    if (u.protocol !== 'https:' || u.username || u.password) bad(`${w}.url must be a plain https address`);
  });
  if (a.related != null) list(a.related, 'related', 0, 8, (r, w) => {
    if (!Array.isArray(r) || r.length !== 2) bad(`${w} must be [label, path]`);
    text(r[0], `${w} label`, 120);
    if (typeof r[1] !== 'string' || !/^\/(?!\/)[a-z0-9/#-]*$/.test(r[1])) bad(`${w} must be a path on this site`);
  });
  return a;
}

/** Content check plus the approval: the article must be exactly what was approved. */
export function parseApproved(raw, file) {
  let a;
  try { a = JSON.parse(raw); } catch { throw new Error(`${file}: not valid JSON`); }
  checkArticle(a, file);
  const p = a.approval;
  if (!p || typeof p !== 'object') throw new Error(`${file}: no approval`);
  for (const k of Object.keys(p)) if (!['revision', 'approvedAt', 'contentHash', 'siteHash'].includes(k)) throw new Error(`${file}: approval has an unknown field "${k}"`);
  if (!Number.isInteger(p.revision) || p.revision < 1) throw new Error(`${file}: approval.revision must be a whole number`);
  if (Number.isNaN(Date.parse(p.approvedAt))) throw new Error(`${file}: approval.approvedAt must be a date`);
  if (p.siteHash !== siteHash(a)) throw new Error(`${file}: changed after it was approved. Import it again with a new approval.`);
  return a;
}

export function loadApproved(dir) {
  const out = [];
  const seen = new Set();
  for (const f of existsSync(dir) ? readdirSync(dir).filter((x) => x.endsWith('.json')).sort() : []) {
    const a = parseApproved(readFileSync(join(dir, f), 'utf8'), `approved-writing/${f}`);
    if (f !== `${a.slug}.json`) throw new Error(`approved-writing/${f}: file name must be ${a.slug}.json`);
    if (seen.has(a.slug)) throw new Error(`approved-writing/${f}: slug is used twice`);
    seen.add(a.slug);
    const { format, approval, ...page } = a;
    out.push(page);
  }
  return out;
}

export const APPROVED = loadApproved(fileURLToPath(new URL('../content/approved-writing/', import.meta.url)));
