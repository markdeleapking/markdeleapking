// Experience, leadership, writing, working-with-me and now pages. Copy lives in career.mjs and writing/*.mjs.
import { INTL_SLUG, intlHreflang, intlLinks } from './guides-intl.mjs';
import { esc } from './util.mjs';
import { SITE, PRINCIPLES, WRITING, BIO_SHORT, LONG_BIO, EDUCATION } from './site.mjs';
import { ROLES, LEADERSHIP, ADVISORY, NOW, BYLINE, BRIEF, SPEAKING, RESULTS } from './career.mjs';
import { INTERVIEW } from './interview.mjs';
import { ESSAYS, readMin, essayWords } from './writing.mjs';
import { GUIDES, guideWords, guideMin } from './guides.mjs';
import { FAQ } from './faq.mjs';
import { ROLEFIT } from './roles.mjs';
import { A, asset, breadcrumbLd } from './layout.mjs';
import { STUDIES } from './work.mjs';
import { essaysForRole, rolesForEssay, casesForEssay, TOPICS, topicsForEssay, topicsForCase } from './links.mjs';
import { btn, sec, mail, slugify, longDate, BRIEF_PDF, REFERENCE_PDF } from './ui.mjs';

// Essay, guide and case study endings: the contact form opens on the right topic and names the piece the reader came from.
const askHref = (topic, from) => `/contact/?topic=${topic}&amp;from=${from}`;
const askEnd = (from, lead, more = '') => `<div class="essay-end"><p class="end-lead">${esc(lead)}</p><p class="actions">${btn(askHref('advisory', from), 'Ask me about this')}${more}</p></div>`;
const para = (p) => `<p>${esc(p)}</p>`;
const points = (list) => `<ul class="points">${list.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('')}</ul>`;
const crumbs = (...rest) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${rest.map(([t, h]) => ` / ${h ? `<a href="${h}">${esc(t)}</a>` : esc(t)}`).join('')}</nav>`;
const head = (eyebrow, h1, lede, extra = '') => `<div class="wrap page-head hero-band"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(h1)}</h1><span class="rule" aria-hidden="true"></span>${lede ? `<p class="lede">${esc(lede)}</p>` : ''}${extra}</div>`;
const toc = (label, items, cls = '') => `<nav class="toc${cls ? ' ' + cls : ''}" aria-label="${esc(label)}"><p class="mono-l">${esc(label)}</p><ol>${items.map(([id, t, d]) => `<li><a href="#${id}"><span class="toc-t">${esc(t)}</span>${d ? `<span class="toc-d mono">${esc(d)}</span>` : ''}</a></li>`).join('')}</ol></nav>`;
const ending = (lead = '') => `<div class="wrap block end">${lead ? `<p class="end-lead">${esc(lead)}</p>` : ''}<p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/advisory/', 'Working with me', 'secondary')}${btn('/resume/', 'View resume', 'secondary')}</p></div>`;

// Author box (E-E-A-T): who wrote this, their background, and where to read more. Shown at the end of every essay and case study.
export const authorBox = () => `<aside class="authorbox" aria-labelledby="author-h"><img src="${asset('img/mark-240.webp')}" width="96" height="96" alt="Mark DeLeap King" loading="lazy" decoding="async"><div class="ab-text"><h2 id="author-h">About the author</h2><p class="ab-name"><a href="/about/" rel="author">${esc(SITE.name)}</a><span class="ab-role">${esc(SITE.jobTitle)}</span></p><p>${esc(BYLINE)}</p><p class="ab-links"><a href="/experience/">Experience</a><a href="/about/">About</a><a href="${SITE.linkedin}" rel="me noopener">LinkedIn</a><a href="/book/">Book</a></p></div></aside>`;
export const bookLine = () => `<a href="/book/"><em>Perceptions &amp; Realities</em></a> (2025)`;

// ---------- Experience ----------
export function experience() {
  const roles = ROLES.map((r) => `<section class="role" id="${esc(r.id)}" aria-labelledby="${esc(r.id)}-h">
<header><h2 id="${esc(r.id)}-h">${esc(r.role)}, ${esc(r.org)}</h2><p class="role-meta mono"><span>${esc(r.dates)}</span><span class="dot" aria-hidden="true">/</span><span>${esc(r.sector)}</span></p><p class="role-sum">${esc(r.summary)}</p></header>
<div class="role-grid">
<div class="role-col"><h3>Context</h3>${r.context.map(para).join('')}</div>
<div class="role-col"><h3>Mandate</h3><ul class="plain">${r.mandate.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
<div class="role-did"><h3>What I did</h3>${points(r.did)}</div>
<div class="role-col role-learned"><h3>What it taught me</h3>${r.learned.map(para).join('')}</div>
<div class="role-col"><h3>Skills used</h3><ul class="chips skills">${r.skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
</div>
${essaysForRole(r.id).length ? `<p class="role-essays"><span class="lbl">Essays that draw on this role</span><span class="re-links">${essaysForRole(r.id).map((e) => `<a href="/writing/${e.slug}/">${esc(e.title)}</a>`).join('')}</span></p>` : ''}
</section>`).join('\n');
  const body = `${head('Experience', 'Experience', 'Each role below covers the situation I walked into, what I was asked to do, what I did and what I took from it. The short version is on the resume.', `<p class="actions">${btn('/resume/', 'View resume')}${btn(SITE.pdf, 'Download PDF', 'secondary', ' download')}${btn('/brief/', 'Executive brief', 'secondary')}${btn(BRIEF_PDF, 'Brief as PDF', 'secondary', ' download')}${btn('/contact/', 'Start a conversation', 'secondary')}</p>`)}
<div class="wrap">${toc('Roles', ROLES.map((r) => [r.id, `${r.role}, ${r.org}`, r.dates]), 'toc-roles')}</div>
<div class="wrap roles">${roles}</div>
${ending('Questions about any of these roles are welcome.')}`;
  return {
    path: '/experience/', title: 'Experience | Mark DeLeap King',
    description: 'Every role Mark DeLeap King has held, with the context, the mandate, what he did and what it taught him. CloudVerg, Google, GE Digital and more.',
    current: '/experience/', og: 'og/experience.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Experience', '/experience/']])],
  };
}

