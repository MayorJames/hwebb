"""Bookkeeping for the page pipeline (research -> theme -> build -> audit + QA -> copy -> publish).

  python tools/pipeline.py next [N]                       the next N unbuilt items in priority order, skipping ones already in flight
  python tools/pipeline.py status                         every item in flight: its last status and what runs next
  python tools/pipeline.py route CODE                     what runs next for one item
  python tools/pipeline.py log CODE AGENT STATUS [note]   append a line to work/CODE/status.md
  python tools/pipeline.py defer CODE [note]              park a failed item: log it in work/FIXLOG.md for later fixing
  python tools/pipeline.py handoff [CODE ...]             write work/NEXT-BATCH.md for a fresh context: the next (up to 3) pages, with paths and first-agent prompts
  python tools/pipeline.py reviews                        what each built page has and has not been reviewed for, and how many times (also in work/REVIEWS.md)

The gate: research flows straight into the builder. After BUILT the conductor asks the user: REVIEW-APPROVED (audit, QA and copy edit run)
or PUBLISH-AS-IS (full tests, publish, and the review is logged as owed). Review can be run later on a published page.

Each item has a folder work/<code>/ holding the notes the agents pass along (research.md, needs-theme.md, build.md,
audit.md, qa.md, copy.md) and status.md, an append-only log: `time | agent | STATUS | note`.
"""
import os, sys, subprocess, datetime, json
from pathlib import Path
HERE = Path(__file__).resolve().parent.parent
WORK = HERE / 'work'
# One round of checking only: audit and QA run once after the build. If either fails, the item stops and the user decides:
# fix it now (the conductor runs the builder in fix mode once, and then asks before any re-check) or defer it to work/FIXLOG.md.


def read(code):
    f = WORK / code / 'status.md'
    rows = []
    if f.exists():
        for ln in f.read_text().splitlines():
            p = [x.strip() for x in ln.split('|', 3)]
            if len(p) >= 3: rows.append((p[0], p[1], p[2], p[3] if len(p) > 3 else ''))
    return rows


def state(code):
    st = dict(stage='new', rnd=0, audit=None, qa=None, copies=0, note='', last='', gate=None, published=0, builds=0, fixes=0, audits=0, audit_last=None, qas=0, qa_last=None, copy_n=0, skipped=0)
    for ts, agent, status, note in read(code):
        st['last'] = status; st['note'] = note
        if status == 'RESEARCHED' or status == 'THEME-READY': st['stage'] = 'researched'
        elif status == 'NEEDS-THEME': st['stage'] = 'needs-theme'
        elif status == 'FIXED': st.update(stage='fixed', rnd=st['rnd'] + 1, audit=None, qa=None, fixes=st['fixes'] + 1)
        elif status == 'BUILT': st.update(stage='built', rnd=st['rnd'] + 1, audit=None, qa=None, copies=0, gate=None, builds=st['builds'] + 1)
        elif status == 'REVIEW-APPROVED': st.update(stage='built', gate='review', audit=None, qa=None, copies=0)
        elif status == 'PUBLISH-AS-IS': st.update(stage='ready', gate='skip', skipped=st['skipped'] + 1)
        elif status.startswith('AUDIT-'): st.update(audit=status, audits=st['audits'] + 1, audit_last=status)
        elif status.startswith('QA-'): st.update(qa=status, qas=st['qas'] + 1, qa_last=status)
        elif status == 'COPY-DONE': st.update(stage='copied', copies=st['copies'] + 1, copy_n=st['copy_n'] + 1, qa=None)
        elif status == 'READY': st['stage'] = 'ready'
        elif status == 'PUBLISHED': st.update(stage='published', published=st['published'] + 1)
        elif status == 'DEFERRED': st['stage'] = 'deferred'
        elif status == 'HELD': st['stage'] = 'held'
        elif status in ('BLOCKED', 'STOPPED', 'COPY-QUESTIONS'): st['stage'] = 'stopped'
    return st


