# Panel review: Mark DeLeap King job-search presence, 2026-11-25

Independent, adversarial read. Reviewed the live site at https://markdeleapking.com between 20:03 and 20:15 PT on 2026-11-25 (home, /work/ and all 9 case studies, /range/, /resume/, /about/, /contact/, /llms.txt, robots, sitemap, a 404), the live resume PDF (fetched twice; it was rebuilt at 20:08 for the "United States" location change), content/linkedin.md, content/profile.md, content/range.md, content/research-2026-11.md, the .shots screenshots, and fresh headless screenshots at 375 px and 1280 px in light and dark. Spot checks of the outside world: all 14 gallery sites (status and title), cloudverg.com home and about, the MCP registry API, the GitHub profile URL, WHOIS for cloudverg.com and markdeleapking.com, a web search for the exact name and for the book, and public reporting on Agennix AG.

Nothing in the site, the source or any other file was changed. Owner rules respected in every proposed replacement: no headcounts or team sizes, no dollar figures, no member counts, no em dashes, no disclaimers, no labels, nothing beyond the source files. Where a fix needs a fact I do not have, it says **[OWNER: ...]**.

Note: the site changed while I was reviewing (commit 309378f, location now "United States" everywhere). Findings below are against the newest live state unless marked.

---

## Persona simulations

### 1. In-house technical recruiter, 2,000-person SaaS, Director of Platform Engineering (30 s LinkedIn, then resume)

**LinkedIn, 30 seconds.** Headline has the right words (platform, reliability, security, AI, ex-Google, ex-GE Digital). Then: current role "Founder and Principal Engineer, CloudVerg" since Jul 2023, self-employed. Google: 7 months. GE Digital: Senior Director, 4 years, ended 2022. Location "United States" with no metro, so a Bay Area or Seattle location filter may not surface him at all. No recommendations. Open to Work (recruiters only) is on, which helps search.

**Resume.** First page is seven bullets about a one-person company and a 7-month Google role. GE Digital, the only evidence of running a platform organization, starts on page 2 after a quarter page of white space. No email, no phone. The skills line has no Kubernetes, AWS, GCP or Azure, which almost every Director of Platform Engineering intake form lists. No team size, no budget, no outcome numbers at GE. "Principal Engineer" reads as an individual contributor title.

**Decision: maybe, leaning reject.** Reason in the recruiter's words: "Three years out of a people-leadership seat, I can't tell how big the GE org was or what it achieved, and the hiring manager will ask me about cloud and Kubernetes and I have nothing to point at." Passes to the hiring manager only if the req is AI-heavy.

### 2. VP Engineering, enterprise, hiring Senior Director SRE (reads resume carefully, then 2 minutes on site)

**Resume.** Notices immediately that Google says "Dec 2022 to Jun 2023" and also "Role ended in Google's January 2023 company-wide layoff". Concludes the active tenure was about six weeks, and that the three Google bullets ("Led", "Worked across", "Pushed compliance evidence collection toward automation") are inflated for six weeks. GE bullets describe functions, not results: no SLOs, availability, incident volume, MTTR, deploy frequency, migration count or cost change. "Built the SRE and platform engineering functions" is a big claim with nothing to anchor it.

**Site, 2 minutes.** Hero is fine. Then 14 product tiles including mutual aid, bedtime stories, paid messages, a community for unemployed people, chores for families. Five tiles are monogram placeholders, not screenshots. Range says "Most leaders pick one of these. I have run all of them" over 14 disciplines including growth marketing and writing. Clicks "Running a dozen products as one person": "a handful of Linux servers", and "background jobs skip their run and report success instead of paging me", which an SRE leader reads as hiding failures. Experience is at 79 percent of page depth on desktop and never reached in 2 minutes.

**Decision: reject.** "Good hands-on instincts, but the only enterprise SRE evidence is one line at GE, the Google dates don't add up, and the site reads like a hobby portfolio, not someone who has run on-call for a large org."

### 3. Founder/CEO, 40-person AI startup, first VP Engineering or Head of AI Engineering (site first, clicks two products)

**Site.** Likes the hero, likes "Open them. They are live." Clicks PersonalAgent (loads, credible landing page: "an AI with its own computer"). Clicks AI Senatus, lands on a site branded "Aisenatus" with "Simulated Senators Debate and Vote, Live", so the names do not match. Reads the AI-native engineering case study: planner and worker models, briefs, review, cost routing. This is exactly what an AI-startup founder wants a VP Eng to understand.

**Worries.** Has he hired and managed engineers recently? Fourteen products, any with traction? Will he leave to start company number fifteen? PersonalAgent and AI Senatus list "DeepSeek models" in the stack, which their enterprise customers' security questionnaires will ask about.

**Decision: advance to a call.** This is the strongest-fit persona. The founder objection is not answered anywhere ("why join us after running your own thing?"), so the first call will be spent on it.

### 4. Executive search researcher, CTO longlist for a PE-backed company

