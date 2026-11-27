from __future__ import annotations

from pathlib import Path
from PIL import Image
import pypdfium2 as pdfium

SOURCE_DIR = Path(r"D:\AGANBRANDING")
OUT_DIR = Path(r"D:\AGANBRANDING\website\public\assets\projects")
KAK_YANTI_DIR = OUT_DIR / "kak-yanti"


def save_webp(img: Image.Image, dest: Path, max_width: int | None = None, quality: int = 86) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    rgb = img.convert("RGB")
    if max_width is not None and rgb.width > max_width:
        ratio = max_width / rgb.width
        new_height = round(rgb.height * ratio)
        rgb = rgb.resize((max_width, new_height), Image.Resampling.LANCZOS)
    rgb.save(dest, "WEBP", quality=quality, method=6)


def crop_and_save(
    src_name: str,
    dest_name: str,
    box: tuple[int, int, int, int] | None = None,
    max_width: int | None = 1440,
) -> None:
    with Image.open(SOURCE_DIR / src_name) as img:
        target = img.crop(box) if box is not None else img
        save_webp(target, OUT_DIR / dest_name, max_width=max_width)


def export_kak_yanti_pdf() -> None:
    pdf_path = SOURCE_DIR / "Revisi_2_Visual_Branding_Presentation_Warung_Kak_Yanti_2025.pdf"
    doc = pdfium.PdfDocument(str(pdf_path))
    KAK_YANTI_DIR.mkdir(parents=True, exist_ok=True)
    for idx in range(len(doc)):
        page = doc[idx]
        # Render at ~1600px wide for crisp retina presentation slides
        width_pt = page.get_width()
        scale = 1600.0 / width_pt if width_pt > 0 else 2.0
        bitmap = page.render(scale=scale)
        pil_image = bitmap.to_pil()
        save_webp(pil_image, KAK_YANTI_DIR / f"slide-{idx + 1:02d}.webp", max_width=1600, quality=86)


def main() -> None:
    # Sweetoes (Porto 1.jpg, 1440x1800)
    crop_and_save("Porto 1.jpg", "sweetoes-cover.webp", box=(0, 240, 1440, 1080))
    crop_and_save("Porto 1.jpg", "sweetoes-poster.webp", box=None, max_width=1440)

    # HACKTA Tech Academy (Porto 2.jpg, 1440x1800)
    crop_and_save("Porto 2.jpg", "hackta-cover.webp", box=(0, 268, 1440, 902))
    crop_and_save("Porto 2.jpg", "hackta-detail.webp", box=(0, 972, 680, 1580), max_width=900)
    crop_and_save("Porto 2.jpg", "hackta-poster.webp", box=None, max_width=1440)

    # Yayasan Aurora (Porto 3.jpg, 1440x1800)
    crop_and_save("Porto 3.jpg", "aurora-cover.webp", box=(0, 398, 1440, 912))
    crop_and_save("Porto 3.jpg", "aurora-emblem.webp", box=(0, 972, 720, 1510), max_width=900)
    crop_and_save("Porto 3.jpg", "aurora-poster.webp", box=None, max_width=1440)

    # Warung Nasi Kak Yanti poster + 9 PDF slides
    crop_and_save("Porto 4.jpg", "kak-yanti-poster.webp", box=None, max_width=1440)
    export_kak_yanti_pdf()
    print("Prepared all assets in", OUT_DIR)


if __name__ == "__main__":
    main()
