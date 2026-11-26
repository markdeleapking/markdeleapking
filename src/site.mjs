// Site-wide facts. Career copy comes only from content/profile.md.
export const SITE = {
  url: 'https://markdeleapking.com',
  name: 'Mark DeLeap King',
  altName: 'Mark King',
  titleLine: 'Engineering leader for platform, reliability, security and AI. Founder of CloudVerg. Previously Google and GE Digital.',
  jobTitle: 'Founder and Principal Engineer',
  location: 'San Francisco Bay Area, California',
  linkedin: 'https://www.linkedin.com/in/markdeleap/',
  linkedinShort: 'linkedin.com/in/markdeleap',
  company: 'https://cloudverg.com',
  companyContact: 'https://cloudverg.com/contact/',
  book: 'https://a.co/d/0erwdVVt',
  pdf: '/Mark-DeLeap-King-Resume.pdf',
  // Set CONTACT_EMAIL in build.mjs; this object receives it as SITE.email.
  email: '',
};

export const BIO_SHORT = 'I lead engineering organizations and I still build. At GE Digital I ran a global engineering organization. At Google I worked on engineering productivity for privacy, safety and security. At CloudVerg, the company I founded in 2014 and returned to in 2023, I design, build and run more than a dozen live products, using AI agents as my engineering team and holding them to the standards I held my human teams to.';

export const LONG_BIO = [
  'I have spent my career making engineering organizations deliver: as the technology head of a listed life sciences company, as the founder of CloudVerg from 2014, as a Senior Director at GE Digital (now part of GE Vernova) leading engineering teams across North America, Europe and Asia, and at Google on engineering productivity for privacy, safety and security.',
  'In 2023 I returned to CloudVerg full time and went back to building. It is my company, and it is also my proof of how software gets built now. I run more than a dozen live products on it: a single sign-on network with an MCP gateway for AI assistants, an AI agent that works in its own sandboxed browser, a multi-tenant cost recovery ERP, a networking and security console, and a group of community sites. I run it without a payroll. The engineering team is a set of AI agents that I direct the way I directed human teams: a written brief for every task, a planner model that reviews what worker models produce, tests and tenant-isolation checks that must pass, small releases with health checks and one-command rollback, and hard spending caps on every model.',
  'That is the work I want to do next with a team, at a startup or a large company: lead platform, reliability, security or AI engineering, and help the team adopt AI agents in a way that is fast, safe and measurable.',
];

export const LOOKING_FOR = {
  lead: 'A full-time leadership role where platform, reliability, security and AI meet. The work I do well:',
  roles: [
    'Engineering leadership: platform, infrastructure, SRE, security and privacy engineering',
    'AI: engineering, platform and product for agents and LLM applications',
    'Technical program and product leadership for platform, security and AI products',
    'Technology leadership for a startup or growth company, including IT and enterprise systems',
  ],
  close: 'I am most useful to a company that wants to ship faster and safer with AI agents in the loop, without losing control of cost, security or quality. I am comfortable leading a team of five or a global organization, and I stay hands-on in both.',
  where: 'Open to on-site, hybrid, remote and relocation.',
};

export const BRING = [
  ['Leadership at any size', 'From a founding team to global teams: budgets, vendors and delivery governance in regulated industries (industrial, life sciences).'],
  ['Hands-on depth today', 'I write the architecture, review the diffs and carry the pager for everything I run.'],
  ['AI engineering that survives production', 'Agents, MCP, tool calling, cost control, human approval for anything risky, and rules that keep money calculations deterministic.'],
  ['Security and privacy by habit', 'OIDC and OAuth, passkeys and two-step sign-in, tenant isolation tested on every release, zero-trust access to admin surfaces.'],
];

export const PRINCIPLES = [
  ['Money comes from rules, words come from models.', 'Every figure is computed by tested, deterministic code. Models draft the wording and a person approves it.'],
  ['Tenant isolation is tested, not assumed.', 'The suite fails any query that is not scoped to the signed-in workspace.'],
  ['Agents ask before anything risky.', 'Sign-ins, payments and outward actions go back to a human.'],
  ['Small, tested releases, shipped often.', 'Health checks on every deploy and one command to roll back.'],
  ['Accessible by default.', 'WCAG 2.2 AA, checked on every site.'],
  ['Cost is a feature.', 'A hard ceiling on every model, set before launch.'],
];

