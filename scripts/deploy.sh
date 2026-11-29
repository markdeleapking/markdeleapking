#!/bin/sh
# Deploys the committed, pushed HEAD of main to markdeleapking.com (host alias "cloudverg").
#   scripts/deploy.sh            deploy
#   scripts/deploy.sh rollback   switch back to the previous release
# Builds from a clean export of the commit (never the working tree), uploads a new release folder,
# switches the "current" symlink atomically and keeps the last 5 releases.
set -eu
HOST=${MDK_HOST:-cloudverg}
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

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
git archive "$SHA" | tar -x -C "$TMP"
(cd "$TMP" && nice node build.mjs && nice node scripts/resume-pdf.mjs && node scripts/check.mjs >/dev/null)
echo "$SHA" > "$TMP/dist/REVISION"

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
a2enmod -q headers expires rewrite deflate >/dev/null 2>&1 || true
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
