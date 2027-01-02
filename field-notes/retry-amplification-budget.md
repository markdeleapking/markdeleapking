# Count retries at the boundary where the bill arrives

AI-assisted engineering field note prepared for Mark DeLeap King (Mark King), January 2, 2027. All examples are synthetic. No customer measurements or claims of a production implementation are made.

A request to generate an answer may traverse a gateway, a job worker and a provider SDK. Each layer can have a sensible-looking limit in isolation and still cause a surprising amount of downstream work. The useful review question is not "How many retries does this component permit?" but "How many physical attempts can one logical request cause?"

## Define the budget

For a nested call chain, let f_i be the maximum number of calls made by an attempt of the preceding layer and a_i be the maximum number of attempts per such call, **including the first attempt**. Start with one logical request. At layer i the upper bound on physical calls is the previous bound multiplied by f_i and a_i. The terminal bound is the product of the factors. This assumes every upstream attempt can launch its full downstream work and there is no sharing or deduplication; it is a deliberately conservative bound, not an expected call count.

| Example | Attempt/fanout configuration | Maximum provider attempts | Total layer invocations* |
|---|---|---:|---:|
| Three independent retries | 3 attempts at gateway, worker and SDK | 27 | 39 |
| One retry owner | 1 gateway, 1 worker, 3 SDK attempts | 3 | 5 |
| Repeated fanout | 2 orchestrator attempts, 4 jobs each, 2 provider attempts/job | 16 | 26 |
| Retry owner below fanout | 1 orchestrator attempt, 4 jobs, 2 provider attempts/job | 8 | 13 |

*Counts each modeled layer invocation separately. Only the provider-attempt column represents calls at the chosen external boundary. The table does not describe successful responses, token usage, wall-clock time or actual cost.

If every terminal attempt can cost at most two cents, the first scenario has a 54-cent upper bound on provider attempt charges, versus six cents for the second. That cost bound is valid only when every charged operation is included and a per-attempt maximum is enforceable. It excludes fixed charges and other costs.

## Run the capacity check

The following dependency-free JavaScript uses integers for exact attempt counts. It accepts a caller-defined terminal cap and fails the design review if the worst-case bound exceeds it. Use Node.js or a modern JavaScript runtime. It is a static review utility, not a distributed rate limiter.

```javascript
function budget(layers, cap) {
  if (!Array.isArray(layers) || !layers.length || typeof cap !== "bigint" || cap < 1n) throw new TypeError("Expected a nonempty layer list and positive bigint cap");
  let incoming=1n, all=0n;
  const rows=[];
  for (const {name,fanout,attempts} of layers) {
    if (!name || !Number.isSafeInteger(fanout) || fanout<1 || !Number.isSafeInteger(attempts) || attempts<1) throw new RangeError("Invalid layer");
    const calls=incoming*BigInt(fanout)*BigInt(attempts);
    rows.push({name, calls:calls.toString()});
    all+=calls;
    incoming=calls;
  }
  return {rows, terminal:incoming.toString(), all:all.toString(), withinCap:incoming<=cap};
}

const example = budget([
  {name:"gateway", fanout:1, attempts:3},
  {name:"worker", fanout:1, attempts:3},
  {name:"SDK", fanout:1, attempts:3}
], 10n);
console.log(example);
// terminal: "27", all: "39", withinCap: false
```

The calculation was executed for the four scenarios above and an integer-precision boundary case; three malformed-layer inputs were rejected. To model independent branches, calculate each branch from its actual upstream invocation bound and sum the terminal bounds; do not multiply sibling branches together. For cycles, unbounded queues or unknown fanout, do not use this finite-chain formula until the execution graph is bounded.

## Turn the static estimate into an enforceable control

1. Inventory retries in clients, SDKs, job frameworks and every downstream service; document total attempts rather than ambiguous retry counts.
2. Assign one retry owner for each failure boundary. Use mature backoff and jitter mechanisms, honor retry-after signals, and stop at an overall deadline. An authorization failure is not a reason to keep trying.
3. Attach a stable logical-request identifier to every attempt. For side-effecting operations, use a provider-supported idempotency mechanism or reconcile uncertain outcomes before attempting again. A timeout does not demonstrate that the original operation failed.
4. Before dispatch, atomically reserve one unit against a durable request-level budget. Ensure workers, restarts and duplicate job deliveries cannot consume the same reservation twice. Count a possibly dispatched attempt conservatively until its outcome is reconciled. For multi-tenant systems also enforce independent tenant and global limits.
5. At the selected billing boundary, record attempts, logical requests, successful outcomes, retries denied and unknown outcomes separately. Compare measured amplification with the static bound; exceeding it is a control failure, not a reason to increase the cap silently.

A cap alone cannot prevent synchronized bursts; a deadline alone cannot bound concurrent fanout. Budget reservations and time/rate constraints are complementary.

## A release review worksheet

| Field | Evidence required |
|---|---|
| Logical request | Stable identifier and ownership |
| Terminal boundary | Which provider calls are counted |
| Nested layers | Maximum fanout and total attempts, including SDK defaults |
| Static bound | Calculation and chosen maximum |
| Dynamic cap | Atomic reservation, crash/restart behavior, tenant-wide limits |
| Safe retries | Retryable failures, idempotency/reconciliation rules |
| Acceptance test | Inject failures at multiple layers and verify actual terminal attempts never exceed the cap |

The acceptance test should include simultaneous workers racing for the last reservation and a worker crash between dispatch and recording the outcome. If reservations cannot be made durable and coordinated, do not claim a hard cross-worker cap.

## References

- [AWS Well-Architected Framework: Control and limit retry calls](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html), consulted January 2, 2027. Describes the risks of multiplying retries, bounds, backoff and jitter.
- [Amazon Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/), consulted January 2, 2027. Background on safe retry semantics.

The worked arithmetic, examples and worksheet are an original educational illustration, not a provider benchmark or an independent endorsement.
