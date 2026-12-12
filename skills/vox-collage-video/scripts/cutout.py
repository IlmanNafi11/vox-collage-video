#!/usr/bin/env python3
"""Cut generated elements out to transparent PNGs with AI matting.

Usage:
  python3 scripts/cutout.py <input_image> <output_png> [more pairs...]
  python3 scripts/cutout.py --dir <raw_dir> <out_dir>

Requires: Pillow, rembg (with an alpha-matting model, e.g. isnet-general-use).
Matting preserves halftone dots and torn edges that color keying would eat.
After cutting out, composite each result over light and dark backgrounds and
inspect edges at 200% zoom before composing (see references/elements.md).
"""
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

SESSION = new_session("isnet-general-use")


def cutout(src: Path, dst: Path) -> None:
    img = Image.open(src).convert("RGB")
    out = remove(
        img,
        session=SESSION,
        alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=15,
        alpha_matting_erode_size=8,
    )
    bbox = out.getbbox()
    if bbox:
        pad = 12
        bbox = (
            max(0, bbox[0] - pad),
            max(0, bbox[1] - pad),
            min(out.width, bbox[2] + pad),
            min(out.height, bbox[3] + pad),
        )
        out = out.crop(bbox)
    dst.parent.mkdir(parents=True, exist_ok=True)
    out.save(dst)
    print(f"{src.name} -> {dst} ({out.width}x{out.height})")


def main(argv: list[str]) -> int:
    if len(argv) >= 4 and argv[1] == "--dir":
        raw, out_dir = Path(argv[2]), Path(argv[3])
        for src in sorted(raw.iterdir()):
            if src.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}:
                cutout(src, out_dir / (src.stem + ".png"))
        return 0
    args = argv[1:]
    if not args or len(args) % 2:
        print(__doc__)
        return 2
    for i in range(0, len(args), 2):
        cutout(Path(args[i]), Path(args[i + 1]))
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
