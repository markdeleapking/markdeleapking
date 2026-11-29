// Field guide essay. Voice: content/voice.md. Facts: content/profile.md and src/career.mjs only.
export default {
  slug: 'numbers-i-watch',
  order: 10,
  title: 'The numbers I watch in an engineering organization',
  description: 'The few measures that show how an engineering organization is doing, from delivery to succession, how to measure each simply and how to keep them honest.',
  published: '2026-11-29',
  tag: 'Leadership',
  summary: `An engineering organization can be read through a short list of numbers on delivery, reliability, security hygiene, quality, compliance, cost and succession. Each one answers a question a CEO or a board member would ask, can be measured with data you already have, and has a known way of going wrong. Used with care, the list also gives a board a steady monthly picture.`,
  takeaways: [
    `Four delivery measures from the DORA research, plus a few in six other areas, give a CEO and a board a full picture without fifty charts.`,
    `Every measure has a trap. Pair each one with a check, such as speed with failure rate, so a number can't be improved by hurting something else.`,
    `Trends and repeat problems tell you more than a single month's value, so report both.`,
    `Measure the system and the team that owns it. Individual scores turn a measure into a target, and a target gets gamed.`,
    `A one-page monthly scorecard, shown in the same order every time, lets a board see change before it becomes a surprise.`,
  ],
  sections: [
    {
      h: 'Why a short list',
      blocks: [
        { p: `A CEO or a board member rarely has time to read an engineering report, and doesn't need to. They need a way to tell whether the organization is getting faster and safer, or slower and riskier, and whether anyone would notice if it were.` },
        { p: `I've led engineering at Google, at GE Digital, at a clinical-stage biopharmaceutical company and now at CloudVerg, and I came back to the same short list in each. It has seven groups: delivery, reliability, security hygiene, quality, compliance, cost and people. For each I ask what it tells me, how I can measure it simply and how it goes wrong.` },
      ],
    },
    {
      h: 'Delivery: how fast and how safely changes reach customers',
      blocks: [
        { p: `The DORA research program, run by Google's DevOps Research and Assessment team, settled on four measures of software delivery. Deployment frequency is how often you release to production. Lead time for changes is how long a change takes to get from committed code to running in production. Change failure rate is the share of releases that need a fix, a rollback or a patch. Time to restore service is how long recovery takes when a release or an incident hurts users. Newer versions call that last one failed deployment recovery time and add rework rate.` },
        { p: `Together they tell you whether the organization can change safely, and in good teams throughput and stability rise together. Take deployments from your pipeline logs, lead time from first commit to verified deploy, change failure rate from rollbacks and hotfixes divided by deploys, and recovery time from the incident record.` },
        { p: `At GE Digital, lead time for changes dropped by 52 percent and deployment risk and cycle time by 45 percent. At Google, change failure rates fell by 35 percent for the teams behind privacy, safety and security platforms.` },
        { p: `The trap is reading one measure alone. A team told to raise deployment frequency will split releases into trivial pieces, and a team told to lower the failure rate will stop shipping. Keep speed next to failure rate and recovery time on one page, so a gain bought with damage shows.` },
      ],
    },
    {
      h: 'Reliability: whether the same thing keeps happening',
      blocks: [
        { p: `Three numbers describe reliability: repeat incidents of the same class, customer-impacting outages and high-severity incidents. The first matters most. A new kind of failure is a cost of doing business, and the same kind for the third time says the organization isn't learning.` },
        { p: `Tag every incident with a cause class when it closes, such as capacity, a bad configuration or a dependency, and count how many each month belong to a class you've seen before. A short review after each significant incident, with one fix owned by a named person, turns the count down.` },
        { p: `At GE Digital, repeat incidents of the same class fell by 45 percent and customer-impacting outages by 38 percent. At Google, repeat incidents fell by 44 percent and high-severity incidents by 28 percent.` },
        { p: `The trap is the raw incident count. If people are judged on fewer incidents they'll declare fewer, and you'll hear about the rest from a customer. Treat a rise in reports, after you've asked for more honesty, as good news, and anchor on customer impact.` },
      ],
    },
    {
      h: 'Security hygiene: the basics that decide most outcomes',
      blocks: [
        { p: `Most breaches come from known problems that sat unfixed. Three measures keep that honest: overdue critical and high vulnerabilities, critical cloud misconfigurations and repeat vulnerability classes.` },
        { p: `Overdue is the key word. Set a deadline for each severity once with the security team, apply it to everyone, and count findings past it along with the age of the oldest. Cloud configuration scanners give the second count directly. For the third, group findings by type. If the same kind keeps returning, the problem sits upstream of the individual fix, in a framework, a template or training.` },
        { p: `At GE Digital, overdue critical and high vulnerabilities fell by 51 percent and high-risk configuration findings by 44 percent. At Google, critical cloud misconfigurations dropped by 47 percent and repeat vulnerability classes by 36 percent.` },
        { p: `The trap is closing tickets without closing risk. A finding can be accepted, its deadline moved or its severity lowered. Have someone outside the owning team review every exception, and report exceptions next to the overdue list.` },
      ],
    },
    {
      h: 'Quality: what customers find after you ship',
      blocks: [
        { p: `Two measures cover quality: production and post-release defects, and release predictability. The first is what customers feel. The second is whether delivery shows up on the day the organization said.` },
        { p: `For defects, count those found in production in a fixed window after release, grouped by severity and by the release that introduced them. For predictability, take the releases committed at the start of a quarter and count how many arrived on time with the agreed scope.` },
        { p: `At GE Digital, production defects fell by 34 percent and release predictability reached 92 percent across the portfolio. At Agennix, release predictability improved by 36 percent and post-release issues fell by 24 percent.` },
        { p: `The trap appears when predictability becomes a target. Teams protect it by committing to less. Read it next to the ambition of the commitments, and ask what was left out to keep the number high.` },
      ],
    },
    {
      h: 'Compliance: readiness you keep, not readiness you prepare',
      blocks: [
        { p: `In a regulated company the question is whether the systems would pass an inspection tomorrow. Of the systems in scope, what share have current validation, change records, access reviews and tested recovery on the day you check?` },
        { p: `Pick a few systems each month at random, ask for the evidence an auditor would ask for and time how long it takes to produce. If it takes days of scrambling, the readiness is a project, and projects end.` },
        { p: `At Agennix, systems kept 100 percent audit readiness across inspections while study data volume grew threefold. Change control and documentation were part of ordinary work, so there was nothing to assemble at the end.` },
        { p: `The trap is the pre-audit sprint. A number that jumps to green two weeks before an inspection and sags afterward tells you the work is staged. Measure on a random day and publish the low point.` },
      ],
    },
    {
      h: 'Cost: what a change and a product cost to run',
      blocks: [
        { p: `Two views of cost show whether the money is buying anything. Cost per change is the cost of running the engineering and platform organization divided by the changes that reached customers. Spend per product, for cloud and now for AI, shows where the bill comes from and whether someone chose it.` },
        { p: `Use the same period and scope each time and watch the trend. A falling figure with steady quality means more comes out of the same effort. For spend per product, tag every cloud resource and every model call with the product that caused it. Without the tag, the bill is one large number nobody owns.` },
        { p: `At CloudVerg, one AI gateway with a limit per product cut AI spend by more than 70 percent with no feature switched off. Once every call was tied to a product, the waste was easy to see. At Agennix, operating costs came down by 19 percent.` },
        { p: `The trap is a saving that comes from deferring maintenance, thinning on-call or skipping tests, because the bill returns later as incidents. Read cost beside reliability and quality, and be wary of any saving that arrives with a decline in either.` },
      ],
    },
    {
      h: 'People: who could step in tomorrow',
      blocks: [
        { p: `The people measure I rely on is succession. For each critical role, is there a ready-now successor? A critical role is one whose absence for a month would stop something important, and ready now means the person could take over this quarter with the knowledge written down.` },
        { p: `Keep a short list of the roles, name a successor for each and mark each ready now, ready in a year or not yet identified. The share ready now is the number. At GE Digital, succession planning produced ready-now successors for 85 percent of critical positions, alongside planned rotation for engineering managers and principal engineers.` },
        { p: `The trap is the list nobody tests. Ask a successor to run a review or an on-call week while the incumbent watches, and let the result decide whether the status stays.` },
      ],
    },
    {
      h: 'Using the numbers without gaming them',
      blocks: [
        { p: `Once a measure is tied to a person's pay or standing, it starts describing itself and stops describing the work. That's Goodhart's law, and every engineering leader meets it. A few habits keep the numbers honest.` },
        { ol: [
          `Measure the system and the team that owns it. Individual rankings invite hiding and arguments about definitions.`,
          `Pair each measure with a counterweight, such as speed with failure rate and cost with reliability, and show them together.`,
          `Define each number in writing once, with its source, and change a definition only in the open.`,
          `Read trends over three to six months. A single month moves for reasons unrelated to skill.`,
          `Ask the teams how they'd improve a number the wrong way, and watch for that.`,
          `Reward the report that brings bad news early. If a red number costs someone, the next one will be green.`,
        ] },
        { p: `Numbers start a conversation. A leader who reads the scorecard and then visits the team whose line moved learns more than the page can say.` },
      ],
    },
    {
      h: 'A monthly scorecard',
      blocks: [
        { p: `The one-page version I'd put in front of a CEO each month gives each line a value, a trend and a short note.` },
        { h3: `Delivery` },
        { ul: [
          `Deployment frequency`,
          `Lead time for changes`,
          `Change failure rate`,
          `Time to restore service`,
        ] },
        { h3: `Reliability` },
        { ul: [
          `Repeat incidents of the same class`,
          `Customer-impacting outages`,
          `High-severity incidents, with the fix owner for each`,
        ] },
        { h3: `Security hygiene` },
        { ul: [
          `Overdue critical and high vulnerabilities, with the age of the oldest`,
          `Critical cloud misconfigurations`,
          `Repeat vulnerability classes, and exceptions granted`,
        ] },
        { h3: `Quality` },
        { ul: [
          `Production and post-release defects`,
          `Release predictability, with the ambition of the commitments`,
        ] },
        { h3: `Compliance` },
        { ul: [
          `Audit readiness from a random spot-check, and time to produce the evidence`,
        ] },
        { h3: `Cost` },
        { ul: [
          `Cost per change`,
          `AI and cloud spend per product against its limit`,
        ] },
        { h3: `People` },
        { ul: [
          `Critical roles with a ready-now successor`,
        ] },
        { p: `Add a single paragraph in plain words on the one thing that most needs attention and who owns it.` },
      ],
    },
    {
      h: 'Reporting these to a board',
      blocks: [
        { p: `A board needs the same measures in a calmer shape. Send the scorecard a few days before the meeting, in the same order every time, so directors learn where to look, and show quarterly trends, because a board meets too rarely for monthly noise to mean anything.` },
        { p: `Lead with what moved the wrong way and what's being done. Directors trust a management team that brings the red line first. Keep the definitions on one sheet that rarely changes, and name any change in method the moment it happens. Put outside evidence beside the internal figures, such as audit findings and penetration test results, so management's own numbers aren't the only source.` },
        { p: `Then connect the numbers to decisions. If lead time is long, say what investment would shorten it and what it would cost. If succession is thin, say which role, which successor and by when. A number that leads to a decision is worth reporting, and one that doesn't is worth removing.` },
        { p: `A CEO building this for the first time can start with six lines: lead time, change failure rate, repeat incidents, overdue critical vulnerabilities, audit readiness and ready-now successors. Run them for a quarter, then add the rest.` },
      ],
    },
  ],
  related: [
    ['Experience', '/experience/'],
    ['Small releases essay', '/writing/small-releases/'],
    ['How I lead', '/leadership/'],
  ],
};
