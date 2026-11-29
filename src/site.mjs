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

export const BIO_SHORT = "I've spent more than 20 years helping companies get technology right for the people who depend on it, across product, programs, engineering, IT, security and operations. I was Senior Vice President, Technology at a publicly listed biopharmaceutical company, led a global engineering organization at GE Digital, and worked on engineering productivity for privacy, safety and security at Google. I've founded two companies. The second, CloudVerg, began in 2014 as an advisory practice, and since 2023 I've used it to build live products with AI agents as my engineering team. I still write the briefs, review the work and carry the pager, because that keeps me close to the people who rely on it.";

export const LONG_BIO = [
  "I've spent more than 20 years leading technology for the people who depend on it. As Senior Vice President, Technology, I was part of the senior leadership team of a clinical-stage biopharmaceutical company, publicly listed from 2009, where our technology budgets, risks and compliance answered to the board, the auditors and the regulators. At GE Digital (now part of GE Vernova) I led a global engineering organization through cloud migration programs for industrial customers, along with the budget and delivery governance that came with them. At Google I worked on engineering productivity for the teams protecting privacy, safety and security.",
  "I founded CloudVerg in 2014 as a self-funded advisory practice, helping enterprise leaders with architecture and with programs that had gone off track. In 2023 I came back to it full time. Today it runs more than a dozen live products, among them the Verg console for networking, security, monitoring and compliance evidence, ERPSav for cost recovery, Coprsetr for compliance and trust, and OneLifeVibe with PersonalAgent. I take each one from the first idea to paying customers, and I work with AI agents the way I worked with my teams: a clear brief for every task, a careful review of what comes back, tests that must pass, small releases that are easy to roll back, and a firm budget for every model.",
  "What I want next is to do this alongside people again, at a startup, a growth company or an enterprise. I can lead technology, product and programs, IT, security and operations, or AI, and help a team adopt AI in a way that is quick, safe and easy to measure. I'm also open to board and advisory roles, where I can give founders, boards and investors honest, independent advice on technology, security and AI.",
];

export const LOOKING_FOR = {
  lead: "I'm looking for a full-time executive or senior leadership role in technology, and I'm open to board and advisory roles. These are the places I can help most:",
  roles: [
    'Technology leadership: CTO, CIO or head of technology, including IT and enterprise systems',
    'Product and program leadership for platform, security and AI products',
    'Security, reliability and operations: security and privacy, SRE, infrastructure and IT operations',
    'AI: strategy, platforms and products built on agents and language models',
    'Engineering leadership for platform and infrastructure teams',
    'Board and advisory: technology, security and AI advice for boards, founders and investors',
  ],
  close: "I'm a good fit for a company that wants to move faster with AI without losing its grip on cost, security or quality. I've led small founding teams and global organizations, and in both I like to stay close to the work and to the people doing it.",
  where: "I'm open to roles anywhere in the United States, on-site, hybrid or remote.",
};

export const BRING = [
  ['Executive, board and advisory', 'Strategy, budgets and capital decisions, explained clearly to executives, boards and auditors, from a founding team to a global organization.'],
  ['Product', "Understanding the customer's problem first, then pricing, shipping and measuring what actually helps them."],
  ['Programs and delivery', 'Cross-team programs that land on the date we promised, with the governance and change control auditors expect.'],
  ['IT and operations', 'Enterprise systems, vendors, budgets and incident response, with the process written down so no one person is a bottleneck.'],
  ['Security and reliability', "Identity, zero trust, tenant isolation tested on every release, and an on-call practice that respects people's sleep."],
  ['AI people can trust', 'Agents and language-model features with spending limits, a person approving anything risky, and money always calculated by tested rules.'],
];

export const PRINCIPLES = [
  ['Money is calculated, never guessed.', 'Every amount comes from tested rules. Models help with the wording, and a person approves it.'],
  ["Each customer's data stays theirs.", 'The tests fail any query that could reach outside the signed-in workspace.'],
  ['Agents ask before anything risky.', 'Sign-ins, payments and anything sent to the outside world go back to a person.'],
  ['Small releases, shipped often.', 'Health checks on every deploy, and one command to roll back.'],
  ['Built for everyone.', 'WCAG 2.2 AA on every site, because people read with screens, keyboards and screen readers in different ways.'],
  ['Cost is part of quality.', 'Every model gets a firm spending limit before it goes live.'],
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
    org: 'CloudVerg (technology advisory practice)', role: 'Founder and Principal Consultant', dates: '2014 to 2018', place: '',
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
