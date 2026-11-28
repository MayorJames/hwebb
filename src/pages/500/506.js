/* ---------- 506 Flow and swirl: scenes ---------- */
const S = {};
/* a plot of a wind field F(x, y) over [-1, 1]² inside a square box on screen */
function box(W, H, n, top = .12, size) { const s = size || Math.min(n ? W - 40 : W * .5, H * .7), x0 = n ? (W - s) / 2 : W * .08, y0 = H * top; return {x0, y0, s, X: x => x0 + (x + 1) / 2 * s, Y: y => y0 + (1 - y) / 2 * s}; }
function field(B, F, o = {}) {
  let g = `<rect x="${f1(B.x0)}" y="${f1(B.y0)}" width="${f1(B.s)}" height="${f1(B.s)}" fill="var(--rate)" fill-opacity=".04" stroke="var(--line)"/>`;
  const m = o.m || 9, sc = (o.sc || .9) * B.s / (m * 1.2);
  for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const x = -1 + (i + .5) * 2 / m, y = -1 + (j + .5) * 2 / m, [u, v] = F(x, y); if (o.skip && o.skip(x, y)) continue; g += WX.arrow(B.X(x) - u * sc / 2, B.Y(y) + v * sc / 2, u * sc, -v * sc, {col: o.col || 'var(--quiet)', w: 1.3, head: 5}); }
  return g;
}
/* a paddle wheel at (x, y) turned by angle a */
function paddle(B, x, y, a, r) { let g = `<circle cx="${f1(B.X(x))}" cy="${f1(B.Y(y))}" r="${f1(r)}" fill="none" stroke="var(--amt)" stroke-width="1.2" stroke-dasharray="3 3"/>`; for (let k = 0; k < 4; k++) { const t = a + k * Math.PI / 2; g += seg(B.X(x), B.Y(y), B.X(x) + r * Math.cos(t), B.Y(y) - r * Math.sin(t), 'var(--amt)', 3); } return g + dot(B.X(x), B.Y(y), 'var(--ink)', 3.5); }
/* a little test square with arrows on its sides showing flow in (sky) and out (coral) */
const spread = (x, y) => [x, y], swirl = (x, y) => [-y, x], shear = (x, y) => [(y + 1) * .6, 0];

