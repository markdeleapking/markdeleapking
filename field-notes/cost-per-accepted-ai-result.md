# What does one accepted AI result cost?

A field note from the professional profile of [Mark DeLeap King (Mark King)](https://markdeleapking.com/), product and technology executive at [CloudVerg](https://cloudverg.com/). AI-assisted. The worked example uses synthetic data.

A model can be cheaper per call and still make the workflow more expensive. If it takes more retries, falls back to a larger model more often, or hands more work to a person, the token bill tells only part of the story. Before changing how an AI workflow routes work, measure the cost of reaching its actual finish line.

## Count every attempt and define who accepts the result

Take a support triage workflow that drafts a ticket category, priority, and next step. Treat each incoming ticket as one job. Before comparing routes, define acceptance: the category and priority match a reviewed rubric, and the proposed next step stays within the support team's authority. Assign each ticket a stable job ID. Keep retries and fallbacks with the original job so they remain visible in the cost.

Start with four quantities for each route:

| Quantity | What to record |
| --- | --- |
| Jobs started | Every unique ticket assigned to the route, including tickets that time out |
| Jobs accepted | Tickets that meet the same rubric and deadline on either route |
| Workflow cost | Model calls, retries, fallback calls and paid tool usage, including spend on jobs that fail |
| Reviewer effort | Minutes spent evaluating, correcting or completing those tickets |

Report cost per accepted result alongside the acceptance rate. If reviewers' time differs between routes, show reviewer minutes separately or multiply them by an agreed rate and disclose it. Keep serious errors visible as a separate release criterion, even when the average looks good.

## What the cheaper route can hide

Here are two synthetic trials of 100 tickets each, sampled from the same mix of ticket types. The example values reviewer time at $30 per hour.

| Per 100 jobs | Route A | Route B |
| --- | ---: | ---: |
| Jobs accepted within the deadline | 90 | 80 |
| Model and tool spend | $30.00 | $19.00 |
| Reviewer minutes | 40 | 80 |
| Total cost including reviewer time | $50.00 | $59.00 |
| Cost per accepted result | $0.56 | $0.74 |

Route B cut model and tool spend by $11. It also added 40 minutes of reviewer time and finished 10 fewer tickets. At the stated rate, B costs more per accepted result. Break out high-priority tickets separately so a shift in the mix cannot conceal mistakes on the work that matters most.

## Make it a rollout decision

1. Compare routes on the same task mix, rubric, and deadline. Record timeouts and manual completions consistently.
2. Set the minimum acceptable completion rate, the classes of error that stop rollout, and the maximum spend and delay the workflow can tolerate.
3. Run a small trial. Review exceptions by task type and identify which routes generated retries, fallbacks, or manual work.
4. If a route passes, roll it out incrementally with a per-workflow spend ceiling and a way to revert. Keep reporting quality, reviewer effort, and spend together.

When a product has a daily AI budget, knowing the cost of acceptable work gives the team a way to forecast capacity and decide which jobs should queue, switch routes, or go to a person as the budget runs down.

Related work: [CloudVerg Console architecture](https://github.com/markdeleapking/verg-console-case-study) and [CloudVerg's agent spending and access controls](https://cloudverg.com/products/verggate/).
