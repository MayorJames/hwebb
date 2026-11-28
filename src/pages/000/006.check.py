"""Answer checks for node 006: every number the page shows, recomputed. Run: python tests.py answers 006"""
import math
from fractions import Fraction as Fr
from itertools import product

nets = set(range(12)); pots = set(range(7, 15))
ok(len(nets) == 12 and len(pots) == 8 and len(nets & pots) == 5 and len(nets | pots) == 15 == 12 + 8 - 5, '006 hook 12 nets, 8 pots, 5 both, 15 boats')
fish = set(range(0, 60)); mech = set(range(40, 80))
ok(len(fish & mech) <= len(fish) and (fish & mech) <= fish, '006 guess: fisher AND mechanic can never beat fisher')
ok(len(set(range(15)) - nets) == 3, '006 NOT nets = 3'); ok(30 - 4 == 26 and 18 + 15 - 26 == 7 and 11 + 7 + 8 + 4 == 30, '006 try 7 both')
ok(2 ** 2 == 4 and 2 ** 3 == 8, '006 Venn regions 4 and 8')
ok(40 + 25 - 10 == 55, '006 P1 55'); A = {2, 4, 6, 8}; Bs = {3, 6, 9}; ok(A & Bs == {6} and A | Bs == {2, 3, 4, 6, 8, 9}, '006 P2 {6}, {2,3,4,6,8,9}')
ok(50 - (30 + 20 - 12) == 12, '006 P3 12 neither')
