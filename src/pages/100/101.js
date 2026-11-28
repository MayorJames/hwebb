/* ---------- 101 Putting together, taking away: scenes ---------- */
const S = {};
const money = v => (v < 1 && v > 0 ? Math.round(v * 100) + '¢' : '$' + (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v.toFixed(2)));
const SAID = ['three seventy', 'eighty', 'ninety', 'four', 'five', 'ten'];
const CHANGE = [[3.7, 3.8, '10¢'], [3.8, 3.9, '10¢'], [3.9, 4, '10¢'], [4, 5, '$1'], [5, 10, '$5']];
/* apples in a basket on the counter: n whole ones, plus one lifting in/out by f */
function basket(x, y, n, o = {}) {
  const r = o.r || 11; let g = `<path d="M${f1(x - 70)} ${f1(y - 26)}L${f1(x + 70)} ${f1(y - 26)}L${f1(x + 58)} ${f1(y)}L${f1(x - 58)} ${f1(y)}Z" fill="var(--wood)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.5"/>`;
  for (let i = 0; i < n; i++) { const c = i % 5, row = Math.floor(i / 5); g += MK.fruit(x - 48 + c * 24, y - 36 - row * 20, r, 'apple', {op: o.fade && i >= o.keep ? 1 - o.fade : 1}); }
  return g;
}

