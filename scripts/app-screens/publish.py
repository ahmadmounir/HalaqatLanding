# Turns the captures into the light pictures of the page (WebP, quality 80):
# - phone screens (390 CSS px wide) -> 540 px wide, the height kept (the staff screens 390x722 -> 540x1000, the frame's own
#   proportions 0.54, so nothing is cropped and no byte is wasted);
# - the two desktop screens (dashboard, dashboard-form; 1220x760 CSS px) -> 1220x760.
# python publish.py <capture folder> [--lang ar|en|tr] [names...]
#   (default names: every staff-*.png in the folder; Arabic goes to public/lp/, English / Turkish to public/lp/<lang>/)
import glob, os, sys
from PIL import Image

args = sys.argv[1:]
lang = 'ar'
if '--lang' in args:
    i = args.index('--lang')
    lang = args[i + 1]
    del args[i:i + 2]
src, names = args[0], args[1:]
names = names or [os.path.basename(p)[:-4] for p in sorted(glob.glob(os.path.join(src, 'staff-*.png')))]
dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'lp', *([] if lang == 'ar' else [lang]))
os.makedirs(dst, exist_ok=True)
for n in names:
    im = Image.open(os.path.join(src, n + '.png')).convert('RGB')
    w = 1220 if n.startswith('dashboard') else 540
    h = round(im.height * w / im.width)
    im = im.resize((w, h), Image.LANCZOS)
    out = os.path.join(dst, n + '.webp')
    im.save(out, 'WEBP', quality=80, method=6)
    print(f'{lang}/{n}.webp {w}x{h} {os.path.getsize(out) // 1024} KB')
