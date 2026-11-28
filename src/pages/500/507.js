/* ---------- 507 Rules about rates: scenes ---------- */
const S = {};
/* cocoa at 85 °C in the 5 °C station hut loses a tenth of its gap to the room each minute */
const ROOM = 5, T0 = 85, KEEP = .9, K = -Math.log(KEEP);
const temp = t => ROOM + (T0 - ROOM) * Math.exp(-K * t);            /* the smooth curve; equals 85, 77, 69.8 ... on the minute */
const euler = (h, tEnd, y0 = T0) => { let y = y0; const pts = [[0, y]]; for (let t = h; t <= tEnd + 1e-9; t += h) { y += h * -K * (y - ROOM); pts.push([t, y]); } return pts; };
/* a plot frame: time 0..tm minutes across, temperature lo..hi up */
function plot(x0, y0, w, h, tm, lo, hi, o = {}) {
  const X = t => x0 + t / tm * w, Y = v => y0 - (v - lo) / (hi - lo) * h;
  let g = seg(x0, y0, x0 + w, y0, 'var(--ink)', 1.3) + seg(x0, y0, x0, y0 - h, 'var(--ink)', 1.3);
  (o.yt || []).forEach(v => g += seg(x0, Y(v), x0 + w, Y(v), 'var(--ink)', .6, '3 4', .3) + txt(x0 - 6, Y(v) + 4, v + '°', {anchor: 'end', size: o.size || 11, fill: 'var(--quiet)'}));
  (o.xt || []).forEach(t => g += seg(X(t), y0, X(t), y0 + 4, 'var(--ink)', 1) + txt(X(t), y0 + 16, t + (t === o.xt[o.xt.length - 1] ? ' min' : ''), {anchor: 'middle', size: o.size || 11, fill: 'var(--quiet)'}));
  return {g, X, Y};
}

