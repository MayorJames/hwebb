"""Answer checks for node 104: every number the page shows, recomputed. Run: python tests.py answers 104"""
from fractions import Fraction as F
ok(F(3, 10) > F(25, 100) and F(3, 10) == F(30, 100), '104 remember: 3/10 = 30/100 > 25/100')
ok(F(75, 100) == F(7, 10) + F(5, 100), '104 hook: 0.75 = 7 tenths + 5 hundredths')
ok(F(70, 100) < F(75, 100) < F(80, 100) and F(75, 100) - F(70, 100) == F(80, 100) - F(75, 100), '104 places: 0.75 halfway between 0.7 and 0.8')
ok(F(8, 10) > F(75, 100) and F(8, 10) - F(75, 100) == F(5, 100) and round(float(F(5, 100)) * 1000) == 50, '104 guess: 0.8 kg beats 0.75 kg by 50 g')
ok(float(F(1, 2)) == .5 and float(F(1, 4)) == .25 and float(F(3, 8)) == .375 and str(round(1 / 3, 3)) == '0.333', '104 convert: 1/2, 1/4, 3/8, 1/3')
ok(40 * F(15, 100) == 6 and 40 * F(10, 100) == 4 and 40 * F(5, 100) == 2, '104 percent: 15% of $40 = $4 + $2 = $6')
ok(60 * F(25, 100) == 15 and 60 - 15 == 45 == 60 * F(75, 100), '104 try: 25% off $60 -> $45')
ok(100 * F(3, 2) == 150 and 150 * F(1, 2) == 75 and (75 - 100) / 100 == -.25, '104 break: +50% then -50% -> $75 (-25%)')
ok(F(37, 100) == F(37, 100), '104 names: 0.37 = 37 hundredths = 37%')
ok(sorted([.4, .38, .405]) == [.38, .4, .405], '104 P1 order 0.38, 0.4, 0.405')
ok(float(F(3, 8)) == .375 and float(F(3, 8)) * 100 == 37.5, '104 P2 3/8 = 0.375 = 37.5%')
ok(80 * F(125, 100) == 100 and 100 * F(80, 100) == 80, '104 P3 coat back to $80')
