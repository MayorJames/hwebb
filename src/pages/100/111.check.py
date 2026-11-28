"""Answer checks for node 111: every number the page shows, recomputed. Run: python tests.py answers 111

The numbers are re-derived here from the stated setup (a $1,000 box at 5% a year, a $1,000 loan at 5% with $100 paid a year,
prices up 3% a year, and so on) by plain year-by-year simulation with exact fractions, and rounded to cents half-up with Decimal.
The page's own code is then run in node (engine and kit helpers, then the page, with buildPage replaced), and the text it would
show is compared with what is expected here: every number in every card, every scene label and every readout cell."""
import json, os, re, shutil, subprocess, tempfile, html
from fractions import Fraction as F
from decimal import Decimal, ROUND_HALF_UP, getcontext
getcontext().prec = 80

# ---------------------------------------------------------------- the setup, simulated year by year
def r2(x): return (Decimal(x.numerator) / Decimal(x.denominator)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
def r1(x): return (Decimal(x.numerator) / Decimal(x.denominator)).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP)
def d2(x): return '${:,.2f}'.format(r2(x))                       # $1,628.89
def dm(x): s = d2(x); return s[:-3] if s.endswith('.00') else s   # $50 or $52.50
def dn(x): return d2(x)[1:]                                       # 1,628.89 (no sign)

box = [F(1000)]
for _ in range(30): box.append(box[-1] + box[-1] * F(5, 100))     # 5% of what is in the box, added at each year's end
extra = [None] + [box[y] - box[y - 1] for y in range(1, 31)]
flat = [F(1000) + 50 * y for y in range(31)]
loan = [F(1000)]
for _ in range(10): loan.append(loan[-1] + loan[-1] * F(5, 100) - 100)
cpi = [F(1)]
for _ in range(10): cpi.append(cpi[-1] + cpi[-1] * F(3, 100))

# ---------------------------------------------------------------- run the page's own code in node
HARNESS = r"""
const fs = require('fs'), vm = require('vm'), root = process.argv[2];
const rd = f => fs.readFileSync(root + '/' + f, 'utf8');
const sb = {window: {matchMedia: () => ({matches: false})}, localStorage: {getItem: () => null, setItem() {}}, document: {documentElement: {dataset: {}}}, console, Math, BigInt, Number, String, Array, JSON, Object};
sb.window.window = sb.window;
const ctx = vm.createContext(sb);
vm.runInContext(rd('src/page/engine.js'), ctx);
vm.runInContext('buildPage = function (P) { globalThis.__PAGE = P; };', ctx);
vm.runInContext(rd('src/kits/market.js'), ctx);
vm.runInContext(rd('src/pages/100/111.js') + '\n;globalThis.__S = S;', ctx);
const P = vm.runInContext('__PAGE', ctx), Sc = vm.runInContext('__S', ctx), out = {page: P, scenes: []};
const sets = {none: {}, flat: {'111-box': '1500'}, two: {'111-box': '2000'}, right: {'111-box': '1629'}};
for (const c of P.cards) {
  const [scene, step] = c;
  for (const [W, H] of [[340, 270], [650, 520]]) for (const p of [0, .5, 1]) for (const g of (step === 'reveal' ? Object.keys(sets) : ['none'])) {
    const r = Sc[scene](W, H, step, p, sets[g]);
    out.scenes.push({scene, step, W, H, p, g, read: r.read, label: r.label, svg: r.svg});
  }
}
console.log(JSON.stringify(out));
"""
root = next((c for c in ('.', '/home/user') if os.path.exists(os.path.join(c, 'src/pages/100/111.js'))), None)
ok(root is not None and shutil.which('node') is not None, '111 harness: node and the page source are available')
data = None
if root and shutil.which('node'):
    tmp = tempfile.mkdtemp()
    hp = os.path.join(tmp, 'h.js'); open(hp, 'w').write(HARNESS)
    run = subprocess.run(['node', hp, os.path.abspath(root)], capture_output=True, text=True)
    ok(run.returncode == 0 and run.stdout.strip() != '', '111 harness: the page code runs in node without errors ' + run.stderr[-200:])
    if run.returncode == 0: data = json.loads(run.stdout)
