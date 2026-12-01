"""Answer checks for node 3201: every number, date and claim the page shows, recomputed. Run: python tests.py answers 3201

The stated setup: a clerk's bubble of 20 words (made up for the lesson), 9 of them plain (the traveler can follow them) and 11 hatched;
a grid of 100 words of talk with the 95 line; the sourced values (English, one study: 3,000 word families cover 95 percent of spoken talk;
the Rosetta decree of 196 BC; Champollion's announcement in 1822); and three practice texts (40 words with 36 known, 60 with 51, 30 with 24).
Everything derived from those (0.45, 45, 11, 5, 19, 57, 6, 29, 5, 90, 80, 93.3) is worked out again here with Fraction and a brute-force search,
and the page's own code is run in node so that the strings and the drawing it would show are compared with what is expected here."""
import json, os, re, shutil, subprocess, tempfile, html
from fractions import Fraction as F
from math import ceil

# ---------------------------------------------------------------- the setup and what follows from it
words, plain_n, line, grid_n, families = 20, 9, 95, 100, 3000
decree_bc, champollion = 196, 1822
texts = {'P1': (40, 36), 'P2': (60, 51), 'P3': (30, 24)}              # (words in the text, words known)
past_n = words - plain_n
share = F(plain_n, words) * 100
ok(share == 45 and F(plain_n, words) == F(9, 20) and f'{plain_n / words:.2f}' == '0.45' and past_n == 11, '3201 model: 9 known of 20 is 0.45, 45 percent; 11 go past')
grid_plain = line                                                      # the grid fills the first 95 squares, the last 5 are hatched
grid_past = grid_n - grid_plain
ok(grid_plain == 95 and grid_past == 5 and F(grid_plain, grid_n) * 100 == 95, '3201 model: 95 filled and 5 hatched of 100 is 95 percent')

def known_needed(t):
    """the smallest number of known words in a text of t words that puts the share at or above the line (a search, not a formula)"""
    return next(k for k in range(t + 1) if F(k, t) * 100 >= line)
ok(known_needed(20) == 19 and F(19, 20) * 100 == 95 and F(18, 20) * 100 < 95, '3201 model: 19 known of 20 is exactly 95 percent, 18 is short')
need = {k: known_needed(t) for k, (t, _) in texts.items()}
pct = {k: F(known, t) * 100 for k, (t, known) in texts.items()}
ok(need == {'P1': 38, 'P2': 57, 'P3': 29}, f'3201 model: known words needed in 40, 60 and 30 words: {need}')
ok(pct['P1'] == 90 and line - pct['P1'] == 5, '3201 P1 model: 36 of 40 is 90 percent, 5 points short of 95')
ok(pct['P2'] == 85 and need['P2'] - texts['P2'][1] == 6, '3201 P2 model: 51 of 60 is 85 percent; 57 needed, 6 more')
ok(pct['P3'] == 80 and need['P3'] - texts['P3'][1] == 5 and F(28, 30) * 100 < 95 <= F(29, 30) * 100 and f'{float(F(28, 30) * 100):.1f}' == '93.3' and F(95 * 30, 100) == F(57, 2), '3201 P3 model: 24 of 30 is 80 percent; 28.5 rounds up to 29 (28 gives 93.3 percent); 5 more')