// ---------- Leadership ----------
export function leadership() {
  const secs = LEADERSHIP.sections.map((s) => `<section class="lead-sec" id="${esc(s.id)}" aria-labelledby="${esc(s.id)}-h"><h2 id="${esc(s.id)}-h">${esc(s.h)}</h2><p class="lead-lede">${esc(s.lede)}</p>${points(s.points)}</section>`).join('\n');
  const body = `${head('Operating manual', 'How I lead', '', LEADERSHIP.intro.map((p, i) => `<p class="${i ? 'intro-p' : 'lede'}">${esc(p)}</p>`).join(''))}
<div class="wrap">${toc('In this manual', LEADERSHIP.sections.map((s) => [s.id, s.h]))}</div>
<div class="wrap leadership">${secs}</div>
<section class="wrap strip principles" aria-labelledby="pr-h"><h2 id="pr-h">Principles I hold to</h2><ul>${PRINCIPLES.map(([h, t]) => `<li><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('')}</ul></section>
${ending("If this is how you want your technology run, write to me.")}`;
  return {
    path: '/leadership/', title: 'How I lead | Mark DeLeap King',
    description: 'An operating manual: how Mark DeLeap King leads technology teams and organizations, and the principles he holds to in every product and team.',
    current: '/leadership/', og: 'og/leadership.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['How I lead', '/leadership/']])],
  };
}

// ---------- Writing ----------
export const essayMeta = (e) => `<span class="meta mono"><time datetime="${e.published}">${longDate(e.published)}</time><span class="dot" aria-hidden="true">/</span>${readMin(e)} min read</span>`;
export const essayCard = (e) => `<li class="card"><a href="/writing/${e.slug}/"><span class="tag">${esc(e.tag)}</span><h3>${esc(e.title)}</h3><p>${esc(e.summary)}</p>${essayMeta(e)}</a></li>`;
export const itemListLd = (name, items) => ({ '@context': 'https://schema.org', '@type': 'ItemList', name, numberOfItems: items.length, itemListOrder: 'https://schema.org/ItemListOrderAscending', itemListElement: items.map(([path, title], i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}${path}`, name: title })) });
export const startHere = () => ESSAYS.slice(0, 3);

export function writingIndex() {
  const start = ESSAYS.length > 3 ? `<h2 class="grp">Start here</h2><ul class="cards cards-3">${startHere().map(essayCard).join('')}</ul>` : '';
  const all = ESSAYS.length ? `<h2 class="grp">${ESSAYS.length > 3 ? 'All essays' : 'Essays'}</h2><ul class="cards cards-3">${ESSAYS.map(essayCard).join('')}</ul>` : '';
  const body = `${head('Essays and field notes', 'Writing', 'Essays on leading technology, products, programs, security and AI, written from the work. If you are new here, start with the first three.', `<p class="muted"><a href="/feed.xml">Subscribe with the Atom feed</a></p>`)}
<div class="wrap block">${start}${all}
<div class="cta"><p class="mono-l">Working on something like this?</p><p>If one of these essays matches a problem you have, tell me about it. I reply within two working days.</p><p class="actions">${btn('/contact/?topic=advisory', 'Describe your setup')}${btn('/contact/?topic=role', 'Talk about a role', 'secondary')}${btn('/contact/?topic=speaking', 'Invite me to speak', 'secondary')}</p></div>
<h2 class="grp">Elsewhere</h2><ul class="plain elsewhere">${WRITING.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a> <span class="muted">on LinkedIn</span></li>`).join('')}<li>Book: ${bookLine()}, also <a href="${SITE.book}">on Amazon</a></li></ul>
<p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/topics/', 'Browse by topic', 'secondary')}${btn('/work/', 'Read the case studies', 'secondary')}${btn('/speaking/', 'Speaking and briefings', 'secondary')}</p></div>`;
  return {
    path: '/writing/', title: 'Writing on AI, security and leadership | Mark DeLeap King',
    description: 'Essays by Mark DeLeap King on leading technology, products, programs, security and AI, written from the work. Plus articles on LinkedIn and his book.',
    current: '/writing/', og: 'og/writing.png', body,
    ld: [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${SITE.url}/writing/#page`, url: `${SITE.url}/writing/`, name: 'Writing by Mark DeLeap King', description: 'Essays on leading technology, products, programs, security and AI, written from the work.', inLanguage: 'en', isPartOf: { '@id': `${SITE.url}/#website` }, author: { '@id': `${SITE.url}/#person` }, mainEntity: { '@id': `${SITE.url}/writing/#list` } },
      breadcrumbLd([['Home', '/'], ['Writing', '/writing/']]),
      { ...itemListLd('Essays by Mark DeLeap King', ESSAYS.map((e) => [`/writing/${e.slug}/`, e.title])), '@id': `${SITE.url}/writing/#list` },
    ],
  };
}