S.cool = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), t = 20 * k, T = temp(t), mx = n ? W * .2 : W * .13, my = n ? H * .4 : H * .6;
    s += WX.mug(mx, my, n ? 46 : 64, clamp((T - ROOM) / 80), p) + WX.thermo(mx + (n ? 50 : 70), my, n ? 110 : 150, (T + 5) / 100, {label: Math.round(T) + '°', lsize: n ? 13 : 16});
    s += txt(mx, my + (n ? 22 : 30), 'hut: 5 °C', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--rate)'});
    const P = plot(n ? W * .14 : W * .36, H * .88, n ? W * .8 : W * .58, n ? H * .34 : H * .7, 20, 0, 90, {yt: [5, 45, 85], xt: [0, 10, 20], size: n ? 10 : 11});
    s += P.g + seg(P.X(0), P.Y(ROOM), P.X(20), P.Y(ROOM), 'var(--rate)', 1.4, '6 4');
    for (let m = 0; m <= Math.floor(t); m++) s += dot(P.X(m), P.Y(temp(m)), 'var(--amt)', 3.5);
    let d = ''; for (let i = 0; i <= 100 * k; i++) { const tt = i / 5; d += (i ? 'L' : 'M') + f1(P.X(tt)) + ' ' + f1(P.Y(temp(tt))); }
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2" opacity=".7"/>`;
    read = cell('Minute', String(Math.floor(t))) + cell('Cocoa', fmt(T, 1) + ' °C', true) + cell('Hut', '5 °C') + cell('Fastest', 'at the start');
    label = `A mug of cocoa cooling in a 5 degree hut: after ${Math.floor(t)} minutes it is ${fmt(T, 1)} degrees; the curve drops fast at first, then levels toward 5.`;
  } else if (step === 'rule' || step === 'guess' || step === 'reveal') {
    const k = clamp(p / .8), show = step === 'rule' ? Math.min(8, Math.floor(k * 9)) : step === 'guess' ? 1 : 1 + Math.min(5, Math.floor(k * 6)), bx = n ? 30 : W * .08, by = H * .88, bw = n ? W - 50 : W * .6, bh = H * .7;
    const Y = v => by - v / 90 * bh, cw = bw / 9;
    s += seg(bx, by, bx + bw, by, 'var(--ink)', 1.3) + seg(bx, Y(ROOM), bx + bw, Y(ROOM), 'var(--rate)', 1.4, '6 4') + txt(bx + bw + 4, Y(ROOM) + 4, '5°', {size: n ? 10 : 12, fill: 'var(--rate)'});
    for (let m = 0; m <= show + (step === 'guess' ? 1 : 0); m++) {
      const T = ROOM + (T0 - ROOM) * KEEP ** m, x = bx + m * cw + cw * .15, w = cw * .7, next = ROOM + (T - ROOM) * KEEP;
      if (step === 'guess' && m === 2) { s += `<rect x="${f1(x)}" y="${f1(Y(T0 - 20))}" width="${f1(w)}" height="${f1(Y(ROOM) - Y(T0 - 20))}" fill="none" stroke="var(--quiet)" stroke-dasharray="4 3"/>` + txt(x + w / 2, Y(T0 - 20) - 8, '?', {anchor: 'middle', size: 22, fill: 'var(--amt)'}); continue; }
      s += `<rect x="${f1(x)}" y="${f1(Y(T))}" width="${f1(w)}" height="${f1(Y(ROOM) - Y(T))}" fill="var(--amt)" fill-opacity=".25" stroke="var(--amt)" stroke-width="1.4"/>`;
      if (m < show + (step === 'guess' ? 1 : 0) || step === 'rule') s += `<rect x="${f1(x)}" y="${f1(Y(T))}" width="${f1(w)}" height="${f1(Y(next) - Y(T))}" fill="url(#wxhatch)"/>`;
      s += txt(x + w / 2, Y(T) - 6, n ? Math.round(T) : fmt(T, 1), {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--ink)'}) + txt(x + w / 2, by + 15, String(m), {anchor: 'middle', size: n ? 10 : 11, fill: 'var(--quiet)'});
    }
    s += txt(bx + bw, by + 30, 'minute', {anchor: 'end', size: n ? 10 : 11, fill: 'var(--quiet)'});
    const tx = n ? 12 : W * .72, ty = H * .12, rh = n ? 19 : 26;
    if (step === 'rule') {
      s += txt(tx, ty, n ? 'each minute: lose a tenth of the gap (hatched)' : 'each minute:', {size: n ? 12 : 15, fill: 'var(--ink)'}) + (n ? '' : txt(tx, ty + rh, 'lose a tenth of the gap', {size: 15, fill: 'var(--amt)'}) + txt(tx, ty + 2 * rh, 'to the room (hatched)', {size: 15, fill: 'var(--amt)'}));
      read = cell('Rule', 'drop = gap ÷ 10') + cell('Gap now', fmt((T0 - ROOM) * KEEP ** show, 1) + '°') + cell('Next drop', fmt((T0 - ROOM) * KEEP ** show / 10, 2) + '°', true) + cell('Depends on', 'the gap');
      label = 'Bars for each minute show the cocoa\'s temperature above the 5 degree hut; each minute it loses a tenth of the gap, so the drops shrink.';
    } else if (step === 'guess') {
      s += txt(tx, ty, n ? '85° → 77° in minute 1. Minute 2?' : 'minute 1: 85° → 77°', {size: n ? 12 : 15, fill: 'var(--ink)'}) + (n ? '' : txt(tx, ty + rh, 'minute 2: ?', {size: 15, fill: 'var(--amt)'}));
      read = cell('Start', '85 °C') + cell('After 1 min', '77 °C') + cell('First drop', '8°') + cell('Second drop', '?', true);
      label = 'The cocoa fell from 85 to 77 degrees in the first minute; the next minute\'s drop is unknown.';
    } else {
      const lines = ['gap 80° → lose 8.0°', 'gap 72° → lose 7.2°', 'gap 64.8° → lose 6.5°'];
      lines.forEach((t, i) => { if (k > i * .25) s += txt(tx, ty + (n ? 0 : i * rh), t, {size: n ? 12 : 15, fill: i === 1 ? 'var(--amt)' : 'var(--ink)', op: n && i !== 1 ? 0 : 1}); });
      const gv = G['507-next'];
      if (k > .9 && gv && gv !== '7.2') s += txt(tx, ty + (n ? rh : 3.4 * rh), gv === '8' ? 'Not 8 again: the gap shrank.' : 'Less, not more: it\'s nearer the room.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('Minute 1', '−8.0°') + cell('Minute 2', '−7.2°', true) + cell('Minute 3', '−6.5°') + cell('After 2 min', '69.8 °C');
      label = 'Minute two loses 7.2 degrees, a tenth of the 72 degree gap, then 6.5, then less each minute: the cocoa reaches 69.8 degrees after two minutes.';
    }
  }
  return {svg: s, read, label};
};

S.field = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  const P = plot(n ? W * .14 : W * .1, H * .86, n ? W * .8 : W * .58, H * .72, 30, -5, 90, {yt: [0, 5, 45, 85], xt: [0, 10, 20, 30], size: n ? 10 : 11});
  if (step === 'field') {
    const k = clamp(p / .8);
    s += P.g;
    for (let t = 1.5; t < 30; t += 3) for (let v = 0; v <= 88; v += 8) { const sl = -K * (v - ROOM), dx = 1, dy = sl, L = Math.hypot(P.X(dx) - P.X(0), P.Y(v + dy) - P.Y(v)), u = 9 / L; s += seg(P.X(t - dx * u), P.Y(v - dy * u), P.X(t + dx * u), P.Y(v + dy * u), 'var(--quiet)', 1.2, '', .7); }
    [[85, 'var(--amt)', 'cocoa 85°'], [45, 'var(--fam)', 'soup 45°'], [0, 'var(--rate)', 'stream water 0°']].forEach(([y0, c, l]) => {
      const f = t => ROOM + (y0 - ROOM) * Math.exp(-K * t); let d = ''; for (let i = 0; i <= 150 * k; i++) { const t = i / 5; d += (i ? 'L' : 'M') + f1(P.X(t)) + ' ' + f1(P.Y(f(t))); }
      s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4"/>` + txt(P.X(.4), P.Y(y0) - 6, l, {size: n ? 10 : 12, fill: c});
    });
    s += seg(P.X(0), P.Y(ROOM), P.X(30), P.Y(ROOM), 'var(--rate)', 1.4, '6 4') + txt(P.X(30) + 4, P.Y(ROOM) + 4, 'room', {size: n ? 10 : 12, fill: 'var(--rate)'});
    if (!n) s += txt(W * .72, H * .16, 'each dash: the rate rule', {size: 15, fill: 'var(--quiet)'}) + txt(W * .72, H * .16 + 24, 'at that temperature', {size: 15, fill: 'var(--quiet)'}) + txt(W * .72, H * .16 + 56, 'every curve heads to 5°', {size: 15, fill: 'var(--rate)'});
    read = cell('One rule', 'rate = −k × gap') + cell('Starts', '85°, 45°, 0°') + cell('All end at', '5 °C', true) + cell('Answer is', 'a curve');
    label = 'A field of short dashes, each showing how fast the temperature changes at that temperature; curves from 85, 45 and 0 degrees all follow the dashes to 5 degrees.';
  } else if (step === 'euler') {
    const k = clamp(p / .8), ex = temp(10);
    const P2 = plot(n ? W * .14 : W * .1, H * .86, n ? W * .8 : W * .58, H * .72, 10, 0, 90, {yt: [5, 45, 85], xt: [0, 5, 10], size: n ? 10 : 11});
    s += P2.g; let d = ''; for (let i = 0; i <= 100; i++) { const t = i / 10; d += (i ? 'L' : 'M') + f1(P2.X(t)) + ' ' + f1(P2.Y(temp(t))); }
    s += `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.2" opacity=".55"/>`;
    const runs = [[2, 'var(--rate)'], [1, 'var(--fam)'], [.5, 'var(--amt)']];
    runs.forEach(([h, c], i) => { if (k < i * .3) return; const pts = euler(h, 10); s += `<path d="M${pts.map(([t, v]) => f1(P2.X(t)) + ' ' + f1(P2.Y(v))).join('L')}" fill="none" stroke="${c}" stroke-width="2"/>` + pts.map(([t, v]) => dot(P2.X(t), P2.Y(v), c, 2.6)).join(''); });
    const tx = n ? W * .3 : W * .72, ty = n ? H * .14 : H * .2, rh = n ? 19 : 28;
    s += txt(tx, ty, 'at 10 min:', {size: n ? 12 : 15, fill: 'var(--quiet)'});
    runs.forEach(([h, c], i) => { if (k >= i * .3) s += txt(tx, ty + (i + 1) * rh, `steps of ${h} min: ${fmt(euler(h, 10).pop()[1], 1)}°`, {size: n ? 12 : 15, fill: c}); });
    if (k > .9) s += txt(tx, ty + 4 * rh, `true curve: ${fmt(ex, 1)}°`, {size: n ? 12 : 15, fill: 'var(--ink)'});
    read = cell('Step 2 min', fmt(euler(2, 10).pop()[1], 1) + '°') + cell('Step 1 min', fmt(euler(1, 10).pop()[1], 1) + '°') + cell('Step ½ min', fmt(euler(.5, 10).pop()[1], 1) + '°') + cell('True', fmt(ex, 1) + '°', true);
    label = `Following the rate rule in steps of 2, 1 and half a minute gives ${fmt(euler(2, 10).pop()[1], 1)}, ${fmt(euler(1, 10).pop()[1], 1)} and ${fmt(euler(.5, 10).pop()[1], 1)} degrees at 10 minutes; the true curve gives ${fmt(ex, 1)}.`;
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), mx = n ? W * .22 : W * .16, my = n ? H * .42 : H * .62;
    s += WX.mug(mx, my, n ? 46 : 64, .9, p) + WX.thermo(mx + (n ? 50 : 70), my, n ? 110 : 150, .9, {label: '90°'}) + txt(mx, my + (n ? 22 : 30), 'office: 20 °C', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--rate)'});
    const tx = n ? 12 : W * .44, ty = n ? H * .64 : H * .26, rh = n ? 20 : 30;
    s += txt(tx, ty, 'tea at 90 °C, room 20 °C', {size: n ? 13 : 16, fill: 'var(--quiet)'}) + txt(tx, ty + rh, 'loses a tenth of the gap each minute', {size: n ? 13 : 16, fill: 'var(--ink)'});
    if (k > .4) s += txt(tx, ty + 2 * rh, 'gap 70° → lose 7° → 83 °C', {size: n ? 13 : 16, fill: 'var(--amt)'});
    if (k > .75) s += txt(tx, ty + 3 * rh, 'gap 63° → lose 6.3° → 76.7 °C', {size: n ? 13 : 16, fill: 'var(--amt)'});
    read = cell('Start', '90 °C') + cell('Room', '20 °C') + cell('After 1 min', k > .4 ? '83 °C' : '…', true) + cell('After 2 min', k > .75 ? '76.7 °C' : '…');
    label = 'Tea at 90 degrees in a 20 degree office: the gap of 70 loses 7, giving 83 degrees, then the gap of 63 loses 6.3, giving 76.7.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'newton') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .16, rh = n ? 22 : 32;
    const rows = [['1701', 'A paper in the Philosophical Transactions, with no author named:', 'var(--quiet)'], ['', '"Scala graduum Caloris", a scale of degrees of heat', 'var(--ink)'], ['', 'It is credited to Isaac Newton. It times how fast hot iron cools.', 'var(--ink)'], ['today', 'Newton\'s law of cooling: rate ∝ (temperature − room)', 'var(--amt)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .2) return; const parts = wrapLines(b, n ? 40 : 64); if (a) s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 70), y + (n && a ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n && a ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 10 : 14); });
    read = cell('Year', '1701') + cell('Author named', 'no') + cell('Credited to', 'Newton', true) + cell('Measured', 'hot iron');
    label = 'A timeline: an unsigned 1701 paper, Scala graduum Caloris, credited to Newton, gave the cooling rule now named after him.';
  } else if (step === 'break') {
    const k = clamp(p / .75), P = plot(n ? W * .14 : W * .1, H * .86, n ? W * .8 : W * .58, H * .66, 10, 0, 100, {yt: [20, 60, 95], xt: [0, 5, 10], size: n ? 10 : 11});
    s += P.g;
    const rule = t => 20 + 75 * Math.exp(-.1 * t), real = t => 20 + 75 * (.75 * Math.exp(-.1 * t) + .25 * Math.exp(-.6 * t));   /* illustrative: extra early loss from steam */
    let a = '', b = ''; for (let i = 0; i <= 100 * k; i++) { const t = i / 10; a += (i ? 'L' : 'M') + f1(P.X(t)) + ' ' + f1(P.Y(rule(t))); b += (i ? 'L' : 'M') + f1(P.X(t)) + ' ' + f1(P.Y(real(t))); }
    s += `<path d="${a}" fill="none" stroke="var(--rate)" stroke-width="2" stroke-dasharray="6 4"/><path d="${b}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>`;
    s += WX.mug(P.X(8.6), P.Y(88), n ? 26 : 34, 1, p);
    const tx = n ? 12 : W * .72, ty = n ? H * .1 : H * .2, rh = n ? 18 : 26;
    s += txt(tx, ty, 'dashed: the gap rule alone', {size: n ? 11 : 14, fill: 'var(--rate)'}) + txt(tx, ty + rh, 'solid: very hot and steaming', {size: n ? 11 : 14, fill: 'var(--amt)'}) + txt(tx, ty + 2 * rh, '(drawn to show the idea, not data)', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('Rule assumes', 'gentle air') + cell('Also loses heat by', 'steam, glow') + cell('Hot drinks', 'cool faster early', true) + cell('Best for', 'modest gaps');
    label = 'An illustration: a very hot steaming drink cools faster at first than the simple gap rule predicts, then the two curves come together.';
  } else if (step === 'names') {
    const P = plot(n ? W * .14 : W * .1, H * .86, n ? W * .8 : W * .5, H * .6, 30, -5, 90, {yt: [5, 85], xt: [0, 30], size: n ? 10 : 11});
    let d = ''; for (let i = 0; i <= 150; i++) { const t = i / 5; d += (i ? 'L' : 'M') + f1(P.X(t)) + ' ' + f1(P.Y(temp(t))); }
    s += P.g + `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>` + dot(P.X(0), P.Y(85), 'var(--fam)', 6) + txt(P.X(0) + 10, P.Y(85) + 4, 'initial condition', {size: n ? 11 : 13, fill: 'var(--fam)'}) + seg(P.X(0), P.Y(ROOM), P.X(30), P.Y(ROOM), 'var(--rate)', 1.4, '6 4') + txt(P.X(30), P.Y(ROOM) - 8, 'equilibrium', {anchor: 'end', size: n ? 11 : 13, fill: 'var(--rate)'});
    const tx = n ? W * .42 : W * .66, ty = n ? H * .14 : H * .2, rh = n ? 19 : 28;
    [['dT/dt = −k (T − 5)', 'var(--amt)'], ['a differential equation', 'var(--ink)'], ['its solution: a function', 'var(--ink)'], ['T(t) = 5 + 80 e^(−kt)', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: c}));
    read = cell('Rate rule', 'differential eq.') + cell('Where it starts', 'initial condition') + cell('Answer', 'a function', true) + cell('Where it settles', 'equilibrium');
    label = 'The cooling curve labelled: its starting point is the initial condition, the room line is the equilibrium, and the rule dT by dt equals minus k times T minus 5 is a differential equation.';
  }
  return {svg: s, read, label};
};
function wrapLines(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '507', title: 'Rules about rates', real: 'Differential equations',
  intro: 'Sometimes nobody tells you the answer, only how fast it is changing right now, and that speed depends on where you are. A rule like that is enough to work out the whole story, one small step at a time.',
  remember: ['413', 'Which grows at a rate equal to its own size?', [['x²', 0], ['eˣ', 1], ['2x', 0]], 'eˣ: its steepness equals its height. That was a rule about a rate; today there are more of them.'],
  cards: [
    ['cool', 'hook', 1.6, 'The scene', 'Cocoa in a cold hut', '<p>The station keeper brings a mug of cocoa at 85 °C into the hut, where it is 5 °C, and writes down its temperature every minute.</p><p>It falls fast at first, then slower and slower, creeping toward 5 °C but never quite getting there.</p>'],
    ['cool', 'rule', 1.3, 'The rule', 'A tenth of the gap', '<p>The keeper notices a pattern: each minute the cocoa loses a tenth of its gap to the room. The bigger the gap, the faster it cools.</p><p>That is a rule about the rate, not the temperature: how fast it changes depends on how hot it is right now.</p>'],
    ['cool', 'guess', 1, 'Your guess first', 'The second minute', '<p>In the first minute the cocoa fell from 85 °C to 77 °C, a drop of 8 degrees.</p><p>How many degrees does it drop in the second minute?</p>', {id: 'next', correct: '7.2', opts: [['8', '8 again'], ['7.2', 'A bit less: 7.2'], ['9', 'A bit more: 9']], ok: 'Yes. The gap is now 72°, and a tenth of 72 is 7.2.', no: 'Not quite. It drops 7.2: a tenth of the new, smaller gap of 72°.'}],
    ['cool', 'reveal', 1.4, 'The gap shrinks', 'Each drop is smaller', '<p>After a minute the gap is 72°, so the next drop is 7.2°, then 6.5°, then 5.8°. The cocoa is at 69.8 °C after two minutes.</p><p>Because the drop depends on the gap, and the gap keeps shrinking, the cocoa slows down as it cools. A straight line would be wrong.</p>'],
    ['field', 'field', 1.4, 'One rule, many stories', 'Follow the dashes', '<p>Draw a short dash at every time and temperature, tilted as steeply as the rule says. Hot spots get steep dashes down; cold ones tilt up.</p><p>Put in cocoa, soup or ice-cold stream water and follow the dashes: every curve heads for 5 °C. The answer to a rate rule is a whole curve, not one number.</p>'],
    ['field', 'euler', 1.4, 'Step by step', 'Small steps, close answer', '<p>To follow the rule by hand: read the rate now, walk a short step at that rate, read the rate again, repeat.</p><p>Steps of 2 minutes give 29.5° after 10 minutes; steps of half a minute give 32.1°. The true curve says 32.9°. Smaller steps get closer.</p>'],
    ['field', 'try', 1.3, 'Try it', 'Tea in the office', '<p>Before you scroll: tea at 90 °C sits in a 20 °C office and loses a tenth of its gap each minute. What is it after one minute? After two?</p><p>Gap 70°, lose 7°: 83 °C. Gap 63°, lose 6.3°: 76.7 °C.</p>', null, 'try'],
    ['hist', 'newton', 1.3, 'A little history', 'An unsigned paper', '<p>In 1701 the Royal Society printed a short paper with no author\'s name, "Scala graduum Caloris," a scale of degrees of heat. It is credited to Isaac Newton.</p><p>It timed how fast red-hot iron cooled in a steady breeze. The rule "rate goes with the gap" now carries his name, though historians argue over exactly what the paper claimed.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Very hot things', '<p>The gap rule is a model. It works best when the gap is modest and the air is steady.</p><p>A very hot drink also loses heat by steaming and by glowing (giving off heat rays), so it cools faster at first than the rule says. The curve here is drawn to show the idea, not measured.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Differential equations', '<p>A rule that gives a rate, like dT/dt = −k (T − 5), is a <b>differential equation</b>. The starting value is the <b>initial condition</b>. Its answer, the <b>solution</b>, is a function: T = 5 + 80 e<sup>−kt</sup>, an <b>exponential decay</b>. The dashes form a <b>slope field</b>; walking them in steps is <b>Euler\'s method</b>; the level where the rate is zero is an <b>equilibrium</b>.</p>']
  ],
  sheets: [['cool', '507A'], ['field', '507B'], ['hist', '507C']],
  prac: [
    ['Bread at 180 °C cools in a 20 °C kitchen, losing a fifth of its gap every 10 minutes. How hot is it after 10 minutes? After 20?', ['The gap starts at 160°; a fifth is 32°, so after 10 minutes it is 148 °C.', 'The new gap is 128°; a fifth is 25.6°.', 'After 20 minutes: <b>122.4 °C</b>.']],
    ['1,000 bacteria grow by a tenth of their number each hour. How many after 2 hours?', '<b>1,210.</b> 1,000 → 1,100 → 1,210: the growth rule from 413, in steps.'],
    ['At what temperature does the cocoa stop cooling, and why?', '<b>At 5 °C</b>, the hut\'s temperature. The gap is zero, so the rate is zero: that is the equilibrium.']
  ],
  names: [['A rule that gives a rate', 'A differential equation, like dT/dt = −k (T − 5).'], ['The starting value', 'The initial condition.'], ['Its answer', 'The solution: a function of time.'], ['Shrinking by the same fraction each step', 'Exponential decay.'], ['Dashes showing the rate everywhere', 'A slope field (direction field).'], ['Walking the rule in small steps', 'Euler\'s method.'], ['Where the rate is zero and stays put', 'An equilibrium.']],
  sources: [
    ['Newton\'s law of cooling: the 1701 paper "Scala graduum Caloris" and the law\'s limits', 'https://en.wikipedia.org/wiki/Newton%27s_law_of_cooling'],
    ['Sayre (1962): what Newton\'s 1701 paper actually described', 'https://ojs.library.okstate.edu/osu/index.php/OAS/article/view/4269/3942'],
    ['Rasmussen (2001): students\' understandings of differential equations, solutions as functions, and equilibrium', 'https://doi.org/10.1016/S0732-3123(01)00062-1'],
    ['Euler method', 'https://en.wikipedia.org/wiki/Euler_method']
  ],
  outro: 'Next door: 806 Back and forth writes a rate rule for a spring, 508 Many rates at once lets two quantities steer each other, and 413 Growing by how much you have was the first rule of this kind.'
};
buildPage(PAGE);
