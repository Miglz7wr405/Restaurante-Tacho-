"""Crop the Instagram screenshots and video frames into clean photos (no app UI, no watermark).
Writes square/portrait/wide crops to assets/cropped/. Run from the repo root."""
from PIL import Image
import os, sys
FR = sys.argv[1]  # folder with extracted video frames f01..f17.png
OUT = 'assets/cropped'
os.makedirs(OUT, exist_ok=True)
I = 'assets/instagram'
# name: (source, box) — boxes in source pixels, chosen to skip Instagram UI and the @no_tacho watermark
crops = {
  # video frames (watermark lives at x 540-670, y 300-400)
  'sala':            (f'{FR}/f01.png', (0, 405, 595, 999)),
  'sala-janela':     (f'{FR}/f02.png', (60, 405, 655, 999)),
  'peixe-vinho':     (f'{FR}/f03.png', (90, 405, 685, 999)),
  'tartaro':         (f'{FR}/f04.png', (60, 405, 597, 942)),
  'chanfana-tacho':  (f'{FR}/f05.png', (100, 405, 695, 999)),
  'arroz-flores':    (f'{FR}/f06.png', (100, 405, 637, 942)),
  'sopa':            (f'{FR}/f07.png', (60, 405, 655, 999)),
  'cecina-vinho':    (f'{FR}/f08.png', (125, 405, 720, 999)),
  'croquetes':       (f'{FR}/f09.png', (0, 430, 720, 1150)),
  'entrada-mesa':    (f'{FR}/f10.png', (0, 430, 720, 1150)),
  'polvo':           (f'{FR}/f11.png', (0, 420, 720, 1140)),
  'tabua':           (f'{FR}/f13.png', (0, 405, 720, 879)),
  'novilho':         (f'{FR}/f14.png', (0, 405, 720, 879)),
  'bochecha':        (f'{FR}/f15.png', (0, 430, 720, 1150)),
  'arroz-caldoso-tacho': (f'{FR}/f16.png', (0, 420, 720, 1140)),
  # Instagram screenshots (720 x 1600)
  'logo':            (f'{I}/lote1-01.jpg', (120, 543, 602, 1027)),
  'bacalhau':        (f'{I}/lote1-02.jpg', (0, 498, 600, 968)),
  'arroz-fumeiro':   (f'{I}/lote1-03.jpg', (0, 374, 720, 976)),
  'sardinha':        (f'{I}/lote1-05.jpg', (0, 556, 720, 1268)),
  'chanfana':        (f'{I}/lote1-06.jpg', (0, 438, 720, 910)),
  'cecina':          (f'{I}/lote1-07.jpg', (0, 309, 720, 781)),
  'portugalidade':   (f'{I}/lote1-08.jpg', (0, 519, 720, 991)),
  'presunto':        (f'{I}/lote1-09.jpg', (0, 729, 720, 1201)),
  'rabo-boi':        (f'{I}/lote1-10.jpg', (0, 478, 720, 1191)),
  'cozido':          (f'{I}/lote1-11.jpg', (346, 520, 640, 1060)),
  'croquetes-salada':(f'{I}/lote1-14.jpg', (0, 472, 720, 1185)),
  'caldo-verde':     (f'{I}/lote1-15.jpg', (0, 375, 720, 1088)),
  'lombinho':        (f'{I}/lote1-16.jpg', (0, 469, 720, 1182)),
  'tacho-barro':     (f'{I}/lote1-17.jpg', (0, 382, 720, 1095)),
  'arroz-caldoso':   (f'{I}/lote1-18.jpg', (0, 470, 720, 1183)),
  'azeite':          (f'{I}/lote1-19.jpg', (0, 480, 720, 1193)),
  'brasa':           (f'{I}/lote1-20.jpg', (0, 400, 720, 1113)),
  'salada':          (f'{I}/lote2-01.jpg', (0, 414, 720, 1127)),
  'barro-memoria':   (f'{I}/lote2-02.jpg', (0, 336, 720, 808)),
  'chanfana-servir': (f'{I}/lote2-03.jpg', (0, 284, 720, 997)),
  'salada-preparo':  (f'{I}/lote2-04.jpg', (0, 302, 720, 1195)),
}
for name, (src, box) in crops.items():
    Image.open(src).convert('RGB').crop(box).save(f'{OUT}/{name}.png')
print(len(crops), 'crops')
