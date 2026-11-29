// Internal linking maps in one place. Edit here to change which pages point at which.
import { ESSAYS } from './writing.mjs';

// Case study slug -> essays worth reading next (1 or 2, chosen by topic).
export const CASE_ESSAYS = {
  'ai-native-engineering': ['leading-ai-agents', 'ai-spend-ceiling'],
  'running-the-fleet': ['small-releases'],
  'verg-console': ['security-you-can-keep'],
  'onelifevibe-platform': ['security-you-can-keep'],
  erpsav: ['security-you-can-keep'],
  personalagent: ['leading-ai-agents', 'ai-spend-ceiling'],
  'ai-senatus': ['leading-ai-agents'],
  helpbless: ['small-releases'],
  suddengone: ['security-you-can-keep'],
};

// Essays that name a role's company in their text but do not carry a /experience/#id link in their own related list.
const ROLE_EXTRAS = {
  cloudverg: ['leading-ai-agents', 'ai-spend-ceiling', 'small-releases', 'security-you-can-keep'],
  'ge-digital': ['regulated-technology', 'program-recovery'],
  agennix: ['board-technology-questions'],
};

// Role id -> essays that cite it: the essays' own /experience/#id related links, inverted, plus the extras above.
const byRole = {};
for (const e of ESSAYS) for (const [, href] of e.related || []) {
  const m = href.match(/^\/experience\/#([a-z0-9-]+)$/);
  if (m) (byRole[m[1]] ||= new Set()).add(e.slug);
}
for (const [id, slugs] of Object.entries(ROLE_EXTRAS)) for (const s of slugs) (byRole[id] ||= new Set()).add(s);
const slugOrder = ESSAYS.map((e) => e.slug);
const sorted = (set) => [...set].filter((s) => slugOrder.includes(s)).sort((a, b) => slugOrder.indexOf(a) - slugOrder.indexOf(b));

export const essaysForRole = (roleId) => sorted(byRole[roleId] || []).map((s) => ESSAYS.find((e) => e.slug === s));
export const rolesForEssay = (slug) => Object.keys(byRole).filter((id) => byRole[id].has(slug));
export const essaysForCase = (caseSlug) => (CASE_ESSAYS[caseSlug] || []).map((s) => ESSAYS.find((e) => e.slug === s)).filter(Boolean);
export const casesForEssay = (slug) => Object.keys(CASE_ESSAYS).filter((c) => CASE_ESSAYS[c].includes(slug));

// Search-result copy where a page's own title or description runs past what a result shows (about 60 and 160 characters).
// Keyed by page path; build applies it to the <title>, meta description and the Article JSON-LD description.
// The on-page headline and summary keep their full wording.
const N = ' | Mark DeLeap King';
export const SEO = {
  '/': { description: 'Mark DeLeap King is a technology executive with 30+ years in product, programs, engineering, IT, security and AI. Founder of CloudVerg and advisor, ex-Google.' },
  '/about/': { title: 'About Mark DeLeap King, technology executive', description: 'Mark DeLeap King has led technology for more than 30 years: SVP at a listed biopharmaceutical company, GE Digital, Google, and now founder of CloudVerg.' },
  '/advisory/': { description: 'Working with Mark DeLeap King: executive roles, advisory and board work. What each looks like, who it fits, how an engagement runs and common questions.' },
  '/contact/': { description: 'Contact Mark DeLeap King with the message form, by LinkedIn or through the CloudVerg contact page. Executive roles, advisory work and introductions are welcome.' },
  '/now/': { description: 'What Mark DeLeap King is working on and thinking about right now: running CloudVerg, writing about leadership and AI, and talking with companies and boards.' },
  '/resume/': { description: 'Resume of Mark DeLeap King, technology executive across product, programs, engineering, IT, security and AI. CloudVerg, Google, GE Digital, Agennix.' },
  '/work/': { title: 'Case studies by Mark DeLeap King', description: 'Case studies by Mark DeLeap King: AI-native engineering, running a platform with AI agents, the Verg console, OneLifeVibe, PersonalAgent, ERPSav and more.' },
  '/work/ai-native-engineering/': { description: 'Mark DeLeap King on leading AI agents as an engineering team: briefs, planner and worker models, review, cost routing and limits on what agents do alone.' },
  '/work/running-the-fleet/': { description: 'How Mark DeLeap King runs a dozen live products with AI agents as the team: a private mesh, monitors, guarded deploys with rollback and spend caps on AI.' },
  '/work/onelifevibe-platform/': { title: `OneLifeVibe: one account, many sites${N}`, description: 'Single sign-on with OpenID Connect for a network of independent sites, and an MCP gateway that lets AI assistants act for a person using OAuth.' },
  '/work/erpsav/': { title: `ERPSav: finding overpaid money${N}` },
  '/work/personalagent/': { title: `PersonalAgent: an AI agent you can watch${N}` },
  '/work/verg-console/': { title: `Verg console: networking and security${N}` },
  '/work/ai-senatus/': { title: `Aisenatus: many agents, one public floor${N}` },
  '/work/suddengone/': { title: `SuddenGone: sealed until needed${N}` },
  '/work/helpbless/': { title: `HelpBLESS: mutual aid for anyone${N}` },
  '/writing/ai-spend-ceiling/': { title: `Putting a ceiling on AI spend${N}`, description: 'One gateway, a cap per product, traffic lanes, the cheapest model that holds quality, fallbacks, caching and alerts, so AI cost has a ceiling and features stay.' },
  '/writing/board-technology-questions/': { title: `Technology questions for a board${N}` },
  '/writing/first-90-days/': { title: `Leading technology: the first 90 days${N}` },
  '/writing/industrial-cloud-migration/': { title: `Moving industrial software to the cloud${N}` },
  '/writing/leading-ai-agents/': { title: `A field guide to leading AI agents${N}` },
  '/writing/program-recovery/': { title: `Rescuing a technology program${N}` },
  '/writing/regulated-technology/': { title: `Running technology in an audited company${N}` },
  '/writing/small-releases/': { title: `Small releases and one-command rollback${N}` },
};
export function applySeo(page) {
  const o = SEO[page.path];
  if (!o) return page;
  const old = page.description;
  const next = { ...page, ...(o.title ? { title: o.title } : {}), ...(o.description ? { description: o.description } : {}) };
  if (o.description) next.ld = (page.ld || []).map((x) => (x.description === old ? { ...x, description: o.description } : x));
  return next;
}

// Closing heading of each case study (the section that says what the work shows about how I lead). One per slug so no two read alike.
export const CLOSING_DEFAULT = 'What it shows about how I lead';
export const CLOSING_HEADING = {
  'ai-native-engineering': 'What this taught me about leading',
  'running-the-fleet': "What I'd bring to a larger company",
  'verg-console': 'Why I built it this way',
  'onelifevibe-platform': 'What a larger team could reuse',
  personalagent: "What I'd tell a team building agents",
  erpsav: 'What it says about how I work',
  'ai-senatus': 'What I learned running many agents',
  helpbless: 'What it taught me about trust',
  suddengone: 'What it taught me about care',
};
export const closingHeading = (slug) => CLOSING_HEADING[slug] || CLOSING_DEFAULT;
