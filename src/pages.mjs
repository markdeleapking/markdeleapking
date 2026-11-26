import { esc } from './util.mjs';
import { SITE, BIO_SHORT, LONG_BIO, LOOKING_FOR, BRING, PRINCIPLES, EXPERIENCE, EDUCATION, SKILLS_CORE, SKILLS_TOOLS, WRITING } from './site.mjs';
import { STUDIES, ORDER, FEATURED } from './work.mjs';
import { diagram } from './diagram.mjs';
import { asset, profilePageLd, websiteLd, breadcrumbLd } from './layout.mjs';
import { RANGE, RANGE_INTRO, GALLERY, GALLERY_META } from './range.mjs';

const study = (slug) => STUDIES.find((s) => s.slug === slug);
const mail = () => (SITE.email ? `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : '');
const btn = (href, text, kind = 'primary', extra = '') => `<a class="btn btn-${kind}" href="${href}"${extra}>${text}</a>`;

function img(name, w, h, alt, cls = '') {
  return `<img${cls ? ` class="${cls}"` : ''} src="${asset(`img/${name}`)}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
}
// Browser-style frame: decorative bar, rounded corners, soft glow (CSS).
const frame = (inner, cls = '') => `<div class="frame${cls ? ' ' + cls : ''}"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>${inner}</div>`;
const SHOT_H = { erpsav: [1200, 667] };
function desktopShot(s) {
  const a1200 = asset(`img/${s.img}-desktop-1200.webp`), a640 = asset(`img/${s.img}-desktop-640.webp`);
  const [w, h] = SHOT_H[s.img] || [1200, 750];
  return `<figure class="shot">${frame(`<img src="${a1200}" srcset="${a640} 640w, ${a1200} 1200w" sizes="(min-width: 62rem) 56rem, calc(100vw - 2rem)" width="${w}" height="${h}" alt="${esc(s.imgAlt)}" loading="lazy" decoding="async">`)}</figure>`;
}
const sec = (num, id, title, inner, cls = '') => `<section class="wrap sec${cls ? ' ' + cls : ''}" id="${id}" aria-labelledby="${id}-h"><header class="sec-h"><span class="num" aria-hidden="true">${num}</span><h2 id="${id}-h">${title}</h2></header>${inner}</section>`;

function card(s) {
  return `<li class="card"><a href="/work/${s.slug}/"><span class="tag">${esc(s.tag)}</span><h3>${esc(s.title)}</h3><p>${esc(s.kicker)}</p><span class="more">Read the case study</span></a></li>`;
}

// ---------- Home ----------
const CHIPS = ['Google', 'GE Digital, now GE Vernova', 'Founder, CloudVerg', '12+ live products', 'AI agents as the team'];

