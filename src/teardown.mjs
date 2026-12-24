// The Ten Minute Teardown (/teardown/): one document, one reader, one price. Mark reads each request himself and sends
// the payment link after he says yes, so no card is asked for on this site.
import { esc } from './util.mjs';
import { SITE } from './site.mjs';
import { breadcrumbLd } from './layout.mjs';
import { btn } from './ui.mjs';

export const TEARDOWN = {
  price: 149,
  title: 'Ten Minute Teardown',
  intro: [
    "Send me one document you're about to put in front of people who matter. I read it closely, then record a ten minute video on what works, what doesn't and what I'd change first.",
    'It costs $149. You get the video and written notes, and I tell you the date before you pay.',
  ],
  things: [
    { id: 'deck', h: 'A board deck', who: 'For the executive who has to present it.', what: ['Whether the decision you need is clear by the second page', 'The questions a director will ask, and where the deck leaves you exposed', "What to cut, what to move and what's missing"] },
    { id: 'security', h: 'A security plan', who: 'For the founder or technology leader who has to defend it.', what: ['Whether the first three items are the ones that lower the most risk', 'Where identity, access, recovery or suppliers were skipped', 'What a customer, an auditor or a board will push on'] },
    { id: 'ai', h: 'An AI policy', who: 'For the team that has to live with it.', what: ['Whether people can tell what they may and may not do', 'How agents, data and spending are controlled, and who answers for them', 'The rules nobody will follow, and what to write in their place'] },
  ],
  get: [
    ['A ten minute video.', "I go through your document on screen and say what I'd say across the table."],
    ['Written notes.', 'The same points in order of priority, so you can hand them to your team.'],
    ['One clear first move.', 'If you change only one thing, I tell you which one.'],
  ],
  steps: [
    ['Tell me what it is.', 'Use the contact form. Say what the document is, who will read it, when, and the one question you want answered.'],
    ['I say yes or no.', "I read every request myself. If it's a yes, you get a date. If I'm not the right reader for it, I tell you, and you pay nothing."],
    ['You pay and send it.', 'I reply with a payment link for $149 and we agree how you will send the document.'],
    ['You get the teardown.', 'The video and the notes reach you by the date we agreed.'],
  ],
  faq: [
    ['How long can the document be?', 'About twenty pages or slides. If yours is longer, tell me which part matters most and I will read that part closely.'],
    ['Is what I send kept private?', "Yes. It stays between us. I don't share it, quote it or use it as an example."],
    ['Can I send something other than these three?', 'Yes, if it is one document about technology, product, security or AI. A strategy memo, a program plan or an architecture proposal all fit.'],
    ['What if I need more than ten minutes?', 'Then it is advisory work, with a written scope and time with the people involved. The teardown is a good way to find out whether you need that.'],
  ],
};

export function teardownPage() {
  const t = TEARDOWN;
  const url = `${SITE.url}/teardown/`;
  const ask = '/contact/?topic=teardown';
  const desc = `Mark DeLeap King reviews your board deck, security plan or AI policy: a ten minute video and written notes on what works and what to change first, for $${t.price}.`;
  const points = (list) => list.map(([h, x]) => `<li><strong>${esc(h)}</strong> ${esc(x)}</li>`).join('');
  const things = t.things.map((x) => `<section class="offer" id="${x.id}" aria-labelledby="${x.id}-h"><h2 id="${x.id}-h">${esc(x.h)}</h2><p>${esc(x.who)}</p><h3>What I look for</h3><ul class="plain">${x.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>`).join('');
  const faq = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Advisory</p><h1>${esc(t.title)}</h1><span class="rule" aria-hidden="true"></span>${t.intro.map((p, i) => `<p class="${i ? 'intro-p' : 'lede'}">${esc(p)}</p>`).join('')}<p class="actions">${btn(ask, 'Ask for a teardown')}${btn('/advisory/', 'Working with me', 'secondary')}</p></div>
<div class="wrap offers trio">${things}</div>
<section class="wrap block" aria-labelledby="td-get-h"><h2 id="td-get-h" class="td-h">What you get</h2><ul class="points trio">${points(t.get)}</ul></section>
<section class="wrap block engage" aria-labelledby="td-how-h"><h2 id="td-how-h">How it works</h2><ol class="steps">${points(t.steps)}</ol></section>
<section class="wrap block faq" aria-labelledby="td-faq-h"><h2 id="td-faq-h">Questions people ask</h2>${faq}</section>
<section class="wrap block" aria-labelledby="td-ask-h"><h2 id="td-ask-h" class="td-h">Have something going out soon?</h2><p>Tell me what it is and when it's due.</p><p class="actions">${btn(ask, 'Ask for a teardown')}${btn('/board-readiness/', 'Take the Board Readiness Score', 'secondary')}</p></section>`;
  return {
    path: '/teardown/', title: 'Ten Minute Teardown of your board deck | Mark DeLeap King', description: desc,
    current: '/advisory/', og: 'og/teardown.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Working with me', '/advisory/'], [t.title, '/teardown/']]), {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, url, name: t.title, serviceType: 'Document review',
      description: desc, provider: { '@id': `${SITE.url}/#person` },
      offers: { '@type': 'Offer', price: String(t.price), priceCurrency: 'USD', url },
    }, {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }],
  };
}
