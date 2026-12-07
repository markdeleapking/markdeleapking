// Loads every guide in src/guides/*.mjs (files starting with "_" are ignored).
// A guide answers one question someone would search for, from work I have done. Same shape as an essay plus `question`.
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const DIR = fileURLToPath(new URL('./guides/', import.meta.url));
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort() : [];
const mods = await Promise.all(files.map(async (f) => ({ f, g: (await import(pathToFileURL(join(DIR, f)).href)).default })));

const need = ['slug', 'title', 'question', 'description', 'published', 'tag', 'summary', 'takeaways', 'sections'];
const seen = new Set();
for (const { f, g } of mods) {
  if (!g) throw new Error(`guides/${f}: no default export`);
  for (const k of need) if (g[k] == null) throw new Error(`guides/${f}: missing ${k}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(g.published)) throw new Error(`guides/${f}: published must be YYYY-MM-DD`);
  if (!/^[a-z0-9-]+$/.test(g.slug) || seen.has(g.slug)) throw new Error(`guides/${f}: slug "${g.slug}" is invalid or duplicated`);
  if (g.description.length > 160) throw new Error(`guides/${f}: description is ${g.description.length} chars (160 max)`);
  seen.add(g.slug);
}

const ord = (g) => (Number.isFinite(g.order) ? g.order : Infinity);
export const GUIDES = mods.map((m) => m.g).sort((a, b) => (ord(a) === ord(b) ? a.title.localeCompare(b.title) : ord(a) - ord(b)));
const textOf = (g) => [g.title, g.summary, ...g.takeaways, ...g.sections.flatMap((s) => [s.h, ...s.blocks.flatMap((b) => (b.p ? [b.p] : b.h3 ? [b.h3] : b.ul || b.ol || []))])].join(' ');
export const guideWords = (g) => textOf(g).split(/\s+/).filter(Boolean).length;
export const guideMin = (g) => Math.max(1, Math.ceil(guideWords(g) / 220));
