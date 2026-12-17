// node scripts/readiness_test.mjs: scoring rules and the built quiz page (after node build.mjs).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const { score } = createRequire(import.meta.url)('../src/assets/js/readiness.js');
const g = (v) => ['oversight', 'reporting', 'incident', 'ai'].map((id) => ({ id, answers: [v, v, v] }));
assert.equal(score(g(2)).total, 100); assert.equal(score(g(2)).band, 'Ready');
assert.equal(score(g(1)).total, 50); assert.equal(score(g(1)).band, 'Building');
assert.equal(score(g(0)).total, 0); assert.equal(score(g(0)).band, 'Exposed');
const mixed = g(0); mixed[0].answers = [2, 2, 1];
assert.equal(score(mixed).areas[0].pct, 83); assert.equal(score(mixed).total, 21);
const html = readFileSync(new URL('../dist/board-readiness/index.html', import.meta.url), 'utf8');
assert.equal((html.match(/<fieldset /g) || []).length, 12);
assert.match(html, /\/assets\/readiness\.[0-9a-f]+\.js/);
assert.match(html, /\/contact\/\?topic=advisory&amp;from=\/board-readiness\//);
console.log('readiness: ok');
