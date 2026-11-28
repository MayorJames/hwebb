"""Answer checks for node 302: every number the page shows, recomputed. Run: python tests.py answers 302"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(3 ** 2 + 4 ** 2 == 5 ** 2 and 9 + 16 == 25, '302 hook 3-4-5, squares 9 + 16 = 25')
ok(all((a + b) ** 2 - 4 * (a * b / 2) == a * a + b * b for a, b in [(3, 4), (5, 12), (2, 7)]), '302 proof: box minus 4 triangles = a2 + b2')
ok((10 ** 2 - 6 ** 2) ** .5 == 8 and 10 - 6 == 4 and abs((10 ** 2 + 6 ** 2) ** .5 - 11.66) < .01, '302 guess ladder 8 m (4 and 11.7 are the slips)')
ok(abs(52 ** .5 - 7.21) < .01 and 6 + 4 == 10, '302 grid well-shed 7.21 vs 10'); ok((8 ** 2 + 6 ** 2) ** .5 == 10, '302 try plot diagonals 10 m')
ok(all(a * a + b * b == c * c for a, b, c in [(119, 120, 169), (3367, 3456, 4825), (4601, 4800, 6649)]), '302 Plimpton 322 rows')
lc = lambda a, b, d: (a * a + b * b - 2 * a * b * math.cos(math.radians(d))) ** .5
ok(abs(lc(3, 4, 90) - 5) < 1e-9 and lc(3, 4, 60) ** 2 < 25 < lc(3, 4, 120) ** 2 and round(lc(3, 4, 120), 2) == 6.08, '302 break: only 90 deg gives 25')
ok(abs((1.2 ** 2 + .9 ** 2) ** .5 - 1.5) < 1e-9, '302 P1 1.5 m'); ok(7 ** 2 + 24 ** 2 == 25 ** 2, '302 P2 7-24-25'); ok(round(145 ** .5, 2) == 12.04, '302 P3 12.04 m')
