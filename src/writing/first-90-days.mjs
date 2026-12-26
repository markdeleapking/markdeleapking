export default {
  slug: 'first-90-days',
  order: 2,
  title: 'The first 90 days as CTO or CIO: a plan you can use',
  description: 'A 30, 60 and 90 day plan for a new CTO or CIO on one page: who to meet, what to read, what to leave alone, and what to give the CEO and board at day 90.',
  published: '2026-11-29',
  tag: 'Leadership',
  summary: `The first three months in a technology leadership role set the terms for the next three years. Listen first, read what the systems already record, fix a thing or two that people can feel, and put a written plan in front of the CEO and board.`,
  takeaways: [
    `Spend the first month learning, and let people see you doing it. A slow start gets forgiven much sooner than a wrong early decision.`,
    `The systems show what the company runs on. Read the incidents, the spend, the vendor contracts and the roadmap.`,
    `One early win that people feel is worth more than five that only you can see. Pick it with the people who will use it.`,
    `Leave on-call, payroll, billing and release processes alone in month one unless something is on fire.`,
    `At day 90, bring the CEO and board a short written assessment and a plan with owners and dates, along with the three decisions you need from them.`,
  ],
  sections: [
    {
      h: 'The plan on one page',
      blocks: [
        { p: `Copy this table, put your own names and dates in it, and show it to your boss in the first two weeks. The rest of the essay explains each part.` },
        { table: { caption: 'A 30, 60 and 90 day plan for a new CTO or CIO', head: ['Period', 'Learn', 'Deliver', 'Decide'], rows: [
          ['Days 1 to 30', 'Meet about twenty people. Read incidents, spend, contracts, security findings and the backlog', 'One small fix that people asked for', 'The three biggest risks you can already see'],
          ['Days 31 to 60', 'Test what you found with the people closest to the work', 'A second fix, and one habit such as a review after every incident', 'The order of the risks, and the budget picture with the CFO'],
          ['Days 61 to 90', 'What you got wrong in the first month', 'A better number in something people already track', 'Who leads each area, which vendors stay, and what gets investment'],
          ['Day 90', 'Which questions are still open', 'A written report for the CEO and the board', 'The decisions you need from them, with dates'],
        ] } },
      ],
    },
    {
      h: 'Why the first 90 days matter so much',
      blocks: [
        { p: `A new technology leader has the most goodwill and the least information on day one. Both change fast. By the end of the first quarter the organization has decided what kind of leader you are, and that opinion is hard to move afterward.` },
        { p: `Michael Watkins' book The First 90 Days is the usual reference, and its core idea holds up. In that window you're trying to get ahead of the learning curve and build momentum without breaking things you don't yet understand. I add one point from experience. Your team is watching how you treat what they built before you arrived. If you open by listing what's wrong, they stop telling you what's wrong.` },
        { p: `In those 90 days I aim for a shared, accurate picture of the technology and enough trust to act on it. One or two visible results help.` },
      ],
    },
    {
      h: 'Who to meet and what to ask',
      blocks: [
        { p: `Start before day one if you can. Ask the CEO for a list of twenty or so people, then add the ones the list leaves out. The omissions usually tell you something.` },
        { p: `Meet your boss first, then your direct reports, the CFO, the heads of the biggest revenue and operations functions, the engineers or analysts closest to production, a handful of customers or users, and finally the vendors you spend the most with. Give more time to the people doing the work than to the people managing it.` },
        { h3: `Questions that get candid answers` },
        { ul: [
          `What is working well that I should protect?`,
          `What do you wish technology did for you that it does not do today?`,
          `What is the last thing that broke, and what happened afterward?`,
          `If you were me, what would you leave alone for the first six months?`,
          `Who else should I talk to that I have not asked about?`,
          `What have you been told is coming that you do not believe?`,
        ] },
        { p: `Write up what you hear within a day and keep the notes private. Look for the same story told by people who have never spoken to each other. Three unrelated people describing the same failure is a finding. One person describing it forcefully is an opinion worth checking.` },
        { p: `At the end of each conversation, say what you heard and what you'll do with it. Then do it, or tell them why you didn't.` },
      ],
    },
    {
      h: 'Reading the systems',
      blocks: [
        { p: `Interviews tell you what people believe, and records tell you what happened. In the first three weeks I ask for the following and read all of it before forming a view.` },
        { ul: [
          `Incident history for the last twelve months: what failed, how long it lasted, who found it first (your monitoring or a customer), and whether the follow-up work actually shipped.`,
          `Spend by category: cloud and hosting, software licenses, contractors, telecom, and anything bought outside the technology budget. Ask finance for the ledger of what was actually spent.`,
          `The roadmap and the backlog, including the items that have been promised for more than a year.`,
          `Security posture: the last penetration test or audit report, open findings and their age, who has administrative access to what, how access is removed when someone leaves, and whether anyone has ever tested a restore on purpose.`,
          `Vendor contracts: renewal dates, notice periods, auto-renewal clauses, and which single vendors hold something the company cannot do without.`,
          `Delivery data: how often the company releases, how long a change takes from idea to production, how often a release is rolled back.`,
          `The org chart next to the on-call rota. They rarely match, and the gap shows who actually carries the system.`,
        ] },
        { p: `Look for single points of failure first, since they take the least effort to describe. A contractor may be the only person who understands billing. A server may have gone unpatched since its owner left. A contract may renew in ninety days with a ninety-day notice period. Write each one down with a date.` },
      ],
    },
    {
      h: 'Choosing an early win',
      blocks: [
        { p: `A good early win fixes something people complained about during the listening tour, can be done in weeks, and doesn't wait on a decision someone else has to make. The people who benefit should be able to tell you it happened.` },
        { p: `Typical candidates are a recurring outage with a known cause, a laptop or access request process that takes days, a report finance rebuilds by hand every month, or a vendor invoice that's clearly wrong. None of these is strategic. They show people that you listen and that things get fixed when you're around.` },
        { p: `Early damage is quieter and usually self-inflicted. These are the six moves I avoid.` },
        { ul: [
          `Announcing a reorganization before you know who holds the system knowledge.`,
          `Replacing a tool because you prefer another one.`,
          `Criticizing a predecessor, even accurately, in front of the team that worked for them.`,
          `Promising a date to the CEO before you have seen the backlog.`,
          `Cancelling a vendor without checking what depends on it.`,
          `Bringing in your own people before you have spent time with the existing ones.`,
        ] },
        { p: `If you must make a call early, make it reversible, explain it in a sentence, and say what would change your mind.` },
      ],
    },
    {
      h: 'What not to change in month one',
      blocks: [
        { p: `Some things carry more risk than any improvement can repay in the first thirty days. Leave these alone unless they are actively failing.` },
        { ul: [
          `On-call and incident response. People who are tired and anxious make worse decisions during an outage. Learn the process before you edit it.`,
          `Anything that touches revenue, payroll, billing or financial close. A mistake here is visible to the CFO within hours.`,
          `The release process, except to add a rollback you can trust.`,
          `Security controls. Strengthen them if you need to, but don't loosen them to win friends.`,
          `Team structure. Changing reporting lines before you know the people tells them you decided without looking.`,
        ] },
        { p: `There's one exception. If you find a serious exposure, such as customer data reachable from the internet or a backup that has never worked, fix it at once and tell the CEO the same day.` },
      ],
    },
    {
      h: 'The written 30, 60 and 90 day plan',
      blocks: [
        { p: `Put the plan in writing, share it with your boss in the first two weeks, and revise it openly. A written plan makes your priorities discussable and gives people a way to disagree with you early, while it is cheap.` },
        { p: `Keep it to two pages. For each period, list what you'll learn, deliver and decide.` },
        { ol: [
          `Days 1 to 30: complete the listening tour, collect the records above, meet every direct report twice, and name the three biggest risks you can already see. Deliver one small visible fix.`,
          `Days 31 to 60: test your findings with the people closest to the work, rank the risks, draft the priorities for the next twelve months, and agree the budget picture with the CFO. Deliver a second fix and begin one structural improvement, usually an incident review habit or a vendor renewal calendar.`,
          `Days 61 to 90: finalize the assessment, make the first people and vendor decisions, and present the plan to the CEO and, where appropriate, the board. Deliver a measurable improvement in something people already track.`,
        ] },
        { p: `Review it with your boss at the end of each month and mark what you changed and why.` },
      ],
    },
    {
      h: 'Building trust with the CEO, CFO and board',
      blocks: [
        { p: `Each of them needs something different, and none of them wants a surprise.` },
        { p: `The CEO wants to know the company won't be embarrassed and that technology is helping win the year. Ask in the first week how they like to hear bad news, how often they want to talk, and what they've heard about technology that they suspect is wrong. Then send a short weekly note covering what happened, what's at risk and what you need.` },
        { p: `The CFO wants numbers that reconcile. Learn how the budget is built, who approves what, and where the forecasting has been wrong before. Bring a simple view of spend by category and a list of commitments with their renewal dates. Finance people notice quickly when a technology leader understands what it costs to run what they run.` },
        { p: `The board wants a calm, clear account of risk. If you're asked to present early, stick to what you've verified. Describe the top risks, what you're doing about them and what you don't yet know. "I don't know yet, and I'll tell you by this date" lands better than a confident guess that fails later. In a company where technology answers to auditors and regulators, that habit matters even more.` },
      ],
    },
    {
      h: 'Decisions to make and what to report at day 90',
      blocks: [
        { p: `By day 90 you should have made a handful of decisions, and these are the ones I want settled first.` },
        { ul: [
          `Who leads each major area, and where you need a different person.`,
          `Which one or two systems get investment this year, and which get only maintenance.`,
          `Which vendor relationships you will renew, renegotiate or exit, with dates.`,
          `The security and resilience gaps you will close first, and the ones you are accepting for now with the CEO's knowledge.`,
          `How the technology team will report progress, and to whom.`,
        ] },
        { h3: `A day 90 report checklist` },
        { ul: [
          `A one-page assessment: what is healthy, what is fragile, what is unknown.`,
          `The top five risks, each with an owner, a date and a cost to fix.`,
          `Spend by category against budget, with the savings or exposures you have found.`,
          `The 12 month priorities, ranked, with what you are choosing not to do.`,
          `Two or three results already delivered, described in the terms the business uses.`,
          `The decisions you need from the CEO and the board, and by when.`,
        ] },
        { p: `End the report with what you got wrong. A short list of assumptions you changed after meeting the team shows you listened. Book the listening tour before anything else. Everything in the day 90 report is written from it.` },
      ],
    },
    {
      h: 'Where these rules come from',
      blocks: [
        { p: `I have led technology in very different companies. Here is what the work was, and where it shows in this plan.` },
        { ul: [
          `Agennix, Senior Vice President, Technology, 2003 to 2014. I built IT governance, architecture review and vendor management from an early stage, and later answered to a board, auditors and regulators as the company went public in 2009. In this plan: read the vendor contracts early, and put the report in writing.`,
          `GE Digital, Senior Director, Engineering, 2019 to 2022. We moved older applications to shared cloud services, and planned each cutover around the customer's own work and agreed change windows. In this plan: leave the release process alone until you know who depends on it.`,
          `Google, engineering productivity for privacy, safety and security, 2022 to 2023. I led tooling standards, build health and release discipline for code that handles sensitive user data. In this plan: access and open security findings are on the reading list for the first weeks.`,
          `CloudVerg, my own company, since 2023. I carry the pager for the products I run. In this plan: compare the org chart with the people who are called at night.`,
        ] },
      ],
    },
    {
      h: 'If you are the CEO: what to review in the first 30 days',
      blocks: [
        { p: `A new CEO inherits systems, projects and suppliers without having chosen any of them. You do not need to read code to find out where you stand. Ask for these six things in writing.` },
        { ol: [
          `The five technology projects that cost the most, with the date first promised and the date promised now.`,
          `The ten largest suppliers, what each one does, and the last day you can give notice.`,
          `The systems that would stop sales or payroll if they failed, and who can repair each one.`,
          `The last time somebody restored a backup, and how long it took.`,
          `Everyone with full access to customer data, including people outside the company.`,
          `The three things the technology team would fix first if it had the money.`,
        ] },
        { p: `Slow or vague answers tell you as much as the answers themselves. If a project has moved its date more than once, get a second opinion on it before you approve more money.` },
      ],
    },
  ],
  related: [
    ['Leadership approach', '/leadership/'],
    ['Advisory work', '/advisory/'],
    ['GE Digital', '/experience/#ge-digital'],
    ['Agennix', '/experience/#agennix'],
  ],
};
