/* ---------- 202 Balancing both sides: scenes ---------- */
const S = {};
/* what sits in a pan: `boxes` lettered boxes and a list of weights (kg); `fade` dims items being taken off */
let W_ = 1000;
function pan(boxes, kgs, o = {}) {
  return (x, y) => {
    const s = o.s || (W_ < 520 ? 20 : 28), items = boxes + kgs.length, w = items * (s + 4) - 4; let g = '', cx = x - w / 2;
    for (let i = 0; i < boxes; i++) { const off = i >= boxes - (o.fadeBoxes || 0); g += `<g opacity="${off ? (1 - (o.fade || 0)).toFixed(2) : 1}">` + WS.box(cx, y - s * .8 - 2, s, 'x') + '</g>'; cx += s + 4; }
    kgs.forEach((kg, i) => { const off = i >= kgs.length - (o.fadeKgs || 0); g += MK.weight(cx + s / 2, y - 2, s * .9, kg, {op: off ? 1 - (o.fade || 0) : 1, size: 11}); cx += s + 4; });
    return g;
  };
}

S.beam = (W, H, step, p, G) => {
  W_ = W; const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH + MK.HATCH, read = '', label = '';
  const cx = W * (n ? .5 : .4), py = H * .32, L = n ? W * .34 : W * .24;
  if (step === 'hook') {
    const k = clamp(p / .8), stage = k < .3 ? 0 : k < .6 ? 1 : 2, fade = stage === 0 ? 0 : clamp((k - .3) / .2);
    const left = stage < 2 ? pan(2, ['3'], {fadeKgs: 1, fade: stage === 1 ? fade : 0}) : pan(1, [], {}), right = stage < 2 ? pan(0, ['8', '3'], {fadeKgs: 1, fade: stage === 1 ? fade : 0}) : pan(0, ['4']);
    s += MK.scale(cx, py, L, 0, {left, right, base: H * .86, pan: n ? 90 : 110});
    const tx = n ? 12 : W * .64, ty = n ? H * .9 : H * .16, rh = n ? 0 : 28;
    const lines = ['2 boxes + 3 kg = 11 kg', '3 kg off both sides', '2 boxes = 8 kg: box = 4 kg'];
    if (n) s += txt(12, H * .93, lines[stage], {size: 12, fill: stage === 2 ? 'var(--amt)' : 'var(--ink)'});
    else lines.forEach((t, i) => { if (stage >= i) s += txt(tx, ty + i * rh, t, {size: 15, fill: i === 2 ? 'var(--amt)' : 'var(--ink)'}); });
    read = cell('Left', stage < 2 ? '2 boxes + 3 kg' : '1 box') + cell('Right', stage < 2 ? '11 kg' : '4 kg') + cell('Still level', 'yes') + cell('One box', stage === 2 ? '4 kg' : '…', true);
    label = 'A level balance with two lettered boxes and a 3 kilogram weight against 11 kilograms; taking 3 kilograms off both sides and halving shows one box weighs 4 kilograms.';
  } else if (step === 'same') {
    const k = clamp(p / .8), tilt = k < .5 ? lerp(0, -.18, ease(k / .3)) : lerp(-.18, 0, ease((k - .5) / .3));
    s += MK.scale(cx, py, L, -tilt, {left: pan(2, []), right: pan(0, k < .5 ? ['8', '3'] : ['8']), base: H * .86, pan: n ? 90 : 110});
    const tx = n ? 12 : W * .64, ty = n ? H * .9 : H * .16;
    s += txt(tx, ty, k < .5 ? '3 kg off one side: it tips' : 'same off both: level', {size: n ? 12 : 15, fill: k < .5 ? 'var(--no)' : 'var(--ok)'});
    read = cell('Rule', 'both sides') + cell('One side only', 'tips', true) + cell('Both sides', 'stays level') + cell('Works for', '+ − × ÷');
    label = 'Taking weight off only one side tips the balance; doing the same to both sides keeps it level.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .8) : 0, stage = rev ? Math.min(3, Math.floor(k * 3.99)) : 0;
    const L0 = [[3, ['4']], [2, ['4']], [2, []], [1, []]][stage], R0 = [[1, ['10']], [0, ['10']], [0, ['6']], [0, ['3']]][stage];
    s += MK.scale(cx, py, L, 0, {left: pan(L0[0], L0[1]), right: pan(R0[0], R0[1]), base: H * .86, pan: n ? 110 : 130});
    const tx = n ? 12 : W * .64, ty = n ? H * .88 : H * .16, rh = n ? 0 : 28;
    if (!rev) {
      s += txt(n ? 12 : tx, ty, n ? 'level: how heavy is one box?' : 'it balances.', {size: n ? 12 : 15, fill: 'var(--ink)'}) + (n ? '' : txt(tx, ty + 28, 'how heavy is one box?', {size: 15, fill: 'var(--amt)'}));
      read = cell('Left', '3 boxes + 4 kg') + cell('Right', '1 box + 10 kg') + cell('Level', 'yes') + cell('One box', '?', true);
      label = 'A level balance: three boxes and a 4 kilogram weight on the left, one box and a 10 kilogram weight on the right.';
    } else {
      const lines = ['1 box off both sides', '4 kg off both sides', 'halve: 1 box = 3 kg'];
      if (n) s += txt(12, H * .93, stage ? lines[stage - 1] : 'start', {size: 12, fill: stage === 3 ? 'var(--amt)' : 'var(--ink)'});
      else lines.forEach((t, i) => { if (stage > i) s += txt(tx, ty + i * rh, t, {size: 15, fill: i === 2 ? 'var(--amt)' : 'var(--ink)'}); });
      const gv = G['202-box'];
      if (k > .95 && gv && gv !== '3') s += txt(n ? 12 : W * .5, n ? H * .1 : H * .94, gv === '2' ? 'Not 2: a box sits on the right too.' : 'Take a box off each side first.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('Step 1', '−1 box each') + cell('Step 2', '−4 kg each') + cell('Left', stage ? `${L0[0]} box${L0[0] > 1 ? 'es' : ''}` : '…') + cell('One box', stage === 3 ? '3 kg' : '…', true);
      label = 'Solving the balance: take a box off each side, then 4 kilograms off each side, leaving two boxes against 6 kilograms, so one box weighs 3.';
    }
  }
  return {svg: s, read, label};
};

S.solve = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH + MK.HATCH, read = '', label = '';
  if (step === 'steps') {
    const k = clamp(p / .8), rows = [['3x + 4 = x + 10', 'the balance, in symbols'], ['2x + 4 = 10', 'take x from both sides'], ['2x = 6', 'take 4 from both sides'], ['x = 3', 'halve both sides']];
    const tx = n ? 16 : W * .1, ty = H * .18, rh = n ? 46 : 58;
    rows.forEach(([a, b], i) => { if (k < i * .22) return; s += txt(tx, ty + i * rh, a, {size: n ? 20 : 28, fill: i === 3 ? 'var(--amt)' : 'var(--ink)'}) + txt(tx + (n ? 0 : W * .4), ty + i * rh + (n ? 18 : 0), b, {size: n ? 12 : 15, fill: 'var(--quiet)'}); });
    if (k > .9) s += txt(tx, ty + 4.2 * rh, 'check: 3 × 3 + 4 = 13 and 3 + 10 = 13 ✓', {size: n ? 12 : 16, fill: 'var(--ok)'});
    read = cell('Start', '3x + 4 = x + 10') + cell('Each step', 'same both sides') + cell('Answer', k > .66 ? 'x = 3' : '…', true) + cell('Check', k > .9 ? '13 = 13' : '…');
    label = 'The balance written as an equation, 3x plus 4 equals x plus 10, solved in three steps to x equals 3, and checked: both sides make 13.';
  } else if (step === 'formula') {
    const k = clamp(p / .8), y1 = H * .3, y2 = H * .66, mw = n ? W * .3 : W * .16, mh = n ? 46 : 60, xa = n ? W * .08 : W * .1, xb = xa + mw + (n ? 24 : 60);
    s += WS.machine(xa, y1, mw, mh, '× 1.8') + WS.machine(xb, y1, mw, mh, '+ 32') + MS_arrow(xa - 4, y1 + mh / 2, xb + mw + (n ? 18 : 40), 'var(--ink)');
    s += txt(xa, y1 - 14, `°C → °F: 37 °C → ${fmt(37 * 1.8 + 32, 1)} °F`, {size: n ? 12 : 15, fill: 'var(--ink)'});
    if (k > .4) {
      s += WS.machine(xa, y2, mw, mh, '− 32', {col: 'var(--amt)'}) + WS.machine(xb, y2, mw, mh, '÷ 1.8', {col: 'var(--amt)'}) + MS_arrow(xa - 4, y2 + mh / 2, xb + mw + (n ? 18 : 40), 'var(--amt)');
      s += txt(xa, y2 - 14, 'undo in reverse order: °F → °C', {size: n ? 12 : 15, fill: 'var(--amt)'});
    }
    if (k > .75) s += txt(xa, y2 + mh + 30, `(98.6 − 32) ÷ 1.8 = ${fmt((98.6 - 32) / 1.8, 1)} °C`, {size: n ? 13 : 17, fill: 'var(--fam)'});
    read = cell('Forward', 'F = 1.8C + 32') + cell('Undo', 'C = (F − 32) ÷ 1.8', true) + cell('98.6 °F', k > .75 ? '37 °C' : '…') + cell('Order', 'last on, first off');
    label = 'Two number machines turn Celsius into Fahrenheit, times 1.8 then plus 32; undoing them in reverse order, minus 32 then divide by 1.8, turns 98.6 degrees Fahrenheit back into 37 Celsius.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), u = Math.min((W - 40) / 2.6, 300), x0 = n ? 14 : W * .08, y = H * .3;
    s += WS.bench(x0 - 10, x0 + 2.4 * u + 10, y + 34) + WS.board(x0, y, 2.4 * u, 22, {label: '2.4 m'});
    if (k > .3) s += WS.board(x0, y + 70, .9 * u, 22, {label: k > .7 ? '0.9 m' : 'x', hatch: k <= .7}) + WS.board(x0 + .9 * u + 8, y + 70, 1.5 * u, 22, {label: k > .7 ? '1.5 m' : 'x + 0.6', hatch: k <= .7});
    const tx = n ? 12 : W * .1, ty = H * .62, rh = n ? 20 : 28;
    [['cut 2.4 m into two pieces, one 0.6 m longer', 'var(--quiet)', 0], ['x + (x + 0.6) = 2.4', 'var(--ink)', .3], ['2x + 0.6 = 2.4, so 2x = 1.8', 'var(--rate)', .5], ['x = 0.9 m; the other is 1.5 m', 'var(--amt)', .7]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}); });
    read = cell('Plank', '2.4 m') + cell('Difference', '0.6 m') + cell('Short piece', k > .7 ? '0.9 m' : '…', true) + cell('Long piece', k > .7 ? '1.5 m' : '…');
    label = 'A 2.4 metre plank cut into two pieces, one 0.6 metres longer: x plus x plus 0.6 equals 2.4, so the pieces are 0.9 and 1.5 metres.';
  }
  return {svg: s, read, label};
};
/* a plain arrow along a row of machines */
function MS_arrow(x0, y, x1, c) { return seg(x0 - 20, y, x1, y, c, 1.4, '5 4', .6) + `<path d="M${f1(x1 - 8)} ${f1(y - 5)}L${f1(x1)} ${f1(y)}L${f1(x1 - 8)} ${f1(y + 5)}" fill="none" stroke="${c}" stroke-width="1.4"/>`; }

