/* ---------- 305 A grid for the plane: scenes ---------- */
const S = {};
/* a surveyed field: the corner stone is (0, 0); 1 unit = 10 m */
function field(W, H, o) {
  const n = W < 520, x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1, padL = n ? 20 : 34, padB = n ? 30 : 36, padT = o.T || H * .12;
  const u = Math.min((W - padL - (n ? 14 : 24)) / (x1 - x0), (H - padT - padB) / (y1 - y0)), L = padL + ((W - padL - (n ? 14 : 24)) - u * (x1 - x0)) / 2, B = H - padB;
  const X = v => L + (v - x0) * u, Y = v => B - (v - y0) * u;
  let g = `<rect x="${f1(X(x0))}" y="${f1(Y(y1))}" width="${f1((x1 - x0) * u)}" height="${f1((y1 - y0) * u)}" fill="var(--grn)" fill-opacity=".05"/>`;
  if (o.grid !== false) { for (let v = x0; v <= x1; v++) g += seg(X(v), Y(y0), X(v), Y(y1), 'var(--ink)', v === 0 && o.axes ? 0 : .6, '', .3); for (let v = y0; v <= y1; v++) g += seg(X(x0), Y(v), X(x1), Y(v), 'var(--ink)', v === 0 && o.axes ? 0 : .6, '', .3); }
  if (o.axes) {
    g += seg(X(x0), Y(0), X(x1) + 8, Y(0), 'var(--amt)', 2) + seg(X(0), Y(y0), X(0), Y(y1) - 8, 'var(--rate)', 2);
    g += `<path d="M${f1(X(x1) + 8)} ${f1(Y(0))}l-8 -5v10z" fill="var(--amt)"/><path d="M${f1(X(0))} ${f1(Y(y1) - 8)}l-5 8h10z" fill="var(--rate)"/>`;
    for (let v = x0; v <= x1; v++) if (v && (!n || v % 2 === 0)) g += txt(X(v), Y(0) + 16, v < 0 ? '−' + (-v) : v, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--amt)'});
    for (let v = y0; v <= y1; v++) if (v) g += txt(X(0) - 6, Y(v) + 4, v < 0 ? '−' + (-v) : v, {anchor: 'end', size: n ? 10 : 12, fill: 'var(--rate)'});
    g += txt(X(x1) + 4, Y(0) - 10, 'east (x)', {anchor: 'end', size: n ? 11 : 13, fill: 'var(--amt)'}) + txt(X(0) + 8, Y(y1) + 4, 'north (y)', {size: n ? 11 : 13, fill: 'var(--rate)'});
    g += `<rect x="${f1(X(0) - 6)}" y="${f1(Y(0) - 6)}" width="12" height="12" fill="var(--quiet)" fill-opacity=".5" stroke="var(--ink)" stroke-width="1.2"/>`;
  }
  return {X, Y, u, g};
}
const pr = (a, b) => `(${a < 0 ? '−' + (-a) : a}, ${b < 0 ? '−' + (-b) : b})`;
function oak(x, y, s) { return `<g><rect x="${f1(x - s * .08)}" y="${f1(y - s * .5)}" width="${f1(s * .16)}" height="${f1(s * .5)}" fill="var(--wood)" fill-opacity=".4" stroke="var(--ink)" stroke-width="1.2"/><circle cx="${f1(x)}" cy="${f1(y - s * .75)}" r="${f1(s * .4)}" fill="var(--grn)" fill-opacity=".3" stroke="var(--grn)" stroke-width="1.4"/></g>`; }
function valve(x, y, c = 'var(--amt)') { return `<g><circle cx="${f1(x)}" cy="${f1(y)}" r="8" fill="var(--sheet)" stroke="${c}" stroke-width="2"/>${seg(x - 5, y, x + 5, y, c, 1.6)}${seg(x, y - 5, x, y + 5, c, 1.6)}</g>`; }

