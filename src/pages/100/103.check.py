"""Answer checks for node 103: every number the page shows, recomputed. Run: python tests.py answers 103"""
import math
from fractions import Fraction as Fr
from itertools import product

from fractions import Fraction as Fr
ok(Fr(1, 3) > Fr(1, 4) and abs(16 / 3 - 5.333) < .001 and 16 / 4 == 4, '103 hook third pound 5 1/3 oz > quarter 4 oz')
ok(all(Fr(1, a) > Fr(1, b) for a, b in [(2, 3), (3, 4), (4, 6), (6, 8)]), '103 more cuts, smaller slices')
ok(Fr(4, 4) == 1 and Fr(8, 4) == 2 and Fr(5, 4) == 1 + Fr(1, 4), '103 line 4/4=1, 5/4=1 1/4')
ok(Fr(1, 2) == Fr(2, 4) == Fr(3, 6) == Fr(4, 8), '103 equivalent halves'); ok(1 - Fr(2, 3) > 1 - Fr(3, 4) and Fr(3, 4) > Fr(2, 3) and Fr(9, 10) > Fr(7, 8), '103 try missing piece')
ok(Fr(1, 2) + Fr(1, 3) == Fr(5, 6) and Fr(2, 5) < Fr(1, 2), '103 guess 1/2+1/3=5/6; 2/5 < 1/2')
ok(Fr(3, 4) == Fr(3) / 4 == Fr(1, 2) + Fr(1, 4) and Fr(2, 5) == Fr(1, 3) + Fr(1, 15), '103 loaves 3/4 = 1/2 + 1/4; 2/5 = 1/3 + 1/15')
ok(abs((3.14159 * 1.9 ** 2 / 3) / (3.14159 / 2) - 2.4067) < .01, '103 break third of big cheese 2.4x')
ok(Fr(1, 4) + Fr(1, 6) == Fr(5, 12), '103 P1 5/12'); ok(Fr(5, 8) == Fr(1, 2) + Fr(1, 8), '103 P2 5/8 = 1/2 + 1/8'); ok(Fr(2, 5) > Fr(3, 8) and Fr(3, 8) == Fr(15, 40), '103 P3 2/5 > 3/8')
