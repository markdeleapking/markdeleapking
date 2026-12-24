# LinkedIn article: Cloudverg Console demo (draft 2026-11-26)

Author: Mark DeLeap King (linkedin.com/in/markdeleap). Cover image: promo-video/explainer/out/vergdemo-thumb.jpg.
Rules: author name Mark DeLeap King (owner 2026-12-25); no em dashes, no AI patterns (owner 2026-11-29: plain human voice, contractions, no slogans, no bold labels), no city, no headcount, no dollar figures, human voice. Links: CloudVerg -> https://cloudverg.com/, Cloudverg Console -> /products/console/, each product -> /products/<name>/ (owner 2026-11-29). Never say it runs on or inside the author's own company (owner 2026-11-29); describe a real, live multi-region setup.

## Title
Cloudverg Console demo: a real setup across four countries

## Body
I've spent a lot of my career watching teams run their servers with a handful of tools that don't know about each other. The VPN is one product, the firewall rules sit in a text file, uptime checks live somewhere else, and when an auditor shows up someone builds a spreadsheet by hand.

That's the problem I wanted to fix with Cloudverg Console at CloudVerg. This week I recorded a nineteen minute walkthrough of it running on a real setup, with servers in Germany, France and Finland on two hosting providers, a Mac in the United States, and a set of public websites on top. Nothing in it is a mockup.

You can watch it here: https://youtu.be/9mhQgLNtUVw

Here's a quick tour of what's in it.

VergMesh connects the machines into one private WireGuard network. Each machine creates its own keys, so the console only ever sees the public half. Servers join with one command and phones join by scanning a QR code. If two machines can't reach each other directly, traffic goes through a hub and the log says why.

VergShield is the firewall policy. You write the rules in plain text and put tests next to them, things like "the worker never gets SSH on the mail server". If a change breaks a test, it won't publish. You can run it in watch mode first to see what would be blocked before you turn enforcement on.

VergMind watches websites, ports, certificates, DNS and backup check-ins, from outside and from inside the network. When something goes wrong, the incident page shows what changed in the half hour before it, which is usually where the answer is.

VergVitals tracks disk, memory, load and pending updates on each server without installing anything extra. In the video it flags a disk that will fill up in about five days.

VergRail measures the real path between two machines before you move a lot of data, so you know how long a big copy will take and what the egress will cost.

VergForge writes OpenTofu for a new cloud network whose gateway joins the mesh on first boot, and it picks an address range that doesn't clash with anything you already run.

VergProof turns all of this into audit evidence mapped to SOC 2, ISO 27001, HIPAA, PCI DSS and a few other frameworks. It also shows what's missing. The workspace in the video hasn't done its first access review yet, and it says so.

That was the console as I first recorded it. Since then it has grown well past the network, the firewall and the monitors, and the video covers the rest too.

VergLaunch is a free first-day checklist for a new company: DNS, email authentication, GitHub org rules, the private network and the first monitors, with guided steps for the parts that have to stay human.

VergAI watches every product, finds issues and applies the safe fixes. It starts in tell-me mode, and every action it takes is written down.

VergFit tells you whether each server is the right size, and what a smaller plan at Hetzner, Contabo, OVHcloud or DigitalOcean would save.

VergCert keeps a list of every certificate your names serve, warns you before a renewal, and watches the public certificate logs for your domains.

VergShip deploys apps from git onto your own servers with a health-gated switch and rollback, imports apps from Heroku using the Procfile and app.json, and carries signed operations and sealed secrets. The console can't run a command on its own.

VergVault keeps your git repositories on two or more of your own machines, and checks them by restoring.

VergKeep backs up Postgres databases and folders, encrypted, to another of your machines, and tests the restore.

VergApps installs open-source business apps on your own servers in one click. Vaultwarden, Listmonk, Vikunja and Umami each come with a sign-in, a backup, a monitor and a certificate.

VergCrew brings a person in or takes them out across Google Workspace, Microsoft 365, GitHub, Slack and your servers in one click, and leaves one record of what changed.

VergGate gives AI coding agents scoped, logged, revocable access to the servers, logs and read-only database queries you allow, over MCP. You can take the access back at any time.

I built these as one product because they share the same data. Open a server and you see its rules, its health and its checks in one place, and an incident already knows which change came right before it.

You pick a size, add the products you need, or take the bundle. A size sets the limits and costs nothing on its own. Your first workspace gets 14 days of every product with no card. Prices are at cloudverg.com/pricing/console, and I wrote up the walkthrough with chapter links here: https://cloudverg.com/insights/cloudverg-console-demo/

If you're running servers in more than one place, I'd like to know which tool you'd drop first.
