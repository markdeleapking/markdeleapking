export default {
  slug: 'board-technology-questions',
  order: 9,
  title: 'Questions a board should ask about technology, security and AI',
  description: 'A working list of board questions on technology spend, cyber risk, AI governance, data, vendors and key people, with what good and weak answers sound like.',
  published: '2026-11-29',
  tag: 'Board and governance',
  summary: `Directors can oversee technology well without being technical. They need good questions and a way to tell a solid answer from an evasive one. The questions below cover strategy and spend, cyber risk, AI, data, vendors and key people, with what to listen for in each answer.`,
  takeaways: [
    `Ask what was decided and what happened. A good answer names a risk, an owner, a date and a result.`,
    `Cyber risk is now a disclosure matter for listed companies. Directors should know how incidents are assessed for materiality and how fast.`,
    `AI governance needs an inventory, a named owner and a framework. The NIST AI Risk Management Framework is a sensible place to start.`,
    `Concentration risk hides in vendors and in single people. Ask what happens if either disappears for a month.`,
    `A good management team brings bad news first and shows evidence. Treat evasion, jargon and certainty without proof as red flags.`,
  ],
  sections: [
    {
      h: 'How to use this list',
      blocks: [
        { p: `I was part of the senior leadership team of a company publicly listed from 2009, where technology budgets, risk and compliance answered to the board, the auditors and the regulators. These are the questions I wanted directors to ask me, because they made my answers better.` },
        { p: `You don't need to ask all of these in one meeting. Pick the group that fits the moment, ask follow-ups until the answer is concrete, and compare answers over time. Consistency from one quarter to the next tells you more than any single response.` },
      ],
    },
    {
      h: 'Strategy and spend',
      blocks: [
        { p: `The first job of the board is to understand whether technology spend is buying what the strategy needs.` },
        { ul: [
          `What are the three technology decisions that matter most to our strategy this year, and what happens if we get them wrong?`,
          `How much of our spend keeps the business running, and how much changes it? How has that ratio moved?`,
          `Which major programs are behind, by how much, and what is the evidence?`,
          `What are we choosing not to do, and why?`,
          `Where do we pay twice for the same capability?`,
          `How do we know a project delivered its benefit after it shipped?`,
        ] },
        { p: `A good answer names specific programs, dates and outcomes, and admits what is behind. A weak one says everything is on track and offers percentages of completion.` },
      ],
    },
    {
      h: 'Cyber risk and resilience',
      blocks: [
        { p: `The SEC's cybersecurity disclosure rules, adopted in 2023, put this topic on the board's desk for companies listed in the United States. A listed company must report a cybersecurity incident it determines to be material on a Form 8-K, generally within four business days of that determination. The annual report must also describe the company's processes for managing cyber risk, the board's oversight and management's role in it. For directors, that means the company has to be able to assess materiality quickly and describe its governance accurately.` },
        { ul: [
          `Who decides whether an incident is material, how fast can they decide, and have we rehearsed it?`,
          `What are our most important systems and data, and what is the plan if one is unavailable for a week?`,
          `When did we last restore from backup, on purpose, and how long did it take?`,
          `What did our last independent test or audit find, how many findings are still open and how old are they?`,
          `How do we protect administrative access, and who has it?`,
          `How quickly do we apply critical patches, and how do we know?`,
          `Has the board run a tabletop exercise for a serious incident in the past year?`,
          `What do we do when a supplier of ours is breached?`,
        ] },
        { p: `Strong answers come with dates and evidence, such as the last restore test, the exercise, the findings and their ages. Weak ones lean on the existence of tools and certifications and say little about how often they are tested.` },
      ],
    },
    {
      h: 'AI use and governance',
      blocks: [
        { p: `Most companies already have AI in use, through vendors' features, employees' own accounts and projects started by individual teams. The board's question is whether management knows where, and has decided how it should be used.` },
        { p: `The NIST AI Risk Management Framework, published in 2023, offers a neutral structure. It organizes the work into four functions: govern, map, measure and manage. You don't need to adopt it formally to borrow its logic.` },
        { ul: [
          `Do we have a list of where AI is used in the company and in our products, and who owns each use?`,
          `What data can be sent to an AI service, and what is prohibited?`,
          `Where does a person review or approve an AI output before it affects a customer, a financial figure or a decision about a person?`,
          `How do we test for wrong, biased or unsafe outputs, and how often?`,
          `What is the monthly cost, and what stops it from rising without anyone choosing?`,
          `Which laws and customer contracts apply to our use, and who tracks them?`,
          `What is our plan if a model or provider changes, is withdrawn or has an outage?`,
        ] },
        { p: `A good answer starts with an inventory, a short policy that people have read and a named owner. A weak one says the company is experimenting widely and has no list.` },
      ],
    },
    {
      h: 'Data and privacy',
      blocks: [
        { p: `Data is both an asset and a liability. The board should know what the company holds, why and for how long.` },
        { ul: [
          `What personal and sensitive data do we hold, where does it live and who can see it?`,
          `Do we keep data we no longer need, and what is the deletion policy in practice?`,
          `How do we handle a customer's request to see or delete their data, and how long does it take?`,
          `Which regulations apply to us, and how do we know we comply?`,
          `How is each customer's data separated from others, and how is that tested?`,
          `Who is accountable for privacy, and do they have the authority to stop a launch?`,
        ] },
        { p: `The answer that reassures is specific: a data map, a retention schedule, a tested deletion path and a person who can say no. The one that should worry you is the claim that all data is secure, with no explanation of how that was checked.` },
      ],
    },
    {
      h: 'Vendor and concentration risk',
      blocks: [
        { p: `Modern companies run on other companies' software. Concentration is the risk that a single supplier, region, contract or product holds up too much of the business.` },
        { ul: [
          `Which five vendors would hurt us most if they failed, and what is the plan for each?`,
          `Which important contracts renew in the next year, and who is reviewing them?`,
          `Do we run everything in one cloud region or with one provider, and have we tested a failover?`,
          `Can we get our data out of each critical system, in a usable form, and have we tried?`,
          `How do we review the security and financial health of our main suppliers?`,
          `What do our contracts say about breach notice, service credits and exit help?`,
        ] },
      ],
    },
    {
      h: 'Talent and key-person risk',
      blocks: [
        { p: `A company can have good systems and still depend on one or two people who understand them.` },
        { ul: [
          `Who are the people whose absence for a month would stop something important?`,
          `Is their knowledge written down well enough for someone else to act on it?`,
          `What is our succession plan for the technology leader and for each of their direct reports?`,
          `How do we keep the people we most need, and how do we know they are not at risk of leaving?`,
          `Is on-call fair and sustainable?`,
          `Where do contractors hold knowledge the company does not?`,
        ] },
        { p: `Good answers name people and plans. A leader who says there is no key-person risk is either mistaken or has not looked.` },
      ],
    },
    {
      h: 'What to listen for',
      blocks: [
        { h3: `Good signs` },
        { ul: [
          `Bad news comes first, with the evidence and a plan.`,
          `Answers include owners, dates and measures.`,
          `The leader says "I do not know yet" and brings the answer by a stated date.`,
          `Independent sources, such as auditors and testers, are quoted, including the unflattering findings.`,
          `Clear language, with terms explained.`,
        ] },
        { h3: `Red flags` },
        { ul: [
          `Reassurance without a number, a date or a test.`,
          `Jargon in place of an explanation.`,
          `Every status is green and nothing ever changes.`,
          `Blame placed on a vendor, a predecessor or a team.`,
          `Reluctance to share the underlying report.`,
          `Different answers to the same question in different quarters.`,
        ] },
        { p: `For cadence, I recommend a short technology and risk report on every regular board or committee agenda, a deeper session on cyber and resilience at least once a year with a rehearsed incident exercise, and AI and data on the agenda twice a year while the field is changing quickly. Ask the same core questions every time, so that trends become visible. If you take one question to your next meeting, ask when the company last restored from backup on purpose. The answer says a lot about how far to trust the rest.` },
      ],
    },
  ],
  related: [
    ['Advisory work', '/advisory/'],
    ['Agennix', '/experience/#agennix'],
    ['Leadership approach', '/leadership/'],
    ['Verg console', '/work/verg-console/'],
  ],
};
