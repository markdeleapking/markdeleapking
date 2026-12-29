import { esc } from './util.mjs';
import { SITE, BIO_SHORT, LONG_BIO, LOOKING_FOR, BRING, PRINCIPLES, EXPERIENCE, EDUCATION, SKILLS_CORE, SKILLS_TOOLS, WRITING } from './site.mjs';
import { STUDIES, ORDER, FEATURED } from './work.mjs';
import { diagram } from './diagram.mjs';
import { block, blockText, references } from './blocks.mjs';
import { APPROVED } from './approved-writing.mjs';
import { asset, profilePageLd, websiteLd, breadcrumbLd, olvHome } from './layout.mjs';
import { RANGE, RANGE_INTRO, tierOf, GALLERY_META } from './range.mjs';
import { caseDates, monthYear } from './dates.mjs';
import { HOME, ROLES, RESULTS, ABOUT_STORY } from './career.mjs';
import { ESSAYS } from './writing.mjs';
import { GUIDES } from './guides.mjs';
import { pdfOnly, btn, sec, longDate, BRIEF_PDF, REFERENCE_PDF } from './ui.mjs';
import { ROLEFIT } from './roles.mjs';
import { readinessPage } from './readiness.mjs';
import { rolesPage, experience, leadership, writingIndex, essayPages, advisory, now, briefPage, interviewPage, referencePage, speakingPage, essayCard, startHere, authorBox, bookPage, bookLine, itemListLd, topicPages, caseTopicsLine, guidesIndex, guidePages, faqPage } from './pages-career.mjs';
import { teardownPage } from './teardown.mjs';
import { boardWorkshopPage } from './board-workshop.mjs';
import { hirePage, forBossPage } from './forward.mjs';
import { programReviewPage, sampleReportPage, financeReviewPage } from './program-review.mjs';
import { servicesPage, SERVICES } from './services.mjs';
import { pressPage } from './press.mjs';
import { intlGuidePages } from './guides-intl.mjs';
import { essaysForCase, casesForEssay, applySeo, closingHeading } from './links.mjs';
import { PROOF } from './content/proof.mjs';
import { stage, photo, icon } from './visual.mjs';

const study = (slug) => STUDIES.find((s) => s.slug === slug);

function img(name, w, h, alt, cls = '') {
  return `<img${cls ? ` class="${cls}"` : ''} src="${asset(`img/${name}`)}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy">`;
}
// Browser-style frame: decorative bar, rounded corners, soft glow (CSS).
const frame = (inner, cls = '') => `<div class="frame${cls ? ' ' + cls : ''}"><div class="bar"><i></i></div>${inner}</div>`;
const SHOT_H = { erpsav: [1200, 667], 'ai-senatus': [1200, 656] };
const PHONE_H = { 'ai-senatus': 840 };
function desktopShot(s) {
  const a1200 = asset(`img/${s.img}-desktop-1200.webp`), a640 = asset(`img/${s.img}-desktop-640.webp`);
  const [w, h] = SHOT_H[s.img] || [1200, 750];
  return `<figure class="shot">${frame(`<img src="${a1200}" srcset="${a640} 640w, ${a1200} 1200w" sizes="(min-width: 62rem) 56rem, calc(100vw - 2rem)" width="${w}" height="${h}" alt="${esc(s.imgAlt)}" loading="lazy" decoding="async">`)}</figure>`;
}

function card(s) {
  return `<li class="card"><a href="/work/${s.slug}/"><span class="tag">${esc(s.tag)}</span><h3>${esc(s.title)}</h3><p>${esc(s.kicker)}</p><span class="more">Read the case study</span></a></li>`;
}