S.rule = (W, H, step, p) => {
  const n = W < 520, x0 = n ? 26 : 50, x1 = W - (n ? 22 : 40), ry = H * .64;
  let s = MK.HATCH + MK.counter(8, W - 8, ry + 34, 16), read = '', label = '';
  const sz = n ? 12 : 14;
  if (step === 'hook') {
    const X = MK.X(x0, x1, 3, 10);
    s += MK.rule(x0, x1, ry, 3, 10, {fmt: v => '$' + v, size: sz});
    for (let v = 3.1; v < 4; v += .1) s += seg(X(v), ry - 3, X(v), ry + 3, 'var(--ink)', .8, '', .6);
    s += MK.fruit(X(3.7), H * .2, n ? 16 : 20, 'melon') + MK.tag(X(3.7) + (n ? 20 : 28), H * .2 - 4, '$3.70', {size: sz});
    s += MK.note(X(10) - (n ? 46 : 60), H * .13, n ? 46 : 60, n ? 26 : 32, '$10');
    s += seg(X(3.7), ry - 8, X(3.7), H * .2 + 24, 'var(--quiet)', 1, '3 4') + seg(X(10), ry - 8, X(10), H * .13 + (n ? 30 : 36), 'var(--quiet)', 1, '3 4');
    const k = clamp(p / .8) * (CHANGE.length + .35); let got = 0, said = SAID[0];
    CHANGE.forEach(([a, b, l], i) => {
      const t = clamp(k - i - .3);
      s += MK.hop(X(a), X(b), ry, {k: t, h: b - a < .5 ? 16 + i * 6 : Math.min(n ? 46 : 64, (X(b) - X(a)) * .4), label: b - a < .5 ? '' : l, size: sz});
      if (t >= 1) { got += b - a; said = SAID[i + 1]; }
    });
    if (k > 1.6) s += txt((X(3.7) + X(4)) / 2, ry - 52, '3 × 10¢', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    /* the change lands in the tray */
    const ty = H * .9; let tx = n ? 20 : 40;
    s += txt(tx, ty - (n ? 26 : 30), 'change in your hand', {size: sz, fill: 'var(--quiet)'});
    CHANGE.forEach(([a, b, l], i) => { if (clamp(k - i - .3) < 1) return; if (l === '$5') { s += MK.note(tx, ty - 14, n ? 40 : 52, n ? 22 : 26, '$5'); tx += n ? 46 : 60; } else { s += MK.coin(tx + 13, ty, 13, l === '$1' ? '$1' : '10¢'); tx += 30; } });
    s += MK.seller(W - (n ? 30 : 60), H * .42, n ? 54 : 74, {point: true}) + MK.bubble(W - (n ? 150 : 210), H * .14 + (n ? 40 : 30), `"${said}"`, {size: sz});
    read = cell('Price', '$3.70') + cell('Paid', '$10') + cell('Change so far', money(Math.round(got * 100) / 100), true) + cell('Said', said);
    label = `Making change by counting up from $3.70 to $10: so far ${money(Math.round(got * 100) / 100)} handed back.`;
  } else if (step === 'join' || step === 'take') {
    const X = MK.X(x0, x1, 0, 10), join = step === 'join';
    s += MK.rule(x0, x1, ry, 0, 10, {size: sz, zero: true});
    const start = join ? 5 : 8, k = clamp((p - .1) / .65) * 3, done = Math.floor(k + 1e-6), part = k - done;
    s += dot(X(start), ry, 'var(--ink)', 5) + txt(X(start), ry + 44, 'start', {anchor: 'middle', size: 12, fill: 'var(--quiet)'});
    for (let i = 0; i < 3; i++) { const a = join ? start + i : start - i, b = join ? a + 1 : a - 1; s += MK.hop(X(a), X(b), ry, {k: clamp(k - i), h: 22, col: join ? 'var(--amt)' : 'var(--rate)', label: i < done || (i === done && part > .5) ? (join ? '+1' : '−1') : '', size: 12}); }
    const at = join ? start + Math.min(3, k) : start - Math.min(3, k);
    s += dot(X(at), ry, join ? 'var(--amt)' : 'var(--rate)', 6);
    const have = join ? start + done : start - done;
    s += basket(W / 2, H * .38, have, {fade: !join && done < 3 ? 0 : 0, keep: have});
    if (!join && done < 3 && part > 0) s += MK.fruit(W / 2 - 48 + ((have - 1) % 5) * 24, H * .38 - 36 - Math.floor((have - 1) / 5) * 20 - part * 40, 11, 'apple', {op: 1 - part});
    if (join && done < 3 && part > 0) s += MK.fruit(W / 2 - 48 + (have % 5) * 24, H * .38 - 36 - Math.floor(have / 5) * 20 - (1 - part) * 50, 11, 'apple', {op: part});
    const sent = join ? `5 + ${done} = ${5 + done}` : `8 − ${done} = ${8 - done}`;
    s += txt(W / 2, H * .1, done === 3 ? (join ? '5 + 3 = 8' : '8 − 3 = 5') : sent, {anchor: 'middle', size: n ? 18 : 22, fill: join ? 'var(--amt)' : 'var(--rate)'});
    read = cell('Start', start) + cell(join ? 'Steps forward' : 'Steps back', done, true) + cell('Now at', have) + cell('Apples', have);
    label = join ? `Starting at 5 and stepping forward ${done}: now at ${have}.` : `Starting at 8 and stepping back ${done}: now at ${have}.`;
  } else if (step === 'order') {
    const X = MK.X(x0, x1, 0, 10), y1 = H * .36, y2 = ry, k = clamp((p - .08) / .65);
    s += MK.rule(x0, x1, y1, 0, 10, {size: sz, zero: true}) + MK.rule(x0, x1, y2, 0, 10, {size: sz, zero: true});
    const train = (y, a, b, col) => MK.hop(X(0), X(a), y, {k: clamp(k * 2), h: 30, col, label: '+' + a, size: sz}) + MK.hop(X(a), X(a + b), y, {k: clamp(k * 2 - 1), h: 22, col, label: '+' + b, size: sz});
    s += train(y1, 5, 3, 'var(--amt)') + train(y2, 3, 5, 'var(--fam)');
    s += txt(x0, y1 - 54, '5 + 3', {size: n ? 16 : 18, fill: 'var(--amt)'}) + txt(x0, y2 - 54, '3 + 5', {size: n ? 16 : 18, fill: 'var(--fam)'});
    if (k > .98) s += seg(X(8), y1 + 8, X(8), y2 - 8, 'var(--ink)', 1.4, '5 4') + txt(X(8) + 8, (y1 + y2) / 2 + 4, 'same spot: 8', {size: sz, fill: 'var(--ink)'});
    read = cell('5 + 3', k > .98 ? 8 : '…') + cell('3 + 5', k > .98 ? 8 : '…') + cell('Order', 'doesn\'t matter', true) + cell('Groups', 'any order too');
    label = 'Two hop trains, 5 then 3 and 3 then 5, both land on 8.';
  } else if (step === 'apart') {
    const X = MK.X(x0, x1, 0, 10), k = clamp((p - .08) / .65), g = 5 * k;
    s += MK.rule(x0, x1, ry, 0, 10, {size: sz, zero: true});
    s += MK.fruit(X(3), H * .2, 13, 'lemon') + MK.tag(X(3) + 16, H * .2 - 4, '$3', {size: sz}) + MK.fruit(X(8), H * .2, 13, 'melon') + MK.tag(X(8) + 20, H * .2 - 4, '$8', {size: sz});
    s += seg(X(3), H * .2 + 16, X(3), ry - 8, 'var(--quiet)', 1, '3 4') + seg(X(8), H * .2 + 16, X(8), ry - 8, 'var(--quiet)', 1, '3 4');
    for (let i = 0; i < 5; i++) s += MK.hop(X(3 + i), X(4 + i), ry, {k: clamp(k * 5 - i), h: 18, col: 'var(--fam)', size: 12});
    if (g > .2) s += MK.bracket(X(3), X(3 + g), ry - 52, `gap ${Math.floor(g + 1e-6)}`, {col: 'var(--fam)'});
    if (k > .98) s += txt(W / 2, H * .9, '8 − 3 = 5: take 3 from 8, or count up from 3 to 8', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--ink)'});
    read = cell('Take away', '8 − 3 = 5') + cell('Count up 3→8', Math.floor(g + 1e-6), true) + cell('Same answer', k > .98 ? 'yes' : '…') + cell('Question', 'how far apart?');
    label = `Counting up from 3 to 8 one step at a time: the gap is ${Math.floor(g + 1e-6)} so far.`;
  } else if (step === 'notboth') {
    const a = -6, X = MK.X(x0, x1, a, 10), k = clamp((p - .08) / .7) * 8, done = Math.floor(k + 1e-6);
    s += `<rect x="${f1(X(a) - 6)}" y="${f1(ry - 40)}" width="${f1(X(0) - X(a) + 6)}" height="80" fill="var(--quiet)" fill-opacity=".1"/>` + txt(X(a / 2), ry + 56, 'below zero: node 105', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    s += MK.rule(x0, x1, ry, a, 10, {size: n ? 11 : 13, zero: true, lab: n ? 2 : 1});
    s += MK.hop(X(8), X(5), H * .28, {h: 18, col: 'var(--rate)', label: '8 − 3', size: sz}) + dot(X(5), H * .28, 'var(--rate)', 5) + MK.rule(X(4), X(9), H * .28, 4, 9, {size: n ? 11 : 13});
    for (let i = 0; i < 8; i++) s += MK.hop(X(3 - i), X(2 - i), ry, {k: clamp(k - i), h: 16, col: 'var(--amt)', size: 11});
    const at = 3 - Math.min(8, k);
    s += dot(X(3), ry, 'var(--ink)', 4) + dot(X(at), ry, 'var(--amt)', 6);
    if (done >= 8) s += txt(X(-3), ry - 66, '3 − 8 = −5', {anchor: 'middle', size: n ? 15 : 17, fill: 'var(--amt)'});
    read = cell('8 − 3', 5) + cell('3 − 8', done >= 8 ? '−5' : '…', true) + cell('Swap the order?', 'new answer') + cell('At the till', 'can\'t pay −5');
    label = 'Taking 3 from 8 gives 5, but taking 8 from 3 walks past zero to minus 5.';
  }
  return {svg: s, read, label};
};

S.stall = (W, H, step, p, G) => {
  const n = W < 520; let s = MK.HATCH, read = '', label = '';
  const sz = n ? 12 : 14;
  if (step === 'family') {
    const cx = W / 2, py = H * .3, L = Math.min(W * .3, 170), ph = Math.min(3, Math.floor(p * 4));
    const sent = [['5 + 3 = ', '8', 'whole'], ['3 + 5 = ', '8', 'whole'], ['8 − 3 = ', '5', 'five'], ['8 − 5 = ', '3', 'three']][ph];
    const sub = (p * 4) % 1, show = sub > .45 || p >= 1;
    s += MK.scale(cx, py, L, 0, {base: H * .86, hang: n ? 60 : 80, pan: n ? 74 : 96,
      left: (x, y) => MK.sack(x - (n ? 26 : 32), y - (n ? 50 : 62), n ? 52 : 64, n ? 50 : 62, sent[2] === 'whole' && !show ? '?' : '8 kg', {hatch: sent[2] === 'whole' && !show, size: sz}),
      right: (x, y) => MK.weight(x - (n ? 18 : 22), y - 2, n ? 34 : 42, sent[2] === 'five' && !show ? '?' : '5 kg', {hatch: sent[2] === 'five' && !show, size: n ? 11 : 13}) + MK.weight(x + (n ? 20 : 26), y - 2, n ? 24 : 30, sent[2] === 'three' && !show ? '?' : '3 kg', {hatch: sent[2] === 'three' && !show, size: n ? 10 : 12})});
    s += txt(cx, H * .1, sent[0] + (show ? sent[1] : '?'), {anchor: 'middle', size: n ? 22 : 28, fill: ph < 2 ? 'var(--amt)' : 'var(--rate)'});
    s += txt(cx, H * .1 + (n ? 22 : 26), 'the scale stays level, so the ? must be ' + sent[1], {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)', op: show ? 1 : 0});
    const all = ['5 + 3 = 8', '3 + 5 = 8', '8 − 3 = 5', '8 − 5 = 3'];
    read = all.map((t, i) => cell(i < 2 ? 'parts → whole' : 'whole − part', t, i === ph)).join('');
    label = `A level scale with an 8 kg sack against 5 kg and 3 kg weights. Reading it as ${sent[0]}${sent[1]}.`;
  } else if (step === 'guess' || step === 'bars') {
    const x0 = n ? 22 : 56, x1 = W - (n ? 18 : 50), U = (x1 - x0) / 90, y1 = H * (n ? .5 : .46), bh = n ? 30 : 38, y2 = y1 + bh + (n ? 34 : 44);
    s += MK.counter(8, W - 8, H * .32, 12);
    s += MK.fruit(W * .3, H * .32 - (n ? 20 : 26), n ? 16 : 20, 'pear') + MK.tag(W * .3 + (n ? 22 : 30), H * .32 - (n ? 30 : 38), '65¢', {size: sz});
    const gv = G['101-pear'], guessed = step === 'bars';
    s += MK.fruit(W * .66, H * .32 - (n ? 16 : 20), n ? 14 : 18, 'apple') + MK.tag(W * .66 + (n ? 20 : 26), H * .32 - (n ? 28 : 34), guessed && p > .76 ? '50¢' : '?', {size: sz, hatch: !(guessed && p > .76)});
    if (!n) s += txt(W / 2, H * .1, 'A pear is 15¢ more than an apple.', {anchor: 'middle', size: 17, fill: 'var(--ink)'});
    s += MK.bar(x0, y1, 65 * U, bh, 'pear 65¢', {col: 'var(--grn)', left: true, size: sz});
    if (!guessed) {
      s += MK.bar(x0, y2, 65 * U, bh, 'apple ?', {hatch: true, dash: '5 4', left: true, size: sz});
      read = cell('Pear', '65¢') + cell('Apple', '?', true) + cell('Clue', '15¢ more') + cell('Who costs more?', 'the pear');
      label = 'A pear costs 65 cents and is 15 cents more than an apple. The apple price is unknown.';
    } else {
      const wrong = gv && gv !== '50' ? +gv : null, k1 = ease(p / .25), k2 = ease((p - .5) / .25);
      const len = wrong != null ? lerp(lerp(0, wrong, k1), 50, k2) : lerp(0, 50, ease(p / .45));
      s += MK.bar(x0, y2, len * U, bh, `apple ${Math.round(len)}¢`, {col: 'var(--red)', left: true, size: sz});
      if (wrong != null && p > .25 && p < .52) {
        const msg = wrong > 65 ? `${wrong}¢? Then the apple costs more than the pear.` : wrong === 65 ? '65¢? Then they cost the same.' : `${wrong}¢? Then the pear is ${65 - wrong}¢ more, not 15¢.`;
        s += txt(W / 2, y2 + bh + (n ? 30 : 36), msg, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)'});
      }
      if (p > .76 || (wrong == null && p > .5)) {
        s += `<rect x="${f1(x0 + 50 * U)}" y="${f1(y1)}" width="${f1(15 * U)}" height="${bh}" fill="url(#mkhatch)" stroke="var(--amt)" stroke-width="1.5"/>`;
        s += MK.bracket(x0 + 50 * U, x0 + 65 * U, y1 - 12, '15¢ more', {size: sz});
        s += seg(x0 + 50 * U, y1 + bh, x0 + 50 * U, y2, 'var(--quiet)', 1, '3 3');
        s += txt(W / 2, y2 + bh + (n ? 30 : 36), 'apple = 65 − 15 = 50¢', {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--amt)'});
      }
      read = cell('Pear', '65¢') + cell('Apple', Math.round(len) + '¢', true) + cell('Gap', Math.abs(65 - Math.round(len)) + '¢') + cell('Check', '50 + 15 = 65');
      label = 'Two bars: the pear bar is 65, the apple bar ends 15 short of it, at 50.';
    }
  } else if (step === 'marks') {
    const cx = W * (n ? .4 : .36), py = H * .34, L = Math.min(W * .22, 120), sacks = [23, 18, 21, 19];
    const k = Math.min(3.999, clamp(p / .82) * 4), i = Math.floor(k), u = k - i, wgt = sacks[i], d = wgt - 20;
    const tilt = clamp(u * 3) * clamp(d / 6, -1, 1) * -.16;
    s += MK.scale(cx, py, L, tilt, {base: H * .84, hang: n ? 50 : 64, pan: n ? 62 : 80,
      left: (x, y) => MK.sack(x - (n ? 20 : 26), y - (n ? 42 : 52), n ? 40 : 52, n ? 40 : 50, wgt + ' kg', {size: n ? 11 : 13}),
      right: (x, y) => MK.weight(x, y - 2, n ? 30 : 38, '20 kg', {size: n ? 10 : 12})});
    let net = 0; const sx0 = W * (n ? .72 : .7), sw = n ? 34 : 44;
    s += txt(sx0 + sw, H * .14, 'weighed', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    for (let j = 0; j < 4; j++) {
      const done = j < i || (j === i && u > .6) || p >= .82; if (!done) continue;
      const dd = sacks[j] - 20; net += dd;
      const x = sx0 + (j % 2) * (sw + 10), y = H * .2 + Math.floor(j / 2) * (sw + 34);
      s += MK.sack(x, y, sw, sw, '', {});
      s += txt(x + sw / 2, y + sw * .66, (dd > 0 ? '+' : dd < 0 ? '−' : '') + Math.abs(dd), {anchor: 'middle', size: n ? 15 : 18, fill: dd > 0 ? 'var(--amt)' : 'var(--rate)', weight: 700});
    }
    s += txt(sx0 + sw, H * .2 + 2 * (sw + 34) + 10, `all four: ${net >= 0 ? '+' : '−'}${Math.abs(net)} kg`, {anchor: 'middle', size: sz, fill: 'var(--ink)'});
    read = cell('Each should be', '20 kg') + cell('This sack', wgt + ' kg') + cell('Chalk mark', (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d), true) + cell('Net so far', (net >= 0 ? '+' : '−') + Math.abs(net));
    label = `A sack of ${wgt} kilograms on the scale against a 20 kilogram weight; it gets the mark ${d > 0 ? 'plus' : d < 0 ? 'minus' : ''} ${Math.abs(d)}.`;
  }
  return {svg: s, read, label};
};

S.slide = (W, H, step, p) => {
  const n = W < 520, x0 = n ? 26 : 50, x1 = W - (n ? 22 : 40), ry = H * .6, sz = n ? 12 : 14;
  let s = MK.HATCH + (step === 'names' ? '' : MK.counter(8, W - 8, ry + 34, 16)), read = '', label = '';
  if (step === 'slide') {
    const X = MK.X(x0, x1, 40, 90), k = ease((p - .2) / .45), sh = 3 * k, a = 47 + sh, b = 83 + sh;
    s += MK.rule(x0, x1, ry, 40, 90, {step: 1, lab: 10, size: sz});
    s += MK.tag(X(a), H * .3, Math.round(a), {size: sz, sx: 0, sy: 0}) + MK.tag(X(b), H * .3, Math.round(b), {size: sz});
    s += seg(X(a), H * .3 + 14, X(a), ry - 6, 'var(--quiet)', 1, '3 4') + seg(X(b), H * .3 + 14, X(b), ry - 6, 'var(--quiet)', 1, '3 4');
    s += MK.bracket(X(a), X(b), ry - 30, 'gap 36', {col: 'var(--fam)', size: sz});
    if (k > 0 && k < 1) s += MK.hop(X(47), X(47 + sh), ry + 50, {h: 10, col: 'var(--quiet)', label: '+' + Math.round(sh), size: 11}) + MK.hop(X(83), X(83 + sh), ry + 50, {h: 10, col: 'var(--quiet)', size: 11});
    s += txt(W / 2, H * .12, k < .5 ? '83 − 47 = ?' : '86 − 50 = 36', {anchor: 'middle', size: n ? 20 : 26, fill: 'var(--fam)'});
    s += txt(W / 2, H * .12 + (n ? 20 : 24), 'slide both tags the same amount: the gap does not change', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Low tag', Math.round(a)) + cell('High tag', Math.round(b)) + cell('Gap', 36, true) + cell('Easy version', '86 − 50');
    label = `Two price tags slide together from 47 and 83 to ${Math.round(a)} and ${Math.round(b)}; the gap between them stays 36.`;
  } else if (step === 'try') {
    const X = MK.X(x0, x1, 990, 1000), k = clamp((p - .1) / .6) * 3;
    s += MK.rule(x0, x1, ry, 990, 1000, {lab: n ? 2 : 1, size: n ? 11 : 13});
    s += MK.tag(X(997), H * .34, 997, {size: sz}) + MK.tag(X(1000) - (n ? 62 : 74), H * .2, '1,000', {size: sz, string: false});
    s += seg(X(997), H * .34 + 14, X(997), ry - 6, 'var(--quiet)', 1, '3 4') + seg(X(1000), H * .2 + 14, X(1000), ry - 6, 'var(--quiet)', 1, '3 4');
    for (let i = 0; i < 3; i++) s += MK.hop(X(997 + i), X(998 + i), ry, {k: clamp(k - i), h: 20, col: 'var(--fam)', label: '+1', size: 12});
    const c = Math.min(3, Math.floor(k + 1e-6));
    s += txt(W / 2, H * .12, '1,000 − 997 = ' + (c === 3 ? '3' : '?'), {anchor: 'middle', size: n ? 20 : 26, fill: 'var(--fam)'});
    s += txt(W / 2, H * .9, 'no borrowing, no crossing out: count up 3', {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--quiet)'});
    read = cell('From', 997) + cell('To', '1,000') + cell('Counted up', c, true) + cell('Taking away?', 'not needed');
    label = 'Counting up from 997 to 1,000 takes three steps.';
  } else if (step === 'names') {
    const cx = W / 2, y1 = H * .3, y2 = H * .66, fs = n ? 30 : 40, gap = n ? 34 : 50;
    const row = (y, parts, cols) => { let g = ''; parts.forEach((t, i) => g += txt(cx + (i - 2) * gap, y, t, {anchor: 'middle', size: fs, fill: cols[i]})); return g; };
    s += row(y1, ['5', '+', '3', '=', '8'], ['var(--amt)', 'var(--ink)', 'var(--amt)', 'var(--ink)', 'var(--fam)']);
    s += row(y2, ['8', '−', '3', '=', '5'], ['var(--fam)', 'var(--ink)', 'var(--amt)', 'var(--ink)', 'var(--rate)']);
    const lead = (x, y, ty, t, c, anchor = 'middle') => seg(x, y, x, ty + (ty < y ? 6 : -16), c, 1.2) + txt(x, ty, t, {anchor, size: n ? 12 : 14, fill: c});
    s += lead(cx - 2 * gap, y1 - fs * .8, y1 - fs * .8 - 30, n ? 'addend' : 'addend (part)', 'var(--amt)') + lead(cx, y1 - fs * .8, y1 - fs * .8 - 30, n ? 'addend' : 'addend (part)', 'var(--amt)') + lead(cx + 2 * gap, y1 + 10, y1 + 40, n ? 'sum' : 'sum (whole)', 'var(--fam)');
    s += lead(cx + 2 * gap, y2 + 10, y2 + 40, n ? 'difference' : 'difference (gap)', 'var(--rate)') + lead(cx - 2 * gap, y2 - fs * .8, y2 - fs * .8 - 28, 'whole', 'var(--fam)') + lead(cx, y2 - fs * .8, y2 - fs * .8 - 28, 'part', 'var(--amt)');
    read = cell('Putting together', 'addition') + cell('Taking away', 'subtraction') + cell('Result of +', 'sum') + cell('Result of −', 'difference', true);
    label = 'Five plus three equals eight, and eight minus three equals five, with each number labelled addend, sum, part or difference.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '101', title: 'Putting together, taking away', real: 'Addition and subtraction',
  intro: 'Adding and taking away are steps along the number line from 003: forward to put together, back to take away. The market runs on both. Taking away also has a second job that most people use every day without noticing.',
  remember: ['003', 'The tide gauge read 3 this morning and 11 at high tide. How far did the water rise?', [['14', 0], ['8', 1], ['11', 0]], 'Distance on a number line is bigger minus smaller: 11 − 3 = 8. Hold on to that. Today it gets a second meaning.'],
  cards: [
    ['rule', 'hook', 1.6, 'The scene', 'Change, counted up', '<p>A melon costs $3.70 and you hand over $10. The stallholder doesn\'t subtract. She counts up: "three seventy… eighty, ninety, four, five, ten," and drops a coin in your hand at each word.</p><p>She just did a take-away problem by adding. How does that work?</p>'],
    ['rule', 'join', 1.3, 'Putting together', 'Steps forward', '<p>Five apples in the basket, then three more. On the counter\'s scale that\'s start at 5 and take 3 steps forward.</p><p>Each step is one apple. You land on 8: <b>5 + 3 = 8</b>.</p>'],
    ['rule', 'order', 1.2, 'Order doesn\'t matter', '5 + 3 and 3 + 5', '<p>Hop 5 then 3, or 3 then 5. Both trains are the same length, so both land on 8.</p><p>Adding is the same in any order and any grouping. Put the heavy sack in the cart first or last; the cart weighs the same.</p>'],
    ['rule', 'take', 1.2, 'Taking away', 'Steps back', '<p>Eight apples, sell three. Start at 8 and step back 3. You land on 5: <b>8 − 3 = 5</b>.</p>'],
    ['rule', 'apart', 1.3, 'Its second job', 'How far apart?', '<p>Bread is $3 and the melon is $8. How much more is the melon? Count up from 3 to 8: five steps.</p><p>That\'s the same 8 − 3 = 5. Subtraction answers "how many are left?" and "how far apart?" with one sum. That\'s why the stallholder could count up.</p>'],
    ['rule', 'notboth', 1.3, 'Where the picture stops', 'Order matters for taking away', '<p>8 − 3 is 5, but 3 − 8 walks back past zero and lands on −5.</p><p>At the till you can\'t hand over $5 you don\'t have, so the stall picture stops at zero. The line doesn\'t. Node 105 picks it up.</p>'],
    ['stall', 'family', 1.5, 'One fact, four sentences', 'The scale never lies', '<p>An 8 kg sack balances a 5 kg and a 3 kg weight. Read the level scale four ways:</p><p class="formula">5 + 3 = 8 · 3 + 5 = 8 · 8 − 3 = 5 · 8 − 5 = 3</p><p>Adding puts the parts together into the whole. Taking away undoes it. One fact, four sentences.</p>'],
    ['stall', 'guess', 1, 'Your guess first', 'The pear and the apple', '<p>A pear costs 65¢. That\'s 15¢ more than an apple. How much is the apple?</p>', {id: 'pear', correct: '50', opts: [['80', '80¢'], ['50', '50¢'], ['15', '15¢'], ['65', '65¢']], ok: 'Yes. The pear is the dearer one, so the apple is 15¢ less: 65 − 15 = 50¢.', no: 'Not quite. It\'s 50¢. "More" describes the pear, so the apple is the cheaper one: 65 − 15 = 50¢.'}],
    ['stall', 'bars', 1.6, 'Draw it, don\'t keyword it', 'The word "more" tempts you to add', '<p>Draw two bars. The pear\'s bar is 65 long and sticks out 15 past the apple\'s, so the apple\'s bar is 50.</p><p>College students miss this kind of question surprisingly often, because "more" seems to say "add." Eye-tracking shows the ones who get it right picture the sentence. The others grab the numbers and the keyword.</p>'],
    ['stall', 'marks', 1.5, 'A little history', 'Plus and minus began as market marks', '<p>The + and − signs first appear in print in 1489, in Johannes Widmann\'s arithmetic book for merchants. There they marked what was over and what was short.</p><p>Picture it on the scale: each sack should weigh 20 kg. Mark extra with +, shortfall with −, and add the marks.</p>'],
    ['slide', 'slide', 1.5, 'A shopkeeper\'s shortcut', 'Slide both, keep the gap', '<p>83 − 47 looks fiddly. Picture the prices as tags on the scale. Slide both up 3 and the gap stays put: 86 − 50 = 36.</p><p>"Add the same to both" was the main way American schools taught subtraction from about 1700 to the early 1900s.</p>'],
    ['slide', 'try', 1.2, 'Try it', '1,000 − 997', '<p>Before you scroll: do it in your head. Did you take away, or count up?</p><p>Studies find adults quietly switch to counting up when the number taken away is bigger than the answer, as in 81 − 79.</p>', null, 'try'],
    ['slide', 'names', 1.1, 'Now the real names', 'Addition and subtraction', '<p>Putting together is <b>addition</b>; the parts are <b>addends</b> and the whole is the <b>sum</b>. Taking away is <b>subtraction</b>; the result is the <b>difference</b>, which is literally the gap.</p><p class="formula">a + b = b + a, but a − b ≠ b − a</p>']
  ],
  sheets: [['rule', '101A'], ['stall', '101B'], ['slide', '101C']],
  prac: [
    ['A wedge of cheese costs $6.45. You pay with a $20 note. Count up the change.', ['$6.45 → $6.50 is 5¢. $6.50 → $7 is 50¢.', '$7 → $10 is $3. $10 → $20 is $10.', 'Change: 5¢ + 50¢ + $3 + $10 = <b>$13.55</b>.']],
    ['Work out 302 − 198 by sliding both numbers.', '<b>104.</b> Slide both up 2: 304 − 200 = 104. Check: 198 + 104 = 302.'],
    ['A wheel of cheese weighs 2.4 kg. That is 0.6 kg less than a ham. How heavy is the ham?', '<b>3.0 kg.</b> "Less" describes the cheese, so the ham is the heavier one: 2.4 + 0.6 = 3.0. The keyword says subtract; the picture says add.']
  ],
  names: [['Putting together', 'Addition. The numbers added are addends; the result is the sum.'], ['Taking away, or how far apart', 'Subtraction. The result is the difference.'], ['Order and grouping don\'t matter for adding', 'The commutative and associative properties.'], ['One fact, four sentences', 'A fact family. Addition and subtraction are inverse operations: each undoes the other.'], ['Slide both, keep the gap', 'Compensation, or constant difference. The old school method built on it is called equal additions.'], ['Counting up to subtract', 'Subtraction by addition, sometimes called indirect addition.'], ['Reading "more" as "add"', 'The keyword or direct-translation strategy. The mistake it causes on questions like the pear and apple one is called the consistency effect.']],
  sources: [
    ['Plus and minus signs: Widmann 1489, used for surplus and deficit', 'https://en.wikipedia.org/wiki/Plus_and_minus_signs'],
    ['MacTutor biography of Johannes Widman', 'https://mathshistory.st-andrews.ac.uk/Biographies/Widman/'],
    ['Lewis & Mayer 1987, students\' miscomprehension of relational statements in arithmetic word problems', 'https://doi.org/10.1037/0022-0663.79.4.363'],
    ['Hegarty, Mayer & Monk 1995, successful and unsuccessful word-problem solvers (eye fixations)', 'https://doi.org/10.1037/0022-0663.87.1.18'],
    ['Van Der Auwera et al. 2022, adults\' use of subtraction by addition', 'https://jnc.psychopen.eu/index.php/jnc/article/view/7271'],
    ['Ross & Pratt-Cotter, Subtraction in the United States: an historical perspective (equal additions)', 'https://openjournals.libs.uga.edu/tme/article/download/1794/1702'],
    ['Counting change for customers the old-fashioned way', 'https://www.dummies.com/education/math/counting-change-for-customers-the-old-fashioned-way/']
  ],
  outro: 'Next door: 102 Groups of groups turns repeated adding into multiplying, and 105 Below zero follows the line past zero.'
};
buildPage(PAGE);
