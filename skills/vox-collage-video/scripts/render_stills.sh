#!/usr/bin/env bash
# Render one still per beat for review. Run inside a project folder.
set -euo pipefail
export TMPDIR="${TMPDIR:-$PWD/.tmp}"
mkdir -p "$TMPDIR" out/stills
npm run stills
echo "Stills in out/stills/ - inspect every beat before rendering video."
