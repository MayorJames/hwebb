"""Answer checks for node 802: every number the page shows, recomputed. Run: python tests.py answers 802"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(3 ** 2 / (2 * 3) == 1.5 and 3 ** 2 / (2 * .15) == 30, '802 hook: floor 1.5 m vs dolly 30 m')
ok(300 - 300 == 0 and 200 - 200 == 0, '802 balanced pulls; guess friction = push = 200 N at steady speed')
ok(20 / 10 == 2 and 20 / 20 == 1, '802 F = ma: 2 and 1 m/s2'); ok(30 * 1.2 == 60 * .6, '802 third law: equal and opposite, 1.2 vs 0.6 m/s')
ok(round(50 * 9.8) == 490 and round((600 - 490) / 50, 1) == 2.2, '802 hoist 490 N; try 2.2 m/s2')
ok(30 / 6 == 5, '802 P1 5 m/s2'); ok((15 - 7) / 4 == 2, '802 P2 2 m/s2'); ok(round(70 * 9.8) == 686 and round(70 * 9.8 + 70) == 756, '802 P3 686 N, 756 N')
