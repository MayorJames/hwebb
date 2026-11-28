/* ---------- 307 Same shape, different size: scenes ---------- */
const S = {};
/* a farmhouse outline in plan units: walls then roof peak */
const HOUSE = [[0, 0], [6, 0], [6, 4], [3, 6], [0, 4]];
const poly = (pts, X, Y, c, o = {}) => `<path d="M${pts.map(([a, b]) => f1(X(a)) + ' ' + f1(Y(b))).join('L')}Z" fill="${o.fill || c}" fill-opacity="${o.op != null ? o.op : .15}" stroke="${c}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;

S.shadow = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  const gy = H * .8;
  if (step === 'hook' || step === 'ratio') {
    const sun = step === 'hook' ? lerp(52, 34, ease(p / .7)) : 34, t = Math.tan(sun * Math.PI / 180);
    const sx = n ? 18 : 40, u = Math.min((W - 24 - sx) / 31, H / 22), poleX = sx + 2 * u, towerX = sx + (n ? 9 : 12) * u, poleH = 2, towerH = 12;
    const ps = poleH / t, ts = towerH / t;
    s += FD.ground(W, gy, {step: 46});
    s += `<rect x="${f1(towerX - 1.2 * u)}" y="${f1(gy - towerH * u)}" width="${f1(2.4 * u)}" height="${f1(towerH * u)}" fill="var(--wood)" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.6"/><path d="M${f1(towerX - 1.6 * u)} ${f1(gy - towerH * u)}L${f1(towerX)} ${f1(gy - (towerH + 1.4) * u)}L${f1(towerX + 1.6 * u)} ${f1(gy - towerH * u)}Z" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/>`;
    s += seg(poleX, gy, poleX, gy - poleH * u, 'var(--ink)', 3) + FD.surveyor(poleX - u * 1.4, gy, n ? 30 : 40);
    s += `<rect x="${f1(poleX)}" y="${f1(gy - 2)}" width="${f1(ps * u)}" height="4" fill="var(--quiet)" fill-opacity=".7"/><rect x="${f1(towerX)}" y="${f1(gy - 3)}" width="${f1(Math.min(ts * u, W - towerX - 8))}" height="6" fill="var(--quiet)" fill-opacity=".7"/>`;
    if (step === 'ratio') {
      const k = ease(p / .6);
      s += `<path d="M${f1(poleX)} ${f1(gy)}L${f1(poleX)} ${f1(gy - poleH * u)}L${f1(poleX + ps * u)} ${f1(gy)}Z" fill="var(--amt)" fill-opacity="${(.25 * k).toFixed(2)}" stroke="var(--amt)" stroke-width="1.4"/><path d="M${f1(towerX)} ${f1(gy)}L${f1(towerX)} ${f1(gy - towerH * u)}L${f1(towerX + ts * u)} ${f1(gy)}Z" fill="var(--amt)" fill-opacity="${(.12 * k).toFixed(2)}" stroke="var(--amt)" stroke-width="1.4" stroke-dasharray="6 4"/>`;
      s += txt(W - (n ? 10 : 30), H * .14, 'height ÷ shadow is the same:', {anchor: 'end', size: n ? 12 : 15, fill: 'var(--ink)'}) + txt(W - (n ? 10 : 30), H * .14 + (n ? 22 : 28), `2 ÷ ${ps.toFixed(1)} = 12 ÷ ${ts.toFixed(1)}`, {anchor: 'end', size: n ? 15 : 19, fill: 'var(--amt)'});
    } else s += txt(W / 2, H * .12, 'how tall is the water tower?', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    s += FD.bracket(poleX, poleX + ps * u, gy + 18, `${ps.toFixed(1)} m`, {below: true, size: n ? 10 : 12}) + FD.bracket(towerX, towerX + Math.min(ts * u, W - towerX - 8), gy + 40, `${ts.toFixed(1)} m`, {below: true, size: n ? 10 : 12, col: 'var(--rate)'});
    read = cell('Pole', '2 m') + cell('Pole shadow', ps.toFixed(1) + ' m') + cell('Tower shadow', ts.toFixed(1) + ' m') + cell('Tower', step === 'ratio' ? '12 m' : '?', true);
    label = `A 2 metre pole casts a ${ps.toFixed(1)} metre shadow while the water tower casts ${ts.toFixed(1)} metres.`;
  } else if (step === 'guess' || step === 'area') {
    const rev = step === 'area', k = rev ? ease(p / .6) : 0, u = Math.min(W / 14, H / 9), x0 = n ? 14 : 40, y0 = H * .82;
    const X = v => x0 + v * u, Y = v => y0 - v * u;
    s += poly([[0, 0], [3, 0], [3, 2], [0, 2]], X, Y, 'var(--grn)', {op: .3}) + txt(X(1.5), Y(1) + 5, '1 L', {anchor: 'middle', size: sz, fill: 'var(--ink)'}) + txt(X(1.5), Y(0) + 18, 'small sign', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    const bx = n ? 4 : 5;
    s += poly([[bx, 0], [bx + 6, 0], [bx + 6, 4], [bx, 4]], X, Y, 'var(--grn)', {op: rev ? .08 : .2, dash: rev ? '' : '6 4'});
    if (rev) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const q = i * 2 + j; if (k > q / 4) s += poly([[bx + i * 3, j * 2], [bx + i * 3 + 3, j * 2], [bx + i * 3 + 3, j * 2 + 2], [bx + i * 3, j * 2 + 2]], X, Y, 'var(--grn)', {op: .3, w: 1.2}) + txt(X(bx + i * 3 + 1.5), Y(j * 2 + 1) + 5, '1 L', {anchor: 'middle', size: sz, fill: 'var(--ink)'}); }
    s += txt(X(bx + 3), Y(0) + 18, 'twice as wide, twice as tall', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    s += txt(W / 2, H * .12, rev ? (k > .95 ? 'four small signs fit: 4 litres' : 'tile the big sign with small ones…') : '1 litre of paint covers the small sign', {anchor: 'middle', size: n ? 13 : 17, fill: rev && k > .95 ? 'var(--amt)' : 'var(--ink)'});
    if (rev) { const gv = G['307-paint']; if (gv === '2' && k > .95) s += txt(W / 2, H * .2, 'Double the lengths and the area doubles twice: × 2 × 2.', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'}); }
    read = cell('Lengths', '× 2') + cell('Area', rev && k > .95 ? '× 4' : '?', true) + cell('Paint', rev && k > .95 ? '4 L' : '?') + cell('Rule', 'area: × k²');
    label = rev ? 'The big sign, twice as wide and twice as tall, holds four copies of the small one: four litres of paint.' : 'A small sign that takes one litre of paint, and a big sign twice as wide and twice as tall.';
  }
  return {svg: s, read, label};
};

S.plan = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'plan') {
    const k = clamp(p / .7), u1 = Math.min(W / 30, H / 18), x1 = n ? 14 : 30, x2 = W * (n ? .38 : .4), yb = H * .78, u2 = Math.min((W - x2 - (n ? 60 : 110)) / 6, H * .62 / 6);
    s += poly(HOUSE, v => x1 + v * u1, v => yb - v * u1, 'var(--ink)', {op: .1}) + txt(x1 + 3 * u1, yb + 18, 'plan, 1 : 100', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    const kk = ease(k);
    s += poly(HOUSE, v => x2 + v * lerp(u1, u2, kk), v => yb - v * lerp(u1, u2, kk), 'var(--wood)', {op: .15});
    if (kk > .9) { s += FD.bracket(x2, x2 + 6 * u2, yb + 18, '6 cm on plan → 6 m', {below: true, size: sz}); s += n ? txt(x2 + 3 * u2, yb - 6 * u2 - 10, '4 cm → 4 m walls', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) : txt(x2 + 6 * u2 + 10, yb - 2 * u2, '4 cm → 4 m', {size: sz, fill: 'var(--amt)'}); }
    read = cell('Plan wall', '6 cm') + cell('Real wall', '6 m', true) + cell('Every length', '× 100') + cell('Angles', 'unchanged');
    label = 'A house plan at 1 to 100 grows into the full-size house: every length times 100, every angle the same.';
  } else if (step === 'angles') {
    const k = ease(p / .7), u = Math.min(W / 22, H / 14), cx = W * .3, yb = H * .8, sc = lerp(1, 2.2, k);
    const T = [[0, 0], [4, 0], [1.2, 3]];
    s += poly(T, v => cx + v * u, v => yb - v * u, 'var(--ink)', {op: .1});
    s += poly(T, v => cx + 5.2 * u + v * u * sc, v => yb - v * u * sc, 'var(--amt)', {op: .15});
    const ang = (A, B, C) => { const a1 = Math.atan2(B[1] - A[1], B[0] - A[0]), a2 = Math.atan2(C[1] - A[1], C[0] - A[0]); return Math.abs(a2 - a1) * 180 / Math.PI; };
    const angs = [ang(T[0], T[1], T[2]), ang(T[1], T[2], T[0]), ang(T[2], T[0], T[1])];
    s += FD.arc(cx, yb, 18, 0, angs[0], {size: n ? 10 : 12, label: Math.round(angs[0]) + '°'}) + FD.arc(cx + 5.2 * u, yb, 18 * sc * .6, 0, angs[0], {size: n ? 10 : 12, label: Math.round(angs[0]) + '°'});
    read = cell('Scale', '× ' + sc.toFixed(1)) + cell('Sides', '× ' + sc.toFixed(1)) + cell('Angles', angs.map(a => Math.round(a) + '°').join(', '), true) + cell('Shape', 'the same');
    label = `A triangle scaled by ${sc.toFixed(1)}: every side grows by that factor and every angle stays the same.`;
  } else if (step === 'notsim') {
    const k = ease(p / .6), u = Math.min(W / 22, H / 12), x1 = n ? 14 : 40, yb = H * .78;
    s += poly([[0, 0], [4, 0], [4, 3], [0, 3]], v => x1 + v * u, v => yb - v * u, 'var(--grn)', {op: .2}) + txt(x1 + 2 * u, yb + 18, '4 × 3', {anchor: 'middle', size: sz});
    const x2 = x1 + (n ? 5 : 6) * u, add = 2 * k;
    s += poly([[0, 0], [4 + add, 0], [4 + add, 3 + add], [0, 3 + add]], v => x2 + v * u, v => yb - v * u, 'var(--no)', {op: .12});
    s += txt(x2 + (4 + add) / 2 * u, yb + 18, `${(4 + add).toFixed(0)} × ${(3 + add).toFixed(0)}: add 2 to each`, {anchor: 'middle', size: sz, fill: 'var(--no)'});
    if (k > .9) s += txt(W / 2, H * .12, '4 : 3 became 6 : 5, a squarer shape: not similar', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)'});
    read = cell('Original', '4 × 3') + cell('Add 2', '6 × 5') + cell('Same shape?', k > .9 ? 'no' : '…', true) + cell('Multiply instead', '8 × 6');
    label = 'A 4 by 3 plot with 2 added to each side becomes 6 by 5, a different shape; multiplying would keep it similar.';
  }
  return {svg: s, read, label};
};

S.scale = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'cube') {
    const iso = (x0, y0, u) => (i, j, k) => [x0 + (i - j) * u * .87, y0 + (i + j) * u * .5 - k * u];
    const cube = (P, i, j, k) => { const q = (a, b, c) => P(i + a, j + b, k + c).map(f1).join(' '); return `<path d="M${q(0, 0, 1)}L${q(1, 0, 1)}L${q(1, 1, 1)}L${q(0, 1, 1)}Z" fill="var(--wood)" fill-opacity=".4" stroke="var(--ink)" stroke-width=".9"/><path d="M${q(1, 0, 1)}L${q(1, 1, 1)}L${q(1, 1, 0)}L${q(1, 0, 0)}Z" fill="var(--wood)" fill-opacity=".25" stroke="var(--ink)" stroke-width=".9"/><path d="M${q(0, 1, 1)}L${q(1, 1, 1)}L${q(1, 1, 0)}L${q(0, 1, 0)}Z" fill="var(--wood)" fill-opacity=".15" stroke="var(--ink)" stroke-width=".9"/>`; };
    const u = Math.min(W, H) * (n ? .07 : .075), k = clamp(p / .7);
    s += cube(iso(W * .2, H * .62, u), 0, 0, 0) + txt(W * .2, H * .86, '1 hay bale', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    const P = iso(W * .64, H * .52, u), cells = []; for (let kk = 0; kk < 2; kk++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) cells.push([i, j, kk]);
    cells.sort((a, b) => (a[2] - b[2]) || ((a[0] + a[1]) - (b[0] + b[1]))).forEach(([i, j, kk], q) => { if (k > q / 8) s += cube(P, i, j, kk); });
    s += txt(W * .64, H * .86, `stack twice as big: ${Math.min(8, Math.floor(k * 8 + 1e-6))} bales`, {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    read = cell('Lengths', '× 2') + cell('Faces (area)', '× 4') + cell('Bales (volume)', k > .95 ? '× 8' : '…', true) + cell('Rule', 'volume: × k³');
    label = 'A stack of hay bales twice as long, wide and tall holds eight bales.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), u = Math.min(W / 26, H / 14), x0 = n ? 14 : 40, y0 = H * .78;
    s += FD.ground(W, y0);
    s += `<rect x="${f1(x0)}" y="${f1(y0 - 9 * u)}" width="${f1(1.2 * u)}" height="${f1(9 * u)}" fill="var(--wood)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.4"/>` + seg(x0, y0 - 9 * u, x0 + 15 * u, y0, 'var(--yel)', 1.2, '5 4');
    s += seg(x0 + 10 * u, y0, x0 + 10 * u, y0 - 3 * u, 'var(--ink)', 3) + txt(x0 + 10 * u + 6, y0 - 3 * u, '1.8 m stick', {size: n ? 10 : 12, fill: 'var(--ink)'});
    s += FD.bracket(x0 + 10 * u, x0 + 15 * u, y0 + 18, '3 m', {below: true, size: n ? 10 : 12, col: 'var(--rate)'}) + FD.bracket(x0, x0 + 15 * u, y0 + 40, '25 m shadow', {below: true, size: n ? 10 : 12, col: 'var(--rate)'});
    s += txt(W - (n ? 10 : 30), H * .16, k > .5 ? '1.8 ÷ 3 = 0.6 → 25 × 0.6 = 15 m' : 'how tall is the silo?', {anchor: 'end', size: n ? 14 : 18, fill: k > .5 ? 'var(--amt)' : 'var(--ink)'});
    read = cell('Stick', '1.8 m') + cell('Its shadow', '3 m') + cell('Silo shadow', '25 m') + cell('Silo', k > .5 ? '15 m' : '?', true);
    label = 'A silo casts a 25 metre shadow when a 1.8 metre stick casts 3 metres: the silo is 15 metres tall.';
  } else if (step === 'eratos') {
    const cx = W * (n ? .5 : .36), cy = H * (n ? .56 : .58), R = Math.min(W * (n ? .3 : .26), H * .32), k = ease(p / .7), a = 7.2 * Math.PI / 180;
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" fill="var(--rate)" fill-opacity=".06" stroke="var(--ink)" stroke-width="1.6"/>`;
    const A = [cx, cy - R], B = [cx + R * Math.sin(a * 3), cy - R * Math.cos(a * 3)];
    s += seg(cx, cy, A[0], A[1] - 26, 'var(--quiet)', 1, '4 3') + seg(cx, cy, B[0] + Math.sin(a * 3) * 26, B[1] - Math.cos(a * 3) * 26, 'var(--quiet)', 1, '4 3');
    for (let i = 0; i < 4; i++) { const x = cx - R * .4 + i * R * .35; s += `<path d="M${f1(x)} ${f1(cy - R - 70)}L${f1(x)} ${f1(cy - R - 34)}" stroke="var(--yel)" stroke-width="1.4"/><path d="M${f1(x)} ${f1(cy - R - 34)}l-4 -8m4 8l4 -8" stroke="var(--yel)" stroke-width="1.4" fill="none"/>`; }
    s += txt(A[0] - 6, A[1] - 10, 'Syene', {anchor: 'end', size: sz, fill: 'var(--ink)'}) + txt(B[0] + 8, B[1] - 6, 'Alexandria', {size: sz, fill: 'var(--ink)'});
    if (k > .3) s += FD.arc(cx, cy, R * .3, 90 - 21.6, 90, {label: '7.2°', size: sz}) + txt(cx, cy + R + (n ? 14 : 20), 'angle drawn 3× larger', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    if (k > .6) { if (n) s += txt(W / 2, H * .965, '1/50 of a circle → 50 × 5,000 = 250,000 stadia', {anchor: 'middle', size: 11, fill: 'var(--amt)'}); else s += txt(W - 30, H * .16, '7.2° is 1/50 of a circle', {anchor: 'end', size: 16, fill: 'var(--ink)'}) + txt(W - 30, H * .16 + 28, 'Earth ≈ 50 × 5,000 = 250,000 stadia', {anchor: 'end', size: 16, fill: 'var(--amt)'}); }
    read = cell('Angle', '7.2° = 1/50') + cell('Cities apart', '5,000 stadia') + cell('Around Earth', '250,000 stadia', true) + cell('When', 'c. 240 BCE');
    label = 'The Sun overhead at Syene casts a 7.2 degree shadow at Alexandria: one fiftieth of a circle, so Earth is fifty times the distance between them. Angle drawn larger for clarity.';
  } else if (step === 'ant') {
    const k = ease(p / .7), sc = lerp(1, 10, k), area = sc * sc, vol = sc * sc * sc;
    const G2 = MS_graph(W, H, n);
    s += G2.g;
    const pts = Array.from({length: 41}, (_, i) => 1 + 9 * i / 40);
    s += `<path d="M${pts.map(t => f1(G2.X(t)) + ' ' + f1(G2.Y(t * t))).join('L')}" fill="none" stroke="var(--rate)" stroke-width="2.2"/>` + `<path d="M${pts.filter(t => t ** 3 <= 1000).map(t => f1(G2.X(t)) + ' ' + f1(G2.Y(t ** 3))).join('L')}" fill="none" stroke="var(--amt)" stroke-width="2.2"/>`;
    s += dot(G2.X(sc), G2.Y(area), 'var(--rate)', 5) + dot(G2.X(sc), G2.Y(Math.min(1000, vol)), 'var(--amt)', 5);
    s += txt(G2.X(9.8), G2.Y(100) - 8, 'leg strength: × k²', {anchor: 'end', size: sz, fill: 'var(--rate)'}) + txt(G2.X(9.8), G2.Y(900), 'weight: × k³', {anchor: 'end', size: sz, fill: 'var(--amt)'});
    read = cell('Scale', '× ' + sc.toFixed(1)) + cell('Leg strength', '× ' + area.toFixed(0)) + cell('Weight', '× ' + vol.toFixed(0), true) + cell('Strain on legs', '× ' + sc.toFixed(1));
    label = `Scaling an animal by ${sc.toFixed(1)}: leg strength grows ${area.toFixed(0)} times but weight ${vol.toFixed(0)} times.`;
  } else if (step === 'names') {
    const u = Math.min(W / 22, H / 14), yb = H * .78, x1 = n ? 14 : 40;
    s += poly(HOUSE, v => x1 + v * u, v => yb - v * u, 'var(--ink)', {op: .1}) + poly(HOUSE, v => x1 + 7.5 * u + v * u * 1.8, v => yb - v * u * 1.8, 'var(--amt)', {op: .12});
    s += txt(W - (n ? 10 : 30), H * .14, 'scale factor k = 1.8', {anchor: 'end', size: n ? 15 : 19, fill: 'var(--amt)'}) + txt(W - (n ? 10 : 30), H * .14 + (n ? 22 : 28), 'lengths × k · area × k² · volume × k³', {anchor: 'end', size: n ? 11 : 14, fill: 'var(--quiet)'});
    read = cell('Same shape', 'similar', true) + cell('Multiplier', 'scale factor') + cell('Plan to real', 'scale 1 : 100') + cell('Areas', '× k²');
    label = 'Two similar house outlines with scale factor 1.8, beside the rules for length, area and volume.';
  }
  return {svg: s, read, label};
};
function MS_graph(W, H, n) {
  const x = n ? 40 : 64, y = H * .12, w = W - x - (n ? 14 : 30), h = H * .72, X = v => x + w * (v - 1) / 9, Y = v => y + h - h * v / 1000;
  let g = seg(x, y + h, x + w, y + h, 'var(--ink)', 1.4) + seg(x, y, x, y + h, 'var(--ink)', 1.4);
  [1, 4, 7, 10].forEach(v => g += txt(X(v), y + h + 16, '× ' + v, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}));
  [0, 500, 1000].forEach(v => g += txt(x - 6, Y(v) + 4, v, {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'}));
  g += txt(x + 6, y + 12, 'growth as size scales up', {size: n ? 11 : 13, fill: 'var(--ink)'});
  return {X, Y, g};
}
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '307', title: 'Same shape, different size', real: 'Similarity and scale',
  intro: 'A plan, a model and the real farmhouse are the same shape at different sizes. Every length is multiplied by one number and every angle stays put. Ratios from 106 let you measure things you can\'t reach, and they also hide a trap about areas.',
  remember: ['106', 'A soup for 4 uses 6 tomatoes. How many for 6 people?', [['8', 0], ['9', 1], ['12', 0]], 'Multiply, don\'t add: 1½ tomatoes per person, so 9. Scaling shapes works the same way.'],
  cards: [
    ['shadow', 'hook', 1.5, 'The scene', 'A tower you can\'t climb', '<p>The surveyor needs the height of the farm\'s water tower and has no ladder that tall. What she does have is a 2 m pole, a tape and a sunny afternoon.</p><p>Both shadows stretch as the Sun sinks, but they stretch together.</p>'],
    ['shadow', 'ratio', 1.4, 'Shadows in proportion', 'Same Sun, same slant', '<p>At any moment the Sun hits the pole and the tower at the same slant, so their triangles are the same shape. Height ÷ shadow is the same for both.</p><p>Measure the two shadows and the tower\'s height drops out: 12 m.</p>'],
    ['plan', 'plan', 1.3, 'Plans and models', 'Every length times the same', '<p>A house plan at 1 : 100 shows a 6 m wall as 6 cm. Multiply every length on the plan by 100 and you get the real house.</p><p>One multiplier for every length: that\'s what "to scale" means.</p>'],
    ['plan', 'angles', 1.2, 'Angles don\'t scale', 'Same shape, same angles', '<p>Blow a triangle up or shrink it: the sides change, the angles don\'t. Same angles and sides in the same ratio is what makes two shapes <b>similar</b>.</p>'],
    ['plan', 'notsim', 1.2, 'Adding breaks it', 'Add 2 to each side?', '<p>Make a 4 m by 3 m plot "bigger" by adding 2 m to each side: 6 by 5. It\'s a squarer shape, not a bigger copy.</p><p>Scaling multiplies; adding distorts. It\'s 106\'s soup mistake again.</p>'],
    ['shadow', 'guess', 1, 'Your guess first', 'Paint for a bigger sign', '<p>One litre of paint covers the small barn sign. A new sign is the same shape, twice as wide and twice as tall. How much paint?</p>', {id: 'paint', correct: '4', opts: [['2', '2 litres'], ['4', '4 litres'], ['8', '8 litres']], ok: 'Yes. Twice as wide and twice as tall: four copies of the small sign fit inside.', no: 'Not quite. It\'s 4 litres. Twice as wide and twice as tall fits four copies of the small sign.'}],
    ['shadow', 'area', 1.5, 'Area goes up faster', 'Lengths × 2, area × 4', '<p>Tile the big sign with small ones: 2 across, 2 up, 4 in all. Double every length and the area goes up 2 × 2 = 4 times.</p><p>Many students answer 2. In studies of 12- to 16-year-olds, the "double the size, double the area" pull was strong and stubborn, and drawing a picture didn\'t fix it.</p>'],
    ['scale', 'cube', 1.3, 'Volume faster still', 'Twice the size, eight bales', '<p>Stack hay bales twice as long, twice as wide and twice as tall: 2 × 2 × 2 = 8 bales.</p><p>Lengths scale by k, areas by k², volumes by k³ (107).</p>'],
    ['scale', 'try', 1.2, 'Try it', 'The silo', '<p>Before you scroll: a 1.8 m stick casts a 3 m shadow while the silo casts 25 m. How tall is the silo?</p><p>Height is 0.6 of the shadow: 25 × 0.6 = 15 m.</p>', null, 'try'],
    ['scale', 'eratos', 1.4, 'A little history', 'Shadows measure the Earth', '<p>Thales is said to have measured a pyramid by its shadow. Around 240 BCE Eratosthenes went bigger: at midsummer noon the Sun was overhead at Syene, while a stick at Alexandria cast a 7.2° shadow, 1/50 of a circle.</p><p>So Earth\'s girth was 50 times the gap between the cities: about 250,000 stadia.</p>'],
    ['scale', 'ant', 1.3, 'Where the picture stops', 'Why there are no giant ants', '<p>Scale an ant up 10 times. Its legs\' strength depends on their cross-section area, × 100. Its weight depends on volume, × 1,000.</p><p>Each leg carries 10 times the strain. A scaled-up copy isn\'t a working copy: big animals need thicker legs.</p>'],
    ['scale', 'names', 1.1, 'Now the real names', 'Similarity and scale', '<p>Same shape, any size: <b>similar</b>. The multiplier is the <b>scale factor</b> k; on a plan it\'s written as a <b>scale</b> like 1 : 100. Lengths × k, areas × k², volumes × k³.</p>']
  ],
  sheets: [['shadow', '307A'], ['plan', '307B'], ['scale', '307C']],
  prac: [
    ['A farm map has scale 1 : 2,500. A field boundary measures 8 cm on the map. How long is it really?', ['Every length is 2,500 times bigger.', '8 cm × 2,500 = 20,000 cm.', '<b>200 m</b>.']],
    ['A model barn is built at 1 : 20. Its roof uses 0.5 m² of card. How much roofing does the real barn need?', '<b>200 m².</b> Areas scale by 20² = 400: 0.5 × 400 = 200.'],
    ['A water tank is scaled up so every length is 3 times as long. How many times as much does it hold?', '<b>27 times.</b> Volume scales by 3³ = 27.']
  ],
  names: [['Same shape, different size', 'Similar figures.'], ['The multiplier for lengths', 'The scale factor, k.'], ['Plan length : real length', 'The scale, e.g. 1 : 100.'], ['Areas and volumes', 'Scale by k² and k³.'], ['Measuring by shadows', 'Similar triangles; ratios of corresponding sides are equal.'], ['Why giants fail', 'The square–cube law.']],
  sources: [
    ['MacTutor biography of Thales (shadow measurement of the pyramids)', 'https://mathshistory.st-andrews.ac.uk/Biographies/Thales/'],
    ['MAA, original sources for modern tales of Thales (Diogenes Laertius, Plutarch)', 'https://old.maa.org/node/692724'],
    ['APS News, June ca. 240 BCE: Eratosthenes measures the Earth', 'https://www.aps.org/apsnews/2006/06/eratosthenes-measures-earth'],
    ['De Bock, Verschaffel & Janssens 1998, the linear model in length and area of similar figures', 'https://dx.doi.org/10.1023/A:1003151011999'],
    ['Krawitz et al. 2020, drawings and the illusion of linearity in geometry problems', 'https://www.frontiersin.org/articles/10.3389/fpsyg.2020.00506/full'],
    ['Square–cube law', 'https://en.wikipedia.org/wiki/Square%E2%80%93cube_law']
  ],
  outro: 'Next door: 308 Angles from ratios turns these shadow ratios into sine, cosine and tangent.'
};
buildPage(PAGE);