function essayBody(e, idx) {
  const ids = []; const idOf = (h) => { let s = slugify(h), n = 2; const b = s; while (ids.includes(s)) s = `${b}-${n++}`; ids.push(s); return s; };
  const secs = e.sections.map((s) => ({ id: idOf(s.h), ...s }));
  const block = (b) => (b.p ? `<p>${esc(b.p)}</p>` : b.ul ? `<ul>${b.ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : b.ol ? `<ol>${b.ol.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : b.h3 ? `<h3>${esc(b.h3)}</h3>` : '');
  const prev = ESSAYS[(idx + ESSAYS.length - 1) % ESSAYS.length], next = ESSAYS[(idx + 1) % ESSAYS.length];
  const related = (e.related || []).length ? `<section class="related" aria-labelledby="rel-h"><h2 id="rel-h">Related</h2><ul class="plain">${e.related.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul></section>` : '';
  const roles = rolesForEssay(e.slug).map((id) => ROLES.find((r) => r.id === id)).filter(Boolean);
  const relExp = roles.length ? `<section class="related" aria-labelledby="rel-exp-h"><h2 id="rel-exp-h">Related experience</h2><ul class="plain">${roles.map((r) => `<li><a href="/experience/#${esc(r.id)}">${esc(r.role)}, ${esc(r.org)}</a> <span class="muted">${esc(r.dates)}</span></li>`).join('')}</ul></section>` : '';
  const cases = casesForEssay(e.slug).map((c) => STUDIES.find((x) => x.slug === c)).filter(Boolean);
  const relCases = cases.length ? `<section class="related" aria-labelledby="rel-case-h"><h2 id="rel-case-h">Case studies that put this to work</h2><ul class="plain">${cases.map((c) => `<li><a href="/work/${c.slug}/">${esc(c.title)}</a></li>`).join('')}</ul></section>` : '';
  return `<article class="wrap essay">
${crumbs(['Writing', '/writing/'])}
<p class="print-only print-src">Mark DeLeap King · markdeleapking.com/writing/${e.slug}/ · linkedin.com/in/markdeleap</p>
<header class="page-head hero-band"><p class="eyebrow">${esc(e.tag)}</p><h1>${esc(e.title)}</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(e.summary)}</p><p class="muted case-meta">Published <time datetime="${e.published}">${longDate(e.published)}</time> · ${readMin(e)} min read</p></header>
<aside class="inshort" aria-labelledby="short-h"><h2 id="short-h">The gist</h2><ul>${e.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>
${secs.length >= 4 ? toc('In this essay', secs.map((s) => [s.id, s.h])) : ''}
<div class="prose">${secs.map((s) => `<section id="${s.id}" aria-labelledby="${s.id}-h"><h2 id="${s.id}-h">${esc(s.h)}</h2>${s.blocks.map(block).join('')}</section>`).join('\n')}</div>
${related}
${relExp}
${relCases}
${essayTopicsLine(e.slug)}
${ESSAYS.length > 1 ? `<nav class="pager" aria-label="More essays"><a href="/writing/${prev.slug}/"><span>Previous</span>${esc(prev.title)}</a><a href="/writing/${next.slug}/"><span>Next</span>${esc(next.title)}</a></nav>` : ''}
${askEnd(`/writing/${e.slug}/`, 'Working through this at your company? Send me a short note on where things stand and what has to be settled.', `${btn(askHref('speaking', `/writing/${e.slug}/`), 'Ask me to speak on this', 'secondary')}${btn('/advisory/', 'Working with me', 'secondary')}`)}
${authorBox()}
</article>`;
}

export function essayPages() {
  return ESSAYS.map((e, idx) => {
    const url = `${SITE.url}/writing/${e.slug}/`;
    const hasOg = !!A[`og/essay-${e.slug}.png`];
    return {
      path: `/writing/${e.slug}/`, title: `${e.title} | Mark DeLeap King`, description: e.description, current: '/writing/', type: 'article',
      og: hasOg ? `og/essay-${e.slug}.png` : 'og/generic.png', body: essayBody(e, idx), essay: e,
      ld: [{
        '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`, headline: e.title, description: e.description, url,
        mainEntityOfPage: url, inLanguage: 'en', datePublished: e.published, dateModified: e.modified || e.published, articleSection: e.tag, keywords: e.tag, wordCount: essayWords(e),
        about: { '@type': 'Thing', name: e.tag }, isPartOf: { '@id': `${SITE.url}/#website` },
        image: `${SITE.url}${hasOg ? asset(`og/essay-${e.slug}.png`) : asset('og/generic.png')}`,
        author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: `${SITE.url}/about/` },
        publisher: { '@type': 'Person', name: SITE.name, '@id': `${SITE.url}/#person` },
      }, breadcrumbLd([['Home', '/'], ['Writing', '/writing/'], [e.title, `/writing/${e.slug}/`]])],
    };
  });
}

// ---------- Working with me ----------
export function advisory() {
  const offers = ADVISORY.offers.map((o) => `<section class="offer" id="${esc(o.id)}" aria-labelledby="${esc(o.id)}-h"><h2 id="${esc(o.id)}-h">${esc(o.h)}</h2><h3>Who it's for</h3><p>${esc(o.who)}</p><h3>What it covers</h3><ul class="plain">${o.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul><h3>How it works</h3><p>${esc(o.how)}</p><p class="actions">${btn(`/contact/?topic=${o.id === 'executive' ? 'role' : 'advisory'}`, o.id === 'executive' ? 'Talk about a role' : 'Describe your situation', 'secondary')}${o.id === 'executive' ? btn('/roles/', 'Roles I fit', 'secondary') : ''}</p></section>`).join('\n');
  const faq = ADVISORY.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');
  const body = `${head('Executive roles, advisory and board work', 'Working with me', '', ADVISORY.intro.map((p, i) => `<p class="${i ? 'intro-p' : 'lede'}">${esc(p)}</p>`).join(''))}
<div class="wrap">${toc('Ways to work together', ADVISORY.offers.map((o) => [o.id, o.h]))}</div>
<div class="wrap offers">${offers}</div>
<section class="wrap block engage" aria-labelledby="eng-h"><h2 id="eng-h">How an engagement runs</h2><ol class="steps">${ADVISORY.engagement.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('')}</ol></section>
<section class="wrap block faq" aria-labelledby="faq-h"><h2 id="faq-h">Questions people ask</h2>${faq}</section>
<section class="wrap block" aria-labelledby="adv-contact-h"><h2 id="adv-contact-h">Start a conversation</h2><p>A short note with the context is plenty. Not sure where the board stands? <a href="/board-readiness/">Take the Board Readiness Score</a>. Have one deck, plan or policy to check? <a href="/teardown/">Ask for a Ten Minute Teardown</a>.</p><p class="actions">${btn('/contact/', 'Send a message')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${btn('/experience/', 'Read my experience', 'secondary')}${btn('/brief/', 'Executive brief', 'secondary')}${btn('/interview/', 'Questions I am asked', 'secondary')}${btn('/speaking/', 'Speaking and briefings', 'secondary')}</p>${SITE.email ? `<p>Email: ${mail()}</p>` : ''}</section>`;
  return {
    path: '/advisory/', title: 'Technology advisor for boards and leaders | Mark DeLeap King',
    description: 'Technology advisor for boards and leadership teams: executive roles, advisory and board work, how an engagement runs, common questions.',
    current: '/advisory/', og: 'og/advisory.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Working with me', '/advisory/']]), {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: ADVISORY.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }, ...ADVISORY.offers.filter((o) => o.id !== 'executive').map((o) => ({
      // Advisory and board work as services Mark provides; executive roles are jobs, not a service, so they stay out.
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${SITE.url}/advisory/#${o.id}`, url: `${SITE.url}/advisory/#${o.id}`,
      name: o.h, serviceType: o.h, description: `${o.who} ${o.how}`, provider: { '@id': `${SITE.url}/#person` },
      audience: { '@type': 'BusinessAudience', audienceType: o.who },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: o.h, itemListElement: o.what.map((w) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: w } })) },
    }))],
  };
}

