// Field guide essay. Voice: content/voice.md. Facts: the public pages for Verg Plan (cloudverg.com/products/vergplan/) and
// the 400 timed deploys (cloudverg.com/cloud/deploy-times/). No server names, no costs, no customers.
export default {
  slug: 'plans-that-finish',
  order: 11,
  title: 'Plans that finish: letting AI agents ship with the laptop closed',
  description: 'How a written plan lets AI agents test, merge and release software safely, what 57 releases that never went live taught me, and the rules worth copying.',
  published: '2026-12-25',
  tag: 'AI and engineering',
  summary: `AI agents are good at starting work and poor at finishing it. A session runs out, a laptop closes, and nobody knows which steps were done. I moved the finishing out of the conversation and into a written plan that runs on our own machines. This is how it works, what stopped 57 of 400 releases, and what I would copy in any team.`,
  takeaways: [
    `Let the agent write the steps, and let something steadier carry them out.`,
    `Merge only a commit that passed its checks, and run the checks again if the main branch moved.`,
    `Give each step an answer to one question before it starts: what happens if this fails?`,
    `Whoever wrote the plan can't approve it.`,
    `Count the releases that didn't go live. They show what your safety net catches.`,
  ],
  sections: [
    {
      h: 'The problem was the last mile',
      blocks: [
        { p: `At CloudVerg, AI agents write and test most of the code. For a long time each agent also did its own releasing. It ran the tests, waited, merged, waited, released, and watched the site. All of that lived in one conversation.` },
        { p: `Conversations end. A laptop goes to sleep, a session reaches its limit, or the agent is asked to do something else. Then a change sits half released, and the next agent has to work out what happened. The waiting was wasteful too. An expensive model was being paid to watch a progress line.` },
        { p: `People have the same trouble. If you've ever taken over a release from someone who went home, you know the feeling. The knowledge of what was done, and what was left, is in their head.` },
      ],
    },
    {
      h: 'Write the steps down, then hand them over',
      blocks: [
        { p: `So we split the work in two. The agent thinks and writes a plan. A plain program carries it out on our own machines, with no AI in the loop. The product is called Verg Plan, and we use it for our own releases every day.` },
        { p: `A plan is a short list. It names the project, the exact commit to start from and a branch of its own. Then come the steps, and what each step needs before it can start. Steps that don't depend on each other run side by side.` },
        { ol: [
          `Test the change on a build machine, in a fresh copy.`,
          `Merge it, if the tests passed.`,
          `Release it through the same gate as every other release.`,
          `Check that the live site works.`,
          `If it doesn't, go back to the previous release.`,
        ] },
        { p: `Once the plan is handed over, the agent can stop. It's woken once, when the plan has ended or needs a decision, and it gets a summary small enough to read in a few seconds. The logs stay where they are until someone wants them.` },
      ],
    },
    {
      h: 'What a plan may not do',
      blocks: [
        { p: `Work that runs by itself needs firm limits, and most of the design went into those.` },
        { ul: [
          `It never works on the main branch. Main moves forward only to a commit the checks passed on, and nothing is ever forced.`,
          `If main moved in the meantime, the plan's change goes on top of the new version and is tested again there. Two changes that are each fine alone can break each other.`,
          `It carries no secrets. A plan that contains anything that looks like a password or a key is refused before it starts.`,
          `When a step fails and an AI is asked for a fix, that fix can't touch release scripts, package files or settings. An agent under pressure to turn a test green shouldn't be able to edit the test machine.`,
          `Changes to payments, sign-in or stored data have to pass the full set of tests before they merge.`,
          `Where a person has to sign off, the plan waits for one. The agent that wrote the plan can't approve its own work.`,
          `Fixes are counted. After the allowed number, the plan stops with a plain reason and nothing is released.`,
        ] },
      ],
    },
    {
      h: 'What stopped 57 of 400 releases',
      blocks: [
        { p: `In December we read the signed records of 400 of our own deploys, from December 9 to December 25, and published them. 343 went live. The other 57 are the more useful part.` },
        { table: { caption: 'Why 57 of 400 deploys did not go live', head: ['Times', 'Reason', 'What visitors saw'], rows: [
          ['21', 'Another job was already running on the same app', 'No change, nothing was started'],
          ['12', 'The commit was not on the branch', 'No change, stopped after the fetch'],
          ['9', 'The app did not build', 'No change, stopped before the switch'],
          ['8', 'The server did not answer in time', 'Counted as failed'],
          ['3', 'The settings had changed since they were signed', 'No change, refused by the server'],
          ['2', 'The code could not be fetched', 'No change, stopped at the first step'],
          ['2', 'The new version failed its health check', 'The old version kept running'],
        ] } },
        { p: `More than half of them, 33, were about coordination: two jobs wanting the same app, or a commit that wasn't where the request said it was. Only 11 were a fault in the software itself. When many agents work at once, the first thing to get right is who may do what, and when.` },
        { p: `The time matters as well. The middle small app went live in 39 seconds, and the middle large one in 4 minutes and 27 seconds. Short releases get used. Long ones get saved up, and then you're back to large, risky batches.` },
      ],
    },
    {
      h: 'A check can be wrong too',
      blocks: [
        { p: `One failure taught me more than the others. A check after a release tried to reach a server, got no answer, and reported the release as bad. The site was healthy. The check had lost its own way in, and it read silence as failure. A good release came close to being undone.` },
        { p: `We changed the rule. When the first way of asking gives no answer, the check now asks a second way, through the address that visitors use, before it calls anything broken. "I couldn't look" and "I looked and it's broken" are different answers, and a system that acts on its own has to know which one it has.` },
      ],
    },
    {
      h: 'If you want to try this with your team',
      blocks: [
        { p: `You don't need our product to start. Take your next release and write it as a list that someone else could finish.` },
        { ol: [
          `Name the exact commit. "The latest version" means something else an hour later.`,
          `Write down what each step needs before it can start.`,
          `For every step, choose now: stop, try again, or go back.`,
          `Keep one lock for each app, so that two people or two agents can't release at the same moment.`,
          `Have someone other than the author say yes when the change is risky.`,
          `Keep a list of the releases that didn't go live, with one line on why. Read it once a month.`,
        ] },
        { p: `The list will be dull, and that's a good sign. If you run agents, or are about to, let's compare notes on where to draw the limits.` },
      ],
    },
  ],
  references: [
    { url: 'https://cloudverg.com/cloud/deploy-times/', title: 'We timed 400 real deploys', publisher: 'CloudVerg' },
    { url: 'https://cloudverg.com/products/vergplan/', title: 'Verg Plan', publisher: 'CloudVerg' },
  ],
  related: [
    ['A field guide to leading AI agents', '/writing/leading-ai-agents/'],
    ['Small releases', '/writing/small-releases/'],
    ['AI-native engineering', '/work/ai-native-engineering/'],
    ['Keeping a dozen live products steady', '/work/running-the-fleet/'],
  ],
};
