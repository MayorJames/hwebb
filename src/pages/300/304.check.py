"""Answer checks for node 304: every number the page shows, recomputed. Run: python tests.py answers 304"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(2 * (10 + 6) == 32 and 10 * 6 == 60 and 6 * 4 == 24, '304 hook fence 32 m, grass 60 m2; 6x4 = 24')
ok(2 * (10 + 10) == 2 * (18 + 2) == 40 and 10 * 10 == 100 and 18 * 2 == 36 and max(w * (20 - w) for w in range(21)) == 100, '304 guess same fence: square 100 vs strip 36')
ok(8 * 5 / 2 == 20 and 4 * 3 * 2 == 24, '304 triangle 20; bin 24 m3'); ok(66 * 660 == 43560 and 66 * 66 * 10 == 43560 and abs(10 ** .5 - 3.16) < .01, '304 acre = 10 square chains')
ok(12 * 8 == 96 and 96 * 4 == 384, '304 try 96 and 384 slabs')
ok(10 * 6 - 4 * 3 == 48, '304 P1 48'); ok(8 * 5 / 2 == 20, '304 P2 20'); ok(50 * 40 * 30 / 1000 == 60, '304 P3 60 litres')