S.map = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'hook') {
    const F = field(W, H, {x0: 0, x1: 8, y0: 0, y1: 6, grid: false}), k1 = clamp(p / .35), k2 = clamp((p - .4) / .4);
    s += F.g + `<rect x="${f1(F.X(0))}" y="${f1(F.Y(6))}" width="${f1(8 * F.u)}" height="${f1(6 * F.u)}" fill="none" stroke="var(--wood)" stroke-width="3"/>`;
    s += oak(F.X(2), F.Y(4.6), F.u * 1.4) + oak(F.X(6.6), F.Y(1.6), F.u * 1.2) + `<rect x="${f1(F.X(0) - 7)}" y="${f1(F.Y(0) - 7)}" width="14" height="14" fill="var(--quiet)" fill-opacity=".5" stroke="var(--ink)" stroke-width="1.2"/>` + txt(F.X(0) + 12, F.Y(0) - 10, 'corner stone', {size: n ? 11 : 13, fill: 'var(--quiet)'});
    s += txt(W / 2, H * .07, k1 < 1 ? '"The valve is near the oak."  Which oak? How near?' : '"From the stone: 40 m east, then 30 m north."', {anchor: 'middle', size: n ? 12 : 16, fill: k1 < 1 ? 'var(--no)' : 'var(--ink)'});
    if (k1 < 1) [[2, 4.6], [6.6, 1.6]].forEach(([a, b]) => s += `<circle cx="${f1(F.X(a))}" cy="${f1(F.Y(b) - F.u * .7)}" r="${f1(F.u * 1.2)}" fill="none" stroke="var(--no)" stroke-width="1.2" stroke-dasharray="4 4" opacity="${(1 - k1).toFixed(2)}"/>`);
    if (k2 > 0) { s += seg(F.X(0), F.Y(0), F.X(4 * clamp(k2 * 2)), F.Y(0), 'var(--amt)', 3); if (k2 > .5) s += seg(F.X(4), F.Y(0), F.X(4), F.Y(3 * clamp(k2 * 2 - 1)), 'var(--rate)', 3); if (k2 > .98) s += valve(F.X(4), F.Y(3)) + txt(F.X(4) + 14, F.Y(3) - 10, '(4, 3)', {size: n ? 14 : 17, fill: 'var(--amt)'}); }
    read = cell('Directions', k1 < 1 ? '"near the oak"' : 'two numbers') + cell('East', k2 > .4 ? '40 m' : '…') + cell('North', k2 > .9 ? '30 m' : '…') + cell('Valve at', k2 > .98 ? '(4, 3)' : '?', true);
    label = 'A field map with a corner stone and two oak trees; the buried valve is found 40 metres east and 30 metres north of the stone.';
  } else if (step === 'axes') {
    const F = field(W, H, {x0: 0, x1: 8, y0: 0, y1: 6, axes: true}), k = clamp(p / .7);
    s += F.g;
    const pts = [[4, 3], [7, 1], [2, 5]];
    pts.forEach(([a, b], i) => { if (k < i / 3 + .1) return; s += seg(F.X(0), F.Y(0) + 0, F.X(a), F.Y(0), 'var(--amt)', 1.2, '4 3', .6) + seg(F.X(a), F.Y(0), F.X(a), F.Y(b), 'var(--rate)', 1.2, '4 3', .6) + dot(F.X(a), F.Y(b), 'var(--amt)', 6) + txt(F.X(a) + 9, F.Y(b) - 9, pr(a, b), {size: sz, fill: 'var(--amt)'}); });
    read = cell('Corner stone', '(0, 0)') + cell('First number', 'east, x') + cell('Second number', 'north, y') + cell('Each point', 'one pair', true);
    label = 'Two number lines cross at the corner stone: east is x, north is y; points 4 comma 3, 7 comma 1 and 2 comma 5 are marked.';
  } else if (step === 'order') {
    const F = field(W, H, {x0: 0, x1: 7, y0: 0, y1: 6, axes: true}), k = clamp(p / .7);
    s += F.g + seg(F.X(0), F.Y(0), F.X(3), F.Y(0), 'var(--amt)', 2.4) + seg(F.X(3), F.Y(0), F.X(3), F.Y(5), 'var(--rate)', 2.4) + FD.stake(F.X(3), F.Y(5), 26, {label: '(3, 5)', size: sz});
    if (k > .4) s += seg(F.X(0), F.Y(0) + 4, F.X(5), F.Y(0) + 4, 'var(--amt)', 2.4, '6 4') + seg(F.X(5), F.Y(0), F.X(5), F.Y(3), 'var(--rate)', 2.4, '6 4') + FD.stake(F.X(5), F.Y(3), 26, {label: '(5, 3)', size: sz, flagCol: 'var(--rate)'});
    s += txt(W / 2, H * .07, 'same two numbers, different stakes', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    read = cell('(3, 5)', '3 east, 5 north') + cell('(5, 3)', '5 east, 3 north') + cell('Same spot?', k > .4 ? 'no' : '…', true) + cell('Rule', 'across, then up');
    label = 'Stakes at 3 comma 5 and 5 comma 3 stand in different places: across first, then up.';
  }
  return {svg: s, read, label};
};

