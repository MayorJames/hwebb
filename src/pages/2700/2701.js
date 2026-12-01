/* ---------- 2701 What religion is for: scenes ---------- */
const S = {};

/* The setup. Every number, name and date this page shows comes from the constants just below: the scenes, readout cells,
   cards, guess texts and answers all read them. The crowd of 12 is made up, to show how a count works. */
const TOTAL = 12, BASIN = 5, SIT = 4, GO = TOTAL - BASIN - SIT;            /* climbers: stop at the basin, sit halfway, go straight in */
const PARTS = [                                                              /* Ninian Smart's seven parts, in his order, with plain names first */
  {id: 'doctrinal', plain: 'what is taught', real: 'doctrinal'},
  {id: 'mythological', plain: 'stories told', real: 'mythological'},
  {id: 'ethical', plain: 'rules for living', real: 'ethical'},
  {id: 'ritual', plain: 'what is done', real: 'ritual'},
  {id: 'experiential', plain: 'what people feel', real: 'experiential'},
  {id: 'institutional', plain: 'groups and leaders', real: 'institutional'},
  {id: 'material', plain: 'things and places', real: 'material'}
];
const SHOWN = ['ritual', 'institutional', 'material'];                       /* our own mapping onto the steps picture, not a claim from a source */
const part = id => PARTS.find(x => x.id === id);
const NP = PARTS.length, NS = SHOWN.length, NH = PARTS.filter(x => !SHOWN.includes(x.id)).length;
const LET = {}; PARTS.filter(x => SHOWN.includes(x.id)).forEach((x, i) => LET[x.id] = 'abc'[i]);
const DUR = 1912, PIKE = 1954, LANC = 1967, OFSTED = 2021, MARX_WROTE = 1843, MARX_PUB = 1844, TRANS = 1970;
const NUMW = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const nw = k => NUMW[k], Cap = t => t[0].toUpperCase() + t.slice(1);
const listOf = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const QUOTE = 'We climb to pray.';                                            /* the believer's line, everywhere it appears */
const SCH = ['They wash, sit or go in.', 'The board sets the hours.'];        /* the scholar's note: what is done, how it fits the town */
const HEADS = ['what people do', 'what they say it means', 'how it fits their town'];
const E0 = ['they climb the steps', 'some wash first', 'some sit and talk'];
const E1 = [`“${QUOTE}”`, '“We wash to get ready.”'];
const E2 = ['the board sets the hours', 'people meet on the steps'];
const MARX = 'Religion is the sigh of the oppressed creature, the heart of a heartless world, and the soul of soulless conditions. It is the opium of the people.';

const rngN = N => Array.from({length: N}, (_, i) => i);
function wrapN(t, max) { const out = []; let line = ''; String(t).split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }

