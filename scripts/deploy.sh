#!/bin/sh
# Deploys the committed, pushed HEAD of main to markdeleapking.com (host alias "cloudverg").
#   scripts/deploy.sh            deploy
#   scripts/deploy.sh rollback   switch back to the previous release
#   scripts/deploy.sh --build-only   build, PDFs and checks on the build VM, copy dist/ to a temp folder, stop (no upload)
# The build, the PDFs (Playwright + headless Chrome) and scripts/check.mjs run on the build lane the fleet picker names (MDK_BUILD_HOST pins one),
# never on the Mac. The Mac only exports the commit, ships the source out and the finished dist/ back, then uploads it.
# LOCAL_BUILD=1 builds on this machine instead (emergencies only).
# Builds from a clean export of the commit (never the working tree), uploads a new release folder,
# switches the "current" symlink atomically and keeps the last 5 releases.
set -eu
HOST=${MDK_HOST:-cloudverg}
BUILD_ONLY=0
[ "${1:-}" = "--build-only" ] && BUILD_ONLY=1
APP=/var/www/markdeleapking
cd "$(dirname "$0")/.."

if [ "${1:-}" = "rollback" ]; then
  ssh "$HOST" "set -e; cd $APP/releases; cur=\$(basename \$(readlink -f $APP/current)); prev=\$(ls -1 | grep -v \"^\$cur\$\" | sort | tail -1); [ -n \"\$prev\" ]; ln -sfn $APP/releases/\$prev $APP/current.new && mv -T $APP/current.new $APP/current; echo rolled back to \$prev"
  exit 0
fi

[ -z "$(git status --porcelain)" ] || { echo "working tree not clean: commit first"; exit 1; }
git fetch -q origin 2>/dev/null || true
SHA=$(git rev-parse HEAD)
if git rev-parse -q --verify origin/main >/dev/null; then
  [ "$SHA" = "$(git rev-parse origin/main)" ] || { echo "HEAD is not origin/main: push first"; exit 1; }
fi

# The least-loaded build lane; every lane has system Chrome, and Playwright is installed there on first use.
BL="$HOME/Projects/.tools/command/build-lane.sh"
BUILD_HOST=${MDK_BUILD_HOST:-}
if [ -z "$BUILD_HOST" ] && [ "${LOCAL_BUILD:-0}" != 1 ] && [ -f "$BL" ]; then BUILD_HOST=$(sh "$BL" pick markdeleapking) || BUILD_HOST=; fi
BUILD_HOST=${BUILD_HOST:-ws}

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
git archive "$SHA" | tar -x -C "$TMP"
if [ "${LOCAL_BUILD:-0}" = 1 ]; then
  echo "LOCAL_BUILD=1: building on this machine"
  (cd "$TMP" && nice node build.mjs && nice node scripts/resume-pdf.mjs && { node scripts/check.mjs > check.log || { grep -E '^FAIL|FOUND' check.log; exit 1; }; })
else
  # Remote build: ship the exported source to a per-run folder on the build VM, build there, pull dist/ back.
  # Playwright is installed once per VM in ~/.cache/mdk-pw (no sudo); PDFs use the VM's system Chrome.
  RB=.wsrun/mdk-$(echo "$SHA" | cut -c1-8)-$$
  T0=$(date +%s)
  trap 'rm -rf "$TMP"; ssh "$BUILD_HOST" "rm -rf $RB" >/dev/null 2>&1 || true' EXIT
  ssh "$BUILD_HOST" "mkdir -p $RB && ( [ -d ~/.cache/mdk-pw/node_modules/playwright ] || { mkdir -p ~/.cache/mdk-pw && cd ~/.cache/mdk-pw && { [ -f package.json ] || npm init -y >/dev/null; } && nice npm i --no-audit --no-fund playwright@1.64 >/dev/null; } )"
  git archive "$SHA" | ssh "$BUILD_HOST" "tar -x -C $RB"
  ssh "$BUILD_HOST" "set -e; cd $RB; export MDK_PW_DIR=\$HOME/.cache/mdk-pw MDK_PW_CHANNEL=chrome
    nice -n 5 node build.mjs && nice -n 5 node scripts/resume-pdf.mjs && { node scripts/check.mjs > check.log || { grep -E '^FAIL|FOUND' check.log; exit 1; }; }"
  rm -rf "$TMP/dist"
  rsync -az "$BUILD_HOST:$RB/dist/" "$TMP/dist/"
  echo "remote build on $BUILD_HOST done in $(( $(date +%s) - T0 ))s"
