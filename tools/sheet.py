"""Contact sheet of page screenshots: python tools/sheet.py 101 L 0 6 out.png (reads shots/ next to this repo)"""
import sys
from PIL import Image
from pathlib import Path
code, tag, a, b, out = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
files = sorted((Path(__file__).resolve().parent.parent / 'shots').glob(f'{code}-{tag}-*.png'))[a:b]
ims = [Image.open(f) for f in files]
sc = .5 if tag == 'L' else .5
ims = [i.resize((int(i.width * sc), int(i.height * sc))) for i in ims]
cols = 2 if tag == 'L' else 4
w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
o = Image.new('RGB', (cols * (w + 6), rows * (h + 6)), 'white')
for k, im in enumerate(ims): o.paste(im, ((k % cols) * (w + 6), (k // cols) * (h + 6)))
o.save(out); print(out, [f.name for f in files])
