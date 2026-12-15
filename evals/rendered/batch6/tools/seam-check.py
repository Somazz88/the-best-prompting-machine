# Post-hoc: mean absolute difference between consecutive frames of a 9 s recording (record9.mjs, 270 frames).
# Prints the typical frame-to-frame change and the largest change around the 8 s loop point.
import sys
from PIL import Image, ImageChops, ImageStat
for n in sys.argv[1:]:
    d, prev = [], None
    for i in range(200, 271):
        im = Image.open(f'seam/{n}/{i:04d}.jpg').convert('L')
        if prev is not None:
            d.append((i, ImageStat.Stat(ImageChops.difference(im, prev)).mean[0]))
        prev = im
    body = [v for i, v in d if i < 236 or i > 244]
    seam = max(d[34:44], key=lambda x: x[1])
    print(n, 'typical %.2f (max %.2f)' % (sum(body) / len(body), max(body)), ' seam max %.2f at frame %d' % (seam[1], seam[0]))
