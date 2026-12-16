#!/usr/bin/env bash
set -euo pipefail

# Publish dist/ cleanly to the gh-pages orphan branch without touching main
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"

if [ ! -d "$DIST" ]; then
  echo "dist/ not found — run npm run build first." >&2
  exit 1
fi

REMOTE_URL="$(git -C "$ROOT" remote get-url origin)"
TMP_DIR="$(mktemp -d)"
cleanup() {
  if command -v trash >/dev/null 2>&1; then
    trash "$TMP_DIR" >/dev/null 2>&1 || true
  fi
}
trap cleanup EXIT

cp -R "$DIST/." "$TMP_DIR/"
touch "$TMP_DIR/.nojekyll"

git -C "$TMP_DIR" init -b gh-pages >/dev/null
git -C "$TMP_DIR" add -A
git -C "$TMP_DIR" commit -m "Deploy frontier-iq-deck static site" >/dev/null
git -C "$TMP_DIR" remote add origin "$REMOTE_URL"
git -C "$TMP_DIR" \
  -c 'url.https://github.com/msorelus/.insteadOf=https://github.com/msorelus/' \
  -c 'credential.helper=!gh auth git-credential' \
  push --force origin gh-pages

echo "Published dist/ to gh-pages on $REMOTE_URL"
