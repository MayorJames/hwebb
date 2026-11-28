/* ---------- 106 For every one of these: scenes ---------- */
const S = {};
const BAGS = [[2, 5], [5, 13]];  /* kg, dollars */
const per = ([kg, d]) => d / kg;
const money = v => '$' + v.toFixed(2);
/* a sack of rice with its tag */
function riceBag(x, y, w, h, kg, price, o = {}) { return MK.sack(x, y, w, h, kg + ' kg', {size: o.size || 15, hi: o.hi}) + MK.tag(x + w * .82, y + h * .1, price, {size: o.size || 14, string: false}); }
/* a double number line: top a0..a1, bottom b0..b1 mapped to the same x0..x1 */
function dline(x0, x1, y, gap, ta, tb, la, lb, o = {}) {
  let g = seg(x0, y, x1, y, 'var(--ink)', 2) + seg(x0, y + gap, x1, y + gap, 'var(--ink)', 2);
  g += txt(x0 - 8, y + 4, la, {anchor: 'end', size: o.size || 13, fill: 'var(--quiet)'}) + txt(x0 - 8, y + gap + 4, lb, {anchor: 'end', size: o.size || 13, fill: 'var(--quiet)'});
  ta.forEach(([v, x, hi]) => g += seg(x, y - 6, x, y + 6, hi ? 'var(--amt)' : 'var(--ink)', hi ? 2 : 1.3) + txt(x, y - 12, v, {anchor: 'middle', size: o.size || 13, fill: hi ? 'var(--amt)' : 'var(--ink)'}));
  tb.forEach(([v, x, hi]) => g += seg(x, y + gap - 6, x, y + gap + 6, hi ? 'var(--amt)' : 'var(--ink)', hi ? 2 : 1.3) + txt(x, y + gap + 24, v, {anchor: 'middle', size: o.size || 13, fill: hi ? 'var(--amt)' : 'var(--ink)'}));
  return g;
}