S.wind = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  const B = box(W, H, n, .1, Math.min(n ? W - 40 : W * .5, H * (n ? .6 : .78)));
  if (step === 'hook') {
    const k = clamp(p / .8);
    const F = (x, y) => { const a = (x + .2) ** 2 + (y - .1) ** 2 + .05, b = (x - .45) ** 2 + (y + .35) ** 2 + .05; return [.25 + .12 * (x + .2) / a - .1 * (y + .35) / b, .12 * (y - .1) / a + .1 * (x - .45) / b]; };
    s += field(B, F, {m: 11, sc: 1.5, col: 'var(--quiet)'});
    /* smoke from a vent spreads out; dust swirls round a hot patch */
    for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * Math.PI, r = .05 + .3 * k * (.6 + .4 * ((i * 7) % 5) / 5); s += dot(B.X(-.2 + r * Math.cos(a) + .25 * k), B.Y(.1 + r * Math.sin(a)), 'var(--amt)', 2.6); }
    for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI + p * 8, r = .12 + .04 * (i % 3); s += dot(B.X(.45 + r * Math.cos(a)), B.Y(-.35 + r * Math.sin(a)), 'var(--rate)', 2.2); }
    s += txt(B.X(-.2), B.Y(.1) - 26, 'warm vent', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--amt)'}) + txt(B.X(.45), B.Y(-.35) + 40, 'dust devil', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--rate)'});
    if (!n) [['wind arrows over the field', 'var(--ink)'], ['near the vent, air spreads out', 'var(--amt)'], ['by the hot patch, it spins', 'var(--rate)']].forEach(([t, c], i) => s += txt(W * .64, H * .2 + i * 26, t, {size: 15, fill: c}));
    read = cell('Wind', 'arrows') + cell('At the vent', 'spreads out', true) + cell('Dust devil', 'spins') + cell('Questions', 'how much?');
    label = 'Wind arrows over the station field: air spreads out from a warm vent, carrying smoke outward, and swirls round a dust devil.';
  } else if (step === 'div') {
    const k = clamp(p / .8), r = .4 * ease(k);
    s += field(B, spread, {m: 9, sc: .5});
    s += `<rect x="${f1(B.X(-.3))}" y="${f1(B.Y(.3))}" width="${f1(B.s * .3)}" height="${f1(B.s * .3)}" fill="var(--amt)" fill-opacity=".12" stroke="var(--amt)" stroke-width="2"/>`;
    [[.3, 0, 1, 0], [-.3, 0, -1, 0], [0, .3, 0, 1], [0, -.3, 0, -1]].forEach(([x, y, a, b]) => s += WX.arrow(B.X(x), B.Y(y), a * 26 * k, -b * 26 * k, {col: 'var(--amt)', w: 2.4, head: 8}));
    for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * Math.PI; s += dot(B.X(r * Math.cos(a)), B.Y(r * Math.sin(a)), 'var(--fam)', 2.4); }
    if (!n) [['draw a small box:', 'var(--ink)'], ['more air leaves than enters', 'var(--amt)'], ['the outflow per area is the', 'var(--ink)'], ['divergence: here, 2', 'var(--amt)'], ['a ring of smoke grows', 'var(--fam)']].forEach(([t, c], i) => s += txt(W * .64, H * .2 + i * 26, t, {size: 15, fill: c}));
    read = cell('Wind', '(x, y)') + cell('Out of box', 'more than in') + cell('Divergence', '2', true) + cell('Like', 'a source');
    label = 'Wind blowing straight out from the centre: a small box loses more air than it gains, and a ring of smoke grows. The divergence is 2 everywhere.';
  } else if (step === 'curl') {
    const k = clamp(p / .8);
    s += field(B, swirl, {m: 9, sc: .5}) + paddle(B, 0, 0, k * 4, B.s * .1) + paddle(B, .5, .4, k * 4, B.s * .07);
    if (!n) [['drop a paddle wheel in:', 'var(--ink)'], ['it turns, wherever you put it', 'var(--amt)'], ['how fast it turns is the', 'var(--ink)'], ['curl: here, 2', 'var(--amt)'], ['(counterclockwise)', 'var(--quiet)']].forEach(([t, c], i) => s += txt(W * .64, H * .2 + i * 26, t, {size: 15, fill: c}));
    read = cell('Wind', '(−y, x)') + cell('Paddle wheel', 'turns') + cell('Curl', '2', true) + cell('Divergence', '0');
    label = 'Wind circling the centre: a paddle wheel placed anywhere turns counterclockwise. The curl is 2 everywhere, and the divergence is zero.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .8) : 0, a = rev ? -k * 3 : 0;
    s += field(B, shear, {m: 9, sc: .55}) + paddle(B, 0, 0, a, B.s * .12);
    if (rev && k > .3) s += WX.arrow(B.X(-.05), B.Y(.17), 34, 0, {col: 'var(--amt)', w: 3, head: 9}) + WX.arrow(B.X(-.05), B.Y(-.17), 12, 0, {col: 'var(--rate)', w: 3, head: 7}) + txt(B.X(.15), B.Y(.17) - 8, 'stronger push', {size: n ? 10 : 12, fill: 'var(--amt)'}) + txt(B.X(.15), B.Y(-.17) + 18, 'weaker push', {size: n ? 10 : 12, fill: 'var(--rate)'});
    const tx = n ? 12 : W * .64, ty = n ? H * .76 : H * .2, rh = n ? 18 : 26;
    if (!rev) {
      s += txt(tx, ty, 'wind all blows east,', {size: n ? 12 : 15, fill: 'var(--ink)'}) + txt(tx, ty + rh, 'stronger to the north.', {size: n ? 12 : 15, fill: 'var(--ink)'}) + txt(tx, ty + 2 * rh, 'does the wheel turn?', {size: n ? 12 : 15, fill: 'var(--amt)'});
      read = cell('Arrows', 'all point east') + cell('Stronger', 'to the north') + cell('Lines', 'straight') + cell('Wheel', '?', true);
      label = 'Wind blowing east everywhere, getting stronger toward the north, with a paddle wheel in the middle; whether it turns is the question.';
    } else {
      [['the top paddles are pushed harder', 'var(--amt)', .3], ['so the wheel turns clockwise', 'var(--ink)', .55], ['straight arrows can still swirl', 'var(--rate)', .75]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 14, fill: c}); });
      const gv = G['506-wheel'];
      if (k > .95 && gv && gv !== 'cw') s += txt(tx, ty + 3.2 * rh, gv === 'no' ? 'Straight arrows, but unequal: it spins.' : 'Top pushed harder: clockwise.', {size: n ? 10 : 12, fill: 'var(--no)'});
      read = cell('Top paddles', 'pushed harder') + cell('Wheel', k > .55 ? 'clockwise' : '…', true) + cell('Curl', '−0.6') + cell('Divergence', '0');
      label = 'The paddles on the north side are pushed harder than those on the south, so the wheel turns clockwise even though every arrow points east.';
    }
  }
  return {svg: s, read, label};
};

