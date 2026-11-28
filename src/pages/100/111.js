/* ---------- 111 Prices and interest: scenes ---------- */
const S = {};

/* Money is kept exact (BigInt fractions) and rounded to cents half-up only when shown, the way a till rounds.
   Every number on this page comes from the setup just below: the scenes, readouts, cards and answers all read it. */
const FR = (n, d = 1) => ({n: BigInt(n), d: BigInt(d)});
const fm = (a, b) => ({n: a.n * b.n, d: a.d * b.d});
const fa = (a, b) => ({n: a.n * b.d + b.n * a.d, d: a.d * b.d});
const fs = (a, b) => ({n: a.n * b.d - b.n * a.d, d: a.d * b.d});
const fv = (a, b) => ({n: a.n * b.d, d: a.d * b.n});
const fp = (a, k) => { let r = FR(1); for (let i = 0; i < k; i++) r = fm(r, a); return r; };
const fx = a => Number(a.n) / Number(a.d);
const rnd = (a, scale) => (2n * a.n * BigInt(scale) + a.d) / (2n * a.d);
const com = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const dec = (a, k) => { const m = 10n ** BigInt(k), t = rnd(a, m); return String(t / m) + '.' + String(t % m).padStart(k, '0'); };
const $c = a => '$' + com(rnd(a, 100n) / 100n) + '.' + String(rnd(a, 100n) % 100n).padStart(2, '0');
const $m = a => rnd(a, 100n) % 100n === 0n ? '$' + com(rnd(a, 100n) / 100n) : $c(a);
const $i = v => '$' + com(v);
const pct0 = a => rnd(a, 100n) + '%';
const pct1 = a => { const t = rnd(a, 1000n); return String(t / 10n) + '.' + String(t % 10n) + '%'; };

/* the box: $1,000 in, 5% of what is in it added at each year's end (a round number for the picture, not a real rate) */
const PRIN = 1000, RATE = 5, YRS = 10;
const GROW = FR(100 + RATE, 100);                       /* times 1.05 each year */
const bal = y => fm(FR(PRIN), fp(GROW, y));             /* in the box after y years */
const add = y => fm(bal(y - 1), FR(RATE, 100));         /* what year y adds */
const FLAT = PRIN * RATE / 100;                         /* the same $50 every year, taken from the start only */
const flat = y => PRIN + y * FLAT;
const DOUBLE = Math.log(2) / Math.log(1 + RATE / 100);  /* years for the box to double */
const FLATDBL = PRIN / FLAT;                            /* years for the $50-a-year way to double */
const RULE72 = 72 / RATE;
const LONG = [20, 30];
const balF = y => PRIN * Math.pow(1 + RATE / 100, y);   /* drawing only (fractional years) */
const GUESS_FLAT = String(flat(YRS)), GUESS_BOX = String(Math.round(fx(bal(YRS)))), GUESS_TWO = String(2 * PRIN);

/* the loan: borrow $1,000 at the same 5%, pay $100 at each year's end */
const BORROW = 1000, PAY = 100;
const owe = y => { let b = FR(BORROW); for (let i = 0; i < y; i++) b = fs(fm(b, GROW), FR(PAY)); return b; };

/* prices: say they rise 3% a year (also a round number for the picture) */
const INF = 3, PRICE = FR(100 + INF, 100), BASKET = 100;
const basket = fm(FR(BASKET), fp(PRICE, YRS));
const later = fv(FR(PRIN), fp(PRICE, YRS));             /* what $1,000 in 10 years buys, in today's money */
const real = fv(bal(YRS), fp(PRICE, YRS));              /* the box in today's prices */
const gainNom = fs(fv(bal(YRS), FR(PRIN)), FR(1)), gainReal = fs(fv(real, FR(PRIN)), FR(1));
const yearly = fv(GROW, PRICE);

/* stickers and tax */
const SHIRT = 40, OFF = 20, TAX = 10;
const offF = FR(100 - OFF, 100), taxF = FR(100 + TAX, 100), bothF = fm(offF, taxF);
const sale = fm(FR(SHIRT), offF), paid = fm(sale, taxF), taxed = fm(FR(SHIRT), taxF), paid2 = fm(taxed, offF);
const JACKET = 50, OFF2 = 20, MORE = 10;
const jOff = fm(FR(JACKET), FR(OFF2, 100)), j1 = fs(FR(JACKET), jOff);
const jMore = fm(j1, FR(MORE, 100)), j2 = fs(j1, jMore);
const jCut = fs(FR(1), fv(j2, FR(JACKET)));
const jWrong = fs(FR(JACKET), fm(FR(JACKET), FR(OFF2 + MORE, 100))), jMoreWrong = fm(FR(JACKET), FR(MORE, 100));

/* ups and downs */
const SWING = 20;
const up1 = fm(FR(PRIN), FR(100 + SWING, 100)), dn1 = fm(up1, FR(100 - SWING, 100));
const up2 = fm(dn1, FR(100 + SWING, 100)), dn2 = fm(up2, FR(100 - SWING, 100));
const swingNet = fs(FR(1), fm(FR(100 + SWING, 100), FR(100 - SWING, 100)));

/* practice */
const PB = 500, PR = 4, PY = 3;
const pb = y => fm(FR(PB), fp(FR(100 + PR, 100), y)), pbFlat = PB + PY * (PB * PR / 100);
const COAT = 200, COATOFF = 25;
const coatSale = fm(FR(COAT), FR(100 - COATOFF, 100)), coatPay = fm(coatSale, taxF), coatPay2 = fm(fm(FR(COAT), taxF), FR(100 - COATOFF, 100));
const QB = 2000, QR = 6, QY = 12;
const qb = fm(FR(QB), fp(FR(100 + QR, 100), QY)), qFlat = QB + QY * (QB * QR / 100), qMore = fs(qb, FR(qFlat));
const REM_PRICE = 50, REM_PCT = 20;

