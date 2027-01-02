# Test the exit before signing the renewal

A practical worksheet for technology leaders assessing SaaS dependency and portability.

Published January 1, 2027, in the public resources of Mark DeLeap King. Prepared with AI assistance as a proposed engineering practice. This is an illustrative method, not a report of a completed customer engagement.

## A renewal is a technical decision

A subscription renewal commits more than its invoice amount. It commits the organization to the time, skills and dependencies required to leave that service later. An export button is not proof of portability: a replacement needs relationships, permissions, history, integration state and a way to resume business operations.

For a critical service, make an exit rehearsal part of the renewal decision. Do not start by selecting a competing vendor. Start by defining what a functioning replacement would have to preserve.

## 1. Define the minimum recoverable business capability

Write a one-sentence outcome that a business owner can test. For example, an accounts-receivable team must be able to identify unpaid invoices, reconcile receipts and retrieve historical records. Document the required recovery time, acceptable data loss, and any legal retention obligations separately.

The following inventory is a useful starting point:

| Artifact | Verification |
| --- | --- |
| Primary records and attachments | Compare counts, representative samples, and file hashes where available |
| IDs and relationships | Check foreign-key references, duplicates and orphans |
| Permissions and identities | Demonstrate that each test role can see only its authorized records |
| Audit history | Verify event ordering, timestamps and required retention |
| Integrations | Recreate a representative event, including retry and duplicate handling |
| Operational instructions | Ask a second operator to follow the documented recovery procedure |

Do not export real customer data to an unapproved sandbox. Use synthetic or appropriately protected data for rehearsals; validate real exports in a controlled environment when authorized.

## 2. Run a small isolated restoration

Record the export mechanism, supported formats, rate limits, data coverage and elapsed time. Import the selected sample into a neutral staging environment, independently of the original application. Test at least one business workflow end to end. A technically successful import with a broken workflow is a failed rehearsal.

If an external identifier changes, preserve a mapping and verify that downstream links still resolve. Separate missing historical information from genuinely missing operational records. Record exceptions rather than silently dropping them.

## 3. Estimate the cost of leaving

Use a range, not a single number. Include export and egress charges, engineering effort, parallel subscriptions, data reconciliation, training, support coverage and the cost of interruption. Distinguish cash expenses from internal labor estimates. Do not treat sunk costs as future switching costs.

A hypothetical example: 40 engineering hours at an assumed loaded cost of $100/hour, $300 in export charges, and $600 in overlapping subscriptions implies a preliminary $4,900 exit cost before business validation and contingency. These are illustrative inputs, not observed market prices.

Compare that cost with the expected savings over a defined period, along with nonfinancial risk. A lower subscription price does not automatically justify migration.

## 4. Make the result a renewal gate

Use the following record for each critical dependency:

| Field | Entry |
| --- | --- |
| Service, owner and renewal date | |
| Required business outcome and recovery targets | |
| Export method and scope | |
| Rehearsal date and sanitized evidence reference | |
| Missing records, permissions or integrations | |
| Estimated exit time and cost range | |
| Remediation owner and deadline | |
| Decision and residual risk accepted by | |

Classify the result as demonstrated, partially demonstrated or not demonstrated. A missing test is not a passing test. When the rehearsal fails, negotiate export rights, assistance, transition periods or a shorter commitment where appropriate. Make exceptions explicit and assign an owner.

## 5. Keep the evidence current

Repeat a bounded rehearsal after material changes to the data model, integration contracts or vendor terms. Set the frequency according to criticality, and retain the results alongside the renewal decision. Do not publish sensitive exports, credentials or customer records.

The objective is not to make every application instantly replaceable. It is to make the cost and risk of dependency visible before a commitment is made.

---

Related professional resources: [Mark DeLeap King](https://markdeleapking.com/) and [CloudVerg](https://cloudverg.com/).
