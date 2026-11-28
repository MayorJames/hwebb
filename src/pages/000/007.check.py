"""Answer checks for node 007: every number the page shows, recomputed. Run: python tests.py answers 007"""
from math import comb
ok(12 + 3 == 15, '007 remember: 3, 6, 9, 12 -> 15')
core = ['red', 'red', 'blue', 'yel']
ok(core[(50 - 1) % 4] == 'red' and 50 == 12 * 4 + 2, '007 hook: flag 50 is red (50 = 12 x 4 + 2)')
r = lambda n: 2 * n + 1
ok([r(n) for n in (1, 2, 3, 4)] == [3, 5, 7, 9], '007 grow: 3, 5, 7, 9 ropes')
ok(r(10) == 21 and r(20) == 41 and 2 * r(10) == 42 and r(100) == 201, '007 guess: 20 triangles -> 41 (doubling 21 gives 42)')
add = [3 + 2 * i for i in range(8)]; mul = [3 * 2 ** i for i in range(8)]
ok(add[-1] == 17 and mul[-1] == 384, '007 two kinds: by term 8, adding reaches 17, doubling 384')
ok([(i + 1) * (i + 2) // 2 for i in range(5)] == [1, 3, 6, 10, 15] and 10 * 11 // 2 == 55, '007 triangular numbers; 10 rows = 55')
f = [1, 1]
while len(f) < 12: f.append(f[-1] + f[-2])
ok(f[:8] == [1, 1, 2, 3, 5, 8, 13, 21] and abs(f[11] / f[10] - 1.618) < .001, '007 Fibonacci; ratio -> 1.618')
ok(4 + 99 * 3 == 301, '007 try: term 100 of 4, 7, 10 ... is 301')
mo = lambda k: comb(k, 4) + comb(k, 2) + 1
ok([mo(k) for k in range(1, 7)] == [1, 2, 4, 8, 16, 31], '007 break: Moser circle 1, 2, 4, 8, 16, 31')
ok(4 * 50 + 1 == 201, '007 P1 term 50 = 201'); ok(54 * 3 == 162, '007 P2 162'); ok(sum(range(1, 51)) == 1275 == 25 * 51, '007 P3 1,275')
