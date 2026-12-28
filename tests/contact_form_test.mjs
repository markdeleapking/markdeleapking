// The contact form in the browser (src/assets/js/contact.js), run against a stand-in page. Run: node --test tests/contact_form_test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const code = readFileSync(new URL('../src/assets/js/contact.js', import.meta.url), 'utf8');
const tick = () => new Promise((r) => setTimeout(r, 5));

function page(answer, check = (o) => o.callback(), load = (s) => s.onload()) {
  const on = {}, posts = [], went = [];
  const token = { value: 'tok' }, button = { disabled: false, closest: () => null };
  let note = null;
  const message = { value: 'Private words' };
  const form = {
    elements: { message }, getAttribute: (n) => (n === 'action' ? '/api/contact.php' : null), submit: () => assert.fail('left the page'),
    addEventListener: (n, f) => { on[n] = f; }, insertBefore: (n) => { note = n; },
    querySelector: (q) => (q.startsWith('button') ? button : q === '[data-ts]' ? {} : q === '[data-unsent]' ? note : q.includes('cf-turnstile') ? token : null),
  };
  const window = { AbortController, turnstile: { reset() { token.value = ''; }, render: (_s, o) => { check(o, token); return 'w1'; } } };
  vm.runInNewContext(code, {
    window, AbortController, URL, URLSearchParams: class extends URLSearchParams { constructor(v) { super(typeof v === 'string' ? v : { message: message.value }); } }, FormData: class {}, setTimeout, clearTimeout,
    location: { search: '', assign: (to) => went.push(to) }, sessionStorage: { setItem() {}, getItem: () => null },
    document: { querySelector: () => form, createElement: (t) => (t === 'p' ? { setAttribute() {} } : { remove() {} }), head: { appendChild: (s) => load(s) } },
    fetch: async (url, o) => { if (String(url).includes('config')) return { json: async () => ({ siteKey: 'k' }) }; posts.push(o); return answer(); },
  });
  const press = async () => { let stopped = false; on.submit({ preventDefault() { stopped = true; } }); assert.ok(stopped); await tick(); };
  return { press, start: async () => { on.focusin(); await tick(); }, posts, went, button, message, token, note: () => note };
}
const to = (path) => () => ({ ok: true, redirected: true, url: `https://markdeleapking.com${path}` });

test('a kept and mailed message goes to the sent page, a refused one to the error page', async () => {
  for (const path of ['/contact/sent/', '/contact/error/']) {
    const p = page(to(path));
    await p.press();
    assert.deepEqual(p.went, [path]);
    assert.equal(p.posts[0].method, 'POST');
  }
});

test('a dropped connection or a strange answer shows an error, keeps the text, and the button works again', async () => {
  for (const answer of [() => { throw new TypeError('Failed to fetch'); }, () => ({ ok: true, redirected: false, url: 'https://markdeleapking.com/api/contact.php' }), to('/hotel-wifi/'), () => ({ ok: false, redirected: false, url: '' })]) {
    const p = page(answer);
    await p.start();
    await p.press();
    assert.deepEqual(p.went, []);
    assert.match(p.note().textContent, /not sent/);
    assert.equal(p.note().hidden, false);
    assert.equal(p.message.value, 'Private words');
    assert.equal(p.button.disabled, false);
  }
});

test('two quick presses send one message', async () => {
  const p = page(to('/contact/sent/'));
  await Promise.all([p.press(), p.press()]);
  assert.equal(p.posts.length, 1);
});

test('a security check that cannot run keeps the text, says what to do and sends nothing', async () => {
  for (const [code, words] of [['600010', /trouble in this browser/], ['200100', /date and time/]]) {
    const p = page(to('/contact/sent/'), (o, token) => { token.value = ''; assert.equal(o['error-callback'](code), true); });
    p.token.value = '';
    await p.press();
    assert.match(p.note().textContent, words);
    assert.equal(p.posts.length, 0);
    assert.equal(p.button.disabled, false);
  }
});

test('an ad blocker gets words, and the next press works once it is off', async () => {
  let blocked = true;
  const p = page(to('/contact/sent/'), (o, token) => { token.value = 'tok'; o.callback(); }, (s) => (blocked ? s.onerror() : s.onload()));
  p.token.value = '';
  await p.press();
  assert.match(p.note().textContent, /ad blocker/);
  assert.equal(p.posts.length, 0);
  blocked = false;
  await p.press();
  assert.equal(p.posts.length, 1);
});
