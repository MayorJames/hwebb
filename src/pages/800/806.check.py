"""Answer checks for node 806: every number the page shows, recomputed. Run: python tests.py answers 806"""
import math
g = 9.81; T = lambda L: 2 * math.pi * math.sqrt(L / g)
def agm(a, b):
    for _ in range(30): a, b = (a + b) / 2, math.sqrt(a * b)
    return a
big = lambda a0: 1 / agm(1, math.cos(a0 / 2))
ok([2 * m for m in (1, 2, 3)] == [2, 4, 6], '806 Hooke: 1, 2, 3 kg stretch 2, 4, 6 cm')
ok(round(T(1), 2) == 2.01, '806 guess/reveal: 1 m pendulum 2.01 s for both bobs (no mass in the formula)')
ok(round(T(.25), 2) == 1.0 and abs(T(1) / T(.25) - 2) < 1e-12, '806 length: 25 cm 1.00 s; 4 x length -> 2 x time')
ok(round(g * (2 / (2 * math.pi)) ** 2, 3) == .994, '806 try: 2 s clock pendulum is 0.994 m')
ok(round((big(math.radians(10)) - 1) * 100, 1) == .2 and round((big(math.radians(60)) - 1) * 100, 1) == 7.3 and round((big(math.radians(90)) - 1) * 100, 1) == 18.0, '806 break: +0.2% at 10 deg, +7.3% at 60, +18.0% at 90')
ok(abs(10 * 3 / 6 - 5) < 1e-12 and 6 / .03 == 200, '806 P1 5 cm; k = 200 N/m')
ok(1 / 2 == .5, '806 P2 0.5 Hz')
ok(round(T(.5), 2) == 1.42 and round(T(2), 2) == 2.84, '806 P3 1.42 s -> 2.84 s')
