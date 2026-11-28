/* ---------- 104 Tenths and hundredths: scenes ---------- */
const S = {};
/* a hundred grid: 10 × 10 squares of side c at (x, y); the first `n` squares (column by column, as tenths) shaded */
function grid100(x, y, c, n, col = 'var(--amt)', o = {}) {
  let g = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(10 * c)}" height="${f1(10 * c)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
  for (let i = 0; i < 100; i++) {
    const col_ = Math.floor(i / 10), row = i % 10, on = i < n;
    g += `<rect x="${f1(x + col_ * c + .5)}" y="${f1(y + row * c + .5)}" width="${f1(c - 1)}" height="${f1(c - 1)}" fill="${on ? col : 'none'}" fill-opacity="${on ? .45 : 0}" stroke="var(--ink)" stroke-width=".4" stroke-opacity=".35"/>`;
  }
  for (let k = 1; k < 10; k++) g += seg(x + k * c, y, x + k * c, y + 10 * c, 'var(--ink)', o.tenths ? 1.4 : .6, '', o.tenths ? .8 : .4);
  return g;
}
/* a market scale with a digital read-out */
function digital(x, y, w, reading, o = {}) {
  return `<rect x="${f1(x - w / 2)}" y="${f1(y)}" width="${f1(w)}" height="${f1(w * .42)}" rx="6" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.6"/><rect x="${f1(x - w * .32)}" y="${f1(y + w * .1)}" width="${f1(w * .64)}" height="${f1(w * .2)}" rx="3" fill="var(--bg)" stroke="var(--rate)" stroke-width="1.2"/>`
    + txt(x, y + w * .26, reading, {anchor: 'middle', size: o.size || w * .15, fill: 'var(--rate)'}) + seg(x - w * .55, y, x + w * .55, y, 'var(--ink)', 3);
}

S.grid = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), shown = Math.round(75 * clamp(k * 1.3)), c = n ? Math.min(W * .042, H * .042) : Math.min(W * .034, H * .06), gx = n ? W * .56 : W * .52, gy = n ? H * .36 : H * .2;
    const sx = n ? W * .26 : W * .22, sy = n ? H * .46 : H * .46;
    s += MK.sack(sx - 32, sy - 70, 64, 66, 'almonds', {size: n ? 10 : 12}) + digital(sx, sy, n ? 110 : 140, '0.75 kg');
    s += grid100(gx, gy, c, shown, 'var(--amt)', {tenths: true});
    const tenths = Math.floor(shown / 10), hund = shown % 10;
    s += txt(gx, gy - 10, `1 kg cut into 100 equal parts`, {size: n ? 11 : 13, fill: 'var(--quiet)'});
    s += txt(n ? 12 : W * .52, n ? gy + 10 * c + 24 : gy + 10 * c + 26, k > .8 ? '0.75 = 7 tenths and 5 hundredths = 75 of 100' : `${tenths} tenths and ${hund} hundredths`, {size: n ? 12 : 15, fill: 'var(--amt)'});
    read = cell('Scale reads', '0.75 kg') + cell('Tenths', String(tenths)) + cell('Hundredths', String(hund)) + cell('Squares shaded', `${shown} of 100`, true);
    label = `A digital market scale reading 0.75 kilograms beside a hundred grid; ${shown} of the 100 squares are shaded: 7 tenths and 5 hundredths.`;
  } else if (step === 'places') {
    const k = clamp(p / .8), x0 = n ? 20 : W * .08, x1 = W - (n ? 20 : W * .08), y1 = H * .3, y2 = H * .62;
    s += MK.rule(x0, x1, y1, 0, 1, {step: .1, lab: 1, size: n ? 10 : 13, fmt: v => v === 0 ? '0' : v === 1 ? '1' : v.toFixed(1)});
    if (k > .3) {
      const X = MK.X(x0, x1, 0, 1), a = X(.7), b = X(.8);
      s += `<rect x="${f1(a)}" y="${f1(y1 - 12)}" width="${f1(b - a)}" height="24" fill="var(--amt)" fill-opacity=".2"/>` + seg(a, y1 + 12, x0, y2 - 12, 'var(--amt)', 1, '4 3', .7) + seg(b, y1 + 12, x1, y2 - 12, 'var(--amt)', 1, '4 3', .7);
      s += MK.rule(x0, x1, y2, .7, .8, {step: .01, lab: 1, size: n ? 9 : 12, fmt: v => v.toFixed(2)});
      if (k > .6) s += dot(MK.X(x0, x1, .7, .8)(.75), y2, 'var(--amt)', 7) + txt(MK.X(x0, x1, .7, .8)(.75), y2 - 16, '0.75', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)'});
    }
    const tx = n ? 12 : W * .08, ty = H * .86;
    s += txt(tx, ty, 'ones . tenths hundredths thousandths: each place is 10 times smaller', {size: n ? 10 : 14, fill: 'var(--ink)'});
    read = cell('Places', 'ones . tenths') + cell('Each step', '10× smaller') + cell('0.7 to 0.8', '10 hundredths') + cell('Point', k > .6 ? '0.75' : '…', true);
    label = 'A ruler from 0 to 1 in tenths; the stretch from 0.7 to 0.8 is zoomed into ten hundredths, and 0.75 sits halfway.';
  }
  return {svg: s, read, label};
};

