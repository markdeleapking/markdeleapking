import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkArticle, parseApproved, siteHash } from '../src/approved-writing.mjs';
import { approve, fromExport, toSections } from '../scripts/import-article.mjs';
import { block } from '../src/blocks.mjs';

const x = {
  format: 'article-export-1', slug: 'showing-evidence', title: 'Showing evidence', author: 'Mark DeLeap King', summary: 'A short summary.', seoTitle: 'Showing evidence', seoDescription: 'What evidence looks like.',
  sources: [{ label: 'A handbook', url: 'https://www.example.org/handbook' }], approvedAt: '2026-12-20T10:00:00Z', revision: 2, contentHash: 'a'.repeat(64),
  body: '## Takeaways\n- One\n- Two\n- Three\n\n## First\nA line\nthat wraps.\n\n1. Do this\n2. Then this\n\n### Smaller\nMore **text** with a [link](https://example.org).\n\n## Second\n| Need | State |\n| --- | --- |\n| Lead | Shown |\n\n## Third\nThe end.',
};
const opts = { tag: 'Careers', topics: ['leadership'], published: '2026-12-25' };
const ok = () => approve(fromExport(x, opts), { revision: 2, approvedAt: x.approvedAt, contentHash: x.contentHash });
const again = (f) => { const { approval, ...a } = structuredClone(ok()); f(a); return () => checkArticle(a, 'x'); };

test('a JobPilot export becomes typed blocks', () => {
  const a = ok();
  assert.deepEqual(a.takeaways, ['One', 'Two', 'Three']);
  assert.deepEqual(a.sections.map((s) => s.h), ['First', 'Second', 'Third']);
  assert.deepEqual(a.sections[0].blocks, [{ p: 'A line that wraps.' }, { ol: ['Do this', 'Then this'] }, { h3: 'Smaller' }, { p: 'More text with a link.' }]);
  assert.deepEqual(a.sections[1].blocks[0].table.rows, [['Lead', 'Shown']]);
  assert.equal(a.references[0].publisher, 'example.org');
});
test('an edit after approval stops the build', () => {
  const a = ok();
  assert.equal(parseApproved(JSON.stringify(a), 'x').slug, 'showing-evidence');
  a.sections[0].blocks[0].p = 'Something else.';
  assert.throws(() => parseApproved(JSON.stringify(a), 'x'), /changed after it was approved/);
  delete a.approval;
  assert.throws(() => parseApproved(JSON.stringify(a), 'x'), /no approval/);
});
test('the fingerprint ignores key order', () => assert.equal(siteHash({ a: 1, b: { c: 2, d: 3 } }), siteHash({ b: { d: 3, c: 2 }, a: 1 })));
test('unsafe or unfinished text is refused', () => {
  assert.throws(again((a) => { a.sections[0].blocks[0] = { p: '<script>x</script>' }; }), /HTML/);
  assert.throws(again((a) => { a.sections[0].blocks[0] = { html: 'x' }; }), /unknown type/);
  assert.throws(again((a) => { a.summary = 'One \u2014 two'; }), /long dash/);
  assert.throws(again((a) => { a.summary = 'Built [CONFIRM: by whom]'; }), /open question/);
  assert.throws(again((a) => { a.references[0].url = 'javascript:alert(1)'; }), /https/);
  assert.throws(again((a) => { a.related = [['Out', '//evil.example']]; }), /path on this site/);
  assert.throws(again((a) => { a.slug = '../index'; }), /slug/);
  assert.throws(again((a) => { a.jobId = 4; }), /unknown field/);
  assert.throws(again((a) => { a.published = '2026-02-31'; }), /real/);
});
test('an export with no approval is refused', () => assert.throws(() => fromExport({ ...x, approvedAt: null }, opts), /no approval/));
test('table cells are escaped', () => assert.match(block({ table: { caption: 'C', head: ['A', 'B'], rows: [['x & y', '"q"']] } }), /x &amp; y/));
test('lists after a paragraph gap start again', () => assert.equal(toSections('## A\n- one\n\n- two')[0].blocks.length, 2));
