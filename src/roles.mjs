// "Roles I fit": for each kind of role a recruiter or hiring manager might be filling, where I fit, the matching work, what I would do first and where the proof is.
// Facts come from the experience, results and essay pages already on the site. No new claims, no new numbers.
export const ROLEFIT = {
  lede: 'If you are filling a technology leadership role, find yours below. Each one says where I fit, what I have done that matches, and what I would do first.',
  roles: [
    {
      id: 'cto', ask: 'Company stage, the size of the engineering team, and what the CEO wants changed in the first year.', h: 'CTO or head of technology', fit: 'A company where technology is central to how it serves customers, from a founding team to a global organization.',
      did: ['Senior Vice President, Technology on the senior leadership team of a company publicly listed from 2009, answering to its board, auditors and regulators.', 'Led a global engineering organization at GE Digital, and built and ran a product company at CloudVerg.'],
      first: 'Listen for a month, read what the systems already record, pick one early win with the people who will use it, then put a written plan in front of the CEO and the board.',
      links: [['/writing/first-90-days/', 'The first 90 days'], ['/leadership/', 'How I lead'], ['/experience/', 'Experience']],
    },
    {
      id: 'cio', ask: 'Which systems the company runs on, what is regulated or audited, and what people complain about today.', h: 'CIO, IT and enterprise systems', fit: 'A company that runs on enterprise systems and has to prove it, including regulated and listed companies.',
      did: ['Ran research, clinical and corporate systems in a validated, audited environment for eleven years.', 'Kept audit readiness at 100 percent while the data grew threefold.'],
      first: 'Meet finance and the heads of the largest functions, read the contracts and the incident history, and fix what people complain about before starting anything new.',
      links: [['/writing/regulated-technology/', 'Technology in a regulated company'], ['/experience/#agennix', 'Agennix'], ['/brief/', 'Executive brief']],
    },
    {
      id: 'security', ask: 'What keeps happening again, which audits or customers you answer to, and who owns security now.', h: 'Security, reliability and operations', fit: 'A team that wants fewer repeat incidents and a security program people will actually keep.',
      did: ['Built the SRE and platform engineering functions at GE Digital; repeat incidents of the same class fell by 45 percent.', 'At Google, critical cloud misconfigurations fell by 47 percent and the change failure rate by 35 percent.'],
      first: 'Read the last year of incidents, find the few causes behind most of them, and agree on the small set of controls the team will hold to.',
      links: [['/writing/security-you-can-keep/', 'Security you can keep'], ['/writing/numbers-i-watch/', 'Numbers I watch'], ['/experience/#ge-digital', 'GE Digital']],
    },
    {
      id: 'ai', ask: 'Where AI is used today, which product it should improve, and what it costs you now.', h: 'AI strategy, platforms and products', fit: 'A company bringing AI into its products or its engineering team that wants it controlled and measured.',
      did: ['Run CloudVerg with AI agents as the engineering team, working from written briefs, with a person approving every risky action.', 'Cut AI spend by more than 70 percent with no feature switched off.'],
      first: 'Find where AI is already used, put one gateway and a spending limit in front of it, and choose one product where the gain can be measured.',
      links: [['/writing/ai-spend-ceiling/', 'Putting a ceiling on AI spend'], ['/writing/leading-ai-agents/', 'Leading AI agents'], ['/work/ai-native-engineering/', 'The case study']],
    },
    {
      id: 'product', ask: 'The product, who it serves, the date it has to land and what has slipped so far.', h: 'Product and program leadership', fit: 'Platform, security and AI products, and programs that have to land on a date.',
      did: ['Took products from idea to live checkout, including pricing, search and lifecycle email.', 'Recovered stalled programs for enterprise leaders, and ran delivery governance for regulated customers.'],
      first: 'Write down what the product is for and who it serves, name the one number that shows it worked, and cut the list until the team can finish it.',
      links: [['/writing/program-recovery/', 'Getting a program back on track'], ['/work/', 'Case studies'], ['/range/', 'Range of work']],
    },
    {
      id: 'platform', ask: 'How often you release, where releases wait, and the size of the platform team.', h: 'Engineering leadership for platform and infrastructure', fit: 'Teams that need faster, safer releases and a platform other engineers want to use.',
      did: ['At GE Digital, lead time for changes fell by 52 percent, and legacy industrial applications moved to cloud platform services around plant outage windows.', 'Led engineering productivity for privacy, safety and security teams at Google.'],
      first: 'Sit with the engineers closest to production, find where releases wait, and shrink the size of each change before anything else.',
      links: [['/writing/small-releases/', 'Small releases'], ['/writing/industrial-cloud-migration/', 'Industrial cloud migration'], ['/experience/#google', 'Google']],
    },
    {
      id: 'board', ask: 'The seat, what the board wants covered, and how often it meets.', h: 'Board and advisory board seats', fit: 'A board that wants technology, cyber risk and AI covered by someone who has answered to a board.',
      did: ['Sat on the senior leadership team of a listed company and reported on technology, risk and compliance to its board and auditors.', 'Wrote a short list of questions a board should ask about technology, security and AI, with what good answers sound like.'],
      first: 'Read the last two years of board papers on technology, ask management the questions on that list, and report back in writing.',
      links: [['/writing/board-technology-questions/', 'Questions a board should ask'], ['/brief/', 'Executive brief'], ['/advisory/#board', 'Board work']],
    },
  ],
  send: [
    'The role, who it reports to, and what has to be true in the first year.',
    'The company stage and how central technology is to what it sells.',
    'Where the team works, and whether the role is on-site, hybrid or remote.',
    'Your timeline and who decides.',
  ],
  next: [
    ['I reply within two working days.', 'Usually with a question or two, so I understand the role before we talk.'],
    ['A thirty-minute call.', 'We talk through the role and whether I am the right person for it.'],
    ['An honest answer.', 'If I am not the fit, I say so early and, where I can, suggest someone who is.'],
  ],
};
