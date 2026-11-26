// Review aid: screenshot individual home sections at a width and scheme into /private/tmp (argv: width scheme outdir).
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname } from 'node:path';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'); const DIST = join(ROOT, 'dist');
const { chromium } = createRequire('/Users/meehirr/Projects/node_modules/')('playwright');
const types = { '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer((req, res) => { let f = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' }); res.end(readFileSync(f)); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const [w, scheme, out] = [Number(process.argv[2]), process.argv[3], process.argv[4]];
const b = await chromium.launch({ channel: 'chromium' });
const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme }); const p = await ctx.newPage();
await p.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load' }); await p.waitForTimeout(1500);
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 300)); } window.scrollTo(0, 0); }); await p.waitForTimeout(2000);
for (const sel of ['.site-head', '.hero', '.glance', '#tier-1', '#products', '#range', '.duo', '.strip', '#experience', '#contact']) { await p.locator(sel).first().screenshot({ path: `${out}/${sel.replace(/\W/g, '')}-${w}-${scheme}.png` }); }
await b.close(); server.close();
