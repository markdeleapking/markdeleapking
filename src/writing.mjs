// Loads every essay in src/writing/*.mjs (files starting with "_" are ignored). Zero files is fine.
// Each file default-exports { slug, title, description, published, tag, summary, takeaways, sections, related, order? }.
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { APPROVED } from './approved-writing.mjs';
import { blockText } from './blocks.mjs';

const DIR = fileURLToPath(new URL('./writing/', import.meta.url));
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort() : [];
const mods = await Promise.all(files.map(async (f) => ({ f, e: (await import(pathToFileURL(join(DIR, f)).href)).default })));

for (const e of APPROVED) if (e.kind === 'essay') mods.push({ f: `${e.slug}.json`, e });

const need = ['slug', 'title', 'description', 'published', 'tag', 'summary', 'takeaways', 'sections'];
const seen = new Set();
for (const { f, e } of mods) {
  if (!e) throw new Error(`writing/${f}: no default export`);
  for (const k of need) if (e[k] == null) throw new Error(`writing/${f}: missing ${k}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.published)) throw new Error(`writing/${f}: published must be YYYY-MM-DD`);
  if (!/^[a-z0-9-]+$/.test(e.slug) || seen.has(e.slug)) throw new Error(`writing/${f}: slug "${e.slug}" is invalid or duplicated`);
  seen.add(e.slug);
}

const ord = (e) => (Number.isFinite(e.order) ? e.order : Infinity);
export const ESSAYS = mods.map((m) => m.e).sort((a, b) => (ord(a) === ord(b) ? a.title.localeCompare(b.title) : ord(a) - ord(b)));

const textOf = (e) => [e.title, e.summary, ...e.takeaways, ...e.sections.flatMap((s) => [s.h, ...s.blocks.flatMap(blockText)])].join(' ');
export const essayWords = (e) => textOf(e).split(/\s+/).filter(Boolean).length;
/** Reading time at 220 words per minute, never less than one minute. */
export const readMin = (e) => Math.max(1, Math.ceil(essayWords(e) / 220));
export const essay = (slug) => ESSAYS.find((e) => e.slug === slug);
