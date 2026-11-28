"""Learning Web checks. Needs: pip install playwright && playwright install chromium (or pass --chrome PATH).

  python tests.py answers          practice and guess answers for every built node page
  python tests.py web              interaction checks on the map (laptop + phone)
  python tests.py pages            open every built node from the map; count cards, catch script errors
  python tests.py shots 003        screenshot every card of one page (laptop + phone) into ./shots
  python tests.py priority         rank unbuilt nodes: what to build next
  python tests.py split            build dist/ (pages load on demand) and open pages from it
  python tests.py scale            a made-up 20,000-node catalog: the map must stay quick and readable
"""
import asyncio, sys, os, json, argparse
from itertools import product
from pathlib import Path

HERE = Path(__file__).resolve().parent
URL = (HERE / 'learning-web.html').as_uri()
SHOTS = HERE / 'shots'

# ---------------------------------------------------------------- answers
def answers(only=None):
    """Run every src/pages/*/CODE.check.py (or one code). Each file calls ok(condition, message)."""
    import math
    from fractions import Fraction
    R, missing = [], []
    def ok(c, m): R.append(bool(c)); print(('PASS ' if c else 'FAIL ') + m)
    for js in sorted((HERE / 'src/pages').rglob('*.js')):
        code = js.stem
        if only and code != only: continue
        chk = js.with_suffix('.check.py')
        if not chk.exists(): missing.append(code); continue
        try: exec(compile(chk.read_text(), str(chk), 'exec'), {'ok': ok, 'math': math, 'Fr': Fraction, 'product': product, '__name__': 'check'})
        except Exception as e: ok(False, f'{code} check file raised {type(e).__name__}: {e}')
    if missing: print('no check file:', ' '.join(missing)); R.append(False)
    print(f'{sum(R)} of {len(R)} pass'); return all(R)

# ---------------------------------------------------------------- browser helpers
async def browser(p, chrome):
    return await p.chromium.launch(executable_path=chrome, args=['--no-sandbox']) if chrome else await p.chromium.launch()

async def new_page(b, w, h, touch, errs, tag):
    ctx = await b.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=touch)
    pg = await ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(f'{tag}: {e}'))
    await pg.route('**/fonts.g*/**', lambda r: r.abort())
    return pg

async def page_frame(pg):
    el = await pg.wait_for_selector('#obody iframe'); fr = await el.content_frame()
    await fr.wait_for_selector('.card, h1'); await pg.wait_for_timeout(500); return fr

# ---------------------------------------------------------------- web
DIM = "document.querySelectorAll('.nd.dim').length"
OPEN = "document.querySelectorAll('.nd.open').length"
OPENC = "c=>document.querySelectorAll(`.nd.open[data-c^='${c}']`).length"
REALM_FAMILIES = [9, 3, 4, 4, 3, 6, 4, 9, 6, 5, 6]          # families per realm, in realm order (follows families.json)
HUBS = "document.querySelectorAll('.hub').length"
CARD = "document.getElementById('card').classList.contains('on')"
CRUMB = "!document.getElementById('crumb').hidden"
SEL = "document.querySelector('.nd.sel')?.dataset.c || null"
async def nodepos(pg, code):
    return await pg.evaluate("c=>{const r=document.querySelector(`.nd[data-c='${c}'] .ring`).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}", code)
async def hubpos(pg, i):
    """a point on a family's arm, just beyond its outermost node"""
    return await pg.evaluate("i=>{const r=document.querySelector(`.hub[data-h='${i}'] .band`).getBoundingClientRect(), b=document.querySelector(`.hub[data-h='${i}'] .lab`).getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}", i)
async def emptypos(pg):
    return await pg.evaluate("""()=>{const rs=[...document.querySelectorAll('.nd:not(.col) .ring, .hub .lab')].map(e=>e.getBoundingClientRect());
     const avoid=['panel','crumb','legend'].map(id=>document.getElementById(id)).filter(e=>e&&!e.hidden).map(e=>e.getBoundingClientRect()).concat([document.querySelector('.zoom').getBoundingClientRect()]);
     for(let y=innerHeight-80;y>60;y-=37)for(let x=innerWidth-90;x>20;x-=41){ if(avoid.some(a=>x>a.left-10&&x<a.right+10&&y>a.top-10&&y<a.bottom+10))continue;
       if(rs.every(r=>Math.hypot(r.x+r.width/2-x,r.y+r.height/2-y)>Math.max(45,r.width/2+30)))return [x,y];} return null}""")