shutil.rmtree(tmp, ignore_errors=True) if root and shutil.which('node') else None
if data is None:
    raise SystemExit

PAGE, SCENES = data['page'], data['scenes']
NUM = re.compile(r'\$?\d+(?:,\d{3})*(?:\.\d+)?%?')
def plain(h): return html.unescape(re.sub(r'<[^>]+>', ' ', h.replace('<sup>', '^').replace('</sup>', '')))
def toks(h): return NUM.findall(plain(h))
def texts(svg): return [html.unescape(t) for t in re.findall(r'<text[^>]*>(.*?)</text>', svg)]
def cells(read): return [(html.unescape(a), html.unescape(b)) for a, b in re.findall(r'<span>(.*?)</span><b>(.*?)</b>', read)]
def scene(sc, st, W, p, g='none'): return next(x for x in SCENES if x['scene'] == sc and x['step'] == st and x['W'] == W and x['p'] == p and x['g'] == g)
def alltext(sc, st, W, p, g='none'): return ' | '.join(texts(scene(sc, st, W, p, g)['svg']))

# ---------------------------------------------------------------- the maths, tested on the model itself
doubling = next(t / 1000 for t in range(0, 30000) if 1.05 ** (t / 1000) >= 2)   # scan for the first time the box is twice the start
first_year_over_2000 = next(y for y in range(31) if box[y] >= 2000)
ok(r2(box[10]) == Decimal('1628.89') and box[10] == F(1000) * F(21, 20) ** 10, '111 model: ten years of adding 5% of the box is $1,628.89, the same as 1000 x 1.05^10')
ok(extra[1] == 50 and extra[2] == F(105, 2) and r2(extra[10]) == Decimal('77.57'), '111 model: year 1 adds $50, year 2 adds 5% of $1,050 = $52.50, year 10 adds $77.57')
ok(flat[10] == 1500 and r2(box[10] - flat[10]) == Decimal('128.89'), '111 model: $50 a year gives $1,500; the gap at year 10 is $128.89')
ok(box[1] == flat[1] and all(box[y] > flat[y] for y in range(2, 31)) and all(box[y] - flat[y] > box[y - 1] - flat[y - 1] for y in range(2, 31)), '111 model: after year 1 the compound way beats the same-amount way every year and the gap keeps growing')
ok(box[3] * 1000 == 1157625 and r2(box[3]) == Decimal('1157.63') and loan[3] * 1000 == 842375 and r2(loan[3]) == Decimal('842.38'), '111 model: the half-cent ties (1157.625, 842.375) round up, as a till does')
ok(round(doubling, 1) == 14.2 and first_year_over_2000 == 15 and box[14] < 2000 and flat[20] == 2000 and flat[19] < 2000, '111 model: the box doubles in about 14.2 years (first whole year over $2,000 is 15); $50 a year takes 20')
ok(abs(72 / 5 - doubling) < .25 and str(72 / 5) == '14.4', '111 model: rule of 72 gives 14.4, close to the exact 14.2')
ok(r2(box[20]) == Decimal('2653.30') and r2(box[30]) == Decimal('4321.94') and flat[20] == 2000 and flat[30] == 2500, '111 model: 20 years $2,653.30 (line $2,000), 30 years $4,321.94 (line $2,500)')
ok(r2(loan[10]) == Decimal('371.11') and 10 * 100 == 1000 and loan[3] == F(842375, 1000), '111 model: the loan after ten $100 payments still owes $371.11; year 3 is the tie 842.375')
ok(all(loan[y] < loan[y - 1] for y in range(1, 11)) and loan[1] == 950, '111 model: each year the loan balance falls (interest lands on what is still owed)')
ok(r2(100 * cpi[10]) == Decimal('134.39') and r2(1000 / cpi[10]) == Decimal('744.09') and r2(box[10] / cpi[10]) == Decimal('1212.05'), '111 model: $100 basket $134.39; $1,000 buys what $744.09 buys; box worth $1,212.05')
ok(box[10] / cpi[10] == 1000 * F(105, 103) ** 10 and r1((box[10] / cpi[10] / 1000 - 1) * 100) == Decimal('21.2'), '111 model: the box in today\'s prices is 1000 x (1.05 / 1.03)^10 = $1,212.05, a real gain of 21.2%')
ok(r1((box[10] / 1000 - 1) * 100) == Decimal('62.9') and round(float(F(105, 103)), 4) == 1.0194 and 0 < F(105, 103) - 1 < F(2, 100), '111 model: gain 62.9% before prices; yearly factor 1.05 / 1.03 = 1.0194, a little under 2%')
shirt_a, shirt_b = F(40) * F(80, 100) * F(110, 100), F(40) * F(110, 100) * F(80, 100)
ok(shirt_a == shirt_b == F(3520, 100) and F(80, 100) * F(110, 100) == F(88, 100) and F(40) * F(80, 100) == 32 and F(40) * F(110, 100) == 44, '111 model: $40 shirt, 20% off and 10% tax, either order: $35.20, times 0.88')
jacket = F(50) * F(80, 100) * F(90, 100)
ok(jacket == 36 and 1 - jacket / 50 == F(28, 100) and F(50) * (1 - F(30, 100)) == 35 and F(50) * F(80, 100) * F(10, 100) == 4 and F(50) * F(10, 100) == 5, '111 model: $50 jacket, 20% then 10% off: $36 = 28% off, not 30% ($35); second sticker is $4 not $5')
ok(F(1000) * F(120, 100) == 1200 and F(1200) * F(80, 100) == 960 and F(1000) - 960 == 40 and F(1000) * (F(96, 100)) ** 2 == F(92160, 100) and 1 - F(120, 100) * F(80, 100) == F(4, 100), '111 model: up 20% then down 20% leaves $960 (4% down); two such years $921.60')
ok(all((1 + F(r, 100)) * (1 - F(r, 100)) < 1 for r in (1, 5, 10, 20, 50)), '111 model: up then down by the same percent always ends lower')
p1 = F(500)
for _ in range(3): p1 *= F(104, 100)
ok(F(500) * F(104, 100) == 520 and F(520) * F(104, 100) == F(54080, 100) and p1 == F(562432, 1000) and r2(p1) == Decimal('562.43') and 500 + 3 * 20 == 560 and r2(p1 - 560) == Decimal('2.43'), '111 P1: $500 at 4% for 3 years = $562.43 (562.432); same-amount way $560; $2.43 on top')
ok(F(200) * F(75, 100) == 150 and F(150) * F(110, 100) == 165 and F(200) * F(110, 100) * F(75, 100) == 165, '111 P2: $200 jacket, 25% off then 10% tax = $165.00 either way')
p3 = F(2000) * F(106, 100) ** 12
ok(r2(p3) == Decimal('4024.39') and 2000 + 12 * 120 == 3440 and r2(p3 - 3440) == Decimal('584.39') and 72 / 6 == 12 and p3 > 4000 and p3 < 4100, '111 P3: $2,000 at 6% for 12 years = $4,024.39; same-amount way $3,440; $584.39 ahead; just over double')

