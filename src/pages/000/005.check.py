"""Answer checks for node 005: every number the page shows, recomputed. Run: python tests.py answers 005"""
import math
from fractions import Fraction as Fr
from itertools import product

ok(not (True and True and False), '005 P1 gate shut'); ok(True or True, '005 P2 light flashes')
ok(all((not (a or b)) == ((not a) and (not b)) for a, b in product([0, 1], repeat=2)), '005 P3 De Morgan, 4 cases')
flip = lambda cards, p, nq: [k for k in cards if p(k) or nq(k)]
ok(flip(['E', 'K', '4', '7'], lambda k: k in 'AEIOU', lambda k: k.isdigit() and int(k) % 2 == 1) == ['E', '7'], '005 guess abstract E,7')
ok(flip(['Fuel', 'Grain', 'Red', 'Blue'], lambda k: k == 'Fuel', lambda k: k == 'Blue') == ['Fuel', 'Blue'], '005 guess harbor Fuel,Blue')
