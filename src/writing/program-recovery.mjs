export default {
  slug: 'program-recovery',
  order: 8,
  title: 'Project recovery plan: how to rescue a technology program in trouble',
  description: 'A project recovery plan on one page: what to do on days 1 to 3, in week one, in week two and in the first month, plus how to re-plan once and when to stop.',
  published: '2026-11-29',
  tag: 'Programs',
  summary: `Most troubled programs aren't failing for the reason their status reports give. A recovery starts with two weeks of independent assessment, separates scope, schedule, quality and people problems, re-plans once with a range and tells the sponsor the truth, including when a program should stop.`,
  takeaways: [
    `A green status report on a late program is the strongest warning sign. Look at the work itself.`,
    `Spend the first two weeks on an independent assessment and on conversations with the people doing the work.`,
    `Name the type of problem before choosing the cure, since scope, schedule, quality and people problems each need a different response.`,
    `Re-plan once, with a range and the assumptions behind it. A second re-plan costs you your sponsor's trust.`,
    `Stopping a program is sometimes the right result. Make that decision on evidence, early, and with the sponsor.`,
  ],
  sections: [
    {
      h: 'How to tell a program is in trouble',
      blocks: [
        { p: `Programs rarely fail in a single moment. They drift, and the drift is visible long before anyone says it out loud. After years of advising enterprise leaders on the recovery of troubled programs, I look for a small set of signs.` },
        { ul: [
          `The status stays green while dates slip, or milestones are redefined so that they can be met.`,
          `Progress reviews show screens and no working outcomes. Nobody can run the thing on actual data.`,
          `The same defects reappear after being closed, and the defect count is a number nobody trusts.`,
          `Important people stop attending meetings, or the people in the room never disagree.`,
          `Each supplier says its part is finished and points at another for the delay.`,
          `Change requests arrive faster than the team can estimate them.`,
          `The sponsor hears about problems through rumor before the program reports them.`,
          `Nobody can state, in a sentence, what done looks like.`,
        ] },
        { p: `One of these is normal. Three or four together mean the program needs an outside look.` },
      ],
    },
    {
      h: 'The recovery plan on one page',
      blocks: [
        { p: `Copy this table, put names and dates in it, and give it to the sponsor on the first day. The rest of the essay explains each row.` },
        { table: { caption: 'A recovery plan for a technology program in trouble', head: ['When', 'Do', 'Hand over', 'Decide'], rows: [
          ['Days 1 to 3', 'Agree in writing what you will review and who sees the result. Stop adding new scope', 'One page: what is reviewed, by whom, by which day', 'Who speaks for the sponsor'],
          ['Rest of week 1', 'Read the contracts, the plan and its history, the defects and the spend. Run the system with a real user', 'A list of what works today', 'Which supplier dates you still believe'],
          ['Week 2', 'Talk to the people who do the work, one at a time. Rank scope, schedule, quality and people', 'A short report: true, unknown, recommended', 'Go on, cut down or stop'],
          ['Weeks 3 and 4', 'Estimate what is left with the people who will build it', 'One new plan, as a range, with its assumptions', 'The smallest release worth having'],
          ['Every week after', 'A short review with every supplier in the room', 'One page of accepted work, open defects and spend', 'Every open decision, with a name and a date'],
        ] } },
      ],
    },
    {
      h: 'Where these rules come from',
      blocks: [
        { p: `Three parts of my career shaped this plan.` },
        { ul: [
          `CloudVerg as an advisory practice, 2014 to 2018. I advised enterprise leaders on architecture, delivery and the recovery of troubled programs. In this plan: an outside look first, and a written report the sponsor can act on.`,
          `GE Digital, Senior Director, Engineering, 2019 to 2022. I led engineering teams across North America, Europe and Asia, with test evidence and formal change control built into delivery for customers with strict audit needs. In this plan: count only work that is tested and accepted.`,
          `Agennix, Senior Vice President, Technology, 2003 to 2014. I built IT governance and vendor management from an early stage, and answered to a board, auditors and regulators. In this plan: read what each contract binds a supplier to, and keep a log of what they promised.`,
        ] },
        { p: `If your program is in this state now, my two-week program review covers the first three rows of this table. It is the first link below.` },
      ],
    },
    {
      h: 'The first two weeks',
      blocks: [
        { p: `The pull to act on day one is strong, because everyone is anxious and wants a visible response. Resist it for a short, defined period. A recovery that starts with the wrong diagnosis makes things worse faster.` },
        { p: `Run an independent assessment, and keep it quick, written and done by someone with no stake in the previous plan. This is the pattern that held up in my own work.` },
        { ol: [
          `Agree the scope of the review with the sponsor in writing: what you will look at, what you will not and who will see the result.`,
          `Read the evidence: the contract, the original business case, the plan and its history, defect and test data, financials and the last several status reports.`,
          `Run the system. See what works today, on live data, with a user.`,
          `Talk to the people doing the work, one at a time, away from their managers. Ask what is blocking them, what they would change and what they have stopped saying in meetings.`,
          `Talk to the users and the business owners about what they expected and what they have seen.`,
          `Write a short report covering what is true, what is unknown, what you recommend, and what decisions the sponsor must make.`,
        ] },
        { p: `The conversations matter most. People close to the work usually know exactly what is wrong. They lack either a safe way to say it or someone who will act on it. Your job in those two weeks is to be that person, and to protect them afterward.` },
      ],
    },
    {
      h: 'Separate scope, schedule, quality and people problems',
      blocks: [
        { p: `Troubled programs are described as late. Lateness is a symptom, and four distinct causes produce it. Each needs a different cure, and applying the wrong one wastes months.` },
        { ul: [
          `Scope: the requirements are growing, unclear or contested. The cure is a written, signed baseline and a change process with a price attached to each addition.`,
          `Schedule: the original estimate was unrealistic, or dependencies were missed. The cure is a new estimate built bottom-up by the people who will do the work.`,
          `Quality: the work is delivered but does not function, so rework consumes capacity. The cure is to stop adding features, fix the test and release practice and clear the defect backlog.`,
          `People: the right skills are missing, the leadership is unclear or trust has broken down. The cure is changes in roles, support and sometimes personnel, handled with respect.`,
        ] },
        { p: `Most programs have more than one. Rank them. If quality is the root cause, a perfect new schedule will fail. If scope is the cause, more engineers will only produce more of the wrong things sooner.` },
      ],
    },
    {
      h: 'The re-plan',
      blocks: [
        { p: `You usually get one credible re-plan, and I build it this way.` },
        { ul: [
          `Start from what exists and works. Count what is actually done: working, tested, accepted.`,
          `Estimate the rest with the people who will build it, and give a range with the assumptions underneath. A single date on a troubled program claims more certainty than anyone has.`,
          `Cut scope to the smallest release that delivers value to a user. Everything else goes to a list, with a reason.`,
          `Show the critical path and the external dependencies, including supplier deliveries and decisions the business still owes.`,
          `Add capacity for risks you can already name, and state the amount.`,
          `Say what the re-plan costs and what it saves compared with the alternatives, including stopping.`,
        ] },
        { p: `Then present it as a proposal to the sponsor, with the assumptions on the first page. Sponsors can live with a longer plan. They cannot live with finding out in three months that the new plan was optimistic too.` },
      ],
    },
    {
      h: 'Governance that helps',
      blocks: [
        { p: `Many programs already have governance, and it often adds to the problem, with long reports, a steering group that meets monthly to be told good news, and a culture where bad news travels slowly.` },
        { p: `Recovery governance should be light and frequent, and it should reward candor.` },
        { ul: [
          `A short weekly review with the program lead, the main suppliers and the sponsor's delegate: what was done, what is blocked, what decision is needed.`,
          `One page of measures that cannot be argued with: working software accepted, defects open by severity, milestones met against the re-plan, spend against forecast.`,
          `A visible list of decisions owed, each with a name and a date, including those owed by the sponsor.`,
          `A rule that raising a problem early is rewarded, and that nobody is blamed for reporting it.`,
          `A defined path for escalation, with a short time limit at each step.`,
        ] },
        { p: `People speak up when the consequence is help. If the first response to bad news is blame, you will get no more of it, and you will be steering blind.` },
      ],
    },
    {
      h: 'When several suppliers share the work',
      blocks: [
        { p: `A common pattern in troubled programs is a work split across several suppliers, each of them meeting its own contract while the whole fails. I have written about this under the title "Three Suppliers, Nobody Accountable". The customer ends up as the systems integrator by default, with no authority and no time.` },
        { p: `If you're recovering a program like this, settle the following quickly.` },
        { ol: [
          `Name one party accountable for the integrated outcome. It may be you, one of the suppliers or a new role.`,
          `Read each contract for the obligations that bind: acceptance criteria, service levels, remedies and the notice needed to change anything.`,
          `Hold joint working sessions with every supplier in the room, so that interfaces and handoffs are agreed in front of everyone.`,
          `Tie payment to accepted, working results.`,
          `Keep a log of commitments by each supplier and review it weekly.`,
          `Decide in advance what would cause you to replace a supplier, and tell them.`,
        ] },
        { p: `Treat suppliers as partners where you can. Most want the program to succeed, and a clear agreement on who is responsible for what makes that easier for them too.` },
      ],
    },
    {
      h: 'Telling the sponsor, including when to stop',
      blocks: [
        { p: `Sponsors need to hear three things regularly: where the program stands, what has changed since last time and what you need from them. Keep the same format each week so that changes stand out, and report in the business's terms, such as outcomes accepted and risks open.` },
        { p: `When the evidence says the program should stop, say so. A program deserves to stop when any of the following holds.` },
        { ul: [
          `The business case no longer holds, even with the cheapest credible plan.`,
          `The remaining cost to complete exceeds the value it will deliver.`,
          `The assumptions it was built on have changed, for example the market, the regulation or the technology.`,
          `The organization cannot absorb the change, whatever the program delivers.`,
          `Repeated re-plans have failed for reasons that remain unresolved.`,
        ] },
        { p: `Money already spent is gone, and it should not argue for spending more. Ask what you would decide if you were starting today with what you now know. If you would not begin, say so, and propose how to stop well: keep the parts that have value, close contracts properly, move the people to work that matters and write down what was learned. Give the assessment its full two weeks before you announce a plan. Everything after that goes faster for having started from the facts.` },
      ],
    },
  ],
  related: [
    ['Two-week program review', '/program-review/'],
    ['A sample review report', '/program-review/sample-report/'],
    ['Finance or payroll system in trouble: six questions', '/program-review/finance-system/'],
    ['CloudVerg advisory practice', '/experience/#advisory'],
    ['Advisory work', '/advisory/'],
    ['Leadership approach', '/leadership/'],
    ['GE Digital', '/experience/#ge-digital'],
  ],
};
