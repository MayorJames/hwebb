/* ---------- 204 A machine for numbers: scenes ---------- */
const S = {};
const f = x => 2 * x + 1;
const tide = t => 2.05 + 1.45 * Math.cos(2 * Math.PI * (t - 12) / 12.42);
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

S.machine = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  const mw = Math.min(W * .42, 270), mh = mw * .7, mx = W * (n ? .12 : .14), my = H * .3;
  if (step === 'hook' || step === 'rule') {
    const ins = [1, 2, 3, 4], k = clamp(p / .8) * ins.length, done = Math.min(4, Math.floor(k + 1e-6)), u = k - done;
    s += WS.machine(mx, my, mw, mh, step === 'rule' ? 'f(x) = 2x + 1' : 'double it, add 1', {t: k * 2, name: step === 'rule' ? 'f' : null, size: n ? 13 : 16});
    if (done < 4) { const v = ins[done]; if (u < .5) s += WS.token(mx + mw * .3, lerp(my - mh * .7, my - 6, u * 2), v, {col: 'var(--rate)'}); else s += WS.token(lerp(mx + mw * 1.05, mx + mw * 1.3, (u - .5) * 2), lerp(my + mh * .8, my + mh * 1.1, (u - .5) * 2), f(v), {col: 'var(--amt)'}); }
    const tx = mx + mw * 1.45, ty = H * .22, rh = n ? 22 : 28;
    s += txt(tx, ty, 'in', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + txt(tx + (n ? 44 : 60), ty, 'out', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + seg(tx - 20, ty + 6, tx + (n ? 64 : 84), ty + 6, 'var(--line)', 1);
    for (let i = 0; i < done; i++) s += txt(tx, ty + (i + 1) * rh, ins[i], {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--rate)'}) + txt(tx + (n ? 44 : 60), ty + (i + 1) * rh, f(ins[i]), {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--amt)'});
    if (step === 'rule' && done >= 4) s += txt(W / 2, H * .9, 'f(3) = 2 × 3 + 1 = 7: "f of 3 is 7"', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--fam)'});
    read = cell('In', done ? ins[done - 1] : '…') + cell('Out', done ? f(ins[done - 1]) : '…', true) + cell('Rule', step === 'rule' ? 'f(x) = 2x + 1' : 'double, add 1') + cell('Same in, same out', 'always');
    label = `A number machine with the rule double it and add 1; ${done} numbers fed in so far.`;
  } else if (step === 'graph') {
    const A = grid(W, H, {x0: 0, x1: 6, xs: 1, y0: 0, y1: 13, ys: 2, xl: 'in →', yl: '↑ out'}), k = clamp(p / .7) * 6, m = Math.floor(k + 1e-6);
    s += A.g;
    for (let x = 0; x <= Math.min(6, m); x++) s += dot(A.X(x), A.Y(f(x)), 'var(--amt)', 5) + (x === m ? txt(A.X(x) + 10, A.Y(f(x)) + 4, `(${x}, ${f(x)})`, {size: sz, fill: 'var(--amt)'}) : '');
    if (k >= 6) s += seg(A.X(0), A.Y(f(0)), A.X(6), A.Y(f(6)), 'var(--amt)', 1.4, '5 4');
    read = cell('Each pair', '(in, out)') + cell('Becomes', 'one dot', true) + cell('Dots so far', Math.min(7, m + 1)) + cell('From', '009');
    label = 'The machine\'s pairs plotted as dots: (0, 1), (1, 3), (2, 5) and on.';
  } else if (step === 'one') {
    const w2 = Math.min(W * .32, 170), h2 = w2 * .7, k = clamp(p / .7), tick = Math.floor(k * 3);
    s += WS.machine(W * .07, H * .3, w2, h2, 'out = 2x + 1', {t: k * 6, size: n ? 11 : 14}) + WS.machine(W * .55, H * .3, w2, h2, 'out = ??', {t: k * 6, broken: true, size: n ? 11 : 14});
    const flaky = [7, 9, 6];
    for (let i = 0; i <= Math.min(2, tick); i++) { s += txt(W * .07 + w2 / 2, H * .3 + h2 + 30 + i * 22, '3 → 7', {anchor: 'middle', size: sz, fill: 'var(--ok)'}) + txt(W * .55 + w2 / 2, H * .3 + h2 + 30 + i * 22, `3 → ${flaky[i]}`, {anchor: 'middle', size: sz, fill: 'var(--no)'}); }
    s += txt(W * .07 + w2 / 2, H * .18, 'a function', {anchor: 'middle', size: sz, fill: 'var(--ok)'}) + txt(W * .55 + w2 / 2, H * .18, 'not a function', {anchor: 'middle', size: sz, fill: 'var(--no)'});
    read = cell('Feed in', 3) + cell('Good machine', '7 every time', true) + cell('Flaky machine', flaky.slice(0, tick + 1).join(', ')) + cell('Rule', 'one in, one out');
    label = 'Two machines fed 3 again and again: one always gives 7, the other gives 7, 9, 6.';
  } else if (step === 'many') {
    const ins = [18, 23, 27, 34, 36], r10 = v => Math.round(v / 10) * 10, k = clamp(p / .7) * ins.length, done = Math.min(5, Math.floor(k + 1e-6)), lx = W * .18, rx = W * .7, y0 = H * .2, gap = (H * .6) / 4;
    s += txt(lx, y0 - 20, 'board (cm)', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + txt(rx, y0 - 20, 'rounded to 10', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    const outs = [20, 30, 40];
    ins.forEach((v, i) => s += WS.token(lx, y0 + i * gap, v, {col: 'var(--rate)', r: n ? 15 : 18}));
    outs.forEach((v, i) => s += WS.token(rx, y0 + (i + .5) * gap * 1.33, v, {col: 'var(--amt)', r: n ? 15 : 18}));
    for (let i = 0; i < done; i++) { const o = outs.indexOf(r10(ins[i])); s += seg(lx + 20, y0 + i * gap, rx - 20, y0 + (o + .5) * gap * 1.33, 'var(--fam)', 1.6); }
    read = cell('18 and 23', '→ 20') + cell('27 and 34', '→ 30') + cell('Many in, one out', 'allowed', true) + cell('One in, many out', 'never');
    label = 'Five board lengths rounded to the nearest 10: 18 and 23 both go to 20, 27 and 34 to 30, 36 to 40.';
  }
  return {svg: s, read, label};
};

S.tide = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  const A = grid(W, H, {x0: 0, x1: 24, xs: 6, y0: 0, y1: 4, ys: 1, xf: v => v + 'h', yf: v => v + ' m', xl: 'time →', yl: '↑ height'});
  s += A.g + `<path d="M${Array.from({length: 97}, (_, i) => f1(A.X(i / 4)) + ' ' + f1(A.Y(tide(i / 4)))).join('L')}" fill="none" stroke="var(--rate)" stroke-width="2.4"/>`;
  if (step === 'tide') {
    const t = lerp(1, 23, ease((p - .05) / .75)), h = tide(t);
    s += seg(A.X(t), A.T, A.X(t), A.B, 'var(--amt)', 1.6, '6 4') + dot(A.X(t), A.Y(h), 'var(--amt)', 6) + txt(A.X(t) + 8, A.Y(h) - 10, h.toFixed(1) + ' m', {size: sz, fill: 'var(--amt)'});
    read = cell('Time in', t.toFixed(1) + ' h') + cell('Height out', h.toFixed(1) + ' m', true) + cell('Upright line hits', 'once') + cell('So', 'a function');
    label = `The tide machine: feed in ${t.toFixed(1)} hours and out comes one height, ${h.toFixed(1)} metres.`;
  } else if (step === 'guess') {
    s += seg(A.L, A.Y(2), A.R, A.Y(2), 'var(--amt)', 1.6, '6 4') + txt(A.L + 6, A.Y(2) - 8, 'feed in 2 m…', {size: sz, fill: 'var(--amt)'});
    read = cell('Forward', 'time → height') + cell('Backward', 'height → time?', true) + cell('Feed in', '2 m') + cell('Out comes', '?');
    label = 'The tide curve with a line across at 2 metres: running the machine backwards.';
  } else if (step === 'reverse') {
    const k = clamp(p / .6), xs = []; for (let t = 0; t < 24; t += .01) if ((tide(t) - 2) * (tide(t + .01) - 2) < 0) xs.push(t + .005);
    s += seg(A.L, A.Y(2), A.L + (A.R - A.L) * k, A.Y(2), 'var(--amt)', 1.6, '6 4');
    xs.forEach(t => { if (A.X(t) <= A.L + (A.R - A.L) * k) s += dot(A.X(t), A.Y(2), 'var(--no)', 6) + seg(A.X(t), A.Y(2), A.X(t), A.B, 'var(--no)', 1, '3 3'); });
    const gv = G['204-back']; if (gv === 'one' && k > .95) s += txt(W / 2, A.T + 4, 'One time? The line hits the curve four times.', {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--no)'});
    const shown = xs.filter(t => A.X(t) <= A.L + (A.R - A.L) * k);
    read = cell('Height in', '2 m') + cell('Times out', shown.length, true) + cell('First two', shown.slice(0, 2).map(t => t.toFixed(1) + 'h').join(', ') || '…') + cell('Backward machine', k > .95 ? 'not a function' : '…');
    label = `A level line at 2 metres crosses the tide curve ${shown.length} times: one height, several times.`;
  }
  return {svg: s, read, label};
};

S.chain = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  if (step === 'chain') {
    const mw = Math.min(W * .22, 120), mh = mw * .62, k = clamp(p / .7), y1 = H * .22, y2 = H * .62, x1 = W * .2, x2 = W * .55;
    s += WS.machine(x1, y1, mw, mh, '× 2', {t: k * 6, size: 15}) + WS.machine(x2, y1, mw, mh, '+ 1', {t: k * 6, size: 15}) + WS.machine(x1, y2, mw, mh, '+ 1', {t: k * 6, size: 15, col: 'var(--rate)'}) + WS.machine(x2, y2, mw, mh, '× 2', {t: k * 6, size: 15, col: 'var(--rate)'});
    s += WS.token(x1 - 30, y1 + mh / 2, 3, {col: 'var(--rate)'}) + WS.token(x1 - 30, y2 + mh / 2, 3, {col: 'var(--rate)'});
    if (k > .4) s += WS.token((x1 + mw + x2) / 2 + 6, y1 + mh * .9, 6) + WS.token((x1 + mw + x2) / 2 + 6, y2 + mh * .9, 4);
    if (k > .8) s += WS.token(x2 + mw * 1.4, y1 + mh * .9, 7, {r: 18}) + WS.token(x2 + mw * 1.4, y2 + mh * .9, 8, {r: 18});
    s += txt(W / 2, y1 - mh * .5, 'double, then add 1', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + txt(W / 2, y2 - mh * .5, 'add 1, then double', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    read = cell('Top line', '3 → 6 → 7') + cell('Bottom line', '3 → 4 → 8') + cell('Same machines?', 'yes') + cell('Same answer?', k > .8 ? 'no' : '…', true);
    label = 'Two chains of the same machines in opposite orders: 3 becomes 7 one way and 8 the other.';
  } else if (step === 'history') {
    const k = clamp(p / .7), rows = [['1673', n ? 'Leibniz: the word "function"' : 'Leibniz uses the word "function" for quantities tied to a curve'], ['1734', 'Euler writes f(x)'], ['1837', n ? 'Dirichlet: any rule, one y per x' : 'Dirichlet: any rule pairing each x with one y']];
    rows.forEach(([y, t], i) => { if (k < i / 3 + .05) return; const yy = H * .22 + i * H * .24; s += txt(n ? 14 : 40, yy, y, {size: n ? 16 : 22, fill: 'var(--amt)'}) + txt(n ? 70 : 120, yy, t, {size: n ? 11 : 15, fill: 'var(--ink)'}); });
    read = cell('Word', 'Leibniz') + cell('f(x)', 'Euler 1734', true) + cell('Any rule', 'Dirichlet 1837') + cell('Formula needed?', 'no');
    label = 'A timeline: Leibniz names functions, Euler writes f of x in 1734, Dirichlet allows any rule in 1837.';
  } else if (step === 'try') {
    const pairs = [[4, 13], [5, 16], [6, 19]], k = clamp((p - .1) / .6), tx = W * .2, ty = H * .2, rh = n ? 30 : 40;
    s += txt(tx, ty, 'in', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + txt(tx + 80, ty, 'out', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    pairs.forEach(([a, b], i) => s += txt(tx, ty + (i + 1) * rh, a, {anchor: 'middle', size: n ? 17 : 21, fill: 'var(--rate)'}) + txt(tx + 80, ty + (i + 1) * rh, b, {anchor: 'middle', size: n ? 17 : 21, fill: 'var(--amt)'}) + (i ? txt(tx + 120, ty + (i + .5) * rh + 6, '+3', {size: sz, fill: 'var(--quiet)'}) : ''));
    s += txt(tx, ty + 4 * rh, 10, {anchor: 'middle', size: n ? 17 : 21, fill: 'var(--rate)'}) + txt(tx + 80, ty + 4 * rh, k > .5 ? 31 : '?', {anchor: 'middle', size: n ? 17 : 21, fill: 'var(--amt)'});
    if (k > .5) s += txt(W * .7, H * .5, 'out = 3 × in + 1', {anchor: 'middle', size: n ? 18 : 24, fill: 'var(--fam)'}) + txt(W * .7, H * .5 + 30, 'the frame rule from 201', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    read = cell('Each step', '+3') + cell('Rule', k > .5 ? '3x + 1' : '?') + cell('In 10', k > .5 ? 31 : '?', true) + cell('Check 4', '3 × 4 + 1 = 13');
    label = 'A table where 4 gives 13, 5 gives 16, 6 gives 19: the rule is 3 times in plus 1, so 10 gives 31.';
  } else if (step === 'noformula') {
    const k = clamp(p / .6), rows = [['Mon', '6'], ['Tue', '8'], ['Wed', '5'], ['Thu', '9']], tx = W * .14, ty = H * .2, rh = n ? 26 : 34;
    s += txt(tx, ty, 'day → boats in harbor (009)', {size: sz, fill: 'var(--quiet)'});
    rows.forEach(([d, b], i) => { if (k < i / 4) return; s += txt(tx, ty + (i + 1) * rh, d, {size: n ? 15 : 18}) + txt(tx + 70, ty + (i + 1) * rh, '→ ' + b, {size: n ? 15 : 18, fill: 'var(--amt)'}); });
    s += txt(W * .6, H * .42, 'no formula,', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--ink)'}) + txt(W * .6, H * .42 + (n ? 24 : 30), 'still a function:', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--ink)'}) + txt(W * .6, H * .42 + (n ? 48 : 60), 'one day, one count', {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--fam)'});
    read = cell('Input', 'a day') + cell('Output', 'a count') + cell('Formula?', 'none') + cell('Function?', 'yes', true);
    label = 'A table pairing each day with a count of boats: no formula, but still a function.';
  } else if (step === 'names') {
    const cx = W / 2, y = H * .45, fs = n ? 30 : 42;
    s += txt(cx, y, 'f(x) = 2x + 1', {anchor: 'middle', size: fs, fill: 'var(--ink)'});
    const lab = (dx, dy, t, c) => seg(cx + dx, y + (dy > 0 ? 10 : -fs * .8), cx + dx, y + dy, c, 1.1) + txt(cx + dx, y + dy + (dy > 0 ? 16 : -6), t, {anchor: 'middle', size: n ? 11 : 14, fill: c});
    s += lab(-fs * 2.3, -60, 'the machine\'s name', 'var(--fam)') + lab(-fs * 1.75, 50, 'input', 'var(--rate)') + lab(fs * 1.3, -60, 'the rule: output', 'var(--amt)');
    s += txt(cx, H * .88, 'all allowed inputs: domain · all outputs: range', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    read = cell('Machine', 'function') + cell('What goes in', 'input, x') + cell('What comes out', 'output, f(x)', true) + cell('Inputs / outputs', 'domain / range');
    label = 'f of x equals 2x plus 1, with f labelled as the name, x as the input and 2x plus 1 as the rule for the output.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '204', title: 'A machine for numbers', real: 'Functions',
  intro: 'A function is a dependable machine: put a number in, get exactly one number out, the same one every time. Rules, tables and graphs are three ways of describing the same machine.',
  remember: ['201', 'What is 3n + 1 when n = 5?', [['16', 1], ['35', 0], ['9', 0]], '3 × 5 + 1 = 16. A rule with a letter is already a machine: feed it n, it hands back 3n + 1.'],
  cards: [
    ['machine', 'hook', 1.5, 'The scene', 'The machine on the bench', '<p>The workshop has a box with a funnel on top and a chute on the side. Drop in 1 and out comes 3. Drop in 2, out comes 5. 3 gives 7.</p><p>Inside, it doubles the number and adds 1. It never surprises you.</p>'],
    ['machine', 'rule', 1.3, 'Naming the machine', 'f(x) = 2x + 1', '<p>Give the machine a name, f, and call whatever goes in x. Its rule is <b>f(x) = 2x + 1</b>.</p><p>Read f(3) as "f of 3": what the machine gives for 3. f(3) = 7.</p>'],
    ['machine', 'graph', 1.3, 'Machine to picture', 'Every pair is a dot', '<p>Each trip through the machine gives a pair (in, out). Plot the pairs the way 009 plotted the tide: (0, 1), (1, 3), (2, 5)…</p><p>The table, the rule and the graph are three views of one machine.</p>'],
    ['machine', 'one', 1.2, 'The one rule', 'Same in, same out', '<p>A machine that gives 7 for 3 today and 9 for 3 tomorrow is broken. A <b>function</b> must give exactly one output for each input, every time.</p>'],
    ['machine', 'many', 1.2, 'But sharing is fine', 'Many in, one out', '<p>A saw that rounds boards to the nearest 10 cm sends 18 and 23 both to 20. That\'s allowed.</p><p>Several inputs may share an output. One input may never have two.</p>'],
    ['tide', 'tide', 1.3, 'A machine from 009', 'The tide machine', '<p>The tide graph is a machine too: feed in a time, out comes one height.</p><p>Slide an upright line along the curve: it always hits exactly once. That\'s how a graph shows it\'s a function.</p>'],
    ['tide', 'guess', 1, 'Your guess first', 'Run it backwards', '<p>Now run the tide machine backwards. Feed in a height, 2 m. What comes out?</p>', {id: 'back', correct: 'several', opts: [['one', 'One time'], ['several', 'Several times'], ['none', 'No time at all']], ok: 'Yes. The water passes 2 m four times a day, so the backward machine would need four outputs.', no: 'Not quite. The water passes 2 m four times a day, so the backward machine would need several outputs.'}],
    ['tide', 'reverse', 1.4, 'Not every machine runs backwards', 'One height, four times', '<p>A level line at 2 m crosses the tide curve four times. The backward machine would have to give four answers for one input. It isn\'t a function.</p><p>Every function runs forwards. Only some run backwards.</p>'],
    ['chain', 'chain', 1.4, 'Chains of machines', 'Order matters', '<p>Feed one machine\'s output into the next. Double then add 1 turns 3 into 7. Add 1 then double turns 3 into 8.</p><p>Same two machines, different order, different machine. Order mattered in 109 too.</p>'],
    ['chain', 'try', 1.2, 'Try it', 'Guess the rule', '<p>Before you scroll: a machine turns 4 into 13, 5 into 16 and 6 into 19. What does 10 become?</p><p>Each step in adds 3 out, and 3 × 4 + 1 = 13. So the rule is 3x + 1, and 10 gives 31.</p>', null, 'try'],
    ['chain', 'history', 1.2, 'A little history', 'From curves to any rule', '<p>Leibniz used the word "function" in 1673 for quantities tied to a curve. Euler wrote f(x) in 1734.</p><p>By 1837 Dirichlet allowed any rule at all, as long as each x gets one y. He even described a function that jumps between 0 and 1 everywhere.</p>'],
    ['chain', 'noformula', 1.2, 'Where the picture stops', 'No gears required', '<p>The machine picture suggests a formula humming inside. It doesn\'t need one: a table pairing each day with the boats in harbor is a function.</p><p>College students often believe a function must have a formula. All it needs is one output per input.</p>'],
    ['chain', 'names', 1.1, 'Now the real names', 'Functions', '<p>The machine is a <b>function</b>; what goes in is the <b>input</b>, what comes out the <b>output</b>. The allowed inputs make the <b>domain</b>, the outputs the <b>range</b>. Chaining machines is <b>composition</b>.</p>']
  ],
  sheets: [['machine', '204A'], ['tide', '204B'], ['chain', '204C']],
  prac: [
    ['For f(x) = 3x − 2, find f(5) and f(0).', ['Swap 5 in: 3 × 5 − 2.', '15 − 2 = <b>13</b>.', 'Swap 0 in: 3 × 0 − 2 = <b>−2</b> (below zero: node 105).']],
    ['A machine doubles a number, then subtracts 3. What input gives 11?', '<b>7.</b> Undo the steps backwards: 11 + 3 = 14, then 14 ÷ 2 = 7. Check: 2 × 7 − 3 = 11.'],
    ['Is "person → birthday" a function? Is "birthday → person"?', '<b>Yes; no.</b> Each person has one birthday. But one birthday belongs to many people, so the backward machine would give many outputs.']
  ],
  names: [['The dependable machine', 'A function.'], ['What goes in / comes out', 'Input x / output f(x).'], ['"f of 3"', 'f(3), the output for input 3.'], ['All allowed inputs / all outputs', 'The domain / the range.'], ['An upright line hits the graph once', 'The vertical line test.'], ['The machine run backwards', 'The inverse; only some functions have one.'], ['One machine feeding the next', 'Composition, written f(g(x)).']],
  sources: [
    ['MacTutor, the function concept (Leibniz, Euler, Dirichlet)', 'https://mathshistory.st-andrews.ac.uk/HistTopics/Functions/'],
    ['History of the function concept', 'https://en.wikipedia.org/wiki/History_of_the_function_concept'],
    ['Even 1990, prospective teachers and the function concept', 'https://jwilson.coe.uga.edu/situations/Framework%20Folder/Framework.Jan08/articles/Even1990.pdf'],
    ['Viirman, the function concept and university teaching (discusses Vinner & Dreyfus 1989)', 'https://ncm.gu.se/wp-content/uploads/2020/06/15_4_005024_viirman.pdf']
  ],
  outro: 'Next door: 205 A steady rate looks at the straightest machines, and 401 Two things changing together starts calculus with them.'
};
buildPage(PAGE);
