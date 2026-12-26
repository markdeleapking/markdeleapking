// The two-week technology program review (/program-review/): a fixed piece of work for a program that is late or in doubt.
// One fixed price in two parts, with a way out on day five. The sample report (/program-review/sample-report/) shows what is delivered.
import { esc } from './util.mjs';
import { SITE } from './site.mjs';
import { breadcrumbLd } from './layout.mjs';
import { btn } from './ui.mjs';

const SAMPLE = '/program-review/sample-report/';
// Where a booking came from: Verg Calendar keeps the campaign name with the visit. The click itself is counted by gt.js (data-cv-click).
const book = (place) => btn(`${SITE.booking}?utm_source=markdeleapking&amp;utm_medium=site&amp;utm_campaign=${place}`, 'Book a 30 minute call', 'primary', ` data-cv-click="book_call_click" data-cv-place="${place}"`);

export const REVIEW = {
  title: 'Two-week technology program review',
  price: 6500, start: 1500, rest: 5000,
  intro: [
    "Your program is late, or the reports say it's fine and you don't believe them. In two weeks I find out where it stands, and tell you what to do next.",
    'It costs $6,500, fixed. You pay $1,500 to start, hear what I found on day five, and only then decide whether to pay the rest.',
  ],
  who: [
    { id: 'sponsor', h: 'You are paying for it', who: 'A CEO, COO or CFO with a program that keeps moving its dates.', what: ['Whether the date and the budget can still be met', 'What is finished, tested and in use today', 'Which decisions are waiting for you'] },
    { id: 'leader', h: 'You just inherited it', who: 'A new CTO or CIO who needs the facts before signing up to a plan.', what: ['What the team knows and has stopped saying in meetings', 'What each supplier owes, and what is still nobody\'s job', 'What to fix first, and what to leave alone'] },
    { id: 'investor', h: 'You have invested in it', who: 'An investor or board member who wants a view from outside the company.', what: ['Whether the plan holds up against the evidence', 'The risks that matter to the value of the company', 'When stopping is the better choice'] },
  ],
  get: [
    ['An early answer on day five.', 'I tell you by phone what I have found so far, while there is still time to act on it.'],
    ['A written report on day ten.', "What's true, what caused it, what's still unknown and what I recommend, in plain words."],
    ['The risks in order.', 'What could still go wrong, what depends on what, and who should own each one.'],
    ['A plan for 30, 60 and 90 days.', 'The first moves, a name against each, and a date range with the assumptions behind it.'],
    ['A briefing for your leaders.', 'I go through the findings with the people who have to act on them.'],
  ],
  steps: [
    ['We talk for thirty minutes, free.', 'You tell me what worries you. I tell you whether a review would help.'],
    ['We agree the scope.', 'What I will look at, who will see the result and the dates, in writing. You pay $1,500 to start.'],
    ['Days one to five: the evidence.', 'I read the contract, the plan and the defect data, run the system, and talk to the people doing the work one at a time.'],
    ['Day five: you decide.', 'You hear what I found. Go on for $5,000, or stop there and owe nothing more.'],
    ['Days six to ten: the answer.', 'I check the findings with you, write the report and present it.'],
  ],
  inside: ['One technology program', 'Up to six interviews', 'Up to ten hours reading plans, contracts and designs', 'Ten working days, done remotely', 'The day-five call, the written report and the briefing'],
  outside: ['Fixing or building the system', 'Security testing', 'Formal compliance certificates', 'Open-ended advice after day ten'],
  why: [
    ['I have done this work.', 'I advised enterprise leaders on the recovery of troubled programs, and my first company became known for rescuing programs that had stalled.'],
    ['I have been on your side of the table.', 'As Senior Vice President, Technology at a listed company and Senior Director at GE Digital, I answered for budgets, suppliers and audits.'],
    ['I can still read the work.', 'I build software today, so I look at the system itself as well as the slides.'],
  ],
  faq: [
    ['What if I stop on day five?', 'You keep what I told you on the call and owe nothing more. The written report comes with the second half.'],
    ['Are you independent?', 'Yes. The price is the same whatever I find, and I take nothing from your suppliers.'],
    ['Do you need access to our systems?', "Read-only access to the plan, the defect list and a test version of the system is enough. I don't change anything during a review."],
    ['Will the team feel blamed?', "The review looks at the work and the plan. People get to speak privately, and I don't attach names to what they tell me."],
    ['What happens after the two weeks?', 'The report is yours, and your own team can carry it out. If you want me to stay and lead the recovery, we agree that as a separate piece of work.'],
    ['Can you come on-site?', 'The review is done remotely at this price. If being there would help, we agree the visit and its cost before I start.'],
    ['What if the program should be stopped?', 'Then I say so, with the evidence, and set out how to keep the parts that have value.'],
  ],
};