def route(code):
    s = state(code); g = s['stage']
    if g == 'published':
        owed = owed_for(code)
        return 'DONE: published' + (f'. Review owed: {", ".join(owed)}. To run it: log REVIEW-APPROVED, then route again.' if owed else '')
    if g == 'held': return 'HELD at the review gate by the user (built, not published). When they are ready: log REVIEW-APPROVED or PUBLISH-AS-IS.'
    if g == 'deferred': return f'PARKED: in work/FIXLOG.md for later fixing. {s["note"]}'
    if g == 'stopped': return f'STOP: ask the user. Last note: {s["note"] or s["last"]}'
    if g == 'new': return 'RUN: page-researcher'
    if g == 'needs-theme': return 'RUN: theme-designer (reads work/%s/needs-theme.md)' % code
    if g == 'researched': return 'RUN: page-builder'
    if g == 'ready': return 'RUN: conductor publishes' + (' AS IS, reviews are owed and logged' if s['gate'] == 'skip' else '') + ' (full tests first), then log PUBLISHED'
    if g == 'fixed': return 'STOP: the one fix pass is done. Ask the user: re-check once more (audit and QA), go on to the copy edit without re-checking, or defer to work/FIXLOG.md.'
    if g == 'built' and s['gate'] is None: return 'ASK THE USER (the review gate): send it to review (audit and QA, then copy edit), or publish as is and log the review as owed? Then log REVIEW-APPROVED or PUBLISH-AS-IS.'
    if g == 'built':
        todo = [a for a, v in (('fact-auditor', s['audit']), ('page-qa', s['qa'])) if v is None]
        if todo: return 'RUN IN PARALLEL: ' + ' and '.join(todo)
        if s['audit'] == 'AUDIT-PASS' and s['qa'] == 'QA-PASS': return 'RUN: copy-editor'
        if s['rnd'] >= 2: return 'STOP: the one fix pass is done and the checks have not passed. Ask the user: re-check, or defer.'
        return 'STOP: the checks failed. Ask the user: fix now (one builder fix pass, no automatic re-check), or defer to work/FIXLOG.md.'
    if g == 'copied':
        if s['qa'] is None: return 'RUN: page-qa (re-check after the copy edits)'
        if s['qa'] == 'QA-PASS': return 'RUN: conductor runs the full tests, logs READY, then publishes'
        return 'STOP: the re-check after the copy edits failed (see qa.md). Ask the user: fix now, or defer to work/FIXLOG.md.'
    return 'RUN: page-researcher'


def owed_for(code):
    s = state(code); base = BASE().get(code, {})
    audits = s['audits'] + base.get('audits', 0); aud_last = s['audit_last'] or base.get('audit_last')
    qas = s['qas'] + base.get('qas', 0); qa_last = s['qa_last'] or base.get('qa_last')
    owed = []
    if aud_last != 'AUDIT-PASS': owed.append('audit')
    if qa_last != 'QA-PASS': owed.append('qa')
    if s['copy_n'] + base.get('copies', 0) == 0: owed.append('copy')
    return owed


def BASE():
    f = WORK / 'ledger-baseline.json'
    return json.loads(f.read_text()) if f.exists() else {}


def built_codes():
    codes = {}
    for f in (HERE / 'src/catalog').rglob('*.json'):
        if f.name in ('families.json', 'realms.json'): continue
        for n in json.loads(f.read_text())['nodes']:
            if n.get('page') or list((HERE / 'src/pages').glob(f'*/{n["code"]}.js')): codes[n['code']] = n['title']
    return dict(sorted(codes.items(), key=lambda kv: int(kv[0])))


def ledger(write=True):
    rows = []; base = BASE()
    for code, title in built_codes().items():
        s = state(code); b = base.get(code, {}); inflight = (WORK / code / 'status.md').exists()
        published = s['published'] > 0 or (b.get('published', True) and not inflight) or b.get('published') is True
        fmt = lambda n, last: f'{n} ({last.split("-")[-1].lower()})' if n and last else '0'
        a_n = s['audits'] + b.get('audits', 0); a_l = s['audit_last'] or b.get('audit_last')
        q_n = s['qas'] + b.get('qas', 0); q_l = s['qa_last'] or b.get('qa_last')
        c_n = s['copy_n'] + b.get('copies', 0)
        owed = owed_for(code)
        state_txt = ('published' if s['published'] else 'live (pre-pipeline)' if (code in base or not inflight) else s['stage'])
        if s['stage'] == 'deferred': state_txt = 'deferred'
        if inflight and s['skipped'] and s['published']: state_txt = 'published unreviewed'
        rows.append((code, title, 'yes' if published else 'no', s['builds'] + b.get('builds', 0), s['fixes'] + b.get('fixes', 0), fmt(a_n, a_l), fmt(q_n, q_l), c_n or 0, state_txt, ', '.join(owed) or 'none'))
    pipe = [r for r in rows if (WORK / r[0] / 'status.md').exists()]; old = [r for r in rows if r not in pipe]
    out = ['# Review ledger', '', 'What each built page has and has not been reviewed for, and how many times. Generated by `python tools/pipeline.py reviews`; do not edit.', '',
           '- **audit** = fact-auditor (numbers, cards agree, sources). **QA** = page-qa (screenshots at 390 and 1280 px). **copy** = copy-editor passes. The number is how many times it has run; the word is the last result.',
           '- **owed** = reviews still needed: an audit or QA whose last result was not a pass, or that never ran, and a copy edit that never ran.',
           '- Pages marked *live (pre-pipeline)* were built with their own answer checks and hand screenshot review, and have had no independent agent review unless a number shows below.', '',
           f'**{len(rows)} built pages. {sum(1 for r in rows if r[9] != "none")} are owed at least one review. {sum(1 for r in rows if r[5] != "0")} have had an audit, {sum(1 for r in rows if r[6] != "0")} a QA pass, {sum(1 for r in rows if r[7])} a copy edit.**', '',
           '| Page | Title | Published | Builds | Fix passes | Audits | QA | Copy edits | State | Owed |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |']
    for r in pipe + old: out.append('| ' + ' | '.join(str(x) for x in r) + ' |')
    text = '\n'.join(out) + '\n'
    if write: WORK.mkdir(exist_ok=True); (WORK / 'REVIEWS.md').write_text(text)
    return text


