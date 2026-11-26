import { esc } from './util.mjs';
import { SITE, BIO_SHORT, LONG_BIO, LOOKING_FOR, BRING, PRINCIPLES, EXPERIENCE, EDUCATION, SKILLS_CORE, SKILLS_TOOLS, WRITING } from './site.mjs';
import { STUDIES, ORDER, FEATURED } from './work.mjs';
import { diagram } from './diagram.mjs';
import { asset, profilePageLd, websiteLd, breadcrumbLd, personLd } from './layout.mjs';

const study = (slug) => STUDIES.find((s) => s.slug === slug);
const mail = () => (SITE.email ? `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : '');

const btn = (href, text, kind = 'primary', extra = '') => `<a class="btn btn-${kind}" href="${href}"${extra}>${text}</a>`;

function img(name, w, h, alt, cls = '', srcset = '') {
  return `<img${cls ? ` class="${cls}"` : ''} src="${asset(`img/${name}`)}"${srcset} width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
}
function desktopShot(s) {
  const a1200 = asset(`img/${s.img}-desktop-1200.webp`), a640 = asset(`img/${s.img}-desktop-640.webp`);
  return `<figure class="shot"><img src="${a1200}" srcset="${a640} 640w, ${a1200} 1200w" sizes="(min-width: 62rem) 56rem, calc(100vw - 2rem)" width="1200" height="750" alt="${esc(s.imgAlt)}" loading="lazy" decoding="async"></figure>`;
}

function card(s) {
  return `<li class="card"><a href="/work/${s.slug}/"><span class="tag">${esc(s.tag)}</span><h3>${esc(s.title)}</h3><p>${esc(s.kicker)}</p><span class="more">Read the case study</span></a></li>`;
}

const wrapMain = (inner) => inner;

// ---------- Home ----------
export function home() {
  const proof = [
    ['GE Digital', 'Senior Director. Led a global engineering organization.'],
    ['Google', 'Senior Engineering Leader (L7). Engineering productivity for privacy, safety and security.'],
    ['CloudVerg', 'Founder. More than a dozen live products, built and run with AI agents as the engineering team.'],
  ];
  const body = `<section class="hero wrap">
<p class="eyebrow">${esc(SITE.location)}</p>
<h1>${SITE.name}</h1>
<p class="lede">${esc(SITE.titleLine)}</p>
<p class="bio">${esc(BIO_SHORT)}</p>
<p class="actions">${btn('/resume/', 'View resume')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${SITE.email ? btn('mailto:' + esc(SITE.email), 'Email', 'secondary') : ''}</p>
</section>
<section class="proof" aria-label="Where I have led engineering"><div class="wrap"><ul>${proof.map(([n, t]) => `<li><strong>${n}</strong><span>${esc(t)}</span></li>`).join('')}</ul></div></section>
<section class="wrap block" id="looking-for">
<h2>What I am looking for</h2>
<p>${esc(LOOKING_FOR.lead)}</p>
<ul class="plain">${LOOKING_FOR.roles.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
<p>${esc(LOOKING_FOR.close)}</p>
<p class="muted">${esc(LOOKING_FOR.where)}</p>
</section>
<section class="wrap block" id="work">
<h2>Selected work</h2>
<p class="section-lead">Products I designed, built and run, and how I run them.</p>
<ul class="cards">${FEATURED.map((s) => card(study(s))).join('')}</ul>
<p class="more-link"><a href="/work/">All case studies</a></p>
</section>
<section class="wrap block" id="how">
<h2>How I work</h2>
<ul class="principles">${PRINCIPLES.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('')}</ul>
</section>
<section class="wrap block" id="experience">
<h2>Experience</h2>
<ol class="timeline">${EXPERIENCE.map((e) => `<li><p class="when">${esc(e.dates)}</p><div><h3>${esc(e.short || e.role)}, ${esc(e.org)}</h3><p>${esc(e.line)}</p></div></li>`).join('')}</ol>
<p class="more-link"><a href="/resume/">Full resume</a></p>
</section>
<section class="wrap block" id="writing">
<h2>Writing</h2>
<ul class="plain">${WRITING.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul>
<p>Author of <a href="${SITE.book}"><em>Perceptions &amp; Realities</em></a> (2025).</p>
</section>
<section class="wrap block contact-block" id="contact">
<h2>Contact</h2>
<p>The quickest way to reach me is a message on LinkedIn.</p>
<p class="actions">${btn(SITE.linkedin, 'LinkedIn')}${btn('/resume/', 'View resume', 'secondary')}${btn('/contact/', 'Other ways to reach me', 'secondary')}</p>
${SITE.email ? `<p>Email: ${mail()}</p>` : ''}
</section>`;
  return {
    path: '/', title: 'Mark DeLeap King | Engineering leader: platform, reliability, security and AI',
    description: 'Mark DeLeap King is an engineering leader for platform, reliability, security and AI, founder of CloudVerg, previously Google and GE Digital. Resume, case studies and contact.',
    current: '/', og: 'og/home.png', body: wrapMain(body),
    ld: [profilePageLd(`${SITE.url}/`, 'Mark DeLeap King', SITE.titleLine), websiteLd()],
  };
}

// ---------- Work ----------
export function workIndex() {
  const body = `<div class="wrap page-head"><h1>Work</h1><p class="lede">Case studies of products I designed, built and run, and of the way I run them. Each one covers the problem, what I built, the architecture, the trade-offs and what it shows about how I lead.</p></div>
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
<header class="page-head">
<p class="eyebrow">${esc(s.tag)}</p>
<h1>${esc(s.title)}</h1>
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
<p class="r-contact">${SITE.location} | markdeleapking.com | <a href="${SITE.linkedin}">${SITE.linkedinShort}</a></p>
<p class="actions no-print"><a class="btn btn-primary" href="${SITE.pdf}" download>Download PDF</a>${btn(SITE.linkedin, 'LinkedIn', 'secondary')}</p>
</header>
<section><h2>Summary</h2><p>${esc(BIO_SHORT)}</p><p><strong>Target roles:</strong> ${esc(LOOKING_FOR.roles.join('; '))}. ${esc(LOOKING_FOR.where)}</p></section>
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
  const body = `<div class="wrap page-head"><p class="eyebrow">${esc(SITE.location)}</p><h1>About Mark DeLeap King</h1><p class="lede">${esc(SITE.titleLine)}</p></div>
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
  const body = `<div class="wrap page-head"><h1>Contact</h1><p class="lede">Recruiters and hiring leaders are welcome. A short note about the role and the company is plenty.</p></div>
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

export const allPages = () => [home(), workIndex(), ...casePages(), resume(), about(), contact(), notFound()];
