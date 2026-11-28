"""Answer checks for node 109: every number the page shows, recomputed. Run: python tests.py answers 109"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(5 + 3 * 2 == 11 and (5 + 3) * 2 == 16, '109 hook scientific 11, basic (left to right) 16')
ok(2 * 3 ** 2 == 18 and (2 * 3) ** 2 == 36, '109 powers 18 vs 36'); ok(12 / 3 * 2 == 8 and 10 - 4 + 3 == 9, '109 left to right 8 and 9')
ok(6 / 2 * 3 == 9 and 6 / (2 * 3) == 1, '109 guess 9 (not 1)'); ok(8 / 2 * (2 + 2) == 16 and 8 / (2 * (2 + 2)) == 1, '109 viral 16 or 1')
ok((3 + 9) / 4 == 3 and 20 - 2 * 3 + 4 ** 2 / 8 == 16, '109 bar 3; try 16'); ok((7 - 2) ** 2 * 4 + 1 == 101, '109 names 101')
ok(2 + 4 * (7 - 2) ** 2 / 10 == 12, '109 P1 12'); ok(3 * 4 + 2 * 6 - 5 == 19, '109 P2 19')
toks = ['2', '+', '3', '*', '4', '-', '1']; nums = [0, 2, 4, 6]
vals = {eval(''.join(toks[:i] + ['('] + toks[i:j + 1] + [')'] + toks[j + 1:])) for a, i in enumerate(nums) for j in nums[a + 1:]}
ok(vals == {19, 11, 13} and eval('(2+3)*4-1') == 19, '109 P3 (2+3)x4-1 is the only 19')
