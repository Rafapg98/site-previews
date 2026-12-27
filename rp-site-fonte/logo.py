#!/usr/bin/env python3
"""Gold versions of the RP logo, same drawing as logo-original.png. Run: python3 rp-site-fonte/logo.py
New artwork needs NEW file names: the host tells browsers to keep images for a year."""
import os
from PIL import Image, ImageDraw, ImageOps
H = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(os.path.dirname(H), 'rp-site', 'assets', 'img') + '/'
ON_WHITE = ((181, 138, 27), (140, 103, 8), (140, 103, 8))      # symbol top, symbol bottom, lettering (5.2:1 on white)
ON_BLACK = ((230, 195, 92), (201, 154, 46), (221, 182, 74))    # 7.2:1 or more on #101312
im = Image.open(H + '/logo-original.png').convert('RGBA'); a = im.getchannel('A')
if a.getextrema()[0] == 255: a = ImageOps.invert(im.convert('L'))
a = a.crop(a.point(lambda v: 255 if v > 24 else 0).getbbox()); w, h = a.size
rows = [a.crop((0, y, w, y + 1)).getextrema()[1] > 24 for y in range(h)]
gap = max((y for y in range(h) if not rows[y]), default=h)     # last empty row = between symbol and lettering
top = next(y for y in range(gap, -1, -1) if rows[y]) + 1
def gold(c):
    g = Image.new('RGB', (w, h), c[2]); d = ImageDraw.Draw(g)
    for y in range(top): t = y / max(1, top - 1); d.line([(0, y), (w, y)], fill=tuple(round(p + (q - p) * t) for p, q in zip(c[0], c[1])))
    g.putalpha(a); return g
def fit(i, W): return i.resize((W, round(i.height * W / i.width)), Image.LANCZOS)
lt, dk = gold(ON_WHITE), gold(ON_BLACK)
fit(lt, 360).save(O + 'logo-gold-on-white.webp', quality=92, method=6, exact=False); fit(dk, 360).save(O + 'logo-gold-on-black.webp', quality=92, method=6)
fit(lt, 720).save(O + 'logo-gold.png', optimize=True)          # for Google (structured data)
m = dk.crop((0, 0, w, top)); m = m.crop(m.getchannel('A').getbbox()); m = ImageOps.contain(m, (176, 176), Image.LANCZOS)
f = Image.new('RGB', (256, 256), (16, 19, 18)); f.paste(m, ((256 - m.width) // 2, (256 - m.height) // 2), m); f.save(O + 'favicon-gold.png', optimize=True)
print('source', im.size, 'art', (w, h), 'symbol ends', top, 'web', fit(lt, 360).size)
