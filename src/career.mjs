// Career, leadership, advisory and "now" copy. Owned by the brain session; page code only reads it.
// Facts come only from content/profile.md. Voice: content/voice.md (owner 2026-11-29: written by a person, no AI patterns).
// Context paragraphs describe the setting of a role (what that kind of company demands); they add no claim about results.

export const HOME = {
  positioning: "I've spent my career helping companies grow: shaping the product, running the programs and processes that deliver it, and keeping the technology and the business secure. These days that includes running CloudVerg, where AI agents are the engineering team. I review their work and hold the budget.",
  currently: 'Building products with AI agents, writing about leadership, security and AI, and talking with companies about executive roles.',
  proof: [
    ['30+', 'years leading technology'],
    ['SVP', 'Technology at a publicly listed company'],
    ['20+', 'years in senior leadership roles'],
    ['3', 'continents of delivery centers led at GE Digital'],
    ['12+', 'live products built hands-on with AI agents'],
  ],
  ways: [
    { h: 'Executive roles', t: "Leading technology, product and programs, security and operations, or AI. I've led a founding team, a listed company's technology and a global engineering organization.", href: '/advisory/#executive' },
    { h: 'Contract and part-time roles', t: "A senior technology leader for a few months, or a few days a week, while you hire, fix something or grow.", href: '/advisory/#contract' },
    { h: 'Advisory work', t: "A focused look at one hard question, like an AI rollout, a security program or a project that's slipping, with a written plan at the end.", href: '/advisory/#advisory' },
    { h: 'Board conversations', t: "An outside view on technology, cyber risk and AI for boards, founders and investors, from someone who's had to answer to a board.", href: '/advisory/#board' },
  ],
};