# ---------------------------------------------------------------- run the page's own code in node
HARNESS = r"""
const fs = require('fs'), vm = require('vm'), root = process.argv[2];
const rd = f => fs.readFileSync(root + '/' + f, 'utf8');
const sb = {window: {matchMedia: () => ({matches: false})}, localStorage: {getItem: () => null, setItem() {}}, document: {documentElement: {dataset: {}}}, console, Math, BigInt, Number, String, Array, JSON, Object};
sb.window.window = sb.window;
const ctx = vm.createContext(sb);
vm.runInContext(rd('src/page/engine.js'), ctx);
vm.runInContext('buildPage = function (P) { globalThis.__PAGE = P; };', ctx);
vm.runInContext(rd('src/kits/phrasebook.js'), ctx);
vm.runInContext(rd('src/pages/3200/3201.js') + '\n;globalThis.__S = S;', ctx);
const P = vm.runInContext('__PAGE', ctx), Sc = vm.runInContext('__S', ctx), out = {page: P, scenes: []};
const sets = {none: {}, hear: {'3201-year': 'hear'}, follow: {'3201-year': 'follow'}, classes: {'3201-year': 'classes'}};
const seen = new Set();
for (const c of P.cards) {
  const [scene, step] = c; if (seen.has(scene + step)) continue; seen.add(scene + step);
  for (const [W, H] of [[340, 270], [650, 520], [655, 690]]) for (const p of [0, .5, .8, 1]) for (const g of (step === 'guess' ? Object.keys(sets) : ['none'])) {
    const r = Sc[scene](W, H, step, p, sets[g]);
    out.scenes.push({scene, step, W, H, p, g, read: r.read, label: r.label, svg: r.svg});
  }
}
console.log(JSON.stringify(out));
"""
root = next((c for c in ('.', '/home/user') if os.path.exists(os.path.join(c, 'src/pages/3200/3201.js'))), None)
ok(root is not None and shutil.which('node') is not None, '3201 harness: node and the page source are available')
data = None
if root and shutil.which('node'):
    tmp = tempfile.mkdtemp()
    hp = os.path.join(tmp, 'h.js'); open(hp, 'w').write(HARNESS)
    run = subprocess.run(['node', hp, os.path.abspath(root)], capture_output=True, text=True)
    ok(run.returncode == 0 and run.stdout.strip() != '', '3201 harness: the page code runs in node without errors ' + run.stderr[-200:])
    if run.returncode == 0: data = json.loads(run.stdout)
    shutil.rmtree(tmp, ignore_errors=True)
if data is None:
    raise SystemExit

PAGE, SCENES = data['page'], data['scenes']
NUM = re.compile(r'\d+(?:,\d{3})*(?:\.\d+)?')
def plain(h): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', h.replace('</p>', ' ')))).strip()
def toks(h): return NUM.findall(plain(h))
def texts_of(svg): return [html.unescape(t) for t in re.findall(r'<text[^>]*>(.*?)</text>', svg)]
def cells(read): return [(html.unescape(a), html.unescape(b)) for a, b in re.findall(r'<span>(.*?)</span><b>(.*?)</b>', read)]
def scene(sc, st, W, p, g='none', H=None):
    return next(x for x in SCENES if x['scene'] == sc and x['step'] == st and x['W'] == W and x['p'] == p and x['g'] == g and (H is None or x['H'] == H))
def count(svg, pat): return len(re.findall(pat, svg))
def hatched(svg): return count(svg, r'<rect[^>]*fill="url\(#phhatch-[a-z]+\)"')       # hatched tiles, squares and bands
def green(svg): return count(svg, r'<rect[^>]*fill="var\(--grn\)"')                   # a plain tile or square washed green

# ---------------------------------------------------------------- the page's structure
cards = PAGE['cards']
ok(PAGE['code'] == '3201' and len(cards) == 10 and [c[1] for c in cards] == ['hook', 'word', 'count', 'guess', 'watch', 'number', 'history', 'try', 'breaks', 'names'], '3201 page: ten cards in the loop order')
ok([c[0] for c in cards] == ['window', 'window', 'tiles', 'window', 'tiles', 'tiles', 'stone', 'tiles', 'window', 'window'], '3201 page: the scene of each card')
ok([i for i, c in enumerate(cards) if len(c) > 6 and c[6]] == [3], '3201 page: the only locked guess is card 3')
ok(cards[7][7] == 'try' and sum(1 for c in cards if len(c) > 7 and c[7] == 'try') == 1, '3201 page: card 7 is the Try card')
ok([s[0] for s in PAGE['sheets']] == ['window', 'tiles', 'stone'] and set(c[0] for c in cards) == {'window', 'tiles', 'stone'}, '3201 page: three sheets, each used')
ok(cards[0][3] == 'The scene' and cards[1][3] == 'Builds on 001' and cards[3][3] == 'Your guess first' and cards[8][3] == 'Where the picture stops' and cards[9][3] == 'Now the real names', '3201 page: card tags')
R = PAGE['remember']
ok(R[0] == '001' and plain(R[1]) == 'The Spanish word casa means house to a Spanish reader. What makes that work?' and [x[0] for x in R[2]] == ['The letters look like a house.', 'Both sides agreed what it means.', 'It is the oldest Spanish word.'] and [x[1] for x in R[2]] == [0, 1, 0], '3201 remember: the deal behind casa, right answer is the second')
g = cards[3][6]
ok(g['id'] == 'year' and g['correct'] == 'follow' and [o[0] for o in g['opts']] == ['hear', 'follow', 'classes'], '3201 guess: options hear / follow / classes, right = follow, tempting wrong = hear')
ok([o[1] for o in g['opts']] == ['You understand it. You heard it all day.', 'You understand the parts you could follow.', 'You understand nothing. No classes.'], '3201 guess: option labels')
ok(all(len(o[1]) <= 42 for o in g['opts']) and len(plain(cards[3][5])) <= 140 and len(g['no']) <= 140 and len(g['ok']) <= 110, '3201 guess: question, labels and reveals are short enough to fit the card after the lock')
ok(toks(g['ok']) == [] and toks(g['no']) == [] and 'just any input is not sufficient' in g['ok'] and g['ok'].startswith('Right. Krashen argues that input helps when you can follow it') and 'Some people may think' in g['no'] and 'Grammar study helps too, but a balance is needed' in g['no'] and 'lasses' not in g['no'], '3201 guess: texts carry the hedges ("argues", "may"), the grammar balance, and no unsourced claim about classes')
ok(all(w not in (g['ok'] + g['no']).lower() for w in ('most people', 'many people', 'everyone thinks', 'common belief')), '3201 guess: the immersion belief is not called common')
ok(toks(cards[3][5]) == [] and 'everyone speaks the language' in plain(cards[3][5]) and 'no classes' in plain(cards[3][5]) and plain(cards[3][5]).startswith('A year in a town') and 'hear it all day' in plain(cards[3][5]), '3201 guess card: a year of hearing it, no classes, no numbers')

