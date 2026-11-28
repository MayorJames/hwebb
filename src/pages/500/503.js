/* ---------- 503 Surfaces over a map: scenes ---------- */
const S = {};
/* the hill by the weather station: map units are 200 m squares, 10 east by 7 north; height in metres.
   The main hill has a steep west face and a long gentle east slope; a smaller knoll sits to the south-east. */
const hill = (x, y) => { const dx = x - 3.5, dy = y - 3.6; return 10 + 110 * Math.exp(-(dx * dx / (dx < 0 ? 1.2 : 6) + dy * dy / 1.2)) + 60 * Math.exp(-((x - 7.4) ** 2 + (y - 1.9) ** 2) / 1.4); };
const grad = (x, y) => { const e = 1e-4; return [(hill(x + e, y) - hill(x - e, y)) / (2 * e), (hill(x, y + e) - hill(x, y - e)) / (2 * e)]; };
const slope = (x, y) => Math.hypot(...grad(x, y)) / 200;     /* metres up per metre across */
const LEVELS = [20, 40, 60, 80, 100];
/* map frame placement: returns X, Y converters for map coords (y = north, drawn upward) */
function frame(W, H, n, top = .12, bot = .9) {
  const mw = n ? W - 24 : W * .62, mh = Math.min(mw * .7, H * (bot - top)), w = mh / .7, x0 = n ? (W - w) / 2 : W * .06, y0 = H * top;
  return {x0, y0, w, h: mh, X: x => x0 + x / 10 * w, Y: y => y0 + mh - y / 7 * mh};
}
function contours(F, o = {}) {
  let g = WX.sheet(F.x0, F.y0, F.w, F.h, {fill: .05});
  LEVELS.forEach((L, i) => { if (o.upto != null && L > o.upto) return; g += `<path d="${WX.contour(hill, L, 0, 10, 0, 7, 70, 49, F.X, F.Y)}" fill="none" stroke="${o.col || 'var(--wood)'}" stroke-width="${L % 40 === 0 ? 2 : 1.3}" stroke-linecap="round" opacity="${o.op || .9}"/>`; });
  g += `<path d="M${f1(F.X(3.5))} ${f1(F.Y(3.6) - 7)}l6 10h-12Z" fill="var(--ink)"/>` + txt(F.X(3.5) + 9, F.Y(3.6) - 2, '120', {size: 11, fill: 'var(--ink)'});
  return g;
}
const label = (F, x, y, t, o = {}) => txt(F.X(x), F.Y(y), t, {anchor: 'middle', size: o.size || 11, fill: o.col || 'var(--wood)'});