/* a labelled box: optional small head, text lines, optional hatch (the unknown), optional leader to a target */
function tagBox(x, y, w, lines, o = {}) {
  const sz = o.size || 13, cap = Math.floor((w - 18) / (sz * .56));
  if (lines.some(l => l.length > cap)) lines = wrapN(lines.join(' '), cap);           /* too wide for the box: re-wrap */
  const lh = sz * 1.32, hd = o.head ? sz * 1.25 : 0, h = hd + lines.length * lh + 9, col = o.col || 'var(--ink)';
  let g = `<g${o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : ''}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="var(--sheet)" stroke="${col}" stroke-width="${o.hi ? 2 : 1.4}"/>`;
  if (o.hatch) g += `<rect x="${f1(x + 1)}" y="${f1(y + 1)}" width="${f1(w - 2)}" height="${f1(h - 2)}" rx="7" fill="url(#tshatch)" opacity=".75"/>`;
  if (o.head) g += txt(x + 9, y + sz * 1.1, o.head, {size: sz - 1, fill: o.hi ? 'var(--amt)' : 'var(--quiet)'});
  lines.forEach((t, i) => g += txt(x + 9, y + hd + 5 + sz * .95 + i * lh, t, {size: sz, fill: o.fill || 'var(--ink)'}));
  return {g: g + '</g>', h};
}
const lead = (x1, y1, x2, y2, c = 'var(--quiet)') => seg(x1, y1, x2, y2, c, 1.3, '4 3') + dot(x2, y2, c, 3);
const letter = (x, y, ch) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="9.5" fill="var(--sheet)" stroke="var(--amt)" stroke-width="1.6"/>` + txt(x, y + 4.5, ch, {anchor: 'middle', size: 13, fill: 'var(--amt)'});

/* ---- the Temple Steps picture: steps, hall, board, basin, rack, bell. Returns the drawing and the points figures and tags attach to.
   (bx, by, bw, bh) is the box it fills; o.mini is the small version used beside the seven parts. */
function picture(bx, by, bw, bh, o = {}) {
  const n = bw < 520, mini = !!o.mini;
  let sv = n ? Math.min(bh * .14, bw * .16) : Math.min(bh * .13, bw * .115);
  if (mini) sv = Math.max(sv, 34);
  const nT = n ? 5 : 6, yG = by + bh * .86, x0 = bx + bw * (n ? .36 : .34), run = bw * (n ? .34 : .34), rise = bh * (n ? .30 : .34), tw = run / nT;
  const hx = x0 + run + 3, hw = bx + bw - 12 - hx, hh = bh * .33, yT = yG - rise, hy = yT - hh, doorX = hx + hw / 2;
  const k = o.k == null ? 1 : o.k, op = o.op == null ? 1 : o.op, ob = o.obj == null ? 1 : o.obj;
  const top = i => TS.stepY(i, yG, rise, nT), mid = i => TS.stepX(i, x0, run, nT);
  const sb = Math.max(14, (.34 * sv - 4) / .72), vx = bx + 10 + sv * .1;
  let basinX, boardX, boardW, boardH;
  if (mini) { boardW = Math.max(34, bw * .13); boardH = Math.max(30, bh * .12); boardX = bx + 6; basinX = boardX + boardW + 14; }
  else { basinX = vx + .5 * sv - sb * .7; boardW = Math.max(30, hw * .26); boardH = Math.max(36, hh * .28); boardX = hx + 2 + hw * .03; }
  const basinY = yG - .72 * sb, boardY = (mini ? yG : yT) - boardH * 1.7, rackS = sv * .32, rackX = basinX + 2 * sb + 8, rackY = yG - .8 * rackS;
  const a = Math.floor(nT / 2) - 1;
  const yAt = x => {
    if (x <= x0) return yG; if (x >= x0 + run) return yT;
    const i = (x - x0) / tw, j = Math.floor(i), f = i - j, prev = j === 0 ? yG : top(j - 1);
    return lerp(prev, top(j), ease(f / .45));
  };
  let s = seg(bx + 4, yG, bx + bw - 4, yG, 'var(--quiet)', 1.2, '', .7 * op);
  s += TS.steps(x0, yG, run, rise, nT, {k, op});
  s += TS.hall(hx, hy, hw, hh, {k, op, unknown: o.unknown, label: o.labels ? 'hall' : null});
  if (ob > 0) {
    const oo = {op: op * ob};
    s += TS.board(boardX, boardY, boardW, boardH, {op: oo.op, label: o.labels && !n ? 'hours' : null, lines: o.labels && !n ? ['morning', 'evening'] : null});
    s += TS.basin(basinX, basinY, sb, {op: oo.op, t: o.t, label: o.labels ? 'basin' : null});
    if (!mini) s += TS.shoerack(rackX, rackY, rackS, {op: oo.op});
    if (!mini && !n) s += TS.bell(x0 + run - tw + 4 + 17, yT - 1.2 * (sv * .45), sv * .45, {op: oo.op, ph: o.bell});
  }
  if (o.arrow) {                                                               /* the climb, as a dashed line up the steps */
    const pts = [[x0 - 8, yG - 6], ...rngN(nT).map(i => [mid(i), top(i) - 8])];
    const d = pts.map((p, i) => (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1])).join(''), e = pts[pts.length - 1];
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.2" stroke-dasharray="6 4" opacity="${(o.arrow * op).toFixed(2)}"/>` + `<path d="M${f1(e[0] - 7)} ${f1(e[1] + 2)}L${f1(e[0] + 3)} ${f1(e[1])}L${f1(e[0] - 3)} ${f1(e[1] - 7)}" fill="none" stroke="var(--amt)" stroke-width="2.2" opacity="${(o.arrow * op).toFixed(2)}"/>`;
  }
  return {s, n, sv, nT, yG, yT, x0, run, rise, tw, hx, hw, hy, hh, doorX, top, mid, yAt, a, vx, sb, basinX, basinY, boardX, boardY, boardW, boardH, rackX};
}

/* figures on the steps. kind 'scene': the visitor at the basin, two sitting halfway, one walking in (t = how far along, 0..1; null = at the top).
   kind 'pair': the believer at the top and the scholar sitting halfway with a notebook. fo is their opacity. */
function figures(P, kind, t, fo = 1) {
  const {sv, yG, yT, x0, mid, top, a} = P; let s = '';
  if (kind === 'pair') {
    s += TS.visitor(mid(P.nT - 1), yT, sv, 'stand', {op: fo});
    const sx = mid(a), sy = top(a);
    s += TS.visitor(sx, sy, sv, 'sit', {op: fo});
    s += `<rect x="${f1(sx + sv * .13)}" y="${f1(sy - sv * .34)}" width="${f1(sv * .2)}" height="${f1(sv * .17)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.2" opacity="${fo.toFixed(2)}"/>`;
    return s;
  }
  s += TS.visitor(P.vx, yG, sv, 'basin', {op: fo});
  s += TS.visitor(mid(a), top(a), sv, 'sit', {op: fo}) + TS.visitor(mid(a + 1), top(a + 1), sv, 'sit', {face: -1, op: fo});
  const xs = x0 - sv * .2, xe = P.doorX, tt = t == null ? (mid(P.nT - 1) - xs) / (xe - xs) : t, xw = lerp(xs, xe, tt), moving = t != null && tt > 0 && tt < 1;
  s += TS.visitor(xw, P.yAt(xw), sv, moving ? 'walk' : 'stand', {ph: tt * (xe - xs) / (sv * .45), op: fo * (t == null ? 1 : 1 - clamp((tt - .9) / .1))});
  return s;
}

