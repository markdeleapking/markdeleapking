// Site-wide facts. Career copy comes only from content/profile.md.
export const SITE = {
  url: 'https://markdeleapking.com',
  name: 'Mark DeLeap King',
  titleLine: 'Engineering leader for platform, reliability, security and AI. Founder of CloudVerg. Previously Google and GE Digital.',
  jobTitle: 'Founder, CloudVerg',
  location: 'United States',
  linkedin: 'https://www.linkedin.com/in/markdeleap/',
  linkedinShort: 'linkedin.com/in/markdeleap',
  company: 'https://cloudverg.com',
  companyContact: 'https://cloudverg.com/contact/',
  book: 'https://a.co/d/0erwdVVt',
  pdf: '/Mark-DeLeap-King-Resume.pdf',
  // Set CONTACT_EMAIL in build.mjs; this object receives it as SITE.email.
  email: '',
};

export const BIO_SHORT = 'I have led engineering organizations, and I still build. At GE Digital I ran a global engineering organization. At Google I joined engineering productivity for privacy, safety and security. At CloudVerg, the company I founded in 2014 and returned to in 2023, I design, build and run more than a dozen live products, using AI agents as my engineering team and holding them to the standards I held my human teams to.';

export const LONG_BIO = [
  'I have spent my career making engineering organizations deliver: as the technology head of a clinical-stage biopharmaceutical company, as the founder of CloudVerg from 2014, as a Senior Director at GE Digital (now part of GE Vernova) leading engineering teams across North America, Europe and Asia, and at Google on engineering productivity for privacy, safety and security.',
  'In 2023 I returned to CloudVerg full time and went back to building. It is my company, and it is also my proof of how software gets built now. I run more than a dozen live products on it: a single sign-on network with an MCP gateway for AI assistants, an AI agent that works in its own sandboxed browser, a multi-tenant cost recovery ERP, a networking and security console, and a group of community sites. CloudVerg is founder-led. The engineering team is a set of AI agents that I direct the way I directed human teams: a written brief for every task, a planner model that reviews what worker models produce, tests and tenant-isolation checks that must pass, small releases with health checks and one-command rollback, and hard spending caps on every model.',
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
  close: 'I am most useful to a company that wants to ship faster and safer with AI agents in the loop, without losing control of cost, security or quality. I am comfortable leading a small founding team or a global organization, and I stay hands-on in both.',
  where: 'Open to roles anywhere in the United States: on-site, hybrid or remote.',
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
    org: 'CloudVerg', role: 'Founder and Principal Engineer', dates: 'Jul 2023 to present', place: '',
    line: 'Designed, built and run a portfolio of live products and the infrastructure under them, with AI agents as the engineering team.',
    intro: 'Software company. I design, build and operate every product and the infrastructure underneath, working with AI agents as the engineering team.',
    bullets: [
      "Design, build and operate a portfolio of live products, including the Verg console (mesh networking, security, AI and infrastructure as code), ERPSav (multi-tenant cost recovery software), OneLifeVibe (single sign-on and an MCP gateway for AI assistants) and PersonalAgent (an AI agent in a sandboxed browser that a person can watch and take over).",
      "Run engineering as an AI-native team: a planning model writes briefs and reviews the work of cheaper worker models; every change is tested, shipped in small batches and verified in production.",
      "Operate the platform and carry the pager: Linux VMs on a WireGuard mesh, PostgreSQL, Redis, Kafka, Cloudflare, uptime monitors and a public status page, guarded deploys with one-command rollback. One AI gateway with a ceiling per product cut AI spend by more than 70 percent with no feature switched off.",
      "Security and money paths: OpenID Connect and OAuth 2.0, passkeys, tenant isolation tests on every deploy, zero-trust admin access; Stripe and PayPal with every amount computed by tested deterministic rules.",
    ],
  },
  {
    org: 'Google', role: 'Senior Engineering Leader (L7), Engineering Productivity for Privacy, Safety and Security', short: 'Senior Engineering Leader (L7)', dates: 'Dec 2022 to Jun 2023', place: '',
    line: 'Engineering productivity for privacy, safety and security teams: tooling standards, build health and release discipline.',
    bullets: [
      "Joined to lead engineering productivity for privacy, safety and security teams: tooling standards, build health and release discipline for code that handles sensitive user data.",
      "Position eliminated in Google's January 2023 company-wide layoff of about 12,000 people.",
    ],
  },
  {
    org: 'GE Digital (now part of GE Vernova)', role: 'Senior Director, Engineering', dates: 'Jan 2019 to Dec 2022', place: '',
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
    org: 'CloudVerg (independent consulting practice)', role: 'Founder and Principal Consultant', dates: '2014 to 2018', place: '',
    line: 'Founded CloudVerg. Architecture, delivery leadership and program recovery for enterprise clients.',
    bullets: ["Founded CloudVerg. Architecture, delivery leadership and program recovery for enterprise clients, until joining GE Digital in January 2019."],
  },
  {
    org: 'Agennix (Agennix Incorporated; Agennix AG from 2009)', role: 'Senior Vice President, Technology', dates: '2003 to 2014', place: '',
    line: 'Headed technology and enterprise systems for a clinical-stage biopharmaceutical company, publicly listed from 2009.',
    bullets: [
      "Headed technology and enterprise systems for a clinical-stage biopharmaceutical company, publicly listed from 2009: research, clinical and corporate platforms in a validated, audited environment.",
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
  "Master's degree in Computer Management, SPPU University",
  'Stanford Advanced Project Management certificate (Stanford University)',
  'IPMA project management certification (International Project Management Association)',
  'Six Sigma (Caterpillar)',
];

export const SKILLS_CORE = ['Engineering leadership', 'Platform engineering', 'Site reliability engineering', 'Security and privacy engineering', 'AI agents and LLM applications', 'Model Context Protocol (MCP)', 'Cloud architecture', 'Multi-tenant SaaS', 'Identity (OIDC, OAuth 2.0, passkeys)', 'Program and delivery management'];
export const SKILLS_TOOLS = ['TypeScript', 'Node.js', 'Next.js', 'React', 'PostgreSQL', 'Redis', 'Kafka', 'Cloudflare Workers', 'Docker', 'Linux', 'WireGuard', 'OpenTofu/Terraform', 'Playwright', 'Stripe Billing', 'CI/CD', 'Observability', 'Incident management', 'FinOps', 'WCAG 2.2', 'SOC 2 and ISO 27001 readiness'];

export const WRITING = [
  ['Running AI agents like an engineering team: five lessons', 'https://www.linkedin.com/feed/update/urn:li:activity:7531591622619369472/'],
  ['Do We Even Need SOC 2?', 'https://www.linkedin.com/pulse/do-we-even-need-soc-2-building-coprsetr-free-map-through-mark-king-ru63c/'],
  ['Three Suppliers, Nobody Accountable', 'https://www.linkedin.com/pulse/three-suppliers-nobody-accountable-why-cloudverg-one-team-mark-king-acjvc/'],
  ['Your Business Already Lost This Money', 'https://www.linkedin.com/pulse/your-business-already-lost-money-why-i-built-cost-recovery-mark-king-9fimc/'],
];

export const KNOWS_ABOUT = ['Engineering leadership', 'Platform engineering', 'Site reliability engineering', 'Security and privacy engineering', 'AI agents', 'Large language model applications', 'Model Context Protocol', 'Cloud architecture', 'Multi-tenant SaaS', 'OpenID Connect', 'OAuth 2.0', 'Passkeys', 'WireGuard', 'PostgreSQL', 'Cloudflare', 'FinOps'];
