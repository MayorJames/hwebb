"""Answer checks for node 008: every number the page shows, recomputed from the stated setup without the page's code.
Run: python tests.py answers 008

The page is run in node with the engine's DOM calls stubbed. That gives the real strings the learner would see
(card text, readout cells, scene text, aria labels) and a few drawings to count marks in. Each check below
recomputes the value from a model (pacing a pier, laying rods, unit algebra, a clock, rounding to marks) and
then compares it with those strings. Expected strings are built from the recomputed values, not typed in.
"""
import re, os, sys, json, math, shutil, subprocess
from datetime import datetime, timedelta
from pathlib import Path
from fractions import Fraction as Fr

_f = Path(sys._getframe().f_code.co_filename).resolve()
ROOT, PAGE_JS = _f.parents[3], _f.with_name('008.js')

# ---------------------------------------------------------------- run the page in node
HARNESS = r"""
const fs = require('fs'), vm = require('vm');
const [engine, kit, page] = [process.env.LW_ENGINE, process.env.LW_KIT, process.env.LW_PAGE].map(f => fs.readFileSync(f, 'utf8'));
const ctx = {console};
ctx.window = ctx; ctx.globalThis = ctx;
ctx.document = {documentElement: {style: {setProperty() {}}, dataset: {}}, title: '', body: {innerHTML: ''}, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}};
ctx.localStorage = {getItem: () => null, setItem() {}};
ctx.matchMedia = () => ({matches: false, addEventListener() {}});
ctx.addEventListener = () => {};
vm.createContext(ctx);
vm.runInContext(engine + '\nbuildPage = P => { globalThis.__PAGE = P; };\n' + kit + '\n' + page, ctx);
const P = ctx.__PAGE, S = ctx.SCENES, out = {page: P, scenes: []};
const sizes = [[656, 640], [340, 390], [340, 200], [1000, 700], [520, 500]];
const ps = [0, .25, .5, .75, .8, 1];
const strip = s => s.replace(/<[^>]+>/g, '');
for (const [sc, st] of P.cards.map(c => [c[0], c[1]])) for (const [W, H] of sizes) for (const p of ps) for (const g of ['', '36', '24', '16']) {
  if (g && st !== 'reveal' && st !== 'guess') continue;
  const G = g ? {'008-stride': g} : {};
  try {
    const r = S[sc](W, H, st, p, G), svg = r.svg;
    const texts = [...svg.matchAll(/<text[^>]*>(.*?)<\/text>/g)].map(m => strip(m[1]));
    const struck = [...svg.matchAll(/<tspan text-decoration="line-through"[^>]*>(.*?)<\/tspan>/g)].map(m => m[1]);
    const read = [...r.read.matchAll(/<div class="(on)?"><span>(.*?)<\/span><b>(.*?)<\/b><\/div>/g)].map(m => [m[2], m[3], !!m[1]]);
    const keep = ((st === 'try' && (p === 1 || p === 0)) || ((p === 1 || p === .8) && !g)) && H > 300;
    out.scenes.push({sc, st, W, H, p, g, texts, struck, read, label: r.label, bad: /NaN|undefined|Infinity/.test(svg + r.read + r.label), svg: keep ? svg : null});
  } catch (e) { out.scenes.push({sc, st, W, H, p, g, err: String(e)}); }
}
console.log(JSON.stringify(out));
"""

def find_node():
    n = shutil.which('node')
    if n: return n
    try:
        import playwright
        c = Path(playwright.__file__).parent / 'driver' / 'node'
        if c.exists(): return str(c)
    except Exception: pass
    return None

node = find_node()
ok(node is not None, '008 node (or the Playwright node driver) is available to run the page')
R = None
if node:
    env = dict(os.environ, LW_ENGINE=str(ROOT / 'src/page/engine.js'), LW_KIT=str(ROOT / 'src/kits/harbor.js'), LW_PAGE=str(PAGE_JS))
    run = subprocess.run([node, '-e', HARNESS], capture_output=True, text=True, timeout=120, env=env)
    ok(run.returncode == 0 and run.stdout.startswith('{'), '008 the page runs in node without errors ' + run.stderr[-300:])
    if run.returncode == 0: R = json.loads(run.stdout)
if R is None:
    raise RuntimeError('008 the page could not be run in node, so no page text can be checked')   # tests.py reports this as one FAIL and carries on

page, scenes = R['page'], R['scenes']
cards = page['cards']
tag = lambda h: re.sub(r'<[^>]+>', '', h)
CT = [tag(c[5]) for c in cards]                                    # visible card text, by card index
def sc(scene, step, W=656, p=1, g=''):
    r = [s for s in scenes if (s['sc'], s['st'], s['W'], s['p'], s['g']) == (scene, step, W, p, g) and s['H'] in ((640, 390) if W in (656, 340) else (700, 500))]
    assert r, (scene, step, W, p, g)
    return r[0]
J = lambda *a, **k: ' '.join(sc(*a, **k)['texts']).replace('\u00a0', ' ')   # all scene text, joined (wrapped lines rejoin at spaces; no-break spaces read as spaces)
RD = lambda *a, **k: [(l, v) for l, v, _ in sc(*a, **k)['read']]
g_ = lambda x: f'{float(x):g}'                                      # 0.75 -> '0.75', 24.0 -> '24'
th = lambda n: f'{int(n):,}'                                        # 12000 -> '12,000'
def has(h, s, msg): ok(s in h, f'008 {msg}: "{s}" is shown')
GQ = lambda c: c[6] if len(c) > 6 else None                          # a card's guess, if it has one

# ---------------------------------------------------------------- every scene draws, at every size and progress
def calm(svg): return re.sub(r'<path d="M0 [^"]*Z" fill="var\(--rate\)" fill-opacity="\.13" stroke="var\(--rate\)" stroke-width="1\.5"/>', '', svg)   # the water ripples on every frame, so leave it out
unfinished = [(c[0], c[1], w) for c in cards for w in (656, 340) if calm(sc(c[0], c[1], W=w, p=.8)['svg']) != calm(sc(c[0], c[1], W=w, p=1)['svg']) or sc(c[0], c[1], W=w, p=.8)['read'] != sc(c[0], c[1], W=w, p=1)['read']]
ok(not unfinished, f'008 every scene has finished drawing (picture and readout) by p = 0.8, as the engine expects: {unfinished}')
bad = [s for s in scenes if s.get('err') or s.get('bad')]
ok(not bad, f'008 all {len(scenes)} scene renders (14 steps x 5 sizes x 6 points) draw with no error, NaN or undefined: {bad[:2]}')
ok(len(cards) == 14 and [GQ(c) is not None for c in cards].count(True) == 1 and GQ(cards[2]) is not None, '008 14 cards, one guess (card 3)')
ok(all(len(s['read']) == 4 for s in scenes if 'read' in s), '008 every readout has 4 cells')
longcell = [(l, v) for s in scenes if 'read' in s for l, v, _ in s['read'] if len(v) > 10 or len(l) > 12]
ok(not longcell, f'008 readout cells fit a phone (labels 12 characters or fewer, values 10 or fewer): {longcell[:3]}')
ok({(c[0], c[1]) for c in cards} <= {(s['sc'], s['st']) for s in scenes} and {c[0] for c in cards} == {x[0] for x in page['sheets']}, '008 every card has a drawn step; sheets list the three scenes')

