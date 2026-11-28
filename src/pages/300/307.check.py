"""Answer checks for node 307: every number the page shows, recomputed. Run: python tests.py answers 307"""
import math
from fractions import Fraction as Fr
from itertools import product

ts = 12 / math.tan(math.radians(34)); ps = 2 / math.tan(math.radians(34))
ok(abs(2 / ps - 12 / ts) < 1e-12 and round(ts, 1) == 17.8 and round(ps, 1) == 3.0, '307 shadows: 2/3.0 = 12/17.8')
ok(6 * 100 == 600 and (4 + 2) / (3 + 2) != 4 / 3 and 8 / 6 == 4 / 3, '307 plan x100; adding 2 breaks the shape')
ok(2 ** 2 == 4 and 2 ** 3 == 8, '307 guess paint 4 L; bales 8'); ok(round(25 * 1.8 / 3, 9) == 15, '307 try silo 15 m')
ok(360 / 7.2 == 50 and 50 * 5000 == 250000, '307 Eratosthenes 250,000 stadia'); ok(10 ** 3 / 10 ** 2 == 10, '307 ant strain x10')
ok(8 * 2500 / 100 == 200, '307 P1 200 m'); ok(.5 * 20 ** 2 == 200, '307 P2 200 m2'); ok(3 ** 3 == 27, '307 P3 27 times')