// ---------- Home ----------
const hostOf = (u) => u.replace(/^https:\/\//, '').replace(/\/$/, '');
const initials = (n) => n.replace(/[^A-Za-z]/g, '').slice(0, 2);
const links = (g, m, visit = 'Visit') => `<p class="gl"><a class="vis" href="${g.url}" rel="noopener" target="_blank">${visit}<span class="sr"> ${esc(g.name)} (opens the live site in a new tab)</span></a>${m.slug ? `<a href="/work/${m.slug}/">Case study<span class="sr"> for ${esc(g.name)}</span></a>` : ''}</p>`;
const bullets = (g) => (g.bullets.length ? `<ul class="gbul">${g.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : '');
function visual(g, m, i = 0) {
  if (m.img) return frame(img(m.img, 640, m.h || 400, `${g.name} ${g.tier === 1 && g.name !== 'CloudVerg' ? 'product page' : 'home page'}`), 'gframe');
  return `<div class="frame gframe tcard t${(i % 5) + 1}"><div class="bar"><i></i></div><div class="tc" aria-hidden="true"><span class="tc-i">${esc(initials(g.name))}</span><span class="tc-h">${esc(hostOf(g.url))}</span></div></div>`;
}
const gcard = (g, i, visit) => { const m = GALLERY_META[g.name] || {}; return `<li class="gcard">${visual(g, m, i)}<div class="gb"><h4>${esc(g.name)}</h4><p>${esc(g.line)}</p>${bullets(g)}${links(g, m, visit)}</div></li>`; };

function showcase() {
  const [company, ...verg] = tierOf(1);
  const cm = GALLERY_META.CloudVerg;
  const a1200 = asset(`img/${cm.img}`), a640 = asset('img/gal-cloudverg-640.webp');
  const feature = `<article class="feature"><div class="f-img">${frame(`<img src="${a1200}" srcset="${a640} 640w, ${a1200} 1200w" sizes="(min-width: 56rem) 34rem, calc(100vw - 4rem)" width="1200" height="750" alt="CloudVerg home page" loading="lazy" decoding="async">`)}</div><div class="f-b"><span class="tag">The company</span><h4>${esc(company.name)}</h4><p class="f-line">${esc(company.line)}</p><p class="gl"><a class="btn btn-primary" href="${company.url}" rel="noopener" target="_blank">Visit ${esc(company.name)}<span class="sr"> (opens the live site in a new tab)</span></a></p></div></article>`;
  const vcards = verg.map((g) => { const m = GALLERY_META[g.name]; return `<li class="vcard">${visual(g, m)}<div class="gb"><h4>${esc(g.name)}</h4><p>${esc(g.line)}</p>${bullets(g)}<p class="gl"><a class="vis" href="${g.url}" rel="noopener">Product page<span class="sr"> for ${esc(g.name)}</span></a></p></div></li>`; }).join('');
  const t2 = tierOf(2).map((g, i) => `<li class="gcard wide">${visual(g, GALLERY_META[g.name], i)}<div class="gb"><h4>${esc(g.name)}</h4><p>${esc(g.line)}</p>${bullets(g)}${links(g, GALLERY_META[g.name])}</div></li>`).join('');
  const t3 = tierOf(3).map((g, i) => gcard(g, i)).join('');
  return `<div class="tier tier-1" id="tier-1"><header class="tier-h"><span class="tier-n mono">The company and its platform</span><h3>CloudVerg and the Verg platform</h3><p>The company I run, and the products I built on it for the work behind a business: servers, people, AI agents and client work.</p></header>${feature}<ul class="verg">${vcards}</ul><p class="tier-note">Take one product, everything, or a package for the job: Verg Servers, Verg People, Verg Agents or Verg Work. <a class="vis" href="https://cloudverg.com/products/" rel="noopener">See the packages and prices</a><span class="sep" aria-hidden="true">/</span><a class="vis" href="https://console.cloudverg.com" rel="noopener">Open the console</a><span class="sep" aria-hidden="true">/</span><a href="/work/verg-console/">Read the Verg case study</a></p></div>
<div class="tier tier-2" id="tier-2"><header class="tier-h"><h3>Business software</h3></header><ul class="biz">${t2}</ul></div>
<div class="tier tier-3" id="tier-3"><header class="tier-h"><h3>Community and consumer products</h3><p>OneLifeVibe is the network and sign-on that connects them, with GENIE beside it.</p></header><ul class="gallery">${t3}</ul></div>`;
}

function rangeCards(detail = false) {
  const h = detail ? 'h2' : 'h3';
  const proof = (r) => `<p class="proof"><span class="lbl">Proof</span> ${esc(r.proof)}${r.link ? ` <a href="${r.link}">${r.link === '/work/' ? 'See the work' : 'Read the case study'}</a>` : ''}</p>`;
  return `<ul class="range${detail ? ' range-wide' : ''}">${RANGE.map((r) => `<li class="rcard"><${h}>${esc(r.discipline)}</${h}><p class="what">${esc(r.what)}</p>${detail ? proof(r) : ''}</li>`).join('')}</ul>`;
}

// The Working Notes shop (the fleet shop app serves /shop on this domain): one compact card, no script, no price that
// could go stale.
const shopFeature = () => sec('', 'shop', 'The Working Notes', `<a class="shop-card" href="/shop"><span class="shop-art"><img src="/merch/art/small-releases/tee/d?rev=2&amp;w=600" width="600" height="750" alt="Small releases, shipped often, on a tee" loading="lazy"></span><span class="shop-copy"><strong>Small releases, shipped often.</strong><span>The rules I work by, on tees, hoodies, mugs and journals. Made when you order.</span><span class="more">See the shop</span></span></a>`);

// Puts a photograph inside the n-th list item so long runs of text keep a picture on screen.
const withPhotos = (html, at, names) => { let i = 0; return html.replace(/<\/li>/g, (end) => { const k = at.indexOf(++i); return k < 0 ? end : `<figure class="band-photo inline-photo">${photo(names[k], '', '(min-width: 40rem) 24rem, 100vw')}</figure>${end}`; }); };

// Right after the first block: the essay to start with, the newest other essay and the case that belongs to one of them.
// All three come from the published lists, so a new essay moves up by itself.
export function firstReads() {
  const start = startHere()[0];
  const newest = ESSAYS.filter((e) => e !== start).reduce((a, b) => (b.published > a.published ? b : a));
  const s = study(casesForEssay(newest.slug)[0] || casesForEssay(start.slug)[0] || ORDER[0]);
  return [
    { place: 'start', label: 'Start here', path: `/writing/${start.slug}/`, title: start.title, line: start.description, date: start.published },
    { place: 'newest', label: 'Newest essay', path: `/writing/${newest.slug}/`, title: newest.title, line: newest.description, date: newest.published },
    { place: 'case', label: 'Case study', path: `/work/${s.slug}/`, title: s.title, line: s.kicker, date: caseDates(s.slug).published },
  ];
}
const readsBand = () => `<section class="wrap reads" aria-labelledby="reads-h"><h2 id="reads-h">From my writing and work</h2><ul>${firstReads().map((r) => `<li><a href="${r.path}" data-cv-click="home_read" data-cv-place="${r.place}"><span class="tag">${r.label}</span><strong>${esc(r.title)}</strong><span class="rd-line">${esc(r.line)}</span><time datetime="${r.date}">${longDate(r.date)}</time></a></li>`).join('')}</ul><p class="more-link"><a href="/writing/">All writing</a><span class="sep" aria-hidden="true">/</span><a href="/feed.xml">Writing feed</a></p></section>`;

const OFFER_ICONS = ['clock', 'shield', 'compass', 'users'];
const offersBand = () => {
  const cards = SERVICES.map(([id, name, , , , get, how, href], i) => `<li class="card"><a href="${href}">${icon(OFFER_ICONS[i % 4])}<h3>${esc(name)}</h3><p>${esc(how)} ${esc(get.split('. ')[0])}.</p><span class="more">Read more<span class="sr"> about ${esc(name)}</span></span></a></li>`).join('');
  return `<section class="wrap offband" id="services" aria-labelledby="services-h"><header class="sec-h"><h2 id="services-h">Ways to start, and what each costs</h2></header><p class="sec-lead">Four fixed-price offers. Each starts with a message or a 15-minute call. Prices are on <a href="/services/">the services page</a> and on each offer.</p><ul class="cards cards-3 ways">${cards}</ul><p class="more-link"><a href="/services/">All services and prices</a></p></section>`;
};
export function home() {
  const timeline = ROLES.map((r) => `<li><p class="when">${esc(r.dates)}</p><div class="tl-b"><h3>${esc(r.role)}</h3><p class="org">${esc(r.org)}</p><p>${esc(r.summary)}</p><p class="tl-more"><a href="/experience/#${esc(r.id)}">Read about this role<span class="sr"> at ${esc(r.org)}</span></a></p></div></li>`).join('');
  const yrs = (d) => { const y = d.match(/\d{4}/g) || []; return /present/i.test(d) ? `${y[0]} to present` : y.length > 1 && y[0] !== y.at(-1) ? `${y[0]} to ${y.at(-1)}` : d; };
  const glance = ROLES.slice(0, 3).map((r) => `<li><span class="nm"><a href="/experience/#${esc(r.id)}"><strong>${esc(r.org.replace(/ \(.*\)$/, ''))}</strong></a></span><span>${esc(r.role.replace(/\s*\([^)]*\)/, '').replace(/, Engineering Productivity.*$/, ''))}</span><span class="yrs mono">${esc(yrs(r.dates))}</span></li>`).join('');
  const more = ESSAYS.filter((e) => !startHere().includes(e));
  const wband = `<div class="wband">${more.length ? `<section aria-labelledby="wb-new-h"><h3 id="wb-new-h">More essays</h3><ul class="plain">${more.map((e) => `<li><a href="/writing/${e.slug}/">${esc(e.title)}</a> <span class="muted">${esc(e.tag)}</span></li>`).join('')}</ul></section>` : ''}<section aria-labelledby="wb-li-h"><h3 id="wb-li-h">Articles on LinkedIn</h3><ul class="plain">${WRITING.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul></section><section aria-labelledby="wb-bk-h"><h3 id="wb-bk-h">Book</h3><p>${bookLine()}. A practical book on how the beliefs we carry shape what we see.</p><p><a href="/book/">About the book</a></p></section></div>`;
  const writing = ESSAYS.length
    ? `<p class="sec-lead">Essays on leading technology, products, programs, security and AI, written from the work.</p><ul class="cards cards-3">${startHere().map((e, i) => essayCard(e).replace(/^<li([^>]*)>/, `<li$1>${photo(['ph-notes', 'ph-writing', 'ph-team'][i % 3], '')}`)).join('')}</ul>${wband}<p class="more-link"><a href="/writing/">All writing</a></p>`
    : `<p class="sec-lead">Articles on leading technology, written from the work.</p>${wband}<p class="more-link"><a href="/writing/">All writing</a></p>`;
  const ways = HOME.ways.map((w, i) => `<li class="card"><a href="${esc(w.href)}">${icon(['compass', 'clock', 'shield', 'users'][i % 4])}<h3>${esc(w.h)}</h3><p>${esc(w.t)}</p><span class="more">Read more<span class="sr"> about ${esc(w.h)}</span></span></a></li>`).join('');
  // First screen: name, promise, three figures the experience page backs up, and the booking panel.
  const result = (id, start) => RESULTS.find((r) => r.id === id && r.l.includes(start));
  const facts = [{ v: HOME.proof[0][0], l: HOME.proof[0][1] }, result('ge-digital', 'lead time'), result('google', 'failure rate')]
    .map((f) => `<li><span class="fv">${esc(f.v)}</span><span class="fl">${esc(f.l)}${f.org ? ` <b>${esc(f.org)}</b>` : ''}</span></li>`).join('');
  // Each purpose has its own link into the calendar: 15 minutes picked, and the purpose filled in under "What is it about?".
  const PURPOSES = [['lead', 'Leadership opportunity'], ['review', 'Technology program review'], ['part', 'Fractional leadership'], ['other', 'Other']];
  const bookUrl = (id, label) => `${SITE.booking}?duration=15${id === 'other' ? '' : `&amp;topic=${encodeURIComponent(label)}`}`;
  const bookPanel = `<section class="book" id="book" aria-labelledby="book-h"><h2 id="book-h">Let's discuss your technology priorities.</h2><fieldset><legend>What is it about?</legend>${PURPOSES.map(([id], i) => `<input class="sr" type="radio" name="purpose" id="bp-${id}"${i ? '' : ' checked'}>`).join('')}<div class="bp">${PURPOSES.map(([id, l]) => `<label for="bp-${id}">${esc(l)}</label>`).join('')}</div>${PURPOSES.map(([id, l]) => `<a class="btn go go-${id}" href="${bookUrl(id, l)}">Book a 15-minute conversation</a>`).join('')}</fieldset><p class="book-n">Pick an open time on my calendar. Longer meetings are there too.</p></section>`;
  const body = `<section class="first" aria-labelledby="top"><div class="wrap first-in">
<div class="first-l">
<div class="who"><picture><source type="image/avif" srcset="${asset('img/mark-240.avif')} 240w, ${asset('img/mark-480.avif')} 480w" sizes="(min-width: 60rem) 5.5rem, (min-width: 40rem) 4.5rem, 3.5rem"><img src="${asset('img/mark-240.webp')}" width="240" height="240" alt="Mark DeLeap King" decoding="async"></picture><h1 id="top" class="hero-name">${SITE.name}</h1></div>
<p class="hero-line"><span>Technology leadership.</span> <span>Measurable business results.</span></p>
<p class="first-sub">Engineering, enterprise transformation, data and AI.</p>
<ul class="facts">${facts}</ul>
<p class="first-go"><a class="btn btn-ink to-book" href="#book">Book a 15-minute conversation</a><a class="btn btn-line" href="/experience/">Explore my experience</a><a class="btn btn-line" href="/contact/">Get in touch</a></p>
</div>
${bookPanel}
</div></section>
${readsBand()}
<section class="hero wrap" aria-label="What I do">
<div class="hero-text">
<p class="lede">${esc(SITE.titleLine)}</p>
<p class="actions hero-actions">${btn(SITE.booking, 'Book a time', 'secondary')}${btn('/resume/', 'Resume', 'secondary')}${btn('/writing/', 'Writing', 'secondary')}${btn('/advisory/', 'Working with me', 'secondary')}</p>
<p class="hero-sub">${esc(HOME.positioning)}</p>
<p class="currently"><span class="lbl">Currently</span>${esc(HOME.currently)}</p>
<p class="hero-elsewhere"><a href="${SITE.linkedin}" rel="me">LinkedIn</a><a href="${SITE.github}" rel="me">GitHub</a><a href="/mark-deleap-king.vcf" download type="text/vcard">Save my contact card</a></p>
</div>
${stage()}
</section>
${offersBand()}
${olvHome().ad}
<section class="wrap glance" aria-labelledby="glance-h"><h2 id="glance-h" class="mono-l">Career at a glance</h2><ul>${glance}</ul><p class="more-link"><a href="/experience/">Full experience</a></p></section>
${olvHome().partners}
<section class="wrap proof-band" aria-label="At a glance"><ul class="proofs">${HOME.proof.map(([v, l]) => `<li><span class="pv">${esc(v)}</span><span class="pl">${esc(l)}</span></li>`).join('')}</ul></section>
<nav class="wrap onpage" aria-label="On this page"><span class="mono-l">On this page</span><ul><li><a href="#career">Career</a></li><li><a href="#results">Results</a></li><li><a href="#products">Selected work</a></li><li><a href="#range">Range</a></li><li><a href="#agents">How I run AI agents</a></li><li><a href="#platform">Platform</a></li><li><a href="#lead">How I lead</a></li><li><a href="#writing">Writing</a></li><li><a href="#contact">Working together</a></li></ul></nav>
${sec('01', 'career', 'Career', `<figure class="band-photo">${photo('ph-review', 'Two colleagues review a chart at a laptop', '(min-width: 56rem) 70rem, 100vw')}</figure><ol class="timeline">${withPhotos(timeline, [2, 5], ['ph-writing', 'ph-notes'])}</ol><p class="more-link"><a href="/experience/">Full experience</a><span class="sep" aria-hidden="true">/</span><a href="/resume/">Resume</a></p>`)}
${sec('', 'results', 'Results', `<p class="sec-lead">A few of the numbers behind the roles. The details are on the experience page.</p><ul class="results">${RESULTS.map((r) => `<li><a href="/experience/#${r.id}"><span class="pv">${esc(r.v)}</span> <span class="pl">${esc(r.l)}</span> <span class="rl">${esc(r.org)}</span></a></li>`).join('')}</ul><p class="more-link"><a href="/experience/">See every role in detail</a></p>`)}
${sec('02', 'products', 'Selected work', `<p class="sec-lead">Designed, built and run by me. Each opens the live site.</p>${showcase()}<p class="more-link"><a href="/work/">All case studies</a></p>`)}
${sec('', 'range', 'Range', `<p class="sec-lead">${esc(RANGE_INTRO)}</p>${withPhotos(rangeCards(), [3, 7, 11, 15], ['ph-notes', 'ph-team', 'ph-writing', 'ph-table'])}<p class="more-link"><a href="/range/">See the proof for every discipline</a></p>`)}
<div class="wrap duo">
<section class="sec bento" id="agents" aria-labelledby="agents-h"><header class="sec-h"><h2 id="agents-h">How I run AI agents as an engineering team</h2></header>
${diagram({ id: 'ag', title: 'How AI agents work as an engineering team', desc: 'A person sets the goal. A planner writes briefs. Workers build. The planner reviews. Tests and health checks gate the release. Then it ships and is measured.', layers: [
  { boxes: ['You set the goal'], via: '' },
  { boxes: ['Planner writes the brief'], via: 'goal, files, rules, done', accent: 0 },
  { boxes: ['Workers build'], via: 'report' },
  { boxes: ['Planner reviews'], via: '' },
  { boxes: ['Tests and health checks gate'], via: '' },
  { boxes: ['Ship', 'Measure'] },
] })}
<ul class="caps"><li>A planner model writes a brief for every task: goal, files, rules and what done looks like.</li><li>Cheaper worker models do the bulk. Nothing counts as done until the planner reviews it.</li><li>Tests and health checks gate every release. Anything risky goes back to a person.</li></ul>
<p class="more-link"><a href="/work/ai-native-engineering/">Read how I run agents</a></p></section>
<section class="sec bento" id="platform" aria-labelledby="platform-h"><header class="sec-h"><h2 id="platform-h">The platform underneath</h2></header>
${diagram({ id: 'pl', title: 'The platform underneath the products', desc: 'People and AI assistants sign in once and reach products through an MCP gateway. Live products publish signed events to a shared fabric. A private WireGuard mesh and monitors sit underneath.', layers: [
  { boxes: ['People', 'AI assistants'], via: '' },
  { boxes: ['One sign-on', 'MCP gateway'], via: '', accent: 1 },
  { boxes: ['Live products, each with its own database'], via: 'signed events' },
  { boxes: ['Event fabric'], via: '' },
  { boxes: ['Private WireGuard mesh', 'Monitors and status page'] },
] })}
<ul class="caps"><li>One sign-on across the network, and an MCP gateway so AI assistants can act with a person's permission.</li><li>Products publish signed events to a shared fabric instead of calling each other.</li><li>A private mesh underneath, with monitors and a public status page watching everything.</li></ul>
<p class="more-link"><a href="/work/running-the-fleet/">How I run the fleet</a> <span class="sep" aria-hidden="true">/</span> <a href="/work/onelifevibe-platform/">The sign-on and gateway</a></p></section>
</div>
${sec('03', 'lead', 'How I lead', `<p class="sec-lead">Six rules I hold to in every product and team. The full operating manual is one page away.</p><figure class="band-photo">${photo('ph-table', 'Two colleagues talk through a plan', '(min-width: 56rem) 70rem, 100vw')}</figure><div class="strip"><ul>${PRINCIPLES.map(([h, t]) => `<li><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('')}</ul></div><p class="more-link"><a href="/leadership/">Read how I lead</a></p><p class="more-link">Related reading: <a href="/writing/board-technology-questions/">technology questions every board should ask</a><span class="sep" aria-hidden="true">/</span><a href="/writing/first-90-days/">the first 90 days as a CTO or head of technology</a><span class="sep" aria-hidden="true">/</span><a href="/guides/cut-ai-spend-gateway/">cut AI coding agent spend with a budget gateway</a></p>`)}
${sec('04', 'writing', 'Writing', writing)}
${shopFeature()}
${sec('05', 'contact', 'Working together', `${ways ? `<ul class="cards cards-3 ways">${ways}</ul>` : ''}<figure class="band-photo">${photo('ph-workshop', 'Two makers work at a bench full of hand tools', '(min-width: 56rem) 70rem, 100vw')}</figure><div class="cta"><p class="mono-l">Say hello</p><p>Tell me what you are working on and what you need. A short note with the context is plenty, and I reply within two working days.</p><p class="actions">${btn('/contact/?topic=role', 'Talk about an executive role')}${btn('/contact/?topic=contract', 'Ask about contract work', 'secondary')}${btn('/contact/?topic=advisory', 'Ask for advice on a hard problem', 'secondary')}${btn('/contact/?topic=speaking', 'Invite me to speak', 'secondary')}</p><p class="actions">${btn('/contact/', 'Start a conversation', 'secondary')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${btn('/roles/', 'Roles I fit', 'secondary')}${btn('/advisory/', 'Working with me', 'secondary')}${btn('/interview/', 'Questions I am asked', 'secondary')}</p></div>`)}`;
  return {
    path: '/', title: 'Mark DeLeap King | Executive and technology advisor',
    description: 'Mark DeLeap King: executive and advisor with 30+ years across business, product, technology, programs and security. Ex-Google, ex-GE Digital.',
    current: '/', og: 'og/home.png', bodyClass: 'is-home', body,
    // The headline is the largest paint: its font comes first, and the other pages' fonts are not needed here.
    fonts: ['manrope-var', 'inter-var'],
    ld: [profilePageLd(`${SITE.url}/`, 'Mark DeLeap King', SITE.titleLine), websiteLd()],
  };
}

export function rangePage() {
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Disciplines and proof</p><h1>Range</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(RANGE_INTRO)}</p></div>
<div class="wrap block">${rangeCards(true)}<p class="actions">${btn('/work/', 'See the case studies')}${btn('/resume/', 'View resume', 'secondary')}${btn('/contact/', 'Send a message', 'secondary')}</p></div>`;
  return {
    path: '/range/', title: 'Range across business and technology | Mark DeLeap King',
    description: 'Every discipline Mark DeLeap King has run, with proof: engineering leadership, AI, reliability, security, product, program delivery, IT, growth and more.',
    current: '/range/', og: 'og/range.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Range', '/range/']])],
  };
}

