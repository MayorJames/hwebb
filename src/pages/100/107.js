/* ---------- 107 Multiplying by itself: scenes ---------- */
const S = {};
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || (c === '-' ? '⁻' : c)).join('');
/* isometric crate stack: cubes (i, j, k) with i, j along the floor and k up */
function isoStack(x0, y0, s, cells, o = {}) {
  const P = (i, j, k) => [x0 + (i - j) * s * .87, y0 + (i + j) * s * .5 - k * s];
  let g = '';
  cells.slice().sort((a, b) => (a[2] - b[2]) || ((a[0] + a[1]) - (b[0] + b[1]))).forEach(([i, j, k, hi]) => {
    const p = (a, b, c) => P(i + a, j + b, k + c).map(f1).join(' ');
    const c = hi ? 'var(--amt)' : 'var(--ink)';
    g += `<path d="M${p(0, 0, 1)}L${p(1, 0, 1)}L${p(1, 1, 1)}L${p(0, 1, 1)}Z" fill="var(--wood)" fill-opacity="${hi ? .45 : .32}" stroke="${c}" stroke-width="1"/>`;
    g += `<path d="M${p(1, 0, 1)}L${p(1, 1, 1)}L${p(1, 1, 0)}L${p(1, 0, 0)}Z" fill="var(--wood)" fill-opacity="${hi ? .3 : .18}" stroke="${c}" stroke-width="1"/>`;
    g += `<path d="M${p(0, 1, 1)}L${p(1, 1, 1)}L${p(1, 1, 0)}L${p(0, 1, 0)}Z" fill="var(--wood)" fill-opacity="${hi ? .22 : .1}" stroke="${c}" stroke-width="1"/>`;
  });
  return g;
}
const cubeCells = (a, b, c, hiK = -1) => { const out = []; for (let k = 0; k < c; k++) for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) out.push([i, j, k, k === hiK]); return out; };
const sqTile = (x, y, n, u, c = 'var(--amt)') => { let g = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g += `<rect x="${f1(x + i * u)}" y="${f1(y + j * u)}" width="${f1(u - 2)}" height="${f1(u - 2)}" rx="2" fill="${c}" fill-opacity=".3" stroke="${c}" stroke-width="1"/>`; return g; };