export const ROLES = [
  {
    id: 'cloudverg', org: 'CloudVerg', role: 'Senior Leader', dates: 'Jul 2023 to present', sector: 'Software company',
    summary: 'In 2023 I went back to the company I started in 2014 and set out to find out for myself how far AI agents can go in real software work. CloudVerg now runs more than a dozen live products, built and operated with agents as the engineering team. I still make every decision that carries risk.',
    context: [
      "Most companies I talk to are still deciding what AI agents should be allowed to do. I didn't want to answer that from a slide deck. I wanted live products, live checkout and a pager that actually goes off.",
      'I decide what we build, write the brief for each piece of work, review what comes back, approve anything risky and take the calls at night. The agents handle the volume, inside rules I wrote down.',
    ],
    mandate: [
      'Take each product from the first idea to a live product with checkout, support and someone on call, including pricing, security and growth.',
      'Work out an operating model for AI agents that holds up on quality, security and cost.',
      'Run the infrastructure under every product and keep it healthy.',
    ],
    did: [
      ['Built a portfolio of products.', 'The Verg console covers networking, security, monitoring, infrastructure as code and compliance evidence. ERPSav finds money a business has already overpaid. Coprsetr maps out compliance and trust. OneLifeVibe gives a network of sites one sign-on and an MCP gateway for AI assistants, and GENIE is an AI agent with its own sandboxed browser that a person can watch and take over.'],
      ['Wrote the operating model for the agents.', "A planning model writes a brief for every task and reviews what the cheaper worker models produce. Nothing is done until someone has looked at the diff, the test run, a request against production or a screenshot."],
      ['Ran the platform and carried the pager.', 'Linux servers on a private WireGuard mesh, with PostgreSQL, Redis, Kafka and Cloudflare. Uptime monitors and a public status page watch it, and every deploy is guarded and can be rolled back with one command. Backups run through a separate offline process.'],
      ['Capped AI spend.', 'I put one AI gateway in front of every model, with a limit for each product. Spend fell by more than 70 percent and no feature had to be switched off.'],
      ['Kept sign-in and payments strict.', 'OpenID Connect and OAuth 2.0, passkeys and two-step sign-in. Tests check tenant isolation on every deploy, admin pages sit behind zero-trust access, and every amount in Stripe is worked out by tested rules.'],
      ['Did the growth work as well.', 'Search and content, lifecycle email and some small paid search campaigns. I judge them by sign-ups and paying customers, and traffic on its own tells me very little.'],
      ['Set up the SRE practice.', 'Service-level objectives, blameless incident reviews and monitors that start from what a customer sees.'],
      ['Made secure development the default.', 'Threat modeling for anything touching sign-in or money, dependency scanning, and release gates that every service has to pass.'],
      ['Ran planning, budgets and vendors.', 'As the senior technology leader I plan the roadmap, set the budget and manage every vendor and provider the products depend on.'],
      ['Set the API and integration approach.', 'Versioned contracts and documented onboarding for the connectors that let products and AI assistants work with each other.'],
    ],
    learned: [
      "An agent sounds just as sure of itself when it's wrong as when it's right. So the skills that matter most are the ones I learned leading people: write a clear brief, review the work properly, and check before you call it done.",
      "I also stopped treating cost as somebody else's problem. A feature that's cheap to run stays on. One that surprises the budget usually gets turned off by someone who never used it.",
    ],
    skills: ['Product management', 'AI agents and LLM applications', 'Model Context Protocol', 'Platform and SRE', 'Identity and security', 'Multi-tenant SaaS', 'Payments', 'FinOps', 'Growth'],
  },
  {
    id: 'google', org: 'Google', role: 'Senior Engineering Leader (L7), Engineering Productivity for Privacy, Safety and Security', dates: 'Dec 2022 to Jun 2023', sector: 'Technology',
    summary: 'I led engineering productivity for the teams that protect privacy, safety and security for users.',
    context: [
      'Google runs 15 products used by more than half a billion people each, six of them by more than 2 billion (Google, September 2023). These teams write code that handles sensitive user data. When their build is slow or a release process is unclear, the cost is more than lost time, because shortcuts start to look tempting in code where they are dangerous.',
    ],
    mandate: [
      'Lead engineering productivity for the privacy, safety and security teams.',
      'Raise the bar on tooling, build health and how code gets released.',
      'Keep the platforms behind privacy and safety work reliable and ready for incidents.',
    ],
    did: [
      ['By the numbers.', 'Change failure rates fell by 35 percent, repeat incidents by 44 percent and high-severity incidents by 28 percent. Critical cloud misconfigurations dropped by 47 percent and repeat vulnerability classes by 36 percent. Adoption of protective features rose by 27 percent, median check latency fell by 26 percent, and preparing leadership risk reports took 45 percent less time.'],
      ['Tooling standards.', 'Shared expectations for how these teams build, test and review their code.'],
      ['Build health.', 'Keeping the builds and tests engineers rely on every day trustworthy, so a passing result means something.'],
      ['Release discipline.', 'A release practice for sensitive code that was clear enough to repeat every time.'],
      ['Reliability and incident readiness.', 'Owned reliability and incident readiness for critical internal platforms behind privacy and safety work.'],
      ['Compliance evidence, automated.', 'Built automation that collects compliance evidence across a large and varied production environment with thousands of services.'],
      ['Standards for sensitive data.', 'Drove standards for logging, retention and access control on production systems that handle sensitive information.'],
      ['AI in the engineering workflow.', 'Introduced AI-assisted engineering, including code review and test generation with language models, under strict data governance.'],
      ['Launches with regulatory exposure.', 'Partnered with product and policy leaders on launches that carried regulatory exposure in several jurisdictions.'],
      ['Work across many teams.', 'Directed engineering efforts that spanned security engineering, privacy tooling and production operations across partner teams, and mentored senior engineers and managers to build succession depth.'],
    ],
    learned: [
      "When productivity work goes well, engineers mostly don't notice it. The best ways I found to measure it were to ask them, and to watch how long a change takes to reach users safely.",
    ],
    skills: ['Engineering productivity', 'Build and release engineering', 'Privacy and security engineering', 'Developer experience'],
  },
  {
    id: 'ge-digital', org: 'GE Digital', role: 'Senior Director, Engineering', dates: 'Jan 2019 to Dec 2022', sector: 'Enterprise software and cloud platforms',
    summary: 'I led a global engineering organization building digital platforms for enterprise customers, with delivery centers in North America, Europe and Asia. A big part of those years was moving legacy applications onto cloud platform services.',
    context: [
      "Customers ran their daily operations on this software. Pick the wrong hour for a cutover and their work stops. Many of them also have formal change control, so a migration is an operations and trust problem as much as an engineering one.",
      'Our teams were spread over three continents, which meant we leaned hard on written standards and shared platforms. A team in one time zone had to be able to pick up where another had stopped.',
      "The scale was large: many products, customers around the world, and software that had to stay up while it was being changed.",
    ],
    mandate: [
      'Lead the engineering organization and what it delivered to enterprise customers.',
      'Move legacy applications onto centrally run cloud platform services.',
      'Build platform and reliability functions that every product team could share.',
      'Own a large operating budget across hosting, cloud and platform operations.',
    ],
    did: [
      ['By the numbers.', 'Repeat incidents of the same class fell by 45 percent, customer-impacting outages by 38 percent and production defects by 34 percent. Lead time for changes dropped by 52 percent, deployment risk and cycle time by 45 percent, and release predictability reached 92 percent across the portfolio. Overdue critical and high vulnerabilities fell by 51 percent and high-risk configuration findings by 44 percent, and succession planning produced ready-now successors for 85 percent of critical positions.'],
      ['Directed the cloud migration.', 'We planned each cutover around customer operations and agreed change windows, so customers kept running while their applications moved.'],
      ['Built the SRE and platform engineering functions.', 'Shared CI/CD, observability and incident management, so product teams stopped building their own versions of each.'],
      ["Ran one of the division's larger operating budgets.", 'It covered hosting, cloud and platform operations, and along the way we retired services and tools that overlapped.'],
      ['Set delivery governance for audited customers.', 'Test evidence, traceability and formal change control were built into the pipeline, instead of being pulled together by hand at the end.'],
      ['Grew the next layer of leaders.', 'Engineering managers and principal engineers developed through planned rotation and succession.'],
      ['Ran delivery centers as one organization.', 'North America, Europe and Asia worked to common standards with shared accountability, so work could move between time zones.'],
      ['Modernized the data platform.', 'Streaming ingestion, storage and analytics services for data-heavy workloads.'],
      ['Spoke for engineering at the executive table.', 'Represented engineering in executive forums on privacy and security posture, risk and investment priorities.'],
      ['Worked closely with product and commercial teams.', 'On strategy, roadmap commitments and escalations from strategic customers.'],
    ],
    learned: [
      "Engineers will put up with change control that happens while they work. If it shows up as a form at the end, they'll find a way around it. So I put governance in the pipeline.",
      "I also learned that a migration plan is mostly a calendar of other people's constraints. The customer's calendar picks the cutover date, and the engineering backlog has to fit around it.",
    ],
    skills: ['Engineering leadership', 'Cloud migration', 'SRE and platform engineering', 'Budget ownership', 'Delivery governance', 'Global teams', 'Leadership development'],
  },
  {
    id: 'advisory', org: 'CloudVerg (technology advisory practice)', role: 'Senior Leader', dates: '2014 to 2018', sector: 'Technology advisory',
    summary: 'I started CloudVerg as a self-funded advisory practice. I advised enterprise leaders on architecture, delivery and getting troubled programs back on track, until I joined GE Digital in January 2019.',
    context: [
      "Leaders tend to call for outside help when a program is late or over budget, or stuck between vendors who each blame the other. Often someone inside already knows what's wrong, but saying it out loud has become political.",
    ],
    mandate: [
      'Give enterprise leaders an independent view of their architecture and delivery.',
      'Help troubled programs get back to a plan people believed in.',
    ],
    did: [
      ['Architecture advice.', 'Reviews of how the systems fit together and where they were likely to break, written for the people who had to make the call.'],
      ['Delivery leadership.', 'Clear ownership, a plan that matched reality and reporting that told the truth.'],
      ['Program recovery.', 'An independent assessment of programs that had drifted, then a new plan that both the sponsors and the teams could commit to.'],
    ],
    learned: [
      "In my experience a troubled program rarely lacks effort. What it usually lacks is one person who's clearly accountable, a plan that matches what's happening, and someone willing to say so early.",
    ],
    skills: ['Technology advisory', 'Architecture review', 'Program recovery', 'Vendor accountability', 'Executive communication'],
  },
  {
    id: 'agennix', org: 'Agennix (Agennix Incorporated; Agennix AG from 2009)', role: 'Senior Vice President, Technology', dates: '2003 to 2014', sector: 'Enterprise technology, publicly listed from 2009',
    summary: 'I headed technology and enterprise systems for the company and sat on its senior leadership team. Our technology budgets, risks and compliance answered to the board, the auditors and the regulators.',
    context: [
      "The company depended on the integrity of its data. Systems had to be tested and every change written down, and a record had to hold up to an auditor years after it was created.",
      'Once the company was publicly listed in 2009, the corporate and financial systems had a second audience. A listed company is expected to have clear controls and to report clearly to its board.',
      'Agennix had offices in Germany and the United States and was listed on the Frankfurt Stock Exchange, so the systems had to serve teams on two continents.',
    ],
    mandate: [
      'Head technology and enterprise systems across business applications, data platforms, infrastructure and corporate systems.',
      'Help set technology strategy, budgets, risk and compliance as part of the senior leadership team.',
      'Build IT governance, architecture review and vendor management while the company was still early.',
    ],
    did: [
      ['By the numbers.', 'Systems kept 100 percent audit readiness across inspections while data volume grew threefold. Release predictability improved by 36 percent, post-release issues fell by 24 percent and data retrieval for users got 34 percent faster. Operating costs came down by 19 percent, close preparation effort by 26 percent, and a multi-year ERP transformation hit 92 percent of its milestones on time.'],
      ['Ran the enterprise platforms.', 'All of it in a controlled, audited environment, where change control and documentation were part of the everyday work.'],
      ['Took a seat at the leadership table.', 'I set technology strategy, budgets and risk with the rest of the senior team and answered for them to the board, the auditors and the regulators.'],
      ['Built governance early.', 'IT governance, architecture review and vendor management, set up while the company was small so they could grow with it.'],
      ['Balanced competing priorities.', 'Led enterprise applications, infrastructure and data systems for teams whose timelines and risk profiles often competed.'],
      ['Directed quality programs.', 'Core systems were tested and signed off with business, quality and technology people working to shared milestones.'],
      ['Made readiness a gate.', 'No core system went live without tested recovery, support procedures and monitoring in place.'],
    ],
    learned: [
      "Boards and auditors rarely want more detail. They want to hear the risk and what we're doing about it, and they don't want to be surprised later.",
      "And compliance costs far less when it's designed in from the start. Adding controls to a system built without them is slow and expensive.",
    ],
    skills: ['Executive leadership', 'Enterprise systems', 'Audited environments', 'Risk and compliance', 'Board and auditor reporting', 'Vendor management', 'IT governance'],
  },
  {
    id: 'sceptre', org: 'Sceptre Pvt. Ltd.', role: 'Founder and Principal', dates: '1996 to 2003', sector: 'Software consultancy',
    summary: 'My first company was a software consultancy building custom enterprise systems. I ran it profitably for seven years.',
    context: [
      'A services firm teaches you early that every promise costs something, and that clients remember which ones you kept.',
    ],
    mandate: [
      'Win, scope and deliver custom enterprise systems for clients.',
      'Keep the business profitable.',
    ],
    did: [
      ['By the numbers.', 'The firm grew to serve more than 40 clients with repeat business above 85 percent, delivered 98 percent of committed milestones on schedule, cut post-launch defects by 30 percent and reduced delivery effort on comparable projects by 30 percent through reuse.'],
      ['Delivered custom enterprise systems.', 'Starting with the first conversation with a client and finishing with a system people used every day.'],
      ['Ran it profitably for seven years.', 'That came down to pricing the work fairly and delivering what we said we would.'],
      ['Built the engineering team.', 'Hired, trained and developed the engineers, and set the technical and delivery standards I carried into every later role.'],
      ['Earned repeat business.', 'Long engagements where the next contract depended on how satisfied the client was with the last one.'],
      ['Took on the stalled programs.', 'The firm became known for rescuing programs that had stalled and for delivering on fixed commitments with tight budgets.'],
    ],
    learned: [
      'Owning a profit and loss that early made me a better executive later on. I still think of every technology decision as an investment that has to pay for itself.',
    ],
    skills: ['Entrepreneurship', 'Client delivery', 'Profit and loss', 'Custom software'],
  },
];