S.posts = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'guess' || step === 'reveal') {
    const F = field(W, H, {x0: -1, x1: 4, y0: -1, y1: 4, grid: false, T: H * .14}), rev = step === 'reveal';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += `<rect x="${f1(F.X(i) + 2)}" y="${f1(F.Y(j + 1) + 2)}" width="${f1(F.u - 4)}" height="${f1(F.u - 4)}" fill="var(--grn)" fill-opacity="${rev ? .1 : .25}" stroke="none"/>`;
    for (let v = 0; v <= 3; v++) s += seg(F.X(v), F.Y(0), F.X(v), F.Y(3), 'var(--wood)', 2) + seg(F.X(0), F.Y(v), F.X(3), F.Y(v), 'var(--wood)', 2);
    s += txt(W / 2, H * .08, 'a 3 by 3 plot, corner stone at (0, 0)', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    if (rev) {
      const k = clamp((p - .05) / .65), m = Math.round(k * 16);
      for (let q = 0; q < m; q++) { const i = q % 4, j = Math.floor(q / 4); s += dot(F.X(i), F.Y(j), 'var(--amt)', 6); }
      if (k > .95) s += txt(F.X(3) + 14, F.Y(3) + 4, '(3, 3)', {size: sz, fill: 'var(--amt)'}) + txt(F.X(0) - 10, F.Y(0) + 18, '(0, 0)', {anchor: 'end', size: sz, fill: 'var(--amt)'});
      const gv = G['305-posts']; if (gv === '9' && k > .95) s += txt(W / 2, H - 8, '9 counts the squares. Points sit on the crossings: 4 × 4.', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'});
      read = cell('Squares', 9) + cell('Crossings', k > .95 ? 16 : m, true) + cell('Each side', '4 points') + cell('A point is', 'a crossing');
      label = `Marking every whole-number crossing of a 3 by 3 plot: ${m} so far, 16 in all, while there are only 9 squares.`;
    } else {
      read = cell('Plot', '3 × 3') + cell('Squares', 9) + cell('Whole-number points', '?', true) + cell('Edges', 'count too');
      label = 'A 3 by 3 plot drawn as nine squares.';
    }
  } else if (step === 'quad') {
    const F = field(W, H, {x0: -5, x1: 5, y0: -4, y1: 4, axes: true, T: H * .1}), k = clamp(p / .7);
    s += F.g;
    const pts = [[3, 2, 'well'], [-4, 3, 'gate'], [-2, -3, 'pond'], [4, -2, 'shed']];
    [[2.5, 3.6, n ? '(+, +)' : 'east and north: (+, +)'], [-2.5, 3.6, n ? '(−, +)' : 'west: x below 0'], [-2.5, -3.7, n ? '(−, −)' : 'both below 0'], [2.5, -3.7, n ? '(+, −)' : 'south: y below 0']].forEach(([a, b, t]) => s += txt(F.X(a), F.Y(b), t, {anchor: 'middle', size: n ? 9 : 12, fill: 'var(--quiet)'}));
    pts.forEach(([a, b, t], i) => { if (k < i / 4 + .05) return; const lf = n && a > 2; s += dot(F.X(a), F.Y(b), 'var(--amt)', 6) + txt(F.X(a) + (lf ? -9 : 9), F.Y(b) - 8, `${t} ${pr(a, b)}`, {anchor: lf ? 'end' : 'start', size: n ? 11 : 13, fill: 'var(--amt)'}); });
    read = cell('Well', '(3, 2)') + cell('Gate', '(−4, 3)') + cell('Pond', '(−2, −3)', true) + cell('Four parts', 'quadrants');
    label = 'The grid extended west and south of the stone: a well, a gate, a pond and a shed, one in each quarter.';
  } else if (step === 'apart') {
    const F = field(W, H, {x0: 0, x1: 9, y0: 0, y1: 6, axes: true}), k = clamp(p / .7), A = [2, 1], B = [8, 5];
    s += F.g + dot(F.X(A[0]), F.Y(A[1]), 'var(--amt)', 6) + dot(F.X(B[0]), F.Y(B[1]), 'var(--amt)', 6) + txt(F.X(A[0]) - 8, F.Y(A[1]) + 18, 'well (2, 1)', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) + txt(F.X(B[0]), F.Y(B[1]) - 12, 'shed (8, 5)', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    if (k > 0) s += seg(F.X(A[0]), F.Y(A[1]), F.X(lerp(A[0], B[0], clamp(k * 2))), F.Y(A[1]), 'var(--amt)', 2.4) + (k > .5 ? txt(F.X(5), F.Y(A[1]) + 18, 'east 8 − 2 = 6', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) : '');
    if (k > .5) s += seg(F.X(B[0]), F.Y(A[1]), F.X(B[0]), F.Y(lerp(A[1], B[1], clamp(k * 2 - 1))), 'var(--rate)', 2.4) + (k > .95 ? txt(F.X(B[0]) - 8, F.Y(3), 'north 5 − 1 = 4', {anchor: 'end', size: sz, fill: 'var(--rate)'}) : '');
    if (k > .95) s += seg(F.X(A[0]), F.Y(A[1]), F.X(B[0]), F.Y(B[1]), 'var(--quiet)', 1.4, '5 4') + txt(F.X(4.2), F.Y(3.6), 'straight across: node 302', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('East apart', '8 − 2 = 6') + cell('North apart', '5 − 1 = 4') + cell('Walk the grid', k > .95 ? '100 m' : '…', true) + cell('As the crow flies', '302');
    label = 'From the well at 2 comma 1 to the shed at 8 comma 5: 6 units east and 4 north, subtracting each coordinate.';
  }
  return {svg: s, read, label};
};

S.rule = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'rule') {
    const F = field(W, H, {x0: 0, x1: 8, y0: 0, y1: 9, axes: true}), k = clamp(p / .7) * 8, m = Math.floor(k + 1e-6);
    s += F.g;
    for (let x = 0; x <= Math.min(7, m); x++) s += dot(F.X(x), F.Y(x + 1), 'var(--amt)', 5) + (x === m ? txt(F.X(x) + 9, F.Y(x + 1) + 4, pr(x, x + 1), {size: sz, fill: 'var(--amt)'}) : '');
    if (m >= 8) s += seg(F.X(0), F.Y(1), F.X(8), F.Y(9), 'var(--amt)', 1.6, '5 4') + txt(F.X(1), F.Y(8.4), 'every point where y = x + 1', {size: n ? 12 : 15, fill: 'var(--fam)'});
    read = cell('Rule', 'y = x + 1') + cell('Points so far', Math.min(8, m + 1)) + cell('They form', m >= 8 ? 'a line' : '…', true) + cell('From', '204, 205');
    label = 'Points whose north number is one more than their east number line up on a straight line.';
  } else if (step === 'try') {
    const F = field(W, H, {x0: 0, x1: 8, y0: 0, y1: 6, axes: true}), k = clamp((p - .1) / .5), C = [[1, 1], [6, 1], [6, 4]];
    s += F.g;
    C.forEach(([a, b]) => s += FD.stake(F.X(a), F.Y(b), 22, {label: pr(a, b), size: n ? 11 : 13, flag: false}));
    s += `<path d="M${f1(F.X(1))} ${f1(F.Y(1))}L${f1(F.X(6))} ${f1(F.Y(1))}L${f1(F.X(6))} ${f1(F.Y(4))}" fill="none" stroke="var(--wood)" stroke-width="2.4"/>`;
    if (k > .5) s += seg(F.X(6), F.Y(4), F.X(1), F.Y(4), 'var(--wood)', 2.4, '6 4') + seg(F.X(1), F.Y(4), F.X(1), F.Y(1), 'var(--wood)', 2.4, '6 4') + FD.stake(F.X(1), F.Y(4), 22, {label: '(1, 4)', size: n ? 11 : 13, hi: true});
    else s += txt(F.X(1), F.Y(4) - 8, '?', {anchor: 'middle', size: 22, fill: 'var(--amt)'});
    read = cell('Three corners', '(1,1) (6,1) (6,4)') + cell('Fourth x', 'same as (1, 1)') + cell('Fourth y', 'same as (6, 4)') + cell('Corner', k > .5 ? '(1, 4)' : '?', true);
    label = 'Three corner stakes of a rectangle at 1 comma 1, 6 comma 1 and 6 comma 4; the fourth is at 1 comma 4.';
  } else if (step === 'history') {
    const k = clamp(p / .7), rows = [['1637', n ? 'Descartes: curves as equations' : 'Descartes, La Géométrie: curves as equations'], ['1630s', n ? 'Fermat, separately, the same' : 'Fermat, working separately: equations as curves'], ['later', n ? 'square axes at right angles' : 'square axes at right angles, as we draw them now']];
    rows.forEach(([y, t], i) => { if (k < i / 3 + .05) return; const yy = H * .22 + i * H * .24; s += txt(n ? 14 : 40, yy, y, {size: n ? 16 : 22, fill: 'var(--amt)'}) + txt(n ? 70 : 130, yy, t, {size: n ? 11 : 15, fill: 'var(--ink)'}); });
    if (k > .7) { const cx = W * .78, cy = H * .78, L = Math.min(W * .15, 80); s += seg(cx - L, cy, cx + L, cy, 'var(--ink)', 1.4) + seg(cx - L * .6, cy + L * .5, cx + L * .4, cy - L * 1.1, 'var(--ink)', 1.4) + txt(cx, cy + 22, 'Descartes\' axes could slant', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}); }
    read = cell('Descartes', '1637') + cell('Fermat', 'same years') + cell('Right-angle axes', 'came later', true) + cell('Name', 'Cartesian');
    label = 'A timeline: Descartes and Fermat join algebra and geometry in the 1630s; square axes at right angles came later.';
  } else if (step === 'globe') {
    const cx = W * (n ? .5 : .36), cy = H * .52, R = Math.min(W * (n ? .34 : .26), H * .36);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" fill="var(--rate)" fill-opacity=".07" stroke="var(--ink)" stroke-width="1.6"/>`;
    for (let lat = -60; lat <= 60; lat += 30) { const y = cy - R * Math.sin(lat * Math.PI / 180), rx = R * Math.cos(lat * Math.PI / 180); s += `<ellipse cx="${f1(cx)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx * .12)}" fill="none" stroke="var(--quiet)" stroke-width="1"/>`; }
    for (let lon = -60; lon <= 60; lon += 30) s += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(R * Math.abs(Math.sin(lon * Math.PI / 180)))}" ry="${f1(R)}" fill="none" stroke="var(--quiet)" stroke-width="1"/>`;
    const lat = lerp(0, 75, ease((p - .05) / .7)), w = 111.32 * Math.cos(lat * Math.PI / 180), y = cy - R * Math.sin(lat * Math.PI / 180);
    s += dot(cx, y, 'var(--amt)', 6) + seg(cx, y, cx + R * Math.cos(lat * Math.PI / 180) * .26, y, 'var(--amt)', 3);
    if (!n) s += txt(W * .66, H * .32, `latitude ${Math.round(lat)}°`, {size: 17, fill: 'var(--ink)'}) + txt(W * .66, H * .32 + 30, `1° east = ${w.toFixed(0)} km`, {size: 19, fill: 'var(--amt)'});
    read = cell('Latitude', Math.round(lat) + '°') + cell('1° east is', w.toFixed(0) + ' km', true) + cell('At the equator', '111 km') + cell('Grid squares?', 'shrink');
    label = `On the globe, lines of longitude crowd together: at latitude ${Math.round(lat)} degrees, one degree east is ${w.toFixed(0)} kilometres.`;
  } else if (step === 'names') {
    const F = field(W, H, {x0: -3, x1: 5, y0: -2, y1: 4, axes: true, T: H * .1});
    s += F.g + dot(F.X(4), F.Y(3), 'var(--amt)', 6) + txt(F.X(4) + 9, F.Y(3) - 9, '(4, 3)', {size: sz + 2, fill: 'var(--amt)'}) + txt(F.X(0) + 10, F.Y(0) + 22, 'origin', {size: sz, fill: 'var(--quiet)'});
    s += txt(F.X(2.5), F.Y(1.5), 'quadrant I', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt(F.X(-1.6), F.Y(1.5), 'II', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt(F.X(-1.6), F.Y(-1.2), 'III', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt(F.X(2.5), F.Y(-1.2), 'IV', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('(x, y)', 'ordered pair') + cell('x, y', 'coordinates', true) + cell('(0, 0)', 'origin') + cell('The whole grid', 'Cartesian plane');
    label = 'A labelled coordinate plane: axes, origin, four quadrants and the point 4 comma 3.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '305', title: 'A grid for the plane', real: 'Coordinates',
  intro: 'One number line (003) gives every number a place on a line. Cross two of them and every spot on a field gets an address: two numbers, across then up. The graphs in 009 were already drawn on one.',
  remember: ['003', 'On the tide gauge, how far is it from −2 to 3?', [['1', 0], ['5', 1], ['−5', 0]], 'Bigger minus smaller: 3 − (−2) = 5 marks. Today you\'ll subtract along two lines at once.'],
  cards: [
    ['map', 'hook', 1.5, 'The scene', 'Where\'s the valve?', '<p>A water valve is buried in a big field. The old note says "near the oak." There are two oaks, and "near" could mean anything.</p><p>The surveyor\'s note works: from the corner stone, 40 m east, then 30 m north.</p>'],
    ['map', 'axes', 1.3, 'Two number lines', 'Across, then up', '<p>Lay a number line east from the corner stone and another north. Count in 10 m steps. The valve is at <b>(4, 3)</b>: 4 east, 3 north.</p><p>The stone itself is (0, 0). Every spot in the field has its own pair.</p>'],
    ['map', 'order', 1.2, 'Order matters', '(3, 5) isn\'t (5, 3)', '<p>Swap the numbers and you dig in the wrong place. The agreement: east first, north second. Across, then up.</p>'],
    ['posts', 'guess', 1, 'Your guess first', 'Points on a small plot', '<p>A plot runs from (0, 0) to (3, 3). How many points with whole-number coordinates are on it, edges included?</p>', {id: 'posts', correct: '16', opts: [['9', '9'], ['12', '12'], ['16', '16'], ['6', '6']], ok: 'Yes. Points sit on the crossings: 4 across × 4 up = 16.', no: 'Not quite. It\'s 16. Points sit on the crossings, 4 across and 4 up, not in the 9 squares.'}],
    ['posts', 'reveal', 1.4, 'Points, not boxes', 'Crossings, not squares', '<p>A coordinate names a crossing, not a square. A 3 by 3 plot has 9 squares but 16 crossings: 0, 1, 2, 3 each way.</p><p>Games like Battleship name squares, so the slip is natural. It\'s 002\'s posts-and-gaps puzzle again.</p>'],
    ['posts', 'quad', 1.3, 'Below zero', 'West and south', '<p>The field also spreads west and south of the stone. Use the negative numbers from 003: the gate is at (−4, 3), the pond at (−2, −3).</p><p>The axes cut the plane into four quarters.</p>'],
    ['posts', 'apart', 1.3, 'How far apart', 'Subtract each way', '<p>Well at (2, 1), shed at (8, 5). Walking the grid: east 8 − 2 = 6, north 5 − 1 = 4. That\'s 10 steps, 100 m along the fences.</p><p>Straight across the grass is shorter. Node 302 finds exactly how much.</p>'],
    ['rule', 'rule', 1.3, 'Rules become pictures', 'Points that follow a rule', '<p>Mark every point whose north number is one more than its east number: (0, 1), (1, 2), (2, 3)… They line up.</p><p>That\'s how 204\'s machines and 205\'s lines get drawn: a rule picks out points, and the points make a shape.</p>'],
    ['rule', 'try', 1.2, 'Try it', 'The fourth corner', '<p>Before you scroll: a rectangular plot has corners at (1, 1), (6, 1) and (6, 4). Where\'s the fourth?</p><p>It shares its east number with (1, 1) and its north number with (6, 4): (1, 4).</p>', null, 'try'],
    ['rule', 'history', 1.3, 'A little history', 'Descartes, Fermat and slanted axes', '<p>In 1637 René Descartes showed how to turn curves into equations; Pierre de Fermat found the same idea on his own. The grid is called Cartesian after Descartes.</p><p>Yet his book never sets two axes at right angles. The square grid came later.</p>'],
    ['rule', 'globe', 1.3, 'Where the picture stops', 'A round Earth isn\'t a grid', '<p>Latitude and longitude look like a grid, but the lines of longitude crowd together toward the poles. One degree east is 111 km at the equator and about 56 km at latitude 60°.</p><p>A flat grid fits one field. It can\'t cover a ball without stretching.</p>'],
    ['rule', 'names', 1.1, 'Now the real names', 'Coordinates', '<p>The two numbers are the point\'s <b>coordinates</b>, written as an <b>ordered pair</b> (x, y). The lines are the <b>x-axis</b> and <b>y-axis</b>, meeting at the <b>origin</b>. They split the <b>Cartesian plane</b> into four <b>quadrants</b>.</p>']
  ],
  sheets: [['map', '305A'], ['posts', '305B'], ['rule', '305C']],
  prac: [
    ['A trough is at (−2, 5) and the gate at (4, 1). How far apart are they, walking along the grid?', ['East: 4 − (−2) = 6 units.', 'North: 5 − 1 = 4 units.', 'Along the grid: 6 + 4 = <b>10 units</b> (100 m if a unit is 10 m).']],
    ['A square plot has corners at (0, 0), (5, 0) and (5, 5). Where is the fourth corner, and what is its area?', '<b>(0, 5); 25 square units.</b> 5 × 5.'],
    ['How many whole-number points lie on a plot from (0, 0) to (4, 2), edges included?', '<b>15.</b> 5 across (0 to 4) × 3 up (0 to 2).']
  ],
  names: [['The two numbers of a point', 'Its coordinates, written (x, y).'], ['Order matters', 'An ordered pair.'], ['The crossing lines', 'The x-axis and y-axis.'], ['The corner stone', 'The origin, (0, 0).'], ['The four quarters', 'Quadrants I to IV.'], ['The whole grid', 'The Cartesian (coordinate) plane.']],
  sources: [
    ['La Géométrie (1637): no modern rectangular coordinate system appears', 'https://en.wikipedia.org/wiki/La_G%C3%A9om%C3%A9trie'],
    ['Analytic geometry: independently invented by Descartes and Fermat', 'https://en.wikipedia.org/wiki/Analytic_geometry'],
    ['Stanford Encyclopedia of Philosophy, Descartes\' mathematics (oblique coordinates)', 'https://plato.stanford.edu/entries/descartes-mathematics/'],
    ['Sarama et al. 2003, two-dimensional space in grid environments', 'https://researchconnect.buffalo.edu/en/publications/development-of-mathematical-concepts-of-two-dimensional-space-in-/'],
    ['Battleship: a pencil-and-paper game that names squares', 'https://en.wikipedia.org/wiki/Battleship_(game)'],
    ['Longitude: length of a degree shrinks with latitude', 'https://en.wikipedia.org/wiki/Longitude']
  ],
  outro: 'Next door: 302 Right triangles finds straight-line distances, 306 Slide, turn, flip moves shapes on the grid, and 310 Arrows with size and direction draws arrows on it.'
};
buildPage(PAGE);
