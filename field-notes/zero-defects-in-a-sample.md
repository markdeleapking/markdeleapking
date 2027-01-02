# Zero defects in a sample is not zero defects in production

An AI-assisted engineering field note for Mark DeLeap King (Mark King), January 2, 2027. All figures below are synthetic planning examples; they are not observations of any employer, customer, or deployed system.

A review team inspects 100 generated data records, finds no mistakes, and reports that the pipeline is reliable. The missing part of that report is the ability of the sampling plan to find the defects that would matter. A zero count alone does not establish that the batch is clean.

## A finite batch changes the calculation

Suppose a batch contains exactly 1,000 records, of which D are defective. A reviewer selects n distinct records uniformly at random, without replacement, and detects every defect in the selected records. The probability of seeing no defects is:

P(miss) = C(N-D,n) / C(N,n).

When n exceeds N-D, missing every defect is impossible. Otherwise the same expression can be calculated as a product of n factors: (N-D-i)/(N-i), for i from zero through n-1.

| Actual defective records in a hypothetical batch of 1,000 | Chance a random sample of 100 misses every defect | Minimum sample size for at least 95% chance of seeing one or more |
| ---: | ---: | ---: |
| 1 | 90.00% | 950 |
| 5 | 58.98% | 450 |
| 10 | 34.69% | 258 |
| 20 | 11.90% | 138 |

The table demonstrates a design property, not an inference that this batch contains any particular number of defects. For example, if exactly ten records are defective, sampling 100 can still produce a clean review about one-third of the time. If the acceptance criterion is 95% detection probability whenever at least ten records are defective, the sample needs at least 258 distinct randomly selected records under these assumptions. More defects make detection easier, not harder.

This does not mean a clean sample creates a 95% probability that fewer than ten defects exist. That would require a different statistical interpretation and additional assumptions. Nor does it quantify the cost of a missed error.

## Reproduce the calculation

Save the JavaScript below as sample.mjs and run node sample.mjs. It uses no dependencies. The calculation and four scenarios were executed in JavaScript for this note. Floating-point arithmetic is adequate for these displayed examples; use validated numerical methods if designing extremely small probability thresholds.

```js
function miss(N,D,n){
  if(!Number.isSafeInteger(N)||!Number.isSafeInteger(D)||
     !Number.isSafeInteger(n)||N<1||D<0||D>N||n<0||n>N)
    throw Error("invalid");
  if(n>N-D)return 0;
  let p=1;
  for(let i=0;i<n;i++)p*=(N-D-i)/(N-i);
  return p;
}
function required(N,D,confidence){
  if(D===0||confidence<=0||confidence>=1)throw Error("invalid");
  for(let n=1;n<=N;n++)
    if(miss(N,D,n)<=1-confidence)return n;
}
for(const d of [1,5,10,20]){
  console.log(d,(100*miss(1000,d,100)).toFixed(2),
              required(1000,d,.95));
}
```

Expected output:

```text
1 90.00 950
5 58.98 450
10 34.69 258
20 11.90 138
```

## Use the right review design

A useful batch review starts by defining what a defect is. A missing field, a wrong monetary amount, and an unsupported factual claim may have very different consequences. A sample designed to detect any defect is not automatically a sample designed to detect a rare severe defect.

Apply deterministic checks to every record when practical: schemas, uniqueness, known totals, permissible values, and access constraints. Use human or independently validated semantic review for questions that cannot be resolved by those checks. Do not replace mandatory per-record review of high-impact outputs with a sample merely because the sample is statistically convenient.

For the residual review population, write down the sampling frame, randomization method, inclusion rules, detection target, and reviewer instructions. Preserve the selected identifiers before review begins. Sampling the first 100 records, letting a model select only its most confident answers, or repeatedly checking the same convenient subset is not uniform sampling. If risk differs by source, customer segment, language, or workflow, consider separately specified stratified sampling plans rather than applying this simple table to a biased sample.

The example assumes a fixed batch, distinct sampling, and perfect detection by the reviewer. Real reviewers miss errors, batches can change, and correlated defects may be concentrated in a subgroup. The formula cannot compensate for an incomplete sampling frame or weak reviewer instructions.

## Copyable release record

| Field | Record before release |
| --- | --- |
| Population | Batch identifier, version, eligible record count |
| Defect definition | What is counted, severity categories, examples |
| Full checks | Deterministic invariants and their results |
| Detection design | Minimum defect count of concern, target detection probability |
| Sample | Selection method, size, identifiers, random seed or equivalent evidence |
| Review | Reviewer, review criteria, results, disagreements |
| Failure response | Hold or quarantine, investigate, correct, and revalidate |
| Release | Remaining uncertainty, exceptions, accountable approval |

A clean sample is useful evidence when the review design is explicit. It is not a permission slip to skip the checks that make a production system safe.

Further reading: [NIST/SEMATECH e-Handbook of Statistical Methods, acceptance sampling](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc2.htm). This note uses the elementary finite-population probability model and synthetic examples, rather than claiming empirical research results.
