// Board Readiness Score: 12 questions in four areas, scored in the browser by assets/js/readiness.js.
import { esc } from './util.mjs';
import { btn } from './ui.mjs';
import { SITE } from './site.mjs';
import { breadcrumbLd } from './layout.mjs';

export const AREAS = [
  { id: 'oversight', title: 'Oversight', action: 'Name the one committee that owns AI and security, and give it a standing slot on the board calendar.', questions: [
    'One board committee has AI and security written into its charter.',
    'The board has agreed how much cyber and AI risk the company will accept.',
    'At least one director can challenge management on technology in their own words.'] },
  { id: 'reporting', title: 'Risk reporting', action: 'Ask management for one page a quarter: the top risks, who owns each one and what changed.', questions: [
    'The board sees cyber and AI risk at least every quarter.',
    'Reports put the business effect first: money, customers, downtime.',
    'Each top risk has a named owner and a date.'] },
  { id: 'incident', title: 'Incident readiness', action: 'Run a two hour exercise with directors on a ransomware or data leak story, and write down who decides what.', questions: [
    'There is a written plan that says when the board is told about an incident.',
    'Directors have rehearsed an incident in the past year.',
    'We know who decides on disclosure, ransom demands and outside help.'] },
  { id: 'ai', title: 'AI use', action: 'Ask for a list of where AI is used today, what data it touches and who signs off new uses.', questions: [
    'Management keeps a current list of where AI is used in the company.',
    'Staff have clear rules on what data may go into AI tools.',
    'AI that affects customers or staff is reviewed before launch and afterwards.'] },
];
const CHOICES = [['2', 'Yes'], ['1', 'Partly'], ['0', 'No or not sure']];
const PATH = '/board-readiness/';

export function readinessPage() {
  let n = 0;
  const groups = AREAS.map((a) => `<section class="q-area" data-area="${a.id}" data-title="${esc(a.title)}" aria-labelledby="q-${a.id}"><h2 id="q-${a.id}">${a.title}</h2>${a.questions.map((q) => {
    n += 1;
    return `<fieldset class="q"><legend>${esc(q)}</legend><div class="q-row">${CHOICES.map(([v, t]) => `<label class="q-opt"><input type="radio" name="q${n}" value="${v}" required> <span>${t}</span></label>`).join('')}</div></fieldset>`;
  }).join('')}</section>`).join('\n');
  const results = AREAS.map((a) => `<li data-result="${a.id}"><h3>${a.title} <span class="q-pts"></span></h3><meter min="0" max="100" low="50" high="75" optimum="100" value="0" aria-label="${esc(a.title)} score"></meter><p>${esc(a.action)}</p></li>`).join('');
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">For directors and executives</p><h1>Board Readiness Score</h1><span class="rule" aria-hidden="true"></span><p class="lede">How ready is your board for AI and security questions? Answer twelve statements in about two minutes and see where to start.</p></div>
<div class="wrap block quiz">
<noscript><p>This check needs JavaScript to add up your score.</p></noscript>
<form id="readiness" class="quiz-form">
${groups}
<p class="actions"><button class="btn btn-primary" type="submit">Show my score</button></p>
<p class="muted">Your answers stay in your browser.</p>
</form>
<section id="q-result" class="q-result" aria-labelledby="q-result-h" hidden>
<h2 id="q-result-h" tabindex="-1">Your score: <span id="q-total"></span> out of 100</h2>
<p class="lede" id="q-band"></p>
<p id="q-pack">Taking this to the board? The <a href="/shop/brief-pack">Board Brief Pack on AI and security</a> is a $49 PDF with a briefing, a risk register and questions for management.</p>
<ul class="q-areas">${results}</ul>
<canvas id="q-card" width="1200" height="627" role="img" aria-label="Your score card"></canvas>
<p class="actions"><button class="btn btn-primary" type="button" id="q-save">Save score card</button>${btn(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE.url + PATH)}`, 'Share on LinkedIn<span class="sr"> (opens in a new tab)</span>', 'secondary', ' target="_blank" rel="noopener"')}<button class="btn btn-secondary" type="button" id="q-again">Start again</button></p>
<div class="cta"><p class="mono-l">Want a second view?</p><p>Tell me where the score was low and what the board has to decide. I reply within two working days.</p><p class="actions">${btn(`/contact/?topic=advisory&amp;from=${PATH}`, 'Send an advisory enquiry')}${btn('/board-workshop/', 'See the board workshop', 'secondary')}</p></div>
</section>
</div>`;
  return {
    path: PATH, title: 'Board Readiness Score: AI and security | Mark DeLeap King', description: 'A two minute check for directors and executives: how ready is your board for AI and security questions? A score in four areas, with a next step for each.',
    og: 'og/board-readiness.png', script: 'readiness.js', body, ld: [breadcrumbLd([['Home', '/'], ['Board Readiness Score', PATH]])],
  };
}