export function programReviewPage() {
  const t = REVIEW;
  const url = `${SITE.url}/program-review/`;
  const ask = '/contact/?topic=advisory&amp;from=/program-review/';
  const desc = 'A two-week review of a late or troubled technology program by Mark DeLeap King: where it stands, what is wrong and what to do first. $6,500, fixed.';
  const points = (list) => list.map(([h, x]) => `<li><strong>${esc(h)}</strong> ${esc(x)}</li>`).join('');
  const who = t.who.map((x) => `<section class="offer" id="${x.id}" aria-labelledby="${x.id}-h"><h2 id="${x.id}-h">${esc(x.h)}</h2><p>${esc(x.who)}</p><h3>What you find out</h3><ul class="plain">${x.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>`).join('');
  const faq = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Advisory</p><h1>${esc(t.title)}</h1><span class="rule" aria-hidden="true"></span>${t.intro.map((p, i) => `<p class="${i ? 'intro-p' : 'lede'}">${esc(p)}</p>`).join('')}<p class="actions">${book('program-review')}${btn(ask, 'Send a message', 'secondary')}</p></div>
<div class="wrap offers trio">${who}</div>
<p class="wrap">Is it a finance, HR or payroll system? <a href="${FINANCE}">Start with these six questions</a>.</p>
<section class="wrap block" aria-labelledby="pr-get-h"><h2 id="pr-get-h" class="td-h">What you get</h2><ul class="points">${points(t.get)}</ul><p class="actions">${btn(SAMPLE, 'Read a sample report', 'secondary')}${btn('/program-review/for-your-boss/', 'One page to forward to your boss', 'secondary')}</p></section>
<section class="wrap block" aria-labelledby="pr-price-h"><h2 id="pr-price-h" class="td-h">$6,500, and a way out on day five</h2><p>You pay $1,500 to start. After the day-five call you choose: pay the other $5,000 and get the full report, or stop and owe nothing more.</p><div class="offers trio pr-scope"><div class="offer"><h3>Included</h3><ul class="plain">${t.inside.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="offer"><h3>Not included</h3><ul class="plain">${t.outside.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>
<section class="wrap block engage" aria-labelledby="pr-how-h"><h2 id="pr-how-h">How the two weeks run</h2><ol class="steps">${points(t.steps)}</ol></section>
<section class="wrap block" aria-labelledby="pr-why-h"><h2 id="pr-why-h" class="td-h">Why me</h2><ul class="points trio">${points(t.why)}</ul></section>
<section class="wrap block faq" aria-labelledby="pr-faq-h"><h2 id="pr-faq-h">Questions people ask</h2>${faq}</section>
<section class="wrap block" aria-labelledby="pr-ask-h"><h2 id="pr-ask-h" class="td-h">Not sure it's that serious?</h2><p>Read <a href="/writing/program-recovery/">the signs that a program is in trouble</a>. If three or four sound familiar, let's talk.</p><p class="actions">${book('program-review')}${btn('/work/ge-digital-cloud-migration/', 'See a program I led', 'secondary')}</p></section>`;
  return {
    path: '/program-review/', title: 'Technology program review in two weeks | Mark DeLeap King', description: desc,
    current: '/advisory/', og: 'og/program-review.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Working with me', '/advisory/'], [t.title, '/program-review/']]), {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, url, name: t.title, serviceType: 'Technology program assessment',
      description: desc, provider: { '@id': `${SITE.url}/#person` },
      offers: { '@type': 'Offer', price: String(t.price), priceCurrency: 'USD', url },
    }, {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }],
  };
}

