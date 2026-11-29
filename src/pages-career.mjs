// Experience, leadership, writing, working-with-me and now pages. Copy lives in career.mjs and writing/*.mjs.
import { esc } from './util.mjs';
import { SITE, PRINCIPLES, WRITING, BIO_SHORT } from './site.mjs';
import { ROLES, LEADERSHIP, ADVISORY, NOW } from './career.mjs';
import { ESSAYS, readMin, essayWords } from './writing.mjs';
import { A, asset, breadcrumbLd } from './layout.mjs';
import { STUDIES } from './work.mjs';
import { essaysForRole, rolesForEssay, casesForEssay } from './links.mjs';
import { btn, sec, mail, slugify, longDate } from './ui.mjs';

const para = (p) => `<p>${esc(p)}</p>`;
const points = (list) => `<ul class="points">${list.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('')}</ul>`;
const crumbs = (...rest) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${rest.map(([t, h]) => ` / ${h ? `<a href="${h}">${esc(t)}</a>` : esc(t)}`).join('')}</nav>`;
const head = (eyebrow, h1, lede, extra = '') => `<div class="wrap page-head hero-band"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(h1)}</h1><span class="rule" aria-hidden="true"></span>${lede ? `<p class="lede">${esc(lede)}</p>` : ''}${extra}</div>`;
const toc = (label, items, cls = '') => `<nav class="toc${cls ? ' ' + cls : ''}" aria-label="${esc(label)}"><p class="mono-l">${esc(label)}</p><ol>${items.map(([id, t, d]) => `<li><a href="#${id}"><span class="toc-t">${esc(t)}</span>${d ? `<span class="toc-d mono">${esc(d)}</span>` : ''}</a></li>`).join('')}</ol></nav>`;
const ending = (lead = '') => `<div class="wrap block end">${lead ? `<p class="end-lead">${esc(lead)}</p>` : ''}<p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/advisory/', 'Working with me', 'secondary')}${btn('/resume/', 'View resume', 'secondary')}</p></div>`;

// Author box (E-E-A-T): who wrote this, their background, and where to read more. Shown at the end of every essay and case study.
export const authorBox = () => `<aside class="authorbox" aria-labelledby="author-h"><img src="${asset('img/mark-240.webp')}" width="96" height="96" alt="Mark DeLeap King" loading="lazy" decoding="async"><div class="ab-text"><h2 id="author-h">About the author</h2><p class="ab-name"><a href="/about/" rel="author">${esc(SITE.name)}</a><span class="ab-role">${esc(SITE.jobTitle)}</span></p><p>${esc(BIO_SHORT)}</p><p class="ab-links"><a href="/experience/">Experience</a><a href="/about/">About</a><a href="${SITE.linkedin}" rel="me noopener">LinkedIn</a><a href="/book/">Book</a></p></div></aside>`;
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
  const body = `${head('Experience', 'Experience', 'Each role below covers the situation I walked into, what I was asked to do, what I did and what I took from it. The short version is on the resume.', `<p class="actions">${btn('/resume/', 'View resume')}${btn(SITE.pdf, 'Download PDF', 'secondary', ' download')}${btn('/contact/', 'Start a conversation', 'secondary')}</p>`)}
<div class="wrap">${toc('Roles', ROLES.map((r) => [r.id, `${r.role}, ${r.org}`, r.dates]), 'toc-roles')}</div>
<div class="wrap roles">${roles}</div>
${ending('If one of these roles looks like the problem you are working on, I would be glad to talk it through.')}`;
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
${ending('If this is how you want your technology led, I would like to hear from you.')}`;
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
  const start = ESSAYS.length > 3 ? `<h2 class="grp">Start here</h2><ul class="cards cards-wide">${startHere().map(essayCard).join('')}</ul>` : '';
  const all = ESSAYS.length ? `<h2 class="grp">${ESSAYS.length > 3 ? 'All essays' : 'Essays'}</h2><ul class="cards cards-wide">${ESSAYS.map(essayCard).join('')}</ul>` : '';
  const body = `${head('Essays and field notes', 'Writing', 'Essays on leading technology, products, programs, security and AI, written from the work. If you are new here, start with the first three.', `<p class="muted"><a href="/feed.xml">Subscribe with the Atom feed</a></p>`)}
