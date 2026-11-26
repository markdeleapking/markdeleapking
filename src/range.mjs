// Range content, parsed from content/range.md (the source of truth) so the copy stays verbatim.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const md = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'content', 'range.md'), 'utf8');

export const RANGE_INTRO = (md.match(/^Intro line: "([^"]+)"/m) || [])[1];
export const RANGE = md.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| Discipline') && !l.startsWith('|---')).map((l) => {
  const [discipline, what, proofRaw] = l.slice(1, -1).split(' | ').map((s) => s.trim());
  const m = proofRaw.match(/\s(\/work\/(?:[a-z-]+\/)?)$/);
  return { discipline, what, proof: m ? proofRaw.slice(0, m.index) : proofRaw, link: m ? m[1] : null };
});

// Live products for the gallery: [name, url, one line, case study slug or null, image or null]
export const GALLERY = md.split('\n').filter((l) => /^- .+, https:\/\//.test(l)).map((l) => {
  const m = l.match(/^- ([^,]+), (https:\/\/\S+?), (.+?) \((.+)\)\s*$/);
  return { name: m[1], url: m[2], line: m[3] };
});
if (RANGE.length !== 14 || GALLERY.length !== 14 || !RANGE_INTRO) throw new Error(`range.md parse: ${RANGE.length} rows, ${GALLERY.length} products`);

// Case study per product, and the image to show (null = designed text card).
export const GALLERY_META = {
  OneLifeVibe: { slug: 'onelifevibe-platform', img: 'onelifevibe-platform-desktop-640.webp' },
  PersonalAgent: { slug: 'personalagent', img: 'personalagent-desktop-640.webp' },
  ERPSav: { slug: 'erpsav', img: 'erpsav-desktop-640.webp', h: 356 },
  'Verg console': { slug: 'verg-console', img: null },
  'AI Senatus': { slug: 'ai-senatus', img: 'ai-senatus-desktop-640.webp' },
  HelpBLESS: { slug: 'helpbless', img: 'helpbless-desktop-640.webp' },
  SuddenGone: { slug: 'suddengone', img: 'suddengone-desktop-640.webp' },
  Coprsetr: { img: 'gal-coprsetr-640.webp' },
  CloudVerg: { img: 'gal-cloudverg-640.webp' },
  WUUUH: { img: 'gal-wuuuh-640.webp' },
  TaskFamily: { img: null }, StoryChoose: { img: null }, SupportMeet: { img: null }, Introworth: { img: null },
};
