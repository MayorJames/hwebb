"""Answer checks for node 004: every number the page shows, recomputed. Run: python tests.py answers 004"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(307 == 3 * 100 + 7, '004 P1 307'); ok(4 * 100 + 17 == 417, '004 P2 417'); ok(int(str(2407)[1]) * 100 == 400, '004 P3 400'); ok(3 * 100 + 12 * 10 + 5 == 425, '004 guess 425')
