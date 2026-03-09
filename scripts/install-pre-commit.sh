#!/bin/sh
# Install pre-commit hook into repo .git/hooks.
# Run from repo root or from src/logoz-token.

set -e
GIT_ROOT="$(git rev-parse --show-toplevel 2>/dev/null)"
if [ -z "$GIT_ROOT" ]; then
  echo "Not in a git repository."
  exit 1
fi
HOOK_SRC="$(dirname "$0")/pre-commit"
HOOK_DST="$GIT_ROOT/.git/hooks/pre-commit"
cp "$HOOK_SRC" "$HOOK_DST"
chmod +x "$HOOK_DST"
echo "Installed pre-commit hook at $HOOK_DST"
echo "It runs: cd src/logoz-token && npm run test (all tests + 80%% coverage)."
