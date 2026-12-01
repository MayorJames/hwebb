"""Answer checks for node 4201: every number and date the page shows, recomputed. Run: python tests.py answers 4201

The made-up flood (3 m letter two days after, 6 m memoir thirty years after, 3 m newspaper four days after, a toll book and a town
history sixty years after) is the stated setup. The dated facts (Vesuvius 79 CE, Pliny 17 and some 25 years later, the 1508 copy, the
2018 writing, Thucydides 431 to 404 BCE, Ranke 1824 and 1825) are the stated inputs from the sources. Everything derived from them
(104, 1,404, about 1,400, 510, 27, 7, 17 October) is worked out again here with plain arithmetic and the calendar module, and the
page's own code is then run in node so the text it would show can be compared with what is expected here."""
import json, os, re, shutil, subprocess, tempfile, html
from datetime import date, timedelta

# ---------------------------------------------------------------- the setup and what follows from it
flood = dict(letter_m=3, letter_days=2, memoir_m=6, memoir_years=30, news_days=4, town_years=60)
pliny_age, eruption, wrote_after, copy_year, found_year = 17, 79, 25, 1508, 2018
letter_year = eruption + wrote_after                                     # about 104 CE
copying = copy_year - letter_year                                         # 1,404 years of hand-copying
held = found_year - copy_year                                             # 510 years the date stood
war_start, war_end, account_stops = 431, 404, 411                         # BCE
war_len = war_start - war_end
left_out = account_stops - war_end
def com(n): return f'{n:,}'

# Roman counting: the calends (1 November) is day 1, the day before is day 2, and so on. Walk back one day at a time.
calends = date(found_year, 11, 1)
walk = [calends - timedelta(days=i) for i in range(16)]                   # day 1 .. day 16
day16 = walk[15]
ok((day16.month, day16.day) == (10, 17) and (calends - day16).days == 15, '4201 model: day 16 counting back from the calends of November (day 1) is 17 October, 15 days before 1 November')
ok(letter_year == 104 and copying == 1404 and round(copying, -2) == 1400 and held == 510 and copying > 14 * 100 and held > 5 * 100, '4201 model: letter about 104 CE; 1,404 years to the print (over fourteen centuries); 510 years the date stood (over five centuries)')
ok(war_len == 27 and left_out == 7 and war_start - account_stops == 20 and account_stops > war_end, '4201 model: war 431 to 404 BCE is 27 years; the account stops 411 BCE, leaving the last 7 years out')

# "Independent" means a record that copied no other. A model of the claim "if the newspaper copied the letter, you have one witness, not two".
def witnesses(records):
    """records: {name: name it copied, or None}. Independent witnesses are the records that copied nothing, plus nothing else."""
    return sum(1 for src in records.values() if src is None)
ok(witnesses({'letter': None, 'newspaper': 'letter'}) == 1 and witnesses({'letter': None, 'newspaper': None}) == 2, '4201 model: a newspaper that copied the letter gives one witness, one that did not gives two')
ok(witnesses({'letter': None, 'newspaper': 'letter', 'memoir': None}) == 2, '4201 model: letter, copying newspaper and a memoir still leave two separate sources, so the early records alone count once')
# the closest record to the flood: the toll book (the same week) beats a town history sixty years on and a memoir thirty years on
delay_days = {'toll book': 7, 'letter': flood['letter_days'], 'newspaper': flood['news_days'], 'memoir': flood['memoir_years'] * 365, 'town history': flood['town_years'] * 365}
ok(min(('toll book', 'town history'), key=delay_days.get) == 'toll book' and delay_days['letter'] < delay_days['memoir'] and delay_days['newspaper'] < delay_days['memoir'], '4201 model: the toll book is closer in time than the town history; the letter and newspaper are closer than the memoir')

