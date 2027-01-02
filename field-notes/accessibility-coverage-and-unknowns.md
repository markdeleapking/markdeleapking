# An accessibility dashboard needs a coverage metric, not just a failure rate

AI-assisted engineering field note for [Mark DeLeap King (Mark King)](https://markdeleapking.com/), January 2, 2027. Secondary analysis of the public December 31, 2026 government home-page accessibility snapshot. No new scanning was conducted.

A dashboard that reports 53.4% of measured pages had at least one automated accessibility finding may be arithmetically correct and still answer a narrower question than its readers expect. In a portfolio review, the denominator matters: 88 pages were measured out of 151 intended targets. The remaining 63 have no result under this test protocol. A review should preserve those unknowns instead of letting them vanish from the dashboard.

## What changes when coverage is shown?

The source study attempted automated home-page checks of 50 states, Washington, D.C., and 100 large cities. This follow-up groups the city records into three explicit population bands using the existing population column. States and D.C. remain a separate group because their populations represent a different type of entity.

| Group | Intended | Measured | With finding | Unmeasured | Coverage | Finding rate among measured | Possible finding-rate bounds for intended set |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| State or D.C. | 51 | 29 | 14 | 22 | 56.9% | 48.3% | 27.5%–70.6% |
| City ≥ 1 million | 12 | 10 | 7 | 2 | 83.3% | 70.0% | 58.3%–75.0% |
| City 500,000–999,999 | 26 | 16 | 8 | 10 | 61.5% | 50.0% | 30.8%–69.2% |
| City < 500,000 | 62 | 33 | 18 | 29 | 53.2% | 54.5% | 29.0%–75.8% |
| All 151 | 151 | 88 | 47 | 63 | 58.3% | 53.4% | 31.1%–72.8% |

These are counts of home pages, not counts of residents or all pages in a jurisdiction. The three city bands are illustrative reporting strata, not regulatory classifications. A detected finding means at least one automated rule failed; zero findings does not establish accessibility.

Coverage in this snapshot was 83.3% for the 12 largest city records and 53.2% for the 62 city records below 500,000. This illustrates why even a portfolio with a fixed list of targets can have uneven measurement coverage. It does not demonstrate why pages were blocked or establish that any group is more accessible. The groups are small, the study is observational, and measurements are missing.

## Report the range before making assumptions

Let N be the intended number of targets, M the measured number, and F the number of measured targets with a detected finding. The observed finding rate is F/M. Coverage is M/N.

If the same protocol could produce a valid binary observation on every currently unmeasured target, the lowest possible whole-set finding rate would be F/N (all missing results have no finding). The highest would be (F + N − M)/N (all missing results have a finding). No probability model or imputation is needed to calculate these endpoints.

For this snapshot that is 47/151 to 110/151, or 31.1%–72.8%. These are logical bounds conditional on the stated binary outcome, **not a confidence interval**, not a prediction, and not an estimate of legal noncompliance. They say nothing about defects the automated rules cannot detect. Some blocked or unavailable pages may not be measurable using the original protocol at all.

The purpose of showing the range is to reveal how much an executive decision depends on missing evidence. A team can prioritize improving coverage before making claims about the entire portfolio.

## A useful review contract

For every recurring accessibility report, keep a stable target inventory and test protocol version. Report measured targets, detected findings, zero automated findings and missing observations separately. For missing observations, retain the reason (blocked, did not load, error page), attempt date, and owner. Arrange authorized alternative assessment, including manual review where appropriate; do not try to evade website access controls.

For comparisons across periods, first publish both the full snapshot and the subset measured in both periods. Otherwise changing coverage can masquerade as improvement or deterioration. For example, if five failing pages cease to be measurable, the measured-only finding rate may fall without any page being repaired.

Set a coverage objective separately from a remediation objective. A useful evidence row for an engineering team is:

```text
target_id | test_protocol_version | measured_at
measurement_status | reason_if_missing | detected_rule_count
evidence_reference | responsible_owner | next_review_date
```

## Reproduce this table

Download the original [CSV](https://github.com/markdeleapking/government-website-accessibility/blob/main/government-website-accessibility.csv). Its retrieved Git blob SHA was `fb3464dcef59759f465d648ddf868f14f26a0346`. Save the code below next to that CSV and run with Python 3. The analysis was computed against the retrieved CSV using JavaScript; the equivalent Python reproduction is supplied for readers.

```python
import csv
from collections import defaultdict

with open("government-website-accessibility.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
assert len(rows) == len({(r["place"], r["type"]) for r in rows}) == 151

counts = defaultdict(lambda: [0, 0, 0])
for r in rows:
    pop = int(r["population"])
    assert pop > 0
    if r["type"] != "City":
        assert r["type"] == "State or D.C."
        group = "State or D.C."
    elif pop >= 1_000_000:
        group = "City >= 1 million"
    elif pop >= 500_000:
        group = "City 500,000–999,999"
    else:
        group = "City < 500,000"
    counts[group][0] += 1
    if r["result"] == "measured":
        counts[group][1] += 1
        counts[group][2] += int(int(r["failing_rules"]) > 0)
    else:
        assert r["result"] in (
            "blocked the check", "did not load", "showed an error page"
        )

def show(label, n, m, f):
    observed = f"{f/m:.1%}" if m else "n/a"
    print(label, n, m, f, n-m, f"{m/n:.1%}",
          observed, f"{f/n:.1%} to {(f+n-m)/n:.1%}")

for label, (n, m, f) in counts.items():
    show(label, n, m, f)
total = tuple(sum(v[i] for v in counts.values()) for i in range(3))
assert total == (151, 88, 47)
show("All", *total)
```

Source: Mark DeLeap King, [Government website accessibility dataset and methodology](https://github.com/markdeleapking/government-website-accessibility), measured December 31, 2026, CC BY 4.0. This is a secondary aggregation of the original desktop home-page checks, not a new audit, ranking, or population-weighted analysis. It is a worked example of a general principle: when a control cannot be observed, report the uncertainty instead of converting missing evidence into a pass or fail.
