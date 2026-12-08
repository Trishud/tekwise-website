#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "▸ Building Tekwise website..."
npm run build

# Prevent Jekyll from ignoring assets
touch dist/.nojekyll

# Preserve custom domain CNAME if present in repo root
if [[ -f CNAME ]]; then
  cp CNAME dist/CNAME
fi

REMOTE_URL="$(git config --get remote.origin.url || true)"
if [[ -z "$REMOTE_URL" ]]; then
  echo "✗ No git remote 'origin' configured yet."
  echo "  Create the repo and set origin first, e.g.:"
  echo "    gh auth switch --user trishuddev"
  echo "    gh repo create Trishud/tekwise-website --public --source=. --push"
  exit 1
fi

echo "▸ Deploying dist/ to gh-pages on $REMOTE_URL..."
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

cp -R dist/. "$TMP_DIR/"
cd "$TMP_DIR"
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy Tekwise website ($(date -u '+%Y-%m-%d %H:%M UTC'))"
git push -f "$REMOTE_URL" gh-pages

echo "✓ Deployed to gh-pages branch."
