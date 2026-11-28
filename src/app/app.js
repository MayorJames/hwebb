{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const now = () => performance.now();
const NS = 'http://www.w3.org/2000/svg';

/* ---------- catalog ----------
   CLASSES, NODES, BUILT and PAGE_KITS come from the generated src-nodes block (build.py, from src/catalog).
   A code like 302 is a trunk node; 302.1, 302.14 ... are its branches (shown when you open the trunk). */
const FAM = CLASSES.map((r, i) => ({i, code: r[0], name: r[1], hue: r[2], theme: r[3], short: r[4] || r[1], kit: r[5], tiny: r[6] || r[4] || r[1], realm: r[7] || 0, col: `hsl(${r[2]},68%,62%)`, nodes: []}));
/* realms: the broad areas above the families (Mathematics, Life and health, The past ...) */
const REALM = REALMS.map((r, i) => ({i, code: '', name: r[0], hue: r[1], short: r[2], tiny: r[3], col: `hsl(${r[1]},68%,62%)`, fams: [], nodes: []}));
FAM.forEach(f => REALM[f.realm].fams.push(f));
const famOf = code => Math.floor(+code.split('.')[0] / 100);          /* 302 -> family 3, 1201 -> family 12 */
const N = NODES.map(([code, title, real, blurb, builds, near]) => ({code, title, real, blurb, builds, near, fam: famOf(code), built: !!BUILT[code], trunk: !code.includes('.')}));
const byCode = Object.fromEntries(N.map(n => [n.code, n]));
const LEADS = new Map(N.map(n => [n.code, []]));
N.forEach(n => n.builds.forEach(c => LEADS.get(c).push(n)));
const parentOf = code => code.split('.').slice(0, -1).join('.');
const BRANCHES = new Map();
N.forEach(n => { n.col = FAM[n.fam].col; if (n.trunk) FAM[n.fam].nodes.push(n); else { const p = parentOf(n.code); if (!BRANCHES.has(p)) BRANCHES.set(p, []); BRANCHES.get(p).push(n); } });
FAM.forEach(f => { f.built = f.nodes.filter(n => n.built).length; });
REALM.forEach(r => { r.nodes = r.fams.flatMap(f => f.nodes); r.built = r.nodes.filter(n => n.built).length; });
/* depth = the longest chain of builds-on links under a node (computed in topological order, no recursion) */
{
  const left = new Map(N.map(n => [n, n.builds.length])), Q = N.filter(n => !n.builds.length);
  N.forEach(n => { n.dep = 0; });
  for (let i = 0; i < Q.length; i++) LEADS.get(Q[i].code).forEach(v => { v.dep = Math.max(v.dep, Q[i].dep + 1); left.set(v, left.get(v) - 1); if (!left.get(v)) Q.push(v); });
}
const MAXD = N.reduce((m, n) => Math.max(m, n.dep), 1);
$('builtCount').textContent = N.filter(n => n.built).length;
document.querySelector('.tb .sheet').firstChild.textContent = N.length + ' nodes';

/* ---------- page assembly: each page is stitched from inert source blocks and shown in an iframe ----------
   In the one-file build every source is an inline block. In the split build (python build.py --split) the
   blocks are absent and each loads on demand from src/..., which calls LW_SRC(id, text). */
const SRCS = {}, loading = {};
window.LW_SRC = (id, text) => { SRCS[id] = text; };
const srcPath = id => { const m = id.match(/^src-page-((\d{3,4})(?:\..*)?)$/); return m ? `src/pages/${String(famOf(m[2]) * 100).padStart(3, '0')}/${m[1]}.js` : `src/${id}.js`; };
function getSrc(id) {
  const el = document.getElementById(id);
  if (el) return Promise.resolve(el.tagName === 'TEMPLATE' ? el.innerHTML : el.textContent);
  if (id in SRCS) return Promise.resolve(SRCS[id]);
  return loading[id] || (loading[id] = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = srcPath(id);
    s.onload = () => id in SRCS ? res(SRCS[id]) : rej(new Error('no source in ' + s.src));
    s.onerror = () => { delete loading[id]; rej(new Error('could not load ' + s.src)); };
    document.head.appendChild(s);
  }));
}
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Architects+Daughter&family=Atkinson+Hyperlegible:wght@400;700&display=swap" rel="stylesheet">';
const SC = '<scr' + 'ipt>', SE = '</scr' + 'ipt>';
const jsData = v => JSON.stringify(v).replace(/</g, '\\u003c');
/* a page gets only its own corner of the catalog: itself, what it builds on, what builds on it and what sits nearby */
function slice(code) {
  const me = byCode[code], keep = new Set([code, ...me.builds, ...me.near, ...LEADS.get(code).map(n => n.code)]);
  return NODES.filter(r => keep.has(r[0]));
}
async function buildDoc(code) {
  const v = BUILT[code], css = await getSrc('src-css');
  const head = t => `<!DOCTYPE html><html lang="en" data-sheet="blue"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${t}</title>${FONTS}<style>${css}</style></head><body>`;
  if (v === 'page') {
    const n = byCode[code], kits = PAGE_KITS[code] || [FAM[n.fam].kit || 'src-harbor'], rows = slice(code);
    const cat = `const CLASSES = ${jsData(CLASSES)};\nconst NODES = ${jsData(rows)};\nconst BUILT = ${jsData(Object.fromEntries(rows.filter(r => BUILT[r[0]]).map(r => [r[0], BUILT[r[0]]])))};\nconst THEME_TOPICS = ${jsData(THEME_TOPICS[code] ? {[code]: THEME_TOPICS[code]} : {})};`;
    const parts = await Promise.all([getSrc('src-engine'), ...kits.map(getSrc), getSrc('src-page-' + code)]);
    return head(`${code} ${esc(n.title)} · Learning Web`) + [cat, ...parts].map(s => SC + s + SE).join('') + '</body></html>';
  }
  const ch = v.split('#')[1], [body, js] = await Promise.all([getSrc('src-calc-body'), getSrc('src-calcjs')]);
  return head('Calculus by Scrolling') + body + SC + js + SE
    + SC + `addEventListener('load', () => { const e = document.getElementById('${ch}'); if (e) scrollTo(0, e.offsetTop); });` + SE + '</body></html>';
}
window.addEventListener('message', e => { const c = e.data && e.data.lwOpen; if (c && byCode[c]) openNode(byCode[c]); });

/* ---------- the web ----------
   Whole web: an orb web. Ten arms, one per family, clockwise by code from the top. A node sits on its family's
   arm, as far out as the longest chain of ideas under it, so the first ideas are at the center and every
   builds-on link points outward. Built pages are bright dew; planned ones are faint.
   One family: its nodes unfold into a branch diagram you read top to bottom, each idea below the ones it builds
   on. Small colored dots on a node are ideas it needs from other families.
   One node: its branches light up and run; its dots name the other families' nodes and jump to them.
   A route (path A B): the steps, in order, as one line.
   Esc, the back button, or a tap on empty map steps back one level. */
