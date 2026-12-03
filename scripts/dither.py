"""Dithered site assets in the Twoism manner: transparent background, ink
pixels only, dithered at 2x the CSS size and saved 3x nearest-upscaled as
lossless WebP (same trick as Twoism's portrait: exact at 1x, 2x and 3x).

usage: python3 -I scripts/dither.py <out_dir> [instructor_photo]
"""
import sys
import numpy as np
from PIL import Image

SRC = "/Users/wouter/Desktop/intro-dh-course-images/dh-course-images/_for-HUM-publicity/"
OUT = sys.argv[1]
PHOTO = sys.argv[2] if len(sys.argv) > 2 else None

# Twoism inks for single-tone images (light: sky-gray on sky; dark: pale blue on Klein)
INK_MONO = {"light": (82, 96, 119), "dark": (159, 176, 224)}
# Four hues: -700 tones for light paper, pale duotone tints for dark paper
INK_LIGHT = [(0x6E, 0x51, 0x20), (0x2B, 0x4A, 0x7C), (0x8A, 0x2B, 0x20), (0x1C, 0x69, 0x6B)]
INK_DARK = [(0xC0, 0x9F, 0x5E), (0x98, 0xB0, 0xD3), (0xDB, 0x9D, 0x8B), (0x79, 0xB4, 0xB0)]
NEIGHBORS = [(1, 0), (2, 0), (-1, 1), (0, 1), (1, 1), (0, 2)]
UPSCALE = 3


def brightness(gray):
    lo, hi = np.percentile(gray, 2), np.percentile(gray, 98)
    return np.clip((gray - lo) / max(hi - lo, 1), 0, 1)


def atkinson(amount):
    v = amount.astype(np.float64).copy()
    h, w = v.shape
    ink = np.zeros((h, w), dtype=np.uint8)
    for y in range(h):
        for x in range(w):
            old = v[y, x]
            new = 1 if old >= 0.5 else 0
            ink[y, x] = new
            err = (old - new) / 8
            for dx, dy in NEIGHBORS:
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and ny < h:
                    v[ny, nx] += err
    return ink


def dither_panel(img, mode):
    b = brightness(np.asarray(img.convert("L"), dtype=np.float64))
    # light: ink where the photo is dark; dark: pale ink where it is bright, with a near-zero
    # floor so the shadows stay plain Klein (pale speckle on dark ground reads far denser than
    # the same share of dark pixels on paper: 12% ink here looks like 70% there)
    amount = 0.08 + 0.92 * (1 - b) ** 0.8 if mode == "light" else 0.02 + 0.45 * b
    return atkinson(amount)


def canvas(w, h):
    return np.zeros((h, w, 4), dtype=np.uint8)


def paint(out, ink_mask, ink, x, y):
    h, w = ink_mask.shape
    region = out[y:y + h, x:x + w]
    region[ink_mask == 1] = (*ink, 255)


def save(out, name):
    im = Image.fromarray(out, "RGBA")
    im = im.resize((im.width * UPSCALE, im.height * UPSCALE), Image.NEAREST)
    im.save(f"{OUT}/{name}.webp", lossless=True, method=6)
    print(f"{name}.webp {im.size}")


def strip(mode, css_width=660, css_height=96, gutter_css=12):
    """1x4 strip at 2x, the width of the text column: each panel a centred landscape band of
    its 3:4 source panel. The header of every page."""
    s = 2
    gutter = gutter_css * s
    panel_w = (css_width * s - 3 * gutter) // 4
    panel_h = css_height * s
    band = round(1050 * panel_h / panel_w)  # source rows that keep the panel's aspect
    src = Image.open(SRC + "Intro-to-Digital-Humanities_banner.jpg")
    out = canvas(panel_w * 4 + gutter * 3, panel_h)
    inks = INK_LIGHT if mode == "light" else INK_DARK
    for i in range(4):
        x0 = 40 + i * (1050 + 40)
        y0 = 40 + (1400 - band) // 2
        crop = src.crop((x0, y0, x0 + 1050, y0 + band)).resize((panel_w, panel_h), Image.LANCZOS)
        paint(out, dither_panel(crop, mode), inks[i], i * (panel_w + gutter), 0)
    save(out, f"hands-strip-{mode}")


def mark(mode, css_size=96, gutter_css=8):
    """2x2 square mark at 2x."""
    s = 2
    gutter = gutter_css * s
    tile = (css_size * s - gutter) // 2
    src = Image.open(SRC + "Intro-to-Digital-Humanities_square.jpg")
    out = canvas(tile * 2 + gutter, tile * 2 + gutter)
    inks = INK_LIGHT if mode == "light" else INK_DARK
    for r in range(2):
        for c in range(2):
            x0, y0 = 40 + c * (1140 + 40), 40 + r * (1140 + 40)
            crop = src.crop((x0, y0, x0 + 1140, y0 + 1140)).resize((tile, tile), Image.LANCZOS)
            paint(out, dither_panel(crop, mode), inks[r * 2 + c], c * (tile + gutter), r * (tile + gutter))
    save(out, f"hands-mark-{mode}")


def portrait(mode, css_size=96):
    """Square single-ink portrait of the instructor (no cut-out; the photo's own crop)."""
    s = 2
    size = css_size * s
    im = Image.open(PHOTO)
    w, h = im.size
    side = min(w, h)
    # centre crop, biased towards the top for a head-and-shoulders photo
    left = (w - side) // 2
    top = max(0, int((h - side) * 0.15))
    im = im.crop((left, top, left + side, top + side)).resize((size, size), Image.LANCZOS)
    out = canvas(size, size)
    paint(out, dither_panel(im, mode), INK_MONO[mode], 0, 0)
    save(out, f"portrait-{mode}")


for mode in ("light", "dark"):
    strip(mode)
    mark(mode)
    if PHOTO:
        portrait(mode)
