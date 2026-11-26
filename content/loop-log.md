# Improvement loop log

One small, tested, deployed improvement per tick (loop started 2026-11-25, every 3 minutes, session-only).
Rules: content/profile.md. Verify live after every deploy.

## Baseline (2026-11-25)
- axe-core WCAG 2.0/2.1/2.2 A+AA + best-practice on 9 live pages, dark and light: 0 violations.
- All sitemap pages and home outbound links 200. CSP script-src 'none', HSTS, no third-party requests.

## Queue (highest value first; source in brackets)
1. vCard download on /contact/ and the resume page so a recruiter can save the contact in one tap [RFC 6350]
2. Atom feed of case studies with <link rel="alternate">, listed in llms.txt [RFC 4287]
3. 404 page: suggest the three most useful pages plus contact [NN/g 404 guidance]
4. Speculation Rules for instant next-page loads, only if it can ship without weakening the CSP [developer.chrome.com/docs/web-platform/prerender-pages]
5. OWNER/HOST (not in loop scope): HTTP/2 needs the cloudverg host off mpm_prefork (php already runs on php-fpm, so mpm_event works); Lighthouse estimates 300 ms LCP savings. Shared host, so do it in a separate session [Lighthouse modern-http insight]

## Shipped
- 2026-11-25 tick 1: /.well-known/security.txt (RFC 9116: Contact, Expires refreshed by every build, Canonical, Policy) plus a check that fails if Expires leaves the 30 to 365 day window. Verified live: 200 text/plain with Contact and Expires. [rfc-editor.org/rfc/rfc9116]
- 2026-11-25 tick 2: hero portrait (measured as the LCP element) now fetchpriority="high"; check enforces exactly one high-priority image and no lazy on the hero. Verified live with Playwright on slow 4G: phone LCP 1452 to 1340 ms, desktop 1440 to 992 ms, CLS 0. [web.dev/articles/fetch-priority]
- 2026-11-25 tick 3: ProfilePage JSON-LD on home and about now carries dateCreated (2026-11-25) and dateModified (build date); check also requires Person.sameAs with LinkedIn. Verified live by curl on both pages. Also audited forced-colors (Windows high contrast) live with Playwright: no invisible text, 3px focus outlines, buttons bordered, so that queue item closed with no change. [developers.google.com/search/docs/appearance/structured-data/profile-page]
- 2026-11-25 tick 4: fixed a consistency defect found while reviewing case studies: the Verg case study said five products while home shows seven. Added VergVitals and VergProof (facts from the public cloudverg.com product data recorded in content/range.md), updated kicker and description; check now fails if the case study misses any Verg product named on home. Verified live: case study shows both new entries and "Seven products", llms.txt lists all seven. [consistency with home; public product pages]
- 2026-11-25 tick 5: print for case studies (hiring panels print them). Each printed case study now starts with a source line (name, page URL, LinkedIn); pager, buttons and breadcrumbs are hidden in print; sections and list items avoid page breaks; title 18pt above an 11.5pt lede. Check enforces the print-only rules and a source line on all 9 case studies. Verified live: curl shows the source line on /work/erpsav/; Playwright print emulation shows h1 24px > lede 15px, pager and crumbs hidden; resume PDF unchanged (161328 bytes). [developer.mozilla.org/docs/Web/CSS/@media/print; panel review: panels print]
- 2026-11-25 tick 6: case studies show "Updated <month year> · N min read" (200 wpm) and Article JSON-LD carries datePublished and dateModified. Dates are honest: src/dates.mjs hashes each study and moves its modified date only when its content changes (content/case-dates.json, committed). Check: visible date equals dateModified on all 9. Verified live by curl on /work/verg-console/. [developers.google.com/search/docs/appearance/structured-data/article]
- 2026-11-25 tick 7: Lighthouse mobile baseline (home 97/100/100/100, Verg case 95/100/100/100, resume 100 x4). Fixed the main finding: LCP element render delay of 2.2 s because the hero and portrait faded in from opacity 0. Hero now animates by movement only; check fails if a hero animation starts at opacity 0 (regex verified against the old CSS). Verified live: home Lighthouse mobile now 100/100/100/100, speed index 4.4 s to 2.1 s, render delay 2198 ms to 554 ms; Playwright slow-4G phone LCP 1084 ms. [web.dev/articles/optimize-lcp; developer.chrome.com/docs/lighthouse]
- 2026-11-25 tick 8: web app manifest (name, start_url, minimal-ui, theme colours) with 192, 512 and maskable 512 PNG icons rendered from the favicon design (scripts/icons.mjs), plus apple-touch-icon; Apache serves .webmanifest as application/manifest+json. Check verifies icons exist on disk and the head links. Verified live: all five URLs 200 with the right content types, links present on home. Skipped the gallery 360w thumbnails after analysis: Lighthouse's waste estimate assumes low-density screens, real phones at 2x to 3x need the 640w files. [web.dev/learn/pwa/web-app-manifest]
