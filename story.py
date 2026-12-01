"""Turn a 1080x1350 post image into a 1080x1920 Story: blurred backdrop, the post centered, a small top label.
Usage: python3 story.py posts/X.jpg posts/X-story.jpg "NEW POST"  (label optional)"""
import sys
from PIL import Image, ImageFilter, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]; label = sys.argv[3] if len(sys.argv) > 3 else "NEW POST"
im = Image.open(src).convert("RGB")
bg = im.resize((1080 * 1920 // 1350 * 1350 // 1350, 1920)) if False else im.resize((int(1920 * im.width / im.height), 1920))
l = (bg.width - 1080) // 2; bg = bg.crop((l, 0, l + 1080, 1920)).filter(ImageFilter.GaussianBlur(40))
bg = Image.blend(bg, Image.new("RGB", bg.size, (0, 0, 0)), 0.45)
card = im.resize((960, 1200)); mask = Image.new("L", card.size, 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, 960, 1200), 36, fill=255)
bg.paste(card, (60, 360), mask)
d = ImageDraw.Draw(bg)
try: f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 40)
except Exception: f = ImageFont.load_default()
w = d.textlength(label, font=f); d.rounded_rectangle(((1080 - w) / 2 - 36, 220, (1080 + w) / 2 + 36, 300), 40, fill=(255, 255, 255)); d.text(((1080 - w) / 2, 236), label, font=f, fill=(16, 20, 27))
bg.save(out, "JPEG", quality=90); print(out)
