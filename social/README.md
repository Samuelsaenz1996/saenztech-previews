# Saenztech social posts

Daily Instagram/Facebook posts, scheduled through Buffer.

- `brand.css` – shared 1080×1350 post styles (navy + amber, local fonts)
- `src/YYYY-MM-DD.html` – one post per day
- `posts/YYYY-MM-DD.jpg` – rendered image (served via raw.githubusercontent.com for Buffer)
- `log.md` – what each day's post was about, so topics rotate
- Render: `python3 render.py src/DATE.html posts/DATE.jpg`
