/* ---------- 801 Where, how fast, how fast that changes: scenes ---------- */
const S = {};
/* the ramp ball: starts at rest, a = 0.2 m/s² along a 3.2 m track; ticks every second */
const A = 0.2, LEN = 3.2;
const pos = t => .5 * A * t * t, vel = t => A * t;
const curve = (pts, X, Y, c, w = 2.4, d = '') => pts.length > 1 ? `<path d="M${pts.map(([a, b]) => f1(X(a)) + ' ' + f1(Y(b))).join('L')}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>` : '';
const samp = (f, a, b, nn = 60) => Array.from({length: nn + 1}, (_, i) => { const t = a + (b - a) * i / nn; return [t, f(t)]; });

S.ramp = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  const x0 = n ? 24 : 50, x1 = W - (n ? 20 : 40), y0 = H * .3, y1 = H * .72, along = d => [x0 + (x1 - x0) * d / LEN, y0 + (y1 - y0) * d / LEN];
  const tEnd = Math.sqrt(2 * LEN / A);
  if (step === 'hook' || step === 'odd') {
    const t = step === 'hook' ? lerp(0, tEnd, clamp(p / .8)) : tEnd, sec = Math.floor(t + 1e-6);
    const ticks = []; for (let k = 1; k <= Math.floor(tEnd); k++) if (k <= sec) ticks.push([pos(k) / LEN, `${k} s`, true]);
    s += MS.floor(8, W - 8, y1 + 8) + MS.track(x0, y0, x1, y1, {ticks, size: n ? 10 : 12});
    const [bx, by] = along(pos(t)), r = n ? 9 : 12, nx = (y1 - y0), ny = -(x1 - x0), L = Math.hypot(nx, ny);
    s += MS.ball(bx + nx / L * r, by + ny / L * r, r);
    if (step === 'hook') s += MS.stopwatch(W - (n ? 40 : 70), H * .14, n ? 22 : 28, t % 60, {label: `${t.toFixed(1)} s`, size: sz});
    if (step === 'odd') {
      let prev = 0; for (let k = 1; k <= 5; k++) { const a = along(prev), b = along(pos(k)); s += MS.bracket(a[0], b[0], Math.min(a[1], b[1]) - 30 - (k % 2) * 16, `${2 * k - 1}`, {size: sz}); prev = pos(k); }
      s += txt(W - (n ? 12 : 30), H * .1, 'gaps 1, 3, 5, 7, 9', {anchor: 'end', size: n ? 15 : 19, fill: 'var(--amt)'}) + txt(W - (n ? 12 : 30), H * .1 + (n ? 22 : 28), 'totals 1, 4, 9, 16, 25', {anchor: 'end', size: n ? 13 : 16, fill: 'var(--ink)'});
    }
    const dcm = pos(sec) * 100;
    read = step === 'hook' ? cell('Time', t.toFixed(1) + ' s') + cell('Rolled', (pos(t) * 100).toFixed(0) + ' cm', true) + cell('Marks', sec) + cell('Each second', 'farther')
      : cell('1st second', '10 cm') + cell('2nd second', '30 cm') + cell('3rd second', '50 cm') + cell('Gaps', '1 : 3 : 5 : 7', true);
    label = step === 'hook' ? `A ball rolls down a long shop ramp; after ${t.toFixed(1)} seconds it has gone ${(pos(t) * 100).toFixed(0)} centimetres.` : 'Marks made every second down the ramp are spaced in the ratio 1, 3, 5, 7, 9.';
  } else if (step === 'guess' || step === 'top') {
    const rev = step === 'top', v0 = .8, tt = rev ? lerp(0, 6.5, clamp(p / .75)) : 0, d = v0 * tt - .5 * A * tt * tt, v = v0 - A * tt;
    s += MS.floor(8, W - 8, y1 + 8) + MS.track(x0, y0, x1, y1, {});
    const [bx, by] = along(LEN - d), r = n ? 9 : 12, nx = (y1 - y0), ny = -(x1 - x0), L = Math.hypot(nx, ny), cx = bx + nx / L * r, cy = by + ny / L * r;
    s += MS.ball(cx, cy, r);
    const ux = (x1 - x0) / Math.hypot(x1 - x0, y1 - y0), uy = (y1 - y0) / Math.hypot(x1 - x0, y1 - y0), vs = n ? 120 : 180, as = n ? 50 : 70;
    if (Math.abs(v) > .02) s += MS.force(cx, cy - 24, -ux * v * vs, -uy * v * vs, 'var(--rate)', 'speed', {size: sz, w: 3});
    if (rev) s += MS.force(cx, cy + 26, ux * as, uy * as, 'var(--amt)', 'acceleration', {size: sz, w: 3});
    if (rev && tt >= 4) { const [qx, qy] = along(LEN - 1.6), gx2 = qx + nx / L * r, gy2 = qy + ny / L * r; s += `<circle cx="${f1(gx2)}" cy="${f1(gy2)}" r="${f1(r)}" fill="none" stroke="var(--quiet)" stroke-width="1.4" stroke-dasharray="3 3"/>` + MS.force(gx2, gy2 + 22, ux * as * .8, uy * as * .8, 'var(--amt)', '', {w: 2.4}) + txt(gx2, gy2 - r - 10, 'top: v = 0, still accelerating', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--amt)'}); }
    s += txt(W / 2, H * .12, rev ? (Math.abs(v) < .03 ? 'stopped for an instant, still speeding up downhill' : v > 0 ? 'climbing, slowing down' : 'rolling back, speeding up') : 'A ball is rolled up the ramp…', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
    read = rev ? cell('Time', tt.toFixed(1) + ' s') + cell('Velocity', (v >= 0 ? 'up ' : 'down ') + Math.abs(v * 100).toFixed(0) + ' cm/s') + cell('Acceleration', '20 cm/s² down', true) + cell('At the top', 'v = 0, a ≠ 0')
      : cell('Rolled up at', '80 cm/s') + cell('Slows by', '20 cm/s each s') + cell('At the top', 'stops') + cell('Acceleration there?', '?', true);
    label = rev ? `A ball rolled up the ramp, ${tt.toFixed(1)} seconds in: velocity ${(v * 100).toFixed(0)} centimetres per second, acceleration always 20 down the slope.` : 'A ball is about to be rolled up the ramp; it will slow, stop at the top and roll back.';
  }
  return {svg: s, read, label};
};

S.graphs = (W, H, step, p) => {
  const n = W < 520, sz = n ? 11 : 13; let s = '', read = '', label = '';
  const gx = n ? 36 : 60, gw = W - gx - (n ? 14 : 30), gh = (H - (n ? 50 : 60)) / 3 - 12, tEnd = step === 'turn' ? 8 : 5;
  const pan = (i, o) => { const y = 14 + i * (gh + 16); const G = MS.graph(gx, y, gw, gh, Object.assign({x0: 0, x1: tEnd}, o)); return G; };
  if (step === 'position' || step === 'velocity' || step === 'accel' || step === 'chain') {
    const show = {position: 1, velocity: 2, accel: 3, chain: 3}[step], tt = lerp(0, tEnd, clamp(p / .75));
    const P = pan(0, {y0: 0, y1: 2.6, label: 'where: distance down the ramp (m)', col: 'var(--ink)'}), V = pan(1, {y0: 0, y1: 1.1, label: 'how fast: velocity (m/s)', col: 'var(--rate)'}), Ac = pan(2, {y0: 0, y1: .3, label: 'how fast that changes: acceleration (m/s²)', col: 'var(--amt)'});
    s += P.g + curve(samp(pos, 0, tt), P.X, P.Y, 'var(--ink)') + dot(P.X(tt), P.Y(pos(tt)), 'var(--ink)', 4);
    for (let k = 0; k <= tEnd; k += 1) s += txt(P.X(k), P.Y(0) + 13, k + ' s', {anchor: 'middle', size: n ? 9 : 11, fill: 'var(--quiet)'});
    if (show >= 2) {
      s += V.g + curve(samp(vel, 0, tt), V.X, V.Y, 'var(--rate)') + dot(V.X(tt), V.Y(vel(tt)), 'var(--rate)', 4);
      const t1 = Math.max(.5, tt), m = vel(t1);
      s += seg(P.X(t1 - 1.2), P.Y(pos(t1) - m * 1.2), P.X(Math.min(tEnd, t1 + 1.2)), P.Y(pos(t1) + m * (Math.min(tEnd, t1 + 1.2) - t1)), 'var(--rate)', 1.6, '5 4');
    }
    if (show >= 3) s += Ac.g + seg(Ac.X(0), Ac.Y(A), Ac.X(tt), Ac.Y(A), 'var(--amt)', 2.4) + dot(Ac.X(tt), Ac.Y(A), 'var(--amt)', 4);
    if (step === 'chain' && p > .4) { s += `<path d="M${f1(V.X(0))} ${f1(V.Y(0))}L${f1(V.X(tt))} ${f1(V.Y(vel(tt)))}L${f1(V.X(tt))} ${f1(V.Y(0))}Z" fill="var(--rate)" fill-opacity=".22"/>` + txt(V.X(tt * .66), V.Y(vel(tt) * .25), `area ${pos(tt).toFixed(2)} m`, {anchor: 'middle', size: sz, fill: 'var(--ink)'}); }
    read = cell('Time', tt.toFixed(1) + ' s') + cell('Where', pos(tt).toFixed(2) + ' m', show === 1) + cell('How fast', vel(tt).toFixed(2) + ' m/s', show === 2) + cell('Change in speed', show >= 3 ? '0.2 m/s each s' : '…', show >= 3);
    label = `Graphs of the ramp ball after ${tt.toFixed(1)} seconds: ${pos(tt).toFixed(2)} metres down, moving at ${vel(tt).toFixed(2)} metres per second, speeding up by 0.2 each second.`;
  } else if (step === 'turn') {
    const v0 = .8, tt = lerp(0, 8, clamp(p / .75)), d = t => v0 * t - .5 * A * t * t, v = t => v0 - A * t;
    const P = pan(0, {y0: 0, y1: 1.8, label: 'distance up the ramp (m)'}), V = pan(1, {y0: -.9, y1: .9, label: 'velocity (m/s, + is uphill)', col: 'var(--rate)'}), Ac = pan(2, {y0: -.3, y1: .3, label: 'acceleration (m/s²)', col: 'var(--amt)'});
    s += P.g + V.g + Ac.g + curve(samp(d, 0, tt), P.X, P.Y, 'var(--ink)') + curve(samp(v, 0, tt), V.X, V.Y, 'var(--rate)') + seg(Ac.X(0), Ac.Y(-A), Ac.X(tt), Ac.Y(-A), 'var(--amt)', 2.4);
    if (tt > 4) s += seg(V.X(4), V.Y(-.9), V.X(4), V.Y(.9), 'var(--quiet)', 1, '3 3') + txt(V.X(4) + 4, V.Y(.7), 'top: v = 0', {size: sz, fill: 'var(--quiet)'}) + seg(Ac.X(4), Ac.Y(-.3), Ac.X(4), Ac.Y(.3), 'var(--quiet)', 1, '3 3') + txt(Ac.X(4) + 4, Ac.Y(.2), 'a = −0.2, same as ever', {size: sz, fill: 'var(--amt)'});
    read = cell('Time', tt.toFixed(1) + ' s') + cell('Velocity', v(tt).toFixed(2) + ' m/s', true) + cell('Acceleration', '−0.2 m/s²') + cell('Velocity line', 'never bends');
    label = 'Graphs for the ball rolled up the ramp: its velocity line falls steadily through zero at the top, and the acceleration stays at minus 0.2 the whole time.';
  }
  return {svg: s, read, label};
};

S.trolley = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'try') {
    const rail = H * .3, x0 = n ? 20 : 40, x1 = W - (n ? 20 : 40), tt = lerp(0, 3, clamp((p - .05) / .6)), a = .5, d = .5 * a * tt * tt, X = v => x0 + (x1 - x0) * v / 3;
    s += seg(x0 - 10, rail, x1 + 10, rail, 'var(--ink)', 4) + MS.trolley(X(d) - 30, rail + 30, 60, {label: '', h: 14});
    s += seg(X(d), rail + 30, X(d), rail + 80, 'var(--ink)', 1.4) + MS.crate(X(d) - 20, rail + 112, 40, 32);
    const G = MS.graph(x0, H * .62, x1 - x0, H * .3, {x0: 0, x1: 3, y0: 0, y1: 1.6, label: 'speed (m/s)', col: 'var(--rate)'});
    s += G.g + seg(G.X(0), G.Y(0), G.X(tt), G.Y(a * tt), 'var(--rate)', 2.4) + `<path d="M${f1(G.X(0))} ${f1(G.Y(0))}L${f1(G.X(tt))} ${f1(G.Y(a * tt))}L${f1(G.X(tt))} ${f1(G.Y(0))}Z" fill="var(--rate)" fill-opacity=".2"/>`;
    read = cell('Speed after 3 s', '1.5 m/s') + cell('Acceleration', '1.5 ÷ 3 = 0.5', true) + cell('Distance', d.toFixed(2) + ' m') + cell('Area', '½ × 3 × 1.5');
    label = `The crane trolley speeds up from rest to 1.5 metres per second in 3 seconds; after ${tt.toFixed(1)} seconds it has moved ${d.toFixed(2)} metres.`;
  } else if (step === 'galileo') {
    const k = clamp(p / .7), cx = W * .5, cy = H * .3, Lp = H * .32, sw = Math.sin(k * Math.PI * 6) * .35;
    s += seg(cx - 60, cy - 10, cx + 60, cy - 10, 'var(--ink)', 2) + seg(cx, cy - 10, cx + Math.sin(sw) * Lp, cy - 10 + Math.cos(sw) * Lp, 'var(--ink)', 1.4) + dot(cx + Math.sin(sw) * Lp, cy - 10 + Math.cos(sw) * Lp, 'var(--yel)', 9);
    const x0 = n ? 20 : 50, x1 = W - (n ? 20 : 50), y0 = H * .7, y1 = H * .88;
    const ticks = [1, 4, 9, 16].map((v, i) => [v / 16, null, k > (i + 1) / 5]);
    s += MS.track(x0, y0, x1, y1, {ticks}) + txt(W / 2, H * .96, 'bells at 1, 4, 9, 16 ring in equal beats', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--quiet)'});
    read = cell('Who', 'Galileo') + cell('Book', '1638') + cell('Distances', '∝ time²', true) + cell('Timer', 'beats, pendulum');
    label = 'A pendulum swings beside a gentle ramp with marks at 1, 4, 9 and 16 units, so the ball passes them in equal beats.';
  } else if (step === 'drag') {
    const G = MS.graph(n ? 36 : 60, H * .12, W - (n ? 50 : 90), H * .74, {x0: 0, x1: 4, y0: 0, y1: 40, label: 'falling speed (m/s)', col: 'var(--rate)'}), tt = lerp(0, 4, clamp(p / .75)), vt = 9;
    s += G.g + curve(samp(t => 9.8 * t, 0, tt), G.X, G.Y, 'var(--quiet)', 1.6, '6 4') + curve(samp(t => vt * Math.tanh(9.8 * t / vt), 0, tt), G.X, G.Y, 'var(--rate)');
    s += seg(G.X(0), G.Y(vt), G.X(4), G.Y(vt), 'var(--amt)', 1, '3 3') + txt(G.X(4) - 4, G.Y(vt) - 6, 'top speed with air drag', {anchor: 'end', size: sz, fill: 'var(--amt)'});
    if (tt > 2.5) s += txt(G.X(3.9), G.Y(36), 'no air: keeps speeding up', {anchor: 'end', size: sz, fill: 'var(--quiet)'});
    read = cell('No air', (9.8 * tt).toFixed(1) + ' m/s') + cell('With drag', (vt * Math.tanh(9.8 * tt / vt)).toFixed(1) + ' m/s', true) + cell('Acceleration', 'shrinks to 0') + cell('Shown', 'an illustration');
    label = 'Falling speed without air keeps rising in a straight line; with air drag it bends over and levels off.';
  } else if (step === 'names') {
    const cx = W / 2, fs = n ? 18 : 24, rows = [['x(t)', 'position: where', 'var(--ink)'], ['v = Δx ÷ Δt', 'velocity: how fast, and which way', 'var(--rate)'], ['a = Δv ÷ Δt', 'acceleration: how fast v changes', 'var(--amt)']];
    rows.forEach(([f, t, c], i) => { const y = H * .25 + i * H * .22; s += txt(cx - (n ? 10 : 30), y, f, {anchor: 'end', size: fs, fill: c}) + txt(cx + (n ? 0 : 10), y, t, {size: n ? 11 : 15, fill: 'var(--quiet)'}); });
    s += txt(cx, H * .9, 'each is the slope (407) of the one above', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--fam)'});
    read = cell('Where', 'position, m') + cell('How fast', 'velocity, m/s') + cell('Change of speed', 'acceleration, m/s²', true) + cell('Study of it', 'kinematics');
    label = 'Position, velocity and acceleration, each the slope of the one before.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '801', title: 'Where, how fast, how fast that changes', real: 'Kinematics',
  intro: 'Three questions describe any motion along a track: where is it, how fast is it going, and how fast is that speed changing? Each answer is the slope of the one before. Calculus built exactly this chain.',
  remember: ['407', 'The steepness of a curve at one spot is called its…', [['area', 0], ['derivative', 1], ['average', 0]], 'The derivative: zoom in until the curve looks straight, then read its slope. Here, slopes of motion graphs are speeds.'],
  cards: [
    ['ramp', 'hook', 1.5, 'The scene', 'A ball down a long ramp', '<p>In the machine shop a steel ball is let go at the top of a long, gentle ramp. Every second, a chalk mark shows where it has reached.</p><p>The marks don\'t come evenly: each second covers more ground than the last.</p>'],
    ['ramp', 'odd', 1.3, 'A pattern in the marks', '1, 3, 5, 7', '<p>The gaps between marks go 10, 30, 50, 70 cm: in the ratio 1 : 3 : 5 : 7. Add them up and the totals are 1, 4, 9, 16: the squares from 107.</p><p>Distance grows with the square of the time.</p>'],
    ['graphs', 'position', 1.3, 'Question 1', 'Where is it?', '<p>Plot distance down the ramp against time: a curve that bends upward. Its height at any moment says where the ball is.</p>'],
    ['graphs', 'velocity', 1.4, 'Question 2', 'How fast is it going?', '<p>Speed is the slope of the where-graph (205, 407). The slope keeps rising, so the speed graph is a rising line: 0.2 m/s faster each second.</p><p>With a direction attached, speed is called <b>velocity</b>.</p>'],
    ['graphs', 'accel', 1.3, 'Question 3', 'How fast does the speed change?', '<p>The slope of the speed graph is the <b>acceleration</b>. Here it\'s steady: 0.2 m/s more speed every second, written 0.2 m/s².</p><p>Each graph is the slope of the one above it.</p>'],
    ['ramp', 'guess', 1, 'Your guess first', 'At the very top', '<p>Now roll the ball <i>up</i> the ramp. It slows, stops for an instant at the top, and rolls back. At that instant, what is its acceleration?</p>', {id: 'top', correct: 'down', opts: [['zero', 'Zero: it\'s stopped'], ['down', 'Pointing down the slope'], ['up', 'Pointing up the slope']], ok: 'Yes. Its speed is zero for an instant, but it\'s changing: from uphill to downhill. The acceleration points down the slope the whole trip.', no: 'Not quite. It points down the slope. Speed is zero for an instant, but it\'s still changing, from uphill to downhill.'}],
    ['ramp', 'top', 1.5, 'Stopped isn\'t steady', 'Zero speed, still accelerating', '<p>Going up, the ball loses 20 cm/s every second. At the top its velocity passes through zero and keeps changing the same way, now gaining 20 cm/s downhill.</p><p>In a classic University of Washington study, many physics students said the acceleration is zero there. Zero speed isn\'t zero change.</p>'],
    ['graphs', 'turn', 1.4, 'The graphs say so', 'A line that crosses zero', '<p>The velocity graph is one straight line falling through zero at the top. Its slope never changes, so the acceleration graph is flat at −0.2 the whole time.</p>'],
    ['graphs', 'chain', 1.3, 'Back the other way', 'Area under speed is distance', '<p>Run the chain backward (410): the area under the speed graph is the distance covered. After 4 s, that triangle is ½ × 4 × 0.8 = 1.6 m, matching the where-graph.</p>'],
    ['trolley', 'try', 1.3, 'Try it', 'The crane trolley', '<p>Before you scroll: the overhead crane trolley starts from rest and reaches 1.5 m/s in 3 s. What\'s its acceleration, and how far does it go?</p><p>1.5 ÷ 3 = 0.5 m/s². Distance is the area under the speed line: ½ × 3 × 1.5 = 2.25 m.</p>', null, 'try'],
    ['trolley', 'galileo', 1.3, 'A little history', 'Galileo slows the fall', '<p>Falling is too fast to time by eye, so Galileo rolled balls down gentle ramps. In his 1638 book he showed that distances grow as the square of the time, with gaps in the odd numbers 1, 3, 5, 7.</p><p>Later accounts describe timing with pulse beats, water clocks or a pendulum.</p>'],
    ['trolley', 'drag', 1.2, 'Where the picture stops', 'Air gets in the way', '<p>Steady acceleration is an ideal. A falling object pushes through air, and the faster it goes the harder the air pushes back.</p><p>Its speed bends over and levels off at a top speed. Steady-rate rules work only while drag is small.</p>'],
    ['trolley', 'names', 1.1, 'Now the real names', 'Kinematics', '<p>Where it is: <b>position</b>. How fast, with a direction: <b>velocity</b> (speed is its size). How fast velocity changes: <b>acceleration</b>, in m/s². Describing motion this way is <b>kinematics</b>.</p><p class="formula">v = dx/dt · a = dv/dt</p>']
  ],
  sheets: [['ramp', '801A'], ['graphs', '801B'], ['trolley', '801C']],
  prac: [
    ['A cart starts from rest and accelerates at 2 m/s² for 5 s. How fast is it going, and how far has it gone?', ['Speed gained: 2 × 5 = 10 m/s.', 'The speed graph is a triangle with base 5 s and height 10 m/s.', 'Distance = area = ½ × 5 × 10 = <b>25 m; final speed 10 m/s</b>.']],
    ['A ball rolled up a ramp at 1.2 m/s slows by 0.3 m/s every second. When does it stop?', '<b>After 4 s.</b> 1.2 ÷ 0.3 = 4. Its acceleration is still −0.3 m/s² at that moment.'],
    ['Marks every second down a ramp are 5 cm, then 15 cm, then 25 cm apart. How far will the ball have gone after 6 s?', '<b>180 cm.</b> Gaps go 5, 15, 25, 35, 45, 55 (odd numbers × 5): total 5 × 36 = 180, the square rule.']
  ],
  names: [['Where it is', 'Position, x (metres).'], ['How fast, with a direction', 'Velocity, v (m/s); its size is speed.'], ['How fast velocity changes', 'Acceleration, a (m/s²).'], ['Speed as a slope', 'v = dx/dt, the derivative of position.'], ['Distance as an area', 'The integral of velocity.'], ['Describing motion', 'Kinematics.']],
  sources: [
    ['Trowbridge & McDermott 1981, student understanding of acceleration in one dimension', 'https://doi.org/10.1119/1.12525'],
    ['Trowbridge & McDermott 1980, student understanding of velocity in one dimension', 'https://doi.org/10.1119/1.12298'],
    ['Two New Sciences (1638): distance proportional to the square of the time', 'https://en.wikipedia.org/wiki/Two_New_Sciences'],
    ['Museo Galileo, the inclined plane', 'https://catalogue.museogalileo.it/multimedia/InclinedPlaneBis.html'],
    ['Terminal velocity', 'https://en.wikipedia.org/wiki/Terminal_velocity']
  ],
  outro: 'Next door: 802 Pushes and pulls explains what causes acceleration, and 806 Back and forth follows motion that keeps reversing.'
};
buildPage(PAGE);
