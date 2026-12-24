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

// Live products for the gallery, in three tiers: { tier, name, url, line, bullets[] }
export const GALLERY = [];
{
  let tier = 0;
  for (const l of md.split('\n')) {
    const t = l.match(/^### tier (\d):/);
    if (t) { tier = Number(t[1]); continue; }
    if (!tier || !/^- .+, https:\/\//.test(l)) continue;
    const m = l.match(/^- ([^,]+), (https:\/\/\S+?), (.+?)(?: :: (.+?))? \((.+)\)\s*$/);
    if (!m) throw new Error(`range.md gallery line does not parse: ${l.slice(0, 60)}`);
    GALLERY.push({ tier, name: m[1], url: m[2], line: m[3], bullets: m[4] ? m[4].split(' | ') : [] });
  }
}
export const tierOf = (n) => GALLERY.filter((g) => g.tier === n);
const counts = [1, 2, 3].map((n) => tierOf(n).length);
if (RANGE.length < 14 || !RANGE_INTRO || counts[0] < 9 || counts[1] !== 2 || counts[2] !== 18) throw new Error(`range.md parse: ${RANGE.length} rows, tiers ${counts.join('/')} (expected 9 or more/2/18)`);
if (tierOf(1).slice(1).some((g) => g.bullets.length < 2 || !g.url.startsWith('https://'))) throw new Error('every Verg product needs 2 or more bullets and an https link');

// Case study per product, and the image to show (null = designed text card).
export const GALLERY_META = {
  OneLifeVibe: { slug: 'onelifevibe-platform', img: 'onelifevibe-platform-desktop-640.webp' },
  PersonalAgent: { slug: 'personalagent', img: 'personalagent-desktop-640.webp' },
  ERPSav: { slug: 'erpsav', img: 'erpsav-desktop-640.webp', h: 356 },
  Aisenatus: { slug: 'ai-senatus', img: 'ai-senatus-desktop-640.webp', h: 350 },
  HelpBLESS: { slug: 'helpbless', img: 'helpbless-desktop-640.webp' },
  SuddenGone: { slug: 'suddengone', img: 'suddengone-desktop-640.webp' },
  Coprsetr: { img: 'gal-coprsetr-640.webp' },
  CloudVerg: { img: 'gal-cloudverg-1200.webp' },
  VergMesh: { img: 'gal-vergmesh-640.webp' }, VergShield: { img: 'gal-vergshield-640.webp' }, VergMind: { img: 'gal-vergmind-640.webp' }, VergVitals: { img: 'gal-vergvitals-640.webp' }, VergRail: { img: 'gal-vergrail-640.webp' }, VergForge: { img: 'gal-vergforge-640.webp' }, VergProof: { img: 'gal-vergproof-640.webp' }, VergVault: { img: 'gal-vergvault-640.webp' }, VergLaunch: { img: 'gal-verglaunch-640.webp' }, VergAI: { img: 'gal-vergai-640.webp' }, VergFit: { img: 'gal-vergfit-640.webp' }, VergCert: { img: 'gal-vergcert-640.webp' }, VergShip: { img: 'gal-vergship-640.webp' }, VergKeep: { img: 'gal-vergkeep-640.webp' }, VergCrew: { img: 'gal-vergcrew-640.webp' }, VergGate: { img: 'gal-verggate-640.webp' }, VergSafe: {}, VergApps: { img: 'gal-vergapps-640.webp' }, VergMail: { img: 'gal-vergmail-640.webp' }, VergCache: { img: 'gal-vergcache-640.webp' }, VergPerf: { img: 'gal-vergperf-640.webp' }, 'VergAI Command': { img: 'gal-vergcommand-640.webp' },
  'VergAI Plan': { img: 'gal-vergplan-640.webp' }, VergWatchdog: { img: 'gal-vergwatchdog-640.webp' }, VergCloud: { img: 'gal-vergcloud-640.webp' }, VergStandby: { img: 'gal-vergstandby-640.webp' }, VergSSO: { img: 'gal-vergsso-640.webp' }, VergGovernor: { img: 'gal-verggovernor-640.webp' }, VergKeys: { img: 'gal-vergkeys-640.webp' }, 'Verg-GOD': { img: 'gal-verggod-640.webp' }, 'Verg Work': { img: 'gal-vergwork-640.webp' }, 'Verg Calendar': { img: 'gal-vergcalendar-640.webp' },
  WUUUH: { img: 'gal-wuuuh-640.webp' },
  BuzzANY: { img: 'gal-buzzany-640.webp' }, Breviax: { img: 'gal-breviax-640.webp' }, HopSMS: { img: 'gal-hopsms-640.webp' }, SupportOLD: { img: 'gal-supportold-640.webp' }, '6on7': { img: 'gal-6on7-640.webp' }, AstroDIOS: { img: 'gal-astrodios-640.webp' }, Soclasica: { img: 'gal-soclasica-640.webp' },
  'America Glitters': { img: 'gal-americaglitters-640.webp' }, TaskFamily: { img: 'gal-taskfamily-640.webp' }, StoryChoose: { img: 'gal-storychoose-640.webp' }, SupportMeet: { img: 'gal-supportmeet-640.webp' }, Introworth: { img: 'gal-introworth-640.webp' },
};
