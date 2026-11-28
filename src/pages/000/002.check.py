"""Answer checks for node 002: every number the page shows, recomputed. Run: python tests.py answers 002"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(len(list(range(7))[::-1]) == 7, '002 P1 7 either order'); ok(3 * 5 + 3 == 18, '002 P2 tally 18')
ok((12 - 1) * 3 == 33, '002 P3 pier 33 m'); ok(len(list(zip(range(10), range(1, 10)))) == 9, '002 guess 10 crates -> 9 ropes')
