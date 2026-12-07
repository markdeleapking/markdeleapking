// Guide. Voice: content/voice.md. Facts: src/work.mjs (running-the-fleet, ai-native-engineering) and src/writing/ai-spend-ceiling.mjs.
export default {
  slug: 'cut-ai-spend-gateway',
  order: 2,
  title: 'How to cut AI spend by more than 70 percent without dropping a feature',
  short: 'How to cut AI spend by more than 70 percent',
  question: 'How do you cut AI model spend sharply without switching features off?',
  description: 'How CloudVerg cut AI spend by more than 70 percent: one gateway, remove the waste, route each task to the smallest model that holds, then cap.',
  published: '2026-12-07',
  tag: 'AI and cost',
  summary: `At CloudVerg every product calls models through one gateway, with a daily cap per product and a ceiling for the whole fleet. Putting that in place cut AI spend by more than 70 percent and no feature was switched off. The savings came from doing things in the right order: see every call, remove the waste, move each task to the smallest model that holds its quality, and only then put hard limits over what is left.`,
  takeaways: [
    `Send every model call through one gateway first. You can't cut what you can't see per product and per feature.`,
    `Most early spend is waste: big models on small tasks, repeated prompts, runaway retries and background jobs running faster than intended.`,
    `Move a task to a smaller model only after it passes the same examples and rubric you use in review.`,
    `Cap each product, then set a fleet ceiling under the sum of the caps. Make the refusal clear and kind.`,
    `The same routing applies to AI coding agents: the strongest model plans and reviews, cheaper ones do the volume.`,
  ],
  sections: [
    {
      h: 'Step 1: one gateway for every call',
      blocks: [
        { p: `The gateway is a small service between your products and the model providers. It holds the provider keys, so the products don't. It writes one line per call with the product, the feature, the model, the tokens and the result. It routes and it enforces limits.` },
        { p: `Until every call goes through it, any number you have is a guess. Once each call was tied to a product and a feature, the waste was easy to see.` },
      ],
    },
    {
      h: 'Step 2: remove the waste before you limit anything',
      blocks: [
        { p: `A surprising bill tempts people to switch something off. That works, and it costs you the features that made the product worth using. In a young AI product most of the spend is waste nobody could see. Look for these first:` },
        { ul: [
          `A large model answering questions a small one handles fine.`,
          `The same prompt sent over and over for content that hasn't changed. Cache it.`,
          `Retry loops with no limit, and agents that call tools until they find an answer. Cap the retries and the loop depth.`,
          `Background jobs running at a higher rate than anyone intended.`,
          `Long contexts sent in full when a summary would do, and outputs with no length limit.`,
        ] },
      ],
    },
    {
      h: 'Step 3: route each task to the smallest model that holds',
      blocks: [
        { p: `This is where most of the savings came from, and it only works with a measurement you trust. Take one task, run it on the model you use now and on the next one down, and score both against a fixed set of examples with the rubric you already use in review. If the smaller model passes, move the task. Keep the routing in the gateway so the decision lives in one place.` },
        { p: `Keep a fallback per task, on a second provider or a second model class, so an outage becomes a short change in speed instead of a dark feature. Re-run the comparison when a new model arrives. Prices and quality both move.` },
        { p: `I run engineering at CloudVerg with AI agents, and the same rule pays there. Read-only lookups and checks go to the smallest model, routine builds from a clear brief to a mid-size one, and only design, money paths, security and hard bugs go to the strongest. Effort is set per task too. The expensive model writes the briefs and reviews the work, and that only pays off when the brief is clear.` },
      ],
    },
    {
      h: 'Step 4: put hard limits over what is left',
      blocks: [
        { p: `Give each product a daily cap and the fleet a ceiling below the sum of those caps. One runaway product hits its own cap. Several products each running just under their caps still hit the ceiling.` },
        { p: `Split traffic into two lanes, interactive and background. When money gets tight the background lane pauses first, and a person waiting for an answer never notices. Write background jobs to stop and resume when told to wait. A job that treats a pause as an error retries harder and turns a budget problem into a traffic problem.` },
        { p: `An over-budget call gets a clear refusal that the product can turn into a sentence a person understands. Alert on the rate of spend as well as the total, so you hear about drift before the cap does.` },
      ],
    },
    {
      h: 'What to expect',
      blocks: [
        { p: `The caps aren't where the savings come from. Their job is to turn the next mistake into a bounded cost instead of a surprise. Once a month I look at the gateway's own data with one question per product. Which feature costs the most per use, and can that task move to a cheaper model this month?` },
        { p: `Every model gets a firm spending limit before it goes live. People are better served by a feature that stays on than by one that was great for a week and then got switched off.` },
      ],
    },
  ],
  related: [
    ['Essay: putting a ceiling on AI spend without switching features off', '/writing/ai-spend-ceiling/'],
    ['Case study: leading AI agents as an engineering team', '/work/ai-native-engineering/'],
    ['How to brief an AI coding agent so the work comes back right', '/guides/brief-ai-coding-agent/'],
  ],
};
