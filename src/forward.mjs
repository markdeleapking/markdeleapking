// Two pages made to be passed on. /hire/ is what a recruiter reads in half a minute. /program-review/for-your-boss/ is one
// page about the two-week review for the person who has to say yes. Facts: content/profile.md. Price and steps: program-review.mjs.
import { asset } from './layout.mjs';
import { esc } from './util.mjs';
import { SITE, LOOKING_FOR } from './site.mjs';
import { breadcrumbLd } from './layout.mjs';
import { btn } from './ui.mjs';
import { REVIEW } from './program-review.mjs';

const usd = (n) => `$${n.toLocaleString('en-US')}`;
const book = (place, text, min = '') => btn(`${SITE.booking}?${min}utm_source=markdeleapking&amp;utm_medium=site&amp;utm_campaign=${place}`, text, 'primary', ` data-cv-click="book_call_click" data-cv-place="${place}"`);
const mail = (subject, lines) => `mailto:?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(lines.join('\r\n\r\n')).replace(/'/g, '%27')}`;
const table = (cap, rows) => `<table class="brief-table fw-table"><caption class="sr">${esc(cap)}</caption><tbody>${rows.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table>`;

export const HIRE = {
  facts: [
    ['Looking for', 'A full-time executive or senior leadership role, or a contract, interim or part-time one'],
    ['Roles that fit', 'CTO, CIO or head of technology. Also product, programs, security, platform, reliability and AI'],
    ['Where', LOOKING_FOR.where],
    ['Experience', 'More than 30 years, from a company I founded to a publicly listed one'],
    ['Still hands-on', 'I build and run live software today, with AI agents as the engineering team'],
  ],
  jobs: [
    ['CloudVerg, 2023 to present', 'Designed, built and run a portfolio of live products. One AI gateway cut AI spend by more than 70 percent with no feature switched off.'],
    ['Google, 2022 to 2023', 'Senior engineering leader (L7). Engineering productivity for privacy, safety and security teams.'],
    ['GE Digital, 2019 to 2022', 'Senior Director, Engineering. Teams in North America, Europe and Asia, and the move of older applications to shared cloud services.'],
    ['CloudVerg, 2014 to 2018', 'My own advisory practice for enterprise leaders: architecture, delivery and the recovery of troubled programs.'],
    ['Agennix, 2003 to 2014', 'Senior Vice President, Technology, on the senior leadership team of a company that went public in 2009.'],
    ['Sceptre, 1996 to 2003', 'Founder of a software consultancy, profitable for seven years.'],
  ],
  study: "Master's degree in Computer Management. Stanford Advanced Project Management certificate. IPMA project management certification.",
};

export function hirePage() {
  const t = HIRE, url = `${SITE.url}/hire/`;
  const desc = 'Mark DeLeap King in thirty seconds: technology executive, previously Google and GE Digital. The roles that fit, the record, the resume and a time to talk.';
  const send = mail('Mark DeLeap King, technology executive', ['Technology executive with more than 30 years of experience, previously Google, GE Digital and Senior Vice President, Technology at a publicly listed company.', `The short version: ${url}`, `Resume: ${SITE.url}${SITE.pdf}`]);
  const body = `<article class="wrap brief fw">
<header class="page-head hero-band fw-head"><img class="fw-face" src="${asset('img/mark-240.webp')}" width="96" height="96" alt="Mark DeLeap King"><div><p class="eyebrow">For recruiters and hiring managers</p><h1>Mark DeLeap King</h1><p class="lede">Technology executive. Previously Google, GE Digital and Senior Vice President, Technology at a publicly listed company.</p></div></header>
<p class="actions no-print">${btn(SITE.pdf, 'Resume (PDF)', 'primary', ' download')}${book('hire', 'Pick a time to talk', 'duration=15&amp;').replace('btn-primary', 'btn-secondary')}${btn('/contact/?topic=role', 'Send me a role', 'secondary')}</p>
<section class="brief-sec" aria-labelledby="hi-fit"><h2 id="hi-fit">At a glance</h2>${table('What Mark DeLeap King is looking for', t.facts)}</section>
<section class="brief-sec" aria-labelledby="hi-rec"><h2 id="hi-rec">The record</h2>${table('Companies, dates and roles', t.jobs)}<p>${esc(t.study)}</p></section>
<section class="brief-sec no-print" aria-labelledby="hi-on"><h2 id="hi-on">Pass it on</h2><p>One link has all of this: <a href="/hire/">markdeleapking.com/hire</a>. More depth: <a href="/roles/">what I would do first in each role</a>, <a href="/interview/">answers to interview questions</a> and <a href="${SITE.linkedin}" rel="me">LinkedIn</a>.</p><p class="actions">${btn(send, 'Send it to a hiring manager', 'secondary', ' data-cv-click="forward_click" data-cv-place="hire"')}</p></section>
</article>`;
  return {
    path: '/hire/', title: 'Hire Mark DeLeap King, technology executive', description: desc, current: '/experience/', og: 'og/roles.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['For recruiters', '/hire/']]), { '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${url}#page`, url, name: 'Hire Mark DeLeap King', description: desc, mainEntity: { '@id': `${SITE.url}/#person` } }],
  };
}