# every number in every card, then the sentences that carry the claims
share_s, ratio_s = f'{int(share)}', f'{plain_n / words:.2f}'
expect = {0: [str(words), str(plain_n)], 1: [], 2: [str(words), str(plain_n), str(plain_n), str(words), ratio_s, share_s, '100', share_s], 3: [], 4: [],
          5: [f'{families:,}', str(line), str(grid_n), str(grid_plain), str(grid_past)], 6: [str(decree_bc), str(champollion)], 7: [str(words), str(words), str(line)], 8: [], 9: []}
for i, want in expect.items():
    got = toks(cards[i][5]); ok(got == want, f'3201 card {i} ({cards[i][1]}): numbers shown {got} vs expected {want}')
t = {i: plain(cards[i][5]) for i in range(10)}
ok(cards[5][4] == f'About {line} in {grid_n}', '3201 card 5: heading ' + cards[5][4])
ok('20 words come out as one bubble' in t[0] and 'You can follow 9 of them' in t[0] and 'The rest go past' in t[0], '3201 card 0: 20 words, 9 followed')
ok('casa means house to a Spanish reader' in t[1] and 'People agreed it' in t[1] and 'learning its deals' in t[1], '3201 card 1: casa is a deal')
ok(f'Divide 9 by 20 and you get 0.45. That is 45 out of 100, or 45 percent' in t[2] and 'That share is how much of this bubble you can follow' in t[2], '3201 card 2: the count')
ok('stay hatched' in t[4] and 'Words you can follow fill in.' in t[4] and 'around them' not in t[4] and 'Krashen argues that the filled words are the ones you can learn from' in t[4] and 'Critics say this gives input too much weight' in t[4], '3201 card 4: following fills a word in; Krashen argues, critics named once, no unsourced mechanism')
ok(plain(PAGE['intro']).startswith('Hear a language all day and you may still not learn it. Krashen argues that what counts is how much of what you hear you can follow.'), '3201 intro: the comprehensible-input claim is attributed to Krashen')
ok(t[5].startswith('For English, one study counts the 3,000 most common words, each with its close forms, as covering 95 percent of spoken talk.') and 'not a promise' in t[5] and 'word famil' not in t[5], '3201 card 5: English, one study, hedged; the real name "word family" waits for the names card')
ok('issued in 196 BC' in t[6] and 'cut' not in t[6] and 'three times' in t[6] and 'hieroglyphs, Demotic and Greek' in t[6] and 'hoped the stone might be the key to hieroglyphs' in t[6] and 'announced his reading' in t[6], '3201 card 6: the decree and the newspaper hope, hedged')
ok(all(w not in t[6].lower() for w in ('solved', 'cracked', 'decoded', 'the greek text was the key', 'proved')), '3201 card 6: no claim that the Greek or anyone solved it')
ok('Take exactly 20 words' in t[7] and 'Divide by 20' in t[7] and 'reach 95 percent' in t[7], '3201 card 7: Try card text')
ok('Starting young is said to help most with sounds' in t[8] and 'disputed' in t[8] and 'Krashen argues more input is the more reasonable plan' in t[8] and 'Swain says speaking may help' in t[8], '3201 card 8: breaks, hedged ("said to", "argues", "may")')
ok(all(w in t[9] for w in ('comprehensible input', "Krashen's term", 'vocabulary coverage', 'word family', 'output', 'comprehensible output')), '3201 card 9: the four real names')
ok(t[9].index('The words you can follow') < t[9].index('comprehensible input') and t[9].index('A word and its close forms') < t[9].index('word family'), '3201 card 9: plain words come before the real names')
ok(all(('Krashen' not in t[i] and 'Swain' not in t[i] and 'Champollion' not in t[i]) or i in (4, 6, 8, 9) for i in range(10)), '3201 claims: Krashen, Swain and Champollion appear only on the watch, history, breaks and names cards')
allpage = plain(json.dumps(PAGE)).lower()
ok('researchers agree' not in allpage and 'scientists agree' not in allpage and 'proven' not in allpage and 'always' not in allpage, '3201 claims: no "agree", "proven" or "always"')
ok('</script' not in json.dumps(PAGE) and '<!--' not in json.dumps(PAGE), '3201 page: no script-ending text')