fi
echo "$SHA" > "$TMP/dist/REVISION"
if [ "$BUILD_ONLY" = 1 ]; then
  OUT=${MDK_BUILD_OUT:-${TMPDIR:-/tmp}/mdk-build-$(echo "$SHA" | cut -c1-8)}
  rm -rf "$OUT"; cp -R "$TMP/dist" "$OUT"
  echo "build-only: dist copied to $OUT (nothing uploaded)"
  exit 0
fi

REL=$(date -u +%Y%m%d%H%M%S)-$(echo "$SHA" | cut -c1-8)
rsync -az --delete "$TMP/dist/" "$HOST:$APP/releases/$REL/"
rsync -az deploy/apache/markdeleapking.conf "$HOST:/etc/apache2/sites-available/markdeleapking.conf.new"
ssh "$HOST" "set -e
cd /etc/apache2/sites-available
if ! cmp -s markdeleapking.conf.new markdeleapking.conf 2>/dev/null; then
  [ -f markdeleapking.conf ] && cp markdeleapking.conf markdeleapking.conf.prev
  mv markdeleapking.conf.new markdeleapking.conf
else rm markdeleapking.conf.new; fi
chown -R root:root $APP/releases/$REL
ln -sfn $APP/releases/$REL $APP/current.new && mv -T $APP/current.new $APP/current
a2enmod -q headers expires rewrite deflate proxy proxy_http setenvif >/dev/null 2>&1 || true
a2ensite -q markdeleapking >/dev/null
if ! apache2ctl configtest >/dev/null 2>&1; then
  [ -f markdeleapking.conf.prev ] && cp markdeleapking.conf.prev markdeleapking.conf
  apache2ctl configtest; exit 1
fi
systemctl reload apache2
# php-fpm caches the handler by the path it resolved through the old "current" symlink: reload so the new release runs.
systemctl reload php8.1-fpm
ls -1d $APP/releases/* | sort | head -n -5 | xargs -r rm -rf
"

# Cloudflare's edge caches anonymous HTML for up to 600 s: purge it now, so the smoke test reads this release and not the last one.
PURGE="$HOME/Projects/.tools/command/cf-purge.sh"
if [ -f "$PURGE" ]; then sh "$PURGE" markdeleapking.com ALL >/dev/null 2>&1 || true; fi

sh scripts/smoke.sh || { echo "smoke tests failed; run: scripts/deploy.sh rollback"; exit 1; }
# IndexNow (indexnow.org): after the smoke test passes, tell Bing and the other IndexNow engines about every sitemap URL.
# The key comes from deploy/indexnow.key, the same file build.mjs serves as /<key>.txt. A failed ping never fails the deploy.
indexnow() {
  KEY=$(tr -d '[:space:]' < deploy/indexnow.key)
  curl -s --max-time 20 https://markdeleapking.com/sitemap.xml | grep -o '<loc>[^<]*</loc>' | sed 's/<[^>]*>//g' > "$TMP/urls.txt"
  awk -v key="$KEY" 'BEGIN{printf "{\"host\":\"markdeleapking.com\",\"key\":\"%s\",\"keyLocation\":\"https://markdeleapking.com/%s.txt\",\"urlList\":[", key, key} NR>1{printf ","} {printf "\"%s\"", $0} END{printf "]}"}' "$TMP/urls.txt" > "$TMP/indexnow.json"
  CODE=$(curl -s -o /dev/null --max-time 20 -w '%{http_code}' -X POST -H 'Content-Type: application/json; charset=utf-8' --data-binary "@$TMP/indexnow.json" https://api.indexnow.org/indexnow) || CODE=000
  echo "indexnow: HTTP $CODE ($(wc -l < "$TMP/urls.txt" | tr -d ' ') URLs submitted)"
}
indexnow || echo "indexnow: ping failed, deploy unaffected"
echo "deployed $REL"
