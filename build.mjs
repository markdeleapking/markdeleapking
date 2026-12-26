// Static build for markdeleapking.com. No dependencies. Usage: node build.mjs  (writes dist/)
import { intlGuideList } from './src/guides-intl.mjs';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, BIO_SHORT, LOOKING_FOR, EXPERIENCE } from './src/site.mjs';
import { resumeJson } from './src/resumejson.mjs';
import { A, render, asset } from './src/layout.mjs';
import { allPages } from './src/pages.mjs';
import { STUDIES, ORDER } from './src/work.mjs';
import { caseDates } from './src/dates.mjs';
import { ESSAYS } from './src/writing.mjs';
import { GUIDES } from './src/guides.mjs';
import { TOPICS } from './src/links.mjs';
import { PROOF } from './src/content/proof.mjs';

// The one place to set a public contact address. Leave empty until the owner chooses one:
// when non-empty it renders a mailto link on home, about and contact, and adds email to the JSON-LD.
export const CONTACT_EMAIL = '';
export const CONTACT_PHONE = '(408) 444-5708'; // resume PDF and contact card only, not on web pages
SITE.email = CONTACT_EMAIL;

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'dist');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'assets'), { recursive: true });

const hash = (b) => createHash('sha256').update(b).digest('hex').slice(0, 10);
const minCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');

