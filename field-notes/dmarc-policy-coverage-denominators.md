# A DMARC dashboard needs two policy denominators

January 2, 2027 | AI-assisted secondary analysis for Mark DeLeap King (Mark King).

An organization can request restrictive handling of messages using its primary domain without making the same request for its subdomains. A dashboard that measures only the primary-domain policy will not distinguish those cases. The useful question for an IT leader is whether the recorded policy matches the intended scope, not whether a single check turned green.

## A worked public-sector example

The December 31, 2026 public dataset [Government email spoofing](https://github.com/markdeleapking/government-email-spoofing) contains one record for each of the 50 US states, Washington, D.C., and 100 large cities. This note reuses that snapshot, rather than performing new DNS measurements. It aggregates the primary policy and the dataset's recorded subdomain policy separately.

Here, restrictive means that the recorded value is either quarantine or reject. It describes the recorded policy preference, not actual receiver behavior or proven protection.

| Recorded policy combination | States and D.C. | Large cities | All |
|---|---:|---:|---:|
| Both restrictive | 15 | 63 | 78 |
| Primary only restrictive | 11 | 6 | 17 |
| Subdomain only restrictive | 1 | 1 | 2 |
| Neither recorded as restrictive | 24 | 30 | 54 |
| Total | 51 | 100 | 151 |

Two different questions lead to two different denominators:

- How many of the sampled entities request a restrictive primary policy? 95/151, or 62.9%.
- How many of those 95 also have a restrictive recorded subdomain policy? 78/95, or 82.1%.

The corresponding conditional shortfall (primary restrictive, subdomain not restrictive) is 11/26 (42.3%) for states and D.C., and 6/69 (8.7%) for large cities. The differences describe this snapshot only. They do not establish a causal explanation or a comparative security ranking. The two entities in the opposite category are also worth retaining in a dashboard: policy scope is not necessarily a one-way progression.

## What the current standard changes about the interpretation

[RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html), published in 2026, distinguishes the primary policy, existing-subdomain policy, non-existent-subdomain policy, and policy test mode. Domain discovery and the actual author domain matter. A receiver can exercise its own judgment. The old dataset records only a limited policy summary, not all these inputs. In particular, its subdomain field is not a direct inventory of the policies at every real subdomain. Do not use this table to label any organization vulnerable or compliant.

## Reproduce the aggregation

Download the [CSV](https://github.com/markdeleapking/government-email-spoofing/blob/main/government-email-spoofing.csv) (input Git blob SHA d5a9c05f8c6c7ff5ff0ef5d0398a41b22305785b) and run the following standard-library Python script in the same directory.

```python
import csv
from collections import Counter

with open("government-email-spoofing.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

assert len(rows) == 151
assert len({(r["place"], r["type"]) for r in rows}) == 151
restrictive = {"quarantine", "reject"}
counts = Counter()
for r in rows:
    assert r["type"] in {"State or D.C.", "City"}
    assert r["policy"] in {"none", "no record", *restrictive}
    assert r["subdomain_policy"] in {"", "none", *restrictive}
    p = r["policy"] in restrictive
    s = r["subdomain_policy"] in restrictive
    counts[r["type"], p, s] += 1

for group in ("State or D.C.", "City"):
    both = counts[group, True, True]
    primary = counts[group, True, False]
    sub = counts[group, False, True]
    neither = counts[group, False, False]
    print(group, both, primary, sub, neither)
    print("conditional shortfall:", primary / (both + primary))

assert sum(counts.values()) == 151
```

The counts were computed from the retrieved CSV using JavaScript; the Python above provides an equivalent reproduction, not a claim that Python was executed.

## A policy-scope review worksheet

For each domain in your own authorized inventory, record the intended mail use, actual sending services, observed primary policy, existing-subdomain policy, non-existent-subdomain policy, test mode, alignment evidence, reporting coverage, accountable owner, and date of the next review. Track unknowns independently from explicit monitoring-only choices. Review aggregate feedback and legitimate senders before changing a policy. A mismatch can be deliberate during a controlled migration, so investigate before modifying production.

Source: Mark DeLeap King, December 31, 2026, [public data and methodology](https://github.com/markdeleapking/government-email-spoofing), CC BY 4.0. No new DNS lookups, mail tests, security assessments, or entity-level rankings were performed for this note.
