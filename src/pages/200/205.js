/* ---------- 205 A steady rate: scenes ---------- */
const S = {};
const deg = r => (Math.atan(r) * 180 / Math.PI);
function grid(W, H, o) {
  const n = W < 520, L = o.L || (n ? 40 : 56), R = W - (o.R || (n ? 14 : 24)), T = o.T || H * .1, B = o.B || H - (n ? 34 : 40);
  const X = v => L + (R - L) * (v - o.x0) / (o.x1 - o.x0), Y = v => B - (B - T) * (v - o.y0) / (o.y1 - o.y0);
  let g = '';
  for (let v = o.x0; v <= o.x1 + 1e-9; v += o.xs) g += seg(X(v), T, X(v), B, 'var(--line)', .6, '', .35) + txt(X(v), B + 18, o.xf ? o.xf(v) : v, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
  for (let v = o.y0; v <= o.y1 + 1e-9; v += o.ys) g += seg(L, Y(v), R, Y(v), 'var(--line)', .6, '', .35) + txt(L - 6, Y(v) + 4, o.yf ? o.yf(v) : v, {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'});
  g += seg(L, B, R + 6, B, 'var(--ink)', 1.8) + seg(L, B, L, T - 6, 'var(--ink)', 1.8);
  if (o.xl) g += txt(R, B - 8, o.xl, {anchor: 'end', size: n ? 11 : 13}); if (o.yl) g += txt(L + 8, T + 4, o.yl, {size: n ? 11 : 13});
  return {X, Y, g, L, R, T, B};
}
/* rise-over-run step triangle on a line from (x, y) going right by run px with slope m (px units) */
function step(x, y, run, rise, c, lab, sz) { return `<path d="M${f1(x)} ${f1(y)}L${f1(x + run)} ${f1(y)}L${f1(x + run)} ${f1(y - rise)}" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="4 3"/>` + (lab ? txt(x + run / 2, y + 16, lab[0], {anchor: 'middle', size: sz, fill: c}) + txt(x + run + 6, y - rise / 2 + 4, lab[1], {size: sz, fill: c}) : ''); }
function chair(x, y, s) { return `<g stroke="var(--ink)" stroke-width="1.8" fill="none"><circle cx="${f1(x)}" cy="${f1(y - s * .35)}" r="${f1(s * .35)}"/><path d="M${f1(x - s * .2)} ${f1(y - s * .7)}L${f1(x + s * .25)} ${f1(y - s * .7)}L${f1(x + s * .25)} ${f1(y - s * 1.2)}"/><circle cx="${f1(x + s * .02)}" cy="${f1(y - s * 1.42)}" r="${f1(s * .14)}"/></g>`; }

S.ramp = (W, H, step_, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  const gy = H * .78;
  if (step_ === 'hook' || step_ === 'riserun') {
    const x1 = W - (n ? 24 : 50), run = (W - (n ? 40 : 90)) * .82, rise = run / 12, x0 = x1 - run, k = step_ === 'hook' ? ease(p / .6) : 1;
    s += seg(8, gy, W - 8, gy, 'var(--ink)', 1.6) + `<rect x="${f1(x1)}" y="${f1(gy - rise)}" width="${f1(n ? 18 : 40)}" height="${f1(rise)}" fill="var(--wood)" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.4"/>`;
    const xs = x1 - run * k;
    s += `<path d="M${f1(xs)} ${f1(gy)}L${f1(x1)} ${f1(gy - rise)}L${f1(x1)} ${f1(gy)}L${f1(xs)} ${f1(gy)}Z" fill="var(--wood)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4" opacity="${k > .02 ? 1 : 0}"/>`;
    s += seg(x1 + (n ? 24 : 50), gy - rise, x1 + (n ? 24 : 50), gy, 'var(--amt)', 1.6) + txt(x1 + (n ? 4 : 30), gy - rise - 8, '60 cm', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    if (k > .3) s += WS.bracket(xs, x1, gy + 22, `${Math.round(720 * k)} cm`, {below: true, size: sz, col: 'var(--rate)'});
    if (step_ === 'hook') { s += chair(lerp(xs + 10, x1 - 20, clamp((p - .62) / .3)), gy - (lerp(xs + 10, x1 - 20, clamp((p - .62) / .3)) - xs) / 12, n ? 24 : 32) + txt(W / 2, H * .14, 'Rule: no steeper than 1 in 12', {anchor: 'middle', size: n ? 15 : 19, fill: 'var(--ink)'}); }
    else { const tr = run / 4; for (let i = 0; i < 4; i++) s += step(x0 + i * tr, gy - i * tr / 12, tr, tr / 12, 'var(--fam)', i === 1 ? ['180 across', '15 up'] : null, n ? 11 : 13); s += txt(W / 2, H * .14, 'slope = rise ÷ run = 60 ÷ 720 = 1/12', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--fam)'}); }
    read = cell('Rise', '60 cm') + cell('Run', `${Math.round(720 * k)} cm`, step_ === 'hook') + cell('Slope', '1/12 ≈ 0.083', step_ === 'riserun') + cell('Every piece', '1 up per 12 across');
    label = 'A ramp up to a 60 centimetre porch, 720 centimetres long: one up for every twelve across.';
  } else if (step_ === 'compare') {
    const rs = [[1 / 20, 'var(--grn)', '1 in 20'], [1 / 12, 'var(--fam)', '1 in 12'], [1 / 8, 'var(--no)', '1 in 8: too steep']], run = (W - (n ? 50 : 100)) * .8, x0 = n ? 30 : 60, k = ease(p / .6);
    s += seg(8, gy, W - 8, gy, 'var(--ink)', 1.6);
    rs.forEach(([m, c, l], i) => { const xe = x0 + run * k; s += seg(x0, gy, xe, gy - run * k * m, c, 2.6) + (k > .95 ? txt(xe + 6, gy - run * m + 4, l, {size: n ? 11 : 13, fill: c}) : ''); });
    read = cell('1 in 20', deg(1 / 20).toFixed(1) + '°') + cell('1 in 12', deg(1 / 12).toFixed(1) + '°', true) + cell('1 in 8', deg(1 / 8).toFixed(1) + '°') + cell('Bigger slope', 'steeper');
    label = 'Three ramps of slope one in twenty, one in twelve and one in eight; the bigger the slope the steeper.';
  } else if (step_ === 'guess' || step_ === 'grade') {
    const rev = step_ === 'grade', run = Math.min(W * .5, H * .55), x0 = W * .2;
    s += seg(8, gy, W - 8, gy, 'var(--ink)', 1.6);
    if (!rev) {
      s += `<rect x="${f1(W * .62)}" y="${f1(H * .2)}" width="${f1(n ? 100 : 130)}" height="${f1(n ? 80 : 100)}" rx="6" fill="var(--yel)" fill-opacity=".2" stroke="var(--yel)" stroke-width="2"/>` + txt(W * .62 + (n ? 50 : 65), H * .2 + (n ? 34 : 44), '100%', {anchor: 'middle', size: n ? 22 : 28, fill: 'var(--ink)', weight: 700}) + txt(W * .62 + (n ? 50 : 65), H * .2 + (n ? 58 : 74), 'GRADE', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--ink)'});
      read = cell('Sign says', '100% grade') + cell('Steepness?', '?', true) + cell('Grade means', 'rise ÷ run') + cell('As a', 'percent');
      label = 'A road sign reading 100 percent grade.';
    } else {
      const gs = [8, 25, 50, 100], k = clamp(p / .7) * gs.length;
      gs.forEach((g, i) => { if (k < i + .1) return; const m = g / 100, c = i === 3 ? 'var(--amt)' : 'var(--quiet)', len = run; s += seg(x0, gy, x0 + len, gy - len * m, c, i === 3 ? 3 : 1.6) + txt(x0 + len + 6, gy - len * m + 4, `${g}%: ${deg(m).toFixed(0)}°`, {size: n ? 11 : 13, fill: c}); });
      if (k > 3.9) s += step(x0, gy, run, run, 'var(--amt)', ['run 100', 'rise 100'], sz) + seg(x0, gy, x0, gy - run * 1.15, 'var(--no)', 1.4, '3 4') + txt(x0 + (n ? 6 : -6), gy - run * 1.15, 'vertical: no % at all', {anchor: n ? 'start' : 'end', size: n ? 10 : 12, fill: 'var(--no)'});
      const gv = G['205-grade']; if (gv === 'vert' && k > 3.9) s += txt(W / 2, H * .1, '100% means rise = run: 45°, not straight up', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)'});
      read = cell('8%', deg(.08).toFixed(1) + '°') + cell('50%', deg(.5).toFixed(1) + '°') + cell('100%', '45°', true) + cell('Vertical', 'infinite grade');
      label = 'Road profiles of 8, 25, 50 and 100 percent grade; 100 percent is 45 degrees, where the rise equals the run.';
    }
  }
  return {svg: s, read, label};
};

S.meter = (W, H, step_, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step_ === 'rate' || step_ === 'start' || step_ === 'steady') {
    const A = grid(W, H, {x0: 0, x1: 10, xs: 1, y0: 0, y1: 24, ys: 4, yf: v => '$' + v, xf: v => v % 2 === 0 ? v + ' km' : '', xl: 'distance →', yl: '↑ fare'}), k = ease(p / .6);
    s += A.g;
    const b = step_ === 'rate' ? 0 : 3, xe = 10 * k;
    if (step_ !== 'rate') s += seg(A.X(0), A.Y(0), A.X(xe), A.Y(2 * xe), 'var(--quiet)', 1.4, '5 4');
    s += seg(A.X(0), A.Y(b), A.X(xe), A.Y(2 * xe + b), 'var(--amt)', 2.8);
    if (step_ === 'start') s += dot(A.X(0), A.Y(3), 'var(--fam)', 6) + txt(A.X(0) + 10, A.Y(3) + 4, 'starts at $3', {size: sz, fill: 'var(--fam)'});
    if (step_ === 'steady' && k > .9) [1, 4, 7].forEach(x => s += step(A.X(x), A.Y(2 * x + b), A.X(1) - A.X(0), A.Y(0) - A.Y(2), 'var(--fam)', ['1 km', '+$2'], n ? 10 : 12));
    if (step_ === 'rate' && k > .9) s += step(A.X(4), A.Y(8), A.X(1) - A.X(0), A.Y(0) - A.Y(2), 'var(--fam)', ['1 km', '+$2'], n ? 10 : 12);
    const eq = step_ === 'rate' ? 'fare = 2 × km' : 'fare = 2 × km + 3';
    s += txt(A.R - 6, A.T + 14, eq, {anchor: 'end', size: n ? 14 : 18, fill: 'var(--amt)'});
    read = step_ === 'rate' ? cell('Rate', '$2 per km', true) + cell('0 km', '$0') + cell('6 km', '$12') + cell('Slope', '2')
      : step_ === 'start' ? cell('Start fee', '$3', true) + cell('Rate', '$2 per km') + cell('6 km', '$15') + cell('Line', 'lifted by 3')
      : cell('Each km', '+$2', true) + cell('Anywhere', 'same step') + cell('So', 'straight line') + cell('Steady', 'rate never changes');
    label = step_ === 'rate' ? 'A fare of 2 dollars per kilometre: a straight line from zero.' : step_ === 'start' ? 'With a 3 dollar start fee the same line is lifted by 3: fare equals 2 times kilometres plus 3.' : 'The fare line climbs 2 dollars for every kilometre, wherever you look.';
  } else if (step_ === 'neg') {
    const A = grid(W, H, {x0: 0, x1: 10, xs: 1, y0: 0, y1: 40, ys: 10, yf: v => v + ' L', xf: v => v % 2 === 0 ? v + ' min' : '', xl: 'time →', yl: '↑ water in tank'}), k = ease(p / .6);
    s += A.g + seg(A.X(0), A.Y(40), A.X(10 * k), A.Y(40 - 4 * 10 * k), 'var(--rate)', 2.8);
    if (k > .9) s += `<path d="M${f1(A.X(3))} ${f1(A.Y(28))}L${f1(A.X(4))} ${f1(A.Y(28))}L${f1(A.X(4))} ${f1(A.Y(24))}" fill="none" stroke="var(--fam)" stroke-width="1.6" stroke-dasharray="4 3"/>` + txt(A.X(3.5), A.Y(28) - 8, '1 min', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--fam)'}) + txt(A.X(4) + 6, A.Y(26) + 4, '−4 L', {size: n ? 10 : 12, fill: 'var(--fam)'});
    s += txt(A.R - 6, A.T + 14, 'water = 40 − 4 × min', {anchor: 'end', size: n ? 14 : 18, fill: 'var(--rate)'});
    read = cell('Start', '40 L') + cell('Rate', '−4 L a minute', true) + cell('Empty at', '10 min') + cell('Line', 'goes downhill');
    label = 'A tank draining 4 litres a minute from 40 litres: a straight line sloping down, empty at 10 minutes.';
  }
  return {svg: s, read, label};
};

S.points = (W, H, step_, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step_ === 'two') {
    const A = grid(W, H, {x0: 0, x1: 8, xs: 1, y0: 0, y1: 20, ys: 4}), k = ease((p - .1) / .5), P = [2, 7], Q = [6, 15];
    s += A.g + dot(A.X(P[0]), A.Y(P[1]), 'var(--amt)', 6) + dot(A.X(Q[0]), A.Y(Q[1]), 'var(--amt)', 6) + txt(A.X(P[0]) - 8, A.Y(P[1]) - 10, '(2, 7)', {anchor: 'end', size: sz, fill: 'var(--amt)'}) + txt(A.X(Q[0]) + 8, A.Y(Q[1]) - 10, '(6, 15)', {size: sz, fill: 'var(--amt)'});
    if (k > 0) s += `<path d="M${f1(A.X(P[0]))} ${f1(A.Y(P[1]))}L${f1(A.X(lerp(P[0], Q[0], k)))} ${f1(A.Y(P[1]))}" stroke="var(--rate)" stroke-width="2" fill="none"/>` + (k > .5 ? txt(A.X(4), A.Y(P[1]) + 18, 'run 6 − 2 = 4', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) : '');
    if (k > .5) s += seg(A.X(Q[0]), A.Y(P[1]), A.X(Q[0]), A.Y(lerp(P[1], Q[1], (k - .5) * 2)), 'var(--fam)', 2) + (k > .95 ? txt(A.X(Q[0]) + 8, A.Y(11), 'rise 15 − 7 = 8', {size: sz, fill: 'var(--fam)'}) : '');
    if (k > .95) s += seg(A.X(0), A.Y(3), A.X(8), A.Y(19), 'var(--amt)', 1.6, '5 4') + txt(A.L + 8, A.T + 14, 'slope = 8 ÷ 4 = 2;  y = 2x + 3', {size: n ? 13 : 16, fill: 'var(--amt)'});
    read = cell('Run', 4) + cell('Rise', 8) + cell('Slope', k > .95 ? 2 : '…', true) + cell('Line', k > .95 ? 'y = 2x + 3' : '…');
    label = 'Two points, 2 comma 7 and 6 comma 15: run 4, rise 8, slope 2, so the line is y equals 2x plus 3.';
  } else if (step_ === 'try') {
    const gy = H * .72, run = W * .7, x0 = W * .12, rise = run * 45 / 540, k = clamp((p - .1) / .5);
    s += seg(8, gy, W - 8, gy, 'var(--ink)', 1.6) + `<path d="M${f1(x0)} ${f1(gy)}L${f1(x0 + run)} ${f1(gy - rise)}L${f1(x0 + run)} ${f1(gy)}Z" fill="var(--wood)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4"/>`;
    s += txt(x0 + run / 2, gy + 22, 'run 5.4 m = 540 cm', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + txt(x0 + run + 8, gy - rise / 2, 'rise 45 cm', {size: sz, fill: 'var(--amt)'});
    s += txt(W / 2, H * .22, k > .5 ? '45 ÷ 540 = 1/12: exactly at the limit. Legal.' : 'Is this ramp legal?', {anchor: 'middle', size: n ? 14 : 18, fill: k > .5 ? 'var(--ok)' : 'var(--ink)'});
    read = cell('Rise', '45 cm') + cell('Run', '540 cm') + cell('Slope', k > .5 ? '1/12' : '?', true) + cell('Limit', '1/12');
    label = 'A ramp rising 45 centimetres over 540: slope one twelfth, exactly at the limit.';
  } else if (step_ === 'bend') {
    const A = grid(W, H, {x0: 0, x1: 24, xs: 6, y0: 0, y1: 4, ys: 1, xf: v => v + 'h', yf: v => v + ' m', xl: 'time →', yl: '↑ tide (009)'}), tide = t => 2.05 + 1.45 * Math.cos(2 * Math.PI * (t - 12) / 12.42), d = t => -1.45 * 2 * Math.PI / 12.42 * Math.sin(2 * Math.PI * (t - 12) / 12.42);
    s += A.g + `<path d="M${Array.from({length: 97}, (_, i) => f1(A.X(i / 4)) + ' ' + f1(A.Y(tide(i / 4)))).join('L')}" fill="none" stroke="var(--rate)" stroke-width="2.2"/>`;
    const t = lerp(2, 22, ease((p - .05) / .75)), m = d(t), x1 = Math.max(0, t - 1.4), x2 = Math.min(24, t + 1.4);
    s += seg(A.X(x1), A.Y(tide(t) + m * (x1 - t)), A.X(x2), A.Y(tide(t) + m * (x2 - t)), 'var(--amt)', 2) + dot(A.X(t), A.Y(tide(t)), 'var(--amt)', 5);
    read = cell('Time', t.toFixed(1) + ' h') + cell('Steepness here', (m >= 0 ? '+' : '−') + Math.abs(m).toFixed(2) + ' m/h', true) + cell('Steady?', 'no') + cell('Next', '406–407');
    label = `Along the tide curve the steepness keeps changing; at ${t.toFixed(1)} hours it is ${m.toFixed(2)} metres per hour.`;
  } else if (step_ === 'names') {
    const cx = W / 2, y = H * .45, fs = n ? 30 : 42;
    s += txt(cx, y, 'y = mx + b', {anchor: 'middle', size: fs, fill: 'var(--ink)'});
    const lab = (dx, dy, t, c) => seg(cx + dx, y + (dy > 0 ? 10 : -fs * .8), cx + dx, y + dy, c, 1.1) + txt(cx + dx, y + dy + (dy > 0 ? 16 : -6), t, {anchor: 'middle', size: n ? 11 : 14, fill: c});
    s += lab(fs * .15, -60, 'slope: rise ÷ run', 'var(--amt)') + lab(fs * 1.75, 50, 'starting value (y-intercept)', 'var(--fam)');
    s += txt(cx, H * .88, 'nobody knows why slope got the letter m', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    read = cell('Steepness', 'slope m', true) + cell('Start', 'intercept b') + cell('Straight line', 'linear function') + cell('As a %', 'grade');
    label = 'y equals m x plus b, with m labelled the slope and b the starting value or y-intercept.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '205', title: 'A steady rate', real: 'Linear functions and slope',
  intro: 'Some machines from 204 are perfectly steady: every step in adds the same amount out. Their graphs are straight lines, and the one number that says how steep is called the slope. It\'s the unit rate from 106, drawn.',
  remember: ['106', '5 kg of rice costs $13. What does 1 kg cost?', [['$2.60', 1], ['$65', 0], ['$8', 0]], '$13 ÷ 5 = $2.60 for each kilo: the unit rate. On a graph, that number becomes the steepness of the line.'],
  cards: [
    ['ramp', 'hook', 1.5, 'The scene', 'A ramp for the porch', '<p>The workshop is building a wheelchair ramp up to a 60 cm porch. US access rules allow at most 1 up for every 12 along.</p><p>So 60 cm up needs 12 × 60 = 720 cm across: over 7 metres of ramp for one big step.</p>'],
    ['ramp', 'riserun', 1.3, 'Rise over run', 'One up, twelve along', '<p>Steepness is <b>rise ÷ run</b>: how far up for how far along. 60 ÷ 720 = 1/12.</p><p>Cut the ramp into pieces and every piece is the same: 15 up per 180 along. That sameness is what "steady" means.</p>'],
    ['ramp', 'compare', 1.1, 'Bigger number, steeper', 'Three ramps', '<p>1 in 20 is gentle, 1 in 12 is the limit, 1 in 8 is too steep for a wheelchair. The bigger the slope, the steeper the ramp.</p>'],
    ['ramp', 'guess', 1, 'Your guess first', 'A road sign', '<p>Mountain roads post their steepness as a percent "grade." A sign says 100% grade. How steep is that road?</p>', {id: 'grade', correct: '45', opts: [['vert', 'Straight up (90°)'], ['45', '45°'], ['100', '100°: past vertical']], ok: 'Yes. Grade is rise ÷ run as a percent. 100% means rise = run: 45°.', no: 'Not quite. It\'s 45°. Grade is rise ÷ run as a percent, so 100% means rise equals run.'}],
    ['ramp', 'grade', 1.4, 'Percent of what?', '100% is only 45°', '<p>Grade is the slope written as a percent: 8% means 8 up per 100 along, about 4.6°. 50% is about 27°. 100% means rise equals run: 45°.</p><p>Straight up has no grade at all; the run is zero and you can\'t divide by it.</p>'],
    ['meter', 'rate', 1.2, 'Slope is a rate', '$2 a kilometre', '<p>A cart hire charges $2 a kilometre. Plot fare against distance: a straight line from zero, up $2 for every km.</p><p>The slope of the line is the rate: 2 dollars per kilometre.</p>'],
    ['meter', 'start', 1.2, 'Where it starts', 'Plus a starting fee', '<p>Add a $3 fee just for starting. The line keeps its slope but starts at 3: <b>fare = 2 × km + 3</b>.</p><p>The same shape as 204\'s machine 2x + 1, lifted by a different start.</p>'],
    ['meter', 'steady', 1.2, 'Steady means straight', 'Same step everywhere', '<p>Pick any spot on the line and go 1 km further: the fare goes up $2. Near the start, in the middle, at the end.</p><p>A steady rate draws a straight line, and only a steady rate does.</p>'],
    ['meter', 'neg', 1.2, 'Downhill', 'A slope below zero', '<p>A 40 L tank drains 4 L every minute. Its line goes down: water = 40 − 4 × minutes, empty at 10.</p><p>A falling line has a negative slope (node 105 has the numbers).</p>'],
    ['points', 'two', 1.4, 'From two points', 'Any two dots fix the line', '<p>Two points fix one straight line (301). From (2, 7) to (6, 15): run 4, rise 8, slope 2.</p><p>Slide back 2 steps from (2, 7) to find where it starts: 3. So y = 2x + 3.</p>'],
    ['points', 'try', 1.2, 'Try it', 'Is this ramp legal?', '<p>Before you scroll: a ramp rises 45 cm over 5.4 m. Legal?</p><p>Same units first: 5.4 m = 540 cm. 45 ÷ 540 = 1/12, exactly the limit.</p>', null, 'try'],
    ['points', 'bend', 1.3, 'Where the picture stops', 'Most things aren\'t steady', '<p>The tide from 009 is never steady: its steepness changes every minute. A straight line can only fit it for a moment.</p><p>"Steepness right at one spot" is where calculus begins: nodes 406 and 407.</p>'],
    ['points', 'names', 1.1, 'Now the real names', 'Linear functions and slope', '<p>Steepness is the <b>slope</b>, usually written m; the starting value is the <b>y-intercept</b>, b. Together: <b>y = mx + b</b>, a <b>linear function</b>.</p><p>Why m? Nobody knows. It\'s in print by 1844; the "monter, to climb" story has no evidence.</p>']
  ],
  sheets: [['ramp', '205A'], ['meter', '205B'], ['points', '205C']],
  prac: [
    ['A line passes through (1, 5) and (4, 11). Find its slope and its rule.', ['Run 4 − 1 = 3, rise 11 − 5 = 6.', 'Slope = 6 ÷ 3 = 2.', 'Back one step from (1, 5): start 5 − 2 = 3. Rule: <b>y = 2x + 3</b>.']],
    ['A cart costs $3.50 to start and $2.40 a kilometre. What does 10 km cost?', '<b>$27.50.</b> 3.50 + 2.40 × 10 = 3.50 + 24.'],
    ['A road climbs 120 m over 1.5 km. What is its grade?', '<b>8%.</b> Same units: 120 ÷ 1,500 = 0.08.']
  ],
  names: [['Rise ÷ run', 'Slope, m. Also the rate of change.'], ['Where the line starts', 'The y-intercept, b.'], ['y = mx + b', 'A linear function: its graph is a straight line.'], ['Slope as a percent', 'Grade.'], ['A falling line', 'Negative slope.'], ['Steepness at one spot on a curve', 'The derivative (node 407).']],
  sources: [
    ['US Access Board guide to ramps: 1:12 maximum running slope', 'https://www.access-board.gov/aba/guides/chapter-4-ramps-and-curb-ramps/'],
    ['Grade (slope): percent grade, 100% = 45°', 'https://en.wikipedia.org/wiki/Grade_(slope)'],
    ['Stump 1999, secondary mathematics teachers\' knowledge of slope', 'https://doi.org/10.1007/BF03217065'],
    ['MathWorld, slope (earliest m: O\'Brien 1844)', 'https://mathworld.wolfram.com/Slope.html'],
    ['Duke, why m for slope? Origin unknown; no evidence for "monter"', 'https://sites.math.duke.edu/education/webfeats/Slope/Slopederiv.html']
  ],
  outro: 'Next door: 402 A steady rate, and rate times time picks this up in calculus, and 801 Where, how fast puts it in motion.'
};
buildPage(PAGE);
