# usage: python3 1-5/tools/tile.py out.jpg cols img1 img2 ...   (tiles 960x540 stills at half size, 2px gaps)
import sys
from PIL import Image
out, cols, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
ims = [Image.open(f).resize((480, 270)) for f in files]
rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * 482, rows * 272), 'white')
for i, im in enumerate(ims): sheet.paste(im, ((i % cols) * 482, (i // cols) * 272))
sheet.save(out, quality=85)