S.edge = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'green') {
    const k = clamp(p / .8), m = 4, size = Math.min(n ? W - 60 : W * .44, H * .62), x0 = n ? 30 : W * .08, y0 = H * .16, c = size / m;
    for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) {
      const x = x0 + i * c, y = y0 + j * c, t = clamp(k * 2 - .6);
      s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(c)}" height="${f1(c)}" fill="var(--amt)" fill-opacity=".08" stroke="var(--line)"/>`;
      if (k < .55) s += `<path d="M${f1(x + c * .3)} ${f1(y + c * .5)}a${f1(c * .2)} ${f1(c * .2)} 0 1 1 ${f1(c * .2)} ${f1(c * .2)}" fill="none" stroke="var(--amt)" stroke-width="1.6"/>`;
    }
    if (k > .4) { const t = clamp((k - .4) * 2.5), L = 4 * size * t; let d = `M${f1(x0)} ${f1(y0 + size)}`, left = L; const pts = [[x0 + size, y0 + size], [x0 + size, y0], [x0, y0], [x0, y0 + size]]; let cx = x0, cy = y0 + size; for (const [px, py] of pts) { const sl = Math.hypot(px - cx, py - cy); if (left <= 0) break; const f = Math.min(1, left / sl); d += `L${f1(cx + (px - cx) * f)} ${f1(cy + (py - cy) * f)}`; left -= sl; cx = px; cy = py; } s += `<path d="${d}" fill="none" stroke="var(--rate)" stroke-width="3"/>`; }
    const tx = n ? 12 : W * .6, ty = n ? H * .82 : H * .22, rh = n ? 18 : 26;
    [['every little square spins', 'var(--amt)', 0], ['inside edges cancel: each is', 'var(--ink)', .4], ['pushed one way, then back', 'var(--ink)', .4], ['only the outer edge is left', 'var(--rate)', .7], ['spin inside = flow round edge', 'var(--fam)', .85]].forEach(([t, c, at], i) => { if (k >= at && (!n || i === 0 || i >= 3)) s += txt(tx, ty + (n ? [0, 0, 0, 1, 2][i] : i) * rh, t, {size: n ? 11 : 15, fill: c}); });
    read = cell('Inside', 'add up spin') + cell('Inner edges', 'cancel') + cell('Edge', 'flow along it', true) + cell('They match', 'Green\'s theorem');
    label = 'A region cut into small squares, each with its own spin; shared inner edges cancel, so the total spin inside equals the flow around the outer edge.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), B = box(W, H, n, .12, Math.min(n ? W - 60 : W * .44, H * .6)), F = (x, y) => [(x + 1) * .7, 0];
    s += field(B, F, {m: 7, sc: .5}) + `<rect x="${f1(B.X(-.5))}" y="${f1(B.Y(.5))}" width="${f1(B.s / 2)}" height="${f1(B.s / 2)}" fill="var(--amt)" fill-opacity=".1" stroke="var(--amt)" stroke-width="2"/>`;
    const tx = n ? 12 : W * .6, ty = n ? H * .8 : H * .22, rh = n ? 18 : 28;
    [['wind (2x, 0) through a 1 × 1 box', 'var(--quiet)', 0], ['in on the left side (x = 0): 0', 'var(--rate)', .3], ['out on the right side (x = 1): 2', 'var(--amt)', .5], ['net outflow 2: divergence 2', 'var(--ink)', .75]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 15, fill: c}); });
    read = cell('Wind', '(2x, 0)') + cell('In', '0') + cell('Out', '2') + cell('Divergence', k > .75 ? '2' : '…', true);
    label = 'Wind (2x, 0) through a unit box: nothing enters on the left, 2 units leave on the right, so the net outflow, the divergence, is 2.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .14;
    const rows = [['1828', 'George Green, a largely self-taught miller, prints an essay linking what happens inside a region to its boundary; almost nobody reads it', 'var(--ink)'], ['1845', 'William Thomson finds a copy; from 1850 it is reprinted', 'var(--ink)'], ['1850', 'Thomson writes the spin-and-edge theorem in a letter to George Stokes', 'var(--ink)'], ['1854', 'Stokes sets it as question 8 of Cambridge\'s Smith\'s Prize exam; it has carried his name ever since', 'var(--amt)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .2) return; const parts = wrapF(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 70), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 10 : 16); });
    read = cell('Green', '1828 essay') + cell('Found by', 'Thomson') + cell('Letter', '1850') + cell('Named for', 'Stokes', true);
    label = 'A timeline: Green\'s 1828 essay, its rediscovery by William Thomson, Thomson\'s 1850 letter to Stokes, and the 1854 Smith\'s Prize question that gave the theorem Stokes\'s name.';
  } else if (step === 'break') {
    const k = clamp(p / .8), B = box(W, H, n, .1, Math.min(n ? W - 40 : W * .5, H * (n ? .6 : .78))), F = (x, y) => { const r2 = x * x + y * y + .02; return [-y / r2 * .25, x / r2 * .25]; };
    s += field(B, F, {m: 11, sc: .5, skip: (x, y) => x * x + y * y < .02}) + paddle(B, .55, 0, 0, B.s * .07) + paddle(B, 0, 0, k * 6, B.s * .05);
    const tx = n ? 12 : W * .64, ty = n ? H * .76 : H * .2, rh = n ? 18 : 26;
    [['a whirlpool: faster near the middle', 'var(--ink)', 0], ['a wheel at the centre spins', 'var(--amt)', .3], ['a wheel out here does not:', 'var(--rate)', .6], ['inner side fast, outer side slow,', 'var(--quiet)', .6], ['and the turns cancel', 'var(--quiet)', .6]].forEach(([t, c, at], i) => { if (k >= at && (!n || i < 3)) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 14, fill: c}); });
    read = cell('Arrows', 'go round') + cell('Wheel at centre', 'spins') + cell('Wheel away', 'doesn\'t', true) + cell('Curl there', '0');
    label = 'A whirlpool whose wind is fastest near the middle: the arrows go round, but a paddle wheel away from the centre does not turn; all the spin is at the centre.';
  } else if (step === 'names') {
    const B = box(W, H, n, .12, Math.min(n ? W - 60 : W * .4, H * .56));
    s += field(B, (x, y) => [x * .6 - y * .6, y * .6 + x * .6], {m: 7, sc: .5});
    const tx = n ? 12 : W * .56, ty = n ? H * .78 : H * .2, rh = n ? 17 : 28;
    [['div F = ∇·F: spreading out', 'var(--amt)'], ['curl F = ∇×F: spin', 'var(--rate)'], ['flux: flow across an edge', 'var(--ink)'], ['circulation: flow along it', 'var(--ink)'], ['Green, Stokes, divergence theorems', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 11 : 15, fill: c}));
    read = cell('An arrow per spot', 'vector field') + cell('Spreading out', 'divergence', true) + cell('Spin', 'curl') + cell('Inside = edge', 'Green / Stokes');
    label = 'A spiral wind field beside the names: divergence for spreading out, curl for spin, flux and circulation, and the Green, Stokes and divergence theorems.';
  }
  return {svg: s, read, label};
};
function wrapF(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '506', title: 'Flow and swirl', real: 'Vector calculus',
  intro: 'Wind is an arrow at every spot. Two questions tell you most of what it is doing: does the air spread out from here, and does it spin here? Answer them in tiny boxes, add the boxes up, and what happens inside a region turns out to match what happens around its edge.',
  remember: ['504', 'What does the gradient arrow on a hillside point toward?', [['The summit', 0], ['Steepest uphill', 1], ['Along the contour', 0]], 'Steepest uphill. The gradient is a field of arrows; today the arrows are wind.'],
  cards: [
    ['wind', 'hook', 1.6, 'The scene', 'Wind over the field', '<p>On a hot afternoon the station maps the wind with little arrows. Near a warm vent the air spreads out, and smoke drifts away from it in every direction.</p><p>By a patch of hot ground a dust devil spins. Two different things the wind can do: spread and swirl.</p>'],
    ['wind', 'div', 1.3, 'Spreading out', 'Divergence', '<p>Draw a small box anywhere in the wind. If more air leaves through its sides than comes in, air is spreading out from there.</p><p>The outflow per unit of area is the <b>divergence</b>. For wind blowing straight out from the centre, (x, y), it is 2 everywhere: a ring of smoke keeps growing.</p>'],
    ['wind', 'curl', 1.3, 'Spinning', 'Curl', '<p>Now drop a tiny paddle wheel into the wind. If the air pushes one side harder than the other, the wheel turns.</p><p>How fast it turns is the <b>curl</b>. For wind circling the centre, (−y, x), the wheel turns counterclockwise wherever you put it: curl 2.</p>'],
    ['wind', 'guess', 1, 'Your guess first', 'Straight arrows', '<p>Here every arrow points east. But the wind gets stronger toward the north.</p><p>Put a paddle wheel in the middle. What does it do?</p>', {id: 'wheel', correct: 'cw', opts: [['no', 'It doesn\'t turn'], ['cw', 'It turns clockwise'], ['ccw', 'It turns counterclockwise']], ok: 'Yes. The north paddles are pushed harder, so it turns clockwise.', no: 'Not quite. It turns clockwise: the north paddles are pushed harder than the south ones.'}],
    ['wind', 'reveal', 1.4, 'Unequal pushes', 'Straight arrows can swirl', '<p>The paddles on the north side catch stronger wind than those on the south, so the wheel turns clockwise. The curl is −0.6, even though no arrow curves.</p><p>In one study, only about half of physics students could read divergence and curl correctly from a field picture. Judging by the shape of the arrows instead of how they change is the usual slip.</p>'],
    ['edge', 'green', 1.4, 'Inside and edge', 'Spin inside, flow round the edge', '<p>Cut a region into small squares, each with its own spin. Where two squares share an edge, the wind along it counts once for each, in opposite directions, and cancels.</p><p>Only the outer edge is left. So the total spin inside equals the flow around the boundary: <b>Green\'s theorem</b>. Spreading works the same way: total divergence inside equals the flow out across the edge.</p>'],
    ['edge', 'try', 1.3, 'Try it', 'Wind through a box', '<p>Before you scroll: wind (2x, 0) blows east, faster further east. How much more air leaves a 1 × 1 box (from x = 0 to 1) than enters it?</p><p>On the left side the wind is 0; on the right it is 2. Net outflow 2 through a box of area 1: divergence 2.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'An essay nobody read', '<p>In 1828 George Green, a largely self-taught miller, printed an essay linking what happens inside a region to what happens on its edge. Almost nobody read it until William Thomson found a copy and had it reprinted.</p><p>In 1850 Thomson wrote the spin-and-edge theorem in a letter to George Stokes; Stokes set it as an exam question in 1854, and it took his name.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'A whirlpool without spin', '<p>In a whirlpool the water goes round, faster near the middle. Surely a paddle wheel anywhere would spin? Not quite: away from the centre, the fast inner side and slow outer side cancel, and the wheel only drifts round.</p><p>All of the spin sits at the very centre. Curved arrows don\'t mean curl, just as straight ones didn\'t mean none.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Divergence and curl', '<p>An arrow at every point is a <b>vector field</b>. Spreading out is the <b>divergence</b>, ∇·F; spin is the <b>curl</b>, ∇×F. Flow across an edge is <b>flux</b>; flow along it is <b>circulation</b>. <b>Green\'s theorem</b> (flat regions), <b>Stokes\'s theorem</b> (curved surfaces) and the <b>divergence theorem</b> (solids) all say: what adds up inside equals what crosses or runs along the boundary.</p>']
  ],
  sheets: [['wind', '506A'], ['edge', '506B'], ['hist', '506C']],
  prac: [
    ['Find the divergence of F = (3x, −y).', ['Divergence adds how fast each part changes in its own direction: ∂(3x)/∂x + ∂(−y)/∂y.', '= 3 + (−1).', '= <b>2</b>: air spreads out.']],
    ['Find the curl of F = (−2y, 2x).', '<b>4.</b> Curl = ∂(2x)/∂x − ∂(−2y)/∂y = 2 − (−2).'],
    ['Wind F = (−y, x). What is the circulation around the edge of the 1 × 1 square from (0, 0) to (1, 1)?', '<b>2.</b> By Green\'s theorem it equals the curl, 2, times the area, 1.']
  ],
  names: [['An arrow at every point', 'A vector field.'], ['Spreading out', 'Divergence, ∇·F.'], ['Spin', 'Curl, ∇×F.'], ['Flow across an edge', 'Flux.'], ['Flow along an edge', 'Circulation.'], ['Spin inside = circulation round the edge', 'Green\'s / Stokes\'s theorem.'], ['Spreading inside = flux out', 'The divergence theorem.']],
  sources: [
    ['Bollen et al. (2015): students\' difficulties with vector calculus in electrodynamics', 'https://web3.arxiv.org/abs/1507.00849'],
    ['Bollen et al. (2016): qualitative investigation into students\' use of divergence and curl', 'https://www.st-andrews.ac.uk/~crb6/research/papers/Bollen_PRPER2016_QISUDC.pdf'],
    ['MacTutor: William Thomson (Lord Kelvin), Green\'s essay and the 1850 letter', 'https://mathshistory.st-andrews.ac.uk/Biographies/Thomson/'],
    ['Lynch: Stokes\'s fundamental contributions (the 1854 Smith\'s Prize question)', 'https://maths.ucd.ie/~plynch/Publications/Preprint-Chapter6.pdf'],
    ['Green\'s theorem', 'https://en.wikipedia.org/wiki/Green%27s_theorem']
  ],
  outro: 'Next door: 812 Moving charge makes magnets uses curl to describe magnetism, 808 Pushing on water and air puts it to work in fluids, and 510 Spreading and rippling builds rate rules out of divergence.'
};
buildPage(PAGE);