# ---------------------------------------------------------------- the page's structure
cards = PAGE['cards']
ok(PAGE['code'] == '111' and len(cards) == 11 and [c[1] for c in cards] == ['hook', 'guess', 'reveal', 'years', 'mult', 'try', 'loan', 'inflation', 'history', 'break', 'names'], '111 page: eleven cards in the loop order')
ok([i for i, c in enumerate(cards) if len(c) > 6 and c[6]] == [1], '111 page: the only locked guess is card 1')
ok(cards[5][7] == 'try' and sum(1 for c in cards if len(c) > 7 and c[7] == 'try') == 1, '111 page: card 5 is the Try card')
g = cards[1][6]
ok(g['id'] == 'box' and g['correct'] == '1629' and [o[0] for o in g['opts']] == ['1500', '1629', '2000'] and [o[1] for o in g['opts']] == ['$1,500', 'About $1,629', '$2,000'], '111 guess: options $1,500 / About $1,629 / $2,000, right = 1629')
ok(g['correct'] == str(round(box[10])) and str(int(flat[10])) == g['opts'][0][0] and g['opts'][2][0] == str(2 * 1000) and doubling > 10, '111 guess: the right option is the box rounded to dollars; $1,500 is the $50-a-year answer; $2,000 needs 14+ years')
ok(toks(g['ok']) == ['$1,629', '5%'], '111 guess: "yes" text numbers ' + str(toks(g['ok'])))
ok(toks(g['no']) == ['$1,629', '5%', '1', '$50', '10', dm(extra[10]), '$50', '$1,500'], '111 guess: "no" text numbers ' + str(toks(g['no'])))
R = PAGE['remember']
ok(R[0] == '104' and toks(R[1]) == ['$50', '20%', '20%', '$50'] and [x[0] for x in R[2]] == ['$5', '$10', '$20'] and [x[1] for x in R[2]] == [0, 1, 0] and F(20, 100) * 50 == 10, '111 remember: 20% of $50 = $10, choices $5 / $10 / $20')
ok(toks(R[3]) == ['20%', '20', '0.20', '0.20', '50', '10'], '111 remember: explanation numbers ' + str(toks(R[3])))
ok(len(PAGE['sheets']) == 4 and [s[0] for s in PAGE['sheets']] == ['jar', 'tags', 'debt', 'hist'], '111 page: four sheets')
allpage = json.dumps(PAGE)
ok('59%' not in allpage and 'most people' not in allpage.lower() and 'studies find a tendency' in plain(cards[2][5]).lower(), '111 claims: no 59% figure, no "most people", the study line is hedged as a tendency')
ok([u for _, u in PAGE['sources']] == ['https://en.wikipedia.org/wiki/Compound_interest', 'https://en.wikipedia.org/wiki/E_(mathematical_constant)', 'https://en.wikipedia.org/wiki/Rule_of_72', 'https://en.wikipedia.org/wiki/Exponential_growth'], '111 sources: the four opened Wikipedia pages')