// For sponsors of a finance, HR or payroll system that is late, live with faults, or stopped (/program-review/finance-system/).
// Useful by itself: six questions with the proof to ask for. Then the same review, price and day-five exit as /program-review/.
const FINANCE = '/program-review/finance-system/';
export const FIN = {
  title: 'Is your new finance or payroll system in trouble?',
  intro: [
    'The date moved again, people were paid wrong, or the project was stopped. These six questions show you where you stand, and you can ask them this week.',
    'If you want someone from outside to check the answers, I do that in two weeks for $6,500, fixed. You can stop on day five.',
  ],
  cases: [
    { id: 'ahead', h: 'The start is still ahead', who: 'You have a date, and you are not sure of it.', what: ['Run a full payroll in both systems and compare it', 'Write down now what would make you wait', 'Find the decisions nobody has made'] },
    { id: 'live', h: 'It is live, with faults', who: 'People fix pay and invoices by hand, or an audit found gaps.', what: ['Count the corrections in each pay run', 'Fix the cause that hits the most people first', 'Prove each fix with real cases before you report it as done'] },
    { id: 'stopped', h: 'It was stopped', who: 'The old systems have to carry on, and there is money left to spend.', what: ['List what you still pay for, and until when', 'Keep the clean data and the written rules, they have value', 'Decide what the old systems need to stay safe for two or three years'] },
  ],
  ask: [
    ['Does the new payroll match the old one, person by person?', 'Two full pay runs side by side, with a reason for every difference', '"The totals are close"'],
    ['How many records failed to load last time?', 'A number that falls each week, and one person who owns it', '"The supplier is looking at the data"'],
    ['Have our own people closed a month in it?', 'Your finance staff did it alone, from start to end', 'It was shown in a demonstration'],
    ['What would make us wait?', 'Written reasons, agreed before the date gets close', '"We cannot move the date"'],
    ['Who decides, and how long does it take?', 'One name, and an answer within a week', 'A large group that meets once a month'],
    ['What happens if the first payday goes wrong?', 'A tested plan that says who pays people, and how, that same day', '"We will deal with it then"'],
  ],
  look: [
    ['The plan against the evidence.', 'What is finished, tested and used by your own staff today.'],
    ['The payroll and data tests.', 'What was compared, what failed, and what nobody has tested yet.'],
    ['The contracts.', 'What each supplier still owes you, and which jobs belong to nobody.'],
    ['The people.', 'Up to six private talks with those who do the work.'],
  ],
  why: [
    ['I have been through one.', 'At Agennix, a multi-year ERP transformation met 92 percent of its milestones on time, and preparing the close took 26 percent less effort.'],
  ],
  faq: [
    ['Do you know the software we use?', 'The review is about the program: decisions, data, tests and suppliers. Those are what I look at, whichever product you chose. If a question needs a specialist for your product, the report says so.'],
    ['Will you tell us to buy something else?', 'I sell no finance software and take nothing from suppliers. The price is the same whatever I find.'],
    ['We are a public body. How do we buy this?', 'You get the scope, the fixed price and the dates in writing before anything starts, so your purchasing office can check them first.'],
    ['Do you see pay or personal data?', "I don't need it. Counts, test results and examples with the names removed are enough."],
  ],
};

export function financeReviewPage() {
  const t = FIN, url = `${SITE.url}${FINANCE}`;
  const desc = 'Six questions to ask when a finance, HR or payroll system is late, live with faults, or stopped, and a two-week outside review for $6,500, fixed.';
  const points = (list) => list.map(([h, x]) => `<li><strong>${esc(h)}</strong> ${esc(x)}</li>`).join('');
  const head = ['Ask', 'A good answer', 'A warning sign'];
  const cases = t.cases.map((x) => `<section class="offer" id="${x.id}" aria-labelledby="${x.id}-h"><h2 id="${x.id}-h">${esc(x.h)}</h2><p>${esc(x.who)}</p><h3>Do this first</h3><ul class="plain">${x.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>`).join('');
  const rows = t.ask.map(([a, ...rest]) => `<tr><th scope="row">${esc(a)}</th>${rest.map((c, i) => `<td data-h="${esc(head[i + 1])}">${esc(c)}</td>`).join('')}</tr>`).join('');
  const faq = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Program review</p><h1>${esc(t.title)}</h1><span class="rule" aria-hidden="true"></span>${t.intro.map((p, i) => `<p class="${i ? 'intro-p' : 'lede'}">${esc(p)}</p>`).join('')}<p class="actions">${btn('#fin-ask-h', 'See the six questions', 'primary')}${btn(SAMPLE, 'Read a sample report', 'secondary')}</p></div>
<section class="wrap block" aria-labelledby="fin-ask-h"><h2 id="fin-ask-h" class="td-h">Six questions to ask this week</h2><p>Ask for proof you can look at. A real answer takes minutes to show.</p><table class="brief-table sr-table"><caption class="sr-cap">What to ask, and how to read the answer</caption><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></section>
<div class="wrap offers trio">${cases}</div>
<section class="wrap block" aria-labelledby="fin-look-h"><h2 id="fin-look-h" class="td-h">What I check for you</h2><ul class="points">${points(t.look)}</ul></section>
<section class="wrap block" aria-labelledby="fin-price-h"><h2 id="fin-price-h" class="td-h">$6,500, and a way out on day five</h2><p>You pay $1,500 to start. On day five I tell you by phone what I have found. Then you choose: pay the other $5,000 and get the written report on day ten, or stop and owe nothing more.</p><p class="actions">${book('program-review-finance')}${btn('/program-review/', 'How the review works', 'secondary')}</p></section>
<section class="wrap block" aria-labelledby="fin-why-h"><h2 id="fin-why-h" class="td-h">Why me</h2><ul class="points trio">${points([...t.why, ...REVIEW.why.slice(1)])}</ul><p><a href="/work/agennix-audited-systems/">Read how we ran it at Agennix</a></p></section>
<section class="wrap block faq" aria-labelledby="fin-faq-h"><h2 id="fin-faq-h">Questions people ask</h2>${faq}</section>
<section class="wrap block" aria-labelledby="fin-end-h"><h2 id="fin-end-h" class="td-h">Talk it through first</h2><p>Thirty minutes, free. You tell me what worries you, and I tell you whether a review would help.</p><p class="actions">${book('program-review-finance')}${btn('/contact/?topic=advisory&amp;from=/program-review/finance-system/', 'Send a message', 'secondary')}</p></section>`;
  return {
    path: FINANCE, title: 'Finance or payroll system in trouble? | Mark DeLeap King', description: desc, current: '/advisory/', og: 'og/program-review.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Two-week program review', '/program-review/'], ['Finance and payroll systems', FINANCE]]), {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#page`, url, name: t.title, description: desc, author: { '@id': `${SITE.url}/#person` }, about: { '@id': `${SITE.url}/program-review/#service` },
    }, {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }],
  };
}