export const LEADERSHIP = {
  intro: [
    "I've written down how I lead, so that a new colleague, a CEO or a board knows what to expect before we start. It draws on more than 30 years in very different places: a publicly listed company, a global engineering organization, Google, two companies of my own, and now a team of AI agents.",
    "I judge myself by how well the people around me do. Most of my job is making the goal clear, getting obstacles out of the way and keeping our promises to customers. When something goes wrong, I answer for it first.",
  ],
  sections: [
    {
      id: 'direction', h: 'Setting direction', lede: 'I set direction in writing, with a short list of priorities that stays steady.',
      points: [
        ['I write the strategy down.', "A short document covers the problem, who it's for, what we'll do and what we won't, and how we'll know it worked. If I can't write it clearly, I'm not ready to ask people to follow it."],
        ['Every plan names a person.', 'It says who the work serves and the one number that will show it helped them, such as a task finished, a sign-up, a renewal or an incident that never happened.'],
        ['I keep the priorities few and steady.', 'Changing direction every month costs a team more than a slightly wrong direction that we learn from.'],
        ['Big decisions get more voices.', "Anything we can undo, the people closest to the work decide quickly. Anything we can't undo gets written up and reviewed first."],
      ],
    },
    {
      id: 'people', h: 'Leading people', lede: 'Most of my time with a team goes into context, growing people and protecting their time.',
      points: [
        ['I share the context.', 'The why, the constraints and what good looks like. Then the people closest to the work decide how to do it.'],
        ['I grow the next leaders on purpose.', 'Managers and principal engineers rotate through roles, and succession is planned, so nothing depends on one person. That includes me.'],
        ["I protect people's time and sleep.", 'On-call should wake someone only for a problem, and a meeting should end with a decision or not happen at all.'],
        ['The team gets the credit.', "When something goes wrong, I take responsibility first, and then we fix the system that let it happen. Blaming the person who happened to be holding it doesn't fix anything."],
      ],
    },
    {
      id: 'delivery', h: 'Running programs and delivery', lede: 'Every program I run has one owner, a plan that matches what is happening, and small releases.',
      points: [
        ['One person owns each outcome.', 'Every program and every vendor relationship has a single named owner. In my experience, when three people share accountability, nobody has it.'],
        ['The plan has to match reality.', "The moment it stops being true, we re-plan out loud. I would much rather hear bad news in week two than in month six."],
        ['Governance lives in the pipeline.', 'Traceability, validation evidence and change control happen while the work happens, so an audit is a report we run and nobody has to drop everything for it.'],
        ['We ship small.', "Small, tested releases that are easy to roll back. Nobody should dread a release day."],
      ],
    },
    {
      id: 'money', h: 'Budgets and capital', lede: 'I review technology spend line by line and make the case for investment the way a CFO would want to see it.',
      points: [
        ['Every line has an owner and a reason.', "Hosting, cloud, licences and vendors get reviewed regularly. When two services do the same job, one of them goes."],
        ['Limits come before launch.', 'Every AI model and cloud service gets a spending limit before it goes live, with alerts well before the limit is hit.'],
        ['Investment cases are written short.', 'What we spend, what we expect back and by when, what could go wrong, and what we stop doing to pay for it.'],
      ],
    },
    {
      id: 'risk', h: 'Security, risk and compliance', lede: 'I start with identity, test what we assume and collect evidence from the live systems.',
      points: [
        ['Identity comes first.', 'Strong sign-in with passkeys and two-step verification, single sign-on, and zero-trust access to anything administrative.'],
        ['I test what we assume.', 'Tenant isolation is checked by tests on every release. Backups run through a separate offline process, and rollbacks and access reviews get tested too.'],
        ['Evidence comes from the live systems.', "Compliance evidence is read from the systems as they actually run, so it's still true the week after the audit."],
        ['Money is worked out by rules.', 'Every amount a customer sees comes from tested rules. A model can help with the wording, and a person approves it.'],
      ],
    },
    {
      id: 'operations', h: 'Operations and incidents', lede: 'Every deploy has health checks and a way back, and monitoring starts from what customers do.',
      points: [
        ['Every deploy has health checks and a way back.', 'If a release goes wrong, rolling back is one command. How fast we recover matters as much as how fast we ship.'],
        ['Reviews look at the system.', 'After an incident we write down what happened, what we learned and what we will change, and then we actually change it.'],
        ['Monitoring starts with what people do.', 'Can they sign in, find what they came for and pay, on a phone with a weak signal? That comes before CPU graphs.'],
      ],
    },
    {
      id: 'ai', h: 'Bringing in AI', lede: 'I bring AI into a team the way I would bring in new people: with briefs, review and clear limits.',
      points: [
        ['I run agents the way I run a team.', 'Every task gets a clear brief, everything that comes back gets reviewed, tests have to pass, and there are limits on what an agent may do on its own.'],
        ['People keep the risky calls.', 'Sign-ins, payments, anything sent to the outside world and anything hard to undo goes back to a person.'],
        ['Work is routed by difficulty.', 'Small models do lookups and routine work. The strongest models are saved for judgement, and every one of them has a spending limit.'],
        ['We measure before and after.', 'Rework rate, change failure rate, time to a verified release and cost per change.'],
      ],
    },
    {
      id: 'board', h: 'Working with the CEO and the board', lede: 'With a CEO and a board I use plain language, give a clear recommendation and keep surprises to a minimum.',
      points: [
        ['I explain things in plain language.', "Risks, trade-offs and investment cases come with a clear recommendation and the options I turned down."],
        ['Everyone hears the same story.', 'What the board hears matches what the team hears and what the numbers show.'],
        ["I'll tell you what I think.", "On technology, security and AI I say what I believe is true, especially when it isn't what the room was hoping for."],
      ],
    },
    {
      id: 'expect', h: 'What to expect from me', lede: 'A short user manual for the people I work with.',
      points: [
        ['I write things down.', "Briefs, decisions and plans are written, so nobody has to remember who said what in a meeting."],
        ['I ask a lot of questions early on.', "Especially in the first few weeks. That's how I learn the systems and the people. It doesn't mean I doubt anyone."],
        ['I follow through.', "If I say I'll do something, it gets done, or I tell you early that it won't."],
        ['I stay close to the work.', 'I still build. It keeps me close enough to review the work properly and to understand what I am asking people to do.'],
      ],
    },
  ],
};