Looks for: CTO or VP title, P&L or budget ownership, size of business supported, PE or board exposure, integration or carve-out experience, named references. Finds: Senior Director (two levels below CTO at GE), a solo company with "no payroll", no budget scope ("one of the division's larger operating budgets" is not a scope), no revenue context, no recommendations, a name with no third-party footprint (a search for "Mark DeLeap King" returns only other Mark Kings, including an obituary), and GitHub 404.

**Decision: not longlisted for a PE CTO.** Possible entry on a VP Engineering or "Head of AI Platform" list for venture-backed companies, if a colleague vouches.

### 5. Sceptical staff engineer, googles him the night before

What they find in under an hour:
- cloudverg.com, linked from the resume, LinkedIn and site, says "One accountable team", "Our engineers implement, test and document", "Staff augmentation: Senior engineers in your team", "Careers: The teams we hire for", "We hire engineers, architects, AI specialists ... across the United States". The resume says "I run it without a payroll." One of the two is false on its face.
- cloudverg.com JSON-LD: "Cloudverg LLC", foundingDate 2014, Wyoming address. WHOIS: cloudverg.com created 2025-01-27.
- "MCP gateway listed in the official MCP registry": the registry entry com.onelifevibe/network was published 2026-11-25 (today), is self-service, and its description says "Free tools from 15 sites: benefit checks, layoff deadlines, horoscopes, compliance guides".
- The OneLifeVibe case study lists "astrology" among the products.
- github.com/markdeleap-king returns 404.
- "Cut AI spend by more than 70 percent": asks "70 percent of what?" The honest answer is a very small monthly base, which undercuts the line.
- "JWT verification with WebCrypto only ... nothing to track upstream": reads as rolling your own crypto with a weak justification.
- "Kafka pipelines" for a fleet of small sites: resume-driven architecture question.
- "Machine learning and LLM applications": the proof is LLM API calls, not machine learning.
- "Accessibility to WCAG 2.2 AA ... on every site": runs axe on one of the 14 sites to check.
- Community sites (SupportMeet, HelpBLESS, WUUUH) show a lot of activity for a solo founder with no payroll. Per the fleet notes these carry seeded sample members and keep-alive activity. If the engineer notices, the question becomes "is the activity real?" and the whole portfolio is doubted.

**Decision: walks into the panel primed to probe exaggeration**, with a list of five questions that each end in a smaller answer than the claim. Recommends "no hire" unless the answers are crisp and candid.

### 6. Background and reference check analyst