const svg = $('map'), vp = $('vp'), gWeb = $('web'), gHubs = $('hubs'), gE = $('edges'), gN = $('nodes'), spark = $('spark');
const tip = $('tip'), tipt = $('tipt'), tipb = $('tipb');
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const POC = ['003', '103', '204', '309', '801', '806', '807', '905'];
const R = 400, R0 = .1 * R;                                   /* web radius in world units; depth 0 sits at R0 */
/* scope: -1 is the whole web (one arm per realm); a realm number shows that realm (one arm per family) */
let realm = -1, SMAX = MAXD, RING = 5 * Math.max(1, Math.round(MAXD / 30));   /* a capture ring every RING steps */
const arms = () => realm < 0 ? REALM : REALM[realm].fams;
const armOf = n => realm < 0 ? FAM[n.fam].realm : REALM[realm].fams.indexOf(FAM[n.fam]);
const inScope = n => realm < 0 || FAM[n.fam].realm === realm;
const radius = d => R0 + (R - R0) * d / SMAX;
const armAngle = i => -Math.PI / 2 + i * Math.PI * 2 / arms().length;
function setScope(r) {
  realm = r; SMAX = r < 0 ? MAXD : Math.max(1, ...REALM[r].nodes.map(n => n.dep)); RING = 5 * Math.max(1, Math.round(SMAX / 30));
  layoutWeb(); drawWeb();
}
let W = innerWidth, H = innerHeight;
const phone = () => W <= 700;
/* on phones the map sits under the search box; the node card may cover part of it, but the layout never moves for it */
const area = () => phone() ? {x0: 10, x1: W - 10, y0: Math.min(H * .5, document.querySelector('.con').getBoundingClientRect().bottom + 12), y1: H - 104}
                           : {x0: 340, x1: W - 70, y0: 24, y1: H - 50};

/* where every trunk node sits on the web; nodes that share an arm and a ring spread sideways (then outward) */
function layoutWeb() {
  const cells = new Map(), k = homeView().k;
  N.forEach(n => { if (!n.trunk || !inScope(n)) return; const key = armOf(n) + ':' + n.dep; if (!cells.has(key)) cells.set(key, []); cells.get(key).push(n); });
  cells.forEach(list => {
    list.sort((a, b) => a.code < b.code ? -1 : 1);
    const r = radius(list[0].dep), a0 = armAngle(armOf(list[0])), gap = 10 / k;         /* about 10 px between dew drops */
    const cap = Math.PI / arms().length * .78, per = Math.max(1, Math.floor(2 * cap * r / gap) + 1);
    list.forEach((n, j) => {
      const row = Math.floor(j / per), inRow = Math.min(per, list.length - row * per), col = j % per;
      const ang = a0 + (inRow > 1 ? (col - (inRow - 1) / 2) * Math.min(gap / r, 2 * cap / (inRow - 1)) : 0);
      const rr = r + (row % 2 ? 1 : -1) * Math.ceil(row / 2) * gap * .7 * (row ? 1 : 0);
      n.wx = Math.cos(ang) * rr; n.wy = Math.sin(ang) * rr;
    });
  });
}