S.steps = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14, small = H < 300; let s = TS.HATCH, read = '', label = '';
  const note = (t, c) => txt(W / 2, H * .975, t, {anchor: 'middle', size: n ? 11 : 13, fill: c || 'var(--quiet)'});
  const g = G['2701-who'];
  if (step === 'hook') {
    const k = clamp(p / .3), ob = clamp((p - .15) / .2), fo = clamp((p - .25) / .2), t = ease(clamp((p - .35) / .5));
    const P = picture(0, 0, W, H, {k, obj: ob, labels: true, t: p * 3, bell: p > .85 ? (p - .85) / .15 * 2 : 0});
    s += P.s;
    if (fo > 0) s += figures(P, 'scene', t, fo);
    s += note(n ? 'a made-up place, not any one faith' : 'a made-up place: it belongs to no one faith');
    read = cell('At the foot', 'basin') + cell('Halfway', 'sit') + cell('At the top', 'hall') + cell('Asked', 'why?', true);
    label = 'A flight of stone steps climbs to a hall with its door open. At the foot a visitor washes at a basin with a tap; two people sit halfway and talk; one walks up and goes in. A board by the door shows the hours. The place is made up and belongs to no one faith.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', P = picture(0, 0, W, H, {labels: false});
    s += P.s + figures(P, 'pair', null);
    const bw = n ? W * .58 : W * .46, tsz = small ? 11 : n ? 12 : 14;
    const believer = rev ? tagBox(W - bw - 8, H * (small ? .03 : .05), bw, [`“${QUOTE}”`], {head: 'the believer says', size: tsz, hi: true})
      : tagBox(W - bw - 8, H * (small ? .03 : .05), bw, ['?'], {head: 'the believer says', size: tsz, hatch: true});
    const scholar = rev ? tagBox(8, H * (small ? .27 : .25), bw, SCH, {head: 'the scholar writes', size: tsz})
      : tagBox(8, H * (small ? .27 : .25), bw, ['?'], {head: 'the scholar writes', size: tsz, hatch: true});
    s += believer.g + scholar.g;
    const hb = [P.mid(P.nT - 1), P.yT - P.sv * .98], hs = [P.mid(P.a) + P.sv * .05, P.top(P.a) - P.sv * .9];
    s += lead(W - bw / 2 - 8 + bw * .25, H * (small ? .03 : .05) + believer.h, hb[0] - 2, hb[1]) + lead(8 + bw * .8, H * (small ? .27 : .25) + scholar.h, hs[0], hs[1]);
    const wrong = rev && g && g !== 'both';
    if (wrong) s += note(g === 'neither' ? 'You said neither: the climb can still be described.' : 'You said only the believer: a scholar can describe it too.', 'var(--no)');
    else s += note(rev ? 'the same climb, two accounts' : 'a made-up place, not any one faith');
    read = rev ? cell('Believer', 'why') + cell('Scholar', 'what') + cell('True?', 'open') + cell('Who can say', 'both', true)
      : cell('Believer', 'says: ?') + cell('Scholar', 'writes: ?') + cell('Who can?', '?', true) + cell('Yours', 'a pick');
    label = rev ? `The believer on the top step says: “${QUOTE}” The scholar sitting halfway with a notebook writes: ${SCH.join(' ')} Both describe the same climb, about different things.`
      : 'A believer stands on the top step and a scholar sits halfway with a notebook. What each would say is hatched as unknown.';
  } else if (step === 'breaks') {
    const P = picture(0, 0, W, H, {labels: false, unknown: true});
    s += P.s + figures(P, 'scene', null);
    const bw = n ? W * .58 : W * .44, tsz = small ? 11 : n ? 12 : 14, y1 = H * (small ? .03 : .05);
    const see = tagBox(8, y1, bw, ['the climb, the basin,', 'the people'], {head: 'you can see', size: tsz});
    const not = tagBox(n ? 8 : W - bw - 8, n ? y1 + see.h + 6 : y1, bw, ['what the climbers hold', 'as true'], {head: 'you cannot see', size: tsz, hatch: true, hi: true});
    s += see.g + not.g + lead(n ? 8 + bw : W - bw * .5 - 8, n ? y1 + see.h + 6 + not.h / 2 : y1 + not.h, P.doorX, P.hy + P.hh * .6, 'var(--amt)');
    s += txt(W / 2, H * .975, n ? 'one answer to “what is it for”? left open' : 'does “what is it for” have one answer? left open', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Can see', 'climb') + cell('Not seen', 'beliefs') + cell('True?', 'open') + cell('One answer?', 'open', true);
    label = 'The steps again. You can see the climb, the basin and the people. The inside of the hall is hatched: what the climbers hold as true cannot be seen from the steps. Whether “what it is for” has one answer is left open.';
  }
  return {svg: s, read, label};
};

