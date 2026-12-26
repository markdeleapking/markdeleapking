// GA4 conversion events through gt.js (window.cvq): held in sessionStorage until the Google tag container has loaded,
// sent once it is up, once per key where a key is given, and fired from every real success path (the contact form:
// api/contact.php answers 303 to /contact/sent/, whose marker sends generate_lead on arrival from the form).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url).pathname;
const read = (f) => readFileSync(ROOT + f, 'utf8');
const src = read('src/assets/js/gt.js');

function storage(broken) {
  const m = new Map();
  if (broken) return { getItem: () => { throw new Error('off'); }, setItem: () => { throw new Error('off'); }, removeItem: () => {} };
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), map: m };
}

// One page load: gt.js runs with stubbed window, document and storage. Nothing starts the container until page.start().
function page({ cvq, marks = [], referrer = '', nav = 'navigate', session = storage(), local = storage() } = {}) {
  const listeners = {};
  const added = [];
  const win = {
    addEventListener: (e, f) => { listeners[e] = f; }, removeEventListener: () => {},
    requestIdleCallback: () => 1, cancelIdleCallback: () => {},
    sessionStorage: session, localStorage: local,
    location: { origin: 'https://markdeleapking.com' },
    performance: { getEntriesByType: () => [{ type: nav }] },
  };
  if (cvq) win.cvq = cvq;
  win.window = win;
  const el = (a) => ({ getAttribute: (k) => (k in a ? a[k] : null) });
  const doc = {
    readyState: 'loading', referrer, getElementById: () => null, createElement: () => ({}),
    head: { appendChild: (s) => added.push(s) }, getElementsByTagName: () => [{ parentNode: { insertBefore: () => {} } }],
    querySelectorAll: () => marks.map(el), addEventListener: (e, f) => { listeners['doc:' + e] = f; },
  };
  vm.runInNewContext(src, { window: win, document: doc, Date, Object, JSON, Array, String, setTimeout: () => 1, clearTimeout });
  // Copied out of the vm realm, so deepEqual compares plain values.
  const events = () => JSON.parse(JSON.stringify(Array.from(win.dataLayer).filter((a) => a[0] === 'event').map((a) => [a[1], a[2]])));
  return {
    win, session, local, events,
    start: () => listeners.pointerdown(),
    loaded: () => added[0].onload(),
    click: (attrs) => listeners['doc:click']({ target: { closest: () => (attrs ? el(attrs) : null) } }),
    held: () => JSON.parse(session.getItem('gt_pending') || '[]'),
  };
}

test('an event before the container loads waits in sessionStorage, then goes out after the consent defaults', () => {
  const p = page({ cvq: [['sign_up', { method: 'email' }]] });
  p.win.cvq.push(['generate_lead', { method: 'contact' }]);
  assert.deepEqual(p.events(), [], 'nothing reaches the dataLayer before the container is up');
  assert.deepEqual(p.held(), [['sign_up', { method: 'email' }], ['generate_lead', { method: 'contact' }]]);
  p.start();
  p.win.cvTrack('purchase', { transaction_id: 'cs_1', value: 49, currency: 'USD' });
  assert.deepEqual(p.events(), [], 'started is not loaded: still held');
  p.loaded();
  assert.deepEqual(p.events().map((e) => e[0]), ['sign_up', 'generate_lead', 'purchase']);
  assert.equal(p.session.getItem('gt_pending'), null, 'the queue is emptied');
  const dl = p.win.dataLayer;
  const firstEvent = dl.findIndex((a) => a[0] === 'event');
  assert.equal(dl[0][0], 'consent');
  assert.equal(dl[1][0], 'consent');
  assert.ok(dl.findIndex((a) => a.event === 'gtm.js') < firstEvent, 'events follow the consent defaults and gtm.js');
});

test('a click on a marked link is counted, any other click is not', () => {
  const p = page();
  p.start();
  p.loaded();
  p.click(null);
  p.click({ 'data-cv-click': 'book_call_click', 'data-cv-place': 'program-review' });
  assert.deepEqual(p.events(), [['book_call_click', { place: 'program-review', page: '' }]]);
});

test('once the container is up an event is sent at once', () => {
  const p = page();
  p.start();
  p.loaded();
  p.win.cvq.push(['generate_lead', { method: 'a11y_report' }]);
  assert.deepEqual(p.events(), [['generate_lead', { method: 'a11y_report' }]]);
  assert.deepEqual(p.held(), []);
});

