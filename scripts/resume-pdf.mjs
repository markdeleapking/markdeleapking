// Prints /resume/ (2 pages), /brief/ (1 page) and /reference/ (1 page) and the sample program review (3 pages) to dist/ as PDFs (US Letter, selectable text, single column).
// Run after the build: nice node build.mjs && nice node scripts/resume-pdf.mjs
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { copyFileSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname } from 'node:path';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const require = createRequire(process.env.MDK_PW_DIR ? process.env.MDK_PW_DIR.replace(/\/?$/, '/') : existsSync('/Users/meehirr/Projects/node_modules/playwright') ? '/Users/meehirr/Projects/node_modules/' : join(ROOT, 'node_modules/'));
const { chromium } = require('playwright');
import { SITE } from '../src/site.mjs';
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
// Long launch timeout: on a busy Mac the headless browser can take minutes to start.
const browser = await chromium.launch({ channel: process.env.MDK_PW_CHANNEL || 'chromium', timeout: 600000 });
// Each print job: the page, the PDF name and the exact number of pages it must have.
const JOBS = [
  { path: '/resume/', file: 'Mark-DeLeap-King-Resume.pdf', pages: 2 },
  { path: '/brief/', file: 'Mark-DeLeap-King-Executive-Brief.pdf', pages: 1 },
  { path: '/reference/', file: 'Mark-DeLeap-King-Reference-Sheet.pdf', pages: 1, old: 'Mark-King-Reference-Sheet.pdf' },
  { path: '/program-review/sample-report/', file: 'Mark-DeLeap-King-Sample-Program-Review.pdf', pages: 3 },
];
try {
  const page = await browser.newPage();
  for (const job of JOBS) {
    await page.goto(`http://127.0.0.1:${port}${job.path}`, { waitUntil: 'load' });
    await page.emulateMedia({ media: 'print' });
    // The address and the phone number are on the resume PDF only; the brief and the reference sheet point at the contact form. None of it is in the HTML of the web page.
    await page.evaluate(({ mail, phone }) => {
      for (const el of document.querySelectorAll('[data-pdf]')) el.innerHTML = el.dataset.pdf.replace('{mail}', `<a href="mailto:${mail}">${mail}</a>`).replace('{phone}', phone).replace('{contact}', '<a href="https://markdeleapking.com/contact/">markdeleapking.com/contact</a>');
    }, { mail: SITE.pdfEmail, phone: SITE.phone });
    const out = join(DIST, job.file);
    await page.pdf({
      path: out, format: 'Letter', printBackground: false, preferCSSPageSize: true, displayHeaderFooter: false,
      tagged: true, outline: false,
    });
    if (job.old) copyFileSync(out, join(DIST, job.old)); // links shared before 2026-12-27 keep opening
    // Optional review aid: SHOT_DIR=.shots also writes page 2 of the resume alone so it can be rendered to an image.
    if (process.env.SHOT_DIR && job.path === '/resume/') await page.pdf({ path: join(process.env.SHOT_DIR, 'pdf-p2.pdf'), format: 'Letter', preferCSSPageSize: true, pageRanges: '2' });
    const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`wrote ${out} (${statSync(out).size} bytes, ${pages} pages)`);
    if (pages !== job.pages) { console.error(`${job.file}: expected ${job.pages} page${job.pages > 1 ? 's' : ''}, got ${pages}`); process.exitCode = 1; }
  }
} finally {
  await browser.close();
  server.close();
}
