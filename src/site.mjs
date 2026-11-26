// Site-wide facts. Career copy comes only from content/profile.md.
export const SITE = {
  url: 'https://markdeleapking.com',
  name: 'Mark DeLeap King',
  titleLine: 'Technology executive with more than 20 years across product, programs, engineering, IT, security, AI and operations. Founder of CloudVerg. Previously Google and GE Digital. Board and advisory.',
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
  phone: '(408) 444-5708', // printed on the resume PDF only
};

export const BIO_SHORT = 'For more than 20 years I have led technology end to end: product, programs, engineering, IT, security and operations, and I still build. I was Senior Vice President, Technology at a publicly listed biopharmaceutical company, founded two companies and advised enterprise leaders through my own practice. At GE Digital I ran a global engineering organization, its cloud migration programs and its delivery governance. At Google I worked on engineering productivity for privacy, safety and security. At CloudVerg, the company I founded in 2014 and returned to in 2023, I take products from idea to live checkout: product, pricing, platform, security, growth and support, with AI agents as my engineering team.';

export const LONG_BIO = [
  'For more than 20 years I have led technology end to end: product, programs, engineering, IT, security and operations. As Senior Vice President, Technology I sat on the senior leadership team of a clinical-stage biopharmaceutical company, publicly listed from 2009, where technology budgets, risk and compliance were held to board, auditor and regulator scrutiny. I founded CloudVerg in 2014 as a self-funded advisory practice for enterprise leaders, ran a global engineering organization with its cloud migration programs, budget and delivery governance as a Senior Director at GE Digital (now part of GE Vernova), and worked on engineering productivity for privacy, safety and security at Google.',
  'In 2023 I returned to CloudVerg full time. There I take products from idea to live checkout: product and pricing, programs and delivery, platform and security, growth and customer support. It runs more than a dozen live products, among them the Verg console for networking, security, monitoring and compliance evidence, ERPSav for cost recovery, Coprsetr for compliance and trust, and OneLifeVibe with PersonalAgent. CloudVerg is founder-led, with AI agents as the engineering team: a written brief for every task, review of everything they produce, tests that must pass, small releases with one-command rollback, and a hard spending cap on every model.',
  'That is the work I want to do next with a team, at a startup, a growth company or an enterprise: lead technology, product and programs, IT, security and operations, or AI, and help the organization adopt AI agents in a way that is fast, safe and measurable. I also take on selected board and advisory work: plain, independent advice on technology, security and AI for boards, founders and investors.',
];

export const LOOKING_FOR = {
  lead: 'A full-time executive or senior leadership role in technology, and selected board and advisory roles. The work I do well:',
  roles: [
    'Technology leadership: CTO, CIO or head of technology at a startup or growth company, including IT and enterprise systems',
    'Product and program leadership: product management, technical programs and delivery for platform, security and AI products',
    'Security, reliability and operations: security and privacy, SRE, infrastructure and IT operations',
    'AI: strategy, platform and product for agents and LLM applications',
    'Engineering leadership: platform and infrastructure organizations',
    'Board and advisory: technology, security and AI advisor to boards, founders and investors',
  ],
  close: 'I am most useful to a company that wants to ship faster and safer with AI agents in the loop, without losing control of cost, security or quality. I am comfortable leading a small founding team or a global organization, and I stay hands-on in both.',
  where: 'Open to roles anywhere in the United States: on-site, hybrid or remote.',
};

