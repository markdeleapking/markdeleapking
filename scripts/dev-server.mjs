// Local dev server for the built site, on a VM lane through `verg dev` (never the Mac): serves dist/ the way Apache does
// (directory index, 404.html) and hands the shop's paths to a fleet shop server, like deploy/apache does in production.
//   verg dev start --repo . --cmd 'node build.mjs && node scripts/dev-server.mjs' --env SHOP_DEV=http://127.0.0.1:3261
import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const PORT = Number(process.env.PORT || 4148);
const DIST = join(process.cwd(), 'dist');
const SHOP = new URL(process.env.SHOP_DEV || 'http://127.0.0.1:3253');
const SHOP_PATH = /^\/(?:shop(?:[/?]|$)|merch\/.|api\/merch\/.|_next\/.)/;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.md': 'text/markdown; charset=utf-8', '.vcf': 'text/vcard' };

http.createServer((req, res) => {
  if (SHOP_PATH.test(req.url)) {
    const headers = { ...req.headers, host: req.headers.host, 'x-real-ip': req.socket.remoteAddress, 'x-forwarded-proto': 'http' };
    delete headers.cookie; delete headers['cf-connecting-ip'];
    const up = http.request({ host: SHOP.hostname, port: SHOP.port, method: req.method, path: req.url, headers }, (r) => { res.writeHead(r.statusCode || 502, r.headers); r.pipe(res); });
    up.on('error', () => { res.writeHead(503, { 'content-type': 'text/plain' }); res.end('shop dev server is not running'); });
    return void req.pipe(up);
  }
  let p = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  let f = join(DIST, p);
  if (!f.startsWith(DIST)) { res.writeHead(400); return void res.end(); }
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  const ok = existsSync(f) && statSync(f).isFile();
  if (!ok) f = join(DIST, '404.html');
  res.writeHead(ok ? 200 : 404, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
  createReadStream(f).pipe(res);
}).listen(PORT, '0.0.0.0', () => console.log(`markdeleapking dev on :${PORT}, shop from ${SHOP.origin}`));
