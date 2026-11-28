/* ---------- 009 Reading a picture of numbers: scenes ---------- */
const S = {};
/* tide table for one day: hour, metres */
const lerpTide = t => 2.05 + 1.45 * Math.cos(2 * Math.PI * (t - 12) / 12.42);  /* a smooth tide, high water near noon, period 12 h 25 min */
const TIDE = Array.from({length: 13}, (_, i) => [2 * i, Math.round(lerpTide(2 * i) * 10) / 10]);
const crossings = lv => { const out = []; for (let t = 0; t < 24; t += .01) if ((lerpTide(t) - lv) * (lerpTide(t + .01) - lv) < 0) out.push(t + .005); return out; };
const above = lv => { const b = [0, ...crossings(lv), 24], out = []; for (let i = 0; i + 1 < b.length; i++) if (lerpTide((b[i] + b[i + 1]) / 2) > lv) out.push([b[i], b[i + 1]]); return out; };
const hm = t => `${String(Math.floor(t)).padStart(2, '0')}:${String(Math.round((t % 1) * 60)).padStart(2, '0')}`.replace(':60', ':59');
/* axes box: returns mapping and svg */
function axes(W, H, o) {
  const n = W < 520, L = o.L || (n ? 40 : 58), R = W - (o.R || (n ? 14 : 24)), T = o.T || H * .1, B = o.B || H - (n ? 34 : 40);
  const X = v => L + (R - L) * (v - o.x0) / (o.x1 - o.x0), Y = v => B - (B - T) * (v - o.y0) / (o.y1 - o.y0);
  let g = '';
  for (let v = o.x0; v <= o.x1 + 1e-9; v += o.xs) { g += seg(X(v), T, X(v), B, 'var(--line)', .6, '', .35) + txt(X(v), B + 18, o.xf ? o.xf(v) : v, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}); }
  for (let v = o.y0; v <= o.y1 + 1e-9; v += o.ys) { g += seg(L, Y(v), R, Y(v), 'var(--line)', .6, '', .35) + txt(L - 6, Y(v) + 4, o.yf ? o.yf(v) : v, {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'}); }
  g += seg(L, B, R + 6, B, 'var(--ink)', 1.8) + seg(L, B, L, T - 6, 'var(--ink)', 1.8);
  if (o.xl) g += txt(R, B - 8, o.xl, {anchor: 'end', size: n ? 11 : 13, fill: 'var(--ink)'});
  if (o.yl) g += txt(L + 8, T + 4, o.yl, {size: n ? 11 : 13, fill: 'var(--ink)'});
  return {X, Y, g, L, R, T, B};
}
const curve = (pts, X, Y, c, w = 2.4, dash = '') => `<path d="M${pts.map(([a, b]) => f1(X(a)) + ' ' + f1(Y(b))).join('L')}" fill="none" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round"/>`;

S.tide = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .35), tx = n ? 14 : 30, rows = Math.ceil(k * 7);
    s += txt(tx, H * .1, 'TIDE TABLE', {size: n ? 13 : 16, fill: 'var(--quiet)'});
    for (let i = 0; i < rows; i++) { const [t, h] = TIDE[i]; s += txt(tx, H * .1 + (i + 1) * (n ? 18 : 24), hm(t), {size: sz}) + txt(tx + (n ? 54 : 70), H * .1 + (i + 1) * (n ? 18 : 24), h.toFixed(1) + ' m', {size: sz, fill: 'var(--rate)'}); }
    s += txt(tx, H * .1 + 8 * (n ? 18 : 24), '…and on', {size: sz, fill: 'var(--quiet)'});
    const gx = n ? 110 : 190, A = axes(W, H, {L: gx + 30, x0: 0, x1: 24, xs: 6, y0: 0, y1: 4, ys: 1, xf: v => v + 'h', yf: v => v + ' m', T: H * .14});
    s += A.g;
    const k2 = clamp((p - .35) / .3), pts = TIDE.filter(([t]) => t <= 24 * k2 + .01);
    pts.forEach(([t, h]) => s += dot(A.X(t), A.Y(h), 'var(--rate)', 4));
    if (k2 >= 1) s += curve(Array.from({length: 97}, (_, i) => [i / 4, lerpTide(i / 4)]), A.X, A.Y, 'var(--rate)');
    const k3 = clamp((p - .66) / .2);
    if (k3 > 0) {
      s += seg(A.L, A.Y(2), A.R, A.Y(2), 'var(--amt)', 1.6, '6 4') + txt(A.R, A.Y(2) - 6, 'boat needs 2 m', {anchor: 'end', size: n ? 11 : 13, fill: 'var(--amt)'});
      above(2).forEach(([a, b]) => s += `<rect x="${f1(A.X(a))}" y="${f1(A.T)}" width="${f1(A.X(b) - A.X(a))}" height="${f1(A.B - A.T)}" fill="var(--grn)" fill-opacity="${(.18 * k3).toFixed(2)}"/>`);
    }
    const mid = above(2).find(([a, b]) => a > 1 && b < 23) || [0, 0];
    read = cell('Table rows', '13') + cell('Graph', k2 >= 1 ? 'one curve' : '…') + cell('Safe to sail', k3 > 0 ? `${hm(mid[0])}–${hm(mid[1])}` : '?', true) + cell('Needs', '2 m of water');
    label = 'A tide table turned into dots and a smooth curve; the times when the water is above 2 metres are shaded.';
  } else if (step === 'axes' || step === 'dots') {
    const A = axes(W, H, {x0: 0, x1: 24, xs: 2, y0: 0, y1: 4, ys: .5, xf: v => v % 6 === 0 ? v + 'h' : '', yf: v => v % 1 === 0 ? v + ' m' : '', xl: 'time →', yl: '↑ height'});
    s += A.g;
    if (step === 'axes') {
      const k = clamp(p / .7), [t, h] = TIDE[6], ax = A.X(t), ay = A.Y(h);
      s += seg(A.X(0), A.B, lerp(A.X(0), ax, clamp(k * 2)), A.B, 'var(--amt)', 3);
      if (k > .5) s += seg(ax, A.B, ax, lerp(A.B, ay, clamp(k * 2 - 1)), 'var(--rate)', 3);
      if (k > .98) s += dot(ax, ay, 'var(--amt)', 6) + txt(ax + 10, ay - 10, '(12:00, 3.5 m)', {size: sz, fill: 'var(--amt)'});
      read = cell('Across', '12 hours', k > .2) + cell('Then up', '3.5 m', k > .6) + cell('One row', '= one dot') + cell('Axes', 'two 003 lines');
      label = 'From the corner, go across 12 hours, then up 3.5 metres, and mark a dot.';
    } else {
      const k = clamp(p / .5), m = Math.ceil(k * TIDE.length), j = ease((p - .55) / .3);
      TIDE.slice(0, m).forEach(([t, h]) => s += dot(A.X(t), A.Y(h), 'var(--rate)', 5));
      if (j > 0) { const pts = Array.from({length: 97}, (_, i) => [i / 4, lerpTide(i / 4)]).filter(([t]) => t <= 24 * j); s += curve(pts, A.X, A.Y, 'var(--rate)', 2, '6 4'); }
      read = cell('Dots', m) + cell('Joined', j > .9 ? 'yes' : '…', true) + cell('Between dots', 'a guess') + cell('Real name', 'plotting');
      label = 'Thirteen dots from the tide table, then a line joining them.';
    }
  } else if (step === 'read') {
    const A = axes(W, H, {x0: 0, x1: 24, xs: 6, y0: 0, y1: 4, ys: 1, xf: v => v + 'h', yf: v => v + ' m'}), t = lerp(0, 24, ease((p - .05) / .75)), h = lerpTide(t);
    s += A.g + curve(Array.from({length: 97}, (_, i) => [i / 4, lerpTide(i / 4)]), A.X, A.Y, 'var(--rate)');
    s += seg(A.X(t), A.B, A.X(t), A.Y(h), 'var(--amt)', 1.4, '4 3') + seg(A.L, A.Y(h), A.X(t), A.Y(h), 'var(--amt)', 1.4, '4 3') + dot(A.X(t), A.Y(h), 'var(--amt)', 6);
    const hi = [12, Math.round(lerpTide(12) * 10) / 10];
    s += txt(A.X(hi[0]), A.Y(hi[1]) - 12, 'high tide', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Time', hm(t), true) + cell('Height', h.toFixed(1) + ' m', true) + cell('Highest', `${hi[1]} m at ${hm(hi[0])}`) + cell('Above 2 m?', h > 2 ? 'yes: sail' : 'no: wait');
    label = `Reading the tide curve: at ${hm(t)} the water is ${h.toFixed(1)} metres.`;
  }
  return {svg: s, read, label};
};