// Stylesheet and images get content-hashed names so they can be cached for a year.
const css = minCss(readFileSync(join(ROOT, 'src/assets/site.css'), 'utf8'));
const cssName = `/assets/site.${hash(css)}.css`;
writeFileSync(join(OUT, cssName), css);
A['site.css'] = cssName;
// The contact form's human check (loaded on /contact/ only).
const contactJs = readFileSync(join(ROOT, 'src/assets/js/contact.js'));
A['contact.js'] = `/assets/contact.${hash(contactJs)}.js`;
writeFileSync(join(OUT, A['contact.js']), contactJs);
const readinessJs = readFileSync(join(ROOT, 'src/assets/js/readiness.js'));
A['readiness.js'] = `/assets/readiness.${hash(readinessJs)}.js`;
writeFileSync(join(OUT, A['readiness.js']), readinessJs);
// OneLifeVibe placements and the AdSense loader (public content pages only; ADSENSE_OFF kill switch is in the Apache vhost).
const adsJs = readFileSync(join(ROOT, 'src/assets/js/ads.js'));
A['ads.js'] = `/assets/ads.${hash(adsJs)}.js`;
writeFileSync(join(OUT, A['ads.js']), adsJs);
const adsenseJs = readFileSync(join(ROOT, 'src/assets/js/adsense.js'));
A['adsense.js'] = `/assets/adsense.${hash(adsenseJs)}.js`;
writeFileSync(join(OUT, A['adsense.js']), adsenseJs);
// Google tag container with Consent Mode v2 defaults, on every page.
const gtJs = readFileSync(join(ROOT, 'src/assets/js/gt.js'));
A['gt.js'] = `/assets/gt.${hash(gtJs)}.js`;
writeFileSync(join(OUT, A['gt.js']), gtJs);
const menuJs = readFileSync(join(ROOT, 'src/assets/js/menu.js'));
A['menu.js'] = `/assets/menu.${hash(menuJs)}.js`;
writeFileSync(join(OUT, A['menu.js']), menuJs);
for (const f of readdirSync(join(ROOT, 'src/assets/img'))) {
  const buf = readFileSync(join(ROOT, 'src/assets/img', f));
  const name = `/assets/${basename(f, extname(f))}.${hash(buf)}${extname(f)}`;
  writeFileSync(join(OUT, name), buf);
  A[`img/${f}`] = name;
}
mkdirSync(join(OUT, 'assets/font'), { recursive: true });
cpSync(join(ROOT, 'src/assets/font'), join(OUT, 'assets/font'), { recursive: true });
// Open Graph images are fixed URLs: other sites cache them by address.
mkdirSync(join(OUT, 'og'), { recursive: true });
for (const f of readdirSync(join(ROOT, 'src/assets/og'))) {
  cpSync(join(ROOT, 'src/assets/og', f), join(OUT, 'og', f));
  A[`og/${f}`] = `/og/${f}`;
}
writeFileSync(join(OUT, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d5cf6"/><stop offset=".55" stop-color="#a855f7"/><stop offset="1" stop-color="#22a6df"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#g)"/><text x="32" y="43" text-anchor="middle" font-family="system-ui,Helvetica,Arial,sans-serif" font-size="30" font-weight="800" fill="#fff">MK</text></svg>\n`);

const pages = allPages();
const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error(`duplicate path ${p.path}`);
  seen.add(p.path);
  const file = p.path.endsWith('.html') ? join(OUT, p.path) : join(OUT, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(p));
}

// Honest per-page dates: a page's date moves only when the visible text of its <main> changes.
// content/page-dates.json is refreshed by the build and committed. The sitemap and ProfilePage dateModified use it.
const PAGE_DATES_FILE = join(ROOT, 'content/page-dates.json');
const pageDates = existsSync(PAGE_DATES_FILE) ? JSON.parse(readFileSync(PAGE_DATES_FILE, 'utf8')) : {};
{
  const { createHash } = await import('node:crypto');
  const stamp = new Date().toISOString().slice(0, 10);
  let dirty = false;
  const firstRun = Object.keys(pageDates).length === 0;
  for (const p of pages.filter((x) => !x.noindex)) {
    const file = p.path.endsWith('.html') ? join(OUT, p.path) : join(OUT, p.path, 'index.html');
    const html = readFileSync(file, 'utf8');
    const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0];
    const text = main.replace(/<nav class="wrap (?:see-also|crumbs seo-trail)[\s\S]*?<\/nav>/g, '').replace(/<[^>]+>/g, ' ').replace(/Updated [A-Z][a-z]+ \d{4}/g, '').replace(/\s+/g, ' ').trim();
    const hash = createHash('sha256').update(text).digest('hex').slice(0, 16);
    const old = pageDates[p.path];
    if (!old || old.hash !== hash) { const slug = (p.path.match(/^\/work\/([^/]+)\/$/) || [])[1]; pageDates[p.path] = { hash, modified: old ? stamp : (slug && caseDates(slug) ? caseDates(slug).modified : (firstRun ? '2026-11-25' : stamp)) }; dirty = true; }
    // ProfilePage dateModified follows the page's real content date.
    const fixed = html.replace(/"dateModified":"\d{4}-\d{2}-\d{2}"(?=,"mainEntity")/, `"dateModified":"${pageDates[p.path].modified}"`);
    if (fixed !== html) writeFileSync(file, fixed);
  }
  if (dirty) writeFileSync(PAGE_DATES_FILE, JSON.stringify(pageDates, null, 1) + '\n');
}

// Contact form handler and the Global Admin routes (PHP, reviewed separately). The only .php files in the site.
mkdirSync(join(OUT, 'api'), { recursive: true });
cpSync(join(ROOT, 'api/contact.php'), join(OUT, 'api/contact.php'));
cpSync(join(ROOT, 'api/contact-copies.php'), join(OUT, 'api/contact-copies.php'));
cpSync(join(ROOT, 'api/global-admin-contact-copies.php'), join(OUT, 'api/global-admin-contact-copies.php'));
cpSync(join(ROOT, 'api/global-admin-insights.php'), join(OUT, 'api/global-admin-insights.php'));
cpSync(join(ROOT, 'api/global-admin-moderation.php'), join(OUT, 'api/global-admin-moderation.php'));

const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.noindex);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${indexable.map((p) => `<url><loc>${SITE.url}${p.path}</loc><lastmod>${pageDates[p.path]?.modified || today}</lastmod>${p.path === '/' || p.path === '/about/' ? `<image:image><image:loc>${SITE.url}/mark-king.jpg</image:loc></image:image>` : (p.og && !/generic|home/.test(p.og) ? `<image:image><image:loc>${SITE.url}${asset(p.og)}</image:loc></image:image>` : '')}</url>`).join('\n')}\n<url><loc>${SITE.url}/shop/brief-pack</loc></url>\n</urlset>\n`);

// Every crawler is welcome, AI crawlers included.
// IndexNow key file (Bing and other IndexNow engines); the key is public by design.
// The key lives in deploy/indexnow.key so scripts/deploy.sh reads the very same value when it pings IndexNow.
const INDEXNOW_KEY = readFileSync(join(ROOT, 'deploy/indexnow.key'), 'utf8').trim();
writeFileSync(join(OUT, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);
// Fixed-name copy so the fleet's content engine (Global Admin) finds the key on the host without a hardcoded map entry.
writeFileSync(join(OUT, 'indexnow-key.txt'), INDEXNOW_KEY);
// App icons and web app manifest: stable root paths (home-screen icons are cached by phones, so no hash in the name).
for (const f of readdirSync(join(ROOT, 'src/assets/icons'))) cpSync(join(ROOT, 'src/assets/icons', f), join(OUT, f));
cpSync(join(ROOT, 'src/assets/icons/icon-180.png'), join(OUT, 'apple-touch-icon.png'));
// A plainly named portrait so image search and knowledge panels can tie the face to the name.
cpSync(join(ROOT, 'src/assets/photo/mark-king.jpg'), join(OUT, 'mark-king.jpg'));
cpSync(join(ROOT, 'src/assets/photo/mark-face.png'), join(OUT, 'mark-face.png'));
writeFileSync(join(OUT, 'manifest.webmanifest'), JSON.stringify({
  name: SITE.name, short_name: SITE.name, description: SITE.titleLine, id: '/', start_url: '/', scope: '/', display: 'minimal-ui',
  background_color: '#0a0b10', theme_color: '#0a0b10', lang: 'en',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 1) + '\n');

// Contact card (vCard 3.0, the version every phone address book reads). CRLF line endings per RFC 6350/2426.
{
  const esc = (v) => String(v).replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0',
    'N:King;Mark;DeLeap;;', `FN:${SITE.name}`,
    `TITLE:${esc('Technology executive: product, programs, engineering, IT, security and AI')}`,
    'ORG:CloudVerg',
    `URL:${SITE.url}/`,
    `X-SOCIALPROFILE;TYPE=linkedin:${SITE.linkedin}`,
    `NOTE:${esc(`Message me at ${SITE.url}/contact/ or on LinkedIn. Resume: ${SITE.url}/resume/`)}`,
    ...(SITE.email ? [`EMAIL;TYPE=INTERNET:${SITE.email}`] : []),
    `TEL;TYPE=CELL,VOICE:${CONTACT_PHONE.replace(/[^\d+]/g, '').replace(/^(\d{10})$/, '+1$1')}`,
    `REV:${new Date().toISOString().slice(0, 10)}`,
    'END:VCARD',
  ];
  // Fold lines longer than 75 octets: CRLF then one space (RFC 2426 / RFC 6350 section 3.2).
  const fold = (l) => { const out = []; let cur = ''; for (const ch of l) { const lim = out.length ? 74 : 75; if (Buffer.byteLength(cur + ch) > lim) { out.push(cur); cur = ''; } cur += ch; } out.push(cur); return out.map((x, i) => (i ? ' ' + x : x)).join('\r\n'); };
  writeFileSync(join(OUT, 'mark-deleap-king.vcf'), lines.map(fold).join('\r\n') + '\r\n');
}

// Atom feed (RFC 4287) of essays and case studies. A case study's updated date moves only when its content changes (see src/dates.mjs);
// an essay's updated date is its modified date, or its published date when it has not changed.
{
  const x = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ordered = ORDER.map((slug) => STUDIES.find((st) => st.slug === slug)).filter(Boolean);
  const stamp = (d) => `${d}T00:00:00Z`;
  const items = [
    ...ESSAYS.map((e) => ({ path: `/writing/${e.slug}/`, title: e.title, published: e.published, updated: e.modified || e.published, summary: e.summary, tag: e.tag })),
    ...ordered.map((st) => { const d = caseDates(st.slug); return { path: `/work/${st.slug}/`, title: st.title, published: d.published, updated: d.modified, summary: st.kicker, tag: st.tag }; }),
  ].sort((a, b) => (a.updated < b.updated ? 1 : a.updated > b.updated ? -1 : 0));
  const newest = items.map((i) => i.updated).sort().at(-1);
  const entries = items.map((i) => `<entry><title>${x(i.title)}</title><link rel="alternate" type="text/html" href="${SITE.url}${i.path}"/><id>${SITE.url}${i.path}</id><published>${stamp(i.published)}</published><updated>${stamp(i.updated)}</updated><summary>${x(i.summary)}</summary><category term="${x(i.tag)}"/></entry>`).join('\n');
  writeFileSync(join(OUT, 'feed.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>${x(SITE.name)}: writing and case studies</title><subtitle>${x(SITE.titleLine)}</subtitle><link rel="self" type="application/atom+xml" href="${SITE.url}/feed.xml"/><link rel="alternate" type="text/html" href="${SITE.url}/writing/"/><id>${SITE.url}/feed.xml</id><updated>${stamp(newest)}</updated><author><name>${x(SITE.name)}</name><uri>${SITE.url}/</uri></author>\n${entries}\n</feed>\n`);
}