LABELS = """()=>{const els=[...document.querySelectorAll('.hub .lab')].map(g=>{const t=[...g.querySelectorAll('text')].map(e=>e.getBoundingClientRect()); const L=Math.min(...t.map(r=>r.left)),T=Math.min(...t.map(r=>r.top)),R=Math.max(...t.map(r=>r.right)),B=Math.max(...t.map(r=>r.bottom)); return {n:g.textContent.slice(0,24),r:{left:L,top:T,right:R,bottom:B}};});
  const avoid=['panel','clr','crumbt','legend'].map(id=>document.getElementById(id)).filter(e=>e&&!e.hidden).map(e=>e.getBoundingClientRect()).concat([document.querySelector('.zoom').getBoundingClientRect()]);
  const hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1, bad=[];
  for(let i=0;i<els.length;i++){ for(let j=i+1;j<els.length;j++) if(hit(els[i].r,els[j].r)) bad.push(els[i].n+' x '+els[j].n); if(avoid.some(a=>hit(els[i].r,a))) bad.push(els[i].n+' under a control'); }
  const off=els.filter(e=>e.r.left<0||e.r.right>innerWidth||e.r.top<0||e.r.bottom>innerHeight).map(e=>e.n);
  return {bad,off,count:els.length};}"""
OVERLAPS = """()=>{const els=[...document.querySelectorAll('.nd.open')].filter(g=>+g.getAttribute('opacity')>.5);
  const boxes=[]; els.forEach(g=>{const c=g.dataset.c; const t=g.querySelector('.tl').getBoundingClientRect(), r=g.querySelector('.ring').getBoundingClientRect(); boxes.push([c+' label',t],[c+' node',r]);});
  const hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1, bad=[];
  for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){ if(boxes[i][0].split(' ')[0]===boxes[j][0].split(' ')[0])continue; if(hit(boxes[i][1],boxes[j][1]))bad.push(boxes[i][0]+' x '+boxes[j][0]); }
  const off=boxes.filter(([n,b])=>b.left<0||b.right>innerWidth).map(([n])=>n);
  return {bad, off};}"""