S.catch = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  const boats = [['Gull', 52], ['Tern', 56], ['Puffin', 44], ['Skua', 49]];
  if (step === 'bars') {
    const A = axes(W, H, {x0: 0, x1: 4, xs: 1, y0: 0, y1: 60, ys: 10, xf: () => '', yf: v => v, yl: '↑ crates landed'}), k = clamp(p / .7);
    s += A.g;
    boats.forEach(([nm, v], i) => { const x = A.X(i + .5), w = (A.X(1) - A.X(0)) * .5, hh = v * ease(clamp(k * 1.6 - i * .2)); s += `<rect x="${f1(x - w / 2)}" y="${f1(A.Y(hh))}" width="${f1(w)}" height="${f1(A.B - A.Y(hh))}" fill="var(--amt)" fill-opacity=".3" stroke="var(--amt)" stroke-width="1.5"/>` + txt(x, A.B + 18, nm, {anchor: 'middle', size: n ? 11 : 13}) + (hh > v - .5 ? txt(x, A.Y(v) - 6, v, {anchor: 'middle', size: sz, fill: 'var(--amt)'}) : ''); });
    read = boats.map(([nm, v]) => cell(nm, v)).join('');
    label = 'A bar chart of crates landed: Gull 52, Tern 56, Puffin 44, Skua 49.';
  } else if (step === 'guess' || step === 'trunc') {
    const rev = step === 'trunc', y0 = rev ? lerp(50, 0, ease((p - .1) / .5)) : 50;
    const A = axes(W, H, {x0: 0, x1: 2, xs: 1, y0, y1: rev ? lerp(57, 66, ease((p - .1) / .5)) : 57, ys: y0 > 30 ? 1 : 10, xf: () => '', yf: v => (y0 > 30 ? (Math.round(v) % 2 === 0 ? Math.round(v) : '') : Math.round(v)), yl: '↑ crates', T: H * .16});
    s += A.g;
    [['Gull', 52], ['Tern', 56]].forEach(([nm, v], i) => { const x = A.X(i + .5), w = (A.X(1) - A.X(0)) * .45; s += `<rect x="${f1(x - w / 2)}" y="${f1(A.Y(v))}" width="${f1(w)}" height="${f1(A.B - A.Y(v))}" fill="var(--amt)" fill-opacity=".3" stroke="var(--amt)" stroke-width="1.5"/>` + txt(x, A.B + 18, nm, {anchor: 'middle', size: sz}); });
    if (y0 > .5) s += `<path d="M${f1(A.L - 8)} ${f1(A.B - 10)}l16 -6M${f1(A.L - 8)} ${f1(A.B - 4)}l16 -6" stroke="var(--ink)" stroke-width="1.4"/>`;
    const ratio = (56 - y0) / (52 - y0);
    if (rev) { const gv = G['009-trunc']; if (p > .62) s += txt(W / 2, A.T - 14, 'from zero: 56 is only 8% more than 52', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'}); if (gv && gv !== 'little' && p > .62) s += txt(W / 2, A.T + (n ? 4 : 6), 'the cut-off axis made it look ' + (gv === 'three' ? 'three times' : 'twice') + ' as big', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--no)'}); }
    read = cell('Gull', 52) + cell('Tern', 56) + cell('Axis starts at', fmt(y0, 0), !rev) + cell('Tern bar looks', fmt(ratio, 1) + '× taller', rev && p > .62);
    label = `Bars for Gull 52 and Tern 56 on an axis starting at ${fmt(y0, 0)}: the Tern bar looks ${fmt(ratio, 1)} times as tall.`;
  }
  return {svg: s, read, label};
};

