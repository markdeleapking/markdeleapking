// Guide. Voice: content/voice.md. Facts: src/work.mjs (ai-native-engineering) and how CloudVerg runs its agents.
export default {
  slug: 'brief-ai-coding-agent',
  order: 5,
  title: 'How to brief an AI coding agent so the work comes back right',
  short: 'How to brief an AI coding agent',
  question: 'How do you write instructions for an AI coding agent so the result is usable the first time?',
  description: 'What goes into a brief for an AI coding agent: goal and reason, exact files, rules, what is ruled out, what done looks like and what to return.',
  published: '2026-12-07',
  tag: 'AI leadership',
  summary: `I lead engineering at CloudVerg with a team of AI agents. A planner model writes the briefs and reviews the results, and cheaper worker models do most of the work. The single biggest lever on quality is the brief. A worker knows only what the brief tells it, so a vague brief wastes the savings and produces work that has to be done twice. Here is what goes into one, and what happens after the work comes back.`,
  takeaways: [
    `A worker knows only what the brief says. Write it for someone who has never seen the codebase.`,
    `State the goal and why, the exact files, the rules, what is ruled out, what done looks like and what to return.`,
    `Workers don't decide scope. Anything unclear comes back to the planner.`,
    `A report is a claim until someone checks the diff, the test output or the live page.`,
    `When a worker misses, fix the brief first. Move to a stronger model only if the brief was already clear.`,
  ],
  sections: [
    {
      h: 'Why the brief matters so much',
      blocks: [
        { p: `Anyone who has led people knows how delegation goes wrong. Work starts with no clear goal. A report says "done" and nobody checks it. Expensive people end up doing cheap work. Agents fail the same ways, only faster, and they sound just as sure of themselves when they are wrong as when they are right.` },
        { p: `In our setup the planner is the expensive seat and the workers are cheaper. That split pays off only when the planner knows exactly what is needed and says so. So I put my care into the brief.` },
      ],
    },
    {
      h: 'What goes into a brief',
      blocks: [
        { ol: [
          `The goal and the reason for it. "Add a FAQ page" is a task. "Recruiters ask the same five questions, and search engines want them marked up once" is a goal a worker can make good decisions with.`,
          `The exact files or area. Name the folders and files. A worker that has to search the whole codebase spends its effort finding things instead of doing them.`,
          `The rules that apply. House style, copy rules, where builds and tests run, what must never change.`,
          `What is already ruled out. Every option you have rejected, with a word on why, so the worker doesn't spend an hour rediscovering it.`,
          `What done looks like. A test that passes, a page that renders at phone width, a number that moves. Something checkable.`,
          `What to return. The diff, the test output, the URL, and anything the worker was unsure about.`,
        ] },
        { p: `One rule sits above all of these: workers don't decide scope. If the brief doesn't cover a question, the answer comes back to the planner instead of being guessed.` },
      ],
    },
    {
      h: 'Pick the worker by the job',
      blocks: [
        { p: `We use four kinds of worker, and picking the type does the routing. A scout does read-only lookups and checks on the smallest model. A runner handles tests, builds and mechanical edits. A builder implements from a brief. An expert takes the pieces that need judgment: money paths, security, migrations, hard bugs and independent review. Effort is set per task too, and it goes up for design, money, security and migrations.` },
        { p: `Small jobs stay with the planner. Handing off a three-line change costs more in briefing and checking than doing it.` },
      ],
    },
    {
      h: 'Check every result',
      blocks: [
        { p: `A worker's report is a claim until someone checks it. The planner looks at the diff or the result: the test output, a request to the live site, a screenshot. Nothing ships on a report alone, and the deploy gate wants a recorded test round for the exact commit anyway.` },
        { p: `When a worker misses, I fix the brief first. Most misses trace back to something the brief left out or said loosely. I move the task to a stronger model only when the brief was already clear.` },
      ],
    },
    {
      h: 'Limits that stay in place',
      blocks: [
        { p: `Some things never go to an agent. Sign-ins, passwords, payments, one-time codes and CAPTCHAs go to a person. Inside written approvals, agents carry work through to a verified deploy, and anything outside those approvals waits for me.` },
        { p: `Several agent sessions can work on the same fleet, so the rules between them are written down too. Each site belongs to one session at a time. A session stops only the processes it started. Heavy steps run one at a time per machine, at low priority, so agents can't starve the servers that run live products.` },
        { p: `None of this is new. It is how a good engineering manager delegates to people: clear intent, the right person for the job, review that can't be skipped and a clear line around what stays with the person accountable.` },
      ],
    },
  ],
  related: [
    ['Case study: leading AI agents as an engineering team', '/work/ai-native-engineering/'],
    ['Essay: leading AI agents', '/writing/leading-ai-agents/'],
    ['How an evidence gate decides what may ship', '/guides/evidence-gate-before-deploy/'],
  ],
};