def log(code, agent, status, note=''):
    (WORK / code).mkdir(parents=True, exist_ok=True)
    with open(WORK / code / 'status.md', 'a') as f:
        f.write(f'{datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")} | {agent} | {status} | {note}\n')
    print(f'{code}: {agent} {status}')
    ledger()


def defer(code, note=''):
    WORK.mkdir(exist_ok=True)
    parts = []
    for name in ('audit.md', 'qa.md'):
        f = WORK / code / name
        if f.exists():
            v = [l for l in f.read_text().splitlines() if l.startswith('## Verdict') or l.startswith('**Verdict') or l.startswith('- **Verdict')]
            parts.append(f'{name}: {v[0].strip() if v else "see file"}')
    with open(WORK / 'FIXLOG.md', 'a') as f:
        f.write(f'- {datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")} **{code}** deferred. {note} ({"; ".join(parts)}). Details: work/{code}/audit.md, work/{code}/qa.md\n')
    log(code, 'conductor', 'DEFERRED', note)


def handoff(codes):
    nodes = {}; fams = json.loads((HERE / 'src/catalog/families.json').read_text())
    for f in (HERE / 'src/catalog').rglob('*.json'):
        if f.name in ('families.json', 'realms.json'): continue
        for n in json.loads(f.read_text())['nodes']: nodes[n['code']] = n
    fam = lambda c: int(c.split('.')[0]) // 100
    famcode = lambda c: str(fam(c) * 100).zfill(3)
    page = lambda c: next(iter((HERE / 'src/pages').glob(f'*/{c}.js')), None)
    rows = priority(); by = {r['code']: r for r in rows}
    if not codes: codes = [r['code'] for r in rows if not (WORK / r['code'] / 'status.md').exists()][:3]
    codes = codes[:3]
    tmpl = (HERE / 'tools/handoff-template.md').read_text(); block = (HERE / 'tools/handoff-page-block.md').read_text()
    table = ['| # | Page | Family and kit | Next step | Unlocks |', '| --- | --- | --- | --- | --- |']; pages = []
    for i, c in enumerate(codes, 1):
        n = nodes[c]; f = fams[fam(c)]; kit = f.get('kit'); r = by.get(c, {})
        kit_line = f'`src/kits/{kit}.js` exists (check `grep -n "^  [a-zA-Z]*(" src/kits/{kit}.js` for its pieces)' if kit else '**NO KIT yet**: after research, the builder will ask for the theme-designer'
        built = lambda x: page(x) or n.get('page') and nodes.get(x, {}).get('page')
        builds = '; '.join(f'`{b}` {nodes[b]["title"]} ' + (f'(page: `{page(b).relative_to(HERE)}`)' if page(b) else '(not built: use its catalog blurb)') for b in n.get('buildsOn', [])) or 'nothing'
        near = '; '.join(f'`{b}` {nodes[b]["title"]}' for b in n.get('nearby', [])) or 'none'
        same = sorted((p for p in (HERE / 'src/pages' / famcode(c)).glob('*.js')), key=lambda p: p.stem) if (HERE / 'src/pages' / famcode(c)).exists() else []
        copy_from = f'`{same[-1].relative_to(HERE)}` and its `.check.py`' if same else '`src/pages/000/007.js` (a recent theme tour) and its `.check.py`; this family has no pages yet'
        route_txt = route(c)
        first = {'RUN: page-researcher': 'research', 'RUN: page-builder': 'build'}.get(route_txt, route_txt)
        prompt = f'Research node {c} ({n["title"]}), the next item in the priority list. Project root is /home/user. Use tools/fetch.py to open sources (WebFetch does not work here). Follow your instructions, write work/{c}/research.md, log your status with tools/pipeline.py, and reply in the format given.'
        if route_txt != 'RUN: page-researcher': prompt = f'Not a fresh item. Run `python tools/pipeline.py route {c}` and follow it. ' + route_txt
        pages.append(block.replace('{{code}}', c).replace('{{title}}', n['title']).replace('{{real}}', n['real']).replace('{{unlocks}}', (r.get('unlocks') or 'see `tests.py priority`')).replace('{{blurb}}', n['blurb']).replace('{{family}}', str(fam(c))).replace('{{family_name}}', f['name']).replace('{{setting}}', f['theme']).replace('{{kit_line}}', kit_line).replace('{{shard}}', f'src/catalog/{famcode(c)}.json').replace('{{folder}}', f'src/pages/{famcode(c)}/').replace('{{builds}}', builds).replace('{{nearby}}', near).replace('{{topics}}', '; '.join(n.get('topics', [])) or 'none listed').replace('{{copy_from}}', copy_from).replace('{{state}}', route_txt).replace('{{first_step}}', 'page-researcher, then page-builder' if first == 'research' else first).replace('{{prompt}}', prompt))
        table.append(f'| {i} | `{c}` {n["title"]} | {fam(c)} {f["name"]}; kit: {kit or "NONE"} | {first} | {(r.get("unlocks") or "")[:60]} |')
    carry = []
    for d in sorted(WORK.iterdir()) if WORK.exists() else []:
        if (d / 'status.md').exists() and d.name not in codes:
            carry.append(f'- `{d.name}` {nodes[d.name]["title"] if d.name in nodes else ""}: {route(d.name)}')
    led = ledger(False).splitlines(); summ = next((l for l in led if l.startswith('**')), '')
    carry.append(f'- Review ledger: {summ.strip("*")} Full table: `python tools/pipeline.py reviews`.')
    if (WORK / 'FIXLOG.md').exists(): carry.append('- Fix log (`work/FIXLOG.md`): ' + str(len((WORK / 'FIXLOG.md').read_text().splitlines())) + ' deferred item(s). Read it only if I ask.')
    spell = 'harbor, metre, litre (what most existing pages use; the new catalog entries use American spellings, so check the page you are copying). Settle with me if unsure.'
    out = tmpl.replace('{{DATE}}', datetime.date.today().isoformat()).replace('{{SPELLING}}', spell).replace('{{TABLE}}', '\n'.join(table)).replace('{{CARRY}}', '\n'.join(carry)).replace('{{PAGES}}', '\n'.join(pages))
    WORK.mkdir(exist_ok=True); (WORK / 'NEXT-BATCH.md').write_text(out)
    print(f'wrote work/NEXT-BATCH.md for {", ".join(codes)} ({len(out.splitlines())} lines)')


