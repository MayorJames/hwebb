/* ---------- 4201 What happened, and how do we know: scenes ---------- */
const S = {};

/* The setup. Every number and date on this page comes from the constants below: the scenes, readouts, cards and answers all read them.
   The flood, the letter, the memoir, the newspaper and the toll book are made up for the lesson. The rest are dated facts from the sources. */
const LET_M = 3, LET_DAYS = 2, MEM_M = 6, MEM_YRS = 30, NEWS_DAYS = 4, TOWN_YRS = 60;              /* the made-up flood */
const ERUPT = 79, PLINY_AGE = 17, GAP = 25, LETTER_YR = ERUPT + GAP, COPY = 1508, FOUND = 2018;      /* Vesuvius: letter written some 25 years after, about 104 CE */
const PRINT_GAP = COPY - LETTER_YR, HELD = FOUND - COPY, KEEP = Math.round(PRINT_GAP / 100) * 100;   /* 1,404 years of copying (about 1,400); 510 years the date held */
const CAL_DAY = 16, OCT_LEN = 31, OCT_DAY = OCT_LEN + 1 - (CAL_DAY - 1), AUG_DAY = 24;               /* the calends (day 1) is 1 November, the 32nd of "October counting" */
const THUC = 431, WAR_END = 404, WAR = THUC - WAR_END, STOP = 411, LOST = STOP - WAR_END;            /* years BCE: war 27 years; account stops, last 7 years left out */
const R_BOOK = 1824, R_SEM = 1825;
const NW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
const com = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const yrs = (v, u = 'years') => `${v} ${u}`;
const fade = (p, a, d = .2) => ease((p - a) / d);

/* the reading-room table: its position on the sheet (used by the box scene) */
const room = (W, H) => { const n = W < 520, tw = Math.min(W * .94, 470), ty = H * (n ? .7 : .72); return {n, tw, tx: (W - tw) / 2, ty, th: Math.max(24, H - ty - 12)}; };
/* a flip: the sheet turns about its middle, so it narrows to a line and widens again */
const flipG = (cx, sx, inner) => `<g transform="translate(${f1(cx)} 0) scale(${Math.max(.03, sx).toFixed(3)} 1) translate(${f1(-cx)} 0)">${inner}</g>`;
/* a row of word chips that wraps; returns the svg and the y of the bottom of the last row */
function chips(x0, x1, y, labels, sz, p, p0, col = 'var(--ink)') {
  let x = x0, yy = y, s = '';
  labels.forEach((l, i) => {
    const w = l.length * sz * .56 + 14, h = sz + 10;
    if (x + w > x1 && x > x0) { x = x0; yy += h + 8; }
    const k = fade(p, p0 + i * .08, .15);
    s += `<rect x="${f1(x)}" y="${f1(yy)}" width="${f1(w)}" height="${h}" rx="4" fill="var(--sheet)" stroke="${col}" stroke-width="1.3" opacity="${k.toFixed(2)}"/>` + txt(x + 7, yy + sz + 1, l, {size: sz, fill: col, op: k});
    x += w + 8;
  });
  return {svg: s, bottom: yy + sz + 10};
}

