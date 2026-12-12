#!/usr/bin/env bash
# Verify the local toolchain for vox-collage-video. Read-only.
set -u
fail=0
for cmd in node npm ffmpeg ffprobe python3; do
  if command -v "$cmd" >/dev/null 2>&1; then echo "ok      $cmd $($cmd --version 2>/dev/null | head -1)"; else echo "MISSING $cmd"; fail=1; fi
done
python3 -c "import PIL" 2>/dev/null && echo "ok      Pillow" || { echo "MISSING Pillow (pip install pillow)"; fail=1; }
python3 -c "import rembg" 2>/dev/null && echo "ok      rembg" || { echo "MISSING rembg (pip install rembg)"; fail=1; }
exit $fail
