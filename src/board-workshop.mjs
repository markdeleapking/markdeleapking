// The board workshop on AI and security (/board-workshop/): one 90-minute session and a written board pack, for one fixed price.
// Asked for through the contact form. Nothing is paid on the site: scope, date and price are agreed in writing first.
import { esc } from './util.mjs';
import { SITE } from './site.mjs';
import { breadcrumbLd } from './layout.mjs';
import { btn } from './ui.mjs';

const PATH = '/board-workshop/';
const ASK = `/contact/?topic=advisory&amp;from=${PATH}`;

export const WORKSHOP = {
  title: 'Board workshop on AI and security',
  price: 6500,
  intro: [
    'Ninety minutes with your directors, and a written pack they can use at the next meeting. The board leaves knowing its biggest AI and security risks, who owns each one, and what to ask management.',
    'It costs $6,500, fixed. We agree the date and the scope in writing before anything starts.',
  ],
  who: [
    { id: 'chair', h: 'You chair the board', who: 'AI and security come up at every meeting, and the talk goes round in circles.', what: ['Which risks need the board, and which belong to management', 'Which committee should own them', 'What to decide at the next meeting'] },
    { id: 'director', h: 'You sit on audit or risk', who: 'You get long reports and still are not sure you are safe.', what: ['What a good answer from management sounds like', 'Which numbers to ask for every quarter', 'Where the current report leaves a gap'] },
    { id: 'chief', h: 'You run the company', who: 'Your board wants a clear position on AI, and soon.', what: ['Where AI is already used in the company', 'What staff may and may not put into AI tools', 'How to show the board that it is under control'] },
  ],
  session: [
    ['The first 20 minutes: where you stand.', 'What your own papers say about AI and security, and what they leave out.'],
    ['The next 30: your top risks.', 'We go through them one at a time: what could happen, what it would cost, who owns it.'],
    ['The next 25: a bad day.', 'A ransomware or data leak story set in your company. Directors say who decides what, and when the board is told.'],
    ['The last 15: what you decide.', 'We write down the decisions, the names and the dates.'],
  ],
  pack: [
    ['A short briefing.', 'Where the company stands on AI and security, in words every director can use.'],
    ['A risk register.', 'The top risks, each with an owner, a next step and a date.'],
    ['Questions for management.', 'What to ask, what a good answer looks like, and what should worry you.'],
    ['A one-page quarterly report.', 'A form your team can fill in, so the board sees the same facts each time.'],
    ['The decisions from the session.', 'What was agreed, who does it and by when.'],
  ],
  steps: [
    ['You send a request.', 'Tell me about the company, the board and two or three dates that suit you. I reply within two working days.'],
    ['We talk for thirty minutes, free.', 'With the chair or the company secretary. If the workshop is not what you need, I say so.'],
    ['We agree it in writing.', 'The scope, the price and the date. The date is fixed once we have both confirmed it.'],
    ['I read your papers.', 'Your last board reports on AI, security and risk, so the session is about your company.'],
    ['We hold the session.', 'Ninety minutes by video, with up to twelve people.'],
    ['You get the board pack.', 'Within five working days, followed by a call of thirty minutes to go through it.'],
  ],
  inside: ['One 90-minute session for up to twelve people', 'A preparation call with the chair', 'Reading your last board papers on AI and security', 'The written board pack', 'A follow-up call of thirty minutes'],
  outside: ['Security testing of your systems', 'Legal advice', 'Formal compliance certificates', 'Travel, if you want me in the room'],
  why: [
    ['I have been the one answering.', 'As Senior Vice President, Technology at a listed company, I was on the senior leadership team and answered to its board, auditors and regulators.'],
    ['I know how the work is done.', 'At Google I led engineering productivity for privacy, safety and security teams. At GE Digital I was a Senior Director.'],
    ['I build with AI every day.', 'I run live products made with AI agents, with reviews, tests and spending limits. I can tell you what works and what is only talk.'],
  ],
  faq: [
    ['Our directors are not technical. Will they follow it?', 'Yes. I use plain words and examples from your own company. Nobody needs to know how the technology works.'],
    ['How do we pay?', 'By invoice, on the terms we agree in writing. You pay nothing on this site.'],
    ['Will our papers stay private?', 'Yes. I use them for your workshop only, and I am glad to sign your confidentiality agreement first.'],
    ['Can you come to our meeting?', 'Yes. We agree the travel cost before I book anything. By video there is nothing extra to pay.'],
    ['How soon can we do it?', 'It depends on both calendars. Send two or three dates, and I tell you which one I can confirm.'],
  ],
};