# ---------------------------------------------------------------- practice
pr = PAGE['prac']
for i, k in enumerate(('P1', 'P2', 'P3')):
    tw, kn = texts[k]
    ok(toks(pr[i][0])[:2] == [str(tw), str(kn)], f'3201 {k}: question states {tw} words and {kn} known ' + str(toks(pr[i][0])))
steps = [plain(x) for x in pr[0][1]]
ok(toks(pr[0][0]) == ['40', '36', '95'], '3201 P1 question numbers ' + str(toks(pr[0][0])))
ok(steps == ['Divide: 36 ÷ 40 = 0.90.', 'Turn it into a percent: 0.90 × 100 = 90%.', '90 is below 95, so no. You are 5 points short.'] and f'{36 / 40:.2f}' == '0.90' and int(pct['P1']) == 90, '3201 P1 worked steps: ' + str(steps))
a2 = plain(pr[1][1])
ok(toks(pr[1][0]) == ['60', '51', '95'] and a2.startswith('6.') and '51 ÷ 60 = 0.85, so 85%' in a2 and 'The line is 95% of 60 = 57 known words' in a2 and '57 − 51 = 6 more' in a2, '3201 P2 answer: ' + a2)
a3 = plain(pr[2][1])
ok(toks(pr[2][0]) == ['30', '24', '95'] and a3.startswith('80%, and 5 more words.') and '24 ÷ 30 = 0.80, so 80%' in a3 and '95% of 30 = 28.5, so you need 29 known words' in a3 and '(28 gives only 93.3%, which is short)' in a3 and '29 − 24 = 5' in a3, '3201 P3 answer: ' + a3)
ok([a for a, b in PAGE['names']] == ['The words you can follow', 'The share of words you know', 'A word and its close forms', 'The words you say'] and [b for a, b in PAGE['names']] == ["Comprehensible input (Krashen's term).", 'Vocabulary coverage.', 'Word family.', "Output (comprehensible output is Swain's term)."], '3201 names rows')
srcs = PAGE['sources']
ok(len(srcs) == 5 and all(u.startswith('https://en.wikipedia.org/wiki/') for _, u in srcs) and 'was not read' in srcs[3][0] and 'Adolphs and Schmitt 2003' in srcs[3][0], '3201 sources: five opened pages; the 2003 paper is marked as not read')

# ---------------------------------------------------------------- scenes: readouts, labels, drawn text and the tile counts, laptop and phone
def rd_ok(sc, st, W, p, want, g='none'):
    got = cells(scene(sc, st, W, p, g)['read']); ok(got == want, f'3201 {sc}/{st} readout (W={W}, p={p}, {g}): {got}')
def has(sc, st, W, p, items, g='none'):
    tx = texts_of(scene(sc, st, W, p, g)['svg']); miss = [x for x in items if x not in tx]; ok(not miss, f'3201 {sc}/{st} drawn text (W={W}, p={p}) is missing {miss}')
