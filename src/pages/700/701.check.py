"""Answer checks for node 701: every number the page shows, recomputed. Run: python tests.py answers 701"""
import math
from itertools import permutations, combinations
ok(6 * 7 == 42, '701 remember: 6 rows of 7 = 42')
ok(len(list(permutations('SVC'))) == 6 == 3 * 2 * 1, '701 hook: 6 cones (3 x 2 x 1)')
ok(len([(p, d) for p in range(3) for d in range(4)]) == 12, '701 tree: 3 pies x 4 drinks = 12 meals')
ok(math.factorial(8) == 40320 and 8 * 8 == 64 and abs(2250 - 2000) < 500, '701 guess: 8! = 40,320 (64 and ~2,000 are the slips)')
run = [math.prod(range(8, 8 - i, -1)) for i in range(1, 9)]
ok(run == [8, 56, 336, 1680, 6720, 20160, 40320, 40320], '701 reveal running product')
ok(len(list(permutations('ABCDE', 2))) == 20 and len(list(combinations('ABCDE', 2))) == 10, '701 choose: 20 seatings, 10 pairs')
ok(len(list(combinations(range(6), 2))) == 15 == 6 * 5 // 2, '701 try: 15 handshakes')
ok([math.comb(5, k) for k in range(6)] == [1, 5, 10, 10, 5, 1] and all(math.comb(r, c) == math.comb(r - 1, c - 1) + math.comb(r - 1, c) for r in range(1, 7) for c in range(1, r)), '701 triangle row 5 and the sum rule')
ok(10 ** 3 == 1000 and 10 * 9 * 8 == 720, '701 break: 1,000 codes with repeats, 720 without')
ok(10 * 9 * 8 == 720, '701 P1 720'); ok(math.comb(10, 3) == 120 == 720 // 6, '701 P2 120'); ok(26 * 26 * 10 * 10 == 67600, '701 P3 67,600')
