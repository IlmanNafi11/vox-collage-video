#!/usr/bin/env bash
# Copy the template into a new project folder.
# Usage: scripts/new_project.sh <project-dir>
set -euo pipefail
DEST="${1:?usage: new_project.sh <project-dir>}"
SRC="$(cd "$(dirname "$0")/.." && pwd)/template"
mkdir -p "$DEST"
cp -r "$SRC"/. "$DEST"/
cd "$DEST"
npm install
echo "Project ready in $DEST - replace src/examples/kopi with your beats, then: npm run stills"
