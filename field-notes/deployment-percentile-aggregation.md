# A portfolio p90 cannot be calculated from the p90 of each application

January 1, 2027. AI-assisted engineering field note for the Mark DeLeap King public engineering collection. Synthetic examples are identified explicitly; this is not a report of new production observations.

## The dashboard question

A deployment dashboard often lists the 90th percentile duration for every application. An executive then asks for one portfolio-level p90. Averaging the displayed numbers, even weighting by the number of deployments, does not answer that question.

Consider the public [CloudVerg December 2026 deployment summary](https://github.com/markdeleapking/cloud-server-prices/blob/main/deploy-times.csv). Its six rows contain an application label, a deployment count, median duration, p90 duration and build median. The rows sum to 342 deployments. The [repository overview](https://github.com/markdeleapking/cloud-server-prices) separately describes 400 attempts and 343 that went live. The CSV alone does not explain the difference between 342 summarized deployments and the 343 reported as live. Do not silently assign the missing record, assume that the summaries cover all attempts, or invent a failure-duration distribution.

For instance, the small static-site group has 23 summarized deployments and a p90 of 26 seconds. One large-web-app group has 115 summarized deployments and a p90 of 418 seconds. Neither the aggregate latency distribution nor the portfolio p90 follows from those numbers.

## Proof by construction

Use the nearest-rank convention: sort n observations and select the observation at position ceil(0.9 × n), counting from 1. Different statistical tools may use interpolation; record the convention in the metric definition.

Construct two synthetic portfolios with identical subgroup counts and subgroup p90s:

| Portfolio | Group A count | Group A p90 | Group B count | Group B p90 | Actual pooled p90 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 10 | 10 s | 10 | 50 s | 50 s |
| 2 | 10 | 10 s | 10 | 50 s | 11 s |

Both have a count-weighted average of subgroup p90s of 30 seconds. Neither has an actual pooled p90 of 30 seconds. These examples are not taken from the deployment dataset; they demonstrate why group counts and percentiles alone do not determine a merged percentile.

### Reproduce with JavaScript

Run the following code in a modern JavaScript environment. The exact synthetic results were checked before publication.

```js
function p90(xs) {
  if (!xs.length || xs.some(x => !Number.isFinite(x) || x < 0)) {
    throw new Error("expected nonempty finite nonnegative observations");
  }
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.ceil(0.9 * s.length) - 1];
}
const a1 = [...Array(9).fill(10), 100];
const b1 = [...Array(9).fill(50), 100];
const a2 = [...Array(9).fill(10), 11];
const b2 = [...Array(8).fill(1), 50, 100];
for (const [a, b] of [[a1,b1], [a2,b2]]) {
  console.log(p90(a), p90(b), p90([...a,...b]));
}
```

Expected lines:

```text
10 50 50
10 50 11
```

## Design a trustworthy deployment dashboard

1. Define start and finish events, the release attempt identifier, environment, time interval, and the handling of retries.
2. Record all terminal outcomes. Keep unsuccessful, cancelled and still-running attempts visible. Do not mix an unconditional duration with a successful-attempt duration.
3. Retain individual observations where appropriate, or export mergeable histograms with consistent units and boundaries. Exact pooled percentiles require the original observations; a compatible histogram or sketch may permit a documented approximation.
4. Recompute the portfolio distribution from the chosen population, rather than averaging precomputed quantiles.
5. Report the population count, coverage, percentile convention, and missingness alongside each percentile. Report deployment success rate separately.
6. Keep queue delay, build time, deployment time and post-deployment verification separate when investigating bottlenecks. Subtracting one median from another generally does not yield the median of the difference.

### Suggested reporting contract

| Field | Meaning |
| --- | --- |
| Attempt population | Unique release attempts included by policy and period |
| Outcome coverage | Counts by terminal status, plus incomplete attempts |
| Duration definition | Named start and end events; unit in seconds |
| Distribution | Raw observations or mergeable histogram with schema version |
| p90 method | Exact nearest rank, specified interpolation, or documented approximation |
| Missingness | Excluded or unobserved attempts with reasons |
| Gate | Do not release a portfolio p90 when the required input is missing |

A good summary should make it possible to answer, “Which attempts did this number represent?” before interpreting the number as improved engineering productivity.

Source snapshot: Mark DeLeap King, *Cloud server prices and real deploy times*, December 2026 ([repository](https://github.com/markdeleapking/cloud-server-prices), [CSV](https://github.com/markdeleapking/cloud-server-prices/blob/main/deploy-times.csv), blob SHA `b00ac2ee68eb68e21d2edea24d5810afe74f85c4`, CC BY 4.0). The six-row coverage check above was recomputed from that CSV; no new production data were collected. The proof is a synthetic example, not a claim about the observed distribution.