# ---------------------------------------------------------------- the one setup (stated here, everything else derived)
PIER, ROD, STEP, MATE = Fr(12), Fr(1), Fr(1, 2), Fr(3, 4)           # metres: the pier, the agreed rod, the dockhand's step, the mate's step

def walk(length, step):                                              # pace a length one step at a time, counting
    x, n = Fr(0), 0
    while x < length: x += step; n += 1
    return n
dn, mn, rods = walk(PIER, STEP), walk(PIER, MATE), walk(PIER, ROD)
ok((dn, mn, rods) == (24, 16, 12), f'008 pacing the pier: {dn} dockhand steps, {mn} mate steps, {rods} one-metre rods')
ratio = MATE / STEP; tempt = int(dn * ratio)
ok(ratio == Fr(3, 2) and tempt == 36 and Fr(dn) / ratio == mn, '008 the mate step is 1.5 times his: 24 x 1.5 = 36 (tempting), 24 / 1.5 = 16')

# Remember (from 002): a row of 12 posts has 11 gaps
posts = list(range(12)); gaps = len(list(zip(posts, posts[1:])))
rem = page['remember']
ok(gaps == 11 and [o[0] for o in rem[2] if o[1]] == [str(gaps)] and sorted(int(o[0]) for o in rem[2]) == [gaps, len(posts), len(posts) + 1], '008 remember: 12 posts -> 11 gaps; 11 is the one right choice among 12, 11, 13')
has(rem[1], f'{len(posts)} posts', 'remember question'); has(rem[3], f'have {gaps} gaps', 'remember explanation')
ok(rem[0] == '002', '008 remember is taken from 002 (what the node builds on)')

# ---------------------------------------------------------------- sheet A: the pier
ok(cards[0][4] == f'{dn} what?' and f'calls out, “{dn}!”' in CT[0] and f'asks, “{dn} what?”' in CT[0], '008 card 1: heading and text say 24 what?')
hook = J('pier', 'hook'); ok(f'{dn} what?' in hook and str(dn) in hook.split(), '008 hook scene: the board shows 24 and the master asks "24 what?"')
ok(RD('pier', 'hook') == [('Steps', str(dn)), ('Length', '?'), ('Counted in', 'his steps'), ('For you?', '?')], '008 hook readout: Steps 24, length ?, counted in his steps')
ok(all('dockhand' in J('pier', 'hook', W=w) and 'harbor master' in J('pier', 'hook', W=w) for w in (656, 340)), '008 hook scene names both figures, the dockhand and the harbor master, at both widths')
ok(sc('pier', 'hook', p=0)['read'][0][1] == '0' and 'what?' not in J('pier', 'hook', p=0), '008 hook scene at the start: 0 steps, no question yet')
ok(len(re.findall(r'<ellipse', sc('pier', 'hook')['svg'])) == dn, f'008 hook scene draws one footprint per step ({dn})')

has(CT[1], f'{rods} rods cover the pier: {g_(PIER)} m', 'card 2'); has(CT[1], f'His step is half a rod, so {dn} steps', 'card 2 half-rod step')
ok(STEP / ROD == Fr(1, 2), '008 his step is half a rod')
ur = J('pier', 'unit'); has(ur, f'{rods} rods = {g_(PIER)} m', 'unit scene bracket'); has(ur, f'one rod = {g_(ROD)} metre (m)', 'unit scene legend')
ok(RD('pier', 'unit') == [('Rods laid', str(rods)), ('Pier', f'{g_(PIER)} m'), ('His step', f'{g_(STEP / ROD)} rod'), ('His steps', str(dn))], '008 unit readout: 12 rods, 12 m, 0.5 rod, 24 steps')
ok(len(re.findall(r'fill-opacity="\.32"', sc('pier', 'unit')['svg'])) == rods, f'008 unit scene lays {rods} rods')
ok(all(str(i) in ur.split() for i in range(1, rods + 1)), '008 unit scene numbers the rods 1 to 12')

gq = GQ(cards[2])
ok(gq['id'] == 'stride' and gq['correct'] == str(mn) and sorted(o[0] for o in gq['opts']) == sorted(map(str, (tempt, mn, dn))), '008 guess: right answer 16, other options 36 (24 x 1.5) and 24')
ok([o[1] for o in gq['opts']] == [f'{o[0]} steps' for o in gq['opts']], '008 guess option labels match their values')
has(CT[2], f"A mate's step is {g_(ratio)} times the dockhand's", 'card 3 setup'); ok(not re.search(r'\d\s*(m|cm|km|mm)\b', CT[2]) and g_(MATE) not in CT[2], '008 guess card shows no metres (the reader works from the ratio)')
ok(gq['ok'] == f'Yes, {mn}. A longer step means fewer steps: {dn} ÷ {g_(ratio)} = {mn}.' and gq['no'] == f"Not quite. It's {mn}: a longer step means fewer steps. {dn} ÷ {g_(ratio)} = {mn}.", '008 guess feedback texts')
ok(not re.search(r'\bhis\b|\bhe\b|times fewer', gq['ok'] + gq['no'] + CT[2], re.I), '008 guess card and feedback use no pronoun for the mate and no "times fewer"')
gs = J('pier', 'guess', W=656)
for want in (f'the dockhand: {dn} steps', 'the mate: ? steps', f"one mate's step = {g_(ratio)} dockhand steps"): has(gs, want, 'guess scene')
ok(not re.search(r'\d\s*m\b', gs), '008 guess scene shows no metres')
ok(RD('pier', 'guess') == [('Dockhand', f'{dn} steps'), ("Mate's step", f'{g_(ratio)} times'), ("Mate's steps", '?'), ('Pier', 'same')], '008 guess readout')

