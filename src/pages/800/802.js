/* ---------- 802 Pushes and pulls: scenes ---------- */
const S = {};
const G9 = 9.8;
const curve = (pts, X, Y, c, w = 2.4, d = '') => pts.length > 1 ? `<path d="M${pts.map(([a, b]) => f1(X(a)) + ' ' + f1(Y(b))).join('L')}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>` : '';

S.floor = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'hook') {
    const y1 = H * .45, y2 = H * .85, x0 = n ? 40 : 80, X = d => x0 + d * (W - x0 - (n ? 20 : 40)) / 12, k = clamp(p / .75);
    const v0 = 3, a1 = 3, a2 = .15, t = k * 6, t1 = Math.min(t, v0 / a1), d1 = v0 * t1 - .5 * a1 * t1 * t1, d2 = v0 * t - .5 * a2 * t * t;
    s += MS.floor(8, W - 8, y1) + MS.floor(8, W - 8, y2);
    s += MS.crate(X(d1) - 22, y1, 44, 40, {}) + MS.trolley(X(Math.min(12, d2)) - 26, y2, 52, {h: 8, spin: d2 * 2}) + MS.crate(X(Math.min(12, d2)) - 20, y2 - 18, 40, 36, {});
    s += txt(n ? 10 : 20, y1 - 52, 'on the bare floor', {size: sz, fill: 'var(--quiet)'}) + txt(n ? 10 : 20, y2 - 64, 'on a dolly', {size: sz, fill: 'var(--quiet)'});
    if (k < .12) s += MS.machinist(x0 - 26, y1, n ? 40 : 56, {lean: .6, hands: [x0 - 22, y1 - 20]}) + MS.machinist(x0 - 26, y2, n ? 40 : 56, {lean: .6, hands: [x0 - 22, y2 - 34]});
    s += txt(W / 2, H * .12, 'the same shove, 3 m/s', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    read = cell('Shove', 'same') + cell('Floor crate slid', d1.toFixed(1) + ' m') + cell('Dolly crate rolled', Math.min(12, d2).toFixed(1) + ' m', true) + cell('Still going?', d2 < 12 && v0 - a2 * t > 0 ? 'yes' : 'yes, off the sheet');
    label = `The same shove slides a crate ${d1.toFixed(1)} metres on the bare floor, while one on a dolly rolls ${Math.min(12, d2).toFixed(1)} metres and keeps going.`;
  } else if (step === 'balance') {
    const y = H * .7, cx = W / 2, k = clamp(p / .7);
    s += MS.floor(8, W - 8, y) + MS.crate(cx - 30, y, 60, 50, {label: 'crate'});
    s += MS.machinist(cx - (n ? 120 : 170), y, n ? 46 : 60, {lean: -.4, hands: [cx - 30 - 8, y - 26]}) + MS.machinist(cx + (n ? 120 : 170), y, n ? 46 : 60, {lean: .4, hands: [cx + 30 + 8, y - 26]});
    s += MS.force(cx - 30, y - 70, -(n ? 70 : 100) * clamp(k * 2), 0, 'var(--rate)', '300 N', {size: sz}) + MS.force(cx + 30, y - 70, (n ? 70 : 100) * clamp(k * 2), 0, 'var(--amt)', '300 N', {size: sz});
    if (k > .6) s += txt(cx, H * .14, 'equal and opposite: they cancel, the crate stays put', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
    read = cell('Left pull', '300 N') + cell('Right pull', '300 N') + cell('Net force', '0', true) + cell('Crate', 'stays put');
    label = 'Two machinists pull a crate in opposite directions with 300 newtons each; the forces cancel and it does not move.';
  } else if (step === 'guess' || step === 'steady') {
    const y = H * .7, rev = step === 'steady', k = rev ? clamp(p / .75) : 0, x = lerp(W * (n ? .3 : .25), W * (n ? .42 : .55), k);
    s += MS.floor(8, W - 8, y) + MS.crate(x - 30, y, 60, 50, {}) + MS.machinist(x - 30 - (n ? 26 : 34), y, n ? 46 : 60, {lean: .7, hands: [x - 32, y - 26]});
    s += MS.force(x + 30, y - 25, n ? 50 : 100, 0, 'var(--amt)', 'push 200 N', {size: sz, anchor: n ? 'middle' : 'start', lx: n ? -30 : 0, ly: n ? -22 : 0});
    s += txt(W / 2, H * .14, 'sliding at a steady 0.5 m/s', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    if (rev) {
      s += MS.force(x - 30, y - 6, -(n ? 50 : 100), 0, 'var(--rate)', 'friction 200 N', {size: sz, ly: 18, anchor: n ? 'middle' : 'end', lx: n ? 34 : 0});
      const gv = G['802-steady']; if (gv === 'less' && k > .6) s += txt(W / 2, H * .94, 'If friction were less, the push would win and the crate would speed up.', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'});
      read = cell('Push', '200 N') + cell('Friction', '200 N', true) + cell('Net force', '0') + cell('So speed', 'stays the same');
      label = 'A crate pushed at a steady speed: the 200 newton push and the 200 newton friction are equal and opposite.';
    } else {
      read = cell('Push', '200 N') + cell('Speed', 'steady') + cell('Friction', '?', true) + cell('Speeding up?', 'no');
      label = 'A machinist pushes a crate with 200 newtons and it slides at a steady speed; the friction force is unknown.';
    }
  }
  return {svg: s, read, label};
};

S.cart = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'fma') {
    const y1 = H * .4, y2 = H * .8, x0 = n ? 14 : 30, X = d => x0 + d * (W - x0 - (n ? 150 : 220)) / 5, t = clamp(p / .75) * 2.2;
    const d1 = .5 * 2 * t * t, d2 = .5 * 1 * t * t;
    s += MS.floor(8, W - 8, y1) + MS.floor(8, W - 8, y2);
    s += MS.trolley(X(d1), y1, 60, {label: '10 kg', h: 24, spin: d1}) + MS.springScale(X(d1) + 60, y1 - 26, X(d1) + 60 + (n ? 56 : 84), '20 N', {size: n ? 10 : 12}) + MS.force(X(d1) + 6, y1 - 62, (n ? 40 : 60), 0, 'var(--rate)', 'a = 2 m/s²', {size: sz, w: 3});
    s += MS.trolley(X(d2), y2, 80, {label: '20 kg', h: 30, spin: d2}) + MS.springScale(X(d2) + 80, y2 - 30, X(d2) + 80 + (n ? 56 : 84), '20 N', {size: n ? 10 : 12}) + MS.force(X(d2) + 6, y2 - 72, (n ? 20 : 30), 0, 'var(--rate)', 'a = 1 m/s²', {size: sz, w: 3});
    read = cell('Same pull', '20 N') + cell('10 kg cart', '2 m/s²', true) + cell('20 kg cart', '1 m/s²') + cell('Rule', 'a = F ÷ m');
    label = `A 20 newton pull speeds a 10 kilogram cart up at 2 metres per second squared and a 20 kilogram cart at 1; after ${t.toFixed(1)} seconds they have moved ${d1.toFixed(1)} and ${d2.toFixed(1)} metres.`;
  } else if (step === 'third') {
    const y = H * .75, cx = W / 2, k = clamp((p - .1) / .65), t = k * 2, dA = .5 * 6 * Math.min(t, .2) ** 2 + (t > .2 ? 1.2 * (t - .2) : 0), dB = dA / 2, sc = (W * (n ? .22 : .35)) / 3;
    s += MS.floor(8, W - 8, y);
    const xa = cx - 6 - dA * sc, xb = cx + 6 + dB * sc;
    s += MS.trolley(xa - 60, y, 60, {label: '30 kg', h: 24, spin: -dA}) + MS.trolley(xb, y, 80, {label: '60 kg', h: 30, spin: dB});
    if (k < .1) { let d = `M${f1(xa)} ${f1(y - 30)}`; for (let i = 1; i < 8; i++) d += `L${f1(xa + (xb - xa) * i / 8)} ${f1(y - 30 + (i % 2 ? -6 : 6))}`; s += `<path d="${d}L${f1(xb)} ${f1(y - 30)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`; }
    s += MS.force(xa - 4, y - 60, -(n ? 50 : 70), 0, 'var(--rate)', 'push', {size: sz}) + MS.force(xb + 4, y - 60, (n ? 50 : 70), 0, 'var(--amt)', 'equal push', {size: sz});
    s += txt(cx, H * .14, 'a spring between them lets go', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    read = cell('Pushes', 'equal, opposite', true) + cell('30 kg cart', '1.2 m/s') + cell('60 kg cart', '0.6 m/s') + cell('Heavier one', 'moves slower');
    label = 'A released spring pushes two carts apart with equal and opposite forces; the 30 kilogram cart rolls off twice as fast as the 60 kilogram one.';
  } else if (step === 'tube') {
    const cx = W * .38, cy = H * .55, R = Math.min(W * .22, H * .3), k = clamp(p / .7);
    s += `<path d="M${f1(cx - R)} ${f1(cy)}A${f1(R)} ${f1(R)} 0 1 1 ${f1(cx)} ${f1(cy + R)}" fill="none" stroke="var(--ink)" stroke-width="12" stroke-opacity=".25"/><path d="M${f1(cx - R)} ${f1(cy)}A${f1(R)} ${f1(R)} 0 1 1 ${f1(cx)} ${f1(cy + R)}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`;
    s += txt(cx, cy, 'top view: a curved tube', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    const L = W * .5;
    s += `<path d="M${f1(cx)} ${f1(cy + R)}Q${f1(cx + L * .5)} ${f1(cy + R)} ${f1(cx + L * .7)} ${f1(cy + R - L * .35)}" fill="none" stroke="var(--no)" stroke-width="2" stroke-dasharray="6 5" opacity="${(.4 + .6 * clamp(k * 2)).toFixed(2)}"/>` + txt(cx + L * .7, cy + R - L * .35 - 8, 'keeps curving? no', {anchor: 'middle', size: sz, fill: 'var(--no)'});
    const bx = cx + L * .8 * clamp((k - .3) / .6);
    s += seg(cx, cy + R, cx + L * .8, cy + R, 'var(--ok)', 2.4) + MS.ball(k > .3 ? bx : cx, cy + R, n ? 7 : 9) + txt(cx + L * .8, cy + R + 22, 'straight on', {anchor: 'end', size: sz, fill: 'var(--ok)'});
    read = cell('In the tube', 'pushed round') + cell('Out of the tube', 'no push') + cell('Path', 'straight', true) + cell('Many people draw', 'a curve');
    label = 'A ball shot through a curved tube leaves in a straight line, not a curve.';
  }
  return {svg: s, read, label};
};

S.hoist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'weight' || step === 'try') {
    const px = W * .32, py = H * .14, r = n ? 14 : 18, m = 50, wgt = m * G9, pull = step === 'try' ? 600 : wgt, a = (pull - wgt) / m, t = clamp((p - .1) / .6) * (step === 'try' ? 1.2 : 1.6), rise = .5 * a * t * t, sc = (H * .4) / 3, ly = H * .7 - rise * sc;
    s += seg(px - 60, py - r - 16, px + 60, py - r - 16, 'var(--ink)', 3) + MS.pulley(px, py, r);
    s += seg(px - r, py, px - r, ly - 40, 'var(--ink)', 1.6) + seg(px + r, py, px + r, H * .62, 'var(--ink)', 1.6) + MS.hook(px - r, ly - 40) + MS.crate(px - r - 26, ly + 10, 52, 46, {label: '50 kg', size: n ? 11 : 13});
    s += MS.machinist(px + r + (n ? 26 : 44), H * .85, n ? 52 : 70, {lean: -.2, hands: [px + r, H * .62]}) + MS.floor(8, W - 8, H * .85);
    const fs = n ? .1 : .14;
    s += MS.force(px - r - 36, ly - 30, 0, -pull * fs, 'var(--rate)', `rope ${Math.round(pull)} N`, {size: sz, anchor: 'end', lx: -6}) + MS.force(px - r - 12, ly + 14, 0, wgt * fs, 'var(--amt)', `weight ${Math.round(wgt)} N`, {size: sz, anchor: 'end', lx: -8});
    const tx = W - (n ? 10 : 30);
    s += txt(tx, H * .3, step === 'try' ? `net: ${Math.round(pull)} − ${Math.round(wgt)} = ${Math.round(pull - wgt)} N up` : 'net: 0', {anchor: 'end', size: n ? 12 : 17, fill: 'var(--ink)'}) + txt(tx, H * .3 + (n ? 22 : 30), step === 'try' ? `a = ${Math.round(pull - wgt)} ÷ 50 = ${a.toFixed(1)} m/s²` : 'steady speed (or still)', {anchor: 'end', size: n ? 12 : 17, fill: 'var(--amt)'});
    read = step === 'try' ? cell('Weight', '50 × 9.8 = 490 N') + cell('Rope', '600 N') + cell('Net', '110 N up') + cell('Acceleration', a.toFixed(1) + ' m/s²', true)
      : cell('Mass', '50 kg') + cell('Weight', '490 N', true) + cell('Rope (steady)', '490 N') + cell('Each kg', '9.8 N');
    label = step === 'try' ? 'A hoist rope pulls 600 newtons up on a 50 kilogram crate weighing 490 newtons: 110 newtons net, an acceleration of 2.2 metres per second squared.' : 'A 50 kilogram crate on a hoist weighs 490 newtons; the rope must pull 490 newtons to hold it or lift it steadily.';
  } else if (step === 'history') {
    const k = clamp(p / .7), rows = [['~350 BCE', 'Aristotle: things stop unless something keeps pushing'], ['1300s', 'impetus: a push "used up" as things move'], ['1638', 'Galileo: on a smooth level surface, motion would continue'], ['1687', 'Newton, Principia: three laws of motion']];
    rows.forEach(([y, t], i) => { if (k < i / 4 + .05) return; const yy = H * .18 + i * H * .2; s += txt(n ? 10 : 30, yy, y, {size: n ? 13 : 18, fill: 'var(--amt)'}) + txt(n ? 74 : 130, yy, n ? t.split(':')[0] : t, {size: n ? 11 : 14, fill: 'var(--ink)'}); if (n && t.includes(':')) s += txt(74, yy + 16, t.split(':')[1].trim(), {size: 10, fill: 'var(--quiet)'}); });
    read = cell('Aristotle', 'keep pushing') + cell('Impetus', 'push runs out') + cell('Newton', 'keeps going', true) + cell('Impetus today', 'in college');
    label = 'A timeline from Aristotle and impetus to Galileo and Newton\'s Principia of 1687.';
  } else if (step === 'limits') {
    const G2 = MS.graph(n ? 36 : 60, H * .14, W - (n ? 50 : 90), H * .66, {x0: 0, x1: 1, y0: 0, y1: 1.6, label: 'speed gained per push, as a fraction of light speed', col: 'var(--rate)'}), k = clamp(p / .75);
    s += G2.g + curve(Array.from({length: 41}, (_, i) => [i / 40 * k, Math.min(1.6, i / 40 * k * 1.5)]), G2.X, G2.Y, 'var(--quiet)', 1.6, '6 4') + curve(Array.from({length: 41}, (_, i) => { const w = i / 40 * k * 1.5; return [i / 40 * k, Math.tanh(w)]; }), G2.X, G2.Y, 'var(--rate)');
    s += seg(G2.X(0), G2.Y(1), G2.X(1), G2.Y(1), 'var(--amt)', 1.2, '4 3') + txt(G2.X(1) - 4, G2.Y(1) - 6, 'light speed', {anchor: 'end', size: sz, fill: 'var(--amt)'});
    if (k > .6) s += txt(G2.X(.98), G2.Y(1.5), 'Newton: no limit', {anchor: 'end', size: sz, fill: 'var(--quiet)'}) + txt(G2.X(.98), G2.Y(.82), 'what really happens', {anchor: 'end', size: sz, fill: 'var(--rate)'});
    read = cell('Everyday speeds', 'Newton works') + cell('Near light speed', '901', true) + cell('Atoms', '904–905') + cell('Shape', 'an illustration');
    label = 'Pushing ever harder: Newton\'s laws predict speed rising without limit, but real speeds bend toward the speed of light.';
  } else if (step === 'names') {
    const cx = W * .42, y = H * .62;
    s += MS.floor(8, W - 8, y) + MS.crate(cx - 30, y, 60, 50, {label: 'm'});
    s += MS.force(cx + 30, y - 25, n ? 60 : 90, 0, 'var(--amt)', 'push', {size: sz}) + MS.force(cx - 30, y - 8, -(n ? 40 : 60), 0, 'var(--rate)', 'friction', {size: sz}) + MS.force(cx, y - 60, 0, -(n ? 40 : 55), 'var(--fam)', 'floor pushes up', {size: sz}) + MS.force(cx, y + 6, 0, n ? 40 : 55, 'var(--quiet)', 'weight', {size: sz});
    s += txt(W - (n ? 10 : 30), H * .16, 'F = m × a', {anchor: 'end', size: n ? 20 : 28, fill: 'var(--ink)'}) + txt(W - (n ? 10 : 30), H * .16 + (n ? 22 : 28), 'net force = mass × acceleration', {anchor: 'end', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('A push or pull', 'force, N') + cell('All forces added', 'net force', true) + cell('Resists change', 'inertia, mass') + cell('Arrow sketch', 'free-body');
    label = 'A free-body diagram of a crate: push, friction, the floor pushing up and its weight, beside F equals m a.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '802', title: 'Pushes and pulls', real: 'Forces and Newton\'s laws',
  intro: 'A force is a push or a pull, drawn as an arrow (310). Forces don\'t keep things moving; they change how things move. That one idea, which took about two thousand years to get right, is the heart of Newton\'s laws.',
  remember: ['801', 'A ball is rolling at a steady 2 m/s along a level track. What is its acceleration?', [['2 m/s²', 0], ['0', 1], ['It depends on the ball', 0]], 'Steady speed in a straight line: velocity isn\'t changing, so acceleration is 0. Hold on to that; it decides today\'s guess.'],
  cards: [
    ['floor', 'hook', 1.5, 'The scene', 'Why do things stop?', '<p>Shove a heavy crate across the shop floor and it grinds to a halt in a metre and a half. Put the same crate on a dolly, give it the same shove, and it rolls the length of the shop.</p><p>So what stops things: running out of push, or something pushing back?</p>'],
    ['floor', 'balance', 1.2, 'Forces are arrows', 'Equal and opposite cancel', '<p>Two machinists pull a crate with 300 N each, in opposite directions. Add the arrows (310) and the total, the <b>net force</b>, is zero. Nothing changes.</p><p>A newton (N) is about the weight of a small apple.</p>'],
    ['floor', 'guess', 1, 'Your guess first', 'Sliding at a steady speed', '<p>A machinist pushes a crate with 200 N, and it slides across the floor at a steady 0.5 m/s. How big is the friction force?</p>', {id: 'steady', correct: 'equal', opts: [['less', 'Less than 200 N'], ['equal', 'Exactly 200 N'], ['more', 'More than 200 N'], ['zero', 'Zero']], ok: 'Yes. Steady speed means zero acceleration, so the forces must cancel: friction is exactly 200 N.', no: 'Not quite. It\'s exactly 200 N. Steady speed means no acceleration, so the forces must cancel.'}],
    ['floor', 'steady', 1.5, 'Motion doesn\'t need a net push', 'Push and friction tie', '<p>If the push beat friction, the crate would speed up. Steady speed means zero acceleration, so push and friction are exactly equal.</p><p>"Moving means a force is winning" is one of the most common beliefs found in college physics students. Newton\'s first law: with no net force, things keep doing what they\'re doing.</p>'],
    ['cart', 'tube', 1.2, 'Straight on', 'Out of a curved tube', '<p>A ball shot through a curved tube: what path does it take when it leaves? Many students and adults draw it still curving.</p><p>Inside, the walls kept pushing it round. Outside, nothing pushes, so it goes straight.</p>'],
    ['cart', 'fma', 1.4, 'The second law', 'Push harder, or push less', '<p>Pull a 10 kg cart with 20 N and it speeds up by 2 m/s every second. Pull a 20 kg cart with the same 20 N: only 1 m/s².</p><p>Net force = mass × acceleration: <b>F = m a</b>. Mass is how hard something is to speed up.</p>'],
    ['cart', 'third', 1.3, 'The third law', 'Pushes come in pairs', '<p>Squeeze a spring between two carts and let go. The spring pushes both carts, equally hard, in opposite directions.</p><p>The 60 kg cart gets the same push as the 30 kg cart and ends up half as fast. Every push has an equal partner pushing back.</p>'],
    ['hoist', 'weight', 1.3, 'Weight is a force', 'The hoist', '<p>Earth pulls on every kilogram with about 9.8 N. A 50 kg crate weighs 50 × 9.8 = 490 N.</p><p>To hold it still, or lift it at a steady speed, the rope pulls exactly 490 N. The first law again.</p>'],
    ['hoist', 'try', 1.3, 'Try it', 'Lift it faster', '<p>Before you scroll: the hoist rope pulls 600 N on the 50 kg crate. What\'s the crate\'s acceleration?</p><p>Net force: 600 − 490 = 110 N up. a = 110 ÷ 50 = 2.2 m/s² upward.</p>', null, 'try'],
    ['hoist', 'history', 1.3, 'A little history', 'Two thousand years of "keep pushing"', '<p>Aristotle taught that things stop unless something keeps pushing. Medieval scholars added "impetus," a push that gets used up.</p><p>Galileo saw a ball on a smooth level surface would keep rolling; Newton\'s Principia (1687) made it a law. Most beginning physics students still think in impetus terms.</p>'],
    ['hoist', 'limits', 1.2, 'Where the picture stops', 'Very fast, very small', '<p>Newton\'s laws run bridges, cars and rockets. But near the speed of light, extra pushes add less and less speed (901), and inside atoms things don\'t follow neat paths at all (904, 905).</p>'],
    ['hoist', 'names', 1.1, 'Now the real names', 'Forces and Newton\'s laws', '<p>A push or pull is a <b>force</b>, measured in <b>newtons</b>. All forces added make the <b>net force</b>. 1st law: no net force, no change in motion (<b>inertia</b>). 2nd: <b>F = m a</b>. 3rd: forces come in equal and opposite pairs.</p>']
  ],
  sheets: [['floor', '802A'], ['cart', '802B'], ['hoist', '802C']],
  prac: [
    ['A net force of 30 N acts on a 6 kg cart. What is its acceleration?', ['F = m a, so a = F ÷ m.', 'a = 30 ÷ 6.', '<b>5 m/s²</b>.']],
    ['A 4 kg box is pushed with 15 N across a floor where friction is 7 N. What is its acceleration?', '<b>2 m/s².</b> Net force 15 − 7 = 8 N; 8 ÷ 4 = 2.'],
    ['A 70 kg person stands still in a lift. What force does the floor push up with? What if the lift speeds up upward at 1 m/s²?', '<b>686 N; then 756 N.</b> Still: 70 × 9.8 = 686. Speeding up: net 70 × 1 = 70 N up, so 686 + 70 = 756.']
  ],
  names: [['A push or a pull', 'A force, in newtons (N).'], ['All forces added as arrows', 'The net (resultant) force.'], ['No net force, no change', 'Newton\'s first law; the tendency is inertia.'], ['F = m a', 'Newton\'s second law.'], ['Equal and opposite pairs', 'Newton\'s third law.'], ['Earth\'s pull', 'Weight = m × g, with g ≈ 9.8 N/kg.'], ['The arrow drawing', 'A free-body diagram.']],
  sources: [
    ['Halloun & Hestenes 1985, common sense concepts about motion (impetus beliefs)', 'https://davidhestenes.net/modeling/R&E/Hestenes_CommonSenseConcept.pdf'],
    ['Hestenes, Wells & Swackhamer 1992, the Force Concept Inventory', 'https://davidhestenes.net/modeling/R&E/FCI.PDF'],
    ['Open Encyclopedia of Cognitive Science, intuitive physics (the curved-tube problem)', 'https://oecs.mit.edu/pub/m27ympza'],
    ['Newton\'s laws of motion (Principia, 1687)', 'https://en.wikipedia.org/wiki/Newton%27s_laws_of_motion'],
    ['Theory of impetus', 'https://en.wikipedia.org/wiki/Theory_of_impetus']
  ],
  outro: 'Next door: 803 Lifting and moving costs, 804 Hits and bounces, 808 Pushing on water and air and 810 Charge and its field all start from F = m a.'
};
buildPage(PAGE);