S.box = (W, H, step, p) => {
  const r = room(W, H), n = r.n; let s = AR.HATCH, read = '', label = '';
  const lh = Math.min(n ? 104 : 150, H * .32), lw = lh * .74, bw = Math.min(n ? 96 : 140, r.tw * .3), bh = bw * .62;
  if (step === 'hook') {
    const bx = r.tx + r.tw * .08, by = r.ty - bh, lx1 = r.tx + r.tw * .42, ly1 = r.ty - lh - 4;
    const k = ease((p - .3) / .3), fl = fade(p, .8, .18), lx = lerp(bx + bw / 2 - lw / 2, lx1, k), ly = lerp(by + bh * .1, ly1, k);
    const lampH = Math.min(n ? 100 : 150, H * .34), lampX = r.tx + r.tw * .9;
    s += AR.table(r.tx, r.ty, r.tw, {h: r.th, k: fade(p, 0, .2)});
    s += AR.box(bx, by, bw, bh, {lid: fade(p, 0, .35)});
    s += AR.lamp(lampX, r.ty, lampH, p > .5, {k: fade(p, .5, .3)});
    const sheet = fl < .5 ? AR.letter(lx, ly, lw, lh, {date: `day ${LET_DAYS}`, rot: -3}) : AR.back(lx, ly, lw, lh, {rot: -3});
    s += `<g opacity="${fade(p, .3, .15).toFixed(2)}">` + flipG(lx + lw / 2, Math.abs(Math.cos(Math.PI * fl)), sheet) + '</g>';
    if (p > .6) s += AR.glass(lerp(lx1 + lw * .55, lx1 + lw * 1.15, fl), ly1 + lh * .5, n ? 20 : 28, .9, {k: fade(p, .6, .25)});
    s += txt(W / 2, H * .09, 'a box of old letters (made up for this lesson)', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
    const q = fade(p, .55, .15) * Math.max(0, 1 - fl * 4), q2 = Math.max(0, fl * 4 - 3);   /* the front quote is gone by a quarter of the flip; the back caption waits for the last quarter */
    s += txt(W / 2, H * .2, `"The water stood ${NW[LET_M]} metres`, {anchor: 'middle', size: n ? 15 : 19, op: q}) + txt(W / 2, H * .2 + (n ? 22 : 28), 'up the mill wall."', {anchor: 'middle', size: n ? 15 : 19, op: q});
    s += txt(W / 2, H * .2, 'on the back: a pencil note and a stamp,', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)', op: q2}) + txt(W / 2, H * .2 + (n ? 22 : 28), 'added later by someone else', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)', op: q2});
    read = cell('Record', 'a letter') + cell('Written after', yrs(LET_DAYS, 'days')) + cell('It says', yrs(LET_M, 'metres')) + cell('Is it true?', '?', true);
    label = `A box of old letters on a reading-room table, with a reading lamp and a magnifying glass. One letter, dated ${LET_DAYS} days after a made-up flood, says the water stood ${NW[LET_M]} metres up the mill wall. On its back are a pencil note and a stamp added later by someone else.`;
  } else if (step === 'years') {
    const x0 = n ? 34 : W * .1, x1 = W - x0, ys = H * .28, yb = Math.max(ys + 78, H * .52), kb = fade(p, .35, .3), sz = n ? 12 : 15;
    s += txt(W / 2, H * .08, 'an eyewitness, writing late', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--quiet)'});
    s += AR.strip(x0, x1, ys, [{t: ERUPT, label: `${AR.year(ERUPT)}: eruption`}, {t: LETTER_YR, about: true, label: `${AR.year(LETTER_YR)}: Pliny's letter`}], {range: [ERUPT, LETTER_YR], k: fade(p, 0, .4), size: sz});
    s += seg(x0, yb, lerp(x0, x1, kb), yb, 'var(--amt)', 3) + seg(x0, yb - 6, x0, yb + 6, 'var(--amt)', 2) + (kb > .95 ? seg(x1, yb - 6, x1, yb + 6, 'var(--amt)', 2) : '');
    s += txt(W / 2, yb + 24, `some ${GAP} years later`, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)', op: kb});
    s += txt(W / 2, yb + 50, `Pliny was ${PLINY_AGE} at the time`, {anchor: 'middle', size: n ? 13 : 16, op: fade(p, .55, .2)});
    s += txt(W / 2, yb + 74, 'the only eyewitness account that survives', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)', op: fade(p, .7, .2)});
    read = cell('Eruption', AR.year(ERUPT)) + cell('Pliny aged', PLINY_AGE) + cell('Letter, about', AR.year(LETTER_YR)) + cell('Years later', `some ${GAP}`, true);
    label = `A dated strip from ${AR.year(ERUPT)}, the eruption, to about ${AR.year(LETTER_YR)}, Pliny's letter, with a bracket marking some ${GAP} years. Pliny was ${PLINY_AGE} at the time. His two letters are the only eyewitness account that survives.`;
  } else if (step === 'try') {
    const bh = Math.min(n ? 84 : 120, H * .26), bw = bh * .74, x1 = r.tx + r.tw * .14, x2 = r.tx + r.tw * .62, tw2 = bw * 1.5, k = fade(p, .5, .25), sz = n ? 12 : 15;
    s += AR.table(r.tx, r.ty, r.tw, {h: r.th});
    s += AR.volume(x1, r.ty - bh * 1.05, tw2, bh, {open: true, hi: k > .5}) + AR.volume(x2, r.ty - bh * 1.2, bw, bh * 1.15, {label: 'town'});
    s += txt(x1 + tw2 / 2, r.ty - bh * 1.05 - 26, 'toll book', {anchor: 'middle', size: sz + 1, fill: k > .5 ? 'var(--amt)' : 'var(--ink)'}) + txt(x1 + tw2 / 2, r.ty - bh * 1.05 - 8, 'the week of the flood', {anchor: 'middle', size: sz - 1, fill: 'var(--quiet)'});
    s += txt(x2 + bw / 2, r.ty - bh * 1.2 - 26, 'town history', {anchor: 'middle', size: sz + 1}) + txt(x2 + bw / 2, r.ty - bh * 1.2 - 8, `${TOWN_YRS} years later`, {anchor: 'middle', size: sz - 1, fill: 'var(--quiet)'});
    s += txt(W / 2, H * .09, 'two more records of the made-up flood', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
    s += txt(W / 2, r.ty + 36, 'which do you check first?', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--quiet)', op: 1 - k});
    s += txt(W / 2, r.ty + 36, 'check first: the toll book, the closest record', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--amt)', op: k}) + txt(W / 2, r.ty + 60, 'ask: who wrote it? why was it kept?', {anchor: 'middle', size: n ? 13 : 17, op: k});
    read = cell('Toll book', 'same week') + cell('History after', yrs(TOWN_YRS)) + cell('Check first', k > .5 ? 'toll book' : '?', true) + cell('Then ask', 'who? why?');
    label = `Two more records on the table: a toll book from the week of the flood, and a town history written ${TOWN_YRS} years later. The closest record, the toll book, is checked first, by asking who wrote it and why it was kept.`;
  } else if (step === 'names') {
    const rows = [['a record made at the time', 'primary source', 'letter'], ['a later book built from records', 'secondary source', 'volume'], ['checking records against each other', 'corroboration', 'tracing'], ['asking who made it, and why', 'source criticism', 'glass']];
    const rh = Math.min(86, H * .86 / 4), y0 = H * .07, ix = n ? 22 : W * .1, tx = ix + (n ? 58 : 76);
    rows.forEach(([plain, real, icon], i) => {
      const cy = y0 + i * rh + rh / 2, a = fade(p, i * .16, .2), b = fade(p, i * .16 + .14, .2);
      const g = icon === 'letter' ? AR.letter(ix, cy - 22, 34, 44, {lines: 3, op: a}) : icon === 'volume' ? AR.volume(ix, cy - 24, 34, 44, {op: a}) : icon === 'tracing' ? AR.tracing(ix - 2, cy - 17, 40, 34, {op: a}) : AR.glass(ix + 16, cy - 4, 15, .8, {op: a});
      s += g + txt(tx, cy - 2, plain, {size: n ? 12 : 16, fill: 'var(--quiet)', op: a}) + txt(tx, cy + (n ? 20 : 24), real, {size: n ? 16 : 21, fill: 'var(--amt)', op: b});
    });
    read = cell('At the time', 'primary') + cell('Made later', 'secondary') + cell('Agreeing', 'stronger') + cell('Who, why', 'criticism', true);
    label = 'Four plain ideas and their real names: a record made at the time is a primary source; a later book built from records is a secondary source; checking records against each other is corroboration; asking who made a record, and why, is source criticism.';
  } else if (step === 'breaks') {
    const iw = Math.min(n ? 70 : 100, r.tw * .22), ih = iw * 1.3, xs = [r.tx + r.tw * .1, r.tx + r.tw * .4, r.tx + r.tw * .7], top = r.ty - ih - 2, sz = n ? 12 : 15;
    s += AR.table(r.tx, r.ty, r.tw, {h: r.th});
    s += AR.letter(xs[0], top, iw, ih, {date: `day ${LET_DAYS}`, op: fade(p, 0, .2)}) + AR.letter(xs[1], top, iw, ih, {tear: true, op: fade(p, .2, .2)});
    const kg = fade(p, .4, .2);
    s += `<rect x="${f1(xs[2])}" y="${f1(top)}" width="${f1(iw)}" height="${f1(ih)}" fill="url(#arhatch)" stroke="var(--amt)" stroke-width="1.5" stroke-dasharray="5 4" opacity="${kg.toFixed(2)}"/>`;
    s += txt(xs[2] + iw / 2, top + ih / 2 + 8, '?', {anchor: 'middle', size: n ? 26 : 34, fill: 'var(--amt)', op: kg});
    if (p > .6) s += AR.glass(xs[0] + iw * .45, top + ih * .6, n ? 15 : 20, .9, {k: fade(p, .6, .2)});
    [['kept', 'var(--ink)', 0], ['kept in pieces', 'var(--ink)', .2], ['not kept', 'var(--amt)', .4]].forEach(([t, c, a], i) => { s += txt(xs[i] + iw / 2, top - 10, t, {anchor: 'middle', size: sz, fill: c, op: fade(p, a, .2)}); });
    s += txt(W / 2, H * .09, 'what the box shows is what was kept', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
    s += txt(W / 2, r.ty + 34, 'a missing letter is a gap, not an answer', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--amt)', op: fade(p, .65, .2)});
    s += txt(W / 2, r.ty + 58, 'a forged letter can look real: check it', {anchor: 'middle', size: n ? 13 : 17, op: fade(p, .75, .2)});
    read = cell('Kept', 'whole') + cell('Kept', 'in pieces') + cell('Not kept', 'a gap', true) + cell('Looks real?', 'check it');
    label = 'Three places on the table: a letter kept whole, a letter kept in pieces with a torn corner, and an empty hatched space for a letter that was not kept. A missing letter is a gap, not an answer, and a forged letter can look real, so it is checked.';
  }
  return {svg: s, read, label};
};

S.wall = (W, H, step, p, G) => {
  const n = W < 520, x = n ? 46 : Math.min(W * .14, 110), w = n ? 60 : 90, yb = H * .82, yt = H * .12, MAXM = 7, ppm = (yb - yt) / MAXM, Y = m => yb - m * ppm, sz = n ? 12 : 15;
  let s = AR.HATCH, read = '', label = '';
  const k = step === 'guess' ? fade(p, 0, .45) : 1, rev = step === 'reveal';
  s += AR.wallscale(x, yb, yt, [{m: LET_M, tag: '(a)', label: `${LET_M} m: letter, ${LET_DAYS} days after`}, {m: MEM_M, tag: '(b)', dash: true, label: `${MEM_M} m: memoir, ${MEM_YRS} years after`}], {w, max: MAXM, k});
  const bk = fade(p, .45, .25);
  s += `<rect x="${f1(x)}" y="${f1(Y(MEM_M))}" width="${w}" height="${f1((MEM_M - LET_M) * ppm)}" fill="url(#arhatch)" opacity="${(rev ? 1 : bk).toFixed(2)}"/>` + txt(x + w / 2, (Y(MEM_M) + Y(LET_M)) / 2 + 8, '?', {anchor: 'middle', size: 26, fill: 'var(--amt)', op: rev ? 1 : bk});
  const oh = Math.max(40, Math.min(110, yb - Y(LET_M) - 26)), lx = x + w + (n ? 16 : 40), mx = lx + oh * .74 + (n ? 16 : 30), ob = fade(p, .5, .25);
  s += AR.letter(lx, yb - oh, oh * .74, oh, {date: `day ${LET_DAYS}`, lines: 3, op: rev ? 1 : ob}) + AR.volume(mx, yb - oh * .95 * 1.05, oh * .62, oh * .95, {label: '', op: rev ? 1 : ob});
  s += txt(lx + oh * .37, yb + 17, 'letter', {anchor: 'middle', size: sz - 1, fill: 'var(--quiet)'}) + txt(mx + oh * .31, yb + 17, 'memoir', {anchor: 'middle', size: sz - 1, fill: 'var(--quiet)'}) + txt(x + w / 2, yb + 17, 'mill wall', {anchor: 'middle', size: sz - 1, fill: 'var(--quiet)'});
  s += txt(n ? 14 : W * .05, H * .07, 'a made-up flood: marks in metres (m)', {size: n ? 12 : 15, fill: 'var(--quiet)'});
  if (!rev) {
    read = cell('Letter', `${LET_M} m`) + cell('Memoir', `${MEM_M} m`) + cell('The height', '?', true) + cell('Next', 'record 2');
    label = `A made-up mill wall with painted marks in metres. The letter, written ${LET_DAYS} days after the flood, says ${LET_M} m (a). The memoir, written ${MEM_YRS} years after, says ${MEM_M} m (b). The height between them is unknown.`;
  } else {
    ['who wrote it?', 'when?', 'why?'].forEach((t, i) => {
      const a = fade(p, .15 + i * .2, .2), yy = Y(MEM_M) + 30 + i * 22, xx = x + w + 14;
      if (i === 2) s += `<rect x="${f1(xx - 4)}" y="${f1(yy - 15)}" width="${f1(t.length * sz * .56 + 10)}" height="20" fill="url(#arhatch)" opacity="${a.toFixed(2)}"/>`;
      s += txt(xx, yy, t, {size: sz + 1, fill: i === 2 ? 'var(--amt)' : 'var(--ink)', op: a});
    });
    const g = G['4201-flood'];
    if (fade(p, .75, .15) > .5 && g === 'letter') s += txt(n ? 14 : W * .05, H - 8, `Your ${LET_M} m: one letter is one witness.`, {size: sz, fill: 'var(--no)'});
    if (fade(p, .75, .15) > .5 && g === 'memoir') s += txt(n ? 14 : W * .05, H - 8, `Your ${MEM_M} m: more detail is not more proof.`, {size: sz, fill: 'var(--no)'});
    read = cell('Letter by', '1 person') + cell('Written after', yrs(LET_DAYS, 'days')) + cell('A reason?', 'not known', true) + cell('Next', 'record 2');
    label = `The same wall. Before the letter's ${LET_M} m can be trusted, ask who wrote it, when, and why. The why is not known yet, so it is hatched.`;
  }
  return {svg: s, read, label};
};

S.table = (W, H, step, p) => {
  const n = W < 520, sw = Math.min(n ? 96 : 140, W * .3), sh = sw * 1.25, xL = W * (n ? .1 : .14), xR = W * (n ? .55 : .58), y0 = H * .2, sz = n ? 12 : 15;
  let s = AR.HATCH, read = '', label = '';
  const a = fade(p, 0, .2), sl = ease((p - .15) / .4), dx = (xR - xL) * sl, ag = fade(p, .6, .2), br = fade(p, .6, .2), midX = (xL + sw / 2 + xR + sw / 2) / 2;
  s += txt(W / 2, H * (n ? .12 : .07), n ? `a made-up flood: day ${LET_DAYS} is ${LET_DAYS} days after it` : `a made-up flood: "day ${LET_DAYS}" is ${LET_DAYS} days after it`, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
  s += AR.letter(xL, y0, sw, sh, {date: `day ${LET_DAYS}`, op: a}) + AR.page(xR, y0, sw, sh, {date: `day ${NEWS_DAYS}`, op: a});
  s += txt(xL + sw / 2, y0 - 8, 'letter', {anchor: 'middle', size: sz, op: a}) + txt(xR + sw / 2, y0 - 8, 'newspaper', {anchor: 'middle', size: sz, op: a});
  s += AR.tracing(xL + 6, y0 + 10, sw, sh, {dx, op: fade(p, .1, .1)});
  s += txt(xL + sw / 2, y0 + sh + 28, `says ${LET_M} m`, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)', op: ag}) + txt(xR + sw / 2, y0 + sh + 28, `says ${LET_M} m`, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)', op: ag});
  s += `<g opacity="${ag.toFixed(2)}"><path d="M${f1(midX - 9)} ${f1(y0 + sh + 18)}l7 8l12-15" fill="none" stroke="var(--amt)" stroke-width="3" stroke-linecap="round"/></g>`;
  s += `<rect x="${f1(midX - 14)}" y="${f1(y0 + sh * .3)}" width="28" height="28" fill="url(#arhatch)" opacity="${fade(p, .45, .2).toFixed(2)}"/>` + txt(midX, y0 + sh * .3 + 21, '?', {anchor: 'middle', size: 20, fill: 'var(--amt)', op: fade(p, .45, .2)});
  const bx = n ? 14 : W * .14, by = y0 + sh + 62;
  s += txt(bx, by, '(a) newspaper copied the letter: one witness', {size: n ? 12 : 16, op: br}) + txt(bx, by + (n ? 22 : 26), '(b) did not copy it: two witnesses', {size: n ? 12 : 16, fill: 'var(--amt)', op: br});
  read = cell('Letter', `${LET_M} m, day ${LET_DAYS}`) + cell('Newspaper', `${LET_M} m, day ${NEWS_DAYS}`) + cell('Agree on', `${LET_M} m`) + cell('Witnesses', '1 or 2', true);
  label = `A letter from day ${LET_DAYS} and a newspaper from day ${NEWS_DAYS} both say ${LET_M} m. Tracing paper slides from the letter over the newspaper to compare the words. If the newspaper copied the letter there is one witness; if not, two.`;
  return {svg: s, read, label};
};

