"""Answer checks for node 2701: every number, name and date the page shows, recomputed. Run: python tests.py answers 2701

The page is run in node with the engine's DOM calls stubbed, which gives the strings a learner would see (card text, readout cells,
scene text, aria labels) and the drawings. Each check below recomputes the value from its own model (a list of twelve climbers sorted
into groups, Smart's seven parts, the steps' tread heights read back out of the drawn path) and compares it with those strings.
Expected strings are built here from the recomputed values, not copied from the page. The dates and names are claims from the
sources named in the research note; they are checked against the text the page shows, not derived."""
import re, os, sys, json, math, shutil, subprocess
from pathlib import Path

_f = Path(sys._getframe().f_code.co_filename).resolve()
ROOT, PAGE_JS = _f.parents[3], _f.with_name('2701.js')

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
const P = ctx.__PAGE, S = ctx.SCENES, out = {page: P, scenes: [], geo: null};
const sizes = [[656, 640], [340, 420], [340, 300], [340, 235], [1000, 700], [520, 500]];
const ps = [0, .25, .5, .75, 1];
const seen = new Set();
for (const [sc, st] of P.cards.map(c => [c[0], c[1]])) {
  if (seen.has(sc + st)) continue; seen.add(sc + st);
  for (const [W, H] of sizes) for (const p of ps) for (const g of (st === 'reveal' ? ['', 'both', 'neither', 'believer'] : [''])) {
    const G = g ? {'2701-who': g} : {};
    try {
      const r = S[sc](W, H, st, p, G);
      out.scenes.push({sc, st, W, H, p, g, svg: r.svg, read: r.read, label: r.label});
    } catch (e) { out.scenes.push({sc, st, W, H, p, g, err: String(e)}); }
  }
}
const pic = vm.runInContext('(() => { const P = picture(0, 0, 656, 640, {}); return {nT: P.nT, yG: P.yG, rise: P.rise, tops: Array.from({length: P.nT}, (_, i) => P.top(i)), a: P.a, mid: Array.from({length: P.nT}, (_, i) => P.mid(i)), x0: P.x0, run: P.run}; })()', ctx);
out.geo = pic;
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
ok(node is not None, '2701 node (or the Playwright node driver) is available to run the page')
R = None
if node:
    env = dict(os.environ, LW_ENGINE=str(ROOT / 'src/page/engine.js'), LW_KIT=str(ROOT / 'src/kits/steps.js'), LW_PAGE=str(PAGE_JS))
    run = subprocess.run([node, '-e', HARNESS], capture_output=True, text=True, timeout=180, env=env)
    ok(run.returncode == 0 and run.stdout.startswith('{'), '2701 the page runs in node without errors ' + run.stderr[-300:])
    if run.returncode == 0: R = json.loads(run.stdout)
if R is None:
    raise RuntimeError('2701 the page could not be run in node, so no page text can be checked')

page, scenes, geo = R['page'], R['scenes'], R['geo']
cards = page['cards']
strip = lambda h: re.sub(r'<[^>]+>', '', h).replace('&amp;', '&')
CT = [strip(c[5]) for c in cards]                                   # visible card text by card index
IDX = {(c[0], c[1]): i for i, c in enumerate(cards)}
def sc(scene, step, W=656, H=640, p=1, g=''):
    r = [s for s in scenes if (s['sc'], s['st'], s['W'], s['H'], s['p'], s['g']) == (scene, step, W, H, p, g)]
    assert r, (scene, step, W, H, p, g)
    return r[0]
def texts(s):
    out = []
    for m in re.finditer(r'<text x="([-\d.]+)" y="([-\d.]+)" font-size="([\d.]+)" fill="[^"]*"( text-anchor="(\w+)")?[^>]*>(.*?)</text>', s['svg']):
        out.append((float(m.group(1)), float(m.group(2)), float(m.group(3)), m.group(5) or 'start', strip(m.group(6))))
    return out
