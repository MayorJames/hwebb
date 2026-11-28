/* ---------- 504 Steepness in every direction: scenes ---------- */
const S = {};
/* the same hill as 503: map units are 200 m squares, 10 east by 7 north; height in metres */
const hill = (x, y) => { const dx = x - 3.5, dy = y - 3.6; return 10 + 110 * Math.exp(-(dx * dx / (dx < 0 ? 1.2 : 6) + dy * dy / 1.2)) + 60 * Math.exp(-((x - 7.4) ** 2 + (y - 1.9) ** 2) / 1.4); };
const grad = (x, y) => { const e = 1e-4; return [(hill(x + e, y) - hill(x - e, y)) / (2 * e), (hill(x, y + e) - hill(x, y - e)) / (2 * e)]; };
const slopeIn = (x, y, deg) => { const [gx, gy] = grad(x, y), a = deg * Math.PI / 180; return (gx * Math.cos(a) + gy * Math.sin(a)) / 200; };   /* metres up per metre walked */
const P = [5.0, 4.3], TOP = [3.5, 3.6], KNOLL = [7.4, 1.9], SAD = [6.41, 2.97];
const LEVELS = [20, 40, 60, 80, 100];
const pct = v => Math.round(v * 100);
const deg = (x, y) => Math.atan2(y, x) * 180 / Math.PI;
function frame(W, H, n, top = .1, bot = .9, left) {
  const mw = n ? W - 24 : W * .62, mh = Math.min(mw * .7, H * (bot - top)), w = mh / .7, x0 = left != null ? left : n ? (W - w) / 2 : W * .06, y0 = H * top;
  return {x0, y0, w, h: mh, X: x => x0 + x / 10 * w, Y: y => y0 + mh - y / 7 * mh};
}
function contours(F, o = {}) {
  let g = WX.sheet(F.x0, F.y0, F.w, F.h, {fill: .05});
  LEVELS.forEach(L => g += `<path d="${WX.contour(hill, L, 0, 10, 0, 7, 70, 49, F.X, F.Y)}" fill="none" stroke="var(--wood)" stroke-width="${L % 40 === 0 ? 2 : 1.3}" stroke-linecap="round" opacity="${o.op || .9}"/>`);
  return g + `<path d="M${f1(F.X(TOP[0]))} ${f1(F.Y(TOP[1]) - 7)}l6 10h-12Z" fill="var(--ink)"/>`;
}
/* an arrow on the map from map point (x, y) in map direction a (degrees, east = 0, north = 90), screen length L */
const mapArrow = (F, x, y, a, L, c, w = 2.2) => WX.arrow(F.X(x), F.Y(y), L * Math.cos(a * Math.PI / 180), -L * Math.sin(a * Math.PI / 180), {col: c, w, head: 8});

