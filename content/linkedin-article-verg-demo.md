# LinkedIn article: Cloudverg Console demo (draft 2026-11-26)

Author: Mark DeLeap King (linkedin.com/in/markdeleap). Cover image: promo-video/explainer/out/vergdemo-thumb.jpg.
Rules: author name Mark King (owner 2026-11-26); no em dashes, no city, no headcount, no dollar figures, human voice. Links filled in after upload.

## Title
I filmed a full demo of Cloudverg Console inside the workspace that runs my own company

## Body
Most companies I have worked with run their network with five tools that never talk to each other. A VPN. Firewall rules written by hand. An uptime checker. A server dashboard. And a spreadsheet that someone updates the week before the audit.

Each tool knows a slice. None of them can tell you that an outage started four minutes after a firewall rule changed. None of them can show an auditor the access you really run, rather than the access someone wrote down.

That gap is why I built Cloudverg Console, and this week I recorded a full demo of it. Not in a staged account: in the workspace that runs CloudVerg itself, with servers in Germany, France and Finland, my own Mac, and every website we operate.

Watch it here: https://youtu.be/_-X0x16xgEg

Here is what you will see, product by product.

**VergMesh, the private network.** Servers, laptops and phones join one WireGuard network. Every node makes its own keys on the machine, so the console only ever holds public keys and cannot read traffic. A server joins with one command; a phone joins with a link and a QR code. Each node gets a setup checklist that says exactly what is left to do. When two machines cannot connect directly, the mesh routes them through a hub and writes down why.

**VergShield, who may reach what.** One short policy in words a person can read, with tests underneath: statements that must stay true, like "the worker never gets a shell on the mail server". If an edit breaks a test, publishing is refused. The policy compiles into nftables on every node, starts in watch mode, then enforces. There is a simulator, rules suggested from dropped traffic, temporary access that closes itself, a daily exposure scan from the internet, one click rollback and a zero trust posture score against the CISA maturity model.

**VergMind, monitoring that explains.** Websites, APIs, ports, certificates, DNS and check-ins from backups, from outside and from inside the private network. Every node measures every other node every thirty seconds. When something breaks, the incident lists what changed in the thirty minutes before it. In my experience that one list saves more time in an outage than any dashboard.

**VergVitals, server health with nothing extra to install.** Disk, memory, load, failed services, pending updates and restarts, worst first, with a forecast. In the film it warns that my own Mac's disk will be full in about five days. It is right: that is the machine this film was rendered on.

**VergRail, big data on a measured path.** For training data headed to GPUs or database copies between regions: real throughput, round trip, loss, the packet size that fits, and what the move will cost in egress before you start.

**VergForge, cloud networks as code.** Readable OpenTofu for a new network, firewall, gateway and routes, in an address range that collides with nothing you already run. The gateway joins the mesh on first boot. Six clouds, plus any Linux server.

**VergProof, audit evidence from what you really run.** Twenty seven controls checked against live facts and mapped to SOC 2, ISO 27001, PCI DSS, HIPAA, CIS, NIST CSF 2.0 and the CISA performance goals. It is honest: my own workspace has not signed its first access review yet, so it says "not met" and shows how to fix it. Questionnaire answers, signed access reviews, an evidence pack with a hash of every file, and read-only auditor links.

The part I care about most is that it is one system. Open any server and you see its rules, its health, the checks that watch it and the data lanes that use it on a single page. The incident knows the change that came before it. The audit evidence is read from the same facts you operate on.

Every plan includes all seven products, there is a free plan, and a new workspace gets fourteen days of the Team plan with no card. The written walkthrough with chapter links is on our site: https://cloudverg.com/insights/cloudverg-console-demo/

If you run servers across more than one cloud or office, I would like to hear which of those five tools you would retire first.

#DevOps #NetworkSecurity #ZeroTrust #SRE #PlatformEngineering #WireGuard #SOC2