// ---------- Now ----------
export function now() {
  const body = `${head('Now', "What I'm doing now", '')}
<div class="wrap now">
<p class="muted case-meta">Updated <time datetime="${NOW.updated}">${longDate(NOW.updated)}</time></p>
<p class="lede">${esc(NOW.intro)}</p>
${points(NOW.items)}
<p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/writing/', 'Read the writing', 'secondary')}</p>
<p class="muted small">This is a <a href="https://nownownow.com/about" rel="noopener">now page</a>.</p>
</div>`;
  return {
    path: '/now/', title: 'What I am working on now | Mark DeLeap King',
    description: "What Mark DeLeap King is working on and thinking about right now.",
    current: '/now/', og: 'og/now.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Now', '/now/']])],
  };
}

// ---------- Book ----------
// Facts from the book's own Amazon listing (the SITE.book short link): title, author, 2025-08-27, English, 467 pages, ISBN-13.
export const BOOK = { title: 'Perceptions & Realities', date: '2025-08-27', pages: 467, isbn: '9798262353415', isbnShown: '979-8262353415', publisher: 'Independently published' };
export function bookPage() {
  const url = `${SITE.url}/book/`;
  const desc = 'Perceptions & Realities (2025) by Mark DeLeap King: how the beliefs we carry shape what we see, with exercises to try yourself.';
  const body = `<article class="wrap book">
${crumbs(['Book'])}
${head('Book, 2025', 'Perceptions & Realities', 'A book about how the beliefs we carry shape what we see, and what we can do about it.', `<p class="actions">${btn(SITE.book, 'Get the book on Amazon')}${btn('/writing/', 'Read the writing', 'secondary')}</p>`)}
<div class="prose">
<section aria-labelledby="bk-idea-h"><h2 id="bk-idea-h">The idea</h2>
<p>Two people can stand in the same place, watch the same thing happen and come away with different worlds. A farmer sees a storm as rain for the crops. A bride sees the same storm settle over her wedding day. Both are right about what they saw.</p>
<p>Perceptions &amp; Realities starts there. It looks at the beliefs each of us holds about work, money, relationships, the past and ourselves, and at how those beliefs steer what we notice, what we argue about and what we think we can do. Most of them were never examined. They were just picked up along the way.</p>
</section>
<section aria-labelledby="bk-tools-h"><h2 id="bk-tools-h">What it gives you to work with</h2>
<p>The book is practical. It is built from stories and real-world examples, and it hands you tools you can use on your own beliefs.</p>
<ul>
<li><strong>The Blueprint Audit</strong> for finding the beliefs behind the choices you keep making.</li>
<li><strong>The Kintsugi Life Edit</strong> for turning a painful past into something you can build on.</li>
<li><strong>The Reality Translation Service</strong> for making the value of your work visible to the people around you.</li>
<li><strong>The Quantum Self exercises</strong> for choosing who you want to become.</li>
</ul>
</section>
<section aria-labelledby="bk-det-h"><h2 id="bk-det-h">Details</h2>
<dl class="facts"><div><dt>Author</dt><dd><a href="/about/">${esc(SITE.name)}</a></dd></div><div><dt>Published</dt><dd><time datetime="${BOOK.date}">${longDate(BOOK.date)}</time></dd></div><div><dt>Length</dt><dd>${BOOK.pages} pages</dd></div><div><dt>Language</dt><dd>English</dd></div><div><dt>Publisher</dt><dd>${esc(BOOK.publisher)}</dd></div><div><dt>ISBN-13</dt><dd>${BOOK.isbnShown}</dd></div></dl>
<p class="actions">${btn(SITE.book, 'Get the book on Amazon')}${btn('/contact/', 'Start a conversation', 'secondary')}</p>
</section>
</div>
<p class="muted">More from me: <a href="/writing/">essays and articles</a>, <a href="/about/">about me</a>, <a href="/experience/">experience</a>.</p>
${authorBox()}
</article>`;
  return {
    path: '/book/', title: 'Perceptions & Realities, a book by Mark DeLeap King', description: desc,
    current: '/writing/', og: 'og/book.png', type: 'book', body,
    ld: [{
      '@context': 'https://schema.org', '@type': 'Book', '@id': `${url}#book`, name: BOOK.title, url, mainEntityOfPage: url, description: desc,
      author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, alternateName: SITE.shortName, url: `${SITE.url}/` },
      datePublished: BOOK.date, inLanguage: 'en', isbn: BOOK.isbn, numberOfPages: BOOK.pages, sameAs: [SITE.book],
      isPartOf: { '@id': `${SITE.url}/#website` },
    }, breadcrumbLd([['Home', '/'], ['Book', '/book/']])],
  };
}

// A WebPage entry that points at the Person, so crawlers tie the page to the profile.
const personPageLd = (path, name, description) => ({ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE.url}${path}#webpage`, url: `${SITE.url}${path}`, name, description, inLanguage: 'en', about: { '@id': `${SITE.url}/#person` }, author: { '@id': `${SITE.url}/#person` }, isPartOf: { '@id': `${SITE.url}/#website` } });

// ---------- Questions I'm often asked ----------
export function interviewPage() {
  const desc = 'Mark DeLeap King answers the questions hiring panels and search firms ask executives: leadership, first 90 days, AI, budgets, security, programs and board work.';
  const qs = INTERVIEW.qa.map(([q, a, links], i) => `<section class="qa" id="q${i + 1}" aria-labelledby="q${i + 1}-h"><h2 id="q${i + 1}-h">${esc(q)}</h2><p>${esc(a)}</p><p class="qa-proof"><span class="lbl">Where the proof is</span> ${links.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(' ')}</p></section>`).join('\n');
  const body = `<article class="wrap interview">
${crumbs(["Questions I'm often asked"])}
${head('Interview', "Questions I'm often asked", INTERVIEW.lede, `<p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/resume/', 'View resume', 'secondary')}${btn('/reference/', 'Reference sheet', 'secondary')}${btn('/advisory/', 'Working with me', 'secondary')}</p>`)}
<div class="qa-list">${qs}</div>
<div class="essay-end"><p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/experience/', 'Read my experience', 'secondary')}${btn('/leadership/', 'How I lead', 'secondary')}</p></div>
${authorBox()}
</article>`;
  return {
    path: '/interview/', title: "Questions I'm often asked | Mark DeLeap King", description: desc,
    current: '/advisory/', og: 'og/interview.png', body,
    ld: [personPageLd('/interview/', "Questions I'm often asked", desc), breadcrumbLd([['Home', '/'], ["Questions I'm often asked", '/interview/']]), {
      '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${SITE.url}/interview/#faq`, inLanguage: 'en',
      about: { '@id': `${SITE.url}/#person` }, isPartOf: { '@id': `${SITE.url}/#website` },
      mainEntity: INTERVIEW.qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }],
  };
}