// The sample report: an invented company, said so at the top and on every printed page.
const TAG = 'Sample report. Larkfield Supply, its people and its figures are invented.';
export const REPORT = {
  pdf: '/Mark-DeLeap-King-Sample-Program-Review.pdf',
  facts: [['Company', 'Larkfield Supply, a distributor with 40 branches (invented)'], ['Program', 'Replace the order system in every branch and online'], ['Planned launch', 'March 1'], ['What I did', 'Six interviews, ten hours of documents, two days using the system']],
  answer: [
    'The March 1 launch cannot be met. A smaller first release on May 17 can, if three decisions are made this month.',
    'The program is worth finishing. The core works, and the old system has to be replaced either way. What has to stop is the work nobody needs on the first day.',
  ],
  sure: 'I am sure about March. I am fairly sure about May: it depends on the stock data being clean by April 9.',
  stands: [
    ['Overall', 'Amber, on track', 'Red. Four of eleven parts work from start to finish.'],
    ['Taking orders', '90 percent done', 'Works for one branch. Returns and part deliveries have not been started.'],
    ['Stock data', 'On track', 'One record in six fails the import. No one owns the clean-up.'],
    ['Testing', 'Starts in January', 'There is no test system that can hold a normal day of orders.'],
    ['Supplier', 'Delivering to contract', 'True. The contract pays for documents, and the documents have arrived.'],
    ['People', 'Fully staffed', 'Two people understand the old system. One of them leaves in February.'],
  ],
  causes: [
    ['Nobody can decide.', 'Changes go to a group of nine that meets once a month. 23 decisions are waiting. The oldest has waited 71 days.'],
    ['Progress is counted in documents.', 'The weekly report turns green when a design is signed. It never asks whether a branch could use the result.'],
    ['Data was left until last.', 'The plan gives stock data two weeks at the end. At the present speed the clean-up needs nine.'],
  ],
  risks: [
    ['Stock data is not clean by April 9', 'High', 'May launch moves by a month', 'Head of Branches', 'Weekly count from January 11'],
    ['The second expert on the old system leaves', 'High', 'Returns cannot be built correctly', 'Technology Director', 'Written handover by January 29'],
    ['Supplier refuses new payment terms', 'Medium', 'No pressure to deliver working parts', 'Finance Director', 'Meeting by January 15'],
    ['First full day of orders is too much', 'Medium', 'Branches go back to paper', 'Technology Director', 'Full-size test by April 23'],
  ],
  decide: [
    ['Give one person the final word.', 'Name the Head of Branches as owner. Small changes are settled in two days, large ones in a week.'],
    ['Cut the first release.', 'Leave out the loyalty scheme, the phone app and the supplier pages. Together they hold 38 percent of the unfinished work.'],
    ['Pay for working parts.', 'Move the last three supplier payments from documents to parts that a branch has used for a week.'],
  ],
  stop: 'I also looked at stopping. The old system loses its support in November, so stopping now would mean starting again with less time.',
  plan: [
    ['First 30 days', ['Name the owner and clear the 23 waiting decisions', 'Agree the smaller first release', 'Start the stock clean-up with two people from the branches', 'Record how the old system handles returns']],
    ['By day 60', ['Build returns and part deliveries', 'Set up a full-size test system', 'Run one real branch on the new system every Friday']],
    ['By day 90', ['Finish the stock data', 'Pass a full day of orders in the test system', 'Hold the go or no-go meeting, with the reasons to say no written down first']],
  ],
  unknown: [
    ['What I could not check.', "The supplier's own staffing plan. I asked twice and did not get it."],
    ['What would change my mind.', 'If more than one stock record in twenty still fails on March 12, plan for June.'],
  ],
};

