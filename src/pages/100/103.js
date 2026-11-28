/* ---------- 103 Parts of a whole: scenes ---------- */
const S = {};
const range = k => [...Array(Math.max(0, k)).keys()];
/* a block of mince cut into n equal slabs, the first one pulled out */
function block(x, y, w, h, n, pull, lab, o = {}) {
  let g = ''; const sw = w / n;
  for (let i = 0; i < n; i++) { const dx = i === 0 ? -pull : 0; g += `<rect x="${f1(x + i * sw + dx)}" y="${f1(y)}" width="${f1(sw)}" height="${f1(h)}" fill="${i === 0 ? 'var(--red)' : 'var(--wood)'}" fill-opacity="${i === 0 ? .3 : .12}" stroke="var(--ink)" stroke-width="1.3"/>`; }
  g += txt(x + w / 2, y - 10, lab, {anchor: 'middle', size: o.size || 14, fill: 'var(--quiet)'});
  return g;
}

S.wheel = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'hook') {
    const bw = Math.min(W * .7, 420), bx = (W - bw) / 2 + (n ? 14 : 30), bh = n ? 40 : 56, k = ease((p - .1) / .5);
    s += block(bx, H * .2, bw, bh, 4, k * (n ? 18 : 30), '1 pound cut into 4: a quarter each', {size: sz}) + block(bx, H * .2 + bh + (n ? 60 : 80), bw, bh, 3, k * (n ? 18 : 30), '1 pound cut into 3: a third each', {size: sz});
    s += txt(bx - (n ? 30 : 52), H * .2 + bh / 2 + 6, '¼', {anchor: 'middle', size: n ? 18 : 24, fill: 'var(--amt)'}) + txt(bx - (n ? 30 : 52), H * .2 + bh * 1.5 + (n ? 66 : 86), '⅓', {anchor: 'middle', size: n ? 18 : 24, fill: 'var(--amt)'});
    const y2 = H * .2 + 2 * bh + (n ? 60 : 80), q = bw / 4, t = bw / 3;
    if (k > .9) { s += MK.bracket(bx - k * (n ? 18 : 30), bx - k * (n ? 18 : 30) + q, H * .2 + bh + 14, '4 oz', {below: true, size: sz}) + MK.bracket(bx - k * (n ? 18 : 30), bx - k * (n ? 18 : 30) + t, y2 + 14, '5⅓ oz', {below: true, size: sz}); }
    const pk = ease((p - .62) / .2);
    if (pk > 0) s += txt(W / 2, H * .88, 'Customers: "3 is less than 4, so a third is smaller." It isn\'t.', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)', op: pk});
    read = cell('Quarter pound', '4 oz') + cell('Third pound', '5⅓ oz', true) + cell('Bigger', 'the third') + cell('Focus groups said', 'the quarter');
    label = 'A pound of mince cut into four equal slabs and into three: the third-pound slab is longer than the quarter-pound one.';
  } else if (step === 'cut' || step === 'bigger') {
    if (step === 'cut') {
      const r = Math.min(W * .26, H * .3), cx = W * .42, cy = H * .48, cuts = Math.min(8, Math.floor(clamp(p / .35) * 8 + 1e-6)), take = clamp((p - .4) / .35) * 3, tk = Math.floor(take + 1e-6);
      s += cuts >= 8 ? MK.wheel(cx, cy, r, 8, range(tk + (take - tk > .5 ? 1 : 0)), {lift: n ? 10 : 16}) : MK.wheel(cx, cy, r, 1) + range(cuts).map(i => { const a = -Math.PI / 2 + i * Math.PI / 4; return seg(cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), 'var(--ink)', 1.3); }).join('');
      const fx = W * .82;
      s += MK.frac(fx, cy, take > .5 ? Math.min(3, Math.round(take)) : '?', cuts >= 8 ? 8 : '?', {size: n ? 28 : 40, col: 'var(--amt)'});
      s += txt(fx + (n ? 22 : 34), cy - (n ? 12 : 18), '← taken', {size: n ? 11 : 13, fill: 'var(--quiet)'}) + txt(fx + (n ? 22 : 34), cy + (n ? 26 : 38), '← equal slices', {size: n ? 11 : 13, fill: 'var(--quiet)'});
      read = cell('Equal slices', cuts) + cell('Taken', Math.min(3, Math.round(take)), true) + cell('Fraction', cuts >= 8 ? `${Math.min(3, Math.round(take))}/8` : '…') + cell('Bottom says', 'how many cuts');
      label = `A cheese wheel cut into ${cuts} equal slices, ${Math.min(3, Math.round(take))} lifted out: three eighths.`;
    } else {
      const ns = [2, 3, 4, 6, 8], k = clamp(p / .7) * ns.length, r = Math.min((W - 40) / ns.length / 2 - 8, H * .17), gap = (W - ns.length * 2 * r) / (ns.length + 1);
      ns.forEach((m, i) => {
        if (k < i + .1) return; const cx = gap + r + i * (2 * r + gap), cy = H * .42;
        s += MK.wheel(cx, cy, r, m, [0], {lift: 6});
        s += MK.frac(cx, cy + r + (n ? 30 : 38), 1, m, {size: n ? 16 : 20, col: 'var(--amt)'});
      });
      if (k > 4.9) s += txt(W / 2, H * .9, 'bigger bottom number → more cuts → smaller slice', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--ink)'});
      read = cell('½', 'biggest slice') + cell('⅛', 'smallest') + cell('More cuts', 'smaller slices', true) + cell('So ⅓ vs ¼', '⅓ wins');
      label = 'Five wheels cut into 2, 3, 4, 6 and 8 equal slices, one slice lifted from each: the slices shrink as the cuts grow.';
    }
  } else if (step === 'equal') {
    const r = Math.min(W * .2, H * .28), c1 = W * .27, c2 = W * .73, cy = H * .45, k = ease((p - .15) / .5);
    s += `<circle cx="${f1(c1)}" cy="${f1(cy)}" r="${f1(r)}" fill="var(--wood)" fill-opacity=".1" stroke="var(--ink)" stroke-width="1.5"/>`;
    s += `<path d="M${f1(c1)} ${f1(cy - r)}L${f1(c1 - r * .3)} ${f1(cy + r * .95)}M${f1(c1 - r)} ${f1(cy - r * .1)}L${f1(c1 + r)} ${f1(cy + r * .35)}" stroke="var(--ink)" stroke-width="1.3" fill="none"/>`;
    s += `<path d="M${f1(c1)} ${f1(cy - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(c1 + r)} ${f1(cy + r * .35)}L${f1(c1 - r * .14)} ${f1(cy + r * .2)}Z" fill="var(--yel)" fill-opacity="${(.4 * k).toFixed(2)}"/>`;
    s += MK.wheel(c2, cy, r, 4, k > .5 ? [0] : [], {lift: 0});
    s += txt(c1, cy + r + 30, '4 pieces, not quarters', {anchor: 'middle', size: sz, fill: 'var(--no)'}) + txt(c2, cy + r + 30, '4 equal pieces: quarters', {anchor: 'middle', size: sz, fill: 'var(--ok)'});
    if (k > .5) s += txt(c1, cy - r - 12, 'is this ¼? no', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) + txt(c2, cy - r - 12, 'this is ¼', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    read = cell('Left pie', '4 pieces') + cell('Right pie', '4 quarters') + cell('Only rule', 'equal parts', true) + cell('Unequal ¼?', 'meaningless');
    label = 'Two pies each cut into four pieces; only the one with equal pieces is cut into quarters.';
  }
  return {svg: s, read, label};
};

