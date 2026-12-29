import { esc } from './util.mjs';
import { footCta } from './visual.mjs';
import { linked } from './seo-links.mjs';
import { SITE, KNOWS_ABOUT, SKILLS_CORE } from './site.mjs';

// Filled by build.mjs: logical asset name -> hashed public URL.
export const A = {};
export const asset = (n) => { if (!A[n]) throw new Error(`unknown asset ${n}`); return A[n]; };

// OneLifeVibe network placements and AdSense (owner order 2026-12-08). The frames and ads are mounted by assets/js/ads.js.
export const ADSENSE_CLIENT = 'ca-pub-9935541520505198';
// Pages with original reading content. Home gets the OLV home ad; never ads on the pages that sell my time, the book, the resume, contact or errors.
const ADS_RE = /^\/(writing|guides|topics|work|faq|interview|reference|range|proof)\//;
const NO_PARTNERS = /^\/(contact\/|404\.html)/;
// Placeholders stay tiny (home is near its size budget); assets/js/ads.js adds the site key, label and frame. Path comes from location.
const partners = (pos) => `<aside class="olv olv-p wrap" data-olv="p" data-pos="${pos}"></aside>`;
const adSlot = (slot) => `<aside class="olv olv-a wrap" data-olv="a" data-slot="${slot}"></aside>`;
export const olvHome = () => ({ ad: adSlot('home'), partners: partners('home') });

const NAV = [['/experience/', 'Experience'], ['/work/', 'Work'], ['/advisory/', 'Working with me'], ['/proof/', 'Proof of work'], ['/leadership/', 'Leadership'], ['/writing/', 'Writing'], ['/about/', 'About'], ['/contact/', 'Contact']];
// The full menu behind the header's Menu button: every main page, at most seven links a group.
const MENU = [
  ['Career', [['/experience/', 'Experience'], ['/leadership/', 'Leadership'], ['/resume/', 'Resume'], ['/brief/', 'Executive brief'], ['/reference/', 'Reference sheet'], ['/roles/', 'Roles I fit'], ['/hire/', 'For recruiters'], ['/about/', 'About']]],
  ['Work', [['/work/', 'Case studies'], ['/proof/', 'Proof of work'], ['/range/', 'Range'], ['/now/', 'Now']]],
  ['Ideas', [['/writing/', 'Writing'], ['/guides/', 'Guides'], ['/topics/', 'Topics'], ['/speaking/', 'Speaking'], ['/book/', 'Book']]],
  ['Work with me', [['/advisory/', 'Advisory'], ['/services/', 'Services and prices'], ['/program-review/', 'Two-week program review'], ['/board-workshop/', 'Board workshop'], ['/board-readiness/', 'Board Readiness Score'], ['/teardown/', 'Ten Minute Teardown'], ['/interview/', 'Questions I am asked'], ['/faq/', 'FAQ'], ['/contact/', 'Contact']]],
];