def priority():
    env = dict(os.environ); env.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
    r = subprocess.run([sys.executable, str(HERE / 'tests.py'), 'priority'], capture_output=True, text=True, env=env)
    rows = []
    for ln in r.stdout.splitlines():
        p = [x.strip() for x in ln.split(' | ')]
        if len(p) == 6 and p[0].isdigit(): rows.append(dict(rank=int(p[0]), code=p[1], kit=p[2], title=p[3], unlocks=p[5]))
    if not rows: sys.exit(r.stdout + r.stderr)
    return rows


def main(a):
    cmd = a[0] if a else 'status'
    if cmd == 'log' and len(a) >= 4: log(a[1], a[2], a[3], ' '.join(a[4:])); return
    if cmd == 'reviews': print(ledger()); return
    if cmd == 'handoff': handoff(a[1:]); return
    if cmd == 'defer' and len(a) >= 2: defer(a[1], ' '.join(a[2:])); return
    if cmd == 'route' and len(a) == 2: print(route(a[1])); return
    if cmd == 'status':
        items = sorted(d.name for d in WORK.iterdir() if (d / 'status.md').exists()) if WORK.exists() else []
        for c in items: print(f'{c:6} {state(c)["last"]:14} {route(c)}')
        if not items: print('nothing in flight')
        return
    if cmd == 'next':
        n = int(a[1]) if len(a) > 1 else 3
        rows = [r for r in priority() if not (WORK / r['code'] / 'status.md').exists()]
        for r in rows[:n]:
            print(f'{r["code"]} | kit: {r["kit"]} | {r["title"]} | unlocks {r["unlocks"][:70]}')
        return
    sys.exit(__doc__)


if __name__ == '__main__':
    main(sys.argv[1:])