rv = J('pier', 'reveal')
has(rv, f'{dn} × {g_(STEP)} m = {g_(dn * STEP)} m', 'reveal bracket, dockhand'); has(rv, f'{mn} × {g_(MATE)} m = {g_(mn * MATE)} m', 'reveal bracket, mate')
ok(dn * STEP == PIER == mn * MATE, '008 both ways make the pier: 24 x 0.5 = 12 = 16 x 0.75')
has(CT[3], f'{dn} × {g_(STEP)} m = {g_(dn * STEP)} m, and {mn} × {g_(MATE)} m = {g_(mn * MATE)} m', 'card 4 equations'); has(CT[3], f'{dn} ÷ {g_(ratio)} = {mn}', 'card 4 division')
has(CT[3], f'A longer step feels like it should give a bigger number, so {tempt} is a fair guess.', 'card 4 names the tempting 36 (its pull is the reader\'s own feeling, not a claim about children)')
ok(RD('pier', 'reveal') == [('Dockhand', f'{dn}×{g_(STEP)} m'), ('Mate', f'{mn}×{g_(MATE)} m'), ('Pier', f'{g_(PIER)} m'), ('Longer unit', 'fewer')], '008 reveal readout')
svg = sc('pier', 'reveal')['svg']
cells = lambda col: len(re.findall(rf'fill="var\(--{col}\)" fill-opacity="[.\d]+" stroke="var\(--ink\)" stroke-width="1"', svg))
ok(cells('amt') == dn and cells('fam') == mn, f'008 reveal scene draws {dn} dockhand cells and {mn} mate cells')
for lock in ('36', '24'):
    for w in (656, 340):                                                 # laptop (one line) and phone (two lines): the same words about the same person
        reach = int(lock) * MATE; txt_ = J('pier', 'reveal', W=w, g=lock)
        ok(f"{lock} of the mate's steps would reach {g_(reach)} m. The pier is {g_(PIER)} m." in txt_, f'008 locked {lock} at width {w}: the mate\'s steps reach {g_(reach)} m')
        ok('of his steps' not in txt_ and f"{lock} of the mate's steps" in txt_, f'008 locked {lock} at width {w}: it is the mate\'s steps, never "his" (his is the dockhand on this page)')
ok(36 * MATE == 27 and 24 * MATE == 18 and 36 * MATE > PIER and 24 * MATE > PIER, '008 36 mate steps = 27 m and 24 = 18 m, both past the 12 m pier')
ok(36 * STEP == 18 != 36 * MATE and 24 * STEP == PIER, '008 the dockhand\'s own 36 steps reach only 18 m, so a note that says "his steps" would give a false number (27 m is the mate\'s)')
ok(all('would reach' not in J('pier', 'reveal', W=w, g=g) for w in (656, 340) for g in ('16', '')), '008 no overshoot note for the right answer or an unlocked guess')

# ---------------------------------------------------------------- sheet B: agreeing, metric, converting, speed
men = 16                                                            # sixteen men's left feet (the woodcut)
ok(f'{men} men leaving church' in CT[4] and f'{men} left feet' in J('units', 'agree'), '008 card 5 and scene say 16 feet / men')
ag = J('units', 'agree'); ok(all(str(i) in ag.split() for i in range(1, men + 1)), '008 agree scene numbers the 16 feet')
ok(RD('units', 'agree')[0] == ('Left feet', str(men)) and 'a drawing, not data' in ag, '008 agree readout and "drawing, not data" label')
has(CT[4], "Jacob Köbel's surveying book, from the 1500s", 'card 5 Köbel line (hedged: a book from the 1500s)'); has(CT[4], f'shows a length called a rood: the left feet of {men} men leaving church', 'card 5 says the rood is a length')
ok('Whose foot?' == cards[4][4] and 'rod' not in CT[4].replace('Köbel', ''), '008 card 5 keeps rood (Köbel\'s name) apart from the page\'s rod')

d = J('units', 'defs'); ten_millionth = 10 ** 7; c_light = 299792458                 # the metre: 1/10,000,000 of pole to equator; light travels c metres in a second
has(CT[5], "In 1791 France's National Assembly declared the metre one ten-millionth", 'card 6, 1791 (the body Wikipedia names; the Academy is not claimed)'); ok(ten_millionth == 10000000 and Fr(1, ten_millionth) == Fr(1, 10 ** 7), '008 ten-millionth is 1/10,000,000')
has(d, f'the metre declared to be 1/{th(ten_millionth)} of the way from the North Pole to the equator, through Paris', 'defs scene 1791'); has(d, f'how far light goes in empty space in 1/{th(c_light)} of a second', 'defs scene 1983 (speed of light in empty space)')
has(CT[5], 'Today the speed of light fixes the metre (since 1983)', 'card 6 1983'); has(CT[5], 'a constant of nature the kilogram (mass, since 2019)', 'card 6 2019, with kilogram glossed as mass before card 7 defines it')
has(d, 'the kilogram, once set by a metal cylinder, now set by a constant of nature', 'defs scene 2019'); ok('last' not in d.lower(), '008 defs scene does not call the kilogram the last object (NIST: mass and temperature were both tied to objects until 2019)')
ok(re.search(r'1791.*1983.*2019', d) is not None, '008 defs scene lists 1791, 1983, 2019 in order')
ok(RD('units', 'defs') == [('1791', 'the Earth'), ('1983', 'light'), ('2019', 'a constant'), ('Once metal', 'kilogram')], '008 defs readout')

