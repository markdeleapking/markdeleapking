export default {
  slug: 'legacy-cloud-migration',
  order: 4,
  title: 'Legacy system migration to the cloud: a plan that keeps the business running',
  description: 'A legacy to cloud migration plan on one page: inventory, first move, rehearsal, cutover and switch-off, with what must be true before each step starts.',
  published: '2026-11-29',
  tag: 'Platforms',
  summary: `The business doesn't pause for your migration plan. Legacy software can move to the cloud safely when you map dependencies, sequence cutovers around agreed change windows, plan every rollback and build the shared platform and SRE functions that make the result easier to run.`,
  takeaways: [
    `Inventory first. You can't sequence a migration around dependencies you haven't found, and the undocumented ones cause the outages.`,
    `Plan cutovers around the business calendar. Change windows are fixed and scarce, and the project calendar has to fit them.`,
    `Every cutover needs a written rollback with a decision point, and the rollback must be rehearsed.`,
    `For customers who are audited, test evidence and change control belong inside the pipeline.`,
    `Tell the people who use the system what is changing, when, and what to do if it does not work, in their words and on their schedule.`,
  ],
  sections: [
    {
      h: 'The migration plan on one page',
      blocks: [
        { p: `Use this as the first page of your own plan. Do not start a step until its last column is true.` },
        { table: { caption: 'A plan for moving legacy systems to the cloud', head: ['Step', 'What happens', 'Who signs it off', 'True before the next step'], rows: [
          ['1. Inventory', 'List every application, its owner, its data and what depends on it', 'The owner of each application', 'Network traffic and scheduled jobs match the map'],
          ['2. Platform', 'Set up sign-in, backups, monitoring and releases once, for all teams', 'The head of operations', 'A small test service runs there and has been restored from a backup'],
          ['3. First move', 'Move one low-impact application with a friendly team', 'That team', 'They work on it for two weeks without asking for the old one'],
          ['4. Rehearsal', 'Copy the data in full, time the switch and practice the way back', 'The process owner', 'Counts and totals match, and the way back fits the window'],
          ['5. Cutover', 'Final copy and switch, inside the agreed change window', 'One named person', 'Users have finished a normal day of work'],
          ['6. Switch off', 'Read only first, then off, and end the contract', 'Finance and the auditor', 'Records are kept where the auditor can reach them'],
        ] } },
      ],
    },
    {
      h: 'Where these rules come from',
      blocks: [
        { ul: [
          `GE Digital, Senior Director, Engineering, 2019 to 2022. I directed the move of legacy applications to centrally operated cloud platform services, with each cutover planned around customer operations and agreed change windows. I also built the shared SRE and platform teams and retired overlapping services. In this plan: steps 2, 5 and 6.`,
          `Agennix, Senior Vice President, Technology, 2003 to 2014. I headed business applications, data platforms and infrastructure in a controlled, audited environment. In this plan: a named person signs off each step, and the records outlive the system.`,
          `CloudVerg, my own company, since 2023. I run the servers and databases and carry the pager. Every release there can be taken back with one command. In this plan: a switch without a tested way back is not ready.`,
        ] },
      ],
    },
    {
      h: 'Start with the inventory',
      blocks: [
        { p: `Legacy software has often run for many years. It was installed by people who have since moved on, tuned to one team or site, and connected to neighbors in ways that live only in a few heads. A migration that starts from the application list will miss most of the risk.` },
        { p: `At GE Digital I directed the migration of legacy applications to centrally operated cloud platform services. The step that paid off most in that kind of program was the dull one at the start. Build the inventory, then map what depends on what.` },
        { h3: `What the inventory should hold for each application` },
        { ul: [
          `Owner, business purpose and the teams or customers that rely on it.`,
          `What it connects to: other applications, databases, reports, file shares, scheduled jobs and manual steps that someone performs by hand.`,
          `Data it holds, how much of it, how fast it grows and whether an auditor will ask for it.`,
          `How it is deployed today, how it is patched and who can log in.`,
          `The hours it must be available and what happens to the business if it is not.`,
          `Contract and license constraints, including anything that does not move to a cloud environment.`,
        ] },
        { p: `Then check the map against reality. Read the network traffic, look at the scheduled jobs, and ask the people who use it what they do when the system is down. That last question surfaces the workarounds that become your hidden requirements.` },
      ],
    },
    {
      h: 'Sequence cutovers around the business',
      blocks: [
        { p: `Every business has its own calendar. Quarter close, planned maintenance, seasonal peaks, customer audits and the few windows when a system can be switched off. A cutover can be technically ready and still land in the wrong week.` },
        { p: `I build the sequence from three inputs.` },
        { ol: [
          `Dependency order: shared services and data stores move before the applications that rely on them, or you design an explicit bridge between old and new.`,
          `Change windows: get the calendar from each team, mark the windows when the application can safely be unavailable, and treat them as hard limits.`,
          `Risk order: start with lower-impact applications with a friendly team to prove the method, then take on the critical ones with the benefit of what you learned.`,
        ] },
        { p: `Where a window is short, shrink the work inside it. Prepare the target environment in advance, copy most of the data ahead of time, and use the window only for the final synchronization and the switch.` },
        { p: `Hold a go or no-go meeting before every window, with named people, the readiness checklist and an explicit stop condition. Teams that go ahead because they're tired of waiting are the ones that cause outages.` },
      ],
    },
    {
      h: 'Planning the rollback',
      blocks: [
        { p: `Every cutover needs a rollback that was written before the work began and tested before the window opened. Ask four questions of each one.` },
        { ul: [
          `What is the trigger? Name the symptoms, the thresholds and the person who calls it.`,
          `By what time must we decide? After a certain point, going back takes longer than going forward, and everyone should know when that point is.`,
          `What happens to data written on the new side? If people have entered records since the switch, the rollback must carry them back or preserve them.`,
          `Who tells the people affected, and how?`,
        ] },
        { p: `Rehearse the rollback in a test environment as seriously as the cutover. Until a rollback has been exercised, you don't know that it works.` },
      ],
    },
    {
      h: 'Data migration and dual running',
      blocks: [
        { p: `Data is where most migration problems hide, because it carries years of exceptions. Plan it as its own work stream, with an owner.` },
        { ul: [
          `Profile the data early and fix quality issues at the source where you can, before they reach the new platform.`,
          `Migrate in rehearsals: full copies into a test environment, with reconciliation checks on counts, totals and a sample the process owner reviews.`,
          `Keep a time-ordered record of what moved and when.`,
          `Define what happens to history: what is moved, what is archived and where archived data can still be read.`,
        ] },
        { p: `Where the stakes justify it, run old and new side by side for an agreed period. Feed both with the same inputs, compare the outputs, and set an end date so dual running doesn't become permanent. It costs more, and it buys the confidence that users and quality teams need before they depend on the new system.` },
      ],
    },
    {
      h: 'Evidence and change control for audited customers',
      blocks: [
        { p: `Many enterprise customers are audited, and they must show that the software they rely on was changed under control. A migration is a large change, and these customers will ask for evidence.` },
        { p: `I set delivery governance for those customers so that test evidence, traceability and formal change control were built into the pipeline. Requirements link to tests, tests link to results, approvals are recorded against the release, and the whole record can be produced on request. When that's automatic, the migration needs no parallel paperwork effort, and the customer can see the same facts the team sees.` },
        { p: `Agree with each customer, before the first cutover, which changes they treat as significant, what notice they need, and who signs off.` },
      ],
    },
    {
      h: 'Building the shared platform and SRE functions',
      blocks: [
        { p: `Moving applications to a centrally operated platform pays off only if the platform is run well. If every product team keeps its own pipelines, monitoring and on-call, you have moved the servers and kept the fragmentation.` },
        { p: `I built the SRE and platform engineering functions that gave product teams shared CI/CD, observability and incident management. Five principles shaped that work.` },
        { ul: [
          `Treat the platform as a product whose customers are the product teams. Ask them what slows them down, publish a roadmap and measure their satisfaction.`,
          `Offer a paved path that is easier than going alone. Teams adopt what saves them work.`,
          `Define service level objectives with each team, and let the error budget guide the choice between shipping and stabilizing.`,
          `Run one incident process: severity levels, a named incident lead, a written review within days, and follow-up work that is tracked until it is done.`,
          `Make dashboards and alerts consistent so that an engineer on call can read an unfamiliar service in minutes.`,
        ] },
        { p: `Migration also lets you retire services that overlap, so count them as you inventory. In the program I directed, retiring overlapping services and tooling was part of the budget discipline, and it simplified operations as much as it saved money.` },
      ],
    },
    {
      h: 'Managing budget through the migration',
      blocks: [
        { p: `Migrations cost more in the middle than at either end, because you run two environments at once. Plan for that peak openly with finance.` },
        { ul: [
          `Show the budget as three phases: the current state, the overlap period and the target state, with a date when the old environment is switched off.`,
          `Track committed contracts and their end dates so you do not pay for hosting you no longer use.`,
          `Tag cloud resources by application and owner from day one, and send each team its own usage.`,
          `Review spend monthly against the plan, and explain differences in terms finance and the business both follow.`,
          `Hold the decommissioning dates as firmly as the cutover dates. An old environment left running after a successful move is the most common leak.`,
        ] },
      ],
    },
    {
      h: 'Communicating with the people who use it',
      blocks: [
        { p: `The people who use the system every day carry the consequences of your change, and they know things you don't. Treat them as partners from the start.` },
        { ul: [
          `Talk to users during the inventory. Ask what they rely on and what they do when it fails.`,
          `Give notice well ahead, in short and specific language: what changes, on which day, for how long, and what they will notice.`,
          `Give them a single contact during the window and a clear way to say stop.`,
          `After the cutover, check in the next day and again after a week. Fix what they report, and tell them you did.`,
        ] },
        { p: `A business that trusts the team will tell you early when something looks wrong. For a migration that has to fit a business calendar, the inventory and the rollback plan come first. Mistakes in either show up in the very first change window.` },
      ],
    },
  ],
  related: [
    ['GE Digital', '/experience/#ge-digital'],
    ['Leadership approach', '/leadership/'],
    ['Advisory work', '/advisory/'],
    ['Two-week program review', '/program-review/'],
    ['A sample review report', '/program-review/sample-report/'],
    ['Verg console', '/work/verg-console/'],
  ],
};
