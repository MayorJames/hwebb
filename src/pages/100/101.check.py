"""Answer checks for node 101: every number the page shows, recomputed. Run: python tests.py answers 101"""
import math
from fractions import Fraction as Fr
from itertools import product

hops = [round(b - a, 2) for a, b in [(3.7, 3.8), (3.8, 3.9), (3.9, 4), (4, 5), (5, 10)]]
ok(abs(sum(hops) - (10 - 3.70)) < 1e-9 and round(10 - 3.70, 2) == 6.30, '101 hook change $6.30 by counting up')
ok(5 + 3 == 3 + 5 == 8 and 8 - 3 == 5 and 3 - 8 == -5, '101 order: + commutes, - does not')
ok({5 + 3, 3 + 5} == {8} and 8 - 3 == 5 and 8 - 5 == 3, '101 fact family')
ok(65 - 15 == 50 and 50 + 15 == 65, '101 guess apple 50c'); ok(sum(s - 20 for s in [23, 18, 21, 19]) == 1, '101 sack marks net +1')
ok(83 - 47 == 86 - 50 == 36, '101 slide 36'); ok(1000 - 997 == 3, '101 try 3')
p1 = [0.05, 0.50, 3, 10]; ok(abs(sum(p1) - 13.55) < 1e-9 and round(20 - 6.45, 2) == 13.55, '101 P1 $13.55')
ok(302 - 198 == 304 - 200 == 104, '101 P2 104'); ok(abs(2.4 + 0.6 - 3.0) < 1e-9, '101 P3 3.0 kg')
