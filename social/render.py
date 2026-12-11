"""Render a 1080x1350 post HTML file to JPEG.  Usage: python3 render.py src/2026-12-02.html posts/2026-12-02.jpg [height]  (height 1920 for a dedicated Story)"""
import sys, pathlib
from playwright.sync_api import sync_playwright
src, out = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': int(sys.argv[3]) if len(sys.argv) > 3 else 1350})
    pg.goto(src.as_uri(), wait_until='networkidle')
    pg.wait_for_timeout(600)
    png = out.with_suffix('.png')
    pg.screenshot(path=str(png))
    b.close()
from PIL import Image
Image.open(png).convert('RGB').save(out, 'JPEG', quality=90)
png.unlink()
print(out)