J = lambda *a, **k: ' '.join(t[4] for t in texts(sc(*a, **k)))
RD = lambda *a, **k: [(l, v) for l, v in re.findall(r'<span>(.*?)</span><b>(.*?)</b>', sc(*a, **k)['read'])]
ALLTEXT = ' '.join(CT) + ' ' + page['intro'] + ' ' + ' '.join(strip(str(x)) for x in page['remember'][1:2])

ok(not any('err' in s for s in scenes), '2701 every scene draws at every size and step without raising: ' + str([s for s in scenes if 'err' in s][:1]))
ok(not any(re.search(r'NaN|undefined|Infinity', s.get('svg', '') + s.get('read', '') + s.get('label', '')) for s in scenes), '2701 no NaN, undefined or Infinity in any drawing, readout or label')

# ---------------------------------------------------------------- the made-up crowd, sorted by a simulation
people = list(range(12))                       # twelve climbers, sorted in the order the card describes them
at_basin = people[:5]; sitting = people[5:9]; went_in = [x for x in people if x not in at_basin and x not in sitting]
n_total, n_basin, n_sit, n_in = len(people), len(at_basin), len(sitting), len(went_in)
ok((n_total, n_basin, n_sit, n_in) == (12, 5, 4, 3), '2701 the crowd: 12 climbers = 5 at the basin + 4 sitting + 3 going straight in')
tally = lambda s: len(re.findall(r'class="tally"', s['svg']))
for W, H in [(656, 640), (340, 420), (340, 300)]:
    full = sc('notes', 'tally', W, H, 1)
    ok(tally(full) == n_total, f'2701 tally at {W}x{H}: {n_total} strokes drawn at the end')
    ok(RD('notes', 'tally', W, H, 1) == [('Climbers', str(n_total)), ('At basin', str(n_basin)), ('Sit', str(n_sit)), ('Straight in', str(n_in))], f'2701 tally readout at {W}x{H}: 12, 5, 4, 3')
    ok(f'a made-up crowd of {n_total}' in J('notes', 'tally', W, H, 1) or f'made up: {n_total} climbers' in J('notes', 'tally', W, H, 1), f'2701 tally caption at {W}x{H} says the crowd is made up')
for p in (0, .25, .5, .75, 1):                 # the readout counts what is drawn so far
    s = sc('notes', 'tally', 656, 640, p); got = tally(s); rd = RD('notes', 'tally', 656, 640, p)
    exp_b = min(got, n_basin); exp_s = min(max(got - n_basin, 0), n_sit); exp_i = max(got - n_basin - n_sit, 0)
    ok([v for _, v in rd] == [str(got), str(exp_b), str(exp_s), str(exp_i)], f'2701 tally readout matches the {got} strokes drawn at p={p}')
five = sc('notes', 'tally', 656, 640, 1)['svg']
ok(len(re.findall(r'class="tally" x1="([\d.]+)" y1="([\d.]+)" x2="\1"', five)) == n_basin - 1 + n_sit + n_in, '2701 tally: the groups are drawn as upright strokes, and the fifth of a group of five is a slash across the four')
t6 = CT[IDX[('notes', 'tally')]]
ok(f'{n_basin} stop at the basin, {n_sit} sit halfway, {n_in} go straight in' in t6 and 'made-up crowd' in t6, '2701 tally card: 5 stop at the basin, 4 sit halfway, 3 go straight in; says made up')
pr = page['prac']
ok(pr[0][0].startswith('Twelve people climb. Five stop at the basin and four sit halfway.') and f'<b>{n_in}</b> go straight in' in pr[0][1][2] and f'{n_total} − {n_basin} − {n_sit}' in pr[0][1][1], '2701 practice 1: 12 − 5 − 4 = 3 go straight in (question and answer)')