# ---------------------------------------------------------------- run the page's own code in node
HARNESS = r"""
const fs = require('fs'), vm = require('vm'), root = process.argv[2];
const rd = f => fs.readFileSync(root + '/' + f, 'utf8');
const sb = {window: {matchMedia: () => ({matches: false})}, localStorage: {getItem: () => null, setItem() {}}, document: {documentElement: {dataset: {}}}, console, Math, BigInt, Number, String, Array, JSON, Object};
sb.window.window = sb.window;
const ctx = vm.createContext(sb);
vm.runInContext(rd('src/page/engine.js'), ctx);
vm.runInContext('buildPage = function (P) { globalThis.__PAGE = P; };', ctx);
vm.runInContext(rd('src/kits/archive.js'), ctx);
vm.runInContext(rd('src/pages/4200/4201.js') + '\n;globalThis.__S = S;', ctx);
const P = vm.runInContext('__PAGE', ctx), Sc = vm.runInContext('__S', ctx), out = {page: P, scenes: []};
const sets = {none: {}, letter: {'4201-flood': 'letter'}, memoir: {'4201-flood': 'memoir'}, check: {'4201-flood': 'check'}};
const seen = new Set();
for (const c of P.cards) {
  const [scene, step] = c; if (seen.has(scene + step)) continue; seen.add(scene + step);
  for (const [W, H] of [[340, 270], [650, 520]]) for (const p of [0, .5, .6, .7, .75, .8, .85, .9, .95, 1]) for (const g of (step === 'reveal' ? Object.keys(sets) : ['none'])) {
    const r = Sc[scene](W, H, step, p, sets[g]);
    out.scenes.push({scene, step, W, H, p, g, read: r.read, label: r.label, svg: r.svg});
  }
}
console.log(JSON.stringify(out));
"""
root = next((c for c in ('.', '/home/user') if os.path.exists(os.path.join(c, 'src/pages/4200/4201.js'))), None)
ok(root is not None and shutil.which('node') is not None, '4201 harness: node and the page source are available')
data = None
if root and shutil.which('node'):
    tmp = tempfile.mkdtemp()
    hp = os.path.join(tmp, 'h.js'); open(hp, 'w').write(HARNESS)
    run = subprocess.run(['node', hp, os.path.abspath(root)], capture_output=True, text=True)
    ok(run.returncode == 0 and run.stdout.strip() != '', '4201 harness: the page code runs in node without errors ' + run.stderr[-200:])
    if run.returncode == 0: data = json.loads(run.stdout)
    shutil.rmtree(tmp, ignore_errors=True)
if data is None:
    raise SystemExit

PAGE, SCENES = data['page'], data['scenes']
NUM = re.compile(r'\d+(?:,\d{3})*(?:\.\d+)?')
def plain(h): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', h.replace('</p>', ' ')))).strip()
def toks(h): return NUM.findall(plain(h))
def texts(svg): return [html.unescape(t) for t in re.findall(r'<text[^>]*>(.*?)</text>', svg)]
def cells(read): return [(html.unescape(a), html.unescape(b)) for a, b in re.findall(r'<span>(.*?)</span><b>(.*?)</b>', read)]
def scene(sc, st, W, p, g='none'): return next(x for x in SCENES if x['scene'] == sc and x['step'] == st and x['W'] == W and x['p'] == p and x['g'] == g)

# ---------------------------------------------------------------- the page's structure
cards = PAGE['cards']
ok(PAGE['code'] == '4201' and len(cards) == 11 and [c[1] for c in cards] == ['hook', 'guess', 'reveal', 'years', 'corroborate', 'pliny', 'thucydides', 'ranke', 'try', 'names', 'breaks'], '4201 page: eleven cards in the loop order')
ok([i for i, c in enumerate(cards) if len(c) > 6 and c[6]] == [1], '4201 page: the only locked guess is card 1')
ok(cards[8][7] == 'try' and sum(1 for c in cards if len(c) > 7 and c[7] == 'try') == 1, '4201 page: card 8 is the Try card')
ok([s[0] for s in PAGE['sheets']] == ['box', 'wall', 'table', 'shelf'] and set(c[0] for c in cards) == {'box', 'wall', 'table', 'shelf'}, '4201 page: four sheets, each used')
R = PAGE['remember']
ok(R[0] == '001' and [x[0] for x in R[2]] == ['The flags are bright, so they are easy to read', 'Both sides agreed what each flag means', 'The flags are old, so they must be right'] and [x[1] for x in R[2]] == [0, 1, 0], '4201 remember: the deal behind the flags, right answer is the second')
g = cards[1][6]
ok(g['id'] == 'flood' and g['correct'] == 'check' and [o[0] for o in g['opts']] == ['letter', 'memoir', 'check'], '4201 guess: options letter / memoir / check, right = check, tempting wrong = letter')
ok([o[1] for o in g['opts']] == [f"{flood['letter_m']} m: the letter, written {flood['letter_days']} days after", f"{flood['memoir_m']} m: the memoir, with more detail", 'Neither alone. Find a second record.'], '4201 guess: option labels')
ok(cards[1][4] == '3 metres or six?', '4201 guess: heading ' + cards[1][4])
ok(toks(g['ok']) == [] and toks(g['no']) == [] and 'one witness' in g['no'] and 'More detail is not more proof' in g['no'] and 'may misremember' in g['no'] and 'reason to bend' in g['no'] and 'did not copy it' in g['ok'] and len(g['no']) < 160 and len(g['ok']) < 130, '4201 guess: texts ' + str(toks(g['no'])))
ok(toks(cards[1][5]) == ['2', '3', '3', '30', '6'] and flood['letter_days'] < flood['memoir_years'], '4201 guess card: numbers ' + str(toks(cards[1][5])))
ok('the water stood three metres (3 m)' not in plain(cards[1][5]) and 'the water stood 3 metres (3 m) up the mill wall' in plain(cards[1][5]) and 'made up' not in plain(cards[1][5]), '4201 guess card: defines "m" as metres; hook card says the flood is made up')

