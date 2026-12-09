"""Turn the Canva export of the Stackchain ad into the print file.

The Canva design ("Bitcoin For The Arts magazine advertisement") is the source.
Export it from Canva as a PNG at 2550 x 3300 (8.5 x 11 in at 300 dpi), then run:

    python3 docs/stackchain/add-print-bleed.py path/to/canva-export.png

This adds the magazine's 0.13 in bleed on every side by extending the edge pixels,
so the black background, the sun, and the stairs run past the trim. It writes
docs/stackchain/full-page-ad.png and .pdf at 2628 x 3378 (8.76 x 11.26 in).

Requires: pip install pillow numpy
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
OUT_PNG = ROOT / "docs/stackchain/full-page-ad.png"
OUT_PDF = ROOT / "docs/stackchain/full-page-ad.pdf"
DPI = 300
TRIM = (2550, 3300)
BLEED = 39  # 0.13 in at 300 dpi


def main() -> None:
    src = Image.open(sys.argv[1]).convert("RGB")
    if src.size != TRIM:
        sys.exit(f"Expected a {TRIM[0]} x {TRIM[1]} export, got {src.size[0]} x {src.size[1]}.")
    padded = np.pad(np.array(src), ((BLEED, BLEED), (BLEED, BLEED), (0, 0)), mode="edge")
    out = Image.fromarray(padded)
    out.save(OUT_PNG, dpi=(DPI, DPI))
    out.save(OUT_PDF, resolution=DPI)
    print(f"Wrote {out.size[0]} x {out.size[1]} to {OUT_PNG.name} and {OUT_PDF.name}")


if __name__ == "__main__":
    main()