export function personLd() {
  const p = {
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: SITE.name,
    // One person, two spellings: the full name used everywhere and the short one people may search.
    givenName: 'Mark',
    additionalName: 'DeLeap',
    familyName: 'King',
    disambiguatingDescription: 'Executive and advisor across business, product, technology, programs and security, previously at Google and GE Digital',
    url: `${SITE.url}/`,
    image: { '@type': 'ImageObject', url: `${SITE.url}/mark-king.jpg`, contentUrl: `${SITE.url}/mark-king.jpg`, caption: 'Mark DeLeap King', width: 800, height: 800 },
    jobTitle: 'Executive and advisor',
    description: SITE.titleLine,
    worksFor: { '@type': 'Organization', name: 'CloudVerg', url: SITE.company },
    memberOf: { '@id': 'https://onelifevibe.com/#org' },
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'SPPU University' }, { '@type': 'Organization', name: 'GE Digital' }, { '@type': 'Organization', name: 'Google' }, { '@type': 'Organization', name: 'Agennix' }],
    knowsAbout: KNOWS_ABOUT,
    // The occupation as a standard code, so search engines and AI agents can match the profile to executive roles.
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Executive and advisor',
      description: 'Business, product, technology, programs, process, security, AI and operations. Board and advisory.',
      occupationalCategory: { '@type': 'CategoryCode', codeValue: '11-3021.00', name: 'Computer and Information Systems Managers', inCodeSet: { '@type': 'CategoryCodeSet', name: 'O*NET-SOC', url: 'https://www.onetcenter.org/taxonomy.html' } },
      skills: SKILLS_CORE.join(', '),
    },
    // Credentials exactly as the resume lists them (src/site.mjs EDUCATION); no dates or IDs are claimed.
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: "Master's degree in Computer Management", credentialCategory: 'degree', recognizedBy: { '@type': 'CollegeOrUniversity', name: 'SPPU University' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Advanced Project Management certificate', credentialCategory: 'certificate', recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Stanford University' } },
      { '@type': 'EducationalOccupationalCredential', name: 'IPMA project management certification', credentialCategory: 'certification', recognizedBy: { '@type': 'Organization', name: 'International Project Management Association' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Six Sigma', credentialCategory: 'certification', recognizedBy: { '@type': 'Organization', name: 'Caterpillar Inc.' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Novell networking certification', credentialCategory: 'certification', recognizedBy: { '@type': 'Organization', name: 'Standard Networks' } },
    ],
    homeLocation: { '@type': 'Place', name: SITE.location },
    sameAs: [SITE.linkedin, SITE.github, SITE.company, SITE.book, SITE.x, SITE.medium, SITE.introworth, SITE.theorg],
  };
  if (SITE.email) p.email = SITE.email;
  return p;
}

export function profilePageLd(url, name, desc) {
  return { '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${url}#profile`, url, name, description: desc, dateCreated: '2026-11-25', dateModified: new Date().toISOString().slice(0, 10), mainEntity: personLd() };
}

export const websiteLd = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, description: SITE.titleLine, publisher: { '@id': `${SITE.url}/#person` }, inLanguage: 'en' });

