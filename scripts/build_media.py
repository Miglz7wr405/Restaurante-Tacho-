"""Turn assets/cropped/*.png into the web images used by src/content/photos.ts.
Square dish photos: <name>-512/-1024 (.webp/.jpg). Wide covers: <name>-800/-1440. Logo: transparent PNGs."""
from PIL import Image, ImageDraw, ImageFilter
import os
SRC, OUT = 'assets/cropped', 'public/images/dishes'
os.makedirs(OUT, exist_ok=True)
# optional horizontal focus (0 = left, 0.5 = centre, 1 = right) for the square crop
FOCUS = {'cecina-vinho': 0.35, 'peixe-vinho': 0.4, 'chanfana-servir': 0.6, 'caldo-verde': 0.5, 'tacho-barro': 0.6,
         'rabo-boi': 0.45, 'arroz-caldoso': 0.4, 'brasa': 0.3, 'novilho': 0.55, 'tabua': 0.45, 'presunto': 0.4,
         'chanfana': 0.45, 'cecina': 0.5, 'barro-memoria': 0.5, 'portugalidade': 0.35, 'bacalhau': 0.5}
VFOCUS = {'salada-preparo': 0.6, 'cozido': 0.55}
WIDE = ['sala', 'tabua', 'presunto', 'cecina', 'chanfana', 'barro-memoria', 'portugalidade', 'novilho', 'brasa', 'arroz-fumeiro', 'azeite', 'croquetes-salada']

def save(im, name, size):
    im.save(f'{OUT}/{name}-{size}.webp', quality=82, method=6)
    im.save(f'{OUT}/{name}-{size}.jpg', quality=84, optimize=True, progressive=True)

def square(im, fx=0.5, fy=0.5):
    w, h = im.size; s = min(w, h)
    x = int((w - s) * fx); y = int((h - s) * fy)
    return im.crop((x, y, x + s, y + s))

def wide(im, fy=0.5):
    w, h = im.size; th = int(w * 9 / 16)
    if th > h:  # too short: trim width instead
        tw = int(h * 16 / 9); x = (w - tw) // 2; return im.crop((x, 0, x + tw, h))
    y = int((h - th) * fy); return im.crop((0, y, w, y + th))

for f in sorted(os.listdir(SRC)):
    name = f[:-4]
    if name == 'logo':
        continue
    im = Image.open(f'{SRC}/{f}').convert('RGB')
    sq = square(im, FOCUS.get(name, 0.5), VFOCUS.get(name, 0.5))
    for size in (512, 1024):
        save(sq.resize((size, size), Image.LANCZOS), name, size)
    if name in WIDE:
        wd = wide(im)
        for wpx in (800, 1440):
            save(wd.resize((wpx, wpx * 9 // 16), Image.LANCZOS), f'{name}-capa', wpx)

# Logo: keep the round badge, make the outside transparent.
logo = Image.open(f'{SRC}/logo.png').convert('RGBA')
S = 960
logo = logo.resize((S, S), Image.LANCZOS)
mask = Image.new('L', (S * 4, S * 4), 0)
ImageDraw.Draw(mask).ellipse((8, 8, S * 4 - 8, S * 4 - 8), fill=255)
mask = mask.resize((S, S), Image.LANCZOS)
logo.putalpha(mask)
os.makedirs('public/images/brand', exist_ok=True)
for px in (512, 192, 96):
    logo.resize((px, px), Image.LANCZOS).save(f'public/images/brand/logo-{px}.png', optimize=True)
logo.resize((512, 512), Image.LANCZOS).save('public/images/brand/logo-512.webp', quality=90)
# favicon / apple touch
logo.resize((180, 180), Image.LANCZOS).save('public/apple-touch-icon.png', optimize=True)
logo.resize((48, 48), Image.LANCZOS).save('public/favicon.png', optimize=True)
print('done')
