// Guide. Voice: content/voice.md. Facts: the Verg e2e gate (scripts/verg-e2e.mjs in ~/Projects/verg) and how the fleet ships.
export default {
  slug: 'evidence-gate-before-deploy',
  order: 4,
  title: 'How an evidence gate decides what may ship',
  short: 'How an evidence gate decides what may ship',
  question: 'How do you stop untested changes from reaching production when AI agents write most of the code?',
  description: 'How the Verg gate works: no deploy without a green test round for that exact commit, rounds that prove real content renders, tests sized to the change.',
  published: '2026-12-07',
  tag: 'Delivery',
  summary: `At CloudVerg, AI agents write most of the code and several of them can work on the same fleet at once. A report that says "tested" is a claim. So production has one door, the ship command, and that door checks for evidence: a green test round recorded against the exact commit being deployed. No round, no deploy. The details that make the gate useful are how evidence is tied to a commit, what a round has to prove, and how much testing a change needs.`,
  takeaways: [
    `One way into production, and it checks for a recorded green round for the exact commit.`,
    `Evidence lives in the repository next to the code, keyed by commit, so it travels with the change.`,
    `A round has to prove that real content renders. A page that answers 200 with placeholder images is a failure.`,
    `Size the testing to the change. Full suites are for money, sign-in, security, migrations and shared code.`,
    `Every pass includes checks nobody wrote a test for: a rushed phone user, empty and error states, hostile input, a screen reader.`,
  ],
  sections: [
    {
      h: 'One door into production',
      blocks: [
        { p: `Every site deploys through one command. The older direct deploy scripts refuse to run unless the deploy system calls them. That single path is what makes a gate possible: there is nowhere else for an untested change to go.` },
        { p: `When a ship starts, the gate looks up the commit being deployed and asks whether it has a green round recorded on a local development server. If not, the ship stops with a plain message and nothing is deployed. Rollbacks skip the gate, because going back to a release that already ran is always allowed.` },
      ],
    },
    {
      h: 'Tie evidence to the commit',
      blocks: [
        { p: `Test rounds are written to a small file in the repository and committed with the change. Each round records the commit, the pages tested, the result and the time. A red round can be recorded too, and it never counts.` },
        { p: `A few rules keep the evidence honest without making it painful:` },
        { ul: [
          `A commit that changes only the evidence file carries the rounds of the commit before it. Any commit that changes code needs its own round.`,
          `Automatic checkpoint commits that include code are not walked over. We learned that when a checkpoint holding another session's untested files shipped on the round of an earlier commit.`,
          `A rebase renames commits, so each round also stores a fingerprint of the change itself. A rebased commit with the same change keeps its evidence.`,
          `A green round has to name a local development server. A round against production doesn't prove the change was tested before it shipped.`,
        ] },
      ],
    },
    {
      h: 'Make a round prove something',
      blocks: [
        { p: `Early on a green round meant the pages answered with status 200. Then a shop shipped product cards showing placeholder art. Every round had passed, because the pages loaded fine while the service behind the product images was failing.` },
        { p: `Now a round scans each tested page for its images, sources and background images, and the round is red when any of them fails or is suspiciously small. Commerce, media and data-driven pages also need a verify command that checks the real data is on the page and not a fallback. The page loading is the start of the test, not the end.` },
      ],
    },
    {
      h: 'Size the testing to the change',
      blocks: [
        { p: `We started with three full rounds before every deploy. Full passes took fifteen minutes or more, stacked up on the build machines and slowed every ship. Now one green round is enough, and a second only happens when the first one finds something.` },
        { p: `Each round covers the radius of the change: its own tests, the pages and flows it touches, and their direct neighbours, such as shared components and callers. The full suite runs when it is really needed: money, sign-in or security paths, a data migration, a change to shared code, a framework or a dependency, or a spot test that fails outside the expected radius.` },
        { p: `Spot tests are done the way a visitor would meet the change: clicking through the changed pages and their links in a browser at phone and desktop width. Then come the checks nobody writes a test case for. A rushed phone user on a bad connection. Empty and error states. Hostile input. A first-time visitor. Someone using a screen reader. A bot.` },
      ],
    },
    {
      h: 'Why a gate and not a policy',
      blocks: [
        { p: `A written rule that says "test before you deploy" works until a busy afternoon. Agents are confident when they are right and equally confident when they are wrong, and people are no different under pressure. A gate in code makes the evidence a precondition instead of a promise, and it gives every reviewer the same question to ask: where is the round for this commit?` },
      ],
    },
  ],
  related: [
    ['How to run zero-downtime deploys on a handful of VMs', '/guides/zero-downtime-deploys-few-vms/'],
    ['Case study: leading AI agents as an engineering team', '/work/ai-native-engineering/'],
    ['Essay: small releases', '/writing/small-releases/'],
  ],
};
