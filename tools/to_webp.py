"""Convert PNG/JPG images under images/ to WebP and update references in index.html.

Usage: python3 tools/to_webp.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
QUALITY = 80
MAX_WIDTH = 2000

html_path = ROOT / "index.html"
html = html_path.read_text()

for src in sorted((ROOT / "images").rglob("*")):
    if src.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
        continue
    img = Image.open(src)
    img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
    if img.width > MAX_WIDTH:
        img = img.resize((MAX_WIDTH, round(img.height * MAX_WIDTH / img.width)), Image.LANCZOS)
    dst = src.with_suffix(".webp")
    img.save(dst, "WEBP", quality=QUALITY, method=6)
    before, after = src.stat().st_size, dst.stat().st_size
    old_ref = src.relative_to(ROOT).as_posix()
    html = html.replace(old_ref, dst.relative_to(ROOT).as_posix())
    src.unlink()
    print(f"{old_ref}: {before // 1024}K -> {after // 1024}K")

html_path.write_text(html)