# ---------------------------------------------------------------- Smart's seven parts
SMART = ['doctrinal', 'mythological', 'ethical', 'ritual', 'experiential', 'institutional', 'material']   # as listed on the Ninian Smart page
PLAIN = {'doctrinal': 'what is taught', 'mythological': 'stories told', 'ethical': 'rules for living', 'ritual': 'what is done', 'experiential': 'what people feel', 'institutional': 'groups and leaders', 'material': 'things and places'}
pic_shown = ['ritual', 'institutional', 'material']                 # the steps picture: the climb, the board, the basin and steps
not_shown = [x for x in SMART if x not in pic_shown]
nw = lambda k: ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'][k]
ok(len(SMART) == 7 and len(pic_shown) == 3 and len(not_shown) == 4, '2701 parts: 7 in the scheme, 3 shown, 4 not shown')
t7 = CT[IDX[('parts', 'parts')]]
ok(all(PLAIN[x] in t7 for x in SMART) and all(x not in t7 for x in SMART), '2701 parts card lists all seven in plain words and none of the real names yet')
ok(f'{nw(7).capitalize()} parts to look at' == cards[IDX[('parts', 'parts')]][4] and f'On the steps, {nw(3)} show' in t7 and f'{nw(4).capitalize()} are hatched' in t7, '2701 parts card: heading "Seven parts to look at"; three show; four are hatched')
ok(all(f'{PLAIN[x]}' in t7 for x in pic_shown) and 'the climb (what is done)' in t7 and 'the board (groups and leaders)' in t7 and 'the basin and steps (things and places)' in t7, '2701 parts card: the climb is ritual, the board institutional, the basin and steps material')
for W, H in [(656, 640), (340, 420), (340, 300)]:
    s = sc('parts', 'parts', W, H, 1)
    ok(RD('parts', 'parts', W, H, 1) == [('Parts', '7'), ('Shown', '3'), ('Not shown', '4'), ('Scheme', 'Smart’s')], f'2701 parts readout at {W}x{H}: 7, 3, 4')
    ok(len(re.findall(r'<circle cx="[\d.]+" cy="[\d.]+" r="9.5"', s['svg'])) == 2 * len(pic_shown), f'2701 parts at {W}x{H}: 3 letter tags on the picture and 3 on the lit blocks')
    ok(len(re.findall(r'rx="5" fill="url\(#tshatch\)"', s['svg'])) == len(not_shown), f'2701 parts at {W}x{H}: exactly the 4 unseen parts are hatched')
    ok(all(PLAIN[x] in J('parts', 'parts', W, H, 1) for x in SMART), f'2701 parts at {W}x{H}: all seven plain labels are drawn')
nm = J('parts', 'names', 656, 640, 1)
ok(all(re.search(PLAIN[x] + r' ' + x, nm) for x in SMART), '2701 names scene pairs each plain label with its real name, in Smart’s order')
t9 = CT[IDX[('parts', 'names')]]
ok(', '.join(SMART[:-1]) + ' and ' + SMART[-1] in t9 and 'scheme of study' in t9, '2701 names card lists the seven real names in order')
ok(all(f'{PLAIN[x]} is {x}' in sc('parts', 'names', 656, 640, 1)['label'] for x in SMART), '2701 names scene label gives each part its real name: "<plain> is <real>"')
ok(RD('parts', 'names', 656, 640, 1) == [('Inside', 'emic'), ('Outside', 'etic'), ('Coined', '1954'), ('Parts', '7')], '2701 names readout: emic, etic, 1954, 7')
ok(pr[1][0].count('seven parts') == 1 and 'three of them' in pr[1][0] and f'<b>{len(not_shown)}.</b>' in pr[1][1] and '7 − 3 = 4' in pr[1][1] and all(PLAIN[x] in pr[1][1] for x in not_shown), '2701 practice 2: 7 − 3 = 4, and the four unseen parts are named')