export const ADVISORY = {
  intro: [
    "I work with companies and boards in four ways. I can lead technology as an executive, step in on contract or part time, advise on one focused piece of work, or give a board an independent view of technology, cyber risk and AI. Each one starts with a thirty-minute conversation.",
    'Whichever it is, the aim is the same: better technology decisions, and decisions that still hold up once they reach production.',
  ],
  offers: [
    {
      id: 'executive', h: 'Executive roles', who: 'For startups, growth companies and enterprises that need a senior leader for technology, product, programs or security.',
      what: [
        'Technology leadership as CTO, CIO or head of technology, including IT and enterprise systems',
        'Product and program leadership for platform, security and AI products',
        'Security, reliability and operations, covering security and privacy, SRE, infrastructure and IT operations',
        'AI strategy, platforms and products built on agents and language models',
        'Engineering leadership for platform and infrastructure teams',
      ],
      how: "Based in the United States and comfortable on-site, hybrid or remote. I've led small founding teams and global organizations, and in both I stayed close to the work.",
    },
    {
      id: 'contract', h: 'Contract and part-time roles', who: 'For companies that need senior technology leadership now, without waiting for a full-time hire.',
      what: [
        'Part-time (fractional) CTO, CIO or head of engineering, for an agreed number of hours or days each week',
        'Interim leadership while you look for the right permanent person',
        'Program or product leadership on contract, for a launch, a migration or a program in trouble',
        'Bringing AI agents into engineering, with review, tests and spending limits from the first day',
        'Releases, reliability and security for a small team that has nobody senior to own them',
      ],
      how: 'Remote, or on-site when it helps. We agree the hours, the goal and the end date in writing before I start. When I finish, your team has written notes for everything I ran.',
    },
    {
      id: 'advisory', h: 'Advisory work', who: 'For CEOs, CTOs and founders who want an outside view on a specific question.',
      what: [
        'An AI adoption review: where agents and language models fit, what guard rails they need and how to measure them',
        'Security and compliance readiness, from identity and tenant isolation to a realistic path to SOC 2 or ISO 27001',
        'An architecture and platform review: how the systems fit together, where they will break and what to fix first',
        "Program recovery for a project that's drifted, with an independent assessment and a new plan people can commit to",
        'A technology cost review of cloud and AI spend and overlapping services, and where a spending limit would pay for itself',
        'A technology review for founders and investors who want to see how a product works',
      ],
      how: 'We agree a fixed scope up front. I talk to the people doing the work, look at the systems and finish with a written report and a plan in order of priority.',
    },
    {
      id: 'board', h: 'Board and advisory board roles', who: "For boards, founders and investors who want technology, cyber risk and AI covered by someone who's run them.",
      what: [
        'An independent view of technology strategy, spend and execution',
        'Cyber risk and resilience, including what to ask management and what good answers sound like',
        "AI governance: where AI is used, how it's controlled and what it costs",
        'Eleven years as SVP, Technology on the senior leadership team of a company publicly listed from 2009, answering to its board, auditors and regulators',
      ],
      how: 'A board or advisory board seat, or a standing advisory relationship with a founder or leadership team.',
    },
  ],
  engagement: [
    ['A first conversation.', "Thirty minutes to understand the situation and whether I'm the right person for it. If I'm not, I'll tell you, and where I can I'll suggest someone who is."],
    ['A written scope.', "The question we're answering, who I'll talk to, what I'll look at, and what you'll get at the end and when."],
    ['Listening and looking.', 'Interviews with the people closest to the work, and time with the systems, numbers and incident history. The slides come second.'],
    ['A written answer.', "What I found, a plan in order of priority, the trade-offs, and what I'd do first. Then we talk it through."],
    ['Follow-through, if you want it.', 'Regular check-ins while the plan is carried out.'],
  ],
  faq: [
    ['What kind of executive role fits you best?', "An executive or senior leadership role in technology. That could be technology leadership, product and programs, security and operations, AI, or engineering leadership. The size of the company matters less to me than whether technology is central to how it serves its customers."],
    ['Do you take contract, interim or part-time roles?', 'Yes, as well as full-time ones. It can be a few hours a week, a few days a week or full time for a fixed period. Tell me what has to be working by the end, and we can agree the hours from there.'],
    ['Where are you based?', 'In the United States. I work on-site, hybrid or remote.'],
    ['Do you still write code?', 'I review code and architecture every day, and I still build. In an executive role I spend my time where it helps the team most, which usually means clarity, standards and decisions.'],
    ['Do you work in one industry?', 'No. My work is leading technology, engineering, product and programs, and it carries across industries. I have done it in large technology companies, enterprise software, a publicly listed company and companies of my own, including the audits, formal change control and board scrutiny that come with them.'],
    ['Have you worked with a board?', "Yes. As SVP, Technology I was on the senior leadership team of a publicly listed company and answered to its board, its auditors and its regulators. I take on board and advisory board roles where technology, security and AI matter to the business."],
    ["What don't you take on?", "Work outside technology, product, security and AI, and anything I couldn't do well. If something isn't a fit, I'll say so early."],
    ['How do we start?', 'Send a short note with some context through the contact form or on LinkedIn.'],
  ],
};

