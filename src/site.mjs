// Site-wide facts. Career copy comes only from content/profile.md.
export const SITE = {
  url: 'https://markdeleapking.com',
  name: 'Mark King',
  fullName: 'Mark DeLeap King', // legal full name; the book is published under it
  fullNameTitle: 'Mark Deleap King', // the spelling people type into search
  titleLine: 'Executive and advisor with more than 30 years across business, product, technology, programs, process, security, AI and operations. Previously Google, GE Digital and Senior Vice President, Technology at a listed biopharmaceutical company. Board and advisory.',
  jobTitle: 'Executive and advisor',
  location: 'United States',
  linkedin: 'https://www.linkedin.com/in/markdeleap/',
  linkedinShort: 'linkedin.com/in/markdeleap',
  github: 'https://github.com/markdeleapking',
  githubShort: 'github.com/markdeleapking',
  x: 'https://x.com/markdeleapking',
  medium: 'https://medium.com/@markdeleapking',
  theorg: 'https://theorg.com/org/cloudverg/person/mark-king',
  company: 'https://cloudverg.com',
  companyContact: 'https://cloudverg.com/contact/',
  book: 'https://a.co/d/0erwdVVt',
  pdf: '/Mark-DeLeap-King-Resume.pdf',
  // Set CONTACT_EMAIL in build.mjs; this object receives it as SITE.email.
  email: '',
  phone: '(408) 444-5708', // printed on the resume PDF only
};

export const BIO_SHORT = "For more than 30 years I've led across business, product, technology, programs, process and security for the people who depend on it. I was Senior Vice President, Technology at a publicly listed biopharmaceutical company, on the senior leadership team and answering to the board, the auditors and the regulators. I led a global engineering organization at GE Digital and engineering productivity for privacy, safety and security teams at Google. Most recently I've been building live software products hands-on with AI agents as the engineering team, which keeps my judgement current on what AI can and cannot do safely.";

export const LONG_BIO = [
  "I've spent more than 30 years leading technology for the people who depend on it. As Senior Vice President, Technology, I was part of the senior leadership team of a clinical-stage biopharmaceutical company, publicly listed from 2009, where our technology budgets, risks and compliance answered to the board, auditors and regulators. At GE Digital (now part of GE Vernova) I led a global engineering organization through cloud migration programs for industrial customers, along with the budget and delivery governance that came with them. At Google I worked on engineering productivity for the teams protecting privacy, safety and security.",
  "I started CloudVerg in 2014 as a self-funded advisory practice, helping enterprise leaders with architecture and with programs that had gone off track. In 2023 I returned to CloudVerg to build its products. Today it runs more than a dozen live products, among them the Verg console for networking, security, monitoring and compliance evidence, ERPSav for cost recovery, Coprsetr for compliance and trust, and OneLifeVibe with PersonalAgent. I take each one from the first idea to a live product with checkout and support, and I work with AI agents the way I worked with my teams. Every task gets a clear brief, and what comes back gets a careful review. Tests have to pass, releases are small and easy to roll back, and every model has a firm budget.",
  "I work with companies and boards in three ways: as an executive, as an advisor on a focused question, and as an independent voice on technology, cyber risk and AI. The executive roles I take on lead technology, product and programs, security and operations, or AI, at startups, growth companies and enterprises. In each of them a big part of the job is helping a team bring in AI quickly and safely, in a way everyone can measure.",
];

export const LOOKING_FOR = {
  lead: 'Executive and senior leadership roles in technology, and board and advisory roles. The places I help most:',
  roles: [
    'Technology leadership: CTO, CIO or head of technology, including IT and enterprise systems',
    'Product and program leadership for platform, security and AI products',
    'Security, reliability and operations: security and privacy, SRE, infrastructure and IT operations',
    'AI: strategy, platforms and products built on agents and language models',
    'Engineering leadership for platform and infrastructure teams',
    'Board and advisory: technology, security and AI advice for boards, founders and investors',
  ],
  close: "I'd suit a company that wants to move faster with AI and keep a hold on cost, security and quality. I've led small founding teams and global organizations, and in both I stay close to the work and the people doing it.",
  where: 'Based in the United States. On-site, hybrid or remote.',
};

export const BRING = [
  ['Executive, board and advisory', 'Strategy, budgets and capital decisions, explained clearly to executives, boards and auditors, from a founding team to a global organization.'],
  ['Product', "Starting with the customer's problem, then pricing, shipping and measuring what helps them."],
  ['Programs and delivery', 'Cross-team programs that land on the date we promised, with the governance and change control auditors expect.'],
  ['IT and operations', 'Enterprise systems, vendors, budgets and incident response, with the process written down so no one person is a bottleneck.'],
  ['Security and reliability', "Identity, zero trust, tenant isolation tested on every release, and an on-call practice that respects people's sleep."],
  ['AI people can trust', 'Agents and language-model features with spending limits, a person approving anything risky, and money always calculated by tested rules.'],
];

export const PRINCIPLES = [
  ['A model never does the math.', 'Every amount comes from tested rules. Models help with the wording, and a person approves it.'],
  ["Customers only see their own data.", 'The tests fail any query that could reach outside the signed-in workspace.'],
  ['Agents ask before anything risky.', 'Sign-ins, payments and anything sent to the outside world go back to a person.'],
  ['Small releases, shipped often.', 'Health checks on every deploy, and one command to roll back.'],
  ['Anyone can use it.', 'I build to WCAG 2.2 AA and check pages with automated accessibility tests and a keyboard, because people get around in different ways.'],
  ['Every model has a spending limit.', 'The limit is set before it goes live.'],
];