async def web_run(p, chrome, name, vw, vh, touch, results):
    def check(n, c): results.append(('PASS' if c else 'FAIL') + '  ' + n); print(results[-1], flush=True)
    b = await browser(p, chrome); errs = []
    pg = await new_page(b, vw, vh, touch, errs, name)
    await pg.goto(URL); await pg.wait_for_timeout(2400)
    tap = (lambda x, y: pg.touchscreen.tap(x, y)) if touch else (lambda x, y: pg.mouse.click(x, y))
    check(f'{name}: the whole web shows 11 realm arms, nothing open, nothing dimmed', await pg.evaluate(HUBS) == 11 and await pg.evaluate(OPEN) == 0 and await pg.evaluate(DIM) == 0)
    check(f'{name}: no back button on the whole web', not await pg.evaluate(CRUMB))
    ntrunk = await pg.evaluate("NODES.filter(r=>!r[0].includes('.')).length")
    check(f'{name}: all {ntrunk} themes sit on the web as dots', await pg.evaluate("document.querySelectorAll('.nd').length") == ntrunk)
    r = await pg.evaluate(LABELS); check(f'{name}: the 11 realm labels do not overlap or leave the screen {r["bad"][:2]} {r["off"][:2]}', r['count'] == 11 and not r['bad'] and not r['off'])
    for i, nf in enumerate(REALM_FAMILIES):
        x, y = await hubpos(pg, i); await tap(x, y); await pg.wait_for_timeout(1300)
        r = await pg.evaluate(LABELS)
        check(f'{name}: realm {i} opens {nf} subject arms, labels readable {r["bad"][:2]} {r["off"][:2]}', r['count'] == nf and not r['bad'] and not r['off'] and await pg.evaluate(CRUMB) and await pg.evaluate(OPEN) == 0)
        await pg.click('#clr'); await pg.wait_for_timeout(900)
    check(f'{name}: the back button returns from a realm to the whole web', await pg.evaluate(HUBS) == 11 and not await pg.evaluate(CRUMB))
    x, y = await hubpos(pg, 0); await tap(x, y); await pg.wait_for_timeout(1500)
    check(f'{name}: tapping a realm shows its 9 subjects, none open yet', await pg.evaluate(HUBS) == 9 and await pg.evaluate(OPEN) == 0 and await pg.evaluate(CRUMB))
    x, y = await hubpos(pg, 4); await tap(x, y); await pg.wait_for_timeout(1500)
    check(f'{name}: tapping a subject opens its 15 nodes', await pg.evaluate(OPENC, '4') == 15 and await pg.evaluate(OPEN) == 15 and await pg.evaluate(CRUMB))
    x, y = await nodepos(pg, '404'); await tap(x, y); await pg.wait_for_timeout(1000)
    check(f'{name}: tapping a node selects it', await pg.evaluate(CARD) and await pg.evaluate(DIM) > 0 and await pg.evaluate(SEL) == '404')
    x, y = await nodepos(pg, '404'); await tap(x, y); await pg.wait_for_timeout(400)
    check(f'{name}: tapping the selected node again clears it', await pg.evaluate(DIM) == 0 and not await pg.evaluate(CARD) and await pg.evaluate(OPEN) == 15)
    x, y = await nodepos(pg, '404'); await tap(x, y); await pg.wait_for_timeout(1000)
    await pg.click('#cx'); await pg.wait_for_timeout(300)
    check(f'{name}: card × clears', await pg.evaluate(DIM) == 0 and not await pg.evaluate(CARD))
    x, y = await nodepos(pg, '405'); await tap(x, y); await pg.wait_for_timeout(1000)
    e = await emptypos(pg); check(f'{name}: found empty map spot', e is not None)
    if e: await tap(*e); await pg.wait_for_timeout(500)
    check(f'{name}: tapping empty map clears the selection, family stays open', await pg.evaluate(DIM) == 0 and not await pg.evaluate(CARD) and await pg.evaluate(OPEN) == 15)
    e = await emptypos(pg)
    if e: await tap(*e); await pg.wait_for_timeout(1200)
    check(f'{name}: a second empty tap folds back to the realm', e is not None and await pg.evaluate(OPEN) == 0 and await pg.evaluate(CRUMB) and await pg.evaluate(HUBS) == 9)
    e = await emptypos(pg)
    if e: await tap(*e); await pg.wait_for_timeout(1200)
    check(f'{name}: a third empty tap folds back to the whole web', e is not None and await pg.evaluate(HUBS) == 11 and not await pg.evaluate(CRUMB))
    await pg.fill('#q', 'go 302'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(1500)
    if touch and await pg.evaluate("document.getElementById('panel').classList.contains('open')"): await pg.click('#mt')
    check(f'{name}: go 302 opens 300 with 302 picked', await pg.evaluate(SEL) == '302' and await pg.evaluate(OPENC, '3') == 13)
    dot = await pg.evaluate("(()=>{const r=document.querySelector('.nd.sel .stub[data-go=\"107\"] circle')?.getBoundingClientRect();return r?[r.x+r.width/2,r.y+r.height/2]:null})()")
    check(f'{name}: the picked node shows a dot for 107 (another family)', dot is not None)
    if dot: await tap(*dot); await pg.wait_for_timeout(1500)
    check(f'{name}: tapping the dot jumps to 107 in the Market', await pg.evaluate(SEL) == '107' and await pg.evaluate(OPENC, '1') == 12)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
    check(f'{name}: Escape clears the pick', await pg.evaluate(SEL) is None and await pg.evaluate(OPEN) == 12)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(1200)
    check(f'{name}: a second Escape returns to the realm', await pg.evaluate(OPEN) == 0 and await pg.evaluate(CRUMB))
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(1200)
    check(f'{name}: a third Escape returns to the whole web', await pg.evaluate(HUBS) == 11 and not await pg.evaluate(CRUMB))
    await pg.fill('#q', 'path 003 905'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(1500)
    steps = await pg.evaluate(OPEN)
    check(f'{name}: path shows its steps as one route ({steps})', steps == 4 and 'Route 003' in await pg.evaluate("document.getElementById('crumbt').textContent"))
    await pg.click('#clr'); await pg.wait_for_timeout(1200)
    check(f'{name}: the back button leaves the route', await pg.evaluate(OPEN) == 0 and not await pg.evaluate(CRUMB))
    nfam = await pg.evaluate("CLASSES.length")
    for i in range(nfam):
        await pg.fill('#q', f'class {i}'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(1100)
        if touch and await pg.evaluate("document.getElementById('panel').classList.contains('open')"): await pg.click('#mt'); await pg.wait_for_timeout(200)
        cnt = await pg.evaluate("i=>NODES.filter(r=>!r[0].includes('.')&&Math.floor(+r[0]/100)===i).length", i)
        r = await pg.evaluate(OVERLAPS)
        check(f'{name}: family {i * 100:03d} is readable: {cnt} nodes, no labels overlap, none off screen {r["bad"][:3]} {r["off"][:3]}', await pg.evaluate(OPEN) == cnt and not r['bad'] and not r['off'])
    await pg.click('#clr'); await pg.wait_for_timeout(900); await pg.click('#clr'); await pg.wait_for_timeout(1000)
    if not touch:
        x, y = await nodepos(pg, '302'); await pg.mouse.move(x, y); await pg.wait_for_timeout(250)
        check(f'{name}: hovering a dot names it', await pg.evaluate("+document.getElementById('tip').getAttribute('opacity')===1 && document.getElementById('tipt').textContent.startsWith('302')"))
        await pg.mouse.move(5, vh - 5)
        before = await pg.evaluate("document.getElementById('vp').getAttribute('transform')")
        for _ in range(3): await pg.mouse.wheel(0, -200); await pg.wait_for_timeout(60)
        check(f'{name}: the wheel zooms', await pg.evaluate("document.getElementById('vp').getAttribute('transform')") != before)
        await pg.fill('#q', 'class 4'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(1500)
        before = await pg.evaluate("document.getElementById('vp').getAttribute('transform')")
        x, y = await nodepos(pg, '407')
        await pg.mouse.move(x, y); await pg.mouse.down(); await pg.mouse.move(x + 60, y + 40, steps=6); await pg.mouse.up(); await pg.wait_for_timeout(200)
        after = await pg.evaluate("document.getElementById('vp').getAttribute('transform')")
        check(f'{name}: dragging from a node pans instead of selecting', after != before and not await pg.evaluate(CARD))
        await pg.mouse.move(x + 60, y + 40); await pg.mouse.down(); await pg.mouse.move(x + 63, y + 42); await pg.mouse.up(); await pg.wait_for_timeout(300)
        check(f'{name}: a 3px wobble still counts as a tap', await pg.evaluate(CARD))
        await pg.keyboard.press('Escape'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(900)
    await pg.fill('#q', 'wave'); await pg.wait_for_timeout(200)
    cnt = await pg.evaluate("document.querySelectorAll('#toc .nb').length")
    check(f'{name}: search "wave" finds nodes ({cnt})', cnt >= 4)
    await pg.fill('#q', ''); await pg.wait_for_timeout(200)
    check(f'{name}: clearing search restores the tree: every family under its realm', await pg.evaluate("document.querySelectorAll('#toc details').length") == nfam and await pg.evaluate("document.querySelectorAll('#toc .rh').length") == 11)
    await pg.fill('#q', 'open 403'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(1500)
    check(f'{name}: open 403 shows the page', await pg.evaluate("!document.getElementById('over').hidden && !!document.querySelector('#obody iframe')"))
    await pg.click('#oback'); await pg.wait_for_timeout(600)
    check(f'{name}: back closes the page', await pg.evaluate("document.getElementById('over').hidden"))
    await pg.click('#clr'); await pg.wait_for_timeout(700)
    await pg.fill('#q', 'open 905'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(700)
    check(f'{name}: planned node shows a brief', await pg.evaluate("!!document.querySelector('#obody .brief')"))
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(600); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(900)
    check(f'{name}: Escapes return to the clean web', await pg.evaluate("document.getElementById('over').hidden") and await pg.evaluate(DIM) == 0 and await pg.evaluate(OPEN) == 0)
    if touch:
        await pg.click('#mt'); await pg.wait_for_timeout(150)
        await pg.click('details[data-cls="3"] summary'); await pg.click('.nb[data-c="309"]'); await pg.wait_for_timeout(1200)
        check(f'{name}: picking from contents selects', await pg.evaluate(CARD) and await pg.evaluate(SEL) == '309')
        check(f'{name}: panel folded after pick', not await pg.evaluate("document.getElementById('panel').classList.contains('open')"))
        await pg.click('#clr'); await pg.wait_for_timeout(900); await pg.click('#clr'); await pg.wait_for_timeout(900)
        check(f'{name}: back button works on phone', await pg.evaluate(OPEN) == 0 and not await pg.evaluate(CRUMB))
    sw = await pg.evaluate('document.documentElement.scrollWidth')
    check(f'{name}: no sideways scroll ({sw})', sw <= vw)
    check(f'{name}: no script errors {errs[:2]}', not errs)
    await b.close()

async def web(chrome):
    from playwright.async_api import async_playwright
    results = []
    async with async_playwright() as p:
        await web_run(p, chrome, 'laptop', 1280, 800, False, results); await web_run(p, chrome, 'phone', 390, 844, True, results)
    n = sum(r.startswith('PASS') for r in results); print(f'{n} / {len(results)}'); return n == len(results)

# ---------------------------------------------------------------- pages
async def pages(chrome):
    from playwright.async_api import async_playwright
    errs = []
    async with async_playwright() as p:
        b = await browser(p, chrome); pg = await new_page(b, 1280, 800, False, errs, 'pages')
        await pg.goto(URL); await pg.wait_for_timeout(800)
        built = await pg.evaluate('Object.keys(BUILT)')
        for code in built:
            await pg.fill('#q', f'open {code}'); await pg.press('#q', 'Enter')
            fr = await page_frame(pg)
            title = await fr.locator('h1, h2').first.text_content()
            print(code, f'{title[:36]!r:40}', 'cards', await fr.locator('.card').count(), 'sheets', await fr.locator('.sheet svg').count())
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500)
        await b.close()
    print('ERRORS', errs or 'none'); return not errs

# ---------------------------------------------------------------- split
async def split(chrome):
    """Build dist/ (pages load on demand) and open one page per kit plus the calculus page from it."""
    import subprocess
    r = subprocess.run([sys.executable, str(HERE / 'build.py'), '--split'], capture_output=True, text=True); print(r.stdout.strip())
    if r.returncode: print(r.stderr); return False
    from playwright.async_api import async_playwright
    errs, ok = [], True
    async with async_playwright() as p:
        b = await browser(p, chrome); pg = await new_page(b, 1280, 800, False, errs, 'split')
        await pg.goto((HERE / 'dist/index.html').as_uri()); await pg.wait_for_timeout(800)
        inline = await pg.evaluate("document.querySelectorAll('script[type=\"text/x-src\"]').length")
        print('inline page sources in dist/index.html:', inline); ok &= inline == 0
        for code in ['003', '101', '205', '302', '802', '404']:
            await pg.fill('#q', f'open {code}'); await pg.press('#q', 'Enter')
            fr = await page_frame(pg)
            title = await fr.locator('h1, h2').first.text_content(); cards = await fr.locator('.card').count()
            print(code, f'{title[:36]!r:40}', 'cards', cards); ok &= bool(title)
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500)
        loaded = await pg.evaluate("[...document.querySelectorAll('head script[src]')].map(s=>s.getAttribute('src'))")
        print('loaded on demand:', len(loaded), 'files'); ok &= len(loaded) >= 8
        await b.close()
    print('ERRORS', errs or 'none'); return ok and not errs

# ---------------------------------------------------------------- scale
SYN_BIG = 3          # in the made-up catalog this family holds 99 trunk nodes; every other family holds 12 (like the real one)
def synthetic(total, nfam=59, seed=7):
    """A made-up catalog over the real families: 99 trunk nodes in one family, 12 in each of the rest; the remainder spread as branches (302.1, 302.2 ...)."""
    import random
    rnd = random.Random(seed); nodes = {}; order = []
    trunks = 99 + 12 * (nfam - 1); per = max(0, (total - trunks) // trunks)
    for f in range(nfam):
        for i in range(1, 100 if f == SYN_BIG else 13):
            c = str(f * 100 + i).zfill(3); pool = [x for x in order[-300:] if int(x) // 100 == f] or order[-50:]
            on = sorted(set(rnd.sample(pool, min(len(pool), rnd.choice([1, 1, 2]))))) if pool else []
            if order and rnd.random() < .25: on = sorted(set(on + [rnd.choice(order)]))
            nodes[c] = dict(code=c, title=f'Idea {c} ' + rnd.choice(['of shapes', 'about rates', 'with numbers', 'in motion', 'by chance']), real=f'Topic {c}', blurb='A made-up node for the scale test.', buildsOn=on, nearby=[])
            order.append(c)
            for j in range(1, per + 1):
                b = f'{c}.{j}'; nodes[b] = dict(code=b, title=f'Branch {b}', real=f'Subtopic {b}', blurb='A made-up branch.', buildsOn=[c if j == 1 else f'{c}.{j - 1}'], nearby=[])
    return nodes

async def scale(chrome, total=20000):
    """Build a page with a made-up catalog of `total` nodes and check the map stays quick and readable."""
    import time, importlib.util
    spec = importlib.util.spec_from_file_location('build', HERE / 'build.py'); bm = importlib.util.module_from_spec(spec); spec.loader.exec_module(bm)
    fams, realms, _, _ = bm.load(); nodes = synthetic(total, len(fams)); trunks = sum('.' not in c for c in nodes)
    errs, warns = bm.check(fams, realms, nodes, {}); print(f'synthetic catalog: {len(nodes)} nodes, {len(errs)} catalog errors')
    out = SHOTS / 'scale.html'; SHOTS.mkdir(exist_ok=True)
    out.write_text(bm.shell('', bm.catalog_js(fams, realms, nodes, {}))); print(f'{out.name}: {out.stat().st_size / 1e6:.1f} MB')
    from playwright.async_api import async_playwright
    res = []
    def check(n, c): res.append(c); print(('PASS ' if c else 'FAIL ') + n, flush=True)
    async with async_playwright() as p:
        b = await browser(p, chrome); er = []
        pg = await new_page(b, 1280, 800, False, er, 'scale')
        t0 = time.time(); await pg.goto(out.as_uri()); await pg.wait_for_function('document.querySelectorAll(".nd").length > 0'); t1 = time.time() - t0
        await pg.wait_for_timeout(2500)
        drawn = await pg.evaluate("document.querySelectorAll('.nd').length")
        check(f'loads in {t1:.1f} s (under 4 s)', t1 < 4)
        check(f'the whole web draws only trunk nodes ({drawn} of {len(nodes)})', drawn == trunks)
        check('the whole web shows one arm per realm', await pg.evaluate(HUBS) == 11)
        t0 = time.time(); await pg.fill('#q', 'class 3'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(1600)
        check(f'a family opens to its 99 trunk nodes', await pg.evaluate(OPEN) == 99)
        r = await pg.evaluate(OVERLAPS); check(f'its labels do not overlap {r["bad"][:2]}', not r['bad'] and not r['off'])
        await pg.fill('#q', 'go 302'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(1400)
        br = await pg.evaluate("document.querySelector('[data-branch]')?.textContent || ''")
        check(f'a trunk node offers its branches ({br})', 'branches' in br)
        await pg.click('[data-branch]'); await pg.wait_for_timeout(1600)
        nb = (len(nodes) - trunks) // trunks + 1
        check(f'its branch view shows the trunk and {nb - 1} branches', await pg.evaluate(OPEN) == nb)
        await pg.click('#clr'); await pg.wait_for_timeout(1200)
        check('the back button steps up to the family', await pg.evaluate(OPEN) == 99)
        await pg.fill('#q', 'Branch 302.7'); await pg.press('#q', 'Enter'); await pg.wait_for_timeout(1400)
        check('search reaches a branch node', await pg.evaluate(SEL) == '302.7')
        check(f'no script errors {er[:2]}', not er)
        await b.close()
    print(f'{sum(res)} of {len(res)} pass'); return all(res)

# ---------------------------------------------------------------- shots
JS_GO = """([j,u]) => { const el=document.querySelector('.pair'); const cards=[...el.querySelectorAll('.card')];
 const b=cards.map(c=>parseFloat(c.dataset.b||1)); const t=b.reduce((x,y)=>x+y,0); let acc=0; for(let i=0;i<j;i++) acc+=b[i];
 const s=acc/t, e=(acc+b[j])/t; const span=el.offsetHeight-innerHeight; window.scrollTo(0, el.offsetTop + (s+(e-s)*u)*span); }"""
async def shots(code, chrome, lock):
    from playwright.async_api import async_playwright
    SHOTS.mkdir(exist_ok=True); errs = []
    async with async_playwright() as p:
        b = await browser(p, chrome)
        for tag, w, h, touch in [('L', 1280, 800, False), ('P', 390, 844, True)]:
            pg = await new_page(b, w, h, touch, errs, tag)
            await pg.goto(URL + f'#node-{code}'); fr = await page_frame(pg)
            n = await fr.evaluate("document.querySelectorAll('.pair .card').length")
            for j in range(n):
                card = fr.locator('.pair .card').nth(j)
                if await card.get_attribute('data-guess'):
                    await fr.evaluate(JS_GO, [j, 0.6]); await pg.wait_for_timeout(1300)
                    await pg.screenshot(path=str(SHOTS / f'{code}-{tag}-{j:02d}g.png'))
                    pick = lock.get(str(j)) or await card.locator('.g').first.get_attribute('data-g')
                    await card.locator(f'.g[data-g="{pick}"]').click(); await card.locator('.lock').click(); await pg.wait_for_timeout(200)
                    continue
                await fr.evaluate(JS_GO, [j, 0.85]); await pg.wait_for_timeout(1300)
                await pg.screenshot(path=str(SHOTS / f'{code}-{tag}-{j:02d}.png'))
            sw = await fr.evaluate('document.documentElement.scrollWidth')
            if sw > w + 1: errs.append(f'{tag}: horizontal overflow {sw}')
            await pg.close()
        await b.close()
    print(f'shots in {SHOTS}'); print('ERRORS', errs or 'none'); return not errs

# ---------------------------------------------------------------- priority
async def priority(chrome, top=20):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await browser(p, chrome); pg = await new_page(b, 800, 600, False, [], 'prio')
        await pg.goto(URL); data = await pg.evaluate('({N: NODES, B: Object.keys(BUILT), C: CLASSES, X: PAGE_KITS})'); await b.close()
    by = {n[0]: {'title': n[1], 'builds': n[4]} for n in data['N']}
    kids = lambda c: [k for k, v in by.items() if c in v['builds']]
    def walk(c, nxt):
        s, st = set(), [c]
        while st:
            for k in nxt(st.pop()):
                if k not in s: s.add(k); st.append(k)
        return s
    built = set(data['B'])
    gap = {a for b_ in built for a in walk(b_, lambda c: by[c]['builds']) if a not in built}
    ready = lambda B: [c for c in by if c not in B and all(x in B for x in by[c]['builds'])]
    B = set(built)
    print('Unbuilt prerequisites under built pages:', ' '.join(sorted(gap)) or 'none')
    kit = lambda c: 'NO KIT' if not data['C'][int(c.split('.')[0]) // 100][5] else data['C'][int(c.split('.')[0]) // 100][5].removeprefix('src-')
    print('rank | node | kit | title | gap | unlocks / downstream   (kit is the family drawing kit; NO KIT means a theme must be designed first)')
    for i in range(top):
        cands = []
        for c in ready(B):
            before = set(ready(B)); B2 = B | {c}; unl = [x for x in ready(B2) if x not in before and x != c]; d = len(walk(c, kids))
            cands.append(((100 if c in gap else 0) + 6 * len(unl) + d, c, unl, d))
        if not cands: break
        cands.sort(key=lambda t: (-t[0], t[1])); s, c, unl, d = cands[0]; B.add(c)
        print(f"{i + 1} | {c} | {kit(c)} | {by[c]['title']} | {'yes' if c in gap else ''} | {','.join(unl) or '-'} / {d}")
    return True

if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cmd', choices=['answers', 'web', 'pages', 'shots', 'priority', 'split', 'scale'])
    ap.add_argument('code', nargs='?', help='node code for shots, e.g. 003')
    ap.add_argument('--chrome', help='path to a Chrome/Chromium binary (default: Playwright\'s own)')
    ap.add_argument('--lock', default='{}', help='shots: JSON of card index -> guess to lock, e.g. \'{"10":"left"}\'')
    a = ap.parse_args()
    if a.cmd == 'answers': ok = answers(a.code)
    elif a.cmd == 'shots': ok = asyncio.run(shots(a.code or '003', a.chrome, json.loads(a.lock)))
    else: ok = asyncio.run({'web': web, 'pages': pages, 'priority': priority, 'split': split, 'scale': scale}[a.cmd](a.chrome))
    sys.exit(0 if ok else 1)
