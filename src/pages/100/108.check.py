"""Answer checks for node 108: every number the page shows, recomputed. Run: python tests.py answers 108"""
import math
isp = lambda n: n > 1 and all(n % d for d in range(2, int(n ** .5) + 1))
pairs = lambda n: [(a, n // a) for a in range(1, int(n ** .5) + 1) if n % a == 0]
def pf(n):
    out, d = [], 2
    while d * d <= n:
        while n % d == 0: out.append(d); n //= d
        d += 1
    return out + ([n] if n > 1 else [])
ok(4 * 6 == 24, '108 remember: 4 rows of 6')
ok(pairs(12) == [(1, 12), (2, 6), (3, 4)] and pairs(13) == [(1, 13)] and isp(13), '108 hook: 12 has three trays, 13 only one (prime)')
ok(pf(360) == [2, 2, 2, 3, 3, 5] and 36 * 10 == 360 == 8 * 45, '108 tree: 360 = 2^3 x 3^2 x 5 either way')
ok(151 * 157 == 23707 and all(23707 % d for d in (2, 3, 5, 7, 11)) and math.isqrt(23707) == 153 and round(23707 ** .5) == 154 and not isp(23707), '108 guess: 23,707 = 151 x 157; check up to ~154')
ok(sum(isp(v) for v in range(1, 101)) == 25 and all(not isp(v) or v in (2, 3, 5, 7) or all(v % q for q in (2, 3, 5, 7)) for v in range(2, 101)), '108 sieve: 25 primes to 100, stop at 7')
ok(math.gcd(12, 18) == 6 and 12 * 18 // 6 == 36 and (12 // 6, 18 // 6) == (2, 3), '108 gcf: 6 bags of 2 lemons + 3 limes; together every 36 days')
ok(91 == 7 * 13 and round(91 ** .5, 1) == 9.5, '108 try: 91 = 7 x 13')
ok(2 * 3 * 5 * 7 + 1 == 211 and isp(211), '108 history: 2x3x5x7+1 = 211, prime')
ok(math.floor(136279841 * math.log10(2)) + 1 == 41024320, '108 history: 2^136279841 - 1 has 41,024,320 digits')
ok([v for v in range(80, 121) if isp(v)] == [83, 89, 97, 101, 103, 107, 109, 113] and 97 - 89 == 8, '108 break: primes 80-120, gap of 8, twins 101/103')
ok(pf(84) == [2, 2, 3, 7], '108 P1 84 = 2^2 x 3 x 7')
ok(math.gcd(48, 180) == 12 and 48 * 180 // 12 == 720, '108 P2 GCF 12, LCM 720')
ok(221 == 13 * 17 and math.isqrt(221) == 14, '108 P3 221 = 13 x 17')
