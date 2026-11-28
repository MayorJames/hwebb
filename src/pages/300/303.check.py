"""Answer checks for node 303: every number the page shows, recomputed. Run: python tests.py answers 303"""
import math
pi = math.pi
ok(round(3 + 1 / 7, 2) == 3.14, '303 remember: 3 1/7 ~ 3.14')
ok(round(pi * 1, 2) == 3.14, '303 hook: a 1 m wheel rolls 3.14 m a turn')
ok([round(pi * d, 2) for d in (.5, 1, 1.5)] == [1.57, 3.14, 4.71] and round(1 / pi * 100, 1) == 31.8, '303 same: 1.57, 3.14, 4.71 m; measuring wheel 31.8 cm')
lo = lambda m: m * math.sin(pi / m); hi = lambda m: m * math.tan(pi / m)
ok([round(lo(m), 4) for m in (6, 12, 24, 48, 96)] == [3.0, 3.1058, 3.1326, 3.1394, 3.1410] and [round(hi(m), 4) for m in (6, 12, 24, 48, 96)] == [3.4641, 3.2154, 3.1597, 3.1461, 3.1427], '303 Archimedes polygons 6..96')
ok(3 + 10 / 71 < pi < 3 + 1 / 7 and round(3 + 10 / 71, 4) == 3.1408 and round(3 + 1 / 7, 4) == 3.1429 and 3 + 10 / 71 < lo(96) and hi(96) < 3 + 1 / 7, '303 Archimedes 3 10/71 .. 3 1/7 = 3.1408 .. 3.1429 (contains the 96-gon values)')
R = 6.371e6
ok(round(1 / pi * 100, 1) == 31.8 and round(1 / (2 * pi) * 100, 1) == 15.9 and abs((2 * pi * R + 1) / (2 * pi) - R - 1 / (2 * pi)) < 1e-6, '303 guess rope: 15.9 cm whatever the radius')
ok(abs((2 * pi * .033 + 1) / (2 * pi) - .033 - .159) < .001, '303 tennis ball gets the same 15.9 cm')
ok(round(2 * pi * 5, 1) == 31.4 and round(pi * 25, 1) == 78.5, '303 try pen r=5: fence 31.4 m, grass 78.5 m2')
ok(8 * 8 == 64 and round(pi * 4.5 ** 2, 1) == 63.6 and round(256 / 81, 2) == 3.16 and 4 * (8 / 9) ** 2 == 256 / 81, '303 Rhind: 64 vs 63.6, pi ~ 256/81 = 3.16')
ok(round(40000 / 20000) == 2, '303 globe: equator 40,000 km around, 20,000 km across over the pole')
ok(round(pi * .7, 2) == 2.20 and round(100 * pi * .7) == 220, '303 P1 bike 220 m')
ok(round(2 * pi * 3, 1) == 18.8, '303 P2 pond 18.8 m')
ok(round(pi * 15 ** 2) == 707 and round(2 * pi * 10 ** 2) == 628, '303 P3 pizza 707 vs 628 cm2')
