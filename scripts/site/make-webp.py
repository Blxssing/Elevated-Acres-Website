"""Responsive WebP copies of the site's photos (16 Dec speed pass).
For each photo in public/v2/media (not the -sm/-thumb/-blur/-NNN copies), writes
NAME-wNNN.webp at 480, 800, 1200 and 1600 px wide (never wider than the source).
preview-build.mjs then points every <img> at these with srcset/sizes.
Run: python3 -I scripts/site/make-webp.py public/v2/media"""
import sys, os, re, json
from PIL import Image
d = sys.argv[1]
WIDTHS = (480, 800, 1200, 1600)
out = {}
for f in sorted(os.listdir(d)):
    if not f.endswith('.jpg') or re.search(r'-(sm|thumb|blur|\d{3,4})\.jpg$', f) or f.startswith('home-keys'):
        continue
    base = f[:-4]
    im = Image.open(os.path.join(d, f)).convert('RGB')
    ws = [w for w in WIDTHS if w < im.width] + [min(im.width, 1600)]
    ws = sorted(set(ws))
    for w in ws:
        p = os.path.join(d, f'{base}-w{w}.webp')
        if not os.path.exists(p):
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(p, 'WEBP', quality=78, method=6)
    out[base] = ws
json.dump(out, open(os.path.join(os.path.dirname(__file__), 'webp-sizes.json'), 'w'), indent=0)
print(len(out), 'photos')
