// Captures the gallery preview images (640x400) for the site cards that had none.
// Run: nice node scripts/gallery-shots.mjs [name ...]   (Playwright from the shared Projects/node_modules)
import { createRequire } from 'node:module';
import { mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const require = createRequire('/Users/meehirr/Projects/node_modules/');
const { chromium } = require('playwright');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/assets/img');
mkdirSync(OUT, { recursive: true });

const TARGETS = [
  ['VergLaunch', 'https://console.cloudverg.com/docs/launch', 'gal-verglaunch-640.webp'],
  ['VergAI', 'https://console.cloudverg.com/docs/vergai', 'gal-vergai-640.webp'],
  ['VergFit', 'https://cloudverg.com/products/vergfit/', 'gal-vergfit-640.webp'],
  ['VergCert', 'https://cloudverg.com/products/vergcert/', 'gal-vergcert-640.webp'],
  ['VergShip', 'https://cloudverg.com/products/vergship/', 'gal-vergship-640.webp'],
  ['VergVault', 'https://cloudverg.com/products/vergvault/', 'gal-vergvault-640.webp'],
  ['VergStandby', 'https://cloudverg.com/products/vergstandby/', 'gal-vergstandby-640.webp'],
  ['VergKeep', 'https://cloudverg.com/products/vergkeep/', 'gal-vergkeep-640.webp'],
  ['VergCrew', 'https://cloudverg.com/products/vergcrew/', 'gal-vergcrew-640.webp'],
  ['VergGate', 'https://cloudverg.com/products/verggate/', 'gal-verggate-640.webp'],
  ['VergApps', 'https://console.cloudverg.com/docs/apps', 'gal-vergapps-640.webp'],
  ['VergMail', 'https://cloudverg.com/products/vergmail/', 'gal-vergmail-640.webp'],
  ['VergCache', 'https://cloudverg.com/products/vergcache/', 'gal-vergcache-640.webp'],
  ['VergPerf', 'https://cloudverg.com/products/vergperf/', 'gal-vergperf-640.webp'],
  ['VergAI Command', 'https://cloudverg.com/products/vergcommand/', 'gal-vergcommand-640.webp'],
  ['VergAI Plan', 'https://cloudverg.com/products/vergplan/', 'gal-vergplan-640.webp'],
  ['VergWatchdog', 'https://cloudverg.com/products/vergwatchdog/', 'gal-vergwatchdog-640.webp'],
  ['VergSSO', 'https://cloudverg.com/products/vergsso/', 'gal-vergsso-640.webp'],
  ['VergGovernor', 'https://cloudverg.com/products/verggovernor/', 'gal-verggovernor-640.webp'],
  ['VergKeys', 'https://cloudverg.com/products/vergkeys/', 'gal-vergkeys-640.webp'],
  ['Verg-GOD', 'https://cloudverg.com/products/verg-god/', 'gal-verggod-640.webp'],
  ['Verg Work', 'https://cloudverg.com/productivity/', 'gal-vergwork-640.webp'],
  ['Verg Calendar', 'https://cloudverg.com/productivity/verg-calendar/', 'gal-vergcalendar-640.webp'],
  ['SupportMeet', 'https://supportmeet.com', 'gal-supportmeet-640.webp'],
  ['TaskFamily', 'https://taskfamily.com', 'gal-taskfamily-640.webp'],
  ['StoryChoose', 'https://storychoose.com', 'gal-storychoose-640.webp'],
  ['Introworth', 'https://introworth.com', 'gal-introworth-640.webp'],
  ['America Glitters', 'https://americaglitters.com', 'gal-americaglitters-640.webp'],
];

const only = process.argv.slice(2);
const jobs = only.length ? TARGETS.filter(([n]) => only.includes(n)) : TARGETS;

const browser = await chromium.launch({ channel: 'chromium' });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.5, colorScheme: 'light' });
for (const [name, url, file] of jobs) {
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1200);
    // close a cookie or offer dialog if one has a close button in the corner
    await page.evaluate(() => { for (const b of document.querySelectorAll('button[aria-label*="lose"], button[aria-label*="ismiss"]')) b.click(); }).catch(() => {});
    await page.waitForTimeout(400);
    const path = join(OUT, file);
    await page.screenshot({ path: path.replace(/\.webp$/, '.png'), clip: { x: 0, y: 0, width: 1280, height: 800 } });
    console.log('shot', name, file);
  } catch (e) {
    console.log('FAIL', name, e.message.split('\n')[0]);
  } finally { await page.close(); }
}
await browser.close();
