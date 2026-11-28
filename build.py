"""Build Learning Web from src/.

  python build.py            check src/ and write learning-web.html (one file, everything inline)
  python build.py --split    also write dist/: index.html plus one small file per page, kit and runtime,
                             loaded only when a node opens (the layout that scales to many thousands of pages)
  python build.py --check    check src/ only; write nothing

What the checks catch: a duplicate or malformed code, a link to a node that does not exist, a loop in
"builds on", a page with no catalog record, text that would end an inert block early (</script or <!--),
and a page with no answer-check file.
"""
import json, re, sys, argparse
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / 'src'
OUT = HERE / 'learning-web.html'
DIST = HERE / 'dist'
CODE_RE = re.compile(r'^\d{3,4}(\.\d+)*$')   # 302 is a trunk node; 302.1, 302.14 ... are its branches; 1201 is a trunk node of family 12


def fam_of(code):
    """A code's family number: the trunk code divided by 100 (302 -> 3, 1201 -> 12)."""
    return int(code.split('.')[0]) // 100


def fcode(n):
    """A family's code: its number times 100, at least three digits (3 -> '300', 12 -> '1200')."""
    return str(n * 100).zfill(3)


class Fail(Exception):
    pass


# ---------------------------------------------------------------- read src/
def load():
    fams = json.loads((SRC / 'catalog/families.json').read_text())
    for f in fams:
        f['realm'] = f.get('realm', 0)
    realms = json.loads((SRC / 'catalog/realms.json').read_text())
    nodes, where = {}, {}
    for p in sorted((SRC / 'catalog').rglob('*.json')):
        if p.name in ('families.json', 'realms.json'):
            continue
        for n in json.loads(p.read_text())['nodes']:
            if n['code'] in nodes:
                raise Fail(f"{p.relative_to(HERE)}: node {n['code']} is also in {where[n['code']]}")
            nodes[n['code']] = n; where[n['code']] = p.relative_to(HERE)
    pages = {}
    for p in sorted((SRC / 'pages').rglob('*.js')):
        pages[p.stem] = p
    return fams, realms, nodes, pages


def trunk(code):
    return code.split('.')[0]


def check(fams, realms, nodes, pages):
    errs, warns = [], []
    fcodes = {f['code'] for f in fams}
    if [f['code'] for f in fams] != [fcode(i) for i in range(len(fams))]:
        errs.append('families.json: family codes must be 000, 100, 200 ... with no gaps, in order (a family keeps its number for good)')
    for f in fams:
        if not 0 <= f['realm'] < len(realms):
            errs.append(f'family {f["code"]}: realm {f["realm"]} does not exist')
    for i, r in enumerate(realms):
        if r.get('id') != i:
            errs.append(f'realms.json: realm {i} has id {r.get("id")}')
        if not any(f['realm'] == i for f in fams):
            errs.append(f'realm {i} {r.get("name")}: no family belongs to it')
    for c, n in nodes.items():
        if not CODE_RE.match(c):
            errs.append(f'{c}: code must look like 302 or 302.1')
        if CODE_RE.match(c) and fcode(fam_of(c)) not in fcodes:
            errs.append(f'{c}: no family {fcode(fam_of(c))}')
        for k in ('title', 'real', 'blurb'):
            if not n.get(k):
                errs.append(f'{c}: missing {k}')
        for k in ('buildsOn', 'nearby'):
            for x in n.get(k, []):
                if x not in nodes:
                    errs.append(f'{c}: {k} names {x}, which is not in the catalog')
                if x == c:
                    errs.append(f'{c}: {k} names itself')
        if '.' in c and trunk(c) not in nodes:
            errs.append(f'{c}: branch of {trunk(c)}, which is not in the catalog')
        pg = n.get('page')
        if pg and not re.match(r'^calc#ch\d+$', pg):
            errs.append(f'{c}: page must be omitted (a file in src/pages) or calc#chN')
        tp = n.get('topics', [])
        if not isinstance(tp, list) or not all(isinstance(x, str) and x for x in tp):
            errs.append(f'{c}: topics must be a list of names')
        for s in (n['title'], n['real'], n['blurb'], *tp):
            if '</' in s or '<!--' in s:
                errs.append(f'{c}: catalog text may not contain </ or <!--')
    # loops in builds-on
    state = {}
    def visit(c, stack):
        if state.get(c) == 1:
            errs.append('loop in buildsOn: ' + ' -> '.join(stack[stack.index(c):] + [c])); return
        if state.get(c) == 2:
            return
        state[c] = 1
        for x in nodes[c].get('buildsOn', []):
            if x in nodes:
                visit(x, stack + [c])
        state[c] = 2
    for c in nodes:
        visit(c, [])
    for code, p in pages.items():
        if code not in nodes:
            errs.append(f'{p.relative_to(HERE)}: no catalog record for {code}')
        if CODE_RE.match(code) and p.parent.name != fcode(fam_of(code)):
            errs.append(f'{p.relative_to(HERE)}: belongs in src/pages/{fcode(fam_of(code))}/')
        if not p.with_suffix('.check.py').exists():
            warns.append(f'{code}: no answer checks ({p.with_suffix(".check.py").relative_to(HERE)})')
        if nodes.get(code, {}).get('page'):
            errs.append(f'{code}: has both a page file and page: {nodes[code]["page"]}')
    for p in [*SRC.joinpath('pages').rglob('*.js'), *SRC.joinpath('kits').glob('*.js'),
              SRC / 'page/engine.js', SRC / 'page/style.css', SRC / 'calc/calc.js']:
        t = p.read_text().lower()
        for bad in ('</script', '<!--'):
            if bad in t:
                errs.append(f'{p.relative_to(HERE)}: contains {bad} (it would end the inert block early)')
    for f in fams:
        if f.get('kit') and not (SRC / f'kits/{f["kit"]}.js').exists():
            errs.append(f'family {f["code"]}: kit src/kits/{f["kit"]}.js is missing')
    return errs, warns