export const NOW = {
  updated: '2026-12-20',
  intro: "What I'm working on at the moment.",
  items: [
    ['Building the Verg platform.', 'One console for the work behind a business. Verg Servers covers a private network, monitoring, domains, backups and deploys. Verg People covers joining and leaving, sealed passwords and audit evidence. Verg Agents sets what AI agents may read and spend. Verg Work holds the apps for client work, with video meetings and a booking page for the first call. A team can also take a single product.'],
    ['Launching VergSafe.', "It went live in December 2026. It's one place in the Verg console for everything private: passwords, cards, IDs, notes, files, tokens and keys, for people and for machines. Each item is sealed with age on your own device, so the console only ever holds bytes it can't open. AI agents can use a secret to run a program without ever seeing it."],
    ["Running CloudVerg's products.", "There are more than a dozen of them live, including ERPSav, Coprsetr, OneLifeVibe and GENIE. AI agents do the engineering and I'm the one on call."],
    ['Writing.', 'Longer field guides on leading technology, bringing in AI agents safely, keeping security manageable and what boards should be asking. They go on the Writing page, and I post something shorter on LinkedIn most weeks.'],
    ['Meeting with boards and leadership teams.', 'Conversations about technology, security and AI at companies where they matter to the business.'],
    ["What I'm thinking about.", 'How AI agents will change the way engineering teams are organized and measured, and how boards ought to govern them.'],
  ],
};

