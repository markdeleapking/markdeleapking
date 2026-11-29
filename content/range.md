# Range: every discipline, with proof

Source of truth for the "Range" section and /range/ page. Each row: discipline, one line of what I do, proof (things that are live or were shipped).
Rules: same as profile.md. No headcounts, no member/user counts, no dollar figures, no em dashes, nothing internal. Do not add rows or proofs unless the owner directs it (2026-11-26: owner asked to highlight board, advisory, seniority and capital, so the executive row was added from facts in profile.md).

Intro line: "The disciplines I have led or built, and where to see the proof."

| Discipline | What I do | Proof |
|---|---|---|
| Executive leadership, board and advisory | Sit on the senior leadership team and put strategy, risk and investment cases plainly to executives, boards and auditors. | Senior Vice President, Technology on the senior leadership team of Agennix AG, publicly listed from 2009, with technology budgets, risk and compliance held to board, auditor and regulator scrutiny. Senior Director at GE Digital. Founded two companies, Sceptre (profitable for seven years) and CloudVerg (self-funded, first an advisory practice for enterprise leaders). |
| Engineering leadership | Build and lead engineering organizations, set standards, grow managers and principal engineers. | Global engineering organization at GE Digital across three continents. Engineering productivity at Google. Founder of CloudVerg. |
| AI and agents | Ship AI products that hold up, and run AI agents as an engineering team. | PersonalAgent (agent with its own sandboxed browser). MCP gateway in the official MCP registry. Planner and worker agent process behind every CloudVerg release. /work/ai-native-engineering/ |
| Applied machine learning and LLM applications | Apply models where they earn their place: tool calling, retrieval, on-device models, content safety, voice. | Aisenatus (simulated senators debate with live sources). StoryChoose (stories read aloud with a voice per character). On-device AI writing help on HelpBLESS. Content safety across member sites. |
| Site reliability and platform | Design the platform, carry the pager, keep deploys uneventful. | SRE and platform functions built at GE Digital. WireGuard mesh, monitors, status page, guarded deploys with one-command rollback at CloudVerg. /work/running-the-fleet/ |
| Infrastructure and cloud | Move workloads to the cloud and run them well. | Migration of legacy industrial applications to centrally operated cloud platform services at GE Digital. Linux servers, WireGuard mesh, Cloudflare edge, PostgreSQL, Redis and Kafka at CloudVerg. /work/running-the-fleet/ |
| Architecture and design | Design systems that stay simple as they grow, and interfaces people can use. | Architecture review and IT governance at Agennix AG. Multi-tenant SaaS, identity and event architecture across CloudVerg products. Every product interface designed to WCAG 2.2 AA, phone first. /work/onelifevibe-platform/ |
| Distributed systems | Event-driven services, queues, country-scoped data, signed events between apps. | Kafka pipelines, PostgreSQL and Redis, a signed event fabric across the OneLifeVibe network, Cloudflare Workers at the edge. /work/onelifevibe-platform/ |
| Security and privacy | Identity, zero trust, tenant isolation, compliance readiness. | Privacy, safety and security engineering productivity at Google. OIDC single sign-on, passkeys, two-step sign-in, zero-trust admin access. Coprsetr, a free map through SOC 2, ISO 27001 and GDPR. SuddenGone, browser-side encryption with a split key. |
| Product | Find the problem, price it, ship it, measure it. | A dozen products taken from idea to live checkout, including ERPSav, the Verg console, HelpBLESS, Introworth and others. Pricing, onboarding and conversion work on each. /work/ |
| Customer and client management | Earn the account, keep the commitment, handle the escalation. | Enterprise client engagements as founder and principal consultant at CloudVerg and Sceptre. Strategic customer commitments and escalations with product and commercial teams at GE Digital. A support desk across CloudVerg products. |
| Program and delivery | Run cross-team programs to a date, with governance that auditors accept. | Cloud migration programs at GE Digital sequenced around plant outage windows. Stanford Advanced Project Management, IPMA. Fleet-wide rollouts across every CloudVerg product (sign-on, payments, accessibility, mail deliverability). |
| IT and enterprise systems | Run the systems a company runs on. | Headed technology and enterprise systems at Agennix, a clinical-stage biopharmaceutical company, in a validated environment. Identity, mail, DNS and zero-trust access for CloudVerg today. |
| Operations and process | Turn tribal knowledge into written, repeatable process. | Six Sigma. Delivery governance and change control at GE Digital. Incident playbooks, deploy locks and a support desk at CloudVerg. |
| Marketing and growth | Build the machinery that brings people in: positioning, search, content, paid campaigns, lifecycle email, attribution. | Positioning and launch for every CloudVerg product. Programmatic SEO content engine, AI search readiness (llms.txt, structured data), paid search campaigns, a twice-weekly newsletter, first-touch attribution. |
| Mobile and web apps | Mobile-first products that install like apps. | PersonalAgent as an installable PWA. Browser extensions. Every product tested on phones first, to WCAG 2.2 AA. |
| Budget, capital and FinOps | Own the budget, capital allocation, the vendors and the unit economics. | One of the division's larger operating budgets at GE Digital across hosting, cloud and platform operations. Vendor management at Agennix AG. Pricing models, Stripe Billing and PayPal with money computed by deterministic rules. AI gateway with hard ceilings that cut AI spend by more than 70 percent. |
| Content and communication | Explain hard things plainly to executives, customers and engineers, in writing and on screen. | Author of "Perceptions & Realities" (2025). Articles on SOC 2, managed services and cost recovery. Guides, product copy and explainer films for CloudVerg products. |

