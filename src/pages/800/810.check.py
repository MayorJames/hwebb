"""Answer checks for node 810: every number the page shows, recomputed. Run: python tests.py answers 810"""
ok(50 == 50, '810 remember: the wall pushes back 50 N (third law)')
F = lambda d, q1=1, q2=1: q1 * q2 / d ** 2
ok(F(20) / F(10) == .25 and F(30) / F(10) == 1 / 9, '810 guess: twice as far -> a quarter; three times -> a ninth')
ok([m * m for m in (1, 2, 3)] == [1, 4, 9], '810 reveal: the same lines spread over 1, 4, 9 squares')
ok(8 * F(10) / F(5) == 2 and 8 * F(2.5) / F(5) == 32, '810 try: 8 mN at 5 cm -> 2 mN at 10 cm, 32 mN at 2.5 cm')
ok(abs(.9 * F(30) / F(10) - .1) < 1e-12, '810 P1 0.1 N at 30 cm')
ok(abs(.9 * F(10, 2, 1) / F(10) - 1.8) < 1e-12, '810 P2 doubling one charge -> 1.8 N')
ok(abs(2e-6 * 500 - .001) < 1e-15, '810 P3 F = qE = 1 mN')
