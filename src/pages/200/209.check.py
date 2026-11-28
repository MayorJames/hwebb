"""Answer checks for node 209: every number the page shows, recomputed. Run: python tests.py answers 209"""
import math
from fractions import Fraction as Fr
from itertools import product

mm = lambda f: 0.1 * 2 ** f
ok(2 ** 7 == 128 and abs(mm(7) - 12.8) < 1e-9, '209 hook 7 folds: 128 layers, 1.3 cm')
ok(2 ** 9 < 1 + 100 * 9 and 2 ** 10 > 1 + 100 * 10, '209 race: doubling passes adding at step 10')
ok(mm(41) / 1e6 < 384400 < mm(42) / 1e6 and round(mm(42) / 1e6) == 439805, '209 guess Moon at 42 folds')
ok(90 < mm(20) / 1000 < 110 and 100 < mm(30) / 1e6 < 110, '209 20 folds ~100 m, 30 folds ~100 km')
ok(round(1000 * 1.1 ** 30) == 17449 and 1000 + 100 * 30 == 4000, '209 savings $17,449 vs $4,000')
ok(round(10000 * .8 ** 10) == 1074 and 10000 * .2 == 2000 and round(8000 * .2) == 1600, '209 lathe decay')
ok(2 ** 10 == 1024 and abs(math.log2(1000) - 9.97) < .01 and 2 ** (3 + 4) == 8 * 16 == 128, '209 logs: 10 doublings; Napier 8x16')
ok(72 / 6 == 12 and abs(math.log(2) / math.log(1.06) - 11.9) < .05, '209 try rule of 72: 11.9 years')
ok(50 * 2 ** 6 == 3200, '209 P1 3,200'); ok(round(10000 * .8 ** 3) == 5120, '209 P2 $5,120'); ok(72 / 8 == 9 and round(2000 * 1.08 ** 18) == 7992, '209 P3 9 years, ~$8,000')
