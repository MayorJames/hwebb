"""Answer checks for node 201: every number the page shows, recomputed. Run: python tests.py answers 201"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(4 * 60 + 180 == 420 and 4 * 100 + 180 == 580, '201 hook 4b+180 at 60 and 100')
ok(all(3 * b + 2 * b == 5 * b for b in range(200)) and 4 * 60 == 240 and 60 + 4 == 64, '201 like terms; 4b vs b+4')
ok(all(6 * h == 6 * h and (6 * (6 * h) == h) == (h == 0) for h in range(1, 50)), '201 guess S=6H holds, 6S=H fails')
ok([3 * k + 1 for k in range(1, 6)] == [4, 7, 10, 13, 16] and 3 * 10 + 1 == 31 and 3 * 100 + 1 == 301, '201 frame 3n+1')
ok([x for x in range(-10, 11) if x + 3 == 5] == [2] and all(x + x == 2 * x for x in range(-10, 11)), '201 one number vs every number')
ok(4 * 75 + 180 == 480, '201 P1 480'); ok(all(3 * b + 5 + 2 * b + s_ + 4 == 5 * b + s_ + 9 for b in range(9) for s_ in range(9)), '201 P2 5b+s+9'); ok(4 * 3 == 12, '201 P3 L=4T')
