"""Answer checks for node 801: every number the page shows, recomputed. Run: python tests.py answers 801"""
import math
from fractions import Fraction as Fr
from itertools import product

pos = lambda t: .5 * .2 * t * t
gaps = [round((pos(k) - pos(k - 1)) * 100) for k in range(1, 6)]
ok(gaps == [10, 30, 50, 70, 90] and [round(pos(k) * 100) for k in range(1, 5)] == [10, 40, 90, 160], '801 ramp gaps 1:3:5:7, totals squares')
ok(round(.2 * 5, 2) == 1.0 and round(pos(5), 2) == 2.5, '801 after 5 s: 2.5 m, 1.0 m/s')
ok(.8 - .2 * 4 == 0 and round(.8 * 4 - .1 * 16, 9) == 1.6 and round(.8 * 8 - .1 * 64, 9) == 0, '801 guess: up-ramp stops at 4 s (a still -0.2), 1.6 m up, back at 8 s')
ok(.5 * 4 * .8 == round(pos(4), 9) == 1.6, '801 area under speed = distance (1.6 m)'); ok(1.5 / 3 == .5 and .5 * 3 * 1.5 == 2.25, '801 try trolley 0.5 m/s2, 2.25 m')
ok(2 * 5 == 10 and .5 * 5 * 10 == 25, '801 P1 10 m/s, 25 m'); ok(round(1.2 / .3, 9) == 4, '801 P2 4 s'); ok(sum(5 * (2 * k - 1) for k in range(1, 7)) == 180 == 5 * 36, '801 P3 180 cm')
