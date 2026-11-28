"""Answer checks for node 001: every number the page shows, recomputed. Run: python tests.py answers 001"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(3 + 7 == 10, '001 P1 x=7'); ok(7 + 5 == 12, '001 P2 n=7')
ok(len(list(product('RBY', repeat=2))) == 9, '001 P3 9 signals')
ok([b for b in range(20) if 8 + 4 == b + 5] == [7], '001 guess 8+4=__+5 -> 7')
