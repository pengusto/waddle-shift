#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

browser=${1:?browser required}
case "$browser" in
  chrome) manifest=manifests/chrome.json ;;
  firefox) manifest=manifests/firefox.json ;;
  *) echo "unsupported browser: $browser" >&2; exit 2 ;;
esac

node tests/layout.test.mjs
node tests/api.test.mjs
node tests/background.test.mjs
node tests/firefox.test.mjs
node tests/i18n.test.mjs
node tests/ui.test.mjs
node tests/ui-flow.test.mjs
node tests/shortcuts.test.mjs
node tests/release.test.mjs
node tests/store-publishing.test.mjs
node tests/store-connection.test.mjs
node scripts/validate-release.mjs

version=$(node -p "require('./$manifest').version")
repo_root=$PWD
archive_rel="dist/waddle-shift-${browser}-${version}.zip"
archive="$repo_root/$archive_rel"
mkdir -p "$repo_root/dist"
rm -f "$archive"

bun run build -- --browser "$browser" --mv3
stage="$repo_root/.output/${browser}-mv3"
node scripts/validate-wxt.mjs "$browser" "$stage"
WADDLE_BACKGROUND="../.output/${browser}-mv3/background.js" node tests/background.test.mjs
if [[ "$browser" == firefox ]]; then
  bunx web-ext@10.5.0 lint --source-dir "$stage" --warnings-as-errors
fi
find "$stage" -type f -exec touch -t 200001010000 {} +
(cd "$stage" && find . -type f -print | LC_ALL=C sort | zip -X -q "$archive" -@)

echo "built $archive_rel"
