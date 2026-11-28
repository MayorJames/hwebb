/* ---------- 302 Right triangles: scenes ---------- */
const S = {};
const lawc = (a, b, deg) => Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(deg * Math.PI / 180));
/* a square built outward on segment P->Q (to the right of the direction of travel when flip=false) */
function sqOn(P, Q, c, o = {}) {
  const dx = Q[0] - P[0], dy = Q[1] - P[1], s = o.flip ? -1 : 1, R = [Q[0] - s * dy, Q[1] + s * dx], T = [P[0] - s * dy, P[1] + s * dx];
  let g = `<path d="M${[P, Q, R, T].map(p => f1(p[0]) + ' ' + f1(p[1])).join('L')}Z" fill="${c}" fill-opacity="${o.op != null ? o.op : .22}" stroke="${c}" stroke-width="1.6"/>`;
  if (o.grid) { const nn = o.grid; for (let i = 1; i < nn; i++) { const a = i / nn; g += seg(P[0] + dx * a, P[1] + dy * a, T[0] + dx * a, T[1] + dy * a, c, .6, '', .5) + seg(P[0] + (T[0] - P[0]) * a, P[1] + (T[1] - P[1]) * a, Q[0] + (R[0] - Q[0]) * a, Q[1] + (R[1] - Q[1]) * a, c, .6, '', .5); } }
  if (o.label) g += txt((P[0] + R[0]) / 2, (P[1] + R[1]) / 2 + 6, o.label, {anchor: 'middle', size: o.size || 16, fill: 'var(--ink)'});
  return g;
}