## Live products for the gallery
Format: `- Name, url, one line :: bullet | bullet | bullet (image source)`. Three tiers, shown in this order on the home page. Facts for the Verg products come only from the public product pages on cloudverg.com (cloudverg-web/src/pages/product-data.mjs and products.mjs).

### tier 1: CloudVerg and the Verg platform
- CloudVerg, https://cloudverg.com, Custom software, cloud, security and AI for businesses. Founder-led since 2014. (fresh screenshot of cloudverg.com, prices hidden)
- VergMesh, https://cloudverg.com/products/vergmesh/, One private WireGuard network across your clouds, offices and laptops. One command per server, and the keys are made on each machine. :: One command per machine, or a join link and QR code for phones and PCs | Full mesh or hub and spoke, with routes a person approves | Live topology and path health (fresh screenshot of the product page, example addresses and prices hidden)
- VergShield, https://cloudverg.com/products/vergshield/, Write once who may reach what. It is tested, turned into firewall rules on every server, tried in watch mode first, and easy to undo. :: One readable policy, with a simulator and policy tests | Watch mode first, then enforce | Temporary access that ends itself, and a way back (fresh screenshot of the product page)
- VergMind, https://cloudverg.com/products/vergmind/, Websites, ports, certificates, cron jobs and private services, with incidents that show what changed just before. :: Websites, ports, certificates and DNS, plus check-ins for scheduled jobs | Private checks from inside your network | Objectives, maintenance windows and a public status page (fresh screenshot of the product page)
- VergVitals, https://cloudverg.com/products/vergvitals/, Disk, memory, load and failed services of every server, read by the agent you already run, with a warning days before a disk fills. :: A disk forecast in plain words | Failed services, waiting security updates and restarts in one list | Prometheus and Grafana export (fresh screenshot of the product page)
- VergRail, https://cloudverg.com/products/vergrail/, Measured speed between two servers, a transfer plan with its time and egress cost, and a traffic meter for every link. :: Measured throughput, round trip, loss and path size | A transfer plan sized for the lane | Scheduled measurements that open an incident when a path slows (fresh screenshot of the product page)
- VergForge, https://cloudverg.com/products/vergforge/, OpenTofu for six clouds, or a recipe for any Linux server, whose gateway joins your network the first time it boots. :: Six clouds and any Linux server | Address ranges planned so networks never clash | Guardrails on clouds, regions and tags (fresh screenshot of the product page)
- VergProof, https://cloudverg.com/products/vergproof/, Controls read from what you really run, mapped to SOC 2, ISO 27001, PCI DSS, HIPAA and the CIS Controls, with an evidence pack an auditor can check. :: Controls read from live state | Questionnaire answers written from the same facts | Access reviews and a checkable evidence pack (fresh screenshot of the product page)
Under the tier: all of it runs in one console (https://console.cloudverg.com), and the Verg case study is /work/verg-console/.

### tier 2: Business software
- Coprsetr, https://coprsetr.com, A free map through compliance, privacy, security and trust. :: Roadmaps for SOC 2, ISO 27001, GDPR and more: who does what, which decisions come first, and where the official rule lives | Templates and worked examples for every deliverable, free to read with no account (fresh screenshot)
- ERPSav, https://erpsav.com, Cost recovery ERP: finds money a business already overpaid. :: Recovery modules for supplier payments, lease charges, utilities and telecom, card fees, warranty claims, late payment interest and VAT reclaim | Every figure comes from tested rules, never from a model, and every finding becomes a case with a letter ready to send (github-showcase/erpsav-case-study/screenshots)

### tier 3: Community platforms
- OneLifeVibe, https://onelifevibe.com, One account across a network of independent sites, with an MCP gateway for AI assistants. (github-showcase/onelifevibe-platform/screenshots)
- PersonalAgent, https://personalagent.onelifevibe.com, An AI agent with its own sandboxed browser. (github-showcase/personalagent-case-study/screenshots)
- HelpBLESS, https://helpbless.com, Mutual aid for anyone, anywhere. (github-showcase/helpbless-case-study/screenshots)
- WUUUH, https://wuuuh.com, Tools and community for people who lost their income. (fresh screenshot, prices hidden)
- SupportMeet, https://supportmeet.com, Support for whatever you are going through. (designed tile)
- Aisenatus, https://aisenatus.com, A public chamber where simulated senators debate real measures and vote on the record. (fresh screenshot)
- TaskFamily, https://taskfamily.com, Chores, rewards and AI helpers for families. (designed tile)
- StoryChoose, https://storychoose.com, Personalised bedtime stories with a voice for every character. (designed tile)
- SuddenGone, https://suddengone.com, A sealed family hand-off, encrypted in the browser. (github-showcase/suddengone-case-study/screenshots)
- Introworth, https://introworth.com, Paid messages for your attention. (designed tile)
Do not include: 6on7 (dating), AstroDIOS (astrology), Soclasica (store). They do not help a hiring manager.
Fresh screenshots: one page each, public home page only, signed out, one browser page at a time, hide cookie or promo bars, never capture a real member's post or name.