U = {'m': Fr(1), 'cm': Fr(1, 100), 'mm': Fr(1, 1000), 'km': Fr(1000)}                 # metres in each unit
cm_per_m, mm_per_m, m_per_km, mm_per_cm = U['m'] / U['cm'], U['m'] / U['mm'], U['km'] / U['m'], U['cm'] / U['mm']
ok((cm_per_m, mm_per_m, m_per_km, mm_per_cm) == (100, 1000, 1000, 10), '008 prefix model: 1 m = 100 cm = 1,000 mm; 1 km = 1,000 m; 1 cm = 10 mm')
mc = J('units', 'metric')
has(CT[6], f'So 1 m = {th(cm_per_m)} cm = {th(mm_per_m)} mm.', 'card 7 prefixes'); has(mc, f'1 metre = {th(cm_per_m)} cm', 'metric scene ruler'); has(mc, f'so 1 m = {th(cm_per_m)} cm = {th(mm_per_m)} mm, and 1 km = {th(m_per_km)} m', 'metric scene summary')
has(CT[6], 'A centimetre (cm) is a hundredth of a metre, a millimetre (mm) a thousandth', 'card 7 prefix words'); has(mc, f'1 km = {th(m_per_km)} m', 'the kilometre is defined on the scene, not the card')
ok(U['cm'] == Fr(1, 100) and U['mm'] == Fr(1, 1000) and U['km'] == 1000, '008 centi- is a hundredth, milli- a thousandth, kilo- a thousand')
edge_cm = 10; litre_cm3 = edge_cm ** 3; water_g_per_cm3 = 0.999972                      # a crate 10 cm each way; water at its densest, about 4 C
ok(litre_cm3 == 1000 and abs(litre_cm3 * water_g_per_cm3 - 1000) < 1, '008 a 10 cm cube holds 1,000 cm3 = 1 litre, and a litre of water is about 1 kg (999.97 g at its densest)')
has(CT[6], f'A {edge_cm} cm crate holds {th(litre_cm3)} cubes of 1 cm: one litre (L), about a kilogram (kg) of water', 'card 7 litre'); has(mc, f'{th(litre_cm3)} cubes of 1 cm = one litre (L); a litre of water weighs about 1 kilogram (kg)', 'metric scene litre')
ok(RD('units', 'metric') == [('1 m', f'{cm_per_m} cm'), ('1 cm', f'{mm_per_cm} mm'), ('1 m', f'{th(mm_per_m)} mm'), ('1 km', f'{th(m_per_km)} m')], '008 metric readout')
# the three zoomed rulers: each shows the first mark-to-mark span of the one above (100 cm by 10s, then 10 cm by 1s, then 1 cm by 0.1s)
spans = [(Fr(100), Fr(10)), (Fr(10), Fr(1)), (Fr(1), Fr(1, 10))]          # (cm shown, cm per tick)
ok(all(spans[i + 1][0] == spans[i][1] for i in range(2)) and all(a / b == 10 for a, b in spans), '008 zoom model: each ruler shows one tick-span of the one above, and has ten spans')
ok(f'the first {spans[1][0]} cm, zoomed: ticks are {spans[1][1]} cm' in mc and f'the first {spans[2][0]} cm, zoomed: ticks are 1 mm' in mc and f'1 metre = {spans[0][0]} cm' in mc, '008 metric ruler captions say what each zoomed ruler shows')
ticks = re.findall(r'<line x1="([-\d.]+)" y1="([-\d.]+)" x2="[-\d.]+" y2="[-\d.]+" stroke="var\(--ink\)" stroke-width="(1\.3|0\.8)"', sc('units', 'metric')['svg'])
rows = {}
for x, y, w in ticks: rows.setdefault(y, []).append((float(x), w))
gaps_ok = all(len({round(b[0] - a[0], 1) for a, b in zip(sorted(r), sorted(r)[1:])}) == 1 for r in rows.values())
ok(len(rows) == 3 and all(len(r) == 11 for r in rows.values()) and gaps_ok and all(sum(w == '1.3' for _, w in r) == 3 for r in rows.values()), f'008 each of the three rulers draws 11 evenly spaced ticks (ten spans), 3 of them long: {[len(r) for r in rows.values()]}')

# converting 12 m: multiply by a fraction that equals one, and by the foot
FOOT = Fr(3048, 10000); factor = Fr(100) * U['cm'] / U['m']                                # 100 cm over 1 m, as a ratio of lengths
cm12, mm12, ft12 = PIER * cm_per_m, PIER * mm_per_m, PIER / FOOT; ft_s = f'{float(ft12):.2f}'
ok(factor == 1 and PIER * factor * cm_per_m == cm12 == 1200 and mm12 == 12000 and ft_s == '39.37', '008 conversion factor 100 cm / 1 m = 1; 12 m = 1,200 cm = 12,000 mm = 39.37 ft')
inch = Fr(254, 100) / 100                                                                  # an inch is exactly 2.54 cm
ok(12 * inch == FOOT and float(ft12) > float(PIER) and cm12 > PIER and all(PIER / u > PIER for u in (U['cm'], U['mm'], FOOT)), '008 a foot is 12 inches of 2.54 cm = 0.3048 m, and every unit smaller than a metre gives a bigger number for the pier')
cv = J('units', 'convert')
has(CT[7], f'The pier is {th(cm12)} cm, {th(mm12)} mm, or {ft_s} feet (a foot is exactly {g_(FOOT)} m). A smaller unit gives a bigger number.', 'card 8 conversions'); has(CT[7], f'{g_(PIER)} m × 100 cm ÷ 1 m = {th(cm12)} cm', 'card 8 factor')
has(cv, f'{g_(PIER)} m × 100 cm ÷ 1 m = {th(cm12)} cm', 'convert scene factor'); has(cv, f'{g_(PIER)} m ÷ {g_(FOOT)} m per foot = {ft_s} feet', 'convert scene feet')
ok(sc('units', 'convert')['struck'] == ['m'] * 4 and sc('units', 'convert', p=.25)['struck'] == [], '008 convert scene strikes the four cancelled m units, and only after the counts are drawn')
ok(RD('units', 'convert') == [('Metres', f'{g_(PIER)} m'), ('Centimetres', th(cm12)), ('Millimetres', th(mm12)), ('Feet', ft_s)], '008 convert readout')
for need in (f'{g_(PIER)} m', f'{th(cm12)} cm', f'{ft_s} ft'): ok(need in cv, f'008 convert scene counts "{need}"')

# speed: distance per time, and the log line
nm, hrs = Fr(12), Fr(3, 2); knots = nm / hrs; NMI = 1852; kmh = float(knots * NMI / 1000)
ok(knots == 8 and abs(kmh - 14.816) < 1e-9 and f'{kmh:.1f}' == '14.8', '008 12 nautical miles in 1.5 h = 8 knots = 14.816 km/h (shown 14.8)')
sp = J('units', 'speed')
has(CT[8], f'A speed is distance per time. {nm} nautical miles in {g_(hrs)} hours is {nm} ÷ {g_(hrs)} = {knots} nautical miles per hour, or {knots} knots', 'card 9')
ok(not re.search(r'sea miles', ' '.join(CT) + ' '.join(s['texts'].__str__() for s in scenes if 'texts' in s)), '008 no "sea miles" gloss anywhere (no source uses it)'); has(sp, f'{nm} ÷ {g_(hrs)} = {knots} nautical miles per hour = {knots} knots', 'speed scene')
has(sp, f'1 nautical mile = {th(NMI)} m, so {knots} knots = {kmh:.1f} km/h', 'speed scene km/h')
glass_s, spacing = 28, (Fr(47) + Fr(3, 12)) * FOOT                                         # a 28 s glass; knots 47 ft 3 in apart
run_m = float(knots * NMI / 3600 * glass_s); out_knots = run_m / float(spacing)
ok(abs(out_knots - 8) < .01, f'008 at 8 knots in 28 s the ship goes {run_m:.1f} m, which is {out_knots:.3f} knot spacings: 8 knots run out')
ok(f'{float(spacing):.1f}' == '14.4' and abs(float(spacing) - 14.4018) < 1e-4, '008 47 ft 3 in = 14.4018 m (shown 14.4)')
share_t, share_d = round(3600 / glass_s), round(NMI / float(spacing))
ok(share_t == share_d == 129 and abs(3600 / glass_s - NMI / float(spacing)) / (3600 / glass_s) < .001, '008 28 s is about 1/129 of an hour and 14.4 m about 1/129 of a nautical mile (within 0.1%)')
has(sp, f'knots tied {float(spacing):.1f} m (47 ft 3 in) apart, in one common form, run out for {glass_s} s', 'speed scene knot spacing'); has(sp, f'{glass_s} s is about 1/{share_t} of an hour; {float(spacing):.1f} m is about 1/{share_d} of a nautical mile', 'speed scene shares')
has(CT[8], 'while a sand glass runs', 'card 9 log line (the spacing and the glass time are on the sheet)')
ok(len(re.findall(r'<circle[^>]*fill="var\(--rate\)"', sc('units', 'speed')['svg'])) == knots, '008 speed scene draws one knot per knot of speed (8) on the log line')
ok(RD('units', 'speed') == [('Nautical', f'{nm} miles'), ('Hours', g_(hrs)), ('Speed', f'{knots} knots'), ('Km/h', f'{kmh:.1f}')], '008 speed readout')
def heading(svg):                                                                         # which way the drawn ship points: where its bridge (the small box) sits along the hull, after the mirror
    m = re.search(r'<g transform="translate\(([-\d.]+) 0\) scale\(-1 1\)">', svg); tx = float(m.group(1)) if m else None
    hull = re.search(r'<path d="M([-\d.]+) ([-\d.]+)L([-\d.]+) [-\d.]+L[^"]*" fill="var\(--sheet\)"', svg[m.end():] if m else svg); x0, x1 = float(hull.group(1)), float(hull.group(3))
    box = re.search(r'<rect x="([-\d.]+)" y="[-\d.]+" width="([-\d.]+)" height="[-\d.]+" fill="var\(--sheet\)" stroke="var\(--ink\)" stroke-width="1.3"', svg[m.end():] if m else svg)
    cx = float(box.group(1)) + float(box.group(2)) / 2
    if tx is not None: x0, x1, cx = tx - x1, tx - x0, tx - cx                               # apply the mirror x -> tx - x
    return (cx - x0) / (x1 - x0), x0                                                       # 0 = bridge at the left end, 1 = at the right end; and where the hull's left end is
