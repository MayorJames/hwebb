/* ---------- 209 Growing by a factor: scenes ---------- */
const S = {};
const T0 = 0.1;  /* mm, one sheet of paper */
const MOON = 384400;  /* km, average distance */
const km = folds => T0 * 2 ** folds / 1e6;
const nice = v => v >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + ' million' : v >= 1000 ? Math.round(v).toLocaleString('en-US') : v >= 10 ? v.toFixed(0) : v.toFixed(v >= 1 ? 1 : 2);
const lenStr = mm => mm < 10 ? mm.toFixed(1) + ' mm' : mm < 1000 ? (mm / 10).toFixed(1) + ' cm' : mm < 1e6 ? (mm / 1000).toFixed(1) + ' m' : nice(mm / 1e6) + ' km';
function grid(W, H, o) {
  const n = W < 520, L = o.L || (n ? 44 : 60), R = W - (o.R || (n ? 14 : 24)), T = o.T || H * .1, B = o.B || H - (n ? 34 : 40);
  const X = v => L + (R - L) * (v - o.x0) / (o.x1 - o.x0), Y = v => B - (B - T) * (v - o.y0) / (o.y1 - o.y0);
  let g = '';
  for (let v = o.x0; v <= o.x1 + 1e-9; v += o.xs) g += seg(X(v), T, X(v), B, 'var(--line)', .6, '', .35) + txt(X(v), B + 18, o.xf ? o.xf(v) : v, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
  for (let v = o.y0; v <= o.y1 + 1e-9; v += o.ys) g += seg(L, Y(v), R, Y(v), 'var(--line)', .6, '', .35) + txt(L - 6, Y(v) + 4, o.yf ? o.yf(v) : v, {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'});
  g += seg(L, B, R + 6, B, 'var(--ink)', 1.8) + seg(L, B, L, T - 6, 'var(--ink)', 1.8);
  if (o.xl) g += txt(R, B - 8, o.xl, {anchor: 'end', size: n ? 11 : 13}); if (o.yl) g += txt(L + 8, T + 4, o.yl, {size: n ? 11 : 13});
  return {X, Y, g, L, R, T, B};
}
const path = (pts, X, Y, c, w = 2.6, d = '') => `<path d="M${pts.map(([a, b]) => f1(X(a)) + ' ' + f1(Y(b))).join('L')}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;

S.fold = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  if (step === 'hook') {
    const f = Math.min(7, Math.floor(clamp(p / .75) * 7 + 1e-6)), base = H * .8, layers = 2 ** f, pw = Math.min(W * .5, 260) / 2 ** Math.floor(f / 2), ph = Math.min(H * .5 / 128, 2.2), x = W * .3 - pw / 2;
    s += WS.bench(n ? 10 : 30, W - (n ? 10 : 30), base, {leg: H * .12});
    const hh = Math.max(2, layers * ph), sheetH = Math.min(hh, H * .55);
    s += `<rect x="${f1(x)}" y="${f1(base - sheetH)}" width="${f1(pw)}" height="${f1(sheetH)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.2"/>`;
    for (let i = 1; i < Math.min(layers, 64); i++) s += seg(x, base - sheetH * i / Math.min(layers, 64), x + pw, base - sheetH * i / Math.min(layers, 64), 'var(--ink)', .4, '', .4);
    if (!n) s += WS.maker(W - 70, base, 76, {point: true});
    s += txt(x + pw / 2, base + 22, 'thickness not to scale', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    const tx = W * (n ? .5 : .52), ty = H * .2, rh = n ? 18 : 22;
    s += txt(tx, ty, 'folds', {size: sz, fill: 'var(--quiet)'}) + txt(tx + (n ? 50 : 70), ty, 'layers', {size: sz, fill: 'var(--quiet)'}) + txt(tx + (n ? 106 : 150), ty, 'thick', {size: sz, fill: 'var(--quiet)'});
    for (let i = 0; i <= f; i++) s += txt(tx + 14, ty + (i + 1) * rh, i, {anchor: 'middle', size: sz}) + txt(tx + (n ? 70 : 96), ty + (i + 1) * rh, 2 ** i, {anchor: 'end', size: sz, fill: 'var(--amt)'}) + txt(tx + (n ? 106 : 150), ty + (i + 1) * rh, lenStr(T0 * 2 ** i), {size: sz});
    read = cell('Folds', f) + cell('Layers', layers, true) + cell('Thickness', lenStr(T0 * layers)) + cell('Each fold', '× 2');
    label = `A sheet of paper folded ${f} times: ${layers} layers, ${lenStr(T0 * layers)} thick.`;
  } else if (step === 'race') {
    const A = grid(W, H, {x0: 0, x1: 10, xs: 1, y0: 0, y1: 1100, ys: 200, xl: 'steps →', yl: '↑ amount'}), k = ease(p / .7), xe = 10 * k;
    s += A.g + path(Array.from({length: Math.round(xe * 10) + 1}, (_, i) => [i / 10, 1 + 100 * i / 10]), A.X, A.Y, 'var(--rate)') + path(Array.from({length: Math.round(xe * 10) + 1}, (_, i) => [i / 10, 2 ** (i / 10)]), A.X, A.Y, 'var(--amt)');
    if (k > .95) s += txt(A.X(6), A.Y(601) - 12, 'add 100 each step', {anchor: 'end', size: sz, fill: 'var(--rate)'}) + txt(A.X(8.4) + 6, A.Y(2 ** 8.4) + 4, 'double each step', {size: sz, fill: 'var(--amt)'});
    const cross = 9.97;
    read = cell('Add 100 each step', Math.round(1 + 100 * xe)) + cell('Double each step', Math.round(2 ** xe), true) + cell('Doubling ahead at', 'step ' + Math.ceil(cross)) + cell('Then', 'never caught');
    label = 'Adding 100 each step makes a straight line; doubling starts slow and overtakes it at step 10.';
  } else if (step === 'guess' || step === 'moon') {
    const rev = step === 'moon', f = rev ? Math.min(42, Math.floor(clamp((p - .05) / .7) * 42 + 1e-6)) : 0;
    const L = n ? 46 : 70, R = W - (n ? 14 : 30), y = H * .62, lg = v => Math.log10(Math.max(v, 1e-4)), X = v => L + (R - L) * (lg(v) - lg(1e-7)) / (lg(1e6) - lg(1e-7));
    s += seg(L, y, R, y, 'var(--ink)', 2);
    [[1e-7, '0.1 mm'], [1e-5, '1 cm'], [1e-3, '1 m'], [1, '1 km'], [1e3, '1,000 km'], [1e6, '1 million km']].forEach(([v, l]) => s += seg(X(v), y - 6, X(v), y + 6, 'var(--ink)', 1.3) + txt(X(v), y + 22, l, {anchor: 'middle', size: n ? 9 : 12, fill: 'var(--quiet)'}));
    s += txt(L, y + 44, 'each mark is 100 times the last', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    const mx = X(MOON); s += `<circle cx="${f1(mx)}" cy="${f1(y - 50)}" r="${n ? 12 : 16}" fill="var(--quiet)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4"/>` + seg(mx, y - 36, mx, y - 6, 'var(--quiet)', 1, '3 3') + txt(mx, y - (n ? 70 : 74), 'the Moon', {anchor: 'middle', size: sz, fill: 'var(--ink)'});
    if (rev) { const v = km(f); s += dot(X(v), y, 'var(--amt)', 7) + txt(X(v), y - 18, f + ' folds', {anchor: 'middle', size: sz, fill: 'var(--amt)'}); if (f >= 42) s += txt(W / 2, H * .14, `42 folds: ${nice(km(42))} km. Past the Moon.`, {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--amt)'}); const gv = G['209-moon']; if (gv && gv !== '42' && f >= 42) s += txt(W / 2, H * .22, 'A thousand folds would be far beyond the edge of the observable universe.', {anchor: 'middle', size: n ? 10 : 13, fill: 'var(--no)'}); }
    else s += txt(W / 2, H * .14, 'How many folds to reach the Moon?', {anchor: 'middle', size: n ? 15 : 19, fill: 'var(--ink)'});
    read = rev ? cell('Folds', f) + cell('Thickness', f ? lenStr(T0 * 2 ** f) : '0.1 mm', true) + cell('Moon', '384,400 km') + cell('41 folds', nice(km(41)) + ' km')
      : cell('Sheet', '0.1 mm') + cell('Each fold', '× 2') + cell('Moon', '384,400 km') + cell('Folds needed', '?', true);
    label = rev ? `A scale where each mark is 100 times the last: after ${f} folds the paper is ${f ? lenStr(T0 * 2 ** f) : '0.1 mm'} thick.` : 'A scale from 0.1 millimetres to a million kilometres, with the Moon marked.';
  }
  return {svg: s, read, label};
};

S.money = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step === 'factor') {
    const A = grid(W, H, {x0: 0, x1: 30, xs: 5, y0: 0, y1: 18000, ys: 3000, yf: v => '$' + (v / 1000) + 'k', xl: 'years →', yl: '↑ savings'}), k = ease(p / .7), xe = 30 * k;
    const comp = t => 1000 * 1.1 ** t, simp = t => 1000 + 100 * t;
    s += A.g + path(Array.from({length: Math.round(xe) + 1}, (_, i) => [i, simp(i)]), A.X, A.Y, 'var(--rate)') + path(Array.from({length: Math.round(xe) + 1}, (_, i) => [i, comp(i)]), A.X, A.Y, 'var(--amt)');
    if (k > .95) s += txt(A.X(30) - 6, A.Y(comp(30)) + 18, `× 1.1 a year: $${Math.round(comp(30)).toLocaleString('en-US')}`, {anchor: 'end', size: sz, fill: 'var(--amt)'}) + txt(A.X(30) - 6, A.Y(simp(30)) - 10, `+ $100 a year: $${simp(30).toLocaleString('en-US')}`, {anchor: 'end', size: sz, fill: 'var(--rate)'});
    read = cell('Start', '$1,000') + cell('Year', Math.round(xe)) + cell('+$100 a year', '$' + Math.round(simp(xe)).toLocaleString('en-US')) + cell('× 1.1 a year', '$' + Math.round(comp(xe)).toLocaleString('en-US'), true);
    label = `Savings of 1,000 dollars after ${Math.round(xe)} years: adding 100 a year against growing by 10 percent a year.`;
  } else if (step === 'decay') {
    const A = grid(W, H, {x0: 0, x1: 10, xs: 1, y0: 0, y1: 10000, ys: 2000, yf: v => '$' + (v / 1000) + 'k', xl: 'years →', yl: '↑ value of the lathe'}), k = ease(p / .7), xe = 10 * k, v = t => 10000 * .8 ** t;
    s += A.g + path(Array.from({length: Math.round(xe * 10) + 1}, (_, i) => [i / 10, v(i / 10)]), A.X, A.Y, 'var(--rate)');
    for (let t = 0; t <= Math.floor(xe); t++) s += dot(A.X(t), A.Y(v(t)), 'var(--rate)', 4);
    if (k > .4) { const t = 3; s += step2(A.X(t), A.Y(v(t)), A.X(t + 1), A.Y(v(t + 1)), sz, '× 0.8'); }
    read = cell('New', '$10,000') + cell('Each year', '× 0.8') + cell('Now worth', '$' + Math.round(v(xe)).toLocaleString('en-US'), true) + cell('Ever zero?', 'never quite');
    label = `A 10,000 dollar lathe losing 20 percent of its value each year is worth ${Math.round(v(xe))} dollars after ${xe.toFixed(1)} years.`;
  }
  return {svg: s, read, label};
};
function step2(x1, y1, x2, y2, sz, l) { return `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" fill="none" stroke="var(--fam)" stroke-width="1.6" stroke-dasharray="4 3"/>` + txt(x2 + 6, (y1 + y2) / 2 + 4, l, {size: sz, fill: 'var(--fam)'}); }

S.log = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step === 'log') {
    const X = MK_X(n ? 30 : 60, W - (n ? 20 : 40), 0, 1024), y = H * .5, k = clamp(p / .7) * 10, d = Math.min(10, Math.floor(k + 1e-6));
    s += seg(X(0), y, X(1024), y, 'var(--ink)', 2);
    for (let i = 0; i <= d; i++) { const v = 2 ** i; s += seg(X(v), y - 6, X(v), y + 6, 'var(--amt)', 1.4); if (i >= 8 || i === 0) s += txt(X(v), y + 22, v, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--amt)'}); if (i > 0) s += `<path d="M${f1(X(v / 2))} ${f1(y)}Q${f1((X(v / 2) + X(v)) / 2)} ${f1(y - 14 - i * 5)} ${f1(X(v))} ${f1(y)}" fill="none" stroke="var(--amt)" stroke-width="1.4"/>`; }
    s += seg(X(1000), y - 30, X(1000), y + 30, 'var(--rate)', 1.4, '4 3') + txt(X(1000), y + 46, '1,000', {anchor: 'middle', size: sz, fill: 'var(--rate)'});
    s += txt(W / 2, H * .14, `doublings to pass 1,000: ${d >= 10 ? '10' : '…'}`, {anchor: 'middle', size: n ? 15 : 19, fill: 'var(--ink)'});
    read = cell('Doublings', d) + cell('Reached', 2 ** d, true) + cell('log₂ 1,000', Math.log2(1000).toFixed(2)) + cell('So', '2¹⁰ ≈ 10³');
    label = `Doubling from 1, ${d} times, reaches ${2 ** d}; it takes 10 doublings to pass 1,000.`;
  } else if (step === 'napier') {
    const rows = [[1, 2], [2, 4], [3, 8], [4, 16], [5, 32], [6, 64], [7, 128]], k = clamp(p / .7), tx = W * (n ? .3 : .14), ty = H * (n ? .1 : .16), rh = n ? 20 : 28;
    s += txt(tx, ty, 'log', {size: sz, fill: 'var(--quiet)'}) + txt(tx + 80, ty, 'number', {size: sz, fill: 'var(--quiet)'});
    rows.forEach(([a, b], i) => { const hi = (a === 3 || a === 4 || a === 7) && k > .4; s += txt(tx + 12, ty + (i + 1) * rh, a, {anchor: 'middle', size: n ? 15 : 18, fill: hi ? 'var(--amt)' : 'var(--ink)'}) + txt(tx + 110, ty + (i + 1) * rh, b, {anchor: 'end', size: n ? 15 : 18, fill: hi ? 'var(--amt)' : 'var(--ink)'}); });
    const fx = n ? W * .5 : W * .64, fy = n ? ty + 8.6 * rh : H * .38;
    if (k > .4) s += txt(fx, fy, '8 × 16 = ?', {anchor: 'middle', size: n ? 18 : 24, fill: 'var(--ink)'}) + txt(fx, fy + (n ? 26 : 38), 'add the logs: 3 + 4 = 7', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--fam)'});
    if (k > .8) s += txt(fx, fy + (n ? 52 : 76), 'look up 7: 128', {anchor: 'middle', size: n ? 15 : 20, fill: 'var(--amt)'});
    read = cell('8', 'log 3') + cell('16', 'log 4') + cell('3 + 4', '7', true) + cell('Answer', k > .8 ? 128 : '…');
    label = 'A table of powers of 2: to multiply 8 by 16, add their logs 3 and 4 to get 7, and read off 128.';
  } else if (step === 'try') {
    const A = grid(W, H, {x0: 0, x1: 14, xs: 2, y0: 0, y1: 2.5, ys: .5, yf: v => '×' + v, xl: 'years →', yl: '↑ money grows'}), k = clamp((p - .1) / .55), xe = 14 * k;
    s += A.g + seg(A.L, A.Y(2), A.R, A.Y(2), 'var(--amt)', 1.4, '5 4') + path(Array.from({length: Math.round(xe * 4) + 1}, (_, i) => [i / 4, 1.06 ** (i / 4)]), A.X, A.Y, 'var(--amt)');
    const t2 = Math.log(2) / Math.log(1.06);
    if (k > .9) s += seg(A.X(t2), A.Y(2), A.X(t2), A.B, 'var(--fam)', 1.4, '3 3') + txt(A.X(t2) + 6, A.B - 10, `${t2.toFixed(1)} years`, {size: sz, fill: 'var(--fam)'});
    read = cell('Growth', '6% a year') + cell('Rule of 72', '72 ÷ 6 = 12') + cell('Exact', k > .9 ? t2.toFixed(1) + ' yrs' : '…', true) + cell('Doubles', 'again every 12');
    label = `Money growing 6 percent a year doubles in about ${t2.toFixed(1)} years.`;
  } else if (step === 'limit') {
    const A = grid(W, H, {x0: 0, x1: 14, xs: 2, y0: 0, y1: 1100, ys: 200, xl: 'days →', yl: '↑ mould spots on a board'}), k = ease(p / .7), xe = 14 * k, cap = 1000, logi = t => cap / (1 + (cap - 1) * Math.exp(-.75 * t));
    s += A.g + seg(A.L, A.Y(cap), A.R, A.Y(cap), 'var(--quiet)', 1.2, '5 4') + txt(A.R - 4, A.Y(cap) - 6, 'the board is full', {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'});
    s += path(Array.from({length: Math.round(xe * 10) + 1}, (_, i) => [i / 10, Math.min(1100, Math.exp(.75 * i / 10))]).filter(([, v]) => v <= 1100), A.X, A.Y, 'var(--amt)', 1.6, '5 4') + path(Array.from({length: Math.round(xe * 10) + 1}, (_, i) => [i / 10, logi(i / 10)]), A.X, A.Y, 'var(--grn)');
    read = cell('Early on', 'like doubling') + cell('Then', 'runs out of room') + cell('Spots', Math.round(logi(xe)), true) + cell('Real name', 'logistic');
    label = 'Mould on a board grows like doubling at first, then levels off as the board fills.';
  } else if (step === 'names') {
    const cx = W / 2, y = H * .4, fs = n ? 30 : 42;
    s += txt(cx, y, 'y = a × bˣ', {anchor: 'middle', size: fs, fill: 'var(--ink)'});
    const lab = (dx, dy, t, c) => seg(cx + dx, y + (dy > 0 ? 10 : -fs * .8), cx + dx, y + dy, c, 1.1) + txt(cx + dx, y + dy + (dy > 0 ? 16 : -6), t, {anchor: 'middle', size: n ? 11 : 14, fill: c});
    s += lab(-fs * .62, 50, 'start amount', 'var(--fam)') + lab(fs * 1.05, -60, 'growth factor', 'var(--amt)') + lab(fs * 1.5, 92, 'steps (the exponent)', 'var(--rate)');
    s += txt(cx, H * .82, 'log₂ 1,024 = 10: "how many doublings?"', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)'});
    read = cell('Grows by ×', 'exponential') + cell('b > 1', 'growth', true) + cell('b < 1', 'decay') + cell('Undo', 'logarithm');
    label = 'y equals a times b to the x, with a the starting amount, b the growth factor and x the number of steps.';
  }
  return {svg: s, read, label};
};
function MK_X(x0, x1, a, b) { return v => x0 + (x1 - x0) * (v - a) / (b - a); }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '209', title: 'Growing by a factor', real: 'Exponentials and logarithms',
  intro: 'A steady rate (205) adds the same amount each step. Some things multiply by the same factor each step instead. That kind of growth starts slow and then outruns anything that adds, and our gut is famously bad at it.',
  remember: ['107', 'What is 2¹⁰?', [['20', 0], ['1,024', 1], ['100', 0]], 'Ten 2s multiplied: 1,024. Today the little number becomes time: how many steps of doubling.'],
  cards: [
    ['fold', 'hook', 1.5, 'The scene', 'Fold it again', '<p>An apprentice folds a sheet of paper 0.1 mm thick in half, then in half again. Every fold doubles the layers: 2, 4, 8, 16…</p><p>After 7 folds it\'s 128 layers, about 1.3 cm thick: already too stiff to fold by hand.</p>'],
    ['fold', 'race', 1.4, 'Adding vs multiplying', 'Add 100, or double?', '<p>Start at 1. One worker adds 100 each step; another doubles. For nine steps the adder leads.</p><p>At step 10 the doubler passes (1,024 against 1,001) and is never caught again. Multiplying always wins in the end.</p>'],
    ['fold', 'guess', 1, 'Your guess first', 'Fold to the Moon', '<p>Pretend you could keep folding forever. The Moon is about 384,400 km away. How many folds until the paper is that thick?</p>', {id: 'moon', correct: '42', opts: [['42', 'About 42'], ['1000', 'About 1,000'], ['100k', 'About 100,000'], ['m', 'Over a million']], ok: 'Yes. 41 folds is about 220,000 km; 42 folds is about 440,000 km, past the Moon.', no: 'Not quite. It\'s only 42. Each fold doubles: 41 folds is about 220,000 km, and 42 is about 440,000 km.'}],
    ['fold', 'moon', 1.6, 'Our gut adds', 'Forty-two folds', '<p>On a scale where each mark is 100 times the last, the folds march steadily: 20 folds is about 100 m, 30 is about 100 km, 42 passes the Moon.</p><p>People asked to predict growth like this keep guessing far too low. Economists call it exponential-growth bias, and it shows up in how people save and borrow.</p>'],
    ['money', 'factor', 1.5, 'Any factor', 'Growing 10% a year', '<p>Growing 10% a year means × 1.1 each year. $1,000 becomes $1,100, then $1,210: each year\'s growth is a bit bigger than the last.</p><p>After 30 years, adding $100 a year gives $4,000. Multiplying by 1.1 gives about $17,449.</p>'],
    ['money', 'decay', 1.3, 'Shrinking by a factor', 'A lathe loses value', '<p>A new $10,000 lathe loses 20% of its value each year: × 0.8. It drops $2,000 the first year, $1,600 the next, less each time.</p><p>Multiplying by less than 1 is decay. It keeps shrinking but never quite reaches zero.</p>'],
    ['log', 'log', 1.4, 'Undoing it', 'How many doublings?', '<p>How many doublings from 1 to pass 1,000? Count them: 10 (1,024).</p><p>"How many times do I multiply?" is a <b>logarithm</b>. log₂ of 1,000 is about 9.97. And 2¹⁰ ≈ 10³ is why a kilobyte is nearly 1,000.</p>'],
    ['log', 'napier', 1.3, 'A little history', 'Multiplying by adding', '<p>In 1614 John Napier published tables of logarithms. To multiply two big numbers, add their logs and look up the answer.</p><p>8 × 16: logs 3 + 4 = 7, and 2⁷ = 128. Astronomers and navigators used log tables, then slide rules, for 350 years.</p>'],
    ['log', 'try', 1.2, 'Try it', 'When does it double?', '<p>Before you scroll: money growing 6% a year. How long to double?</p><p>Bankers\' shortcut, the rule of 72: 72 ÷ 6 = 12 years. The exact answer is about 11.9.</p>', null, 'try'],
    ['log', 'limit', 1.3, 'Where the picture stops', 'Nothing doubles forever', '<p>Mould on a damp board doubles for a while, then runs out of board. Real growth bends over and levels off.</p><p>Even paper runs out: in 2002 a student named Britney Gallivan set the record with 12 folds, using a strip of paper about 4,000 feet long.</p>'],
    ['log', 'names', 1.1, 'Now the real names', 'Exponentials and logarithms', '<p>Growth by a fixed factor is <b>exponential</b>: y = a × bˣ. The factor b is the <b>growth factor</b>; under 1 it\'s <b>decay</b>. The <b>logarithm</b> answers "how many steps?" Time to double is the <b>doubling time</b>.</p>']
  ],
  sheets: [['fold', '209A'], ['money', '209B'], ['log', '209C']],
  prac: [
    ['A culture starts with 50 cells and doubles every hour. How many after 6 hours?', ['Each hour multiplies by 2, six times: 2⁶ = 64.', '50 × 64.', '<b>3,200 cells</b>.']],
    ['A $10,000 lathe loses 20% of its value each year. What is it worth after 3 years?', '<b>$5,120.</b> 10,000 × 0.8 × 0.8 × 0.8 = 10,000 × 0.512.'],
    ['Savings grow 8% a year. Roughly how long to double? About how much will $2,000 be after 18 years?', '<b>About 9 years; about $8,000.</b> 72 ÷ 8 = 9, so 18 years is two doublings: 2,000 → 4,000 → 8,000. (Exactly: 2,000 × 1.08¹⁸ ≈ $7,992.)']
  ],
  names: [['Multiplying by the same factor each step', 'Exponential growth: y = a × bˣ.'], ['The multiplier each step', 'The growth factor (1 + rate).'], ['Multiplying by less than 1', 'Exponential decay.'], ['How many steps of multiplying', 'The logarithm: log₂ 1,024 = 10.'], ['Time to double / to halve', 'Doubling time / half-life.'], ['72 ÷ rate', 'The rule of 72.'], ['Growth that levels off', 'Logistic growth.'], ['Guessing exponential growth too low', 'Exponential-growth bias.']],
  sources: [
    ['Levy & Tasoff, exponential-growth bias and lifecycle consumption', 'https://personal.lse.ac.uk/levymr/papers/LevyTasoff.pdf'],
    ['Timmers & Wagenaar 1977, inverse statistics and misperception of exponential growth', 'https://link.springer.com/content/pdf/10.3758%2FBF03198737.pdf'],
    ['MacTutor biography of John Napier (logarithms, 1614)', 'https://mathshistory.st-andrews.ac.uk/Biographies/Napier/'],
    ['Mirifici Logarithmorum Canonis Descriptio', 'https://en.wikipedia.org/wiki/Mirifici_Logarithmorum_Canonis_Descriptio'],
    ['Science News, folding paper in half twelve times (Britney Gallivan)', 'https://www.sciencenews.org/article/folding-paper-half-twelve-times']
  ],
  outro: 'Next door: 413 Growing by how much you have finds the special base e, and 706 Surprise, measured runs on logarithms.'
};
buildPage(PAGE);
