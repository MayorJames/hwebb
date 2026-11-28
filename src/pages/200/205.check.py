"""Answer checks for node 205: every number the page shows, recomputed. Run: python tests.py answers 205"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(12 * 60 == 720 and 60 / 720 == 1 / 12 and 15 / 180 == 1 / 12, '205 hook ramp 720 cm, slope 1/12')
ok(abs(math.degrees(math.atan(1)) - 45) < 1e-9 and abs(math.degrees(math.atan(.08)) - 4.57) < .01 and abs(math.degrees(math.atan(.5)) - 26.57) < .01, '205 guess 100% grade = 45 deg')
ok(2 * 6 == 12 and 2 * 6 + 3 == 15, '205 fare 2x and 2x+3'); ok(40 - 4 * 10 == 0, '205 tank empty at 10 min')
ok((15 - 7) / (6 - 2) == 2 and 7 - 2 * 2 == 3, '205 two points slope 2, y = 2x + 3'); ok(45 / 540 == 1 / 12, '205 try ramp legal 1/12')
ok((11 - 5) / (4 - 1) == 2 and 5 - 2 == 3, '205 P1 y = 2x + 3'); ok(abs(3.5 + 2.4 * 10 - 27.5) < 1e-9, '205 P2 $27.50'); ok(120 / 1500 == .08, '205 P3 8% grade')
