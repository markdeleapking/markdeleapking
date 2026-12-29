# markdeleapking.com site card

Personal career and advisory site of Mark DeLeap King (his own site: his name and identity stay as they are).
Live: https://markdeleapking.com. Deploy: `verg ship markdeleapking` or a ship-verify plan. Network git: `verg sync`.

## Stack
- Static HTML from `node build.mjs` into `dist/`. No framework, no runtime JS except `src/assets/js/contact.js` on /contact/.
- Checks: `node scripts/check.mjs` (links, titles, JSON-LD, banned strings, CTA and topic rules). PHP handler tests: `php tests/contact_test.php`.
- PDFs: `node scripts/resume-pdf.mjs`. OG cards: `node scripts/og.mjs` (Playwright). Run builds and tests in Verg plans or on `verg dev`, never on the Mac.
- Contact form posts to `api/contact.php` (Turnstile, honeypot, rate limit, messages.jsonl, mail notice).

## Where copy lives
- Profile and resume: `content/profile.md`, `src/site.mjs`. Roles, advisory, speaking, now: `src/career.mjs`.
- Essays: `src/writing/*.mjs`. Guides: `src/guides/*.mjs`. Case studies: `src/work.mjs`. Topic hubs and cross links: `src/links.mjs`.
- Page renderers: `src/pages.mjs` (home, about, contact, resume) and `src/pages-career.mjs` (experience, essays, guides, advisory, speaking, topics).

## Contact deep links
- `/contact/?topic=role|advisory|teardown|introduction|speaking|press|other` preselects the topic and sets the message prompt.
- Essay and guide endings link `/contact/?topic=advisory&from=/writing/SLUG/` ("Ask me about this"); case studies link `from=/work/SLUG/` ("Ask me about this build"). The form names the piece from
  `data-pieces` and posts its path as `ref`; the handler keeps only `/writing|guides|work/slug/` paths and adds a "Came from" line to the notice.
- Topics in the form must match `MDK_TOPICS` in the handler (check.mjs enforces it).

## Rules
- Plain human copy, no em dashes, no disclaimers, no counts on public pages.
- Bytespider gets 403 on purpose (verg geo flags it; ignore).
- Mail DKIM for the domain is an owner task (Google Workspace admin), already in the decide queue.
