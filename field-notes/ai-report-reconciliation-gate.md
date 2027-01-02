# Before AI writes the executive report, reconcile the numbers

A practical engineering decision note from the professional profile of [Mark DeLeap King (Mark King)](https://markdeleapking.com/). AI-assisted; all examples below are synthetic and are not claims about a customer or a former employer.

An executive report can sound persuasive and still be wrong. The first control should not be more persuasive writing. It should be a deterministic check that the numbers supplied to the writer agree with the defined source of record.

This matters whenever a report combines finance, operations, product or support metrics. An apparently plausible total can conceal a removed credit, duplicate row, mismatched time period or mixed currency. Those defects are not solved by asking a language model to reason harder.

## Define the evidence before the narrative

For every quantitative claim in a report, establish:

| Field | Example |
| --- | --- |
| Metric definition | Sum of posted transactions, including credits |
| Scope | Agreed business unit and reporting period |
| Source | Named, versioned extract or query result |
| Grain | One record per transaction identifier |
| Inclusion rules | Posted records; reversals recorded as negative values |
| Unit | USD, two decimal places |
| Reconciliation | Sum validated records and compare with the proposed total |
| Publication condition | Source completeness established and reconciliation passes |

A match is meaningful only if the extract is complete and the metric definition is correct. Reconciliation against an incomplete input set can produce a perfectly consistent but incorrect report.

## Minimal executable example

Suppose we have three synthetic transactions: $125.50, $76.25 and a $10.00 credit. The valid total is $191.75. A narrative claiming $201.75 has omitted the credit.

This Python example illustrates exact-decimal arithmetic, duplicate detection and explicit currency validation. It is intentionally small enough to run without dependencies.

```python
from decimal import Decimal, InvalidOperation

def reconcile(rows, reported_total):
    """Compare a complete, validated input set with a reported total."""
    seen = set()
    total = Decimal("0")
    for row in rows:
        record_id = row["id"]
        if not record_id or record_id in seen:
            raise ValueError("Missing or duplicate record identifier")
        seen.add(record_id)
        if row["currency"] != "USD":
            raise ValueError("Unexpected currency")
        try:
            amount = Decimal(row["amount"])
        except (InvalidOperation, TypeError):
            raise ValueError("Invalid amount") from None
        if not amount.is_finite():
            raise ValueError("Non-finite amount")
        if amount != amount.quantize(Decimal("0.01")):
            raise ValueError("Sub-cent amount requires an explicit rule")
        total += amount

    if not seen:
        raise ValueError("Empty input is not evidence of a zero balance")
    claimed = Decimal(reported_total)
    if not claimed.is_finite():
        raise ValueError("Non-finite reported total")
    return {"expected": str(total), "reported": str(claimed),
            "difference": str(total - claimed),
            "matches": total == claimed}

rows = [
    {"id": "A-001", "currency": "USD", "amount": "125.50"},
    {"id": "A-002", "currency": "USD", "amount": "76.25"},
    {"id": "A-003", "currency": "USD", "amount": "-10.00"},
]

assert reconcile(rows, "191.75")["matches"]
assert not reconcile(rows, "201.75")["matches"]
for invalid in [[], rows + [rows[0]], [{"id": "X", "currency": "EUR", "amount": "10"}]]:
    try:
        reconcile(invalid, "0")
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input accepted")

print(reconcile(rows, "201.75"))
```

Expected output:

```text
{'expected': '191.75', 'reported': '201.75', 'difference': '-10.00', 'matches': False}
```

The assertion checks and the sample output were executed against Python. This demonstration is not a production financial-control library: actual implementations also need full schema validation, lineage and snapshot integrity, period cutoffs, completeness controls, independent approval where required, and domain-specific rules for rounding, conversions and corrections.

## Make verification a separate gate

A reporting pipeline can use the following stages:

1. **Extract:** snapshot the source and record the source identity, scope, timestamp and version.
2. **Validate:** reject unexpected record types, invalid identifiers, inconsistent units and incomplete input.
3. **Compute:** derive aggregates from explicit deterministic definitions.
4. **Reconcile:** compare the proposed claims with independently defined calculations and source totals where applicable.
5. **Narrate:** provide the approved metrics and their evidence references to the language model. Treat any new numeric claim as unverified until it is checked.
6. **Release:** block on mismatches or unresolved source completeness; retain the approved evidence and report version together.

Do not ask the model to silently repair a mismatch. A failed reconciliation may reveal a problem with the source, the calculation or the metric definition. It is a finding requiring investigation, not a formatting issue.

## Copyable release record

```text
Report:
Metric and scope:
Source snapshot/version:
Completeness evidence:
Validated record count:
Calculation definition/version:
Proposed value:
Recomputed value:
Difference and tolerance:
Reconciliation result:
Accountable owner:
Release decision:
```

## What leaders should review

Distinguish the proportion of reports that pass reconciliation on the first attempt from the proportion eventually corrected. Inspect unresolved differences and evidence availability, not just writing turnaround time. For important decisions, require a traceable connection from each published claim to its metric definition and source snapshot.

Use the model for explanations and useful context. Keep authoritative arithmetic and the release decision grounded in verifiable evidence.