/* the scaffold: spokes, sagging capture rings, the frame thread, a ripple */
function drawWeb() {
  const A = arms().map((f, i) => armAngle(i)), sag = .06;
  const ringPath = r => A.map((a, i) => {
    const b = A[(i + 1) % A.length], x1 = Math.cos(a) * r, y1 = Math.sin(a) * r, x2 = Math.cos(b) * r, y2 = Math.sin(b) * r;
    const m = (a + (i + 1 === A.length ? b + Math.PI * 2 : b)) / 2, cr = r * Math.cos(Math.PI / A.length) * (1 - sag);
    return (i ? '' : `M${x1.toFixed(1)} ${y1.toFixed(1)}`) + `Q${(Math.cos(m) * cr).toFixed(1)} ${(Math.sin(m) * cr).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }).join('') + 'Z';
  let s = '';
  for (let d = RING; d < SMAX; d += RING) s += `<path class="ring" d="${ringPath(radius(d))}" vector-effect="non-scaling-stroke"/>`;
  s += `<path class="frame" d="${ringPath(R + 26)}" vector-effect="non-scaling-stroke"/>`;
  s += A.map((a, i) => `<line class="spoke" data-i="${i}" x1="0" y1="0" x2="${(Math.cos(a) * (R + 26)).toFixed(1)}" y2="${(Math.sin(a) * (R + 26)).toFixed(1)}" vector-effect="non-scaling-stroke"/>`).join('');
  s += `<circle class="pulse" r="${R + 26}" vector-effect="non-scaling-stroke"/>`;
  gWeb.innerHTML = s;
  /* each family: a colored band along its arm, a wide invisible hit line, and a label beyond the rim */
  gHubs.innerHTML = arms().map((f, i) => {
    const a = A[i], ds = f.nodes.map(n => n.dep), r1 = radius(ds.length ? Math.min(...ds) : 0) - 8, r2 = radius(ds.length ? Math.max(...ds) : 0) + 8;
    const c = Math.cos(a), sn = Math.sin(a), L = (x, r) => (x * r).toFixed(1);
    return `<g class="hub" data-h="${i}" role="button" aria-label="${f.code ? f.code + ' ' : ''}${esc(f.name)}: ${f.built} of ${f.nodes.length} built">`
      + `<line class="hit" x1="${L(c, R0)}" y1="${L(sn, R0)}" x2="${L(c, R + 30)}" y2="${L(sn, R + 30)}" stroke="transparent" stroke-width="34" vector-effect="non-scaling-stroke"/>`
      + `<line class="band" x1="${L(c, r1)}" y1="${L(sn, r1)}" x2="${L(c, r2)}" y2="${L(sn, r2)}" stroke="${f.col}" stroke-width="9" vector-effect="non-scaling-stroke"/>`
      + `<g class="lab"></g></g>`;
  }).join('');
  arms().forEach((f, i) => { f.g = gHubs.children[i]; f.lab = f.g.querySelector('.lab'); });
  labelFamilies();
}
function labelFamilies() {
  const ph = phone();
  arms().forEach((f, i) => {
    const tag = f.fams ? (ph ? '' : `${f.fams.length} subjects`) : f.code, a = armAngle(i), c = Math.cos(a), anchor = Math.abs(c) < .3 ? 'middle' : c > 0 ? 'start' : 'end';
    const name = ph ? f.tiny : f.short, words = name.split(' '), two = ph && words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [name];
    const fs = ph ? 11 : 15, n = two.length + (ph ? 0 : 1), y0 = Math.sin(a) < -.5 ? -(n * (fs + 2) + fs + 10) : Math.sin(a) > .5 ? 4 : -((n + 1) * (fs + 2)) / 2 + 2;
    /* a transparent pad behind the text, so the gaps between lines are tappable too */
    const lines = [tag + (ph ? ` ${f.built}/${f.nodes.length}` : ''), ...two, ...(ph ? [] : [`${f.built}/${f.nodes.length} built`])], lw = Math.max(...lines.map(t => t.length)) * fs * .62 + 18;
    const pad = `<rect x="${(anchor === 'start' ? -8 : anchor === 'end' ? 8 - lw : -lw / 2).toFixed(0)}" y="${y0 - 4}" width="${lw.toFixed(0)}" height="${lines.length * (fs + 2) + 10}" fill="transparent" pointer-events="all"/>`;
    f.lab.innerHTML = pad + `<text y="${y0 + fs}" text-anchor="${anchor}" font-size="${fs + 2}" fill="${f.col}" class="hcode">${tag}${ph ? ` <tspan fill="#a9c4e4" font-size="${fs}" font-weight="400">${f.built}/${f.nodes.length}</tspan>` : ''}</text>`
      + two.map((t, j) => `<text y="${y0 + fs + (j + 1) * (fs + 2)}" text-anchor="${anchor}" font-size="${fs}" fill="#e8f2ff">${esc(t)}</text>`).join('')
      + (ph ? '' : `<text y="${y0 + fs + (two.length + 1) * (fs + 2) - 1}" text-anchor="${anchor}" font-size="${fs - 2}" fill="#a9c4e4">${f.built}/${f.nodes.length} built</text>`);
    f.anchor = anchor;
  });
}

/* ---------- nodes: drawn only when needed (the whole web shows trunk nodes; a branch view adds its own) ---------- */
const LIVE = [];
function wrap(t, max) {
  const out = []; let line = '';
  t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; });
  if (line) out.push(line);
  return out.length > 3 ? [...out.slice(0, 2), out.slice(2).join(' ')] : out;
}
function ensure(n) {
  if (n.g) return n.g;
  const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'nd' + (n.built ? ' b' : '')); g.dataset.c = n.code;
  const r = n.built ? 17 : 14;
  g.innerHTML = `<circle class="hit" r="24" fill="transparent"/><g class="stubs"></g>`
    + (n.built ? `<circle class="dew" r="34" fill="${n.col}" opacity=".22"/>` : '')
    + `<circle class="ring" r="${r}" fill="${n.col}" fill-opacity="${n.built ? .95 : .3}" stroke="${n.built ? '#fff' : n.col}" stroke-width="${n.built ? 2.5 : 2}"${n.built ? '' : ' stroke-dasharray="3 3"'}/>`
    + `<text class="cd" y="${n.code.length > 3 ? 4 : 4.5}" text-anchor="middle" font-size="${n.code.length > 4 ? 9 : 12}" fill="${n.built ? '#0d2f54' : '#e8f2ff'}" style="stroke:none" opacity="0">${n.code}</text><text class="tl" opacity="0"></text>`;
  gN.appendChild(g);
  const from = n.trunk ? null : byCode[n.code.split('.')[0]];   /* a branch grows out of its trunk */
  Object.assign(n, {g, ring: g.querySelector('.ring'), cd: g.querySelector('.cd'), tl: g.querySelector('.tl'), dew: g.querySelector('.dew'), stubs: g.querySelector('.stubs'), at: {x: from && from.at ? from.at.x : 0, y: from && from.at ? from.at.y : 0, s: 0, o: 0, l: 0}, mv: null, place: ''});
  LIVE.push(n);
  return g;
}
function setLabel(n, place, max) {
  if (n.place === place + max) return; n.place = place + max;
  const L = wrap(n.title, max), fs = phone() ? 13 : 14;
  if (place === 'below') n.tl.innerHTML = L.map((s, i) => `<tspan x="0" y="${34 + i * (fs + 2)}">${esc(s)}</tspan>`).join('');
  else n.tl.innerHTML = `<tspan x="28" y="${L.length > 1 ? -2 : 5}">${esc(L[0])}</tspan>` + (L[1] ? `<tspan x="28" y="${14}">${esc(L.slice(1).join(' '))}</tspan>` : '');
  n.tl.setAttribute('text-anchor', place === 'below' ? 'middle' : 'start'); n.tl.setAttribute('font-size', fs); n.tl.setAttribute('fill', '#e8f2ff');
}
/* colored dots on a node: ideas it needs from other families (and, once picked, the ones it leads to) */
function setStubs(n, picked) {
  const ins = n.builds.map(c => byCode[c]).filter(m => m.fam !== n.fam), outs = picked ? LEADS.get(n.code).filter(m => m.fam !== n.fam) : [];
  const dot = (m, ang, len, lab) => {
    const x = Math.cos(ang) * len, y = Math.sin(ang) * len, x0 = Math.cos(ang) * 18, y0 = Math.sin(ang) * 18, right = Math.cos(ang) >= -.2;
    return `<g class="stub" data-go="${m.code}"><title>${m.code} ${esc(m.title)}</title><line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${m.col}" stroke-width="1.6" stroke-dasharray="2 3"/>`
      + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${picked ? 9 : 4.5}" fill="${m.col}" stroke="#0d2f54" stroke-width="1.5"/>`
      + (lab ? `<text x="${(x + (right ? 13 : -13)).toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${right ? 'start' : 'end'}" font-size="13" fill="${m.col}">${m.code}</text>` : '') + '</g>';
  };
  const fan = (list, mid, spread) => list.map((m, j) => mid + (list.length > 1 ? (j / (list.length - 1) - .5) * spread : 0));
  /* incoming dots fan out above-left, outgoing ones to the right; a long list gets a wider fan and longer stalks */
  const ai = fan(ins, -Math.PI / 2 - 1.05, Math.min(2.2, .6 * ins.length)), ao = fan(outs, -Math.PI / 2 + 1.25, Math.min(2.6, .62 * outs.length));
  const li = 46 + 6 * Math.max(0, ins.length - 3), lo = 46 + 6 * Math.max(0, outs.length - 3);
  n.stubs.innerHTML = ins.map((m, j) => dot(m, ai[j], picked ? li : 30, picked)).join('') + outs.map((m, j) => dot(m, ao[j], lo, true)).join('');
}

/* every moving thing eases from where it is toward a target; retargeting mid-flight starts from the current spot */
const EZ = {io: p => p < .5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2, back: p => { const c = 1.25; return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2; }, out: p => 1 - (1 - p) ** 3};
function cur(n, tm) {
  const m = n.mv; if (!m) return n.at;
  const p = m.dur ? clamp((tm - m.t0) / m.dur) : 1;
  if (p >= 1) { n.at = m.to; n.mv = null; return n.at; }
  const e = EZ[m.ez](p), r = {};
  for (const k in m.to) r[k] = m.from[k] + (m.to[k] - m.from[k]) * (k === 'x' || k === 'y' ? EZ.io(p) : e);
  return r;
}
function move(n, to, dur, delay = 0, ez = 'io') {
  const tm = now(), c = cur(n, tm), m = n.mv && n.mv.to;
  if (m && ['x', 'y', 's', 'o', 'l'].every(k => Math.abs(m[k] - to[k]) < .01)) return;
  if (!m && ['x', 'y', 's', 'o', 'l'].every(k => Math.abs(c[k] - to[k]) < .01)) return;
  n.at = c; n.mv = {from: c, to, t0: tm + (RM.matches ? 0 : delay), dur: RM.matches ? 0 : dur, ez}; kick();
}

/* ---------- state and layouts ---------- */
let mode = 'web', grp = null, sel = null, route = null, hoverFam = -1, homeK = .5;
let EDGES = [], groupCam = null, layout = new Map();

/* a family (number) or a trunk's branches (code): members laid out in rows, each below what it builds on */
function members(g) { return typeof g === 'number' ? FAM[g].nodes : [byCode[g], ...(BRANCHES.get(g) || [])]; }
function groupLayout(g) {
  const A = area(), ph = phone(), list = members(g), inG = new Set(list);
  const top = A.y0 + (ph ? 8 : 70), bot = A.y1 - 10, aw = A.x1 - A.x0, minCol = ph ? 116 : 138;
  const rank = new Map(); list.forEach(n => rank.set(n, 0));
  for (let pass = 0; pass < list.length; pass++) {
    let changed = false;
    list.forEach(n => { const ps = n.builds.map(c => byCode[c]).filter(m => inG.has(m)); if (!n.trunk && typeof g === 'string' && !ps.length && n !== byCode[g]) ps.push(byCode[g]);
      const r = ps.length ? 1 + Math.max(...ps.map(m => rank.get(m))) : 0; if (r !== rank.get(n)) { rank.set(n, r); changed = true; } });
    if (!changed) break;
  }
  const ranks = []; list.forEach(n => { const r = rank.get(n); (ranks[r] = ranks[r] || []).push(n); });
  const maxPer = Math.max(1, Math.floor(aw / minCol)), rows = [], xs = new Map();
  ranks.forEach(rk => {
    if (!rk) return;
    rk.sort((a, b) => { const bx = n => { const ps = n.builds.map(c => byCode[c]).filter(m => xs.has(m)); return ps.length ? ps.reduce((s, m) => s + xs.get(m), 0) / ps.length : 1e9; }; return bx(a) - bx(b) || (a.code < b.code ? -1 : 1); });
    for (let i = 0; i < rk.length; i += maxPer) { const row = rk.slice(i, i + maxPer); rows.push(row); const cw = Math.min(aw / row.length, 220); row.forEach((n, j) => xs.set(n, (A.x0 + A.x1) / 2 + (j - (row.length - 1) / 2) * cw)); }
  });
  /* a long thin chain on a phone reads better with names beside the nodes, two columns at most */
  const widest = Math.max(...rows.map(r => r.length)), side = ph && rows.length * 78 > bot - top && widest <= 2;
  /* rows must be tall enough for the longest label under a node to clear the node below */
  const chB = Math.max(9, Math.floor(Math.min(aw / widest, 220) / (ph ? 7.4 : 7.8))), lines = Math.max(1, ...list.map(n => wrap(n.title, chB).length));
  const rowMin = Math.max(ph ? 78 : 84, 36 + lines * (ph ? 15 : 16) + 24);
  const rowH = side ? clamp((bot - top) / rows.length, 50, 78) : clamp((bot - top) / rows.length, rowMin, Math.max(rowMin, ph ? 104 : 120));
  const y0 = top + Math.max(0, (bot - top) - rows.length * rowH) / 2 + rowH * (side ? .5 : .32);
  const pos = new Map(), maxCh = side ? Math.floor((aw / 2 - 44) / 7.2) : Math.max(9, Math.floor(Math.min(aw / widest, 220) / (ph ? 7.4 : 7.8)));
  rows.forEach((row, ri) => row.forEach((n, j) => pos.set(n, {sx: side ? A.x0 + 26 + j * aw / 2 : xs.get(n), sy: y0 + ri * rowH, place: side ? 'right' : 'below', max: maxCh})));
  return {pos, ext: y0 + rows.length * rowH, top};
}
function routeLayout(list) {
  const A = area(), ph = phone(), top = A.y0 + (ph ? 6 : 70), bot = A.y1 - 10, step = clamp((bot - top) / list.length, 40, 66);
  const x = ph ? A.x0 + 34 : A.x0 + (A.x1 - A.x0) * .32, y0 = top + Math.max(0, (bot - top) - list.length * step) / 2 + step / 2;
  const pos = new Map(); list.forEach((n, i) => pos.set(n, {sx: x, sy: y0 + i * step, place: 'right', max: ph ? 26 : 34}));
  return {pos, ext: y0 + list.length * step, top};
}
/* screen positions become world positions under the camera the view will end on */
function toWorld(L, cam) { L.pos.forEach(p => { p.x = (p.sx - cam.x) / cam.k; p.y = (p.sy - cam.y) / cam.k; }); return L; }
function camFor(g) {
  const A = area(), k = homeK * (phone() ? 2.2 : 1.7), list = members(g).filter(n => n.trunk);
  const cx = list.reduce((s, n) => s + n.wx, 0) / list.length, cy = list.reduce((s, n) => s + n.wy, 0) / list.length;
  return {k, x: (A.x0 + A.x1) / 2 - cx * k, y: (A.y0 + A.y1) / 2 - cy * k};
}

function update() {
  const tm0 = now(), lit = new Set();
  if (sel) { lit.add(sel); sel.builds.forEach(c => lit.add(byCode[c])); LEADS.get(sel.code).forEach(m => lit.add(m)); }
  layout = new Map(); let cam = null;
  if (mode === 'group') {
    cam = groupCam = camFor(grp); const L = groupLayout(grp), A = area(), p = sel && L.pos.get(sel);
    if (p) { const lo = Math.max(A.y0, phone() ? $('panel').getBoundingClientRect().bottom : 0) + 50, hi = A.y1 - 60, dy = p.sy < lo ? lo - p.sy : p.sy > hi ? hi - p.sy : 0; if (dy) { L.pos.forEach(q => { q.sy += dy; }); } }
    layout = toWorld(L, cam).pos;
  }
  else if (mode === 'route') { cam = homeView(); layout = toWorld(routeLayout(route), cam).pos; }
  const deep = mode !== 'web';
  svg.classList.toggle('deep', deep);
  layout.forEach((p, n) => ensure(n));
  let topY = 1e9; layout.forEach(p => { topY = Math.min(topY, p.sy); });
  LIVE.forEach(n => {
    const p = layout.get(n), on = !!p, dim = on && !!sel && !lit.has(n);
    if (on) { setLabel(n, p.place, p.max); if (mode === 'group') setStubs(n, n === sel); else if (n.stubs.firstChild) n.stubs.innerHTML = ''; }
    else if (n.stubs.firstChild) n.stubs.innerHTML = '';
    const famDim = !deep && hoverFam >= 0 && armOf(n) !== hoverFam, away = !inScope(n);
    const to = on ? {x: p.x, y: p.y, s: 1, o: dim ? .2 : 1, l: dim ? 0 : 1}
      : n.trunk ? {x: n.wx, y: n.wy, s: 0, o: away ? 0 : deep ? .1 : famDim ? .3 : n.built ? 1 : .6, l: 0} : {x: n.at.x, y: n.at.y, s: 0, o: 0, l: 0};
    const entering = on && !n.g.classList.contains('open');
    move(n, to, on ? 760 : 520, entering ? Math.min(480, (p.sy - topY) * .9) : 0, entering ? 'back' : 'io');
    n.g.classList.toggle('open', on);
    n.g.classList.toggle('col', !on && deep);
    n.g.classList.toggle('dim', dim);
    n.g.classList.toggle('sel', n === sel);
  });
  /* threads: inside a family, each builds-on link; on a route, each step */
  const want = [];
  if (mode === 'group') layout.forEach((p, n) => n.builds.forEach(c => { const m = byCode[c]; if (layout.has(m)) want.push({a: m, b: n}); }));
  if (mode === 'group' && typeof grp === 'string') layout.forEach((p, n) => { if (n !== byCode[grp] && !n.builds.some(c => layout.has(byCode[c]))) want.push({a: byCode[grp], b: n}); });
  if (mode === 'route') for (let i = 1; i < route.length; i++) want.push({a: route[i - 1], b: route[i], route: true});
  gE.innerHTML = want.map(() => '<path/>').join('');
  EDGES = want.map((e, i) => Object.assign(e, {el: gE.children[i]}));
  EDGES.forEach(e => {
    const on = sel && (e.a === sel || e.b === sel), dim = sel && !on;
    e.el.setAttribute('stroke', e.route ? '#ff9a6b' : on ? (e.b === sel ? '#ffd166' : '#8fd3ff') : e.b.col);
    e.el.setAttribute('stroke-width', e.route ? 3.5 : on ? 3 : 1.8);
    e.el.setAttribute('opacity', dim ? .12 : on || e.route ? 1 : .55);
    e.el.setAttribute('class', e.route ? 'route' : on ? 'flow' : '');
  });
  arms().forEach((f, i) => { f.g.classList.toggle('on', !deep && hoverFam === i); f.g.classList.toggle('off', !deep && hoverFam >= 0 && hoverFam !== i); });
  document.querySelectorAll('.nb').forEach(b => b.classList.toggle('sel', !!sel && b.dataset.c === sel.code));
  /* where you are */
  $('crumb').hidden = !deep && realm < 0;
  if (mode === 'group') {
    const isFam = typeof grp === 'number', f = FAM[isFam ? grp : byCode[grp].fam], list = members(grp);
    $('clr').textContent = isFam ? `‹ ${REALM[f.realm].tiny}` : `‹ ${f.code}`;
    $('crumbt').innerHTML = isFam ? `${f.code} · ${esc(f.name)}<small>${esc(f.theme)} · ${f.built} of ${f.nodes.length} built</small>` : `${grp} · ${esc(byCode[grp].title)}<small>${list.length - 1} branches</small>`;
  } else if (mode === 'web' && realm >= 0) {
    const r = REALM[realm];
    $('clr').textContent = '‹ Whole web';
    $('crumbt').innerHTML = `${esc(r.name)}<small>${r.fams.length} subjects · ${r.built} of ${r.nodes.length} built</small>`;
  } else if (mode === 'route') {
    $('clr').textContent = '‹ Whole web';
    $('crumbt').innerHTML = `Route ${route[0].code} → ${route[route.length - 1].code}<small>${route.length} steps, in order</small>`;
  }
  $('legend').innerHTML = mode === 'route' ? 'read the route top to bottom · tap a step to see it'
    : sel ? '<b style="color:#ffd166">yellow</b>: builds on · <b style="color:#8fd3ff">blue</b>: leads to · tap a colored dot to jump families'
    : mode === 'group' ? 'read top to bottom: each idea sits below what it builds on · colored dots: ideas from other families'
    : realm >= 0 ? `each arm is a subject · each ring is ${RING} steps further · bright dots are built pages · tap a subject to open it`
    : `start at the center · each arm is a realm · tap one to open its subjects · bright dots are built pages`;
  if (cam) fly(cam);
  kick();
}

/* ---------- frame loop: runs while anything moves, then sleeps ---------- */
let raf = 0, camDirty = true, lastK = 0;
function kick() { if (!raf) raf = requestAnimationFrame(tick); }
function tick() {
  raf = 0; const tm = now(), k = view.k, all = camDirty || k !== lastK; let busy = false;
  const bead = phone() ? .8 : 1;
  for (const n of LIVE) {
    if (!n.mv && !all) continue;
    const c = cur(n, tm); if (n.mv) busy = true;
    const bs = (n.built ? 4.6 / 17 : 3.2 / 14) * bead, sz = bs + (1 - bs) * c.s;
    n.g.setAttribute('transform', `translate(${c.x.toFixed(1)},${c.y.toFixed(1)}) scale(${(sz / k).toFixed(4)})`);
    n.g.setAttribute('opacity', clamp(c.o).toFixed(3));
    const l = clamp(c.l).toFixed(3); n.tl.setAttribute('opacity', l); n.cd.setAttribute('opacity', l); n.stubs.setAttribute('opacity', l);
    if (n.dew) n.dew.setAttribute('opacity', (.24 * (1 - clamp(c.s))).toFixed(3));
  }
  EDGES.forEach(e => {
    const a = cur(e.a, tm), b = cur(e.b, tm), s = 1 / k;
    if (e.route) { e.el.setAttribute('d', `M${a.x.toFixed(1)} ${(a.y + 16 * s).toFixed(1)}L${b.x.toFixed(1)} ${(b.y - 16 * s).toFixed(1)}`); return; }
    const y1 = a.y + 19 * s, y2 = b.y - 19 * s, my = (y1 + y2) / 2;
    e.el.setAttribute('d', `M${a.x.toFixed(1)} ${y1.toFixed(1)}C${a.x.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${y2.toFixed(1)}`);
  });
  if (mode === 'route' && route.length > 1 && !RM.matches) {
    const per = 700, i = Math.floor(tm / per) % (route.length - 1), f = (tm % per) / per, a = cur(route[i], tm), b = cur(route[i + 1], tm);
    spark.setAttribute('cx', (a.x + (b.x - a.x) * f).toFixed(1)); spark.setAttribute('cy', (a.y + (b.y - a.y) * f).toFixed(1)); spark.setAttribute('r', (6 / k).toFixed(2)); spark.setAttribute('opacity', 1);
    if (over.hidden && !document.hidden) busy = true;
  } else spark.setAttribute('opacity', 0);
  if (all) labelPlace();
  camDirty = false; lastK = k;
  if (busy) kick();
}
/* family labels and the center mark keep their size on screen */
function labelPlace() {
  const k = view.k;
  arms().forEach((f, i) => { const a = armAngle(i), r = R + 26 + 12 / k; f.lab.setAttribute('transform', `translate(${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}) scale(${(1 / k).toFixed(4)})`); });
}

/* ---------- camera ---------- */
let view = {x: 0, y: 0, k: 1};
function apply() { vp.setAttribute('transform', `translate(${view.x.toFixed(1)},${view.y.toFixed(1)}) scale(${view.k.toFixed(4)})`); camDirty = true; kick(); }
function homeView() {
  const A = area(), ph = phone(), mx = ph ? 52 : 150, my = ph ? 44 : 64;
  const k = Math.min((A.x1 - A.x0 - 2 * mx) / (2 * R + 52), (A.y1 - A.y0 - 2 * my) / (2 * R + 52));
  return {k, x: (A.x0 + A.x1) / 2, y: (A.y0 + A.y1) / 2 + (ph ? 6 : 8)};
}
let flyId = 0;
function fly(t) {
  const s = {...view}, id = ++flyId, T0 = now(), dur = RM.matches ? 0 : 780;
  const step = tm => { if (id !== flyId) return; const p = dur ? Math.min(1, (tm - T0) / dur) : 1, e = EZ.io(p); view = {x: s.x + (t.x - s.x) * e, y: s.y + (t.y - s.y) * e, k: s.k * Math.pow(t.k / s.k, e)}; apply(); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function zoomAt(f, px = W / 2, py = H / 2) { const k = clamp(view.k * f, homeK * .5, homeK * 8); view = {k, x: px - (px - view.x) * (k / view.k), y: py - (py - view.y) * (k / view.k)}; apply(); }
function home(animate) { const t = homeView(); homeK = t.k; if (animate) fly(t); else { view = t; apply(); } }

/* ---------- pointer: drag pans, pinch and wheel zoom, a tap picks, hovering names a dot ---------- */
const pts = new Map(); let dragMoved = false, pinch = null, down = null, lastType = 'mouse';
svg.addEventListener('pointerdown', e => {
  pts.set(e.pointerId, {x: e.clientX, y: e.clientY}); flyId++; lastType = e.pointerType; hideTip();
  if (pts.size === 1) { const t = e.target.closest && e.target.closest('.stub,.nd,.hub'); down = {x: e.clientX, y: e.clientY, go: t && t.dataset.go, node: t && t.dataset.c, hub: t && t.dataset.h}; dragMoved = false; }
  if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = {d: Math.hypot(a.x - b.x, a.y - b.y), k: view.k}; dragMoved = true; }
  svg.setPointerCapture(e.pointerId); svg.classList.add('drag');
});
svg.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) { if (e.pointerType === 'mouse') hover(e); return; }
  const p = pts.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y; pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()]; zoomAt((pinch.k * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d) / view.k, (a.x + b.x) / 2, (a.y + b.y) / 2); return; }
  if (down && !dragMoved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) dragMoved = true;
  if (dragMoved) { view.x += dx; view.y += dy; apply(); }
});
const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) svg.classList.remove('drag'); };
svg.addEventListener('pointerup', e => {
  const was = dragMoved, d = down; up(e); if (pts.size) return; down = null; if (was || !d) return;
  if (d.go) select(byCode[d.go]);
  else if (d.node) { const n = byCode[d.node]; if (n === sel) deselect(); else select(n); }
  else if (d.hub != null) openArm(+d.hub);
  else back();
});
svg.addEventListener('pointercancel', up);
svg.addEventListener('pointerleave', () => { hideTip(); if (hoverFam >= 0) { hoverFam = -1; update(); } });
svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY); }, {passive: false});
svg.addEventListener('dblclick', e => { if (lastType !== 'mouse') return; const g = e.target.closest('.nd'); if (g) openNode(byCode[g.dataset.c]); });
function hover(e) {
  const t = e.target.closest && e.target.closest('.nd,.hub');
  const hf = mode === 'web' && t ? (t.dataset.h != null ? +t.dataset.h : armOf(byCode[t.dataset.c])) : -1;
  if (hf !== hoverFam) { hoverFam = hf; update(); }
  const n = t && t.dataset.c && byCode[t.dataset.c];
  if (n && !n.g.classList.contains('open')) showTip(n, e.clientX, e.clientY); else hideTip();
}
function showTip(n, x, y) {
  tipt.textContent = `${n.code} ${n.title}${n.built ? ' · built' : ''}`;
  const w = tipt.getComputedTextLength() + 20, tx = clamp(x + 14, 8, W - w - 8), ty = clamp(y - 38, 8, H - 34);
  tipb.setAttribute('width', w.toFixed(0)); tipt.setAttribute('x', 10); tip.setAttribute('transform', `translate(${tx},${ty})`); tip.setAttribute('opacity', 1);
}
function hideTip() { tip.setAttribute('opacity', 0); }