# ---------------------------------------------------------------- the steps picture, read back from the drawn path
svg = sc('steps', 'hook', 656, 640, 1)['svg']
m = re.search(r'<path d="(M[^"]+Z)" fill="var\(--wood\)" fill-opacity="\.16"', svg)
ys = [float(v) for v in re.findall(r'L[\d.]+ ([\d.]+)L[\d.]+ \1', m.group(1))] if m else []
ok(len(ys) == geo['nT'] == len(set(ys)), '2701 steps: the drawn flight has one flat tread per step')
ok(all(abs(a - b) < .15 for a, b in zip(ys, geo['tops'])), '2701 steps: the tread heights in the drawn path match the heights the figures stand at')
ok(all(ys[i] > ys[i + 1] for i in range(len(ys) - 1)) and abs((geo['yG'] - ys[-1]) - geo['rise']) < .15, '2701 steps: each tread is higher than the one below, and the flight rises by its stated rise')
ok(0 < geo['a'] < geo['nT'] - 1, '2701 steps: the two sitters are on treads halfway up, not at the foot or the top')

# ---------------------------------------------------------------- the guess
g = cards[IDX[('steps', 'guess')]][6]
ok(sorted(v for v, _ in g['opts']) == ['believer', 'both', 'neither'] and g['correct'] == 'both' and g['opts'][0][0] == 'neither', '2701 guess: three options, "both" is right, the tempting wrong answer ("neither") is offered first')
ok(all(w in dict(g['opts'])['neither'] for w in ('only opinion', 'nothing about it can be known')), '2701 guess: the tempting option says religion is only opinion, so nothing can be known')
ok(g['ok'].startswith('Yes.') and 'neither has to decide whether the belief is true' in g['ok'] and g['no'].startswith('Not quite.') and 'does not try to settle it' in g['no'], '2701 guess: the right and wrong explanations')
ok('You said neither' in J('steps', 'reveal', g='neither') and 'You said only the believer' in J('steps', 'reveal', g='believer') and 'You said' not in J('steps', 'reveal', g='both') and 'You said' not in J('steps', 'reveal', g=''), '2701 reveal: the wrong-pick note shows only after a wrong pick')
ok(all(j in J('steps', 'reveal', g='both') for j in ('We climb to pray.', 'They wash, sit or go in.', 'The board sets the hours.')), '2701 reveal: the believer’s line and the scholar’s two lines are both drawn')
ok(J('steps', 'guess').count('?') >= 2 and 'We climb to pray' not in J('steps', 'guess'), '2701 guess scene: both voices are hatched unknowns until the reveal')
t4 = CT[IDX[('steps', 'reveal')]]
ok('in 2021 Ofsted' in t4 and 'can lead' in t4 and 'The Church Times reports' in t4 and not re.search(r'\b(most|many|common|often)\b', t4), '2701 reveal card: the Ofsted review (2021) is reported through the Church Times, says "can lead", and does not claim how common it is')
ok('England' in t4, '2701 reveal card: says the review is about schools in England')
ok('said a lack of attention to the nature of knowledge can lead pupils to doubt religion’s credibility. Its example is treating science as factual and religion as opinion.' in t4 and 'warned' not in t4 and 'treating science as fact and' not in t4, '2701 reveal card: Ofsted line follows the Church Times summary (a lack of attention to the nature of knowledge; science as fact, religion as opinion is its example, not the cause)')