S.bags = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .75) : 0, ax = W * (n ? .27 : .22), bx = W * (n ? .73 : .5), sy = H * (n ? .3 : .42), w = n ? 100 : 130;
    s += MK.sack(ax - 30, sy - 66, 60, 62, 'A', {size: 16}) + digital(ax, sy, w, '0.8 kg') + MK.sack(bx - 30, sy - 66, 60, 62, 'B', {size: 16}) + digital(bx, sy, w, '0.75 kg');
    if (!rev) {
      s += txt(W / 2, n ? H * .92 : H * .1, 'which bag of almonds is heavier?', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
      read = cell('Bag A', '0.8 kg') + cell('Bag B', '0.75 kg') + cell('Heavier', '?', true) + cell('Digits', '1 vs 2');
      label = 'Two bags of almonds on digital scales: bag A reads 0.8 kilograms and bag B reads 0.75 kilograms.';
    } else {
      const c = Math.min(W * (n ? .032 : .02), H * .034), gy = sy + w * .55;
      s += grid100(ax - 5 * c, gy, c, Math.round(80 * clamp(k * 1.6)), 'var(--fam)', {tenths: true}) + grid100(bx - 5 * c, gy, c, Math.round(75 * clamp(k * 1.6)), 'var(--amt)', {tenths: true});
      if (k > .6) s += txt(ax, gy + 10 * c + 18, '0.80 = 80 hundredths', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--fam)'}) + txt(bx, gy + 10 * c + 18, '0.75 = 75 hundredths', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--amt)'});
      if (!n && k > .8) s += txt(W * .7, H * .2, 'A is heavier by 0.05 kg', {size: 16, fill: 'var(--ink)'}) + txt(W * .7, H * .2 + 24, '(50 grams)', {size: 14, fill: 'var(--quiet)'});
      const gv = G['104-bags'];
      if (k > .95 && gv && gv !== 'A') s += txt(W / 2, n ? H * .96 : H * .1, gv === 'B' ? 'More digits isn\'t more: 8 tenths beats 7 tenths.' : 'Not the same: 0.8 is 0.80, five hundredths more.', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'});
      read = cell('Bag A', '0.80 kg') + cell('Bag B', '0.75 kg') + cell('Heavier', k > .6 ? 'A' : '…', true) + cell('By', k > .8 ? '50 g' : '…');
      label = 'Shaded hundred grids: 0.8 is 80 hundredths and 0.75 is 75, so bag A is heavier by 0.05 kilograms, 50 grams.';
    }
  } else if (step === 'convert') {
    const k = clamp(p / .8), rows = [['1/2', .5, '0.5'], ['1/4', .25, '0.25'], ['3/8', .375, '0.375'], ['1/3', 1 / 3, '0.333…']];
    const x0 = n ? 24 : W * .1, x1 = W - (n ? 24 : W * .38), y0 = H * .16, rh = Math.min(H * .19, 74);
    rows.forEach(([f, v, d], i) => { if (k < i * .22) return; const y = y0 + i * rh; s += seg(x0, y, x1, y, 'var(--ink)', 1.2) + seg(x0, y - 6, x0, y + 6, 'var(--ink)', 1.2) + seg(x1, y - 6, x1, y + 6, 'var(--ink)', 1.2) + `<rect x="${f1(x0)}" y="${f1(y - 8)}" width="${f1((x1 - x0) * v)}" height="16" fill="var(--amt)" fill-opacity=".35"/>` + txt(x0, y - 14, f, {size: n ? 13 : 16, fill: 'var(--ink)'}) + txt(x0 + (x1 - x0) * v, y + 26, d, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'}); });
    if (!n) { const tx = W * .66, ty = H * .2; [['divide top by bottom:', 'var(--quiet)'], ['3 ÷ 8 = 0.375', 'var(--ink)'], ['1 ÷ 3 = 0.333…', 'var(--ink)'], ['some never stop:', 'var(--quiet)'], ['they repeat forever', 'var(--rate)']].forEach(([t, c], i) => { if (k > .5) s += txt(tx, ty + i * 26, t, {size: 15, fill: c}); }); }
    read = cell('1/4', '0.25') + cell('3/8', '0.375') + cell('1/3', '0.333…', true) + cell('Method', 'top ÷ bottom');
    label = 'Bars showing one half, one quarter, three eighths and one third as decimals: 0.5, 0.25, 0.375 and 0.333 repeating.';
  } else if (step === 'percent') {
    const k = clamp(p / .8), c = Math.min(W * (n ? .05 : .03), H * .055), gx = n ? W * .5 - 5 * c : W * .08, gy = H * .16;
    s += grid100(gx, gy, c, Math.round(15 * clamp(k * 2)), 'var(--amt)');
    const tx = n ? 12 : W * .5, ty = n ? gy + 10 * c + 30 : H * .22, rh = n ? 20 : 30;
    [['per cent = per hundred: 15% is 15 of 100', 'var(--amt)', 0], ['15% of $40 = ?', 'var(--ink)', .3], ['10% of $40 = $4 (one tenth)', 'var(--rate)', .45], ['5% = half of that = $2', 'var(--rate)', .6], ['15% = $4 + $2 = $6', 'var(--fam)', .75]].forEach(([t, c2, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c2}); });
    read = cell('15%', '15 of 100') + cell('10% of $40', '$4') + cell('5% of $40', '$2') + cell('15% of $40', k > .75 ? '$6' : '…', true);
    label = 'A hundred grid with 15 squares shaded: 15 percent. Fifteen percent of 40 dollars is 10 percent, 4 dollars, plus 5 percent, 2 dollars: 6 dollars.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), x = W * (n ? .26 : .2), y = H * (n ? .3 : .42);
    s += `<path d="M${f1(x - 40)} ${f1(y - 60)}L${f1(x - 18)} ${f1(y - 74)}Q${f1(x)} ${f1(y - 64)} ${f1(x + 18)} ${f1(y - 74)}L${f1(x + 40)} ${f1(y - 60)}L${f1(x + 32)} ${f1(y - 40)}L${f1(x + 26)} ${f1(y - 44)}L${f1(x + 26)} ${f1(y + 20)}L${f1(x - 26)} ${f1(y + 20)}L${f1(x - 26)} ${f1(y - 44)}L${f1(x - 32)} ${f1(y - 40)}Z" fill="var(--fam)" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.5"/>`;
    s += MK.tag(x + 30, y - 50, '$60', {size: n ? 13 : 15}) + (k > .3 ? MK.tag(x + 30, y - 16, '25% off', {col: 'var(--amt)', size: n ? 12 : 14}) : '');
    const tx = n ? 12 : W * .5, ty = n ? H * .62 : H * .26, rh = n ? 20 : 30;
    s += txt(tx, ty, 'a $60 jacket, 25% off', {size: n ? 13 : 16, fill: 'var(--quiet)'});
    if (k > .4) s += txt(tx, ty + rh, '25% = one quarter: $60 ÷ 4 = $15 off', {size: n ? 13 : 16, fill: 'var(--rate)'});
    if (k > .75) s += txt(tx, ty + 2 * rh, 'you pay $45 (that is 75% of $60)', {size: n ? 13 : 16, fill: 'var(--amt)'});
    read = cell('Price', '$60') + cell('Off', '25%') + cell('Saved', k > .4 ? '$15' : '…') + cell('You pay', k > .75 ? '$45' : '…', true);
    label = 'A 60 dollar jacket marked 25 percent off: a quarter of 60 is 15, so it costs 45 dollars, 75 percent of the price.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .16;
    const rows = [['952', 'al-Uqlidisi writes decimal fractions with a mark to show where the whole part ends', 'var(--ink)'], ['1427', 'al-Kashi works them out in full in The Key to Arithmetic', 'var(--ink)'], ['1585', 'Simon Stevin\'s 29-page booklet De Thiende ("The Tenth") brings them into everyday use in Europe', 'var(--amt)'], ['later', 'the decimal point (or comma) settles in as the separator', 'var(--quiet)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .2) return; const parts = wrapH(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 80), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 10 : 16); });
    read = cell('Early use', 'al-Uqlidisi') + cell('Full system', 'al-Kashi') + cell('Popular in Europe', 'Stevin 1585', true) + cell('His title', 'The Tenth');
    label = 'A timeline of decimal fractions: al-Uqlidisi in 952, al-Kashi in 1427, and Simon Stevin\'s booklet The Tenth in 1585.';
  } else if (step === 'break') {
    const k = clamp(p / .75), bx = n ? 30 : W * .1, by = H * .84, bw = n ? W - 60 : W * .5, hh = H * .6, Y = v => by - v / 160 * hh, cw = bw / 3;
    const vals = [100, 150, 75], labs = ['start', '+50%', '−50%'];
    vals.forEach((v, i) => { if (k < i * .3) return; const x = bx + i * cw + cw * .2, w = cw * .6; s += `<rect x="${f1(x)}" y="${f1(Y(v))}" width="${f1(w)}" height="${f1(by - Y(v))}" fill="${i === 2 ? 'var(--amt)' : 'var(--fam)'}" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.2"/>` + txt(x + w / 2, Y(v) - 8, '$' + v, {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'}) + txt(x + w / 2, by + 18, labs[i], {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'}); });
    s += seg(bx, Y(100), bx + bw, Y(100), 'var(--rate)', 1.2, '5 4');
    const tx = n ? 12 : W * .66, ty = n ? H * .1 : H * .22, rh = n ? 18 : 28;
    [['up 50%: half of $100 = +$50', 'var(--ink)', .3], ['down 50%: half of $150 = −$75', 'var(--ink)', .6], ['the second percent is of a', 'var(--amt)', .8], ['bigger whole', 'var(--amt)', .8]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 15, fill: c}); });
    read = cell('Start', '$100') + cell('Up 50%', '$150') + cell('Down 50%', k > .6 ? '$75' : '…', true) + cell('Net', k > .6 ? '−25%' : '…');
    label = 'A price of 100 dollars rises 50 percent to 150, then falls 50 percent to 75: the two percents are of different wholes, so they do not cancel.';
  } else if (step === 'names') {
    const c = Math.min(W * (n ? .05 : .03), H * .055), gx = n ? W * .5 - 5 * c : W * .08, gy = H * .14;
    s += grid100(gx, gy, c, 37, 'var(--amt)', {tenths: true});
    const tx = n ? 12 : W * .5, ty = n ? gy + 10 * c + 30 : H * .2, rh = n ? 19 : 28;
    [['0.37 = 37 hundredths = 37%', 'var(--amt)'], ['decimal point: where wholes end', 'var(--ink)'], ['0.375 ends: terminating', 'var(--rate)'], ['0.333… repeats: repeating', 'var(--rate)'], ['percent change: change ÷ start', 'var(--fam)']].forEach(([t, c2], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: c2}));
    read = cell('Places after the point', 'decimals') + cell('Per hundred', 'percent', true) + cell('Ends', 'terminating') + cell('Goes on', 'repeating');
    label = 'A hundred grid with 37 squares shaded, labelled 0.37, 37 hundredths and 37 percent, with the names for decimal places and kinds of decimal.';
  }
  return {svg: s, read, label};
};
function wrapH(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '104', title: 'Tenths and hundredths', real: 'Decimals and percent',
  intro: 'Place value doesn\'t stop at the ones. Past the point, each place is worth a tenth of the one before: tenths, hundredths, thousandths. A percent is just hundredths with a new name, and the two together run every price tag and scale in the market.',
  remember: ['103', 'Which is more: 3/10 of a pie or 25/100 of it?', [['25/100', 0], ['3/10', 1], ['The same', 0]], '3/10 is 30/100, so it beats 25/100. Comparing in hundredths is today\'s main trick.'],
  cards: [
    ['grid', 'hook', 1.6, 'The scene', 'What does 0.75 kg mean?', '<p>The market\'s digital scale reads 0.75 kg for a bag of almonds. Less than a kilogram, but how much less?</p><p>Cut a kilogram into 10 equal parts, then each part into 10 again: 100 tiny parts. 0.75 means 7 tenths and 5 hundredths: 75 of the 100.</p>'],
    ['grid', 'places', 1.3, 'Past the point', 'Places keep going', '<p>In 004, each place to the left was worth 10 times more. Going right past the point, each place is worth 10 times less: tenths, hundredths, thousandths.</p><p>Zoom into the ruler between 0.7 and 0.8 and there are ten hundredths. 0.75 sits exactly halfway.</p>'],
    ['bags', 'guess', 1, 'Your guess first', 'Which bag is heavier?', '<p>Bag A reads 0.8 kg. Bag B reads 0.75 kg.</p><p>Which bag of almonds is heavier?</p>', {id: 'bags', correct: 'A', opts: [['B', 'Bag B, 0.75 kg'], ['A', 'Bag A, 0.8 kg'], ['same', 'They weigh the same']], ok: 'Yes. 0.8 is 0.80: 80 hundredths against 75.', no: 'Not quite. Bag A is heavier: 0.8 is 0.80, 80 hundredths against 75.'}],
    ['bags', 'reveal', 1.4, 'Line up the places', 'Longer isn\'t larger', '<p>Write both with the same number of places: 0.80 and 0.75. Now compare: 80 hundredths beats 75. Bag A is heavier by 0.05 kg, 50 grams.</p><p>Picking the longer decimal is very common. In one large Australian study, about 40% of Year 5 students did it; by Year 10 it was about 5%.</p>'],
    ['bags', 'convert', 1.3, 'Fractions to decimals', 'Top divided by bottom', '<p>A fraction is a division waiting to happen. 1/4 = 1 ÷ 4 = 0.25, and 3/8 = 3 ÷ 8 = 0.375.</p><p>Some never finish: 1/3 = 0.333… with the 3s repeating forever. That is still an exact number; it just takes a dot or a bar to write down.</p>'],
    ['bags', 'percent', 1.3, 'Percent', 'Hundredths with a new name', '<p>"Per cent" means per hundred, so 15% is 15 hundredths: 0.15.</p><p>To find 15% of $40, take 10% (one tenth: $4) and add 5% (half of that: $2). That makes $6. Splitting percents into tenths is the market trader\'s shortcut.</p>'],
    ['bags', 'try', 1.3, 'Try it', 'A quarter off', '<p>Before you scroll: a $60 jacket is 25% off. How much do you pay?</p><p>25% is a quarter: $60 ÷ 4 = $15 off, so you pay $45. Or straight away: you pay 75% of $60.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'The Tenth', '<p>In 952, al-Uqlidisi wrote decimal fractions with a mark to show where the whole part ends. Al-Kashi worked them out in full in 1427.</p><p>In Europe, Simon Stevin\'s 29-page booklet <i>De Thiende</i> ("The Tenth," 1585) argued that everyone should calculate this way, and they slowly did.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Percents of different wholes', '<p>A $100 price goes up 50%, then down 50%. Back to $100? No: up to $150, then half of $150 off, leaving $75.</p><p>A percent is always a percent of something. The second change is taken from a bigger whole, so the two don\'t cancel.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Decimals and percent', '<p>Numbers written with places after the <b>decimal point</b> are <b>decimals</b>; the places are <b>tenths</b>, <b>hundredths</b>, <b>thousandths</b>. A decimal that ends is <b>terminating</b>; one that cycles forever is <b>repeating</b>. <b>Percent</b> means per hundred, and <b>percent change</b> is the change divided by the starting amount.</p>']
  ],
  sheets: [['grid', '104A'], ['bags', '104B'], ['hist', '104C']],
  prac: [
    ['Put 0.4, 0.38 and 0.405 in order, smallest first.', ['Give them all three places: 0.400, 0.380, 0.405.', 'Compare as thousandths: 400, 380, 405.', '<b>0.38, 0.4, 0.405.</b>']],
    ['Write 3/8 as a decimal and as a percent.', '<b>0.375 = 37.5%.</b> 3 ÷ 8 = 0.375, which is 37.5 hundredths.'],
    ['An $80 coat is marked up 25%, then marked down 20%. What does it cost now?', '<b>$80 again.</b> Up 25%: $100. Down 20% of $100: $80. Here the two changes happen to cancel, because 1.25 × 0.8 = 1.']
  ],
  names: [['The dot between wholes and parts', 'The decimal point.'], ['Places after it', 'Tenths, hundredths, thousandths.'], ['A decimal that ends', 'Terminating.'], ['One that cycles forever', 'Repeating (0.333…).'], ['Per hundred', 'Percent (%).'], ['Change ÷ starting amount', 'Percent change.']],
  sources: [
    ['Steinle & Stacey: decimal misconceptions, and how common "longer is larger" is from Years 4 to 10', 'https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/tests/incidenc.htm'],
    ['Summary of misconceptions about decimal numbers (University of Melbourne)', 'https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/tests/miscon.htm'],
    ['MacTutor: Simon Stevin and De Thiende (1585)', 'https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/'],
    ['De Thiende, with earlier decimal fractions (al-Uqlidisi, al-Kashi)', 'https://en.wikipedia.org/wiki/De_Thiende'],
    ['NRICH: percentage increase and decrease don\'t cancel', 'https://nrich.maths.org/5636/note']
  ],
  outro: 'Next door: 110 Very big, very small writes huge and tiny decimals with powers of ten, 111 Prices and interest puts percents to work on money, and 708 Describing a pile of numbers uses decimals for averages.'
};
buildPage(PAGE);
