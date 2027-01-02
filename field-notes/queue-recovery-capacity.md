# Recovery capacity is not steady-state capacity

AI-assisted engineering worksheet for Mark DeLeap King | January 2, 2027. All numerical scenarios are synthetic, not measured production results.

A queue can be technically available again while the customers who were waiting during an outage still have an unusable service. A recovery objective should specify when useful work catches up, not merely when a worker process restarts.

## Derive the recovery budget

Let B be the unfinished jobs at the beginning of an outage, λ the incoming jobs per second, D the time with no successful completions, μ the sustainable successful completion rate after restoration, and T the allowed catch-up time after restoration. Assume constant rates, no expired or discarded jobs and homogeneous work.

At restoration the debt is Q = B + λD. New work continues to arrive during recovery. The net drain rate is μ − λ, not μ. For positive debt, the idealized drain time is Q/(μ − λ) if μ > λ. Otherwise there is no finite catch-up time. To finish by T, provision μ ≥ λ + Q/T. If there is no initial debt, the queue is caught up immediately, but cannot remain so if μ < λ.

Example: a ten-minute outage at 20 jobs per second creates 12,000 unfinished jobs. Restoring a service that can complete 25 jobs per second takes another 40 minutes to clear the debt, even though capacity exceeds normal demand. At 40 jobs per second, the idealized catch-up takes ten minutes. To clear within fifteen minutes after restoration, the required successful completion rate is at least 33.33 recurring jobs per second, before margin for variability. If the total recovery objective includes the outage itself, subtract elapsed outage time from the remaining deadline before computing this rate.

## Reproducible calculator

Use Node.js or a JavaScript console. Rates are successful unique completions per second, not attempts per second. The function uses floating-point arithmetic for planning, not financial or exact integer accounting.

```js
function recovery({ backlog, arrivalRate, recoveryRate, outageSeconds, deadlineSeconds }) {
  const values = [backlog, arrivalRate, recoveryRate, outageSeconds, deadlineSeconds];
  if (!values.every(x => Number.isFinite(x) && x >= 0) || deadlineSeconds === 0)
    throw new RangeError("Invalid input");
  const debt = backlog + arrivalRate * outageSeconds;
  const requiredRate = arrivalRate + debt / deadlineSeconds;
  if (!Number.isFinite(debt) || !Number.isFinite(requiredRate))
    throw new RangeError("Input exceeds numeric range");
  const sustainable = recoveryRate >= arrivalRate;
  const drainSeconds = debt === 0 ? 0 :
    recoveryRate > arrivalRate ? debt / (recoveryRate - arrivalRate) : Infinity;
  return { debt, requiredRate, drainSeconds, sustainable,
    meetsDeadline: sustainable && drainSeconds <= deadlineSeconds };
}

const input = {
  backlog: 0, arrivalRate: 20, recoveryRate: 25,
  outageSeconds: 600, deadlineSeconds: 900
};
console.log(recovery(input));
// debt: 12000, drainSeconds: 2400, requiredRate: 33.333...,
// sustainable: true, meetsDeadline: false
```

Five synthetic test cases were checked against an equivalent JavaScript implementation:

| Initial jobs | Arrival/s | Recovery/s | Outage seconds | Deadline seconds | Drain seconds | Meets deadline |
|---:|---:|---:|---:|---:|---:|---|
| 0 | 20 | 25 | 600 | 900 | 2400 | No |
| 0 | 20 | 40 | 600 | 900 | 600 | Yes |
| 100 | 20 | 20 | 0 | 60 | Infinite | No |
| 0 | 20 | 10 | 0 | 60 | 0 | No, cannot stay caught up |
| 500 | 0 | 10 | 0 | 100 | 50 | Yes |

## Make the recovery test meaningful

1. Define what counts as completed work. Retries, duplicate deliveries and failed attempts must not count as successful unique completions.
2. Measure sustainable completions during a recovery rehearsal while fresh traffic continues at a representative rate. Respect database, provider and downstream rate limits.
3. Measure queue age as well as count. A small backlog of very old or high-cost jobs can be more damaging than a large backlog of trivial work.
4. Specify expiry and ordering rules. Remove stale work only when business semantics and obligations permit it; preserve idempotency and track dropped work separately.
5. Protect normal traffic with tenant or workload isolation and admission limits. Reserve capacity for recovery without exhausting unrelated dependencies.
6. Verify the end-to-end customer outcome after restoration, including failed or quarantined jobs and the oldest outstanding work.

### Release-review record

- Maximum expected initial debt and interruption duration:
- Arrival-rate scenario and measurement window:
- Required end-to-end recovery deadline and remaining catch-up budget:
- Demonstrated successful unique completion rate under fresh load:
- Oldest pending job age and dead-letter count:
- Dependency constraints, retry budget and safety margin:
- Evidence of catch-up from a replay/recovery exercise:
- Owner and decision:

This constant-rate model is a useful feasibility screen, not a queueing-theory latency guarantee. Burst arrivals, variable job sizes, fairness, partial outages, retries, ramp-up time and limits at other services require a measured rehearsal or simulation. Do not infer percentile latency from average throughput.

Further reading: [AWS Well-Architected reliability guidance on queue limits](https://wa.aws.amazon.com/wellarchitected/2020-07-02T19-33-23/wat.question.REL_5.en.html) and [Amazon Builders' Library: avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/). This worksheet's worked scenarios and calculator are independent illustrative derivations.