# ---------------------------------------------------------------- history and names (dates and attributions)
t8 = CT[IDX[('parts', 'history')]]
ok('Émile Durkheim' in t8 and '1912' in t8 and 'essence of religion is the sacred' in t8 and 'the emotional security of living together' in t8 and 'does not say which is right' in t8, '2701 Durkheim card: attributed, 1912, the sacred, life in a group, no verdict')
ok(all(('Durkheim' in x or 'Durkheim,' in x) for x in re.findall(r'(Émile Durkheim, 1912|Durkheim, 1912)', J('parts', 'history'))) and J('parts', 'history').count('1912') == 2, '2701 Durkheim scene: both notes carry the name and 1912')
ok(RD('parts', 'history') == [('Year', '1912'), ('Essence', 'sacred'), ('Traced to', 'group'), ('Scholar', 'Durkheim')], '2701 Durkheim readout')
ok('Some researchers call' in t9 and '1954' in t9 and 'Kenneth Pike' in t9 and 'Pike, Harris and others have argued' in t9, '2701 names card: emic and etic hedged ("some researchers"), Pike 1954, and the Pike, Harris argument that insiders and outsiders can each give either kind')
ok('takes no side on whether religious claims are true' in t9 and 'Smart set' in t9, '2701 names card: religious studies takes no side on truth, attributed to Smart')
nm_drawer = ' '.join(a + ' ' + b for a, b in page['names'])
ok('1967' in nm_drawer and 'Lancaster' in nm_drawer and 'is credited' in nm_drawer, '2701 names drawer: Smart is credited with the first UK department, Lancaster 1967')
ok('Scholars have no agreed definition of religion' in t7 and 'As it is described' in t7, '2701 parts card: no agreed definition, and the "avoids defining" reason is hedged "as it is described"')

t10 = CT[IDX[('steps', 'breaks')]]
MARX = 'Religion is the sigh of the oppressed creature, the heart of a heartless world, and the soul of soulless conditions. It is the opium of the people.'
ok(MARX in t10, '2701 breaks: the two-sentence Marx line is quoted exactly')
ok(MARX.count('. ') == 1 and MARX.endswith('.') and len(MARX.split()) < 30, '2701 breaks: the quote is only two sentences')
ok(not any(x in ALLTEXT for x in ('Man makes religion', 'vale of tears', 'illusory happiness', 'inverted consciousness', 'universal basis of consolation', 'fantastic realization')), '2701 breaks: the rest of the passage is not pasted (the translation’s copyright is unchecked)')
ok(all(x in t10 for x in ('written 1843', 'published February 1844', 'Jolin', 'O’Malley (1970)', 'as quoted on Wikipedia', 'Translations differ')) and 'written 1843, published February 1844' in t10, '2701 breaks: Marx source line gives 1843, February 1844, the translators and 1970, and says translations differ')
ok('Lenin among them, repeated it' in t10 and 'Laudanum, an opium medicine, was widely prescribed then' in t10 and 'widely used as a medicine' not in t10 and 'an expression of real suffering and a protest against it' in t10 and 'a sign of real' not in t10 and 'read the whole passage before you judge it' in t10 and 'more than one way' in t10, '2701 breaks: the aside is attributed, hedged and points to the whole passage')
ok('Smart also said' in t10 and 'only part of the job' in t10 and 'one answer' in t10, '2701 breaks: Smart on why people believe; "one answer" left open')
ok(len(re.findall(r'<p>', cards[IDX[('steps', 'breaks')]][5])) == 2 and cards[IDX[('steps', 'breaks')]][5].count('<div') == 1, '2701 breaks: two paragraphs and one aside')
ok(strip(cards[IDX[('steps', 'breaks')]][5]).count('Marx') >= 2 and 'Marx' not in ' '.join(CT[:IDX[('parts', 'history')]]) and CT[IDX[('parts', 'history')]].count('Marx') == 1 and 'Marx' not in CT[IDX[('parts', 'names')]], '2701 Marx appears only on the Breaks card, and once on the card before it as a pointer to it')
ok('hatched' in sc('steps', 'breaks')['label'] and len(re.findall(r'fill="url\(#tshatch\)"', sc('steps', 'breaks')['svg'])) >= 2, '2701 breaks scene: the hall’s inside and the "cannot see" tag are hatched')