S.recipe = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = ease((p - .25) / .4), bw = n ? 70 : 100, bh = n ? 80 : 110, y = H * .22;
    s += MK.counter(8, W - 8, y + bh + 4, 14, {awning: H * .04}) + riceBag(W * .2, y, bw * .8, bh * .8, 2, '$5', {size: sz}) + riceBag(W * .58, y - bh * .2, bw * 1.1, bh, 5, '$13', {size: sz});
    if (k > 0) { s += txt(W * .2 + bw * .4, y + bh + 50, '$5 ÷ 2 = ' + money(per(BAGS[0])) + ' a kg', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)', op: k}) + txt(W * .58 + bw * .55, y + bh + 50, '$13 ÷ 5 = ' + money(per(BAGS[1])) + ' a kg', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)', op: k}); }
    if (p > .7) s += txt(W / 2, H * .9, 'the small bag is the better deal', {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--ink)'});
    read = cell('Small bag', '2 kg, $5') + cell('Big bag', '5 kg, $13') + cell('Per kg', k > .5 ? `${money(per(BAGS[0]))} vs ${money(per(BAGS[1]))}` : '?', true) + cell('Better buy', p > .7 ? 'small' : '?');
    label = 'Two bags of rice: 2 kilograms for 5 dollars and 5 kilograms for 13 dollars; per kilogram the small bag is cheaper.';
  } else if (step === 'ratio' || step === 'scale') {
    const groups = step === 'ratio' ? 1 : 1 + Math.min(2, Math.floor(clamp(p / .7) * 3)), gw = Math.min(5 * (2 * 16 + 4) + 20, (W - 16) / 3), r = (gw - 32) / 5 / 2 - 2, y = H * .3;
    const x0 = (W - Math.min(3, groups) * gw) / 2;
    for (let g = 0; g < groups; g++) { const gx = x0 + g * gw; s += `<rect x="${f1(gx)}" y="${f1(y - r - 10)}" width="${f1(gw - 12)}" height="${f1(2 * r + 20)}" rx="8" fill="none" stroke="var(--quiet)" stroke-dasharray="4 4"/>`; for (let i = 0; i < 3; i++) s += MK.fruit(gx + 12 + r + i * (2 * r + 4), y, r, 'lemon'); for (let i = 0; i < 2; i++) s += MK.fruit(gx + 12 + r + (3 + i) * (2 * r + 4), y, r, 'apple', {col: 'var(--grn)'}); }
    s += txt(W / 2, H * .12, step === 'ratio' ? '3 lemons for every 2 limes' : `${3 * groups} lemons : ${2 * groups} limes`, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--ink)'});
    const ty = H * .58, cw = n ? 52 : 70, tx = W / 2 - 2 * cw;
    s += txt(tx - 10, ty, 'lemons', {anchor: 'end', size: sz, fill: 'var(--quiet)'}) + txt(tx - 10, ty + 30, 'limes', {anchor: 'end', size: sz, fill: 'var(--quiet)'});
    for (let g = 1; g <= 4; g++) { const on = g <= groups; s += txt(tx + (g - .5) * cw, ty, on ? 3 * g : '·', {anchor: 'middle', size: n ? 16 : 19, fill: on ? 'var(--amt)' : 'var(--quiet)'}) + txt(tx + (g - .5) * cw, ty + 30, on ? 2 * g : '·', {anchor: 'middle', size: n ? 16 : 19, fill: on ? 'var(--fam)' : 'var(--quiet)'}); }
    s += txt(W / 2, ty + 70, step === 'ratio' ? 'a ratio: 3 to 2, or 3 : 2' : 'add whole groups: 3 : 2 = 6 : 4 = 9 : 6', {anchor: 'middle', size: sz, fill: 'var(--ink)'});
    read = cell('Groups', groups) + cell('Lemons', 3 * groups) + cell('Limes', 2 * groups) + cell('Ratio', '3 : 2', true);
    label = `${groups} group${groups > 1 ? 's' : ''} of 3 lemons and 2 limes: ${3 * groups} lemons to ${2 * groups} limes.`;
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', x0 = n ? 80 : 120, x1 = W - (n ? 24 : 50), X = MK_X(x0, x1, 0, 8), y = H * .4;
    const peopleT = [[0, X(0)], [2, X(2)], [4, X(4), true], [6, X(6), rev && p > .5]], tomT = rev ? [[0, X(0)], [3, X(2), p > .25], [6, X(4), true], [9, X(6), p > .5]] : [[0, X(0)], [6, X(4), true], ['?', X(6)]];
    s += dline(x0, x1, y, n ? 70 : 90, peopleT.map(([v, x, h]) => [v, x, h]), tomT.map(([v, x, h]) => [v, x, h]), 'people', 'tomatoes', {size: n ? 13 : 15});
    s += txt(W / 2, H * .12, 'Soup for 4 uses 6 tomatoes. Soup for 6?', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    if (rev) {
      if (p > .25) s += MK.hop(X(4), X(2), y + (n ? 70 : 90) + 40, {h: 14, col: 'var(--rate)', label: 'half: 2 → 3', size: n ? 11 : 13}) + '';
      if (p > .5) s += MK.hop(X(4), X(6), y - 26, {h: 14, col: 'var(--amt)', label: '+ half again', size: n ? 11 : 13});
      const gv = G['106-soup']; if (gv === '8' && p > .6) s += txt(W / 2, H * .9, 'Adding 2 to both keeps the gap, not the ratio: 6 : 8 is a thinner soup.', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'});
      read = cell('4 people', 6) + cell('2 people', 3) + cell('6 people', p > .5 ? 9 : '…', true) + cell('Per person', '1½ tomatoes');
      label = 'A double number line of people and tomatoes: 4 people, 6 tomatoes; 2 people, 3; 6 people, 9.';
    } else {
      read = cell('4 people', '6 tomatoes') + cell('6 people', '?', true) + cell('Change', '+2 people') + cell('Ask', 'add, or multiply?');
      label = 'A double number line: 4 people need 6 tomatoes; 6 people need an unknown number.';
    }
  } else if (step === 'unit') {
    const x0 = n ? 60 : 90, x1 = W - (n ? 24 : 40), X = MK_X(x0, x1, 0, 5), y = H * .38, k = clamp((p - .1) / .6);
    const kgT = [0, 1, 2, 3, 4, 5].map(v => [v, X(v), v === 1 && k > .3]), dT = [0, 1, 2, 3, 4, 5].map(v => [v === 5 ? '$13' : k > .3 ? (v === 1 ? '$2.60' : k > .7 ? '$' + (2.6 * v).toFixed(2) : '') : '', X(v), v === 1 && k > .3]);
    s += dline(x0, x1, y, n ? 70 : 90, kgT, dT, 'kg', 'dollars', {size: n ? 11 : 14});
    s += txt(W / 2, H * .12, '5 kg for $13: what does 1 kg cost?', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    if (k > .3) s += txt(W / 2, H * .86, '$13 ÷ 5 = $2.60 for each kg: the unit rate', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)'});
    read = cell('5 kg', '$13') + cell('1 kg', k > .3 ? '$2.60' : '?', true) + cell('Then 3 kg', k > .7 ? '$7.80' : '…') + cell('Real name', 'unit rate');
    label = 'A double number line for rice: 5 kilograms cost 13 dollars, so 1 kilogram costs 2 dollars 60.';
  }
  return {svg: s, read, label};
};

S.lines = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'graph') {
    const L = n ? 46 : 64, R = W - (n ? 16 : 30), T = H * .1, B = H - (n ? 40 : 48), X = MK_X(L, R, 0, 6), Y = v => B - (B - T) * v / 16, k = ease(p / .6);
    for (let v = 0; v <= 6; v++) s += seg(X(v), T, X(v), B, 'var(--line)', .6, '', .35) + txt(X(v), B + 18, v + (v ? ' kg' : ''), {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    for (let v = 0; v <= 16; v += 4) s += seg(L, Y(v), R, Y(v), 'var(--line)', .6, '', .35) + txt(L - 6, Y(v) + 4, '$' + v, {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'});
    s += seg(L, B, R, B, 'var(--ink)', 1.8) + seg(L, B, L, T, 'var(--ink)', 1.8);
    [[2.5, 'var(--fam)', 'small bag: $2.50 a kg'], [2.6, 'var(--amt)', 'big bag: $2.60 a kg']].forEach(([r, c, l], i) => { const xe = 6 * k; s += seg(X(0), Y(0), X(xe), Y(r * xe), c, 2.4); if (k > .95) s += txt(i ? X(3.2) - 8 : X(4.6) + 8, Y(r * (i ? 3.2 : 4.6)) + (i ? -6 : 16), l, {anchor: i ? 'end' : 'start', size: n ? 11 : 13, fill: c}); });
    s += dot(X(2), Y(5), 'var(--fam)', 5) + dot(X(5), Y(13), 'var(--amt)', 5);
    read = cell('Starts at', '0 kg, $0') + cell('Shape', 'straight line', true) + cell('Steeper', 'pricier per kg') + cell('Next', '205 slope');
    label = 'Price against weight for each bag: two straight lines from zero, the big bag\'s slightly steeper.';
  } else if (step === 'rule3') {
    const k = clamp(p / .7), x = n ? 18 : 50, y0 = H * .2, lh = n ? 34 : 44;
    const rows = [['If 5 kg cost $13,', 'var(--ink)'], ['what do 8 kg cost?', 'var(--ink)'], ['13 × 8 = 104', 'var(--amt)'], ['104 ÷ 5 = 20.80', 'var(--amt)'], ['8 kg cost $20.80', 'var(--fam)']];
    rows.forEach(([t, c], i) => { if (k < i / rows.length) return; s += txt(x, y0 + i * lh, t, {size: n ? 17 : 22, fill: c}); });
    const ry = n ? y0 + lh * 5.4 : y0, rx = n ? x : W - 40, ra = n ? 'start' : 'end';
    s += txt(rx, ry, '5 : 13 = 8 : ?', {anchor: ra, size: n ? 15 : 19, fill: 'var(--quiet)'}) + txt(rx, ry + (n ? 22 : lh), 'multiply the middle two, divide by the first', {anchor: ra, size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Known', '5 kg → $13') + cell('Asked', '8 kg → ?') + cell('Rule of three', '13 × 8 ÷ 5') + cell('Answer', k > .8 ? '$20.80' : '…', true);
    label = 'The merchants\' rule of three: 5 kilograms cost 13 dollars, so 8 kilograms cost 13 times 8 divided by 5, which is 20 dollars 80.';
  } else if (step === 'try') {
    const k = clamp((p - .15) / .5), cw = Math.min(W * .07, 42), x0 = (W - 10 * (cw + 8)) / 2, y = H * .42;
    for (let i = 0; i < 10; i++) { const blue = (i % 5) < 2, show = k > i / 10; s += `<rect x="${f1(x0 + i * (cw + 8))}" y="${f1(y)}" width="${f1(cw)}" height="${f1(cw * 1.3)}" rx="3" fill="${show ? (blue ? 'var(--rate)' : 'var(--sheet)') : 'none'}" fill-opacity="${blue ? .5 : 1}" stroke="var(--ink)" stroke-width="1.3" stroke-dasharray="${show ? '' : '3 3'}"/>`; }
    s += txt(W / 2, H * .14, 'Paint: 2 cans blue for every 3 white. Mixing 10 cans?', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
    if (k > .99) s += txt(W / 2, y + cw * 1.3 + 40, '2 groups of (2 blue + 3 white): 4 blue, 6 white', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)'});
    read = cell('One group', '2 + 3 = 5 cans') + cell('Groups in 10', 2) + cell('Blue', k > .99 ? 4 : '?', true) + cell('White', k > .99 ? 6 : '?', true);
    label = 'Ten paint cans in two groups of 2 blue and 3 white: 4 blue and 6 white.';
  }
  return {svg: s, read, label};
};

S.field = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'square') {
    const k = ease((p - .1) / .5), u = Math.min(W * .26, H * .62) / 3, x0 = W * .08, y0 = H * .2;
    s += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(u)}" height="${f1(u)}" fill="var(--grn)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.6"/>` + txt(x0 + u / 2, y0 + u + 20, '200 m: 8 hours', {anchor: 'middle', size: sz});
    const bx = W * .48;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const on = k > (i * 3 + j) / 9; s += `<rect x="${f1(bx + j * u)}" y="${f1(y0 + i * u)}" width="${f1(u)}" height="${f1(u)}" fill="var(--grn)" fill-opacity="${on ? .3 : .05}" stroke="var(--ink)" stroke-width="1" stroke-dasharray="${on ? '' : '3 3'}"/>`; }
    s += `<rect x="${f1(bx)}" y="${f1(y0)}" width="${f1(3 * u)}" height="${f1(3 * u)}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>` + txt(bx + 1.5 * u, y0 + 3 * u + 20, '600 m: ?', {anchor: 'middle', size: sz});
    const pieces = Math.round(k * 9);
    s += txt(W / 2, H * .12, k > .98 ? '3 times as wide, 9 times the field: 72 hours' : `${pieces} small fields so far`, {anchor: 'middle', size: n ? 14 : 18, fill: k > .98 ? 'var(--amt)' : 'var(--ink)'});
    read = cell('Side', '× 3') + cell('Field', k > .98 ? '× 9' : '…', true) + cell('Time', k > .98 ? '72 hours' : '?') + cell('Tempting', '24 hours');
    label = 'A square field 200 metres on a side takes 8 hours; one 600 metres on a side is 9 such fields, 72 hours.';
  } else if (step === 'names') {
    const cx = W / 2, y = H * .4, fs = n ? 22 : 30;
    s += txt(cx, y, '3 : 2 = 6 : 4', {anchor: 'middle', size: fs + 6, fill: 'var(--ink)'});
    s += txt(cx, y + (n ? 40 : 54), 'ratio = ratio: a proportion', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
    s += txt(cx, y + (n ? 90 : 116), 'price = 2.60 × weight', {anchor: 'middle', size: fs, fill: 'var(--fam)'}) + txt(cx, y + (n ? 116 : 148), '2.60: the unit rate, or constant of proportionality', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--quiet)'});
    read = cell('3 to 2', 'ratio') + cell('Two equal ratios', 'proportion') + cell('Per one', 'unit rate', true) + cell('The multiplier', 'constant');
    label = 'Three to two equals six to four is a proportion; price equals 2.60 times weight, with 2.60 the unit rate.';
  }
  return {svg: s, read, label};
};
function MK_X(x0, x1, a, b) { return v => x0 + (x1 - x0) * (v - a) / (b - a); }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '106', title: 'For every one of these', real: 'Ratios and proportion',
  intro: '"Three lemons for every two limes." "$2.60 a kilo." "Serves four." A ratio compares two amounts by how many of one go with each of the other. Scaling it means multiplying both, never adding.',
  remember: ['103', 'Which is bigger: 2/3 or 3/4?', [['2/3', 0], ['3/4', 1], ['They\'re equal', 0]], '3/4 is short of a whole by only a quarter, less than the third that 2/3 is missing. Fractions compare parts of one whole; ratios compare two amounts side by side.'],
  cards: [
    ['recipe', 'hook', 1.4, 'The scene', 'Is the big bag the better deal?', '<p>Rice: a 2 kg bag for $5, a 5 kg bag for $13. It\'s tempting to grab the big bag: bigger should be cheaper.</p><p>Per kilo it\'s $2.50 against $2.60. The small bag wins. Stores sometimes charge more per unit for the big size.</p>'],
    ['recipe', 'ratio', 1.1, 'For every…', 'Three to two', '<p>The lemonade crate holds 3 lemons for every 2 limes. That pairing is a <b>ratio</b>, written 3 : 2.</p><p>It says nothing about how many in total. It says how they go together.</p>'],
    ['recipe', 'scale', 1.3, 'Scaling up', 'Add whole groups', '<p>Need more? Add whole groups. 3 : 2 becomes 6 : 4, then 9 : 6. The table grows, but every column keeps the same mix.</p><p>Scaling a ratio always multiplies both numbers by the same thing.</p>'],
    ['recipe', 'guess', 1, 'Your guess first', 'Soup for six', '<p>A soup for 4 people uses 6 tomatoes. How many tomatoes for 6 people?</p>', {id: 'soup', correct: '9', opts: [['8', '8'], ['9', '9'], ['10', '10'], ['12', '12']], ok: 'Yes. Half the recipe feeds 2 with 3 tomatoes, so 6 people need 6 + 3 = 9.', no: 'Not quite. It\'s 9. Half the recipe feeds 2 with 3 tomatoes; 4 + 2 people need 6 + 3 tomatoes.'}],
    ['recipe', 'reveal', 1.5, 'Multiply, don\'t add', 'Halve, then build up', '<p>Line up people and tomatoes on two matched lines. Halve: 2 people, 3 tomatoes. Add that half on: 6 people, 9 tomatoes.</p><p>Adding 2 to both keeps the gap, not the mix. It\'s one of the most common wrong strategies in ratio research.</p>'],
    ['recipe', 'unit', 1.3, 'Per one', 'Find the price of one kilo', '<p>The fastest route through any ratio: find how much goes with <i>one</i>. $13 for 5 kg is $13 ÷ 5 = $2.60 for each kilo.</p><p>After that, any amount is one multiplication: 3 kg costs 3 × $2.60.</p>'],
    ['lines', 'graph', 1.3, 'The picture of a ratio', 'A straight line through zero', '<p>Plot price against weight and a proportion is always a straight line starting at zero: no rice, no cost.</p><p>The steeper line costs more per kilo. That steepness gets its real name in 205.</p>'],
    ['lines', 'rule3', 1.3, 'A little history', 'The merchants\' rule of three', '<p>Medieval merchants learned one rule by heart: given three numbers, find the fourth. Multiply the middle two and divide by the first.</p><p>It came to Europe from Arabic traders\' arithmetic, and Fibonacci\'s 1202 book taught it to Italian merchants.</p>'],
    ['lines', 'try', 1.2, 'Try it', 'Ten cans of paint', '<p>Before you scroll: the mix is 2 cans of blue for every 3 of white. You need 10 cans. How many of each?</p><p>One group is 5 cans, so 10 cans is 2 groups: 4 blue, 6 white.</p>', null, 'try'],
    ['field', 'square', 1.5, 'Where the picture stops', 'Not everything scales', '<p>A farmer takes 8 hours to manure a square field 200 m on a side. How long for one 600 m on a side?</p><p>Over 80% of students in one study said 24 hours. But 3 times as wide is 9 times the field: 72 hours. We reach for proportion even where it doesn\'t belong.</p>'],
    ['field', 'names', 1.1, 'Now the real names', 'Ratios and proportion', '<p>A <b>ratio</b> compares two amounts. Two equal ratios make a <b>proportion</b>. The amount for one is the <b>unit rate</b>, also called the <b>constant of proportionality</b>.</p><p class="formula">y = k × x</p>']
  ],
  sheets: [['recipe', '106A'], ['lines', '106B'], ['field', '106C']],
  prac: [
    ['5 kg of rice costs $13. How much do 8 kg cost?', ['Unit rate: $13 ÷ 5 = $2.60 a kilo.', 'Scale up: 8 × $2.60.', '<b>$20.80</b>.']],
    ['The crate holds 3 lemons for every 2 limes. There are 15 lemons. How many limes?', '<b>10.</b> 15 lemons is 5 groups of 3, so 5 groups of 2 limes.'],
    ['Which is the better buy: 750 g of cheese for $9, or 1.2 kg for $15?', '<b>The 750 g piece.</b> $9 ÷ 0.75 = $12 a kilo; $15 ÷ 1.2 = $12.50 a kilo.']
  ],
  names: [['For every 3 of these, 2 of those', 'A ratio, 3 : 2.'], ['Two ratios that match', 'A proportion: 3 : 2 = 6 : 4.'], ['How much for one', 'The unit rate, or constant of proportionality.'], ['Two matched number lines', 'A double number line.'], ['Multiply the middle two, divide by the first', 'The rule of three (cross-multiplication).'], ['Bigger package, higher price per unit', 'A quantity surcharge.'], ['Using proportion where it doesn\'t apply', 'The illusion of linearity.']],
  sources: [
    ['De Bock, Van Dooren, Janssens & Verschaffel, the illusion of linearity (PME 28)', 'https://emis.univie.ac.at/proceedings/PME28/PP/PP011_DeBock.pdf'],
    ['Review of the illusion of linearity, including the square-field problem', 'https://hrcak.srce.hr/file/147850'],
    ['Clarke 2012, students\' proportional reasoning: additive errors (after Karplus, Pulos & Stage 1983)', 'https://acuresearchbank.acu.edu.au/download/9b3f5e8936137a2e739875d3e9dad57f12936ae4c15a909dcb18e6efce451744/70183/Clarke_2012_Students_proportional_reasoning_mathematics.pdf'],
    ['Sprott, Manning & Miyazaki 2003, grocery price setting and quantity surcharges', 'https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/Grocery-Price-Setting-and-Quantity-Surcharges/99900546881201842'],
    ['Høyrup 2009, proportions in Fibonacci\'s Liber abbaci (the rule of three)', 'https://rucforsk.ruc.dk/ws/portalfiles/portal/37381814/Hoyrup_2009_d_Proportions_in_the_Liber_abbaci.PDF']
  ],
  outro: 'Next door: 205 A steady rate turns the unit rate into slope, and 307 Same shape, different size scales drawings.'
};
buildPage(PAGE);