S.map = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', lbl = '';
  if (step === 'hook') {
    const F = frame(W, H, n, .08, n ? .5 : .56), k = clamp(p / .8);
    s += contours(F) + label(F, 2.75, 3.6, '60') + label(F, 6.0, 3.6, '60') + label(F, 7.4, 1.9, '60');
    const trail = t => [lerp(.4, 9.6, t), lerp(3.6, 2.4, t) + .5 * Math.sin(t * Math.PI)], N = 80;
    let path = ''; for (let i = 0; i <= N; i++) { const [x, y] = trail(i / N); path += (i ? 'L' : 'M') + f1(F.X(x)) + ' ' + f1(F.Y(y)); }
    s += `<path d="${path}" fill="none" stroke="var(--amt)" stroke-width="2" stroke-dasharray="6 4"/>`;
    const [wx, wy] = trail(k), h = hill(wx, wy);
    s += dot(F.X(wx), F.Y(wy), 'var(--amt)', 6) + WX.hut(F.X(8.9), F.Y(5.6) + 14, n ? 26 : 34);
    /* the trail's profile underneath */
    const py0 = H * (n ? .94 : .95), ph = H * (n ? .32 : .3), px0 = F.x0, pw = F.w, PY = v => py0 - v / 130 * ph;
    s += seg(px0, py0, px0 + pw, py0, 'var(--ink)', 1.2) + txt(px0, py0 - ph - 4, 'side view along the trail (height, m)', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    [40, 80, 120].forEach(v => s += seg(px0, PY(v), px0 + pw, PY(v), 'var(--ink)', .6, '3 4', .35) + txt(px0 - 4, PY(v) + 4, String(v), {anchor: 'end', size: 10, fill: 'var(--quiet)'}));
    let prof = ''; for (let i = 0; i <= N * k; i++) { const [x, y] = trail(i / N); prof += (i ? 'L' : 'M') + f1(px0 + pw * i / N) + ' ' + f1(PY(hill(x, y))); }
    s += `<path d="${prof}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>` + dot(px0 + pw * k, PY(h), 'var(--amt)', 5);
    read = cell('East', fmt(wx * .2, 2) + ' km') + cell('North', fmt(wy * .2, 2) + ' km') + cell('Height', Math.round(h) + ' m', true) + cell('Lines every', '20 m');
    lbl = `A contour map of the hill by the weather station with a trail across it; the walker is ${Math.round(h)} metres up, and the side view below traces the climb.`;
  } else if (step === 'machine') {
    const F = frame(W, H, n, .1, n ? .6 : .9), k = clamp(p / .8), pts = [[2.0, 3.6], [3.5, 5.0], [6.0, 3.6], [7.4, 1.9]], i = Math.min(3, Math.floor(k * 4)), [x, y] = pts[i];
    s += contours(F, {op: .55});
    pts.forEach(([a, b], j) => { if (j <= i) s += dot(F.X(a), F.Y(b), j === i ? 'var(--amt)' : 'var(--rate)', j === i ? 7 : 4); });
    s += seg(F.X(x), F.Y(0), F.X(x), F.Y(y), 'var(--rate)', 1.2, '3 3') + seg(F.X(0), F.Y(y), F.X(x), F.Y(y), 'var(--rate)', 1.2, '3 3');
    const bx = n ? 16 : W * .72, by = n ? H * .7 : H * .3, bw = n ? W - 32 : W * .24, bh = n ? 70 : 110;
    s += `<rect x="${f1(bx)}" y="${f1(by)}" width="${f1(bw)}" height="${f1(bh)}" rx="8" fill="var(--sheet)" stroke="var(--fam)" stroke-width="2"/>`;
    s += txt(bx + bw / 2, by + (n ? 22 : 28), `east ${fmt(x * .2, 1)} km, north ${fmt(y * .2, 1)} km`, {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--rate)'}) + txt(bx + bw / 2, by + (n ? 40 : 58), '↓ the hill rule ↓', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'}) + txt(bx + bw / 2, by + (n ? 60 : 92), `${Math.round(hill(x, y))} m up`, {anchor: 'middle', size: n ? 16 : 22, fill: 'var(--amt)'});
    read = cell('Inputs', '2: east, north') + cell('Point', `(${fmt(x * .2, 1)}, ${fmt(y * .2, 1)}) km`) + cell('Output', Math.round(hill(x, y)) + ' m', true) + cell('Like 204', 'one out');
    lbl = `A height machine with two inputs: ${fmt(x * .2, 1)} kilometres east and ${fmt(y * .2, 1)} north go in, and ${Math.round(hill(x, y))} metres comes out.`;
  } else if (step === 'slices') {
    const k = clamp(p / .8), lv = Math.min(5, Math.floor(k * 5.99));
    const px0 = n ? 12 : W * .06, pw = n ? W - 24 : W * .62, py0 = H * (n ? .4 : .42), ph = H * (n ? .3 : .32), PY = v => py0 - v / 130 * ph, PX = x => px0 + x / 10 * pw;
    let prof = ''; for (let i = 0; i <= 100; i++) { const x = i / 10; prof += (i ? 'L' : 'M') + f1(PX(x)) + ' ' + f1(PY(hill(x, 3.6))); }
    s += `<path d="${prof}L${f1(PX(10))} ${f1(py0)}L${f1(px0)} ${f1(py0)}Z" fill="var(--grn)" fill-opacity=".14" stroke="var(--grn)" stroke-width="2"/>` + txt(px0, PY(130) - 2, 'side view, cut through the summit', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    const F = {x0: px0, y0: H * (n ? .5 : .52), w: pw, h: H * (n ? .44 : .42)}; F.X = x => F.x0 + x / 10 * F.w; F.Y = y => F.y0 + F.h - y / 7 * F.h;
    s += WX.sheet(F.x0, F.y0, F.w, F.h, {fill: .05, north: false}) + seg(F.X(0), F.Y(3.6), F.X(10), F.Y(3.6), 'var(--ink)', 1, '4 4', .5);
    LEVELS.slice(0, lv).forEach(L => {
      s += seg(px0, PY(L), px0 + pw, PY(L), 'var(--rate)', 1, '5 4', .8) + txt(px0 + pw + 4, PY(L) + 4, String(L), {size: 10, fill: 'var(--rate)'});
      for (let i = 0; i < 100; i++) { const a = hill(i / 10, 3.6) - L, b = hill((i + 1) / 10, 3.6) - L; if ((a > 0) !== (b > 0)) { const x = (i + a / (a - b)) / 10; s += seg(PX(x), PY(L), PX(x), F.Y(3.6), 'var(--rate)', .8, '2 3', .6) + dot(PX(x), PY(L), 'var(--amt)', 3); } }
      s += `<path d="${WX.contour(hill, L, 0, 10, 0, 7, 70, 49, F.X, F.Y)}" fill="none" stroke="var(--wood)" stroke-width="1.6" stroke-linecap="round"/>`;
    });
    read = cell('Cut at', lv ? LEVELS[lv - 1] + ' m' : '…') + cell('Lines drawn', String(lv)) + cell('Each line', 'one height', true) + cell('Spacing', '20 m');
    lbl = `Flat cuts through the hill every 20 metres; where each cut meets the ground, a contour line appears on the map below (${lv} so far).`;
  }
  return {svg: s, read, label: lbl};
};

