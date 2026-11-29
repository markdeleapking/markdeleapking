export default {
  slug: 'industrial-cloud-migration',
  order: 4,
  title: 'Moving industrial software to the cloud without stopping the plant',
  description: 'How to migrate legacy industrial applications to cloud platform services: dependency maps, outage-window cutovers, rollback, dual running and shared SRE.',
  published: '2026-11-29',
  tag: 'Platforms',
  summary: `A plant doesn't pause for your migration plan. Industrial software can move to the cloud safely when you map dependencies, sequence cutovers around outage windows, plan every rollback and build the shared platform and SRE functions that make the result easier to run.`,
  takeaways: [
    `Inventory first. You can't sequence a migration around dependencies you haven't found, and the undocumented ones cause the outages.`,
    `Plan cutovers around the plant calendar. Outage windows are fixed and scarce, and the project calendar has to fit them.`,
    `Every cutover needs a written rollback with a decision point, and the rollback must be rehearsed.`,
    `For regulated industrial customers, validation evidence and change control belong inside the pipeline.`,
    `Tell plant operators what is changing, when, and what to do if it does not work, in their words and on their schedule.`,
  ],
  sections: [
    {
      h: 'Start with the inventory',
      blocks: [
        { p: `Legacy industrial software has often run for many years. It was installed by people who have since moved on, tuned to a specific plant, and connected to neighbors in ways that live only in a few heads. A migration that starts from the application list will miss most of the risk.` },
        { p: `At GE Digital (now part of GE Vernova) I directed the migration of legacy industrial applications to centrally operated cloud platform services. The step that paid off most in that kind of program was the dull one at the start. Build the inventory, then map what depends on what.` },
        { h3: `What the inventory should hold for each application` },
        { ul: [
          `Owner, business purpose and the plants or customers that rely on it.`,
          `What it connects to: other applications, databases, historians, instruments, file shares, scheduled jobs and manual steps that someone performs by hand.`,
          `Data it holds, how much of it, how fast it grows and whether it is a regulated record.`,
          `How it is deployed today, how it is patched and who can log in.`,
          `The hours it must be available and what happens to the plant if it is not.`,
          `Contract and license constraints, including anything that does not move to a cloud environment.`,
        ] },
        { p: `Then check the map against reality. Read the network traffic, look at the scheduled jobs, and ask the operators what they do when the system is down. That last question surfaces the workarounds that become your hidden requirements.` },
      ],
    },
    {
      h: 'Sequence cutovers around plant operations',
      blocks: [
        { p: `A plant has its own calendar. Production runs, planned maintenance, seasonal peaks, customer audits and the outage windows when equipment is deliberately stopped. A cutover can be technically ready and still land in the wrong week.` },
        { p: `I build the sequence from three inputs.` },
        { ol: [
          `Dependency order: shared services and data stores move before the applications that rely on them, or you design an explicit bridge between old and new.`,
          `Plant windows: obtain the calendar from each site, mark the windows when the application can safely be unavailable, and treat them as hard limits.`,
          `Risk order: start with lower-impact applications at a friendly site to prove the method, then take on the critical ones with the benefit of what you learned.`,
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
          `What happens to data written on the new side? If operators have entered readings or records since the switch, the rollback must carry them back or preserve them.`,
          `Who tells the plant, and how?`,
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
        { p: `Where the stakes justify it, run old and new side by side for an agreed period. Feed both with the same inputs, compare the outputs, and set an end date so dual running doesn't become permanent. It costs more, and it buys the confidence that operators and quality teams need before they depend on the new system.` },
      ],
    },
    {
      h: 'Validation evidence and change control for regulated customers',
      blocks: [
        { p: `Many industrial customers operate in regulated settings, where they must show that the software they rely on was changed under control. A migration is a large change, and these customers will ask for evidence.` },
        { p: `I set delivery governance for regulated industrial customers so that validation evidence, traceability and formal change control were built into the pipeline. Requirements link to tests, tests link to results, approvals are recorded against the release, and the whole record can be produced on request. When that's automatic, the migration needs no parallel paperwork effort, and the customer can see the same facts the team sees.` },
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
          `Review spend monthly against the plan, and explain differences in terms finance and the plants both follow.`,
          `Hold the decommissioning dates as firmly as the cutover dates. An old environment left running after a successful move is the most common leak.`,
        ] },
      ],
    },
    {
      h: 'Communicating with plant operators',
      blocks: [
        { p: `The people who run the plant carry the consequences of your change, and they know things you don't. Treat them as partners from the start.` },
        { ul: [
          `Talk to operators during the inventory. Ask what they rely on and what they do when it fails.`,
          `Give notice well ahead, in short and specific language: what changes, on which day, for how long, and what they will notice.`,
          `Give them a single contact during the window and a clear way to say stop.`,
          `After the cutover, check in the next day and again after a week. Fix what they report, and tell them you did.`,
        ] },
        { p: `A plant that trusts the team will tell you early when something looks wrong. For a migration that has to fit a plant calendar, the inventory and the rollback plan come first. Mistakes in either show up in the very first outage window.` },
      ],
    },
  ],
  related: [
    ['GE Digital', '/experience/#ge-digital'],
    ['Leadership approach', '/leadership/'],
    ['Advisory work', '/advisory/'],
    ['Verg console', '/work/verg-console/'],
  ],
};
