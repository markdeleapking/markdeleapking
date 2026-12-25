// Honest "updated" dates for case studies: a study's date changes only when its content changes.
// content/case-dates.json keeps {slug: {hash, published, modified}}; the build refreshes it and the file is committed.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { STUDIES } from './work.mjs';

const FILE = fileURLToPath(new URL('../content/case-dates.json', import.meta.url));
const FIRST = '2026-11-25';
const today = new Date().toISOString().slice(0, 10);
const saved = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const next = {};
let changed = false;
for (const s of STUDIES) {
  const hash = createHash('sha256').update(JSON.stringify(s)).digest('hex').slice(0, 16);
  const old = saved[s.slug];
  if (s.published) { next[s.slug] = { hash, published: s.published, modified: s.modified || s.published }; changed ||= old?.hash !== hash; continue; }
  if (old && old.hash === hash) next[s.slug] = old;
  else { next[s.slug] = { hash, published: old?.published || FIRST, modified: old ? today : FIRST }; changed = true; }
}
if (changed || Object.keys(saved).length !== Object.keys(next).length) writeFileSync(FILE, JSON.stringify(next, null, 1) + '\n');

export const caseDates = (slug) => next[slug];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const monthYear = (iso) => `${MONTHS[+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}`;