def nums_only(sc, st, W, ps, allowed, g='none'):
    seen = set()
    for p in ps: seen |= {m for t_ in texts_of(scene(sc, st, W, p, g)['svg']) for m in NUM.findall(t_)}
    stray = seen - set(allowed); ok(not stray, f'3201 {sc}/{st} drawn numbers (W={W}) outside the setup: {sorted(stray)}')
def label_toks(sc, st, want, g='none'):
    got = toks(scene(sc, st, 650, 1, g)['label']); ok(got == want, f'3201 {sc}/{st} aria label numbers {got}')

for W in (340, 650):
    # window / hook: the drawn tiles and the printed count come from one array
    h1 = scene('window', 'hook', W, 1)['svg']
    ok(hatched(h1) == past_n and green(h1) == plain_n and hatched(h1) + green(h1) == words, f'3201 window/hook (W={W}): drawn {green(h1)} plain and {hatched(h1)} hatched of {words}')
    rd_ok('window', 'hook', W, 1, [('Words said', '20'), ('Plain tile', 'you follow'), ('Hatched tile', 'goes past'), ('You follow', '9 of 20')])
    rd_ok('window', 'hook', W, 0, [('Words said', '20'), ('Plain tile', 'you follow'), ('Hatched tile', 'goes past'), ('You follow', '0 of 20')])
    ok(green(scene('window', 'hook', W, .5)['svg']) < plain_n, f'3201 window/hook (W={W}): at p=.5 the plain tiles are not all lit yet')
    has('window', 'hook', W, 1, ['phrasebook', 'you follow 9 of 20'])
    nums_only('window', 'hook', W, (0, .5, 1), ['9', '20'])
    # window / word
    rd_ok('window', 'word', W, 1, [('Spanish', 'casa'), ('English', 'house'), ('Looks like one?', 'no'), ('Meaning from', 'a deal')])
    has('window', 'word', W, 1, ['casa', 'house', 'Spanish', 'English', 'means', 'a deal,', 'not a picture'])
    nums_only('window', 'word', W, (0, .5, 1), [])
    # window / guess, before and after each choice
    g0 = scene('window', 'guess', W, 1)['svg']
    ok(hatched(g0) == past_n and green(g0) == 0, f'3201 window/guess (W={W}): before a choice, {past_n} hatched and none lit')
    rd_ok('window', 'guess', W, 1, [('Hearing it', 'all day'), ('Classes', 'none'), ('You follow', '?'), ('The rest', '?')])
    has('window', 'guess', W, 1, ['a year of this, and no classes'])
    for gv, note in (('hear', 'Hearing it is not following it.'), ('follow', 'The plain words are the ones you follow.'), ('classes', 'The plain words still teach you.')):
        sv = scene('window', 'guess', W, 1, gv)['svg']
        ok(green(sv) == plain_n and hatched(sv) == past_n, f'3201 window/guess (W={W}, {gv}): after a choice the {plain_n} plain tiles light and {past_n} stay hatched')
        has('window', 'guess', W, 1, [note], gv)
        rd_ok('window', 'guess', W, 1, [('Hearing it', 'all day'), ('Classes', 'none'), ('You follow', 'the plain ones'), ('The rest', 'goes past')], gv)
    # window / breaks
    b1 = scene('window', 'breaks', W, 1)['svg']
    ok(green(b1) == plain_n and hatched(b1) == past_n + 3, f'3201 window/breaks (W={W}): the same {words} tiles, plus three hatched boxes')
    rd_ok('window', 'breaks', W, 1, [('It shows', 'words known'), ('Misses', 'sounds'), ('Misses', 'grammar'), ('Disputed', 'talk')])
    has('window', 'breaks', W, 1, ['what this picture shows: words you know', 'what it leaves out', 'sounds', 'age matters', 'grammar', 'a balance', 'talk', 'disputed'])
    # window / names
    rd_ok('window', 'names', W, 1, [('Words you follow', 'input'), ('Share you know', 'coverage'), ('A word + forms', 'family'), ('Words you say', 'output')])
    has('window', 'names', W, 1, ['the words you can follow', 'comprehensible input', 'the share of words you know', 'vocabulary coverage', 'a word and its close forms', 'word family', 'the words you say', 'output'])
    # tiles / count
    c1 = scene('tiles', 'count', W, 1)['svg']
    ok(hatched(c1) == past_n and green(c1) == plain_n, f'3201 tiles/count (W={W}): drawn {green(c1)} plain and {hatched(c1)} hatched')
    rd_ok('tiles', 'count', W, 1, [('Words', '20'), ('Known', '9'), ('Known ÷ words', '0.45'), ('Share', '45%')])
    has('tiles', 'count', W, 1, ["the clerk's 20 words", '9 known ÷ 20 words', '= 0.45 = 45%'])
    nums_only('tiles', 'count', W, (0, .5, 1), ['20', '9', '0.45', '45'])
    # tiles / watch (one extra plain and one extra hatched legend swatch)
    w1 = scene('tiles', 'watch', W, 1)['svg']
    ok(green(w1) == plain_n + 1 and hatched(w1) == past_n + 1, f'3201 tiles/watch (W={W}): {green(w1)} green and {hatched(w1)} hatched, counting one legend swatch of each')
    rd_ok('tiles', 'watch', W, 1, [('Words', '20'), ('Filled', '9 of 20'), ('Hatched', '11'), ('They stay', 'hatched')])
    rd_ok('tiles', 'watch', W, 0, [('Words', '20'), ('Filled', '0 of 20'), ('Hatched', '11'), ('They stay', 'hatched')])
    ok(0 < int(re.search(r'filled so far: (\d+) of', ' '.join(texts_of(scene('tiles', 'watch', W, .5)['svg']))).group(1)) < plain_n, f'3201 tiles/watch (W={W}): halfway, some but not all of the {plain_n} are filled')
    has('tiles', 'watch', W, 1, ['filled so far: 9 of 20', 'filled: you can follow it', 'hatched: it goes past you', 'Krashen: the filled words are the ones you learn from'])
    # tiles / number: the grid squares are the biggest ones; the legend adds one square of each kind
    n1 = scene('tiles', 'number', W, 1)['svg']
    ok(green(n1) == grid_plain + 1 and hatched(n1) == grid_past + 1, f'3201 tiles/number (W={W}): {green(n1)} green and {hatched(n1)} hatched, counting one legend square of each')
    sizes = {}
    for m in re.finditer(r'<rect[^>]*width="([\d.]+)"[^>]*fill="(var\(--grn\)|url\(#phhatch-[a-z]+\))"', n1): sizes.setdefault(m.group(1), []).append(m.group(2))
    big = max(sizes, key=lambda s: len(sizes[s])); sm = sizes[big]
    ok(len(sm) == grid_n and sum(1 for f in sm if f.startswith('var')) == grid_plain, f'3201 tiles/number (W={W}): the {grid_n} grid squares are {grid_plain} filled and {grid_past} hatched')
    ok(count(n1, r'stroke="var\(--amt\)" stroke-width="2\.4"') >= 1, f'3201 tiles/number (W={W}): the coral line is drawn')
    rd_ok('tiles', 'number', W, 1, [('Filled', '95 of 100'), ('Hatched', '5'), ('The line', '95%'), ('Common words', '3,000')])
    has('tiles', 'number', W, 1, ['95 filled', '5 hatched', 'the line: 95', 'For English, one study:', '3,000 common words, with close forms,', 'cover 95 in 100 words of talk'])
    nums_only('tiles', 'number', W, (0, .5, 1), ['95', '5', '3,000', '100'])
    # tiles / try
    t0, t1 = scene('tiles', 'try', W, .5)['svg'], scene('tiles', 'try', W, 1)['svg']
    ok(hatched(t0) == words and green(t0) == 0, f'3201 tiles/try (W={W}): your text starts as {words} hatched tiles')
    ok(green(t1) == known_needed(words) and hatched(t1) == words - known_needed(words), f'3201 tiles/try (W={W}): at the line {green(t1)} of {words} are plain, {hatched(t1)} hatched')
    rd_ok('tiles', 'try', W, 1, [('Words', '20'), ('You know', '?'), ('Aim', '19 known'), ('Still needed', '19 − yours')])
    has('tiles', 'try', W, 1, ['your text: 20 words', '95% of 20 words = 19 words known', '19 − your count = words to learn'])
    nums_only('tiles', 'try', W, (0, .5, 1), ['20', '95', '19', '100'])
    # stone
    rd_ok('stone', 'history', W, 1, [('Decree', '196 BC'), ('Versions', '3'), ('Announced', '1822'), ('Where', 'Paris')])
    s1 = scene('stone', 'history', W, 1)['svg']
    ok(hatched(s1) == 2, f'3201 stone/history (W={W}): two of the three bands are hatched (the Egyptian scripts); the Greek band is plain')
    has('stone', 'history', W, 1, ['hieroglyphs', 'Demotic', 'Greek', 'unread before 1822', 'could be read', 'a newspaper hoped:', 'the key?', '196 BC: the decree is issued', '1822: Champollion announces his reading'])
    nums_only('stone', 'history', W, (0, .5, 1), ['196', '1822'])
    ok(texts_of(s1).count('unread before 1822') == 2 and texts_of(s1).count('could be read') == 1 and not any('not yet read' in x for x in texts_of(s1)), f'3201 stone/history (W={W}): "unread before 1822" on the two Egyptian bands, "could be read" on one, and no bare present-tense "not yet read"')
    lab = scene('stone', 'history', W, 1)['label']
    # the word "means" sits to the right of the dashed leader at its own height, never on it
    ws = scene('window', 'word', W, 1)['svg']
    ld = re.search(r'<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"[^>]*stroke-dasharray="5 4"', ws)
    mt = re.search(r'<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>means</text>', ws)
    ok(bool(ld and mt), f'3201 window/word (W={W}): leader and "means" are drawn')
    if ld and mt:
        x1, y1, x2, y2 = map(float, ld.groups()); mx_, my_ = map(float, mt.groups())
        xl_ = x1 + (x2 - x1) * (my_ - y1) / (y2 - y1)
        ok(y1 < my_ < y2 and mx_ - xl_ >= 8 and 'text-anchor="end"' not in mt.group(0), f'3201 window/word (W={W}): "means" starts {mx_ - xl_:.1f} px right of the leader at its height')
    # the dated captions on the stone and the Try card are fully in by p = 0.8
    for sc_, st_, cap in (('stone', 'history', '1822: Champollion announces his reading'), ('tiles', 'try', '19 − your count = words to learn')):
        m_ = re.search(r'<text[^>]*?(?: opacity="([\d.]+)")?[^>]*>' + re.escape(cap) + '</text>', scene(sc_, st_, W, .8)['svg'])
        ok(m_ is not None and (m_.group(1) is None or float(m_.group(1)) >= .99), f'3201 {sc_}/{st_} (W={W}): caption "{cap}" is fully opaque at p = 0.8')
    ok('unread before 1822' in lab and 'not yet read' not in lab and 'issued in 196 BC' in lab, f'3201 stone/history (W={W}): aria label is dated')