S.corner = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'hook') {
    const u = Math.min((W - 80) / 6, (H * .6) / 5), ox = W * .2, oy = H * .78, k = clamp(p / .75);
    const ang = k < .33 ? lerp(78, 98, k / .33) : k < .66 ? lerp(98, 90, (k - .33) / .33) : 90;
    const A = [ox + 4 * u, oy], B = FD.at(ox, oy, ang, 3 * u), c = Math.hypot(A[0] - B[0], A[1] - B[1]) / u;
    s += FD.ground(W, oy + 2) + seg(ox, oy, ox + 5.4 * u, oy, 'var(--wood)', 3) + seg(ox, oy, ...FD.at(ox, oy, ang, 4.2 * u), 'var(--wood)', 3);
    s += FD.stake(ox, oy, 22, {flag: false}) + FD.stake(A[0], A[1], 22, {label: '4 m', size: sz}) + FD.stake(B[0], B[1], 22, {label: '3 m', size: sz, lx: -20});
    const ok = Math.abs(c - 5) < .02, col = ok ? 'var(--ok)' : 'var(--amt)';
    s += seg(A[0], A[1] - 12, B[0], B[1] - 12, col, 2.2, '7 4') + txt((A[0] + B[0]) / 2 + 10, (A[1] + B[1]) / 2 - 20, `tape: ${c.toFixed(2)} m`, {size: n ? 14 : 17, fill: col});
    s += FD.arc(ox, oy, 26, 0, ang, {col, label: Math.round(ang) + '°', size: sz});
    if (ok) s += FD.square(ox, oy, 0, 14, {col: 'var(--ok)'});
    s += txt(W / 2, H * .1, ok ? 'diagonal exactly 5 m: the corner is square' : c < 5 ? 'diagonal short: the corner is too tight' : 'diagonal long: the corner is too open', {anchor: 'middle', size: n ? 13 : 17, fill: col});
    read = cell('One side', '3 m') + cell('Other side', '4 m') + cell('Diagonal', c.toFixed(2) + ' m', true) + cell('Corner', Math.round(ang) + '°');
    label = `Two foundation lines from a corner stake, 3 and 4 metres; the tape across reads ${c.toFixed(2)} metres and the corner is ${Math.round(ang)} degrees.`;
  } else if (step === 'squares') {
    const u = Math.min((W - 40) / 11, H / 12.5), C = [W * .36, H * .6], A = [C[0] + 4 * u, C[1]], B = [C[0], C[1] - 3 * u], k = clamp(p / .7);
    s += `<path d="M${[C, A, B].map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}Z" fill="var(--wood)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2"/>` + FD.square(C[0], C[1], 0, 12);
    if (k > .05) s += sqOn(C, A, 'var(--rate)', {grid: 4, label: k > .3 ? '16' : '', op: .2 * clamp(k * 3)});
    if (k > .3) s += sqOn(B, C, 'var(--fam)', {grid: 3, label: k > .5 ? '9' : ''});
    if (k > .6) s += sqOn(A, B, 'var(--amt)', {grid: 5, label: k > .8 ? '25' : ''});
    s += txt(W - (n ? 10 : 30), H * .14, k > .8 ? '9 + 16 = 25' : '', {anchor: 'end', size: n ? 20 : 26, fill: 'var(--amt)'});
    read = cell('Square on 3', 9) + cell('Square on 4', 16) + cell('Square on 5', k > .6 ? 25 : '…', true) + cell('9 + 16', '= 25');
    label = 'Squares built on the sides of a 3, 4, 5 triangle hold 9, 16 and 25 unit squares: 9 plus 16 is 25.';
  } else if (step === 'proof') {
    const a = 3, b = 4, L = Math.min(W * .4, H * .7) / (a + b), sx = W * .08, sy = H * .16, sx2 = W * .54, k = ease((p - .1) / .55);
    const box = (x, y) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1((a + b) * L)}" height="${f1((a + b) * L)}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`;
    s += box(sx, sy) + box(sx2, sy);
    const P = (x, y) => [sx + x * L, sy + y * L], tri = (pts, c = 'var(--wood)') => `<path d="M${pts.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}Z" fill="${c}" fill-opacity=".45" stroke="var(--ink)" stroke-width="1.2"/>`;
    s += tri([P(0, 0), P(b, 0), P(0, a)]) + tri([P(b, 0), P(a + b, 0), P(a + b, b)]) + tri([P(a + b, b), P(a + b, a + b), P(a, a + b)]) + tri([P(a, a + b), P(0, a + b), P(0, a)]);
    s += `<path d="M${[P(b, 0), P(a + b, b), P(a, a + b), P(0, a)].map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}Z" fill="var(--amt)" fill-opacity=".25"/>` + txt(sx + (a + b) * L / 2, sy + (a + b) * L / 2 + 6, 'c²', {anchor: 'middle', size: n ? 18 : 24, fill: 'var(--amt)'});
    const Q = (x, y) => [sx2 + x * L, sy + y * L], mv = (p0, p1) => [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k)];
    const t1 = [[Q(0, 0), Q(b, 0), Q(0, a)], [Q(b, 0), Q(a + b, 0), Q(a + b, b)], [Q(a + b, b), Q(a + b, a + b), Q(a, a + b)], [Q(a, a + b), Q(0, a + b), Q(0, a)]];
    const t2 = [[Q(0, 0), Q(b, 0), Q(0, a)], [Q(b, a), Q(0, a), Q(b, 0)], [Q(b, a), Q(a + b, a), Q(b, a + b)], [Q(a + b, a + b), Q(b, a + b), Q(a + b, a)]];
    t1.forEach((t, i) => s += tri(t.map((q, j) => mv(q, t2[i][j]))));
    if (k > .9) s += `<rect x="${f1(Q(b, 0)[0])}" y="${f1(Q(b, 0)[1])}" width="${f1(a * L)}" height="${f1(a * L)}" fill="var(--fam)" fill-opacity=".3"/><rect x="${f1(Q(0, a)[0])}" y="${f1(Q(0, a)[1])}" width="${f1(b * L)}" height="${f1(b * L)}" fill="var(--rate)" fill-opacity=".3"/>` + txt(Q(b + a / 2, 0)[0], Q(0, a / 2)[1] + 6, 'a²', {anchor: 'middle', size: n ? 16 : 22, fill: 'var(--fam)'}) + txt(Q(b / 2, 0)[0], Q(0, a + b / 2)[1] + 6, 'b²', {anchor: 'middle', size: n ? 16 : 22, fill: 'var(--rate)'});
    s += txt(W / 2, sy + (a + b) * L + (n ? 30 : 40), k > .9 ? 'same box, same 4 triangles: the gaps must match, so c² = a² + b²' : 'slide the four triangles…', {anchor: 'middle', size: n ? 11 : 14, fill: k > .9 ? 'var(--ink)' : 'var(--quiet)'});
    read = cell('Box', '(a + b)²') + cell('Left gap', 'c²') + cell('Right gap', k > .9 ? 'a² + b²' : '…', true) + cell('Triangles', '4 each side');
    label = 'Two equal boxes each hold four copies of a right triangle; one leaves a tilted square c squared, the other leaves squares a squared and b squared.';
  }
  return {svg: s, read, label};
};

S.ladder = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'guess' || step === 'ladder') {
    const u = Math.min((W - 80) / 12, (H * .7) / 11), wx = W * .75, gy = H * .86, rev = step === 'ladder';
    s += FD.ground(W, gy) + `<rect x="${f1(wx)}" y="${f1(gy - 10.4 * u)}" width="${f1(n ? 18 : 28)}" height="${f1(10.4 * u)}" fill="var(--wood)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4"/>`;
    const fx = wx - 6 * u, top = [wx, gy - 8 * u];
    s += seg(fx, gy, top[0], top[1], 'var(--ink)', 4) + seg(fx + 4, gy - 4, top[0] - 2, top[1] + 4, 'var(--wood)', 2);
    for (let i = 1; i < 10; i++) { const t = i / 10, x = lerp(fx, top[0], t), y = lerp(gy, top[1], t); s += seg(x - 5, y - 3, x + 5, y + 3, 'var(--ink)', 1.4); }
    s += FD.bracket(fx, wx, gy + 18, '6 m', {below: true, size: sz}) + txt((fx + top[0]) / 2 - 14, (gy + top[1]) / 2 - 8, '10 m', {anchor: 'end', size: sz, fill: 'var(--ink)'});
    if (!rev) {
      s += txt(wx - 10, top[1], '?', {anchor: 'end', size: 24, fill: 'var(--amt)'}) + txt(W * .3, H * .14, 'How high does it reach?', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
      read = cell('Ladder', '10 m') + cell('Foot from wall', '6 m') + cell('Height', '?', true) + cell('Wall corner', '90°');
      label = 'A 10 metre ladder with its foot 6 metres from a wall; the height it reaches is unknown.';
    } else {
      const k = clamp(p / .7);
      s += seg(wx - 4, gy, wx - 4, top[1], 'var(--amt)', 3) + FD.square(wx, gy, 180, 12);
      const lines = ['10² = 6² + h²', '100 = 36 + h²', 'h² = 64', 'h = 8 m'];
      lines.forEach((t, i) => { if (k < i / 4 + .05) return; s += txt(n ? 14 : 40, H * .14 + i * (n ? 24 : 30), t, {size: n ? 16 : 20, fill: i === 3 ? 'var(--amt)' : 'var(--ink)'}); });
      const gv = G['302-ladder']; if (gv === '4' && k > .9) s += txt(n ? 14 : 40, H * .14 + 4.4 * (n ? 24 : 30), 'Not 10 − 6: the squares subtract, not the sides.', {size: n ? 11 : 13, fill: 'var(--no)'});
      if (gv === '12' && k > .9) s += txt(n ? 14 : 40, H * .14 + 4.4 * (n ? 24 : 30), 'The ladder is the long side: subtract, don\'t add.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('10²', 100) + cell('6²', 36) + cell('h²', 64) + cell('Height', k > .7 ? '8 m' : '…', true);
      label = 'The ladder, ground and wall make a right triangle: 100 minus 36 is 64, so the ladder reaches 8 metres up.';
    }
  } else if (step === 'grid') {
    const x0 = 0, x1 = 9, y0 = 0, y1 = 6, u = Math.min((W - 60) / 9, (H * .7) / 6), L = (W - 9 * u) / 2, B = H * .85, X = v => L + v * u, Y = v => B - v * u, k = clamp(p / .7);
    for (let v = 0; v <= 9; v++) s += seg(X(v), Y(0), X(v), Y(6), 'var(--ink)', .6, '', .3); for (let v = 0; v <= 6; v++) s += seg(X(0), Y(v), X(9), Y(v), 'var(--ink)', .6, '', .3);
    s += seg(X(2), Y(1), X(8), Y(1), 'var(--amt)', 2.2) + seg(X(8), Y(1), X(8), Y(5), 'var(--rate)', 2.2) + txt(X(5), Y(1) + 18, '6', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) + txt(X(8) + 8, Y(3), '4', {size: sz, fill: 'var(--rate)'});
    s += seg(X(2), Y(1), X(lerp(2, 8, k)), Y(lerp(1, 5, k)), 'var(--ink)', 2.6) + dot(X(2), Y(1), 'var(--amt)', 6) + dot(X(8), Y(5), 'var(--amt)', 6) + txt(X(2), Y(1) + 18, 'well', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) + txt(X(8), Y(5) - 12, 'shed', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    const d = Math.sqrt(52);
    if (k > .95) s += txt(X(4.4), Y(3.6), `√(36 + 16) = ${d.toFixed(2)}`, {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    read = cell('Along the grid', '6 + 4 = 10') + cell('Straight across', k > .95 ? d.toFixed(2) : '…', true) + cell('Saved', k > .95 ? (10 - d).toFixed(2) + ' units' : '…') + cell('From', '305');
    label = `From the well at 2 comma 1 to the shed at 8 comma 5: 10 units along the grid, ${d.toFixed(2)} straight across.`;
  }
  return {svg: s, read, label};
};

S.check = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'try') {
    const u = Math.min((W - 80) / 8, (H * .6) / 6), x = (W - 8 * u) / 2, y = H * .2, k = clamp((p - .1) / .55);
    const P = [[x, y + 6 * u], [x + 8 * u, y + 6 * u], [x + 8 * u + 18, y], [x + 18, y]];
    s += `<path d="M${P.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}Z" fill="var(--grn)" fill-opacity=".08" stroke="var(--wood)" stroke-width="3"/>`;
    const d1 = Math.hypot(P[2][0] - P[0][0], P[2][1] - P[0][1]) / u, d2 = Math.hypot(P[3][0] - P[1][0], P[3][1] - P[1][1]) / u;
    s += seg(...P[0], ...P[2], 'var(--amt)', 1.6, '6 4') + seg(...P[1], ...P[3], 'var(--rate)', 1.6, '6 4');
    s += txt(W / 2, y + 6 * u + 26, '8 m × 6 m: a square-cornered plot needs both diagonals = 10 m', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--quiet)'});
    if (k > .4) s += txt(P[2][0] - 10, P[2][1] + 30, `${(d1 * 1).toFixed(2)} m`, {anchor: 'end', size: sz, fill: 'var(--amt)'}) + txt(P[3][0] + 10, P[3][1] + 30, `${d2.toFixed(2)} m`, {size: sz, fill: 'var(--rate)'});
    if (k > .8) s += txt(W / 2, H * .1, 'diagonals don\'t match: the corners aren\'t square', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--no)'});
    read = cell('Sides', '8 m, 6 m') + cell('Should be', '√100 = 10 m') + cell('Measured', k > .4 ? `${d1.toFixed(2)}, ${d2.toFixed(2)}` : '…', true) + cell('Square?', k > .8 ? 'no' : '…');
    label = `An 8 by 6 metre plot whose top edge has slipped: its diagonals measure ${d1.toFixed(2)} and ${d2.toFixed(2)} metres instead of 10.`;
  } else if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 16 : 40, ty = H * .2, rh = n ? 22 : 28;
    s += txt(tx, ty, n ? 'Plimpton 322 (about 1800 BCE): its rows fit' : 'Plimpton 322, about 1800 BCE: the triangles behind its rows', {size: n ? 12 : 15, fill: 'var(--quiet)'});
    const rows = [[119, 120, 169], [3367, 3456, 4825], [4601, 4800, 6649]];
    rows.forEach(([a, b, c], i) => { if (k < i / 3.5 + .05) return; s += txt(tx, ty + (i + 1.2) * rh, `${a}² + ${b}² = ${c}²`, {size: n ? 14 : 18, fill: i === 3 ? 'var(--fam)' : 'var(--ink)'}) + txt(W - (n ? 10 : 40), ty + (i + 1.2) * rh, a * a + b * b === c * c ? '✓' : '✗', {anchor: 'end', size: n ? 14 : 18, fill: 'var(--ok)'}); });
    if (k > .8) s += txt(tx, ty + 4.8 * rh, 'Pythagoras lived about 1,300 years later.', {size: n ? 12 : 15, fill: 'var(--amt)'});
    read = cell('Tablet', 'Plimpton 322') + cell('Age', '~3,800 yrs') + cell('Pythagoras', 'c. 500 BCE', true) + cell('First known proof', 'Euclid I.47');
    label = 'Rows of Pythagorean triples like 119, 120, 169, on a Babylonian tablet about 1,300 years older than Pythagoras.';
  } else if (step === 'bend') {
    const ang = lerp(60, 120, (1 - Math.cos(clamp((p - .05) / .8) * Math.PI)) / 2), u = Math.min((W - 60) / 9, (H * .6) / 5), ox = W * .3, oy = H * .78, c = lawc(3, 4, ang);
    const A = [ox + 4 * u, oy], B = FD.at(ox, oy, ang, 3 * u);
    s += `<path d="M${f1(ox)} ${f1(oy)}L${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}Z" fill="var(--wood)" fill-opacity=".2" stroke="var(--ink)" stroke-width="2"/>` + FD.arc(ox, oy, 24, 0, ang, {label: Math.round(ang) + '°', size: sz, col: Math.abs(ang - 90) < .6 ? 'var(--ok)' : 'var(--amt)'});
    s += txt(W - (n ? 10 : 30), H * .16, `c² = ${(c * c).toFixed(1)}`, {anchor: 'end', size: n ? 16 : 20, fill: 'var(--amt)'}) + txt(W - (n ? 10 : 30), H * .16 + (n ? 24 : 30), 'a² + b² = 25', {anchor: 'end', size: n ? 14 : 18, fill: 'var(--quiet)'});
    s += txt(W - (n ? 10 : 30), H * .16 + (n ? 48 : 60), ang < 89.4 ? 'tight corner: c² less' : ang > 90.6 ? 'open corner: c² more' : 'right angle: equal', {anchor: 'end', size: sz, fill: Math.abs(ang - 90) < .6 ? 'var(--ok)' : 'var(--ink)'});
    read = cell('Corner', Math.round(ang) + '°') + cell('Long side c', c.toFixed(2), true) + cell('c²', (c * c).toFixed(1)) + cell('Equals 25 only at', '90°');
    label = `Sides 3 and 4 with a ${Math.round(ang)} degree corner: the third side is ${c.toFixed(2)}, so c squared is ${(c * c).toFixed(1)}, not 25.`;
  } else if (step === 'names') {
    const u = Math.min((W - 60) / 9, (H * .55) / 5), C = [W * .3, H * .74], A = [C[0] + 4 * u, C[1]], B = [C[0], C[1] - 3 * u];
    s += `<path d="M${[C, A, B].map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}Z" fill="var(--wood)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2"/>` + FD.square(C[0], C[1], 0, 12);
    s += txt((C[0] + A[0]) / 2, C[1] + 20, 'leg a', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + txt(C[0] - 8, (C[1] + B[1]) / 2, 'leg b', {anchor: 'end', size: sz, fill: 'var(--fam)'}) + txt((A[0] + B[0]) / 2 + 10, (A[1] + B[1]) / 2 - 8, 'hypotenuse c', {size: sz, fill: 'var(--amt)'});
    s += txt(W * .78, H * .3, 'a² + b² = c²', {anchor: 'middle', size: n ? 20 : 28, fill: 'var(--ink)'}) + txt(W * .78, H * .3 + (n ? 26 : 34), '3, 4, 5 · 5, 12, 13 · 8, 15, 17', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--quiet)'});
    read = cell('Square corner', 'right angle') + cell('Side across from it', 'hypotenuse', true) + cell('Other two', 'legs') + cell('Whole-number sets', 'triples');
    label = 'A right triangle labelled with legs a and b and hypotenuse c, beside a squared plus b squared equals c squared.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '302', title: 'Right triangles', real: 'Pythagorean theorem',
  intro: 'A square corner hides a rule about squares. Build a square on each side of a right triangle and the two small squares exactly fill the big one. Builders have used it for thousands of years to make corners true.',
  remember: ['107', 'What is √25?', [['12.5', 0], ['5', 1], ['625', 0]], '5 × 5 = 25, so √25 = 5. Squares and square roots do all the work today.'],
  cards: [
    ['corner', 'hook', 1.6, 'The scene', 'Is the corner square?', '<p>Builders laying out a foundation need a perfect square corner, and no square tool is that big. So they use a tape.</p><p>Mark 3 m along one line and 4 m along the other, then swing a line until the tape between the marks reads 5 m. Now the corner is 90°.</p>'],
    ['corner', 'squares', 1.3, 'Squares on the sides', '9 + 16 = 25', '<p>Build a square on each side of the 3-4-5 triangle and count unit squares: 9 and 16 on the short sides, 25 on the long one.</p><p>The two small squares exactly fill the big one. That\'s the whole rule.</p>'],
    ['corner', 'proof', 1.5, 'Why it works', 'Slide the triangles', '<p>Put four copies of any right triangle in a big box. Arranged one way, they leave a tilted square: c². Slide them around and they leave two squares: a² and b².</p><p>Same box, same triangles, so the leftover space must be equal: a² + b² = c².</p>'],
    ['ladder', 'guess', 1, 'Your guess first', 'How high does the ladder reach?', '<p>A 10 m ladder leans on a wall with its foot 6 m out. How high up the wall does it reach?</p>', {id: 'ladder', correct: '8', opts: [['4', '4 m'], ['8', '8 m'], ['12', 'About 11.7 m'], ['16', '16 m']], ok: 'Yes. 10² − 6² = 100 − 36 = 64, and √64 = 8.', no: 'Not quite. It\'s 8 m. The squares subtract: 10² − 6² = 64, and √64 = 8.'}],
    ['ladder', 'ladder', 1.4, 'Squares, not sides', 'Subtract the squares', '<p>The ladder is the long side, opposite the square corner. So 6² + h² = 10², and h² = 100 − 36 = 64. The ladder reaches 8 m.</p><p>Subtracting the sides (10 − 6 = 4) or adding the squares are the usual slips.</p>'],
    ['ladder', 'grid', 1.3, 'Distance on the grid', 'Straight across the grass', '<p>Back to 305: well at (2, 1), shed at (8, 5). The grid walk is 6 east and 4 north. Those are the legs of a right triangle.</p><p>Straight across: √(36 + 16) = √52 ≈ 7.21 units, not 10.</p>'],
    ['check', 'try', 1.3, 'Try it', 'Check a plot', '<p>Before you scroll: a plot is meant to be 8 m by 6 m with square corners. How long should each diagonal be?</p><p>√(64 + 36) = 10 m. Here they read different lengths, so the plot\'s been staked out of square.</p>', null, 'try'],
    ['check', 'history', 1.3, 'A little history', 'Older than Pythagoras', '<p>A Babylonian clay tablet, Plimpton 322, from about 1800 BCE lists sides of right triangles: 119 and 169, whose third side is 120. Some rows are too large to find by guessing.</p><p>Pythagoras lived about 1,300 years later. The oldest proof we have is in Euclid.</p>'],
    ['check', 'bend', 1.3, 'Where the rule stops', 'Only for square corners', '<p>Keep the sides 3 and 4 but open or close the corner. The third side changes, and a² + b² = c² holds only at exactly 90°.</p><p>A tight corner makes c² less than 25; an open one makes it more. That\'s why a long tape reading means "too open."</p>'],
    ['check', 'names', 1.1, 'Now the real names', 'Pythagorean theorem', '<p>The side across from the right angle is the <b>hypotenuse</b>; the other two are <b>legs</b>. The rule a² + b² = c² is the <b>Pythagorean theorem</b>. Whole-number sets like 3, 4, 5 are <b>Pythagorean triples</b>. Using 3-4-5 to make a square corner uses its <b>converse</b>.</p>']
  ],
  sheets: [['corner', '302A'], ['ladder', '302B'], ['check', '302C']],
  prac: [
    ['A rectangular gate is 1.2 m wide and 0.9 m tall. How long is the diagonal brace?', ['The brace is the hypotenuse: c² = 1.2² + 0.9².', '1.44 + 0.81 = 2.25.', 'c = √2.25 = <b>1.5 m</b> (a 3-4-5 triangle, scaled down).']],
    ['Is a triangle with sides 7, 24 and 25 a right triangle?', '<b>Yes.</b> 7² + 24² = 49 + 576 = 625 = 25².'],
    ['A ramp rises 1 m over 12 m along the ground (205\'s legal limit). How long is the ramp surface?', '<b>About 12.04 m.</b> √(1 + 144) = √145 ≈ 12.04: barely longer than the ground.']
  ],
  names: [['The square corner', 'A right angle.'], ['The side across from it', 'The hypotenuse, always the longest side.'], ['The other two sides', 'The legs.'], ['a² + b² = c²', 'The Pythagorean theorem.'], ['Whole-number right triangles', 'Pythagorean triples: 3-4-5, 5-12-13, 8-15-17.'], ['3-4-5 makes a square corner', 'The converse of the theorem.']],
  sources: [
    ['Plimpton 322: Babylonian Pythagorean triples, about 1800 BCE', 'https://en.wikipedia.org/wiki/Plimpton_322'],
    ['Casselman, the Babylonian tablet Plimpton 322', 'https://personal.math.ubc.ca/~cass/courses/m446-03/pl322/pl322.html'],
    ['Euclid, Elements I.47 (Joyce)', 'https://mathcs.clarku.edu/~djoyce/elements/bookI/propI47.html'],
    ['The 3-4-5 method for squaring corners (carpentry)', 'https://www.aconcordcarpenter.com/?p=472'],
    ['Errors high school students make applying the Pythagorean theorem', 'https://www.scielo.br/j/bolema/a/wd97pKjzkcD66Nm6vSF9pwC/?lang=en']
  ],
  outro: 'Next door: 308 Angles from ratios names the triangle\'s angles, 310 Arrows with size and direction measures arrow lengths with this rule, and 010 Showing it must be true is about proofs like the one above.'
};
buildPage(PAGE);
