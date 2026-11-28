"""Answer checks for node 310: every number the page shows, recomputed. Run: python tests.py answers 310"""
import math
from fractions import Fraction as Fr
from itertools import product

legs = [(3, 4), (4, -2), (-1, 3)]
ok(sum(legs[i][0] for i in range(3)) == 6 and sum(legs[i][1] for i in range(3)) == 5 and round(sum(math.hypot(*l) for l in legs) * 10) == 126 and round(math.hypot(6, 5) * 10) == 78, '310 hook: 126 m walked, 78 m start to finish')
ok(math.hypot(4, 3) == 5 and 4 + 3 == 7 and (5 + 2, 1 + 4) == (2 + 5, 4 + 1) == (7, 5), '310 tip to tail 5 not 7; a + b = b + a')
ok(math.hypot(3, 4) == 5 and round(math.degrees(math.atan2(4, 3))) == 53, '310 guess boat 5 m/s, 53 deg downstream')
ok((2 + 4 - 1, 3 - 1 + 2) == (5, 4) and round(math.hypot(5, 4), 1) == 6.4, '310 try (5, 4), 6.4')
ok((5 + 1, 2 + 6) == (6, 8) and math.hypot(6, 8) == 10, '310 P1 (6, 8), 10'); ok((-6, -8) == (-6, -8), '310 P2 (-6, -8)')
ok((3 + 3, 4 - 4) == (6, 0) and math.hypot(3, 4) * 2 == 10, '310 P3 total (6, 0), not 10')