S.compass = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'hook') {
    const F = frame(W, H, n, .1, n ? .62 : .9), k = clamp(p / .8), shown = Math.min(8, Math.floor(k * 8.99));
    s += contours(F, {op: .6}) + dot(F.X(P[0]), F.Y(P[1]), 'var(--amt)', 6) + txt(F.X(P[0]) + 8, F.Y(P[1]) + 18, 'you', {size: sz, fill: 'var(--amt)'});
    const dirs = [0, 45, 90, 135, 180, 225, 270, 315], names = ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE'];
    dirs.slice(0, shown).forEach((d, i) => { const v = slopeIn(...P, d), L = 14 + Math.abs(v) * (n ? 110 : 160); s += mapArrow(F, ...P, d, L, v > 0 ? 'var(--amt)' : 'var(--rate)', 1.8) + (i % 2 ? '' : txt(F.X(P[0]) + (L + 14) * Math.cos(d * Math.PI / 180), F.Y(P[1]) - (L + 14) * Math.sin(d * Math.PI / 180) + 4, `${names[i]} ${v > 0 ? '+' : ''}${pct(v)}`, {anchor: 'middle', size: n ? 10 : 12, fill: v > 0 ? 'var(--amt)' : 'var(--rate)'})); });
    if (!n) [['the slope you feel', 'var(--ink)'], ['depends on which way', 'var(--ink)'], ['you face', 'var(--ink)'], ['coral: uphill', 'var(--amt)'], ['sky: downhill', 'var(--rate)'], ['(m up per 100 m)', 'var(--quiet)']].forEach(([t, c], i) => s += txt(W * .72, H * .2 + i * 24, t, {size: 14, fill: c}));
    read = cell('Height here', Math.round(hill(...P)) + ' m') + cell('Facing W', '+' + pct(slopeIn(...P, 180))) + cell('Facing S', (pct(slopeIn(...P, 270)) > 0 ? '+' : '') + pct(slopeIn(...P, 270))) + cell('One slope?', 'no', true);
    label = `A walker on the hill at ${Math.round(hill(...P))} metres; arrows in eight directions show the slope each way, uphill in coral and downhill in sky.`;
  } else if (step === 'partial') {
    const k = clamp(p / .8), px0 = n ? 14 : W * .06, pw = n ? W - 28 : W * .4, ph = H * (n ? .26 : .3);
    const prof = (yTop, label2, f, a, b, mark, col) => {
      const Y = v => yTop + ph - (v - 10) / 120 * ph, X = t => px0 + (t - a) / (b - a) * pw;
      let d = ''; for (let i = 0; i <= 100; i++) { const t = a + (b - a) * i / 100; d += (i ? 'L' : 'M') + f1(X(t)) + ' ' + f1(Y(f(t))); }
      const m = f(mark), sl = (f(mark + .01) - f(mark - .01)) / .02, tl = .8;
      return seg(px0, yTop + ph, px0 + pw, yTop + ph, 'var(--ink)', 1) + `<path d="${d}" fill="none" stroke="var(--grn)" stroke-width="2"/>` + dot(X(mark), Y(m), 'var(--amt)', 5) + seg(X(mark - tl), Y(m - sl * tl), X(mark + tl), Y(m + sl * tl), col, 2.4) + txt(px0, yTop - 6, label2, {size: n ? 11 : 13, fill: col});
    };
    s += prof(H * .12, `walk east only: slope ${pct(slopeIn(...P, 0))} per 100 m`, t => hill(t, P[1]), 2, 9, P[0], 'var(--rate)');
    if (k > .4) s += prof(H * .12 + ph + (n ? 50 : 60), `walk north only: slope ${pct(slopeIn(...P, 90))} per 100 m`, t => hill(P[0], t), 1, 7, P[1], 'var(--fam)');
    if (!n && k > .7) [['two slices through one spot,', 'var(--ink)'], ['two slopes:', 'var(--ink)'], ['∂h/∂x and ∂h/∂y', 'var(--amt)'], ['together they give', 'var(--ink)'], ['the slope every other way', 'var(--ink)']].forEach(([t, c], i) => s += txt(W * .56, H * .24 + i * 26, t, {size: 15, fill: c}));
    read = cell('East slope', pct(slopeIn(...P, 0)) + ' per 100') + cell('North slope', k > .4 ? pct(slopeIn(...P, 90)) + ' per 100' : '…') + cell('Name', 'partials', true) + cell('Like', '407');
    label = `Two side views through the walker's spot: walking east only the slope is ${pct(slopeIn(...P, 0))} metres per 100, walking north only it is ${pct(slopeIn(...P, 90))}.`;
  } else if (step === 'guess' || step === 'reveal') {
    const F = frame(W, H, n, .1, n ? .66 : .9), rev = step === 'reveal', k = rev ? clamp(p / .75) : 0, [gx, gy] = grad(...P), ga = deg(gx, gy), sa = deg(TOP[0] - P[0], TOP[1] - P[1]);
    s += contours(F) + dot(F.X(P[0]), F.Y(P[1]), 'var(--amt)', 6);
    s += seg(F.X(P[0]), F.Y(P[1]), F.X(TOP[0]), F.Y(TOP[1]), 'var(--quiet)', 1.4, '5 4') + txt(F.X(TOP[0]) - 6, F.Y(TOP[1]) - 12, 'summit 120 m', {anchor: 'end', size: n ? 10 : 12, fill: 'var(--ink)'});
    if (!rev) {
      const tx = n ? 12 : W * .72, ty = n ? H * .74 : H * .2;
      s += txt(tx, ty, 'from here, which way', {size: n ? 13 : 16, fill: 'var(--ink)'}) + txt(tx, ty + (n ? 20 : 26), 'is steepest uphill?', {size: n ? 13 : 16, fill: 'var(--ink)'});
      read = cell('Height', Math.round(hill(...P)) + ' m') + cell('Summit', '120 m') + cell('Toward summit', pct(slopeIn(...P, sa)) + ' per 100') + cell('Steepest', '?', true);
      label = 'The walker on the hill with the summit to the south-west; which direction is steepest uphill is the question.';
    } else {
      const L = n ? 70 : 100;
      if (k > .2) s += mapArrow(F, ...P, ga, L * clamp((k - .2) * 3), 'var(--amt)', 3);
      if (k > .5) s += mapArrow(F, ...P, sa, L * .8, 'var(--quiet)', 1.6) + `<path d="${WX.contour(hill, hill(...P), P[0] - .9, P[0] + .9, P[1] - .9, P[1] + .9, 24, 24, F.X, F.Y)}" fill="none" stroke="var(--rate)" stroke-width="2"/>`;
      const tx = n ? 12 : W * .72, ty = n ? H * .72 : H * .2, rh = n ? 18 : 26;
      [[`steepest: ${pct(Math.hypot(gx, gy) / 200)} per 100 m`, 'var(--amt)', .3], [`toward summit: ${pct(slopeIn(...P, sa))} per 100 m`, 'var(--quiet)', .5], [`${Math.round(Math.abs(((ga - sa + 540) % 360) - 180))}° apart`, 'var(--ink)', .6], ['steepest crosses the contour', 'var(--rate)', .75], ['line at a right angle', 'var(--rate)', .75]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 14, fill: c}); });
      const gv = G['504-way'];
      if (k > .95 && gv && gv !== 'across') s += txt(n ? tx : F.x0, n ? ty + 5.4 * rh : F.y0 + F.h + 24, gv === 'summit' ? 'The summit is uphill, but not the steepest way.' : 'Along a contour you stay level: no climb at all.', {size: n ? 10 : 12, fill: 'var(--no)'});
      read = cell('Steepest', pct(Math.hypot(gx, gy) / 200) + ' per 100', true) + cell('Toward summit', pct(slopeIn(...P, sa)) + ' per 100') + cell('Along contour', '0') + cell('Steepest is', 'across contour');
      label = `The steepest way up, ${pct(Math.hypot(gx, gy) / 200)} metres per 100, crosses the contour line at a right angle; heading straight for the summit climbs only ${pct(slopeIn(...P, sa))}.`;
    }
  }
  return {svg: s, read, label};
};

