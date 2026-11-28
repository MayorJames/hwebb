/* ---------- 105 Below zero: scenes ---------- */
const S = {};
/* a vertical thermometer scale from lo to hi °C at x, between screen y0 (top) and y1 (bottom) */
function scaleV(x, y0, y1, lo, hi, step, o = {}) {
  const Y = v => y1 - (v - lo) / (hi - lo) * (y1 - y0);
  let g = seg(x, y0, x, y1, 'var(--ink)', 1.4);
  for (let v = lo; v <= hi; v += step) g += seg(x - (v % 5 === 0 ? 8 : 4), Y(v), x, Y(v), v === 0 ? 'var(--amt)' : 'var(--ink)', v === 0 ? 2 : 1) + (v % 5 === 0 ? txt(x - 12, Y(v) + 4, (v < 0 ? '−' + (-v) : String(v)) + '°', {anchor: 'end', size: o.size || 12, fill: v < 0 ? 'var(--rate)' : v === 0 ? 'var(--amt)' : 'var(--ink)'}) : '');
  return {g, Y};
}
/* a counter chip: + (coral) or − (sky) */
const chip = (x, y, sgn, r = 11, op = 1) => `<g opacity="${op.toFixed(2)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${sgn > 0 ? 'var(--amt)' : 'var(--rate)'}" fill-opacity=".35" stroke="${sgn > 0 ? 'var(--amt)' : 'var(--rate)'}" stroke-width="1.4"/>` + txt(x, y + r * .45, sgn > 0 ? '+' : '−', {anchor: 'middle', size: r * 1.3, fill: 'var(--ink)'}) + '</g>';
const neg = v => v < 0 ? '−' + (-v) : String(v);

