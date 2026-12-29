// Home page visuals: AVIF with WebP fallback, the product screen switcher (CSS only) and pictured bands.
import { asset } from './layout.mjs';
import { esc } from './util.mjs';

export function picture(set, { sizes, w, h, alt = '', priority = false, phone }) {
  const list = (ext) => set.map(([name, width]) => `${asset(`img/${name}.${ext}`)} ${width}w`).join(', ');
  const small = phone ? ['avif', 'webp'].map((ext) => `<source media="(max-width:47.99rem)" type="image/${ext}" srcset="${asset(`img/${phone[0]}.${ext}`)}" width="${phone[1]}" height="${phone[2]}">`).join('') : '';
  return `<picture>${small}<source type="image/avif" srcset="${list('avif')}" sizes="${sizes}"><img src="${asset(`img/${set[0][0]}.webp`)}" srcset="${list('webp')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}

export const photo = (name, alt, sizes = '(min-width: 56rem) 34rem, 100vw') => picture([[`${name}-640`, 640], [`${name}-1200`, 1200]], { sizes, w: 1200, h: 750, alt });

const SCREENS = [
  { id: 'onelifevibe', label: 'OneLifeVibe', url: 'https://onelifevibe.com/', line: 'OneLifeVibe is one account for a family of sites, with something new every day.' },
  { id: 'vergone', label: 'VergOne', url: 'https://vergone.com/', line: 'VergOne sells domain names at one plain price and shows what fourteen other sellers ask.' },
  { id: 'vergsuite', label: 'VergSuite', url: 'https://vergsuite.com/', line: 'VergSuite is a set of work apps that know the same clients, at one price for the team, with video meetings in the browser.' },
  { id: 'nearandwide', label: 'Near and Wide', url: 'https://nearandwide.com/', line: 'Near and Wide makes a daily world edition from official data, with a source under every figure.' },
  { id: 'proovlo', label: 'Proovlo', url: 'https://proovlo.com/', line: 'Proovlo collects a product review once and shows it in every store you own.' },
  { id: 'breviax', label: 'Breviax', url: 'https://breviax.com/', line: 'Breviax makes documentary films with every source and a full transcript.' },
  { id: 'soclasica', label: 'Soclasica', url: 'https://soclasica.com/', line: 'Soclasica is a fashion and beauty store with tracked delivery.' },
];

export function stage() {
  const inputs = SCREENS.map((s, i) => `<input class="sr" type="radio" name="screen" id="screen-${s.id}"${i ? '' : ' checked'}>`).join('');
  const tabs = SCREENS.map((s) => `<label for="screen-${s.id}">${s.label}</label>`).join('');
  const views = SCREENS.map((s, i) => `<figure class="view"><div class="frame"><div class="bar"><i></i></div>${picture([[`${s.id}-desktop-640`, 640], [`${s.id}-desktop-1200`, 1200]], { sizes: '(min-width: 62rem) 58vw, 100vw', w: 1200, h: 750, alt: `${s.label} home screen`, phone: [`${s.id}-mobile-420`, 420, 910] })}</div><figcaption>${s.line} <a href="${s.url}" rel="noopener" target="_blank">Open it<span class="sr">: ${s.label} (new tab)</span></a></figcaption></figure>`).join('');
  return `<fieldset class="stage"><legend class="sr">Pick a product to see its screen</legend>${inputs}<p class="stage-h">Products I built and run</p><div class="tabs">${tabs}</div>${views}</fieldset>`;
}

// Lucide icons (ISC licence), inline so the strict CSP needs nothing extra.
const PATHS = {
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  compass: '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
};
export const icon = (n) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[n]}</svg>`;

/** Pictured call to action above the footer. */
export const footCta = () => `<aside class="foot-cta" aria-label="Get in touch">${photo('ph-review', '', '100vw')}<div class="wrap"><p class="foot-h">Have a hard technology question?</p><p>A short note with the context is plenty.</p><p class="actions"><a class="btn btn-primary" href="/contact/">Get in touch</a><a class="btn btn-secondary" href="/resume/">Resume</a></p></div></aside>`;
