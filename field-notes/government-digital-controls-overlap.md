# Two digital-control snapshots, one public-sector portfolio: accessibility and domain authentication

Published on the professional profile of [Mark DeLeap King (Mark King)](https://markdeleapking.com/). AI-assisted secondary analysis of two openly published datasets measured December 31, 2026. No fresh website or DNS measurements were performed for this note.

Public digital services depend on multiple independent controls. An accessible home page does not establish secure email-domain configuration; a restrictive email-authentication policy does not establish accessible digital services. Looking at two open datasets together gives a useful example of how a technology leader can track related but separate controls without collapsing them into a misleading score.

## The new analysis

The two source datasets cover the 50 U.S. states, Washington, D.C., and 100 large cities. I joined them by exact place and entity type, checked uniqueness on both sides, and verified that the population field agreed on all 151 matched records.

The first dataset reports automated accessibility findings for government home pages. The second reports the DMARC policy recorded for each government's official website domain.

For this analysis only:

- **Detected finding** means an automated accessibility scan found at least one failing rule.
- **No automated finding** means the scan found zero failing rules. It is not proof of accessibility.
- **Unmeasured** means the automated scan was blocked, could not load the page, or received an error page.
- **Enforcement requested** means the domain published a reject or quarantine policy. It is not proof of actual mail security.
- **Monitoring/no record** means the observed policy was none or no record was found.

### Joined results (151 entities)

| Home-page accessibility observation | DMARC enforcement requested | DMARC monitoring/no record | Total |
| --- | ---: | ---: | ---: |
| Detected automated finding | 28 | 19 | 47 |
| No automated finding | 29 | 12 | 41 |
| Unmeasured | 38 | 25 | 63 |
| **Total** | **95** | **56** | **151** |

The combined table is a new aggregation of the existing public snapshots. Nineteen measured entities had both a detected accessibility finding and a monitoring-only or absent DMARC policy. Another 25 had that domain-policy observation while their home page could not be measured; the accessibility status of those pages remains unknown.

For the 88 measured pages, the rate of detected findings was 47/88 (53.4%). Among the measured pages in the enforcement-requested category, 28/57 (49.1%) had a detected finding; among those in the monitoring/no-record category, 19/31 (61.3%) had one. These are descriptive counts from the observed subset, not a causal relationship, representative estimate, or assessment of overall security or compliance. The missingness and differences in entity mix prevent a reliable general comparison without further study.

## What a technology leader can do with the table

Do not rank cities or states using this table. Instead, use the structure to maintain an evidence inventory:

1. Track digital accessibility and domain authentication separately, with an owner and dated evidence for each control.
2. Treat missing observations as a separate work queue rather than assigning a pass or fail.
3. Recheck a detected condition against the actual service or domain in scope before assigning remediation.
4. Use human accessibility review and tests of relevant user journeys where automated checks are insufficient.
5. Confirm the actual email-sending domains and organizations' intended policies before deciding whether a DNS record should change.
6. Reassess periodically, preserving dated snapshots and changes in coverage.

The purpose of the combined view is to make evidence gaps visible. It cannot replace an accessibility audit, an email-security assessment, or a determination of government compliance.

## Reproduce the table

Download the two source CSV files from their repositories and place them in the same directory. Save the following as a Python file and execute it with Python 3. It requires only the standard library.

```python
import csv
from collections import Counter

def load(path):
    with open(path, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    indexed = {(r["place"], r["type"]): r for r in rows}
    assert len(indexed) == len(rows), "Duplicate place/type key"
    return indexed

access = load("government-website-accessibility.csv")
dmarc = load("government-email-spoofing.csv")
assert set(access) == set(dmarc), "Different entity sets"
totals = Counter()

for key, a in access.items():
    d = dmarc[key]
    assert a["population"] == d["population"]
    if a["result"] == "measured":
        status = ("Detected finding" if int(a["failing_rules"]) > 0
                  else "No automated finding")
    else:
        assert a["result"] in ("blocked the check", "did not load",
                               "showed an error page")
        status = "Unmeasured"
    assert d["policy"] in ("reject", "quarantine", "none", "no record")
    policy = ("Enforcement requested" if d["policy"] in ("reject", "quarantine")
              else "Monitoring/no record")
    totals[status, policy] += 1

print("Accessibility status,Enforcement requested,Monitoring/no record,Total")
for status in ("Detected finding", "No automated finding", "Unmeasured"):
    left = totals[status, "Enforcement requested"]
    right = totals[status, "Monitoring/no record"]
    print(f"{status},{left},{right},{left + right}")
print("Total", len(access))
```

Expected output from the December 31, 2026 snapshots:

```text
Accessibility status,Enforcement requested,Monitoring/no record,Total
Detected finding,28,19,47
No automated finding,29,12,41
Unmeasured,38,25,63
Total 151
```

The code was run against the retrieved public CSVs, and the table above matches the output.

## Sources and limits

- [State and city websites before the April 2027 accessibility deadline](https://markdeleapking.com/research/government-website-accessibility/) — [source repository, dataset and measurement method](https://github.com/markdeleapking/government-website-accessibility).
- [Can someone send email as your state or city?](https://markdeleapking.com/research/government-email-spoofing/) — [source repository, dataset and measurement method](https://github.com/markdeleapking/government-email-spoofing).

Both underlying datasets are CC BY 4.0 and credited to Mark DeLeap King. They describe observations on one date. The website scan covers only the home page at desktop width; the DNS study concerns the official website domain, which might differ from the government's actual mail domains. No live probing, email sending, or individual-entity risk classification was performed for this secondary analysis.