/* ---------- levels: whole web > one family (or one trunk's branches) > one node; a route sits beside them ---------- */
const card = $('card');
/* keep the web's scope on the realm that holds a family, so back lands there */
function enterRealm(f) { const r = FAM[f].realm; if (realm !== r) setScope(r); }
function openArm(i) { if (realm < 0) toRealm(i); else openGroup(arms()[i].i); }
function toRealm(r) {
  mode = 'web'; grp = null; sel = null; route = null; hoverFam = -1; card.classList.remove('on');
  if (realm !== r) setScope(r);
  update(); syncToc(); home(true); say(`${esc(REALM[r].name)}: ${REALM[r].fams.length} subjects. Tap one, or tap empty space to go back.`);
}
function openGroup(g, keepSel) {
  enterRealm(typeof g === 'number' ? g : byCode[g].fam);
  mode = 'group'; grp = g; route = null; hoverFam = -1; if (!keepSel) { sel = null; card.classList.remove('on'); }
  update(); syncToc(true);
  if (typeof g === 'number') say(`${FAM[g].code} · ${esc(FAM[g].name)} · ${esc(FAM[g].theme)}: ${FAM[g].built} of ${FAM[g].nodes.length} built`);
}
function toWeb() { mode = 'web'; grp = null; sel = null; route = null; card.classList.remove('on'); if (realm >= 0) setScope(-1); update(); syncToc(); home(true); say('Whole web. Tap a realm, or try <button data-cmd="path 003 905">path 003 905</button>'); }
function deselect() { sel = null; card.classList.remove('on'); update(); }
function back() {
  if (mode === 'route') toWeb();
  else if (sel) deselect();
  else if (mode === 'group' && typeof grp === 'string') openGroup(byCode[grp].fam);
  else if (mode === 'group') toRealm(FAM[grp].realm);
  else if (mode === 'web' && realm >= 0) toWeb();
}
const chip = n => `<button type="button" class="chip" data-go="${n.code}"><i style="background:${n.col}"></i>${n.code} ${esc(n.title)}</button>`;
function select(n) {
  if (!n) { deselect(); return; }
  sel = n;
  if (mode === 'route' && route.includes(n)) { /* stay on the route */ }
  else { enterRealm(n.fam); mode = 'group'; route = null; grp = n.trunk ? n.fam : parentOf(n.code); }
  const builds = n.builds.map(c => byCode[c]), leads = LEADS.get(n.code), near = n.near.map(c => byCode[c]).filter(m => !builds.includes(m) && !leads.includes(m));
  const br = BRANCHES.get(n.code);
  card.innerHTML = `<button type="button" class="cx" id="cx" aria-label="Close this node">×</button><p class="lbl">${n.code} · ${esc(FAM[n.fam].name)} · ${esc(FAM[n.fam].theme)}</p><h2>${esc(n.title)}</h2><p class="rn">${esc(n.real)} · ${n.built ? 'built' : 'planned'}</p><p>${esc(n.blurb)}</p>` +
    (builds.length ? `<p class="lbl">Builds on</p><div class="chips">${builds.map(chip).join('')}</div>` : '') +
    (leads.length ? `<p class="lbl">Leads to</p><div class="chips">${leads.map(chip).join('')}</div>` : '') +
    (near.length ? `<p class="lbl">Nearby</p><div class="chips">${near.map(chip).join('')}</div>` : '') +
    `<button type="button" class="btn" data-open="${n.code}">${n.built ? 'Open page' : 'Open brief'}</button>` +
    (br ? ` <button type="button" class="btn ghost" data-branch="${n.code}">${br.length} branches</button>` : '') +
    (n.dep ? ` <button type="button" class="btn ghost" data-cmd="path 001 ${n.code}">Route here</button>` : '');
  card.classList.add('on'); update(); syncToc(true);
}

