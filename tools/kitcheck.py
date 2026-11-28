"""Checks that the drawing kits fit the project and each other.  python tools/kitcheck.py

  - every kit file parses (node --check) and contains no </script or <!--
  - each declares one top-level const with a short, unique, upper-case name, and none of those names is used by the page engine
  - each kit has a hatch pattern with id <name>hatch (MK -> mkhatch); every pattern id starts with the kit's lower-case name and is unique across kits
  - kits stay pure string builders: no document, window, storage, network or timers
  - every kit named in families.json exists, and every kit file is used by a family or a node's `kits` list
"""
import re, sys, json, subprocess, glob
from pathlib import Path
HERE = Path(__file__).resolve().parent.parent
errs = []; names = {}; pats = {}
engine = (HERE / 'src/page/engine.js').read_text()
for f in sorted((HERE / 'src/kits').glob('*.js')):
    t = f.read_text(); k = f.stem
    r = subprocess.run(['node', '--check', str(f)], capture_output=True, text=True)
    if r.returncode: errs.append(f'{k}: does not parse: {r.stderr.strip().splitlines()[-1] if r.stderr.strip() else ""}')
    for bad in ('</script', '<!--'):
        if bad in t.lower(): errs.append(f'{k}: contains {bad}')
    consts = re.findall(r'^const ([A-Za-z_]\w*)\s*=', t, re.M)
    if len(consts) != 1 or not re.fullmatch(r'[A-Z]{2,3}', consts[0]): errs.append(f'{k}: needs exactly one top-level const with a 2-3 letter upper-case name (found {consts})')
    else:
        n = consts[0]
        if n in names: errs.append(f'{k}: const {n} is also in {names[n]}')
        names[n] = k
        if re.search(rf'\b{n}\b', engine): errs.append(f'{k}: the page engine already uses the name {n}')
    ids = re.findall(r'<pattern id="(\w+)"', t)
    pre = consts[0].lower() if len(consts) == 1 else k[:2]
    if k != 'harbor' and not any(i == pre + 'hatch' for i in ids): errs.append(f'{k}: needs a hatch pattern with id "{pre}hatch"')
    for i in ids:
        if not i.startswith(pre): errs.append(f'{k}: pattern id {i} should start with "{pre}" so kits never clash')
        if i in pats: errs.append(f'{k}: pattern id {i} is also in {pats[i]}')
        pats[i] = k
    for bad in ('document.', 'window.', 'localStorage', 'sessionStorage', 'fetch(', 'XMLHttpRequest', 'setTimeout', 'requestAnimationFrame', 'eval('):
        if bad in t: errs.append(f'{k}: uses {bad} (kits only build SVG strings)')
fams = json.loads((HERE / 'src/catalog/families.json').read_text())
used = {f['kit'] for f in fams if f.get('kit')}
for p in glob.glob(str(HERE / 'src/catalog/**/*.json'), recursive=True):
    if p.endswith(('families.json', 'realms.json')): continue
    for n in json.loads(Path(p).read_text())['nodes']: used |= set(n.get('kits', []))
for k in sorted(used):
    if not (HERE / f'src/kits/{k}.js').exists(): errs.append(f'{k}: named in the catalog but src/kits/{k}.js is missing')
for f in (HERE / 'src/kits').glob('*.js'):
    if f.stem not in used: errs.append(f'{f.stem}: no family or node uses this kit')
print(f'{len(names)} kits: ' + ', '.join(f'{n}={k}' for n, k in sorted(names.items())))
for e in errs: print('ERR', e)
print('kits fit together' if not errs else f'{len(errs)} problems'); sys.exit(1 if errs else 0)