# ---------------------------------------------------------------- assemble
def catalog_js(fams, realms, nodes, pages):
    js = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    classes = [[f['code'], f['name'], f['hue'], f['theme'], f['short'], 'src-' + f['kit'] if f.get('kit') else None, f.get('tiny', f['short']), f['realm']] for f in fams]
    realm_rows = [[r['name'], r['hue'], r['short'], r['tiny']] for r in realms]
    rows = [[c, n['title'], n['real'], n['blurb'], n.get('buildsOn', []), n.get('nearby', [])] for c, n in sorted(nodes.items(), key=lambda kv: [int(x) for x in kv[0].split('.')])]
    built = {c: 'page' for c in pages}
    built.update({c: n['page'] for c, n in nodes.items() if n.get('page')})
    built = dict(sorted(built.items()))
    extra = {c: ['src-' + k for k in n['kits']] for c, n in nodes.items() if n.get('kits')}
    return ('/* generated by build.py from src/catalog; edit those files, not this block */\n'
            '/* family: code, name, hue, theme, short name, drawing kit, phone name, realm */\n'
            f'const CLASSES = {js(classes)};\n/* realm: name, hue, short name, phone name */\nconst REALMS = {js(realm_rows)};\n'
            '/* node: code, plain title, real name, one-line blurb, builds on, nearby */\n'
            'const NODES = [\n' + ',\n'.join(js(r) for r in rows) + '\n];\n'
            f'const BUILT = {js(built)};\n'
            f'const PAGE_KITS = {js(extra)};\n'
            '/* each theme\'s planned topics, in order (CURRICULUM.md) */\n'
            f'const THEME_TOPICS = {js({c: n["topics"] for c, n in sorted(nodes.items()) if n.get("topics")})};\n')


def banner(t):
    return f'<!-- ==================== {t} ==================== -->\n'