# every number in every card
expect = {0: [], 1: ['2', '3', '3', '30', '6'], 2: [], 3: [str(pliny_age), str(eruption), str(wrote_after), '1'], 4: [str(flood['news_days']), str(flood['letter_m'])],
          5: [str(found_year), '24', str(copy_year), com(round(copying, -2)), str(found_year), '16', str(day16.day)], 6: [str(war_start), '1'], 7: ['1824', '1825'], 8: [str(flood['town_years'])], 9: [], 10: []}
for i, want in expect.items():
    got = toks(cards[i][5]); ok(got == want, f'4201 card {i} ({cards[i][1]}): numbers shown {got} vs expected {want}')
t = {i: plain(cards[i][5]) for i in range(11)}
ok('three metres up the mill wall' in t[0] and 'made up' in t[0], '4201 card 0: three metres in words; the flood is said to be made up')
ok(f'Pliny the Younger was 17 when Vesuvius erupted in 79 CE' in t[3] and 'some 25 years later' in t[3] and 'only eyewitness account that survives' in t[3], '4201 card 3: Pliny aged 17, 79 CE, some 25 years later, hedged')
ok('about 1,400 years after the letter' in t[5] and 'until about 2018' in t[5] and 'typically gave 24 August' in t[5] and '17 October' in t[5] and 'most likely date' in t[5] and 'still debated' in t[5] and 'Italian archaeologists' in t[5] and 'the 16th day before the calends of November' in t[5], '4201 card 5: the printed date and the 2018 writing, attributed and hedged')
ok('The calends was the first day of a Roman month' in t[5], '4201 card 5: calends defined')
ok('431 BCE' in t[6] and '"the exact truth"' in t[6] and 'generally seen as one of the first true historians' in t[6] and 'known as the father of history' in t[6] and 'eyewitnesses, papers and interviews' in t[6], '4201 card 6: Thucydides, hedged')
ok('launched his career' in t[7] and 'In 1824' in t[7] and 'From 1825' in t[7] and 'check the value of sources' in t[7] and 'first' not in t[7].replace('first historian', ''), '4201 card 7: Ranke 1824, 1825; no "first" or "founder" claim')
ok('toll book' in t[8] and '60 years later' in t[8] and 'closest record' in t[8], '4201 card 8: Try card text')
ok(all(w in t[9] for w in ('primary source', 'secondary source', 'corroboration', 'source criticism')), '4201 card 9: the four real names')
ok('often torn' in t[10] and 'forged' in t[10] and 'missing letter does not mean nothing happened' in t[10], '4201 card 10: breaks')
ok('In one small study' in t[2] and 'primary source' in t[2] and 'source criticism' in t[2] and 'independent records agree, and neither copied the other' in t[4] and 'corroboration' in t[4], '4201 cards 2 and 4: hedged study line; independence kept in the corroboration card')
allpage = plain(json.dumps(PAGE)).lower()
ok('most students' not in allpage and 'many students' not in allpage and 'founder of' not in allpage and 'scholars agree' not in allpage, '4201 claims: no "most/many students", no "founder", no "scholars agree"')
ok('</script' not in json.dumps(PAGE) and '<!--' not in json.dumps(PAGE), '4201 page: no script-ending text')
# the real name appears after the plain one (Names card), and the first appearance of each term is defined
ok(t[2].index('A record made at the time') < t[2].index('primary source') and t[2].index('Checking who made a source') < t[2].index('source criticism'), '4201 card 2: plain words before the real names')
ok('CE counts the years up from year 1' in t[3] and 'BCE counts the years back' in t[6] and t[3].index('CE counts') > t[3].index('79 CE'), '4201 cards 3 and 6: CE and BCE explained near first use')