# ---------------------------------------------------------------- remember, hooks, practice 3, names, sources, outro
rem = page['remember']
ok(rem[0] == '001' and [l for l, c in rem[2] if c == 1] == ['people agreed what it stands for'] and len(rem[2]) == 3 and 'agreement' in rem[3], '2701 remember: from 001, one right answer ("people agreed what it stands for")')
ok(page['title'] == 'What religion is for' and page['real'] == 'The study of religion', '2701 title and real name as in the catalog')
cat = json.loads((ROOT / 'src/catalog/2700.json').read_text())
node_rec = [n for n in cat['nodes'] if n['code'] == '2701'][0]
ok(page['title'] == node_rec['title'] and page['real'] == node_rec['real'] and node_rec['buildsOn'] == [rem[0]], '2701 page title, real name and Remember source match the catalog record')
ok(CT[0].count('?') == 1 and 'Who could tell you what this climb is for' in CT[0] and not re.search(r'[=+×÷√]|\d', CT[0]), '2701 hook: no symbols or numbers, asks who could tell you')
ok(len(cards[-1]) > 7 and cards[-1][7] == 'try' and cards[IDX[('steps', 'guess')]][6] is not None and sum(1 for c in cards if len(c) > 6 and c[6]) == 1, '2701 cards: one locked guess, the last card is the Try card')
ok([c[1] for c in cards] == ['hook', 'mark', 'guess', 'reveal', 'insider', 'tally', 'parts', 'history', 'names', 'breaks', 'try'], '2701 cards run hook, mark, guess, reveal, insider, tally, parts, history, names, breaks, try')
y3 = pr[2][1]
ok(y3.count('“') == 3 and 'The second line is the inside voice' in y3 and 'made-up example' in y3, '2701 practice 3: a made-up three-line model, with the second line as the inside voice')
ok(all(re.match(r'https://(en\.wikipedia\.org|www\.churchtimes\.co\.uk)/', u) for _, u in page['sources']), '2701 sources: every link is https on a host the research note opened or named')
ok(any('widely prescribed' in l for l, u in page['sources'] if 'Laudanum' in u), '2701 sources: the Laudanum label says widely prescribed, as the article does')
ok(any('could not open' in l for l, u in page['sources'] if 'churchtimes' in u), '2701 sources: the Church Times link says it could not be opened')
ok(all(('2702' in page['outro'], '2712' in page['outro'], '2703 to 2709' in page['outro'])), '2701 outro names the lessons that build on this one')

# ---------------------------------------------------------------- family rules: no one faith, phones, layout
ok(not re.search(r'\b(dome|spire|cross|crescent|wheel|steeple|minaret|pagoda|temple)\b', ALLTEXT + ' '.join(s.get('label', '') for s in scenes), re.I), '2701 no emblem, building type or faith named in the text or labels')
ok('belongs to no one faith' in sc('steps', 'hook')['label'] and ('no one faith' in J('steps', 'hook')), '2701 hook scene says the place is made up and belongs to no one faith')
bad = []
for s in scenes:
    if s['W'] >= 520: continue
    for l, v in re.findall(r'<span>(.*?)</span><b>(.*?)</b>', s['read']):
        if len(v) > 9 or len(l) > 11: bad.append((s['sc'], s['st'], l, v))
ok(not bad, f'2701 phones: readout labels fit 11 characters and values 9: {bad[:3]}')
ok(all(len(re.findall(r'<div class=', s['read'])) == 4 for s in scenes), '2701 every readout has four cells')
ok(max(len(strip(c[5]).split()) for c in cards if c[1] != 'breaks') <= 95, '2701 card text stays short (95 words at most, apart from the Breaks card)')
ok(all(len(re.findall(r'<p>', c[5])) <= 2 for c in cards), '2701 cards have at most two paragraphs')

def box(t):
    x, y, size, anc, s = t
    w = len(s) * size * .56
    x0 = x - w / 2 if anc == 'middle' else x - w if anc == 'end' else x
    return (x0, y - size * .8, x0 + w, y + size * .2, s)