test('an event held on a page that redirected goes out when the next page loads the container', () => {
  const session = storage();
  const first = page({ session });
  first.win.cvq.push(['sign_up', { method: 'email' }]);
  const next = page({ session });
  assert.deepEqual(next.events(), []);
  next.start();
  next.loaded();
  assert.deepEqual(next.events(), [['sign_up', { method: 'email' }]]);
});

test('a once key sends the event once per browser, across reloads', () => {
  const local = storage();
  const buy = ['purchase', { transaction_id: 'cs_live_abc', value: 1490, currency: 'USD' }, 'cs_live_abc'];
  const p = page({ local });
  p.start();
  p.loaded();
  p.win.cvq.push(buy);
  p.win.cvq.push(buy);
  const again = page({ local });
  again.start();
  again.loaded();
  again.win.cvq.push(buy);
  assert.equal(p.events().length + again.events().length, 1);
  assert.equal(local.getItem('gt_sent:cs_live_abc'), '1');
});

test('without storage the event still reaches the dataLayer', () => {
  const p = page({ session: storage(true), local: storage(true) });
  p.win.cvq.push(['purchase', { transaction_id: 'x1', value: 5, currency: 'USD' }, 'x1']);
  assert.deepEqual(p.events().map((e) => e[0]), ['purchase']);
});

test('server-rendered markers: a once key always counts, otherwise only on arrival from this site', () => {
  const lead = { 'data-cv-event': 'generate_lead', 'data-cv-params': '{"method":"contact"}' };
  const fire = (opts) => { const p = page(opts); p.start(); p.loaded(); return p.events(); };
  assert.deepEqual(fire({ marks: [lead], referrer: 'https://markdeleapking.com/contact/' }), [['generate_lead', { method: 'contact' }]]);
  assert.deepEqual(fire({ marks: [lead], referrer: 'https://markdeleapking.com/contact/', nav: 'reload' }), [], 'a reload does not count');
  assert.deepEqual(fire({ marks: [lead], referrer: 'https://markdeleapking.com/contact/', nav: 'back_forward' }), [], 'Back does not count');
  assert.deepEqual(fire({ marks: [lead], referrer: 'https://www.google.com/' }), [], 'a visit from a link does not count');
  assert.deepEqual(fire({ marks: [lead] }), [], 'a typed address does not count');
  const paid = { 'data-cv-event': 'purchase', 'data-cv-params': '{"transaction_id":"cs_live_r","value":49,"currency":"USD"}', 'data-cv-once': 'cs_live_r' };
  assert.deepEqual(fire({ marks: [paid], referrer: 'https://checkout.stripe.com/' }), [['purchase', { transaction_id: 'cs_live_r', value: 49, currency: 'USD' }]]);
});

test('the contact form success page sends generate_lead, and only it', () => {
  const pages = read('src/pages.mjs');
  const sent = pages.slice(pages.indexOf('export function contactSent'), pages.indexOf('export function contactError'));
  assert.match(sent, /<div hidden data-cv-event="generate_lead" data-cv-params='\{"method":"contact"\}'><\/div>/);
  const error = pages.slice(pages.indexOf('export function contactError'));
  assert.doesNotMatch(error.slice(0, error.indexOf('\n}\n')), /data-cv-event/, 'the error page sends nothing');
  assert.match(read('api/contact.php'), /const MDK_SENT = '\/contact\/sent\/';/);
  const saved = read('api/contact.php').split(/if \(!mdk_store\(\$dir, \$row\)\) \{[^}]*return \[303, MDK_ERROR\]; \}/);
  assert.equal(saved.length, 2, 'a message that is not kept goes to the error page');
  assert.doesNotMatch(saved[0], /return \[303, MDK_SENT\];/, 'nothing says sent before the message is kept');
  assert.equal(saved[1].split('return [303, MDK_SENT];').length, 2, 'sent is said once, after the message is kept');
  assert.match(read('src/layout.mjs'), /<script src="\$\{asset\('gt\.js'\)\}" defer><\/script>/, 'gt.js is on every page');
});

test('no personal data goes into event params', () => {
  for (const m of read('src/pages.mjs').matchAll(/data-cv-params='([^']*)'/g)) assert.doesNotMatch(m[1], /email|phone|name|company|message/i);
});
