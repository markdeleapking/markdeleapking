// Checks the built site in dist/. Run after: node build.mjs && node scripts/resume-pdf.mjs (writes the resume and brief PDFs)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
let fail = 0;
// --no-pdf: before a merge, on a lane with no browser to print the PDFs. The deploy makes them and checks everything.
const noPdf = process.argv.includes('--no-pdf');
const bad = (m) => { if (noPdf && /\.pdf\b|PDF missing/.test(m)) return; fail++; console.log(`FAIL ${m}`); };
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(DIST);
const htmls = files.filter((f) => f.endsWith('.html'));
const rel = (f) => f.slice(DIST.length);

// 1. Internal links and assets resolve.
let links = 0;
const resolve = (from, ref) => {
  const u = ref.split('#')[0].split('?')[0];
  if (!u) return true;
  let p = u.startsWith('/') ? join(DIST, u) : join(dirname(from), u);
  if (u.endsWith('/')) p = join(p, 'index.html');
  return existsSync(p) && statSync(p).isFile();
};
for (const f of htmls) {
  const h = readFileSync(f, 'utf8');
  for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|mailto:|tel:|#)/.test(ref)) continue;
    // /shop and /merch/ are served by the fleet shop app behind the same domain (deploy/apache), not by dist.
    if (/^\/(shop(\/|\?|$)|merch\/)/.test(ref)) continue;
    links++;
    if (!resolve(f, ref)) bad(`${rel(f)}: broken internal link ${ref}`);
  }
  for (const m of h.matchAll(/\ssrcset="([^"]+)"/g)) for (const part of m[1].split(',')) {
    const ref = part.trim().split(/\s+/)[0]; links++;
    if (!resolve(f, ref)) bad(`${rel(f)}: broken srcset ${ref}`);
  }
}
console.log(`links: ${links} internal references checked across ${htmls.length} pages`);

// 2. Per-page structure.
const titles = new Set(), descs = new Set();
for (const f of htmls) {
  const h = readFileSync(f, 'utf8'); const r = rel(f);
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) bad(`${r}: ${h1} h1 elements`);
  const t = (h.match(/<title>([^<]+)<\/title>/) || [])[1];
  const d = (h.match(/<meta name="description" content="([^"]+)"/) || [])[1];
  if (!t) bad(`${r}: no title`); else { if (titles.has(t)) bad(`${r}: duplicate title`); titles.add(t); }
  if (!d) bad(`${r}: no meta description`); else { if (descs.has(d)) bad(`${r}: duplicate description`); descs.add(d); if (d.length > 200) bad(`${r}: description ${d.length} chars`); }
  const is404 = r === '/404.html';
  if (is404 ? /rel="canonical"/.test(h) : !/<link rel="canonical" href="https:\/\/markdeleapking\.com\/[^"]*">/.test(h)) bad(`${r}: canonical ${is404 ? 'must be absent on the 404' : 'missing'}`);
  if (!/<meta property="og:image" content="https:\/\/markdeleapking\.com\//.test(h) || !/name="twitter:card"/.test(h)) bad(`${r}: missing social tags`);
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/ width="\d+"/.test(m[0]) || !/ height="\d+"/.test(m[0]) || !/ alt="/.test(m[0])) bad(`${r}: img without width, height or alt`);
  if (!/<main\b/.test(h) || !/<header\b/.test(h) || !/<footer\b/.test(h) || !/<nav\b/.test(h)) bad(`${r}: missing landmark`);
  if (statSync(f).size > (r === '/index.html' ? 88 : 64) * 1024) bad(`${r}: html over limit`);
}
console.log(`pages: ${htmls.length} checked for one h1, title, description, canonical, social tags, image sizes, landmarks`);

// 2b. No skipped heading levels.
for (const f of htmls) { const lv = [...readFileSync(f, 'utf8').matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1])); lv.forEach((n, i) => { if (i && n > lv[i - 1] + 1) bad(`${rel(f)}: heading jumps from h${lv[i - 1]} to h${n}`); }); }

