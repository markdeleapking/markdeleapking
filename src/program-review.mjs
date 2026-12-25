// The two-week technology program review (/program-review/): a fixed piece of work for a program that is late or in doubt.
// The fee is agreed in writing with each client, so no price is shown here.
import { esc } from './util.mjs';
import { SITE } from './site.mjs';
import { breadcrumbLd } from './layout.mjs';
import { btn } from './ui.mjs';

export const REVIEW = {
  title: 'Two-week technology program review',
  intro: [
    "Your program is late, or the reports say it's fine and you don't believe them. In two weeks I find out where it stands, and tell you what to do next.",
    'The scope and one fixed fee are agreed in writing before I start.',
  ],
  who: [
    { id: 'sponsor', h: 'You are paying for it', who: 'A CEO, COO or CFO with a program that keeps moving its dates.', what: ['Whether the date and the budget can still be met', 'What is finished, tested and in use today', 'Which decisions are waiting for you'] },
    { id: 'leader', h: 'You just inherited it', who: 'A new CTO or CIO who needs the facts before signing up to a plan.', what: ['What the team knows and has stopped saying in meetings', 'What each supplier owes, and what is still nobody\'s job', 'What to fix first, and what to leave alone'] },
    { id: 'investor', h: 'You have invested in it', who: 'An investor or board member who wants a view from outside the company.', what: ['Whether the plan holds up against the evidence', 'The risks that matter to the value of the company', 'When stopping is the better choice'] },
  ],
  get: [
    ['A written report.', "What's true, what's still unknown and what I recommend, in plain words."],
    ['The cause, by name.', 'Scope, schedule, quality or people. Each one needs a different cure.'],
    ['A plan in order.', 'The first moves, who owns each one, and a date range with the assumptions behind it.'],
    ['A talk with your leaders.', 'I go through the findings with the people who have to act on them.'],
  ],
  steps: [
    ['We talk for thirty minutes.', 'You tell me what worries you. I tell you whether a review would help.'],
    ['We agree the scope.', 'What I will look at, who will see the result, the fee and the dates, in writing.'],
    ['Week one: the evidence.', 'I read the contract, the plan and the defect data, run the system, and talk to the people doing the work one at a time.'],
    ['Week two: the answer.', 'I check the findings with you, write the report and present it.'],
  ],
  why: [
    ['I have done this work.', 'I advised enterprise leaders on the recovery of troubled programs, and my first company became known for rescuing programs that had stalled.'],
    ['I have been on your side of the table.', 'As Senior Vice President, Technology at a listed company and Senior Director at GE Digital, I answered for budgets, suppliers and audits.'],
    ['I can still read the work.', 'I build software today, so I look at the system itself as well as the slides.'],
  ],
  faq: [
    ['Do you need access to our systems?', "Read-only access to the plan, the defect list and a test version of the system is enough. I don't change anything during a review."],
    ['Will the team feel blamed?', "The review looks at the work and the plan. People get to speak privately, and I don't attach names to what they tell me."],
    ['What happens after the two weeks?', 'The report is yours, and your own team can carry it out. If you want me to stay and lead the recovery, we agree that as a separate piece of work.'],
    ['Can it be done remotely?', 'Yes. I can also come on-site when that helps.'],
    ['What if the program should be stopped?', 'Then I say so, with the evidence, and set out how to keep the parts that have value.'],
  ],
};

export function programReviewPage() {
  const t = REVIEW;
  const url = `${SITE.url}/program-review/`;
  const ask = '/contact/?topic=advisory';
  const desc = 'A two-week review of a late or troubled technology program by Mark DeLeap King: where it stands, what is wrong and what to do first, for one fixed fee.';
  const points = (list) => list.map(([h, x]) => `<li><strong>${esc(h)}</strong> ${esc(x)}</li>`).join('');
  const who = t.who.map((x) => `<section class="offer" id="${x.id}" aria-labelledby="${x.id}-h"><h2 id="${x.id}-h">${esc(x.h)}</h2><p>${esc(x.who)}</p><h3>What you find out</h3><ul class="plain">${x.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>`).join('');
  const faq = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Advisory</p><h1>${esc(t.title)}</h1><span class="rule" aria-hidden="true"></span>${t.intro.map((p, i) => `<p class="${i ? 'intro-p' : 'lede'}">${esc(p)}</p>`).join('')}<p class="actions">${btn(SITE.booking, 'Book a 30 minute call')}${btn(ask, 'Send a message', 'secondary')}</p></div>
<div class="wrap offers trio">${who}</div>
<section class="wrap block" aria-labelledby="pr-get-h"><h2 id="pr-get-h" class="td-h">What you get</h2><ul class="points">${points(t.get)}</ul></section>
<section class="wrap block engage" aria-labelledby="pr-how-h"><h2 id="pr-how-h">How the two weeks run</h2><ol class="steps">${points(t.steps)}</ol></section>
<section class="wrap block" aria-labelledby="pr-why-h"><h2 id="pr-why-h" class="td-h">Why me</h2><ul class="points trio">${points(t.why)}</ul></section>
<section class="wrap block faq" aria-labelledby="pr-faq-h"><h2 id="pr-faq-h">Questions people ask</h2>${faq}</section>
<section class="wrap block" aria-labelledby="pr-ask-h"><h2 id="pr-ask-h" class="td-h">Not sure it's that serious?</h2><p>Read <a href="/writing/program-recovery/">the signs that a program is in trouble</a>. If three or four sound familiar, let's talk.</p><p class="actions">${btn(SITE.booking, 'Book a 30 minute call')}${btn('/work/ge-digital-cloud-migration/', 'See a program I led', 'secondary')}</p></section>`;
  return {
    path: '/program-review/', title: 'Technology program review in two weeks | Mark DeLeap King', description: desc,
    current: '/advisory/', og: 'og/program-review.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Working with me', '/advisory/'], [t.title, '/program-review/']]), {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, url, name: t.title, serviceType: 'Technology program assessment',
      description: desc, provider: { '@id': `${SITE.url}/#person` },
    }, {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }],
  };
}
