# A corrective action needs an acceptance test

A practical incident-review worksheet, published on the professional profile of [Mark DeLeap King (Mark King)](https://markdeleapking.com/). AI-assisted field note; the example below is hypothetical, not a report of a real incident.

A post-incident review is incomplete when its final deliverable is a list of tickets. A ticket can be closed because code merged, a dashboard was added, or a meeting happened. None of those events is evidence that the original failure mechanism has been addressed.

The useful question for every corrective action is: **What observation would convince us the system behaves differently when the same conditions occur again?**

## From a finding to a testable control

Separate the review into four elements.

1. **Failure condition:** Describe the specific state that allowed the incident. Avoid naming a person or team as the cause.
2. **Control:** Identify the mechanism that changes the system's behavior in that state.
3. **Acceptance test:** Specify a repeatable stimulus and the expected result, including a deadline when time matters.
4. **Evidence:** Record the dated observation, the environment, the test result, and the person accountable for maintaining the control.

An action to "improve alerting" fails this standard. An action to detect a stalled consumer within an agreed time, route an actionable alert to the on-call owner, and clear it when processing resumes can be verified.

## Worked example: delayed order processing

Imagine that a third-party dependency becomes intermittently unavailable. The order API still accepts requests, but its background queue stops draining. The customer-facing API continues reporting healthy status. Retrying manually creates duplicate processing risk.

The incident review should distinguish the symptoms from the controls that broke down.

| Action | Acceptance test | Evidence |
| --- | --- | --- |
| Detect work that is no longer progressing | In an isolated test environment, pause the consumer while submitting synthetic orders. Confirm the backlog-age alarm opens within the agreed detection target. | Alert record and queue metric, correlated to test time |
| Stop unbounded retries | Simulate dependency timeouts. Verify retry attempts respect the configured limits and that exhausted work is recoverable through an explicit failure path. | Retry logs, failure-path record and configuration revision |
| Prevent duplicate processing | Replay the same synthetic order identifier. Confirm only one business effect occurs and the repeated request receives the defined outcome. | Test result and before/after state |
| Restore safely | Resume the dependency and consumer. Confirm pending work drains and the synthetic order count reconciles with completed and failed records. | Reconciliation result and recovery timing |
| Make ownership explicit | Run a tabletop exercise using the alert and playbook. Confirm a responsible on-call role can locate the queue, read its status and decide whether escalation is necessary. | Date, participants by role and checklist outcome |

The thresholds in this example are intentionally not universal. A payments workflow, an internal reporting job and a search-indexing pipeline may have very different tolerance for delay, retry, or replay. Each control's expected behavior must come from the business and system requirements.

## A closure rule that survives delivery pressure

Use these states rather than simply "open" and "closed":

| State | Definition |
| --- | --- |
| Proposed | Failure condition and suggested control are documented. |
| Implemented | The change exists in a named version or configuration. |
| Verified | A representative test produced the specified outcome and evidence is attached. |
| Deferred | An accountable owner documents the residual risk, interim protection and next review date. |

Completed implementation alone is not verified closure. A test in a safe environment can establish functional behavior; it cannot automatically establish production effectiveness. Where an incident cannot safely be recreated, combine representative non-production tests with passive production observations, and record the limits of the evidence.

## Copyable review card

```text
Finding ID:
Failure condition:
Business or customer impact:
Control to change:
Accountable owner:
Dependencies:
Acceptance stimulus:
Expected result and time limit:
Safe test environment:
Actual result and evidence:
Residual risk and interim protection:
Status (proposed / implemented / verified / deferred):
Next review date:
```

## What leadership should inspect

Review the age of the unverified actions, recurring failure mechanisms and explicitly accepted risk, not just ticket completion counts. Repeated defects can signal that ownership, deployment or verification needs attention, even if every individual team is delivering its assigned work.

Do not use a new incident as the test of whether a fix worked. Design the test before calling the action complete.

**Related note:** [Test the exit before signing the renewal](vendor-exit-rehearsal.md).
