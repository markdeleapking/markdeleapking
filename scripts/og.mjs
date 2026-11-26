// Renders the 1200x630 Open Graph images into src/assets/og (committed; the build only copies them).
// Run: nice node scripts/og.mjs   (uses Playwright from the shared Projects/node_modules)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { STUDIES } from '../src/work.mjs';
const require = createRequire('/Users/meehirr/Projects/node_modules/');
const { chromium } = require('playwright');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(ROOT, 'src/assets/og');
mkdirSync(out, { recursive: true });
const card = (kicker, title, sub, size = 104) => `<!doctype html><meta charset=utf-8><style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:radial-gradient(900px 420px at 15% 10%,rgba(109,92,246,.38),transparent 70%),radial-gradient(800px 400px at 95% 90%,rgba(34,166,223,.3),transparent 70%),#0a0b10;color:#f3f4f9;font:32px/1.35 ui-sans-serif,system-ui,-apple-system,Arial,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:72px 84px}
.k{font:26px ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:#aaa1ff}
h1{font:800 ${size}px/1.0 ui-sans-serif,system-ui,-apple-system,Arial,sans-serif;margin:22px 0 0;letter-spacing:-.05em}
.r{height:10px;width:260px;border-radius:10px;background:linear-gradient(90deg,#6d5cf6,#a855f7,#22a6df);margin-top:28px}
p{margin:0;color:#c9ccdc;max-width:980px}.f{font:26px ui-monospace,Menlo,monospace;color:#a7acc0}</style>
<div><div class=k>${kicker}</div><h1>${title}</h1><div class=r></div></div><p>${sub}</p><div class=f>markdeleapking.com</div>`;
const jobs = [
  ['home', card('Technology executive', 'Mark DeLeap King', 'More than 20 years across product, programs, engineering, IT, security, AI and operations. Founder, advisor, ex-Google, ex-GE Digital.')],
  ['generic', card('Case study', 'Mark DeLeap King', 'How I design, build and run production platforms, and lead the engineering behind them.')],
  ['range', card('Range', 'Every discipline, with proof', 'Executive leadership, product, programs, IT, security, AI, SRE, budgets and capital, and more. Mark DeLeap King.', 92)],
  ['resume', card('Resume', 'Mark DeLeap King', 'Technology executive across product, programs, engineering, IT, security and AI. GE Digital, Google, Founder of CloudVerg.')],
  ['about', card('About', 'Mark DeLeap King', 'More than 20 years leading technology end to end. Executive and advisor, founder of CloudVerg, previously Google and GE Digital.')],
  ['work', card('Case studies', 'Products I designed, built and run', 'The Verg platform, ERPSav, Coprsetr, OneLifeVibe, PersonalAgent and how I run engineering with AI agents.', 84)],
  ['contact', card('Contact', 'Send me a message', 'Recruiters and hiring leaders welcome. Mark DeLeap King, technology executive across product, programs, IT, security and AI.', 96)],
];
for (const st of STUDIES) jobs.push([`case-${st.slug}`, card(st.tag, st.title.replace(/&/g, '&amp;'), 'Mark DeLeap King. ' + st.kicker.slice(0, 150).replace(/&/g, '&amp;'), 68)]);
const browser = await chromium.launch({ channel: 'chromium' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, html] of jobs) {
  await page.setContent(html);
  await page.screenshot({ path: join(out, `${name}.png`) });
  console.log('wrote', name);
}
await browser.close();
