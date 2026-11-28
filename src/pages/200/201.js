/* ---------- 201 A box for an unknown: scenes ---------- */
const S = {};
const SIDE = 90;   /* each shelf unit needs 4 shelf boards of length b and 2 sides of 90 cm */
const total = b => 4 * b + 2 * SIDE;

S.bench = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  const bx0 = n ? 14 : 30, bx1 = W - (n ? 14 : 30), by = H * .78;
  if (step === 'hook' || step === 'changes') {
    const b = step === 'hook' ? (p < .45 ? null : lerp(60, 60, 0)) : Math.round(lerp(40, 100, (1 - Math.cos(clamp(p / .85) * Math.PI)) / 2));
    const L = b == null ? 60 : b, show = b != null, pc = Math.min(W * .5 / 100, H * .46 / SIDE), base = by - 2, w = L * pc, h = SIDE * pc, cx = W * .44, xl = cx - w / 2, bh = n ? 8 : 11;
    s += WS.bench(bx0, bx1, by, {leg: H * .2});
    s += WS.board(xl - 9, base - h, 9, h, {}) + WS.board(xl + w, base - h, 9, h, {});
    for (let i = 0; i < 4; i++) s += WS.board(xl, base - h * (i + .5) / 4 - bh / 2, w, bh, {hatch: !show});
    s += WS.bracket(xl, xl + w, base + 26, show ? `b = ${L} cm` : 'b = ?', {below: true, size: sz, col: show ? 'var(--amt)' : 'var(--quiet)'});
    s += txt(xl + w + 16, base - h / 2, '90', {size: sz, fill: 'var(--quiet)'});
    s += txt(W / 2, H * .14, '4b + 180', {anchor: 'middle', size: n ? 26 : 34, fill: 'var(--fam)'});
    s += txt(W / 2, H * .14 + (n ? 26 : 32), show ? `= 4 × ${L} + 180 = ${total(L)} cm of wood` : 'written down before anyone measured the wall', {anchor: 'middle', size: n ? 13 : 16, fill: show ? 'var(--amt)' : 'var(--quiet)'});
    if (step === 'hook') s += WS.maker(W - (n ? 30 : 60), by, n ? 56 : 76, {point: true});
    read = cell('Shelf boards', '4 × b') + cell('Sides', '2 × 90') + cell('b', show ? L + ' cm' : '?', !show) + cell('Wood needed', show ? total(L) + ' cm' : '4b + 180', show);
    label = show ? `Four shelf boards of ${L} centimetres and two 90 centimetre sides: ${total(L)} centimetres of wood.` : 'Four shelf boards of unknown length b and two 90 centimetre sides.';
  } else if (step === 'box') {
    const s0 = Math.min(W * .16, H * .2, 90), x = W * .18, y = H * .38, k = clamp((p - .15) / .5);
    s += WS.box(x, y, s0, 'b', {val: k > .5 ? 60 : null});
    if (k < .5) s += txt(x + s0 / 2, y - s0 * .5, '60', {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--amt)', op: 1 - k * 2}) + seg(x + s0 / 2, y - s0 * .4, x + s0 / 2, y - 12, 'var(--amt)', 1.2, '3 3', 1 - k * 2);
    const ex = W * .6;
    s += txt(ex, y + s0 * .2, '4 × b + 180', {anchor: 'middle', size: n ? 22 : 28, fill: 'var(--ink)'});
    if (k > .5) s += txt(ex, y + s0 * .2 + (n ? 34 : 44), '4 × 60 + 180', {anchor: 'middle', size: n ? 20 : 26, fill: 'var(--amt)'}) + txt(ex, y + s0 * .2 + (n ? 66 : 84), '= 420', {anchor: 'middle', size: n ? 20 : 26, fill: 'var(--amt)'});
    read = cell('The letter b', 'a box') + cell('Inside', k > .5 ? 60 : '?', true) + cell('Swap it in', '4 × 60 + 180') + cell('Value', k > .5 ? 420 : '…');
    label = 'A box labelled b gets the number 60 dropped in; 4 times b plus 180 becomes 420.';
  } else if (step === 'like') {
    const k = ease((p - .1) / .5), bh = n ? 20 : 28, u = (W - 80) / 6.4, y1 = H * .26, y2 = H * .62;
    for (let i = 0; i < 5; i++) s += WS.board(30 + lerp(i < 3 ? i * (u + 8) : i * (u + 8) + 16, i * u, k), y1, u, bh, {col: 'var(--wood)', label: 'b', size: n ? 13 : 16});
    s += txt(W / 2, y1 - 16, k > .9 ? '3b + 2b = 5b' : '3b + 2b', {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--amt)'});
    for (let i = 0; i < 3; i++) s += WS.board(30 + i * (u + 6), y2, u, bh, {label: 'b', size: n ? 13 : 16});
    for (let i = 0; i < 2; i++) s += WS.board(30 + 3 * (u + 6) + 16 + i * (u * .6 + 6), y2, u * .6, bh, {col: 'var(--rate)', label: 's', size: n ? 13 : 16});
    s += txt(W / 2, y2 - 16, '3b + 2s stays 3b + 2s', {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--ink)'}) + txt(W / 2, y2 + bh + 30, 'different lengths: you can\'t merge them into one count', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('3b + 2b', k > .9 ? '5b' : '…', true) + cell('3b + 2s', 'stays') + cell('Same letter', 'same length') + cell('Real name', 'like terms');
    label = 'Five boards of length b line up as 5b; three b boards and two shorter s boards cannot be merged.';
  } else if (step === 'times') {
    const bl = Math.min(W * .2, 130), bh = n ? 20 : 28, y1 = H * .3, y2 = H * .64, k = ease((p - .1) / .5);
    for (let i = 0; i < 4; i++) s += WS.board(30 + i * bl, y1, bl, bh, {label: 'b', size: n ? 13 : 16, op: i === 0 ? 1 : k});
    s += WS.bracket(30, 30 + 4 * bl * k + 1, y1 + bh + 18, k > .9 ? '4b means 4 × b' : '', {below: true, size: sz});
    s += WS.board(30, y2, bl, bh, {label: 'b', size: n ? 13 : 16}) + WS.board(30 + bl, y2, 18, bh, {col: 'var(--rate)'}) + txt(30 + bl + 26, y2 + bh / 2 + 5, '← a 4 cm offcut', {size: n ? 11 : 13, fill: 'var(--quiet)'});
    s += WS.bracket(30, 30 + bl + 18, y2 + bh + 18, 'b + 4', {below: true, size: sz, col: 'var(--rate)'});
    read = cell('4b', '4 × b', true) + cell('b + 4', 'b plus 4') + cell('If b = 60', `240 vs 64`) + cell('Number by a letter', 'multiply');
    label = 'Four b boards end to end show 4b; one b board and a 4 centimetre offcut show b plus 4.';
  }
  return {svg: s, read, label};
};

S.bins = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  if (step === 'object' || step === 'guess' || step === 'check') {
    const bw = Math.min(W * .34, 200), bh = Math.min(H * .34, 150), y = H * .36, xs = W * .27 - bw / 2, xh = W * .73 - bw / 2;
    const hinges = step === 'check' ? 2 + Math.min(2, Math.floor(clamp(p / .7) * 3)) : 2, screws = 6 * hinges;
    s += WS.bin(xs, y, bw, bh, 'S') + WS.bin(xh, y, bw, bh, 'H');
    for (let i = 0; i < screws; i++) s += WS.screw(xs + 18 + (i % 6) * (bw - 36) / 5, y + 14 + Math.floor(i / 6) * (n ? 16 : 22), n ? 10 : 14);
    for (let i = 0; i < hinges; i++) s += WS.hinge(xh + 30 + (i % 3) * (bw - 60) / 2, y + 26 + Math.floor(i / 3) * (n ? 26 : 34), n ? 18 : 26);
    s += txt(W / 2, H * .12, step === 'object' ? 'S is the number of screws, not "a screw"' : '6 screws for every hinge', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    if (step === 'object') {
      s += txt(W * .27, y + bh + 30, `S = ${screws}`, {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--amt)'}) + txt(W * .73, y + bh + 30, `H = ${hinges}`, {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--amt)'});
      read = cell('S', 'screw count') + cell('H', 'hinge count') + cell('Right now', `S = ${screws}, H = ${hinges}`, true) + cell('Not', 'S = screw');
      label = `A bin labelled S holding ${screws} screws and a bin labelled H holding ${hinges} hinges.`;
    } else if (step === 'guess') {
      read = cell('Screws', 'S') + cell('Hinges', 'H') + cell('Every hinge needs', '6 screws') + cell('Equation', '?', true);
      label = 'A bin of screws labelled S and a bin of hinges labelled H; six screws for every hinge.';
    } else {
      const gv = G['201-rev'], y2 = y + bh + (n ? 28 : 36);
      s += txt(W * .27, y2, `S = ${screws}`, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'}) + txt(W * .73, y2, `H = ${hinges}`, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'});
      s += txt(W / 2, y2 + (n ? 30 : 38), `S = 6H:  ${screws} = 6 × ${hinges} = ${6 * hinges}  ✓`, {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--ok)'});
      s += txt(W / 2, y2 + (n ? 56 : 70), `6S = H:  6 × ${screws} = ${6 * screws}, not ${hinges}  ✗`, {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--no)'});
      if (gv && gv !== 'S6H') s += txt(W / 2, H * .2, 'Your equation fails the number check.', {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--no)'});
      read = cell('Hinges H', hinges) + cell('Screws S', screws) + cell('S = 6H', 'true', true) + cell('6S = H', 'false');
      label = `Checking with ${hinges} hinges and ${screws} screws: S equals 6H holds, 6S equals H does not.`;
    }
  }
  return {svg: s, read, label};
};

S.frame = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  if (step === 'pattern' || step === 'try') {
    const N = step === 'pattern' ? Math.max(1, Math.min(5, 1 + Math.floor(clamp(p / .7) * 4.999))) : 5, u = Math.min((W - 60) / 6, H * .2), x0 = 30, y0 = H * .22, th = n ? 4 : 5;
    const batten = (x1, y1, x2, y2, hi) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${hi ? 'var(--amt)' : 'var(--wood)'}" stroke-width="${th}" stroke-linecap="round"/>`;
    s += batten(x0, y0, x0, y0 + u, true);
    for (let i = 0; i < N; i++) { const xa = x0 + i * u; s += batten(xa, y0, xa + u, y0) + batten(xa, y0 + u, xa + u, y0 + u) + batten(xa + u, y0, xa + u, y0 + u); }
    s += txt(x0 + N * u / 2, y0 + u + 26, `${N} panel${N > 1 ? 's' : ''}: 1 + 3 × ${N} = ${3 * N + 1} battens`, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--ink)'});
    const tx = n ? W * .1 : W * .14, ty = H * .62, rows = step === 'pattern' ? N : 5;
    s += txt(tx, ty, 'panels n', {size: sz, fill: 'var(--quiet)'}) + txt(tx + (n ? 110 : 150), ty, 'battens', {size: sz, fill: 'var(--quiet)'});
    for (let i = 1; i <= rows; i++) s += txt(tx + 30, ty + i * (n ? 16 : 20), i, {anchor: 'middle', size: sz}) + txt(tx + (n ? 135 : 180), ty + i * (n ? 16 : 20), 3 * i + 1, {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    if (step === 'try') { const k = clamp((p - .2) / .5); s += txt(W * .72, ty + 30, 'n = 10 →', {anchor: 'middle', size: n ? 15 : 18}) + txt(W * .72, ty + (n ? 56 : 64), k > .5 ? '3 × 10 + 1 = 31' : '?', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'}) + txt(W * .72, ty + (n ? 82 : 96), k > .9 ? 'n = 100 → 301' : '', {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--amt)'}); }
    else s += txt(W * .72, ty + 40, N >= 5 ? 'rule: 3n + 1' : '', {anchor: 'middle', size: n ? 20 : 26, fill: 'var(--fam)'});
    read = cell('Panels', step === 'try' ? 10 : N) + cell('Battens', step === 'try' ? (p > .45 ? 31 : '?') : 3 * N + 1, true) + cell('Each new panel', '+3') + cell('Rule', '3n + 1');
    label = step === 'try' ? 'The rule 3n plus 1 for 10 panels gives 31 battens.' : `A frame of ${N} panels uses ${3 * N + 1} battens: 3n plus 1.`;
  } else if (step === 'history') {
    const k = clamp(p / .7), rows = [['1500s', 'the thing, the square, the cube', 'words for unknowns'], ['1591', 'A, E (unknowns) · B, D (knowns)', 'Viète: vowels and consonants'], ['1637', 'x, y, z (unknowns) · a, b, c (knowns)', 'Descartes, La Géométrie']];
    rows.forEach(([y, a, b], i) => { if (k < i / 3 + .05) return; const yy = H * .22 + i * H * .24; s += txt(n ? 16 : 40, yy, y, {size: n ? 16 : 20, fill: 'var(--amt)'}) + txt(n ? 80 : 130, yy, a, {size: n ? 13 : 17, fill: 'var(--ink)'}) + txt(n ? 80 : 130, yy + (n ? 20 : 24), b, {size: n ? 11 : 13, fill: 'var(--quiet)'}); });
    read = cell('Before', 'words') + cell('Viète', '1591') + cell('Descartes', '1637', true) + cell('Still in use', 'x, y, z');
    label = 'A timeline: unknowns written in words, then Viète\'s vowels in 1591, then Descartes\' x, y, z in 1637.';
  } else if (step === 'many') {
    const X = MK_X(n ? 30 : 60, W - (n ? 20 : 40), -4, 6), y1 = H * .4, y2 = H * .76, k = clamp((p - .05) / .7);
    s += numLine(X, y1, -4, 6, sz) + numLine(X, y2, -4, 6, sz);
    s += txt(n ? 16 : 30, y1 - 44, 'x + 3 = 5: true for one number', {size: n ? 13 : 16, fill: 'var(--ink)'}) + dot(X(2), y1, 'var(--amt)', 7) + txt(X(2), y1 - 14, 'x = 2', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    s += txt(n ? 16 : 30, y2 - 44, 'x + x = 2x: true for every number', {size: n ? 13 : 16, fill: 'var(--ink)'});
    s += `<rect x="${f1(X(-4))}" y="${f1(y2 - 5)}" width="${f1((X(6) - X(-4)) * k)}" height="10" rx="5" fill="var(--fam)" fill-opacity=".5"/>`;
    read = cell('x + 3 = 5', 'x = 2 only', true) + cell('x + x = 2x', 'every x') + cell('First is', 'an equation') + cell('Second is', 'an identity');
    label = 'On one number line only 2 makes x plus 3 equal 5; on the other, every number makes x plus x equal 2x.';
  } else if (step === 'names') {
    const cx = W / 2, y = H * .45, fs = n ? 30 : 42;
    s += txt(cx, y, '4b + 180', {anchor: 'middle', size: fs, fill: 'var(--ink)'});
    const lab = (dx, dy, t, c) => seg(cx + dx, y + (dy > 0 ? 10 : -fs * .8), cx + dx, y + dy, c, 1.1) + txt(cx + dx, y + dy + (dy > 0 ? 16 : -6), t, {anchor: 'middle', size: n ? 11 : 14, fill: c});
    s += lab(-fs * 1.55, -60, 'coefficient', 'var(--amt)') + lab(-fs * 1.05, -100, 'variable', 'var(--fam)') + lab(fs * 1.2, -60, 'constant', 'var(--rate)') + lab(-fs * 1.3, 50, 'term', 'var(--quiet)') + lab(fs * 1.2, 50, 'term', 'var(--quiet)');
    s += txt(cx, H * .9, 'the whole thing: an expression', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    read = cell('Letter', 'variable') + cell('Number in front', 'coefficient') + cell('Plain number', 'constant') + cell('Whole line', 'expression', true);
    label = 'The expression 4b plus 180 with the 4 labelled coefficient, b variable, 180 constant, and the two terms marked.';
  }
  return {svg: s, read, label};
};
function MK_X(x0, x1, a, b) { return v => x0 + (x1 - x0) * (v - a) / (b - a); }
function numLine(X, y, a, b, sz) { let g = seg(X(a) - 6, y, X(b) + 6, y, 'var(--ink)', 1.8); for (let v = a; v <= b; v++) g += seg(X(v), y - 6, X(v), y + 6, 'var(--ink)', 1.2) + txt(X(v), y + 22, v < 0 ? '−' + (-v) : v, {anchor: 'middle', size: sz, fill: 'var(--quiet)'}); return g; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '201', title: 'A box for an unknown', real: 'Variables and expressions',
  intro: 'Back in 001, a blank or an x was a flag that said "a number goes here." Now put that flag to work: a letter lets you write the rule before you know the number, and use the same rule for every number.',
  remember: ['109', 'What is 4 × 60 + 180?', [['420', 1], ['960', 0], ['244', 0]], 'Times before plus: 240 + 180 = 420. Today the 60 hides in a box called b.'],
  cards: [
    ['bench', 'hook', 1.5, 'The scene', 'A rule before the number', '<p>A carpenter is building shelves for a wall nobody has measured. Each unit needs 4 shelf boards of some length and 2 sides of 90 cm.</p><p>She writes the wood she\'ll need as <b>4b + 180</b> anyway. Later the wall is measured: b = 60.</p>'],
    ['bench', 'box', 1.2, 'A letter is a box', 'Drop the number in', '<p>Think of b as a box with a number inside. Open it and swap the number in for the letter: 4 × 60 + 180 = 420 cm.</p><p>That\'s all evaluating means: replace each letter with its number, then follow 109.</p>'],
    ['bench', 'changes', 1.4, 'It can change', 'Same rule, new number', '<p>Next customer, different wall. Watch b slide from 40 to 100 cm: the rule 4b + 180 doesn\'t change; only what\'s in the box does.</p><p>That\'s why it\'s called a <b>variable</b>: the number can vary, the rule stays.</p>'],
    ['bench', 'like', 1.2, 'What can be added', 'Same letter, same length', '<p>3 boards of length b plus 2 more is 5 boards: 3b + 2b = 5b.</p><p>But 3b + 2s can\'t become one count. Different letters can be different lengths. Only matching terms combine.</p>'],
    ['bench', 'times', 1.2, 'Reading the shorthand', '4b means 4 × b', '<p>A number stuck to a letter means multiply: 4b is four b-boards end to end.</p><p>It\'s easy to read it as 4 + b. If b = 60, that\'s the difference between 240 and 64.</p>'],
    ['bins', 'object', 1.2, 'A letter is a number', 'S isn\'t "screw"', '<p>Label the bins S and H. The letters don\'t mean "screw" and "hinge." They mean <i>how many</i> screws and <i>how many</i> hinges.</p><p>Reading letters as labels for things is a very common slip in early algebra.</p>'],
    ['bins', 'guess', 1, 'Your guess first', 'Screws and hinges', '<p>Every hinge needs 6 screws. S is the number of screws, H the number of hinges. Which equation is right?</p>', {id: 'rev', correct: 'S6H', opts: [['6SH', '6S = H'], ['S6H', 'S = 6H'], ['S6pH', 'S + 6 = H']], ok: 'Yes. Screws are the bigger number, so S must equal 6 times H.', no: 'Not quite. It\'s S = 6H. Try 2 hinges: there are 12 screws, and 12 = 6 × 2.'}],
    ['bins', 'check', 1.5, 'Check with numbers', 'Put numbers in the boxes', '<p>2 hinges need 12 screws. S = 6H says 12 = 12: true. 6S = H says 72 = 2: false.</p><p>Asked to write "6 times as many students as professors," 37% of engineering students got it wrong, mostly writing 6S = P.</p>'],
    ['frame', 'pattern', 1.4, 'One rule for every size', 'A rule that grows', '<p>A frame of 1 panel takes 4 battens. Each extra panel adds 3: 7, 10, 13, 16.</p><p>So n panels take <b>3n + 1</b>: one batten to start, then 3 for each panel. The letter now stands for any size at all.</p>'],
    ['frame', 'try', 1.2, 'Try it', 'Ten panels', '<p>Before you scroll: how many battens for 10 panels? For 100?</p><p>No drawing needed: 3 × 10 + 1 = 31, and 3 × 100 + 1 = 301.</p>', null, 'try'],
    ['frame', 'history', 1.2, 'A little history', 'From words to letters', '<p>For centuries unknowns were written in words: "the thing." In 1591 François Viète used vowels for unknowns and consonants for known numbers.</p><p>In 1637 René Descartes used x, y, z for unknowns and a, b, c for knowns. We still do.</p>'],
    ['frame', 'many', 1.3, 'Where the picture stops', 'One number, or every number?', '<p>The box picture suggests one hidden number. Sometimes that\'s right: x + 3 = 5 only works for x = 2.</p><p>But x + x = 2x works for every number, and 3n + 1 describes every frame. A letter can hold one number, or stand for all of them at once.</p>'],
    ['frame', 'names', 1.1, 'Now the real names', 'Variables and expressions', '<p>The letter is a <b>variable</b>. The number in front is its <b>coefficient</b>; a plain number is a <b>constant</b>. Pieces joined by + or − are <b>terms</b>, and terms with the same letter are <b>like terms</b>. The whole line is an <b>expression</b>.</p>']
  ],
  sheets: [['bench', '201A'], ['bins', '201B'], ['frame', '201C']],
  prac: [
    ['Evaluate 4b + 180 when b = 75.', ['Swap 75 into the box: 4 × 75 + 180.', 'Times first: 4 × 75 = 300.', '300 + 180 = <b>480 cm</b>.']],
    ['Simplify 3b + 5 + 2b + s + 4.', '<b>5b + s + 9.</b> Collect like terms: 3b + 2b = 5b, 5 + 4 = 9; s has no partner.'],
    ['A workshop has 4 legs for every table. Write an equation with L for legs and T for tables, then check it with 3 tables.', '<b>L = 4T.</b> 3 tables: L = 4 × 3 = 12 legs, which is right. (4L = T would claim 48 legs make 3 tables.)']
  ],
  names: [['A letter that stands for a number', 'A variable.'], ['Replacing letters with numbers', 'Evaluating, or substituting.'], ['The number stuck to a letter', 'Its coefficient.'], ['A plain number', 'A constant.'], ['Pieces joined by + or −', 'Terms; same letter means like terms.'], ['A rule made of terms', 'An expression. With an = it becomes an equation.'], ['True for every number', 'An identity.'], ['Writing 6S = P for "6 times as many students"', 'The variable reversal error.']],
  sources: [
    ['Clement, Lochhead & Monk 1981 and the students-and-professors problem (summary)', 'https://pythagoras.org.za/index.php/pythagoras/article/view/613/925'],
    ['Küchemann 1978, children\'s understanding of numerical variables', 'https://faculty.weber.edu/eamsel/Research%20Groups/Math%20Research/Kuchemann%20(1978).pdf'],
    ['MacGregor & Stacey 1997, students\' understanding of algebraic notation', 'https://faculty.weber.edu/eamsel/Research%20Groups/Math%20Research/MacGregor%20&%20Stacey%20(1997).pdf'],
    ['MacTutor, earliest uses of symbols for variables (Viète, Descartes)', 'https://mathshistory.st-andrews.ac.uk/Miller/mathsym/variables/'],
    ['MacTutor biography of François Viète', 'https://mathshistory.st-andrews.ac.uk/Biographies/Viete/']
  ],
  outro: 'Next door: 202 Balancing both sides finds the number in the box, and 204 A machine for numbers turns rules into machines.'
};
buildPage(PAGE);
