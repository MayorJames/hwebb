"""Answer checks for node 204: every number the page shows, recomputed. Run: python tests.py answers 204"""
import math
from fractions import Fraction as Fr
from itertools import product

f2 = lambda x: 2 * x + 1
ok([f2(x) for x in (1, 2, 3, 4)] == [3, 5, 7, 9] and f2(3) == 7, '204 machine 2x+1')
ok({round(v / 10) * 10 for v in (18, 23)} == {20} and {round(v / 10) * 10 for v in (27, 34)} == {30} and round(36 / 10) * 10 == 40, '204 rounding saw: many in, one out')
tide = lambda t: 2.05 + 1.45 * math.cos(2 * math.pi * (t - 12) / 12.42)
ok(len([t for t in range(2400) if (tide(t / 100) - 2) * (tide(t / 100 + .01) - 2) < 0]) == 4, '204 guess: 2 m reached four times a day')
ok(f2(3) == 7 and 2 * (3 + 1) == 8, '204 chain: order matters (7 vs 8)'); ok([3 * x + 1 for x in (4, 5, 6, 10)] == [13, 16, 19, 31], '204 try 3x+1, 10 -> 31')
ok(3 * 5 - 2 == 13 and 3 * 0 - 2 == -2, '204 P1 13 and -2'); ok((11 + 3) / 2 == 7 and 2 * 7 - 3 == 11, '204 P2 input 7')
