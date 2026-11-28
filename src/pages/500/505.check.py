"""Answer checks for node 505: every number the page shows, recomputed. Run: python tests.py answers 505"""
import math
r = lambda x, y: 10 + 30 * math.exp(-((x - 3.5) ** 2 + (y - 3.6) ** 2) / 3)
def riem(nx, ny, inside=lambda x, y: True):
    dx, dy = 10 / nx, 7 / ny
    return sum(r((i + .5) * dx, (j + .5) * dy) * dx * dy for i in range(nx) for j in range(ny) if inside((i + .5) * dx, (j + .5) * dy))
vol = lambda v: v * .001 * 40000
E = riem(400, 280)
ok(abs(r(3.5, 3.6) - 40) < 1e-9 and 10 < r(9.5, 6.5) < 11 and 2 * 1.4 == 2.8, '505 hook: 40 mm over the hill, about 10 at the edges, 2.8 km2')
ok([round(vol(riem(a, b))) for a, b in [(5, 4), (10, 7), (20, 14)]] == [39277, 39252, 39240] and round(vol(E)) == 39236, '505 squares: 39,277 / 39,252 / 39,240 -> 39,236 m3')
ok((4 * 40 + 10) / 5 == 34 and .25 * 40 + .75 * 10 == 17.5 and (40 + 10) / 2 == 25, '505 guess: area-weighted 17.5 mm (34 and 25 are the slips)')
ok(round(2.8e6 * .0175) == 49000, '505 reveal: 17.5 mm on 2.8 km2 = 49,000 m3')
strip = lambda i: sum(r(i + .5, (j + .5) * .05) * .05 for j in range(140))
ok(abs(sum(strip(i) for i in range(10)) - riem(10, 140)) < 1e-9, '505 strips: strip totals add to the whole')
ok(1e-3 * 1 == .001 and 1e-3 * 1e6 == 1000 and round(E / 70, 1) == 14.0 and round(vol(E) / 2500) == 16, '505 units: 1 mm on 1 m2 = 1 L; on 1 km2 = 1,000 m3; avg 14.0 mm; ~16 pools')
ok(120 * 80 == 9600 and abs(.025 * 9600 - 240) < 1e-9, '505 try: 240 m3 = 240,000 L')
ell = lambda x, y: (x - 4.5) ** 2 / 16 + (y - 3.5) ** 2 / 6.76 <= 1
ok(round(vol(riem(400, 280, ell))) == 23597, '505 break: rain inside the rounded catchment 23,597 m3')
ok(abs(.002 * 6 - .012) < 1e-12, '505 P1 12 L')
ok(abs(sum((2 * (i + .5) / 200 + 2 * (j + .5) / 200) * (2 / 200) ** 2 for i in range(200) for j in range(200)) - 8) < 1e-9, '505 P2 double integral of x + y over [0,2]^2 = 8')
ok(.5 * 30 + .5 * 10 == 20 and 20e-3 * 4e6 == 80000, '505 P3 20 mm; 80,000 m3')
