"""Answer checks for node 107: every number the page shows, recomputed. Run: python tests.py answers 107"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(4 ** 3 == 64 == 16 * 4 and [a * a for a in range(1, 6)] == [1, 4, 9, 16, 25] and [a ** 3 for a in (1, 2, 3)] == [1, 8, 27], '107 cube stack 64; squares; cubes')
ok(2 ** 5 == 32 and 2 * 5 == 10 and 2 ** 3 * 2 ** 2 == 2 ** 5, '107 2^5 = 32; powers add')
ok([5 ** e for e in (3, 2, 1, 0)] == [125, 25, 5, 1] and 5 ** -1 == 0.2, '107 guess 5^0 = 1 by the pattern')
ok(abs(1 + 24 / 60 + 51 / 3600 + 10 / 216000 - 1.41421296) < 1e-8, '107 YBC 7289 = 1.41421296'); ok(7 < 50 ** .5 < 8 and round(50 ** .5, 2) == 7.07, '107 try sqrt 50 = 7.07')
ok(3 ** 4 == 81, '107 P1 81'); ok(2 ** 3 * 2 ** 4 == 2 ** 7 == 128, '107 P2 128'); ok(5 ** 3 == 125 and 125 - 25 == 100, '107 P3 125, 100')
