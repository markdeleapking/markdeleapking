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
const N = ' | Mark King';
export const SEO = {
  '/': { description: 'Mark Deleap King (Mark King), executive and advisor, 30+ years in business, product, technology, programs, security. Ex-Google, ex-GE Digital.' },
  '/about/': { title: 'About Mark Deleap King | Executive and technology advisor', description: 'Mark Deleap King, also known as Mark King, has led technology for 30+ years: a listed biopharma company, GE Digital, Google and CloudVerg.' },
  '/advisory/': { title: `Technology advisor for boards and regulated firms${N}`, description: 'Technology advisor for boards and regulated companies, including biopharma: executive roles, advisory and board work, how it runs.' },
  '/contact/': { description: 'Contact Mark King by message form, LinkedIn or the CloudVerg contact page. Executive roles, advisory work and introductions are welcome.' },
  '/now/': { description: 'What Mark King is working on and thinking about right now: running CloudVerg, writing about leadership and AI, and talking with companies and boards.' },
  '/resume/': { description: 'Resume of Mark King, executive across business, product, technology, programs, security and AI. CloudVerg, Google, GE Digital, Agennix.' },
  '/work/': { title: 'Case studies by Mark King', description: 'Case studies by Mark King: AI-native engineering, running a platform with AI agents, the Verg console, OneLifeVibe, PersonalAgent, ERPSav and more.' },
  '/work/ai-native-engineering/': { description: 'Mark King on leading AI agents as an engineering team: briefs, planner and worker models, review, cost routing and limits on what agents do alone.' },
  '/work/running-the-fleet/': { description: 'How Mark King runs a dozen live products with AI agents as the team: a private mesh, monitors, guarded deploys with rollback and spend caps on AI.' },
  '/work/onelifevibe-platform/': { title: `OneLifeVibe: one account, many sites${N}`, description: 'Single sign-on with OpenID Connect for a network of independent sites, and an MCP gateway that lets AI assistants act for a person using OAuth.' },
  '/work/erpsav/': { title: `ERPSav: finding overpaid money${N}` },
  '/work/personalagent/': { title: `PersonalAgent: an AI agent you can watch${N}` },
  '/work/verg-console/': { title: `Verg console: networking and security${N}` },
  '/work/ai-senatus/': { title: `Aisenatus: many agents, one public floor${N}` },
  '/work/suddengone/': { title: `SuddenGone: sealed until needed${N}` },
  '/work/helpbless/': { title: `HelpBLESS: mutual aid for anyone${N}` },
  '/writing/numbers-i-watch/': { title: `Numbers I watch in engineering${N}` },
  '/writing/ai-spend-ceiling/': { title: `Putting a ceiling on AI spend${N}`, description: 'One gateway, a cap per product, traffic lanes, the cheapest model that holds quality, fallbacks, caching and alerts, so AI cost has a ceiling and features stay.' },
  '/writing/board-technology-questions/': { title: `Technology questions every board should ask${N}` },
  '/writing/first-90-days/': { title: `First 90 days as a CTO or head of technology${N}` },
  '/writing/industrial-cloud-migration/': { title: `Moving industrial software to the cloud${N}` },
  '/writing/leading-ai-agents/': { title: `A field guide to leading AI agents${N}` },
  '/writing/program-recovery/': { title: `Rescuing a technology program${N}` },
  '/writing/regulated-technology/': { title: `Running technology in an audited company${N}` },
  '/guides/cut-ai-spend-gateway/': { title: `Cut AI coding agent spend with a budget gateway${N}` },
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

// Topic hubs at /topics/<slug>/. One object drives the hubs, the "Topics" line on essays and case studies, the footer and the checks.
// essays and speaking are essay slugs, cases are case study slugs, roles are /experience/ ids, leadership are /leadership/ section ids.
// Every essay and every case study must sit in at least one hub (scripts/check.mjs enforces it).
export const TOPICS = [
  {
    slug: 'ai', title: 'AI agents and AI adoption',
    description: 'Mark King on leading AI agents like an engineering team, putting a ceiling on AI spend, and the products he has built with agents.',
    intro: "Since 2023 I have led engineering at CloudVerg with a team of AI agents. A planner writes the briefs, workers do most of the work, and the decisions that carry real risk stay with me. I have written down what works: how to brief, how to review, how to route work by difficulty and how to keep AI spend under a ceiling.",
    essays: ['leading-ai-agents', 'ai-spend-ceiling'],
    cases: ['ai-native-engineering', 'personalagent', 'ai-senatus', 'onelifevibe-platform'],
    roles: ['cloudverg'],
    leadership: ['ai'],
    speaking: ['leading-ai-agents', 'ai-spend-ceiling'],
  },
  {
    slug: 'security', title: 'Security, identity and compliance',
    description: 'Mark King on security a growing company can keep up, single sign-on and identity, and compliance evidence, from Google to CloudVerg.',
    intro: "I have worked on security from several sides: engineering productivity for the teams that protect privacy, safety and security at Google, technology risk and compliance that answered to a board and auditors, and now identity, zero-trust networking and sealed storage in products I run at CloudVerg. The lesson I keep coming back to is that a control only counts if the team can keep it up.",
    essays: ['security-you-can-keep', 'board-technology-questions'],
    cases: ['verg-console', 'onelifevibe-platform', 'erpsav', 'suddengone'],
    roles: ['google', 'cloudverg', 'agennix'],
    leadership: ['risk'],
    speaking: ['board-technology-questions'],
  },
  {
    slug: 'reliability', title: 'Reliability, releases and operations',
    description: 'Mark King on small releases with one-command rollback, running a dozen live products, and moving industrial software to the cloud.',
    intro: "I run more than a dozen live products at CloudVerg on small releases, monitors that watch the machines and a rollback that takes one command. A big part of my years at GE Digital was moving legacy industrial applications onto cloud platform services. Frequent small changes are safer than rare large ones, and the pages below show how I run that way.",
    essays: ['small-releases', 'industrial-cloud-migration', 'numbers-i-watch'],
    cases: ['running-the-fleet', 'verg-console', 'helpbless'],
    roles: ['cloudverg', 'ge-digital'],
    leadership: ['operations'],
    speaking: [],
  },
  {
    slug: 'regulated', title: 'Regulated industries',
    description: 'Mark King on running technology in validated, audited companies, from a clinical-stage biopharmaceutical company to industrial software at GE Digital.',
    intro: "I headed technology and enterprise systems for a clinical-stage biopharmaceutical company, where our budgets, risks and compliance answered to the board, the auditors and the regulators. Later I led a global engineering organization building platforms for industrial customers. Validated environments can move quickly when the evidence scales to the risk, and that is the idea I carry into every regulated company.",
    essays: ['regulated-technology', 'industrial-cloud-migration'],
    cases: ['verg-console'],
    roles: ['agennix', 'ge-digital'],
    leadership: ['risk'],
    speaking: ['regulated-technology'],
  },
  {
    slug: 'leadership', title: 'Technology leadership and governance',
    description: 'Mark King on leading technology: the first 90 days, rescuing programs, questions for a board, and how he sets direction and leads people.',
    intro: "I judge myself by how well the people around me do. I have led technology as a Senior Vice President, led a global engineering organization, built and ran a profitable consultancy and worked with boards on technology, security and AI. This is how I set direction, run programs and answer to a CEO and a board.",
    essays: ['first-90-days', 'program-recovery', 'board-technology-questions', 'numbers-i-watch'],
    cases: [],
    roles: ['agennix', 'ge-digital', 'advisory', 'sceptre'],
    leadership: ['direction', 'people', 'delivery', 'money', 'board', 'expect'],
    speaking: ['first-90-days', 'program-recovery', 'board-technology-questions'],
  },
];
export const topic = (slug) => TOPICS.find((t) => t.slug === slug);
export const topicsForEssay = (slug) => TOPICS.filter((t) => t.essays.includes(slug));
export const topicsForCase = (slug) => TOPICS.filter((t) => t.cases.includes(slug));