S.cold = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), hrs = ['6 pm', '9 pm', 'midnight', '3 am', 'dawn'], temps = [4, 2, 0, -2, -3], i = Math.min(4, Math.floor(k * 4.99)), T = lerp(temps[Math.max(0, i - 1)], temps[i], i ? clamp(k * 4.99 - i) : 1);
    const x = W * (n ? .3 : .24), sc = scaleV(x, H * .12, H * .86, -10, 10, 1, {size: n ? 10 : 12});
    s += sc.g + `<rect x="${f1(x + 10)}" y="${f1(sc.Y(Math.max(T, 0)))}" width="10" height="${f1(Math.abs(sc.Y(T) - sc.Y(0)))}" fill="${T < 0 ? 'var(--rate)' : 'var(--amt)'}" fill-opacity=".7"/>` + seg(x + 6, sc.Y(0), x + 28, sc.Y(0), 'var(--amt)', 2) + txt(x + 32, sc.Y(0) + 4, 'freezing', {size: n ? 10 : 12, fill: 'var(--amt)'});
    s += MK.seller(W * (n ? .7 : .6), H * .86, n ? 70 : 100) + MK.counter(W * (n ? .52 : .48), W * (n ? .96 : .82), H * .86, n ? 40 : 50);
    s += txt(W * (n ? .52 : .48), H * .14, `${hrs[i]}: ${neg(Math.round(T))} °C`, {size: n ? 15 : 20, fill: T < 0 ? 'var(--rate)' : 'var(--ink)'});
    read = cell('Time', hrs[i]) + cell('Temperature', neg(Math.round(T)) + ' °C', true) + cell('Below freezing', T < 0 ? 'yes' : 'no') + cell('Zero is', 'not the bottom');
    label = `A thermometer at the market stall falling through the night, from 4 degrees in the evening to ${neg(Math.round(T))} degrees; the scale keeps going below zero.`;
  } else if (step === 'line') {
    const k = clamp(p / .8), x0 = n ? 20 : W * .06, x1 = W - (n ? 20 : W * .06), y = H * .44;
    s += MK.rule(x0, x1, y, -10, 10, {step: 1, lab: n ? 5 : 2, zero: true, size: n ? 11 : 13, fmt: v => neg(v)});
    const X = MK.X(x0, x1, -10, 10);
    if (k > .2) s += `<path d="M${f1(X(0))} ${f1(y - 16)}Q${f1(X(1.5))} ${f1(y - 50)} ${f1(X(3))} ${f1(y - 16)}" fill="none" stroke="var(--amt)" stroke-width="1.8"/><path d="M${f1(X(0))} ${f1(y - 16)}Q${f1(X(-1.5))} ${f1(y - 50)} ${f1(X(-3))} ${f1(y - 16)}" fill="none" stroke="var(--rate)" stroke-width="1.8"/>` + dot(X(3), y, 'var(--amt)', 6) + dot(X(-3), y, 'var(--rate)', 6) + txt(X(0), y - 56, '3 and −3: same distance, opposite sides', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)'});
    if (k > .6) s += dot(X(-8), y, 'var(--rate)', 6) + txt(X(-8), y + 50, '−8: colder', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--rate)'}) + txt(X(-3), y + 50, '−3', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--rate)'}) + txt(W / 2, H * .82, 'further left is less: −8 < −3, even though 8 > 3', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--amt)'});
    read = cell('Opposites', '3 and −3') + cell('Distance from 0', 'both 3') + cell('Colder', k > .6 ? '−8' : '…') + cell('Order', k > .6 ? '−8 < −3' : '…', true);
    label = 'A number line from minus 10 to 10: 3 and minus 3 sit the same distance from zero on opposite sides, and minus 8 lies left of minus 3, so it is less.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .75) : 0, x = W * (n ? .3 : .24), sc = scaleV(x, H * .12, H * .86, -10, 10, 1, {size: n ? 10 : 12});
    s += sc.g + dot(x, sc.Y(-3), 'var(--rate)', 7) + txt(x + 14, sc.Y(-3) + 5, 'dawn: −3 °C', {size: sz, fill: 'var(--rate)'}) + dot(x, sc.Y(5), 'var(--amt)', 7) + txt(x + 14, sc.Y(5) + 5, 'noon: 5 °C', {size: sz, fill: 'var(--amt)'});
    if (!rev) {
      s += txt(W * (n ? .52 : .5), H * .2, 'how many degrees', {size: n ? 13 : 17, fill: 'var(--ink)'}) + txt(W * (n ? .52 : .5), H * .2 + (n ? 20 : 26), 'warmer at noon?', {size: n ? 13 : 17, fill: 'var(--ink)'});
      read = cell('Dawn', '−3 °C') + cell('Noon', '5 °C') + cell('Warmer by', '?', true) + cell('Scale', '1° steps');
      label = 'A thermometer marked at minus 3 degrees at dawn and 5 degrees at noon; how much it warmed is the question.';
    } else {
      const up = 8 * clamp(k * 1.3);
      for (let v = -3; v < -3 + up - .01; v++) s += `<path d="M${f1(x + 50)} ${f1(sc.Y(v) - 2)}Q${f1(x + 64)} ${f1((sc.Y(v) + sc.Y(v + 1)) / 2)} ${f1(x + 50)} ${f1(sc.Y(v + 1) + 2)}" fill="none" stroke="${v < 0 ? 'var(--rate)' : 'var(--amt)'}" stroke-width="2"/>`;
      const tx = W * (n ? .5 : .5), ty = H * .2, rh = n ? 20 : 28;
      [['3 steps up to zero', 'var(--rate)', .3], ['then 5 more to 5 °C', 'var(--amt)', .6], ['8 degrees warmer', 'var(--ink)', .8], ['5 − (−3) = 5 + 3 = 8', 'var(--fam)', .9]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}); });
      const gv = G['105-warm'];
      if (k > .95 && gv && gv !== '8') s += txt(tx, ty + 4.4 * rh, gv === '2' ? (n ? 'Not 2: count the 3 below zero.' : 'Not 2: that skips the 3 degrees below zero.') : (n ? 'Warmer means up: +8.' : 'It got warmer, so the change is up, +8.'), {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('Below zero', '3°') + cell('Above zero', '5°') + cell('Warmer by', k > .8 ? '8°' : '…', true) + cell('As a sum', '5 − (−3)');
      label = 'Counting up the thermometer from minus 3: three steps to zero and five more to 5 degrees, 8 degrees in all, which is 5 minus negative 3.';
    }
  }
  return {svg: s, read, label};
};