// Short byline for the author box on essays and case studies (the full bio stays on /about/ and /resume/).
export const BYLINE = 'Mark DeLeap King is an executive and advisor with more than 30 years across business, product, technology, programs, process and security. He was Senior Vice President, Technology at a publicly listed company, led a global engineering organization at GE Digital and engineering productivity for privacy, safety and security teams at Google, and most recently built live software products with AI agents at CloudVerg.';

// One-page executive brief for search firms, boards and hiring leaders (web page and PDF).
export const BRIEF = {
  lede: 'A one-page summary for search firms, nominating committees and hiring leaders.',
  bio: 'Mark DeLeap King has led technology for more than 30 years. As Senior Vice President, Technology at Agennix, publicly listed from 2009, he sat on the senior leadership team and answered for technology budgets, risk and compliance to the board, the auditors and the regulators. At GE Digital he led a global engineering organization with delivery centers in North America, Europe and Asia, directed the migration of legacy applications to cloud platform services and built its SRE and platform engineering functions. At Google he led engineering productivity for privacy, safety and security teams. Earlier he built and ran Sceptre, a software consultancy, profitably for seven years, and most recently he has been building live software products with AI agents as the engineering team.',
  scope: [
    ['CloudVerg', 'Senior Leader', 'Jul 2023 to present', 'More than a dozen live products, platform, security, payments and AI operations. AI spend cut by more than 70 percent with no feature switched off.'],
    ['Google', 'Senior Engineering Leader (L7)', 'Dec 2022 to Jun 2023', 'Engineering productivity and reliability for privacy, safety and security teams; change failure rates down 35 percent.'],
    ['GE Digital', 'Senior Director, Engineering', 'Jan 2019 to Dec 2022', 'Repeat incidents down 45 percent, lead time for changes down 52 percent. Global engineering organization, cloud migration, SRE and platform functions, a large operating budget, delivery governance for audited customers.'],
    ['CloudVerg (technology advisory practice)', 'Senior Leader', '2014 to 2018', 'Architecture, delivery and the recovery of troubled programs for enterprise leaders.'],
    ['Agennix', 'Senior Vice President, Technology', '2003 to 2014', 'Senior leadership team of a listed company; 100 percent audit readiness. Business applications, data platforms, infrastructure and corporate systems in a controlled, audited environment.'],
    ['Sceptre Pvt. Ltd.', 'Founder and Principal', '1996 to 2003', 'Software consultancy for more than 40 clients, profitable for seven years, repeat business above 85 percent.'],
  ],
  matrix: [
    ['Technology and digital strategy', 'SVP, Technology; Senior Director, Engineering; Senior Engineering Leader at Google'],
    ['Cybersecurity and resilience', 'Identity, zero trust, incident management, SRE functions at GE Digital and CloudVerg'],
    ['AI governance and adoption', 'Runs AI agents as an engineering team with spending limits and human approval for risky actions'],
    ['Governance and change control', 'Controlled, audited enterprise systems; formal change control built into delivery'],
    ['Risk, audit and compliance', 'Answered to a board, auditors and regulators; compliance evidence automation at Google'],
    ['Budgets and capital', 'One of the larger operating budgets in its division at GE Digital; profit and loss as a founder'],
    ['Product and growth', 'Takes products from idea to live checkout, including pricing, search and lifecycle email'],
  ],
  credentials: "Master's degree in Computer Management, SPPU University. Stanford Advanced Project Management certificate. IPMA project management certification. Six Sigma (Caterpillar). Novell networking certification. Author of Perceptions & Realities (2025).",
};