S.trip = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  const D = t => t < 2 ? 6 * t : t < 5 ? 12 : t < 8 ? 12 - 4 * (t - 5) : 0;
  if (step === 'trip') {
    const t = lerp(0, 8, clamp(p / .8)), sea = H * .3, mx0 = n ? 30 : 60, mx1 = W - (n ? 20 : 40), MX = d => mx0 + (mx1 - mx0) * d / 12;
    s += HB.water(W, sea, sea + 30, t / 8, 2) + HB.post(mx0 - 14, sea - 40, sea + 10, 10) + txt(mx0 - 14, sea - 46, 'harbor', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    s += HB.ship(MX(D(t)) - (n ? 20 : 30), sea + 2, n ? 40 : 60, {mast: true, flag: 'blue'});
    s += txt(MX(12), sea - 46, 'fishing ground, 12 km', {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'});
    const A = axes(W, H, {T: H * .5, x0: 0, x1: 8, xs: 1, y0: 0, y1: 12, ys: 3, xf: v => v + 'h', yf: v => v, yl: '↑ km from harbor', xl: 'hours →'});
    s += A.g + curve(Array.from({length: Math.round(t * 20) + 1}, (_, i) => [i / 20, D(i / 20)]), A.X, A.Y, 'var(--amt)') + dot(A.X(t), A.Y(D(t)), 'var(--amt)', 5);
    const what = t < 2 ? 'heading out' : t < 5 ? 'stopped, fishing' : t < 8 ? 'heading home' : 'home';
    read = cell('Hour', fmt(t, 1)) + cell('From harbor', fmt(D(t), 1) + ' km', true) + cell('Boat is', what) + cell('Route', 'straight out and back');
    label = `The boat is ${fmt(D(t), 1)} kilometres from the harbor after ${fmt(t, 1)} hours: ${what}.`;
  } else if (step === 'faster') {
    const A = axes(W, H, {x0: 0, x1: 4, xs: 1, y0: 0, y1: 20, ys: 5, xf: v => v + 'h', yf: v => v, yl: '↑ km from harbor', xl: 'hours →'}), k = ease(p / .6);
    s += A.g;
    const a = t => 10 + 2 * t, b = t => 5 * t;
    s += curve([[0, a(0)], [4 * k, a(4 * k)]], A.X, A.Y, 'var(--rate)', 2.6) + curve([[0, b(0)], [4 * k, b(4 * k)]], A.X, A.Y, 'var(--amt)', 2.6);
    s += txt(A.X(.2), A.Y(a(.2)) - 10, 'Ann', {size: sz, fill: 'var(--rate)'}) + txt(A.X(1.4), A.Y(b(1.4)) + 18, 'Ben', {size: sz, fill: 'var(--amt)'});
    if (p > .7) s += txt(A.R - 4, A.T + 16, 'steeper line = faster boat', {anchor: 'end', size: sz, fill: 'var(--ink)'});
    read = cell('Ann', '2 km each hour') + cell('Ben', '5 km each hour', true) + cell('Further out at 1h', 'Ann') + cell('Faster', 'Ben');
    label = 'Two boats: Ann starts 10 kilometres out and gains 2 each hour; Ben starts at the harbor and gains 5 each hour, a steeper line.';
  } else if (step === 'playfair') {
    const A = axes(W, H, {x0: 1700, x1: 1780, xs: 20, y0: 0, y1: 2, ys: .5, yf: v => v ? '£' + v + 'M' : '0'}), k = ease(p / .7);
    s += A.g;
    const imp = y => .4 + .9 * ((y - 1700) / 80) ** 1.6, exp = y => .45 + 1.3 * ((y - 1700) / 80) ** 1.2;
    const ys = Array.from({length: 41}, (_, i) => 1700 + i * 2).filter(y => y <= 1700 + 80 * k);
    if (ys.length > 1) s += `<path d="M${ys.map(y => f1(A.X(y)) + ' ' + f1(A.Y(exp(y)))).join('L')}L${ys.slice().reverse().map(y => f1(A.X(y)) + ' ' + f1(A.Y(imp(y)))).join('L')}Z" fill="var(--grn)" fill-opacity=".15"/>`;
    s += curve(ys.map(y => [y, exp(y)]), A.X, A.Y, 'var(--amt)') + curve(ys.map(y => [y, imp(y)]), A.X, A.Y, 'var(--rate)');
    if (k > .9) s += txt(A.X(1778), A.Y(exp(1778)) - 8, 'exports', {anchor: 'end', size: sz, fill: 'var(--amt)'}) + txt(A.X(1778), A.Y(imp(1778)) + 18, 'imports', {anchor: 'end', size: sz, fill: 'var(--rate)'}) + txt(A.X(1745), A.Y(1.15), 'balance in favour', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--grn)'});
    read = cell('Invented', '1786') + cell('By', 'William Playfair') + cell('Showing', 'trade over time', true) + cell('Shape here', 'a sketch');
    label = 'A sketch in the style of Playfair\'s 1786 chart: two lines for exports and imports over the 1700s, the gap between them shaded.';
  } else if (step === 'join') {
    const A = axes(W, H, {x0: 0, x1: 7, xs: 1, y0: 0, y1: 10, ys: 2, xf: v => ['M', 'T', 'W', 'T', 'F', 'S', 'S', ''][v] || '', yl: '↑ boats in harbor'}), cnt = [6, 8, 5, 9, 7, 3, 4], k = clamp(p / .6);
    s += A.g;
    cnt.forEach((c, i) => s += dot(A.X(i + .5), A.Y(c), 'var(--amt)', 6));
    if (k > 0) s += curve(cnt.map((c, i) => [i + .5, c]).filter(([x]) => x <= .5 + 6 * k), A.X, A.Y, 'var(--quiet)', 1.6, '5 4');
    if (k > .9) { const xm = 1, ym = (8 + 5) / 2; s += dot(A.X(xm), A.Y(ym), 'var(--no)', 5) + txt(A.X(xm) + 10, A.Y(ym) - 10, 'Tuesday midnight: 6.5 boats?', {size: n ? 11 : 13, fill: 'var(--no)'}); }
    read = cell('Data', 'one count a day') + cell('In between', 'not measured') + cell('Join the dots?', 'no', true) + cell('Tide?', 'yes: it flows');
    label = 'Daily counts of boats in the harbor; a line joining them would claim 6 and a half boats at midnight.';
  } else if (step === 'names') {
    const A = axes(W, H, {x0: 0, x1: 6, xs: 1, y0: 0, y1: 4, ys: 1, xl: 'x-axis', yl: 'y-axis'});
    s += A.g + dot(A.X(4), A.Y(3), 'var(--amt)', 6) + txt(A.X(4) + 10, A.Y(3) - 8, '(4, 3)', {size: sz + 2, fill: 'var(--amt)'}) + seg(A.X(4), A.B, A.X(4), A.Y(3), 'var(--amt)', 1, '3 3') + seg(A.L, A.Y(3), A.X(4), A.Y(3), 'var(--amt)', 1, '3 3');
    s += txt(A.L - 4, A.B + 18, 'origin (0, 0)', {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('Across value', 'x') + cell('Up value', 'y') + cell('A dot', 'coordinates', true) + cell('Corner', 'origin');
    label = 'A labelled grid: x-axis, y-axis, the origin, and the point with coordinates 4, 3.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '009', title: 'Reading a picture of numbers', real: 'Graphs and tables',
  intro: 'A table lists numbers. A graph turns the same numbers into a shape your eye reads in a second. The trick is to read the shape honestly: what the axes say, what the slope says, and what the picture is not.',
  remember: ['003', 'On a fair number line, equal steps get…', [['equal space', 1], ['more space for big numbers', 0], ['less space for big numbers', 0]], 'Equal steps, equal space. A graph is two of those lines crossed, one across and one up.'],
  cards: [
    ['tide', 'hook', 1.6, 'The scene', 'When can the boat leave?', '<p>A fishing boat needs 2 m of water to cross the harbor bar. The harbor master pins up a tide table: times and heights.</p><p>Row by row is slow. As a picture, the answer jumps out: the green stretch where the curve is above the line.</p>'],
    ['tide', 'axes', 1.3, 'Two lines, crossed', 'Across, then up', '<p>Lay one number line across for time and stand another up for height, both starting at the corner.</p><p>Each row of the table is one trip: across to its time, up to its height, and a dot.</p>'],
    ['tide', 'dots', 1.3, 'Plot, then join', 'Dots become a curve', '<p>Mark every row and the dots trace a shape. Join them and you\'re guessing what happened between readings.</p><p>For a tide that\'s a safe guess: water rises and falls smoothly.</p>'],
    ['tide', 'read', 1.4, 'Reading it back', 'Slide along the curve', '<p>Pick any time, go up to the curve, and across to read the height. The highest point is high tide; the curve crossing 2 m marks when the bar opens and closes.</p>'],
    ['catch', 'bars', 1.2, 'Comparing amounts', 'Bars for totals', '<p>Crates landed by four boats. The taller bar, the bigger catch.</p><p>That only works if every bar starts from zero, so its whole height stands for the whole amount.</p>'],
    ['catch', 'guess', 1, 'Your guess first', 'A chart in the harbor news', '<p>The harbor newsletter prints this chart of crates landed by two boats. How much bigger is Tern\'s catch than Gull\'s?</p>', {id: 'trunc', correct: 'little', opts: [['three', 'About 3 times'], ['two', 'About twice'], ['little', 'A little: under 10% more']], ok: 'Yes. 56 against 52 is about 8% more. The axis starts at 50, which makes the gap look huge.', no: 'Not quite. 56 against 52 is only about 8% more. The axis starts at 50, so the bars show only their tops.'}],
    ['catch', 'trunc', 1.5, 'Check the axis first', 'The cut-off axis', '<p>Slide the axis down to zero and the bars become nearly equal: 52 and 56.</p><p>In experiments, cut-off axes made people judge differences as bigger, even when they knew. Check where the numbers start.</p>'],
    ['trip', 'trip', 1.6, 'A graph is not a map', 'Out, wait, back', '<p>A boat sails straight out to its fishing ground, waits three hours, and sails straight back. Its graph of distance against time looks like a hill with a flat top.</p><p>There\'s no hill. The graph shows how far, not where. Reading a graph as a picture is a classic slip.</p>'],
    ['trip', 'faster', 1.3, 'Try it', 'Which boat is faster?', '<p>Before you scroll: Ann\'s line is higher. Ben\'s is steeper. Who\'s faster?</p><p>Height says how far out; steepness says how fast. Ben gains 5 km an hour, Ann 2. Even college students mix up height and slope.</p>', null, 'try'],
    ['trip', 'playfair', 1.3, 'A little history', 'Charts began with trade', '<p>In 1786 William Playfair published an atlas of England\'s trade with something new: lines for exports and imports climbing across the years, the gap between them shaded.</p><p>The same book had the first bar chart. Charts began as pictures of trade.</p>'],
    ['trip', 'join', 1.2, 'Where the picture stops', 'Don\'t join every dot', '<p>Count the boats in harbor each day and you get dots. Join them and the line claims 6½ boats on Tuesday night.</p><p>Join dots only when something really flows in between, like a tide. Counts get bars or plain dots.</p>'],
    ['trip', 'names', 1.1, 'Now the real names', 'Graphs and tables', '<p>The across line is the <b>x-axis</b>, the up line the <b>y-axis</b>, and their corner is the <b>origin</b>. A dot\'s two numbers are its <b>coordinates</b>, written (across, up). Guessing between dots is <b>interpolation</b>.</p>']
  ],
  sheets: [['tide', '009A'], ['catch', '009B'], ['trip', '009C']],
  prac: [
    ['Tide table: 08:00 1.8 m, 10:00 2.9 m (another harbor). Joining the dots with a straight line, roughly when does the water reach 2 m?', ['From 1.8 m to 2.9 m is a rise of 1.1 m over 2 hours.', '2 m is 0.2 m above 1.8 m, so 0.2 ÷ 1.1 of the way: about 0.18 of 2 hours.', 'That\'s about 22 minutes: roughly <b>08:20</b>.']],
    ['A chart\'s axis starts at 90. Two bars show 92 and 98. How much taller does the second bar look, and how much bigger is it really?', '<b>Looks 4 times taller (8 against 2); really about 7% bigger</b> (98 ÷ 92 ≈ 1.07).'],
    ['A boat sails 12 km out in 2 hours, fishes for 3 hours, and returns in 3 hours. Is it faster going out or coming back? Whose line is steeper?', '<b>Faster going out:</b> 6 km an hour against 4. The outward part of the graph is steeper.']
  ],
  names: [['The across line / the up line', 'The x-axis / the y-axis.'], ['The corner where they meet', 'The origin, (0, 0).'], ['A dot\'s two numbers', 'Its coordinates, (x, y).'], ['Marking rows as dots', 'Plotting.'], ['Guessing between dots', 'Interpolation.'], ['An axis that doesn\'t start at zero', 'A truncated axis.'], ['Steepness of a line', 'Slope, or rate of change (node 205).']],
  sources: [
    ['Correll, Bertini & Franconeri 2020, truncating the y-axis: threat or menace?', 'https://arxiv.org/abs/1907.02035'],
    ['Leinhardt, Zaslavsky & Stein 1990, functions, graphs and graphing (slope/height and graph-as-picture confusions)', 'https://doi.org/10.3102/00346543060001001'],
    ['Graphing misinterpretations in kinematics, including college students\' height/slope confusion', 'https://mste.illinois.edu/murphy/Papers/GraphInterpPaper.html'],
    ['William Playfair and the Commercial and Political Atlas (1786)', 'https://en.wikipedia.org/wiki/William_Playfair'],
    ['Friendly, history of data visualization: Playfair', 'https://friendly.github.io/HistDataVis/ch05-playfair.html']
  ],
  outro: 'Next door: 204 A machine for numbers turns tables into rules, and 305 A grid for the plane builds the grid out in every direction.'
};
buildPage(PAGE);
