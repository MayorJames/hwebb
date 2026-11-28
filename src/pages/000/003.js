/* ---------- scenes ---------- */
const S3 = {};
S3.pier = (W, H, step, p) => {
  const n = W < 520, x0 = n ? 26 : 44, x1 = W - (n ? 22 : 34), deck = H * 0.56, wy = H * 0.8;
  const X = v => x0 + (x1 - x0) * v / 10;
  const low = step === 'hook', wl = low ? H * 0.9 : wy;
  let s = HB.water(W, wl, H, p) + (low ? `<path d="M0 ${f1(H * 0.88)} Q${f1(W * 0.3)} ${f1(H * 0.83)} ${f1(W * 0.55)} ${f1(H * 0.86)} T${f1(W)} ${f1(H * 0.9)} L${W} ${H} L0 ${H}Z" fill="var(--sheet)" stroke="var(--wood)" stroke-width="1.6"/><path d="M0 ${f1(H * 0.88)} Q${f1(W * 0.3)} ${f1(H * 0.83)} ${f1(W * 0.55)} ${f1(H * 0.86)} T${f1(W)} ${f1(H * 0.9)} L${W} ${H} L0 ${H}Z" fill="var(--wood)" fill-opacity=".2"/>` : '') + HB.planks(x0, x1, deck, 10, {legs: 2, legH: wy - deck - 4});
  let read = '', label = '';
  const lab = (v, txtv, col = 'var(--ink)', op = 1) => txt(X(v), deck + 26, txtv, {anchor: 'middle', size: n ? 13 : 15, fill: col, op});
  if (step === 'hook') {
    for (let v = 0; v <= 10; v++) s += lab(v, v, 'var(--quiet)');
    const px = X(9.3), top = H * 0.12;
    s += HB.post(px, top, wy + 10, 16);
    const marks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], sq = v => Math.log(1 + v) / Math.log(11);
    marks.forEach(v => { const y = deck - 10 - (deck - 10 - top - 6) * sq(v); s += seg(px + 8, y, px + 16, y, 'var(--ink)', 1.2); if (v % 2 === 0 || v < 4) s += txt(px + 19, y + 4, v, {size: 11, fill: 'var(--quiet)'}); });
    s += txt(px - 12, top + 14, 'squeezed', {anchor: 'end', size: 13, fill: 'var(--amt)'}) + txt(px - 12, top + 30, 'top marks', {anchor: 'end', size: 13, fill: 'var(--amt)'});
    s += HB.dockhand(X(1), deck, n ? 50 : 64, 0, {point: true}) + `<g transform="rotate(-7 ${f1(X(3.2))} ${f1(H * 0.85)})">` + HB.ship(X(3.2), H * 0.855, n ? 90 : 130, {flag: 'blue'}) + '</g>';
    s += txt(X(3.2) + (n ? 45 : 65), H * 0.97, 'aground at low tide', {anchor: 'middle', size: 13, fill: 'var(--amt)'});
    read = cell('Gauge', 'squeezed') + cell('Trust it?', 'no', true) + cell('Pier', '10 planks') + cell('Rule', 'equal steps');
    label = 'The harbor pier with ten planks and a tide gauge whose top marks are squeezed together; a boat is stuck at low tide.';
  } else if (step === 'steps') {
    const pos = p * 10, k = Math.floor(pos + 1e-6), ph = pos % 1;
    for (let v = 0; v <= k; v++) s += lab(v, v, v === k ? 'var(--amt)' : 'var(--ink)');
    for (let v = k + 1; v <= 10; v++) s += lab(v, '·', 'var(--quiet)', .6);
    const fx = X(Math.min(10, k + ease(Math.min(1, ph * 1.4))));
    s += HB.dockhand(fx, deck, n ? 50 : 64, pos);
    if (k > 0) s += HB.bracket(X(0), X(k), deck - (n ? 70 : 88), `${k} step${k > 1 ? 's' : ''}`);
    read = cell('Steps taken', k, true) + cell('Number', k) + cell('Next plank', k < 10 ? k + 1 : 'end') + cell('Each step', '+1');
    label = `The dockhand has walked ${k} planks along the pier; each plank he lands on gets its number.`;
  } else if (step === 'equal') {
    const sh = ease((p - 0.45) / 0.3) * 90;
    for (let v = 0; v <= 10; v++) s += lab(v, Math.round(v + sh), 'var(--ink)');
    const y = deck - (n ? 30 : 40);
    s += HB.bracket(X(3), X(4), y, '1 step') + HB.bracket(X(9), X(10), y, '1 step');
    s += txt((x0 + x1) / 2, H * 0.14, sh > 45 ? 'Relabel it 90 to 100: same spacing' : 'From 3 to 4 is as far as from 9 to 10', {anchor: 'middle', size: n ? 14 : 16, fill: 'var(--quiet)'});
    read = cell(`${Math.round(3 + sh)} to ${Math.round(4 + sh)}`, '1 plank', true) + cell(`${Math.round(9 + sh)} to ${Math.round(10 + sh)}`, '1 plank', true) + cell('Rule', 'equal space') + cell('Big numbers', 'no squeeze');
    label = 'Two brackets of the same length show that each one-step gap on the pier takes the same space, even after relabeling 90 to 100.';
  } else if (step === 'zero') {
    for (let v = 0; v <= 10; v++) s += lab(v, v, v === 0 ? 'var(--amt)' : 'var(--ink)');
    const at = 6 * ease(p);
    s += `<rect x="${f1(X(0) - 7)}" y="${f1(deck - 46)}" width="14" height="46" fill="var(--amt)" fill-opacity=".25" stroke="var(--amt)" stroke-width="1.6"/>` + txt(X(0) + 12, deck - 50, 'start post: 0', {size: 14, fill: 'var(--amt)'});
    s += HB.dockhand(X(at), deck, n ? 50 : 64, at);
    if (at > 0.3) s += HB.bracket(X(0), X(at), deck - (n ? 72 : 90), `${fmt(at, 0)} from zero`);
    read = cell('Start', 0, true) + cell('Standing at', fmt(at, 0)) + cell('Distance from 0', fmt(at, 0)) + cell('So a number is', 'a distance');
    label = 'The start post is zero. Each number is how far from that post you stand.';
  }
  return {svg: s, read, label};
};