# ---------------------------------------------------------------- every number in every card
expect = {
  0: ['$1,000', '5%', '1', '5%', '$1,000', dm(extra[1]), dm(box[1]), '2'],
  1: ['$1,000', '5%', '10'],
  2: ['2', '5%', dm(box[1]), dm(extra[2]), dm(extra[1]), '10', d2(box[10]), d2(flat[10])[:-3], dm(extra[1])],
  3: [dm(extra[1]), '1', dm(extra[10]), '10', '20', d2(box[20]), dm(extra[1]), d2(flat[20])[:-3], '30', d2(box[30]), d2(flat[30])[:-3], str(round(doubling, 1)), dm(extra[1]), '20'],
  4: ['$40', '20%', '80%', '0.80', '$40', '0.80', d2(F(40) * F(80, 100)), '10%', '1.10', d2(shirt_a), d2(shirt_b), '0.88', '5%', '1.05'],
  5: ['$50', '20%', '10%', d2(jacket), '28%', '10%', '$40', '$4', '$50', '$5', '20%', '10%', '$35.00'],
  6: ['$1,000', '5%', '$100', '5%', '10', '$1,000', d2(loan[10])],
  7: ['3%', '5%', '10', '$100', d2(100 * cpi[10]), '$1,000', d2(1000 / cpi[10]), d2(box[10]), d2(box[10] / cpi[10]), '21.2%', '62.9%', '1.05', '1.03', '1.0194', '2%'],
  8: ['2000', '1700', '1494', '72', '72', '5%', '72', '5', '14.4', str(round(doubling, 1))],
  9: ['5%', '3%', '$1,000', '20%', dm(F(1200)), '20%', dm(F(960)), d2(F(92160, 100))],
  10: ['$50', '5%', '1', '1.05', '10', '10', '1.05', '$1,000', '1.05', '10', d2(box[10])],
}
for i, want in expect.items():
    got = toks(cards[i][5])
    ok(got == want, f'111 card {i} ({cards[i][1]}): numbers shown {got} vs expected {want}')

