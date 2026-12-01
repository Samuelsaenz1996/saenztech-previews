"""Render an animated post (page must define setT(seconds)) to a 1080x1920 MP4.
Usage: python3 reel.py src/FILE.html posts/FILE.mp4 [seconds=10] [fps=30]"""
import sys, pathlib, subprocess, tempfile
from playwright.sync_api import sync_playwright
src, out = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve()
secs = float(sys.argv[3]) if len(sys.argv) > 3 else 10; fps = int(sys.argv[4]) if len(sys.argv) > 4 else 30
tmp = pathlib.Path(tempfile.mkdtemp())
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto(src.as_uri(), wait_until='networkidle'); pg.wait_for_timeout(500)
    for i in range(int(secs * fps)):
        pg.evaluate(f'setT({i / fps})'); pg.screenshot(path=str(tmp / f'f{i:05d}.jpg'), type='jpeg', quality=92)
    b.close()
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(fps), '-i', str(tmp / 'f%05d.jpg'),
                '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', str(out)], check=True)
print(out)