/* ---- the visitor's notebook: placed in the upper part of the sheet. Geometry mirrors TS.notebook so text can sit on its ruled rows. */
function book(W, H, o = {}) {
  const n = W < 520, x = 6, y = 6, w = W - 12, h = H * (n ? .72 : .74);
  const cols = TS.notebookCols(x, w), cw = cols[0].x1 - cols[0].x0;
  const sz = Math.max(9, Math.min(13, cw / 10.5)), hh = Math.max(h * .2, sz * 2.6 + 6), sp = Math.max(5, h * .075);
  const rows = Math.max(0, Math.floor((h * .96 - hh) / sp)), ts = n ? 10 : 13, nc = Math.max(8, Math.floor((cw - 12) / (ts * .56)));
  const rowY = i => y + hh + sp * (i + 1) - 3;
  return {n, x, y, w, h, cols, cw, hh, sp, rows, ts, nc, rowY, svg: TS.notebook(x, y, w, h, {heads: HEADS, hi: o.hi, k: o.k, op: o.op})};
}
/* text lines on the ruled rows of column c, showing the first `shown` lines (wrapped); returns {s, used} */
function rowsText(B, c, items, shown, col) {
  let s = '', r = 0, seen = 0;
  items.forEach(t => wrapN(t, B.nc).forEach(ln => {
    if (r < B.rows && seen < shown) s += txt(B.cols[c].x0 + 7, B.rowY(r), ln, {size: B.ts, fill: col || 'var(--ink)'});
    r++; seen++;
  }));
  return {s, used: r};
}
const nLines = (B, items) => items.reduce((a, t) => a + wrapN(t, B.nc).length, 0);
const under = (x1, x2, y, t, col, sz) => seg(x1, y, x2, y, col, 1.8) + seg(x1, y - 6, x1, y, col, 1.8) + seg(x2, y - 6, x2, y, col, 1.8) + txt((x1 + x2) / 2, y + 18, t, {anchor: 'middle', size: sz, fill: col});

