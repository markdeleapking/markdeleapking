// Renders the 1200x630 Open Graph images into src/assets/og (committed; the build only copies them).
// Run: nice node scripts/og.mjs   (uses Playwright from the shared Projects/node_modules)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const require = createRequire('/Users/meehirr/Projects/node_modules/');
const { chromium } = require('playwright');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(ROOT, 'src/assets/og');
mkdirSync(out, { recursive: true });
const card = (kicker, title, sub) => `<!doctype html><meta charset=utf-8><style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#101416;color:#ebe8e1;font:32px/1.35 system-ui,-apple-system,Arial,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:72px 84px;border-left:18px solid #7fd0c8}
.k{font-size:26px;letter-spacing:.12em;text-transform:uppercase;color:#7fd0c8}
h1{font:600 84px/1.05 Charter,"Iowan Old Style",Georgia,serif;margin:18px 0 0;letter-spacing:-.02em}
p{margin:0;color:#c9cdcf;max-width:960px}.f{font-size:26px;color:#a7adb1}</style>
<div><div class=k>${kicker}</div><h1>${title}</h1></div><p>${sub}</p><div class=f>markdeleapking.com</div>`;
const jobs = [
  ['home', card('Engineering leader', 'Mark DeLeap King', 'Platform, reliability, security and AI. Founder of CloudVerg. Previously Google and GE Digital.')],
  ['generic', card('Case study', 'Mark DeLeap King', 'How I design, build and run production platforms, and lead the engineering behind them.')],
];
const browser = await chromium.launch({ channel: 'chromium' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, html] of jobs) {
  await page.setContent(html);
  await page.screenshot({ path: join(out, `${name}.png`) });
  console.log('wrote', name);
}
await browser.close();
