# markdeleapking.com

Personal career site for Mark DeLeap King. Static, no framework, no runtime JavaScript, no third-party requests.
All career copy comes from `content/profile.md` (see `src/site.mjs`), the case-study text in `src/work.mjs`, the experience, leadership, advisory, home and now copy in `src/career.mjs`, and the essays in `src/writing/*.mjs` (one file per essay; files starting with `_` are ignored). After adding an essay run `nice node scripts/og.mjs essay-<slug>` for its preview card.

## Build

    nice node build.mjs            # writes dist/
    nice node scripts/resume-pdf.mjs   # dist/Mark-DeLeap-King-Resume.pdf (2 pages, US Letter)
    node scripts/check.mjs         # links, h1/title/description/canonical, JSON-LD, banned strings, external resources

The PDF and the Open Graph images use Playwright from `/Users/meehirr/Projects/node_modules`
(`nice node scripts/og.mjs` re-renders `src/assets/og/*.png`; they are committed).

## Contact address

`CONTACT_EMAIL` at the top of `build.mjs` is empty on purpose. When set, a mailto link appears on home, about and contact and in the JSON-LD.
The PDF header carries only markdeleapking.com and the LinkedIn address; add phone and email in `resume()` in `src/pages.mjs` if wanted.

## Deploy (not run yet)

    scripts/deploy.sh            # commit and push first; builds from the pushed HEAD, rsyncs to host alias "cloudverg"
    scripts/deploy.sh rollback   # back to the previous release

Releases live in `/var/www/markdeleapking/releases/<timestamp>` with a `current` symlink; 5 are kept.
The Apache vhost is `deploy/apache/markdeleapking.conf` (HTTP only; add TLS with certbot, then enable the HSTS line shown in the file).
DNS is not part of this repo.