S.stack = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'hook' || step === 'cube') {
    if (step === 'hook') {
      const layers = Math.min(4, Math.floor(clamp(p / .7) * 4 + 1e-6) + (p > .02 ? 1 : 0)), u = Math.min(W, H) * (n ? .09 : .085);
      s += isoStack(W * .42, H * .48, u, cubeCells(4, 4, Math.max(1, layers), layers - 1));
      s += txt(W / 2, H * .1, layers < 4 ? `${layers} layer${layers > 1 ? 's' : ''} of 4 × 4 = ${16 * layers} crates` : '4 × 4 × 4 = 64 crates', {anchor: 'middle', size: n ? 15 : 19, fill: layers < 4 ? 'var(--ink)' : 'var(--amt)'});
      s += txt(W / 2, H * .94, '4 wide, 4 deep, 4 high', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
      read = cell('Each layer', '4 × 4 = 16') + cell('Layers', layers) + cell('Crates', 16 * layers, true) + cell('Short for', '4 × 4 × 4');
      label = `A cube stack of crates, ${layers} layers of 16: ${16 * layers} crates.`;
    } else {
      const k = clamp(p / .7) * 3, m = Math.min(3, Math.floor(k + 1e-6) + 1), u = Math.min(W, H) * (n ? .07 : .075);
      [1, 2, 3].forEach((a, i) => { if (i >= m) return; const cx = W * (.18 + i * .3), cy = H * .62; s += isoStack(cx, cy - a * u * .3, u, cubeCells(a, a, a)) + txt(cx, H * .9, `${a}${sup(3)} = ${a ** 3}`, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'}); });
      read = cell('1³', 1) + cell('2³', 8) + cell('3³', m >= 3 ? 27 : '…', true) + cell('Said', '"cubed"');
      label = 'Cubes of crates 1, 2 and 3 on a side: 1, 8 and 27 crates.';
    }
  } else if (step === 'square') {
    const k = clamp(p / .7) * 5, m = Math.min(5, Math.floor(k + 1e-6) + 1), u = Math.min((W - 60) / 16, H * .06);
    let x = n ? 14 : 30;
    for (let a = 1; a <= m; a++) { s += sqTile(x, H * .62 - a * u, a, u) + txt(x + a * u / 2, H * .62 + 22, `${a}${sup(2)} = ${a * a}`, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'}); x += a * u + (n ? 10 : 18); }
    s += txt(W / 2, H * .12, '3 × 3 makes a square: "3 squared", written 3²', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
    read = cell('1² 2² 3²', '1, 4, 9') + cell('4² 5²', '16, 25') + cell('Square numbers', 'gaps 3, 5, 7, 9', true) + cell('Name', '"squared"');
    label = 'Square trays 1, 2, 3, 4 and 5 eggs on a side: 1, 4, 9, 16 and 25.';
  } else if (step === 'notation') {
    const X = MK.X(n ? 24 : 40, W - (n ? 20 : 30), 0, 32), y = H * .55, k = clamp(p / .7) * 5, d = Math.min(5, Math.floor(k + 1e-6));
    s += MK.rule(n ? 24 : 40, W - (n ? 20 : 30), y, 0, 32, {step: 1, lab: 4, size: n ? 11 : 13});
    let v = 1; for (let i = 0; i < 5; i++) { const t = clamp(k - i); s += MK.hop(X(v), X(v * 2), y, {k: t, h: 14 + v * 1.5, label: t > .9 ? '×2' : '', size: n ? 10 : 12}); v *= 2; }
    s += dot(X(1), y, 'var(--ink)', 4) + dot(X(2 ** d), y, 'var(--amt)', 6) + dot(X(10), y, 'var(--no)', 4) + txt(X(10), y + 44, '2 × 5 = 10', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--no)'});
    s += txt(W / 2, H * .14, `2${sup(d)} = ${d ? Array(d).fill(2).join(' × ') : '1'} = ${2 ** d}`, {anchor: 'middle', size: n ? 15 : 20, fill: 'var(--amt)'});
    read = cell('Doublings', d) + cell('Value', 2 ** d, true) + cell('2⁵', '32') + cell('Not', '2 × 5 = 10');
    label = `Starting at 1 and doubling ${d} times reaches ${2 ** d}; 2 to the 5th is 32, not 10.`;
  } else if (step === 'tens') {
    const rows = [['10¹', '10', 'a row of crates'], ['10²', '100', 'a pallet of rows'], ['10³', '1,000', 'a container of pallets'], ['10⁶', '1,000,000', 'a thousand containers']], k = clamp(p / .7) * 4;
    rows.forEach(([a, b, c], i) => { if (k < i + .1) return; const y = H * .2 + i * H * .18; s += txt(n ? 16 : 40, y, a, {size: n ? 20 : 26, fill: 'var(--amt)'}) + txt(n ? 72 : 120, y, b, {size: n ? 17 : 22, fill: 'var(--ink)'}) + txt(n ? 72 : 120, y + (n ? 18 : 22), c, {size: n ? 11 : 13, fill: 'var(--quiet)'}); });
    read = cell('10³', '1,000') + cell('Zeros', 'count the power', true) + cell('From', '004 place value') + cell('10⁶', 'a million');
    label = 'Powers of ten: 10, 100, 1,000 and 1,000,000; the little number counts the zeros.';
  } else if (step === 'rules') {
    const k = ease((p - .15) / .5), fs = n ? 20 : 28, y = H * .45, cx = W / 2, gap = n ? 22 : 30;
    const a = ['2', '2', '2'], b = ['2', '2'];
    a.forEach((c, i) => s += txt(cx - (2.5 - i) * gap - (1 - k) * gap * 1.4, y, c, {anchor: 'middle', size: fs, fill: 'var(--amt)'}));
    b.forEach((c, i) => s += txt(cx + (.5 + i) * gap + (1 - k) * gap * 1.4, y, c, {anchor: 'middle', size: fs, fill: 'var(--rate)'}));
    s += txt(cx - 3.5 * gap - (1 - k) * gap * 1.4, y + fs * 1.4, '2³', {anchor: 'start', size: n ? 15 : 18, fill: 'var(--amt)', op: 1 - k}) + txt(cx + 3.5 * gap + (1 - k) * gap * 1.4, y + fs * 1.4, '2²', {anchor: 'end', size: n ? 15 : 18, fill: 'var(--rate)', op: 1 - k});
    if (k > .95) s += txt(cx, y + fs * 1.6, '2³ × 2² = 2⁵ = 32: the counts add', {anchor: 'middle', size: n ? 15 : 19, fill: 'var(--ink)'});
    read = cell('2³', '3 twos') + cell('2²', '2 twos') + cell('Joined', '5 twos', true) + cell('Rule', 'add the powers');
    label = 'Three twos and two twos slide together into five twos: 2 cubed times 2 squared is 2 to the 5th.';
  }
  return {svg: s, read, label};
};

S.zero = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  const rows = [[3, '125'], [2, '25'], [1, '5'], [0, '1'], [-1, '1/5'], [-2, '1/25']], x0 = n ? 30 : 70, y0 = H * .14, rh = Math.min(H * .13, 50), stepw = n ? 34 : 56;
  const rev = step === 'pattern', k = rev ? clamp((p - .05) / .6) * 3 : 0;
  rows.forEach(([e, v], i) => {
    const show = i < 3 || (rev && k > (i - 3) * 1 + .2), y = y0 + i * rh, x = x0 + i * stepw;
    if (i === 3 && !rev) { s += `<rect x="${f1(x - 6)}" y="${f1(y - rh * .65)}" width="${f1(n ? 110 : 150)}" height="${f1(rh * .8)}" rx="6" fill="url(#mkhatch)" stroke="var(--amt)" stroke-width="1.5"/>` + txt(x, y, `5${sup(0)} = ?`, {size: n ? 18 : 24, fill: 'var(--amt)'}); return; }
    if (!show) return;
    s += txt(x, y, `5${sup(e)} = ${v}`, {size: n ? 18 : 24, fill: i === 3 ? 'var(--amt)' : i > 3 ? 'var(--quiet)' : 'var(--ink)'});
    if (i > 0 && (i < 3 || rev)) s += txt(x - (n ? 8 : 14), y - rh * .45, '÷ 5', {anchor: 'end', size: n ? 11 : 13, fill: 'var(--rate)'});
  });
  if (rev) { const gv = G['107-zero']; if (gv === '0' && k > 1) s += txt(W - 14, H * .9, 'Zero? Then 5¹ ÷ 5 would be 0, but 5 ÷ 5 = 1.', {anchor: 'end', size: n ? 11 : 14, fill: 'var(--no)'}); }
  read = rev ? cell('Each step down', '÷ 5') + cell('5¹', '5') + cell('5⁰', k > .2 ? '1' : '…', true) + cell('5⁻¹', k > 1.2 ? '1/5' : '…')
    : cell('5³', 125) + cell('5²', 25) + cell('5¹', 5) + cell('5⁰', '?', true);
  label = rev ? 'Going down the powers of 5 divides by 5 each step: 125, 25, 5, then 1, then one fifth.' : 'Powers of 5: 125, 25, 5, and an unknown 5 to the zero.';
  return {svg: s, read, label};
};

S.root = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'root') {
    const A = lerp(4, 64, ease((p - .05) / .7)), side = Math.sqrt(A), u = Math.min(W * .5, H * .62) / 8, x = n ? 24 : 50, y = H * .84;
    s += `<rect x="${f1(x)}" y="${f1(y - side * u)}" width="${f1(side * u)}" height="${f1(side * u)}" fill="var(--yel)" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.6"/>`;
    for (let i = 1; i < Math.floor(side); i++) s += seg(x + i * u, y - side * u, x + i * u, y, 'var(--ink)', .5, '', .3) + seg(x, y - i * u, x + side * u, y - i * u, 'var(--ink)', .5, '', .3);
    s += MK.bracket(x, x + side * u, y + 16, `side ${side.toFixed(2)} m`, {below: true, size: sz});
    const tx = x + 8.4 * u + (n ? 6 : 20);
    s += txt(tx, H * .3, `area ${A.toFixed(0)} m²`, {size: n ? 15 : 19, fill: 'var(--ink)'}) + txt(tx, H * .3 + (n ? 26 : 32), `√${A.toFixed(0)} = ${side.toFixed(2)}`, {size: n ? 17 : 22, fill: 'var(--amt)'});
    const perfect = Math.abs(side - Math.round(side)) < .02;
    s += txt(tx, H * .3 + (n ? 52 : 64), perfect ? 'a perfect square' : '', {size: sz, fill: 'var(--fam)'});
    read = cell('Floor', A.toFixed(0) + ' m²') + cell('Side', side.toFixed(2) + ' m', true) + cell('Check', `${side.toFixed(2)}² ≈ ${A.toFixed(0)}`) + cell('Undoes', 'squaring');
    label = `A square stall floor of ${A.toFixed(0)} square metres has sides of ${side.toFixed(2)} metres.`;
  } else if (step === 'babylon') {
    const cx = W * (n ? .32 : .3), cy = H * .45, R = Math.min(W * .24, H * .36), q = R * .62, k = clamp(p / .7);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" fill="var(--wood)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.6"/>`;
    s += `<rect x="${f1(cx - q)}" y="${f1(cy - q)}" width="${f1(2 * q)}" height="${f1(2 * q)}" fill="none" stroke="var(--ink)" stroke-width="1.4" transform="rotate(45 ${f1(cx)} ${f1(cy)})"/>` + seg(cx - q * 1.41, cy, cx + q * 1.41, cy, 'var(--amt)', 1.6) + seg(cx, cy - q * 1.41, cx, cy + q * 1.41, 'var(--ink)', 1, '3 3');
    s += txt(cx, cy - 6, '1;24,51,10', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'});
    const terms = [['1', 1], ['+ 24/60', 24 / 60], ['+ 51/3,600', 51 / 3600], ['+ 10/216,000', 10 / 216000]], tx = W * (n ? .6 : .62);
    let tot = 0; terms.forEach(([t, v], i) => { if (k < i / 4) return; tot += v; s += txt(tx, H * .2 + i * (n ? 24 : 30), t, {size: n ? 13 : 17, fill: 'var(--ink)'}); });
    if (k > .95) s += txt(tx, H * .2 + 4.4 * (n ? 24 : 30), `= ${tot.toFixed(8)}`, {size: n ? 14 : 18, fill: 'var(--amt)'}) + txt(tx, H * .2 + 5.4 * (n ? 24 : 30), `true √2 = ${Math.SQRT2.toFixed(8)}`, {size: n ? 11 : 14, fill: 'var(--quiet)'});
    read = cell('Tablet', 'YBC 7289') + cell('Age', '~3,700 yrs') + cell('Its √2', tot.toFixed(6), true) + cell('Off by', (Math.SQRT2 - (1 + 24 / 60 + 51 / 3600 + 10 / 216000)).toExponential(1));
    label = 'A round clay tablet with a square and its diagonals, marked 1;24,51,10 in base 60: 1.41421296, very close to the square root of 2.';
  } else if (step === 'try') {
    const X = MK.X(n ? 30 : 60, W - (n ? 24 : 40), 6, 9), y = H * .5, k = clamp((p - .1) / .5);
    s += MK.rule(n ? 30 : 60, W - (n ? 24 : 40), y, 6, 9, {step: .1, lab: 10, size: n ? 12 : 14});
    [[7, '49'], [8, '64']].forEach(([v, sq]) => s += txt(X(v), y - 22, `${v}² = ${sq}`, {anchor: 'middle', size: sz, fill: 'var(--quiet)'}));
    if (k > .3) s += dot(X(Math.sqrt(50)), y, 'var(--amt)', 7) + txt(X(Math.sqrt(50)), y - 46, `√50 ≈ ${Math.sqrt(50).toFixed(2)}`, {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--amt)'});
    s += txt(W / 2, H * .14, '50 is just past 49, so √50 is just past 7', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    read = cell('7²', 49) + cell('8²', 64) + cell('√50', k > .3 ? Math.sqrt(50).toFixed(2) : '?', true) + cell('Closer to', 7);
    label = 'On a number line from 6 to 9, the square root of 50 sits just past 7, at about 7.07.';
  } else if (step === 'neg') {
    const X = MK.X(n ? 24 : 50, W - (n ? 20 : 40), -10, 10), y1 = H * .3, y2 = H * .72, k = clamp(p / .6);
    s += MK.rule(n ? 24 : 50, W - (n ? 20 : 40), y1, -10, 10, {step: 1, lab: n ? 5 : 2, size: n ? 10 : 12, zero: true}) + MK.rule(n ? 24 : 50, W - (n ? 20 : 40), y2, -10, 10, {step: 1, lab: n ? 5 : 2, size: n ? 10 : 12, zero: true});
    s += txt(n ? 24 : 50, y1 - 20, 'number', {size: sz, fill: 'var(--quiet)'}) + txt(n ? 24 : 50, y2 - 20, 'its square', {size: sz, fill: 'var(--quiet)'});
    [-3, -2, 2, 3].forEach((v, i) => { if (k < i / 4) return; s += `<path d="M${f1(X(v))} ${f1(y1 + 8)}Q${f1((X(v) + X(v * v)) / 2)} ${f1((y1 + y2) / 2)} ${f1(X(v * v))} ${f1(y2 - 8)}" fill="none" stroke="${v < 0 ? 'var(--rate)' : 'var(--amt)'}" stroke-width="1.6"/>`; });
    s += `<rect x="${f1(X(-10))}" y="${f1(y2 - 6)}" width="${f1(X(0) - X(-10))}" height="12" fill="var(--no)" fill-opacity=".15"/>` + txt(X(-5), y2 + 44, 'no square lands here', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--no)'});
    read = cell('3²', 9) + cell('(−3)²', 9) + cell('√(−9)', 'none on the line', true) + cell('Next', '606');
    label = 'Both 3 and minus 3 square to 9; no number on the line squares to a negative.';
  } else if (step === 'names') {
    const cx = W / 2, y = H * .42, fs = n ? 40 : 56;
    s += txt(cx - fs * .2, y, '5', {anchor: 'middle', size: fs, fill: 'var(--ink)'}) + txt(cx + fs * .2, y - fs * .45, '3', {anchor: 'middle', size: fs * .5, fill: 'var(--amt)'}) + txt(cx + fs * 1.2, y, '= 125', {anchor: 'start', size: fs * .7, fill: 'var(--ink)'});
    s += seg(cx - fs * .2, y + 8, cx - fs * .2, y + 40, 'var(--quiet)', 1.1) + txt(cx - fs * .2, y + 58, 'base', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'}) + seg(cx + fs * .2, y - fs * .9, cx + fs * .5, y - fs * 1.3, 'var(--amt)', 1.1) + txt(cx + fs * .55, y - fs * 1.35, 'exponent', {size: n ? 12 : 15, fill: 'var(--amt)'}) + txt(cx + fs * 2, y + 30, 'a power', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
    s += txt(cx, H * .86, '√49 = 7: square root  ·  ∛27 = 3: cube root', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--fam)'});
    read = cell('Big number', 'base') + cell('Small raised one', 'exponent', true) + cell('The result', 'power') + cell('Undo a square', 'square root');
    label = 'Five to the third equals 125, with 5 labelled base and 3 labelled exponent.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '107', title: 'Multiplying by itself', real: 'Exponents and roots',
  intro: 'Multiplying is repeated adding (102). Do the same trick again: repeated multiplying gets its own shorthand, a small raised number that counts the copies. Undoing it gives roots.',
  remember: ['102', 'A tray has 6 rows of 6 eggs. How many eggs?', [['12', 0], ['36', 1], ['66', 0]], '6 × 6 = 36, a square tray. Today 6 × 6 gets a shorthand: 6².'],
  cards: [
    ['stack', 'hook', 1.5, 'The scene', 'A cube of crates', '<p>The market stacks crates 4 wide, 4 deep and 4 high. How many crates?</p><p>Each layer is 4 × 4 = 16, and there are 4 layers: 4 × 4 × 4 = 64. The same number multiplied by itself, three times over.</p>'],
    ['stack', 'square', 1.2, 'Squares', '3 squared', '<p>3 × 3 eggs make a square tray, so we call it "3 squared" and write <b>3²</b>.</p><p>The square numbers 1, 4, 9, 16, 25 grow by 3, 5, 7, 9: each new tray adds an L-shaped border.</p>'],
    ['stack', 'cube', 1.2, 'Cubes', '2 cubed is 8', '<p>A cube of crates 2 on a side holds 2 × 2 × 2 = 8. Write it <b>2³</b>, "2 cubed." 3³ is 27.</p>'],
    ['stack', 'notation', 1.3, 'The little number counts', '2⁵ isn\'t 2 × 5', '<p>2⁵ means five 2s multiplied: 2 × 2 × 2 × 2 × 2 = 32. Start at 1 and double five times.</p><p>Reading it as 2 × 5 = 10 is a classic slip.</p>'],
    ['stack', 'tens', 1.2, 'Powers of ten', 'Count the zeros', '<p>10² = 100, 10³ = 1,000, 10⁶ = a million. The little number is just the count of zeros.</p><p>It\'s the place-value ladder from 004: crate, pallet, container.</p>'],
    ['stack', 'rules', 1.2, 'A shortcut', 'Powers add', '<p>2³ × 2² is three 2s times two 2s: five 2s. So 2³ × 2² = 2⁵.</p><p>Multiplying powers of the same number adds the little numbers.</p>'],
    ['zero', 'guess', 1, 'Your guess first', 'Five to the zero', '<p>5³ = 125, 5² = 25, 5¹ = 5. What is 5⁰?</p>', {id: 'zero', correct: '1', opts: [['0', '0'], ['1', '1'], ['5', '5'], ['none', 'It has no value']], ok: 'Yes. Each step down divides by 5, and 5 ÷ 5 = 1.', no: 'Not quite. It\'s 1. Each step down divides by 5, and 5 ÷ 5 = 1.'}],
    ['zero', 'pattern', 1.5, 'Follow the pattern', 'Each step down divides', '<p>Down the ladder, each step divides by 5: 125, 25, 5, and next 5 ÷ 5 = 1. So 5⁰ = 1 (and any number to the zero is 1).</p><p>In one study most students couldn\'t say what a zero power means. "Count the copies" fails at zero; the pattern doesn\'t.</p>'],
    ['root', 'root', 1.4, 'Undoing a square', 'Square roots', '<p>A square stall has 36 m² of floor. How long is each side? The number that squares to 36: 6. That\'s the <b>square root</b>, √36 = 6.</p><p>Most floors aren\'t perfect squares: √50 m² is about 7.07 m.</p>'],
    ['root', 'babylon', 1.4, 'A little history', 'A student\'s tablet', '<p>A clay tablet from about 3,700 years ago, YBC 7289, shows a square, its diagonals, and 1;24,51,10 in base 60.</p><p>That\'s 1.41421296. The true √2 is 1.41421356: six decimal places, probably a student\'s exercise.</p>'],
    ['root', 'try', 1.2, 'Try it', 'Squeeze √50', '<p>Before you scroll: between which whole numbers is √50?</p><p>7² = 49 and 8² = 64. 50 is just past 49, so √50 is just past 7, about 7.07.</p>', null, 'try'],
    ['root', 'neg', 1.2, 'Where the picture stops', 'A square that\'s negative?', '<p>3² = 9, and (−3)² = 9 too: negative times negative is positive (105). Every square lands at zero or above.</p><p>So no number on the line squares to −9. Node 606 builds new numbers that do.</p>'],
    ['root', 'names', 1.1, 'Now the real names', 'Exponents and roots', '<p>In 5³, 5 is the <b>base</b> and 3 the <b>exponent</b>; 125 is a <b>power</b> of 5. Undoing a square is a <b>square root</b>, √; undoing a cube, a cube root.</p><p class="formula">aᵐ × aⁿ = aᵐ⁺ⁿ · a⁰ = 1</p>']
  ],
  sheets: [['stack', '107A'], ['zero', '107B'], ['root', '107C']],
  prac: [
    ['Work out 3⁴.', ['3 × 3 = 9.', '9 × 3 = 27.', '27 × 3 = <b>81</b>.']],
    ['Write 2³ × 2⁴ as one power of 2, then work it out.', '<b>2⁷ = 128.</b> Three 2s and four 2s make seven 2s.'],
    ['A cube stack is 5 crates on each edge. How many crates? How many if you lift off the top layer?', '<b>125; then 100.</b> 5³ = 125, and the top layer is 5 × 5 = 25.']
  ],
  names: [['The number being multiplied', 'The base.'], ['The small raised number', 'The exponent (or index).'], ['The result', 'A power: 125 is a power of 5.'], ['Times itself twice / three times', 'Squared / cubed.'], ['The number that squares to it', 'Its square root, √.'], ['Squares of whole numbers', 'Perfect squares: 1, 4, 9, 16…'], ['Powers add when multiplied', 'The laws of exponents.']],
  sources: [
    ['YBC 7289: the Babylonian square root of 2', 'https://en.wikipedia.org/wiki/YBC_7289'],
    ['ISAW Before Pythagoras exhibition: YBC 7289', 'https://isaw.nyu.edu/exhibitions/before-pythagoras/items/ybc-7289'],
    ['Casselman, analysis of YBC 7289', 'https://personal.math.ubc.ca/~cass/euclid/ybc/analysis.html'],
    ['Pitta-Pantazi, Christou & Zachariades 2007, levels of understanding in computing exponents', 'https://doi.org/10.1016/j.jmathb.2007.11.003'],
    ['Students\' misconceptions about exponents, including the zero power', 'https://ijres.net/index.php/ijres/article/view/328/pdf']
  ],
  outro: 'Next door: 209 Growing by a factor keeps multiplying over time, 302 Right triangles uses squares and roots, and 110 Very big, very small runs on powers of ten.'
};
buildPage(PAGE);
