/* ---------- 702 How likely?: scenes ---------- */
const S = {};
/* a fixed list of die rolls from the Park–Miller generator (seed 2026), so every reader sees the same run */
const ROLLS = (() => { let x = 2026; const out = []; for (let i = 0; i < 600; i++) { x = (x * 16807) % 2147483647; out.push(1 + Math.floor(x * 6 / 2147483647)); } return out; })();

S.raffle = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = CF.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), dx = n ? W * .26 : W * .2, dy = H * (n ? .32 : .42), r = Math.min(W * (n ? .18 : .12), H * .2);
    s += CF.bunting(10, W - 10, 14) + CF.drum(dx, dy, r, p * 9);
    const cols = n ? 10 : 20, rows = 200 / cols, tw = (n ? W - 24 : W * .52) / cols, th = Math.min(tw * .55, (n ? H * .34 : H * .7) / rows), x0 = n ? 12 : W * .42, y0 = n ? H * .6 : H * .14, shown = Math.round(200 * clamp(k * 1.4));
    for (let i = 0; i < shown; i++) { const mine = i >= 120 && i < 125; s += CF.ticket(x0 + (i % cols) * tw + 1, y0 + Math.floor(i / cols) * th + 1, tw - 2, th - 2, null, {col: mine ? 'var(--amt)' : 'var(--rate)', op: mine ? .8 : .18}); }
    if (k > .75) s += txt(n ? 12 : W * .42, (n ? y0 - 10 : y0 + rows * th + 22), 'your 5 tickets out of 200: 5 ÷ 200 = 1/40 = 2.5%', {size: n ? 12 : 15, fill: 'var(--amt)'});
    read = cell('Tickets sold', '200') + cell('Yours', '5') + cell('Chance', k > .75 ? '1 in 40' : '…', true) + cell('As a percent', k > .75 ? '2.5%' : '…');
    label = 'The raffle drum and 200 tickets, 5 of them yours: your chance of winning is 5 out of 200, 1 in 40, 2.5 percent.';
  } else if (step === 'long') {
    const k = clamp(p / .85), m = Math.max(1, Math.round(600 * k)), six = ROLLS.slice(0, m).filter(v => v === 6).length;
    const gx = n ? W * .12 : W * .1, gw = n ? W * .82 : W * .62, gy = H * .82, gh = H * .56, Y = f => gy - f / .4 * gh, X = i => gx + i / 600 * gw;
    s += seg(gx, gy, gx + gw, gy, 'var(--ink)', 1.3) + seg(gx, gy, gx, gy - gh, 'var(--ink)', 1.3);
    [0, .1, 1 / 6, .3].forEach(v => s += seg(gx, Y(v), gx + gw, Y(v), v === 1 / 6 ? 'var(--rate)' : 'var(--ink)', v === 1 / 6 ? 1.4 : .6, v === 1 / 6 ? '6 4' : '3 4', v === 1 / 6 ? 1 : .35) + txt(gx - 6, Y(v) + 4, v === 1 / 6 ? '1/6' : String(v), {anchor: 'end', size: n ? 10 : 12, fill: v === 1 / 6 ? 'var(--rate)' : 'var(--quiet)'}));
    [0, 200, 400, 600].forEach(i => s += txt(X(i), gy + 16, String(i), {anchor: 'middle', size: n ? 10 : 11, fill: 'var(--quiet)'}));
    let d = '', c = 0; for (let i = 0; i < m; i++) { if (ROLLS[i] === 6) c++; d += (i ? 'L' : 'M') + f1(X(i + 1)) + ' ' + f1(Y(c / (i + 1))); }
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2"/>` + CF.die(n ? W - 34 : W * .84, H * .2, n ? 34 : 46, ROLLS[m - 1]);
    s += txt(gx, H * .12, 'share of sixes so far', {size: n ? 12 : 15, fill: 'var(--amt)'});
    read = cell('Rolls', String(m)) + cell('Sixes', String(six)) + cell('Share', (six / m).toFixed(3), true) + cell('Chance', '1/6 ≈ 0.167');
    label = `One die rolled ${m} times: ${six} sixes, a share of ${(six / m).toFixed(3)}; the share wobbles early and settles near one sixth.`;
  }
  return {svg: s, read, label};
};