// Proof of work: one list (src/content/proof.mjs) renders /proof/, /work.json (JSON Feed 1.1) and /work/feed.xml (Atom).
// Generating all three at build time is what keeps the page and the feeds in step.
{
  const newest = PROOF[0].date;
  writeFileSync(join(OUT, 'work.json'), JSON.stringify({
    version: 'https://jsonfeed.org/version/1.1',
    title: 'Mark DeLeap King: proof of work',
    home_page_url: `${SITE.url}/proof/`,
    feed_url: `${SITE.url}/work.json`,
    description: 'A dated record of the work Mark DeLeap King has shipped, with a link to each live page.',
    language: 'en',
    items: PROOF.map((e) => ({
      id: `${SITE.url}/proof/#${e.id}`,
      url: e.url,
      title: e.title,
      content_text: e.what,
      summary: e.what,
      date_published: `${e.date}T00:00:00Z`,
      tags: e.tags,
    })),
  }, null, 1) + '\n');
  const x = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const entries = PROOF.map((e) => `<entry><title>${x(e.title)}</title><link rel="alternate" type="text/html" href="${x(e.url)}"/><id>${SITE.url}/proof/#${e.id}</id><published>${e.date}T00:00:00Z</published><updated>${e.date}T00:00:00Z</updated><summary>${x(e.what)}</summary>${e.tags.map((t) => `<category term="${x(t)}"/>`).join('')}</entry>`).join('\n');
  writeFileSync(join(OUT, 'work/feed.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>Mark DeLeap King: proof of work</title><subtitle>${x('A dated record of the work Mark DeLeap King has shipped, with a link to each live page.')}</subtitle><link rel="self" type="application/atom+xml" href="${SITE.url}/work/feed.xml"/><link rel="alternate" type="text/html" href="${SITE.url}/proof/"/><id>${SITE.url}/work/feed.xml</id><updated>${newest}T00:00:00Z</updated><author><name>${x(SITE.name)}</name><uri>${SITE.url}/</uri></author>\n${entries}\n</feed>\n`);
}

// Speculation rules (delivered by the Speculation-Rules response header, so no inline script and no CSP change):
// prerender same-origin pages when the visitor shows intent (hover or pointer down). Files and the form endpoint are excluded.
writeFileSync(join(OUT, 'speculation.json'), JSON.stringify({
  prerender: [{
    where: { and: [{ href_matches: '/*' }, { not: { href_matches: ['/api/*', '/*.pdf', '/*.vcf', '/*.xml', '/*.webmanifest', '/*.png', '/*.txt'] } }] },
    eagerness: 'moderate',
  }],
}) + '\n');

// security.txt (RFC 9116): how to report a security problem with this site. Expires must stay within a year; the build refreshes it.
mkdirSync(join(OUT, '.well-known'), { recursive: true });
{
  const exp = new Date(Date.now() + 300 * 86400000).toISOString().replace(/\.\d{3}Z$/, '.000Z');
  writeFileSync(join(OUT, '.well-known', 'security.txt'), `Contact: ${SITE.url}/contact/\nExpires: ${exp}\nPreferred-Languages: en\nCanonical: ${SITE.url}/.well-known/security.txt\nPolicy: ${SITE.url}/contact/\n`);
}
// Sitemap index: the pages sitemap (real per-page lastmod from content/page-dates.json, hero images) plus the shop's own.
const lastPage = Object.values(pageDates).map((d) => d.modified).sort().pop() || today;
writeFileSync(join(OUT, 'sitemap-index.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<sitemap><loc>${SITE.url}/sitemap.xml</loc><lastmod>${lastPage}</lastmod></sitemap>\n<sitemap><loc>${SITE.url}/shop/sitemap.xml</loc></sitemap>\n</sitemapindex>\n`);
// AdSense: the publisher's authorized seller line (also on every page as the google-adsense-account meta).
writeFileSync(join(OUT, 'ads.txt'), 'google.com, pub-9935541520505198, DIRECT, f08c47fec0942fa0\n');
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nUser-agent: GPTBot\nUser-agent: Claude-SearchBot\nUser-agent: Claude-User\nUser-agent: ClaudeBot\nUser-agent: Perplexity-User\nUser-agent: Applebot-Extended\nUser-agent: Google-Extended\nUser-agent: CCBot\nUser-agent: Amazonbot\nUser-agent: Googlebot\nUser-agent: Bingbot\nUser-agent: PerplexityBot\nUser-agent: Applebot\nAllow: /\n\nSitemap: ${SITE.url}/sitemap-index.xml\nSitemap: ${SITE.url}/sitemap.xml\nSitemap: ${SITE.url}/shop/sitemap.xml\n`);

const pg = (path) => pages.find((p) => p.path === path);
const line = (path) => `- [${pg(path).title.replace(/ \| Mark DeLeap King$/, '')}](${SITE.url}${path}): ${pg(path).description}`;
const llms = `# ${SITE.name}

> ${SITE.titleLine} Based in the United States and open to roles in any US city or remote.

${BIO_SHORT}

## Where I can help

${LOOKING_FOR.roles.map((r) => `- ${r}`).join('\n')}

${LOOKING_FOR.close} ${LOOKING_FOR.where}

## Experience

${EXPERIENCE.map((e) => `- ${e.role}, ${e.org}, ${e.dates}`).join('\n')}

## Pages

${['/', '/experience/', '/leadership/', '/writing/', '/topics/', '/book/', '/advisory/', '/program-review/', '/program-review/sample-report/', '/program-review/finance-system/', '/program-review/for-your-boss/', '/hire/', '/teardown/', '/board-readiness/', '/board-workshop/', '/speaking/', '/now/', '/range/', '/resume/', '/brief/', '/reference/', '/interview/', '/roles/', '/faq/', '/guides/', '/about/', '/work/', '/proof/', '/contact/', '/privacy/'].map(line).join('\n')}

## Writing

${ESSAYS.length ? ESSAYS.map((e) => line(`/writing/${e.slug}/`)).join('\n') : `- [All writing](${SITE.url}/writing/): essays and articles`}

## Guides

${GUIDES.map((g) => line(`/guides/${g.slug}/`)).join('\n')}
${intlGuideList().map((g) => line(g.path)).join('\n')}

## Topics

${['/topics/', ...TOPICS.map((t) => `/topics/${t.slug}/`)].filter((p, i) => i).map(line).join('\n')}

## Case studies

${ORDER.map((s) => line(`/work/${s}/`)).join('\n')}

## Elsewhere

- [LinkedIn](${SITE.linkedin}): Profile and messages.
- [CloudVerg](${SITE.company}): The software company I founded and run.
- [Perceptions & Realities](${SITE.url}/book/): My book (2025). Also on [Amazon](${SITE.book}).
${SITE.email ? `\n## Contact\n\n- Email: ${SITE.email}\n` : ''}

## Feeds

- [Writing and case studies feed (Atom)](${SITE.url}/feed.xml): new essays and updated case studies
- [Proof of work (JSON Feed)](${SITE.url}/work.json): a dated record of shipped work, with links to the live pages
- [Proof of work (Atom)](${SITE.url}/work/feed.xml): the same record as an Atom feed
- [Full text (llms-full.txt)](${SITE.url}/llms-full.txt): every public page as plain Markdown in one file
- [Executive brief (PDF)](${SITE.url}/Mark-DeLeap-King-Executive-Brief.pdf): the one-page brief for search firms and boards
- [Reference sheet (PDF)](${SITE.url}/Mark-King-Reference-Sheet.pdf): the one-page reference sheet
- [Contact card (vCard)](${SITE.url}/mark-deleap-king.vcf)
- [The record as data (JSON Resume)](${SITE.url}/resume.json)
`;
writeFileSync(join(OUT, 'llms.txt'), llms);
// AGENTS.md (agents.md): the short guide for coding agents, the same facts as /llms.txt. Plain Markdown.
writeFileSync(join(OUT, 'agents.md'), `# Mark DeLeap King - ${SITE.url}

> Executive and advisor with more than 30 years across business, product, technology, programs, process, security, AI and operations, open to roles in any US city or remote.

## What this site is
Mark DeLeap King's own site: experience that goes back to Google, GE Digital and a publicly listed company, what he can help with, selected work with live proof, and how to get in touch. The proof feed lists shipped items, each linking to a page that answers.

## What an agent can do here
- Read the profile, experience and areas of help in /llms.txt.
- Read proof of work at /proof/ as a dated timeline, /work.json as JSON Feed 1.1 and /work/feed.xml as Atom.
- Read machine surfaces: /llms.txt and /sitemap-index.xml.
- Contact details are on /contact, and availability is stated plainly there.

## What needs a person
- Hiring, interviews, offers and introductions belong to people. Agents can summarise the experience and the proof items and link to the contact page.

## Facts to keep straight
- Based in the United States, open to any US city or remote.
- Use the titles and dates exactly as /llms.txt states them, not a summary.
- The proof feed lists real shipped items, each linking to a live page.

## Contact
See /contact.
`);
// Machine-readable record for hiring tools and AI agents (JSON Resume format).
writeFileSync(join(OUT, 'resume.json'), JSON.stringify(resumeJson(), null, 2) + '\n');

// llms-full.txt (llmstxt.org): the visible text of every indexable page as Markdown, generated from the built HTML.
{
  const ent = (t) => t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  // Remove every element marked aria-hidden="true" (decorative bars, separators, initials tiles), nested tags included.
  const dropHidden = (html) => {
    const VOID = /^(?:br|hr|img|input|meta|link|source)$/;
    let out = html;
    for (let guard = 0; guard < 5000; guard++) {
      const m = /<([a-z][a-z0-9]*)\b[^>]*\saria-hidden="true"[^>]*>/i.exec(out);
      if (!m) break;
      const tag = m[1].toLowerCase();
      let end = m.index + m[0].length;
      if (!VOID.test(tag) && !m[0].endsWith('/>')) {
        const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
        re.lastIndex = end;
        let depth = 1, t;
        while (depth && (t = re.exec(out))) { depth += t[1] ? -1 : 1; end = re.lastIndex; }
      }
      out = out.slice(0, m.index) + out.slice(end);
    }
    return out;
  };
  const plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const md = (html) => {
    let m = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0];
    m = m.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<figure[\s\S]*?<\/figure>/g, '').replace(/<(nav|form)[\s\S]*?<\/\1>/g, '').replace(/<thead[\s\S]*?<\/thead>/g, '').replace(/<p class="print-only[^"]*">[\s\S]*?<\/p>/g, '').replace(/<span class="num"[^>]*>[\s\S]*?<\/span>/g, '');
    m = dropHidden(m);
    // A visible label keeps its words and gains a colon: "Currently: Right now ..."
    m = m.replace(/<span class="lbl">([\s\S]*?)<\/span>/g, (_, t) => `${plain(t)}: `);
    m = m.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, h, t) => {
      const url = h.startsWith('/') ? SITE.url + h : h;
      const hd = t.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/);
      if (hd) {
        // A card: link the title, then its kicker, summary and meta on the same line, separated by " · ".
        const rest = t.replace(hd[0], '').replace(/<\/(?:p|span|div)>/g, '$&\u0001').split('\u0001').map(plain).filter(Boolean);
        return ` [${plain(hd[1])}](${url})${rest.length ? ': ' + rest.join(' · ') : ''} `;
      }
      const txt = plain(t);
      return txt ? ` [${txt}](${url}) ` : '';
    });
    m = m.replace(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/g, (_, n, t) => `\n\n${'#'.repeat(+n + 1)} ${plain(t)}\n\n`);
    m = m.replace(/<tr[^>]*>/g, '\n- ').replace(/<\/t[dh]>/g, ' · ').replace(/<li[^>]*>/g, '\n- ').replace(/<\/(p|div|section|header|article|ul|ol|blockquote|tr|table)>/g, '\n\n').replace(/<br\s*\/?>/g, '\n');
    m = ent(m.replace(/<[^>]+>/g, ' '));
    return m.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').replace(/ ([.,;:])/g, '$1').replace(/ · ?$/, '').trim()).filter((l) => l !== '-').join('\n').replace(/\n{3,}/g, '\n\n').trim();
  };
  const parts = pages.filter((p) => !p.noindex).map((p) => {
    const file = p.path.endsWith('.html') ? join(OUT, p.path) : join(OUT, p.path, 'index.html');
    return `## Page: ${SITE.url}${p.path}\n\n${md(readFileSync(file, 'utf8'))}`;
  });
  writeFileSync(join(OUT, 'llms-full.txt'), `# ${SITE.name}: full text\n\n> Every public page of ${SITE.url} as plain text, generated from the site. The short guide is ${SITE.url}/llms.txt.\n\n${parts.join('\n\n---\n\n')}\n`);
}

console.log(`built ${pages.length} pages, css ${css.length} B, ${STUDIES.length} case studies`);
