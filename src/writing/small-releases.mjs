// Field guide essay. Voice: content/voice.md. Facts: content/profile.md and src/work.mjs only.
export default {
  slug: 'small-releases',
  order: 6,
  title: 'Small releases: the discipline behind a dozen live products',
  description: 'Small tested batches, clean deploys, host locks, smoke tests, live-equals-committed checks and one-command rollback, plus how to move a monthly team there.',
  published: '2026-11-29',
  tag: 'Reliability',
  summary: `Frequent small releases are safer than rare large ones, for mechanical reasons. This is the release path I use to run more than a dozen live products: what runs before the switch, what runs after it, how rollback works and which measures to watch. It ends with a plan for bringing the habit to a team that ships once a month.`,
  takeaways: [
    `A small batch has a small blast radius and a short list of suspects when something fails.`,
    `Deploy from a clean, committed, pushed state and never from a working folder, and check that what's live matches what was committed.`,
    `Run one heavy step per host at a time, and enforce it with a lock.`,
    `Every deploy ends with a smoke test, and a failed one rolls back without waiting for a person.`,
    `Recovery time matters as much as speed. When rollback is one command, deploying gets calm.`,
  ],
  sections: [
    {
      h: 'Why small releases are safer',
      blocks: [
        { p: `A release is a bet that the change does what you think. A large release is a large bet, placed rarely by people who are out of practice at shipping. When it fails, the suspect list is long, the diff is hard to read and the on-call engineer is the one reading it at night.` },
        { p: `A small release changes the arithmetic. Fewer lines mean fewer interactions between changes. If something goes wrong, the cause is usually in the last thing you shipped, and reverting it is cheap. Shipping becomes ordinary, so the scripts get exercised daily and their bugs turn up early.` },
        { p: `I run more than a dozen live products on a handful of Linux servers, and I carry the pager. That only works if every deploy follows the same path, every failure shows up quickly and every risky action has a way back.` },
      ],
    },
    {
      h: 'Before the switch: a clean state, a lock and a build',
      blocks: [
        { p: `The path starts before the build, and three rules do most of the work.` },
        { ol: [
          `Commit and push first. The release is built from the pushed head, never from whatever happens to be in someone's working folder, so unpushed edits, stray files and half-finished experiments stay out.`,
          `Build from a clean copy. Export the pushed commit into a fresh directory and build there. That takes the "works on my machine" class of failure out of production.`,
          `Check ancestry. Before the switch, confirm that the release currently live is an ancestor of the one you're about to ship. If it isn't, someone shipped something you haven't seen, and your deploy would silently overwrite it. Stop and look.`,
        ] },
        { p: `The ancestry check exists because of a real failure. Several sites at CloudVerg were once rolled back when agent sessions deployed stale, unpushed copies over newer work. The rules above came out of that incident, along with a simple split: each site belongs to one session at a time.` },
        { p: `Then take the lock. Only one heavy step, such as a build, a deploy or a browser sweep, runs on a host at a time, and it runs at low priority. A lock is a file or a small service that a script has to hold before it starts. Politeness breaks down the moment two people are busy, and a lock doesn't care.` },
        { p: `On a host that's also serving traffic, run targeted tests instead of the entire suite, and keep the full suite in your pipeline where it can take its time. Scheduled background jobs should check load and memory and skip a run, recorded as skipped and not as failed, when the machine is busy. A busy machine shouldn't page anyone.` },
      ],
    },
    {
      h: 'The switch: release folders and a link',
      blocks: [
        { p: `Make the switch atomic and reversible. Each release is its own folder, and a link called current points at one of them. To deploy, upload the new release beside the old one, then repoint the link in a single step. Nothing is modified in place, so there's never a moment when half the files are old and half are new.` },
        { p: `Keep the last several release folders. I keep five. Rollback then takes no rebuild. You repoint the link at the previous folder and restart the service, which takes seconds and needs no network and no build tools.` },
        { p: `Wrap the repoint in one command that anyone on call can run without reading a runbook. If rollback means remembering six steps, it won't happen at the speed you need.` },
      ],
    },
    {
      h: 'After the switch: smoke tests and live equals committed',
      blocks: [
        { p: `A deploy that exited cleanly has proved only that the script ran. A smoke test is a short, fast set of checks against the live site, run automatically after every deploy, and it's what shows the product works.` },
        { p: `A starting checklist for the smoke test:` },
        { ul: [
          `Every public page returns 200. Walk the whole sitemap or a maintained list, since the home page alone proves little.`,
          `Content types are right. HTML pages come back as HTML, scripts and styles as themselves and images as images. A server that answers 200 with an error page in the wrong type is a classic silent failure.`,
          `Security headers are present on every response: content security policy, transport security, and frame and content-type protections.`,
          `The sign-in page loads and a protected page refuses an anonymous request.`,
          `A health endpoint reports the expected version, and the database and cache respond.`,
          `One real task passes. For a shop that's add to cart, and for a console it's creating and deleting a record.`,
        ] },
        { p: `Then verify that live matches committed. Ask the running service which commit it was built from and compare that with the commit you meant to ship. It sounds trivial, and it catches a deploy that went to the wrong host, a cache serving an old release or a second session that deployed on top of you.` },
        { p: `If the smoke test fails, roll back automatically and then tell a person. The person decides what to do next with the failure in hand and the site already healthy.` },
      ],
    },
    {
      h: 'Recovery time is half of the score',
      blocks: [
        { p: `Teams often tune for deployment speed and forget the other side. In an incident, what matters is how long users were affected, and that depends on how fast you can undo a change. A team that can roll back in seconds can afford to deploy often, because a mistake is cheap. A team that needs an hour to recover will rationally deploy rarely, and each deploy will carry more fear.` },
        { p: `The DORA research gives the vocabulary. Four measures describe delivery performance: deployment frequency, lead time for changes, change-fail rate and time to restore service. More recent versions add rework rate. The measures are paired on purpose. In the teams that do well, throughput and stability rise together, and they only look like a trade-off when the release process is manual and fragile.` },
        { p: `Track them where you can read them without effort. Deploys come from your pipeline logs, lead time from first commit to verified deploy, change-fail rate from rollbacks and hotfixes, and time to restore from incident open to incident closed. Put the four numbers on a page the whole team sees.` },
      ],
    },
    {
      h: 'Bringing this to a team that ships monthly',
      blocks: [
        { p: `A monthly release is usually the scar from one bad release. The answer was more ceremony and more waiting, which made the next release bigger and the next failure worse. The way out is to shrink the batch and improve the safety net together.` },
        { ol: [
          `Measure first. Write down current lead time and change-fail rate. You need a baseline to show progress, and it'll usually be worse than people think.`,
          `Make the build repeatable. One command should build from a clean checkout, so fix everything that stops it.`,
          `Add the smoke test, even a short one. Five checks that run every time are worth more than fifty that run when someone remembers.`,
          `Make rollback one command and practice it on a quiet afternoon. Do it twice. Teams trust a path they've walked.`,
          `Release the next change on its own, mid-week, as soon as it's ready. Start with a low-risk one.`,
          `Move to weekly, then daily for the services with good tests. Use feature flags for work that can't ship in small slices.`,
          `Hold a short review after every failed deploy. Ask what the path allowed, and fix the path.`,
        ] },
        { p: `The cultural change is slower than the technical one. People who've been burned need to see a few boring deploys in a row before they believe the new system. Give them that evidence, and be honest when something goes wrong. A rollback that worked as designed is a good story to tell.` },
        { p: `Running a dozen products this way doesn't take heroics. The rules just make the next deploy no more frightening than the last one.` },
      ],
    },
  ],
  related: [
    ['Keeping a dozen live products steady', '/work/running-the-fleet/'],
    ['Verg: networking, security and monitoring in one console', '/work/verg-console/'],
  ],
};