S.shelf = (W, H, step, p) => {
  const n = W < 520, x0 = n ? 30 : W * .08, x1 = W - x0, sz = n ? 12 : 15; let s = AR.HATCH, read = '', label = '';
  if (step === 'pliny') {
    const ys = H * .22, X = t => x0 + (t - ERUPT) / (FOUND - ERUPT) * (x1 - x0), yb = ys + 70, zt = yb + 30, zh = Math.max(46, Math.min(130, H * .92 - 36 - zt));
    s += AR.strip(x0, x1, ys, [{t: ERUPT, label: `${AR.year(ERUPT)}: eruption`}, {t: LETTER_YR, about: true, label: `${AR.year(LETTER_YR)}: letter`}, {t: COPY, label: `${COPY}: printed copy`}, {t: FOUND, label: `${FOUND}: writing found`, hi: true}], {range: [ERUPT, FOUND], k: fade(p, 0, .4), size: sz});
    const b1 = fade(p, .3, .25), b2 = fade(p, .5, .2), xa = X(LETTER_YR), xb = X(COPY), xc = X(FOUND);
    s += seg(xa, yb, lerp(xa, xb, b1), yb, 'var(--amt)', 3) + seg(xa, yb - 6, xa, yb + 6, 'var(--amt)', 2) + seg(xb, yb - 6, xb, yb + 6, 'var(--amt)', 2) + txt((xa + xb) / 2, yb + 20, n ? `about ${com(KEEP)} years` : `about ${com(KEEP)} years of copying`, {anchor: 'middle', size: sz, fill: 'var(--amt)', op: b1});
    s += seg(xb, yb, lerp(xb, xc, b2), yb, 'var(--rate)', 3) + seg(xc, yb - 6, xc, yb + 6, 'var(--rate)', 2) + txt((xb + xc) / 2, yb + 20, yrs(HELD), {anchor: 'middle', size: sz, fill: 'var(--rate)', op: b2});
    const vw = n ? 66 : 96, vp = fade(p, .45, .2), pp = fade(p, .65, .2), px = n ? W * .5 : W * .52, pw = x1 - px;
    s += AR.volume(x0 + 6, zt, vw, zh, {open: true, date: String(COPY), op: vp});
    s += txt(x0 + 6, zt + zh + 22, `printed ${COPY}`, {size: sz, op: vp}) + txt(x0 + 6, zt + zh + 40, `gives ${AUG_DAY} August`, {size: sz, fill: 'var(--quiet)', op: vp});
    s += `<rect x="${f1(px)}" y="${f1(zt)}" width="${f1(pw)}" height="${f1(zh)}" rx="3" fill="var(--wood)" fill-opacity=".16" stroke="var(--ink)" stroke-width="1.5" opacity="${pp.toFixed(2)}"/>`;
    s += txt(px + pw / 2, zt + zh / 2 - 2, 'the 16th day before', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)', op: pp * .85}) + txt(px + pw / 2, zt + zh / 2 + (n ? 15 : 19), 'the calends of November', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)', op: pp * .85});
    s += txt(px, zt + zh + 22, `charcoal, found ${FOUND}`, {size: sz, op: pp}) + txt(px, zt + zh + 40, `that is ${OCT_DAY} October`, {size: sz, fill: 'var(--amt)', op: pp});
    s += txt(W / 2, H - 8, n ? 'how many copies lie between?' : 'how many copies stand between the letter and your book?', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)', op: fade(p, .8, .15)});
    read = cell('Copying', yrs(com(KEEP), 'yrs')) + cell('Date held', yrs(HELD)) + cell('Books said', `${AUG_DAY} August`) + cell('Writing says', `${OCT_DAY} October`, true);
    label = `A dated strip. Pliny's letter, written about ${AR.year(LETTER_YR)}, reached a printed copy in ${COPY} after about ${com(KEEP)} years of hand-copying; books then gave ${AUG_DAY} August as the date for about ${HELD} years. In ${FOUND}, archaeologists found charcoal writing, the 16th day before the calends of November, which is ${OCT_DAY} October.`;
  } else if (step === 'thucydides') {
    const ys = H * .3, yb = ys + 60, k1 = fade(p, .3, .25);
    const Xb = t => x0 + (THUC - t) / (THUC - WAR_END) * (x1 - x0);
    s += txt(W / 2, H * (n ? .14 : .08), 'he wanted to know "the exact truth"', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)'});
    s += AR.strip(x0, x1, ys, [{t: -THUC, label: `${AR.year(-THUC)}: starts writing`}, {t: -STOP, label: `${AR.year(-STOP)}: account stops`}, {t: -WAR_END, label: `${AR.year(-WAR_END)}: war ends`}], {range: [-THUC, -WAR_END], k: fade(p, 0, .4), size: sz});
    s += seg(x0, yb, lerp(x0, x1, k1), yb, 'var(--amt)', 3) + seg(x0, yb - 6, x0, yb + 6, 'var(--amt)', 2) + seg(x1, yb - 6, x1, yb + 6, 'var(--amt)', 2) + txt((x0 + x1) / 2, yb + 22, `the war: ${yrs(WAR)}`, {anchor: 'middle', size: n ? 15 : 19, fill: 'var(--amt)', op: k1});
    const kh = fade(p, .5, .2);
    s += `<rect x="${f1(Xb(STOP))}" y="${f1(yb + 34)}" width="${f1(x1 - Xb(STOP))}" height="14" fill="url(#arhatch)" opacity="${kh.toFixed(2)}"/>` + txt(x1, yb + 66, `the last ${LOST} years are left out`, {anchor: 'end', size: sz, op: kh});
    const c = chips(x0, x1, yb + 84, ['eyewitnesses', 'papers', 'interviews'], sz, p, .6);
    s += c.svg;
    read = cell('Began writing', AR.year(-THUC)) + cell('Account stops', AR.year(-STOP)) + cell('War ends', AR.year(-WAR_END)) + cell('War lasted', yrs(WAR), true);
    label = `A dated strip in years BCE: Thucydides began to write in ${AR.year(-THUC)}, when the war began; his account stops in ${AR.year(-STOP)}; the war ended in ${AR.year(-WAR_END)}, after ${WAR} years, so the last ${LOST} years are left out. He used eyewitnesses, papers and interviews.`;
  } else if (step === 'ranke') {
    const ys = H * .2, c = chips(x0, x1, ys + 74, ['memoirs', 'diaries', 'letters', 'government papers', 'eyewitness accounts'], sz, p, .2), sb = Math.max(c.bottom + 26, H * .62), sk = fade(p, .65, .2);
    s += AR.strip(x0, x1, ys, [{t: R_BOOK, label: `${R_BOOK}: his book`}, {t: R_SEM, label: `${R_SEM}: Berlin seminar`}], {range: [R_BOOK - 5, R_SEM + 5], k: fade(p, 0, .35), size: sz});
    s += txt(x0, ys + 62, 'the book used:', {size: sz - 1, fill: 'var(--quiet)', op: fade(p, .15, .15)});
    s += c.svg;
    s += `<rect x="${f1(x0)}" y="${f1(sb)}" width="${f1(x1 - x0)}" height="${n ? 56 : 62}" rx="6" fill="var(--sheet)" stroke="var(--amt)" stroke-width="1.8" opacity="${sk.toFixed(2)}"/>`;
    s += txt(W / 2, sb + (n ? 23 : 26), 'seminar in Berlin: students learn', {anchor: 'middle', size: n ? 13 : 16, op: sk}) + txt(W / 2, sb + (n ? 44 : 50), 'to check the value of sources', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)', op: sk});
    read = cell('Book', R_BOOK) + cell('Berlin from', R_SEM) + cell('Sources', 'many') + cell('Taught', 'checking', true);
    label = `A dated strip: Leopold von Ranke launched his career with a book in ${R_BOOK} that used memoirs, diaries, letters, government papers and eyewitness accounts. From ${R_SEM} he taught in a seminar at the University of Berlin, where students learned how to check the value of sources.`;
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '4201', title: 'What happened, and how do we know', real: 'Historical thinking',
  intro: 'History is more than a list of dates. A historian builds an argument from records, and every record was made by someone, at some time, for some reason. So the first job is to check those three things.',
  remember: ['001', 'The harbor master reads three flags on a ship. What makes the flags mean "needs a pilot"?', [['The flags are bright, so they are easy to read', 0], ['Both sides agreed what each flag means', 1], ['The flags are old, so they must be right', 0]], 'A mark means what people agreed it means. Old marks are no more true than new ones. A record of the past is a mark too, so you need to know the deal behind it.'],
  cards: [
    ['box', 'hook', 1.5, 'The scene', 'A letter in a box', `<p>A box of old letters sits on a reading-room table. One letter says the water stood ${NW[LET_M]} metres up the mill wall. (The flood is made up, for this lesson.)</p><p>Is that what happened? Do not answer yet. Ask how you would know.</p>`],
    ['wall', 'guess', 1, 'Your guess first', `${LET_M} metres or ${NW[MEM_M]}?`, `<p>Two records of one flood disagree. A letter, written ${LET_DAYS} days after, says the water stood ${LET_M} metres (${LET_M} m) up the mill wall. A memoir, written ${MEM_YRS} years after, says ${MEM_M} m. Which goes in the history book?</p>`,
      {id: 'flood', correct: 'check', opts: [['letter', `${LET_M} m: the letter, written ${LET_DAYS} days after`], ['memoir', `${MEM_M} m: the memoir, with more detail`], ['check', 'Neither alone. Find a second record.']],
        ok: `Yes. One letter is one witness, however close. A second record that did not copy it makes the claim stronger.`,
        no: `Not quite. One record is one witness. A writer may have a reason to bend it, and an eyewitness may misremember. More detail is not more proof.`}],
    ['wall', 'reveal', 1.5, 'What to ask', 'Who wrote it, and why', `<p>The letter is the closest record, and that helps. It is still one person's word, and a writer can have a reason to bend the facts. In one small study, students judged old documents with confidence, while historians asked why each was written.</p><p>So ask who wrote it, when, and why. A record made at the time is a <b>primary source</b>. Checking who made a source, and why, is <b>source criticism</b>.</p>`],
    ['box', 'years', 1.3, 'Closer is not proof', 'An eyewitness who wrote late', `<p>Pliny the Younger was ${PLINY_AGE} when Vesuvius erupted in ${AR.year(ERUPT)}. He wrote to the historian Tacitus about it some ${GAP} years later. (CE counts the years up from year 1.)</p><p>His two letters are the only eyewitness account that survives. Close to the event, and still written long after it.</p>`],
    ['table', 'corroborate', 1.2, 'A third record', 'Two sheets, one check', `<p>A newspaper printed ${NEWS_DAYS} days after the flood also says ${LET_M} m. Lay tracing paper over the two and compare the words. Did the newspaper copy the letter?</p><p>If it did, you have one witness, not two. When independent records agree, and neither copied the other, the claim is stronger. This is <b>corroboration</b>.</p>`],
    ['shelf', 'pliny', 1.3, 'A date that lasted five centuries', 'The printed date', `<p>For more than five centuries, until about ${FOUND}, articles typically gave ${AUG_DAY} August for the eruption. That date came from a printed copy of Pliny's letter, made in ${COPY}, about ${com(KEEP)} years after the letter. Hand-copying lay in between.</p><p>In October ${FOUND}, Italian archaeologists found charcoal writing on a wall: "the ${CAL_DAY}th day before the <b>calends</b> of November". The calends was the first day of a Roman month, so that is ${OCT_DAY} October. It has been suggested as the most likely date, and it is still debated.</p>`],
    ['shelf', 'thucydides', 1.2, 'Someone who checked', 'Thucydides began with the war', `<p>Thucydides began to write when the war began, in ${AR.year(-THUC)}. (BCE counts the years back towards year 1.) He wanted to know "the exact truth" about it, and he used eyewitnesses, papers and interviews.</p><p>He is generally seen as one of the first true historians. Herodotus is known as the father of history.</p>`],
    ['shelf', 'ranke', 1.2, 'Checking in a seminar', 'Ranke taught the checking', `<p>In ${R_BOOK}, Leopold von Ranke launched his career with a book that used memoirs, diaries, letters, government papers and eyewitness accounts.</p><p>From ${R_SEM} he taught at the University of Berlin, in a seminar where students learned how to check the value of sources.</p>`],
    ['box', 'try', 1.2, 'Try it', 'Which record first?', `<p>A toll-book line from the week of the flood says the water was over the mill step. A town history from ${TOWN_YRS} years later says the mill was flooded. Which do you check first? What would you ask about each?</p><p>Start with the toll book, the closest record: ask who wrote it and why it was kept. Then ask the town history which records it was made from.</p>`, null, 'try'],
    ['box', 'names', 1.2, 'The real names', 'The words historians use', `<p>A record made at the time is a <b>primary source</b>. A book made later from other records is a <b>secondary source</b>.</p><p>Checking one record against another is <b>corroboration</b>. Asking who made a record, and why, is <b>source criticism</b>.</p>`],
    ['box', 'breaks', 1.3, 'Where the box stops', 'Where the box stops', `<p>This picture works for one letter in one box. It stops where no letter was kept. A missing letter does not mean nothing happened.</p><p>It also stops where a letter looks real but is forged, so you check it before you trust it. Even real papers are often torn, unclear and hard to read.</p>`]
  ],
  sheets: [['box', '4201A'], ['wall', '4201B'], ['table', '4201C'], ['shelf', '4201D']],
  prac: [
    [`A letter about the eruption was written some ${GAP} years after ${AR.year(ERUPT)}. The date printed for the eruption came from a copy printed in ${COPY}. About how many years lie between the letter and the printed copy?`, [`The letter: ${ERUPT} + ${GAP} = ${LETTER_YR} CE, about.`, `The printed copy: ${COPY}.`, `The gap: ${COPY} − ${LETTER_YR} = <b>${com(PRINT_GAP)}</b>, so about ${com(KEEP)} years.`, 'Count the copies in between, then ask what each one could have changed.']],
    [`The ${FOUND} writing says "the ${CAL_DAY}th day before the calends of November". Counting the calends as day 1, 1 November minus ___ days is ${OCT_DAY} October.`, `<b>${CAL_DAY - 1}.</b> Day 1 is 1 November, so day ${CAL_DAY} is ${CAL_DAY} − 1 = ${CAL_DAY - 1} days before it: 1 November − ${CAL_DAY - 1} days = ${OCT_DAY} October.`],
    [`A newspaper printed ${NEWS_DAYS} days after a flood says ${LET_M} m. A letter written ${LET_DAYS} days after says ${LET_M} m. A memoir written ${MEM_YRS} years later says ${MEM_M} m. Did you get two independent witnesses? What would you check next?`, `<b>Not yet.</b> If the newspaper copied the letter, there is one witness for ${LET_M} m, not two. Check the newspaper's words against the letter. Look for a record that copied neither, such as a toll book or a gauge reading. Until then, say the early records agree on ${LET_M} m. The memoir (${MEM_M} m, ${MEM_YRS} years later) needs a reason to be trusted.`]
  ],
  names: [['A record made at the time', 'Primary source.'], ['A book made later from other records', 'Secondary source.'], ['Checking one record against another', 'Corroboration.'], ['Asking who made a record, and why', 'Source criticism.'], ['The first day of a Roman month', 'The calends.']],
  sources: [
    ['Historical thinking (Wikipedia)', 'https://en.wikipedia.org/wiki/Historical_thinking'],
    ['Primary source (Wikipedia)', 'https://en.wikipedia.org/wiki/Primary_source'],
    ['Secondary source (Wikipedia)', 'https://en.wikipedia.org/wiki/Secondary_source'],
    ['Source criticism (Wikipedia)', 'https://en.wikipedia.org/wiki/Source_criticism'],
    ['Eruption of Mount Vesuvius in 79 (Wikipedia): Pliny, the 1508 copy, the 2018 writing', 'https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79'],
    ['Thucydides (Wikipedia)', 'https://en.wikipedia.org/wiki/Thucydides'],
    ['Peloponnesian War (Wikipedia): 431 to 404 BCE', 'https://en.wikipedia.org/wiki/Peloponnesian_War'],
    ['Leopold von Ranke (Wikipedia)', 'https://en.wikipedia.org/wiki/Leopold_von_Ranke'],
    ['Wineburg 1991, on the reading of historical texts (known only from summaries; not read in full)', 'https://marcuse.faculty.history.ucsb.edu/classes/2c/500/91WineburgReadingHistTexts.pdf']
  ],
  outro: 'Next door: 4202 Sources weighs primary and secondary records, 4203 Telling time looks at dates and calendars, and 2301 Is that really true? asks how to weigh any claim.'
};
buildPage(PAGE);