export function sampleReportPage() {
  const t = REPORT, url = `${SITE.url}${SAMPLE}`;
  const desc = 'A sample two-week program review by Mark DeLeap King: the short answer, where the program stands, the causes, the risks and a 90 day plan. Invented company.';
  const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('');
  const points = (list) => list.map(([h, x]) => `<li><strong>${esc(h)}</strong> ${esc(x)}</li>`).join('');
  const table = (cap, head, rows) => `<table class="brief-table sr-table"><caption class="sr-cap">${esc(cap)}</caption><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...rest]) => `<tr><th scope="row">${esc(a)}</th>${rest.map((c, i) => `<td data-h="${esc(head[i + 1])}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const sec = (id, h, inner) => `<section class="wrap block sr-sec" aria-labelledby="${id}"><h2 id="${id}" class="td-h">${esc(h)}</h2>${inner}</section>`;
  const tag = `<p class="wrap sr-tag print-only">${esc(TAG)}</p>`;
  const body = `<div class="wrap page-head hero-band sr-head"><p class="eyebrow">Sample report</p><h1>Program review: the order system at Larkfield Supply</h1><span class="rule" aria-hidden="true"></span><p class="lede">This is what you hold on day ten.</p><p class="intro-p"><strong>${esc(TAG)}</strong></p><p class="actions no-print"><a class="btn btn-primary" href="${t.pdf}" download data-cv-click="sample_download" data-cv-place="program-review-sample">Download the PDF</a>${btn('/program-review/', 'How the review works', 'secondary')}</p></div>
<section class="wrap block sr-sec" aria-label="About this review"><dl class="sr-facts">${t.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
${sec('sr-answer', 'The short answer', t.answer.map((p, i) => `<p${i ? '' : ' class="lede"'}>${esc(p)}</p>`).join('') + `<p><strong>How sure I am.</strong> ${esc(t.sure)}</p>`)}
${sec('sr-stands', 'Where the program stands', table('What the reports say, and what I found', ['Area', 'The report says', 'What I found'], t.stands))}
${tag}${sec('sr-causes', 'Why it is late', `<ul class="points">${points(t.causes)}</ul>`)}
${sec('sr-decide', 'Three decisions to make this month', `<ol class="steps">${points(t.decide)}</ol><p>${esc(t.stop)}</p>`)}
${sec('sr-risks', 'What could still go wrong', table('Risks in order, with an owner for each', ['Risk', 'Chance', 'What it would do', 'Owner', 'Next step'], t.risks))}
${tag}${sec('sr-plan', 'The plan', `<div class="offers trio">${t.plan.map(([h, x]) => `<div class="offer"><h3>${esc(h)}</h3><ul class="plain">${li(x)}</ul></div>`).join('')}</div>`)}
${sec('sr-unknown', 'What I still don\'t know', `<ul class="points">${points(t.unknown)}</ul>`)}
<section class="wrap block no-print" aria-labelledby="sr-ask-h"><h2 id="sr-ask-h" class="td-h">Want one of these for your program?</h2><p>The review takes ten working days and costs $6,500, with a way out on day five.</p><p class="actions">${book('program-review-sample')}${btn('/program-review/for-your-boss/', 'One page to forward', 'secondary')}${btn('/program-review/', 'How the review works', 'secondary')}</p></section>`;
  return {
    path: SAMPLE, title: 'Sample program review report | Mark DeLeap King', description: desc, current: '/advisory/', og: 'og/program-review.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Two-week program review', '/program-review/'], ['Sample report', SAMPLE]]), { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#page`, url, name: 'Sample program review report', description: desc, author: { '@id': `${SITE.url}/#person` } }],
  };
}
