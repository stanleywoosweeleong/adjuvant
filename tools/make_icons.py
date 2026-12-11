"""Draw the app icons (a teal droplet on a dark band) with Pillow."""
from PIL import Image, ImageDraw
import os
OUT = os.path.join(os.path.dirname(__file__), '..', 'icons')

def icon(size, pad=0.0, rounded=True):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    r = int(S * 0.22) if rounded else 0
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=r, fill=(15, 59, 58, 255))
    k = 1 - 2 * pad
    cx, cy = S / 2, S / 2 + S * 0.06 * k
    R = S * 0.27 * k
    tip = (cx, cy - R * 2.05)
    d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=(76, 194, 185, 255))
    d.polygon([tip, (cx - R * 0.93, cy - R * 0.37), (cx + R * 0.93, cy - R * 0.37)], fill=(76, 194, 185, 255))
    d.arc([cx - R * 0.62, cy - R * 0.55, cx + R * 0.62, cy + R * 0.62], 30, 150, fill=(15, 59, 58, 255), width=max(2, int(S * 0.025)))
    hr = R * 0.17
    d.ellipse([cx - R * 0.45 - hr, cy - R * 0.25 - hr, cx - R * 0.45 + hr, cy - R * 0.25 + hr], fill=(234, 243, 240, 255))
    return im.resize((size, size), Image.LANCZOS)

icon(192).save(os.path.join(OUT, 'icon-192.png'))
icon(512).save(os.path.join(OUT, 'icon-512.png'))
icon(512, pad=0.1, rounded=False).save(os.path.join(OUT, 'icon-maskable-512.png'))
icon(180, rounded=False).save(os.path.join(OUT, 'apple-touch-icon.png'))
icon(32).save(os.path.join(OUT, 'icon-32.png'))