/* ---------- contents tree, kept in step with the map ---------- */
let tocFilter = null;
function renderToc(filter) {
  const toc = $('toc'); tocFilter = filter || null;
  if (filter) {
    const res = filter.slice(0, 30);
    toc.innerHTML = res.length ? `<ul>${res.map(n => `<li><button type="button" class="nb" data-c="${n.code}" style="padding-left:12px"><code>${n.code}</code>${esc(n.title)}${n.built ? '<em>built</em>' : ''}</button></li>`).join('')}</ul>` : '<p class="out" style="padding:0 12px">No match. Try a code like 407, or words like "wave".</p>';
    return;
  }
  const famRow = (f, i) => `<details data-cls="${i}"${openFam() === i ? ' open' : ''}><summary><i style="background:${f.col}"></i><b>${f.code}</b><span>${esc(f.name)}<br><small style="font-size:12px">${esc(f.theme)}</small></span><small>${f.built}/${f.nodes.length}</small></summary><ul>${f.nodes.map(n => `<li><button type="button" class="nb${sel === n ? ' sel' : ''}" data-c="${n.code}"><code>${n.code}</code>${esc(n.title)}${n.built ? '<em>built</em>' : ''}</button></li>`).join('')}</ul></details>`;
  toc.innerHTML = REALM.map(r => `<div class="rh" style="color:${r.col}">${esc(r.name)}<small>${r.built}/${r.nodes.length}</small></div>` + r.fams.map(f => famRow(f, f.i)).join('')).join('');
}
const openFam = () => mode === 'group' ? (typeof grp === 'number' ? grp : byCode[grp].fam) : -1;
function syncToc(scroll) {
  if (tocFilter) return;
  document.querySelectorAll('#toc details').forEach(d => { d.open = openFam() === +d.dataset.cls; });
  if (scroll && !phone()) { const b = sel ? document.querySelector(`#toc .nb[data-c="${sel.code}"]`) : document.querySelector('#toc details[open] summary'); if (b) b.scrollIntoView({block: 'nearest'}); }
}
const matches = q => { const t = q.toLowerCase(); return N.filter(n => n.code.startsWith(t) || n.title.toLowerCase().includes(t) || n.real.toLowerCase().includes(t) || n.blurb.toLowerCase().includes(t)); };

