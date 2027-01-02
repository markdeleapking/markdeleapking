# A cheap server that misses the workload is not a cheap server

AI-assisted reproducible field note for Mark DeLeap King (Mark King) | January 1, 2027

A memory-only VPS shortlist can produce prices for servers that cannot actually meet a workload's stated capacity. Here is a small reproducible check using the December 26, 2026 CloudVerg server price snapshot. This is an analysis of advertised capacity, **not** a benchmark, a current price quote, or a purchasing recommendation.

## Four explicit capacity envelopes

Define a workload by simultaneous minimums for advertised vCPUs, gigabytes of memory and gigabytes of disk. The examples below are illustrative planning constraints, not measurements of real applications. I filtered to x86 plans marked available on the snapshot date. For each provider I selected the lowest advertised monthly rate meeting all dimensions. I also calculated the lowest rate meeting only the RAM minimum, to show where a memory-only shortcut changes the answer.

The source has 120 plan/location rows, representing 67 distinct provider/plan combinations; 104 rows were marked on sale. Some plan names appear in several regions. A missing location is not evidence of a US location.

| Minimum vCPU / RAM GB / disk GB | Contabo | DigitalOcean | Hetzner | OVHcloud |
|---|---|---|---|---|
| 2 / 4 / 40 | Cloud VPS 4, $6.93 | s-2vcpu-4gb, $24.00 | CPX22, $18.19 | VPS-1, $4.54 |
| 4 / 8 / 100 | Cloud VPS 4, $6.93 | s-4vcpu-8gb, $48.00 | CPX32, $32.65 | VPS-3, $12.32 |
| 8 / 16 / 200 | Cloud VPS 8, $15.24 | s-8vcpu-16gb, $96.00 | CPX42, $63.70 | VPS-4, $23.37 |
| 12 / 48 / 250 | Cloud VPS 12, $25.92 | No matching row | CCX43, $251.60 | No matching row |

All rates are USD per advertised month using the original dataset's fixed 1.0707 USD/EUR conversion. For these Hetzner selections the lowest snapshot price is in Finland. The other three providers' rows do not specify a location. A missing match means the captured dataset has no qualifying row, not that a provider has no other products.

## Where the memory-only shortcut fails

- For 4 vCPU, 8 GB RAM and 100 GB disk, the lowest-RAM-qualified DigitalOcean row is $42 (two vCPUs) and the fully qualified row is $48 (four vCPUs). The OVHcloud RAM-only row is $8.50 (75 GB disk), while the fully qualified row is $12.32 (100 GB disk).
- For 8 vCPU, 16 GB RAM and 200 GB disk, the lowest-RAM-qualified DigitalOcean row is $84 (four vCPUs), whereas the fully qualified row is $96 (eight vCPUs).
- In these 16 provider/envelope comparisons, two have no candidate with either method and three of the remaining 14 select a higher advertised rate once the CPU and disk constraints are enforced. This is a demonstration for a deliberately chosen set of examples, not an estimate of how often real cloud proposals are undersized.

A proposal should specify the envelope before quoting savings. Compare like-for-like contractual terms, region and actual workload throughput *after* screening capacity. There is no inference here that shared vCPUs or advertised disk capacity deliver equivalent performance.

## The procurement gate

Use this checklist for the actual deployment rather than declaring the lowest rate the winner.

| Gate | Evidence to collect |
|---|---|
| Workload | Peak working set, CPU saturation at target throughput, live data, temporary build space, expected growth, recovery headroom |
| Resource feasibility | Architecture compatibility; actual usable disk after OS and reserves; test restores; separate resilience requirements |
| Contract | Region, tax treatment, renewal price, billing interval, commitment and cancellation terms |
| Performance | Same representative workload; repeated tail-latency measurements; CPU contention; sustained disk I/O; network behavior |
| Reliability | Recovery from a node failure, backup restore and rollback timings |
| Total cost | Server invoice, redundancy, backup storage, data transfer, support, tax, operating effort and migration |

For example, a 100 GB advertised disk is not necessarily enough to keep 100 GB of user data; size the example's disk floor **after** requirements for the operating system, temporary storage and safety headroom are known. Avoid interpreting a provider's nominal vCPU count as a measured compute capacity.

## Reproduce the table

Download the CSV from the [original public dataset](https://github.com/markdeleapking/cloud-server-prices/blob/main/server-prices.csv). The Git blob SHA of the input used here is `53bb0ed7e35f26280802acb61755d35656a85120`. Save the source as `server-prices.csv`, save the following as `capacity.py`, and run `python3 capacity.py server-prices.csv`. The source snapshot's row counts and dates are asserted so a changed input is not silently mixed with these results.

```python
import csv, sys
from decimal import Decimal as D, ROUND_HALF_UP

SCENARIOS = [(2, 4, 40), (4, 8, 100), (8, 16, 200), (12, 48, 250)]
FX = {"EUR": D("1.0707"), "USD": D("1")}

def usd(row):
    return D(row["price_month"]) * FX[row["currency"]]

def cheapest(rows, provider, cpu, ram, disk, enforce_all):
    eligible = [
        r for r in rows
        if r["provider"] == provider
        and r["on_sale"] == "true"
        and r["processor"] == "x86"
        and D(r["memory_gb"]) >= ram
        and (not enforce_all or
             (D(r["vcpu"]) >= cpu and D(r["disk_gb"]) >= disk))
    ]
    return min(eligible, key=lambda r: (usd(r), r["plan"], r["location"]),
               default=None)

def describe(r):
    if r is None:
        return "no match"
    return (f'{r["plan"]} ({r["location"] or "location unspecified"}): '
            f'${usd(r).quantize(D(".01"), rounding=ROUND_HALF_UP)}; '
            f'{r["vcpu"]} CPU, {r["memory_gb"]} GB RAM, {r["disk_gb"]} GB disk')

with open(sys.argv[1], newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
assert len(rows) == 120 and sum(r["on_sale"] == "true" for r in rows) == 104
assert len({(r["provider"], r["plan"]) for r in rows}) == 67
assert {r["read_on"] for r in rows} == {"2026-12-26"}

for cpu, ram, disk in SCENARIOS:
    print(f"\n{cpu} vCPU / {ram} GB RAM / {disk} GB disk")
    for provider in sorted({r["provider"] for r in rows}):
        a = cheapest(rows, provider, cpu, ram, disk, False)
        b = cheapest(rows, provider, cpu, ram, disk, True)
        assert b is None or (a is not None and usd(b) >= usd(a))
        print(provider, "| RAM-only:", describe(a), "| full:", describe(b))
```

The code was executed against the captured input to verify the 16 results above. It uses exact decimal comparisons before rounding the displayed price. In a tie it sorts by plan name and location. It does not sum prices for a cluster or estimate actual CPU performance.

## Data and limitations

Source: Mark DeLeap King, *Cloud server prices and real deploy times*, version 2026.12.26, CloudVerg ([repository and methodology](https://github.com/markdeleapking/cloud-server-prices), [CSV](https://github.com/markdeleapking/cloud-server-prices/blob/main/server-prices.csv)), CC BY 4.0. Secondary analysis dated January 1, 2027.

The original methodology describes Hetzner monthly prices without VAT, Contabo rates on a 24-month contract with tax, OVHcloud displayed “from” rates, and DigitalOcean monthly rates. These are **not** normalized to the same commitment or tax treatment. The four advertised rates in any row must not be used to calculate comparative realized savings without obtaining location-specific, term-matched quotes. Prices, regions and availability may have changed since the snapshot. No new price collection or performance testing was conducted for this analysis.