# ---------------------------------------------------------------- practice
pr = PAGE['prac']
p1 = plain(pr[0][0]) + ' ' + plain(' '.join(pr[0][1]))
ok(toks(pr[0][0]) == ['25', '79', '1508'] and toks(' '.join(pr[0][1])) == ['79', '25', '104', '1508', '1508', '104', '1,404', '1,400'], '4201 P1 numbers ' + str(toks(' '.join(pr[0][1]))))
ok('79 + 25 = 104 CE' in p1 and '1508 − 104 = 1,404' in p1 and 1508 - 104 == copying and com(copying) == '1,404', '4201 P1: worked steps')
ok(toks(pr[1][0]) == ['2018', '16', '1', '1', '17'] and '___' in pr[1][0] and toks(pr[1][1]) == ['15', '1', '1', '16', '16', '1', '15', '1', '15', '17'], '4201 P2 numbers ' + str(toks(pr[1][1])))
ok(plain(pr[1][1]).startswith('15.') and (calends - day16).days == 15 and 16 - 1 == 15, '4201 P2: the blank is 15, and 1 November minus 15 days is 17 October')
ok(toks(pr[2][0]) == ['4', '3', '2', '3', '30', '6'] and toks(pr[2][1]) == ['3', '3', '6', '30'] and plain(pr[2][1]).startswith('Not yet.') and 'copied' in pr[2][1], '4201 P3 numbers ' + str(toks(pr[2][1])))
ok(witnesses({'letter': None, 'newspaper': 'letter'}) < 2 and 'one witness for 3 m, not two' in plain(pr[2][1]), '4201 P3: answer says one witness if the newspaper copied the letter')
ok([a for a, b in PAGE['names']] == ['A record made at the time', 'A book made later from other records', 'Checking one record against another', 'Asking who made a record, and why', 'The first day of a Roman month'] and [b for a, b in PAGE['names']] == ['Primary source.', 'Secondary source.', 'Corroboration.', 'Source criticism.', 'The calends.'], '4201 names rows')
ok(len(PAGE['sources']) == 9 and all(u.startswith('https://') for _, u in PAGE['sources']) and 'not read in full' in PAGE['sources'][-1][0], '4201 sources: nine, the Wineburg line marked as not read in full')

# ---------------------------------------------------------------- scenes: readouts, labels and drawn text, laptop and phone
def rd_ok(sc, st, W, p, want, g='none'):
    got = cells(scene(sc, st, W, p, g)['read']); ok(got == want, f'4201 {sc}/{st} readout (W={W}, p={p}): {got}')
def has(sc, st, W, p, items, g='none'):
    tx = texts(scene(sc, st, W, p, g)['svg']); miss = [x for x in items if x not in tx]; ok(not miss, f'4201 {sc}/{st} drawn text (W={W}, p={p}) is missing {miss}')
def nums_only(sc, st, W, ps, allowed, g='none'):
    seen = set()
    for p in ps: seen |= {m for t_ in texts(scene(sc, st, W, p, g)['svg']) for m in NUM.findall(t_)}
    stray = seen - set(allowed); ok(not stray, f'4201 {sc}/{st} drawn numbers (W={W}) outside the setup: {sorted(stray)}')
def label_toks(sc, st, want, g='none'):
    got = toks(scene(sc, st, 650, 1, g)['label']); ok(got == want, f'4201 {sc}/{st} aria label numbers {got}')

