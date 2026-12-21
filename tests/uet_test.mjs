// Microsoft Advertising UET (tag 187306722) rides in gt.js beside the Google tag, and every CSP lets bat.js run.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url).pathname;
const src = readFileSync(ROOT + 'src/assets/js/gt.js', 'utf8');

function run(zone) {
  const added = [];
  const inserted = [];
  const win = { addEventListener: () => {}, removeEventListener: () => {}, requestIdleCallback: (f) => { f(); return 1; }, cancelIdleCallback: () => {} };
  win.window = win;
  const doc = { readyState: 'complete', getElementById: () => null, createElement: () => ({}), head: { appendChild: (s) => added.push(s) }, getElementsByTagName: () => [{ parentNode: { insertBefore: (n) => inserted.push(n) } }] };
  const Intl = { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: zone }) }) };
  vm.runInNewContext(src, { window: win, document: doc, Date, Object, Intl, setTimeout, clearTimeout });
  return { uetq: JSON.parse(JSON.stringify(win.uetq)), added, inserted };
}

test('gt.js loads the Google container and UET tag 187306722', () => {
  assert.ok(src.includes('ti:"187306722"'));
  const r = run('America/New_York');
  assert.equal(r.added[0].src, 'https://www.googletagmanager.com/gtm.js?id=GTM-WWLSC4TW');
  assert.equal(r.inserted.length, 1);
  assert.equal(r.inserted[0].src, 'https://bat.bing.net/bat.js?ti=187306722');
});

test('UET ad_storage default mirrors Google: denied on EEA, UK and Swiss clocks', () => {
  assert.deepEqual(run('America/New_York').uetq.slice(0, 3), ['consent', 'default', { ad_storage: 'granted' }]);
  for (const z of ['Europe/Paris', 'Europe/London', 'Europe/Zurich']) assert.deepEqual(run(z).uetq.slice(0, 3), ['consent', 'default', { ad_storage: 'denied' }], z);
});

test('every CSP lets bat.js load and send', () => {
  const conf = readFileSync(ROOT + 'deploy/apache/markdeleapking.conf', 'utf8');
  const csps = [...conf.matchAll(/Header always set Content-Security-Policy "([^"]+)"/g)].map((m) => m[1]);
  assert.ok(csps.length >= 3);
  for (const csp of csps) {
    const dir = (n) => (csp.split(';').map((s) => s.trim()).find((s) => s.startsWith(n + ' ')) ?? '').split(' ');
    for (const h of ['https://bat.bing.com', 'https://bat.bing.net']) assert.ok(dir('script-src').includes(h), h);
    for (const n of ['connect-src', 'img-src']) for (const h of ['https://bat.bing.com', 'https://bat.bing.net']) assert.ok(dir(n).includes(h), n + ' ' + h);
  }
});