S.rule = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14, x0 = n ? 30 : 56, x1 = W - (n ? 24 : 44); let s = MK.HATCH, read = '', label = '';
  if (step === 'line') {
    const X = MK.X(x0, x1, 0, 2), y = H * .5, k = clamp(p / .7) * 8, d = Math.min(8, Math.floor(k + 1e-6));
    s += seg(x0 - 6, y, x1 + 6, y, 'var(--ink)', 2);
    for (let i = 0; i <= 8; i++) { const v = i / 4, big = i % 4 === 0; s += seg(X(v), y - (big ? 9 : 6), X(v), y + (big ? 9 : 6), 'var(--ink)', big ? 1.6 : 1.1); if (big) s += txt(X(v), y + 46, v, {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--quiet)'}); }
    for (let i = 1; i <= d; i++) s += MK.frac(X(i / 4), y - (n ? 46 : 58), i, 4, {size: n ? 13 : 17, col: i === 4 || i === 8 ? 'var(--fam)' : i > 4 ? 'var(--amt)' : 'var(--ink)'}) + MK.hop(X((i - 1) / 4), X(i / 4), y, {h: 12, col: 'var(--amt)'});
    if (d >= 5) s += txt(X(1.5), y + (n ? 72 : 84), 'past 1: 5/4 is one whole and a quarter', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--amt)'});
    read = cell('Steps of', '¼') + cell('Stepped', `${d}/4`, true) + cell('4/4', '= 1') + cell('8/4', '= 2');
    label = `A number line from 0 to 2 cut into quarters; ${d} quarter steps taken so far.`;
  } else if (step === 'same') {
    const rows = [2, 4, 6, 8], rh = Math.min(46, H * .14), y0 = H * .14, k = clamp(p / .6) * rows.length, hx = x0 + (x1 - x0) / 2;
    rows.forEach((m, i) => {
      if (k < i + .1) return; const y = y0 + i * (rh + 10), w = (x1 - x0) / m;
      for (let j = 0; j < m; j++) s += `<rect x="${f1(x0 + j * w)}" y="${f1(y)}" width="${f1(w)}" height="${f1(rh)}" fill="${j < m / 2 ? 'var(--yel)' : 'var(--wood)'}" fill-opacity="${j < m / 2 ? .32 : .08}" stroke="var(--ink)" stroke-width="1.2"/>`;
      s += txt(x0 + (x1 - x0) / 4, y + rh / 2 + 5, `${m / 2}/${m}`, {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--ink)'});
    });
    if (k >= rows.length) s += seg(hx, y0 - 10, hx, y0 + rows.length * (rh + 10), 'var(--amt)', 2, '6 4') + txt(hx + 8, y0 + rows.length * (rh + 10) + 18, 'same spot: ½ = 2/4 = 3/6 = 4/8', {size: n ? 12 : 15, fill: 'var(--amt)'});
    read = cell('1/2', 'half') + cell('2/4', 'half') + cell('3/6', 'half') + cell('Rule', 'top and bottom × same', true);
    label = 'Four strips cut into halves, quarters, sixths and eighths; the shaded half reaches the same line every time.';
  } else if (step === 'compare') {
    const y1 = H * .32, y2 = H * .6, bh = Math.min(42, H * .1), k = ease((p - .1) / .45);
    const strip = (y, m, t, col) => { const w = (x1 - x0) / m; let g = ''; for (let j = 0; j < m; j++) g += `<rect x="${f1(x0 + j * w)}" y="${f1(y)}" width="${f1(w)}" height="${f1(bh)}" fill="${j < t ? col : j === t ? 'url(#mkhatch)' : 'var(--wood)'}" fill-opacity="${j < t ? .32 : 1}" stroke="var(--ink)" stroke-width="1.2"/>`; return g; };
    s += strip(y1, 3, 2, 'var(--yel)') + strip(y2, 4, 3, 'var(--fam)');
    s += txt(x0, y1 - 10, '2/3', {size: n ? 15 : 18, fill: 'var(--ink)'}) + txt(x0, y2 - 10, '3/4', {size: n ? 15 : 18, fill: 'var(--ink)'});
    if (k > 0) { s += MK.bracket(x0 + (x1 - x0) * 2 / 3, x1, y1 + bh + 16, 'missing ⅓', {below: true, size: sz}) + MK.bracket(x0 + (x1 - x0) * 3 / 4, x1, y2 + bh + 16, 'missing ¼', {below: true, size: sz}); }
    if (p > .62) s += txt(W / 2, H * .9, 'smaller piece missing, so 3/4 is bigger', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)'});
    read = cell('2/3 is short by', '⅓') + cell('3/4 is short by', '¼') + cell('Bigger', p > .62 ? '3/4' : '?', true) + cell('Also works for', '7/8 vs 9/10');
    label = 'Two-thirds and three-quarters drawn as strips; three-quarters is missing a smaller piece, so it is bigger.';
  } else if (step === 'guess' || step === 'add') {
    const r = Math.min(W * .115, H * .2), cy = H * .36, c1 = W * .2, c2 = W * .5, c3 = W * .8, rev = step === 'add', k1 = rev ? ease(p / .3) : 0, k2 = rev ? ease((p - .35) / .3) : 0;
    s += MK.wheel(c1, cy, r, 2, [0], {col: 'var(--yel)'}) + MK.wheel(c2, cy, r, 3, [0], {col: 'var(--fam)'});
    s += txt((c1 + c2) / 2, cy + 8, '+', {anchor: 'middle', size: 26}) + txt((c2 + c3) / 2, cy + 8, '=', {anchor: 'middle', size: 26});
    if (!rev || k1 < .02) s += `<circle cx="${f1(c3)}" cy="${f1(cy)}" r="${f1(r)}" fill="url(#mkhatch)" stroke="var(--amt)" stroke-width="1.5" stroke-dasharray="5 4"/>` + txt(c3, cy + 8, '?', {anchor: 'middle', size: 28, fill: 'var(--amt)'});
    else {
      const sixths = k2 > .5;
      s += sixths ? MK.wheel(c3, cy, r, 6, [0, 1, 2], {col: 'var(--yel)'}) + MK.wheel(c3, cy, r, 6, [3, 4], {col: 'var(--fam)', only: true}) : MK.wheel(c3, cy, r, 1) + `<path d="M${f1(c3)} ${f1(cy - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(c3)} ${f1(cy + r)}Z" fill="var(--yel)" fill-opacity="${(.38 * k1).toFixed(2)}"/>`;
    }
    s += MK.frac(c1, cy + r + (n ? 30 : 38), 1, 2, {size: n ? 16 : 20}) + MK.frac(c2, cy + r + (n ? 30 : 38), 1, 3, {size: n ? 16 : 20}) + MK.frac(c3, cy + r + (n ? 30 : 38), rev && k2 > .5 ? '3 + 2' : '?', rev && k2 > .5 ? 6 : '?', {size: n ? 16 : 20, col: 'var(--amt)'});
    const ly = H * .86, X = MK.X(x0, x1, 0, 1);
    s += seg(x0, ly, x1, ly, 'var(--ink)', 1.6) + [0, .5, 1].map(v => seg(X(v), ly - 6, X(v), ly + 6, 'var(--ink)', 1.3) + txt(X(v), ly + 22, v === .5 ? '½' : v, {anchor: 'middle', size: sz, fill: 'var(--quiet)'})).join('');
    if (rev) {
      const gv = G['103-add']; s += dot(X(5 / 6), ly, 'var(--amt)', 6) + txt(X(5 / 6), ly - 12, '5/6', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
      if (gv && gv !== '5/6') { const v = {'2/5': .4, '1/5': .2, '2/6': 1 / 3}[gv]; s += dot(X(v), ly, 'var(--no)', 5) + txt(X(v), ly - 12, `${gv}? less than ½`, {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--no)'}); }
      read = cell('½', '3/6') + cell('⅓', '2/6') + cell('Sum', k2 > .5 ? '5/6' : '…', true) + cell('Check', 'more than ½');
      label = 'A half and a third of a wheel, re-cut into sixths: three sixths plus two sixths make five sixths.';
    } else {
      read = cell('First', '½') + cell('Second', '⅓') + cell('Together', '?', true) + cell('Must be', 'more than ½');
      label = 'Half a wheel plus a third of a wheel equals an unknown amount.';
    }
  }
  return {svg: s, read, label};
};

S.loaves = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  const lw = Math.min(W * .4, 240), lh = n ? 30 : 42, cols = ['var(--amt)', 'var(--fam)', 'var(--rate)', 'var(--yel)'];
  const loaf = (x, y, cuts, owner) => { let g = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(lw)}" height="${f1(lh)}" rx="${f1(lh / 2)}" fill="var(--wood)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.4"/>`; cuts.forEach(([a, b], i) => { if (owner[i] == null) return; g += `<rect x="${f1(x + a * lw + 1)}" y="${f1(y + 2)}" width="${f1((b - a) * lw - 2)}" height="${f1(lh - 4)}" rx="4" fill="${cols[owner[i]]}" fill-opacity=".35"/>`; if (a > 0) g += seg(x + a * lw, y, x + a * lw, y + lh, 'var(--ink)', 1.3); }); return g; };
  if (step === 'share' || step === 'egypt') {
    const eg = step === 'egypt', k = clamp((p - .1) / .6), lx = W / 2 - lw / 2, ly0 = H * .14;
    const cuts = eg ? [[[0, .5], [.5, 1]], [[0, .5], [.5, 1]], [[0, .25], [.25, .5], [.5, .75], [.75, 1]]] : [0, 1, 2].map(() => [[0, .25], [.25, .5], [.5, .75], [.75, 1]]);
    const owners = eg ? [[0, 1], [2, 3], [0, 1, 2, 3]] : [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3]];
    let dealt = 0; const tot = owners.flat().length, show = Math.floor(k * tot + 1e-6);
    [0, 1, 2].forEach(li => { const own = owners[li].map(o => dealt++ < show ? o : null); s += loaf(lx, ly0 + li * (lh + 16), cuts[li], own); });
    const py = H * .66, pw = (W - 30) / 4;
    for (let q = 0; q < 4; q++) {
      const px = 15 + q * pw + pw / 2; s += MK.seller(px, py + (n ? 62 : 86), n ? 48 : 70, {col: cols[q]});
      let got = 0; owners.forEach((os, li) => os.forEach((o, j) => { const idx = owners.slice(0, li).flat().length + j; if (o === q && idx < show) got += cuts[li][j][1] - cuts[li][j][0]; }));
      s += txt(px, py - (n ? 6 : 10), got ? (Math.abs(got - .75) < 1e-9 ? '¾ loaf' : got === .5 ? '½' : got === .25 ? '¼' : `${Math.round(got * 4)}/4`) : '', {anchor: 'middle', size: sz, fill: cols[q]});
    }
    s += txt(W / 2, H * .1 - 2, eg ? 'Egyptian way: ½ + ¼ each, fewer, bigger pieces' : '3 loaves ÷ 4 people', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    read = eg ? cell('Each gets', '½ + ¼') + cell('Same as', '¾', true) + cell('Pieces cut', 8) + cell('Quarters way', '12 pieces')
      : cell('Loaves', 3) + cell('People', 4) + cell('Each gets', show >= tot ? '3/4' : '…', true) + cell('So', '3 ÷ 4 = 3/4');
    label = eg ? 'Three loaves shared by four people the Egyptian way: two loaves cut in halves, one in quarters, so each gets a half and a quarter.' : 'Three loaves each cut into quarters and dealt to four people: each gets three quarters of a loaf.';
  } else if (step === 'whole') {
    const r1 = Math.min(W * .12, H * .16), r2 = r1 * 1.9, c1 = W * .27, c2 = W * .68, cy = H * .45, k = ease((p - .15) / .4);
    s += MK.wheel(c1, cy, r1, 2, [0], {col: 'var(--yel)', lift: 4 * k}) + MK.wheel(c2, cy, r2, 3, [0], {col: 'var(--fam)', lift: 6 * k});
    s += txt(c1, cy + r1 + 30, '½ of a small cheese', {anchor: 'middle', size: sz, fill: 'var(--ink)'}) + txt(c2, cy + r2 + 30, '⅓ of a big one', {anchor: 'middle', size: sz, fill: 'var(--ink)'});
    const a1 = Math.PI * r1 * r1 / 2, a2 = Math.PI * r2 * r2 / 3;
    if (k > .9) s += txt(W / 2, H * .1, `the third has ${fmt(a2 / a1, 1)} times the cheese`, {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--amt)'});
    read = cell('½ of small', fmt(a1 / a1, 1) + ' unit') + cell('⅓ of big', fmt(a2 / a1, 1) + ' units', true) + cell('½ > ⅓?', 'same whole only') + cell('Ask', 'a fraction of what?');
    label = 'Half of a small cheese next to a third of a big cheese: the third is bigger, because the wholes differ.';
  } else if (step === 'names') {
    const cx = W / 2 - (n ? 30 : 0), y = H * .42, fs = n ? 46 : 64;
    s += MK.frac(cx, y, 3, 8, {size: fs, col: 'var(--amt)'});
    s += seg(cx + fs * .45, y - fs * .5, cx + fs * 1.4, y - fs * .8, 'var(--ink)', 1.2) + txt(cx + fs * 1.45, y - fs * .8, n ? 'numerator' : 'numerator: how many taken', {size: n ? 12 : 15, fill: 'var(--ink)'});
    s += seg(cx + fs * .45, y + fs * .6, cx + fs * 1.4, y + fs * .9, 'var(--ink)', 1.2) + txt(cx + fs * 1.45, y + fs * .9 + 5, n ? 'denominator' : 'denominator: equal parts', {size: n ? 12 : 15, fill: 'var(--ink)'});
    s += MK.wheel(cx - fs * (n ? 1.3 : 1.6), y + fs * .2, fs * .55, 8, [0, 1, 2], {lift: 5});
    s += txt(cx, H * .9, '½ = 2/4 = 3/6: equivalent fractions · 5/4: improper · ½ + ¼: unit fractions', {anchor: 'middle', size: n ? 10 : 13, fill: 'var(--quiet)'});
    read = cell('Top', 'numerator') + cell('Bottom', 'denominator') + cell('Same size', 'equivalent', true) + cell('Top bigger', 'improper');
    label = 'The fraction three eighths with its top labelled numerator and bottom labelled denominator, beside a wheel with three of eight slices lifted.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '103', title: 'Parts of a whole', real: 'Fractions',
  intro: 'Cut a whole into equal parts and count some of them: that is a fraction. The bottom number says how many equal parts, the top says how many you have. The trap is that whole-number habits point the wrong way.',
  remember: ['102', 'You deal 12 eggs into 3 baskets until the bowl is empty. How many in each basket?', [['3', 0], ['4', 1], ['36', 0]], 'Sharing out is division: 12 ÷ 3 = 4. Today you share 3 loaves among 4 people, and the answer is not a whole number.'],
  cards: [
    ['wheel', 'hook', 1.5, 'The scene', 'The burger that lost to a smaller one', '<p>In the 1980s a burger chain sold a third-pound burger for the price of a quarter-pounder. It tasted better in tests. It flopped.</p><p>The owner later said focus groups asked why they should pay the same for <i>less</i> meat. A third sounds smaller than a quarter, because 3 is less than 4.</p>'],
    ['wheel', 'cut', 1.3, 'Equal parts', 'Cut, then count', '<p>Cut a cheese wheel into 8 equal slices and take 3. That\'s <b>3/8</b>.</p><p>The bottom number says how many equal slices the whole was cut into. The top says how many you took.</p>'],
    ['wheel', 'equal', 1.1, 'The one rule', 'Equal, or it isn\'t a fraction', '<p>Four pieces are only quarters if they\'re the same size. A pie hacked into four uneven chunks isn\'t cut into quarters, however many pieces there are.</p>'],
    ['wheel', 'bigger', 1.3, 'More cuts, smaller slices', 'Why ⅓ beats ¼', '<p>Cut a wheel in 2, 3, 4, 6, 8. Every extra cut makes every slice smaller.</p><p>So a bigger bottom number means a smaller piece. That\'s backwards from whole numbers, and it\'s exactly what sank the third-pounder.</p>'],
    ['rule', 'line', 1.3, 'Fractions are numbers', 'A place on the line', '<p>Cut each step of the 003 number line into quarters. ¼, 2/4, 3/4, then 4/4 lands on 1.</p><p>Keep going: 5/4 is one whole and a quarter. Fractions are numbers with their own spots. Children who place them well on a line do better at algebra years later.</p>'],
    ['rule', 'same', 1.3, 'Same amount, new name', '½ = 2/4 = 3/6 = 4/8', '<p>Cut a strip in halves, quarters, sixths, eighths. Half the strip always ends at the same line.</p><p>Multiply the top and bottom by the same number and you only cut finer. The amount doesn\'t change.</p>'],
    ['rule', 'compare', 1.3, 'Try it', '2/3 or 3/4?', '<p>Before you scroll: which is bigger?</p><p>Look at what\'s missing. 2/3 is short of a whole by ⅓; 3/4 is short by only ¼. Less missing means more there. Now try 7/8 against 9/10.</p>', null, 'try'],
    ['rule', 'guess', 1, 'Your guess first', 'Half plus a third', '<p>Half a wheel of cheese plus a third of a wheel. How much cheese is that?</p>', {id: 'add', correct: '5/6', opts: [['2/5', '2/5'], ['5/6', '5/6'], ['2/6', '2/6'], ['1/5', '1/5']], ok: 'Yes. Cut both into sixths: 3/6 + 2/6 = 5/6.', no: 'Not quite. It\'s 5/6. Adding tops and bottoms gives 2/5, which is less than the half you started with.'}],
    ['rule', 'add', 1.5, 'Same-size pieces first', 'Re-cut, then add', '<p>Only same-size pieces add. Re-cut the half into 3 sixths and the third into 2 sixths: 5 sixths.</p><p>Check: the tempting 2/5 is <i>less</i> than ½, so adding would have shrunk your cheese. Adding tops and bottoms is the most common fraction slip.</p>'],
    ['loaves', 'share', 1.4, 'A fraction is a division', '3 loaves, 4 people', '<p>Share 3 loaves among 4 people. Cut every loaf into quarters and deal them out. Everyone gets 3 quarters.</p><p>So 3 ÷ 4 = 3/4. The fraction bar is a division sign.</p>'],
    ['loaves', 'egypt', 1.4, 'A little history', 'The Egyptian way', '<p>Egyptian scribes wrote fractions as sums of different one-part pieces: ¾ was ½ + ¼. The Rhind papyrus has a table of these, like 2/5 = ⅓ + 1/15.</p><p>It\'s handy for sharing: cut two loaves in half and one in quarters, and everyone gets a half and a quarter.</p>'],
    ['loaves', 'whole', 1.2, 'Where the picture stops', 'A fraction of what?', '<p>Half is more than a third, right? Only of the same whole. A third of a big cheese can outweigh half of a small one.</p><p>A fraction is a part of <i>something</i>. Before comparing, ask "of what?"</p>'],
    ['loaves', 'names', 1.1, 'Now the real names', 'Fractions', '<p>The top is the <b>numerator</b>, the bottom the <b>denominator</b>. Fractions that name the same amount are <b>equivalent</b>. A top bigger than the bottom makes an <b>improper fraction</b>.</p><p class="formula">a/b + c/d = (ad + bc)/bd, never (a + c)/(b + d)</p>']
  ],
  sheets: [['wheel', '103A'], ['rule', '103B'], ['loaves', '103C']],
  prac: [
    ['Add ¼ + 1/6.', ['Find a slice size both cut into: twelfths.', '¼ = 3/12 and 1/6 = 2/12.', '3/12 + 2/12 = <b>5/12</b>.']],
    ['5 loaves are shared fairly among 8 people. How much does each get? Write it the Egyptian way too.', '<b>5/8 of a loaf = ½ + 1/8.</b> 5 ÷ 8 = 5/8; cut four loaves in half and one into eighths.'],
    ['Which is more cheese: 3/8 of a wheel or 2/5 of the same wheel?', '<b>2/5.</b> In fortieths: 3/8 = 15/40 and 2/5 = 16/40.']
  ],
  names: [['Top number', 'Numerator: how many parts you have.'], ['Bottom number', 'Denominator: how many equal parts make the whole.'], ['Same amount, different name', 'Equivalent fractions.'], ['Top bigger than bottom', 'An improper fraction; 5/4 = 1¼ as a mixed number.'], ['One part of a whole', 'A unit fraction, like ¼.'], ['Re-cut to the same size', 'Finding a common denominator.'], ['Whole-number habits misapplied to fractions', 'Whole (or natural) number bias.']],
  sources: [
    ['Third-pound burger (A&W, Taubman\'s account)', 'https://en.wikipedia.org/wiki/Third-pound_burger'],
    ['Snopes on whether the burger failed because of fractions', 'https://www.snopes.com/news/2022/06/17/third-pound-burger-fractions'],
    ['Ni & Zhou 2005, the origins and implications of whole number bias', 'https://doi.org/10.1207/s15326985ep4001_3'],
    ['Siegler, Thompson & Schneider 2011, an integrated theory of whole number and fractions development', 'https://www.uni-trier.de/fileadmin/fb1/prof/PSY/PAE/Forschung/SieglerEtAl2011.pdf'],
    ['Siegler et al. 2012, early predictors of high school mathematics achievement', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3444669'],
    ['UCL Digital Egypt, a 2/n fraction table', 'https://www.ucl.ac.uk/museums-static/digitalegypt//lahun/uc32159.html']
  ],
  outro: 'Next door: 104 Tenths and hundredths writes fractions in place value, and 106 For every one of these compares amounts as ratios.'
};
buildPage(PAGE);
