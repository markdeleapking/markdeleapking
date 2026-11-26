// Review aid: screenshots of home, one case study and the resume at several widths, light and dark, into .shots/.
// Also reports horizontal overflow. One page at a time. Run after the build.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname } from 'node:path';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const { chromium } = createRequire('/Users/meehirr/Projects/node_modules/')('playwright');
const types = { '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer((req, res) => {
  let f = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: 'chromium' });
const jobs = process.env.ONLY === 'contact' ? [['contact', '/contact/', [[320, 'dark'], [375, 'dark'], [1280, 'dark'], [1280, 'light']]]] : process.env.ONLY ? [['range', '/range/', [[1280, 'dark']]]] : [
  ['home', '/', [[320, 'dark'], [375, 'dark'], [375, 'light'], [1280, 'dark'], [1280, 'light']]],
  ['range', '/range/', [[1280, 'dark']]],
  ['case', '/work/verg-console/', [[1280, 'dark']]],
  ['case-img', '/work/onelifevibe-platform/', [[375, 'dark']]],
  ['resume', '/resume/', [[1280, 'dark']]],
];
try {
  for (const [name, path, variants] of jobs) for (const [w, scheme] of variants) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    // Scroll through so lazy images load before the full-page capture.
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(500);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await page.screenshot({ path: join(ROOT, '.shots', `${name}-${w}-${scheme}.png`), fullPage: true });
    console.log(`${name} ${w} ${scheme} overflow=${over}`);
    await ctx.close();
  }
} finally { await browser.close(); server.close(); }