off, over = [], []
for s in scenes:
    if s['p'] != 1 or s['g'] not in ('', 'both') or 'err' in s: continue
    bs = [box(t) for t in texts(s)]
    for b in bs:
        if b[0] < -2 or b[2] > s['W'] + 2 or b[1] < -2 or b[3] > s['H'] + 2: off.append((s['sc'], s['st'], s['W'], s['H'], b[4]))
    for i in range(len(bs)):
        for j in range(i + 1, len(bs)):
            a, b = bs[i], bs[j]
            dx = min(a[2], b[2]) - max(a[0], b[0]); dy = min(a[3], b[3]) - max(a[1], b[1])
            if dx > 3 and dy > 3.5: over.append((s['sc'], s['st'], s['W'], s['H'], a[4], b[4]))
ok(not off, f'2701 layout: every scene text sits inside its sheet at every size: {off[:3]}')
ok(not over, f'2701 layout: no two scene texts overlap at the end of any step: {over[:3]}')

# ---------------------------------------------------------------- added in the fix pass
intro = page['intro']
ok('it takes no side on whether religious claims are true' in intro and 'describing is only part of the job' in intro and 'what it means to the people who do it' not in intro, '2701 intro: Smart is credited with taking no side on truth and with saying describing is only part of the job, matching the Breaks card')
ok(RD('notes', 'mark', 656, 640, 1) == [('Line 1', 'done'), ('Line 2', 'meant'), ('Line 3', 'fits'), ('Questions', 'three')], '2701 notes readout: three questions')
ok(RD('notes', 'insider', 656, 640, 1) == [('Middle line', 'inside'), ('Other lines', 'outside'), ('Accounts', 'two'), ('Climbs', 'one')], '2701 insider readout: two accounts, one climb')
ok('Two accounts, one climb.' in CT[IDX[('notes', 'insider')]], '2701 insider card: two accounts, one climb')
ok('coined the pair in 1954' in nm_drawer, '2701 names drawer: Pike 1954')
ok('Marx’s line, on the Breaks card, is one of these.' in t8 and 'One is on the Breaks card' not in t8, '2701 Durkheim card: the pointer to the Breaks card names Marx’s line')
ok('the emotional security of living together' in sc('parts', 'history')['label'], '2701 Durkheim scene label keeps "emotional security"')
ok('emotional security' in J('parts', 'history', 340, 420, 1) + J('parts', 'history', 656, 640, 1), '2701 Durkheim note drawn in the scene says "emotional security"')
ok('Often it is the middle one' in CT[IDX[('notes', 'try')]] and 'Usually' not in CT[IDX[('notes', 'try')]], '2701 Try card does not say "usually" (unsourced)')
g_t = CT[IDX[('steps', 'guess')]]
ok(len(g_t.split()) <= 30 and g_t.count('?') == 0, '2701 guess card lead is short (the question is the heading), so the lock button is nearer on phones')

# each source's key phrase, checked against the text saved from the opened page (work/2701/sources). The Church Times could not be opened.
SRC = ROOT / 'work/2701/sources'
PHR = {'Ninian_Smart': ['avoids the problem of defining altogether', 'In 1967 he established the first department of religious studies in the United Kingdom', 'agnostic on the truth of religious claims', 'must "transcend the informative"'],
       'Emic_and_etic': ['coined in 1954 by linguist Kenneth Pike'],
       'Elementary_Forms': ['things set apart and forbidden', 'emotional security attained through communal living', 'The essence of religion, Durkheim finds, is the concept of the sacred'],
       'Religion': ['no scholarly consensus'], 'Opium': ['published in February 1844', 'expression of real suffering'],
       'Critique': ['in 1843', 'in 1844'], 'Marxism_and_religion': ['Lenin repeated'], 'Laudanum': ['widely prescribed']}
for name, phs in PHR.items():
    fp = SRC / (name + '.txt')
    txt_ = fp.read_text(encoding='utf8') if fp.exists() else ''
    for ph in phs: ok(ph in txt_, f'2701 source text ({name}): "{ph}"')
ok('Ninian_Smart' in ' '.join(u for _, u in page['sources']) and sum(1 for _, u in page['sources']) == 9, '2701 sources: nine links, one of them Ninian Smart')