# card prose that carries a claim or a unit
t = {i: plain(cards[i][5]) for i in range(11)}
ok('adds 5% of what is in the box' in t[0] and 'locked box' in t[0] and 'so the box holds $1,050.' in t[0], '111 card 0: states the rule and year 1 total')
ok('Year 2 adds 5% of $1,050, which is $52.50, not $50' in t[2] and 'After 10 years: $1,628.89, against $1,500 for $50 a year.' in t[2], '111 card 2: year 2 and year 10 sentences')
ok('The box doubles in about 14.2 years. Adding $50 a year takes 20 years.' in t[3], '111 card 3: doubling sentence')
ok('$40 × 0.80 = $32.00' in t[4] and 'times 1.10, $35.20' in t[4] and 'both ways are times 0.88' in t[4], '111 card 4: shirt arithmetic')
ok('$36.00: 28% off' in t[5] and '10% of $40 ($4), not of $50 ($5)' in t[5], '111 card 5: Try answer')
ok('1.05 ÷ 1.03 = 1.0194' in t[7] and 'a gain of 21.2%, not 62.9%' in t[7], '111 card 7: real gain sentence')
ok('72 ÷ 5 = 14.4 (exact: 14.2)' in t[8] and 'may be the first record' in t[8] and 'from about 2000 to 1700 BCE' in t[8], '111 card 8: hedged history and the rule of 72')
ok('$1,000 up 20% is $1,200, then down 20% is $960. Two such years: $921.60.' in t[9], '111 card 9: ups and downs')
ok('$1,000 × 1.05^10 = $1,628.89' in t[10] and 'A = P × (1 + r)^t' in t[10], '111 card 10: formula and the box\'s numbers')

# ---------------------------------------------------------------- practice
pr = PAGE['prac']
ok(toks(pr[0][0]) == ['$500', '4%', '3'] and toks(' '.join(pr[0][1])) == ['1.04', '1', '$500', '1.04', '$520', '2', '$520', '1.04', '$540.80', '3', '$540.80', '1.04', '562.432', '$562.43', '$20', '$560', '$2.43'], '111 P1 text numbers ' + str(toks(' '.join(pr[0][1]))))
ok(toks(pr[1][0]) == ['$200', '25%', '10%', '25%', '0.75', '$200', '0.75', '$150'] and 'times ___' in pr[1][0] and toks(pr[1][1]) == ['$165.00', '1.10', '$150', '1.10', '$165.00', '$200', '1.10', '0.75', '$165.00'], '111 P2 text numbers ' + str(toks(pr[1][1])))
ok(toks(pr[2][0]) == ['$2,000', '6%', '12', '6%', '$2,000'] and toks(pr[2][1]) == ['$4,024.39', '$2,000', '12', '$120', '$3,440', '$584.39', '72', '72', '6', '12', '$2,000', '$4,000', '$4,024.39'], '111 P3 text numbers ' + str(toks(pr[2][1])))
ok(PAGE['names'][3] == ['The same $50 every year', 'Simple interest.'] and PAGE['names'][4] == ['5% of the whole box every year', 'Compound interest.'] and PAGE['names'][5] == ['Times 1.05 each year', 'Growth factor, 1 + r.'], '111 names: simple, compound and growth-factor rows')

# ---------------------------------------------------------------- scenes: readouts, labels and drawn text, laptop and phone
def rd_ok(sc, st, W, p, want, g='none'):
    got = cells(scene(sc, st, W, p, g)['read'])
    ok(got == want, f'111 {sc}/{st} readout (W={W}, p={p}): {got}')
def has(sc, st, W, p, items, g='none'):
    txt_ = texts(scene(sc, st, W, p, g)['svg'])
    miss = [x for x in items if x not in txt_]
    ok(not miss, f'111 {sc}/{st} drawn text (W={W}, p={p}) is missing {miss}')
def money_only(sc, st, W, ps, allowed, g='none'):
    seen = set()
    for p in ps: seen |= {m for t_ in texts(scene(sc, st, W, p, g)['svg']) for m in re.findall(r'\$\d+(?:,\d{3})*(?:\.\d+)?', t_)}
    stray = seen - set(allowed)
    ok(not stray, f'111 {sc}/{st} drawn amounts (W={W}) outside the setup: {sorted(stray)}')

