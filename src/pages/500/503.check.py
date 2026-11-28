"""Answer checks for node 503: every number the page shows, recomputed. Run: python tests.py answers 503"""
import math
def hill(x, y):
    dx, dy = x - 3.5, y - 3.6
    return 10 + 110 * math.exp(-(dx * dx / (1.2 if dx < 0 else 6) + dy * dy / 1.2)) + 60 * math.exp(-((x - 7.4) ** 2 + (y - 1.9) ** 2) / 1.4)
def slope(x, y, e=1e-4):
    return math.hypot((hill(x + e, y) - hill(x - e, y)) / (2 * e), (hill(x, y + e) - hill(x, y - e)) / (2 * e)) / 200
ok(round(hill(3.5, 3.6)) == 120 and 60 < hill(7.4, 1.9) < 80, '503 map: summit 120 m; knoll inside the 60 m line')
ok(round(hill(2.0, 3.6)) == 27 and round(2.0 * .2, 1) == .4 and round(3.6 * .2, 1) == .7, '503 machine: east 0.4 km, north 0.7 km -> 27 m')
B, A, C = (2.75, 3.6), (5.6, 3.6), (4.0, 3.6)
ok(round(slope(*B) * 100) == 43 and round(20 / slope(*B)) == 46, '503 guess: B climbs 43 m per 100 m, 20 m rise in 46 m')
ok(round(slope(*A) * 100) == 18 and round(20 / slope(*A)) == 114, '503 reveal: A climbs 18 m per 100 m, 20 m rise in 114 m')
ok(round(slope(*C) * 100) == 9 and slope(*B) > slope(*A) > slope(*C), '503 reveal: C near the top 9 m per 100 m; B > A > C')
lo, hi = 3.5, 7.0
for _ in range(60):
    x = (lo + hi) / 2
    if hill(x, 4.4) > 70: lo = x
    else: hi = x
ok(round(hill(x, 4.4)) == 70 and 60 < hill(x, 4.4) < 80, '503 try: P between the 60 and 80 lines is 70 m')
ok(100 - 9 - 16 == 75 and all(abs(100 - (5 * math.cos(t)) ** 2 - (5 * math.sin(t)) ** 2 - 75) < 1e-9 for t in (0, 1, 2, 3)), '503 P1 75 m; the 75 m contour is a circle of radius 5')
ok(10 / 25 == .4, '503 P2 slope 0.4'); ok(20 - .5 * 4 + .2 * 10 == 20, '503 P3 20 C')
