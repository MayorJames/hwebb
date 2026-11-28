"""Freezes the facts on a page so a copy edit cannot change them.

  python tools/factlock.py snapshot CODE    record every number, link, template expression and guess key in the page
  python tools/factlock.py check CODE       compare with the snapshot; exit 1 if anything was added or removed

A copy edit may reword text. It may not change a number, a unit's number, a date, a link, a `${...}` expression,
a guess id or its correct answer, or anything in the .check.py file (its hash is locked too).
Spelling a number out ("2" -> "two") shows up as a change on purpose: say so in the copy notes instead.
"""
import re, sys, json, hashlib, collections
from pathlib import Path
HERE = Path(__file__).resolve().parent.parent


def page_files(code):
    fam = str(int(code.split('.')[0]) // 100 * 100).zfill(3)
    js = HERE / 'src/pages' / fam / f'{code}.js'
    if not js.exists(): sys.exit(f'no page {js}')
    return js, js.with_suffix('.check.py')


def facts(text):
    c = collections.Counter()
    for m in re.finditer(r'[-−]?\d[\d,]*(?:\.\d+)?', text): c['n:' + m.group().replace(',', '')] += 1
    for m in re.finditer(r'https?://[^\s\'"`)\]]+', text): c['u:' + m.group()] += 1
    for m in re.finditer(r'\$\{[^}]*\}', text): c['t:' + m.group()] += 1
    for m in re.finditer(r"\b(?:correct|id)\s*:\s*'([^']*)'", text): c['g:' + m.group(1)] += 1
    return c


def main(a):
    if len(a) != 2 or a[0] not in ('snapshot', 'check'): sys.exit(__doc__)
    cmd, code = a; js, chk = page_files(code)
    snap = HERE / 'work' / code / 'factlock.json'
    now = dict(facts=dict(facts(js.read_text())), check=hashlib.sha256(chk.read_bytes()).hexdigest() if chk.exists() else '')
    if cmd == 'snapshot':
        snap.parent.mkdir(parents=True, exist_ok=True); snap.write_text(json.dumps(now, indent=1))
        print(f'locked {sum(now["facts"].values())} facts and the check file for {code}'); return
    if not snap.exists(): sys.exit(f'no snapshot: run snapshot {code} first')
    old = json.loads(snap.read_text()); bad = []
    for k in sorted(set(old['facts']) | set(now['facts'])):
        d = now['facts'].get(k, 0) - old['facts'].get(k, 0)
        if d: bad.append(f'{"+" if d > 0 else "-"}{abs(d)}  {k}')
    if old['check'] != now['check']: bad.append('the .check.py file changed')
    if bad:
        print(f'{code}: {len(bad)} locked facts changed'); print('\n'.join(bad)); sys.exit(1)
    print(f'{code}: all locked facts unchanged')


if __name__ == '__main__':
    main(sys.argv[1:])