for W in (340, 650):
    # jar: hook
    rd_ok('jar', 'hook', W, 1, [('You put in', '$1,000'), ('Rate', '5% a year'), ('Year 1 adds', '$50'), ('In the box', '$1,050')])
    has('jar', 'hook', W, 1, ['in the box', '$1,050', 'year 2: ?', '5% a year', 'year 1 ends'])
    has('jar', 'hook', W, .5, ['$1,000', '+$50'])
    money_only('jar', 'hook', W, (0, .5, 1), ['$1,000', '$1,050', '$50'])
    # jar: guess
    rd_ok('jar', 'guess', W, 1, [('You put in', '$1,000'), ('Rate', '5% a year'), ('Years', '10'), ('In the box', '?')])
    has('jar', 'guess', W, 1, ['year 10: ?', '$1,000 in the box', '+5% of it each year', '10'])
    # jar: reveal (ten year-ends against the dashed line)
    rd_ok('jar', 'reveal', W, 1, [('Year 2 adds', '$52.50'), ('Year 10 adds', '$77.57'), ('Box, year 10', '$1,628.89'), ('$50 a year', '$1,500')])
    has('jar', 'reveal', W, 1, [d2(box[y]) for y in range(11)] + ['gap ' + d2(box[10] - flat[10]), '5% of the whole box each year', 'the same $50 each year'])
    ok(scene('jar', 'reveal', W, 1)['label'] == 'Ten bars show the box after each year, from $1,000.00 to $1,628.89, against a dashed line that adds $50 a year and reaches $1,500.00.', '111 jar/reveal aria label')
    has('jar', 'reveal', W, 1, ['Your $1,500: the same $50 every year.'], 'flat')
    has('jar', 'reveal', W, 1, ['Doubling takes 14.2 years, so 10 is too soon.'], 'two')
    ok(not any(x.startswith('Your ') or x.startswith('Doubling') for x in texts(scene('jar', 'reveal', W, 1, 'right')['svg'])), '111 jar/reveal: no wrong-guess note after the right guess')
    money_only('jar', 'reveal', W, (1,), [d2(box[y]) for y in range(11)] + ['$128.89', '$50', '$1,500'], 'flat')
    # jar: years
    rd_ok('jar', 'years', W, 1, [('Year 10 adds', '$77.57'), ('20 years', '$2,653.30'), ('30 years', '$4,321.94'), ('Doubles in', '14.2 years')])
    has('jar', 'years', W, 1, [d2(box[10]), d2(flat[10]), d2(box[20]), d2(flat[20]), d2(box[30]), d2(flat[30]), 'the box: doubles in 14.2 years', '$50 a year: doubles in 20 years'])
    ok(scene('jar', 'years', W, 1)['label'] == 'Two curves over 30 years: the box reaches $2,653.30 at 20 years and $4,321.94 at 30, while adding $50 a year reaches $2,000.00 and $2,500.00. The box doubles in 14.2 years, the other way in 20.', '111 jar/years aria label')
    # tags: mult and try
    rd_ok('tags', 'mult', W, 1, [('Start', '$40'), ('Off 20%', '×0.80'), ('Plus 10%', '×1.10'), ('You pay', '$35.20')])
    has('tags', 'mult', W, 1, ['$40', '×0.80', '$32.00', '×1.10', '$35.20', '$44.00', '20% off first, then 10% tax', '10% tax first, then 20% off', 'either way: times 0.88, you pay $35.20', 'a $40 shirt: percent off and on are times'])
    money_only('tags', 'mult', W, (0, .5, 1), ['$40', '$32.00', '$35.20', '$44.00'])
    rd_ok('tags', 'try', W, 1, [('Sticker', '$50'), ('First', '20% off'), ('Then', '10% off'), ('You pay', '$36.00')])
    has('tags', 'try', W, 1, ['$50.00', '$40.00', '$36.00', '−20%', '−10% more', '20% of $50 = $10 off', '10% of $40 = $4 off', 'you pay $36.00: 28% off', 'not $35.00: that adds 20% + 10%'])
    ok(scene('tags', 'try', W, 1)['label'] == 'A $50 jacket with a 20 percent sticker and 10 percent more off: $40.00, then $36.00, which is 28% off, not $35.00.', '111 tags/try aria label')
    # debt: loan and inflation
    rd_ok('debt', 'loan', W, 1, [('Borrowed', '$1,000'), ('Pay a year', '$100'), ('Paid in 10', '$1,000'), ('Still owe', '$371.11')])
    has('debt', 'loan', W, 1, [d2(loan[y]) for y in range(11)] + ["borrow $1,000 at 5%, pay $100 at each year's end", 'year 10: paid $1,000, still owe $371.11'])
    money_only('debt', 'loan', W, (0, .5, 1), [d2(loan[y]) for y in range(11)] + ['$1,000', '$100'] + ['$%d' % (100 * y) for y in range(11)])
    rd_ok('debt', 'inflation', W, 1, [('Basket', '$134.39'), ('Buys now', '$744.09'), ('Box, real', '$1,212.05'), ('Real gain', '21.2%')])
    has('debt', 'inflation', W, 1, ['$100', '$134.39', '$0', '$500', '$1,000', d2(box[10]), d2(box[10] / cpi[10]), 'the box as it says: +62.9%', "in today's prices: +21.2%", 'a basket of goods: prices up 3% a year (made up)'])
    has('debt', 'inflation', W, 1, ['buys what $744.09 buys now' if W < 520 else '$1,000 in 10 years buys what $744.09 buys now'])
    # hist
    rd_ok('hist', 'history', W, 1, [('Babylon', 'about 2000 BCE'), ('Pegolotti', 'about 1340'), ('Rule of 72', '1494'), ('Bernoulli', '1683')])
    joined = ' '.join(texts(scene('hist', 'history', W, 1)['svg']))
    ok(all(x in joined for x in ['Babylon, about 2000 to 1700 BCE', 'About 1340', '1494', '1683', '72 ÷ 5 = 14.4', 'is credited with introducing the number e']), '111 hist/history: four dated rows, hedged ' + str(W))
    rd_ok('hist', 'break', W, 1, [('Start', '$1,000'), ('Up 20%', '$1,200'), ('Down 20%', '$960'), ('Net', '−4%')])
    has('hist', 'break', W, 1, ['$1,000', '$1,200', '$960', '$1,152', '$921.60', 'up 20%: $1,200', 'down 20%: $960, $40 short', 'two such years: $921.60', 'each % is of what you have now'])
    ok(F(1200) * F(80, 100) * F(120, 100) == 1152 and r2(F(1152) * F(80, 100)) == Decimal('921.60'), '111 hist/break: the second year bars (1,152 then 921.60) follow from the model')
    rd_ok('hist', 'names', W, 1, [('Start', 'principal'), ('Yearly percent', 'rate'), ('Each year', '× 1.05'), ('After t years', '$1,628.89')])
    has('hist', 'names', W, 1, ['A = P × (1 + r)^t', 'P', 'principal: the money you start with, $1,000', 'interest rate: the yearly percent, 5%', 'growth factor: 1.05', 'years: 10', 'the box after t years: $1,628.89'])
ok(toks(scene('hist', 'break', 650, 1)['label']) == ['$1,000', '20', '$1,200', '20', '$960', '$921.60'], '111 hist/break aria label numbers')
ok(toks(scene('debt', 'inflation', 650, 1)['label']) == ['3', '$100', '$134.39', '10', '$1,000', '$744.09', '$1,628.89', '$1,212.05', '21.2%', '62.9%'], '111 debt/inflation aria label numbers')
ok(toks(scene('debt', 'loan', 650, 1)['label']) == ['$1,000', '5', '$100', '10', '$1,000', '$371.11'], '111 debt/loan aria label numbers')
ok(toks(scene('jar', 'hook', 650, 1)['label']) == ['$1,000', '$50', '5', '$1,050'], '111 jar/hook aria label numbers')
