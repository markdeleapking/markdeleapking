// Guide. Voice: content/voice.md. Facts: src/work.mjs (running-the-fleet) and the Verg deploy tooling (ship, release switch, exit codes).
export default {
  slug: 'zero-downtime-deploys-few-vms',
  order: 3,
  title: 'How to run zero-downtime deploys on a handful of VMs',
  short: 'Zero-downtime deploys on a handful of VMs',
  question: 'How do you deploy many small sites to a few servers with no downtime and a fast way back?',
  description: 'Release folders, an atomic link switch, health checks with automatic rollback, builds kept off the serving host, and deploys that name their commit.',
  published: '2026-12-07',
  tag: 'Reliability',
  summary: `More than a dozen live products share a handful of Linux servers at CloudVerg, and every one of them deploys the same way. Each release goes into its own folder, a link switches to it in one step, health checks decide whether it stays, and one command goes back. The parts that took longer to get right were around the switch: building somewhere other than the machine serving customers, making a deploy name the exact commit it ships, and making sure a failed deploy never disturbs the release that was working.`,
  takeaways: [
    `Deploy from a clean copy of the pushed commit, never from a working folder.`,
    `Put each release in its own folder and switch a "current" link in one atomic step. Keep the last few releases.`,
    `Run a health check and a smoke test after the switch. A failure rolls back on its own.`,
    `Build away from the servers that serve customers, and let only one heavy step run on a machine at a time.`,
    `Make each deploy name its commit and refuse to report success for any other one.`,
  ],
  sections: [
    {
      h: 'The release layout',
      blocks: [
        { p: `Every site on the fleet has a releases folder with one subfolder per release and a link called "current" that the web server or service points at. A deploy uploads the new build into a fresh folder, then moves the link. On Linux that move is atomic, so a visitor gets either the old release or the new one, never half of each.` },
        { p: `After the switch a health check and a smoke test run against the live site. If either fails, the link moves back on its own. One command returns to the previous release at any time, and the last few releases stay on disk so that command is always fast.` },
      ],
    },
    {
      h: 'Ship the commit you tested',
      blocks: [
        { p: `Push first, then deploy from a clean copy of the pushed commit. A working folder can hold someone else's half-finished change, and with several agent sessions working on the same fleet, that is a real risk.` },
        { p: `Before switching, the deploy confirms that the live release is an ancestor of the one shipping. If it isn't, someone else shipped work that this release doesn't contain, and the deploy stops so it can't overwrite it.` },
        { p: `The deploy also names its commit. The ship command records which commit it was asked to deploy, the deployer waits a few minutes for its own copy of the repository to hold that commit, and it fails with a plain message if it never does. We added this after a ship reported success on the commit before the one that was asked for. A deploy must never say done for a commit other than the one it was given.` },
      ],
    },
    {
      h: 'Keep builds off the machines that serve customers',
      blocks: [
        { p: `On a few servers the biggest risk to uptime is often your own deploy. A build that runs on the same machine as live sites takes CPU and memory from them for minutes at a time.` },
        { p: `Builds run on separate build machines, and only the finished output crosses the network to the host, as a delta of the files that changed. Only one heavy step (build, deploy or browser test) runs on a machine at a time, at low priority, and scheduled jobs skip a run when load or memory is high instead of piling on.` },
        { p: `Locks should be as small as the thing they protect. Early on, one lock covered a whole deploy, build included, so a single slow build held up every other site's deploy for its full length. Now a lock covers one resource: one app, one shared config file, one database migration. Sites that don't share anything deploy side by side.` },
      ],
    },
    {
      h: 'Say clearly what a failed deploy did',
      blocks: [
        { p: `A deploy can fail before it switches anything, or after. Those need different responses, so the deploy step reports which one happened. It exits with one code when it deployed, one when there was nothing to do, and a separate code when it failed and the release that served before is still the one serving. Anything else means live may have changed.` },
        { p: `That separate code exists because of an incident. Deploys that were refused before the switch were still treated as failures that needed a rollback, and the rollback restarted a healthy site that had never changed. Now a failed deploy that left live alone starts no rollback, and a rollback only ever returns to the release recorded just before that deploy's switch. It never picks a target by name or date.` },
      ],
    },
    {
      h: 'Check it like a visitor would',
      blocks: [
        { p: `A green deploy board is a claim. After each ship I check the site's own health and version, confirm the live commit matches the one shipped, and request the pages the change touched. Deploying small changes often keeps each of those checks short, and makes the way back easy when one fails.` },
      ],
    },
  ],
  related: [
    ['Essay: small releases', '/writing/small-releases/'],
    ['Case study: keeping a dozen live products steady', '/work/running-the-fleet/'],
    ['How an evidence gate decides what may ship', '/guides/evidence-gate-before-deploy/'],
  ],
};