/* the co-op's locked savings box; yb is its bottom edge, lid lifts by o.lid, o.flip turns it over */
function box(cx, yb, w, o = {}) {
  const h = w * .5, x = cx - w / 2, lid = o.lid || 0;
  let g = `<g${o.flip ? ` transform="rotate(180 ${f1(cx)} ${f1(yb - h / 2)})"` : ''}>`;
  g += `<rect x="${f1(x)}" y="${f1(yb - h)}" width="${f1(w)}" height="${f1(h)}" rx="3" fill="var(--wood)" fill-opacity=".22" stroke="var(--ink)" stroke-width="1.6"/>`;
  g += seg(x + 4, yb - h * .62, x + w - 4, yb - h * .62, 'var(--ink)', 1, '', .45) + seg(x + 4, yb - h * .3, x + w - 4, yb - h * .3, 'var(--ink)', 1, '', .45);
  g += `<rect x="${f1(x - 4)}" y="${f1(yb - h - 14 - lid)}" width="${f1(w + 8)}" height="14" rx="3" fill="var(--wood)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.6"/>` + seg(cx - w * .18, yb - h - 7 - lid, cx + w * .18, yb - h - 7 - lid, 'var(--ink)', 2);
  g += `<rect x="${f1(cx - 9)}" y="${f1(yb - h - 3)}" width="18" height="16" rx="2" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.5"/>` + dot(cx, yb - h + 4, 'var(--ink)', 2.4);
  return g + '</g>';
}
/* a year-end bell, hung from (x, y) and swung by ang degrees */
function bell(x, y, r, ang) {
  return `<g transform="rotate(${f1(ang)} ${f1(x)} ${f1(y)})"><path d="M${f1(x - r)} ${f1(y + r * 1.5)}C${f1(x - r)} ${f1(y + r * .2)} ${f1(x - r * .55)} ${f1(y)} ${f1(x)} ${f1(y)}C${f1(x + r * .55)} ${f1(y)} ${f1(x + r)} ${f1(y + r * .2)} ${f1(x + r)} ${f1(y + r * 1.5)}Z" fill="var(--yel)" fill-opacity=".25" stroke="var(--yel)" stroke-width="1.6"/>`
    + seg(x - r * 1.25, y + r * 1.5, x + r * 1.25, y + r * 1.5, 'var(--yel)', 1.6) + dot(x, y + r * 1.85, 'var(--yel)', r * .2) + '</g>';
}
/* one bar per year, 0 to N-1; the amount reads up the bar */
function yearBars(vals, texts, vmax, k, o) {
  const N = vals.length, bw = (o.x1 - o.x0) / N, w = bw * .72, fs_ = o.n ? 10 : 12;
  let g = seg(o.x0 - 4, o.yb, o.x1 + 4, o.yb, 'var(--ink)', 1.6);
  vals.forEach((v, i) => {
    if (k < i / N) return;
    const h = v / vmax * o.hh, x = o.x0 + i * bw + (bw - w) / 2, tx = x + w / 2 + fs_ * .35, ty = o.yb - 8;
    g += MK.bar(x, o.yb - h, w, h, null, {col: o.col}) + `<text x="${f1(tx)}" y="${f1(ty)}" transform="rotate(-90 ${f1(tx)} ${f1(ty)})" font-size="${fs_}" fill="var(--ink)">${texts[i]}</text>` + txt(x + w / 2, o.yb + 16, i, {anchor: 'middle', size: fs_, fill: 'var(--quiet)'});
  });
  return g;
}
const range = N => Array.from({length: N}, (_, i) => i);
function wrapH(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }

S.jar = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  const cx = W * (n ? .34 : .3), yc = H * .8, bw = n ? 108 : 150, top = yc - bw * .5 - 14, rx = cx + bw / 2 + 36;
  if (step === 'hook') {
    const k = clamp(p / .8), a = clamp(k / .3), b = clamp((k - .3) / .25), c = clamp((k - .5) / .3);
    s += MK.counter(cx - bw / 2 - 30, cx + bw / 2 + 30, yc, 16) + box(cx, yc, bw, {lid: 14 * Math.sin(Math.PI * a)});
    if (a < 1) s += MK.note(lerp(cx - W * .24, cx - 30, ease(a)), lerp(H * .4, top - 22, ease(a)), 60, 28, $m(FR(PRIN)));
    s += bell(cx, H * .08, 16, b > 0 && b < 1 ? 20 * Math.sin(b * Math.PI * 4) : 0);
    if (b > 0) s += txt(cx + 34, H * .08 + 22, 'year 1 ends', {size: sz, fill: 'var(--quiet)'}) + MK.tag(cx + 40, H * .25, `${RATE}% a year`, {col: 'var(--rate)', textCol: 'var(--rate)', string: false, size: sz});
    if (c > 0 && c < 1) {
      const op = 1 - clamp((c - .85) / .15), yy = lerp(H * .08 + 40, top - 6, ease(c));
      [-8, 6, -3, 9, 0].forEach((dx, i) => s += MK.coin(cx + dx, yy - i * 5, 9, null, {col: 'var(--amt)', op}));
      s += txt(cx - 24, yy, '+' + $m(add(1)), {anchor: 'end', size: n ? 14 : 16, fill: 'var(--amt)', op});
    }
    const total = c >= 1 ? $m(bal(1)) : a >= 1 ? $m(FR(PRIN)) : '';
    if (total) s += txt(rx, H * .5, 'in the box', {size: sz, fill: 'var(--quiet)'}) + txt(rx, H * .5 + 28, total, {size: n ? 22 : 28, fill: 'var(--amt)'});
    if (k > .85) s += MK.tag(rx, H * .68, 'year 2: ?', {hatch: true, size: sz});
    s += txt(12, H * .965, n ? `${RATE}% is made up: a round number` : `${RATE}% is a round number for the picture, not a real rate`, {size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('You put in', $m(FR(PRIN))) + cell('Rate', `${RATE}% a year`) + cell('Year 1 adds', $m(add(1))) + cell('In the box', k > .8 ? $m(bal(1)) : '…', true);
    label = `The market co-op's locked savings box holds ${$m(FR(PRIN))}. At the year-end bell the co-op drops in ${$m(add(1))}, ${RATE} percent of the box, and the box holds ${$m(bal(1))}.`;
  } else if (step === 'guess') {
    const x0 = W * .08, x1 = W * .92, y = H * .22;
    s += MK.rule(x0, x1, y, 0, YRS, {step: 1, lab: 1, size: n ? 11 : 13}) + txt(x0, y - 22, 'years in the box', {size: sz, fill: 'var(--quiet)'});
    s += MK.counter(cx - bw / 2 - 30, cx + bw / 2 + 30, yc, 16) + box(cx, yc, bw);
    s += txt(rx, H * .5, 'in the box', {size: sz, fill: 'var(--quiet)'}) + MK.tag(rx, H * .6, `year ${YRS}: ?`, {hatch: true, size: sz + 2});
    s += txt(rx, H * .72, `${$m(FR(PRIN))} in the box`, {size: sz - 1, fill: 'var(--quiet)'}) + txt(rx, H * .72 + 18, `+${RATE}% of it each year`, {size: sz - 1, fill: 'var(--quiet)'});
    read = cell('You put in', $m(FR(PRIN))) + cell('Rate', `${RATE}% a year`) + cell('Years', YRS) + cell('In the box', '?', true);
    label = `A locked savings box with ${$m(FR(PRIN))} in it and a ruler of ${YRS} years; the total after ${YRS} years is hatched as unknown.`;
  } else if (step === 'reveal') {
    const k = clamp(p / .75), N = YRS + 1, x0 = n ? 18 : W * .06, x1 = W - (n ? 14 : 96), yb = H * .78, hh = H * .5, vmax = 1700, bwid = (x1 - x0) / N;
    const vals = range(N).map(i => fx(bal(i))), texts = range(N).map(i => $c(bal(i)));
    s += yearBars(vals, texts, vmax, k, {x0, x1, yb, hh, n, col: 'var(--amt)'});
    const Y = v => yb - v / vmax * hh, C = i => x0 + i * bwid + bwid / 2, m = Math.min(N - 1, Math.floor(k * N));
    let d = ''; for (let i = 0; i <= m; i++) d += (i ? 'L' : 'M') + f1(C(i)) + ' ' + f1(Y(flat(i)));
    s += `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/>`;
    const ly = H * .07, lh = n ? 17 : 22;
    s += `<rect x="${f1(x0)}" y="${f1(ly - 9)}" width="16" height="12" fill="var(--amt)" fill-opacity=".25" stroke="var(--amt)" stroke-width="1.5"/>` + txt(x0 + 24, ly + 2, `${RATE}% of the whole box each year`, {size: n ? 11 : 14});
    s += seg(x0, ly + lh - 3, x0 + 16, ly + lh - 3, 'var(--ink)', 2, '5 3') + txt(x0 + 24, ly + lh + 2, `the same ${$m(FR(FLAT))} each year`, {size: n ? 11 : 14});
    if (k > .95) {
      const g1 = Y(flat(YRS)), g2 = Y(fx(bal(YRS))), gx = C(YRS) + bwid * .45, gap = fs(bal(YRS), FR(flat(YRS)));
      s += seg(gx, g1, gx, g2, 'var(--amt)', 2) + seg(gx - 4, g1, gx + 4, g1, 'var(--amt)', 2) + seg(gx - 4, g2, gx + 4, g2, 'var(--amt)', 2);
      s += n ? txt(gx, g2 - 8, `gap ${$c(gap)}`, {anchor: 'end', size: 12, fill: 'var(--amt)'}) : txt(gx + 10, (g1 + g2) / 2 + 4, `gap ${$c(gap)}`, {size: 14, fill: 'var(--amt)'});
    }
    const gv = G['111-box'];
    if (k > .95 && gv && gv !== GUESS_BOX) s += txt(W / 2, H * .975, gv === GUESS_FLAT ? `Your ${$i(flat(YRS))}: the same ${$m(FR(FLAT))} every year.` : `Doubling takes ${DOUBLE.toFixed(1)} years, so ${YRS} is too soon.`, {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'});
    read = cell('Year 2 adds', $m(add(2))) + cell(`Year ${YRS} adds`, $m(add(YRS))) + cell(`Box, year ${YRS}`, $m(bal(YRS)), true) + cell(`${$m(FR(FLAT))} a year`, $m(FR(flat(YRS))));
    label = `Ten bars show the box after each year, from ${$c(bal(0))} to ${$c(bal(YRS))}, against a dashed line that adds ${$m(FR(FLAT))} a year and reaches ${$c(FR(flat(YRS)))}.`;
  } else if (step === 'years') {
    const k = clamp(p / .8), K = 30 * k, x0 = n ? 22 : W * .08, x1 = W - (n ? 22 : 36), yb = H * .84, ytop = H * .22, vmax = 4500;
    const X = MK.X(x0, x1, 0, 30), Y = v => yb - v / vmax * (yb - ytop);
    s += MK.rule(x0, x1, yb, 0, 30, {step: 5, lab: 1, size: n ? 11 : 13}) + txt(x1, yb - 12, 'years', {anchor: 'end', size: n ? 11 : 13, fill: 'var(--quiet)'});
    let d1 = '', d2 = ''; for (let t = 0; t <= K + 1e-9; t += .5) { d1 += (t ? 'L' : 'M') + f1(X(t)) + ' ' + f1(Y(balF(t))); d2 += (t ? 'L' : 'M') + f1(X(t)) + ' ' + f1(Y(flat(t))); }
    s += `<path d="${d1}" fill="none" stroke="var(--amt)" stroke-width="2.4"/><path d="${d2}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/>`;
    if (K >= FLATDBL) s += seg(x0, Y(2 * PRIN), X(FLATDBL), Y(2 * PRIN), 'var(--quiet)', 1.2, '2 4') + dot(X(DOUBLE), Y(2 * PRIN), 'var(--amt)', 5) + dot(X(FLATDBL), Y(2 * PRIN), 'var(--ink)', 5);
    [YRS, ...LONG].forEach(t => {
      if (K < t) return;
      s += dot(X(t), Y(balF(t)), 'var(--amt)', 4.5) + dot(X(t), Y(flat(t)), 'var(--ink)', 4.5);
      s += txt(X(t) - 8, Y(balF(t)) - 10, $c(bal(t)), {anchor: 'end', size: n ? 11 : 14, fill: 'var(--amt)'}) + txt(X(t) - 8, Y(flat(t)) + 20, $c(FR(flat(t))), {anchor: 'end', size: n ? 11 : 14, fill: 'var(--ink)'});
    });
    const lx = x0 + 6, ly = H * .08, lh = n ? 18 : 24;
    s += seg(lx, ly - 4, lx + 22, ly - 4, 'var(--amt)', 2.4) + txt(lx + 30, ly, `the box: doubles in ${DOUBLE.toFixed(1)} years`, {size: n ? 11 : 14, fill: 'var(--amt)'});
    s += seg(lx, ly + lh - 4, lx + 22, ly + lh - 4, 'var(--ink)', 2, '5 3') + txt(lx + 30, ly + lh, `${$m(FR(FLAT))} a year: doubles in ${FLATDBL} years`, {size: n ? 11 : 14});
    read = cell(`Year ${YRS} adds`, $m(add(YRS))) + cell(`${LONG[0]} years`, $c(bal(LONG[0]))) + cell(`${LONG[1]} years`, $c(bal(LONG[1]))) + cell('Doubles in', `${DOUBLE.toFixed(1)} years`, true);
    label = `Two curves over 30 years: the box reaches ${$c(bal(LONG[0]))} at 20 years and ${$c(bal(LONG[1]))} at 30, while adding ${$m(FR(FLAT))} a year reaches ${$c(FR(flat(LONG[0])))} and ${$c(FR(flat(LONG[1])))}. The box doubles in ${DOUBLE.toFixed(1)} years, the other way in ${FLATDBL}.`;
  }
  return {svg: s, read, label};
};

S.tags = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  const m = n ? 8 : W * .05, sw = (W - 2 * m) / 5, iw = sw - (n ? 10 : 18), C = i => m + sw * (i + .5), ch = n ? 30 : 36;
  const chip = (i, y, t) => `<rect x="${f1(C(i) - iw / 2)}" y="${f1(y - 14)}" width="${f1(iw)}" height="28" rx="14" fill="var(--fam)" fill-opacity=".2" stroke="var(--fam)" stroke-width="1.5"/>` + txt(C(i), y + 5, t, {anchor: 'middle', size: sz, fill: 'var(--ink)'});
  const money = (i, y, t) => MK.note(C(i) - iw / 2, y - ch / 2, iw, ch, t);
  if (step === 'mult') {
    const k = clamp(p / .8), rows = [[H * .36, `${OFF}% off first, then ${TAX}% tax`, ['$' + SHIRT, '×' + dec(offF, 2), $c(sale), '×' + dec(taxF, 2), $c(paid)]], [H * .66, `${TAX}% tax first, then ${OFF}% off`, ['$' + SHIRT, '×' + dec(taxF, 2), $c(taxed), '×' + dec(offF, 2), $c(paid2)]]];
    s += txt(W / 2, H * .08, `a ${$i(SHIRT)} shirt: percent off and on are times`, {anchor: 'middle', size: n ? 12 : 16});
    rows.forEach(([y, cap, it], r) => {
      const t0 = r * .4; s += txt(m, y - 34, cap, {size: n ? 11 : 13, fill: 'var(--quiet)'});
      it.forEach((v, i) => {
        if (k < t0 + i * .08) return;
        if (i) s += seg(C(i - 1) + iw / 2 + 1, y, C(i) - iw / 2 - 1, y, 'var(--quiet)', 1.2);
        s += i === 0 ? MK.tag(C(0) - iw / 2, y, v, {w: iw, size: sz, string: false}) : i % 2 ? chip(i, y, v) : money(i, y, v);
      });
    });
    if (k > .78) s += txt(W / 2, H * .92, `either way: times ${dec(bothF, 2)}, you pay ${$c(paid)}`, {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--amt)'});
    read = cell('Start', $i(SHIRT)) + cell(`Off ${OFF}%`, '×' + dec(offF, 2)) + cell(`Plus ${TAX}%`, '×' + dec(taxF, 2)) + cell('You pay', k > .7 ? $c(paid) : '…', true);
    label = `A ${$i(SHIRT)} shirt priced two ways: ${OFF} percent off then ${TAX} percent tax, or tax then the discount. Both multiply by ${dec(bothF, 2)} and give ${$c(paid)}.`;
  } else if (step === 'try') {
    const k = clamp((p - .1) / .6), bx = n ? 24 : W * .1, by = H * .88, bwid = n ? W - 48 : W * .52, hh = H * (n ? .56 : .62), vmax = 70, Y = v => by - v / vmax * hh, cw = bwid / 3;
    const vals = [[fx(FR(JACKET)), $c(FR(JACKET)), 'sticker price'], [fx(j1), $c(j1), `−${OFF2}%`], [fx(j2), $c(j2), `−${MORE}% more`]];
    vals.forEach(([v, t, l], i) => {
      if (k < i * .3) return; const x = bx + i * cw + cw * .18, w = cw * .64;
      s += `<rect x="${f1(x)}" y="${f1(Y(v))}" width="${f1(w)}" height="${f1(by - Y(v))}" fill="${i === 2 ? 'var(--amt)' : 'var(--fam)'}" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.2"/>` + txt(x + w / 2, Y(v) - 8, t, {anchor: 'middle', size: n ? 12 : 15}) + txt(x + w / 2, by + 18, l, {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    });
    if (k > .9) s += seg(bx, Y(fx(jWrong)), bx + bwid, Y(fx(jWrong)), 'var(--no)', 1.4, '5 4');
    const tx = n ? 12 : W * .62, ty = n ? H * .08 : H * .24, rh = n ? 17 : 28;
    [[`${OFF2}% of ${$i(JACKET)} = ${$m(jOff)} off`, 'var(--ink)', .25], [`${MORE}% of ${$m(j1)} = ${$m(jMore)} off`, 'var(--ink)', .55], [`you pay ${$c(j2)}: ${pct0(jCut)} off`, 'var(--amt)', .85], [`not ${$c(jWrong)}: that adds ${OFF2}% + ${MORE}%`, 'var(--no)', .92]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 14, fill: c}); });
    read = cell('Sticker', $i(JACKET)) + cell('First', `${OFF2}% off`) + cell('Then', `${MORE}% off`) + cell('You pay', k > .8 ? $c(j2) : '…', true);
    label = `A ${$i(JACKET)} jacket with a ${OFF2} percent sticker and ${MORE} percent more off: ${$c(j1)}, then ${$c(j2)}, which is ${pct0(jCut)} off, not ${$c(jWrong)}.`;
  }
  return {svg: s, read, label};
};

S.debt = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'loan') {
    const k = clamp(p / .8), N = YRS + 1, x0 = n ? 18 : W * .06, x1 = W - (n ? 14 : W * .06), yb = H * .82, hh = H * .5;
    const yr = Math.min(YRS, Math.floor(k * N));
    s += yearBars(range(N).map(i => fx(owe(i))), range(N).map(i => $c(owe(i))), BORROW, k, {x0, x1, yb, hh, n, col: 'var(--amt)'});
    s += txt(x0, H * .07, `borrow ${$m(FR(BORROW))} at ${RATE}%, pay ${$m(FR(PAY))} at each year's end`, {size: n ? 11 : 16});
    s += txt(x0, H * .07 + (n ? 20 : 28), `year ${yr}: paid ${$m(FR(PAY * yr))}, still owe ${$c(owe(yr))}`, {size: n ? 12 : 16, fill: 'var(--amt)'});
    s += txt(x0, H * .965, n ? 'bars: what you still owe' : 'each bar is what you still owe after that year', {size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Borrowed', $m(FR(BORROW))) + cell('Pay a year', $m(FR(PAY))) + cell(`Paid in ${YRS}`, $m(FR(PAY * YRS))) + cell('Still owe', k > .9 ? $c(owe(YRS)) : '…', true);
    label = `Bars show a ${$m(FR(BORROW))} loan at ${RATE} percent with ${$m(FR(PAY))} paid at each year's end: after ${YRS} payments you have paid ${$m(FR(PAY * YRS))} and still owe ${$c(owe(YRS))}.`;
  } else if (step === 'inflation') {
    const k = clamp(p / .8), a = clamp(k / .35), b = clamp((k - .3) / .3), c = clamp((k - .55) / .4), x0 = n ? 26 : W * .1, x1 = W - (n ? 44 : W * .12);
    const shown = a >= 1 ? $c(basket) : '$' + lerp(BASKET, fx(basket), ease(a)).toFixed(2);
    s += txt(x0 - 14, H * .06, `a basket of goods: prices up ${INF}% a year (made up)`, {size: n ? 11 : 14, fill: 'var(--quiet)'});
    s += MK.sack(x0 - 8, H * .11, n ? 36 : 50, n ? 38 : 52, null) + MK.tag(x0 + (n ? 62 : 90), H * .2, $i(BASKET), {size: sz}) + seg(x0 + (n ? 126 : 184), H * .2, x0 + (n ? 156 : 230), H * .2, 'var(--quiet)', 1.6) + txt(x0 + (n ? 141 : 207), H * .2 - 7, `${YRS} yrs`, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    if (a > 0) s += MK.tag(x0 + (n ? 164 : 244), H * .2, shown, {size: sz, hi: a >= 1, col: a >= 1 ? 'var(--amt)' : 'var(--ink)'});
    const ry = H * .52, R = MK.X(x0, x1, 0, 1000);
    s += MK.rule(x0, x1, ry, 0, 1000, {step: 500, lab: 1, size: n ? 11 : 13, fmt: v => $i(v)});
    if (b > 0) {
      const xa = R(fx(later)), xb = R(PRIN);
      s += dot(xa, ry, 'var(--amt)', 6) + dot(xb, ry, 'var(--ink)', 6) + MK.bracket(xa, xb, ry - 16, null) + txt(xb, ry - 26, n ? `buys what ${$c(later)} buys now` : `${$i(PRIN)} in ${YRS} years buys what ${$c(later)} buys now`, {anchor: 'end', size: n ? 11 : 13, fill: 'var(--amt)', op: b});
    }
    if (c > 0) {
      const bw2 = x1 - x0, vm = fx(bal(YRS)), hgt = n ? 22 : 28, y1 = H * .72, y2 = H * .86;
      s += txt(x0, y1 - 6, `the box as it says: +${pct1(gainNom)}`, {size: n ? 11 : 13, fill: 'var(--quiet)'}) + MK.bar(x0, y1, bw2 * fx(bal(YRS)) / vm * c, hgt, c > .9 ? $c(bal(YRS)) : null, {size: n ? 12 : 15});
      if (c > .6) s += txt(x0, y2 - 6, `in today's prices: +${pct1(gainReal)}`, {size: n ? 11 : 13, fill: 'var(--quiet)'}) + MK.bar(x0, y2, bw2 * fx(real) / vm * clamp((c - .6) / .4), hgt, c > .95 ? $c(real) : null, {size: n ? 12 : 15, col: 'var(--fam)'});
    }
    read = cell('Basket', k > .3 ? $c(basket) : '…') + cell('Buys now', k > .6 ? $c(later) : '…') + cell('Box, real', k > .9 ? $c(real) : '…', true) + cell('Real gain', k > .9 ? pct1(gainReal) : '…');
    label = `With prices rising ${INF} percent a year, a ${$i(BASKET)} basket costs ${$c(basket)} after ${YRS} years, so ${$i(PRIN)} then buys what ${$c(later)} buys now. The box's ${$c(bal(YRS))} is worth ${$c(real)} in today's prices: a gain of ${pct1(gainReal)}, not ${pct1(gainNom)}.`;
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .12;
    const rows = [['Babylon, about 2000 to 1700 BCE', 'A clay tablet may be the first record of a compound-interest problem', 'var(--ink)'], ['About 1340', 'Pegolotti, a Florentine merchant, writes a table of compound interest', 'var(--ink)'], ['1494', `Pacioli gives the rule of 72: years to double = 72 ÷ rate. 72 ÷ ${RATE} = ${RULE72.toFixed(1)}`, 'var(--amt)'], ['1683', 'Jacob Bernoulli is credited with introducing the number e, asking how money grows when interest is added more and more often', 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .2) return; const parts = wrapH(b, n ? 46 : 70); s += txt(tx, y, a, {size: n ? 13 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx, y + (n ? 15 : 22) + j * (n ? 14 : 20), ln, {size: n ? 11 : 15, fill: c})); y += (n ? 15 : 22) + parts.length * (n ? 14 : 20) + (n ? 10 : 18); });
    read = cell('Babylon', 'about 2000 BCE') + cell('Pegolotti', 'about 1340') + cell('Rule of 72', 1494) + cell('Bernoulli', 1683, true);
    label = 'A timeline: a Babylonian clay tablet from about 2000 to 1700 BCE, Pegolotti\'s table around 1340, Pacioli\'s rule of 72 in 1494, and Bernoulli in 1683.';
  } else if (step === 'break') {
    const k = clamp(p / .75), bx = n ? 20 : W * .08, by = H * .84, bwid = n ? W - 40 : W * .5, hh = H * .5, vmax = 1300, Y = v => by - v / vmax * hh, cw = bwid / 5;
    const vals = [FR(PRIN), up1, dn1, up2, dn2], labs = ['start', `+${SWING}%`, `−${SWING}%`, `+${SWING}%`, `−${SWING}%`];
    vals.forEach((a, i) => { if (k < i * .2) return; const v = fx(a), x = bx + i * cw + cw * .12, w = cw * .76; s += `<rect x="${f1(x)}" y="${f1(Y(v))}" width="${f1(w)}" height="${f1(by - Y(v))}" fill="${i % 2 ? 'var(--fam)' : 'var(--amt)'}" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.2"/>` + txt(x + w / 2, Y(v) - 8, $m(a), {anchor: 'middle', size: n ? 10 : 14}) + txt(x + w / 2, by + 18, labs[i], {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'}); });
    s += seg(bx, Y(PRIN), bx + bwid, Y(PRIN), 'var(--ink)', 1.2, '5 4');
    const tx = n ? 12 : W * .62, ty = n ? H * .08 : H * .24, rh = n ? 17 : 28;
    [[`up ${SWING}%: ${$m(up1)}`, 'var(--ink)', .2], [`down ${SWING}%: ${$m(dn1)}, ${$m(fs(FR(PRIN), dn1))} short`, 'var(--ink)', .4], [`two such years: ${$c(dn2)}`, 'var(--amt)', .85], ['each % is of what you have now', 'var(--quiet)', .85]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 14, fill: c}); });
    read = cell('Start', $m(FR(PRIN))) + cell(`Up ${SWING}%`, $m(up1)) + cell(`Down ${SWING}%`, k > .4 ? $m(dn1) : '…', true) + cell('Net', k > .4 ? `−${pct0(swingNet)}` : '…');
    label = `A pile of ${$m(FR(PRIN))} rises ${SWING} percent to ${$m(up1)} and falls ${SWING} percent to ${$m(dn1)}; a second such year leaves ${$c(dn2)}. The percents do not cancel.`;
  } else if (step === 'names') {
    const tx = n ? 12 : W * .1, ty = H * .3, rh = n ? 22 : 32;
    s += txt(W / 2, H * .14, 'A = P × (1 + r)^t', {anchor: 'middle', size: n ? 26 : 36, fill: 'var(--ink)'});
    [['P', `principal: the money you start with, ${$m(FR(PRIN))}`, 'var(--amt)'], ['r', `interest rate: the yearly percent, ${RATE}%`, 'var(--rate)'], ['1 + r', `growth factor: ${dec(GROW, 2)}`, 'var(--fam)'], ['t', `years: ${YRS}`, 'var(--ink)'], ['A', `the box after t years: ${$c(bal(YRS))}`, 'var(--amt)']].forEach(([a, b, c], i) => { s += txt(tx, ty + i * rh, a, {size: n ? 14 : 18, fill: c}) + txt(tx + (n ? 46 : 70), ty + i * rh, b, {size: n ? 11 : 15, fill: 'var(--ink)'}); });
    read = cell('Start', 'principal') + cell('Yearly percent', 'rate') + cell('Each year', `× ${dec(GROW, 2)}`) + cell('After t years', $m(bal(YRS)), true);
    label = `The formula A equals P times 1 plus r, to the power t, labelled with the box's numbers: P is ${$m(FR(PRIN))}, r is ${RATE} percent, t is ${YRS} years and A is ${$c(bal(YRS))}.`;
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '111', title: 'Prices and interest', real: 'Money and financial math',
  intro: 'A price tag, a savings box and a loan all work the same way: a percent of what you have right now. Money changes by multiplying, so each change builds on the last one instead of adding the same amount.',
  remember: ['104', `A ${$i(REM_PRICE)} shirt has a ${REM_PCT}% sticker. How much is ${REM_PCT}% of ${$i(REM_PRICE)}?`, [[$i(REM_PRICE * REM_PCT / 100 / 2), 0], [$i(REM_PRICE * REM_PCT / 100), 1], [$i(REM_PCT), 0]], `${REM_PCT}% is ${REM_PCT} hundredths, 0.${REM_PCT}. 0.${REM_PCT} × ${REM_PRICE} = ${REM_PRICE * REM_PCT / 100}. Finding a percent of a price is the move this page keeps using.`],
  cards: [
    ['jar', 'hook', 1.5, 'The scene', 'A box that adds to itself', `<p>The market co-op keeps ${$m(FR(PRIN))} of your money in a locked box. At each year's end it adds ${RATE}% of what is in the box.</p><p>Year 1: ${RATE}% of ${$m(FR(PRIN))} is ${$m(add(1))}, so the box holds ${$m(bal(1))}. What will year 2 add?</p>`],
    ['jar', 'guess', 1, 'Your guess first', 'Ten years in the box', `<p>${$m(FR(PRIN))} sits in the box. Each year the co-op adds ${RATE}% of what is in the box. You leave it alone for ${YRS} years.</p><p>How much is in the box?</p>`, {id: 'box', correct: GUESS_BOX, opts: [[GUESS_FLAT, $i(flat(YRS))], [GUESS_BOX, `About ${$i(GUESS_BOX)}`], [GUESS_TWO, $i(2 * PRIN)]], ok: `Yes, about ${$i(GUESS_BOX)}. Each year the ${RATE}% is taken from a bigger box, so each year adds more than the last.`, no: `Not quite. It is about ${$i(GUESS_BOX)}. The ${RATE}% is taken from what is in the box now, and that grows: year 1 adds ${$m(add(1))}, year ${YRS} adds ${$m(add(YRS))}. (The same ${$m(FR(FLAT))} every year would give ${$i(flat(YRS))}.)`}],
    ['jar', 'reveal', 1.5, 'Watch the box', 'Interest on interest', `<p>Year 2 adds ${RATE}% of ${$m(bal(1))}, which is ${$m(add(2))}, not ${$m(FR(FLAT))}. The extra money is called <b>interest</b>, and now the interest earns interest too.</p><p>After ${YRS} years: ${$c(bal(YRS))}, against ${$i(flat(YRS))} for ${$m(FR(FLAT))} a year. Studies find a tendency to guess too low here.</p>`],
    ['jar', 'years', 1.3, 'Give it time', 'Longer, and faster', `<p>The extra grows: ${$m(add(1))} in year 1, ${$m(add(YRS))} in year ${YRS}. After ${LONG[0]} years the box holds ${$c(bal(LONG[0]))} (the ${$m(FR(FLAT))}-a-year way: ${$i(flat(LONG[0]))}). After ${LONG[1]}: ${$c(bal(LONG[1]))} (${$i(flat(LONG[1]))}).</p><p>The box doubles in about ${DOUBLE.toFixed(1)} years. Adding ${$m(FR(FLAT))} a year takes ${FLATDBL} years.</p>`],
    ['tags', 'mult', 1.3, 'Percent is a times', 'Off and on are times', `<p>A ${$i(SHIRT)} shirt, ${OFF}% off: you keep ${100 - OFF}%, so times ${dec(offF, 2)}. ${$i(SHIRT)} × ${dec(offF, 2)} = ${$c(sale)}. Add ${TAX}% tax: times ${dec(taxF, 2)}, ${$c(paid)}.</p><p>Swap the order and it is still ${$c(paid2)}: both ways are times ${dec(bothF, 2)}. The box is the same: "adds ${RATE}%" means times ${dec(GROW, 2)}, every year.</p>`],
    ['tags', 'try', 1.3, 'Try it', 'Two stickers', `<p>Before you scroll: a ${$i(JACKET)} jacket has a ${OFF2}% off sticker. At the till you get ${MORE}% off on top. What do you pay?</p><p>${$c(j2)}: ${pct0(jCut)} off. The second sticker is ${MORE}% of ${$m(j1)} (${$m(jMore)}), not of ${$i(JACKET)} (${$m(jMoreWrong)}). Adding ${OFF2}% + ${MORE}% to get ${$c(jWrong)} is the tempting slip.</p>`, null, 'try'],
    ['debt', 'loan', 1.3, 'The other way', 'Borrowing is the box turned over', `<p>Borrow ${$m(FR(BORROW))} at ${RATE}% a year, and pay ${$m(FR(PAY))} at each year's end. The ${RATE}% lands on what you still owe.</p><p>After ${YRS} payments you have paid ${$m(FR(PAY * YRS))} and still owe ${$c(owe(YRS))}. Same multiplying, now working against you.</p>`],
    ['debt', 'inflation', 1.3, 'Prices drift', 'Money that buys less', `<p>Say prices rise ${INF}% a year (made up, like the ${RATE}%). In ${YRS} years a ${$i(BASKET)} basket costs ${$c(basket)}, so ${$i(PRIN)} then buys what ${$c(later)} buys now.</p><p>The box's ${$c(bal(YRS))} buys what ${$c(real)} buys now: a gain of ${pct1(gainReal)}, not ${pct1(gainNom)}. Each year: ${dec(GROW, 2)} ÷ ${dec(PRICE, 2)} = ${dec(yearly, 4)}, a little under 2%.</p>`],
    ['hist', 'history', 1.2, 'A little history', 'An old problem', `<p>A clay tablet from Babylon, from about 2000 to 1700 BCE, may be the first record of a compound-interest problem.</p><p>In 1494 Pacioli's book gives the <b>rule of 72</b>: divide 72 by the rate to get the years to double. At ${RATE}%: 72 ÷ ${RATE} = ${RULE72.toFixed(1)} (exact: ${DOUBLE.toFixed(1)}).</p>`],
    ['hist', 'break', 1.3, 'Where the picture stops', 'A promise is not a guess', `<p>The ${RATE}% once a year and the ${INF}% for prices are made up. Real rates and prices move, and real accounts may add interest more often, so a future total is an estimate.</p><p>Ups and downs do not cancel: ${$m(FR(PRIN))} up ${SWING}% is ${$m(up1)}, then down ${SWING}% is ${$m(dn1)}. Two such years: ${$c(dn2)}.</p>`],
    ['hist', 'names', 1.1, 'Now the real names', 'Interest and friends', `<p>Start money: <b>principal</b>, P. Yearly percent: <b>interest rate</b>, r. Same ${$m(FR(FLAT))} each year: <b>simple interest</b>. ${RATE}% of the whole box: <b>compound interest</b>. Prices drifting up: <b>inflation</b>.</p><p class="formula">A = P × (1 + r)<sup>t</sup></p><p>A is the box after t years. ${dec(GROW, 2)}<sup>${YRS}</sup> means ${YRS} copies of ${dec(GROW, 2)} multiplied together, so ${$m(FR(PRIN))} × ${dec(GROW, 2)}<sup>${YRS}</sup> = ${$c(bal(YRS))}.</p>`]
  ],
  sheets: [['jar', '111A'], ['tags', '111B'], ['debt', '111C'], ['hist', '111D']],
  prac: [
    [`You put ${$i(PB)} in a box that adds ${PR}% of the balance each year. How much after ${PY} years?`, [`Each year multiplies by ${dec(FR(100 + PR, 100), 2)}.`, `Year 1: ${$i(PB)} × ${dec(FR(100 + PR, 100), 2)} = ${$m(pb(1))}. Year 2: ${$m(pb(1))} × ${dec(FR(100 + PR, 100), 2)} = ${$m(pb(2))}. Year 3: ${$m(pb(2))} × ${dec(FR(100 + PR, 100), 2)} = ${dec(pb(3), 3)}.`, `<b>${$c(pb(3))}.</b> Adding the same ${$i(PB * PR / 100)} each year gives ${$i(pbFlat)}, so ${$c(fs(pb(3), FR(pbFlat)))} is interest on interest.`]],
    [`A ${$i(COAT)} jacket is ${COATOFF}% off, then ${TAX}% tax is added at the till. What do you pay? Finish: ${COATOFF}% off is times ${dec(FR(100 - COATOFF, 100), 2)}, so ${$i(COAT)} × ${dec(FR(100 - COATOFF, 100), 2)} = ${$m(coatSale)}. Tax is times ___.`, `<b>${$c(coatPay)}.</b> Tax is times ${dec(taxF, 2)}: ${$m(coatSale)} × ${dec(taxF, 2)} = ${$c(coatPay)}. Tax first gives the same: ${$i(COAT)} × ${dec(taxF, 2)} × ${dec(FR(100 - COATOFF, 100), 2)} = ${$c(coatPay2)}.`],
    [`${$i(QB)} earns ${QR}% a year, added to the balance. About how much after ${QY} years? Is that more or less than the same ${QR}% of ${$i(QB)} added every year?`, `<b>${$c(qb)}.</b> The same-amount way is ${$i(QB)} + ${QY} × ${$i(QB * QR / 100)} = <b>${$i(qFlat)}</b>, so the box is ${$c(qMore)} ahead. Check with the rule of 72: 72 ÷ ${QR} = ${72 / QR} years to double, and ${$i(QB)} doubled is ${$i(2 * QB)}, a little under ${$c(qb)}.`]
  ],
  names: [['The money you start with', 'Principal, P.'], ['The yearly percent', 'Interest rate, r.'], ['The extra money the box adds', 'Interest.'], [`The same ${$m(FR(FLAT))} every year`, 'Simple interest.'], [`${RATE}% of the whole box every year`, 'Compound interest.'], [`Times ${dec(GROW, 2)} each year`, 'Growth factor, 1 + r.'], ['Prices drifting up', 'Inflation.'], ['What you still owe', 'The balance of a loan.'], ['72 ÷ the rate, for years to double', 'The rule of 72.']],
  sources: [
    ['Compound interest: the Babylonian tablet, Pegolotti and Pacioli (Wikipedia)', 'https://en.wikipedia.org/wiki/Compound_interest'],
    ['e (mathematical constant): Bernoulli and interest, 1683 (Wikipedia)', 'https://en.wikipedia.org/wiki/E_(mathematical_constant)'],
    ['Rule of 72 (Wikipedia)', 'https://en.wikipedia.org/wiki/Rule_of_72'],
    ['Exponential growth: exponential growth bias, the tendency to underestimate compound growth (Wikipedia)', 'https://en.wikipedia.org/wiki/Exponential_growth']
  ],
  outro: 'Next door: 107 Multiplying by itself and 209 Growing by a factor are the same repeated multiplying, 413 Growing by how much you have follows the number e, and 110 Very big, very small makes big totals easy to size up.'
};
buildPage(PAGE);