/* ---------- console ---------- */
const out = $('out'), q = $('q');
const say = h => { out.innerHTML = h; };
/* a route follows builds-on links forward (what to learn next); if there is none, any chain of links will do */
function shortest(a, b) {
  const bfs = nbrs => { const prev = new Map([[a, null]]), Q = [a]; for (let i = 0; i < Q.length && !prev.has(b); i++) nbrs(Q[i]).forEach(n => { if (!prev.has(n)) { prev.set(n, Q[i]); Q.push(n); } }); if (!prev.has(b)) return null; const p = []; for (let u = b; u; u = prev.get(u)) p.unshift(u); return p; };
  return bfs(u => LEADS.get(u.code)) || bfs(u => [...u.builds.map(c => byCode[c]), ...LEADS.get(u.code), ...u.near.map(c => byCode[c])]);
}
function showRoute(p) {
  if (realm >= 0) setScope(-1);
  mode = 'route'; route = p; sel = null; grp = null; hoverFam = -1; card.classList.remove('on');
  update(); syncToc();
  say(`${p.length} steps: ` + p.map(n => `<button data-cmd="go ${n.code}">${n.code}</button>`).join('→'));
}
const CMD = /^(go|open|path|class|help|built|clear)\b/i;
function run(raw) {
  const s = raw.trim(), [cmd, ...args] = s.split(/\s+/), c = (cmd || '').toLowerCase();
  if (!s) { renderToc(); say('Tap an arm of the web, or try <button data-cmd="path 003 905">path 003 905</button> or <button data-cmd="open 403">open 403</button>'); return; }
  if (c === 'help') { say('<b>go</b> 403 · <b>open</b> 403 · <b>path</b> 003 905 · <b>class</b> 8 · <b>built</b> · <b>clear</b> · or type words to search'); return; }
  if (c === 'clear') { q.value = ''; renderToc(); toWeb(); say('Cleared.'); return; }
  if ((c === 'go' || c === 'open') && byCode[args[0]]) { const n = byCode[args[0]]; select(n); if (c === 'open') openNode(n); say(`${c === 'go' ? 'Went to' : 'Opened'} ${n.code} · ${esc(n.title)}`); return; }
  if (c === 'path' && byCode[args[0]] && byCode[args[1]]) { const p = shortest(byCode[args[0]], byCode[args[1]]); if (!p) say('No route found.'); else showRoute(p); return; }
  if (c === 'class' && /^\d{1,2}$/.test(args[0] || '') && +args[0] < FAM.length) { const i = +args[0]; renderToc(); openGroup(i); const d = document.querySelector(`details[data-cls="${i}"]`); d.open = true; d.scrollIntoView({block: 'nearest'}); return; }
  if (c === 'built') { const b = N.filter(n => n.built); renderToc(b); say(`${b.length} built nodes`); return; }
  const mm = matches(s); renderToc(mm); say(mm.length ? `${mm.length} match${mm.length > 1 ? 'es' : ''}. Press Enter to go to the first.` : 'No match.');
}
q.addEventListener('input', () => { const v = q.value.trim(); if (!v || CMD.test(v)) { if (!v) run(''); return; } run(v); });
q.addEventListener('keydown', e => { if (e.key !== 'Enter') return; e.preventDefault(); const v = q.value.trim(); if (CMD.test(v)) run(v); else { const mm = matches(v); if (mm[0]) select(mm[0]); } });