sv = sc('units', 'speed')['svg']; frac, hull_left = heading(sv)
log = re.search(r'<line x1="([-\d.]+)" y1="[-\d.]+" x2="([-\d.]+)" y2="[-\d.]+" stroke="var\(--wood\)"', sv)
ok(frac < .5 and log and float(log.group(2)) < float(log.group(1)) and abs(float(log.group(1)) - hull_left) < 1, '008 speed scene: the log line trails to the left from the ship\'s left end, which is the end with the bridge (the stern), so the ship sails right, bow first')

# ---------------------------------------------------------------- sheet C: checking
t0 = datetime(2000, 1, 1, 9, 40); dur_h = 2.5; end = t0 + timedelta(hours=dur_h); whole, frac = str(dur_h).split('.')
slip_min = int(frac.ljust(2, '0'))                                                         # ".5" read as ".50": 50 minutes
slip = t0 + timedelta(hours=int(whole), minutes=slip_min); hhmm = lambda t: f'{t.hour}:{t.minute:02d}'; half_hr_min = int(round((dur_h % 1) * 60))
ok(hhmm(end) == '12:10' and hhmm(slip) == '12:30' and slip_min == 50 and half_hr_min == 30, '008 9:40 + 2.5 h = 12:10; reading 2.5 as 2 h 50 gives 12:30; 0.5 hour is 30 minutes')
mid = t0 + timedelta(hours=int(whole))
has(CT[9], f'a ship starts unloading at {hhmm(t0)} and needs {g_(dur_h)} hours', 'card 10 question'); has(CT[9], f'{hhmm(t0)} + {whole} h = {hhmm(mid)}, plus {half_hr_min} min = {hhmm(end)}, not {hhmm(slip)}', 'card 10 answer'); has(CT[9], f'0.5 hour is {half_hr_min} minutes', 'card 10 half hour')
cl = J('check', 'try'); has(cl, f'{hhmm(t0)} + {whole} h = {hhmm(mid)}', 'clock scene line 1'); has(cl, f'+ {half_hr_min} min = {hhmm(end)}', 'clock scene line 2'); has(cl, f'not {hhmm(slip)}: that reads {g_(dur_h)} as {whole} h {slip_min} min', 'clock scene slip'); has(cl, f'shaded: {whole} h {half_hr_min} min', 'clock scene names the shaded sector')
raw = ' '.join(sc('check', 'try')['texts'])
ok(f'{whole}\u00a0h\u00a0{slip_min}\u00a0min' in raw and f'{whole}\u00a0h {half_hr_min}\u00a0min' in raw, '008 clock scene keeps "2 h 50 min" and "2 h 30 min" on one line (no-break spaces)')
ok(cards[9][4] == f'{g_(dur_h)} hours', '008 card 10 heading is 2.5 hours')
ok('Teaching guides' not in CT[9] and 'guides' not in ' '.join(s[0] for s in page['sources']).lower(), '008 no claim that teaching guides list the 12:30 slip (no source reads that way)')
sector = sc('check', 'try')['svg']; ang = lambda m: (m / 60 % 12) * 30
sweep = (ang(end.hour * 60 + end.minute) - ang(t0.hour * 60 + t0.minute)) % 360
ok(abs(sweep - dur_h * 30) < 1e-9 and re.search(r'fill="var\(--amt\)" fill-opacity="\.25"', sector), '008 the shaded sector the label names is drawn, and it sweeps 2.5 hours x 30 degrees = 75 degrees')
has(cl, 'a habit thought to go back to Sumer and Babylon', 'clock scene sixties (hedged)')
ok(RD('check', 'try') == [('Starts', hhmm(t0)), ('Takes', f'{g_(dur_h)} hours'), ('Now', hhmm(end)), ('Finishes', hhmm(end))], '008 clock readout')
def hands(svg):                                                                           # clock angles (degrees clockwise from 12) from the drawn hand lines
    L = re.findall(r'<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)" stroke="var\(--ink\)" stroke-width="(3\.4|2)"', svg)
    cx, cy = [(a, b) for a, b, _, _, w in L if w == '3.4'][0]                                # the hour hand starts at the clock's centre
    ang = lambda x2, y2: round(math.degrees(math.atan2(float(x2) - float(cx), -(float(y2) - float(cy)))) % 360, 1)
    return {w: ang(x2, y2) for a, b, x2, y2, w in L if (a, b) == (cx, cy)}
for when, at, nm_ in ((end, 1, '12:10'), (t0, 0, '9:40')):
    h = hands(sc('check', 'try', p=at)['svg']); want_hour, want_min = ((when.hour % 12) + when.minute / 60) * 30, when.minute * 6
    ok(abs(h['3.4'] - want_hour) < .6 and abs(h['2'] - want_min) < .6, f'008 clock drawn at {nm_}: hour hand {h["3.4"]} deg (want {want_hour}), minute hand {h["2"]} deg (want {want_min})')

def mul(a, b):                                                                            # a tiny unit algebra: {unit: exponent}
    r = dict(a)
    for k, v in b.items(): r[k] = r.get(k, 0) + v
    return {k: v for k, v in r.items() if v}
