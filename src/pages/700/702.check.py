"""Answer checks for node 702: every number the page shows, recomputed. Run: python tests.py answers 702"""
from fractions import Fraction as F
from itertools import product, combinations
ok(3 * 2 * 1 == 6, '702 remember: 6 orders of 3 scoops')
ok(F(5, 200) == F(1, 40) and float(F(5, 200)) == .025, '702 hook raffle: 5/200 = 1/40 = 2.5%')
R = list(product(range(1, 7), repeat=2))
ok(len(R) == 36 and sum(1 for a, b in R if {a, b} == {5, 6}) == 2 and sum(1 for a, b in R if a == b == 6) == 1, '702 guess: a 5 and a 6 = 2/36, two 6s = 1/36 (not equal)')
counts = [sum(1 for a, b in R if a + b == t) for t in range(2, 13)]
ok(counts == [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1] and F(6, 36) == F(1, 6), '702 sums: 7 on 6 squares = 1/6; 2 and 12 once each; 11 twice')
x, rolls = 2026, []
for _ in range(600):
    x = x * 16807 % 2147483647; rolls.append(1 + x * 6 // 2147483647)
ok(abs(rolls.count(6) / 600 - 1 / 6) < .02, f'702 long run: {rolls.count(6)} sixes in 600 rolls, share {rolls.count(6) / 600:.3f} near 1/6')
ok(F(3, 10) == F(3, 10) and 1 - F(3, 10) == F(7, 10), '702 try: red 3/10, not red 7/10')
ok(F(sum(1 for a, b in R if a + b == 7), 36) == F(1, 6), '702 P1 sum 7 = 1/6')
ok(F(3, 8) == .375 and 1 - F(3, 8) == F(5, 8), '702 P2 spinner 3/8, 5/8')
pairs = list(combinations(range(5), 2))
ok(len(pairs) == 10 and F(sum(1 for p in pairs if 0 in p), len(pairs)) == F(2, 5), '702 P3 hold the winner 2/5')
