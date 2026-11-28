"""Answer checks for node 102: every number the page shows, recomputed. Run: python tests.py answers 102"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(sum([6] * 5) == 5 * 6 == 30 and sum([6] * 4) == 4 * 6 == 6 * 4 == 24, '102 rows: 5x6=30, 4x6=6x4=24')
ok(7 * 6 == 5 * 6 + 2 * 6 == 42, '102 split 7x6=30+12'); ok(23 * 14 == 20 * 10 + 3 * 10 + 20 * 4 + 3 * 4 == 322, '102 field 23x14=322')
ok(12 // 3 == 4 and 12 % 3 == 0 and len(range(0, 12, 3)) == 4, '102 share and pack 12/3=4')
ok(-(-50 // 12) == 5 and divmod(50, 12) == (4, 2), '102 guess 50 eggs -> 5 cartons'); ok(-(-1128 // 36) == 32 and divmod(1128, 36) == (31, 12), '102 NAEP buses 32')
ok(12 * (1 + 4 + 8) == 12 + 48 + 96 == 156, '102 Egyptian doubling 13x12=156'); ok(12 * 0.5 == 6 and 12 * 2 == 24, '102 half a kilo $6')
ok(6 * 14 == 60 + 24 == 84, '102 P1 84'); ok(-(-75 // 12) == 7, '102 P2 7 cartons'); ok(7 * 30 + 4 == 214 and divmod(214, 12) == (17, 10), '102 P3 214 eggs, 17 dozen')