// ---------- Proof of work ----------
export function proofPage() {
  const newest = PROOF[0].date;
  const groups = [];
  for (const e of PROOF) {
    const key = e.date.slice(0, 7);
    let g = groups.find((x) => x.key === key);
    if (!g) { g = { key, label: monthYear(`${key}-01`), items: [] }; groups.push(g); }
    g.items.push(e);
  }
  const timeline = groups.map((g) => `<section aria-labelledby="pm-${g.key}"><h2 id="pm-${g.key}">${g.label}</h2><ol class="timeline">${g.items.map((e) => `<li><p class="when"><time datetime="${e.date}">${longDate(e.date)}</time></p><div class="tl-b"><h3><a href="${esc(e.url)}">${esc(e.title)}</a></h3><p>${esc(e.what)}</p><p class="muted proof-tags">${e.tags.map((t) => esc(t)).join(' / ')}</p></div></li>`).join('')}</ol></section>`).join('');
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Proof of work</p><h1>Proof of work</h1><span class="rule" aria-hidden="true"></span><p class="lede">A dated record of the work I have shipped, with a link to each live page. The page and the feeds are built from the same list, so they always agree.</p></div>
<div class="wrap block">
<p class="muted">Last updated <time datetime="${newest}">${longDate(newest)}</time>. Follow it with the <a href="/work.json">JSON Feed</a> or the <a href="/work/feed.xml">Atom feed</a>.</p>
${timeline}
<p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/work/', 'Read the case studies', 'secondary')}</p>
</div>`;
  return {
    path: '/proof/', title: 'Proof of work | Mark DeLeap King',
    description: 'A dated record of the work Mark DeLeap King has shipped: what each piece does, when it went live and a link you can open. Also as JSON and Atom feeds.',
    current: '/proof/', og: 'og/generic.png', body,
    alternates: [
      { type: 'application/feed+json', title: 'Mark DeLeap King: proof of work (JSON Feed)', href: '/work.json' },
      { type: 'application/atom+xml', title: 'Mark DeLeap King: proof of work (Atom)', href: '/work/feed.xml' },
    ],
    ld: [
      breadcrumbLd([['Home', '/'], ['Proof of work', '/proof/']]),
      {
        '@context': 'https://schema.org', '@type': 'ItemList', name: 'Proof of work', itemListOrder: 'https://schema.org/ItemListOrderDescending',
        numberOfItems: PROOF.length,
        itemListElement: PROOF.map((e, i) => ({ '@type': 'CreativeWork', position: i + 1, name: e.title, url: e.url, datePublished: e.date })),
      },
    ],
  };
}

// ---------- Work ----------
const WORK_GROUPS = [['Large programs', ['ge-digital-cloud-migration', 'agennix-audited-systems', 'google-privacy-engineering-productivity']], ['CloudVerg and business software', ['verg-console', 'erpsav']], ['How I run it', ['ai-native-engineering', 'running-the-fleet', ...APPROVED.filter((a) => a.kind === 'case').map((a) => a.slug)]], ['Community platforms', ['onelifevibe-platform', 'genie', 'ai-senatus', 'helpbless', 'suddengone']]];
export function workIndex() {
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Case studies</p><h1>Work</h1><span class="rule" aria-hidden="true"></span><p class="lede">Case studies of large programs I led, the products I designed and built, and the way I run them. Each one covers the problem, what I did and what it shows about how I lead.</p></div>
<div class="wrap block">${WORK_GROUPS.map(([h, slugs]) => `<h2 class="grp">${h}</h2><ul class="cards cards-wide">${slugs.map((x) => card(study(x))).join('')}</ul>`).join('')}</div>`;
  return {
    path: '/work/', title: 'Work: case studies | Mark DeLeap King',
    description: 'Case studies by Mark DeLeap King: AI-native engineering, running a platform with AI agents as the team, the Verg console, OneLifeVibe, GENIE, ERPSav and more.',
    current: '/work/', og: 'og/work.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Work', '/work/']]), itemListLd('Case studies by Mark DeLeap King', ORDER.map((x) => [`/work/${x}/`, study(x).title]))],
  };
}