// ---------- One-page reference sheet ----------
export function referencePage() {
  const desc = 'One-page reference sheet for Mark DeLeap King: positioning, contact, every role with dates, six results and credentials. Print it or save it as a PDF.';
  const roles = BRIEF.scope.map(([org, role, dates]) => `<li><span class="rf-role"><strong>${esc(role)}</strong>, ${esc(org)}</span><span class="rf-dates">${esc(dates)}</span></li>`).join('');
  const results = RESULTS.map((r) => `<li><span class="rf-v">${esc(r.v)}</span> <span class="rf-l">${esc(r.l)}</span> <span class="rf-o">${esc(r.org)}</span></li>`).join('');
  const body = `<article class="wrap reference">
${crumbs(['Reference sheet'])}
<header class="page-head hero-band"><p class="eyebrow">${esc(SITE.name)}</p><h1>Reference sheet</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(SITE.titleLine)}</p>
<p class="actions no-print">${btn(REFERENCE_PDF, 'Download PDF', 'primary', ' download')}${btn('/resume/', 'View resume', 'secondary')}${btn('/brief/', 'Executive brief', 'secondary')}${btn('/contact/', 'Start a conversation', 'secondary')}</p></header>
<section class="rf-sec" aria-labelledby="rf-contact-h"><h2 id="rf-contact-h">Contact</h2><p class="rf-contact">${SITE.email ? `${mail()} | ` : ''}<a href="${SITE.linkedin}">${esc(SITE.linkedinShort)}</a> | <a href="${SITE.url}/">markdeleapking.com</a><span class="print-only-inline"> | ${esc(SITE.phone)}</span></p></section>
<section class="rf-sec" aria-labelledby="rf-roles-h"><h2 id="rf-roles-h">Roles</h2><ul class="rf-roles">${roles}</ul></section>
<section class="rf-sec" aria-labelledby="rf-res-h"><h2 id="rf-res-h">Results</h2><ul class="rf-results">${results}</ul></section>
<section class="rf-sec" aria-labelledby="rf-cred-h"><h2 id="rf-cred-h">Credentials</h2><p>${esc(BRIEF.credentials)}</p></section>
<section class="rf-sec rf-more" aria-labelledby="rf-more-h"><h2 id="rf-more-h">More</h2><ul class="rf-links"><li><a href="/resume/">Resume</a> <span class="rf-url">markdeleapking.com/resume/</span></li><li><a href="/brief/">Executive brief</a> <span class="rf-url">markdeleapking.com/brief/</span></li><li><a href="/experience/">Experience</a> <span class="rf-url">markdeleapking.com/experience/</span></li></ul></section>
</article>`;
  return {
    path: '/reference/', title: 'Reference sheet | Mark DeLeap King', description: desc,
    current: '/resume/', og: 'og/reference.png', bodyClass: 'is-reference', body,
    ld: [personPageLd('/reference/', 'Reference sheet', desc), breadcrumbLd([['Home', '/'], ['Reference sheet', '/reference/']])],
  };
}

// ---------- Executive brief ----------
export function briefPage() {
  const desc = 'One-page executive brief for Mark DeLeap King: profile, scope of leadership, board skills matrix and credentials, for search firms and boards.';
  const scope = BRIEF.scope.map(([org, role, dates, sum]) => `<tr><th scope="row">${esc(org)}</th><td>${esc(role)}</td><td class="bt-dates">${esc(dates)}</td><td>${esc(sum)}</td></tr>`).join('');
  const matrix = BRIEF.matrix.map(([area, ev]) => `<tr><th scope="row">${esc(area)}</th><td>${esc(ev)}</td></tr>`).join('');
  const body = `<article class="wrap brief">
${crumbs(['Executive brief'])}
<header class="page-head hero-band"><p class="eyebrow">${esc(SITE.name)}</p><h1>Executive brief</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(BRIEF.lede)}</p>
<p class="actions no-print">${btn(BRIEF_PDF, 'Download PDF', 'primary', ' download')}${btn('/resume/', 'View resume', 'secondary')}${btn('/reference/', 'Reference sheet', 'secondary')}${btn('/contact/', 'Start a conversation', 'secondary')}</p></header>
<section class="brief-sec" aria-labelledby="br-bio-h"><h2 id="br-bio-h">Profile</h2><p>${esc(BRIEF.bio)}</p></section>
<section class="brief-sec" aria-labelledby="br-scope-h"><h2 id="br-scope-h">Scope of leadership</h2><table class="brief-table scope"><thead><tr><th scope="col">Organization</th><th scope="col">Role</th><th scope="col">Dates</th><th scope="col">Scope</th></tr></thead><tbody>${scope}</tbody></table></section>
<section class="brief-sec" aria-labelledby="br-matrix-h"><h2 id="br-matrix-h">Board skills matrix</h2><table class="brief-table matrix"><thead><tr><th scope="col">Area</th><th scope="col">Evidence</th></tr></thead><tbody>${matrix}</tbody></table></section>
<section class="brief-sec brief-foot" aria-labelledby="br-cred-h"><h2 id="br-cred-h">Credentials</h2><p>${esc(BRIEF.credentials)}</p>
<p class="brief-contact"><strong>Contact</strong> ${SITE.email ? `${mail()} · ` : ''}<a href="${SITE.url}/">markdeleapking.com</a></p></section>
</article>`;
  return {
    path: '/brief/', title: 'Executive brief | Mark DeLeap King', description: desc,
    current: '/experience/', og: 'og/brief.png', bodyClass: 'is-brief', body,
    ld: [personPageLd('/brief/', 'Executive brief', desc), breadcrumbLd([['Home', '/'], ['Executive brief', '/brief/']])],
  };
}

