#!/usr/bin/env python3
"""Кадри -> клипове за началния екран. Кадрите са рендерирани направо в крайния размер
(компютър 1920x1080, телефон 1080x2160), без увеличаване.
"in" = кадри 0-91, "loop" = 92-163; кадър 164 е равен на 92, затова цикълът се затваря сам.
  python3 tools/encode.py vishna [kaisiya grozde]"""
import subprocess as sp, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
R = Path.home() / 'Desktop/CODING/lyato-video/render'
H = ROOT / 'assets/hero'
CRF = {'d': 24, 'm': 26}
N, LOOP = 164, 92
# без изричния bt709 червеното се измества към магента
VF = ('setsar=1,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,'
      'setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709')
X264 = ['-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-an', '-movflags', '+faststart']


def make(f, m):
    src = R / f'hd_{m}' / f'{f}_%03d.png'
    lack = [n for n in range(N) if not Path(str(src) % n).exists()]
    if lack:
        print('няма още кадри:', f, m, len(lack))
        return
    for part, a, n in (('in', 0, LOOP), ('loop', LOOP, N - LOOP)):
        sp.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-start_number', str(a), '-i', str(src),
                '-frames:v', str(n), '-vf', VF, '-crf', str(CRF[m]), *X264, str(H / f'{f}-{m}-{part}.mp4')], check=True)
    for n, name in [(LOOP, f'{f}-{m}')] + ([(18, f'vishna-{m}-start')] if f == 'vishna' else []):
        sp.run(['cwebp', '-quiet', '-q', '82', str(src) % n, '-o', str(H / f'{name}.webp')], check=True)
    print('готово', f, m, *(f'{p.name}:{p.stat().st_size // 1024}K' for p in sorted(H.glob(f'{f}-{m}*'))))


for f in sys.argv[1:] or ['vishna', 'kaisiya', 'grozde']:
    for m in 'dm':
        make(f, m)
