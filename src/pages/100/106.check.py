"""Answer checks for node 106: every number the page shows, recomputed. Run: python tests.py answers 106"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(5 / 2 == 2.5 and 13 / 5 == 2.6 and 5 / 2 < 13 / 5, '106 hook small bag $2.50/kg beats $2.60/kg')
ok([(3 * g, 2 * g) for g in (1, 2, 3)] == [(3, 2), (6, 4), (9, 6)], '106 scale 3:2 = 6:4 = 9:6')
ok(6 / 4 * 6 == 9 and 6 + 2 == 8 and 6 / 4 != 8 / 6, '106 guess soup 9 (8 keeps the gap, not the ratio)')
ok(abs(13 / 5 * 3 - 7.8) < 1e-9 and abs(13 * 8 / 5 - 20.8) < 1e-9, '106 unit rate $7.80; rule of three $20.80')
ok(10 // 5 * 2 == 4 and 10 // 5 * 3 == 6, '106 try 4 blue 6 white'); ok(8 * (600 / 200) ** 2 == 72, '106 break square field 72 h')
ok(abs(13 / 5 * 8 - 20.8) < 1e-9, '106 P1 $20.80'); ok(15 // 3 * 2 == 10, '106 P2 10 limes'); ok(9 / .75 == 12 and 15 / 1.2 == 12.5, '106 P3 750 g at $12/kg')