/* ---------- page overlay ---------- */
const over = $('over'), obody = $('obody');
let lastFocus = null, openId = 0;
function openNode(n) {
  lastFocus = document.activeElement; if (sel !== n) select(n);
  $('ocode').textContent = n.code; $('otitle').textContent = `${n.title} (${n.real})`;
  const id = ++openId;
  if (n.built) {
    obody.innerHTML = `<iframe title="${esc(n.title)}"></iframe>`;
    buildDoc(n.code).then(html => { if (id === openId && obody.firstChild) obody.firstChild.srcdoc = html; })
      .catch(err => { if (id === openId) obody.innerHTML = `<div class="brief"><h2>This page did not load</h2><p>${esc(err.message)}</p></div>`; });
  } else {
    const row = (l, arr) => arr.length ? `<tr><td>${l}</td><td><div class="chips" style="margin:0">${arr.map(m => `<button type="button" class="chip" data-open="${m.code}"><i style="background:${m.col}"></i>${m.code} ${esc(m.title)}${m.built ? '' : ' ·'}</button>`).join('')}</div></td></tr>` : '';
    const ph = POC.indexOf(n.code), ready = n.builds.every(c => byCode[c].built);
    obody.innerHTML = `<div class="brief"><p class="tag">${n.code} · ${esc(FAM[n.fam].name)} · ${esc(FAM[n.fam].theme)}</p><h2>${esc(n.title)}</h2><p style="color:var(--quiet);margin:0 0 14px">Real name: ${esc(n.real)}</p><p style="font-size:18px">${esc(n.blurb)}</p>
    <div class="stamp">${ph >= 0 ? `Planned: proof-of-concept node ${ph + 1} of 8. ` : ''}${ready ? 'Ready to build: every node it builds on has a page.' : 'Waiting: some nodes it builds on are not built yet.'} This brief stands in until the scrolling page is built.</div>
    <table>${row('Builds on', n.builds.map(c => byCode[c]))}${row('Leads to', LEADS.get(n.code))}${row('Nearby', n.near.map(c => byCode[c]).filter(m => !n.builds.includes(m.code) && !m.builds.includes(n.code)))}
    ${THEME_TOPICS[n.code] ? `<tr><td>Inside this theme</td><td>${THEME_TOPICS[n.code].map((x, i) => `${n.code}.${i + 1} ${esc(x[0].toUpperCase() + x.slice(1))}`).join(' · ')}</td></tr>` : ''}
    <tr><td>Still to write</td><td>Remember card, hook, 4 to 8 cards, 1 to 3 sheets, a locked guess, names, breaks, 3 practice problems</td></tr></table></div>`;
  }
  over.hidden = false; requestAnimationFrame(() => { over.classList.add('on'); $('oback').focus(); });
  try { history.replaceState(null, '', '#node-' + n.code); } catch (e) {}
}
function closeNode() { openId++; over.classList.remove('on'); setTimeout(() => { over.hidden = true; obody.innerHTML = ''; kick(); }, 460); try { history.replaceState(null, '', location.pathname); } catch (e) {} if (lastFocus) lastFocus.focus(); }
$('oback').addEventListener('click', closeNode);
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!over.hidden) closeNode(); else back(); });
$('clr').addEventListener('click', () => { if (mode === 'group' && typeof grp === 'string') openGroup(byCode[grp].fam); else if (mode === 'group') toRealm(FAM[grp].realm); else toWeb(); });
document.addEventListener('click', e => { if (e.target.id === 'cx') deselect(); });
document.addEventListener('visibilitychange', kick);