export const EXPERIENCE = [
  {
    org: 'CloudVerg', role: 'Senior Leader', dates: 'Jul 2023 to present', place: '',
    line: 'Designed, built and run a portfolio of live products and the infrastructure under them, with AI agents as the engineering team.',
    intro: 'Hands-on product and engineering work: I build and run live software products, from pricing through platform, security and support, with AI agents as the engineering team.',
    bullets: [
      "Take products from idea to live checkout, among them the Verg console (mesh networking, security, AI and infrastructure as code), ERPSav (multi-tenant cost recovery software), OneLifeVibe (single sign-on and an MCP gateway for AI assistants) and PersonalAgent (an AI agent in a sandboxed browser that a person can watch and take over).",
      "Run engineering with AI agents. A planning model writes briefs and reviews the work of cheaper worker models, and every change is tested, shipped in small batches and verified in production.",
      "Operate the platform and carry the pager. It runs on Linux VMs on a WireGuard mesh, with PostgreSQL, Redis, Kafka, Cloudflare, uptime monitors, a public status page and guarded deploys with one-command rollback. One AI gateway with a ceiling per product cut AI spend by more than 70 percent with no feature switched off.",
      "Security and money paths: OpenID Connect and OAuth 2.0, passkeys, tenant isolation tests on every deploy and zero-trust admin access. Stripe and PayPal with every amount computed by tested deterministic rules.",
    ],
  },
  {
    org: 'Google', role: 'Senior Engineering Leader (L7), Engineering Productivity for Privacy, Safety and Security', short: 'Senior Engineering Leader (L7)', dates: 'Dec 2022 to Jun 2023', place: '',
    line: 'Engineering productivity for privacy, safety and security teams: tooling standards, build health and release discipline.',
    bullets: [
      'Change failure rates fell 35 percent, repeat incidents 44 percent and critical cloud misconfigurations 47 percent.',
      "Led engineering productivity for privacy, safety and security teams: tooling standards, build health and release discipline for code that handles sensitive user data.",
          "Owned reliability and incident readiness for critical internal platforms behind privacy and safety work, and built automation that collects compliance evidence across thousands of production services.",
      "Introduced AI-assisted engineering, including code review and test generation with language models, under strict data governance.",
],
  },
  {
    org: 'GE Digital (now part of GE Vernova)', role: 'Senior Director, Engineering', dates: 'Jan 2019 to Dec 2022', place: '',
    line: 'Led a global engineering organization across North America, Europe and Asia.',
    bullets: [
      'Cut repeat incidents of the same class by 45 percent, customer-impacting outages by 38 percent and lead time for changes by 52 percent; release predictability reached 92 percent.',
      'Led a global engineering organization delivering digital platforms for industrial customers, with delivery centers in North America, Europe and Asia. GE Digital\'s grid software served more than 40 percent of the world\'s transmission utilities, and its manufacturing software ran in about 20,000 plants.',
      'Directed the migration of legacy industrial applications to centrally operated cloud platform services, sequencing cutovers around plant operations and outage windows.',
      'Built the SRE and platform engineering functions: shared CI/CD, observability and incident management across product teams.',
      "Managed one of the division's larger operating budgets across hosting, cloud and platform operations, and retired overlapping services and tooling.",
      'Set delivery governance for regulated industrial customers: validation evidence, traceability and formal change control built into the pipeline.',
      'Developed engineering managers and principal engineers through planned rotation and succession.',
    ],
  },
  {
    org: 'CloudVerg (technology advisory practice)', role: 'Senior Leader', dates: '2014 to 2018', place: '',
    line: 'Led CloudVerg, a self-funded technology advisory practice: architecture, delivery leadership and program recovery for enterprise leaders.',
    bullets: ["Led CloudVerg, a self-funded technology advisory practice, and advised enterprise leaders on architecture, delivery and the recovery of troubled programs until joining GE Digital in January 2019."],
  },
  {
    org: 'Agennix (Agennix Incorporated; Agennix AG from 2009)', role: 'Senior Vice President, Technology', dates: '2003 to 2014', place: '',
    line: 'Headed technology and enterprise systems for a clinical-stage biopharmaceutical company, publicly listed from 2009.',
    bullets: [
      'Kept 100 percent audit readiness across inspections through threefold growth in study data; release predictability improved 36 percent and operating costs fell 19 percent.',
      "Headed technology and enterprise systems for a clinical-stage biopharmaceutical company, publicly listed from 2009: research, clinical and corporate platforms in a validated, audited environment, supporting a 742-patient global phase III trial across more than 160 sites.",
      'Member of the senior leadership team, responsible for technology strategy, budgets, risk and compliance under board, auditor and regulator scrutiny.',
      'Built IT governance, architecture review and vendor management from an early stage.',
    ],
  },
  {
    org: 'Sceptre Pvt. Ltd.', role: 'Founder and Principal', dates: '1996 to 2003', place: '',
    line: 'A software consultancy delivering custom enterprise systems. Ran it profitably for seven years.',
    bullets: ['A software consultancy delivering custom enterprise systems. Ran it profitably for seven years.', 'Served more than 40 clients with repeat business above 85 percent and 98 percent of milestones delivered on schedule.'],
  },
];

export const EDUCATION = [
  "Master's degree in Computer Management, SPPU University",
  'Stanford Advanced Project Management certificate (Stanford University)',
  'IPMA project management certification (International Project Management Association)',
  'Six Sigma (Caterpillar)',
  'Novell networking certification (Standard Networks)',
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