// Talks and briefings. Offered topics, drawn from the field guides; no past talks are claimed.
export const SPEAKING = {
  intro: [
    'I speak with leadership teams, boards and engineering groups about leading technology, bringing AI agents into a team, and keeping security and cost under control. Each topic comes from work I have done and written about.',
    'Formats are flexible: a keynote, a panel, a closed-door briefing for a board or executive team, or a working session with an engineering group.',
  ],
  topics: [
    { h: 'Leading AI agents like an engineering team', t: 'What changes when part of the team is AI: briefs, review, routing work by difficulty, limits on what agents do alone, and how to measure it.', essay: 'leading-ai-agents', who: 'Engineering leaders and executive teams' },
    { h: 'Questions a board should ask about technology, security and AI', t: 'A briefing for directors on strategy and spend, cyber risk, AI governance, vendor concentration and key-person risk, and what good answers sound like.', essay: 'board-technology-questions', who: 'Boards and audit or risk committees' },
    { h: 'Putting a ceiling on AI spend', t: 'One gateway, a limit for each product and separate lanes for background work. How AI spend fell by more than 70 percent with no feature switched off.', essay: 'ai-spend-ceiling', who: 'CTOs, CFOs and platform teams' },
    { h: 'Technology in an audited company', t: 'Evidence, good records and change control that engineers will follow, and how to modernize without losing control.', essay: 'regulated-technology', who: 'Listed and audited companies' },
    { h: 'The first 90 days leading technology', t: 'How to listen, read what the systems already record, choose an early win and put a written plan in front of the CEO and board.', essay: 'first-90-days', who: 'New and aspiring technology executives' },
    { h: 'Getting a stalled program back on track', t: 'Signs of trouble, the first two weeks, a re-plan people believe and accountability when several suppliers share the work.', essay: 'program-recovery', who: 'Sponsors, PMOs and delivery leaders' },
  ],
  formats: [
    ['Keynote', 'Thirty to forty-five minutes on one topic, with time for questions.'],
    ['Board or executive briefing', 'A closed-door session of about an hour, built around your situation and your questions.'],
    ['Panel', 'A shorter, conversational version of any topic.'],
    ['Working session', 'Two to three hours with an engineering or leadership group, ending with a written list of next steps.'],
  ],
};