const BOSS = '/program-review/for-your-boss/';
export function forBossPage() {
  const t = REVIEW, url = `${SITE.url}${BOSS}`;
  const desc = `One page to forward: what the two-week technology program review answers, what it costs (${usd(t.price)}, fixed), what it needs from us and how to stop on day five.`;
  const send = mail('A two-week outside review of our program', ['I would like an outside view on where our program stands before we commit to the next date.', `This one page says what we get, what it costs (${usd(t.price)}, fixed, and we can stop on day five for ${usd(t.start)}) and what it needs from us: ${url}`, `An example of the report: ${SITE.url}/program-review/sample-report/`]);
  const rows = [
    ['The question', 'Can we still meet the date and the budget, and if not, what should we do first?'],
    ['What we get', 'An early answer by phone on day five. On day ten a written report, the risks in order with an owner for each, a plan for 30, 60 and 90 days, and a briefing for our leaders.'],
    ['What it costs', `${usd(t.price)}, fixed. ${usd(t.start)} to start and ${usd(t.rest)} after day five, only if we go on.`],
    ['How we can stop', `On day five we hear what was found. If that is enough, we stop there and owe nothing more than the ${usd(t.start)}.`],
    ['What it needs from us', 'Up to six people for one talk each, and read-only access to the plan, the contract, the defect list and a test version of the system.'],
    ['What it does not touch', 'Nothing is changed in our systems, and no names are attached to what people say.'],
    ['How long', 'Ten working days, done remotely.'],
    ['Who does it', 'Mark DeLeap King in person. Previously Google, Senior Director at GE Digital, and Senior Vice President, Technology at a publicly listed company. More than 30 years, including the recovery of troubled programs.'],
    ['Independent', 'The price is the same whatever the answer is, and nothing is taken from our suppliers.'],
  ];
  const body = `<article class="wrap brief fw">
<header class="page-head hero-band"><p class="eyebrow">One page to forward</p><h1>A two-week review of our program</h1><span class="rule" aria-hidden="true"></span><p class="lede">Written for the person who has to say yes. Send it as it is, or print it.</p>
<p class="actions no-print">${btn(send, 'Forward by email', 'primary', ' data-cv-click="forward_click" data-cv-place="program-review"')}${btn('/program-review/sample-report/', 'See an example report', 'secondary')}</p></header>
<section class="brief-sec" aria-labelledby="fb-sum"><h2 id="fb-sum">The decision on one page</h2>${table('What the review answers, costs and needs', rows)}</section>
<section class="brief-sec" aria-labelledby="fb-when"><h2 id="fb-when">When it is worth the money</h2><ul class="points"><li>The date has moved more than once, and nobody can say why in one sentence.</li><li>The reports are green, and the people doing the work are not.</li><li>A large payment, a go-live or a contract renewal is close.</li></ul></section>
<section class="brief-sec no-print" aria-labelledby="fb-next"><h2 id="fb-next">The first step is a free call</h2><p>Thirty minutes. You say what worries you, and I tell you if a review would help. If it would not, I say that too.</p><p class="actions">${book('program-review-boss', 'Book a 30 minute call')}${btn('/program-review/', 'How the review works', 'secondary')}</p></section>
<p class="brief-contact"><strong>Contact</strong> <a href="${SITE.url}/program-review/">markdeleapking.com/program-review</a></p>
</article>`;
  return {
    path: BOSS, title: 'Program review: one page for your boss | Mark DeLeap King', description: desc, current: '/advisory/', og: 'og/program-review.png', body,
    ld: [breadcrumbLd([['Home', '/'], [t.title, '/program-review/'], ['One page to forward', BOSS]])],
  };
}