inv = lambda a: {k: -v for k, v in a.items()}
KG, LITRE = {'kg': 1}, {'L': 1}; per_litre = mul(KG, inv(LITRE))                          # kg per litre
fuel_kg, kg_l = Fr(2000), Fr(4, 5); fuel_l, fuel_bad = fuel_kg / kg_l, fuel_kg * kg_l
ok(fuel_l == 2500 and mul(KG, inv(per_litre)) == LITRE, '008 2,000 kg / (0.8 kg per litre) = 2,500 and the units come out as litres (kg cancel)')
ok(fuel_bad == 1600 and mul(KG, per_litre) == {'kg': 2, 'L': -1} and mul(KG, per_litre) != LITRE, '008 2,000 x 0.8 = 1,600 but its unit is kg x kg per litre, not litres: it means nothing')
ok(all(Fr(2000) / (Fr(k, 10)) > 2000 for k in range(1, 10)) and fuel_l > fuel_kg, '008 sense check: any litre lighter than 1 kg means more litres than kilograms (2,500 > 2,000)')
fu = J('check', 'fuel'); K, KL = th(fuel_kg), g_(kg_l)
has(CT[10], f'A tug needs {K} kg of fuel at {KL} kg per litre (made up). How many litres?', 'card 11 setup (made up, and per litre of THIS fuel, not water)'); has(CT[10], f'Carry the units: {K} kg ÷ {KL} kg per litre = {th(fuel_l)} litres', 'card 11 division'); has(CT[10], 'Multiply instead and you get “kg times kg per litre”: nonsense', 'card 11 wrong way')
has(fu, f'{K} kg ÷ {KL} kg per litre = {th(fuel_l)} litres', 'fuel scene line 1'); has(fu, f'{K} kg × {KL} kg per litre = {th(fuel_bad)} kg × kg per litre?', 'fuel scene wrong way'); has(fu, f'a litre of this fuel weighs {KL} kg, less than 1 kg, so you need more litres than kilograms: {th(fuel_l)} > {K}', 'fuel scene sense check (fuel, not water: card 7 says a litre of water is about 1 kg)'); has(fu, 'tug', 'fuel scene draws and names the tug the card talks about')
ok(sc('check', 'fuel')['struck'] == ['kg', 'kg'] and f'{th(fuel_l)} litres' in fu, '008 fuel scene strikes the two kg and fills the tank to 2,500 litres')
ok(RD('check', 'fuel') == [('Fuel needed', f'{K} kg'), ('Fuel litre', f'{KL} kg'), ('Litres', th(fuel_l)), ('Other way', 'nonsense')], '008 fuel readout')

# Gimli: pounds loaded where kilograms were needed (the 7,682 L aboard is from the sources, used only to cross-check)
need_kg, lb = 22300, Fr(45359237, 100000000)
loaded_kg = need_kg * float(lb); loaded_r = round(loaded_kg / 100) * 100
ok(loaded_r == 10100 and abs(loaded_kg - 10115) < 1 and loaded_kg < need_kg / 2, '008 22,300 lb = 10,115 kg (shown "about 10,100"), less than half of the 22,300 kg needed')
d_kg = 0.803; d_lb = d_kg / float(lb)
ok(f'{d_lb:.2f}' == '1.77' and d_lb > d_kg and f'{float(lb):.2f}' == '0.45', '008 0.803 kg per litre is 1.77 pounds per litre (a pound is about 0.45 kg, smaller, so the number is bigger)')
aboard_L = 7682; add_L = (need_kg - aboard_L * 1.77) / 1.77; total_kg = (aboard_L + add_L) * d_kg
ok(abs(add_L - 4917) < 1 and abs(total_kg - loaded_kg) < 5 and round(total_kg / 100) * 100 == loaded_r, f'008 cross-check from the event: adding {add_L:.0f} L by the wrong factor leaves {total_kg:.0f} kg aboard, about {th(loaded_r)} kg')
gi = J('check', 'gimli'); N, LD, DL, DK, LBK = th(need_kg), th(loaded_r), f'{d_lb:.2f}', g_(d_kg), f'{float(lb):.2f}'
has(CT[11], 'In 1983 an Air Canada jet ran out of fuel in the air. Its sums used pounds per litre instead of kilograms per litre.', 'card 12 event'); has(CT[11], f'It ended up with about {LD} kg aboard, not the {N} kg it needed, and glided down at Gimli, Manitoba.', 'card 12 outcome')
# 10,100 kg is the TOTAL in the tanks (7,682 L were aboard already); only 4,917 L were added, so the page must say "aboard", never "took on" or "loaded"
added_kg = add_L * d_kg
ok(abs(added_kg - 3948) < 5 and abs(added_kg - loaded_r) > 6000 and abs(total_kg - loaded_kg) < 5, f'008 Gimli: adding {add_L:.0f} L put on only about {added_kg:.0f} kg; the {th(loaded_r)} kg is the total aboard (aboard {aboard_L} L = {aboard_L * d_kg:.0f} kg, plus the added)')
gtext = CT[11] + ' ' + gi + ' ' + ' '.join(sc('check', 'gimli')['texts']) + sc('check', 'gimli')['label'] + ' '.join(l + ' ' + v for l, v in RD('check', 'gimli'))
ok(not re.search(r'took on|take on|loaded|added|put on', gtext, re.I), '008 Gimli text never says the jet "took on" or was "loaded" with 10,100 kg (that is the total aboard, not the amount added)')
ok('aboard' in CT[11] and 'aboard:' in gi and 'aboard' in sc('check', 'gimli')['label'], '008 Gimli card, scene and aria label all say aboard')
has(gi, f'needed: {N} kg', 'gimli scene needed'); has(gi, f'aboard: about {LD} kg', 'gimli scene aboard'); has(gi, 'less than half', 'gimli scene fraction'); has(gi, f'the same fuel: {DK} kg per litre = {DL} pounds per litre', 'gimli scene densities')
has(gi, f'a pound is smaller (about {LBK} kg), so its number is bigger', 'gimli scene pound'); has(gi, f'{N} pounds is only about {LD} kg', 'gimli scene conversion'); has(gi, 'reports differ on who made the error', 'gimli scene hedge')
ok(not re.search(r'blame|crew|pilot|mechanic', CT[11], re.I), '008 card 12 blames no one')
ok(RD('check', 'gimli') == [('Needed', f'{N} kg'), ('Aboard', f'{LD} kg'), ('Pound/litre', DL), ('Kg/litre', DK)], '008 gimli readout')
for src in ('en.wikipedia.org/wiki/Gimli_Glider', 'cbc.ca/archives'): ok(any(src in s[1] for s in page['sources']), f'008 Gimli figures are cited to {src}')