S3.gauge = (W, H, step, p) => {
  const n = W < 520, wyTop = H * 0.1, wyBot = H - 24, px = W * (n ? 0.3 : 0.32);
  const R = {rise: [0, 12], below: [-3, 9], between: [0, 5], sub: [0, 12]}[step] || [0, 12];
  const Y = v => wyBot - 12 - (wyBot - 12 - wyTop - 10) * (v - R[0]) / (R[1] - R[0]);
  let level = 3, read = '', label = '', s = '';
  if (step === 'rise') level = lerp(3, 11, ease(p));
  if (step === 'below') level = lerp(3, -2, ease(p));
  if (step === 'between') level = lerp(4.2, 2.5, ease(p * 1.2));
  if (step === 'sub') level = 11;
  s += HB.water(W, Y(level), H + 4, p, 2.5);
  s += HB.post(px, wyTop - 6, H, 18);
  for (let v = R[0]; v <= R[1]; v++) {
    const y = Y(v), z = v === 0;
    s += seg(px + 9, y, px + (z ? 28 : 20), y, z ? 'var(--amt)' : 'var(--ink)', z ? 2 : 1.3);
    s += txt(px - 14, y + 5, v < 0 ? '−' + (-v) : v, {anchor: 'end', size: n ? 13 : 15, fill: v < 0 ? 'var(--quiet)' : 'var(--ink)'});
  }
  if (step === 'between') { const k = ease(p * 1.5); for (let v = R[0]; v < R[1]; v++) s += seg(px + 9, Y(v + 0.5), px + 15, Y(v + 0.5), 'var(--quiet)', 1, '', k); }
  const bx = px + (n ? 60 : 90);
  if (step === 'rise') {
    s += seg(px + 9, Y(3), W - 16, Y(3), 'var(--quiet)', 1, '5 4') + txt(W - 18, Y(3) - 6, 'low tide: 3', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
    if (level - 3 > 0.3) s += HB.vbracket(bx, Y(level), Y(3), `rose ${fmt(level - 3, 1)}`);
    read = cell('Low tide', 3) + cell('Now', fmt(level, 1), true) + cell('Rise', fmt(level - 3, 1), true) + cell('Marks', 'evenly spaced');
    label = `Water on the tide gauge has risen from 3 to ${fmt(level, 1)}.`;
  } else if (step === 'below') {
    s += txt(px + 34, Y(0) + 5, 'zero', {size: 14, fill: 'var(--amt)'});
    if (level < 0) s += txt(bx + 30, Y(-2.5) + 5, 'below zero: more at node 105', {size: 13, fill: 'var(--quiet)'});
    read = cell('Reading', level < -0.05 ? '−' + fmt(-level, 1) : fmt(level, 1), true) + cell('Zero', 'just a mark') + cell('Spacing', 'same below 0') + cell('Next', '105 Below zero');
    label = 'At very low tide the water drops past zero; the gauge keeps its even marks below zero.';
  } else if (step === 'between') {
    s += txt(bx + 6, Y(level) - 10, `about ${fmt(level, 1)}`, {size: 15, fill: 'var(--amt)'});
    read = cell('Between', '2 and 3', true) + cell('Halfway mark', '2.5') + cell('Room between', 'always') + cell('Real name', 'interval');
    label = 'The water settles halfway between the 2 and 3 marks; the line has room for in-between numbers.';
  } else if (step === 'sub') {
    s += seg(px + 9, Y(3), W - 16, Y(3), 'var(--quiet)', 1, '5 4') + txt(W - 18, Y(3) - 6, 'low: 3', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
    s += txt(W - 18, Y(11) - 8, 'high: 11', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
    s += HB.vbracket(bx, Y(11), Y(3), '', {});
    const k = ease(p);
    s += txt(bx + 12, (Y(11) + Y(3)) / 2 - 6, '11 − 3', {size: 17, fill: 'var(--amt)', op: k}) + txt(bx + 12, (Y(11) + Y(3)) / 2 + 16, '= 8 marks', {size: 17, fill: 'var(--amt)', op: k});
    read = cell('High', 11) + cell('Low', 3) + cell('How far apart', '11 − 3 = 8', true) + cell('Rule', 'subtract');
    label = 'The distance between the readings 3 and 11 is 11 minus 3, which is 8 marks.';
  }
  return {svg: s, read, label};
};

S3.two = (W, H, step, p, G) => {
  const n = W < 520, L = n ? 24 : 40, R = W - (n ? 20 : 40);
  let s = '', read = '', label = '';
  const line = (y, a, b, ticks) => { let g = seg(L, y, R, y, 'var(--ink)', 2) + seg(L, y - 8, L, y + 8, 'var(--ink)', 2) + seg(R, y - 8, R, y + 8, 'var(--ink)', 2); g += txt(L, y + 26, a, {anchor: 'start', size: n ? 13 : 15}) + txt(R, y + 26, b, {anchor: 'end', size: n ? 13 : 15}); (ticks || []).forEach(t => g += seg(L + (R - L) * t, y - 5, L + (R - L) * t, y + 5, 'var(--quiet)', 1)); return g; };
  if (step === 'b15') {
    const y = H * 0.5;
    s += line(y, '0', '100', [0.25, 0.5, 0.75]) + txt(L + (R - L) * 0.5, y + 26, '50', {anchor: 'middle', size: 13, fill: 'var(--quiet)'});
    const k = ease((p - 0.4) / 0.3);
    s += txt(W / 2, H * 0.2, 'Where does 15 go?', {anchor: 'middle', size: n ? 16 : 19, fill: 'var(--quiet)'});
    if (k > 0) { const x = L + (R - L) * 0.15; s += `<g opacity="${k.toFixed(2)}">${dot(x, y, 'var(--amt)', 7)}${txt(x, y - 16, '15', {anchor: 'middle', size: 17, fill: 'var(--amt)'})}${HB.bracket(L, x, y + 46, 'less than a sixth', {below: true})}</g>`; }
    read = cell('Line', '0 to 100') + cell('15 is', k > 0 ? '15% along' : '?', k > 0) + cell('Middle', '50') + cell('Closer to', k > 0 ? 'the left end' : '?');
    label = 'A 0 to 100 line. 15 sits less than a sixth of the way from the left end.';
  } else if (step === 'squeeze') {
    const top = H * 0.14, bot = H - 30, g1 = W * 0.3, g2 = W * 0.7, h = lerp(0.15, 0.85, ease(p));
    const Yf = v => bot - (bot - top) * v / 10, Ys = v => bot - (bot - top) * Math.log(1 + v) / Math.log(11);
    const wy = bot - (bot - top) * h;
    s += HB.water(W, wy, H, p, 2);
    s += HB.post(g1, top - 8, H, 16) + HB.post(g2, top - 8, H, 16);
    for (let v = 0; v <= 10; v++) {
      s += seg(g1 + 8, Ys(v), g1 + 18, Ys(v), 'var(--ink)', 1.2) + seg(g2 + 8, Yf(v), g2 + 18, Yf(v), 'var(--ink)', 1.2);
      if (v % 2 === 0 || v < 3) s += txt(g1 - 12, Ys(v) + 4, v, {anchor: 'end', size: 12, fill: 'var(--quiet)'});
      s += txt(g2 - 12, Yf(v) + 4, v, {anchor: 'end', size: 12, fill: 'var(--quiet)'});
    }
    const vf = h * 10, vs = Math.pow(11, h) - 1;
    s += txt(g1, top - 16, 'squeezed', {anchor: 'middle', size: 14, fill: 'var(--amt)'}) + txt(g2, top - 16, 'fair', {anchor: 'middle', size: 14, fill: 'var(--rate)'});
    read = cell('Same water on', 'both posts') + cell('Fair gauge says', fmt(vf, 1), true) + cell('Squeezed says', fmt(vs, 1)) + cell('Off by', fmt(vf - vs, 1));
    label = `The same water level reads ${fmt(vf, 1)} on the fair gauge and ${fmt(vs, 1)} on the squeezed one.`;
  } else if (step === 'guess') {
    const y = H * 0.5;
    s += line(y, '1 thousand', '1 billion');
    s += txt(W / 2, H * 0.2, 'Where does 1 million go?', {anchor: 'middle', size: n ? 16 : 19, fill: 'var(--quiet)'});
    [[0.25, 'B'], [0.5, 'A'], [0.75, 'C'], [0.012, 'D']].forEach(([t, l]) => { const x = L + (R - L) * t; s += seg(x, y - 22, x, y - 4, 'var(--quiet)', 1.2, '3 3') + txt(x + (l === 'D' ? 4 : 0), y - 28, l, {anchor: l === 'D' ? 'start' : 'middle', size: 14, fill: 'var(--quiet)'}); });
    read = cell('Left end', '1,000') + cell('Right end', '1,000,000,000') + cell('Marker', '1,000,000 ?', true) + cell('Your call', 'lock it in');
    label = 'A line from one thousand to one billion with four possible spots for one million.';
  } else if (step === 'zoom') {
    const y = H * 0.36, k1 = ease(p / 0.35), k2 = ease((p - 0.4) / 0.4);
    const far = k2 > 0;
    s += line(y, far ? '1 thousand' : '0', far ? '1 billion' : '1,000', [0.5]);
    s += txt(L + (R - L) * 0.5, y + 26, far ? '500 million' : '500', {anchor: 'middle', size: 13, fill: 'var(--quiet)'});
    const tm = (1e6 - 1e3) / (1e9 - 1e3);
    const t = far ? lerp(0.5, tm, k2) : 0.75 * k1;
    const x = L + (R - L) * t;
    s += dot(x, y, 'var(--amt)', 7) + txt(Math.max(L + 30, x), y - 16, far ? '1 million' : '750', {anchor: 'middle', size: 16, fill: 'var(--amt)'});
    if (far && k2 > 0.9) {
      const iy = H * 0.72, iL = L, iR = W * (n ? 0.9 : 0.62);
      s += `<path d="M${f1(L)} ${f1(y + 8)}L${f1(iL)} ${f1(iy - 18)}M${f1(L + (R - L) * 0.01)} ${f1(y + 8)}L${f1(iR)} ${f1(iy - 18)}" stroke="var(--quiet)" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
      s += seg(iL, iy, iR, iy, 'var(--ink)', 1.6) + txt(iL, iy + 22, '1 thousand', {size: 12, fill: 'var(--quiet)'}) + txt(iR, iy + 22, '10 million', {anchor: 'end', size: 12, fill: 'var(--quiet)'});
      const ix = iL + (iR - iL) * ((1e6 - 1e3) / (1e7 - 1e3));
      s += dot(ix, iy, 'var(--amt)', 5) + txt(ix, iy - 10, '1 million', {anchor: 'middle', size: 13, fill: 'var(--amt)'}) + txt(iR, iy - 30, 'zoomed in ×100', {anchor: 'end', size: 12, fill: 'var(--quiet)'});
    }
    read = far ? cell('1 million is', fmt(tm * 100, 1) + '% along', true) + cell('Halfway is', '500 million') + cell('Millions in a billion', '1,000') + cell('Rule', 'equal steps')
      : cell('Line', '0 to 1,000') + cell('750 is', fmt(75 * k1, 0) + '% along', true) + cell('Halfway', '500') + cell('Rule', 'equal steps');
    label = far ? 'On a fair line from one thousand to one billion, one million sits about 0.1 percent of the way along, almost at the left end.' : 'On a 0 to 1,000 line, 750 sits three quarters of the way along.';
  } else if (step === 'names') {
    const y = H * 0.5, X = v => L + (R - L) * v / 10;
    s += seg(L, y, R, y, 'var(--ink)', 2);
    for (let v = 0; v <= 10; v++) { s += seg(X(v), y - 6, X(v), y + 6, 'var(--ink)', 1.3) + txt(X(v), y + 24, v, {anchor: 'middle', size: n ? 12 : 14}); }
    s += txt(X(0), y - 44, 'origin (0)', {anchor: 'start', size: 14, fill: 'var(--amt)'}) + seg(X(0), y - 38, X(0), y - 10, 'var(--amt)', 1.2);
    s += HB.bracket(X(4), X(5), y - 22, 'interval') + HB.bracket(X(6), X(9), y + 46, 'distance 3', {below: true, col: 'var(--rate)'});
    s += txt(R, y - 44, 'scale: 1 per mark', {anchor: 'end', size: 14, fill: 'var(--quiet)'});
    read = cell('Origin', 'zero') + cell('Interval', 'one gap') + cell('Distance', 'subtract') + cell('Linear', 'equal steps', true);
    label = 'A labeled number line showing the origin, an interval, a distance and the scale.';
  }
  return {svg: s, read, label};
};
window.SCENES = S3;

/* ---------- content ---------- */
const PAGE = {
  code: '003', title: 'A line of numbers', real: 'The number line',
  intro: 'Counting gives you steps. Lay the steps end to end and every number gets a spot on one long ruler. The one rule: every step takes the same space.',
  remember: ['002', 'You count a pile of crates and the last word you say is "eleven." How many crates?', [['10', 0], ['11', 1], ['12', 0]], 'The last number you say is how many there are. Each count is one more step.'],
  cards: [
    ['pier', 'hook', 1.3, 'The scene', 'A tide gauge that lies', '<p>The harbor painted a new tide gauge on the end post. The painter ran out of room and squeezed the top marks together.</p><p>Now the gauge says the water barely rose when it rose a lot. A boat that trusted it is sitting on the mud. A ruler with uneven spacing is worse than no ruler.</p>'],
    ['pier', 'steps', 1.5, 'Counts become steps', 'Walk the pier', '<p>Scroll and the dockhand steps out one plank at a time. Each plank he lands on gets the next number.</p><p>A number is now a place: how many steps out you are.</p>'],
    ['pier', 'equal', 1.4, 'The one rule', 'Equal steps get equal space', '<p>From 3 to 4 takes exactly as much pier as from 9 to 10. Relabel the planks 90 to 100 and the spacing doesn\'t change.</p><p>Big numbers don\'t get squeezed. That\'s the whole trick of a number line.</p>'],
    ['pier', 'zero', 1.2, 'Where it starts', 'Zero is the starting post', '<p>Every distance is measured from one post, and that post is 0.</p><p>Standing at 6 means standing 6 planks from the start post.</p>'],
    ['gauge', 'rise', 1.4, 'The tide gauge', 'Same line, standing up', '<p>A tide gauge is a number line painted on a post. Low tide this morning read 3. Scroll and the tide comes in.</p>'],
    ['gauge', 'below', 1.2, 'The line keeps going', 'Below zero', '<p>At a very low tide the water drops past 0. The gauge keeps its even marks: −1, −2 and on down.</p><p>Zero is one mark on the line, not the end of it. Node 105 picks this up.</p>'],
    ['gauge', 'between', 1.1, 'Between the marks', 'Room for in-between', '<p>The water doesn\'t stop politely on a mark. Here it sits halfway between 2 and 3: about 2.5.</p><p>However close two marks are, the line has room between them.</p>'],
    ['gauge', 'sub', 1.1, 'How far apart', 'Subtract', '<p>Low tide read 3. High tide read 11. How far did the water rise?</p><p>Count the gaps, or just subtract: 11 − 3 = 8 marks. Distance on a number line is always "bigger minus smaller."</p>'],
    ['two', 'b15', 1.1, 'Try it', 'Point to 15', '<p>Picture a line from 0 to 100. Before you scroll, point to where 15 goes.</p><p>Is your spot closer to the left end or to the middle?</p>', null, 'try'],
    ['two', 'squeeze', 1.4, 'Your gut squeezes', 'Fair gauge, squeezed gauge', '<p>Put the squeezed gauge next to a fair one. Same water, very different readings.</p><p>Young kids draw number lines the squeezed way: small numbers spread out, big ones crammed at the end. Grown-ups do it too, with numbers they don\'t handle often.</p>'],
    ['two', 'guess', 1, 'Your guess first', 'Where does 1 million go?', '<p>A line runs from 1 thousand on the left to 1 billion on the right. Where does 1 million go?</p>', {id: 'm', correct: 'left', opts: [['half', 'A: about halfway'], ['quarter', 'B: a quarter of the way'], ['threeq', 'C: three quarters'], ['left', 'D: almost at the left end']], ok: 'Yes. A billion is a thousand millions, so 1 million is only about 0.1% of the way along.', no: 'Not quite. It\'s D, almost at the left end. A billion is a thousand millions, so 1 million is only about 0.1% of the way along. Halfway is 500 million.'}],
    ['two', 'zoom', 1.6, 'Zoom out, same rule', 'Equal steps, all the way up', '<p>First, 0 to 1,000: 750 sits three quarters along. Then relabel the ends 1 thousand and 1 billion.</p><p>Thousand, million, billion sound like even steps, but each is a thousand times the last. Kept fair, the million slides almost to the left end. Halfway is 500 million.</p>'],
    ['two', 'names', 1.1, 'Now the real names', 'The number line', '<p>The start post is the <b>origin</b>. The gap between marks is an <b>interval</b>. Equal steps make the line <b>linear</b>; the squeezed kind is called <b>logarithmic</b>.</p><p class="formula">distance from a to b = b − a</p>']
  ],
  sheets: [['pier', '003A'], ['gauge', '003B'], ['two', '003C']],
  prac: [
    ['The gauge reads 3 at low tide and 11 at high tide. How many marks did the water rise?', ['Distance on the line is bigger minus smaller.', '11 − 3 = <b>8 marks</b>.']],
    ['What number sits exactly halfway between 4 and 18?', '<b>11.</b> Add the ends and halve: (4 + 18) ÷ 2 = 11. Check: 11 is 7 from each end.'],
    ['On a line from 0 to 1,000, what fraction of the way along is 750?', '<b>3/4.</b> 750 ÷ 1,000 = 0.75.']
  ],
  names: [['Start post', 'Origin, the point 0.'], ['Gap between marks', 'Interval.'], ['Equal steps get equal space', 'A linear scale.'], ['Small numbers spread, big ones crammed', 'A logarithmic scale. Useful on purpose (earthquake and sound scales), wrong by accident.'], ['How far apart', 'Distance, b − a.']],
  sources: [
    ['APA Monitor on Siegler & Booth: kids shift from squeezed to even spacing', 'https://www.apa.org/monitor/nov05/linear'],
    ['Siegler & Booth 2004, Development of numerical estimation', 'https://kilthub.cmu.edu/articles/journal_contribution/Development_of_numerical_estimation_in_young_children_/6614306'],
    ['Landy, Silbert & Goldin 2013, Estimating large numbers', 'https://www.philpapers.org/rec/LANELN'],
    ['NPR on placing 1 million between a thousand and a billion', 'https://www.npr.org/2024/01/03/1198909057/brain-struggles-big-numbers-neuroscience'],
    ['Siegler & Ramani 2008, linear board games', 'https://pubmed.ncbi.nlm.nih.gov/18801120/']
  ],
  outro: 'Next door: 105 Below zero takes the line the other way, and 305 A grid for the plane crosses two of them.'
};
buildPage(PAGE);