/** Words in a case study, hand-written or approved. */
const caseWords = (s) => (s.sections ? s.sections.flatMap((x) => [x.h, ...x.blocks.flatMap(blockText)]) : [s.problem, s.built, s.decisions, s.leads].flat(2)).join(' ').split(/\s+/).filter(Boolean).length;

/** Approved case studies carry their own sections; the hand-written ones keep the fixed structure. */
function caseSections(s) {
  if (s.sections) return `<aside class="inshort" aria-labelledby="short-h"><h2 id="short-h">The gist</h2><ul>${s.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>
<div class="prose">${s.sections.map((x) => `<section><h2>${esc(x.h)}</h2>${x.blocks.map(block).join('')}</section>`).join('\n')}</div>
${references(s.references)}`;
  const list = s.built.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('');
  const dec = s.decisions.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('');
  return `${s.img ? desktopShot(s) : ''}
<section><h2>The problem</h2>${s.problem.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
<section><h2>What I built</h2><ul class="bullets">${list}</ul></section>
<section><h2>Architecture</h2>${diagram(s.diagram)}${s.archNote ? `<p>${esc(s.archNote)}</p>` : s.diagram.desc ? `<p class="dg-cap">${esc(s.diagram.desc)}</p>` : ''}
${s.img ? `<figure class="phone">${img(`${s.img}-mobile-420.webp`, 420, PHONE_H[s.img] || 910, s.mobileAlt)}</figure>` : ''}</section>
<section><h2>Decisions and trade-offs</h2><ul class="bullets">${dec}</ul></section>
<section><h2>${esc(closingHeading(s.slug))}</h2>${s.leads.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
${s.stack ? `<section><h2>Stack</h2><p class="muted">${esc(s.stack)}</p></section>` : ''}`;
}