export function breadcrumbLd(items) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${path}` })) };
}

const ldTag = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

/** page: { path, title, description, body, og, ld: [objects], current, type } */
export function render(page) {
  const url = `${SITE.url}${page.path === '/404.html' ? '/' : page.path}`;
  const og = `${SITE.url}${asset(page.og || 'og/generic.png')}`;
  const robots = page.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="max-image-preview:large, max-snippet:-1, max-video-preview:-1">';
  const adsOn = ADS_RE.test(page.path);
  const isHome = page.path === '/';
  const showFootPartners = !isHome && !NO_PARTNERS.test(page.path);
  const useOlv = isHome || adsOn || showFootPartners;
  const nav = NAV.map(([h, t]) => `<li><a href="${h}"${page.current === h ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');
  const here = (h) => (page.path === h ? ' aria-current="page"' : '');
  const menu = MENU.map(([title, links]) => `<div><p>${title}</p><ul>${links.map(([h, t]) => `<li><a href="${h}"${here(h)}>${t}</a></li>`).join('')}</ul></div>`).join('');
  return `<!doctype html>
<html lang="${page.lang || 'en'}"${page.dir ? ` dir="${page.dir}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="msvalidate.01" content="408A4245CDF49B2BA29262F395C8AD1D">
<meta name="google-adsense-account" content="${ADSENSE_CLIENT}">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.path === '/404.html' ? '' : `<link rel="canonical" href="${url}">\n`}
${robots}<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#faf9f6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#12100e" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${page.type || 'website'}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="alternate" type="application/atom+xml" title="Mark DeLeap King: writing and case studies" href="/feed.xml">
<link rel="alternate" type="application/json" title="The record as data (JSON Resume)" href="/resume.json">
${(page.alternates || []).map((a) => `<link rel="alternate" type="${a.type}" title="${esc(a.title)}" href="${a.href}">`).join('\n')}
${page.headExtra || ''}
${(page.fonts || ['spectral-500', 'figtree-400', 'figtree-600']).map((f) => `<link rel="preload" href="/assets/font/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${asset('site.css')}">
<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>
<script src="${asset('gt.js')}" defer></script>
<script src="${asset('menu.js')}" defer></script>
${(page.ld || []).map(ldTag).join('\n')}
</head>
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
<div class="wrap head-in">
<a class="brand" href="/">${SITE.name}</a>
<nav aria-label="Main"><ul class="top">${nav}</ul><details class="menu"><summary>Menu</summary><div class="menu-panel"><div class="wrap menu-grid">${menu}</div></div></details></nav>
</div>
</header>
<main id="main">
${linked(page)}
${adsOn ? adSlot('inline') : ''}
</main>
${isHome ? footCta() : ''}
<footer class="site-foot">
${showFootPartners ? partners('footer') : ''}
<div class="wrap foot-in">
<p><strong>${SITE.name}</strong><br>Executive and advisor across business, product, technology, programs, process, security, AI and operations. Board and advisory.</p>
<ul>
<li><a href="${SITE.linkedin}" rel="me">LinkedIn</a></li>
<li><a href="${SITE.github}" rel="me">GitHub</a></li>
<li><a href="${SITE.introworth}" rel="me">Introworth</a></li>
<li><a href="${SITE.company}" rel="me">CloudVerg</a></li>
<li><a href="https://cloudverg.com/cloud/?utm_source=markdeleapking.com&amp;utm_medium=footer&amp;utm_campaign=runs-on-cloudverg">CloudVerg cloud servers</a></li>
<li><a href="/now/">Now</a></li>
<li><a href="/resume/">Resume</a></li>
<li><a href="/brief/">Executive brief</a></li>
<li><a href="/reference/">Reference sheet</a></li>
<li><a href="/press/">Press and media kit</a></li>
<li><a href="/interview/">Questions I am asked</a></li>
<li><a href="/roles/">Roles I fit</a></li>
<li><a href="/faq/">FAQ</a></li>
<li><a href="/board-readiness/">Board Readiness Score</a></li>
<li><a href="/guides/">Guides</a></li>
<li><a href="/topics/">Topics</a></li>
<li><a href="/speaking/">Speaking</a></li>
<li><a href="/proof/">Proof of work</a></li>
<li><a href="/range/">Range</a></li>
<li><a href="/book/">Book</a></li>
<li><a href="/shop">Shop</a></li>
<li><a href="/feed.xml">Writing feed</a></li>
<li><a href="/privacy/">Privacy</a></li>
<li><a href="/llms.txt">llms.txt</a></li>
</ul>
<div class="foot-fav"><div google-favorites-btn></div></div>
</div>
</footer>
${page.script ? `<script src="${asset(page.script)}" defer></script>
` : ''}${useOlv ? `<script src="${asset('ads.js')}" defer></script>
` : ''}${adsOn ? `<script src="${asset('adsense.js')}" defer></script>
` : ''}<details class="cvf"><summary aria-label="All our sites"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 1h4v4H1zM7 1h4v4H7zM13 1h4v4h-4zM1 7h4v4H1zM7 7h4v4H7zM13 7h4v4h-4zM1 13h4v4H1zM7 13h4v4H7zM13 13h4v4h-4z"/></svg><span>All sites</span></summary><div><b>For business</b><a href="https://cloudverg.com/">CloudVerg</a><a href="https://vergone.com/">VergOne</a><a href="https://vergsuite.com/">VergSuite</a><b>For you</b><a href="https://onelifevibe.com/">OneLifeVibe</a><a href="https://nearandwide.com/">Near and Wide</a><a href="https://soclasica.com/">Soclasica</a><a class="cvf-all" href="https://cloudverg.com/sites/">See all sites</a></div></details>
</body>
</html>
`;
}