// 3. JSON-LD parses, and the required types are present.
let ld = 0; const types = {};
for (const f of htmls) {
  const h = readFileSync(f, 'utf8');
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const o = JSON.parse(m[1]); ld++; (types[rel(f)] ||= []).push(o['@type']); } catch (e) { bad(`${rel(f)}: JSON-LD does not parse (${e.message})`); }
  }
}
const need = { '/index.html': ['ProfilePage', 'WebSite'], '/about/index.html': ['ProfilePage'] };
for (const [p, ts] of Object.entries(need)) for (const t of ts) if (!(types[p] || []).includes(t)) bad(`${p}: missing JSON-LD ${t}`);
for (const [p, ts] of Object.entries(types)) if (p.startsWith('/work/') && p !== '/work/index.html' && !(ts.includes('Article') && ts.includes('BreadcrumbList'))) bad(`${p}: case study needs Article and BreadcrumbList`);
for (const [p, ts] of Object.entries(types)) if (/^\/writing\/[^/]+\/index\.html$/.test(p) && !(ts.includes('Article') && ts.includes('BreadcrumbList'))) bad(`${p}: essay needs Article and BreadcrumbList`);
for (const p of ['/experience/index.html', '/leadership/index.html', '/writing/index.html', '/advisory/index.html', '/teardown/index.html', '/now/index.html']) if (!(types[p] || []).includes('BreadcrumbList')) bad(`${p}: missing BreadcrumbList`);
const home = JSON.parse(readFileSync(join(DIST, 'index.html'), 'utf8').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const person = home.mainEntity;
if (person.name !== 'Mark DeLeap King' || person.alternateName !== undefined || person.familyName !== 'King' || person.jobTitle !== 'Executive and advisor' || person.worksFor.url !== 'https://cloudverg.com' || !Array.isArray(person.alumniOf) || person.alumniOf[0].name !== 'SPPU University' || person.sameAs.length !== 8 || !person.sameAs.includes('https://introworth.com/u/markdeleapking') || !person.sameAs.includes('https://x.com/markdeleapking') || !person.sameAs.includes('https://github.com/markdeleapking')) bad('home Person fields differ from the brief');
console.log(`json-ld: ${ld} blocks parsed`);

// 3b. Internal linking: every indexable page but home links home from its body, shows a breadcrumb and has inbound body links.
{
  const inbound = new Set(), paths = [];
  for (const f of htmls) {
    const h = readFileSync(f, 'utf8'); const path = rel(f).replace(/index\.html$/, '');
    if (path === '/404.html' || /<meta name="robots" content="noindex">/.test(h)) continue;
    const main = (h.match(/<main[\s\S]*?<\/main>/) || [''])[0];
    for (const m of main.matchAll(/<a\s[^>]*href="(\/[^"#?]*)/g)) if (m[1] !== path) inbound.add(m[1]);
    if (!h.includes('max-image-preview:large')) bad(`${path}: no max-image-preview robots meta`);
    if (path === '/') continue;
    paths.push(path);
    if (!/href="\/"/.test(main)) bad(`${path}: no home link in the body`);
    if (!/aria-label="Breadcrumb"/.test(main)) bad(`${path}: no visible breadcrumb`);
  }
  for (const p of paths) if (!inbound.has(p)) bad(`${p}: no page links to it from its body`);
  console.log(`internal links: ${paths.length} pages checked for home link, breadcrumb and inbound links`);
}

// 4. Banned strings in everything text-like.
const textFiles = files.filter((f) => ['.html', '.xml', '.txt', '.svg', '.css'].includes(extname(f)));
const rules = [['em dash', /—/], ['en dash', /–/], ['Kubernetes', /Kubernetes/i], ['14-person', /14-person/i], ['pilot tenants', /pilot tenants/i], ['GTM engineering', /GTM engineering/i], ['250 (team size)', /\b250\b/], ['$370', /\$370/], ['AI Senatus', /AI Senatus/], ['AI senators', /AI senators/i], ['publicly traded', /publicly traded/i], ['Patent', /Patent/], ['team of five', /team of five/i], ['real checkouts', /real checkouts/i], ['payroll', /without a payroll|no payroll/i], ['$100', /\$100/], ['only employee', /only employee/i], ['Savitribai', /Savitribai/i], ['layoff', /layoff|laid off|position eliminated/i], ['solo framing', /\bsolo\b|as one person|one-person|only person on call/i], ['city', /Bay Area|San Francisco|Mumbai|San Ramon|Tracy/i], ['IPv4 address', /\b(?:\d{1,3}\.){3}\d{1,3}\b/], ['hostname/internal', /(?:contabo|hetzner|tailscale|\.internal\b|ssh )/i], ['personal email', /(?<!samarth\.mark)@(?:gmail|outlook|hotmail)\./i]];
for (const [name, re] of rules) {
  const hit = textFiles.filter((f) => re.test(readFileSync(f, 'utf8')));
  console.log(`grep ${name}: ${hit.length ? 'FOUND in ' + hit.map(rel).join(', ') : 'none'}`);
  if (hit.length) fail++;
}

// 5. No external resources in link/script/img (own-origin canonical and sameAs links are not resources).
let ext = 0;
for (const f of htmls) {
  const h = readFileSync(f, 'utf8');
  for (const m of h.matchAll(/<(link|script|img|source|iframe|video|audio)\b[^>]*>/g)) {
    const tag = m[0];
    const isResource = m[1] !== 'link' || /rel="(?:stylesheet|icon|preload|modulepreload|manifest|apple-touch-icon|prefetch)"/.test(tag);
    if (!isResource) continue;
    const u = (tag.match(/\s(?:href|src)="([^"]+)"/) || [])[1];
    // The one external script is Google's official "Add to favorites" widget (Preferred Sources); everything else stays same-origin.
    const official = m[1] === 'script' && u === 'https://news.google.com/swg/js/v1/publisher.js';
    if (u && /^(https?:)?\/\//.test(u) && !official) { ext++; bad(`${rel(f)}: external resource ${u}`); }
  }
  if (/@import|url\(\s*["']?https?:/.test(h)) bad(`${rel(f)}: external url in html`);
}
for (const f of files.filter((x) => x.endsWith('.css'))) if (/url\(\s*["']?(?:https?:)?\/\//.test(readFileSync(f, 'utf8'))) bad(`${rel(f)}: external url in css`);
console.log(`external resources: ${ext}`);

// 5b. Home page gallery: every card links out over https; /range/ exists; home weight.
const homeHtml = readFileSync(join(DIST, 'index.html'), 'utf8');
// A card runs from its <li> to the end of its links paragraph (class gl).
const cardsOf = (cls) => [...homeHtml.matchAll(new RegExp(`<li class="${cls}[^"]*">[\\s\\S]*?<p class="gl">[\\s\\S]*?</p>`, 'g'))].map((m) => m[0]);
const gcards = cardsOf('gcard'), vcards = cardsOf('vcard');
const noLink = (list) => list.filter((c) => !/href="https:\/\//.test(c));
if (gcards.length < 12 || noLink(gcards).length) bad(`gallery: ${gcards.length} cards, ${noLink(gcards).length} without an https link`);
if (vcards.length < 8 || noLink(vcards).length) bad(`Verg products: ${vcards.length} cards, ${noLink(vcards).length} without an https link`);
console.log(`gallery: ${gcards.length} cards (tiers 2 and 3) and ${vcards.length} Verg product cards, all with an https link: ${!noLink(gcards).length && !noLink(vcards).length}`);
const tiers = ['id="tier-1"', 'id="tier-2"', 'id="tier-3"'].map((t) => homeHtml.indexOf(t));
if (tiers.some((i) => i < 0) || !(tiers[0] < tiers[1] && tiers[1] < tiers[2])) bad(`tiers out of order in home html: ${tiers.join(', ')}`);
console.log(`tier order in home html: ${tiers.join(' < ')}`);
if (!/href="\/work\/verg-console\/"/.test(homeHtml.slice(tiers[0], tiers[1]))) bad('tier 1 lacks the Verg case study link');
if (!existsSync(join(DIST, 'range', 'index.html'))) bad('/range/ missing');
const cssRef = homeHtml.match(/href="(\/assets\/site\.[^"]+\.css)"/)[1];
// The shop card's art (/merch/) is served lazily by the shop app, not from dist; it is weighed on the live page.
const imgRefs = [...new Set([...homeHtml.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]))].filter((u) => !u.startsWith('/merch/'));
const weight = statSync(join(DIST, 'index.html')).size + statSync(join(DIST, cssRef)).size + imgRefs.reduce((n, u) => n + statSync(join(DIST, u)).size, 0);
console.log(`home weight: ${(weight / 1024).toFixed(0)} KB (html + css + ${imgRefs.length} images, all lazy except the portrait)`);
// 850 KB since every fleet site got a card with a screenshot (2026-12-09); the images are lazy, so the first view is unchanged.
// 900 KB since the last four Verg cards got screenshots too (2026-12-09).
// 1300 KB since the round 2 screens and photographs (2026-12-11); browsers fetch the smaller AVIF, lazily.
if (weight > 1300 * 1024) bad('home page over 1300 KB');

// 6. Required files and the contact constant.
for (const p of ['404.html', 'robots.txt', 'sitemap.xml', 'llms.txt', 'agents.md', 'resume.json', 'favicon.svg', 'og/home.png', 'og/generic.png', 'og/case-verg-console.png', 'Mark-DeLeap-King-Resume.pdf', 'Mark-DeLeap-King-Executive-Brief.pdf']) if (!existsSync(join(DIST, p))) bad(`missing ${p}`);

// resume.json (JSON Resume): valid JSON, six roles, the full name, no placeholder values left undefinable.
{
  const rj = JSON.parse(readFileSync(join(DIST, 'resume.json'), 'utf8'));
  if (rj.schemaVersion !== 'v1.0.0' || rj.basics?.name !== 'Mark DeLeap King' || !rj.basics?.url) bad('resume.json: basics wrong');
  if (!Array.isArray(rj.work) || rj.work.length !== 6 || !rj.work.every((w) => w.name && w.position && w.startDate)) bad('resume.json: work entries incomplete');
  if (rj.work[0].position !== 'Senior Leader' || rj.work[0].endDate) bad('resume.json: current role wrong');
  if (!Array.isArray(rj.education) || rj.education.length < 5) bad('resume.json: education missing');
  if (!JSON.stringify(rj).includes('/mark-king.jpg')) bad('resume.json: portrait missing');
}
const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (/Disallow:\s*\S/.test(robots)) bad('robots.txt disallows something');
for (const b of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Applebot']) if (!new RegExp('^User-agent: ' + b + '$', 'm').test(robots)) bad(`robots.txt lacks a ${b} group`);
const isIndexable = (f) => !f.endsWith('404.html') && !/<meta name="robots" content="noindex">/.test(readFileSync(f, 'utf8'));
const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
for (const f of htmls.filter(isIndexable)) { const u = 'https://markdeleapking.com' + rel(f).replace(/index\.html$/, ''); if (!sm.includes(`<loc>${u}</loc>`)) bad(`sitemap lacks ${u}`); }
const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
for (const f of htmls.filter(isIndexable)) { const u = 'https://markdeleapking.com' + rel(f).replace(/index\.html$/, ''); if (!llms.includes(`(${u})`)) bad(`llms.txt lacks ${u}`); }
const src = readFileSync(join(dirname(DIST), 'build.mjs'), 'utf8');
if (!/^export const CONTACT_EMAIL = '';/m.test(src)) console.log("note: CONTACT_EMAIL is not empty in build.mjs");
const emailPublic = /mailto:[^?"]/.test(htmls.map((f) => readFileSync(f, 'utf8')).join(''));
// The number and the address stand on the resume PDF only. Compared without spaces and signs, so no way of writing the number slips through.
{
  const { SITE } = await import('../src/site.mjs');
  const digits = SITE.phone.replace(/\D/g, '');
  for (const f of files.filter((x) => /\.(html|txt|md|json|vcf|xml|js|webmanifest)$/.test(x))) {
    const t = readFileSync(f, 'utf8');
    if (t.replace(/[\s().+-]/g, '').includes(digits) || t.includes(SITE.pdfEmail)) bad(`${rel(f)}: our address or phone number`);
  }
}
if (emailPublic && /CONTACT_EMAIL = ''/.test(src)) bad('mailto rendered while CONTACT_EMAIL is empty');
// 5c. Contact form: a real POST form, the handler present, result pages noindex, and no other PHP.
const contactHtml = readFileSync(join(DIST, 'contact', 'index.html'), 'utf8');
const formTag = (contactHtml.match(/<form\b[^>]*>/) || [''])[0];
if (!/method="post"/.test(formTag) || !/action="\/api\/contact\.php"/.test(formTag)) bad('/contact/ lacks a form with method=post and action=/api/contact.php');
{
  const php = readFileSync('api/contact.php', 'utf8');
  const server = [...(php.match(/MDK_TOPICS = \[([^\]]*)\]/)?.[1] || '').matchAll(/'([a-z]+)' =>/g)].map((m) => m[1]).join(',');
  const form = [...contactHtml.matchAll(/<option value="([a-z]+)"/g)].map((m) => m[1]).join(',');
  if (server !== form) bad(`/contact/ topics (${form}) differ from the handler (${server})`);
  else console.log(`contact: ${form.split(',').length} topics match the handler`);
}
for (const n of ['name', 'email', 'company', 'topic', 'message', 'website']) if (!new RegExp(`name="${n}"`).test(contactHtml)) bad(`/contact/ form lacks field ${n}`);
if (!existsSync(join(DIST, 'api', 'contact.php'))) bad('dist/api/contact.php missing');
for (const p of ['contact/sent', 'contact/error']) {
  const f = join(DIST, p, 'index.html');
  if (!existsSync(f)) bad(`/${p}/ missing`); else if (!/<meta name="robots" content="noindex">/.test(readFileSync(f, 'utf8'))) bad(`/${p}/ lacks noindex`);
  if (sm.includes(`/${p}/`) || llms.includes(`/${p}/`)) bad(`/${p}/ is listed in the sitemap or llms.txt`);
}
const php = files.filter((f) => f.endsWith('.php')).map(rel).sort();
if (php.join(',') !== '/api/contact-copies.php,/api/contact.php,/api/global-admin-contact-copies.php,/api/global-admin-insights.php,/api/global-admin-moderation.php') bad(`unexpected php files in dist: ${php.join(', ')}`);
// The Global Admin route is for one reader with a token: nothing public may point at it.
for (const f of files.filter((f) => /\.(html|xml|txt|md|json)$/.test(f))) if (/global-admin/.test(readFileSync(f, 'utf8'))) bad(`${rel(f)} mentions the Global Admin route`);
console.log(`contact: form ok, php files in dist: ${php.join(', ')}, result pages noindex and unlisted`);

// The home headline is the largest contentful paint: its font is preloaded and no picture competes with it.
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  if (!/<link rel="preload" href="\/assets\/font\/manrope-var\.woff2" as="font"/.test(home)) bad('home: headline font is not preloaded');
  if (/<img[^>]*fetchpriority="high"/.test(home)) bad('home: no image may be fetched ahead of the headline font');
  if (!/loading="lazy"/.test((home.match(/<figure class="view">[\s\S]*?<img[^>]*>/) || [''])[0])) bad('home: product screens sit under the first screen and must be lazy');
  console.log('lcp: headline font preloaded, product screens lazy');
  // The booking panel: each purpose opens the calendar at 15 minutes with the purpose filled in ("Other" leaves it empty).
  const go = [...home.matchAll(/<a class="btn go go-([a-z]+)" href="([^"]+)">/g)].map((m) => [m[1], new URL(m[2].replace(/&amp;/g, '&'))]);
  if (go.length !== 4 || go.some(([id, u]) => !u.href.startsWith('https://cloudverg.com/productivity/verg-calendar/cloudverg/') || u.searchParams.get('duration') !== '15' || !home.includes(`for="bp-${id}">${u.searchParams.get('topic') || 'Other'}<`))) bad('home: booking panel links do not match its choices');
  console.log(`booking: ${go.length} purposes, each a 15-minute link`);
}

// ProfilePage dates (Google profile page guidance): dateCreated fixed, dateModified is today's build.
for (const pg of ['index.html', 'about/index.html']) {
  const h = readFileSync(join(DIST, pg), 'utf8');
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1])).find((o) => o['@type'] === 'ProfilePage');
  if (!ld) { bad(`${pg}: no ProfilePage`); continue; }
  if (ld.dateCreated !== '2026-11-25' || !/^\d{4}-\d{2}-\d{2}$/.test(ld.dateModified || '') || ld.dateModified < ld.dateCreated) bad(`${pg}: ProfilePage dateCreated/dateModified missing or wrong`);
  if (!ld.mainEntity || !Array.isArray(ld.mainEntity.sameAs) || !ld.mainEntity.sameAs.some((u) => u.includes('linkedin.com/in/markdeleap'))) bad(`${pg}: Person.sameAs lacks LinkedIn`);
}
console.log('profilepage: dateCreated and dateModified present on home and about');

// The Verg case study must name every Verg product the home page shows.
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  const verg = readFileSync(join(DIST, 'work', 'verg-console', 'index.html'), 'utf8');
  const names = [...new Set(home.match(/Verg[A-Z][a-z]+/g) || [])];
  const missing = names.filter((n) => !verg.includes(n));
  if (missing.length) bad(`verg case study does not mention: ${missing.join(', ')}`);
  if (/\bFive products\b/i.test(verg)) bad('verg case study still says five products');
  console.log(`verg: case study covers ${names.length} products shown on home`);
}

// Printed case studies say where they came from; the source line is print-only.
{
  const css = readdirSync(join(DIST, 'assets')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(DIST, 'assets', f), 'utf8')).join('');
  if (!/\.print-only\{display:none\}/.test(css) || !/@media print\{[\s\S]*\.print-only\{display:block!important\}/.test(css)) bad('print-only rules missing');
  for (const slug of readdirSync(join(DIST, 'work')).filter((d) => existsSync(join(DIST, 'work', d, 'index.html')))) {
    const h = readFileSync(join(DIST, 'work', slug, 'index.html'), 'utf8');
    if (!h.includes(`markdeleapking.com/work/${slug}/`) || !h.includes('class="print-only print-src"')) bad(`work/${slug}: no print source line`);
  }
  console.log('print: case studies carry a print-only source line');
}

// Case studies: visible updated date matches Article dateModified, and dates are sane.
for (const slug of readdirSync(join(DIST, 'work')).filter((d) => existsSync(join(DIST, 'work', d, 'index.html')))) {
  const h = readFileSync(join(DIST, 'work', slug, 'index.html'), 'utf8');
  const art = [...h.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1])).find((o) => o['@type'] === 'Article');
  const vis = (h.match(/Updated <time datetime="(\d{4}-\d{2}-\d{2})">/) || [])[1];
  if (!art || !art.datePublished || !art.dateModified || art.dateModified < art.datePublished) bad(`work/${slug}: Article dates missing or reversed`);
  else if (vis !== art.dateModified) bad(`work/${slug}: visible updated date ${vis} differs from dateModified ${art.dateModified}`);
}
console.log('dates: case studies show an updated date that matches Article dateModified');

// Above-the-fold hero must never start invisible: an opacity-0 start delays Largest Contentful Paint.
{
  const css = readdirSync(join(DIST, 'assets')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(DIST, 'assets', f), 'utf8')).join('');
  const fadeFrames = [...css.matchAll(/@keyframes ([\w-]+)\{from\{[^}]*opacity:0/g)].map((m) => m[1]);
  for (const sel of ['.stagger>\\*', '.hero-photo']) {
    const rule = (css.match(new RegExp(sel + '\\{animation:([\\w-]+)')) || [])[1];
    if (rule && fadeFrames.includes(rule)) bad(`${sel.replace(/\\\\/g, '')} starts at opacity 0 (animation ${rule}): delays LCP`);
  }
  console.log('lcp: hero animations do not start invisible');
}

// Web app manifest and icons.
{
  const m = JSON.parse(readFileSync(join(DIST, 'manifest.webmanifest'), 'utf8'));
  const need = ['192x192', '512x512'];
  for (const sz of need) if (!m.icons.some((i) => i.sizes === sz && existsSync(join(DIST, i.src.slice(1))))) bad(`manifest: no ${sz} icon on disk`);
  if (!m.icons.some((i) => i.purpose === 'maskable')) bad('manifest: no maskable icon');
  if (!m.name || !m.start_url || !m.display) bad('manifest: name/start_url/display missing');
  if (!existsSync(join(DIST, 'apple-touch-icon.png'))) bad('apple-touch-icon.png missing');
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  if (!home.includes('<link rel="manifest" href="/manifest.webmanifest">') || !home.includes('<link rel="apple-touch-icon"')) bad('home: manifest or apple-touch-icon link missing');
  console.log('manifest: icons 192, 512, maskable and apple-touch-icon present');
}

// Contact card: valid vCard 3.0 with CRLF lines and the fields a recruiter needs; linked from contact and resume.
{
  const v = readFileSync(join(DIST, 'mark-deleap-king.vcf'), 'utf8');
  const lines = v.split('\r\n');
  if (!v.endsWith('\r\n') || /[^\r]\n/.test(v)) bad('vcf: lines must end with CRLF');
  for (const need of ['BEGIN:VCARD', 'VERSION:3.0', 'FN:Mark DeLeap King', 'N:King;Mark;DeLeap;;', 'END:VCARD']) if (!lines.includes(need)) bad(`vcf: missing ${need}`);
  if (!lines.some((l) => l.startsWith('URL:https://markdeleapking.com/'))) bad('vcf: no site URL');
  if (lines.some((l) => Buffer.byteLength(l) > 75)) bad('vcf: a line exceeds 75 octets (not folded)');
  const unfolded = v.replace(/\r\n /g, '');
  if (!unfolded.includes('NOTE:Message me at https://markdeleapking.com/contact/')) bad('vcf: NOTE did not unfold correctly');
  if (/^(?:item\d+\.)?(?:TEL|EMAIL)/m.test(unfolded)) bad('vcf: holds a phone number or an address');
  if (!unfolded.includes('item1.URL:https://markdeleapking.com/contact/\r\n')) bad('vcf: no link to the contact form');
  for (const pg of ['contact/index.html', 'resume/index.html']) if (!readFileSync(join(DIST, pg), 'utf8').includes('href="/mark-deleap-king.vcf"')) bad(`${pg}: no contact card link`);
  console.log('vcard: valid 3.0, linked from contact and resume');
}

// 404 page: helpful links that all resolve, still noindex.
{
  const nf = readFileSync(join(DIST, '404.html'), 'utf8');
  const links = [...nf.matchAll(/<ul class="nf-list">([\s\S]*?)<\/ul>/g)].flatMap((m) => [...m[1].matchAll(/href="([^"]+)"/g)].map((x) => x[1]));
  if (links.length < 4) bad('404: fewer than 4 suggested pages');
  for (const l of links) if (!existsSync(join(DIST, l, 'index.html'))) bad(`404: suggested link ${l} does not resolve`);
  if (!/<meta name="robots" content="noindex">/.test(nf)) bad('404: lacks noindex');
  console.log(`404: ${links.length} suggested pages, all resolve`);
}

// Atom feed: well-formed enough to parse, one entry per case study and per essay, entry dates match the pages.
{
  const f = readFileSync(join(DIST, 'feed.xml'), 'utf8');
  const entries = [...f.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => m[1]);
  const slugs = readdirSync(join(DIST, 'work')).filter((d) => existsSync(join(DIST, 'work', d, 'index.html')));
  const essays = existsSync(join(DIST, 'writing')) ? readdirSync(join(DIST, 'writing')).filter((d) => existsSync(join(DIST, 'writing', d, 'index.html'))) : [];
  if (!f.startsWith('<?xml') || !f.includes('xmlns="http://www.w3.org/2005/Atom"') || !/<link rel="self"/.test(f)) bad('feed: missing Atom basics');
  if (!f.includes('<title>Mark DeLeap King: writing and case studies</title>')) bad('feed: title must be "Mark DeLeap King: writing and case studies"');
  if (entries.length !== slugs.length + essays.length) bad(`feed: ${entries.length} entries for ${slugs.length} case studies and ${essays.length} essays`);
  for (const e of entries) {
    const [, kind, slug] = e.match(/<id>https:\/\/markdeleapking\.com\/(work|writing)\/([^/]+)\/<\/id>/) || [];
    const upd = (e.match(/<updated>(\d{4}-\d{2}-\d{2})T/) || [])[1];
    const file = kind && join(DIST, kind, slug, 'index.html');
    const page = file && existsSync(file) ? readFileSync(file, 'utf8') : '';
    if (kind === 'work' && !page.includes(`Updated <time datetime="${upd}">`)) bad(`feed: ${slug} updated ${upd} does not match its page`);
    if (kind === 'writing' && !page.includes(`${page.includes('Updated <time datetime=') ? 'Updated' : 'Published'} <time datetime="${upd}">`)) bad(`feed: essay ${slug} updated ${upd} does not match the date on its page`);
    if (!kind) bad('feed: entry id is neither a case study nor an essay');
  }
  for (const d of essays) if (!f.includes(`<id>https://markdeleapking.com/writing/${d}/</id>`)) bad(`feed: lacks essay ${d}`);
  if (/[^\x09\x0A\x0D\x20-\uFFFF]/.test(f) || /&(?!amp;|lt;|gt;|quot;|#)/.test(f)) bad('feed: unescaped characters');
  if (!readFileSync(join(DIST, 'index.html'), 'utf8').includes('type="application/atom+xml"')) bad('home: no feed link');
  console.log(`feed: ${entries.length} entries (${slugs.length} case studies, ${essays.length} essays), dates match pages`);
}

// Speculation rules: valid JSON, same-origin only, never the form endpoint or files.
{
  const r = JSON.parse(readFileSync(join(DIST, 'speculation.json'), 'utf8'));
  const flat = JSON.stringify(r);
  if (!r.prerender || !flat.includes('/api/*') || /https?:\/\//.test(flat)) bad('speculation.json: must be same-origin and exclude /api/*');
  console.log('speculation: rules exclude /api and files');
}

// Typography: balanced headings and pretty body text (Baseline text-wrap), so titles never end on a lonely word.
{
  const css = readdirSync(join(DIST, 'assets')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(DIST, 'assets', f), 'utf8')).join('');
  if (!/h1,h2,h3[^{]*\{text-wrap:balance\}/.test(css) || !/\.lede,p,li\{text-wrap:pretty\}/.test(css)) bad('css: text-wrap balance/pretty rules missing');
  console.log('type: text-wrap balance on headings, pretty on body');
}

// Person credentials in JSON-LD must match the resume's Education list, nothing more.
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  const resume = readFileSync(join(DIST, 'resume', 'index.html'), 'utf8');
  const ld = [...home.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1])).find((o) => o['@type'] === 'ProfilePage');
  const creds = ld?.mainEntity?.hasCredential || [];
  if (creds.length !== 5) bad(`person: expected 5 credentials, found ${creds.length}`);
  for (const c of creds) {
    const issuer = c.recognizedBy?.name?.replace(' Inc.', '').replace('International Project Management Association', 'IPMA');
    const key = c.name.split(' ')[0];
    if (!resume.includes(key) || (issuer && !resume.includes(issuer.split(' ')[0]))) bad(`person: credential "${c.name}" (${issuer}) not on the resume`);
  }
  console.log(`person: ${creds.length} credentials, all on the resume`);
  const occ = ld?.mainEntity?.hasOccupation;
  if (occ?.['@type'] !== 'Occupation' || !/^\d{2}-\d{4}\.\d{2}$/.test(occ?.occupationalCategory?.codeValue || '') || occ?.occupationalCategory?.inCodeSet?.name !== 'O*NET-SOC') bad('person: hasOccupation with an O*NET-SOC code is missing');
  else if (!occ.skills || !home.includes(occ.skills.split(', ')[0])) bad('person: occupation skills do not match the visible skills');
  else console.log(`person: occupation ${occ.name} (${occ.occupationalCategory.codeValue})`);
}

// Contact form: phone keyboards and autofill behave (no capitalised or autocorrected email, Next key between fields).
{
  const c = readFileSync(join(DIST, 'contact', 'index.html'), 'utf8');
  const field = (n) => (c.match(new RegExp(`<(?:input|textarea)[^>]*name="${n}"[^>]*>`)) || [''])[0];
  const want = { name: ['autocomplete="name"', 'autocapitalize="words"', 'enterkeyhint="next"'], email: ['type="email"', 'autocomplete="email"', 'autocapitalize="off"', 'spellcheck="false"', 'enterkeyhint="next"'], company: ['autocomplete="organization"'], message: ['autocapitalize="sentences"'] };
  for (const [n, attrs] of Object.entries(want)) for (const a of attrs) if (!field(n).includes(a)) bad(`contact form: ${n} lacks ${a}`);
  console.log('form: autofill and phone keyboard hints set');
}

// Link previews: every indexable top-level page has its own Open Graph image, and it exists.
{
  const seen = new Map();
  const essayDirs = existsSync(join(DIST, 'writing')) ? readdirSync(join(DIST, 'writing')).filter((d) => existsSync(join(DIST, 'writing', d, 'index.html'))) : [];
  for (const pg of ['index.html', 'work/index.html', 'range/index.html', 'resume/index.html', 'about/index.html', 'contact/index.html', 'experience/index.html', 'leadership/index.html', 'writing/index.html', 'advisory/index.html', 'teardown/index.html', 'now/index.html', 'brief/index.html', 'speaking/index.html', 'interview/index.html', 'reference/index.html', ...essayDirs.map((d) => `writing/${d}/index.html`)]) {
    const h = readFileSync(join(DIST, pg), 'utf8');
    const og = (h.match(/<meta property="og:image" content="https:\/\/markdeleapking\.com([^"]+)"/) || [])[1];
    if (!og || !existsSync(join(DIST, og))) { bad(`${pg}: og:image missing or not on disk (${og})`); continue; }
    if (seen.has(og)) bad(`${pg}: shares og:image ${og} with ${seen.get(og)}`);
    seen.set(og, pg);
  }
  console.log(`og: ${seen.size} top-level pages and essays with distinct preview images`);
}

// Sitemap lastmod comes from content/page-dates.json (changes only with content), and ProfilePage agrees.
{
  const dates = JSON.parse(readFileSync(join(DIST, '..', 'content', 'page-dates.json'), 'utf8'));
  const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  for (const [, loc, mod] of sm.matchAll(/<loc>https:\/\/markdeleapking\.com([^<]*)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) {
    if (loc === '/work.json' || loc === '/work/feed.xml') continue; // feeds follow the newest proof date, not page-dates.json
    if (!dates[loc] || dates[loc].modified !== mod) bad(`sitemap: ${loc} lastmod ${mod} differs from page-dates.json`);
  }
  for (const [pg, path] of [['index.html', '/'], ['about/index.html', '/about/']]) {
    const m = (readFileSync(join(DIST, pg), 'utf8').match(/"@type":"ProfilePage"[^<]*?"dateModified":"([^"]+)"/) || [])[1];
    if (m !== dates[path]?.modified) bad(`${pg}: ProfilePage dateModified ${m} differs from page date ${dates[path]?.modified}`);
  }
  for (const slug of readdirSync(join(DIST, 'work')).filter((d) => existsSync(join(DIST, 'work', d, 'index.html')))) {
    const vis = (readFileSync(join(DIST, 'work', slug, 'index.html'), 'utf8').match(/Updated <time datetime="([^"]+)">/) || [])[1];
    if (dates[`/work/${slug}/`] && dates[`/work/${slug}/`].modified < vis) bad(`sitemap: /work/${slug}/ lastmod older than its visible updated date`);
  }
  console.log(`dates: sitemap lastmod and ProfilePage follow content changes (${new Set(Object.values(dates).map((d) => d.modified)).size} distinct dates)`);
}

// llms-full.txt: every indexable page present, with its h1, no HTML left, linked from llms.txt.
{
  const full = readFileSync(join(DIST, 'llms-full.txt'), 'utf8');
  const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  for (const [, loc] of sm.matchAll(/<loc>([^<]+)<\/loc>/g)) if (!/\.(json|xml)$/.test(loc) && !loc.endsWith('/shop/brief-pack') && !full.includes(`## Page: ${loc}\n`)) bad(`llms-full: missing ${loc}`);
  if (/<[a-z][^>]*>/i.test(full)) bad('llms-full: HTML tags left in the text');
  if (!full.includes('## Mark DeLeap King') || !full.includes('VergProof')) bad('llms-full: expected content missing');
  if (!readFileSync(join(DIST, 'llms.txt'), 'utf8').includes('/llms-full.txt')) bad('llms.txt: no link to llms-full.txt');
  console.log(`llms-full: ${(full.length / 1024).toFixed(0)} KB covering every sitemap page`);
}

// High-contrast preference: muted text and borders strengthen, gradient text turns solid.
{
  const css = readdirSync(join(DIST, 'assets')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(DIST, 'assets', f), 'utf8')).join('');
  const at = css.indexOf('@media (prefers-contrast:more)');
  const block = at < 0 ? '' : css.slice(at, at + 700);
  if (!/--muted:/.test(block) || !/\.num\{background:none/.test(block)) bad('css: prefers-contrast:more block missing or incomplete');
  console.log('contrast: prefers-contrast:more strengthens muted text, borders and gradient text');
}

// Every page a reader can finish on offers a way to reach out (the contact form), not only LinkedIn.
{
  const finish = ['index.html', 'about/index.html', 'range/index.html', 'experience/index.html', 'leadership/index.html', 'writing/index.html', 'advisory/index.html', 'teardown/index.html', 'now/index.html', 'speaking/index.html', ...readdirSync(join(DIST, 'writing')).filter((d) => existsSync(join(DIST, 'writing', d, 'index.html'))).map((d) => `writing/${d}/index.html`), ...readdirSync(join(DIST, 'work')).filter((d) => existsSync(join(DIST, 'work', d, 'index.html'))).map((d) => `work/${d}/index.html`)];
  for (const pg of finish) {
    const h = readFileSync(join(DIST, pg), 'utf8');
    const main = (h.match(/<main[\s\S]*?<\/main>/) || [''])[0];
    if (!/class="btn[^"]*" href="\/contact\/(\?topic=[a-z]+(&amp;from=\/(writing|guides|work)\/[a-z0-9-]+\/)?)?"/.test(main)) bad(`${pg}: no contact button in the page body`);
  }
  console.log(`cta: ${finish.length} pages end with a contact button`);
  // Essay and guide endings: "Ask me about this" names the piece, and the contact form knows its title.
  const contactPage = readFileSync(join(DIST, 'contact', 'index.html'), 'utf8');
  const piecesAttr = (contactPage.match(/data-pieces="([^"]*)"/) || [, ''])[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  let pieces = {};
  try { pieces = JSON.parse(piecesAttr || '{}'); } catch { bad('/contact/: data-pieces is not JSON'); }
  if (!/name="ref"/.test(contactPage) || !/id="c-ref-note"[^>]*hidden/.test(contactPage)) bad('/contact/: no ref field or hidden note');
  let asks = 0;
  for (const kind of ['writing', 'guides']) {
    for (const d of readdirSync(join(DIST, kind)).filter((x) => existsSync(join(DIST, kind, x, 'index.html')))) {
      const from = `/${kind}/${d}/`;
      if (!readFileSync(join(DIST, kind, d, 'index.html'), 'utf8').includes(`href="/contact/?topic=advisory&amp;from=${from}">Ask me about this</a>`)) { bad(`${from}: no Ask me about this link`); continue; }
      if (!pieces[from]) bad(`${from}: missing from the contact form's data-pieces`);
      asks++;
    }
  }
  for (const d of readdirSync(join(DIST, 'work')).filter((x) => existsSync(join(DIST, 'work', x, 'index.html')))) {
    const from = `/work/${d}/`;
    if (!['build', 'program'].some((w) => readFileSync(join(DIST, 'work', d, 'index.html'), 'utf8').includes(`href="/contact/?topic=advisory&amp;from=${from}">Ask me about this ${w}</a>`))) bad(`${from}: no Ask me about this build link`);
    else if (!pieces[from]) bad(`${from}: missing from the contact form's data-pieces`);
    else asks++;
  }
  console.log(`ask: ${asks} essays, guides and case studies end with an ask link`);
  // /advisory/: advisory and board work as Service JSON-LD from the person, one per offer section.
  const adv = readFileSync(join(DIST, 'advisory', 'index.html'), 'utf8');
  const lds = [...adv.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { try { const j = JSON.parse(m[1]); return Array.isArray(j) ? j : [j]; } catch { bad('/advisory/: JSON-LD does not parse'); return []; } });
  const svcs = lds.filter((x) => x['@type'] === 'Service');
  for (const id of ['contract', 'advisory', 'board']) {
    const sv = svcs.find((x) => x['@id'] === `https://markdeleapking.com/advisory/#${id}`);
    if (!sv) bad(`/advisory/: no Service JSON-LD for #${id}`);
    else if (!sv.provider || sv.provider['@id'] !== 'https://markdeleapking.com/#person' || !(sv.hasOfferCatalog?.itemListElement || []).length || !adv.includes(`id="${id}"`)) bad(`/advisory/: Service #${id} lacks provider, offers or its section`);
  }
  console.log(`services: ${svcs.length} Service entries on /advisory/`);
  // /teardown/: the price a reader sees is the price in the markup, and both ways in and out are linked.
  const td = readFileSync(join(DIST, 'teardown', 'index.html'), 'utf8');
  const price = (td.match(/"price":"(\d+)","priceCurrency":"USD"/) || [])[1];
  if (!price || !td.includes(`It costs $${price}.`) || !td.includes(`payment link for $${price} `)) bad('/teardown/: shown price and markup price differ');
  if (!td.includes('href="/contact/?topic=teardown"')) bad('/teardown/: no contact link');
  if (!adv.includes('href="/teardown/"')) bad('/advisory/: no link to /teardown/');
}

// Links that open a new tab say so to screen readers (WCAG technique G201), and keep rel=noopener.
{
  let n = 0;
  for (const f of files.filter((x) => x.endsWith('.html'))) {
    const h = readFileSync(f, 'utf8');
    for (const [a] of h.matchAll(/<a [^>]*target="_blank"[^>]*>[\s\S]*?<\/a>/g)) {
      n++;
      if (!/rel="[^"]*noopener/.test(a)) bad(`${rel(f)}: new-tab link without rel=noopener`);
      if (!/<span class="sr">[^<]*new tab[^<]*<\/span>/.test(a)) bad(`${rel(f)}: new-tab link does not announce it: ${a.replace(/<[^>]+>/g, '').slice(0, 40)}`);
    }
  }
  console.log(`newtab: ${n} new-tab links announce themselves`);
}

// Home Results band: six cards, each linking to a role id that exists on /experience/.
{
  const h = readFileSync(join(DIST, 'index.html'), 'utf8');
  const exp = readFileSync(join(DIST, 'experience', 'index.html'), 'utf8');
  const band = (h.match(/<ul class="results">[\s\S]*?<\/ul>/) || [''])[0];
  const links = [...band.matchAll(/<li><a href="\/experience\/#([a-z-]+)"/g)].map((m) => m[1]);
  if (links.length !== 6) bad(`home: Results band has ${links.length} cards (want 6)`);
  for (const id of links) if (!exp.includes(`id="${id}"`)) bad(`home: Results link #${id} has no target on /experience/`);
  if (!h.includes('href="#results"')) bad('home: on-this-page nav missing Results');
  console.log(`results: ${links.length} cards, all role links resolve`);
}

// Home has an 'On this page' nav near the top whose anchors all exist (long page on phones).
{
  const h = readFileSync(join(DIST, 'index.html'), 'utf8');
  const nav = (h.match(/<nav class="wrap onpage" aria-label="On this page">[\s\S]*?<\/nav>/) || [''])[0];
  const ids = [...nav.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  if (ids.length < 5) bad('home: on-this-page nav missing or short');
  for (const id of ids) if (!new RegExp(`id="${id}"`).test(h)) bad(`home: on-this-page link #${id} has no target`);
  if (h.indexOf('aria-label="On this page"') > h.indexOf('id="products"')) bad('home: on-this-page nav must come before the products section');
  console.log(`onpage: ${ids.length} jump links, all targets exist`);
}

// Range: full proof lives on /range/ (all 17 rows); home shows the compact list and links there.
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8'), range = readFileSync(join(DIST, 'range', 'index.html'), 'utf8');
  const rows = (range.match(/class="rcard"/g) || []).length, proofs = (range.match(/class="proof"/g) || []).length;
  if (rows < 14 || proofs !== rows) bad(`range: ${rows} disciplines but ${proofs} proofs on /range/`);
  if ((home.match(/class="rcard"/g) || []).length !== rows) bad('home: range list does not show every discipline');
  if (!home.includes('href="/range/">See the proof for every discipline</a>')) bad('home: no link to the proof on /range/');
  console.log(`range: ${rows} disciplines on home, proof for each on /range/`);
}

// After sending a message, the visitor gets useful next steps (contact card, resume, a case study), all resolving.
{
  const h = readFileSync(join(DIST, 'contact', 'sent', 'index.html'), 'utf8');
  for (const href of ['/mark-deleap-king.vcf', '/resume/', '/work/verg-console/']) {
    if (!h.includes(`href="${href}"`)) bad(`contact/sent: missing next step ${href}`);
    if (!existsSync(join(DIST, href.endsWith('/') ? href + 'index.html' : href))) bad(`contact/sent: ${href} does not resolve`);
  }
  console.log('sent: next steps after a message are present and resolve');
}

// Phone appears only on the resume (print-only) and in the contact card, never as visible web text.
for (const f of files.filter((x) => x.endsWith('.html'))) {
  const h = readFileSync(f, 'utf8');
  if (/444-5708|samarth\.mark|700-2814/.test(h)) bad(`${rel(f)}: our address or phone number on a web page (the contact form is the one way to write)`);
}

// security.txt (RFC 9116): required fields present and Expires within a year.
{
  const f = join(DIST, '.well-known', 'security.txt');
  if (!existsSync(f)) bad('/.well-known/security.txt missing');
  else {
    const t = readFileSync(f, 'utf8');
    const exp = (t.match(/^Expires: (.+)$/m) || [])[1];
    const days = exp ? (Date.parse(exp) - Date.now()) / 86400000 : -1;
    if (!/^Contact: https:\/\//m.test(t)) bad('security.txt: no https Contact');
    if (!(days > 30 && days < 366)) bad(`security.txt: Expires not between 30 and 365 days out (${exp})`);
    console.log(`security.txt: ok, expires in ${Math.round(days)} days`);
  }
}

// Executive-site structure: new pages exist, essays are listed everywhere, nothing reads like a job hunt.
{
  const rd = (p) => readFileSync(join(DIST, p), 'utf8');
  const mainOf = (h) => (h.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  for (const p of ['experience', 'leadership', 'writing', 'advisory', 'now']) if (!existsSync(join(DIST, p, 'index.html'))) bad(`/${p}/ missing`);
  const nav = (rd('index.html').match(/<nav aria-label="Main">[\s\S]*?<\/nav>/) || [''])[0];
  for (const [h, t] of [['/experience/', 'Experience'], ['/work/', 'Work'], ['/leadership/', 'Leadership'], ['/writing/', 'Writing'], ['/advisory/', 'Working with me'], ['/about/', 'About'], ['/contact/', 'Contact']]) if (!nav.includes(`<a href="${h}"`) || !nav.includes(`>${t}</a>`)) bad(`nav: lacks ${t} (${h})`);
  const foot = (rd('index.html').match(/<footer[\s\S]*?<\/footer>/) || [''])[0];
  for (const h of ['/now/', '/resume/', '/range/', '/feed.xml']) if (!foot.includes(`href="${h}"`)) bad(`footer: lacks ${h}`);

  // Essays: listed on /writing/, in the sitemap, llms.txt and the feed, with the gist box and own preview image.
  const essays = existsSync(join(DIST, 'writing')) ? readdirSync(join(DIST, 'writing')).filter((d) => existsSync(join(DIST, 'writing', d, 'index.html'))) : [];
  const idx = rd('writing/index.html'), sm = rd('sitemap.xml'), ll = rd('llms.txt'), fd = rd('feed.xml');
  const today = new Date().toISOString().slice(0, 10);
  for (const d of essays) {
    const h = rd(`writing/${d}/index.html`), u = `https://markdeleapking.com/writing/${d}/`;
    if (!idx.includes(`href="/writing/${d}/"`)) bad(`/writing/ does not list ${d}`);
    if (!sm.includes(`<loc>${u}</loc>`)) bad(`sitemap lacks essay ${d}`);
    if (!ll.includes(`(${u})`)) bad(`llms.txt lacks essay ${d}`);
    if (!fd.includes(`<id>${u}</id>`)) bad(`feed lacks essay ${d}`);
    if (!/<aside class="inshort"[^>]*><h2[^>]*>The gist<\/h2><ul>(?:<li>[\s\S]*?<\/li>)+<\/ul><\/aside>/.test(h)) bad(`essay ${d}: no gist box with takeaways`);
    const sections = (mainOf(h).match(/<section id="/g) || []).length;
    if (sections >= 4 && !/<nav class="toc"[^>]*aria-label="In this essay"/.test(h)) bad(`essay ${d}: ${sections} sections but no table of contents`);
    if (!/class="eyebrow">[^<]+<\/p><h1>/.test(h) || !/Published <time datetime="\d{4}-\d{2}-\d{2}">[^<]+<\/time> · \d+ min read/.test(h)) bad(`essay ${d}: tag eyebrow or meta line missing`);
    const art = [...h.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1])).find((o) => o['@type'] === 'Article');
    const vis = (h.match(/Published <time datetime="(\d{4}-\d{2}-\d{2})">/) || [])[1];
    if (!art || art.author?.['@id'] !== 'https://markdeleapking.com/#person' || art.datePublished !== vis || art.dateModified < art.datePublished) bad(`essay ${d}: Article author/dates wrong`);
    if (art && art.datePublished > today) bad(`essay ${d}: published ${art.datePublished} is in the future`);
    const og = (h.match(/<meta property="og:image" content="https:\/\/markdeleapking\.com([^"]+)"/) || [])[1];
    if (og !== `/og/essay-${d}.png`) bad(`essay ${d}: og:image is ${og}, expected its own /og/essay-${d}.png (run scripts/og.mjs)`);
    if (/\$\d/.test(mainOf(h))) bad(`essay ${d}: dollar figure`);
  }
  // Pages that must not read as a job hunt.
  const hunt = [/Open to roles/i, /looking for/i, /What I am looking for/i, /Talk to me about a role/i];
  const watch = ['index.html', 'about/index.html', 'advisory/index.html', 'experience/index.html', 'leadership/index.html', 'now/index.html', 'writing/index.html', ...readdirSync(join(DIST, 'work')).filter((d) => existsSync(join(DIST, 'work', d, 'index.html'))).map((d) => `work/${d}/index.html`), ...essays.map((d) => `writing/${d}/index.html`)];
  for (const pg of watch) { const h = rd(pg); for (const re of hunt) if (re.test(h)) bad(`${pg}: contains "${re.source}"`); }
  // Dollar figures stay off the new pages (owner rule).
  for (const pg of ['experience/index.html', 'leadership/index.html', 'advisory/index.html', 'now/index.html', 'index.html']) if (/\$\d/.test(mainOf(rd(pg)))) bad(`${pg}: dollar figure`);
  // Home: no open-to-roles eyebrow, hero lede, proof row, sections in order, under the html budget.
  const hm = rd('index.html');
  const order = ['id="career"', 'id="products"', 'id="lead"', 'id="writing"', 'id="contact"'].map((x) => hm.indexOf(x));
  if (order.some((i) => i < 0) || order.some((v, i) => i && v < order[i - 1])) bad(`home: sections out of order or missing (${order.join(', ')})`);
  if (!/<ul class="proofs">(?:<li><span class="pv">[^<]+<\/span><span class="pl">[^<]+<\/span><\/li>)+<\/ul>/.test(hm)) bad('home: proof row missing');
  if (!/<p class="currently">/.test(hm)) bad('home: Currently line missing');
  const tl = (hm.match(/href="\/experience\/#[a-z0-9-]+"/g) || []).length;
  if (tl < 1) bad('home: timeline does not link to /experience/#role');
  for (const m of hm.matchAll(/href="\/experience\/#([a-z0-9-]+)"/g)) if (!rd('experience/index.html').includes(`id="${m[1]}"`)) bad(`home: /experience/#${m[1]} has no target`);
  const exp = rd('experience/index.html');
  const roleIds = [...exp.matchAll(/<section class="role" id="([^"]+)"/g)].map((m) => m[1]);
  const tocIds = [...(exp.match(/<nav class="toc toc-roles"[\s\S]*?<\/nav>/) || [''])[0].matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  if (!roleIds.length || roleIds.join() !== tocIds.join()) bad(`experience: table of contents (${tocIds}) does not match the role sections (${roleIds})`);
  for (const id of roleIds) { const i = exp.indexOf(`id="${id}"`); const chunk = exp.slice(i, exp.indexOf('</section>', i)); for (const h of ['Context', 'Mandate', 'What I did', 'What it taught me']) if (!chunk.includes(`<h3>${h}</h3>`)) bad(`experience: ${id} lacks ${h}`); }
  // About: bios in three lengths, working together block.
  const ab = rd('about/index.html');
  if ((ab.match(/<details class="bio">/g) || []).length !== 3 || !/<h2 id="bios-h">Bios for introductions<\/h2>/.test(ab)) bad('about: three bios in <details> missing');
  if (!/<h2 id="wt-h">Working together<\/h2>/.test(ab)) bad('about: Working together block missing');
  // Contact: new lede and first option label, value unchanged.
  const ct = rd('contact/index.html');
  if (!ct.includes('Executive roles, contract work, advisory work, board conversations or an introduction: send this form. It comes to me, and I answer by email.') || !ct.includes('<option value="role">An executive role</option>')) bad('contact: lede or first option not updated');
  // Advisory: offers with anchors, engagement, FAQ in details, no script.
  const ad = rd('advisory/index.html');
  if (!/<section class="offer" id="[a-z0-9-]+"/.test(ad) || !/<ol class="steps">/.test(ad) || !/<details><summary>/.test(ad)) bad('advisory: offers, engagement or FAQ missing');
  // Now: updated date and the nownownow link once.
  const nw = rd('now/index.html');
  if (!/Updated <time datetime="\d{4}-\d{2}-\d{2}">/.test(nw) || (nw.match(/nownownow\.com\/about/g) || []).length !== 1) bad('now: updated date or nownownow link wrong');
  console.log(`structure: ${essays.length} essays, ${roleIds.length} roles, nav and footer links, no job-hunt phrasing`);
}

// Search credibility: book page, author boxes, structured data depth, internal links, titles, IndexNow.
{
  const { SITE, WRITING } = await import('../src/site.mjs');
  const { ROLES, BYLINE } = await import('../src/career.mjs');
  const rd = (p) => readFileSync(join(DIST, p), 'utf8');
  const mainOf = (h) => (h.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  const lds = (h) => [...h.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const essays = readdirSync(join(DIST, 'writing')).filter((d) => existsSync(join(DIST, 'writing', d, 'index.html')));
  const cases = readdirSync(join(DIST, 'work')).filter((d) => existsSync(join(DIST, 'work', d, 'index.html')));
  const personId = 'https://markdeleapking.com/#person';

  // Book page and Book JSON-LD; linked from home, about, writing and the footer.
  if (!existsSync(join(DIST, 'book', 'index.html'))) bad('/book/ missing');
  else {
    const b = rd('book/index.html');
    const book = lds(b).find((o) => o['@type'] === 'Book');
    if (!book) bad('/book/: no Book JSON-LD');
    else {
      if (book.name !== 'Perceptions & Realities' || book.author?.['@id'] !== personId || book.author?.name !== 'Mark DeLeap King') bad('/book/: Book name or author wrong');
      if (!book.sameAs?.includes(SITE.book) || book.url !== 'https://markdeleapking.com/book/' || !/^\d{4}(-\d{2}-\d{2})?$/.test(book.datePublished || '') || !book.datePublished.startsWith('2025')) bad('/book/: Book url, sameAs link or 2025 date wrong');
      if (!/^\d{13}$/.test(book.isbn || '') || !(book.numberOfPages > 0)) bad('/book/: Book isbn or numberOfPages missing');
    }
    if (!b.includes(`href="${SITE.book}"`)) bad('/book/: no link to the book listing');
    if (!lds(b).some((o) => o['@type'] === 'BreadcrumbList')) bad('/book/: no BreadcrumbList');
  }
  for (const pg of ['index.html', 'about/index.html', 'writing/index.html']) if (!/href="\/book\/"/.test(mainOf(rd(pg)))) bad(`${pg}: no link to /book/ in the page body`);
  if (!/<footer[\s\S]*href="\/book\/"[\s\S]*<\/footer>/.test(rd('index.html'))) bad('footer: no link to /book/');

  // Author box on every essay, case study and the book page.
  const box = (h) => (h.match(/<aside class="authorbox"[\s\S]*?<\/aside>/) || [''])[0];
  for (const pg of [...essays.map((d) => `writing/${d}/index.html`), ...cases.map((d) => `work/${d}/index.html`), 'book/index.html']) {
    const a = box(rd(pg));
    const first = BYLINE.split('.')[0];
    if (!a) { bad(`${pg}: no author box`); continue; }
    if (!/<img src="[^"]+" width="\d+" height="\d+" alt="Mark DeLeap King"/.test(a) || !a.includes('Mark DeLeap King</a>') || !a.includes(first)) bad(`${pg}: author box lacks photo, name or bio`);
    for (const h of ['/experience/', '/about/', SITE.linkedin]) if (!a.includes(`href="${h}"`)) bad(`${pg}: author box does not link ${h}`);
    if (!a.includes('rel="author"')) bad(`${pg}: author box name link lacks rel=author`);
    if (!a.includes(`<p>${BYLINE.replace(/&/g, '&amp;')}</p>`)) bad(`${pg}: author box does not carry the short BYLINE`);
    if (!/<\/aside>\s*<\/article>/.test(rd(pg).replace(/\s+/g, ' ').replace(/<\/aside> <\/article>/, '</aside></article>'))) bad(`${pg}: author box is not at the end of the article`);
  }

  // Article JSON-LD depth on essays and case studies; Person alumniOf includes Agennix; ItemList on /writing/ and /work/.
  for (const [dir, list] of [['writing', essays], ['work', cases]]) for (const d of list) {
    const h = rd(`${dir}/${d}/index.html`);
    const art = lds(h).find((o) => o['@type'] === 'Article');
    for (const k of ['keywords', 'articleSection', 'wordCount', 'about', 'isPartOf', 'dateModified', 'datePublished', 'headline', 'image']) if (!art || art[k] == null) bad(`${dir}/${d}: Article lacks ${k}`);
    if (art && (art.isPartOf?.['@id'] !== 'https://markdeleapking.com/#website' || !(art.wordCount > 100) || art.keywords !== art.articleSection || !art.about?.name)) bad(`${dir}/${d}: Article keywords, wordCount, about or isPartOf wrong`);
  }
  const home = lds(rd('index.html')).find((o) => o['@type'] === 'ProfilePage');
  if (!home.mainEntity.alumniOf.some((o) => o.name === 'Agennix')) bad('Person alumniOf lacks Agennix');
  for (const [pg, items] of [['writing/index.html', essays.map((d) => `/writing/${d}/`)], ['work/index.html', cases.map((d) => `/work/${d}/`)]]) {
    const il = lds(rd(pg)).find((o) => o['@type'] === 'ItemList');
    if (!il) { bad(`${pg}: no ItemList`); continue; }
    const urls = il.itemListElement.map((x) => x.url.replace('https://markdeleapking.com', ''));
    if (il.numberOfItems !== items.length || urls.length !== items.length || items.some((u) => !urls.includes(u))) bad(`${pg}: ItemList does not list every page (${urls.length} of ${items.length})`);
    il.itemListElement.forEach((x, i) => { if (x.position !== i + 1 || x['@type'] !== 'ListItem' || !x.name) bad(`${pg}: ItemList item ${i + 1} malformed`); });
    for (const u of urls) if (!existsSync(join(DIST, u, 'index.html'))) bad(`${pg}: ItemList url ${u} does not resolve`);
  }

  // Home: Career at a glance (three most recent employers, with years) and the Writing band (essays, LinkedIn articles, book).
  const hm = rd('index.html');
  const gl = (hm.match(/<section class="wrap glance"[\s\S]*?<\/section>/) || [''])[0];
  if (!gl || gl.indexOf('class="glance"') > -1 && false) bad('home: no Career at a glance');
  for (const r of ROLES.slice(0, 3)) {
    const org = r.org.replace(/ \(.*\)$/, '');
    if (!gl.includes(`<strong>${org.replace(/&/g, '&amp;')}</strong>`) || !gl.includes(`href="/experience/#${r.id}"`) || !/\d{4} to (present|\d{4})/.test(gl)) bad(`home: glance lacks ${org} with years`);
  }
  if (!(gl && hm.indexOf('id="glance-h"') < hm.indexOf('class="proofs"'))) bad('home: glance strip must come before the proof row');
  const wb = (hm.match(/<div class="wband">[\s\S]*?<\/section><\/div>/) || [''])[0];
  if (!wb) bad('home: Writing band missing');
  for (const [, u] of WRITING) if (!wb.includes(`href="${u}"`)) bad(`home: Writing band lacks LinkedIn article ${u}`);
  if (!wb.includes('href="/book/"') || !wb.includes('Perceptions &amp; Realities')) bad('home: Writing band lacks the book');
  // Every essay appears once in the home writing section: three Start-here cards, the rest under More essays.
  const wsec = hm.slice(hm.indexOf('id="writing" aria-labelledby'), hm.indexOf('id="contact" aria-labelledby'));
  const startCards = (wsec.match(/<ul class="cards cards-3">[\s\S]*?<\/ul>/) || [''])[0];
  if (!/<h3 id="wb-new-h">More essays<\/h3>/.test(hm) || /Newest essays/.test(hm)) bad('home: writing band must be titled More essays');
  if ((startCards.match(/<li class="card">/g) || []).length !== 3) bad('home: Start here must hold three essay cards');
  for (const d of essays) {
    const n = (wsec.match(new RegExp(`href="/writing/${d}/"`, 'g')) || []).length;
    if (n !== 1) bad(`home: essay ${d} appears ${n} times in the writing section (want once)`);
  }
  // 59 KB since the VergMail, VergCache and VergPerf cards (2026-12-06); 58 KB since the shop card (2026-12-05); the hard limit stays 60 KB.
  // 60 KB since the OneLifeVibe partner strip and ad slot placeholders (2026-12-08); the home page is still one request of compressed HTML.
  // 64 KB since the full fleet gallery (2026-12-09).
  // 80 KB since the round 2 screen switcher and photographs (2026-12-11).
  // 84 KB since the VergAI Plan, VergWatchdog, Verg-GOD and Verg Calendar cards (2026-12-21); 88 KB with the services band (2026-12-29).
  if (Buffer.byteLength(hm) > 88 * 1024) bad('home: html over 88 KB');

  // Internal links: role <-> essays, case study -> essays.
  const exp = rd('experience/index.html');
  let inv = 0;
  for (const d of essays) {
    const h = rd(`writing/${d}/index.html`);
    for (const m of h.matchAll(/<a href="\/experience\/#([a-z0-9-]+)">[^<]*<\/a>/g)) {
      const role = m[1]; inv++;
      const sec = (exp.match(new RegExp(`<section class="role" id="${role}"[\\s\\S]*?</section>`)) || [''])[0];
      if (!sec.includes(`href="/writing/${d}/"`)) bad(`experience: role ${role} does not link essay ${d} that cites it`);
    }
    const rel = [...(h.match(/<section class="related" aria-labelledby="rel-h">[\s\S]*?<\/section>/) || [''])[0].matchAll(/href="\/experience\/#([a-z0-9-]+)"/g)].map((m) => m[1]);
    for (const role of rel) if (!/<h2 id="rel-exp-h">Related experience<\/h2>/.test(h) || !h.includes(`<li><a href="/experience/#${role}">`)) bad(`essay ${d}: cites role ${role} but has no Related experience entry`);
  }
  if (!/class="role-essays"/.test(exp)) bad('experience: no role lists the essays that cite it');
  const expected = { 'ai-native-engineering': ['leading-ai-agents', 'ai-spend-ceiling'], 'running-the-fleet': ['small-releases'], 'verg-console': ['security-you-can-keep'], 'onelifevibe-platform': ['security-you-can-keep'] };
  for (const c of cases) {
    const h = rd(`work/${c}/index.html`);
    const sec = (h.match(/<section class="related"[\s\S]*?<\/section>/) || [''])[0];
    if (!/href="\/writing\/[a-z0-9-]+\/"/.test(sec)) bad(`work/${c}: no related essay links`);
    for (const e of expected[c] || []) if (!sec.includes(`href="/writing/${e}/"`)) bad(`work/${c}: lacks essay ${e}`);
  }

  // Titles: unique, carry the name, about 60 characters; descriptions 120 to 160 characters. Indexable pages only.
  let tn = 0;
  for (const f of htmls) {
    const h = readFileSync(f, 'utf8'); if (/<meta name="robots" content="noindex">/.test(h)) continue;
    const t = (h.match(/<title>([^<]+)<\/title>/) || [])[1].replace(/&amp;/g, '&'), d = (h.match(/<meta name="description" content="([^"]+)"/) || [])[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
    tn++;
    if (!/Mark (DeLeap )?King/.test(t)) bad(`${rel(f)}: title lacks the name`);
    if (t.length > 62) bad(`${rel(f)}: title is ${t.length} characters`);
    if (d.length < 120 || d.length > 160) bad(`${rel(f)}: description is ${d.length} characters (want 120 to 160)`);
  }

  // IndexNow: key file served, key shared with deploy.sh, ping runs after the smoke test and never fails the deploy.
  const key = readFileSync(join(dirname(DIST), 'deploy', 'indexnow.key'), 'utf8').trim();
  const dep = readFileSync(join(dirname(DIST), 'scripts', 'deploy.sh'), 'utf8');
  if (!/^[A-Za-z0-9-]{8,128}$/.test(key) || !existsSync(join(DIST, `${key}.txt`)) || readFileSync(join(DIST, `${key}.txt`), 'utf8') !== key || !existsSync(join(DIST, 'indexnow-key.txt')) || readFileSync(join(DIST, 'indexnow-key.txt'), 'utf8') !== key) bad('indexnow: key file missing from dist or does not hold the key');
  if (!dep.includes('https://api.indexnow.org/indexnow') || !dep.includes('deploy/indexnow.key') || !/\\"host\\"[\s\S]*\\"key\\"[\s\S]*\\"keyLocation\\"[\s\S]*\\"urlList\\"/.test(dep) || !/application\/json/.test(dep)) bad('indexnow: deploy.sh lacks the IndexNow POST (host, key, keyLocation, urlList)');
  if (dep.indexOf('sh scripts/smoke.sh') < 0 || dep.indexOf('indexnow || echo') < dep.indexOf('sh scripts/smoke.sh')) bad('indexnow: ping must come after the smoke test');
  if (!/indexnow \|\| echo/.test(dep)) bad('indexnow: ping must never fail the deploy');
  console.log(`credibility: book page + Book JSON-LD, ${essays.length + cases.length + 1} author boxes, ItemLists, ${inv} essay-to-role links inverted, ${tn} titles and descriptions in range, IndexNow wired`);
}

// Home h1 is the name; brief and speaking pages, their PDFs and links; closing headings; text export clean.
{
  const rd = (p) => readFileSync(join(DIST, p), 'utf8');
  const css = readdirSync(join(DIST, 'assets')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(DIST, 'assets', f), 'utf8')).join('');
  const home = rd('index.html');
  if (!/<h1 id="top" class="hero-name">/.test(home)) bad('home: hero h1 lacks the hero-name class');

  // PDFs: the resume is two pages, the brief exactly one US Letter page.
  const pdfPages = (f) => (readFileSync(join(DIST, f), 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (!existsSync(join(DIST, 'Mark-DeLeap-King-Executive-Brief.pdf'))) bad('brief PDF missing (run scripts/resume-pdf.mjs)');
  else if (pdfPages('Mark-DeLeap-King-Executive-Brief.pdf') !== 1) bad(`brief PDF has ${pdfPages('Mark-DeLeap-King-Executive-Brief.pdf')} pages, want exactly 1`);
  if (existsSync(join(DIST, 'Mark-DeLeap-King-Resume.pdf')) && pdfPages('Mark-DeLeap-King-Resume.pdf') !== 2) bad(`resume PDF has ${pdfPages('Mark-DeLeap-King-Resume.pdf')} pages, want 2`);

  // Brief page content and JSON-LD.
  const br = rd('brief/index.html'), sp = rd('speaking/index.html');
  const lds = (h) => [...h.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1]));
  if ((br.match(/<table class="brief-table/g) || []).length !== 2 || !/<h2 id="br-matrix-h">Board skills matrix<\/h2>/.test(br)) bad('brief: scope table or Board skills matrix missing');
  if (!/<td class="bt-dates">[^<]+<\/td>/.test(br) || !br.includes('class="brief-contact"') || !br.includes('href="/Mark-DeLeap-King-Executive-Brief.pdf"')) bad('brief: dates, contact line or PDF link missing');
  for (const [pg, h] of [['brief', br], ['speaking', sp]]) {
    const l = lds(h);
    if (!l.some((o) => o['@type'] === 'BreadcrumbList') || !l.some((o) => o['@type'] === 'WebPage' && o.about?.['@id'] === 'https://markdeleapking.com/#person')) bad(`${pg}: needs BreadcrumbList and a Person-linked WebPage`);
    if (!existsSync(join(DIST, 'og', `${pg}.png`)) || !h.includes(`/og/${pg}.png`)) bad(`${pg}: own og image missing (run scripts/og.mjs ${pg})`);
  }
  // Print rules for the one-page brief.
  if (!/@media print\{[^]*@page brief\{size:Letter/.test(css) || !/\.brief\{page:brief\}/.test(css)) bad('css: brief print rules (named @page, Letter) missing');
  // Links: /brief/ from experience, resume, about, advisory and the footer; PDF from experience and resume; /speaking/ from advisory, writing, about and the footer.
  const from = (pg) => rd(pg);
  for (const pg of ['experience/index.html', 'resume/index.html', 'about/index.html', 'advisory/index.html', 'index.html']) if (!from(pg).includes('href="/brief/"')) bad(`${pg}: no link to /brief/`);
  for (const pg of ['experience/index.html', 'resume/index.html', 'about/index.html']) if (!from(pg).includes('href="/Mark-DeLeap-King-Executive-Brief.pdf"')) bad(`${pg}: no link to the brief PDF`);
  for (const pg of ['advisory/index.html', 'writing/index.html', 'about/index.html', 'index.html']) if (!from(pg).includes('href="/speaking/"')) bad(`${pg}: no link to /speaking/`);
  const foot = (home.match(/<footer[\s\S]*?<\/footer>/) || [''])[0];
  for (const h of ['/brief/', '/speaking/']) if (!foot.includes(`href="${h}"`)) bad(`footer: lacks ${h}`);
  // Speaking: every topic links its essay with "Read the essay"; no past talks are claimed.
  const topics = (sp.match(/<li class="card topic">/g) || []).length;
  const reads = [...sp.matchAll(/href="\/writing\/([a-z0-9-]+)\/">Read the essay/g)].map((m) => m[1]);
  if (topics < 4 || reads.length !== topics) bad(`speaking: ${topics} topics but ${reads.length} Read the essay links`);
  const asksSp = (sp.match(/href="\/contact\/\?topic=speaking&amp;from=\/writing\/[a-z0-9-]+\/">Ask me to give this talk/g) || []).length;
  if (asksSp !== topics) bad(`speaking: ${topics} topics but ${asksSp} Ask me to give this talk links`);
  if (!/"@type":"Service","@id":"https:\/\/markdeleapking.com\/speaking\/#service"/.test(sp)) bad('speaking: no Service JSON-LD');
  if (!/href="\/contact\/\?topic=advisory">Describe your setup/.test(rd('writing/index.html'))) bad('/writing/: no Describe your setup link');
  if (!/"@type":"CollectionPage","@id":"https:\/\/markdeleapking.com\/writing\/#page"/.test(rd('writing/index.html'))) bad('/writing/: no CollectionPage JSON-LD');
  for (const t of ['role', 'advisory', 'speaking']) if (!rd('index.html').includes(`href="/contact/?topic=${t}"`)) bad(`home: no contact link for topic ${t}`);
  if (!/href="\/contact\/\?topic=advisory">Describe your setup/.test(rd('guides/index.html'))) bad('/guides/: no Describe your setup link');
  for (const d of reads) if (!existsSync(join(DIST, 'writing', d, 'index.html'))) bad(`speaking: essay ${d} does not exist`);
  if (!/Who it's for/.test(sp) || !/Start a conversation/.test(sp) || !/Working with me/.test(sp) || /\b(keynoted|spoke at|has spoken|past talks|previous talks|recent talks)\b/i.test(sp)) bad('speaking: who-it-is-for, actions missing or a past talk is claimed');
  // /llms.txt and the sitemap list both pages (the general loops cover every indexable page; this names them).
  for (const p of ['/brief/', '/speaking/']) if (!rd('llms.txt').includes(`(https://markdeleapking.com${p})`) || !rd('sitemap.xml').includes(`<loc>https://markdeleapking.com${p}</loc>`) || !rd('llms-full.txt').includes(`## Page: https://markdeleapking.com${p}\n`)) bad(`${p}: missing from llms.txt, llms-full.txt or the sitemap`);

  // Interview and reference sheet: FAQ JSON-LD, 10 to 12 answers of 80 to 150 words each with a proof link, author box; one-page reference PDF; links in.
  {
    const iv = rd('interview/index.html'), rf = rd('reference/index.html');
    const secs = [...iv.matchAll(/<section class="qa"[\s\S]*?<\/section>/g)].map((m) => m[0]);
    if (secs.length < 10 || secs.length > 12) bad(`interview: ${secs.length} questions, want 10 to 12`);
    for (const x of secs) {
      const words = (x.match(/<\/h2><p>([\s\S]*?)<\/p>/) || ['', ''])[1].replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      if (words < 80 || words > 150) bad(`interview: an answer has ${words} words (want 80 to 150)`);
      if (!/<p class="qa-proof">[\s\S]*href="\/(?:experience|writing|work|leadership|advisory)\//.test(x)) bad('interview: an answer lacks a proof link');
    }
    const faq = lds(iv).find((o) => o['@type'] === 'FAQPage');
    if (!faq || faq.mainEntity.length !== secs.length) bad('interview: FAQPage JSON-LD missing or not matching the questions');
    if (!lds(iv).some((o) => o['@type'] === 'BreadcrumbList') || !/<aside class="authorbox"/.test(iv)) bad('interview: breadcrumb or author box missing');
    if (/\b(gap|weakness|salary|why did you leave|laid off)\b/i.test(iv.replace(/<script[\s\S]*?<\/script>/g, ''))) bad('interview: off-limits topic word found');
    if (!existsSync(join(DIST, 'Mark-DeLeap-King-Reference-Sheet.pdf'))) bad('reference PDF missing (run scripts/resume-pdf.mjs)');
    else if (pdfPages('Mark-DeLeap-King-Reference-Sheet.pdf') !== 1) bad(`reference PDF has ${pdfPages('Mark-DeLeap-King-Reference-Sheet.pdf')} pages, want exactly 1`);
    if ((rf.match(/class="rf-v"/g) || []).length !== 6 || (rf.match(/class="rf-role"/g) || []).length !== 6) bad('reference: want 6 results and 6 roles');
    if (!/@page reference\{size:Letter/.test(css)) bad('css: reference print rules missing');
    for (const pg of ['brief/index.html', 'reference/index.html']) if (rd(pg).includes('{mail}') || rd(pg).includes('{phone}') || !rd(pg).includes('{contact}')) bad(`${pg}: its PDF must point at the contact form, not print the address or the number`);
    if (!rd('resume/index.html').includes('{mail}')) bad('resume: its PDF must keep the address');
    for (const [pg, h] of [['advisory/index.html', '/interview/'], ['resume/index.html', '/interview/'], ['resume/index.html', '/reference/'], ['brief/index.html', '/reference/'], ['index.html', '/interview/'], ['about/index.html', '/interview/']]) if (!rd(pg).includes(`href="${h}"`)) bad(`${pg}: no link to ${h}`);
    for (const p of ['/interview/', '/reference/']) if (!rd('llms.txt').includes(`(https://markdeleapking.com${p})`) || !rd('sitemap.xml').includes(`<loc>https://markdeleapking.com${p}</loc>`) || !rd('llms-full.txt').includes(`## Page: https://markdeleapking.com${p}\n`)) bad(`${p}: missing from llms.txt, llms-full.txt or the sitemap`);
    // /roles/: one section per role kind, each with proof links and a role contact link; linked from about, faq, advisory and the footer; in llms.txt and the sitemap
    const ro = rd('roles/index.html'), roSecs = ro.split('<section class="offer"').slice(1);
    if (roSecs.length < 6) bad(`roles: ${roSecs.length} role sections, want at least 6`);
    for (const x of roSecs) { if (!/<p class="qa-proof">[\s\S]*href="\/(?:experience|writing|work|brief|advisory|leadership|range)\//.test(x)) bad('roles: a section lacks a proof link'); const id = x.match(/id="([a-z]+)"/)?.[1]; if (!x.includes(`href="/contact/?topic=role&amp;from=/roles/%23${id}"`)) bad(`roles: ${id} lacks its own contact link`); if (!rd('contact/index.html').includes(`/roles/#${id}`)) bad(`contact: no prompt for role ${id}`); }
    for (const pg of ['about/index.html', 'faq/index.html', 'advisory/index.html', 'guides/index.html', 'index.html']) if (!rd(pg).includes('href="/roles/"')) bad(`${pg}: no link to /roles/`);
    if (!rd('llms.txt').includes('(https://markdeleapking.com/roles/)') || !rd('sitemap.xml').includes('<loc>https://markdeleapking.com/roles/</loc>')) bad('/roles/: missing from llms.txt or the sitemap');
    if (/\u2014|\u2013/.test(ro)) bad('roles: dash character found');
  }

  // Case studies: each mapped closing heading is used, and the old shared heading is not reused where a mapped one exists.
  const { CLOSING_HEADING, CLOSING_DEFAULT } = await import('../src/links.mjs');
  const { APPROVED } = await import('../src/approved-writing.mjs');
  const { STUDIES } = await import('../src/work.mjs');
  // Case studies written in sections (approved ones, and programs led for an employer) bring their own headings.
  const approvedCases = new Set([...APPROVED.filter((a) => a.kind === 'case'), ...STUDIES.filter((s) => s.sections)].map((a) => a.slug));
  for (const d of readdirSync(join(DIST, 'work')).filter((x) => existsSync(join(DIST, 'work', x, 'index.html')))) {
    const h = rd(`work/${d}/index.html`);
    if (approvedCases.has(d)) {
      // Approved case studies bring their own headings. Every diagram is still followed by visible text.
      if (/<\/figure>(?!\s*<(?:p|h3|ul|ol)>)/.test(h.split('id="refs"')[0])) bad(`work/${d}: a diagram has no visible text under it`);
      continue;
    }
    const want = CLOSING_HEADING[d];
    if (want && (!h.includes(`<h2>${want}</h2>`) || h.includes(`<h2>${CLOSING_DEFAULT}</h2>`))) bad(`work/${d}: closing heading should be "${want}"`);
    if (!want && !h.includes(`<h2>${CLOSING_DEFAULT}</h2>`)) bad(`work/${d}: no closing heading`);
    // A diagram-only Architecture section still carries its description as visible text.
    if (!/<p class="dg-cap">/.test(h) && !/<\/figure><p>/.test(h.slice(h.indexOf('<h2>Architecture</h2>')))) bad(`work/${d}: Architecture has no visible text under the diagram`);
  }
  const headings = readdirSync(join(DIST, 'work')).filter((x) => CLOSING_HEADING[x]).map((x) => CLOSING_HEADING[x]);
  if (new Set(headings).size !== headings.length) bad('closing headings are not all different');

  // Text export: no initials-tile artifacts ("Su supportmeet.com"), no empty list items, no run-together card text.
  const full = rd('llms-full.txt');
  const tiles = full.split('\n').filter((l) => /^[A-Z][a-z] [a-z0-9.-]+\.(com|org)$/.test(l));
  if (tiles.length) bad(`llms-full: initials tile artifacts: ${tiles.slice(0, 3).join(' | ')}`);
  if (/^- *$/m.test(full)) bad('llms-full: empty list item');
  if (/[a-z]AI and engineering[A-Z]|engineeringA field guide/.test(full)) bad('llms-full: card kicker, title and summary run together');
  if (!/Currently: /.test(full)) bad('llms-full: the Currently label is not rendered as a label');
  // Closers stay specific: no stock "glad to hear" line anywhere, and "I read every message myself" only on /contact/.
  for (const f of htmls) {
    const h = readFileSync(f, 'utf8');
    if (/glad to hear/i.test(h)) bad(`${rel(f)}: contains "glad to hear"`);
    if (/I read every message myself/.test(h) && rel(f) !== '/contact/index.html') bad(`${rel(f)}: repeats "I read every message myself"`);
  }
  console.log('export: brief (1 page) and speaking pages linked, closing headings distinct, llms-full clean of tile artifacts');
}

// Topic hubs: five hubs plus an index, every essay and case study in at least one hub and linking back, all hub links resolve.
{
  const rd = (p) => readFileSync(join(DIST, p), 'utf8');
  const slugs = ['ai', 'security', 'reliability', 'regulated', 'leadership'];
  const dirs = (d) => existsSync(join(DIST, d)) ? readdirSync(join(DIST, d)).filter((x) => existsSync(join(DIST, d, x, 'index.html'))) : [];
  const essays = dirs('writing'), cases = dirs('work');
  if (!existsSync(join(DIST, 'topics', 'index.html'))) bad('/topics/ missing');
  const idx = existsSync(join(DIST, 'topics', 'index.html')) ? rd('topics/index.html') : '';
  const sm = rd('sitemap.xml'), ll = rd('llms.txt'), full = rd('llms-full.txt');
  const covered = new Set();
  for (const t of ['topics', ...slugs.map((s) => `topics/${s}`)]) {
    const f = join(DIST, t, 'index.html');
    if (!existsSync(f)) { bad(`/${t}/ missing`); continue; }
    const h = rd(`${t}/index.html`), u = `https://markdeleapking.com/${t}/`;
    const ty = types[`/${t}/index.html`] || [];
    for (const k of ['CollectionPage', 'BreadcrumbList', 'ItemList']) if (!ty.includes(k)) bad(`/${t}/: missing JSON-LD ${k}`);
    if (!sm.includes(`<loc>${u}</loc>`)) bad(`sitemap lacks ${u}`);
    if (!ll.includes(`(${u})`)) bad(`llms.txt lacks ${u}`);
    if (!full.includes(`## Page: ${u}\n`)) bad(`llms-full lacks ${u}`);
    if (!existsSync(join(DIST, 'og', t === 'topics' ? 'topics.png' : `topic-${t.split('/')[1]}.png`))) bad(`/${t}/: og card missing`);
    if (t === 'topics') { for (const s of slugs) if (!idx.includes(`href="/topics/${s}/"`)) bad(`/topics/ does not link /topics/${s}/`); continue; }
    if (!/<h1>[^<]+<\/h1>/.test(h) || !/class="lede">[^<]{80,}</.test(h)) bad(`/${t}/: h1 or intro missing`);
    for (const m of h.matchAll(/href="\/(writing|work)\/([^/"]+)\/"/g)) covered.add(`${m[1]}/${m[2]}`);
    for (const m of h.matchAll(/href="\/experience\/#([^"]+)"/g)) if (!new RegExp(`\\sid="${m[1]}"`).test(rd('experience/index.html'))) bad(`/${t}/: role ${m[1]} not on /experience/`);
  }
  for (const [kind, list] of [['writing', essays], ['work', cases]]) for (const d of list) {
    if (kind === 'work' && !existsSync(join(DIST, 'work', d, 'index.html'))) continue;
    const key = `${kind}/${d}`;
    if (!covered.has(key)) { bad(`${key}: not in any topic hub`); continue; }
    const h = rd(`${kind}/${d}/index.html`);
    const back = slugs.filter((s) => rd(`topics/${s}/index.html`).includes(`href="/${kind}/${d}/"`));
    for (const s of back) if (!h.includes(`href="/topics/${s}/"`)) bad(`${key}: does not link back to /topics/${s}/`);
    if (!/class="topics-line"/.test(h)) bad(`${key}: no Topics line`);
  }
  if (!/href="\/topics\/"/.test(rd('writing/index.html'))) bad('/writing/ does not link /topics/');
  if (!/<footer[\s\S]*href="\/topics\/"[\s\S]*<\/footer>/.test(rd('index.html'))) bad('footer lacks Topics');
  console.log(`topics: ${slugs.length} hubs + index, ${essays.length} essays and ${cases.length} case studies each in a hub and linked back`);
}

// Fragment links (page.html#id) point at ids that exist on the target page.
{
  let n = 0; const cache = new Map();
  const read = (p) => { if (!cache.has(p)) cache.set(p, existsSync(p) ? readFileSync(p, 'utf8') : ''); return cache.get(p); };
  for (const f of htmls) {
    const h = readFileSync(f, 'utf8');
    for (const m of h.matchAll(/\shref="([^"#]*)#([^"]+)"/g)) {
      const [, u, id] = m;
      if (/^(https?:|mailto:)/.test(u)) continue;
      const target = u ? join(DIST, u, u.endsWith('/') ? 'index.html' : '') : f;
      n++;
      if (!new RegExp(`\\sid="${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(read(target))) bad(`${rel(f)}: fragment ${u}#${id} has no target`);
    }
  }
  console.log(`fragments: ${n} in-site anchors resolve`);
}

// Proof of work: one list drives the /proof/ page, /work.json (JSON Feed 1.1) and /work/feed.xml (Atom), and they agree.
{
  const { PROOF } = await import('../src/content/proof.mjs');
  const iso = /^\d{4}-\d{2}-\d{2}$/;
  const httpsUrl = /^https:\/\/[^/\s]+\.[^\s]+$/;
  const ids = new Set();
  if (PROOF.length < 8 || PROOF.length > 12) bad(`proof: ${PROOF.length} entries, want 8 to 12`);
  for (const e of PROOF) {
    if (!e.id || ids.has(e.id)) bad(`proof: duplicate or missing id ${e.id}`);
    ids.add(e.id);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)) bad(`proof: id ${e.id} is not a slug`);
    if (!iso.test(e.date) || isNaN(Date.parse(e.date))) bad(`proof: ${e.id} date ${e.date} is not ISO`);
    if (!e.title || e.title.length > 80) bad(`proof: ${e.id} title missing or over 80 chars`);
    if (!e.what || !/^[^.!?]+\.$/.test(e.what.trim()) || /[.!?]\s+\S/.test(e.what.trim())) bad(`proof: ${e.id} what must be one sentence`);
    if (!httpsUrl.test(e.url)) bad(`proof: ${e.id} url is not absolute https`);
    if (!Array.isArray(e.tags) || !e.tags.length) bad(`proof: ${e.id} tags missing`);
    for (const t of e.tags) if (!/^[a-z0-9 -]+$/.test(t)) bad(`proof: ${e.id} tag ${t} is not plain words`);
    if (/[–—]/.test(JSON.stringify(e))) bad(`proof: ${e.id} contains an en or em dash`);
  }
  for (let i = 1; i < PROOF.length; i++) if (PROOF[i - 1].date < PROOF[i].date) bad(`proof: not sorted newest first at ${PROOF[i].id}`);

  for (const p of ['proof/index.html', 'work.json', 'work/feed.xml']) if (!existsSync(join(DIST, p))) bad(`proof: missing ${p}`);
  const page = readFileSync(join(DIST, 'proof', 'index.html'), 'utf8');
  for (const e of PROOF) {
    if (!page.includes(`<time datetime="${e.date}">`)) bad(`proof page: no <time> for ${e.id}`);
    if (!page.includes(`href="${e.url}"`)) bad(`proof page: no live link for ${e.id}`);
  }
  if (!page.includes('Last updated <time datetime="' + PROOF[0].date + '">')) bad('proof page: last updated line is not the newest entry');
  if (!page.includes('href="/work.json"') || !page.includes('href="/work/feed.xml"')) bad('proof page: feed alternates missing');

  const jf = JSON.parse(readFileSync(join(DIST, 'work.json'), 'utf8'));
  if (jf.version !== 'https://jsonfeed.org/version/1.1' || !jf.title || !jf.home_page_url || !jf.feed_url) bad('work.json: header wrong');
  if (!Array.isArray(jf.items) || jf.items.length !== PROOF.length) bad(`work.json: ${jf.items?.length} items for ${PROOF.length} entries`);
  else for (const [i, it] of jf.items.entries()) {
    for (const k of ['id', 'url', 'title', 'content_text', 'date_published', 'tags']) if (!it[k] || (Array.isArray(it[k]) && !it[k].length)) bad(`work.json: item ${it.id} lacks ${k}`);
    if (it.url !== PROOF[i].url || it.content_text !== PROOF[i].what) bad(`work.json: item ${i + 1} differs from the list`);
  }

  const atom = readFileSync(join(DIST, 'work', 'feed.xml'), 'utf8');
  const entries = [...atom.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => m[1]);
  if (!atom.startsWith('<?xml') || !atom.includes('xmlns="http://www.w3.org/2005/Atom"') || !/<link rel="self"/.test(atom)) bad('work feed: Atom basics missing');
  if (entries.length !== PROOF.length) bad(`work feed: ${entries.length} entries for ${PROOF.length} items`);
  for (const e of entries) {
    const href = (e.match(/<link rel="alternate"[^>]*href="([^"]+)"/) || [])[1];
    if (!PROOF.some((p) => p.url === href)) bad(`work feed: entry ${href} is not a proof url`);
  }

  const lds = [...page.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const il = lds.find((o) => o['@type'] === 'ItemList');
  if (!il || il.itemListElement.length !== PROOF.length) bad('proof page: ItemList missing or wrong length');
  else for (const x of il.itemListElement) if (x['@type'] !== 'CreativeWork' || !x.name || !x.url || !x.datePublished) bad('proof page: ItemList item malformed');
  console.log(`proof: ${PROOF.length} entries, page, work.json and work/feed.xml all agree`);
}

// Google tag container: every page loads gt.js, Consent Mode v2 defaults go in before the container, the CSP lets it run.
{
  const jsFiles = files.filter((f) => /\/assets\/gt\.[0-9a-f]{10}\.js$/.test(f));
  if (jsFiles.length !== 1) bad(`gt.js: expected one built file, found ${jsFiles.length}`);
  else {
    const src = readFileSync(jsFiles[0], 'utf8');
    const added = [];
    const win = { addEventListener() {}, removeEventListener() {}, requestIdleCallback: (f) => { f(); return 1; }, cancelIdleCallback() {} };
    win.window = win;
    const inserted = [];
    const doc = { readyState: 'complete', getElementById: () => null, createElement: () => ({}), head: { appendChild: (e) => added.push(e) }, getElementsByTagName: () => [{ parentNode: { insertBefore: (e) => inserted.push(e) } }] };
    vm.runInNewContext(src, { window: win, document: doc, Date, Object, setTimeout, clearTimeout });
    const dl = win.dataLayer.map((x) => (x.event ? x : Array.from(x)));
    const eea = dl[0] && dl[0][2];
    if (!eea || dl[0][0] !== 'consent' || dl[0][1] !== 'default') bad('gt.js: first dataLayer push is not the consent default');
    else {
      for (const k of ['ad_storage', 'analytics_storage', 'ad_user_data', 'ad_personalization']) if (eea[k] !== 'denied') bad(`gt.js: ${k} not denied in the region default`);
      if (eea.wait_for_update !== 500) bad('gt.js: wait_for_update is not 500');
      for (const c of ['DE', 'FR', 'IE', 'GB', 'CH', 'NO']) if (!eea.region.includes(c)) bad(`gt.js: region list misses ${c}`);
      if (eea.region.includes('US')) bad('gt.js: US is in the denied region list');
    }
    if (!dl[1] || dl[1][2].analytics_storage !== 'granted' || dl[1][2].region) bad('gt.js: second default is not the granted fallback');
    if (!dl[2] || dl[2].event !== 'gtm.js') bad('gt.js: gtm.start event missing');
    if (added.length !== 1 || added[0].src !== 'https://www.googletagmanager.com/gtm.js?id=GTM-WWLSC4TW') bad('gt.js: container script not added with GTM-WWLSC4TW');
    // Microsoft Advertising UET (tag 187306722) loads with the container.
    if (inserted.length !== 1 || inserted[0].src !== 'https://bat.bing.net/bat.js?ti=187306722') bad('gt.js: UET bat.js not added with tag 187306722');
    const tagRe = /<script src="\/assets\/gt\.[0-9a-f]{10}\.js" defer><\/script>/g;
    for (const f of htmls) { const n = (readFileSync(f, 'utf8').match(tagRe) || []).length; if (n !== 1) bad(`${rel(f)}: ${n} gt.js script tags, want 1`); }
  }
  const conf = readFileSync(join(DIST, '..', 'deploy/apache/markdeleapking.conf'), 'utf8');
  const policies = [...conf.matchAll(/Header always set Content-Security-Policy "([^"]+)"/g)].map((m) => m[1]);
  if (policies.length !== 3) bad(`csp: expected 3 policies in the Apache conf, found ${policies.length}`);
  for (const csp of policies) {
    const dir = (n) => csp.split(';').map((x) => x.trim()).find((x) => x.startsWith(n + ' ')) || '';
    if (!dir('script-src').includes('https://www.googletagmanager.com')) bad('csp: script-src lacks googletagmanager.com');
    for (const h of ['https://bat.bing.com', 'https://bat.bing.net']) if (!dir('script-src').includes(h)) bad(`csp: script-src lacks ${h}`);
    for (const h of ['https://bat.bing.com', 'https://bat.bing.net']) if (!dir('connect-src').includes(h) || !dir('img-src').includes(h)) bad(`csp: connect-src or img-src lacks ${h}`);
    for (const h of ['https://www.googletagmanager.com', 'https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://analytics.google.com']) if (!dir('connect-src').includes(h)) bad(`csp: connect-src lacks ${h}`);
    const img = dir('img-src');
    if (!/ https:(\s|$)/.test(img) && !(img.includes('https://www.googletagmanager.com') && img.includes('https://*.google-analytics.com'))) bad('csp: img-src lacks the Google tag hosts');
    // Every page loads Google's favorites widget (publisher.js), which injects one fixed <style> with no nonce.
    // A hash beside 'unsafe-inline' turns 'unsafe-inline' off, so a policy has one or the other.
    const style = dir('style-src');
    const swg = style.includes("'sha256-osjlH7/NDSv2ib+CuSEqCPxvyu9xbogdOyU6ec01KRs='");
    if (style.includes("'unsafe-inline'") ? /'sha256-/.test(style) : !swg) bad(`csp: style-src "${style}" must allow the favorites widget style by hash, or be 'unsafe-inline' alone`);
  }
}

console.log(`files: ${files.length} in dist`);

console.log(fail ? `\n${fail} problem(s)` : '\nALL CHECKS PASSED');
process.exit(fail ? 1 : 0);
