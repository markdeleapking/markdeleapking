# LinkedIn article: Cloudverg Console demo (draft 2026-11-26)

Author: Mark King (linkedin.com/in/markdeleap). Cover image: promo-video/explainer/out/vergdemo-thumb.jpg.
Rules: author name Mark King (owner 2026-11-26); no em dashes, no AI patterns (owner 2026-11-29: plain human voice, contractions, no slogans, no bold labels), no city, no headcount, no dollar figures, human voice. Links: CloudVerg -> https://cloudverg.com/, Cloudverg Console -> /products/console/, each product -> /products/<name>/ (owner 2026-11-29). Never say it runs on or inside the author's own company (owner 2026-11-29); describe a real, live multi-region setup.

## Title
Cloudverg Console demo: a real setup across four countries

## Body
I've spent a lot of my career watching teams run their servers with a handful of tools that don't know about each other. The VPN is one product, the firewall rules sit in a text file, uptime checks live somewhere else, and when an auditor shows up someone builds a spreadsheet by hand.

That's the problem I wanted to fix with Cloudverg Console at CloudVerg. This week I recorded a ten minute walkthrough of it running on a real setup, with servers in Germany, France and Finland on two hosting providers, a Mac in the United States, and a set of public websites on top. Nothing in it is a mockup.

You can watch it here: https://youtu.be/O629VyUkZgk

Here's a quick tour of what's in it.

VergMesh connects the machines into one private WireGuard network. Each machine creates its own keys, so the console only ever sees the public half. Servers join with one command and phones join by scanning a QR code. If two machines can't reach each other directly, traffic goes through a hub and the log says why.

VergShield is the firewall policy. You write the rules in plain text and put tests next to them, things like "the worker never gets SSH on the mail server". If a change breaks a test, it won't publish. You can run it in watch mode first to see what would be blocked before you turn enforcement on.

VergMind watches websites, ports, certificates, DNS and backup check-ins, from outside and from inside the network. When something goes wrong, the incident page shows what changed in the half hour before it, which is usually where the answer is.

VergVitals tracks disk, memory, load and pending updates on each server without installing anything extra. In the video it flags a disk that will fill up in about five days.

VergRail measures the real path between two machines before you move a lot of data, so you know how long a big copy will take and what the egress will cost.

VergForge writes OpenTofu for a new cloud network whose gateway joins the mesh on first boot, and it picks an address range that doesn't clash with anything you already run.

VergProof turns all of this into audit evidence mapped to SOC 2, ISO 27001, HIPAA, PCI DSS and a few other frameworks. It also shows what's missing. The workspace in the video hasn't done its first access review yet, and it says so.

I built these as one product because they share the same data. Open a server and you see its rules, its health and its checks in one place, and an incident already knows which change came right before it.

There's a free plan, and new workspaces get 14 days of the Team plan without a card. I wrote up the walkthrough with chapter links here: https://cloudverg.com/insights/cloudverg-console-demo/

If you're running servers in more than one place, I'd like to know which tool you'd drop first.
