"""Answer checks for node 207: every number the page shows, recomputed. Run: python tests.py answers 207"""
h = lambda t: 20 * t - 5 * t * t
ok(3 + 2 * 4 == 11, '207 remember: taxi $11')
ok(h(2) == 20 and max(h(t / 100) for t in range(401)) == 20 and h(4) == 0, '207 hook: top 20 m at 2 s, lands at 4 s')
ok([2 * i - 1 for i in range(1, 5)] == [1, 3, 5, 7] and [sum(2 * i - 1 for i in range(1, k + 1)) for k in range(1, 5)] == [1, 4, 9, 16], '207 odd numbers stack into squares')
ok(h(1) == 15 and h(2) == 20 and h(3) == 15 and 20 + 5 == 25, '207 guess: 15 m at 3 s (25 is the straight-line slip)')
hs = [h(t) for t in range(5)]; d1 = [b - a for a, b in zip(hs, hs[1:])]; d2 = [b - a for a, b in zip(d1, d1[1:])]
ok(hs == [0, 15, 20, 15, 0] and d1 == [15, 5, -5, -15] and set(d2) == {-10}, '207 reveal: changes +15 +5 -5 -15, change of change -10')
ok(all(abs(h(t / 10) - (20 - 5 * (t / 10 - 2) ** 2)) < 1e-9 for t in range(41)) and h(1) == h(3), '207 vertex form 20 - 5(t-2)^2, mirror at t = 2')
ok(all(abs(h(t / 10) - 5 * (t / 10) * (4 - t / 10)) < 1e-9 for t in range(41)), '207 roots: 5t(4 - t), t = 0 and 4')
ok(3 ** 2 + 10 * 3 == 39 and 39 + 25 == 64 == 8 ** 2 and 8 - 5 == 3, '207 complete the square: x^2 + 10x = 39 -> x = 3')
g = lambda t: 15 * t - 5 * t * t
ok(g(3) == 0 and g(1.5) == 11.25 and max(g(t / 100) for t in range(301)) == 11.25, '207 try: lands 3 s, top 11.25 m at 1.5 s')
ok(.5 ** 2 + .5 == .75, '207 history: BM 13901 "a square and its side make 3/4" -> side 1/2')
ok({x for x in range(-10, 11) if x * x - 5 * x + 6 == 0} == {2, 3}, '207 P1 x = 2, 3')
ok(min((x / 10 - 3) ** 2 + 1 for x in range(61)) == 1, '207 P2 vertex (3, 1)')
ok([w for w in range(1, 20) if w * (w + 2) == 48] == [6], '207 P3 width 6 m')