S.rules = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'add') {
    const k = clamp(p / .8), r = n ? 10 : 13, gap = r * 2.4, x0 = n ? 20 : W * .08, y1 = H * .3, y2 = y1 + gap * 1.2;
    const pairs = Math.round(15 * clamp((k - .3) / .5));
    for (let i = 0; i < 20; i++) s += chip(x0 + (i % 10) * gap + r, y1 + Math.floor(i / 10) * gap * 2.3, -1, r, i < pairs ? .25 : 1);
    for (let i = 0; i < 15; i++) s += chip(x0 + (i % 10) * gap + r, y1 + gap + Math.floor(i / 10) * gap * 2.3, 1, r, i < pairs ? .25 : 1);
    const tx = n ? 12 : W * .62, ty = n ? H * .74 : H * .26, rh = n ? 19 : 28;
    [['owes $20: twenty − chips', 'var(--rate)', 0], ['earns $15: fifteen + chips', 'var(--amt)', .15], ['each + and − pair makes zero', 'var(--quiet)', .3], ['left over: five −', 'var(--rate)', .8], ['−20 + 15 = −5: still owes $5', 'var(--ink)', .85]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: c}); });
    read = cell('Debt', '−$20') + cell('Earned', '+$15') + cell('Pairs cancelled', String(pairs)) + cell('Balance', k > .8 ? '−$5' : '…', true);
    label = `Twenty minus chips for a 20 dollar debt and fifteen plus chips for 15 dollars earned; ${pairs} pairs cancel, leaving five minus chips: minus 5 dollars.`;
  } else if (step === 'times') {
    const k = clamp(p / .8), rows = [3, 2, 1, 0, -1, -2], x0 = n ? 16 : W * .08, ty = H * .14, rh = Math.min(H * .12, n ? 30 : 44);
    rows.forEach((a, i) => {
      if (k < i * .14) return;
      const y = ty + i * rh, v1 = a * 2, v2 = a * -2;
      s += txt(x0, y, `${neg(a)} × 2 = ${neg(v1)}`, {size: n ? 13 : 17, fill: a < 0 ? 'var(--rate)' : 'var(--ink)'}) + txt(x0 + (n ? W * .48 : W * .32), y, `${neg(a)} × (−2) = ${neg(v2)}`, {size: n ? 13 : 17, fill: a < 0 ? 'var(--amt)' : 'var(--ink)'});
    });
    if (k > .8) s += txt(x0, ty + 6.4 * rh, 'left: down 2 each row; right: up 2 each row', {size: n ? 11 : 14, fill: 'var(--quiet)'}) + txt(x0, ty + 7.2 * rh, 'so negative × negative = positive', {size: n ? 13 : 16, fill: 'var(--fam)'});
    read = cell('− × +', 'negative') + cell('− × −', 'positive', true) + cell('Why', 'keep the pattern') + cell('Like', '5⁰ in 107');
    label = 'Two columns of products: 3 times 2 down to minus 2 times 2 falls by 2 each row; 3 times minus 2 down to minus 2 times minus 2 rises by 2, ending at plus 4.';
  } else if (step === 'abs') {
    const k = clamp(p / .8), x = W * (n ? .2 : .14), Y0 = H * .12, Y1 = H * .88, lo = -800, hi = 9000, Y = v => Y1 - (v - lo) / (hi - lo) * (Y1 - Y0);
    s += seg(x, Y0, x, Y1, 'var(--ink)', 1.4) + seg(x - 10, Y(0), W - 20, Y(0), 'var(--rate)', 1.4, '6 4') + txt(W - 24, Y(0) - 6, 'sea level: 0 m', {anchor: 'end', size: n ? 11 : 13, fill: 'var(--rate)'});
    const pts = [['Everest summit', 8849, 'var(--amt)'], ['Death Valley (Badwater)', -86, 'var(--fam)'], ['Dead Sea shore (about)', -430, 'var(--rate)']];
    pts.forEach(([nm, v, c], i) => { if (k < i * .25) return; s += dot(x, Y(v), c, 6) + seg(x, Y(v), x + 30, Y(v) + (i === 2 ? 14 : i === 1 ? -6 : 0), c, 1) + txt(x + 34, Y(v) + 4 + (i === 2 ? 14 : i === 1 ? -6 : 0), `${nm}: ${v.toLocaleString('en-US').replace('-', '−')} m`, {size: n ? 11 : 14, fill: c}); });
    if (k > .8) s += txt(n ? 12 : W * .5, H * .42, '|−430| = 430: distance from sea level', {size: n ? 12 : 15, fill: 'var(--ink)'});
    read = cell('Everest', '8,849 m') + cell('Dead Sea shore', '≈ −430 m') + cell('Distance below', '430 m', true) + cell('Written', '|−430|');
    label = 'Heights measured from sea level: Everest at 8,849 metres, Death Valley at minus 86, and the Dead Sea shore at about minus 430 metres, which is 430 metres below.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), x = W * (n ? .3 : .24), Y0 = H * .14, Y1 = H * .86, Y = v => Y0 + (-v) / 20 * (Y1 - Y0);
    s += `<rect x="0" y="${f1(Y0)}" width="${W}" height="${f1(Y1 - Y0)}" fill="var(--rate)" fill-opacity=".08"/>` + seg(0, Y0, W, Y0, 'var(--rate)', 1.6);
    for (let v = 0; v >= -20; v -= 5) s += txt(10, Y(v) + 4, neg(v) + ' m', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    const steps = [-12, -7, -16], at = k < .4 ? 0 : k < .75 ? 1 : 2, d = steps[at];
    s += `<ellipse cx="${f1(x)}" cy="${f1(Y(d))}" rx="16" ry="8" fill="var(--yel)" fill-opacity=".6" stroke="var(--ink)" stroke-width="1.2"/>` + txt(x + 24, Y(d) + 5, neg(d) + ' m', {size: n ? 13 : 16, fill: 'var(--amt)'});
    const tx = n ? W * .5 : W * .5, ty = H * .3, rh = n ? 20 : 28;
    [['a diver at −12 m', 'var(--ink)', 0], ['rises 5 m: −12 + 5 = −7 m', 'var(--rate)', .4], ['dives 9 m: −7 − 9 = −16 m', 'var(--amt)', .75]].forEach(([t, c, a2]) => { if (k >= a2) s += txt(tx, ty + [0, .4, .75].indexOf(a2) * rh, t, {size: n ? 12 : 15, fill: c}); });
    read = cell('Start', '−12 m') + cell('Up 5', k > .4 ? '−7 m' : '…') + cell('Down 9', k > .75 ? '−16 m' : '…', true) + cell('Deepest', '−16 m');
    label = 'A diver starting 12 metres down rises 5 metres to minus 7, then dives 9 metres to minus 16.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .14;
    const rows = [['c. 200 BCE', 'Chinese counting rods come in two colours, one for gains and one for losses', 'var(--ink)'], ['628', 'Brahmagupta writes the rules for "fortunes" and "debts": a debt times a debt is a fortune', 'var(--amt)'], ['1400s on', 'Negative numbers slowly appear in Europe, long distrusted as answers', 'var(--quiet)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .25) return; const parts = wrapN(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 110), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 12 : 18); });
    if (k > .7) { const cx = W * (n ? .5 : .7), cy = H * .8; for (let i = 0; i < 5; i++) s += seg(cx - 40 + i * 20, cy - 16, cx - 40 + i * 20, cy + 16, i < 3 ? 'var(--red)' : 'var(--ink)', 4); }
    read = cell('Two-colour rods', 'China') + cell('Written rules', '628', true) + cell('By', 'Brahmagupta') + cell('Europe', 'much later');
    label = 'A timeline: two-colour Chinese counting rods around 200 BCE, Brahmagupta\'s rules for fortunes and debts in 628, and slow acceptance in Europe.';
  } else if (step === 'break') {
    const k = clamp(p / .75), x = W * (n ? .3 : .24), Y0 = H * .12, Y1 = H * .86, lo = -300, hi = 100, Y = v => Y1 - (v - lo) / (hi - lo) * (Y1 - Y0);
    s += seg(x, Y0, x, Y1, 'var(--ink)', 1.4);
    [[100, 'water boils'], [0, 'water freezes'], [-89, 'coldest air measured on Earth (about)'], [-273.15, 'absolute zero: nothing colder exists']].forEach(([v, t], i) => { if (k < i * .2) return; s += seg(x - 8, Y(v), x + 8, Y(v), i === 3 ? 'var(--no)' : 'var(--ink)', i === 3 ? 3 : 1.4) + txt(x - 12, Y(v) + 4, neg(v) + '°', {anchor: 'end', size: n ? 11 : 13, fill: i === 3 ? 'var(--no)' : 'var(--ink)'}) + txt(x + 14, Y(v) + 4, t, {size: n ? 11 : 14, fill: i === 3 ? 'var(--no)' : 'var(--quiet)'}); });
    if (k > .7) s += `<rect x="${f1(x - 30)}" y="${f1(Y(-273.15))}" width="60" height="${f1(Y1 - Y(-273.15))}" fill="url(#mkhatch)"/>`;
    read = cell('Celsius zero', 'just a choice') + cell('Absolute zero', '−273.15 °C', true) + cell('Below it', 'nothing') + cell('Also no', '−3 apples');
    label = 'A temperature scale from 100 degrees down to absolute zero, minus 273.15 degrees Celsius, below which no temperature exists.';
  } else if (step === 'names') {
    const x0 = n ? 20 : W * .06, x1 = W - (n ? 20 : W * .06), y = H * .3;
    s += MK.rule(x0, x1, y, -6, 6, {step: 1, lab: n ? 2 : 1, zero: true, size: n ? 11 : 13, fmt: v => neg(v)});
    const X = MK.X(x0, x1, -6, 6);
    s += dot(X(-4), y, 'var(--rate)', 6) + dot(X(4), y, 'var(--amt)', 6) + `<path d="M${f1(X(-4))} ${f1(y - 14)}Q${f1(X(0))} ${f1(y - 50)} ${f1(X(4))} ${f1(y - 14)}" fill="none" stroke="var(--fam)" stroke-width="1.4" stroke-dasharray="4 3"/>` + txt(X(0), y - 50, 'opposites', {anchor: 'middle', size: sz, fill: 'var(--fam)'});
    const tx = n ? 12 : W * .1, ty = H * .56, rh = n ? 19 : 28;
    [['integers: …, −2, −1, 0, 1, 2, …', 'var(--ink)'], ['|−4| = 4: absolute value', 'var(--rate)'], ['a − (−b) = a + b', 'var(--amt)'], ['(−) × (−) = (+)', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 13 : 16, fill: c}));
    read = cell('Whole numbers and negatives', 'integers') + cell('−4 and 4', 'opposites') + cell('Distance from 0', 'absolute value', true) + cell('+ and − pair', 'zero pair');
    label = 'A number line from minus 6 to 6 with 4 and minus 4 marked as opposites, and the names: integers, absolute value and the sign rules.';
  }
  return {svg: s, read, label};
};
function wrapN(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '105', title: 'Below zero', real: 'Negative numbers',
  intro: 'The number line doesn\'t stop at zero. Keep going left and you reach temperatures below freezing, money you owe and places below sea level. Each one is a number with a direction, and the same few rules handle all of them.',
  remember: ['101', 'Start at 0 on the number line, walk 5 steps forward, then 3 steps back. Where are you?', [['2', 1], ['8', 0], ['3', 0]], '5 forward, 3 back: you\'re at 2. Today you keep walking back, past zero.'],
  cards: [
    ['cold', 'hook', 1.6, 'The scene', 'A cold night at the market', '<p>The fruit seller\'s thermometer reads 4 °C at 6 pm. Through the night it falls: 2, then 0 at midnight, then below.</p><p>By dawn it reads −3 °C: three degrees below freezing. Zero wasn\'t the bottom. The scale just keeps going.</p>'],
    ['cold', 'line', 1.3, 'The other half of the line', 'Left of zero', '<p>Negative numbers mirror the positives: −3 is 3 steps left of zero, just as 3 is 3 steps right. They are <i>opposites</i>.</p><p>Further left means less: −8 °C is colder than −3 °C, so −8 < −3, even though 8 is bigger than 3.</p>'],
    ['cold', 'guess', 1, 'Your guess first', 'How much warmer?', '<p>At dawn it is −3 °C. By noon it is 5 °C.</p><p>How many degrees did it warm up?</p>', {id: 'warm', correct: '8', opts: [['2', '2 degrees'], ['8', '8 degrees'], ['-2', '−2 degrees']], ok: 'Yes: 3 degrees up to zero, then 5 more.', no: 'Not quite. It warmed 8 degrees: 3 up to zero, then 5 more.'}],
    ['cold', 'reveal', 1.4, 'Count the steps', 'Taking away a negative', '<p>Count up the thermometer: 3 steps from −3 to zero, then 5 steps to 5. That is 8 degrees.</p><p>As a subtraction, the change is 5 − (−3) = 8. Taking away a negative adds. Children often try to make negatives fit whole-number habits, and words like "more" get slippery below zero.</p>'],
    ['rules', 'add', 1.3, 'Adding', 'Debts and earnings', '<p>A trader owes $20 and then earns $15. Use − chips for the debt and + chips for the earnings. Each + and − pair makes zero.</p><p>Fifteen pairs cancel and five − chips are left: −20 + 15 = −5. The trader still owes $5.</p>'],
    ['rules', 'times', 1.3, 'Multiplying', 'Negative times negative', '<p>Follow the pattern down: 3 × (−2) = −6, 2 × (−2) = −4, 1 × (−2) = −2, 0 × (−2) = 0. Each row goes up by 2.</p><p>Keep going and −1 × (−2) = 2, −2 × (−2) = 4. A negative times a negative is positive, the same pattern trick as 5⁰ in 107.</p>'],
    ['rules', 'abs', 1.3, 'How far from zero', 'Above and below sea level', '<p>Sea level is zero for heights. Everest\'s summit is 8,849 m; Death Valley dips to −86 m; the shore of the Dead Sea is about −430 m and still dropping.</p><p>How far is a place from sea level, ignoring direction? That is its absolute value: |−430| = 430.</p>'],
    ['rules', 'try', 1.3, 'Try it', 'A diver', '<p>Before you scroll: a diver at −12 m rises 5 m, then dives 9 m. Where does the diver end up?</p><p>−12 + 5 = −7 m, then −7 − 9 = −16 m. Up is adding, down is subtracting.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'Fortunes and debts', '<p>Chinese counting boards used rods of two colours, one for gains and one for losses, as long ago as about 200 BCE.</p><p>In 628, Brahmagupta wrote the rules out in full, calling positives "fortunes" and negatives "debts": a debt times a debt is a fortune. Europe was slow to trust negative answers until the 1400s and after.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Not everything goes below zero', '<p>Celsius zero is just a choice: where water freezes. Go far enough, though, and there is a true floor: absolute zero, −273.15 °C. Nothing can be colder.</p><p>Some amounts can\'t go negative at all. You can owe money, but you can\'t hold −3 apples.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Integers', '<p>Numbers below zero are <b>negative numbers</b>. Together with zero and the counting numbers they make the <b>integers</b>. Numbers the same distance from zero on opposite sides are <b>opposites</b>; that distance is the <b>absolute value</b>, written |−4| = 4. A + and a − that cancel are a <b>zero pair</b>.</p>']
  ],
  sheets: [['cold', '105A'], ['rules', '105B'], ['hist', '105C']],
  prac: [
    ['Work out (−4) + 7 − (−2).', ['−4 + 7 = 3 (seven up from −4).', 'Taking away −2 adds 2: 3 + 2.', '= <b>5</b>.']],
    ['Work out (−6) × (−3) and (−6) × 3.', '<b>18 and −18.</b> Negative × negative is positive; negative × positive is negative.'],
    ['Everest is 8,849 m above sea level, and the Dead Sea shore is about 430 m below. How far apart in height are they?', '<b>About 9,279 m.</b> 8,849 − (−430) = 8,849 + 430.']
  ],
  names: [['Numbers below zero', 'Negative numbers.'], ['…, −2, −1, 0, 1, 2, …', 'The integers.'], ['3 and −3', 'Opposites.'], ['Distance from zero', 'Absolute value, |−3| = 3.'], ['A + and a − together', 'A zero pair.'], ['Taking away a negative', 'Adding its opposite: a − (−b) = a + b.']],
  sources: [
    ['MacTutor: Brahmagupta (628) and his rules for fortunes and debts', 'https://mathshistory.st-andrews.ac.uk/Biographies/Brahmagupta/'],
    ['NRICH: the history of negative numbers (counting rods, slow acceptance in Europe)', 'https://nrich.maths.org/5961'],
    ['Bofferding (2014): first graders\' mental models of negative numbers', 'https://www.nctm.org/Publications/journal-for-research-in-mathematics-education/2014/Vol45/Issue2/Negative-Integer-Understanding_-Characterizing-First-Graders_-Mental-Models/'],
    ['Bofferding & Farmer: why "more" and "less" get ambiguous with negatives', 'https://www.cadrek12.org/sites/default/files/2016%2520Bofferding%2520Farmer%2520More%2520and%2520Less%2520Proceedings.pdf']
  ],
  outro: 'Next door: 203 More than, less than flips inequalities with negatives, 112 Kinds of number fits negatives into the whole family of numbers, and 606 Numbers with a turn finds a number whose square is −1.'
};
buildPage(PAGE);
