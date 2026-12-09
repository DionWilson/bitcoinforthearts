"""Add the orange BFTA donate QR code to the Stackchain full-page ad.

Reads docs/stackchain/full-page-ad-no-qr.png (the approved ad without a QR code),
writes docs/stackchain/full-page-ad.png and .pdf at 300 dpi, and writes the QR code
on its own to public/brand-kit/qr-codes/BFTA-QR-donate-logo-orange.png.

The QR code encodes https://www.bitcoinforthearts.org/donate directly, with no
redirect service in between, so the printed code keeps working.

Requires: pip install segno pillow numpy
"""

from pathlib import Path

import numpy as np
import segno
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "docs/stackchain/full-page-ad-no-qr.png"
OUT_PNG = ROOT / "docs/stackchain/full-page-ad.png"
OUT_PDF = ROOT / "docs/stackchain/full-page-ad.pdf"
QR_OUT = ROOT / "public/brand-kit/qr-codes/BFTA-QR-donate-logo-orange.png"
LOGO = ROOT / "public/brand-kit/derived/main-black-transparent-1600.png"

URL = "https://www.bitcoinforthearts.org/donate"
ORANGE = (0xFF, 0x4F, 0x14)
CREAM = (0xFF, 0xFA, 0xF0)
DPI = 300

# Pixel positions in the 2628 x 3378 ad (8.5 x 11 in trim plus 0.13 in bleed).
TOP_RULE = (2775, 2786)
OLD_BOTTOM_RULE = (3085, 3098)
TEXT_BOX = (176, 2832, 1090, 2986)
BG_PATCH = (200, 2640, 1200, 2760)
QR_X, QR_Y, QR_SIZE = 181, 2841, 345
GAP = 55
TEXT_SCALE = 0.85


def build_qr(size_px: int) -> Image.Image:
    qr = segno.make(URL, error="h", micro=False)
    border = 3
    matrix = np.array([list(row) for row in qr.matrix], dtype=bool)
    n = matrix.shape[0]
    clear = 11
    lo = (n - clear) // 2
    matrix[lo:lo + clear, lo:lo + clear] = False

    total = n + 2 * border
    module = 40
    img = Image.new("RGB", (total * module, total * module), CREAM)
    px = img.load()
    for r in range(n):
        for c in range(n):
            if matrix[r, c]:
                x0, y0 = (c + border) * module, (r + border) * module
                for y in range(y0, y0 + module):
                    for x in range(x0, x0 + module):
                        px[x, y] = ORANGE

    logo = Image.open(LOGO).convert("RGBA")
    logo = logo.crop(logo.getbbox())
    box = int((clear - 1.4) * module)
    logo.thumbnail((box, box), Image.LANCZOS)
    cx = (lo + border) * module + (clear * module - logo.width) // 2
    cy = (lo + border) * module + (clear * module - logo.height) // 2
    img.paste(logo, (cx, cy), logo)
    return img.resize((size_px, size_px), Image.LANCZOS) if size_px else img


def fill_bg(ad: Image.Image, box, patch: Image.Image) -> None:
    x0, y0, x1, y1 = box
    for y in range(y0, y1, patch.height):
        for x in range(x0, x1, patch.width):
            w, h = min(patch.width, x1 - x), min(patch.height, y1 - y)
            ad.paste(patch.crop((0, 0, w, h)), (x, y))


def main() -> None:
    ad = Image.open(SRC).convert("RGB")
    patch = ad.crop(BG_PATCH)

    rule = ad.crop((170, TOP_RULE[0], 1360, TOP_RULE[1]))

    text = ad.crop(TEXT_BOX)
    text = text.resize((int(text.width * TEXT_SCALE), int(text.height * TEXT_SCALE)), Image.LANCZOS)
    fill_bg(ad, TEXT_BOX, patch)
    fill_bg(ad, (170, OLD_BOTTOM_RULE[0], 1360, OLD_BOTTOM_RULE[1]), patch)

    qr = build_qr(QR_SIZE)
    ad.paste(qr, (QR_X, QR_Y))

    text_x = QR_X + QR_SIZE + GAP
    text_y = QR_Y + (QR_SIZE - text.height) // 2
    ad.paste(text, (text_x, text_y))

    new_rule_y = QR_Y + QR_SIZE + (QR_Y - TOP_RULE[1])
    ad.paste(rule, (170, new_rule_y))

    ad.save(OUT_PNG, dpi=(DPI, DPI))
    ad.save(OUT_PDF, resolution=DPI)
    build_qr(0).resize((2000, 2000), Image.LANCZOS).save(QR_OUT, dpi=(DPI, DPI))
    print("bottom rule at y =", new_rule_y, "text right edge x =", text_x + text.width)


if __name__ == "__main__":
    main()