export const BRING = [
  ['Product', 'Finding the problem, pricing it, shipping it and measuring it, from idea to live checkout.'],
  ['Programs and delivery', 'Cross-team programs run to a date, with governance, traceability and change control that auditors accept.'],
  ['IT and operations', 'Enterprise systems, vendors, budgets, incident response and written, repeatable process.'],
  ['Security and reliability', 'Identity, zero trust, tenant isolation tested on every release, SRE practice and on-call.'],
  ['AI that survives production', 'Agents and LLM applications with cost control, human approval for anything risky, and money computed by rules, not models.'],
  ['Executive, board and advisory', 'Strategy, budgets and capital allocation, with risk and investment cases put plainly to executives, boards and auditors. From a founding team to a global organization.'],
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
    intro: 'Founder-led software company. I own every product end to end, from product and pricing to platform, security and support, with AI agents as the engineering team.',
    bullets: [
      "Take products from idea to live checkout, including the Verg console (mesh networking, security, AI and infrastructure as code), ERPSav (multi-tenant cost recovery software), OneLifeVibe (single sign-on and an MCP gateway for AI assistants) and PersonalAgent (an AI agent in a sandboxed browser that a person can watch and take over).",
      "Run engineering as an AI-native team: a planning model writes briefs and reviews the work of cheaper worker models; every change is tested, shipped in small batches and verified in production.",
      "Operate the platform and carry the pager: Linux VMs on a WireGuard mesh, PostgreSQL, Redis, Kafka, Cloudflare, uptime monitors and a public status page, guarded deploys with one-command rollback. One AI gateway with a ceiling per product cut AI spend by more than 70 percent with no feature switched off.",
      "Security and money paths: OpenID Connect and OAuth 2.0, passkeys, tenant isolation tests on every deploy, zero-trust admin access; Stripe and PayPal with every amount computed by tested deterministic rules.",
    ],
  },
  {
    org: 'Google', role: 'Senior Engineering Leader (L7), Engineering Productivity for Privacy, Safety and Security', short: 'Senior Engineering Leader (L7)', dates: 'Dec 2022 to Jun 2023', place: '',
    line: 'Engineering productivity for privacy, safety and security teams: tooling standards, build health and release discipline.',
    bullets: [
      "Led engineering productivity for privacy, safety and security teams: tooling standards, build health and release discipline for code that handles sensitive user data.",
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
    line: 'Founded CloudVerg as a self-funded technology advisory practice: architecture, delivery leadership and program recovery for enterprise leaders.',
    bullets: ["Founded CloudVerg as a self-funded technology advisory practice: advised enterprise leaders on architecture, delivery and the recovery of troubled programs, until joining GE Digital in January 2019."],
  },
  {
    org: 'Agennix (Agennix Incorporated; Agennix AG from 2009)', role: 'Senior Vice President, Technology', dates: '2003 to 2014', place: '',
    line: 'Headed technology and enterprise systems for a clinical-stage biopharmaceutical company, publicly listed from 2009.',
    bullets: [
      "Headed technology and enterprise systems for a clinical-stage biopharmaceutical company, publicly listed from 2009: research, clinical and corporate platforms in a validated, audited environment.",
      'Member of the senior leadership team: technology strategy, budgets, risk and compliance, held to board, auditor and regulator scrutiny.',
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

export const SKILLS_CORE = ['Executive and technology leadership', 'Board and advisory', 'Product management', 'Program and delivery management', 'IT and enterprise systems', 'Security and privacy', 'Site reliability and operations', 'AI strategy, agents and LLM applications', 'Engineering leadership', 'Cloud and platform architecture', 'Budgets, capital allocation and governance', 'Customer and stakeholder management', 'Growth: SEO, content and lifecycle email'];
export const SKILLS_TOOLS = ['TypeScript', 'Node.js', 'Next.js', 'React', 'PostgreSQL', 'Redis', 'Kafka', 'Cloudflare Workers', 'Docker', 'Linux', 'WireGuard', 'OpenTofu/Terraform', 'Playwright', 'Stripe Billing', 'CI/CD', 'Observability', 'Incident management', 'FinOps', 'WCAG 2.2', 'SOC 2 and ISO 27001 readiness'];

export const WRITING = [
  ['Running AI agents like an engineering team: five lessons', 'https://www.linkedin.com/feed/update/urn:li:activity:7531591622619369472/'],
  ['Do We Even Need SOC 2?', 'https://www.linkedin.com/pulse/do-we-even-need-soc-2-building-coprsetr-free-map-through-mark-king-ru63c/'],
  ['Three Suppliers, Nobody Accountable', 'https://www.linkedin.com/pulse/three-suppliers-nobody-accountable-why-cloudverg-one-team-mark-king-acjvc/'],
  ['Your Business Already Lost This Money', 'https://www.linkedin.com/pulse/your-business-already-lost-money-why-i-built-cost-recovery-mark-king-9fimc/'],
];

export const KNOWS_ABOUT = ['Executive leadership', 'Technology strategy', 'Board advisory', 'Capital allocation', 'Risk management', 'Technology leadership', 'Product management', 'Program management', 'IT management', 'Operations management', 'Security and privacy', 'Engineering leadership', 'Platform engineering', 'Site reliability engineering', 'Security and privacy engineering', 'AI agents', 'Large language model applications', 'Model Context Protocol', 'Cloud architecture', 'Multi-tenant SaaS', 'OpenID Connect', 'OAuth 2.0', 'Passkeys', 'WireGuard', 'PostgreSQL', 'Cloudflare', 'FinOps'];