S.field = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'field') {
    const F = frame(W, H, n, .1, n ? .7 : .9), k = clamp(p / .8);
    s += contours(F, {op: .5});
    for (let i = .5; i < 10; i += (n ? .9 : .7)) for (let j = .4; j < 7; j += (n ? .9 : .7)) { const [gx, gy] = grad(i, j), m = Math.hypot(gx, gy) / 200; if (m < .02) continue; const L = Math.min(n ? 22 : 30, 6 + m * (n ? 40 : 60)) * clamp(k * 1.5); s += mapArrow(F, i, j, deg(gx, gy), L, 'var(--amt)', 1.4); }
    /* a stream: follow the downhill direction from a spring high on the hill */
    if (k > .5) { let x = 3.9, y = 4.6, d = `M${f1(F.X(x))} ${f1(F.Y(y))}`; for (let t = 0; t < 400 * clamp((k - .5) * 2.5); t++) { const [gx, gy] = grad(x, y), m = Math.hypot(gx, gy); if (m < .5) break; x -= gx / m * .03; y -= gy / m * .03; if (x < 0 || x > 10 || y < 0 || y > 7) break; d += `L${f1(F.X(x))} ${f1(F.Y(y))}`; } s += `<path d="${d}" fill="none" stroke="var(--rate)" stroke-width="2.4"/>`; }
    if (!n) [['an uphill arrow at every spot:', 'var(--amt)'], ['the gradient', 'var(--amt)'], ['longest where lines bunch', 'var(--ink)'], ['water runs the opposite way,', 'var(--rate)'], ['straight downhill', 'var(--rate)']].forEach(([t, c], i) => s += txt(W * .72, H * .2 + i * 24, t, {size: 14, fill: c}));
    read = cell('Arrow points', 'steepest up') + cell('Arrow length', 'how steep', true) + cell('Water flows', 'opposite') + cell('Always', '⟂ contours');
    label = 'Uphill arrows across the whole map, each crossing the contour lines at right angles and longest where they bunch; a stream runs straight downhill against them.';
  } else if (step === 'flat') {
    const F = frame(W, H, n, .1, n ? .66 : .9), k = clamp(p / .8);
    s += contours(F) + `<path d="${WX.contour(hill, hill(...SAD), 0, 10, 0, 7, 90, 63, F.X, F.Y)}" fill="none" stroke="var(--rate)" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    const spots = [[TOP, 'summit', 'var(--amt)'], [KNOLL, 'knoll', 'var(--fam)'], [SAD, 'pass (saddle)', 'var(--rate)']];
    spots.forEach(([q, t, c], i) => { if (k < i * .3) return; s += `<circle cx="${f1(F.X(q[0]))}" cy="${f1(F.Y(q[1]))}" r="9" fill="none" stroke="${c}" stroke-width="2.4"/>` + txt(F.X(q[0]) + 12, F.Y(q[1]) - 10, `${t}: ${Math.round(hill(...q))} m`, {size: n ? 10 : 13, fill: c}); });
    if (!n) [['flat spots: no uphill arrow', 'var(--ink)'], ['tops, and a pass where', 'var(--ink)'], ['one way is up and another', 'var(--ink)'], ['is down', 'var(--ink)']].forEach(([t, c], i) => s += txt(W * .72, H * .2 + i * 24, t, {size: 14, fill: c}));
    read = cell('Summit', '120 m') + cell('Knoll', Math.round(hill(...KNOLL)) + ' m') + cell('Pass', Math.round(hill(...SAD)) + ' m', true) + cell('Gradient there', 'zero');
    label = `Three flat spots where the gradient is zero: the summit at 120 metres, the knoll at ${Math.round(hill(...KNOLL))} metres, and the pass between them at ${Math.round(hill(...SAD))} metres.`;
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), u = Math.min(W * (n ? .5 : .3), H * .5), ox = W * (n ? .2 : .14), oy = H * (n ? .6 : .76);
    s += seg(ox, oy, ox + u * .6, oy, 'var(--rate)', 3) + seg(ox + u * .6, oy, ox + u * .6, oy - u * .8, 'var(--fam)', 3) + txt(ox + u * .3, oy + 20, 'east: 0.3', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + txt(ox + u * .6 + 8, oy - u * .4, 'north: 0.4', {size: sz, fill: 'var(--fam)'});
    if (k > .4) s += WX.arrow(ox, oy, u * .6, -u * .8, {col: 'var(--amt)', w: 3, head: 10}) + txt(ox + u * .2, oy - u * .5, k > .7 ? '0.5' : '?', {anchor: 'end', size: n ? 14 : 18, fill: 'var(--amt)'});
    const tx = n ? 12 : W * .56, ty = n ? H * .8 : H * .3, rh = n ? 18 : 28;
    [['the slope rises 0.3 east and 0.4 north', 'var(--quiet)', 0], ['steepest: √(0.3² + 0.4²) = 0.5', 'var(--amt)', .7], ['pointing 53° north of east', 'var(--ink)', .85]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 15, fill: c}); });
    read = cell('East slope', '0.3') + cell('North slope', '0.4') + cell('Steepest', k > .7 ? '0.5' : '…', true) + cell('Same as', '3-4-5 (302)');
    label = 'Slopes of 0.3 east and 0.4 north combine like the sides of a 3-4-5 triangle: the steepest slope is 0.5, pointing 53 degrees north of east.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .16;
    const rows = [['1847', 'Augustin-Louis Cauchy, in a three-page note to the Paris Academy, suggests solving hard systems of equations by stepping again and again in the steepest downhill direction', 'var(--amt)'], ['1944', 'Haskell Curry studies when such steps are sure to settle', 'var(--ink)'], ['today', 'The same idea, gradient descent, trains the machine-learning models in 712', 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .25) return; const parts = wrapG(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 80), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 12 : 18); });
    read = cell('First note', 'Cauchy 1847', true) + cell('Length', '3 pages') + cell('Idea', 'step downhill') + cell('Used in', 'machine learning');
    label = 'A timeline: Cauchy\'s 1847 note on stepping downhill, Curry\'s 1944 study, and gradient descent in machine learning today.';
  } else if (step === 'break') {
    const F = frame(W, H, n, .1, n ? .66 : .9), k = clamp(p / .8);
    s += contours(F);
    let x = 7.0, y = 1.0, d = `M${f1(F.X(x))} ${f1(F.Y(y))}`; const steps = Math.floor(300 * k);
    for (let t = 0; t < steps; t++) { const [gx, gy] = grad(x, y), m = Math.hypot(gx, gy); if (m < .3) break; x += gx / m * .03; y += gy / m * .03; d += `L${f1(F.X(x))} ${f1(F.Y(y))}`; }
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>` + dot(F.X(7.0), F.Y(1.0), 'var(--ink)', 5) + dot(F.X(x), F.Y(y), 'var(--amt)', 6);
    const tx = n ? 12 : F.x0, ty = n ? H * .72 : F.y0 + F.h + 24, rh = n ? 18 : 24;
    [['always step steepest uphill…', 'var(--ink)', 0], [`…and you stop on the knoll, ${Math.round(hill(...KNOLL))} m`, 'var(--amt)', .8], ['the summit, 120 m, is never found', 'var(--no)', .9]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 14, fill: c}); });
    read = cell('Start', 'south-east') + cell('Climbs to', k > .8 ? `knoll ${Math.round(hill(...KNOLL))} m` : '…', true) + cell('Highest point', '120 m') + cell('Lesson', 'local, not best');
    label = `Always stepping in the steepest uphill direction from the south-east climbs to the knoll at ${Math.round(hill(...KNOLL))} metres and stops there, never reaching the summit.`;
  } else if (step === 'names') {
    const F = frame(W, H, n, .1, n ? .62 : .9), [gx, gy] = grad(...P);
    s += contours(F, {op: .6}) + dot(F.X(P[0]), F.Y(P[1]), 'var(--amt)', 5) + mapArrow(F, ...P, deg(gx, gy), n ? 60 : 90, 'var(--amt)', 3) + mapArrow(F, ...P, 0, n ? 36 : 50, 'var(--rate)', 2) + mapArrow(F, ...P, 90, n ? 36 : 50, 'var(--fam)', 2);
    const tx = n ? 12 : W * .72, ty = n ? H * .72 : H * .2, rh = n ? 18 : 28;
    [['∂h/∂x: slope east', 'var(--rate)'], ['∂h/∂y: slope north', 'var(--fam)'], ['∇h = (∂h/∂x, ∂h/∂y)', 'var(--amt)'], ['slope any way: ∇h · u', 'var(--ink)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}));
    read = cell('Slope one way', 'partial derivative') + cell('Uphill arrow', 'gradient', true) + cell('Slope any way', 'directional') + cell('Flat spot', 'critical point');
    label = 'The walker\'s spot with the east and north slope arrows and the gradient arrow, labelled with partial derivatives, the gradient and the directional derivative.';
  }
  return {svg: s, read, label};
};
function wrapG(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '504', title: 'Steepness in every direction', real: 'Partial derivatives and gradient',
  intro: 'On a curve there is one steepness at each point. On a hillside there is a different steepness for every way you could face. All of them come from just two numbers, and together those numbers make an arrow pointing straight up the hill.',
  remember: ['503', 'On a contour map, what do lines bunched close together tell you?', [['The ground is high', 0], ['The ground is steep', 1], ['The ground is flat', 0]], 'Bunched lines mean steep ground. Today we measure how steep, and in which direction.'],
  cards: [
    ['compass', 'hook', 1.6, 'The scene', 'Which way is steep?', '<p>You are standing on the station\'s hill, 60 m up. Face south and the ground rises steeply in front of you. Face north and it drops away. Face east and it slopes gently down.</p><p>On a hill there isn\'t one slope at a spot: there is a slope for every direction you could face.</p>'],
    ['compass', 'partial', 1.3, 'One direction at a time', 'Slice east, slice north', '<p>Take the slope one direction at a time. Walk only east and you trace a curve like those in 407: here it falls about 13 m per 100 m. Walk only north and it falls about 29.</p><p>These two numbers are the hill\'s partial derivatives. Every other direction\'s slope can be built from them.</p>'],
    ['compass', 'guess', 1, 'Your guess first', 'The steepest way up', '<p>The summit is to the south-west. You want the steepest way up from where you stand.</p><p>Which way should you face?</p>', {id: 'way', correct: 'across', opts: [['summit', 'Straight toward the summit'], ['across', 'Straight across the contour line'], ['along', 'Along the contour line']], ok: 'Yes. Steepest is straight across the contour line, at a right angle to it.', no: 'Not quite. Steepest is straight across the contour line; the summit is 42° off that way.'}],
    ['compass', 'reveal', 1.4, 'Across the lines', 'Not toward the top', '<p>The steepest way up crosses the contour line at a right angle: 32 m up per 100 m. Heading straight for the summit climbs only 24, because that path slants across the lines.</p><p>A common belief is that the uphill direction always points at the top. On a lopsided hill like this one it is 42° off.</p>'],
    ['field', 'field', 1.4, 'An arrow everywhere', 'The gradient', '<p>Draw the steepest-uphill arrow at every spot, longer where it\'s steeper. That field of arrows is the gradient.</p><p>Every arrow crosses the contours at a right angle. Water does the opposite: a stream from a spring runs straight downhill, against the arrows.</p>'],
    ['field', 'flat', 1.3, 'Where the arrows vanish', 'Tops and passes', '<p>At the summit, the knoll and the pass between them, the ground is level: no arrow at all.</p><p>The pass is a strange spot. Along the ridge it is a low point; across it, a high point. Walkers call it a saddle, and so do mathematicians.</p>'],
    ['field', 'try', 1.3, 'Try it', 'Two slopes into one', '<p>Before you scroll: the ground rises 0.3 m per metre going east and 0.4 m per metre going north. How steep is the steepest way up?</p><p>The two slopes combine like the sides of a right triangle: √(0.3² + 0.4²) = 0.5, pointing 53° north of east. The 3-4-5 triangle from 302 again.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'Stepping downhill', '<p>In 1847 Augustin-Louis Cauchy sent the Paris Academy a three-page note: to solve a hard set of equations, step again and again in the steepest downhill direction of a function built from them.</p><p>Historians debate how fully he meant it, but the idea, now called gradient descent, trains today\'s machine-learning models (712).</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Stuck on the wrong hill', '<p>Always stepping steepest uphill sounds like a sure way to the top. Start in the south-east and it carries you up the knoll, 71 m, and stops: every way from there is down.</p><p>The summit at 120 m is never found. The gradient only knows about nearby ground. Finding the best of all spots is a much harder problem (513).</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Partial derivatives and the gradient', '<p>The slope in one direction with the other held fixed is a <b>partial derivative</b>, written ∂h/∂x or ∂h/∂y. Together they make the <b>gradient</b>, ∇h, which points steepest uphill and is <b>perpendicular to the level curves</b>. The slope in any direction u is the <b>directional derivative</b>, ∇h · u. Where ∇h = 0 is a <b>critical point</b>: a maximum, a minimum or a <b>saddle</b>. Stepping against the gradient is <b>gradient descent</b>.</p>']
  ],
  sheets: [['compass', '504A'], ['field', '504B'], ['hist', '504C']],
  prac: [
    ['A round hill has h = 100 − x² − y². Find the two slopes and the steepest slope at (3, 4).', ['East slope: ∂h/∂x = −2x = −6. North slope: ∂h/∂y = −2y = −8.', 'The gradient is (−6, −8), pointing back toward the top at (0, 0).', 'Steepest slope: √(36 + 64) = <b>10</b>.']],
    ['On the same hill at (3, 4), which direction has zero slope?', '<b>Along the contour line</b>, at right angles to the gradient: the direction (4, −3) or (−4, 3).'],
    ['The ground rises 0.5 m per metre going east and is level going north. How steep is it walking north-east?', '<b>About 0.35.</b> The slope that way is 0.5 × cos 45° ≈ 0.35, less than the steepest 0.5.']
  ],
  names: [['Slope one way, other held fixed', 'A partial derivative, ∂h/∂x.'], ['The steepest-uphill arrow', 'The gradient, ∇h.'], ['Slope in any direction', 'The directional derivative, ∇h · u.'], ['It meets level curves', 'At right angles.'], ['Where the gradient is zero', 'A critical point.'], ['Up one way, down another', 'A saddle point.'], ['Stepping against the gradient', 'Gradient descent.']],
  sources: [
    ['Martínez-Planell, Trigueros & McGee (2015): students\' understanding of directional derivatives', 'https://www.uprm.edu/math/wp-content/uploads/sites/170/2025/09/Publications-in-Mathematics-Education.pdf'],
    ['Borji, Martínez-Planell & Trigueros (2023): gradient and directional derivative, second research cycle', 'https://link.springer.com/10.1007/s40753-023-00225-z'],
    ['Oregon State Paradigms: directional derivatives, and the belief that the gradient points at the top', 'https://sites.science.oregonstate.edu/portfolioswiki/activities_guides_mvdderiv.html'],
    ['Lemaréchal: Cauchy and the gradient method (Documenta Mathematica)', 'https://ems.press/books/dms/251/4938'],
    ['Gradient descent: Cauchy 1847, Curry 1944', 'https://en.wikipedia.org/wiki/Gradient_descent']
  ],
  outro: 'Next door: 506 Flow and swirl follows arrows that fill space, 513 The best possible hunts for the highest point anywhere, and 712 Learning from data rolls downhill on a giant error surface.'
};
buildPage(PAGE);
