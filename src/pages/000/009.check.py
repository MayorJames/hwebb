"""Answer checks for node 009: every number the page shows, recomputed. Run: python tests.py answers 009"""
import math
from fractions import Fraction as Fr
from itertools import product

tide = lambda t: 2.05 + 1.45 * math.cos(2 * math.pi * (t - 12) / 12.42)
cr = [t / 100 for t in range(2400) if (tide(t / 100) - 2) * (tide(t / 100 + .01) - 2) < 0]
ok(len(cr) == 4 and 8.7 < cr[1] < 9.0 and 15.0 < cr[2] < 15.3, f'009 hook safe window {cr[1]:.2f}-{cr[2]:.2f} h')
ok(round(tide(12), 1) == 3.5, '009 high tide 3.5 m at 12:00')
ok(abs(56 / 52 - 1.077) < .001 and (56 - 50) / (52 - 50) == 3, '009 guess: looks 3x, really 8% more')
D = lambda t: 6 * t if t < 2 else 12 if t < 5 else 12 - 4 * (t - 5) if t < 8 else 0
ok(D(2) == 12 and D(5) == 12 and D(8) == 0 and 12 / 2 > 12 / 3, '009 trip out 6 km/h, back 4 km/h')
ok((10 + 2 * 1 > 5 * 1) and 5 > 2, '009 try: Ann further at 1h, Ben faster')
t20 = 8 + 2 * (2 - 1.8) / (2.9 - 1.8); ok(abs(t20 - 8.364) < .001, f'009 P1 about 08:{round((t20 - 8) * 60):02d}')
ok((98 - 90) / (92 - 90) == 4 and abs(98 / 92 - 1.065) < .001, '009 P2 looks 4x, really 7%'); ok(12 / 2 == 6 and 12 / 3 == 4, '009 P3 faster going out')
