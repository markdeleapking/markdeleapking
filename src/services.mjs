// Services and prices (/services/): the four fixed-price offers side by side. Prices live on each offer's own module;
// this page only lays them out. /pricing and /services redirect here in the Apache config.
import { esc } from './util.mjs';
import { SITE } from './site.mjs';
import { breadcrumbLd } from './layout.mjs';
import { btn } from './ui.mjs';

/** [id, name, price shown, price for markup, price note, what you get, how long, link, button text]. */
export const SERVICES = [
  ['program-review', 'Two-week technology program review', '$6,500', '6500', '$1,500 to start. You hear what I found on day five, then decide whether to pay the rest.',
    'Where a late or doubting program stands, what is wrong and what to do next. An early answer on day five and a written report.',
    'Two weeks.', '/program-review/', 'See the program review'],
  ['board-workshop', 'Board workshop on AI and security', '$6,500', '6500', 'Fixed price. Scope and date are agreed in writing first.',
    'A 90-minute session with your directors and a written board pack: the top risks, who owns each one, and the questions to ask management.',
    '90 minutes, plus the pack for the next meeting.', '/board-workshop/', 'See the board workshop'],
  ['teardown', 'Ten Minute Teardown', '$149', '149', 'One document. I read it and tell you the date before you pay.',
    'A ten-minute video on one board deck, security plan or AI policy, and written notes on what works, what does not and what to change first.',
    'Ten minutes of video, delivered by the date we agree.', '/teardown/', 'Ask for a teardown'],
  ['brief-pack', 'Board Brief Pack', '$49', '49', 'One PDF, ready to read before the meeting.',
    'A six-page board briefing on AI and security, a one-page risk register you can fill in, and questions for directors to ask.',
    'Read in one sitting.', '/shop/brief-pack', 'Buy the Brief Pack'],
];

export function servicesPage() {
  const url = `${SITE.url}/services/`;
  const desc = 'Four fixed-price offers from Mark DeLeap King: the two-week program review, the board workshop on AI and security, the Teardown and the Board Brief Pack.';
  const cards = SERVICES.map(([id, name, price, , note, get, how, href, cta]) => `<section class="offer" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${esc(name)}</h2><p class="price"><strong>${esc(price)}</strong> ${esc(note)}</p><h3>What you get</h3><p>${esc(get)}</p><h3>How long</h3><p>${esc(how)}</p><p class="actions">${btn(href, cta)}</p></section>`).join('\n');
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Services and prices</p><h1>Ways to work together, and what each costs</h1><span class="rule" aria-hidden="true"></span><p class="lede">Four fixed-price offers. Each one starts with a short message or a 15-minute call, and nothing is paid until the scope and the date are agreed in writing.</p><p class="actions">${btn('/book/', 'Book a 15 minute call')}${btn('/advisory/', 'Working with me', 'secondary')}</p></div>
<div class="wrap offers">${cards}</div>
<section class="wrap block engage" aria-labelledby="sv-role-h"><h2 id="sv-role-h">Executive, contract and advisory work</h2><p>For a full-time role, contract or part-time leadership, or advisory work scoped to your situation, see <a href="/advisory/">ways to work together</a> and <a href="/roles/">the roles I fit</a>. Those engagements are agreed one at a time.</p><p class="actions">${btn('/contact/?topic=role', 'Talk about an executive role')}${btn('/contact/?topic=advisory', 'Describe your situation', 'secondary')}</p></section>`;
  return {
    path: '/services/', title: 'Services and prices | Mark DeLeap King',
    description: desc, current: '/services/', og: 'og/advisory.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Services and prices', '/services/']]), {
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'Services and prices', url,
      itemListElement: SERVICES.map(([, name, , price, , get, , href], i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Offer', name, description: get, price, priceCurrency: 'USD', url: `${SITE.url}${href}`, seller: { '@id': `${SITE.url}/#person` } } })),
    }],
  };
}