S.dice = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = CF.HATCH, read = '', label = '';
  if (step === 'guess') {
    const d = n ? 40 : 56, y = H * .42, x1 = W * (n ? .26 : .22), x2 = W * (n ? .72 : .6);
    s += CF.die(x1 - d * .6, y, d, 5) + CF.die(x1 + d * .6, y, d, 6) + CF.die(x2 - d * .6, y, d, 6) + CF.die(x2 + d * .6, y, d, 6);
    s += txt(x1, y + d + 10, 'a 5 and a 6', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'}) + txt(x2, y + d + 10, 'two 6s', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'}) + txt(W / 2, H * .14, 'roll two dice: which is more likely?', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    read = cell('Dice', '2') + cell('Faces each', '6') + cell('5 and 6', '?', true) + cell('6 and 6', '?');
    label = 'Two dice showing a 5 and a 6, and two dice showing double six; which result is more likely is the question.';
  } else if (step === 'reveal' || step === 'sums') {
    const k = clamp(p / .8), c = Math.min(W * (n ? .12 : .065), H * (n ? .09 : .11)), x0 = n ? (W - 7 * c) / 2 : W * .06, y0 = H * .12;
    for (let i = 1; i <= 6; i++) s += CF.die(x0 + (i + .5) * c, y0 + c * .5, c * .62, i, {col: 'var(--red)'}) + CF.die(x0 + c * .5, y0 + (i + .5) * c, c * .62, i, {col: 'var(--rate)'});
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
      const x = x0 + a * c, y = y0 + b * c, sum = a + b;
      let fill = 'var(--quiet)', op = .08;
      if (step === 'reveal') { if (k > .3 && sum === 11) { fill = 'var(--amt)'; op = .55; } if (k > .6 && a === 6 && b === 6) { fill = 'var(--fam)'; op = .55; } }
      else { const t = clamp(k * 1.4 - (sum - 2) * .08); fill = sum === 7 ? 'var(--amt)' : 'var(--fam)'; op = .12 + .3 * t * (sum === 7 ? 1.5 : 1); }
      s += `<rect x="${f1(x + 1.5)}" y="${f1(y + 1.5)}" width="${f1(c - 3)}" height="${f1(c - 3)}" rx="3" fill="${fill}" fill-opacity="${op.toFixed(2)}" stroke="var(--ink)" stroke-width=".6" stroke-opacity=".4"/>` + txt(x + c / 2, y + c / 2 + 4, String(sum), {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--ink)', op: step === 'sums' || sum === 11 || sum === 12 ? 1 : .45});
    }
    const tx = n ? 12 : W * .56, ty = n ? y0 + 7.6 * c : H * .2, rh = n ? 19 : 28;
    if (step === 'reveal') {
      s += txt(tx, ty, 'red die across, blue die down: 36 results', {size: n ? 12 : 15, fill: 'var(--quiet)'});
      if (k > .3) s += txt(tx, ty + rh, '5 and 6: red 5 + blue 6, or red 6 + blue 5', {size: n ? 12 : 15, fill: 'var(--amt)'}) + txt(tx, ty + 2 * rh, '2 squares: 2/36', {size: n ? 12 : 15, fill: 'var(--amt)'});
      if (k > .6) s += txt(tx, ty + 3 * rh, 'two 6s: only 1 square: 1/36', {size: n ? 12 : 15, fill: 'var(--fam)'});
      const gv = G['702-dice'];
      if (k > .95 && gv && gv !== '56') s += txt(tx, ty + 4.2 * rh, gv === 'same' ? 'Not equal: the dice are different dice.' : 'Two 6s is the rarer one.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('All results', '36') + cell('5 and 6', k > .3 ? '2/36' : '…', true) + cell('Two 6s', k > .6 ? '1/36' : '…') + cell('Ratio', '2 to 1');
      label = 'A 6 by 6 grid of results for a red and a blue die: a 5 and a 6 fills two squares, double six only one, so it is twice as likely.';
    } else {
      const bx = n ? 12 : W * .56, by = n ? H * .97 : H * .82, bw = n ? W - 24 : W * .38, bh = n ? H * .2 : H * .5;
      for (let t = 2; t <= 12; t++) { const cnt = 6 - Math.abs(7 - t), x = bx + (t - 2) * bw / 11, w = bw / 11 * .75, h = cnt / 6 * bh * clamp(k * 1.4 - (t - 2) * .05); s += `<rect x="${f1(x)}" y="${f1(by - h)}" width="${f1(w)}" height="${f1(h)}" fill="${t === 7 ? 'var(--amt)' : 'var(--fam)'}" fill-opacity=".45"/>` + txt(x + w / 2, by + 13, String(t), {anchor: 'middle', size: n ? 9 : 11, fill: 'var(--quiet)'}); }
      if (!n) s += txt(bx, by - bh - 14, 'how many squares give each sum', {size: 14, fill: 'var(--quiet)'});
      read = cell('Sum 7', '6/36 = 1/6', true) + cell('Sum 2 or 12', '1/36 each') + cell('Sum 11', '2/36') + cell('Most likely', '7');
      label = 'The same grid coloured by sum: 7 appears on 6 of the 36 squares, the most of any sum; 2 and 12 appear once each.';
    }
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), jx = W * (n ? .3 : .22), jy = H * (n ? .44 : .62), jw = n ? 110 : 150, jh = n ? 120 : 170;
    s += `<path d="M${f1(jx - jw / 2)} ${f1(jy - jh)}v${f1(jh * .1)}q-10 10 -10 30v${f1(jh * .7)}q0 10 10 10h${f1(jw)}q10 0 10 -10v${f1(-jh * .7)}q0 -20 -10 -30v${f1(-jh * .1)}Z" fill="var(--rate)" fill-opacity=".06" stroke="var(--ink)" stroke-width="1.8"/>`;
    const marbles = ['r', 'r', 'r', 'b', 'b', 'b', 'b', 'b', 'y', 'y'], col = {r: 'var(--red)', b: 'var(--rate)', y: 'var(--yel)'};
    marbles.forEach((m, i) => { const x = jx - jw * .32 + (i % 4) * jw * .21, y = jy - 16 - Math.floor(i / 4) * (n ? 24 : 32); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${n ? 10 : 13}" fill="${col[m]}" fill-opacity=".7" stroke="var(--ink)" stroke-width="1"/>`; });
    const tx = n ? 12 : W * .5, ty = n ? H * .64 : H * .28, rh = n ? 20 : 30;
    s += txt(tx, ty, '3 red, 5 blue, 2 yellow; pick one blind', {size: n ? 12 : 15, fill: 'var(--quiet)'});
    if (k > .4) s += txt(tx, ty + rh, 'red: 3 out of 10 = 0.3', {size: n ? 13 : 16, fill: 'var(--red)'});
    if (k > .75) s += txt(tx, ty + 2 * rh, 'not red: 7 out of 10 = 1 − 0.3 = 0.7', {size: n ? 13 : 16, fill: 'var(--ink)'});
    read = cell('Marbles', '10') + cell('Red', '3') + cell('P(red)', k > .4 ? '0.3' : '…', true) + cell('P(not red)', k > .75 ? '0.7' : '…');
    label = 'A jar of 10 marbles, 3 red, 5 blue and 2 yellow: the chance of red is 3 in 10, and of not red 7 in 10.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = CF.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .16;
    const rows = [['1494', 'Luca Pacioli prints the "problem of points": how to split the stakes of an unfinished game', 'var(--quiet)'], ['1500s', 'Gerolamo Cardano writes on dice; the book appears only in 1663, long after his death', 'var(--ink)'], ['1654', 'Asked by the Chevalier de Méré, Blaise Pascal and Pierre de Fermat solve it in letters: count the ways the game could still go', 'var(--amt)'], ['1657', 'Christiaan Huygens prints the first book on chance', 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .2) return; const parts = wrapL(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 70), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 10 : 16); });
    read = cell('Puzzle', 'unfinished game') + cell('Solved', '1654', true) + cell('By letter', 'Pascal, Fermat') + cell('First book', 'Huygens');
    label = 'A timeline of the problem of points, from Pacioli in 1494 to the Pascal and Fermat letters of 1654 and Huygens\' book.';
  } else if (step === 'break') {
    const k = clamp(p / .7), r = n ? 18 : 24, gap = (W - 40) / 6;
    for (let i = 0; i < 6; i++) { const x = 20 + gap * (i + .5), y = H * .42; if (i < 5) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="var(--yel)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.6"/>` + txt(x, y + 5, 'H', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'}); else s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="none" stroke="var(--amt)" stroke-width="1.6" stroke-dasharray="4 3"/>` + txt(x, y + 6, '?', {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--amt)'}); }
    s += txt(W / 2, H * .16, 'five heads in a row. Is tails "due"?', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
    if (k > .4) s += txt(W / 2, H * .66, 'the coin has no memory: heads 1/2, tails 1/2', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--amt)'});
    if (k > .7) s += txt(W / 2, H * .66 + (n ? 22 : 30), 'expecting tails is the gambler\'s fallacy', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
    read = cell('Run so far', '5 heads') + cell('Next heads', '1/2') + cell('Next tails', '1/2', true) + cell('Memory', 'none');
    label = 'Five coins showing heads and a sixth still to be tossed: it is still one half heads, one half tails.';
  } else if (step === 'names') {
    const c = Math.min(W * (n ? .075 : .055), H * .09), x0 = n ? 12 : W * .06, y0 = H * .1;
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) s += `<rect x="${f1(x0 + (a - 1) * c + 1)}" y="${f1(y0 + (b - 1) * c + 1)}" width="${f1(c - 2)}" height="${f1(c - 2)}" rx="2" fill="${a + b === 7 ? 'var(--amt)' : 'var(--quiet)'}" fill-opacity="${a + b === 7 ? .5 : .1}"/>`;
    s += txt(x0, y0 + 6 * c + 16, 'sample space: 36 outcomes', {size: n ? 11 : 13, fill: 'var(--quiet)'}) + txt(x0, y0 + 6 * c + 32, 'event "sum is 7": 6 of them', {size: n ? 11 : 13, fill: 'var(--amt)'});
    const tx = n ? 12 : W * .5, ty = n ? y0 + 6 * c + 56 : H * .2, rh = n ? 19 : 28;
    [['P(event) = favourable ÷ all', 'var(--ink)'], ['(when all are equally likely)', 'var(--quiet)'], ['P(not A) = 1 − P(A)', 'var(--fam)'], ['long run: share → probability', 'var(--rate)']].forEach(([t, cc], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: cc}));
    read = cell('Every result', 'sample space') + cell('A set of results', 'event', true) + cell('Not A', 'complement') + cell('Share settles', 'large numbers');
    label = 'The 36-square grid labelled as a sample space, with the event sum is 7 highlighted, and the rules for probability and complements.';
  }
  return {svg: s, read, label};
};
function wrapL(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '702', title: 'How likely?', real: 'Probability',
  intro: 'A chance is a fraction: the ways you win out of all the ways it can go, as long as every way is equally likely. The hard part is counting the ways honestly, and the dice will try to fool you.',
  remember: ['701', 'Three different scoops are stacked on a cone. How many orders are there?', [['3', 0], ['6', 1], ['9', 0]], '3 × 2 × 1 = 6. Counting all the ways is the first half of every chance.'],
  cards: [
    ['raffle', 'hook', 1.6, 'The scene', 'The raffle drum', '<p>The fair sells 200 raffle tickets for the prize quilt, and you buy 5. The drum spins, and every ticket has the same chance of coming out.</p><p>So your chance is 5 out of 200: 1 in 40, or 2.5%. Ways you win ÷ all the ways, when every way is equally likely.</p>'],
    ['dice', 'guess', 1, 'Your guess first', 'Two dice', '<p>At the dice booth you roll two ordinary dice.</p><p>Which is more likely: getting a 5 and a 6, or getting two 6s?</p>', {id: 'dice', correct: '56', opts: [['same', 'Equally likely'], ['56', 'A 5 and a 6'], ['66', 'Two 6s']], ok: 'Yes. A 5 and a 6 can happen two ways, two 6s only one: 2/36 against 1/36.', no: 'Not quite. A 5 and a 6 is twice as likely: 2 ways out of 36, against 1 way for two 6s.'}],
    ['dice', 'reveal', 1.4, 'Count honestly', 'The dice are different dice', '<p>Paint one die red and one blue. Now there are 36 results, all equally likely. "A 5 and a 6" is red 5 + blue 6 or red 6 + blue 5: two squares. "Two 6s" is one square.</p><p>Many people, even after a probability course, call them equal. Researchers have a name for it: the equiprobability bias.</p>'],
    ['dice', 'sums', 1.3, 'The lucky 7', 'Adding the dice', '<p>Color the grid by the sum. A 7 shows up on 6 squares: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. That is 6/36 = 1/6, the most likely sum.</p><p>A 2 or a 12 shows up on just one square each. That\'s why the booth pays more for 12.</p>'],
    ['raffle', 'long', 1.4, 'In the long run', 'Roll it 600 times', '<p>Probability doesn\'t say what the next roll will be. It says what share of many rolls you should expect.</p><p>Roll a die and keep track of the share of sixes. Early on it jumps around; after hundreds of rolls it settles near 1/6.</p>'],
    ['dice', 'try', 1.3, 'Try it', 'Marbles in a jar', '<p>Before you scroll: a jar holds 3 red, 5 blue and 2 yellow marbles. You pick one without looking. What is the chance it\'s red? Not red?</p><p>Red: 3/10 = 0.3. Not red: 7/10 = 0.7. A chance and its opposite always add up to 1.</p>', null, 'try'],
    ['hist', 'history', 1.3, 'A little history', 'An unfinished game', '<p>If a game is stopped early, how should the stakes be split? Writers puzzled over it for centuries.</p><p>In 1654 Blaise Pascal and Pierre de Fermat solved it in letters, by counting the ways the game could still have gone. Those letters are where probability began as mathematics.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Dice have no memory', '<p>A coin lands heads five times in a row. Surely tails is "due"?</p><p>No. The coin doesn\'t know what it did before: tails is still 1/2. The share evens out over thousands of tosses because the early run gets swamped, not because the coin makes up for it.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Probability', '<p>Each way it can go is an <b>outcome</b>; all of them together are the <b>sample space</b>. A set of outcomes you care about is an <b>event</b>. When outcomes are equally likely, its <b>probability</b> is favourable ÷ all. "Not A" is the <b>complement</b>: 1 − P(A). The share settling down over many tries is the <b>law of large numbers</b>; expecting a streak to reverse is the <b>gambler\'s fallacy</b>.</p>']
  ],
  sheets: [['raffle', '702A'], ['dice', '702B'], ['hist', '702C']],
  prac: [
    ['Two dice are rolled. What is the chance the sum is 7?', ['There are 6 × 6 = 36 equally likely results.', 'Six give 7: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1.', '6/36 = <b>1/6</b>.']],
    ['A spinner has 8 equal parts, 3 of them green. What is the chance of green? Of not green?', '<b>3/8 = 0.375</b> for green; <b>5/8</b> for not green (1 − 3/8).'],
    ['Five tickets, one of them the winner; you draw 2 at random. What is the chance you hold the winner?', '<b>2/5.</b> There are 10 possible pairs (5 choose 2), and 4 of them contain the winner: 4/10.']
  ],
  names: [['One way it can go', 'An outcome.'], ['All the ways together', 'The sample space.'], ['A set of outcomes you care about', 'An event.'], ['Favourable ÷ all, when equally likely', 'Its probability.'], ['Not A', 'The complement, 1 − P(A).'], ['The share settles over many tries', 'The law of large numbers.'], ['"Tails is due"', 'The gambler\'s fallacy.']],
  sources: [
    ['Lecoutre (1992): "a 5 and a 6" vs "two 6s" and the equiprobability bias', 'https://doi.org/10.1007/BF00540060'],
    ['Gauvrit & Morsanyi (2014): the equiprobability bias from a mathematical and psychological perspective', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4310748/'],
    ['APS News: Pascal\'s letters to Fermat on the problem of points (1654)', 'https://www.aps.org/apsnews/2009/07/pascal-letters-fermat-points'],
    ['Problem of points: Pacioli, Cardano, Pascal and Fermat', 'https://en.wikipedia.org/wiki/Problem_of_points'],
    ['Gambler\'s fallacy', 'https://en.wikipedia.org/wiki/Gambler%27s_fallacy']
  ],
  outro: 'Next door: 703 Numbers that come out of chance gives each outcome a number, 706 Surprise, measured weighs how surprising an outcome is, and 905 A wave of chances is where probability runs the whole universe.'
};
buildPage(PAGE);