def sources(fams, nodes, pages):
    """Every inert source block, in a fixed order: (id, banner, text, attrs, is_template)."""
    out = [('src-css', 'shared page stylesheet (node pages and calculus)', (SRC / 'page/style.css').read_text()),
           ('src-engine', 'page engine: paired scrolling, guesses, rail, settings', (SRC / 'page/engine.js').read_text())]
    for f in fams:
        if f.get('kit'):
            out.append(('src-' + f['kit'], f"{f['theme'].removeprefix('The ')} drawing kit (family {f['code']})", (SRC / f'kits/{f["kit"]}.js').read_text()))
    for code in sorted(pages, key=lambda c: [int(x) for x in c.split('.')]):
        out.append(('src-page-' + code, f'node page {code}', pages[code].read_text()))
    out.append(('src-calc-body', 'Calculus by Scrolling (nodes 401-413): body markup', (SRC / 'calc/body.html').read_text()))
    out.append(('src-calcjs', 'Calculus by Scrolling: script', (SRC / 'calc/calc.js').read_text()))
    return out


def inline_block(bid, title, text):
    if bid == 'src-calc-body':
        return banner(title) + f'<template id="{bid}">\n{text}</template>\n'
    return banner(title) + f'<script type="text/x-src" id="{bid}">\n{text}</script>\n'


def shell(app_sources, catalog):
    s = (SRC / 'app/shell.html').read_text()
    parts = {'/*@APP_CSS@*/': (SRC / 'app/app.css').read_text(),
             '<!--@SOURCES@-->\n': app_sources,
             '<!--@CATALOG@-->\n': banner('node data: families, nodes, built pages') + '<script id="src-nodes">\n' + catalog + '</script>\n',
             '/*@APP_JS@*/': (SRC / 'app/app.js').read_text()}
    for k, v in parts.items():
        if k not in s:
            raise Fail(f'src/app/shell.html is missing the {k.strip()} marker')
        s = s.replace(k, v, 1)
    return s


def build_single(fams, realms, nodes, pages):
    blocks = banner('PAGE SOURCES: inert blocks, assembled into each page by buildDoc()') + '\n' + ''.join(inline_block(*b) for b in sources(fams, nodes, pages))
    html = shell(blocks, catalog_js(fams, realms, nodes, pages))
    OUT.write_text(html)
    return len(html.encode())


def src_path(bid):
    """Where a lazily loaded source lives inside dist/. Pages are grouped by family so no folder gets huge."""
    m = re.match(r'src-page-((\d{3,4})(?:\..*)?)$', bid)
    return f'src/pages/{fcode(fam_of(m.group(2)))}/{m.group(1)}.js' if m else f'src/{bid}.js'


def build_split(fams, realms, nodes, pages):
    import shutil
    if DIST.exists():
        shutil.rmtree(DIST)
    total = 0
    for bid, title, text in sources(fams, nodes, pages):
        p = DIST / src_path(bid); p.parent.mkdir(parents=True, exist_ok=True)
        body = 'LW_SRC(' + json.dumps(bid) + ',' + json.dumps(text, ensure_ascii=False).replace('</', '<\\/') + ');\n'
        p.write_text(body); total += len(body.encode())
    html = shell('<!-- page sources load on demand from src/ (see src_path in build.py) -->\n', catalog_js(fams, realms, nodes, pages))
    (DIST / 'index.html').write_text(html)
    return len(html.encode()), total


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--split', action='store_true', help='also write dist/ with pages loaded on demand')
    ap.add_argument('--check', action='store_true', help='check only; write nothing')
    a = ap.parse_args(argv)
    try:
        fams, realms, nodes, pages = load()
        errs, warns = check(fams, realms, nodes, pages)
    except Fail as e:
        print('ERROR', e); return 1
    for w in warns:
        print('warn ', w)
    for e in errs:
        print('ERROR', e)
    if errs:
        return 1
    built = len(pages) + sum(1 for n in nodes.values() if n.get('page'))
    print(f'catalog: {len(fams)} families, {len(nodes)} nodes, {built} built ({len(pages)} page files)')
    if a.check:
        return 0
    size = build_single(fams, realms, nodes, pages)
    print(f'wrote {OUT.name} ({size / 1024:.0f} KB)')
    if a.split:
        idx, total = build_split(fams, realms, nodes, pages)
        print(f'wrote dist/index.html ({idx / 1024:.0f} KB) + {total / 1024:.0f} KB of on-demand sources')
    return 0


if __name__ == '__main__':
    sys.exit(main())
