"""Answer checks for node 309: every number the page shows, recomputed. Run: python tests.py answers 309"""
import math
sin = lambda d: math.sin(math.radians(d)); cos = lambda d: math.cos(math.radians(d))
h = lambda d: 12 - 10 * cos(d)
ok(5 * sin(30) == 2.5 or abs(5 * sin(30) - 2.5) < 1e-12, '309 remember: 5 m ladder at 30 deg reaches 2.5 m')
ok(abs(h(0) - 2) < 1e-9 and abs(h(180) - 22) < 1e-9, '309 hook: seat runs from 2 m to 22 m')
rises = [round(h(30 * i + 30) - h(30 * i), 2) for i in range(6)]
ok(rises == [1.34, 3.66, 5.0, 5.0, 3.66, 1.34] and abs(sum(h(30 * i + 30) - h(30 * i) for i in range(6)) - 20) < 1e-9, '309 guess: equal turns lift 1.34, 3.66, 5.00 ... (not steady), total 20 m')
ok(round(cos(150), 2) == -0.87 and abs(sin(150) - .5) < 1e-12, '309 unit circle / P1: 150 deg -> (-0.87, 0.5)')
ok(round(math.degrees(1), 1) == 57.3 and round(2 * math.pi, 2) == 6.28 and round(math.pi, 2) == 3.14, '309 radian 57.3 deg; full turn 6.28')
ok(abs(h(120) - 17) < 1e-9, '309 try: 120 deg -> 17 m')
ok(round(math.pi / 2, 2) == 1.57, '309 P2 quarter turn 1.57 rad')
ok(abs(h(90) - 12) < 1e-9 and 15 / 60 * 360 == 90, '309 P3 15 s = 90 deg -> 12 m')
sq = lambda t, m: sum(math.sin(2 * math.pi * k * t) / k for k in range(1, m + 1, 2)) * 4 / math.pi
ok(abs(sq(.25, 1) - 4 / math.pi) < 1e-9 and abs(sq(.25, 201) - 1) < .01, '309 break: odd sines stack toward a square wave')
