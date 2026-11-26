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
const pages = [['home', '/'], ['case', '/work/verg-console/'], ['case-img', '/work/onelifevibe-platform/'], ['resume', '/resume/']];
try {
  for (const [w, h] of [[320, 700], [375, 800], [768, 900], [1280, 900]]) for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme });
    const page = await ctx.newPage();
    for (const [name, path] of pages) {
      if ((w === 320 || w === 768) && name !== 'home' && name !== 'case-img') continue;
      await page.goto(base + path, { waitUntil: 'load' });
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      await page.screenshot({ path: join(ROOT, '.shots', `${name}-${w}-${scheme}.png`), fullPage: true });
      console.log(`${name} ${w} ${scheme} overflow=${over}`);
    }
    await ctx.close();
  }
} finally { await browser.close(); server.close(); }