# rounding to marks
def read_to(x, mark): return Fr(round(Fr(x) / Fr(mark))) * Fr(mark)
rope = Fr(347, 100); marks = [Fr(1), Fr(1, 10), Fr(1, 100)]; reads = [read_to(rope, m) for m in marks]; halves = [m / 2 for m in marks]
ok([float(r) for r in reads] == [3, 3.5, 3.47], '008 a 3.47 m rope reads 3 m, 3.5 m and 3.47 m on metre, 10 cm and 1 cm marks')
ok(all(abs(r - rope) <= h for r, h in zip(reads, halves)) and halves == [Fr(1, 2), Fr(1, 20), Fr(1, 200)], '008 each reading is within half a mark: 0.5, 0.05, 0.005 m')
worst = {m: max(abs(read_to(Fr(i, 1000), m) - Fr(i, 1000)) for i in range(0, 5001)) for m in marks}
ok(all(w <= m / 2 and w >= m / 2 * Fr(99, 100) for m, w in worst.items()), '008 over 5,000 lengths the biggest reading error is just under half a mark for every mark size')
ok(reads[1] * 100 == 350 and halves[1] * 100 == 5, '008 3.5 m = 350 cm, good to half of 10 cm = 5 cm')
fz = J('check', 'fuzz'); conv_s = f'{g_(reads[1])} m = {g_(reads[1] * 100)} cm, still good to only {g_(halves[1] * 100)} cm'
has(CT[12], f'A rope end really {g_(rope)} m long reads {g_(reads[0])} m on metre marks, {g_(reads[1])} m on 10 cm marks and {g_(reads[2])} m on 1 cm marks.', 'card 13 readings'); has(CT[12], f'{g_(reads[1])} m is {g_(reads[1] * 100)} cm, still good to only {g_(halves[1] * 100)} cm', 'card 13 conversion')
for nm_, r, hh in zip(('metre marks', '10 cm marks', '1 cm marks'), reads, halves):
    has(fz, f'{nm_}: reads {g_(r)} m', 'fuzz scene reading'); has(fz, f'off by up to {g_(hh)} m', 'fuzz scene error')
has(fz, conv_s, 'fuzz scene conversion'); has(fz, f'a rope end that is really {g_(rope)} m (a made-up number)', 'fuzz scene label')
def leader_hits(svg):                                                                      # does the dashed line from the rope end run through any "off by up to" label? (a label is about 0.5 x its font size wide per character)
    leaders = [tuple(map(float, m)) for m in re.findall(r'<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)" stroke="var\(--amt\)" stroke-width="1" stroke-dasharray="3 3" opacity="0\.60"', svg)]
    labels = [(float(x), float(y), float(s), len(w)) for x, y, s, w in re.findall(r'<text x="([-\d.]+)" y="([-\d.]+)" font-size="([\d.]+)" fill="[^"]*" text-anchor="middle">(off by up to[^<]*)</text>', svg)]
    return len(leaders), len(labels), [(lx, ly) for x1, y1, x2, y2 in leaders for lx, ly, s, n in labels if abs(x1 - lx) < n * s * .25 and max(y1, y2) > ly - s and min(y1, y2) < ly + .3 * s]
for w in (656, 340):
    nl, nb, hits = leader_hits(sc('check', 'fuzz', W=w)['svg'])
    ok(nl == 3 and nb == 3 and not hits, f'008 fuzz scene at width {w}: the dashed line from the rope end is drawn on all 3 rulers and runs through none of the 3 "off by up to" labels: {hits}')
ok(RD('check', 'fuzz') == [('Metre marks', f'{g_(reads[0])} m'), ('10 cm marks', f'{g_(reads[1])} m'), ('1 cm marks', f'{g_(reads[2])} m'), ('Really', f'{g_(rope)} m')], '008 fuzz readout')

nmz = J('check', 'names')
for term in ('unit', 'measure', 'metric system', 'SI', 'prefixes', 'conversion factor', 'compound unit', 'unit analysis', 'precision', 'error'): has(nmz, term + ':', 'names scene term')
has(nmz, 'NIST, the US standards institute, has a policy: a result is complete only with a statement of its uncertainty (how far off it may be)', 'names scene NIST line (NIST and uncertainty glossed where they first appear)')
has(nmz, 'unit: the thing you count copies of', 'names scene unit row'); ok(page['names'][0][0] == 'The thing you count copies of', '008 names drawer: a unit is the thing you count copies of (not only a length: mass, time and speed are units too)')
for term in ('unit', 'measure', 'conversion', 'unit analysis', 'precision', 'error'): ok(f'<b>{term}</b>' in cards[13][5], f'008 card 14 names "{term}"')
ok(len(page['names']) == 10, '008 names drawer lists the 10 real names')
ok(RD('check', 'names') == [('Unit', 'the copy'), ('Measure', 'the count'), ('Rounded', 'always'), ('Check with', 'the units')], '008 names readout')

# ---------------------------------------------------------------- practice
plank_cm, crates, x = Fr(24, 10) * 100, 0, Fr(0)
while x < plank_cm: x += 30; crates += 1
pr = page['prac']; PT = [tag(pr[0][0]), ' '.join(tag(s) for s in pr[0][1]), tag(pr[1][0]), tag(pr[1][1]), tag(pr[2][0]), tag(pr[2][1])]
ok(plank_cm == 240 and crates == 8, '008 P1: a 2.4 m plank is 240 cm and eight 30 cm crates (laid one by one)')
has(PT[0], 'A plank is 2.4 m long', 'P1 question'); has(PT[1], f'2.4 m × 100 cm ÷ 1 m = {plank_cm} cm', 'P1 step 2'); has(PT[1], f'{plank_cm} cm ÷ 30 cm per crate = {crates} crates', 'P1 step 3'); has(PT[1], f'{plank_cm} cm, and {crates} crates.', 'P1 answer')
ferry_kn = Fr(18) / Fr(3, 2); ferry_kmh = float(ferry_kn * Fr(1852, 1000))
ok(ferry_kn == 12 and abs(ferry_kmh - 22.224) < 1e-9 and f'{ferry_kmh:.1f}' == '22.2' and Fr(1) + Fr(30, 60) == Fr(3, 2) != Fr(130, 100), '008 P2: 1 h 30 min = 1.5 h (not 1.30); 18 / 1.5 = 12 knots; 12 x 1.852 = 22.224 = about 22.2 km/h')
has(PT[2], f'1 h 30 min is 1.5 hours, because 30 minutes is a half, not 0.30. So 18 ÷ 1.5 = {ferry_kn} knots. Now {ferry_kn} × 1.852 = ___ km/h.', 'P2 question and steps'); has(PT[3], f'{ferry_kn} knots, and {ferry_kmh:g} km/h, so about {ferry_kmh:.1f} km/h.', 'P2 answer')
wall = [Fr(2) * i for i in range(15)]; wall_m = wall[-1] - wall[0]
ok(len(wall) == 15 and wall_m == 28 and wall_m * 100 == 2800 and 15 * 2 == 30 != wall_m, '008 P3: 15 posts 2 m apart span 28 m = 2,800 cm; counting posts gives the 30 m trap')
has(PT[5], f'{th(wall_m * 100)} cm. {len(wall)} posts have {len(wall) - 1} gaps, and {len(wall) - 1} × 2 m = {wall_m} m = {th(wall_m * 100)} cm. (Counting posts instead of gaps gives {len(wall) * 2} m, the posts trap again.)', 'P3 answer')

