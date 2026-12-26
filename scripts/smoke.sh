#!/bin/sh
# Post-deploy smoke test of the live site. Exit 1 on any failure.
# Checks every sitemap URL, the machine-readable files and their types, security headers, the 404, and the form endpoint.
# Usage: sh scripts/smoke.sh [base_url]   (default https://markdeleapking.com)
B=${1:-https://markdeleapking.com}
fail=0
bad() { echo "smoke FAIL $*"; fail=1; }
hdr() { curl -s -D - -o /dev/null --max-time 20 "$1" | tr -d '\r'; }
code() { curl -s -o /dev/null --max-time 20 -w '%{http_code}' "$1"; }

urls=$(curl -s --max-time 20 "$B/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed 's/<[^>]*>//g')
[ -n "$urls" ] || bad "sitemap empty or unreachable"
n=0
for u in $urls; do n=$((n+1)); c=$(code "$u"); [ "$c" = 200 ] || bad "$u $c"; done

typ() { t=$(hdr "$B$1" | grep -i '^content-type:' | cut -d' ' -f2- ); case "$t" in "$2"*) ;; *) bad "$1 type '$t' (want $2)";; esac; }
typ /llms.txt text/plain
typ /agents.md text/markdown
typ /llms-full.txt text/plain
typ /feed.xml application/atom+xml
typ /manifest.webmanifest application/manifest+json
typ /mark-deleap-king.vcf text/vcard
typ /speculation.json application/speculationrules+json
typ /.well-known/security.txt text/plain
typ /Mark-DeLeap-King-Resume.pdf application/pdf

h=$(hdr "$B/")
for want in "content-security-policy: default-src 'self'; script-src 'self' https://bat.bing.com https://bat.bing.net https://static.cloudflareinsights.com https://news.google.com https://www.googletagmanager.com;" "content-security-policy:.*frame-src https://onelifevibe.com https://ads.onelifevibe.com" "strict-transport-security: max-age=" "cross-origin-opener-policy: same-origin" "x-content-type-options: nosniff" "speculation-rules:"; do
  echo "$h" | grep -qiE "^$want" || bad "home missing header: $want"
done

[ "$(code "$B/no-such-page-$$")" = 404 ] || bad "unknown URL does not return 404"
[ "$(code "$B/api/contact.php")" = 405 ] || bad "contact endpoint GET is not 405"
r=$(curl -s -o /dev/null --max-time 20 -w '%{redirect_url}' -X POST --data-urlencode website=trap --data-urlencode name=Smoke --data-urlencode email=smoke@example.com --data-urlencode topic=other --data-urlencode message=smoke "$B/api/contact.php")
case "$r" in */contact/error/) ;; *) bad "contact honeypot post went to '$r'";; esac
[ "$(code "$B/api/global-admin/insights")" = 401 ] || bad "global admin insights without a token is not 401"
[ "$(code "$B/api/global-admin/moderation")" = 401 ] || bad "global admin moderation without a token is not 401"

# The shop is its own app (fleet-shop); a shop outage is reported here but never rolls the static site back.
sc=$(code "$B/shop"); sh_=$(curl -s --max-time 20 "$B/api/merch/health")
case "$sh_" in *'"site":"markdeleapking"'*) echo "shop: /shop $sc, $sh_" ;; *) echo "smoke WARN shop: /shop $sc, health '$sh_'" ;; esac

[ $fail = 0 ] && echo "smoke ok: $n sitemap URLs, 8 file types, 5 headers, 404, form endpoint" || exit 1
