"""Answer checks for node 305: every number the page shows, recomputed. Run: python tests.py answers 305"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(3 - (-2) == 5, '305 remember -2 to 3 is 5'); ok((3, 5) != (5, 3), '305 order matters')
ok(len([(i, j) for i in range(4) for j in range(4)]) == 16 and 3 * 3 == 9, '305 guess 16 crossings vs 9 squares')
ok(8 - 2 == 6 and 5 - 1 == 4 and (6 + 4) * 10 == 100, '305 well to shed: 6 + 4 = 10 units = 100 m')
ok(all(y == x + 1 for x, y in [(0, 1), (1, 2), (2, 3)]) and (1, 4) == (1, 4), '305 rule y = x + 1; fourth corner (1, 4)')
ok(abs(111.32 * math.cos(math.radians(60)) - 55.7) < .1 and round(111.32 * math.cos(math.radians(75))) == 29, '305 1 degree east: ~56 km at 60, 29 km at 75')
ok(4 - (-2) + 5 - 1 == 10, '305 P1 10 units'); ok(5 * 5 == 25, '305 P2 (0,5), 25'); ok(5 * 3 == 15, '305 P3 15 points')