// ---------- Speaking ----------
export function speakingPage() {
  const desc = 'Talks and briefings by Mark DeLeap King for boards, leadership teams and engineering groups on leading AI agents, technology risk and AI spend.';
  const topics = SPEAKING.topics.map((t) => {
    const e = ESSAYS.find((x) => x.slug === t.essay);
    if (!e) throw new Error(`speaking: no essay ${t.essay}`);
    return `<li class="card topic"><h3>${esc(t.h)}</h3><p>${esc(t.t)}</p><p class="who"><span class="lbl">Who it's for</span>${esc(t.who)}</p><p class="topic-link"><a class="more" href="/writing/${e.slug}/">Read the essay<span class="sr">: ${esc(e.title)}</span></a></p><p class="topic-ask"><a class="more" href="${askHref('speaking', `/writing/${e.slug}/`)}">Ask me to give this talk<span class="sr">: ${esc(t.h)}</span></a></p></li>`;
  }).join('');
  const body = `${head('Speaking', 'Speaking and briefings', SPEAKING.intro[0], `<p class="intro-p">${esc(SPEAKING.intro[1])}</p><p class="actions">${btn('/contact/?topic=speaking', 'Start a conversation')}${btn('/advisory/', 'Working with me', 'secondary')}</p>`)}
<section class="wrap block" aria-labelledby="sp-topics-h"><h2 id="sp-topics-h">Topics</h2><ul class="cards cards-3 topics">${topics}</ul></section>
<section class="wrap block" aria-labelledby="sp-formats-h"><h2 id="sp-formats-h">Formats</h2>${points(SPEAKING.formats)}</section>
<section class="wrap block" aria-labelledby="sp-ask-h"><h2 id="sp-ask-h">Ask me to speak</h2><p>Tell me about the audience and the date, and I will suggest a topic and a format. The contact form has a Speaking or writing option.</p><p class="actions">${btn('/contact/?topic=speaking', 'Start a conversation')}${btn('/advisory/', 'Working with me', 'secondary')}${btn('/writing/', 'Read the writing', 'secondary')}</p>${SITE.email ? `<p>Email: ${mail()}</p>` : ''}</section>`;
  return {
    path: '/speaking/', title: 'Speaking and briefings | Mark DeLeap King', description: desc,
    current: '/advisory/', og: 'og/speaking.png', body,
    ld: [personPageLd('/speaking/', 'Speaking and briefings', desc), breadcrumbLd([['Home', '/'], ['Speaking and briefings', '/speaking/']]), {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${SITE.url}/speaking/#service`, url: `${SITE.url}/speaking/`, name: 'Speaking and briefings',
      serviceType: 'Speaking and briefings', description: SPEAKING.intro.join(' '), provider: { '@id': `${SITE.url}/#person` },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Talk topics', itemListElement: SPEAKING.topics.map((t) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t.h, description: t.t } })) },
    }],
  };
}

// ---------- Topic hubs ----------
/** "Topics" line on an essay or case study: links to every hub that lists it. */
export const topicsLine = (list) => (list.length ? `<p class="topics-line"><span class="lbl">Topics</span>${list.map((t) => `<a href="/topics/${t.slug}/">${esc(t.title)}</a>`).join('')}</p>` : '');
export const essayTopicsLine = (slug) => topicsLine(topicsForEssay(slug));
export const caseTopicsLine = (slug) => topicsLine(topicsForCase(slug));

const topicCard = (st) => `<li class="card"><a href="/work/${st.slug}/"><span class="tag">${esc(st.tag)}</span><h3>${esc(st.title)}</h3><p>${esc(st.kicker)}</p></a></li>`;

function topicHub(t) {
  const essays = t.essays.map((s) => ESSAYS.find((e) => e.slug === s)).filter(Boolean);
  const cases = t.cases.map((s) => STUDIES.find((x) => x.slug === s)).filter(Boolean);
  const roles = t.roles.map((id) => ROLES.find((r) => r.id === id)).filter(Boolean);
  const lead = t.leadership.map((id) => LEADERSHIP.sections.find((x) => x.id === id)).filter(Boolean);
  const talks = t.speaking.map((s) => SPEAKING.topics.find((x) => x.essay === s)).filter(Boolean);
  const blk = (id, h, inner) => `<section class="wrap block" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${h}</h2>${inner}</section>`;
  const others = TOPICS.filter((x) => x.slug !== t.slug);
  const body = `<div class="wrap">${crumbs(['Topics', '/topics/'], [t.title])}</div>
${head('Topic', t.title, t.intro)}
${essays.length ? blk('essays', 'Essays', `<ul class="cards cards-3">${essays.map(essayCard).join('')}</ul>`) : ''}
${cases.length ? blk('cases', 'Case studies', `<ul class="cards cards-3">${cases.map(topicCard).join('')}</ul>`) : ''}
${roles.length ? blk('roles', 'Roles', `<ul class="plain">${roles.map((r) => `<li><a href="/experience/#${esc(r.id)}">${esc(r.role)}, ${esc(r.org)}</a> <span class="muted">${esc(r.dates)}</span></li>`).join('')}</ul>`) : ''}
${lead.length ? blk('lead', 'How I lead', `<ul class="plain">${lead.map((x) => `<li><a href="/leadership/#${esc(x.id)}">${esc(x.h)}</a> <span class="muted">${esc(x.lede)}</span></li>`).join('')}</ul>`) : ''}
${talks.length ? blk('talks', 'Speaking', `<ul class="plain">${talks.map((x) => `<li><a href="/speaking/">${esc(x.h)}</a> <span class="muted">${esc(x.t)}</span></li>`).join('')}</ul>`) : ''}
<section class="wrap block" aria-labelledby="more-topics-h"><h2 id="more-topics-h">More topics</h2><ul class="plain">${others.map((x) => `<li><a href="/topics/${x.slug}/">${esc(x.title)}</a></li>`).join('')}</ul><p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/topics/', 'All topics', 'secondary')}</p></section>`;
  const path = `/topics/${t.slug}/`;
  const parts = [...essays.map((e) => [`/writing/${e.slug}/`, e.title]), ...cases.map((c) => [`/work/${c.slug}/`, c.title])];
  return {
    path, title: `${t.title} | Mark DeLeap King`, description: t.description, current: '/writing/', og: `og/topic-${t.slug}.png`, body,
    ld: [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${SITE.url}${path}#page`, url: `${SITE.url}${path}`, name: t.title, description: t.description, inLanguage: 'en', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@type': 'Thing', name: t.title }, author: { '@id': `${SITE.url}/#person` }, mainEntity: { '@id': `${SITE.url}${path}#list` } },
      breadcrumbLd([['Home', '/'], ['Topics', '/topics/'], [t.title, path]]),
      { ...itemListLd(t.title, parts), '@id': `${SITE.url}${path}#list` },
    ],
  };
}

