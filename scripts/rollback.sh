#!/bin/sh
# Put an earlier release of markdeleapking.com back live (verg ship runs this when a deploy goes bad).
#   sh scripts/rollback.sh             newest kept release older than the live one
#   sh scripts/rollback.sh <release>   a specific kept release (20261214093000-1a2b3c4d)
#   sh scripts/rollback.sh --list      kept releases, live one marked
# Flips the "current" symlink, reloads Apache and PHP, then runs the smoke test. If the test fails, the release it
# started from goes back and the script exits 1.
set -eu
cd "$(dirname "$0")/.."
HOST=${MDK_HOST:-cloudverg}
APP=${MDK_APP:-/var/www/markdeleapking}
TARGET=${1:-}
case "$TARGET" in
  ''|--list) ;;
  *) echo "$TARGET" | grep -qE '^[0-9]{14}-[0-9a-f]{8}$' || { echo "a release id looks like 20261214093000-1a2b3c4d" >&2; exit 1; } ;;
esac

remote() { ssh -o BatchMode=yes -o ConnectTimeout=15 "$HOST" "APP='$APP' sh -s -- $*"; }

flip() {
  remote "$1" <<'REMOTE'
set -eu
cur=$(basename "$(readlink -f "$APP/current")")
if [ "$1" = --list ]; then
  for r in $(ls -1 "$APP/releases" | sort -r); do [ "$r" = "$cur" ] && echo "* $r" || echo "  $r"; done
  exit 0
fi
new=$1
[ "$new" != --previous ] || new=$(ls -1 "$APP/releases" | sort -r | awk -v c="$cur" '$0 < c' | head -n 1)
[ -n "$new" ] && [ -f "$APP/releases/$new/index.html" ] || { echo "no usable release to roll back to" >&2; exit 1; }
[ "$new" != "$cur" ] || { echo "already live: $new"; exit 0; }
ln -sfn "$APP/releases/$new" "$APP/current.new" && mv -T "$APP/current.new" "$APP/current"
systemctl reload apache2
systemctl reload php8.1-fpm
echo "live on $new (was $cur)"
REMOTE
}

if [ "$TARGET" = --list ]; then flip --list; exit 0; fi
OUT=$(flip "${TARGET:---previous}")
echo "$OUT"
case "$OUT" in already*) exit 0 ;; esac
WAS=$(echo "$OUT" | sed -n 's/.*(was \(.*\))$/\1/p')
sh scripts/smoke.sh && exit 0
echo "the rolled back release failed the smoke test; going back to $WAS" >&2
flip "$WAS"
exit 1