Compares resume, LinkedIn and public records:
- **CloudVerg founded 2014**: Wyoming SOS shows CloudVerg LLC filed 2026-06-02 (owner's own records); cloudverg.com domain created 2025-01-27; predecessor entity RAMNK Corp per owner notes. No public trace of a 2014 CloudVerg. Flag: "unable to verify; dates conflict with public record".
- **Google**: end date Jun 2023 versus a January 2023 layoff. The Work Number or Google HR will return an official separation date and an official job title. "Senior Engineering Leader (L7)" is not a Google job title (L7 titles are things like Senior Engineering Manager or Senior Staff Software Engineer). Any mismatch is a discrepancy.
- **GE Digital** Jan 2019 to Dec 2022, Google starts Dec 2022: month overlap.
- **Agennix AG 2003 to 2014, "publicly traded"**: Agennix AG came into being in November 2009, when Frankfurt-listed GPC Biotech AG combined with privately held Agennix Inc. of Houston; Agennix AG went into liquidation in 2013. So "Agennix AG" did not exist for 2003 to 2009, the company was not publicly traded for most of the claimed tenure, and the end date is after the liquidation. LinkedIn calls it "Agennix AG Life Sciences", which is not a legal name. Verification is hard for a liquidated company.
- **Education**: "SPPU University" (SPPU already contains "University"; the institution was University of Pune until 2014). LinkedIn education says "Department of Technology". Degree verification will come back under the official degree and university name.
- **Patent**: "application in preparation" on the resume, "BEING filed" in the LinkedIn Patents section. USPTO search finds nothing. An unfiled application is not a credential.
- **Name**: the background authorization must use the legal name on Google, GE and university records. If those differ from "Mark DeLeap King", list the other name on the authorization form (not publicly).

**Outcome**: several "unable to verify" and two "discrepancy" items (Google end date, Agennix description). At senior level this can stall or kill an offer even after strong interviews.

### 7. Hiring manager for a technical program manager or product role

Opens the resume: headline "Engineering leader for platform, reliability, security and AI". Opens LinkedIn: "What I am looking for: a full-time engineering leadership role (Director, Senior Director, VP or Head of) in platform, infrastructure and SRE, security and privacy engineering, or AI engineering." Program and product are not mentioned. The site's "What I am looking for" does list program and product leadership, so the public story is split between LinkedIn and the site. Evidence for program management: certificates (Stanford, IPMA), cloud migration sequencing at GE. Evidence for product management: no product title ever; the Range "Product" card claims "Pricing, onboarding and conversion work on each", which invites a conversion question with no good number behind it.

**Decision: reject or maybe.** "He wants an engineering VP job; this application is a fallback, and he will leave when one comes." The research file (content/research-2026-11.md, actions 1 and 2) already warns that ATS tools show every application from one person together.

### 8. AI screening agent or AI search summarising "Who is Mark DeLeap King?"

Likely output from llms.txt and JSON-LD:

> "Mark DeLeap King is a US-based engineering leader focused on platform, reliability, security and AI. He is the Founder and Principal Engineer of CloudVerg, a software company he founded in 2014, where he builds and runs more than a dozen live products using AI agents as his engineering team. He was previously Senior Director of Engineering at GE Digital and a Senior Engineering Leader (L7) at Google. He holds a master's degree from SPPU University and is the author of Perceptions & Realities (2025). He is comfortable leading a team of five or a global organization."

What it gets wrong or misses:
- Classifies him by JSON-LD `jobTitle` "Founder and Principal Engineer": an individual-contributor founder, not an executive candidate.
- `alternateName: "Mark King"` explicitly invites merging him with the many other Mark Kings (musician, golf executive, Xerox executive, an obituary) that dominate search for that name.
- Repeats "team of five" as a scope signal, which anchors him small.
- llms.txt has no dates and no Agennix, Sceptre or education, so an agent cannot compute years of experience or leadership tenure.
- JSON-LD `alumniOf` lists only "SPPU University"; GE Digital and Google are not entities anywhere in the markup.
- An agent that also reads cloudverg.com will report "CloudVerg employs engineers and is hiring", contradicting "no payroll".
- The exact name has no index footprint yet (web search returned zero matches for him today), so AI search engines have nothing third-party to cross-check against.

---

## A. The 10 most damaging problems, ranked

### 1. CloudVerg's public face contradicts the resume (founding date and "no payroll")
**Where.** Resume, site and LinkedIn: "CloudVerg, the company I founded in 2014", "I run it without a payroll." cloudverg.com (linked from all three): "One accountable team", "Our engineers implement, test and document", "Staff augmentation: Senior engineers in your team", "Careers: The teams we hire for", "We hire engineers, architects, AI specialists and customer-facing consultants across the United States", "Ten sites our team builds and runs". Public records: Wyoming LLC filed 2026-06-02; cloudverg.com domain created 2025-01-27.
**Why it hurts.** The two personas who decide whether the offer survives (sceptical panelist, background check) both find this within minutes. It reads as either the resume or the company site being untrue. One proven exaggeration discounts every other claim.
**Fix (job-search materials).**
- 2014 to 2018 entry, resume and site: `Founder and Principal Consultant, CloudVerg (independent consulting practice) · 2014 to 2018` with bullet `Architecture, delivery leadership and program recovery for enterprise clients, until joining GE Digital in January 2019.` **[OWNER: the legal form of the 2014 to 2018 practice (sole proprietorship, RAMNK Corp. or other) so it can be named if a checker asks, and whether it traded under the CloudVerg name then.]**
- Current entry: `Founder, CloudVerg LLC · Jul 2023 to present` (month matches LinkedIn).
- **Fix (cloudverg.com, owner decision because it is a sales site):** while job searching, the founder must not be shown at the head of a company that advertises staff and careers. Replace the about-page team copy with, for example: `Cloudverg is a founder-led software company. Mark DeLeap King designs, builds and runs the products, with AI agents doing the engineering legwork.` Remove or park the Careers page and the "Staff augmentation" offer, or stop linking cloudverg.com from the resume, site and LinkedIn. If the owner keeps cloudverg.com as is, then the resume must drop "I run it without a payroll", and the panel answer must be ready.

### 2. Google: end date, title and bullets do not survive arithmetic or verification
**Where.** All three documents: `Senior Engineering Leader (L7), Engineering Productivity for Privacy, Safety and Security, Google · Dec 2022 to Jun 2023` and `Role ended in Google's January 2023 company-wide layoff of about 12,000 people.`
**Why it hurts.** Readers compute a six-week active tenure and then distrust the three "Led / Worked across / Pushed" bullets. The background check returns an official title and separation date; neither will match as written.
**Fix.**
```
[OWNER: official Google job title from the offer letter], Engineering Productivity for Privacy, Safety and Security (Level 7), Google
Dec 2022 to [OWNER: separation month from the separation letter] 2023 | Mountain View, CA
- Joined to lead engineering productivity for privacy, safety and security teams: tooling standards, build health and release discipline for code that handles sensitive user data.
- Position eliminated in Google's January 2023 layoff of about 12,000 people; employment ended [OWNER: month] 2023.
```
Drop the "launch readiness" and "compliance evidence" bullets unless the owner confirms they were delivered before the layoff notice. If they were, say so plainly: `Before the layoff, [what was delivered].`

### 3. Resume page 1 hides the leadership record
**Where.** PDF page 1 = summary, seven CloudVerg bullets, Google; then about a quarter page of blank space; GE Digital starts on page 2.
**Why it hurts.** The 7-second scan (name, current title, prior title, dates) lands on a solo founder and a 7-month role. The only evidence of running an engineering organization is off the first page. Every leadership-role persona needs GE first.
**Fix.** Compress CloudVerg to four bullets (all wording from profile.md) and keep GE Digital on page 1:
```
- Design, build and operate a portfolio of live products, including OneLifeVibe (single sign-on and an MCP gateway for AI assistants), PersonalAgent (an AI agent in a sandboxed browser that a person can watch and take over) and ERPSav (multi-tenant cost recovery software).
- Run engineering as an AI-native team: a planning model writes briefs and reviews the work of cheaper worker models; every change is tested, shipped in small batches and verified in production.
- Operate the platform and carry the pager: Linux VMs on a WireGuard mesh, PostgreSQL, Redis, Kafka, Cloudflare, uptime monitors and a public status page, guarded deploys with one-command rollback. One AI gateway with a ceiling per product cut AI spend by more than 70 percent with no feature switched off.
- Security and money paths: OpenID Connect and OAuth 2.0, passkeys, tenant isolation tests on every deploy, zero-trust admin access; Stripe and PayPal with every amount computed by tested deterministic rules.
```
Then give GE outcomes, which only the owner can supply (percentages and durations are allowed under the rules): **[OWNER: one result each for the migration (for example share of applications moved, outage minutes avoided), the SRE function (availability, incident or MTTR change, deploy frequency), the budget work (percent of run cost retired), and people (managers or principals promoted, successors named), plus the reporting line, for example "reported to the CTO of GE Digital".]** Add `page-break-inside: avoid` per role so a role never splits, and remove the trailing white space.

### 4. No email or phone anywhere
**Where.** Site, resume PDF, llms.txt, JSON-LD. Contact page offers a LinkedIn message or the CloudVerg business contact form. README confirms `CONTACT_EMAIL` is empty on purpose.
**Why it hurts.** A PDF forwarded by a recruiter, search firm or hiring manager has no way back to him except LinkedIn. Coordinators schedule by email and phone. Sending recruiters to a company sales form looks odd and lands in a sales inbox.
**Fix.** Set `CONTACT_EMAIL` in build.mjs and add phone in `resume()` in src/pages.mjs. PDF header line: `United States · [OWNER: personal job-search email] · [OWNER: mobile number] · markdeleapking.com · linkedin.com/in/markdeleap`. Contact page first card: `Email` / `[address]` / `Reply within one business day.` Do not use the CloudVerg (800) number for this.

### 5. Present-tense leadership, a team-size number, and an overclaiming Range intro
**Where.**
- Hero, resume summary, LinkedIn, llms.txt: `I lead engineering organizations, and I still build.` He leads no organization today.
- Home, about, llms.txt: `I am comfortable leading a team of five or a global organization, and I stay hands-on in both.` "Five" is a team size (owner rule) and anchors him small for every AI summary.
- Range: `Most leaders pick one of these. I have run all of them, at a global company and again with my own hands.` over 14 disciplines that include growth marketing and writing.
**Why it hurts.** Each is the kind of line a sceptic quotes back. The Range intro triggers "jack of all trades" for a Director or Senior Director screen, and "Growth and marketing engineering" pulls against the owner's own "never marketing" rule.
**Fix.**
- `I have led engineering organizations, and I still build.`
- `I am comfortable leading a small founding team or a global organization, and I stay hands-on in both.`
- Range intro: `The disciplines I have led or built, and where to see the proof.`
- Rename the card `Machine learning and LLM applications` to `LLM applications`.
- Remove the `Growth and marketing engineering` card from Range (owner decision, since range.md lists it; removal adds nothing new).

### 6. Agennix AG description does not match the public record
**Where.** Resume and site: `Senior Vice President, Technology, Agennix AG · 2003 to 2014` and `Headed technology and enterprise systems for a publicly traded biopharmaceutical company`. LinkedIn: `Senior Vice President (SVP), Agennix AG Life Sciences, Jan 2003 to Jan 2014`, no description. Range: `Agennix AG, a listed life sciences company`.
**Why it hurts.** Public reporting: Agennix AG was formed in November 2009 when GPC Biotech AG (listed) combined with privately held Agennix Incorporated (Houston), and Agennix AG went into liquidation in 2013. An eleven-year "Agennix AG, publicly traded" claim fails a basic check, and the analyst marks it as a discrepancy.
**Fix.**
```
Senior Vice President, Technology, Agennix (Agennix Incorporated; Agennix AG from its 2009 combination with Frankfurt-listed GPC Biotech)
2003 to [OWNER: end month and year]
- Headed technology and enterprise systems for a clinical-stage biopharmaceutical company, publicly listed from 2009: research, clinical and corporate platforms in a validated, audited environment.
- Built IT governance, architecture review and vendor management from an early stage.
```
**[OWNER: which entity employed him and where; whether he stayed through the 2013 wind-down (if so, add "through the company's wind-down"); a verifier for a liquidated company, such as a former executive willing to be a reference or W-2 records.]** Fix the LinkedIn company name to match and add the two bullets there.

### 7. Education and credentials wording invites a failed verification
**Where.** `Master's degree in Computer Management, SPPU University` (resume, about, JSON-LD); LinkedIn education `Department of Technology`; `Patent application in preparation: ...` (resume, about) and LinkedIn Patents `BEING filed`; `Six Sigma (Caterpillar)` with no level.
**Why it hurts.** "SPPU University" repeats "University"; the institution was University of Pune before 2014, so the degree certificate will not say SPPU. LinkedIn shows a different education entirely. An unfiled patent listed under a Patents section reads as padding to every technical reader.
**Fix.**
- `Master of Computer Management (MCM), University of Pune (now Savitribai Phule Pune University)` **[OWNER: exact degree name as printed on the certificate, and the university name at graduation.]** Same text on LinkedIn; JSON-LD `alumniOf` name `Savitribai Phule Pune University`.
- Remove the patent line from resume, site and LinkedIn until it is filed. After filing: `Patent pending: Dynamic Agentic AI Resource Orchestration System for Multi-Tenant Architectures (US application [number], filed [month year])`.
- `Six Sigma [OWNER: Green or Black] Belt (Caterpillar)`.

### 8. The gallery dilutes the platform story and exposes the weakest sites
**Where.** Home "Open them. They are live." with 14 tiles, including WUUUH ("community for people who lost their income"), StoryChoose, SupportMeet, Introworth ("Paid messages for your attention"), TaskFamily; five tiles are monogram placeholders, not screenshots. Subline `Real products with real checkouts, designed, built and run by me.` OneLifeVibe case study: `giving, family organising, job loss support, AI debate, stories, astrology and more`. The live AI Senatus site is branded "Aisenatus" and calls them "Simulated Senators".
**Why it hurts.** A platform or SRE hiring manager sees consumer side projects, not platform depth. "Real checkouts" invites "how many paying customers?" Astrology was explicitly excluded in range.md but leaks through a case study. The community sites carry seeded activity, which a curious panelist may question; under the owner rule the seeds stay untouched, so the only safe move is not to send hiring readers there.
**Fix.**
- Cut the gallery to the products that prove the target roles: OneLifeVibe, PersonalAgent, ERPSav, Verg console, SuddenGone, Aisenatus, Coprsetr. Drop WUUUH, TaskFamily, StoryChoose, SupportMeet, Introworth and the CloudVerg tile (owner decision; range.md would need the same edit).
- Subline: `Designed, built and run by me. Each opens the live site.`
- OneLifeVibe problem paragraph: `I run a family of independent products: giving, family organising, job loss support, AI debate, stories and more.`
- Use the live brand: `Aisenatus` in the tile, the case-study title and the Range proof.
- Replace the remaining placeholder tile (Verg) with a real screenshot of the console sign-in or product page.

### 9. Case-study lines a staff engineer will use against him
**Where and fix.**
- Running the fleet: `When a machine is busy, background jobs skip their run and report success instead of paging me.` Replace with `When a machine is busy, background jobs record a skipped run rather than a failure, so a busy machine does not page me.` (Matches the source: "skips a run, without marking it failed".)
- OneLifeVibe: `JWT verification with WebCrypto only. RS256, PS256 and ES256 are verified inside the Worker with no third-party crypto library. There is more code to own, and nothing to track upstream.` Replace with `JWT verification on the platform's own WebCrypto. RS256, PS256 and ES256 are verified inside the Worker without a third-party library. The trade-off is more security-critical code to own, so [OWNER: the safeguards actually in place, for example an algorithm allow-list per key and published test vectors].` If no safeguards exist, delete the bullet.
- PersonalAgent and AI Senatus stacks: `DeepSeek models with tool calling`. For security, privacy and enterprise readers this is a red flag. **[OWNER: confirm current providers. Fleet notes from 2026-11-24 say Claude first with automatic DeepSeek fallback. If so: `Claude models through one gateway, with automatic fallback to a second provider`.]**
- AI-native engineering: `Inside the approvals I have given, they decide and execute instead of waiting on me.` Replace with `Inside written approvals, agents carry work through to a verified deploy; anything outside them waits for me.`
- OneLifeVibe: `This is a platform with customers: the sites.` Replace with `Its customers are the network's own sites, so I ran it like an internal platform team: a stable contract, a shared kit, tests that cross repositories and a revoke path that fails closed.`

### 10. Structured data and llms.txt steer AI summaries the wrong way
**Where.** JSON-LD Person: `"alternateName":"Mark King"`, `"jobTitle":"Founder and Principal Engineer"`, `"alumniOf":{"@type":"CollegeOrUniversity","name":"SPPU University"}`. llms.txt: heading `## Target roles`, the "team of five" line, no dates or employers beyond GE and Google.
**Why it hurts.** AI screeners and AI search summarise from these. "Mark King" is the name profile.md itself says is shared with thousands; declaring it invites merges with other people. The job title makes him an individual contributor. No dated history means no years-of-leadership answer.
**Fix.**
- Remove `alternateName`.
- `"jobTitle":"Founder, CloudVerg"`.
- `"alumniOf":[{"@type":"CollegeOrUniversity","name":"Savitribai Phule Pune University"},{"@type":"Organization","name":"GE Digital"},{"@type":"Organization","name":"Google"}]` (after the education fact is confirmed).
- llms.txt: rename `## Target roles` to `## Roles I am looking for`, apply the fix from item 5, and add:
```
## Experience
- Founder, CloudVerg LLC, Jul 2023 to present
- [Google title], Google, Dec 2022 to [month] 2023
- Senior Director, Engineering, GE Digital (now part of GE Vernova), Jan 2019 to Dec 2022
- Founder and Principal Consultant, CloudVerg (independent consulting practice), 2014 to 2018
- Senior Vice President, Technology, Agennix, 2003 to [year]
```

---

## B. Claims a sceptic can attack, with tighter honest wording

| Claim as published | Attack | Tighter wording |
|---|---|---|
| "I lead engineering organizations" | Leads none today | "I have led engineering organizations" |
| "Led a global engineering organization ... delivery centers in North America, Europe and Asia" | No scope at all | Add non-headcount scope: reporting line, product lines, regions, layers of management **[OWNER]** |
| "Built the SRE and platform engineering functions" | GE already had platform teams; "built" will be checked with references | "Founded the SRE and platform engineering function for [OWNER: org or product line], with shared CI/CD, observability and incident management" plus one outcome **[OWNER]** |
| "Managed one of the division's larger operating budgets" | Unmeasurable comparative | "Owned the operating budget for hosting, cloud and platform operations; retired overlapping services and tooling, cutting run cost by [OWNER] percent" |
| "Developed engineering managers and principal engineers through planned rotation and succession" | No result | "[OWNER: result, for example named a successor for every manager role]" |
| Google: "Led ... Worked across ... Pushed compliance evidence collection toward automation" | Six active weeks | See A2 |
| "MCP gateway listed in the official MCP registry" | Registry is self-service; entry published today | "an MCP gateway published to the official MCP registry" |
| "cut AI spend by more than 70 percent without switching a feature off" | 70 percent of what, over what period | Keep the percent, add the period: "in the first [OWNER] after launch". Prepare a one-line answer about the base. |
| "Accessibility to WCAG 2.2 AA ... on every site" | One axe run disproves "every" | "Accessibility checked against WCAG 2.2 AA on every site" (only if the checks really run on every site) |
| "Real products with real checkouts" | Implies paying customers | "Designed, built and run by me. Each opens the live site." |
| "Most leaders pick one of these. I have run all of them" | Overclaim over 14 disciplines | "The disciplines I have led or built, and where to see the proof." |
| "Machine learning and LLM applications" | No ML training or modelling shown | "LLM applications" (also drop the "Machine Learning" LinkedIn skill) |
| "Pricing, onboarding and conversion work on each" | Invites conversion numbers | "Pricing and onboarding on each" |
| "a test suite that fails any query not scoped to the signed-in workspace" | "any" is absolute; how is it enforced? | "a test suite that fails workspace queries missing the tenant filter" (confirm mechanism) |
| "VergMind. Monitoring that learns what normal looks like" | Hand-wave | Name the method **[OWNER: for example a rolling baseline per check]** |
| "Release that cannot be gamed" (SuddenGone) | Absolute security claim | "Release designed to resist abuse" |
| "The service never holds the whole key" with PBKDF2 from the member's password | Panelist asks how a password-derived key and a printed half-key fit together | Add one sentence on how the split key relates to the password-derived key **[OWNER]** |
| "This is a platform with customers: the sites." | Customers are his own sites | See A9 |
| "Ran it profitably for seven years" (Sceptre) | Unverifiable | Keep only if records exist; otherwise "Ran it for seven years" |
| "Author, Perceptions & Realities (2025)" | Topic unknown; book not found by web search; a.co link | Add a one-line subject and use the clean link https://www.amazon.com/dp/B0FP56FPQ4 **[OWNER: subject, and confirm the Amazon author name is Mark DeLeap King]** |
| "Kafka pipelines" | Over-engineering for small sites | Be ready to name the workload Kafka carries; if it is minor, drop Kafka from Range proof |

---

## C. Inconsistencies between site, resume PDF and LinkedIn

| # | Item | Site | Resume PDF | LinkedIn | Other public source |
|---|---|---|---|---|---|
| 1 | CloudVerg first stint dates | 2014 to 2019 | 2014 to 2019 | Apr 2014 to Dec 2018 | GE starts Jan 2019, so site and PDF overlap by year |
| 2 | CloudVerg current start | 2023 to present | 2023 to present | Jul 2023 to Present | Fine, but add the month to the PDF |
| 3 | CloudVerg founding | "founded in 2014" | same | "founded CloudVerg in 2014"; company page founded 2014 | Wyoming LLC filed 2026-06-02; cloudverg.com domain created 2025-01-27 |
| 4 | CloudVerg staffing | "without a payroll" (about) | "working with AI agents as the engineering team" | "I run it without a payroll" | cloudverg.com: "Our engineers", "Careers", "We hire engineers", "Staff augmentation" |
| 5 | CloudVerg spelling | CloudVerg | CloudVerg | CloudVerg | cloudverg.com and console: "Cloudverg", "Cloudverg LLC" |
| 6 | Product count | "12+ live products", "more than a dozen", 14 tiles (one is CloudVerg itself) | "more than a dozen" | "12+" | cloudverg.com "Ten sites our team builds and runs" and a guide titled "how we run 12 production sites"; MCP registry "15 sites" |
| 7 | Google dates vs layoff | Dec 2022 to Jun 2023 + Jan 2023 layoff | same | same | Internal contradiction in all three |
| 8 | Google title | "Senior Engineering Leader (L7)" | same | same | Not a Google job title; HR record will differ |
| 9 | GE end vs Google start | Dec 2022 / Dec 2022 | same | same | Month overlap; profile.md promises "no overlaps" |
| 10 | Agennix company name and title | "Senior Vice President, Technology, Agennix AG"; "listed" | same; "publicly traded" | "Senior Vice President (SVP), Agennix AG Life Sciences", no description | Agennix AG formed Nov 2009, listed via GPC Biotech; liquidation 2013 |
| 11 | Agennix end vs CloudVerg start | 2014 / 2014 | same | Jan 2014 / Apr 2014 | Fine; liquidation in 2013 is the issue |
| 12 | Sceptre | "Founder and Principal, Sceptre Pvt. Ltd., Mumbai", "Earlier", "seven years" | same | "Owner/Self-Owned, Sceptre Pvt. Ltd", Jan 1996 to Jan 2003, no description | Title differs; Jan 2003 overlaps Agennix Jan 2003 |
| 13 | Education | "Master's degree in Computer Management, SPPU University" | same | One entry: "Department of Technology" | University of Pune until 2014 |
| 14 | Patent | "Patent application in preparation" (about) | same | Patents section, "BEING filed" | No filing found |
| 15 | Certificates | Stanford, IPMA, Six Sigma | same | Not recorded in linkedin.md | Check LinkedIn Licenses section matches |
| 16 | Location | "United States", "Open to roles anywhere in the United States" (since 20:08) | "United States, open to relocation" plus the same summary line (duplicated) | Location "United States"; About still says "Bay Area, remote, or relocation for the right team" | research-2026-11.md recommends Bay Area; profile.md now forbids naming a metro |
| 17 | Roles sought | Engineering, AI, program and product, technology leadership incl. IT | No target line | "engineering leadership role (Director, Senior Director, VP or Head of)", engineering only | profile.md says no level titles |
| 18 | "Leadership at" bullet | "Leadership at any size" | n/a | "Leadership at any size" | profile.md says "Leadership at scale" |
| 19 | Skills | Range claims machine learning and growth marketing | No AWS, Kubernetes, ML | Skills include Machine Learning, AWS, ITIL, Servant Leadership | profile.md bans "AWS, Kubernetes" for CloudVerg only; if AWS was used at GE, say so on the resume |
| 20 | AI Senatus brand | "AI Senatus", "AI senators" | n/a | n/a | Live site: "Aisenatus", "Simulated Senators" |
| 21 | Book | "Perceptions & Realities (2025)" | same | not mentioned | Not found by web search; author name on Amazon unverified |
| 22 | Name | "Mark DeLeap King" | same | "Mark DeLeap King"; article URLs contain "mark-king" | JSON-LD declares alternateName "Mark King" against profile.md's own rule |

---

## D. Broken, slow, inaccessible or sloppy

**Works well (verified).** Every page returns 200; a missing page returns a real 404 with noindex; HTTP and www redirect to https apex; HSTS, a strict CSP with `script-src 'none'`, X-Frame-Options, nosniff and Referrer-Policy are set; gzip on; HTML is small (home 31 KB) with no JavaScript; no console errors or failed requests at 375 or 1280; no horizontal scroll at 375; every image has alt text; focus ring is a visible 3 px outline in both themes; reduced motion turns animations off; placeholder tiles and SVG diagrams are correctly marked aria-hidden or role="img" with title and desc. Light theme renders cleanly (checked by screenshot at 375 and 1280).

**Defects.**
1. **Resume PDF**: GE Digital starts on page 2 after roughly a quarter page of blank space on page 1; no email or phone; Sceptre dated "Earlier", which ATS parsers cannot read; "United States, open to relocation" in the header duplicates the summary's location line.
2. **Home page length**: 17,250 px tall at 375 px. Experience starts at 14,344 px (83 percent down) on mobile and 6,812 of 8,625 px on desktop. Most readers never reach the employment history. Move a compact Experience strip directly under the hero.
3. **Inconsistent section numbering**: home numbers 01 to 07 but "How I work" and "Writing" are unnumbered; /range/ shows "03 Range" as if it were still on the home page.
4. **Heading skips**: /range/ and /work/ go from H1 straight to H3.
5. **404 page** carries `<link rel="canonical" href="https://markdeleapking.com/">`. Drop the canonical on the 404.
6. **Placeholder tiles**: Verg console, TaskFamily, StoryChoose, SupportMeet, Introworth show monograms instead of screenshots; reads unfinished.
7. **Open Graph**: every case study uses og/generic.png, so a case-study link shared on LinkedIn shows the same generic card.
8. **Mobile nav** wraps to two rows at 375 px ("Contact" alone on the second row), pushing the hero down by about 45 px.
9. **Animated underline** (`.rule`, 6 s infinite shimmer) on every page header for users without a reduced-motion preference; WCAG 2.2.2 asks that motion lasting over 5 seconds can be paused. Make it run once.
10. **Book link** is an a.co share link that redirects with tracking parameters; use https://www.amazon.com/dp/B0FP56FPQ4.
11. **Brand mismatches** with the live products: "AI Senatus" vs "Aisenatus", "CloudVerg" vs "Cloudverg".
12. **Small standalone links**: "All case studies" (127x20), "Full resume" (94x20), "Other ways to reach me" (180x20) are under 24 px tall; they likely pass WCAG 2.5.8 on spacing, but padding them to 24 px removes the doubt.
13. **Dark theme section numbers** ("02" etc.) have about 1.07:1 contrast; they are decorative and aria-hidden, so this is cosmetic.
14. **TTFB** about 0.5 s per page from this location, with `Cache-Control: max-age=300` on a static site; fine for now, could be lower with a CDN in front.
15. **Hero photo** looks heavily smoothed at full size; a natural, recent photo identical to LinkedIn reads more trustworthy to a first-time visitor.
16. **Not yet indexed**: a web search for the exact name returns nothing about him. Submit the sitemap in Google Search Console and Bing Webmaster.

---

## E. What each persona wanted and did not find

| Persona | Missing | Source |
|---|---|---|
| 1 Recruiter | Email and phone on the resume; cloud and Kubernetes experience (AWS, Azure, GCP, Kubernetes at GE if used); org scope; metro (owner rule says none, so applications must carry the job's location in the form) | **owner must supply** email, phone, cloud and Kubernetes facts |
| 2 VP Eng (SRE) | GE outcomes: SLOs, availability, incident and MTTR trends, deploy frequency, migration count or share; on-call model; reporting line; scope in layers and regions | **owner must supply** |
| 2 and 4 | Recommendations: LinkedIn has none | **owner must request** two or three from GE Digital managers, peers or reports |
| 3 AI founder | Why he wants to join a company after founding; evidence of hiring and growing engineers; any product traction he is willing to state without counts (for example "paying customers on ERPSav" only if true) | **owner must supply** |
| 4 Search researcher | Budget ownership, business size supported, board or executive exposure, any PE, M&A or carve-out work, title progression at GE | **owner must supply** |
| 5 Staff engineer | Public code: GitHub returns 404 (appeal open); one or two technical artifacts that can be read (a design doc, an open-source module, a talk) | **owner must supply** after the GitHub flag lifts |
| 6 Background check | Official Google title and separation date; Agennix employing entity, location and end date; degree name and university as printed; legal name if different; status of the patent | **owner must supply** |
| 7 TPM/product HM | A variant resume headline and summary for program and product roles; program outcomes (dates hit, programs recovered) from the 2014 to 2018 consulting or GE | **owner must supply** outcomes; variant resume can be built from existing text |
| 8 AI agent | Dated experience in llms.txt and JSON-LD; employer entities; book subject | Fixable from profile.md except the book subject (**owner must supply**) |
| All | Talks, podcasts, conference appearances, press | None in source; **owner must supply** if any exist |

---

## F. Verdict

Yes, this presence will likely get more interviews than before, but mostly for one band of roles: Head of AI Engineering, VP Engineering or Director of AI Platform or Developer Productivity at venture-backed AI startups and founder-led growth companies, where hands-on agent engineering plus a past Senior Director title is exactly the pitch. It will do little for enterprise Senior Director SRE roles or PE-backed CTO searches, because the leadership record has no scope or outcomes and the most recent people-leadership seat ended in 2022. It also carries real offer risk: the Google date line, the 2014 founding claim against a 2025 domain and a 2026 LLC, cloudverg.com advertising engineers and careers while the resume says "no payroll", and the Agennix "publicly traded since 2003" description will each fail a background check or a sceptical panelist. The single change that matters most for interview volume is rebuilding resume page 1 (and the top of the home page) around the GE Digital leadership record with owner-supplied scope and outcomes, CloudVerg compressed to four bullets, and an email and phone in the header. The fact reconciliation in A1, A2, A6 and A7 must ship alongside it. It wins no interviews on its own, but it is what keeps an offer from dying at the checking stage.
