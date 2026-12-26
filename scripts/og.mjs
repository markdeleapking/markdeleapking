// Renders the 1200x630 Open Graph images into src/assets/og (committed; the build only copies them).
// Run: nice node scripts/og.mjs [name ...]   (uses Playwright from the shared Projects/node_modules; names limit the run, e.g. essay-first-90-days)
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { STUDIES } from '../src/work.mjs';
import { ESSAYS } from '../src/writing.mjs';
import { GUIDES } from '../src/guides.mjs';
import { TOPICS } from '../src/links.mjs';
const require = createRequire(process.env.MDK_PW_DIR ? process.env.MDK_PW_DIR.replace(/\/?$/, '/') : '/Users/meehirr/Projects/node_modules/');
const { chromium } = require('playwright');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(ROOT, 'src/assets/og');
mkdirSync(out, { recursive: true });
// Off macOS there is no San Francisco font: point MDK_OG_FONT at an Inter variable woff2 to keep the same look.
const face = process.env.MDK_OG_FONT ? `@font-face{font-family:CardSans;font-weight:100 900;src:url(data:font/woff2;base64,${readFileSync(process.env.MDK_OG_FONT).toString('base64')})}\n` : '';
const card = (kicker, title, sub, size = 104) => `<!doctype html><meta charset=utf-8><style>
${face}*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:radial-gradient(900px 420px at 15% 10%,rgba(109,92,246,.38),transparent 70%),radial-gradient(800px 400px at 95% 90%,rgba(34,166,223,.3),transparent 70%),#0a0b10;color:#f3f4f9;font:32px/1.35 CardSans,ui-sans-serif,system-ui,-apple-system,Arial,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:72px 84px}
.k{font:26px ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:#aaa1ff}
h1{font:800 ${size}px/1.0 CardSans,ui-sans-serif,system-ui,-apple-system,Arial,sans-serif;margin:22px 0 0;letter-spacing:-.05em}
.r{height:10px;width:260px;border-radius:10px;background:linear-gradient(90deg,#6d5cf6,#a855f7,#22a6df);margin-top:28px}
p{margin:0;color:#c9ccdc;max-width:980px}.f{font:26px ui-monospace,Menlo,monospace;color:#a7acc0}</style>
<div><div class=k>${kicker}</div><h1>${title}</h1><div class=r></div></div><p>${sub}</p><div class=f>markdeleapking.com</div>`;
const jobs = [
  ['home', card('Executive and advisor', 'Mark DeLeap King', 'More than 30 years across business, product, technology, programs, process, security and AI. Board and advisory. Previously Google and GE Digital.')],
  ['roles', card('For recruiters and hiring managers', 'Roles I fit', 'CTO, CIO, security, AI, product, platform and board seats. Mark DeLeap King, executive and advisor.', 120)],
  ['generic', card('Case study', 'Mark DeLeap King', 'How I design, build and run production platforms, and lead the engineering behind them.')],
  ['range', card('Range', 'Every discipline, with proof', 'Executive leadership, product, programs, IT, security, AI, SRE, budgets and capital, and more. Mark DeLeap King.', 92)],
  ['resume', card('Resume', 'Mark DeLeap King', 'Executive across business, product, technology, programs, security and AI. Previously Google and GE Digital.')],
  ['about', card('About', 'Mark DeLeap King', 'More than 30 years leading technology. Executive and advisor, previously Google and GE Digital.')],
  ['work', card('Case studies', 'Products I designed, built and run', 'The Verg platform, ERPSav, Coprsetr, OneLifeVibe, DoneVibes and how I run engineering with AI agents.', 84)],
  ['contact', card('Contact', 'Send me a message', 'Executive roles, advisory work, board conversations or an introduction. Mark DeLeap King, executive and advisor.', 96)],
  ['experience', card('Experience', 'Every role, in depth', 'The context, the mandate, what I did and what it taught me. Mark DeLeap King, executive and advisor, previously Google and GE Digital.', 96)],
  ['leadership', card('Operating manual', 'How I lead', 'The principles I hold to in every product and team. Mark DeLeap King, executive and advisor.', 120)],
  ['writing', card('Writing', 'Essays on leading technology', 'Products, programs, security and AI, written from the work. Mark DeLeap King.', 96)],
  ['board-readiness', card('For directors', 'Board Readiness Score', 'How ready is your board for AI and security questions? Twelve statements, two minutes. Mark DeLeap King.', 92)],
  ['advisory', card('Advisory', 'Working with me', 'Executive roles, advisory and board work. Mark DeLeap King, executive and advisor, previously Google and GE Digital.', 112)],
  ['board-workshop', card('For boards', 'Board workshop on AI and security', 'Ninety minutes with your directors and a written board pack. $6,500, fixed. Mark DeLeap King.', 92)],
  ['program-review', card('Advisory', 'Two-week technology program review', 'For a program that is late or in doubt: where it stands, what is wrong and what to do first. Mark DeLeap King.', 92)],
  ['teardown', card('Advisory', 'Ten Minute Teardown', 'A board deck, a security plan or an AI policy, reviewed on video by Mark DeLeap King, with written notes. $149.', 100)],
  ['book', card('Book, 2025', 'Perceptions &amp; Realities', 'A practical book on how the beliefs we carry shape what we see. By Mark DeLeap King.', 96)],
  ['brief', card('Executive brief', 'One page, for boards and search firms', 'Profile, scope of leadership, board skills matrix and credentials. Mark DeLeap King, executive and advisor.', 84)],
  ['interview', card('Interview', "Questions I'm often asked", 'How I lead, my first 90 days, AI, budgets, security and programs. Mark DeLeap King, executive and advisor.', 92)],
  ['reference', card('Reference sheet', 'One page, printable', 'Positioning, contact, every role with dates, six results and credentials. Mark DeLeap King.', 96)],
  ['speaking', card('Speaking', 'Speaking and briefings', 'Talks for boards, leadership teams and engineering groups on leading AI agents, technology risk and AI spend. Mark DeLeap King.', 100)],
  ['now', card('Now', "What I'm doing now", 'Mark DeLeap King, executive and advisor, previously Google and GE Digital.', 100)],
];
const clip = (t, n) => { const first = t.match(/^.*?[.!?](?=\s|$)/)?.[0] || t; if (first.length <= n) return first; const cut = t.slice(0, n); return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:]+$/, '') + '…'; };
const sizeFor = (t) => (t.length <= 28 ? 96 : t.length <= 44 ? 80 : t.length <= 64 ? 68 : 58);
jobs.push(['topics', card('Topics', 'Browse by subject', 'AI agents, security, reliability, governance and technology leadership. Mark DeLeap King.', 96)]);
for (const t of TOPICS) jobs.push([`topic-${t.slug}`, card('Topic', t.title.replace(/&/g, '&amp;'), ('Mark DeLeap King. ' + clip(t.intro, 150)).replace(/&/g, '&amp;'), sizeFor(t.title))]);
jobs.push(['guides', card('Guides', 'Guides from the work', 'Private networks for small fleets, AI spend, safe deploys and AI agents. Mark DeLeap King.', 96)]);
jobs.push(['faq', card('FAQ', 'Frequently asked questions', 'Roles, location, experience, what he built and how to reach him. Mark DeLeap King, executive and advisor.', 96)]);
for (const g of GUIDES) jobs.push([`guide-${g.slug}`, card(g.tag.replace(/&/g, '&amp;'), g.title.replace(/&/g, '&amp;'), ('Mark DeLeap King. ' + clip(g.summary, 170)).replace(/&/g, '&amp;'), sizeFor(g.title))]);
for (const e of ESSAYS) jobs.push([`essay-${e.slug}`, card(e.tag.replace(/&/g, '&amp;'), e.title.replace(/&/g, '&amp;'), ('Mark DeLeap King. ' + clip(e.summary, 170)).replace(/&/g, '&amp;'), sizeFor(e.title))]);
for (const st of STUDIES) jobs.push([`case-${st.slug}`, card(st.tag, st.title.replace(/&/g, '&amp;'), 'Mark DeLeap King. ' + clip(st.kicker, 150).replace(/&/g, '&amp;'), 68)]);
const browser = await chromium.launch({ channel: process.env.MDK_PW_CHANNEL || 'chromium' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const only = process.argv.slice(2);
for (const [name, html] of jobs) {
  if (only.length && !only.includes(name)) continue;
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.screenshot({ path: join(out, `${name}.png`) });
  console.log('wrote', name);
}
await browser.close();
