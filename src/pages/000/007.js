/* ---------- 007 What comes next?: scenes ---------- */
const S = {};
const CORE = ['red', 'red', 'blue', 'yel'];                 /* the harbour's repeating signal line */
const ropes = n => 2 * n + 1;                              /* triangles of rope along the pier: 3, 5, 7, … */
const choose = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return Math.round(r); };
const moser = k => choose(k, 4) + choose(k, 2) + 1;        /* regions from joining k points on a circle */
/* a chain of n rope triangles starting at (x, y), side s */
function chain(x, y, n, s, o = {}) {
  let g = ''; const h = s * .866;
  for (let i = 0; i < n; i++) {
    const a = [x + i * s, y], b = [x + (i + 1) * s, y], c = [x + (i + .5) * s, y - h];
    if (i === 0) g += seg(...a, ...c, o.col || 'var(--wood)', 3);
    g += seg(...c, ...b, o.col || 'var(--wood)', 3) + seg(...a, ...b, o.col || 'var(--wood)', 3);
  }
  return g;
}

S.flags = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), per = n ? 8 : 16, fw = (W - 40) / per, shown = Math.min(16, Math.floor(k * 17)), y0 = H * .26;
    s += HB.water(W, H * .86, H, p * 4);
    s += seg(14, y0 - 10, W - 14, y0 - 10, 'var(--ink)', 1.4);
    for (let i = 0; i < shown; i++) { const row = Math.floor(i / per), x = 20 + (i % per) * fw, y = y0 + row * (fw * .9 + 30); s += HB.flag(x + fw * .1, y, fw * .8, fw * .6, CORE[i % 4]) + txt(x + fw / 2, y + fw * .6 + 16, String(i + 1), {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}); }
    if (k > .9) s += txt(W / 2, H * .7, 'flag 50: 50 = 12 × 4 + 2, so it is the 2nd flag of the block: red', {anchor: 'middle', size: n ? 11 : 15, fill: 'var(--amt)'});
    s += txt(W / 2, H * .12, k > .9 ? 'red, red, blue, yellow … over and over' : 'the harbour flies its signal flags in a row…', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
    read = cell('Block', 'R R B Y') + cell('Block length', '4') + cell('Flags shown', String(shown)) + cell('Flag 50', k > .9 ? 'red' : '…', true);
    label = 'A line of signal flags repeating red, red, blue, yellow; flag 50 is the second flag of a block, so it is red.';
  } else if (step === 'grow') {
    const k = clamp(p / .8), shown = Math.min(4, Math.floor(k * 4.99)), sd = n ? 26 : 38, y = H * .5;
    s += seg(0, y + 6, W, y + 6, 'var(--wood)', 2) + HB.planks(0, W, y + 6, Math.round(W / 40));
    let x = n ? 12 : W * .06;
    for (let m = 1; m <= shown; m++) { s += chain(x, y, m, sd) + txt(x + m * sd / 2, y + 32, `${m}: ${ropes(m)} ropes`, {anchor: 'middle', size: n ? 10 : 13, fill: 'var(--ink)'}); x += m * sd + (n ? 16 : 30); }
    if (shown >= 3) s += txt(W / 2, H * .18, '3, 5, 7, 9 …: each new triangle adds 2 ropes', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--amt)'});
    read = cell('Triangles', shown ? String(shown) : '…') + cell('Ropes', shown ? String(ropes(shown)) : '…') + cell('Each new one', '+2 ropes', true) + cell('Pattern', 'growing');
    label = 'Chains of rope triangles along the pier: 1 triangle uses 3 ropes, 2 use 5, 3 use 7, 4 use 9.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .75) : 0, sd = Math.min((W - 30) / 10.5, n ? 30 : 40), y = H * .44, x0 = (W - 10 * sd) / 2;
    s += chain(x0, y, 10, sd);
    s += txt(W / 2, y + 26, '10 triangles: 21 ropes', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--ink)'});
    if (!rev) {
      s += txt(W / 2, H * .16, 'how many ropes for 20 triangles?', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
      read = cell('1 triangle', '3') + cell('10 triangles', '21') + cell('Each adds', '2') + cell('20 triangles', '?', true);
      label = 'A chain of 10 rope triangles uses 21 ropes; the number for 20 triangles is the question.';
    } else {
      /* two copies of 10 overlap at the joining rope */
      const y2 = H * .72, sd2 = Math.min((W - 30) / 20.5, n ? 16 : 22), x2 = (W - 20 * sd2) / 2;
      s += chain(x2, y2, 10, sd2, {col: 'var(--fam)'}) + chain(x2 + 10 * sd2, y2, 10, sd2, {col: 'var(--rate)'});
      if (k > .3) s += `<circle cx="${f1(x2 + 10 * sd2)}" cy="${f1(y2 - sd2 * .43)}" r="${f1(sd2 * .8)}" fill="none" stroke="var(--amt)" stroke-width="2"/>` + txt(x2 + 10 * sd2, y2 + 24, 'this rope is shared, not doubled', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--amt)'});
      const lines = ['1 starting rope + 2 per triangle', 'ropes = 2 × triangles + 1', '20 triangles: 2 × 20 + 1 = 41'];
      lines.forEach((t, i) => { if (k > .2 + i * .25) s += txt(W / 2, H * .12 + i * (n ? 18 : 24), t, {anchor: 'middle', size: n ? 12 : 16, fill: i === 2 ? 'var(--amt)' : 'var(--ink)'}); });
      const gv = G['007-twenty'];
      if (k > .95 && gv && gv !== '41') s += txt(W / 2, H * .94, gv === '42' ? 'Doubling 21 counts the joining rope twice.' : 'Each triangle needs 2, plus 1 to start: 41.', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('Rule', '2n + 1') + cell('20 triangles', k > .7 ? '41' : '…', true) + cell('Doubling 21', '42 (+1)') + cell('100 triangles', '201');
      label = 'Ropes equal 2 times triangles plus 1, so 20 triangles need 41 ropes; doubling the 21 ropes of 10 triangles counts the shared rope twice.';
    }
  }
  return {svg: s, read, label};
};

S.kinds = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step === 'two') {
    const k = clamp(p / .8), terms = Math.min(8, 1 + Math.floor(k * 8)), add = Array.from({length: 8}, (_, i) => 3 + 2 * i), mul = Array.from({length: 8}, (_, i) => 3 * 2 ** i);
    const bx = n ? 30 : W * .08, by = H * .86, bw = n ? W - 50 : W * .6, bh = H * .64, cw = bw / 8, Y = v => by - v / 384 * bh;
    s += seg(bx, by, bx + bw, by, 'var(--ink)', 1.2);
    for (let i = 0; i < terms; i++) {
      const x = bx + i * cw;
      s += `<rect x="${f1(x + cw * .1)}" y="${f1(Y(add[i]))}" width="${f1(cw * .35)}" height="${f1(by - Y(add[i]))}" fill="var(--rate)" fill-opacity=".5"/><rect x="${f1(x + cw * .5)}" y="${f1(Y(mul[i]))}" width="${f1(cw * .35)}" height="${f1(by - Y(mul[i]))}" fill="var(--amt)" fill-opacity=".5"/>`;
      s += txt(x + cw * .5, by + 14, String(i + 1), {anchor: 'middle', size: n ? 9 : 11, fill: 'var(--quiet)'});
      if (i === terms - 1) s += txt(x + cw * .68, Y(mul[i]) - 6, String(mul[i]), {anchor: 'middle', size: n ? 10 : 13, fill: 'var(--amt)'}) + txt(x + cw * .28, Y(add[i]) - 6, String(add[i]), {anchor: 'middle', size: n ? 10 : 13, fill: 'var(--rate)'});
    }
    const tx = n ? 12 : W * .72, ty = n ? H * .1 : H * .22, rh = n ? 18 : 28;
    [['add 2 each time:', 'var(--rate)'], ['3, 5, 7, 9, …', 'var(--rate)'], ['double each time:', 'var(--amt)'], ['3, 6, 12, 24, …', 'var(--amt)']].forEach(([t, c], i) => s += txt(tx + (n && i % 2 ? 130 : 0), ty + (n ? Math.floor(i / 2) : i) * rh, t, {size: n ? 12 : 15, fill: c}));
    read = cell('Adding 2', add[terms - 1] + ' by term ' + terms) + cell('Doubling', mul[terms - 1] + ' by term ' + terms, true) + cell('Adding', 'steady') + cell('Doubling', 'runs away');
    label = `Two sequences starting at 3: adding 2 each time reaches ${add[terms - 1]} by term ${terms}, while doubling reaches ${mul[terms - 1]}.`;
  } else if (step === 'shape') {
    const k = clamp(p / .8), rows = Math.min(5, 1 + Math.floor(k * 5)), r = n ? 9 : 12, bx = n ? W * .3 : W * .22, by = H * .78;
    for (let row = 0; row < rows; row++) for (let j = 0; j <= row; j++) { const cx = bx + (j - row / 2) * r * 2.1, cy = by - (rows - 1 - row) * r * 1.85; s += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${r}" ry="${f1(r * .9)}" fill="var(--wood)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.2"/>`; }
    const tri = Array.from({length: 6}, (_, i) => (i + 1) * (i + 2) / 2);
    const tx = n ? W * .56 : W * .5, ty = H * .24, rh = n ? 20 : 30;
    s += txt(tx, ty, 'barrels stacked in a triangle:', {size: n ? 12 : 15, fill: 'var(--quiet)'}) + txt(tx, ty + rh, tri.slice(0, rows).join(', ') + (rows < 6 ? ', …' : ''), {size: n ? 14 : 18, fill: 'var(--amt)'});
    if (k > .8) s += txt(tx, ty + 2.2 * rh, 'each row adds one more barrel', {size: n ? 12 : 15, fill: 'var(--ink)'}) + txt(tx, ty + 3.2 * rh, 'row 10: 10 × 11 ÷ 2 = 55', {size: n ? 12 : 15, fill: 'var(--rate)'});
    read = cell('Rows', String(rows)) + cell('Barrels', String(tri[rows - 1]), true) + cell('Adds', 'one more') + cell('10 rows', '55');
    label = `Barrels stacked in a triangle on the dock: ${rows} rows hold ${tri[rows - 1]} barrels; the triangular numbers go 1, 3, 6, 10, 15.`;
  } else if (step === 'fib') {
    const k = clamp(p / .8), fib = [1, 1]; while (fib.length < 12) fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    const shown = Math.min(12, 2 + Math.floor(k * 11)), tx = n ? 12 : W * .08, ty = H * .2;
    s += txt(tx, ty, fib.slice(0, shown).join(', '), {size: n ? 14 : 20, fill: 'var(--amt)'});
    s += txt(tx, ty + (n ? 24 : 34), 'each number is the two before it, added', {size: n ? 12 : 15, fill: 'var(--ink)'});
    if (shown > 3) s += txt(tx, ty + (n ? 46 : 64), `${fib[shown - 1]} ÷ ${fib[shown - 2]} = ${(fib[shown - 1] / fib[shown - 2]).toFixed(3)}`, {size: n ? 13 : 17, fill: 'var(--rate)'});
    /* squares whose sides follow the sequence */
    const u = Math.min(W * (n ? .02 : .016), H * .016), ox = W * (n ? .42 : .62), oy = H * .62; let x = ox, y = oy, dir = 0;
    const sq = Math.min(shown, 8);
    let minx = 0, miny = 0; const pos = [];
    let bx0 = 0, by0 = 0, bx1 = 1, by1 = 1; pos.push([0, 0, 1]);
    for (let i = 1; i < sq; i++) { const f = fib[i]; let px, py; if (dir === 0) { px = bx1; py = by0; } else if (dir === 1) { px = bx0; py = by1; } else if (dir === 2) { px = bx0 - f; py = by0; } else { px = bx0; py = by0 - f; } pos.push([px, py, f]); bx0 = Math.min(bx0, px); by0 = Math.min(by0, py); bx1 = Math.max(bx1, px + f); by1 = Math.max(by1, py + f); dir = (dir + 1) % 4; }
    pos.forEach(([px, py, f], i) => s += `<rect x="${f1(ox + (px - bx0) * u - (bx1 - bx0) * u / 2)}" y="${f1(oy + (py - by0) * u - (by1 - by0) * u / 2)}" width="${f1(f * u)}" height="${f1(f * u)}" fill="${i % 2 ? 'var(--fam)' : 'var(--rate)'}" fill-opacity=".2" stroke="var(--ink)" stroke-width="1"/>`);
    read = cell('Rule', 'add the last two') + cell('Term ' + shown, String(fib[shown - 1]), true) + cell('Ratio', shown > 3 ? (fib[shown - 1] / fib[shown - 2]).toFixed(3) : '…') + cell('Heads to', '1.618…');
    label = `The Fibonacci numbers, each the sum of the two before: ${fib.slice(0, shown).join(', ')}; the ratio of neighbours approaches 1.618.`;
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), tx = n ? 12 : W * .1, ty = H * .24, rh = n ? 24 : 34;
    [['4, 7, 10, 13, …', 'var(--ink)', 0], ['adds 3 each time', 'var(--rate)', .2], ['term 100 = 4 + 99 jumps of 3', 'var(--rate)', .45], ['= 4 + 297 = 301', 'var(--amt)', .7]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 14 : 19, fill: c}); });
    s += HB.crate(W * (n ? .7 : .7), H * .62, n ? 40 : 56, {label: '100'});
    read = cell('Start', '4') + cell('Step', '+3') + cell('Jumps to term 100', '99') + cell('Term 100', k > .7 ? '301' : '…', true);
    label = 'The sequence 4, 7, 10, 13 adds 3 each time, so term 100 is 4 plus 99 jumps of 3: 301.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .16;
    const rows = [['1202', 'Leonardo of Pisa (Fibonacci) asks in Liber Abaci how many pairs of rabbits one pair produces in a year, if every grown pair breeds a new pair each month', 'var(--amt)'], ['1 1 2 3 5 8', 'The answers grow by adding the last two months: the sequence later named after him', 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .35) return; const parts = wrapS(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 120), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 14 : 22); });
    if (k > .7) { const fib = [1, 1, 2, 3, 5, 8]; fib.forEach((f, i) => { const x = (n ? 20 : W * .12) + i * (n ? 56 : 90), yy = H * .82; for (let j = 0; j < Math.min(f, 8); j++) s += `<ellipse cx="${f1(x + (j % 4) * 10)}" cy="${f1(yy - Math.floor(j / 4) * 10)}" rx="5" ry="4" fill="var(--quiet)" fill-opacity=".5"/>`; s += txt(x + 14, yy + 20, 'month ' + (i + 1), {anchor: 'middle', size: n ? 9 : 11, fill: 'var(--quiet)'}); }); }
    read = cell('Book', 'Liber Abaci') + cell('Year', '1202', true) + cell('Puzzle', 'rabbit pairs') + cell('Rule', 'add the last two');
    label = 'Fibonacci\'s rabbit puzzle from Liber Abaci, 1202: the pairs each month go 1, 1, 2, 3, 5, 8.';
  } else if (step === 'break') {
    const k = clamp(p / .8), pts = Math.min(6, 1 + Math.floor(k * 6)), cx = W * (n ? .3 : .24), cy = H * .5, r = Math.min(W * (n ? .24 : .16), H * .3);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="var(--rate)" fill-opacity=".06" stroke="var(--ink)" stroke-width="1.6"/>`;
    const P = Array.from({length: pts}, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / pts + .3; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
    for (let i = 0; i < pts; i++) for (let j = i + 1; j < pts; j++) s += seg(...P[i], ...P[j], 'var(--amt)', 1.2, '', .8);
    P.forEach(q => s += dot(...q, 'var(--ink)', 4));
    const tx = n ? W * .58 : W * .5, ty = H * .2, rh = n ? 20 : 28;
    s += txt(tx, ty, 'points on a circle, all joined:', {size: n ? 11 : 15, fill: 'var(--quiet)'});
    for (let m = 1; m <= pts; m++) s += txt(tx, ty + m * rh, `${m} point${m > 1 ? 's' : ''}: ${moser(m)} region${moser(m) > 1 ? 's' : ''}`, {size: n ? 12 : 16, fill: m === 6 ? 'var(--no)' : 'var(--ink)'});
    if (pts === 6) s += txt(tx, ty + 7.2 * rh, n ? 'not 32!' : 'not 32: a few terms don\'t prove a rule', {size: n ? 11 : 14, fill: 'var(--no)'});
    read = cell('Points', String(pts)) + cell('Regions', String(moser(pts)), true) + cell('Looks like', 'doubling') + cell('6 points', '31, not 32');
    label = `Points on a circle joined by every chord: 1, 2, 4, 8, 16 regions look like doubling, but 6 points give 31. With ${pts} points there are ${moser(pts)}.`;
  } else if (step === 'names') {
    const tx = n ? 12 : W * .08, ty = H * .16, rh = n ? 24 : 34;
    [['5, 9, 13, 17, …: a sequence; 13 is its 3rd term', 'var(--ink)'], ['adds the same: arithmetic (common difference 4)', 'var(--rate)'], ['multiplies the same: geometric (common ratio)', 'var(--amt)'], ['next from the last: a recursive rule', 'var(--fam)'], ['term n = 4n + 1: an explicit rule', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh * (n ? 1.3 : 1.1), t, {size: n ? 12 : 16, fill: c}));
    read = cell('List with a rule', 'sequence') + cell('Same step', 'arithmetic', true) + cell('Same factor', 'geometric') + cell('Term n directly', 'explicit rule');
    label = 'The real names: sequence and term, arithmetic and geometric sequences, recursive and explicit rules.';
  }
  return {svg: s, read, label};
};
function wrapS(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '007', title: 'What comes next?', real: 'Patterns and sequences',
  intro: 'A pattern is a rule that makes each step from the ones before. Find the rule and you can jump straight to the 50th or the 100th step without drawing them all. But be careful: a few steps can look like a rule that isn\'t there.',
  remember: ['002', 'The crates are counted 3, 6, 9, 12. What comes next?', [['13', 0], ['15', 1], ['24', 0]], 'Counting in threes: 15. Skip counting is the simplest growing pattern.'],
  cards: [
    ['flags', 'hook', 1.6, 'The scene', 'The signal line', '<p>The harbour flies its flags in a row: red, red, blue, yellow, then red, red, blue, yellow again, over and over.</p><p>Which colour is the 50th flag? Don\'t count to 50. The block is 4 long, and 50 = 12 × 4 + 2, so flag 50 is the 2nd in its block: red.</p>'],
    ['flags', 'grow', 1.3, 'Growing patterns', 'Rope triangles', '<p>Along the pier, ropes are laid in a chain of triangles. 1 triangle takes 3 ropes, 2 take 5, 3 take 7.</p><p>Each new triangle shares a rope with the last one, so it only adds 2.</p>'],
    ['flags', 'guess', 1, 'Your guess first', 'Twenty triangles', '<p>A chain of 10 triangles uses 21 ropes.</p><p>How many ropes does a chain of 20 triangles use?</p>', {id: 'twenty', correct: '41', opts: [['42', '42 (twice 21)'], ['41', '41'], ['40', '40 (2 per triangle)'], ['60', '60 (3 per triangle)']], ok: 'Yes: 1 to start, then 2 for each triangle: 2 × 20 + 1 = 41.', no: 'Not quite. It\'s 41: 1 to start, then 2 for each of the 20 triangles.'}],
    ['flags', 'reveal', 1.4, 'Find the rule', 'One to start, two each', '<p>Count it this way: 1 starting rope, then 2 more for every triangle. Ropes = 2 × triangles + 1, so 20 triangles need 41.</p><p>Doubling 21 gives 42: put two chains of 10 end to end and the joining rope gets counted twice. In a classic study, students often slipped into this doubling shortcut even right after counting correctly.</p>'],
    ['kinds', 'two', 1.3, 'Two kinds of growth', 'Adding or multiplying', '<p>Start at 3. Add 2 each time: 3, 5, 7, 9. Double each time: 3, 6, 12, 24.</p><p>For a few steps they look similar. By the 8th step, adding has reached 17 and doubling has reached 384. Multiplying patterns run away (209 is all about that).</p>'],
    ['kinds', 'shape', 1.3, 'Shape numbers', 'Barrels on the dock', '<p>Stack barrels in a triangle: 1, then 3, 6, 10, 15. Each new row adds one more barrel than the last.</p><p>These are the triangular numbers. Ten rows hold 10 × 11 ÷ 2 = 55: two copies of the stack fit together into a 10 × 11 rectangle.</p>'],
    ['kinds', 'fib', 1.3, 'Using the last two', 'Fibonacci numbers', '<p>Some rules look further back. Start 1, 1, and make each number the sum of the two before: 1, 1, 2, 3, 5, 8, 13, 21, …</p><p>Divide each number by the one before and the answers settle toward 1.618…, the golden ratio from 307.</p>'],
    ['kinds', 'try', 1.3, 'Try it', 'The 100th term', '<p>Before you scroll: 4, 7, 10, 13, … What is the 100th term?</p><p>It adds 3 each time. Getting from the 1st term to the 100th takes 99 jumps, so it is 4 + 99 × 3 = 301.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'Rabbits in 1202', '<p>In 1202 Leonardo of Pisa, known as Fibonacci, asked in his book <i>Liber Abaci</i>: one pair of rabbits, each grown pair breeding a new pair every month. How many pairs after a year?</p><p>The monthly answers go 1, 1, 2, 3, 5, 8, …, each the sum of the two before: the numbers now named after him.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'A pattern that lies', '<p>Put points on a circle and join every pair. The regions go 1, 2, 4, 8, 16. Surely 32 next?</p><p>With 6 points there are 31. Leo Moser used this to warn that a few terms never prove a rule; only a reason does.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Sequences', '<p>A list made by a rule is a <b>sequence</b>; each entry is a <b>term</b>. Adding the same amount each time makes an <b>arithmetic sequence</b> (the <b>common difference</b>); multiplying by the same amount makes a <b>geometric sequence</b> (the <b>common ratio</b>). A rule that builds each term from the last is <b>recursive</b>; one that gives term n directly, like 2n + 1, is an <b>explicit</b> or <b>nth-term</b> rule.</p>']
  ],
  sheets: [['flags', '007A'], ['kinds', '007B'], ['hist', '007C']],
  prac: [
    ['Find a rule for 5, 9, 13, 17, … and use it to find the 50th term.', ['It adds 4 each time, so the rule is 4n + something.', 'Term 1 is 5 = 4 × 1 + 1, so the rule is 4n + 1.', 'Term 50 = 4 × 50 + 1 = <b>201</b>.']],
    ['What comes next in 2, 6, 18, 54, …?', '<b>162.</b> Each term is 3 times the one before.'],
    ['Add up 1 + 2 + 3 + … + 50.', '<b>1,275.</b> Pair them: 1 + 50, 2 + 49, … make 25 pairs of 51, and 25 × 51 = 1,275.']
  ],
  names: [['A list made by a rule', 'A sequence.'], ['One entry', 'A term.'], ['Adds the same each time', 'An arithmetic sequence (common difference).'], ['Multiplies by the same each time', 'A geometric sequence (common ratio).'], ['Built from the last term(s)', 'A recursive rule.'], ['Gives term n directly', 'An explicit (nth-term) rule.'], ['1, 3, 6, 10, …', 'The triangular numbers.']],
  sources: [
    ['Stacey (1989): finding and using patterns in linear generalising problems (the whole-object error)', 'https://link.springer.com/article/10.1007/BF00579460'],
    ['Moser\'s circle problem: 1, 2, 4, 8, 16, 31', 'https://en.wikipedia.org/wiki/Moser%27s_circle_problem'],
    ['MathWorld: circle division by chords', 'https://mathworld.wolfram.com/CircleDivisionbyChords.html'],
    ['MacTutor: Fibonacci and Liber Abaci (1202)', 'https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/']
  ],
  outro: 'Next door: 212 Adding up patterns writes formulas for sequences and their sums, 201 A box for an unknown turns pattern rules into algebra, and 501 Adding up forever asks what happens when the adding never stops.'
};
buildPage(PAGE);