export const RESULTS = [
  { v: '52%', l: 'shorter lead time for changes', org: 'GE Digital', id: 'ge-digital' },
  { v: '45%', l: 'fewer repeat incidents of the same class', org: 'GE Digital', id: 'ge-digital' },
  { v: '35%', l: 'lower change failure rate', org: 'Google', id: 'google' },
  { v: '47%', l: 'fewer critical cloud misconfigurations', org: 'Google', id: 'google' },
  { v: '100%', l: 'audit readiness through threefold data growth', org: 'Agennix', id: 'agennix' },
  { v: '70%', l: 'lower AI spend, no feature switched off', org: 'CloudVerg', id: 'cloudverg' },
];

// The About page's own story (the copy-ready bios below it stay separate, so the page never repeats itself).
export const ABOUT_STORY = [
  "I started my first company, Sceptre, in 1996. It was a software consultancy, and for seven years we built custom enterprise systems for clients who expected them to work on the day we promised. Most of what I believe about delivery comes from those years: price the work fairly, say early when something is slipping, and keep the clients you have by doing the job well.",
  "In 2003 I became Senior Vice President, Technology at Agennix. For eleven years I ran its enterprise systems in a controlled, audited environment, and after the company listed in Frankfurt in 2009 I answered for technology budgets, risk and compliance to its board, auditors and regulators. That is where I learned to explain risk in plain language, and to treat audit readiness as part of the daily work.",
  "From 2014 I ran CloudVerg as an advisory practice, helping enterprise leaders with architecture and with programs that had stalled. In 2019 I joined GE Digital as Senior Director, Engineering, leading a global organization across North America, Europe and Asia while legacy applications moved onto cloud platform services without stopping customer operations. Then came Google, where I led engineering productivity for the teams that protect privacy, safety and security.",
  "In 2023 I went back to CloudVerg to build. Today it runs more than a dozen live products, and its engineering team is a set of AI agents working from written briefs, with every risky decision left to a person. Running it keeps me close to how software gets made now, and it is the most direct way I know to learn what AI changes in a team and what it does not.",
  "Across all of it the job has looked much the same: understand what the people who rely on the technology need, set a clear direction, build a team and a process that can deliver it, and be honest about how it is going. I also wrote a book, Perceptions & Realities, about how the beliefs we carry shape what we see. It came out of the same habit of asking what is really going on before deciding what to do.",
];
