#!/usr/bin/env bash
# Render the final MP4. Run inside a project folder, after stills review.
set -euo pipefail
export TMPDIR="${TMPDIR:-$PWD/.tmp}"
mkdir -p "$TMPDIR" out
npm run render
echo "Video in out/video.mp4 - run references/qa-checklist.md before delivering."
