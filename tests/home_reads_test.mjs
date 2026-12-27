// The home page's three pieces come from the published lists: node --test tests/home_reads_test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ESSAYS } from '../src/writing.mjs';
import { firstReads } from '../src/pages.mjs';

test('one essay to start with, the newest other one and a case, each with one line and its date', () => {
  const [start, newest, study] = firstReads();
  assert.equal(start.path, `/writing/${ESSAYS[0].slug}/`);
  assert.notEqual(newest.path, start.path);
  for (const e of ESSAYS) if (`/writing/${e.slug}/` !== start.path) assert.ok(e.published <= newest.date, e.slug);
  assert.match(study.path, /^\/work\/[a-z0-9-]+\/$/);
  for (const r of [start, newest, study]) { assert.ok(r.title && r.line); assert.match(r.date, /^20\d\d-\d\d-\d\d$/); }
});

test('they stand right after the first block, before the rest', () => {
  const body = readFileSync(new URL('../src/pages.mjs', import.meta.url), 'utf8').split('const body = `<section class="first"')[1];
  const at = ['class="wrap first-in"', '${readsBand()}', 'class="hero wrap"', "'career'"].map((s) => body.indexOf(s));
  assert.ok(at.every((n, i) => n >= 0 && (!i || n > at[i - 1])), at.join());
});

test('rows that slide on phones hold their hidden words inside', () => {
  const css = readFileSync(new URL('../src/assets/site.css', import.meta.url), 'utf8');
  assert.match(css, /\.is-home :is\(\.verg,\.gallery,\.range,\.cards\)\{position:relative;[^}]*overflow-x:auto/);
});

test('the book page keeps its own name, so the dark booking panel never turns its text white', () => {
  const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
  assert.match(read('../src/pages-career.mjs'), /<article class="wrap book-page">/);
  assert.doesNotMatch(read('../src/pages-career.mjs'), /class="(?:[^"]* )?book(?: [^"]*)?"/);
  assert.match(read('../src/assets/site.css'), /^\.book-page \.prose\{/m);
});