function gallery() {
  const initials = (n) => n.replace(/[^A-Za-z]/g, '').slice(0, 2);
  const cards = GALLERY.map((g, i) => {
    const m = GALLERY_META[g.name] || {};
    const host = g.url.replace(/^https:\/\//, '');
    const visual = m.img
      ? frame(img(m.img, 640, m.h || 400, `${g.name} home page`), 'gframe')
      : `<div class="frame gframe tcard t${(i % 5) + 1}"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="tc" aria-hidden="true"><span class="tc-i">${esc(initials(g.name))}</span><span class="tc-h">${esc(host)}</span></div></div>`;
    return `<li class="gcard">${visual}<div class="gb"><h3>${esc(g.name)}</h3><p>${esc(g.line)}</p><p class="gl"><a class="vis" href="${g.url}" rel="noopener" target="_blank">Visit<span class="sr"> ${esc(g.name)} (opens the live site)</span></a>${m.slug ? `<a href="/work/${m.slug}/">Case study<span class="sr"> for ${esc(g.name)}</span></a>` : ''}</p></div></li>`;
  }).join('');
  return `<ul class="gallery">${cards}</ul>`;
}

function rangeCards(detail = false) {
  return `<ul class="range${detail ? ' range-wide' : ''}">${RANGE.map((r) => `<li class="rcard"><h3>${esc(r.discipline)}</h3><p class="what">${esc(r.what)}</p><p class="proof"><span class="lbl">Proof</span> ${esc(r.proof)}${r.link ? ` <a href="${r.link}">${r.link === '/work/' ? 'See the work' : 'Read the case study'}</a>` : ''}</p></li>`).join('')}</ul>`;
}

export function home() {
  const roles = LOOKING_FOR.roles.map((r) => `<li>${esc(r)}</li>`).join('');
  const body = `<section class="hero wrap" aria-labelledby="top">
<div class="hero-text stagger">
<p class="eyebrow"><span class="num" aria-hidden="true">01</span> Open to roles across the United States</p>
<h1 id="top">${SITE.name}</h1>
<span class="rule" aria-hidden="true"></span>
<p class="hero-line">I lead engineering organizations, and I still build.</p>
<p class="hero-sub">${esc(SITE.titleLine)}</p>
<p class="actions">${btn('/resume/', 'View resume')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${SITE.email ? btn('mailto:' + esc(SITE.email), 'Email', 'secondary') : ''}</p>
<ul class="chips">${CHIPS.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
</div>
<figure class="hero-photo"><div class="ring"><img src="${asset('img/mark-480.webp')}" srcset="${asset('img/mark-240.webp')} 240w, ${asset('img/mark-480.webp')} 480w" sizes="(min-width: 48rem) 22rem, 70vw" width="480" height="480" alt="Mark DeLeap King" decoding="async"></div></figure>
</section>
${sec('02', 'products', 'Open them. They are live.', `<p class="sec-lead">Real products with real checkouts, designed, built and run by me. Each opens the live site.</p>${gallery()}<p class="more-link"><a href="/work/">All case studies</a></p>`)}
${sec('03', 'range', 'Range', `<p class="sec-lead">${esc(RANGE_INTRO)}</p>${rangeCards()}<p class="more-link"><a href="/range/">Range on its own page</a></p>`)}
<div class="wrap duo">
<section class="sec bento" id="agents" aria-labelledby="agents-h"><header class="sec-h"><span class="num" aria-hidden="true">04</span><h2 id="agents-h">How I run AI agents as an engineering team</h2></header>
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
<section class="sec bento" id="platform" aria-labelledby="platform-h"><header class="sec-h"><span class="num" aria-hidden="true">05</span><h2 id="platform-h">The platform underneath</h2></header>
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
<section class="wrap strip" aria-label="How I work"><h2 class="sr">How I work</h2><ul>${PRINCIPLES.map(([h, t]) => `<li><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('')}</ul></section>
${sec('06', 'experience', 'Experience', `<ol class="timeline">${EXPERIENCE.map((e) => `<li><p class="when">${esc(e.dates)}</p><div class="tl-b"><h3>${esc(e.short || e.role)}</h3><p class="org">${esc(e.org)}</p><p>${esc(e.line)}</p></div></li>`).join('')}</ol><p class="more-link"><a href="/resume/">Full resume</a></p>`)}
${sec('07', 'contact', 'What I am looking for', `<div class="looking"><div><p class="big">${esc(LOOKING_FOR.lead)}</p><ul class="plain">${roles}</ul><p>${esc(LOOKING_FOR.close)}</p><p class="muted">${esc(LOOKING_FOR.where)}</p></div>
<div class="cta"><p class="mono-l">Say hello</p><p>The quickest way to reach me is a message on LinkedIn.</p><p class="actions">${btn(SITE.linkedin, 'LinkedIn')}${btn('/resume/', 'View resume', 'secondary')}</p>${SITE.email ? `<p>Email: ${mail()}</p>` : ''}<p><a href="/contact/">Other ways to reach me</a></p></div></div>`)}
<section class="wrap writing" aria-labelledby="writing-h"><h2 id="writing-h">Writing</h2><ul>${WRITING.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}<li>Book: <a href="${SITE.book}"><em>Perceptions &amp; Realities</em></a> (2025)</li></ul></section>`;
  return {
    path: '/', title: 'Mark DeLeap King | Engineering leader: platform, reliability, security and AI',
    description: 'Mark DeLeap King is an engineering leader for platform, reliability, security and AI, founder of CloudVerg, previously Google and GE Digital. Live products, range, resume and contact.',
    current: '/', og: 'og/home.png', bodyClass: 'is-home', body,
    ld: [profilePageLd(`${SITE.url}/`, 'Mark DeLeap King', SITE.titleLine), websiteLd()],
  };
}

export function rangePage() {
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow"><span class="num" aria-hidden="true">03</span> Range</p><h1>Range</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(RANGE_INTRO)}</p></div>
<div class="wrap block">${rangeCards(true)}<p class="actions">${btn('/work/', 'See the case studies')}${btn('/resume/', 'View resume', 'secondary')}</p></div>`;
  return {
    path: '/range/', title: 'Range | Mark DeLeap King',
    description: 'Every discipline Mark DeLeap King has run, with proof: engineering leadership, AI, reliability, security, product, program delivery, IT, growth and more.',
    current: '/range/', og: 'og/generic.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Range', '/range/']])],
  };
}