S.hist = (W, H, step, p) => {
  W_ = W; const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH + MK.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .14;
    const rows = [['c. 820', 'al-Khwarizmi\'s book names two moves: al-jabr, "restoring" (move a subtracted amount to the other side), and al-muqabala, "balancing" (cancel what both sides share)', 'var(--ink)'], ['1557', 'Robert Recorde, tired of writing "is equal to," draws two parallel lines, "bicause noe 2 thynges can be moare equalle"', 'var(--amt)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .35) return; const parts = wrapB(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 80), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 14 : 20); });
    if (k > .7) s += seg(W * .3, H * .8, W * .7, H * .8, 'var(--amt)', 4) + seg(W * .3, H * .8 + 16, W * .7, H * .8 + 16, 'var(--amt)', 4);
    read = cell('"Algebra" from', 'al-jabr') + cell('Meaning', 'restoring') + cell('= sign', 'Recorde 1557', true) + cell('Its shape', 'parallel lines');
    label = 'A timeline: al-Khwarizmi\'s restoring and balancing around 820, and Robert Recorde\'s long equals sign of two parallel lines in 1557.';
  } else if (step === 'break') {
    const k = clamp(p / .75), tx = n ? 12 : W * .08, ty = H * .16, rh = n ? 26 : 36;
    const rows = [['x + 5 = 2', 'x = −3: a box that weighs −3 kg?', 'the balance can\'t show it; algebra can', 'var(--rate)'], ['x + 1 = x + 2', 'take x off both sides: 1 = 2', 'no solution at all', 'var(--no)'], ['2x + 2 = 2(x + 1)', 'both sides are always equal', 'every x is a solution', 'var(--fam)']];
    rows.forEach(([a, b, c, col], i) => { if (k < i * .3) return; const y = ty + i * rh * 2.4; s += txt(tx, y, a, {size: n ? 16 : 20, fill: 'var(--ink)'}) + txt(tx, y + (n ? 20 : 26), b, {size: n ? 12 : 15, fill: 'var(--quiet)'}) + txt(tx, y + (n ? 38 : 50), c, {size: n ? 12 : 15, fill: col}); });
    read = cell('Negative answer', 'balance fails') + cell('1 = 2', 'no solution', true) + cell('Always true', 'every x') + cell('Algebra', 'handles all three');
    label = 'Three equations where the balance picture runs out: one with a negative answer, one with no solution, and one true for every x.';
  } else if (step === 'names') {
    s += MK.scale(W * (n ? .5 : .3), H * .3, n ? W * .3 : W * .18, 0, {left: pan(1, ['5']), right: pan(0, ['9']), base: H * .66, pan: n ? 80 : 100});
    const tx = n ? 12 : W * .56, ty = n ? H * .74 : H * .2, rh = n ? 18 : 28;
    [['x + 5 = 9: an equation', 'var(--ink)'], ['x = 4: its solution', 'var(--amt)'], ['−5 undoes +5: inverse operations', 'var(--rate)'], ['true for every x: an identity', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}));
    read = cell('Two equal sides', 'equation') + cell('The value that works', 'solution', true) + cell('Undo moves', 'inverses') + cell('Always true', 'identity');
    label = 'A balance showing x plus 5 against 9, labelled as an equation with solution x equals 4, inverse operations and identities.';
  }
  return {svg: s, read, label};
};
function wrapB(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '202', title: 'Balancing both sides', real: 'Equations',
  intro: 'An equation is a balance: two sides that weigh the same. Do the same thing to both sides and it stays level. Keep doing that until the unknown stands alone, and you have found it.',
  remember: ['201', 'A box weighs b kilograms. What is 3b + 4 when b = 2?', [['9', 0], ['10', 1], ['36', 0]], '3 × 2 + 4 = 10. Today the box\'s weight is the thing we don\'t know.'],
  cards: [
    ['beam', 'hook', 1.6, 'The scene', 'What\'s in the box?', '<p>On the workshop balance, two identical sealed boxes and a 3 kg weight exactly balance 11 kg. How heavy is one box?</p><p>Take 3 kg off both sides: still level. Now two boxes balance 8 kg, so one box is 4 kg. No guessing needed.</p>'],
    ['beam', 'same', 1.2, 'The one rule', 'Same to both sides', '<p>Take weight off one side only and the balance tips: the two sides aren\'t equal any more.</p><p>Take the same off both and it stays level. That\'s the whole method: add, subtract, multiply or divide, as long as both sides get it.</p>'],
    ['beam', 'guess', 1, 'Your guess first', 'Boxes on both sides', '<p>Now there are boxes on both sides. Three boxes and 4 kg balance one box and 10 kg.</p><p>How heavy is one box?</p>', {id: 'box', correct: '3', opts: [['2', '2 kg'], ['3', '3 kg'], ['14', 'About 4.7 kg']], ok: 'Yes. Take a box off each side, then 4 kg: two boxes balance 6 kg.', no: 'Not quite. It\'s 3 kg: take a box off each side first, then 4 kg, and two boxes balance 6 kg.'}],
    ['beam', 'reveal', 1.4, 'Unknowns on both sides', 'Take a box off each side', '<p>Boxes can come off too. Take one off each side: two boxes and 4 kg balance 10 kg. Take 4 kg off each: two boxes balance 6 kg. One box is 3 kg.</p><p>Researchers call this jump, the unknown on both sides, a "didactic cut": it is much harder than an unknown on one side, because you must treat the unknown itself as something to move.</p>'],
    ['solve', 'steps', 1.3, 'In symbols', 'The same steps, written down', '<p>Call a box x. The balance says 3x + 4 = x + 10. Take x from both sides: 2x + 4 = 10. Take 4: 2x = 6. Halve: x = 3.</p><p>Then check by putting it back: 3 × 3 + 4 = 13 and 3 + 10 = 13. Both sides match.</p>'],
    ['solve', 'formula', 1.3, 'Rearranging', 'Undo in reverse order', '<p>A formula is an equation too. To turn °C into °F, multiply by 1.8 and add 32: F = 1.8C + 32.</p><p>To go back, undo the steps in reverse order: subtract 32, then divide by 1.8. So 98.6 °F is (98.6 − 32) ÷ 1.8 = 37 °C.</p>'],
    ['solve', 'try', 1.3, 'Try it', 'Cutting a plank', '<p>Before you scroll: a 2.4 m plank is cut into two pieces, one 0.6 m longer than the other. How long is each piece?</p><p>x + (x + 0.6) = 2.4, so 2x = 1.8 and x = 0.9 m. The other is 1.5 m.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'Restoring and balancing', '<p>Around 820, al-Khwarizmi named two moves: <i>al-jabr</i>, "restoring," moving a subtracted amount to the other side, and <i>al-muqabala</i>, "balancing," cancelling what both sides share. The first gave us the word <i>algebra</i>.</p><p>In 1557 Robert Recorde, tired of writing "is equal to," drew two parallel lines, "bicause noe 2 thynges can be moare equalle."</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'When the balance runs out', '<p>x + 5 = 2 gives x = −3: a box weighing −3 kg, which no balance can show. The symbols still work.</p><p>And some equations are strange: x + 1 = x + 2 has no solution at all, while 2x + 2 = 2(x + 1) is true for every x.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Equations', '<p>A statement that two expressions are equal is an <b>equation</b>. The value that makes it true is its <b>solution</b>, and finding it is <b>solving</b>. Moves that undo each other (add and subtract, multiply and divide) are <b>inverse operations</b>. An equation that is true for every value is an <b>identity</b>.</p>']
  ],
  sheets: [['beam', '202A'], ['solve', '202B'], ['hist', '202C']],
  prac: [
    ['Solve 5x − 7 = 2x + 8.', ['Take 2x from both sides: 3x − 7 = 8.', 'Add 7 to both sides: 3x = 15.', 'Divide by 3: <b>x = 5</b>. Check: 25 − 7 = 18 = 10 + 8.']],
    ['Solve 2(x + 3) = 14.', '<b>x = 4.</b> Halve both sides: x + 3 = 7, then take 3.'],
    ['Rearrange A = l × w to give w, then find w when A = 24 and l = 6.', '<b>w = A ÷ l = 4.</b> Divide both sides by l.']
  ],
  names: [['Two sides that are equal', 'An equation.'], ['The value that makes it true', 'The solution.'], ['Finding it', 'Solving.'], ['Moves that undo each other', 'Inverse operations.'], ['True for every value', 'An identity.'], ['Moving a subtracted amount across', 'Al-jabr, "restoring."']],
  sources: [
    ['Filloy & Rojano (1989): solving equations and the jump from arithmetic to algebra', 'https://flm-journal.org/Articles/3DA2C5DE336DFD448BCF339B51168E.pdf'],
    ['Vlassis: students solving equations with unknowns on both sides', 'https://orbilu.uni.lu/bitstream/10993/12890/1/Vlassis_RR041.pdf'],
    ['MAA Convergence: Recorde\'s Whetstone of Witte (1557) and the equals sign', 'https://old.maa.org/press/periodicals/convergence/mathematical-treasures-robert-recordes-whetstone-of-witte'],
    ['Equals sign: history', 'https://en.wikipedia.org/wiki/Equals_sign'],
    ['Completing the square, from Babylon to al-Khwarizmi (Stony Brook)', 'https://math.stonybrook.edu/~tony/whatsnew/oct20/square.html']
  ],
  outro: 'Next door: 203 More than, less than balances inequalities, 206 Two rules at once solves two equations together, and 207 The shape of a thrown ball solves equations with a squared unknown.'
};
buildPage(PAGE);
