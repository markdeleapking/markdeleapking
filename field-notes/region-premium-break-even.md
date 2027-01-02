# Put a number on the value of a cloud region

AI-assisted research note for Mark DeLeap King (Mark King), January 2, 2027. Secondary analysis of a published December 26, 2026 price snapshot, not a new price survey, benchmark or purchase recommendation.

A geographically closer cloud region can reduce latency for some users, but it may also cost more. A procurement decision should separate the known quoted price difference from the as-yet-unmeasured business value of that region. The following example isolates one provider's advertised dedicated-vCPU product line rather than comparing different providers, processor architectures or contract lengths.

## Matched advertised configurations

The [source CSV](https://github.com/markdeleapking/cloud-server-prices/blob/main/server-prices.csv) contains 120 plan/location rows. For each available Hetzner dedicated plan, this analysis matched Finland (hel1) with US East (ash) and US West (hil) on plan name, advertised vCPU, memory, disk, architecture, family, currency and snapshot date. All six pairs matched on these fields. Both US locations had the same listed price within each matched group.

| Plan | vCPU / RAM / disk (GB) | Finland EUR/month | Either US region EUR/month | US premium | Extra EUR/year per node |
|---|---|---:|---:|---:|---:|
| CCX13 | 2 / 8 / 80 | 36.99 | 43.99 | 18.92% | 84 |
| CCX23 | 4 / 16 / 160 | 73.49 | 87.99 | 19.73% | 174 |
| CCX33 | 8 / 32 / 240 | 117.99 | 141.49 | 19.92% | 282 |
| CCX43 | 16 / 64 / 360 | 234.99 | 279.99 | 19.15% | 540 |
| CCX53 | 32 / 128 / 600 | 453.49 | 538.99 | 18.85% | 1,026 |
| CCX63 | 48 / 192 / 960 | 725.49 | 860.49 | 18.61% | 1,620 |

This is a comparison of advertised prices in EUR before VAT, as captured on that date, with a twelve-month annualization at unchanged monthly rates. It does not establish that the locations have the same underlying processors, performance, reliability, network charges, or customer eligibility. Verify fresh quotes and tax treatment for a real decision.

## Use a break-even threshold, not an assumed latency-to-revenue conversion

For an illustrative deployment of two CCX43 nodes, the annualized listed-price difference is 2 × 540 = EUR 1,080. Suppose the only proposed benefit is a measured reduction in operational time and the fully loaded cost of that time is EUR 60/hour. The price difference requires 18 hours of annual time savings, or 1.5 hours a month, to break even before any other costs.

That example is arithmetic, not observed savings. If a team is already staffed and cannot redeploy the saved time, the cash savings may be zero. If the move changes backup, egress, replication, tax or support charges, add their incremental differences to the threshold.

For customer latency, test the actual critical journey with representative users and keep its conversion or retention assumptions separate from the measurement. Do not multiply milliseconds saved by an arbitrary revenue coefficient. Where regulation, contractual residency or recovery requirements determine the region, treat those as feasibility gates rather than benefits to monetize.

## Decision record

Record these fields before selecting a location:

- Workload and required region/residency constraints.
- Matched quote, currency, tax, contract term and quote date.
- Node count and recurring non-server cost differences.
- Representative user locations and application latency targets.
- Repeated measurements of critical journeys and backend dependency latency; comparable load and caching.
- Evidence of operational effort or business outcomes, including uncertainty.
- Expected annual incremental cost and benefit, downside scenario, accountable owner and review date.

## Reproduce the matched table

Download the source CSV and run the following standard-library Python example. The input blob SHA retrieved for this analysis was `53bb0ed7e35f26280802acb61755d35656a85120`. The six table rows were independently computed from the retrieved CSV using JavaScript arithmetic and checked for matched configuration fields. This Python equivalent is provided for reproducibility.

```python
import csv
from decimal import Decimal as D

with open("server-prices.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

selected = [r for r in rows if r["provider"] == "Hetzner"
            and r["family"] == "dedicated" and r["on_sale"] == "true"]
keys = ["vcpu", "memory_gb", "disk_gb", "processor", "family",
        "currency", "read_on"]
for plan in sorted({r["plan"] for r in selected}):
    group = [r for r in selected if r["plan"] == plan]
    def one(location):
        matches = [r for r in group if r["location_code"] == location]
        assert len(matches) == 1
        return matches[0]
    f, e, w = (one(x) for x in ("hel1", "ash", "hil"))
    assert all(f[k] == x[k] for x in (e, w) for k in keys)
    assert f["currency"] == "EUR" and f["read_on"] == "2026-12-26"
    a, b, c = (D(x["price_month"]) for x in (f, e, w))
    assert b == c and a > 0
    print(plan, a, b, (100 * (b-a)/a).quantize(D(".01")), 12*(b-a))
```

Source: Mark DeLeap King, *Cloud server prices and real deploy times*, CloudVerg, December 26, 2026 ([dataset and methodology](https://github.com/markdeleapking/cloud-server-prices)), CC BY 4.0. No new measurements were made for this note. The comparison is limited to these six matched groups in the snapshot, not the whole cloud market.