export function topicsIndex() {
  const cards = TOPICS.map((t) => `<li class="card"><a href="/topics/${t.slug}/"><span class="tag">${t.essays.length} ${t.essays.length === 1 ? 'essay' : 'essays'}${t.cases.length ? `, ${t.cases.length} case ${t.cases.length === 1 ? 'study' : 'studies'}` : ''}</span><h3>${esc(t.title)}</h3><p>${esc(t.intro.split('. ')[0])}.</p></a></li>`).join('');
  const lede = 'Everything on this site, grouped by subject: essays, case studies, roles and talks. Pick the topic you care about.';
  const body = `<div class="wrap">${crumbs(['Topics'])}</div>
${head('Topics', 'Topics', lede)}
<div class="wrap block"><h2 class="grp">Pick a subject</h2><ul class="cards cards-3">${cards}</ul>
<p class="actions">${btn('/writing/', 'All writing', 'secondary')}${btn('/work/', 'Case studies', 'secondary')}${btn('/experience/', 'Experience', 'secondary')}</p></div>`;
  const desc = 'Mark DeLeap King by subject: AI agents, security and identity, reliability and releases, governance and audit, and technology leadership and governance.';
  return {
    path: '/topics/', title: 'Topics: AI, security and leadership | Mark DeLeap King', description: desc, current: '/writing/', og: 'og/topics.png', body,
    ld: [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${SITE.url}/topics/#page`, url: `${SITE.url}/topics/`, name: 'Topics', description: desc, inLanguage: 'en', isPartOf: { '@id': `${SITE.url}/#website` }, author: { '@id': `${SITE.url}/#person` }, mainEntity: { '@id': `${SITE.url}/topics/#list` } },
      breadcrumbLd([['Home', '/'], ['Topics', '/topics/']]),
      { ...itemListLd('Topics', TOPICS.map((t) => [`/topics/${t.slug}/`, t.title])), '@id': `${SITE.url}/topics/#list` },
    ],
  };
}
export const topicPages = () => [topicsIndex(), ...TOPICS.map(topicHub)];

// ---------- Guides: one question per page, answered from the work ----------
const guideCard = (g) => `<li class="card"><a href="/guides/${g.slug}/"><span class="tag">${esc(g.tag)}</span><h3>${esc(g.title)}</h3><p>${esc(g.description)}</p><span class="meta mono"><time datetime="${g.modified || g.published}">${longDate(g.modified || g.published)}</time><span class="dot" aria-hidden="true">/</span>${guideMin(g)} min read</span></a></li>`;

export function guidesIndex() {
  const desc = 'Practical guides by Mark DeLeap King, each answering one question from his own work: private networks for small fleets, AI spend, safe deploys and AI agents.';
  const body = `${head('Guides from the work', 'Guides', 'Each guide answers one question I get asked by engineers, founders and hiring managers, with the way I actually do it at CloudVerg and what went wrong along the way.')}
<div class="wrap block"><h2 class="grp">All guides</h2><ul class="cards cards-3">${GUIDES.map(guideCard).join('')}</ul>
<p class="actions">${btn('/writing/', 'Read the essays')}${btn('/work/', 'Read the case studies', 'secondary')}${btn('/faq/', 'Questions recruiters ask', 'secondary')}${btn('/roles/', 'Roles I fit', 'secondary')}</p></div>
<section class="wrap block end" aria-labelledby="g-ask-h"><h2 id="g-ask-h">Stuck on one of these?</h2><p class="end-lead">If your team is working through one of these questions, send me a short note on what you run and where it gets stuck.</p><p class="actions">${btn('/contact/?topic=advisory', 'Describe your setup')}${btn('/advisory/', 'Working with me', 'secondary')}</p></section>`;
  return {
    path: '/guides/', title: 'Guides for a small engineering fleet | Mark DeLeap King', description: desc, current: '/writing/', og: A['og/guides.png'] ? 'og/guides.png' : 'og/generic.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Guides', '/guides/']]), itemListLd('Guides by Mark DeLeap King', GUIDES.map((g) => [`/guides/${g.slug}/`, g.title]))],
  };
}

function guideBody(g, idx) {
  const ids = []; const idOf = (h) => { let s = slugify(h), n = 2; const b = s; while (ids.includes(s)) s = `${b}-${n++}`; ids.push(s); return s; };
  const secs = g.sections.map((s) => ({ id: idOf(s.h), ...s }));
  const block = (b) => (b.p ? `<p>${esc(b.p)}</p>` : b.ul ? `<ul>${b.ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : b.ol ? `<ol>${b.ol.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : b.h3 ? `<h3>${esc(b.h3)}</h3>` : '');
  const next = GUIDES[(idx + 1) % GUIDES.length], prev = GUIDES[(idx + GUIDES.length - 1) % GUIDES.length];
  const related = (g.related || []).length ? `<section class="related" aria-labelledby="rel-h"><h2 id="rel-h">Related</h2><ul class="plain">${g.related.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul></section>` : '';
  const date = g.modified || g.published;
  return `<article class="wrap essay">
${crumbs(['Guides', '/guides/'])}
<p class="print-only print-src">Mark DeLeap King · markdeleapking.com/guides/${g.slug}/ · linkedin.com/in/markdeleap</p>
<header class="page-head hero-band"><p class="eyebrow">${esc(g.tag)}</p><h1>${esc(g.title)}</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(g.summary)}</p><p class="muted case-meta">Updated <time datetime="${date}">${longDate(date)}</time> · ${guideMin(g)} min read</p></header>
<aside class="inshort" aria-labelledby="short-h"><h2 id="short-h">The short answer</h2><p class="muted">${esc(g.question)}</p><ul>${g.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>
${secs.length >= 4 ? toc('In this guide', secs.map((s) => [s.id, s.h])) : ''}
<div class="prose">${secs.map((s) => `<section id="${s.id}" aria-labelledby="${s.id}-h"><h2 id="${s.id}-h">${esc(s.h)}</h2>${s.blocks.map(block).join('')}</section>`).join('\n')}</div>
${related}
${g.slug === INTL_SLUG ? `<nav aria-label="This guide in other languages"><h2>In other languages</h2><p>${intlLinks()}</p></nav>` : ''}
${GUIDES.length > 1 ? `<nav class="pager" aria-label="More guides"><a href="/guides/${prev.slug}/"><span>Previous</span>${esc(prev.title)}</a><a href="/guides/${next.slug}/"><span>Next</span>${esc(next.title)}</a></nav>` : ''}
${askEnd(`/guides/${g.slug}/`, 'Doing this on your own team? Send me a short note on what you run and where it gets stuck.', btn('/guides/', 'All guides', 'secondary'))}
${authorBox()}
</article>`;
}

export function guidePages() {
  return GUIDES.map((g, idx) => {
    const url = `${SITE.url}/guides/${g.slug}/`;
    const og = A[`og/guide-${g.slug}.png`] ? `og/guide-${g.slug}.png` : 'og/generic.png';
    return {
      path: `/guides/${g.slug}/`, title: `${g.short || g.title} | Mark DeLeap King`, description: g.description, current: '/writing/', type: 'article', og, body: guideBody(g, idx), ...(g.slug === INTL_SLUG ? { headExtra: intlHreflang() } : {}),
      ld: [{
        '@context': 'https://schema.org', '@type': 'TechArticle', '@id': `${url}#article`, headline: g.title, alternativeHeadline: g.question, description: g.description, url,
        mainEntityOfPage: url, inLanguage: 'en', datePublished: g.published, dateModified: g.modified || g.published, articleSection: g.tag, keywords: g.tag, wordCount: guideWords(g),
        about: { '@type': 'Thing', name: g.tag }, isPartOf: { '@id': `${SITE.url}/#website` }, image: `${SITE.url}${asset(og)}`,
        author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: `${SITE.url}/about/` },
        publisher: { '@type': 'Person', name: SITE.name, '@id': `${SITE.url}/#person` },
      }, breadcrumbLd([['Home', '/'], ['Guides', '/guides/'], [g.title, `/guides/${g.slug}/`]])],
    };
  });
}