# the sheets stay inside the sheet at three sizes (no drawn text starts past the right edge)
for sc in SCENES:
    xs = [float(x) for x in re.findall(r'<text x="(-?[\d.]+)"', sc['svg'])]
    ok(all(-1 <= x <= sc['W'] for x in xs), f'3201 {sc["scene"]}/{sc["step"]} (W={sc["W"]}, H={sc["H"]}, p={sc["p"]}): every text starts inside the sheet')
# each sheet gets its own hatch id, so a hatch in the second or third sheet is not borrowed from a hidden first sheet
for sc in SCENES:
    ids = set(re.findall(r'id="(phhatch[^"]*)"', sc['svg'])); refs = set(re.findall(r'url\(#(phhatch[^)]*)\)', sc['svg']))
    ok(refs <= ids and ids == {'phhatch-' + sc['scene']} or (not ids and not refs), f'3201 {sc["scene"]}/{sc["step"]} (W={sc["W"]}, p={sc["p"]}): hatch id {ids} holds {refs}')

label_toks('window', 'hook', ['20', '9', '11'])
label_toks('window', 'word', [])
label_toks('window', 'guess', ['20'])
label_toks('window', 'breaks', ['20'])
label_toks('tiles', 'count', ['20', '9', '9', '20', '0.45', '45', '100', '45'])
label_toks('tiles', 'watch', ['20', '11', '9', '20'])
label_toks('tiles', 'number', ['100', '100', '95', '5', '95', '3,000', '95'])
label_toks('tiles', 'try', ['20', '95', '20', '19', '19'])
label_toks('stone', 'history', ['3', '1822', '196', '1822'])    # three bands, unread before 1822, issued in 196 BC, announced in 1822
