"""Answer checks for node 003: every number the page shows, recomputed. Run: python tests.py answers 003"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(11 - 3 == 8, '003 P1 rise 8'); ok((4 + 18) / 2 == 11, '003 P2 halfway 11'); ok(750 / 1000 == 0.75, '003 P3 3/4')
f = (1e6 - 1e3) / (1e9 - 1e3); ok(abs(f - 0.001) < 0.0001, f'003 guess million at {f:.4%}'); ok(15 / 100 < 1 / 6, '003 break 15 under a sixth')