function caseBody(s, idx) {
  const prev = study(ORDER[(idx + ORDER.length - 1) % ORDER.length]);
  const next = study(ORDER[(idx + 1) % ORDER.length]);
  return `<article class="wrap case">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/work/">Work</a></nav>
<p class="print-only print-src">Mark DeLeap King · markdeleapking.com/work/${s.slug}/ · linkedin.com/in/markdeleap</p>
<header class="page-head hero-band">
<p class="eyebrow">${esc(s.tag)}</p>
<h1>${esc(s.title)}</h1>
<span class="rule" aria-hidden="true"></span>
<p class="lede">${esc(s.kicker)}</p>
${s.live ? `<p class="muted">Live: <a href="${s.live[1]}">${esc(s.live[0])}</a></p>` : ''}
<p class="muted case-meta">Updated <time datetime="${caseDates(s.slug).modified}">${monthYear(caseDates(s.slug).modified)}</time> · ${Math.max(1, Math.ceil(caseWords(s) / 200))} min read</p>
</header>
${caseSections(s)}
${essaysForCase(s.slug).length ? `<section class="related" aria-labelledby="rel-h"><h2 id="rel-h">Related essays</h2><ul class="plain">${essaysForCase(s.slug).map((e) => `<li><a href="/writing/${e.slug}/">${esc(e.title)}</a></li>`).join('')}</ul></section>` : ''}
${caseTopicsLine(s.slug)}
<nav class="pager" aria-label="More case studies"><a href="/work/${prev.slug}/"><span>Previous</span>${esc(prev.title)}</a><a href="/work/${next.slug}/"><span>Next</span>${esc(next.title)}</a></nav>
<p class="actions">${btn(`/contact/?topic=advisory&amp;from=/work/${s.slug}/`, s.sections ? 'Ask me about this program' : 'Ask me about this build')}${s.ask ? btn(s.ask[0], s.ask[1], 'secondary') : btn('/contact/', 'Start a conversation', 'secondary')}${btn('/resume/', 'View resume', 'secondary')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${btn(SITE.github, 'Case studies on GitHub', 'secondary')}</p>
${authorBox()}
</article>`;
}