// ---------- Work ----------
export function workIndex() {
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Case studies</p><h1>Work</h1><span class="rule" aria-hidden="true"></span><p class="lede">Case studies of products I designed, built and run, and of the way I run them. Each one covers the problem, what I built, the architecture, the trade-offs and what it shows about how I lead.</p></div>
<div class="wrap block"><ul class="cards cards-wide">${ORDER.map((s) => card(study(s))).join('')}</ul></div>`;
  return {
    path: '/work/', title: 'Work: case studies | Mark DeLeap King',
    description: 'Case studies by Mark DeLeap King: AI-native engineering, running a platform solo, the Verg console, OneLifeVibe, PersonalAgent, ERPSav and more.',
    current: '/work/', body,
    ld: [breadcrumbLd([['Home', '/'], ['Work', '/work/']])],
  };
}

function caseBody(s, idx) {
  const list = s.built.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('');
  const dec = s.decisions.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('');
  const prev = study(ORDER[(idx + ORDER.length - 1) % ORDER.length]);
  const next = study(ORDER[(idx + 1) % ORDER.length]);
  return `<article class="wrap case">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/work/">Work</a></nav>
<header class="page-head hero-band">
<p class="eyebrow">${esc(s.tag)}</p>
<h1>${esc(s.title)}</h1>
<span class="rule" aria-hidden="true"></span>
<p class="lede">${esc(s.kicker)}</p>
${s.live ? `<p class="muted">Live: <a href="${s.live[1]}">${esc(s.live[0])}</a></p>` : ''}
</header>
${s.img ? desktopShot(s) : ''}
<section><h2>The problem</h2>${s.problem.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
<section><h2>What I built</h2><ul class="bullets">${list}</ul></section>
<section><h2>Architecture</h2>${diagram(s.diagram)}${s.archNote ? `<p>${esc(s.archNote)}</p>` : ''}
${s.img ? `<figure class="phone">${img(`${s.img}-mobile-420.webp`, 420, 910, s.mobileAlt)}</figure>` : ''}</section>
<section><h2>Decisions and trade-offs</h2><ul class="bullets">${dec}</ul></section>
<section><h2>What it shows about how I lead</h2>${s.leads.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
${s.stack ? `<section><h2>Stack</h2><p class="muted">${esc(s.stack)}</p></section>` : ''}
<nav class="pager" aria-label="More case studies"><a href="/work/${prev.slug}/"><span>Previous</span>${esc(prev.title)}</a><a href="/work/${next.slug}/"><span>Next</span>${esc(next.title)}</a></nav>
<p class="actions">${btn('/resume/', 'View resume')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}</p>
</article>`;
}

export function casePages() {
  return STUDIES.map((s) => {
    const idx = ORDER.indexOf(s.slug);
    const url = `${SITE.url}/work/${s.slug}/`;
    return {
      path: `/work/${s.slug}/`, title: `${s.title} | Mark DeLeap King`, description: s.desc, current: '/work/', type: 'article', og: 'og/generic.png',
      body: caseBody(s, idx), study: s,
      ld: [{
        '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`, headline: s.title, description: s.desc, url,
        mainEntityOfPage: url, inLanguage: 'en', image: `${SITE.url}${asset('og/generic.png')}`,
        author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: `${SITE.url}/` },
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
<p class="r-title">Engineering leader for platform, reliability, security and AI</p>
<p class="r-contact">United States, open to relocation | markdeleapking.com | <a href="${SITE.linkedin}">${SITE.linkedinShort}</a></p>
<p class="actions no-print"><a class="btn btn-primary" href="${SITE.pdf}" download>Download PDF</a>${btn(SITE.linkedin, 'LinkedIn', 'secondary')}</p>
</header>
<section><h2>Summary</h2><p>${esc(BIO_SHORT)}</p><p>${esc(LOOKING_FOR.where)}</p></section>
<section><h2>Experience</h2>${jobs}</section>
<section><h2>Education</h2><ul>${EDUCATION.map((x) => `<li>${esc(x)}</li>`).join('')}<li>Author, <em>Perceptions &amp; Realities</em> (2025)</li><li>Patent application in preparation: Dynamic Agentic AI Resource Orchestration System for Multi-Tenant Architectures</li></ul></section>
<section><h2>Skills</h2><p><strong>Leadership and architecture:</strong> ${esc(SKILLS_CORE.join(', '))}.</p><p><strong>Technologies and practices:</strong> ${esc(SKILLS_TOOLS.join(', '))}.</p></section>
</article>`;
  return {
    path: '/resume/', title: 'Resume | Mark DeLeap King', description: 'Resume of Mark DeLeap King: engineering leader for platform, reliability, security and AI. CloudVerg, Google, GE Digital, Agennix. Download as PDF.',
    current: '/resume/', bodyClass: 'is-resume', body,
    ld: [breadcrumbLd([['Home', '/'], ['Resume', '/resume/']])],
  };
}

// ---------- About ----------
export function about() {
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">About</p><h1>About Mark DeLeap King</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(SITE.titleLine)}</p></div>
<div class="wrap about">
<figure class="portrait"><img src="${asset('img/mark-480.webp')}" srcset="${asset('img/mark-240.webp')} 240w, ${asset('img/mark-480.webp')} 480w" sizes="(min-width: 48rem) 15rem, 12rem" width="480" height="480" alt="Mark DeLeap King" decoding="async"></figure>
<div class="about-text">${LONG_BIO.map((p) => `<p>${esc(p)}</p>`).join('')}
<p class="actions">${btn('/resume/', 'View resume')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${SITE.email ? btn('mailto:' + esc(SITE.email), 'Email', 'secondary') : ''}</p></div>
</div>
<section class="wrap block"><h2>What I bring</h2><ul class="bring">${BRING.map(([h, t]) => `<li><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('')}</ul></section>
<section class="wrap block"><h2>What I am looking for</h2><p>${esc(LOOKING_FOR.lead)}</p><ul class="plain">${LOOKING_FOR.roles.map((r) => `<li>${esc(r)}</li>`).join('')}</ul><p>${esc(LOOKING_FOR.close)}</p><p class="muted">${esc(LOOKING_FOR.where)}</p></section>
<section class="wrap block"><h2>Education and credentials</h2><ul class="plain">${EDUCATION.map((x) => `<li>${esc(x)}</li>`).join('')}<li>Patent application in preparation: Dynamic Agentic AI Resource Orchestration System for Multi-Tenant Architectures</li></ul></section>
<section class="wrap block"><h2>Book</h2><p><a href="${SITE.book}"><em>Perceptions &amp; Realities</em></a> (2025).</p></section>
<section class="wrap block"><h2>Writing</h2><ul class="plain">${WRITING.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul></section>
<section class="wrap block"><h2>Company</h2><p>I founded and run <a href="${SITE.company}">CloudVerg</a>, a software company that builds and operates the products described in the <a href="/work/">case studies</a>.</p>${SITE.email ? `<p>Email: ${mail()}</p>` : ''}</section>`;
  return {
    path: '/about/', title: 'About Mark DeLeap King | Engineering leader and founder of CloudVerg',
    description: 'About Mark DeLeap King: global engineering leadership at GE Digital and Google, then founder of CloudVerg, building and running live products with AI agents as the engineering team.',
    current: '/about/', og: 'og/home.png', body,
    ld: [profilePageLd(`${SITE.url}/about/`, 'About Mark DeLeap King', LONG_BIO[0]), breadcrumbLd([['Home', '/'], ['About', '/about/']])],
  };
}

// ---------- Contact ----------
export function contact() {
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Say hello</p><h1>Contact</h1><span class="rule" aria-hidden="true"></span><p class="lede">Recruiters and hiring leaders are welcome. A short note about the role and the company is plenty.</p></div>
<div class="wrap block"><ul class="routes">
<li><h2>LinkedIn</h2><p>The quickest route. Send a message on LinkedIn.</p><p>${btn(SITE.linkedin, 'Message me on LinkedIn')}</p></li>
<li><h2>CloudVerg</h2><p>For work with my company, use the CloudVerg contact page.</p><p>${btn(SITE.companyContact, 'CloudVerg contact page', 'secondary')}</p></li>
${SITE.email ? `<li><h2>Email</h2><p>${mail()}</p></li>` : ''}
</ul></div>`;
  return {
    path: '/contact/', title: 'Contact Mark DeLeap King', description: 'Contact Mark DeLeap King by LinkedIn message or through the CloudVerg contact page.',
    current: '/contact/', body, ld: [breadcrumbLd([['Home', '/'], ['Contact', '/contact/']])],
  };
}

export function notFound() {
  return {
    path: '/404.html', title: 'Page not found | Mark DeLeap King', description: 'That page does not exist. Go to the home page, the case studies or the resume.', noindex: true,
    body: `<div class="wrap page-head"><h1>That page is not here</h1><p class="lede">The link may be old or mistyped.</p><p class="actions">${btn('/', 'Home')}${btn('/work/', 'Case studies', 'secondary')}${btn('/resume/', 'Resume', 'secondary')}</p></div>`,
  };
}

export const allPages = () => [home(), workIndex(), rangePage(), ...casePages(), resume(), about(), contact(), notFound()];