S.notes = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 11 : 13; let s = TS.HATCH, read = '', label = '';
  if (step === 'mark') {
    const B = book(W, H, {hi: p < .35 ? 0 : p < .65 ? 1 : p < .95 ? 2 : null}); s += B.svg;
    const k = clamp(p / .85), items = [E0, E1, E2], seen = items.map((it, c) => Math.ceil(clamp((k - c * .3) / .35) * nLines(B, it)));
    items.forEach((it, c) => s += rowsText(B, c, it, seen[c]).s);
    s += txt(W / 2, H * .975, 'a visitor’s notes (made up)', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Line 1', 'done') + cell('Line 2', 'meant') + cell('Line 3', 'fits') + cell('Questions', nw(3), true);
    label = `A visitor's notebook with three columns: ${HEADS.join('; ')}. Each column holds notes about the same climb: ${E0.join(', ')}; ${E1.join(', ')}; ${E2.join(', ')}.`;
  } else if (step === 'insider') {
    const B = book(W, H, {hi: 1}); s += B.svg;
    [E0, E1, E2].forEach((it, c) => s += rowsText(B, c, it, 99, c === 1 ? 'var(--amt)' : 'var(--ink)').s);
    const yb = B.y + B.h + 14, k = clamp(p / .7), c0 = B.cols;
    if (k > .1) s += under(c0[1].x0 + 4, c0[1].x1 - 4, yb, 'from inside', 'var(--amt)', sz);
    if (k > .45) s += under(c0[0].x0 + 4, c0[0].x1 - 4, yb, 'from outside', 'var(--ink)', sz) + under(c0[2].x0 + 4, c0[2].x1 - 4, yb, 'from outside', 'var(--ink)', sz);
    s += txt(W / 2, H * .975, n ? 'one climb, two kinds of account' : 'one climb, two kinds of account: inside and outside', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Middle line', 'inside') + cell('Other lines', 'outside') + cell('Accounts', nw(2)) + cell('Climbs', nw(1), true);
    label = `The same notebook. The middle column, ${HEADS[1]}, holds the climbers' own words and is marked as an account from inside. The first and third columns hold what a scholar sees and works out, marked as accounts from outside. Two accounts of one climb.`;
  } else if (step === 'tally') {
    const B = book(W, H, {hi: 0}); s += B.svg;
    const groups = [[n ? 'basin' : 'at the basin', BASIN], [n ? 'sit' : 'sit halfway', SIT], [n ? 'in' : 'go straight in', GO]];
    const kk = clamp(p / .8), m = Math.round(kk * TOTAL), gap = n ? 6 : 9, x0 = B.cols[0].x0 + 12;
    let idx = 0; const now = [];
    groups.forEach(([lab, c], gi) => {
      const yl = B.rowY(gi * 2), yt0 = yl + 5, yt1 = B.rowY(gi * 2 + 1) - 2; let cnt = 0;
      s += txt(B.cols[0].x0 + 7, yl, lab, {size: B.ts, fill: 'var(--ink)'});
      for (let j = 0; j < c; j++, idx++) {
        if (idx >= m) continue; cnt++;
        if (j < 4) s += `<line class="tally" x1="${f1(x0 + j * gap)}" y1="${f1(yt0)}" x2="${f1(x0 + j * gap)}" y2="${f1(yt1)}" stroke="var(--amt)" stroke-width="2.4" stroke-linecap="round"/>`;
        else s += `<line class="tally" x1="${f1(x0 - 4)}" y1="${f1(yt1 - 2)}" x2="${f1(x0 + 3 * gap + 4)}" y2="${f1(yt0 + 2)}" stroke="var(--amt)" stroke-width="2.4" stroke-linecap="round"/>`;
      }
      now.push(cnt);
    });
    const c1 = B.cols[1];
    s += `<rect x="${f1(c1.x0 + 2)}" y="${f1(B.y + B.hh + 2)}" width="${f1(B.cw - 4)}" height="${f1(B.h - B.hh - 4)}" fill="url(#tshatch)" opacity=".8"/>`;
    const lines = n ? ['a count', 'can’t show', 'this'] : ['a count can’t', 'show this'];
    lines.forEach((t, i) => s += txt(c1.x0 + B.cw / 2, B.y + B.hh + B.h * .3 + i * (B.ts * 1.4), t, {anchor: 'middle', size: B.ts + 1, fill: 'var(--ink)'}));
    s += txt(W / 2, H * .975, n ? `made up: ${TOTAL} climbers` : `a made-up crowd of ${TOTAL}, to show the idea`, {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Climbers', now[0] + now[1] + now[2]) + cell('At basin', now[0]) + cell('Sit', now[1]) + cell('Straight in', now[2], true);
    label = `The notebook's first column holds a tally of a made-up crowd of ${TOTAL} climbers: ${BASIN} stop at the basin, ${SIT} sit halfway and ${GO} go straight in. The middle column, what they say it means, is hatched: a count cannot show it.`;
  } else if (step === 'try') {
    const B = book(W, H, {hi: null}); s += B.svg;
    const k = clamp(p / .8);
    [0, 1, 2].forEach(c => { if (k > c * .25) s += `<rect x="${f1(B.cols[c].x0 + 8)}" y="${f1(B.rowY(0) - B.sp * .7)}" width="${f1(B.cw - 16)}" height="${f1(B.sp * .6)}" fill="url(#tshatch)" opacity=".85"/>` + txt(B.cols[c].x0 + 10, B.rowY(1), n ? 'yours' : 'your line', {size: B.ts, fill: 'var(--quiet)'}); });
    s += txt(W / 2, H * .975, n ? 'a festival, a meal, a match' : 'a gathering you know: a festival, a family meal, a match', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Line 1', 'yours: ?') + cell('Line 2', 'yours: ?') + cell('Line 3', 'yours: ?') + cell('Mark', 'inside', true);
    label = 'The notebook with three blank columns. Your three lines about a gathering you know are hatched as unknown.';
  }
  return {svg: s, read, label};
};

/* ---- the seven parts, beside a small picture of the steps */
function partsLayout(W, H) {
  const n = W < 520;
  if (!n) { const pw = W * .46, ph = Math.min(H * .86, pw * 1.3), bh = Math.min(62, (H - 70) / NP - 8), by = (H - NP * (bh + 8)) / 2 + 14; return {n, pic: [4, (H - ph) / 2, pw - 6, ph], rx: W * .5, rw: W * .5 - 8, ty: by - 14, by, bh, gap: 8, sz: W * .5 - 8 < 320 ? 13 : 15}; }
  if (H < 300) { const by = H * .42; return {n, pic: [0, 0, W, H * .32], rx: 8, rw: W - 16, ty: H * .38, by, bh: Math.max(15, Math.min(34, (H - by - 4) / NP - 2)), gap: 2, sz: 11}; }
  const ph = H * .40, by = H * .46, bh = Math.max(20, Math.min(34, (H - by - 6) / NP - 3));
  return {n, pic: [0, 0, W, ph], rx: 8, rw: W - 16, ty: H * .44, by, bh, gap: 3, sz: 12};
}
function block(L, i, o) {
  const x = L.rx, y = L.by + i * (L.bh + L.gap), w = L.rw, pt = PARTS[i], lit = o.lit, hid = !SHOWN.includes(pt.id);
  let g = `<g opacity="${(o.op == null ? 1 : o.op).toFixed(2)}"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(L.bh)}" rx="6" fill="${lit ? 'var(--amt)' : 'var(--wood)'}" fill-opacity="${lit ? .28 : .12}" stroke="${lit ? 'var(--amt)' : 'var(--ink)'}" stroke-width="${lit ? 2 : 1.3}"/>`;
  if (o.hatch && hid) g += `<rect x="${f1(x + 1)}" y="${f1(y + 1)}" width="${f1(w - 2)}" height="${f1(L.bh - 2)}" rx="5" fill="url(#tshatch)" opacity=".6"/>`;
  g += txt(x + 10, y + L.bh / 2 + L.sz * .35, pt.plain, {size: L.sz, fill: 'var(--ink)'});
  if (o.real) g += txt(x + w - 10, y + L.bh / 2 + L.sz * .35, pt.real, {anchor: 'end', size: L.sz, fill: 'var(--fam)'});
  if (lit && o.letters) g += letter(x + w - 18, y + L.bh / 2, LET[pt.id]);
  return g + '</g>';
}

S.parts = (W, H, step, p, G) => {
  const L = partsLayout(W, H), n = L.n; let s = TS.HATCH, read = '', label = '';
  const [px, py, pw, ph] = L.pic;
  if (step === 'parts') {
    const k1 = clamp(p / .45), lit = clamp((p - .5) / .3);
    const P = picture(px, py, pw, ph, {mini: true, arrow: lit});
    s += P.s;
    if (lit > 0) {
      s += letter(P.x0 + P.run * .5 - 16, P.yG - P.rise * .5 - 26, LET.ritual) + letter(P.boardX + P.boardW + 10, P.boardY + P.boardH * .3, LET.institutional) + letter(P.basinX - 12, P.basinY - 6, LET.material);
    }
    s += txt(L.rx, L.ty, `${nw(NP)} parts to look at`, {size: n ? 13 : 16, fill: 'var(--fam)'});
    PARTS.forEach((pt, i) => { if (k1 > i / NP) s += block(L, i, {lit: lit > .5 && SHOWN.includes(pt.id), hatch: lit > .5, letters: true, op: clamp((k1 - i / NP) * NP * 2)}); });
    read = cell('Parts', NP) + cell('Shown', NS) + cell('Not shown', NH, true) + cell('Scheme', 'Smart’s');
    label = `The picture of the steps beside Smart's ${nw(NP)} parts, in plain words: ${PARTS.map(x => x.plain).join(', ')}. ${Cap(nw(NS))} are lit and lettered on the picture: ${SHOWN.map(id => `${part(id).plain}, ${LET[id]}`).join('; ')}. ${Cap(nw(NH))} are hatched: the steps do not show them.`;
  } else if (step === 'history') {
    const flat = n && H < 360;                                               /* short phone sheets: the faded picture makes room for the notes */
    if (!flat) s += picture(px, py, pw, ph, {mini: true, op: .35}).s;
    const k = clamp(p / .7), w = L.rw, tsz = n ? 12 : 14, x = L.rx;
    let y = flat ? 8 : n ? H * .44 : H * .1;
    const t1 = tagBox(x, y, w, ['The essence of religion', 'is the sacred: things set apart.'], {head: `Émile Durkheim, ${DUR}`, size: tsz, hi: true});
    y += t1.h + (n ? 8 : 16);
    const t2 = tagBox(x, y, w, ['He traced religion to life', 'in a group: the emotional security', 'of living together.'], {head: `Durkheim, ${DUR}`, size: tsz});
    y += t2.h + (n ? 8 : 16);
    const t3 = tagBox(x, y, w, ['Other scholars answered', '“what is it for?” in other ways.'], {head: 'other scholars', size: tsz, hatch: true});
    if (k > 0) s += t1.g; if (k > .3) s += t2.g; if (k > .6) s += t3.g;
    read = cell('Year', DUR) + cell('Essence', 'sacred') + cell('Traced to', 'group') + cell('Scholar', 'Durkheim', true);
    label = `Three notes beside a faded picture of the steps. Émile Durkheim, ${DUR}: the essence of religion is the sacred, things set apart. Durkheim, ${DUR}: he traced religion to life in a group, the emotional security of living together. Other scholars answered what it is for in other ways.`;
  } else if (step === 'names') {
    const k = clamp(p / .7), tsz = n ? (H < 300 ? 11 : 12) : 14;
    let g1, g2, g3;
    if (n) {
      const hw = (W - 24) / 2;
      g1 = tagBox(8, 6, hw, ['from inside', 'is emic'], {head: 'an account', size: tsz, hi: true}); g2 = tagBox(16 + hw, 6, hw, ['from outside', 'is etic'], {head: 'an account', size: tsz});
      g3 = H < 300 ? {g: txt(8, 6 + Math.max(g1.h, g2.h) + 18, 'the study of religion is religious studies', {size: 11, fill: 'var(--ink)'}), h: 0} : tagBox(8, 6 + Math.max(g1.h, g2.h) + 8, W - 16, ['the study of religion', 'is religious studies'], {head: 'the field', size: tsz});
    } else {
      const w = L.pic[2] - 8; g1 = tagBox(8, H * .12, w, ['an account from inside', 'is emic'], {head: 'inside', size: tsz, hi: true});
      g2 = tagBox(8, H * .12 + g1.h + 16, w, ['an account from outside', 'is etic'], {head: 'outside', size: tsz});
      g3 = tagBox(8, H * .12 + g1.h + g2.h + 32, w, ['the study of religion:', 'religious studies'], {head: 'the field', size: tsz});
    }
    s += (k > 0 ? g1.g : '') + (k > .2 ? g2.g : '') + (k > .4 ? g3.g : '');
    if (k > .1) s += txt(n ? W - 8 : 8, n ? L.ty : H * .12 - 14, `Kenneth Pike, ${PIKE}`, {anchor: n ? 'end' : 'start', size: n ? 11 : 13, fill: 'var(--quiet)'});
    s += txt(L.rx, L.ty, 'Smart’s scheme of study', {size: n ? 13 : 16, fill: 'var(--fam)'});
    PARTS.forEach((pt, i) => { if (k > .25 + i * .07) s += block(L, i, {real: true}); });
    read = cell('Inside', 'emic') + cell('Outside', 'etic') + cell('Coined', PIKE, true) + cell('Parts', NP);
    label = `Real names. An account from inside is emic and one from outside is etic, a pair Kenneth Pike coined in ${PIKE}. The study of religion is religious studies. Smart's scheme of study gives each of the ${nw(NP)} parts its name: ${PARTS.map(x => `${x.plain} is ${x.real}`).join('; ')}.`;
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const WHYNO = 'Not quite. Both can speak. The believer says why they climb. A scholar can describe the climb: what people do, and what they say it means. That can be written down and checked, so it is more than opinion. Whether the beliefs are true is a different question, and this kind of study does not try to settle it.';
const PAGE = {
  code: '2701', title: 'What religion is for', real: 'The study of religion',
  intro: 'Religion can be studied as something people do and say. As Ninian Smart set up the field, it takes no side on whether religious claims are true. He also said describing is only part of the job. The steps on this page are made up and belong to no one faith.',
  remember: ['001', 'A flag, a letter or a digit means something because…', [['its shape holds the meaning', 0], ['people agreed what it stands for', 1], ['it means the same in every language', 0]], 'The meaning was never in the drawing. It came from an agreement: the ship and the harbor master agreed what each flag meant.'],
  cards: [
    ['steps', 'hook', 1.4, 'The scene', 'Why do they climb?', '<p>Stone steps climb to a hall with its door open. At the foot is a basin with a tap. By the door is a board with the hours.</p><p>Some stop at the basin. Some sit halfway and talk. Some go straight in. Nobody says why. Who could tell you what this climb is for?</p>'],
    ['notes', 'mark', 1.3, 'Three notes', 'Three questions, one climb', '<p>You visit and take notes in three columns, one for each question. What do people do? What do they say it means? How does it fit their town?</p><p>Each question needs a different kind of answer.</p>'],
    ['steps', 'guess', 1, 'Your guess first', 'Who can tell you what it is for?', '<p>A believer climbs to pray. A scholar who does not pray watches and writes a note.</p>', {id: 'who', correct: 'both', opts: [['neither', 'Neither. Religion is only opinion, so nothing about it can be known.'], ['both', 'Both, about different things.'], ['believer', 'Only the believer. Outsiders cannot see it.']], ok: 'Yes. The believer says why they climb. The scholar says what the climb is and how it fits the town. Each answers a different question, and neither has to decide whether the belief is true.', no: WHYNO}],
    ['steps', 'reveal', 1.6, 'Check it', 'Both can speak, about different things', `<p>Each voice answers its own question. Calling religion only opinion misses this.</p><p>The Church Times reports that in ${OFSTED} Ofsted, the schools inspector for England, said a lack of attention to the nature of knowledge can lead pupils to doubt religion’s credibility. Its example is treating science as factual and religion as opinion.</p>`],
    ['notes', 'insider', 1.3, 'Two voices', 'The inside and the outside', `<p>A believer says why: “${QUOTE}” That is an account from the inside, and it counts.</p><p>A scholar describes the same climb from the outside: what is done, and how it fits the town. Two accounts, one climb.</p>`],
    ['notes', 'tally', 1.3, 'Count what you see', 'Counting shows what people do', `<p>Tally ${TOTAL} climbers, a made-up crowd to show the idea: ${BASIN} stop at the basin, ${SIT} sit halfway, ${GO} go straight in.</p><p>A count tells you how many, not what they mean. That is why the middle column is hatched.</p>`],
    ['parts', 'parts', 1.3, 'What to study', `${Cap(nw(NP))} parts to look at`, `<p>Scholars have no agreed definition of religion. Ninian Smart listed ${nw(NP)} parts that you can study: ${listOf(PARTS.map(x => x.plain))}. As it is described, this lets you study religion without defining it first.</p><p>This is our reading. On the steps, ${nw(NS)} show: the climb (${part('ritual').plain}), the board (${part('institutional').plain}), the basin and steps (${part('material').plain}). ${Cap(nw(NH))} are hatched: this picture does not show them.</p>`],
    ['parts', 'history', 1.2, 'Durkheim', 'One scholar’s answer', `<p>Émile Durkheim, in a book from ${DUR}, said the essence of religion is the sacred, meaning things set apart. He traced religion to life in a group: the emotional security of living together.</p><p>Other scholars answered “what is it for?” in other ways. Marx’s line, on the Breaks card, is one of these. This page does not say which is right.</p>`],
    ['parts', 'names', 1.1, 'Real names', 'The words scholars use', `<p>Some researchers call an account from the inside <b>emic</b> and an account from the outside <b>etic</b>. The linguist Kenneth Pike coined the pair in ${PIKE}. Pike, Harris and others have argued that insiders and outsiders can each give either kind.</p><p>The ${nw(NP)} parts are Smart’s <b>scheme of study</b>: ${listOf(PARTS.map(x => x.real))}. Smart set <b>religious studies</b> apart from theology: it takes no side on whether religious claims are true.</p>`],
    ['steps', 'breaks', 1.5, 'Where the picture stops', 'One climb, many meanings', `<p>The steps show what can be seen: the climb, the basin and the people. They cannot show what the climbers hold as true, or settle whether “what it is for” has one answer.</p><p>Smart also said the field is interested in why people believe their claims are true, so describing is only part of the job.</p><div style="border-top:1px dashed var(--line);margin-top:10px;padding-top:8px;font-size:14px;line-height:1.5"><b>A note on one line of Marx.</b> Karl Marx wrote: “${MARX}” Just before it, he says religious suffering is an expression of real suffering and a protest against it. Laudanum, an opium medicine, was widely prescribed then. Readers take the line more than one way. Later leaders, Lenin among them, repeated it. It is one line of a longer passage: read the whole passage before you judge it.<br><span style="color:var(--quiet);font-size:13px">Karl Marx, introduction to <i>A Contribution to the Critique of Hegel’s Philosophy of Right</i>, written ${MARX_WROTE}, published February ${MARX_PUB}. English wording of A. Jolin and J. O’Malley (${TRANS}), as quoted on Wikipedia. Translations differ.</span></div>`],
    ['notes', 'try', 1.2, 'Try it', 'Write your three lines', '<p>Pick a gathering you know, like a festival, a family meal or a match. In your head, give it three lines: what people do, what they say it means, how it fits their town.</p><p>Which line would you have to ask the people there for? Often it is the middle one, because that line holds their own words.</p>', null, 'try']
  ],
  sheets: [['steps', '2701A'], ['notes', '2701B'], ['parts', '2701C']],
  prac: [
    [`${Cap(nw(TOTAL))} people climb. ${Cap(nw(BASIN))} stop at the basin and ${nw(SIT)} sit halfway. How many go straight in?`, ['Everyone is in one of three groups: the basin, sitting halfway, or straight in.', `Take away the two groups you know: ${TOTAL} − ${BASIN} − ${SIT}.`, `<b>${GO}</b> go straight in.`]],
    [`Smart’s scheme has ${nw(NP)} parts. The steps picture shows ${nw(NS)} of them. How many does it not show? ${NP} − ${NS} = ___`, `<b>${NH}.</b> ${NP} − ${NS} = ${NH}. They are ${listOf(PARTS.filter(x => !SHOWN.includes(x.id)).map(x => x.plain))}.`],
    ['Write three lines about a gathering you know: what people do, what they say it means, how it fits their town. Mark which line is the inside voice.', `<b>A made-up example.</b> “We light candles at dusk.” “We say it keeps our dead close.” “It is the one evening the whole street eats together.” The second line is the inside voice: it is what the people there say it means. The first is a description from the outside. The third shows how the evening fits the town.`]
  ],
  names: [['An account from the inside', `Emic. Pike coined the pair in ${PIKE}; some researchers use it this way.`], ['An account from the outside', 'Etic.'], ['The seven parts to look at', 'Smart’s scheme of study (his seven dimensions).'], ['What is taught, stories told, rules for living, what is done, what people feel, groups and leaders, things and places', 'Doctrinal, mythological, ethical, ritual, experiential, institutional, material.'], ['The study of religion', `Religious studies. Smart is credited with starting the first UK department of it, at Lancaster in ${LANC}.`]],
  sources: [
    ['Ninian Smart: the seven-part scheme of study, Lancaster, agnostic about whether religious claims are true (Wikipedia)', 'https://en.wikipedia.org/wiki/Ninian_Smart'],
    ['Emic and etic: Kenneth Pike, 1954 (Wikipedia)', 'https://en.wikipedia.org/wiki/Emic_and_etic'],
    ['The Elementary Forms of Religious Life: Durkheim, 1912 (Wikipedia)', 'https://en.wikipedia.org/wiki/Elementary_Forms_of_Religious_Life'],
    ['Religion: no scholarly consensus on a definition (Wikipedia)', 'https://en.wikipedia.org/wiki/Religion'],
    ['“Opium of the people”: the passage, its dating and context (Wikipedia)', 'https://en.wikipedia.org/wiki/Opium_of_the_people'],
    ['A Contribution to the Critique of Hegel’s Philosophy of Right: written 1843, published 1844 (Wikipedia)', 'https://en.wikipedia.org/wiki/Contribution_to_the_Critique_of_Hegel%27s_Philosophy_of_Right'],
    ['Marxism and religion: Lenin repeated the phrase (Wikipedia)', 'https://en.wikipedia.org/wiki/Marxism_and_religion'],
    ['Laudanum: an opium medicine, widely prescribed (Wikipedia)', 'https://en.wikipedia.org/wiki/Laudanum'],
    ['Church Times report on the Ofsted 2021 research review of religious education (known to us from summaries; we could not open it)', 'https://www.churchtimes.co.uk/articles/2021/14-may/news/uk/re-teaching-falls-short-of-ofsted-standards']
  ],
  outro: 'Next door: 2702 Stories of gods and heroes looks at the stories part of the scheme, 2712 How religion is practiced at the doing part, and 2703 to 2709 take the traditions one at a time.'
};
buildPage(PAGE);