// ---------- Roles I fit: a page for recruiters and hiring managers ----------
export function rolesPage() {
  const desc = 'Which technology leadership roles Mark DeLeap King fits. For each one: the matching work, what he would do first and where the proof is. Start with your role.';
  const cards = ROLEFIT.roles.map((r) => `<section class="offer" id="${esc(r.id)}" aria-labelledby="${esc(r.id)}-h"><h2 id="${esc(r.id)}-h">${esc(r.h)}</h2><h3>Where I fit</h3><p>${esc(r.fit)}</p><h3>Work that matches</h3><ul class="plain">${r.did.map((d) => `<li>${esc(d)}</li>`).join('')}</ul><h3>What I would do first</h3><p>${esc(r.first)}</p><p class="qa-proof"><span class="lbl">Proof</span> ${r.links.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(' ')}</p><p class="actions">${btn(`/contact/?topic=role&amp;from=/roles/%23${r.id}`, 'Talk about this role', 'secondary')}</p></section>`).join('\n');
  const body = `${head('For recruiters and hiring managers', 'Roles I fit', ROLEFIT.lede, `<p class="actions">${btn('/contact/?topic=role', 'Send me a role')}${btn('/resume/', 'View resume', 'secondary')}${btn('/brief/', 'Executive brief', 'secondary')}</p>`)}
<div class="wrap">${toc('Find your role', ROLEFIT.roles.map((r) => [r.id, r.h]))}</div>
<div class="wrap offers">${cards}</div>
<section class="wrap block" aria-labelledby="send-h"><h2 id="send-h">What helps in a first note</h2><ul class="plain">${ROLEFIT.send.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>A few lines is plenty. A link to the job description works too.</p></section>
<section class="wrap block engage" aria-labelledby="next-h"><h2 id="next-h">What happens next</h2><ol class="steps">${ROLEFIT.next.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('')}</ol><p class="actions">${btn('/contact/?topic=role', 'Send me a role')}${btn('/faq/', 'Questions recruiters ask', 'secondary')}${btn('/interview/', 'Interview questions', 'secondary')}</p></section>`;
  return {
    path: '/roles/', title: 'Roles Mark DeLeap King fits: CTO, CIO, security, AI and board', description: desc,
    current: '/advisory/', og: A['og/roles.png'] ? 'og/roles.png' : 'og/generic.png', body,
    ld: [personPageLd('/roles/', 'Roles I fit', desc), breadcrumbLd([['Home', '/'], ['Roles I fit', '/roles/']])],
  };
}

// ---------- FAQ for recruiters and search firms ----------
export function faqPage() {
  const desc = 'Mark DeLeap King answers what recruiters and search firms ask first: the roles he fits, where he can work, his experience, what he built and how to reach him.';
  const link = ([h, t]) => `<a href="${h}"${h.startsWith('http') ? ' rel="me"' : ''}>${esc(t)}</a>`;
  const qs = FAQ.qa.map(([q, ps, links], i) => `<section class="qa" id="faq-${i + 1}" aria-labelledby="faq-${i + 1}-h"><h2 id="faq-${i + 1}-h">${esc(q)}</h2>${ps.map(para).join('')}<p class="qa-proof"><span class="lbl">More</span> ${links.map(link).join(' ')}</p></section>`).join('\n');
  const body = `<article class="wrap interview">
${crumbs(['FAQ'])}
${head('FAQ', 'Frequently asked questions', FAQ.lede, `<p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/roles/', 'Roles I fit', 'secondary')}${btn('/resume/', 'View resume', 'secondary')}${btn('/interview/', 'Interview questions', 'secondary')}</p>`)}
<div class="qa-list">${qs}</div>
<div class="essay-end"><p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/experience/', 'Read my experience', 'secondary')}${btn('/guides/', 'Guides from the work', 'secondary')}</p></div>
${authorBox()}
</article>`;
  return {
    path: '/faq/', title: 'Questions on hiring and working with Mark DeLeap King', description: desc, current: '/advisory/', og: A['og/faq.png'] ? 'og/faq.png' : 'og/generic.png', body,
    ld: [personPageLd('/faq/', 'Frequently asked questions', desc), breadcrumbLd([['Home', '/'], ['FAQ', '/faq/']]), {
      '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${SITE.url}/faq/#faq`, inLanguage: 'en', dateModified: FAQ.updated,
      about: { '@id': `${SITE.url}/#person` }, isPartOf: { '@id': `${SITE.url}/#website` },
      mainEntity: FAQ.qa.map(([q, ps]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ps.join(' ') } })),
    }],
  };
}
