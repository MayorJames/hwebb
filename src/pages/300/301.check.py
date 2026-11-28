"""Answer checks for node 301: every number the page shows, recomputed. Run: python tests.py answers 301"""
import math
from fractions import Fraction as Fr
from itertools import product

import math
ok(all(180 - t + t == 180 for t in range(1, 180)) and 180 - 65 == 115, '301 try: angles on a line add to 180 (65 -> 115)')
P = [(0.18, 0.5), (0.78, 0.5), (0.52, 0.14)]
def corner(i, W=700, H=500):
    (x, y), (x1, y1), (x2, y2) = [(P[(i + k) % 3][0] * W, P[(i + k) % 3][1] * H) for k in range(3)]
    v1, v2 = (x1 - x, y1 - y), (x2 - x, y2 - y)
    return math.degrees(math.acos((v1[0] * v2[0] + v1[1] * v2[1]) / math.hypot(*v1) / math.hypot(*v2)))
ok(abs(sum(corner(i) for i in range(3)) - 180) < 1e-9, '301 triangle corners sum to 180')
ok(90 * 3 == 270, '301 globe triangle 270'); ok(35 < 50, '301 guess B (50) beats A (35)')
ok(sorted([70, 180 - 70, 70, 180 - 70]) == [70, 70, 110, 110] and 2 * 70 + 2 * 110 == 360, '301 P1 70,110,70,110')
ok(180 - 50 - 65 == 65, '301 P2 65'); ok(160 - 35 == 125 and 90 < 125 < 180, '301 P3 125 obtuse')
