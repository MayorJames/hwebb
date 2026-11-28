"""Answer checks for node 506: every number the page shows, recomputed. Run: python tests.py answers 506"""
e = 1e-5
div = lambda F, x, y: (F(x + e, y)[0] - F(x - e, y)[0]) / (2 * e) + (F(x, y + e)[1] - F(x, y - e)[1]) / (2 * e)
curl = lambda F, x, y: (F(x + e, y)[1] - F(x - e, y)[1]) / (2 * e) - (F(x, y + e)[0] - F(x, y - e)[0]) / (2 * e)
spread = lambda x, y: (x, y); swirl = lambda x, y: (-y, x); shear = lambda x, y: ((y + 1) * .6, 0)
pts = [(.3, -.2), (-.5, .7), (0, 0)]
ok(all(abs(div(spread, *q) - 2) < 1e-6 and abs(curl(spread, *q)) < 1e-6 for q in pts), '506 div: (x, y) has divergence 2, no curl')
ok(all(abs(curl(swirl, *q) - 2) < 1e-6 and abs(div(swirl, *q)) < 1e-6 for q in pts), '506 curl: (-y, x) has curl 2, no divergence')
ok(all(abs(curl(shear, *q) + .6) < 1e-6 and abs(div(shear, *q)) < 1e-6 for q in pts), '506 guess: east wind stronger north has curl -0.6 (clockwise), divergence 0')
vort = lambda x, y: (-y / (x * x + y * y), x / (x * x + y * y))
ok(abs(curl(vort, .55, 0)) < 1e-4 and abs(curl(vort, .3, .4)) < 1e-4, '506 break: whirlpool 1/r has zero curl away from the centre')
ok(2 * 1 - 2 * 0 == 2, '506 try: wind (2x, 0) through the unit box: in 0, out 2, divergence 2')
# Green: circulation round unit square of (-y, x) = curl x area
import math
N = 4000; circ = 0
for i in range(N):
    t = (i + .5) / N
    circ += swirl(t, 0)[0] / N + swirl(1, t)[1] / N - swirl(t, 1)[0] / N - swirl(0, t)[1] / N
ok(abs(circ - 2) < 1e-9, '506 P3 / Green: circulation of (-y, x) round the unit square = 2')
ok(abs(div(lambda x, y: (3 * x, -y), .2, .1) - 2) < 1e-6, '506 P1 div (3x, -y) = 2')
ok(abs(curl(lambda x, y: (-2 * y, 2 * x), .2, .1) - 4) < 1e-6, '506 P2 curl (-2y, 2x) = 4')