<div class="wrap block">${start}${all}
<h2 class="grp">Elsewhere</h2><ul class="plain elsewhere">${WRITING.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a> <span class="muted">on LinkedIn</span></li>`).join('')}<li>Book: ${bookLine()}, also <a href="${SITE.book}">on Amazon</a></li></ul>
<p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/work/', 'Read the case studies', 'secondary')}</p></div>`;
  return {
    path: '/writing/', title: 'Writing | Mark DeLeap King',
    description: 'Essays by Mark DeLeap King on leading technology, products, programs, security and AI, written from the work. Plus articles on LinkedIn and his book.',
    current: '/writing/', og: 'og/writing.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Writing', '/writing/']]), itemListLd('Essays by Mark DeLeap King', ESSAYS.map((e) => [`/writing/${e.slug}/`, e.title]))],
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
${ESSAYS.length > 1 ? `<nav class="pager" aria-label="More essays"><a href="/writing/${prev.slug}/"><span>Previous</span>${esc(prev.title)}</a><a href="/writing/${next.slug}/"><span>Next</span>${esc(next.title)}</a></nav>` : ''}
<div class="essay-end"><p class="end-lead">If this matches a problem you are working on, I would be glad to hear about it.</p><p class="actions">${btn('/contact/', 'Start a conversation')}${btn('/advisory/', 'Working with me', 'secondary')}</p></div>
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
        author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: `${SITE.url}/` },
        publisher: { '@type': 'Person', name: SITE.name, '@id': `${SITE.url}/#person` },
      }, breadcrumbLd([['Home', '/'], ['Writing', '/writing/'], [e.title, `/writing/${e.slug}/`]])],
    };
  });
}

// ---------- Working with me ----------
export function advisory() {
  const offers = ADVISORY.offers.map((o) => `<section class="offer" id="${esc(o.id)}" aria-labelledby="${esc(o.id)}-h"><h2 id="${esc(o.id)}-h">${esc(o.h)}</h2><h3>Who it's for</h3><p>${esc(o.who)}</p><h3>What it covers</h3><ul class="plain">${o.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul><h3>How it works</h3><p>${esc(o.how)}</p></section>`).join('\n');
  const faq = ADVISORY.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');
  const body = `${head('Executive roles, advisory and board work', 'Working with me', '', ADVISORY.intro.map((p, i) => `<p class="${i ? 'intro-p' : 'lede'}">${esc(p)}</p>`).join(''))}
<div class="wrap">${toc('Ways to work together', ADVISORY.offers.map((o) => [o.id, o.h]))}</div>
<div class="wrap offers">${offers}</div>
<section class="wrap block engage" aria-labelledby="eng-h"><h2 id="eng-h">How an engagement runs</h2><ol class="steps">${ADVISORY.engagement.map(([h, t]) => `<li><strong>${esc(h)}</strong> ${esc(t)}</li>`).join('')}</ol></section>
<section class="wrap block faq" aria-labelledby="faq-h"><h2 id="faq-h">Questions people ask</h2>${faq}</section>
<section class="wrap block" aria-labelledby="adv-contact-h"><h2 id="adv-contact-h">Start a conversation</h2><p>A short note with the context is plenty. I read every message myself.</p><p class="actions">${btn('/contact/', 'Send a message')}${btn(SITE.linkedin, 'LinkedIn', 'secondary')}${btn('/experience/', 'Read my experience', 'secondary')}</p>${SITE.email ? `<p>Email: ${mail()}</p>` : ''}</section>`;
  return {
    path: '/advisory/', title: 'Working with me | Mark DeLeap King',
    description: 'Working with Mark DeLeap King: executive roles, advisory and board work. What each looks like, who it fits, how an engagement runs and answers to common questions.',
    current: '/advisory/', og: 'og/advisory.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Working with me', '/advisory/']]), {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: ADVISORY.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }],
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
    path: '/now/', title: 'Now | Mark DeLeap King',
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
  const desc = 'Perceptions & Realities (2025) by Mark DeLeap King: a practical book on how the beliefs we carry shape what we see, with exercises for examining them.';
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
      author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: `${SITE.url}/` },
      datePublished: BOOK.date, inLanguage: 'en', isbn: BOOK.isbn, numberOfPages: BOOK.pages, sameAs: [SITE.book],
      isPartOf: { '@id': `${SITE.url}/#website` },
    }, breadcrumbLd([['Home', '/'], ['Book', '/book/']])],
  };
}
