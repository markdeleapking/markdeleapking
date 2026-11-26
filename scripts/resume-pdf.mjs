// Prints /resume/ to dist/Mark-DeLeap-King-Resume.pdf (US Letter, selectable text, single column).
// Run after the build: nice node build.mjs && nice node scripts/resume-pdf.mjs
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname } from 'node:path';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const require = createRequire(existsSync('/Users/meehirr/Projects/node_modules/playwright') ? '/Users/meehirr/Projects/node_modules/' : join(ROOT, 'node_modules/'));
const { chromium } = require('playwright');
const types = { '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png' };

// A throwaway local server on loopback, so root-relative URLs resolve exactly as on the real site.
const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = join(DIST, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIST) || !existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const browser = await chromium.launch({ channel: 'chromium' });
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/resume/`, { waitUntil: 'load' });
  await page.emulateMedia({ media: 'print' });
  const out = join(DIST, 'Mark-DeLeap-King-Resume.pdf');
  await page.pdf({
    path: out, format: 'Letter', printBackground: false, preferCSSPageSize: true, displayHeaderFooter: false,
    tagged: true, outline: false,
  });
  // Optional review aid: SHOT_DIR=.shots also writes page 2 alone so it can be rendered to an image.
  if (process.env.SHOT_DIR) await page.pdf({ path: join(process.env.SHOT_DIR, 'pdf-p2.pdf'), format: 'Letter', preferCSSPageSize: true, pageRanges: '2' });
  const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`wrote ${out} (${statSync(out).size} bytes, ${pages} pages)`);
  if (pages !== 2) { console.error(`expected 2 pages, got ${pages}`); process.exitCode = 1; }
} finally {
  await browser.close();
  server.close();
}