export function casePages() {
  return STUDIES.map((s) => {
    const idx = ORDER.indexOf(s.slug);
    const url = `${SITE.url}/work/${s.slug}/`;
    const words = caseWords(s);
    return {
      path: `/work/${s.slug}/`, title: `${s.seoTitle || s.title} | Mark DeLeap King`, description: s.desc, current: '/work/', type: 'article', og: `og/case-${s.slug}.png`,
      body: caseBody(s, idx), study: s,
      ld: [{
        '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`, headline: s.title, description: s.desc, url,
        mainEntityOfPage: url, inLanguage: 'en', datePublished: caseDates(s.slug).published, dateModified: caseDates(s.slug).modified, articleSection: s.tag, keywords: s.tag, wordCount: words,
        about: { '@type': 'Thing', name: s.tag }, isPartOf: { '@id': `${SITE.url}/#website` }, image: `${SITE.url}${asset(`og/case-${s.slug}.png`)}`,
        author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: `${SITE.url}/about/` },
        publisher: { '@type': 'Person', name: SITE.name, '@id': `${SITE.url}/#person` },
      }, breadcrumbLd([['Home', '/'], ['Work', '/work/'], [s.title, `/work/${s.slug}/`]])],
    };
  });
}

// ---------- Resume ----------
export function resume() {
  const jobs = EXPERIENCE.map((e) => `<section class="job"><h3>${esc(e.role)}, ${esc(e.org)}</h3><p class="job-meta">${esc(e.dates)}${e.place ? ` | ${esc(e.place)}` : ''}</p>${e.intro ? `<p>${esc(e.intro)}</p>` : ''}<ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></section>`).join('');
  const body = `<article class="wrap resume">
<header class="r-head">
<h1>${SITE.name}</h1>
<p class="r-title">Executive across business, product, technology, programs, process, security, AI and operations</p>
<p class="r-contact">United States | <a href="/contact/" class="no-print">Contact form</a>${pdfOnly('{mail} | {phone}')} | markdeleapking.com | <a href="${SITE.linkedin}">${SITE.linkedinShort}</a> | <a href="${SITE.github}">${SITE.githubShort}</a></p>
<p class="actions no-print"><a class="btn btn-primary" href="${SITE.pdf}" download>Download PDF</a>${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${btn('/mark-deleap-king.vcf', 'Save contact card', 'secondary', ' download type="text/vcard"')}</p>
</header>
<section><h2>Summary</h2><p>${esc(BIO_SHORT)}</p><p>${esc(LOOKING_FOR.where)}</p></section>
<section><h2>Experience</h2>${jobs}</section>
<section><h2>Education</h2><ul>${EDUCATION.map((x) => `<li>${esc(x)}</li>`).join('')}<li>Author, <em>Perceptions &amp; Realities</em> (2025)</li></ul></section>
<section><h2>Skills</h2><p><strong>Leadership and architecture:</strong> ${esc(SKILLS_CORE.join(', '))}.</p><p><strong>Technologies and practices:</strong> ${esc(SKILLS_TOOLS.join(', '))}.</p></section>
<div class="r-end no-print"><p class="actions"><a class="btn btn-primary" href="${SITE.pdf}" download>Download the PDF</a>${btn('/contact/', 'Start a conversation', 'secondary')}</p><p>A one-page version for search firms and boards is the <a href="/brief/">executive brief</a> (<a href="${BRIEF_PDF}" download>PDF</a>). There is also a <a href="/reference/">reference sheet</a> (<a href="${REFERENCE_PDF}" download>PDF</a>), the <a href="/interview/">questions I am often asked</a>, and the whole record as data for hiring tools (<a href="/resume.json">resume.json</a>).</p></div>
</article>`;
  return {
    path: '/resume/', title: 'Resume: technology and security executive | Mark DeLeap King', description: 'Resume of Mark DeLeap King: executive across business, product, technology, programs, security and AI. CloudVerg, Google, GE Digital, Agennix. Download as PDF.',
    current: '/resume/', og: 'og/resume.png', bodyClass: 'is-resume', body,
    ld: [profilePageLd(`${SITE.url}/resume/`, 'Resume of Mark DeLeap King', 'Resume of Mark DeLeap King, executive across business, product, technology, programs, security and AI.'), breadcrumbLd([['Home', '/'], ['Resume', '/resume/']])],
  };
}

