"""Answer checks for node 507: every number the page shows, recomputed. Run: python tests.py answers 507"""
import math
K = -math.log(.9)
temp = lambda t: 5 + 80 * math.exp(-K * t)
def euler(h, tend, y=85.0):
    for _ in range(round(tend / h)): y += h * -K * (y - 5)
    return y
ok(abs(temp(1) - 77) < 1e-9 and round(temp(2), 1) == 69.8, '507 hook/rule: 85 -> 77 -> 69.8 on the minute (a tenth of the gap)')
drops = [80 * .9 ** m * .1 for m in range(4)]
ok([round(d, 1) for d in drops] == [8.0, 7.2, 6.5, 5.8], '507 guess: drops 8.0, 7.2 (not 8 again), 6.5, 5.8')
ok(all(abs(5 + (y0 - 5) * math.exp(-K * 60) - 5) < .2 for y0 in (85, 45, 0)), '507 field: cocoa, soup and stream water all head to 5 C')
ok([round(euler(h, 10), 1) for h in (2, 1, .5)] == [29.5, 31.3, 32.1] and round(temp(10), 1) == 32.9, '507 Euler at 10 min: 29.5, 31.3, 32.1; true 32.9')
ok(90 - .1 * 70 == 83 and round(83 - .1 * 63, 1) == 76.7, '507 try tea: 83 C then 76.7 C')
ok(180 - .2 * 160 == 148 and round(148 - .2 * 128, 1) == 122.4, '507 P1 bread 148 then 122.4 C')
ok(round(1000 * 1.1 * 1.1) == 1210, '507 P2 bacteria 1,210')
ok(-K * (5 - 5) == 0, '507 P3 equilibrium at 5 C (rate zero)')
