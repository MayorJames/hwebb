"""Answer checks for node 308: every number the page shows, recomputed. Run: python tests.py answers 308"""
import math
tan = lambda d: math.tan(math.radians(d)); sin = lambda d: math.sin(math.radians(d)); cos = lambda d: math.cos(math.radians(d))
ok(round(2 / 3 * 30) == 20, '308 remember: pole 2 m / 3 m shadow, tower shadow 30 m -> 20 m')
ok(round(tan(35), 2) == 0.70 and round(30 * tan(35), 1) == 21.0 and round(30 * tan(35) + 1.5, 1) == 22.5, '308 hook tree: 30 x tan 35 = 21.0 m, +1.5 m tripod = 22.5 m')
ok([round(r * tan(35), 1) for r in (10, 20, 30)] == [7.0, 14.0, 21.0], '308 same shape: rises 7.0, 14.0, 21.0 for runs 10, 20, 30')
ok([round(tan(d), 2) for d in range(10, 90, 10)] == [0.18, 0.36, 0.58, 0.84, 1.19, 1.73, 2.75, 5.67] and abs(tan(45) - 1) < 1e-12, '308 table 10..80 deg; 45 deg = 1.00')
ok(round(20 * tan(30), 1) == 11.5 and round(20 * tan(60), 1) == 34.6 and abs(tan(60) / tan(30) - 3) < 1e-9, '308 guess towers: 11.5 m and 34.6 m, three times (not twice)')
ok(round(5 * sin(60), 2) == 4.33 and abs(5 * cos(60) - 2.5) < 1e-9 and round(sin(60), 2) == 0.87, '308 ladder at 60: 4.33 m up, 2.5 m out')
ok(abs(40 * sin(30) - 20) < 1e-9, '308 try kite: 40 x sin 30 = 20 m')
ok(sin(89.5) < 1 and round(tan(89.5)) == 115 and tan(89.9) > 500, '308 break: tan blows up near 90, sin stays under 1')
ok(round(25 * tan(40), 1) == 21.0 and round(tan(40), 3) == 0.839, '308 P1 flagpole 21.0 m')
ok(round(6 * sin(70), 2) == 5.64 and round(sin(70), 3) == 0.940, '308 P2 ladder 5.64 m')
ok(round(math.degrees(math.atan(1 / 12)), 2) == 4.76, '308 P3 ramp 4.76 deg')