# ---------------------------------------------------------------- every equation the page prints is true
NUM = r'\d[\d,]*\.?\d*'
EQ = re.compile(rf'((?:{NUM}(?: [a-zA-Z]+(?: per [a-zA-Z]+)?)?\s*[×÷]\s*)+{NUM})(?: [a-zA-Z]+(?: per [a-zA-Z]+)?)?\s*=\s*({NUM})')
def check_eqs(text):
    found = []
    for lhs, rhs in EQ.findall(text):
        nums = [float(n.replace(',', '')) for n in re.findall(NUM, lhs)]; ops = re.findall('[×÷]', lhs); v = nums[0]
        for o, n in zip(ops, nums[1:]): v = v * n if o == '×' else v / n
        shown = rhs.replace(',', ''); dec = len(shown.split('.')[1]) if '.' in shown else 0
        found.append((lhs, rhs, abs(v - float(shown)) <= .5 * 10 ** -dec + 1e-9))
    return found
alltext = [tag(c[5]) for c in cards] + [GQ(c)['ok'] + ' ' + GQ(c)['no'] for c in cards if GQ(c)] + PT + [rem[3]] + [' '.join(s['texts']) for s in scenes if 'texts' in s and s['p'] == 1 and not s['g']]
eqs = [e for t in alltext for e in check_eqs(t)]
badeq = [e for e in eqs if not e[2]]
ok(len(eqs) >= 40 and not badeq, f'008 all {len(eqs)} printed multiplications and divisions are right (to the digits shown); wrong: {badeq[:3]}')

# ---------------------------------------------------------------- spelling, sources, claims
every = ' '.join(alltext + [page['intro'], page['outro']] + [n[0] + ' ' + n[1] for n in page['names']])
ok(not re.search(r'harbour|\bmeters?\b|\bliters?\b|neighbour|colour', every, re.I), '008 spelling follows the research note: harbor, metre, litre (neighbor)')
ok(re.search(r'\bmetres?\b', every) and re.search(r'\blitres?\b', every) and re.search(r'\bharbors?\b', every), '008 the page uses harbor, metre and litre')
srcs = [s[1] for s in page['sources']]
ok(len(srcs) == len(set(srcs)) and all(u.startswith('https://') for u in srcs), '008 every source is a unique https link')
# claim -> the link that carries it (each was opened and read, except where noted in work/008/build.md)
claims = {'wikipedia.org/wiki/Foot_(unit)': 'Köbel woodcut: the rood from the left feet of 16 men (c. 1535)', 'wikipedia.org/wiki/Metre': '1791: the National Assembly declared the metre a ten-millionth of the pole-to-equator distance',
          'physicsworld.com': '1983 metre', 'bipm.org/en/history-si/metre': '1983: light in vacuum', 'nist.gov/si-redefinition': '2019 kilogram', 'nist.gov/node/1338201': 'litre of water and the kilogram',
          'wikipedia.org/wiki/Litre': '10 cm cube is a litre', 'bipm.org/en/measurement-units/si-prefixes': 'prefixes', 'nist.gov/pml/us-surveyfoot': 'foot 0.3048 m', 'wikipedia.org/wiki/Pound_(mass)': 'a pound is 0.45359237 kg',
          'wikipedia.org/wiki/Nautical_mile': 'nautical mile 1,852 m', 'wikipedia.org/wiki/Knot_(unit)': 'knot, log line, 28 s glass', 'livescience.com': 'sixties from Sumer and Babylon',
          'wikipedia.org/wiki/Gimli_Glider': 'Gimli Glider figures', 'cbc.ca/archives': 'Gimli Glider date and units', 'nist.gov/pml/nist-tn-1297-appendix-c': 'NIST uncertainty policy (the sentence is on Appendix C)'}
ok(all(any(k in u for u in srcs) for k in claims), '008 every claim on the page has a source link that carries it: ' + ', '.join(k for k in claims if not any(k in u for u in srcs)))
gone = ('nap.edu', 'nzmaths', 'britannica.com', 'nationalgeographic', 'edu.rsc.org', 'nist-tn-1297-measurement-uncertainty-1-introduction')   # unreadable here, or did not carry the claim
ok(not [k for k in gone if any(k in u for u in srcs)], '008 no source is listed that could not be read or did not carry its claim: ' + ', '.join(k for k in gone if any(k in u for u in srcs)))
ok(any('2026-11-28' in s[0] and 'bipm.org' in s[1] for s in page['sources']), '008 the "today" claim about the metre is dated in its source line (2026-11-28)')
ok('2026-11-28' not in ' '.join(CT), '008 no build-date stamp in the card text')
ok(any(k in ' '.join(CT) for k in ('A smaller unit gives a bigger number',)) and all(PIER / u > PIER for u in (U['cm'], U['mm'])), '008 card 8 claims a smaller unit gives a bigger number, and the page\'s own 1,200 cm and 12,000 mm show it')
dates = {'1791': CT[5], '1983': CT[5], '2019': CT[5], '1500s': CT[4]}
ok(all(k in v for k, v in dates.items()) and 'In 1983 an Air Canada' in CT[11], '008 history dates shown: 1500s, 1791, 1983, 2019, Gimli 1983')
ok(not re.search(r'children|\bmost\b|common', CT[3], re.I), '008 no claim about what children do or what is common (the NAP source could not be read)')
# the outro names the neighbours by their catalog titles
cat = {}
for f in (ROOT / 'src' / 'catalog').rglob('*.json'):
    d_ = json.loads(f.read_text())
    for r in (d_.get('nodes', []) if isinstance(d_, dict) else d_):
        if isinstance(r, dict) and 'code' in r: cat[r['code']] = r
near = cat['008']['nearby']
ok(len(near) == 2 and all(f"{c} {cat[c]['title']}" in page['outro'] for c in near), f"008 outro names the catalog neighbours {near} by their catalog titles")
# phone budget: every card body fit six lines at 390 px (about 36 to 40 characters a line) when measured; keep the text as short
ok(all(len(CT[i]) <= 245 for i in range(len(cards)) if i != 2), '008 card bodies stay short enough for six phone lines (245 characters or fewer): ' + str([(i, len(CT[i])) for i in range(len(cards)) if len(CT[i]) > 245]))
