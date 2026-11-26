// Renders the PNG app icons from the favicon design (run when the mark changes): node scripts/icons.mjs
// Writes src/assets/icons/icon-{180,192,512}.png and icon-maskable-512.png (extra safe padding for Android masks).
import { chromium } from '/Users/meehirr/Projects/node_modules/playwright/index.mjs';
import { fileURLToPath } from 'node:url';
const out = fileURLToPath(new URL('../src/assets/icons/', import.meta.url));
const mark = (size, pad) => `<!doctype html><html><body style="margin:0;background:transparent"><div style="width:${size}px;height:${size}px;display:grid;place-items:center;background:${pad ? 'linear-gradient(135deg,#6d5cf6,#a855f7 55%,#22a6df)' : 'transparent'}">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${pad ? Math.round(size * 0.8) : size}" height="${pad ? Math.round(size * 0.8) : size}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d5cf6"/><stop offset=".55" stop-color="#a855f7"/><stop offset="1" stop-color="#22a6df"/></linearGradient></defs><rect width="64" height="64" rx="${pad ? 0 : 14}" fill="url(#g)"/><text x="32" y="43" text-anchor="middle" font-family="system-ui,Helvetica,Arial,sans-serif" font-size="30" font-weight="800" fill="#fff">MK</text></svg></div></body></html>`;
const b = await chromium.launch({ channel: 'chromium' });
const p = await b.newPage();
for (const [name, size, pad] of [['icon-180.png', 180, true], ['icon-192.png', 192, false], ['icon-512.png', 512, false], ['icon-maskable-512.png', 512, true]]) {
  await p.setViewportSize({ width: size, height: size });
  await p.setContent(mark(size, pad));
  await p.screenshot({ path: out + name, omitBackground: !pad, clip: { x: 0, y: 0, width: size, height: size } });
}
await b.close();
console.log('icons written to', out);