/* clicks inside the panel and the overlay */
document.addEventListener('click', e => {
  const sm = e.target.closest('#toc summary');
  if (sm) { const d = sm.parentElement, i = +d.dataset.cls; e.preventDefault(); if (!d.open) { openGroup(i); d.open = true; } else d.open = false; return; }
  const t = e.target.closest('[data-c],[data-go],[data-open],[data-cmd],[data-branch]'); if (!t || t.closest('#map')) return;
  if (t.dataset.cmd) { q.value = t.dataset.cmd; run(t.dataset.cmd); }
  else if (t.dataset.open) openNode(byCode[t.dataset.open]);
  else if (t.dataset.branch) openGroup(t.dataset.branch, false);
  else { const n = byCode[t.dataset.c || t.dataset.go]; if (!over.hidden) closeNode(); select(n); if (phone()) togglePanel(false); }
});
const panel = $('panel'), mt = $('mt');
function togglePanel(open) { panel.classList.toggle('open', open); mt.setAttribute('aria-expanded', open); mt.textContent = open ? 'Hide contents' : 'Contents'; }
mt.addEventListener('click', () => togglePanel(!panel.classList.contains('open')));
$('zin').addEventListener('click', () => zoomAt(1.3));
$('zout').addEventListener('click', () => zoomAt(1 / 1.3));
$('zfit').addEventListener('click', () => { if (mode === 'web') home(true); else toWeb(); });
let lastW = W, lastH = H, lastPh = phone();
new ResizeObserver(() => {
  W = innerWidth; H = innerHeight; if (W === lastW && phone() === lastPh && Math.abs(H - lastH) < 2) return;
  lastW = W; lastH = H; const ph = phone(); if (ph !== lastPh) { lastPh = ph; labelFamilies(); LIVE.forEach(n => { n.place = ''; }); }
  const t = homeView(); homeK = t.k; layoutWeb(); if (mode === 'web') { view = t; apply(); } update();
}).observe(document.body);

/* ---------- start: the web spins itself out from the center ---------- */
home(false); layoutWeb(); drawWeb(); renderToc();
N.forEach(n => { if (n.trunk) ensure(n); });
LIVE.forEach(n => { n.at = {x: n.wx * .2, y: n.wy * .2, s: 0, o: 0, l: 0}; move(n, {x: n.wx, y: n.wy, s: 0, o: n.built ? 1 : .6, l: 0}, 900, 250 + 55 * n.dep, 'out'); });
const spokes = [...gWeb.querySelectorAll('.spoke')], rings = [...gWeb.querySelectorAll('.ring,.frame')];
if (!RM.matches) {
  spokes.forEach(l => { l.dataset.x = l.getAttribute('x2'); l.dataset.y = l.getAttribute('y2'); });
  rings.forEach(r => r.setAttribute('opacity', 0)); gHubs.setAttribute('opacity', 0);
  const T0 = now(), grow = tm => {
    const p = clamp((tm - T0) / 1300), e = EZ.out(p);
    spokes.forEach(l => { l.setAttribute('x2', (l.dataset.x * e).toFixed(1)); l.setAttribute('y2', (l.dataset.y * e).toFixed(1)); });
    rings.forEach((r, i) => r.setAttribute('opacity', clamp((p - .25 - i * .08) * 4).toFixed(2)));
    gHubs.setAttribute('opacity', clamp((p - .55) * 2.5).toFixed(2));
    if (p < 1) requestAnimationFrame(grow);
  };
  requestAnimationFrame(grow);
}
update(); say('Tap an arm of the web, or try <button data-cmd="path 003 905">path 003 905</button> or <button data-cmd="open 403">open 403</button>');
const hm = location.hash.match(/^#node-(\d{3,4}(?:\.\d+)*)$/); if (hm && byCode[hm[1]]) openNode(byCode[hm[1]]);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { camDirty = true; kick(); });
}