// ---------- About ----------
const bio = (label, paras) => `<details class="bio"><summary>${label}</summary><div class="bio-text">${paras.map((p) => `<p>${esc(p)}</p>`).join('')}</div></details>`;
export function about() {
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">About</p><h1>About ${SITE.name}</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(SITE.titleLine)}</p></div>
<div class="wrap about">
<figure class="portrait"><img src="${asset('img/mark-480.webp')}" srcset="${asset('img/mark-240.webp')} 240w, ${asset('img/mark-480.webp')} 480w" sizes="(min-width: 48rem) 15rem, 12rem" width="480" height="480" alt="Mark DeLeap King" decoding="async"></figure>
<div class="about-text">${ABOUT_STORY.map((p) => `<p>${esc(p)}</p>`).join('')}
<p class="muted">I use my full name, ${esc(SITE.name)}, here and on my book.</p>
<p class="actions">${btn('/resume/', 'View resume')}${btn('/press/', 'Press and media kit', 'secondary')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${btn('/contact/', 'Send a message', 'secondary')}</p></div>
</div>
<section class="wrap block"><h2>What I bring</h2><ul class="bring">${BRING.map(([h, t]) => `<li><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('')}</ul></section>
<section class="wrap block" aria-labelledby="wt-h"><h2 id="wt-h">Working together</h2><p>I work with companies as an executive, as an advisor and on boards. If you are filling a role, <a href="/roles/">roles I fit</a> lists each kind with the work that matches. What each way of working looks like, and how to start, is on the <a href="/advisory/">working with me</a> page. I also speak with boards and leadership teams; see <a href="/speaking/">speaking and briefings</a>. If you would rather just talk, <a href="/contact/">start a conversation</a>.</p><p class="actions">${btn('/roles/', 'Roles I fit')}${btn('/advisory/', 'Working with me', 'secondary')}${btn('/interview/', 'Questions I am asked', 'secondary')}${btn('/contact/', 'Start a conversation', 'secondary')}</p></section>
<section class="wrap block"><h2>Education and credentials</h2><ul class="plain">${EDUCATION.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
<section class="wrap block"><h2>Book</h2><p>${bookLine()}. <a href="/book/">About the book</a>, or <a href="${SITE.book}">find it on Amazon</a>.</p></section>
<section class="wrap block" aria-labelledby="else-h"><h2 id="else-h">Where else to find me</h2><ul class="plain"><li><a href="${SITE.linkedin}" rel="me noopener">LinkedIn</a>: roles, posts and articles</li><li><a href="${SITE.github}" rel="me noopener">GitHub</a>: case studies and engineering samples</li><li><a href="${SITE.introworth}" rel="me noopener">Introworth</a>: my career profile</li><li><a href="${SITE.company}/about/" rel="me noopener">CloudVerg</a>: where I build products hands-on</li><li><a href="${SITE.book}" rel="me noopener">Amazon</a>: my book, Perceptions &amp; Realities</li><li><a href="${SITE.medium}" rel="me noopener">Medium</a>: essays</li><li><a href="${SITE.x}" rel="me noopener">X</a>: short notes</li><li><a href="${SITE.theorg}" rel="me noopener">The Org</a>: my place at CloudVerg</li></ul></section>
<section class="wrap block"><h2>Writing</h2><ul class="plain">${WRITING.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul><p><a href="/writing/">All essays and articles</a></p></section>
<section class="wrap block bios" id="bios" aria-labelledby="bios-h"><h2 id="bios-h">Bios for introductions</h2><p class="muted">Three lengths, ready to copy for a program, a panel or an introduction.</p>${bio('Short', [SITE.titleLine])}${bio('Medium', [BIO_SHORT])}${bio('Long', LONG_BIO)}<p>For search firms and boards, the one-page <a href="/brief/">executive brief</a> (<a href="${BRIEF_PDF}" download>PDF</a>) covers the same ground.</p></section>
<section class="wrap block"><h2>Recent work</h2><p>Most recently I have been building products hands-on at <a href="${SITE.company}">CloudVerg</a>, the software company behind the products in the <a href="/work/">case studies</a>.</p></section>`;
  return {
    path: '/about/', title: 'About Mark DeLeap King | Executive and technology advisor',
    description: 'About Mark DeLeap King: more than 30 years of technology leadership at a publicly listed company, GE Digital and Google.',
    current: '/about/', og: 'og/about.png', body,
    ld: [profilePageLd(`${SITE.url}/about/`, 'About Mark DeLeap King', LONG_BIO[0]), breadcrumbLd([['Home', '/'], ['About', '/about/']])],
  };
}

// ---------- Contact ----------
export function contact() {
  const f = (id, label, control, hint = '') => `<div class="field"><label for="${id}">${label}</label>${control}${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}</div>`;
  // Essay and guide endings link /contact/?topic=advisory&from=/writing/slug/; contact.js names the piece and sends its path as ref.
  const pieces = Object.fromEntries([...ESSAYS.map((e) => [`/writing/${e.slug}/`, e.title]), ...GUIDES.map((g) => [`/guides/${g.slug}/`, g.title]), ...STUDIES.map((c) => [`/work/${c.slug}/`, c.title]), ...ROLEFIT.roles.map((r) => [`/roles/#${r.id}`, r.h]), ['/board-readiness/', 'Board Readiness Score'], ['/board-workshop/', 'Board workshop on AI and security'], ['/program-review/', 'Two-week technology program review'], ['/program-review/finance-system/', 'Finance and payroll systems']]);
  // Each role on /roles/ brings its own first-note prompt.
  const prompts = Object.fromEntries(ROLEFIT.roles.map((r) => [`/roles/#${r.id}`, r.ask]));
  const form = `<form class="cform" method="post" action="/api/contact.php" accept-charset="UTF-8" data-pieces="${esc(JSON.stringify(pieces))}" data-prompts="${esc(JSON.stringify(prompts))}">
<p class="hp" aria-hidden="true"><label>Leave this field empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
${f('c-name', 'Name <span class="req">(required)</span>', '<input id="c-name" name="name" type="text" required maxlength="120" autocomplete="name" autocapitalize="words" enterkeyhint="next" aria-describedby="c-name-h">', 'Your full name.')}
${f('c-email', 'Email <span class="req">(required)</span>', '<input id="c-email" name="email" type="email" required maxlength="200" autocomplete="email" inputmode="email" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-describedby="c-email-h">', 'I use it only to reply.')}
${f('c-company', 'Company <span class="opt">(optional)</span>', '<input id="c-company" name="company" type="text" maxlength="160" autocomplete="organization" autocapitalize="words" enterkeyhint="next">')}
${f('c-topic', 'What is this about?', '<select id="c-topic" name="topic"><option value="role">An executive role</option><option value="contract">A contract or part-time role</option><option value="advisory">A board or advisory role</option><option value="teardown">A Ten Minute Teardown</option><option value="introduction">An introduction</option><option value="speaking">Speaking or writing</option><option value="press">Press or expert comment</option><option value="other">Something else</option></select>')}
<input type="hidden" name="ref" id="c-ref" value=""><p class="from-note" id="c-ref-note" hidden></p>
${f('c-message', 'Message <span class="req">(required)</span>', '<textarea id="c-message" name="message" required rows="7" maxlength="4000" autocapitalize="sentences" aria-describedby="c-message-h" placeholder="The role, who it reports to, and what has to be true in the first year."></textarea>', 'Up to 4000 characters.')}
<div data-ts></div>
<p class="actions"><button class="btn btn-primary" type="submit">Send message</button></p>
<p class="muted">Your message goes straight to me.</p>
</form>`;
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Say hello</p><h1>Contact me</h1><span class="rule" aria-hidden="true"></span><p class="lede">Executive roles, contract work, advisory work, board conversations or an introduction: send this form. It comes to me, and I answer by email.</p></div>
<div class="wrap block contact-grid"><section class="cform-wrap" aria-labelledby="form-h"><h2 id="form-h">Send a message</h2>${form}</section>
<aside class="routes-col" aria-label="Other ways to reach me"><ul class="routes">
<li><h2>Book a time</h2><p>See when I am free and pick a time, or paste the times that suit you.</p><p>${btn(SITE.booking, 'Book a time')}</p></li>
<li><h2>LinkedIn</h2><p>The quickest route. Send a message on LinkedIn.</p><p>${btn(SITE.linkedin, 'Message me on LinkedIn')}</p><p class="muted">Or <a href="/mark-deleap-king.vcf" download type="text/vcard">save my contact card</a> to your phone or address book.</p></li>
<li><h2>CloudVerg</h2><p>For work with my company, use the CloudVerg contact page.</p><p>${btn(SITE.companyContact, 'CloudVerg contact page', 'secondary')}</p></li>
</ul></aside></div>`;
  return {
    path: '/contact/', title: 'Contact Mark DeLeap King', description: 'Contact Mark DeLeap King with a message form, by LinkedIn message or through the CloudVerg contact page. Executive roles, advisory work and introductions are welcome.',
    current: '/contact/', og: 'og/contact.png', script: 'contact.js', body, ld: [{ '@context': 'https://schema.org', '@type': 'ContactPage', '@id': `${SITE.url}/contact/#page`, url: `${SITE.url}/contact/`, name: 'Contact Mark DeLeap King', inLanguage: 'en', isPartOf: { '@id': `${SITE.url}/#website` }, mainEntity: { '@id': `${SITE.url}/#person` } }, breadcrumbLd([['Home', '/'], ['Contact', '/contact/']])],
  };
}

export function privacy() {
  const h = (t, ...ps) => `<h2>${t}</h2>${ps.map((x) => `<p>${x}</p>`).join('')}`;
  return {
    path: '/privacy/', title: 'Privacy policy | Mark DeLeap King', description: 'What markdeleapking.com collects when you read a page, send a message or order from the shop, why it is needed, and how long it is kept.',
    body: `<div class="wrap page-head hero-band"><p class="eyebrow">Privacy</p><h1>Privacy</h1><span class="rule" aria-hidden="true"></span><p class="lede">There are no accounts here. This is everything the site collects and why.</p></div>
<div class="wrap block prose">
${h('The contact form', 'When you send a message I get your name, email address, company if you give it, and what you wrote. I use it to reply to you.', 'The server also notes your IP address and browser to stop spam. Those two are removed after 30 days, and the whole message is deleted after a year. Cloudflare Turnstile checks that a person is sending the form.')}
${h('Visit counts', 'Cloudflare Web Analytics counts page views and loading speed. It sets no cookies and does not follow you to other sites. Google Analytics, loaded through Google Tag Manager, also counts visits and which pages people read. Microsoft Advertising (UET) counts visits that come from Bing ads. Where the law asks for your consent it waits for your choice first. You can turn it off with the <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out</a>.')}
${h('Ads', 'Some reading pages show Google ads. Google and its partners may use cookies to choose them, and where the law asks for your consent you are asked first. You can change what Google shows you in <a href="https://adssettings.google.com/">Google ad settings</a>, and read <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from sites like this one</a>.', 'Partner and sponsor boxes from OneLifeVibe load in a closed frame that cannot read this page.')}
${h('The shop', 'If you order, you pay by card through the payment provider, so card numbers never reach this site. Your name and delivery address go to the printer who makes and ships your order.')}
${h('Your choices', 'To see, correct or delete anything you have sent me, use the <a href="/contact/">contact form</a>. I do not sell your details to anyone.')}
</div>`,
    ld: [breadcrumbLd([['Home', '/'], ['Privacy', '/privacy/']])],
  };
}

export function contactSent() {
  return {
    path: '/contact/sent/', title: 'Message sent | Mark DeLeap King', description: 'Your message was sent to Mark DeLeap King.', noindex: true, current: '/contact/',
    body: `<div class="wrap page-head hero-band"><p class="eyebrow">Message sent</p><h1>Thank you</h1><span class="rule" aria-hidden="true"></span><p class="lede">Your message is with me, and I answer by email.</p><p>While you wait:</p><ul class="nf-list"><li><a href="/mark-deleap-king.vcf" download type="text/vcard">Save my contact card</a>: name, title, site and LinkedIn in your address book</li><li><a href="/resume/">Download the resume</a>: two pages, also as a PDF</li><li><a href="/work/verg-console/">Read the Verg platform case study</a>: the work I would talk about first</li></ul><p class="actions">${btn('/', 'Home')}${btn(SITE.linkedin, 'Connect on LinkedIn', 'secondary')}</p><div hidden data-cv-event="generate_lead" data-cv-params='{"method":"contact"}'></div></div>`,
  };
}

export function contactError() {
  return {
    path: '/contact/error/', title: 'Message not sent | Mark DeLeap King', description: 'Your message could not be sent. Try again or use LinkedIn.', noindex: true, current: '/contact/',
    body: `<div class="wrap page-head hero-band"><p class="eyebrow">Message not sent</p><h1>That did not go through</h1><span class="rule" aria-hidden="true"></span><p class="lede">Your message could not be sent. A required field may have been empty or invalid, the quick human check did not finish, or too many messages came from your connection in a short time.</p><p>What you typed is still in the form. Go back and try again in a little while, or message me on LinkedIn.</p><p class="actions">${btn('/contact/?again=1', 'Back to the form')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}</p></div>`,
  };
}

export function notFound() {
  return {
    path: '/404.html', title: 'Page not found | Mark DeLeap King', description: 'That page does not exist. Go to the home page, the case studies or the resume.', noindex: true,
    body: `<div class="wrap page-head"><p class="eyebrow">Error 404</p><h1>That page is not here</h1><p class="lede">The link may be old or mistyped. These are the pages most people come for:</p>
<ul class="nf-list">
<li><a href="/work/verg-console/">The Verg platform case study</a>: networking, security and monitoring in one console</li>
<li><a href="/work/">All case studies</a>: the products I designed, built and run</li>
<li><a href="/experience/">Experience</a>: every role, in depth</li>
<li><a href="/writing/">Writing</a>: essays on leading technology</li>
<li><a href="/range/">Range</a>: every discipline, with proof</li>
<li><a href="/resume/">Resume</a>: also as a PDF</li>
<li><a href="/contact/">Contact</a>: send me a message</li>
</ul>
<p class="actions">${btn('/', 'Go to the home page')}</p></div>`,
  };
}

export const allPages = () => [home(), experience(), leadership(), writingIndex(), ...essayPages(), guidesIndex(), ...guidePages(), ...intlGuidePages(), ...topicPages(), faqPage(), rolesPage(), advisory(), teardownPage(), boardWorkshopPage(), programReviewPage(), financeReviewPage(), servicesPage(), pressPage(), sampleReportPage(), forBossPage(), hirePage(), now(), briefPage(), interviewPage(), referencePage(), speakingPage(), readinessPage(), workIndex(), rangePage(), proofPage(), ...casePages(), bookPage(), resume(), about(), contact(), privacy(), contactSent(), contactError(), notFound()].map(applySeo);