export const EXPERIENCE = [
  {
    org: 'CloudVerg', role: 'Founder and Principal Engineer', dates: '2023 to present', place: 'San Francisco Bay Area, CA',
    line: 'Designed, built and run more than a dozen live products and the infrastructure under them, with AI agents as the engineering team.',
    intro: 'Software company. I design, build and operate every product and the infrastructure underneath, working with AI agents as the engineering team.',
    bullets: [
      'Built and run more than a dozen live production products, including OneLifeVibe (single sign-on across a network of independent sites, a developer platform and an MCP gateway listed in the official MCP registry), PersonalAgent (an AI agent with its own sandboxed browser that a person can watch and take over), ERPSav (multi-tenant cost recovery ERP), and the Verg console (mesh networking, security, AI and infrastructure-as-code products).',
      'Run an AI-native engineering process: a planning model writes briefs and reviews the output of cheaper worker models; every change is tested, shipped in small batches and verified in production.',
      'Operate the platform myself: Linux VMs joined by a WireGuard mesh, PostgreSQL, Redis and Kafka, Cloudflare (Workers, D1, WAF, Access), self-hosted mail, uptime monitors and a public status page, guarded deploys with health checks and one-command rollback.',
      'Put a single AI gateway in front of every product with a hard monthly ceiling per product; it cut AI spend by more than 70 percent without switching a feature off.',
      'Security engineering across the fleet: OpenID Connect and OAuth 2.0, passkeys, two-step sign-in, signed webhooks, tenant isolation suites that fail any query not scoped to the signed-in workspace, admin surfaces behind zero-trust access.',
      'Payments on Stripe and PayPal with money computed only by tested deterministic rules; AI drafts words, never numbers.',
      'Accessibility to WCAG 2.2 AA and real-user Core Web Vitals tracked on every site.',
    ],
  },
  {
    org: 'Google', role: 'Senior Engineering Leader (L7), Engineering Productivity for Privacy, Safety and Security', short: 'Senior Engineering Leader (L7)', dates: 'Dec 2022 to Jun 2023', place: 'Mountain View, CA',
    line: 'Engineering productivity for privacy, safety and security teams: tooling standards, build health and release discipline.',
    bullets: [
      'Led engineering productivity work for privacy, safety and security teams: tooling standards, build health and release discipline for code that handles sensitive user data.',
      'Worked across engineering, legal and policy partners on launch readiness for changes with regulatory exposure, including staged rollouts and rehearsed rollbacks.',
      'Pushed compliance evidence collection toward automation so audit preparation came from queryable reports rather than manual gathering.',
      "Role ended in Google's January 2023 company-wide layoff of about 12,000 people.",
    ],
  },
  {
    org: 'GE Digital (now part of GE Vernova)', role: 'Senior Director, Engineering', dates: 'Jan 2019 to Dec 2022', place: 'San Ramon, CA',
    line: 'Led a global engineering organization across North America, Europe and Asia.',
    bullets: [
      'Led a global engineering organization delivering digital platforms for industrial customers, with delivery centers in North America, Europe and Asia.',
      'Directed the migration of legacy industrial applications to centrally operated cloud platform services, sequencing cutovers around plant operations and outage windows.',
      'Built the SRE and platform engineering functions: shared CI/CD, observability and incident management across product teams.',
      "Managed one of the division's larger operating budgets across hosting, cloud and platform operations, and retired overlapping services and tooling.",
      'Set delivery governance for regulated industrial customers: validation evidence, traceability and formal change control built into the pipeline.',
      'Developed engineering managers and principal engineers through planned rotation and succession.',
    ],
  },
  {
    org: 'CloudVerg', role: 'Founder and Principal Consultant', dates: '2014 to 2019', place: '',
    line: 'Founded CloudVerg. Architecture, delivery leadership and program recovery for enterprise clients.',
    bullets: ['Founded CloudVerg. Architecture, delivery leadership and program recovery for enterprise clients, until joining GE Digital in 2019.'],
  },
  {
    org: 'Agennix AG', role: 'Senior Vice President, Technology', dates: '2003 to 2014', place: '',
    line: 'Headed technology and enterprise systems for a publicly traded biopharmaceutical company.',
    bullets: [
      'Headed technology and enterprise systems for a publicly traded biopharmaceutical company: research, clinical and corporate platforms in a validated, audited environment.',
      'Built IT governance, architecture review and vendor management from an early stage.',
    ],
  },
  {
    org: 'Sceptre Pvt. Ltd., Mumbai', role: 'Founder and Principal', dates: 'Earlier', place: '',
    line: 'A software consultancy delivering custom enterprise systems. Ran it profitably for seven years.',
    bullets: ['A software consultancy delivering custom enterprise systems. Ran it profitably for seven years.'],
  },
];

export const EDUCATION = [
  "Master's degree in Computer Management, Savitribai Phule Pune University",
  'Stanford Advanced Project Management certificate (Stanford University)',
  'IPMA project management certification (International Project Management Association)',
  'Six Sigma (Caterpillar)',
];

export const SKILLS_CORE = ['Engineering leadership', 'Platform engineering', 'Site reliability engineering', 'Security and privacy engineering', 'AI agents and LLM applications', 'Model Context Protocol (MCP)', 'Cloud architecture', 'Multi-tenant SaaS', 'Identity (OIDC, OAuth 2.0, passkeys)', 'Program and delivery management'];
export const SKILLS_TOOLS = ['TypeScript', 'Node.js', 'Next.js', 'React', 'PostgreSQL', 'Redis', 'Kafka', 'Cloudflare Workers', 'Docker', 'Linux', 'WireGuard', 'OpenTofu/Terraform', 'Playwright', 'Stripe Billing', 'CI/CD', 'Observability', 'Incident management', 'FinOps', 'WCAG 2.2', 'SOC 2 and ISO 27001 readiness'];

export const WRITING = [
  ['Do We Even Need SOC 2?', 'https://www.linkedin.com/pulse/do-we-even-need-soc-2-building-coprsetr-free-map-through-mark-king-ru63c/'],
  ['Three Suppliers, Nobody Accountable', 'https://www.linkedin.com/pulse/three-suppliers-nobody-accountable-why-cloudverg-one-team-mark-king-acjvc/'],
  ['Your Business Already Lost This Money', 'https://www.linkedin.com/pulse/your-business-already-lost-money-why-i-built-cost-recovery-mark-king-9fimc/'],
];

export const KNOWS_ABOUT = ['Engineering leadership', 'Platform engineering', 'Site reliability engineering', 'Security and privacy engineering', 'AI agents', 'Large language model applications', 'Model Context Protocol', 'Cloud architecture', 'Multi-tenant SaaS', 'OpenID Connect', 'OAuth 2.0', 'Passkeys', 'WireGuard', 'PostgreSQL', 'Cloudflare', 'FinOps'];