export function boardWorkshopPage() {
  const t = WORKSHOP, url = `${SITE.url}${PATH}`;
  const desc = 'A 90-minute board workshop on AI and security with Mark DeLeap King, and a written board pack: top risks, owners, questions and decisions. $6,500, fixed.';
  const points = (list) => list.map(([h, x]) => `<li><strong>${esc(h)}</strong> ${esc(x)}</li>`).join('');
  const who = t.who.map((x) => `<section class="offer" id="${x.id}" aria-labelledby="${x.id}-h"><h2 id="${x.id}-h">${esc(x.h)}</h2><p>${esc(x.who)}</p><h3>What you find out</h3><ul class="plain">${x.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>`).join('');
  const faq = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');
  const ask = (place) => btn(ASK, 'Ask for a date', 'primary', ` data-cv-click="workshop_request_click" data-cv-place="${place}"`);
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">For boards</p><h1>${esc(t.title)}</h1><span class="rule" aria-hidden="true"></span>${t.intro.map((p, i) => `<p class="${i ? 'intro-p' : 'lede'}">${esc(p)}</p>`).join('')}<p class="actions">${ask('top')}${btn('/board-readiness/', 'Score your board first', 'secondary')}</p></div>
<div class="wrap offers trio">${who}</div>
<section class="wrap block engage" aria-labelledby="bw-session-h"><h2 id="bw-session-h">What happens in the ninety minutes</h2><ol class="steps">${points(t.session)}</ol></section>
<section class="wrap block" aria-labelledby="bw-pack-h"><h2 id="bw-pack-h" class="td-h">What is in the board pack</h2><ul class="points">${points(t.pack)}</ul></section>
<section class="wrap block" aria-labelledby="bw-price-h"><h2 id="bw-price-h" class="td-h">$6,500, fixed</h2><p>One price for the preparation, the session, the pack and the follow-up call.</p><div class="offers trio pr-scope"><div class="offer"><h3>Included</h3><ul class="plain">${t.inside.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="offer"><h3>Not included</h3><ul class="plain">${t.outside.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>
<section class="wrap block engage" aria-labelledby="bw-how-h"><h2 id="bw-how-h">From request to board pack</h2><ol class="steps">${points(t.steps)}</ol></section>
<section class="wrap block" aria-labelledby="bw-why-h"><h2 id="bw-why-h" class="td-h">Why me</h2><ul class="points trio">${points(t.why)}</ul></section>
<section class="wrap block faq" aria-labelledby="bw-faq-h"><h2 id="bw-faq-h">Questions people ask</h2>${faq}</section>
<section class="wrap block" aria-labelledby="bw-ask-h"><h2 id="bw-ask-h" class="td-h">Bring it to your next meeting</h2><p>Send two or three dates and a few lines about your board. Want something to read first? Try <a href="/writing/board-technology-questions/">the questions a board should ask about technology</a>.</p><p class="actions">${ask('end')}${btn('/advisory/', 'Other ways to work with me', 'secondary')}</p></section>`;
  return {
    path: PATH, title: 'Board workshop on AI and security | Mark DeLeap King', description: desc,
    current: '/advisory/', og: 'og/board-workshop.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Working with me', '/advisory/'], [t.title, PATH]]), {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, url, name: t.title, serviceType: 'Board workshop',
      description: desc, provider: { '@id': `${SITE.url}/#person` },
      offers: { '@type': 'Offer', price: String(t.price), priceCurrency: 'USD', url },
    }, {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }],
  };
}