S.steep = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', lbl = '';
  const A = [5.6, 3.6], B = [2.75, 3.6], Cp = [4.0, 3.6];
  if (step === 'guess' || step === 'reveal') {
    const F = frame(W, H, n, .1, n ? .66 : .9), rev = step === 'reveal', k = rev ? clamp(p / .7) : 0;
    s += contours(F) + [[A, 'A'], [B, 'B'], [Cp, 'C']].map(([[x, y], t]) => dot(F.X(x), F.Y(y), 'var(--amt)', 6) + txt(F.X(x), F.Y(y) - 10, t, {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--amt)'})).join('');
    const tx = n ? 12 : W * .72, ty = n ? H * .72 : H * .2, rh = n ? 19 : 28;
    if (!rev) {
      s += txt(tx, ty, 'Where is the ground', {size: n ? 13 : 16, fill: 'var(--ink)'}) + txt(tx, ty + rh, 'steepest: A, B or C?', {size: n ? 13 : 16, fill: 'var(--ink)'});
      read = cell('A', 'lines far apart') + cell('B', 'lines bunched') + cell('C', 'near the top') + cell('Steepest', '?', true);
      lbl = 'The contour map with three points: A where lines are far apart, B where they bunch together, and C just below the summit.';
    } else {
      const rows = [['B', B, 'var(--amt)'], ['A', A, 'var(--ink)'], ['C', Cp, 'var(--quiet)']];
      rows.forEach(([t, [x, y], c], i) => { if (k < i * .3) return; const sl = slope(x, y); s += txt(tx, ty + i * rh * 1.6, `${t}: ${Math.round(sl * 100)} m up per 100 m`, {size: n ? 13 : 16, fill: c}) + txt(tx, ty + i * rh * 1.6 + (n ? 15 : 19), `20 m rise in about ${Math.round(20 / sl)} m`, {size: n ? 10 : 12, fill: 'var(--quiet)'}); });
      const gv = G['503-steep'];
      if (k > .95 && gv && gv !== 'B') s += txt(tx, ty + 5 * rh, gv === 'C' ? 'Near the top it flattens out.' : 'Far-apart lines mean gentle ground.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('B', Math.round(slope(...B) * 100) + ' per 100', true) + cell('A', Math.round(slope(...A) * 100) + ' per 100') + cell('C', Math.round(slope(...Cp) * 100) + ' per 100') + cell('Rule', 'bunched = steep');
      lbl = `B, where the lines bunch, climbs ${Math.round(slope(...B) * 100)} metres per 100; A climbs ${Math.round(slope(...A) * 100)}; C near the flat top only ${Math.round(slope(...Cp) * 100)}.`;
    }
  } else if (step === 'weather') {
    const k = clamp(p / .8), F = frame(W, H, n, .1, n ? .7 : .9), pr = (x, y) => 1013 - 18 * Math.exp(-((x - 4.6) ** 2 + (y - 3.4) ** 2) / 7) + .5 * x;
    s += WX.sheet(F.x0, F.y0, F.w, F.h, {fill: .03});
    [1000, 1004, 1008, 1012].forEach(L => s += `<path d="${WX.contour(pr, L, 0, 10, 0, 7, 60, 42, F.X, F.Y)}" fill="none" stroke="var(--rate)" stroke-width="1.5" stroke-linecap="round"/>`);
    s += txt(F.X(4.6), F.Y(3.4) + 8, 'L', {anchor: 'middle', size: n ? 20 : 26, fill: 'var(--red)', weight: 700});
    [[1000, 4.6, 4.4], [1004, 4.6, 5.25], [1008, 4.6, 6.1]].forEach(([L, x, y]) => s += txt(F.X(x), F.Y(y), String(L), {anchor: 'middle', size: 10, fill: 'var(--rate)'}));
    for (let i = 1; i < 10; i += 1.6) for (let j = .8; j < 7; j += 1.6) {
      if (Math.hypot(i - 4.6, j - 3.4) < .8) continue;
      const e = 1e-3, gx = (pr(i + e, j) - pr(i - e, j)) / (2 * e), gy = (pr(i, j + e) - pr(i, j - e)) / (2 * e), L = Math.hypot(gx, gy) * 7 * (n ? .7 : 1) * clamp(k * 1.5);
      const ang = Math.atan2(gy, gx) + Math.PI / 2 + .35, ux = Math.cos(ang), uy = -Math.sin(ang);   /* along the isobars, counterclockwise round the low, turned a little inward */
      s += WX.arrow(F.X(i), F.Y(j), ux * L, uy * L, {col: 'var(--amt)', head: 5});
    }
    s += WX.hut(F.X(8.6), F.Y(.8), n ? 22 : 30);
    const tx = n ? 12 : W * .72, ty = n ? H * .78 : H * .2, rh = n ? 18 : 26;
    [['isobars: equal pressure', 'var(--rate)'], ['L: lowest pressure', 'var(--red)'], ['wind circles the low,', 'var(--amt)'], ['strongest where lines bunch', 'var(--amt)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 14, fill: c}));
    read = cell('Inputs', 'east, north') + cell('Output', 'pressure (hPa)') + cell('Lines', 'every 4 hPa', true) + cell('Bunched', 'strong wind');
    lbl = 'A weather map: isobars ring a low-pressure centre every 4 hectopascals, and wind arrows circle the low, longest where the lines bunch.';
  } else if (step === 'try') {
    const F = frame(W, H, n, .1, n ? .66 : .9), k = clamp((p - .1) / .55);
    let x = 4.2; for (let lo = 3.5, hi = 7, i = 0; i < 40; i++) { x = (lo + hi) / 2; if (hill(x, 4.4) > 70) lo = x; else hi = x; }  /* a spot on the gentle slope where the true height is 70 m */
    const P = [x, 4.4], h = hill(...P);
    s += contours(F) + dot(F.X(P[0]), F.Y(P[1]), 'var(--amt)', 6) + txt(F.X(P[0]) + 10, F.Y(P[1]) - 8, 'P', {size: n ? 14 : 17, fill: 'var(--amt)'});
    const tx = n ? 12 : W * .72, ty = n ? H * .74 : H * .22, rh = n ? 20 : 28;
    s += txt(tx, ty, 'P is between the', {size: n ? 13 : 16, fill: 'var(--ink)'}) + txt(tx, ty + rh, '60 m and 80 m lines', {size: n ? 13 : 16, fill: 'var(--ink)'});
    if (k > .4) s += txt(tx, ty + 2.2 * rh, 'about halfway: ≈ 70 m', {size: n ? 13 : 16, fill: 'var(--amt)'});
    if (k > .75) s += txt(tx, ty + 3.2 * rh, `the hill rule says ${Math.round(h)} m`, {size: n ? 12 : 14, fill: 'var(--quiet)'});
    read = cell('Lower line', '60 m') + cell('Upper line', '80 m') + cell('Estimate', k > .4 ? '≈ 70 m' : '…', true) + cell('True', k > .75 ? Math.round(h) + ' m' : '…');
    lbl = 'Point P lies about halfway between the 60 and 80 metre contour lines, so it is about 70 metres up.';
  }
  return {svg: s, read, label: lbl};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', lbl = '';
  if (step === 'hutton') {
    const k = clamp(p / .75), cx = W * (n ? .5 : .32), cy = H * (n ? .34 : .5), rx = W * (n ? .42 : .26), ry = H * (n ? .24 : .32);
    const ridge = (x, y) => 1083 * Math.exp(-(((x - .5) / .32) ** 2 + ((y - .5) / .16) ** 2)) ;
    const pts = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) pts.push([(i + .5) / 9, (j + .5) / 7]);
    const X = u => cx - rx + 2 * rx * u, Y = v => cy - ry + 2 * ry * v;
    s += `<rect x="${f1(cx - rx)}" y="${f1(cy - ry)}" width="${f1(2 * rx)}" height="${f1(2 * ry)}" fill="var(--grn)" fill-opacity=".05" stroke="var(--ink)" stroke-width="1.4"/>`;
    pts.forEach(([u, v]) => { const h = ridge(u, v); if (h < 20) return; s += dot(X(u), Y(v), 'var(--ink)', 2) + (k < .5 && !n ? txt(X(u) + 4, Y(v) - 3, String(Math.round(h / 10) * 10), {size: 8, fill: 'var(--quiet)'}) : ''); });
    if (k > .45) [200, 400, 600, 800, 1000].forEach((L, i) => { if (k > .45 + i * .08) s += `<path d="${WX.contour(ridge, L, 0, 1, 0, 1, 60, 40, X, Y)}" fill="none" stroke="var(--wood)" stroke-width="1.6" stroke-linecap="round"/>`; });
    const tx = n ? 12 : W * .64, ty = n ? H * .72 : H * .22, rh = n ? 18 : 26;
    [['1774: Schiehallion, Scotland', 'var(--quiet)'], ['surveyors measure heights all over', 'var(--ink)'], ['the mountain, to weigh the Earth', 'var(--ink)'], ['Charles Hutton joins equal heights', 'var(--amt)'], ['with lines (account printed 1778)', 'var(--amt)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 14, fill: c}));
    read = cell('Where', 'Scotland') + cell('Survey', '1774') + cell('Lines on land', 'Hutton', true) + cell('His map', 'lost');
    lbl = 'A grid of surveyed heights over a long ridge; lines joining equal heights turn the numbers into a picture of the mountain.';
  } else if (step === 'break') {
    const k = clamp(p / .7), gy = H * .82, x0 = W * (n ? .06 : .1), w = W * (n ? .88 : .6), u = Math.min(w / 10, H * .07);
    const top = [[0, 0], [3, 0], [3.6, 3], [3.2, 6], [5.4, 6], [10, 6]], under = [[3.6, 3], [5.2, 4.4], [5.4, 6]];
    s += seg(0, gy, W, gy, 'var(--grn)', 1.4) + `<path d="M${top.map(([a, b]) => f1(x0 + a * u) + ' ' + f1(gy - b * u)).join('L')}L${f1(x0 + 10 * u)} ${f1(gy)}Z" fill="var(--wood)" fill-opacity=".18" stroke="var(--ink)" stroke-width="2"/>`;
    s += `<path d="M${under.map(([a, b]) => f1(x0 + a * u) + ' ' + f1(gy - b * u)).join('L')}" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${[[3.6, 3], [5.2, 4.4], [5.4, 6], [3.2, 6]].map(([a, b]) => f1(x0 + a * u) + ' ' + f1(gy - b * u)).join('L')}Z" fill="var(--bg)" fill-opacity=".9"/>`;
    const lx = x0 + 4.2 * u, hy = [0, 3.68, 6];
    if (k > .2) s += seg(lx, gy - 7 * u, lx, gy + 8, 'var(--amt)', 1.6, '5 4');
    hy.forEach((h, i) => { if (k > .35 + i * .15) s += dot(lx, gy - h * u, 'var(--amt)', 5); });
    s += txt(W - (n ? 10 : 30), H * .12, 'above one spot: ground three times', {anchor: 'end', size: n ? 12 : 16, fill: 'var(--amt)'}) + txt(W - (n ? 10 : 30), H * .12 + (n ? 18 : 24), 'one height per spot? not under a ledge', {anchor: 'end', size: n ? 12 : 16, fill: 'var(--ink)'});
    read = cell('One spot', 'many heights') + cell('A function?', 'no', true) + cell('Contours', 'would cross') + cell('Same rule as', '204');
    lbl = 'A cliff with an overhanging ledge: a vertical line above one spot meets the ground three times, so height is not one number per spot there.';
  } else if (step === 'names') {
    const F = frame(W, H, n, .1, n ? .62 : .9);
    s += contours(F) + label(F, 2.75, 3.6, '60') + label(F, 6.0, 3.6, '60');
    const tx = n ? 12 : W * .72, ty = n ? H * .7 : H * .2, rh = n ? 19 : 28;
    [['h = f(x, y)', 'var(--amt)'], ['two variables in, one out', 'var(--ink)'], ['contour = level curve', 'var(--wood)'], ['isobar, isotherm', 'var(--rate)'], ['surface = the graph', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 13 : 16, fill: c}));
    read = cell('Rule', 'f(x, y)') + cell('Equal-height line', 'level curve', true) + cell('Equal pressure', 'isobar') + cell('The hill itself', 'surface');
    lbl = 'The contour map again, labelled: the height rule f of x and y, level curves, isobars and the surface.';
  }
  return {svg: s, read, label: lbl};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '503', title: 'Surfaces over a map', real: 'Functions of several variables',
  intro: 'Every spot on a map has one height above it. Feed in how far east and how far north, and out comes a number. Lines that join equal heights turn that rule into a picture you can read at a glance.',
  remember: ['305', 'Which point is 3 squares east and 2 squares north of the corner?', [['(2, 3)', 0], ['(3, 2)', 1], ['(5, 0)', 0]], 'East first, then north: (3, 2). Today each such address gets a height.'],
  cards: [
    ['map', 'hook', 1.6, 'The scene', 'A hill on paper', '<p>The weather station sits on a hill. Its map is covered with wavy lines, each one joining spots at the same height: 20 m, 40 m, 60 m and so on.</p><p>Walk the trail and read your height off the lines. Below the map, the climb draws itself: steep up the west face, a long easy walk down the east.</p>'],
    ['map', 'machine', 1.3, 'Two numbers in', 'A height machine', '<p>The machine from 204 took one number and gave one back. This one takes two: how far east and how far north. Out comes one height.</p><p>East 0.4 km, north 0.7 km: 27 m. Move the point and the answer changes, but each spot gives exactly one height.</p>'],
    ['map', 'slices', 1.4, 'Where the lines come from', 'Slice the hill', '<p>Imagine flat cuts through the hill every 20 m, like slicing a loaf sideways. Where each cut meets the ground, it traces a closed curve.</p><p>Look straight down and draw every curve on one sheet: that is the contour map.</p>'],
    ['steep', 'guess', 1, 'Your guess first', 'Where is it steepest?', '<p>Three walkers stand at A, B and C on the map. C is just below the summit.</p><p>Which one is on the steepest ground?</p>', {id: 'steep', correct: 'B', opts: [['A', 'A, lines far apart'], ['B', 'B, lines bunched up'], ['C', 'C, near the top']], ok: 'Yes. Bunched lines mean the height changes fast as you walk: B climbs 43 m per 100 m.', no: 'Not quite. B is steepest: where lines bunch, the height changes fast.'}],
    ['steep', 'reveal', 1.4, 'Bunched means steep', 'Read the spacing', '<p>Each gap between lines is the same 20 m of height. At B you cover that climb in about 46 m of walking; at A it takes about 114 m.</p><p>Near the summit the ground flattens: C climbs only 9 m per 100 m. High up is not the same as steep.</p>'],
    ['steep', 'weather', 1.4, 'Weather maps', 'Pressure over a map', '<p>The station\'s weather map is the same idea. Every spot has one air pressure, and lines join equal pressures: isobars.</p><p>Wind blows round the low, roughly along the lines, and blows hardest where they bunch, just like the steep part of the hill.</p>'],
    ['steep', 'try', 1.3, 'Try it', 'Read a height', '<p>Before you scroll: point P sits between the 60 m and 80 m lines, about halfway. How high is it?</p><p>About 70 m. Reading between the lines like this is how surveyors estimate heights they never measured.</p>', null, 'try'],
    ['hist', 'hutton', 1.3, 'A little history', 'Weighing a mountain', '<p>In 1774 astronomers on Schiehallion in Scotland measured how much the mountain pulled a plumb line, to weigh the Earth. For that they needed its shape, so surveyors measured heights all over it.</p><p>Charles Hutton is credited with joining equal heights with lines to make sense of them. His account came out in 1778; the map itself is lost.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'An overhang', '<p>Under a rocky ledge, a line straight up from one spot meets the ground, the underside of the ledge, then its top: three heights.</p><p>Then height is not one number per spot, so it is not a rule of east and north, and a contour map can\'t show it. Its lines would have to cross.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'A function of two variables', '<p>A rule with two inputs and one output is a <b>function of two variables</b>, written h = f(x, y). Its picture over the map is a <b>surface</b>. A line of equal output is a <b>level curve</b> or <b>contour line</b>; on weather maps, <b>isobars</b> (pressure) and <b>isotherms</b> (temperature). A side view along one line is a <b>cross-section</b>.</p>']
  ],
  sheets: [['map', '503A'], ['steep', '503B'], ['hist', '503C']],
  prac: [
    ['A round hill follows h = 100 − x² − y² metres (x and y in hundreds of metres from the top). How high is the point (3, 4), and which other points share that height?', ['h = 100 − 9 − 16 = 75 m.', 'Any point with x² + y² = 25 gives the same: 100 − 25 = 75.', 'Those points form a circle of radius 5 around the top: <b>the 75 m contour line</b>.']],
    ['Contour lines every 10 m are 25 m apart on the ground. How steep is the slope there?', '<b>0.4</b>, that is 40 m up per 100 m across: 10 ÷ 25.'],
    ['The temperature over a valley follows T = 20 − 0.5x + 0.2y degrees. What is it at (4, 10)?', '<b>20 °C.</b> 20 − 0.5 × 4 + 0.2 × 10 = 20 − 2 + 2.']
  ],
  names: [['A rule with two inputs, one output', 'A function of two variables, f(x, y).'], ['Its picture over the map', 'A surface (its graph).'], ['A line joining equal outputs', 'A level curve or contour line.'], ['Equal-pressure lines', 'Isobars.'], ['Equal-temperature lines', 'Isotherms.'], ['A side view along one line', 'A cross-section.']],
  sources: [
    ['Trigueros & Martínez-Planell (2010): two-variable functions and their graphs are hard to generalize to', 'https://link.springer.com/article/10.1007/s10649-009-9201-5'],
    ['Atit et al. (2016): learning to interpret topographic maps', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5256432/'],
    ['How do geography students read contour lines? A study of misconceptions (2025)', 'https://ica-abs.copernicus.org/articles/10/152/2025/'],
    ['MacTutor: Schiehallion and the 1774 experiment', 'https://mathshistory.st-andrews.ac.uk/Gaz/Schiehallion/'],
    ['Charles Hutton: contour lines and the Schiehallion survey', 'https://en.wikipedia.org/wiki/Charles_Hutton'],
    ['Hutton\'s lost contour map of Schiehallion (ICA abstract, 2019)', 'https://ica-abs.copernicus.org/articles/1/307/2019/']
  ],
  outro: 'Next door: 504 Steepness in every direction finds the uphill arrow at every spot, 505 Piling up over an area adds up volume under a surface, and 204 A machine for numbers was the one-input version of today\'s rule.'
};
buildPage(PAGE);
