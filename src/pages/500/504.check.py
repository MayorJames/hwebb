"""Answer checks for node 504: every number the page shows, recomputed. Run: python tests.py answers 504"""
import math
def hill(x, y):
    dx, dy = x - 3.5, y - 3.6
    return 10 + 110 * math.exp(-(dx * dx / (1.2 if dx < 0 else 6) + dy * dy / 1.2)) + 60 * math.exp(-((x - 7.4) ** 2 + (y - 1.9) ** 2) / 1.4)
def grad(x, y, e=1e-4): return ((hill(x + e, y) - hill(x - e, y)) / (2 * e), (hill(x, y + e) - hill(x, y - e)) / (2 * e))
P = (5.0, 4.3); gx, gy = grad(*P)
sl = lambda d: (gx * math.cos(math.radians(d)) + gy * math.sin(math.radians(d))) / 200
sa = math.degrees(math.atan2(3.6 - 4.3, 3.5 - 5.0)); ga = math.degrees(math.atan2(gy, gx))
ok(round(hill(*P)) == 60 and round(sl(270) * 100) == 29 and round(sl(90) * 100) == -29 and round(sl(0) * 100) == -13, '504 hook: 60 m; south +29, north -29, east -13 per 100 m')
ok(round(math.hypot(gx, gy) / 200 * 100) == 32 and round(sl(sa) * 100) == 24 and round(abs((ga - sa + 540) % 360 - 180)) == 42, '504 guess: steepest 32 per 100 m across the contour; toward summit 24; 42 deg apart')
ok(abs(sl(ga + 90)) < 1e-9, '504 reveal: zero slope along the contour (perpendicular to the gradient)')
ok(round(hill(7.4, 1.9)) == 71 and round(hill(6.41, 2.97)) == 42 and math.hypot(*grad(6.41, 2.97)) < .2, '504 flat: knoll 71 m, pass 42 m (gradient ~0)')
ok(abs(math.hypot(.3, .4) - .5) < 1e-12 and round(math.degrees(math.atan2(.4, .3))) == 53, '504 try: 0.3 and 0.4 -> 0.5 at 53 deg')
x, y = 7.0, 1.0
for _ in range(300):
    g = grad(x, y); m = math.hypot(*g)
    if m < .3: break
    x += g[0] / m * .03; y += g[1] / m * .03
ok(round(hill(x, y)) == 71, '504 break: steepest ascent from (7, 1) stops on the 71 m knoll')
ok((-2 * 3, -2 * 4) == (-6, -8) and math.hypot(6, 8) == 10, '504 P1 gradient (-6, -8), steepest 10')
ok(-6 * 4 + -8 * -3 == 0, '504 P2 zero slope along (4, -3)')
ok(round(.5 * math.cos(math.radians(45)), 2) == .35, '504 P3 0.35')