for W in (340, 650):
    rd_ok('box', 'hook', W, 1, [('Record', 'a letter'), ('Written after', '2 days'), ('It says', '3 metres'), ('Is it true?', '?')])
    has('box', 'hook', W, 1, ['a box of old letters (made up for this lesson)', 'on the back: a pencil note and a stamp,', 'added later by someone else'])
    has('box', 'hook', W, .5, ['"The water stood three metres', 'up the mill wall."'])
    rd_ok('box', 'years', W, 1, [('Eruption', '79 CE'), ('Pliny aged', '17'), ('Letter, about', '104 CE'), ('Years later', 'some 25')])
    has('box', 'years', W, 1, ['79 CE: eruption', "about 104 CE: Pliny's letter", 'some 25 years later', 'Pliny was 17 at the time', 'the only eyewitness account that survives'])
    nums_only('box', 'years', W, (0, .5, 1), ['79', '104', '25', '17'])
    rd_ok('box', 'try', W, 1, [('Toll book', 'same week'), ('History after', '60 years'), ('Check first', 'toll book'), ('Then ask', 'who? why?')])
    has('box', 'try', W, 1, ['toll book', 'the week of the flood', 'town history', '60 years later', 'check first: the toll book, the closest record', 'ask: who wrote it? why was it kept?'])
    rd_ok('box', 'names', W, 1, [('At the time', 'primary'), ('Made later', 'secondary'), ('Agreeing', 'stronger'), ('Who, why', 'criticism')])
    has('box', 'names', W, 1, ['primary source', 'secondary source', 'corroboration', 'source criticism', 'a record made at the time', 'a later book built from records', 'checking records against each other', 'asking who made it, and why'])
    rd_ok('box', 'breaks', W, 1, [('Kept', 'whole'), ('Kept', 'in pieces'), ('Not kept', 'a gap'), ('Looks real?', 'check it')])
    has('box', 'breaks', W, 1, ['kept', 'kept in pieces', 'not kept', 'day 2', 'a missing letter is a gap, not an answer', 'a forged letter can look real: check it'])
    # wall
    rd_ok('wall', 'guess', W, 1, [('Letter', '3 m'), ('Memoir', '6 m'), ('The height', '?'), ('Next', 'record 2')])
    has('wall', 'guess', W, 1, ['3 m: letter, 2 days after', '6 m: memoir, 30 years after', '(a)', '(b)', 'a made-up flood: marks in metres (m)', 'day 2', '?'])
    nums_only('wall', 'guess', W, (0, .5, 1), ['3', '6', '2', '30'])
    rd_ok('wall', 'reveal', W, 1, [('Letter by', '1 person'), ('Written after', '2 days'), ('A reason?', 'not known'), ('Next', 'record 2')])
    has('wall', 'reveal', W, 1, ['who wrote it?', 'when?', 'why?'])
    has('wall', 'reveal', W, 1, ['Your 3 m: one letter is one witness.'], 'letter')
    has('wall', 'reveal', W, 1, ['Your 6 m: more detail is not more proof.'], 'memoir')
    ok(not any(x.startswith('Your ') for x in texts(scene('wall', 'reveal', W, 1, 'check')['svg'])) and not any(x.startswith('Your ') for x in texts(scene('wall', 'reveal', W, 1, 'none')['svg'])), f'4201 wall/reveal (W={W}): no wrong-guess note after the right guess or no guess')
    # table
    rd_ok('table', 'corroborate', W, 1, [('Letter', '3 m, day 2'), ('Newspaper', '3 m, day 4'), ('Agree on', '3 m'), ('Witnesses', '1 or 2')])
    has('table', 'corroborate', W, 1, ['letter', 'newspaper', 'day 2', 'day 4', 'says 3 m', '(a) newspaper copied the letter: one witness', '(b) did not copy it: two witnesses', 'a made-up flood: day 2 is 2 days after it' if W < 520 else 'a made-up flood: "day 2" is 2 days after it'])
    # the (a) and (b) lines start fading in at p .6 and are solid by .8; the top lines sit below the sheet stamp on the phone
    ab = {pp: [float(m.group(1)) for m in re.finditer(r'opacity="([\d.]+)">\([ab]\)', scene('table', 'corroborate', W, pp)['svg'])] for pp in (.6, .7, .8, .85)}
    ok(all(len(v) == 2 for v in ab.values()) and ab[.8] == [1.0, 1.0] and ab[.7][0] >= .5 and ab[.6][0] == 0.0, f'4201 table/corroborate (W={W}): (a) and (b) lines fade in .6 to .8 {ab}')
    top = float(re.search(r'<text x="[\d.]+" y="([\d.]+)"[^>]*>a made-up flood', scene('table', 'corroborate', W, 1)['svg']).group(1)); Hh = scene('table', 'corroborate', W, 1)['H']
    ok((top > Hh * .1) if W < 520 else (top < Hh * .1), f'4201 table/corroborate (W={W}): top line y={top} of H={Hh} (lower on phone, clear of the sheet stamp)')
    ty = float(re.search(r'<text x="[\d.]+" y="([\d.]+)"[^>]*>he wanted to know', scene('shelf', 'thucydides', W, 1)['svg']).group(1)); Hh = scene('shelf', 'thucydides', W, 1)['H']
    ok((ty > Hh * .12) if W < 520 else (ty < Hh * .1), f'4201 shelf/thucydides (W={W}): top line y={ty} of H={Hh} (lower on phone, clear of the sheet stamp)')
    # the flip on the first card: the front quote and the back caption are never both visible
    def cap_op(pp, start): return float(re.search(r'<text[^>]*?opacity="([\d.]+)"[^>]*>' + re.escape(start), scene('box', 'hook', W, pp)['svg']).group(1))
    both = [(pp, cap_op(pp, '"The water stood'), cap_op(pp, 'on the back')) for pp in (.6, .7, .75, .8, .85, .9, .95, 1)]
    ok(all(min(a, b) < .1 for _, a, b in both) and both[1][1] > .5 and both[-1][2] > .9 and both[-1][1] == 0, f'4201 box/hook (W={W}): front quote and back caption never show together {both}')
    nums_only('table', 'corroborate', W, (0, .5, 1), ['2', '3', '4'])
    # shelf
    rd_ok('shelf', 'pliny', W, 1, [('Copying', '1,400 yrs'), ('Date held', '510 years'), ('Books said', '24 August'), ('Writing says', '17 October')])
    has('shelf', 'pliny', W, 1, ['79 CE: eruption', 'about 104 CE: letter', '1508: printed copy', '2018: writing found', '510 years', 'printed 1508', 'gives 24 August', 'charcoal, found 2018', 'that is 17 October', 'the 16th day before', 'the calends of November'])
    has('shelf', 'pliny', W, 1, ['about 1,400 years' if W < 520 else 'about 1,400 years of copying'])
    nums_only('shelf', 'pliny', W, (0, .5, 1), ['79', '104', '1508', '2018', '1,400', '510', '24', '17', '16', '1'])
    rd_ok('shelf', 'thucydides', W, 1, [('Began writing', '431 BCE'), ('Account stops', '411 BCE'), ('War ends', '404 BCE'), ('War lasted', '27 years')])
    has('shelf', 'thucydides', W, 1, ['431 BCE: starts writing', '411 BCE: account stops', '404 BCE: war ends', 'the war: 27 years', 'the last 7 years are left out', 'he wanted to know "the exact truth"', 'eyewitnesses', 'papers', 'interviews'])
    rd_ok('shelf', 'ranke', W, 1, [('Book', '1824'), ('Berlin from', '1825'), ('Sources', 'many'), ('Taught', 'checking')])
    has('shelf', 'ranke', W, 1, ['1824: his book', '1825: Berlin seminar', 'memoirs', 'diaries', 'letters', 'government papers', 'eyewitness accounts', 'seminar in Berlin: students learn', 'to check the value of sources'])
    nums_only('shelf', 'ranke', W, (0, .5, 1), ['1824', '1825'])
label_toks('box', 'hook', ['2'])
label_toks('box', 'years', ['79', '104', '25', '17'])
label_toks('box', 'try', ['60'])
label_toks('wall', 'guess', ['2', '3', '30', '6'])
label_toks('table', 'corroborate', ['2', '4', '3'])
label_toks('shelf', 'pliny', ['104', '1508', '1,400', '24', '510', '2018', '16', '17'])
label_toks('shelf', 'thucydides', ['431', '411', '404', '27', '7'])
label_toks('shelf', 'ranke', ['1824', '1825'])
