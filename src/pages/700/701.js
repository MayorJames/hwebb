/* ---------- 701 Ways to choose: scenes ---------- */
const S = {};
const fact = k => k <= 1 ? 1 : k * fact(k - 1);
const choose = (a, b) => fact(a) / (fact(b) * fact(a - b));
const perms = arr => arr.length <= 1 ? [arr] : arr.flatMap((v, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map(r => [v, ...r]));
const FLAV = ['strawberry', 'vanilla', 'chocolate'];

S.cone = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = CF.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), shown = Math.min(6, Math.floor(k * 6.99)), all = perms([0, 1, 2]), cols = n ? 3 : 6, cw = (W - 40) / cols, s0 = Math.min(cw * .45, H * (n ? .1 : .16));
    s += CF.bunting(10, W - 10, 14);
    all.forEach((sc, i) => { if (i >= shown) return; const x = 20 + cw * (i % cols + .5), y = H * (n ? (i < 3 ? .5 : .88) : .78); s += CF.cone(x, y, s0, sc) + txt(x, y + 16, sc.map(v => FLAV[v][0].toUpperCase()).join(''), {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'}); });
    s += txt(W / 2, H * .14, shown < 6 ? 'one scoop of each flavor: how many different cones?' : 'six cones, and no more', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
    read = cell('Flavors', '3') + cell('Scoops', '3, all different') + cell('Cones found', String(shown), true) + cell('Order', 'matters');
    label = `Ice cream cones with one scoop each of strawberry, vanilla and chocolate stacked in different orders: ${shown} of the 6 orders shown.`;
  } else if (step === 'tree') {
    const k = clamp(p / .8), pies = ['apple', 'cherry', 'pumpkin'], drinks = ['lemonade', 'cider', 'milk', 'tea'], rx = n ? 30 : W * .08, px = n ? W * .3 : W * .26, dx = n ? W * .54 : W * .46, top = H * .1, rh = H * .82 / 12;
    s += dot(rx, H * .51, 'var(--ink)', 5);
    pies.forEach((pi, i) => {
      const py = top + rh * (i * 4 + 1.5) + rh / 2, t = clamp((k - i * .2) / .3); if (t <= 0) return;
      s += seg(rx, H * .51, px, py, 'var(--fam)', 1.6) + CF.pie(px, py, n ? 13 : 17, [0, 0, 4][i]) + txt(px, py - (n ? 14 : 18), pi, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--fam)'});
      drinks.forEach((d, j) => { if (t < (j + 1) / 4) return; const y = top + rh * (i * 4 + j) + rh / 2; s += seg(px + 16, py, dx, y, 'var(--rate)', 1.2) + txt(dx + 8, y + 4, `${pi} + ${d}`, {size: n ? 10 : 13, fill: 'var(--ink)'}); });
    });
    const cnt = pies.reduce((a, _, i) => a + Math.min(4, Math.floor(clamp((k - i * .2) / .3) * 4)), 0);
    s += txt(W - (n ? 10 : 30), H * .08, k > .95 ? '3 × 4 = 12 meals' : '', {anchor: 'end', size: n ? 15 : 20, fill: 'var(--amt)'});
    read = cell('Pies', '3') + cell('Drinks each', '4') + cell('Meals so far', String(cnt), true) + cell('Rule', 'multiply');
    label = `A tree: 3 pies, each branching to 4 drinks; ${cnt} of the 12 pie-and-drink meals listed.`;
  }
  return {svg: s, read, label};
};

S.line = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = CF.HATCH, read = '', label = '';
  if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .8) : 0, per = n ? 4 : 8, pw = (W - 40) / per, r = Math.min(pw * .36, n ? 26 : 30), ty = H * (n ? .3 : .34);
    for (let row = 0; row < (n ? 2 : 1); row++) s += seg(14, ty + r * .62 + row * 70, W - 14, ty + r * .62 + row * 70, 'var(--wood)', 3);
    for (let i = 0; i < 8; i++) { const row = Math.floor(i / per), x = 20 + pw * (i % per + .5), y = ty + row * 70; s += CF.pie(x, y, r, i, {label: i + 1, size: n ? 10 : 12}); }
    const tx = n ? 12 : 30, ly = H * (n ? .62 : .62), rh = n ? 20 : 26;
    if (!rev) {
      s += txt(W / 2, H * .1, '8 prize pies in a row: how many different orders?', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
      read = cell('Pies', '8') + cell('Spots', '8') + cell('Repeats', 'none') + cell('Orders', '?', true);
      label = 'Eight numbered prize pies on a table; the number of different orders to line them up is unknown.';
    } else {
      const steps = Math.min(8, Math.floor(k * 9)); let prod = 1, line = '';
      for (let i = 0; i < steps; i++) { prod *= 8 - i; line += (i ? ' × ' : '') + (8 - i); }
      s += txt(tx, ly, steps ? line : 'first spot: 8 choices…', {size: n ? 13 : 18, fill: 'var(--ink)'}) + txt(tx, ly + rh, steps ? `= ${prod.toLocaleString('en-US')}` : '', {size: n ? 16 : 22, fill: 'var(--amt)'});
      if (k > .9) s += txt(tx, ly + 2.4 * rh, 'Guessing in 5 seconds, people said about 2,250 (or 512).', {size: n ? 11 : 14, fill: 'var(--quiet)'});
      const gv = G['701-pies'];
      if (k > .95 && gv && gv !== '40320') s += txt(tx, ly + 3.4 * rh, gv === '64' ? 'Not 8 × 8: each pie used leaves one fewer choice.' : 'Far more: the choices multiply, 8 × 7 × 6 …', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('Spot 1', '8 choices') + cell('Spot 2', '7 choices') + cell('So far', prod.toLocaleString('en-US'), true) + cell('8!', '40,320');
      label = `Eight pies in a row: 8 times 7 times 6 and so on down to 1; so far ${prod.toLocaleString('en-US')}, ending at 40,320.`;
    }
  } else if (step === 'choose') {
    const k = clamp(p / .8), names = ['A', 'B', 'C', 'D', 'E'], c = Math.min((W * (n ? .8 : .44)) / 6, H * .7 / 6), x0 = n ? (W - 6 * c) / 2 : W * .06, y0 = H * .12;
    s += names.map((nm, i) => txt(x0 + (i + 1.5) * c, y0 + c * .6, nm, {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + txt(x0 + c * .5, y0 + (i + 1.65) * c, nm, {anchor: 'middle', size: sz, fill: 'var(--fam)'})).join('');
    let ordered = 0, merged = 0;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
      const x = x0 + (j + 1) * c, y = y0 + (i + 1) * c;
      if (i === j) { s += `<rect x="${f1(x + 2)}" y="${f1(y + 2)}" width="${f1(c - 4)}" height="${f1(c - 4)}" fill="none" stroke="var(--quiet)" stroke-width="1" opacity=".4"/>` + seg(x + 6, y + 6, x + c - 6, y + c - 6, 'var(--quiet)', 1, '', .5); continue; }
      ordered++; const upper = j > i, fade = !upper && k > .55;
      if (upper && k > .55) merged++;
      s += `<rect x="${f1(x + 2)}" y="${f1(y + 2)}" width="${f1(c - 4)}" height="${f1(c - 4)}" rx="3" fill="${upper ? 'var(--amt)' : 'var(--fam)'}" fill-opacity="${fade ? .05 : .25}" stroke="${upper ? 'var(--amt)' : 'var(--fam)'}" stroke-width="1.2" opacity="${clamp(k * 3)}"/>` + txt(x + c / 2, y + c / 2 + 4, names[i] + names[j], {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--ink)', op: fade ? .25 : clamp(k * 3)});
    }
    const tx = n ? 12 : W * .56, ty = n ? y0 + 6.6 * c : H * .22, rh = n ? 19 : 28;
    s += txt(tx, ty, 'Ferris wheel car: 2 seats, 5 friends', {size: n ? 12 : 15, fill: 'var(--quiet)'}) + txt(tx, ty + rh, 'left seat × right seat: 5 × 4 = 20', {size: n ? 12 : 15, fill: 'var(--ink)'});
    if (k > .55) s += txt(tx, ty + 2 * rh, 'AB and BA are the same pair: 20 ÷ 2 = 10', {size: n ? 12 : 15, fill: 'var(--amt)'});
    read = cell('Friends', '5') + cell('In order', '20') + cell('Each pair counted', 'twice') + cell('Pairs', k > .55 ? '10' : '…', true);
    label = 'A 5 by 5 grid of friends A to E: leaving out the diagonal gives 20 ordered seatings; AB and BA are the same pair, so there are 10 pairs.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .6), cx = W * (n ? .5 : .3), cy = H * (n ? .36 : .5), r = Math.min(W * (n ? .3 : .2), H * .3), pts = Array.from({length: 6}, (_, i) => [cx + r * Math.cos(i * Math.PI / 3 - Math.PI / 2), cy + r * Math.sin(i * Math.PI / 3 - Math.PI / 2)]);
    const pairs = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) pairs.push([i, j]);
    const drawn = Math.round(k * 15);
    pairs.slice(0, drawn).forEach(([i, j]) => s += seg(...pts[i], ...pts[j], 'var(--amt)', 1.6, '', .8));
    pts.forEach(([x, y], i) => s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${n ? 11 : 14}" fill="var(--sheet)" stroke="var(--fam)" stroke-width="2"/>` + txt(x, y + 4, String(i + 1), {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--ink)'}));
    const tx = n ? 12 : W * .6, ty = n ? H * .76 : H * .28, rh = n ? 19 : 28;
    s += txt(tx, ty, '6 judges, every pair shakes hands once', {size: n ? 12 : 15, fill: 'var(--quiet)'});
    if (k > .5) s += txt(tx, ty + rh, '6 × 5 = 30, but each handshake', {size: n ? 12 : 15, fill: 'var(--ink)'}) + txt(tx, ty + 2 * rh, 'was counted twice: 15', {size: n ? 12 : 15, fill: 'var(--amt)'});
    read = cell('Judges', '6') + cell('Each shakes', '5 hands') + cell('Drawn', String(drawn)) + cell('Handshakes', k > .5 ? '15' : '…', true);
    label = `Six judges at the corners of a hexagon; lines join every pair: ${drawn} of the 15 handshakes drawn.`;
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = CF.HATCH, read = '', label = '';
  if (step === 'triangle') {
    const k = clamp(p / .75), rows = Math.min(7, Math.floor(k * 7.99)), cx = n ? W / 2 : W * .3, ty = H * .14, rh = Math.min(H * .1, n ? 30 : 46), cw = n ? 36 : 50;
    for (let r = 0; r < rows; r++) for (let c = 0; c <= r; c++) {
      const x = cx + (c - r / 2) * cw, y = ty + r * rh, hi = r === 5 && c === 2;
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${n ? 13 : 17}" fill="${hi ? 'var(--amt)' : 'var(--fam)'}" fill-opacity="${hi ? .4 : .12}" stroke="${hi ? 'var(--amt)' : 'var(--fam)'}" stroke-width="1.2"/>` + txt(x, y + 4, String(choose(r, c)), {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)'});
    }
    const tx = n ? 12 : W * .6, tyy = n ? H * .8 : H * .24, lh = n ? 18 : 26;
    [['each number = the two above it, added', 'var(--ink)'], ['row 5, spot 2: 10 ways to pick 2 of 5', 'var(--amt)'], ['Yang Hui, 1261 (crediting Jia Xian)', 'var(--quiet)'], ['in Europe: "Pascal\'s triangle"', 'var(--quiet)']].forEach(([t, c], i) => { if (k > .3 + i * .15) s += txt(tx, tyy + i * lh, t, {size: n ? 11 : 14, fill: c}); });
    read = cell('Rows shown', String(rows)) + cell('Row 5', '1 5 10 …') + cell('5 choose 2', '10', true) + cell('Also called', 'Yang Hui\'s');
    label = 'A number triangle where each entry is the sum of the two above; row 5 reads 1, 5, 10, 10, 5, 1, and the 10 counts the pairs from 5 friends.';
  } else if (step === 'break') {
    const k = clamp(p / .75), cx = W * (n ? .5 : .3), cy = H * (n ? .3 : .44), dw = n ? 44 : 56;
    s += `<rect x="${f1(cx - dw * 1.9)}" y="${f1(cy - dw * .8)}" width="${f1(dw * 3.8)}" height="${f1(dw * 1.6)}" rx="10" fill="var(--quiet)" fill-opacity=".1" stroke="var(--ink)" stroke-width="2"/><path d="M${f1(cx - dw)} ${f1(cy - dw * .8)}v${f1(-dw * .7)}a${f1(dw)} ${f1(dw)} 0 0 1 ${f1(2 * dw)} 0v${f1(dw * .7)}" fill="none" stroke="var(--ink)" stroke-width="5"/>`;
    const code = [7, 7, 2], spin = t => Math.floor((t * 37) % 10);
    code.forEach((v, i) => { const x = cx + (i - 1) * dw * 1.15, d = k > .3 + i * .15 ? v : spin(p * 10 + i); s += `<rect x="${f1(x - dw * .45)}" y="${f1(cy - dw * .5)}" width="${f1(dw * .9)}" height="${f1(dw)}" rx="4" fill="var(--sheet)" stroke="var(--fam)" stroke-width="1.6"/>` + txt(x, cy + dw * .18, String(d), {anchor: 'middle', size: n ? 22 : 28, fill: 'var(--ink)'}); });
    const tx = n ? 12 : W * .6, ty = n ? H * .64 : H * .24, rh = n ? 19 : 28;
    [['locker code: 3 digits, repeats allowed', 'var(--quiet)'], ['10 × 10 × 10 = 1,000 codes', 'var(--amt)'], ['not 10 × 9 × 8 = 720', 'var(--no)'], ['ask first: does order matter?', 'var(--ink)'], ['can things repeat?', 'var(--ink)']].forEach(([t, c], i) => { if (k > i * .15) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: c}); });
    read = cell('Digits', '3') + cell('Repeats', 'allowed') + cell('Codes', '1,000', true) + cell('Without repeats', '720');
    label = 'A three-digit locker padlock showing 7 7 2: with repeats allowed there are 1,000 codes, not the 720 you get without repeats.';
  } else if (step === 'names') {
    const tx = n ? 12 : W * .08, ty = H * .16, rh = n ? 26 : 36;
    [['8! = 8 × 7 × … × 1 = 40,320', 'factorial', 'var(--amt)'], ['order matters: 5 × 4 = 20', 'permutations', 'var(--fam)'], ['order doesn\'t: 20 ÷ 2 = 10', 'combinations, "5 choose 2"', 'var(--rate)'], ['3 pies × 4 drinks = 12', 'multiplication principle', 'var(--ink)']].forEach(([a, b, c], i) => s += txt(tx, ty + i * rh * (n ? 1.7 : 1.4), a, {size: n ? 13 : 17, fill: c}) + txt(tx + (n ? 0 : 10), ty + i * rh * (n ? 1.7 : 1.4) + (n ? 18 : 22), b, {size: n ? 11 : 13, fill: 'var(--quiet)'}));
    if (!n) s += CF.ribbon(W * .82, H * .3, 30, '1st') + CF.ribbon(W * .82, H * .62, 24, '2nd', {col: 'var(--quiet)'});
    read = cell('n × … × 1', 'n!') + cell('Order counts', 'permutation') + cell('5 choose 2', 'C(5, 2)', true) + cell('Rule', 'multiply');
    label = 'The real names: factorial, permutations, combinations, and the multiplication principle, each with its example from the page.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '701', title: 'Ways to choose', real: 'Counting and combinations',
  intro: 'How many ways can things be lined up, or picked? You could list them all, but the lists get long fast. Multiplying counts them for you, as long as you ask two questions first: does order matter, and can things repeat?',
  remember: ['102', 'Chairs stand in 6 rows of 7. How many chairs?', [['13', 0], ['42', 1], ['67', 0]], '6 groups of 7 is 6 × 7 = 42. Counting ways to choose is groups of groups too.'],
  cards: [
    ['cone', 'hook', 1.6, 'The scene', 'Three scoops', '<p>The ice cream stand at the County Fair stacks one scoop each of strawberry, vanilla and chocolate. Kids insist the order matters: chocolate on top is a different cone.</p><p>How many different cones are there? List them: SVC, SCV, VSC, VCS, CSV, CVS. Six.</p>'],
    ['cone', 'tree', 1.3, 'Count without listing', 'Branches multiply', '<p>The pie stand\'s deal is any pie with any drink. Three pies, and each one branches into four drinks.</p><p>Every pie has the same four branches, so the meals come in 3 groups of 4: 3 × 4 = 12. For the cones: 3 choices for the bottom, 2 for the middle, 1 for the top: 3 × 2 × 1 = 6.</p>'],
    ['line', 'guess', 1, 'Your guess first', 'Eight pies in a row', '<p>The judges line up the 8 prize pies on a long table. Any order will do.</p><p>How many different orders are there?</p>', {id: 'pies', correct: '40320', opts: [['64', '64'], ['2000', 'About 2,000'], ['40320', 'About 40,000']], ok: 'Yes: 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40,320.', no: 'Not quite. It is 40,320: 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1.'}],
    ['line', 'reveal', 1.4, 'It explodes', '8 × 7 × 6 × … × 1', '<p>Any of 8 pies can go first. Then 7 are left for the second spot, 6 for the third, and so on. Multiply: 40,320 orders.</p><p>Psychologists gave people 5 seconds to guess 8 × 7 × … × 1. The middle answer was 2,250; people shown 1 × 2 × … × 8 said 512. Both are far too small.</p>'],
    ['line', 'choose', 1.4, 'When order doesn\'t matter', 'Pairs, not seatings', '<p>The Ferris wheel car has a left seat and a right seat. From 5 friends, that is 5 × 4 = 20 seatings.</p><p>But if you only care who rides together, AB and BA are the same pair. Every pair was counted twice: 20 ÷ 2 = 10 pairs.</p>'],
    ['line', 'try', 1.3, 'Try it', 'Handshakes', '<p>Before you scroll: the 6 judges each shake hands once with every other judge. How many handshakes?</p><p>Each judge shakes 5 hands: 6 × 5 = 30. But that counts every handshake from both ends, so there are 15.</p>', null, 'try'],
    ['hist', 'triangle', 1.3, 'A little history', 'A triangle of counts', '<p>Start with 1, and make each new number the sum of the two above it. Row 5 reads 1, 5, 10, 10, 5, 1: the 10 is the number of pairs from 5.</p><p>Yang Hui printed this triangle in 1261, crediting Jia Xian. In Europe it took Pascal\'s name centuries later.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'When repeats are allowed', '<p>A fair locker has a 3-digit code. Digits can repeat (7-7-2 is fine), so each dial has all 10 choices: 10 × 10 × 10 = 1,000 codes, not 10 × 9 × 8 = 720.</p><p>So before you multiply, ask: does order matter? Can things repeat? Mixing those up is the most common counting slip.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Factorials and combinations', '<p>8 × 7 × … × 1 is <b>8 factorial</b>, written 8!. Arrangements where order matters are <b>permutations</b>; selections where it doesn\'t are <b>combinations</b>, and "how many ways to pick 2 of 5" is written <b>5 choose 2</b> or C(5, 2). Multiplying the choices at each step is the <b>multiplication principle</b>; drawn out, it is a <b>tree diagram</b>.</p>']
  ],
  sheets: [['cone', '701A'], ['line', '701B'], ['hist', '701C']],
  prac: [
    ['Ten pies are entered. In how many ways can 1st, 2nd and 3rd prize be awarded?', ['Order matters: first, second, third are different prizes.', '10 choices for 1st, 9 left for 2nd, 8 for 3rd.', '10 × 9 × 8 = <b>720</b> ways.']],
    ['Three judges are picked from 10 volunteers, with no ranks. How many different panels?', '<b>120.</b> In order it would be 10 × 9 × 8 = 720, but each panel of 3 shows up 3! = 6 times: 720 ÷ 6 = 120.'],
    ['Fair wristbands carry 2 letters then 2 digits, repeats allowed. How many different codes?', '<b>67,600.</b> 26 × 26 × 10 × 10.']
  ],
  names: [['8 × 7 × … × 1', '8 factorial, written 8!.'], ['Arrangements where order matters', 'Permutations.'], ['Selections where order doesn\'t', 'Combinations.'], ['Ways to pick 2 of 5', '5 choose 2, C(5, 2) = 10.'], ['Multiply the choices at each step', 'The multiplication principle.'], ['The picture of it', 'A tree diagram.'], ['The triangle of sums', 'Pascal\'s triangle, or Yang Hui\'s triangle.']],
  sources: [
    ['Tversky & Kahneman (1974), anchoring: 8 × 7 × … × 1 estimated at 2,250, 1 × 2 × … × 8 at 512', 'https://en.wikipedia.org/wiki/Anchoring_effect'],
    ['Batanero, Navarro-Pelayo & Godino (1997): combinatorial reasoning in 720 pupils aged 14–15', 'https://www.ugr.es/~batanero/pages/ARTICULOS/Implicitmodel.htm'],
    ['Britannica: Pascal\'s triangle (Jia Xian, Yang Hui)', 'https://www.britannica.com/science/Pascals-triangle'],
    ['Pascal\'s triangle: history and names', 'https://en.wikipedia.org/wiki/Pascal%27s_triangle']
  ],
  outro: 'Next door: 702 How likely? turns these counts into chances, 006 Groups of things is where choosing from a set began, and 102 Groups of groups is the multiplying underneath it all.'
};
buildPage(PAGE);
