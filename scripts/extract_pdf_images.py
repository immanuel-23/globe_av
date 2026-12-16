"""Extract brochure images from Globe AV company profile PDF into src/assets."""
from __future__ import annotations

import io
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "assets" / "Globe_AV_Enterprise_Company_Profile.pdf"
OUT = ROOT / "src" / "assets"
MAX_EDGE = 1400
JPEG_QUALITY = 84


def save_xref(doc: pymupdf.Document, xref: int, dest: Path) -> None:
    pix = pymupdf.Pixmap(doc, xref)
    if pix.n >= 4:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    img = Image.open(io.BytesIO(pix.tobytes("png")))
    img.thumbnail((MAX_EDGE, MAX_EDGE), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.suffix.lower() in {".jpg", ".jpeg"}:
        img = img.convert("RGB")
        img.save(dest, "JPEG", quality=JPEG_QUALITY, optimize=True)
    else:
        img.save(dest, optimize=True)
    print("wrote", dest.name, img.size)


def main() -> None:
    if not PDF.exists():
        raise SystemExit(f"Missing PDF: {PDF}")
    doc = pymupdf.open(PDF)

    assets = {
        "cover-hero.jpg": 5,
        "logo-globe-av.jpg": 14,
        "conference-rooms.jpg": 272,
        "board-rooms.jpg": 279,
        "huddle-rooms.jpg": 286,
        "smart-classes.jpg": 293,
        "training-rooms.jpg": 300,
        "digital-signage.jpg": 307,
        "home-automation.jpg": 315,
        "boardroom-conference-detail.jpg": 372,
        "meeting-room-detail.jpg": 426,
        "learning-spaces-detail.jpg": 450,
        "common-spaces-detail.jpg": 560,
        "home-automation-detail.jpg": 33,
    }

    for name, xref in assets.items():
        save_xref(doc, xref, OUT / name)

    doc.close()


if __name__ == "__main__":
    main()