/* ---------- 505 Piling up over an area: scenes ---------- */
const S = {};
/* a storm over the catchment: rain depth in mm at map point (x, y); map units are 200 m squares, 10 east by 7 north */
const rain = (x, y) => 10 + 30 * Math.exp(-((x - 3.5) ** 2 + (y - 3.6) ** 2) / 3);
const SQ = 40000;                                                          /* m² in one 200 m square */
const riem = (nx, ny, f = rain, inside = () => true) => { const dx = 10 / nx, dy = 7 / ny; let s = 0; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = (i + .5) * dx, y = (j + .5) * dy; if (inside(x, y)) s += f(x, y) * dx * dy; } return s; };   /* mm × map-units² */
const vol = mmU2 => mmU2 * .001 * SQ;                                      /* → m³ */
const EXACT = riem(400, 280);
const ell = (x, y) => (x - 4.5) ** 2 / 16 + (y - 3.5) ** 2 / 6.76 <= 1;   /* a rounded catchment for the break card */
const comma = v => Math.round(v).toLocaleString('en-US');
function frame(W, H, n, top = .1, bot = .9) {
  const mw = n ? W - 24 : W * .62, mh = Math.min(mw * .7, H * (bot - top)), w = mh / .7, x0 = n ? (W - w) / 2 : W * .06, y0 = H * top;
  return {x0, y0, w, h: mh, X: x => x0 + x / 10 * w, Y: y => y0 + mh - y / 7 * mh};
}
/* shaded rain map: nx × ny cells coloured by depth */
function rainMap(F, nx, ny, o = {}) {
  let g = ''; const dx = 10 / nx, dy = 7 / ny;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const x = (i + .5) * dx, y = (j + .5) * dy, inn = o.inside ? o.inside(x, y) : true;
    g += `<rect x="${f1(F.X(i * dx))}" y="${f1(F.Y((j + 1) * dy))}" width="${f1(F.w / nx)}" height="${f1(F.h / ny)}" fill="${WX.heat(1 - (rain(x, y) - 10) / 30)}" fill-opacity="${inn ? (o.op || .55) : .06}" stroke="var(--ink)" stroke-width="${o.grid ? .5 : 0}" stroke-opacity=".5"/>`;
  }
  return g + `<rect x="${f1(F.x0)}" y="${f1(F.y0)}" width="${f1(F.w)}" height="${f1(F.h)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
}

S.storm = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'hook') {
    const F = frame(W, H, n, .1, n ? .66 : .9), k = clamp(p / .8);
    s += rainMap(F, 40, 28, {op: .55 * k}) + WX.north(F.x0 + F.w - 18, F.y0 + 26, 14);
    for (let i = 0; i < 40 * k; i++) { const x = F.x0 + ((i * 53) % 97) / 97 * F.w, y = F.y0 + ((i * 31 + p * 400) % 100) / 100 * F.h; s += seg(x, y, x - 3, y + 9, 'var(--rate)', 1.2, '', .6); }
    s += WX.hut(F.X(8.8), F.Y(.6) + 10, n ? 24 : 30) + txt(F.X(3.5), F.Y(3.6), '40 mm', {anchor: 'middle', size: sz, fill: 'var(--ink)'}) + txt(F.X(9), F.Y(6.4), '10 mm', {anchor: 'middle', size: sz, fill: 'var(--ink)'});
    const tx = n ? 12 : W * .72, ty = n ? H * .74 : H * .2, rh = n ? 18 : 26;
    [['a storm over the catchment:', 'var(--ink)'], ['2 km by 1.4 km', 'var(--quiet)'], ['40 mm over the hill,', 'var(--amt)'], ['10 mm at the edges', 'var(--rate)'], ['how much water fell?', 'var(--ink)']].forEach(([t, c], i) => { if (!n || i % 2 === 0 || i === 4) s += txt(tx, ty + (n ? [0, 0, 1, 1, 2][i] : i) * rh, n && i === 2 ? '40 mm on the hill, 10 at the edges' : t, {size: n ? 12 : 15, fill: c}); });
    read = cell('Catchment', '2.8 km²') + cell('Wettest', '40 mm') + cell('Driest', '10 mm') + cell('Total water', '?', true);
    label = 'A rain map of the catchment: about 40 millimetres fell over the hill and 10 at the edges; the total volume of water is the question.';
  } else if (step === 'squares') {
    const F = frame(W, H, n, .1, n ? .66 : .9), k = clamp(p / .8), level = Math.min(2, Math.floor(k * 2.99)), grids = [[5, 4], [10, 7], [20, 14]], [nx, ny] = grids[level];
    s += rainMap(F, nx, ny, {grid: true, op: .6});
    if (level === 0) { const dx = 10 / nx, dy = 7 / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) s += txt(F.X((i + .5) * dx), F.Y((j + .5) * dy) + 4, String(Math.round(rain((i + .5) * dx, (j + .5) * dy))), {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--ink)'}); }
    const tx = n ? 12 : W * .72, ty = n ? H * .72 : H * .2, rh = n ? 18 : 26;
    s += txt(tx, ty, 'each square: depth × area', {size: n ? 12 : 15, fill: 'var(--ink)'});
    grids.forEach(([a, b], i) => { if (i <= level) s += txt(tx, ty + (i + 1) * rh, `${a} × ${b} squares: ${comma(vol(riem(a, b)))} m³`, {size: n ? 12 : 15, fill: i === level ? 'var(--amt)' : 'var(--quiet)'}); });
    read = cell('Squares', `${nx} × ${ny}`) + cell('Each', `${fmt(2000 / nx, 0)} m × ${fmt(1400 / ny, 0)} m`) + cell('Total', comma(vol(riem(nx, ny))) + ' m³', true) + cell('Settles at', comma(vol(EXACT)) + ' m³');
    label = `The catchment cut into ${nx} by ${ny} squares; adding depth times area for every square gives ${comma(vol(riem(nx, ny)))} cubic metres, settling near ${comma(vol(EXACT))} as the squares shrink.`;
  } else if (step === 'guess' || step === 'reveal') {
    const F = frame(W, H, n, .1, n ? .62 : .86), rev = step === 'reveal', k = rev ? clamp(p / .75) : 0;
    s += `<rect x="${f1(F.x0)}" y="${f1(F.y0)}" width="${f1(F.w / 2)}" height="${f1(F.h / 2)}" fill="var(--rate)" fill-opacity=".35"/><rect x="${f1(F.x0)}" y="${f1(F.y0)}" width="${f1(F.w)}" height="${f1(F.h)}" fill="var(--amt)" fill-opacity=".08" stroke="var(--ink)" stroke-width="1.6"/>`;
    s += txt(F.x0 + F.w / 4, F.y0 + F.h / 2 - 6, 'hill: ¼', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--ink)'}) + txt(F.x0 + F.w * .72, F.y0 + F.h * .88, 'flat valley: ¾', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--ink)'});
    [[1.2, 6.2], [3.4, 6.2], [1.2, 4.8], [3.4, 4.8]].forEach(([x, y]) => s += dot(F.X(x), F.Y(y), 'var(--rate)', 6) + txt(F.X(x) + 8, F.Y(y) + 4, '40', {size: n ? 10 : 12, fill: 'var(--rate)'}));
    s += dot(F.X(7), F.Y(2.6), 'var(--amt)', 6) + txt(F.X(7) + 8, F.Y(2.6) + 4, '10', {size: n ? 10 : 12, fill: 'var(--amt)'});
    const tx = n ? 12 : W * .72, ty = n ? H * .7 : H * .2, rh = n ? 18 : 26;
    if (!rev) {
      s += txt(tx, ty, '5 rain gauges, in mm', {size: n ? 12 : 15, fill: 'var(--quiet)'}) + txt(tx, ty + rh, 'average depth over', {size: n ? 12 : 15, fill: 'var(--ink)'}) + txt(tx, ty + 2 * rh, 'the whole catchment?', {size: n ? 12 : 15, fill: 'var(--ink)'});
      read = cell('Hill gauges', '4 × 40 mm') + cell('Valley gauge', '1 × 10 mm') + cell('Hill area', '¼') + cell('Average', '?', true);
      label = 'Four rain gauges on the hill, a quarter of the catchment, read 40 millimetres; one gauge in the valley, three quarters of it, reads 10; the average depth is the question.';
    } else {
      if (k > .2) s += seg(F.x0 + F.w / 2, F.y0, F.x0 + F.w / 2, F.y0 + F.h / 2, 'var(--ink)', 2) + seg(F.x0, F.y0 + F.h / 2, F.x0 + F.w / 2, F.y0 + F.h / 2, 'var(--ink)', 2);
      [['gauge average: 34 mm', 'var(--no)', .2], ['weigh by area:', 'var(--ink)', .45], ['¼×40 + ¾×10 = 17.5 mm', 'var(--amt)', .6]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 14, fill: c}); });
      const gv = G['505-avg'];
      if (k > .95 && gv && gv !== '17.5') s += txt(tx, ty + 3.4 * rh, gv === '34' ? 'One wet corner, counted 4 times.' : 'The wet part is only ¼ of the land.', {size: n ? 10 : 12, fill: 'var(--no)'});
      read = cell('Gauge average', '34 mm') + cell('Area-weighted', k > .6 ? '17.5 mm' : '…', true) + cell('Water, 2.8 km²', k > .6 ? comma(2.8e6 * .0175) + ' m³' : '…') + cell('Rule', 'weigh by area');
      label = 'Averaging the five gauges gives 34 millimetres, but weighting by area, a quarter at 40 and three quarters at 10, gives 17.5.';
    }
  }
  return {svg: s, read, label};
};

S.slice = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'strips') {
    const k = clamp(p / .8), F = frame(W, H, n, .1, n ? .5 : .56), nx = 10, ns = Math.round(nx * clamp(k * 1.3));
    s += rainMap(F, 40, 28, {op: .35});
    const strip = i => { let t = 0; for (let j = 0; j < 140; j++) t += rain(i + .5, (j + .5) * .05) * .05; return t; };   /* one north-south strip, mm × units */
    for (let i = 0; i < ns; i++) s += `<rect x="${f1(F.X(i))}" y="${f1(F.y0)}" width="${f1(F.w / nx)}" height="${f1(F.h)}" fill="none" stroke="var(--amt)" stroke-width="1.4"/>`;
    const by = H * (n ? .94 : .95), bh = H * (n ? .3 : .3), mx = strip(3);
    for (let i = 0; i < ns; i++) { const v = strip(i), h = v / mx * bh; s += `<rect x="${f1(F.X(i) + 2)}" y="${f1(by - h)}" width="${f1(F.w / nx - 4)}" height="${f1(h)}" fill="var(--amt)" fill-opacity=".45"/>`; }
    s += seg(F.x0, by, F.x0 + F.w, by, 'var(--ink)', 1.2) + txt(F.x0, by - bh - 6, 'water in each north–south strip', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    let tot = 0; for (let i = 0; i < ns; i++) tot += strip(i);
    if (!n) [['add up each strip first,', 'var(--ink)'], ['then add the strips:', 'var(--ink)'], [`${comma(vol(tot))} m³`, 'var(--amt)'], ['east–west strips first', 'var(--quiet)'], ['give the same total', 'var(--quiet)']].forEach(([t, c], i) => s += txt(W * .72, H * .2 + i * 24, t, {size: 14, fill: c}));
    read = cell('Strips added', `${ns} of 10`) + cell('Running total', comma(vol(tot)) + ' m³', true) + cell('Other order', 'same total') + cell('Each strip', 'a 405 integral');
    label = `The catchment sliced into north-south strips; the water in each strip is added up first, then the strips: ${ns} of 10 so far, ${comma(vol(tot))} cubic metres.`;
  } else if (step === 'units') {
    const k = clamp(p / .8), tx = n ? 12 : W * .08, ty = H * .18, rh = n ? 26 : 36;
    [['1 mm of rain on 1 m² = 1 litre', 'var(--rate)', 0], ['1 mm on 1 km² = 1,000 m³', 'var(--rate)', .2], [`average ${fmt(EXACT / 70, 1)} mm × 2.8 km²`, 'var(--ink)', .45], [`≈ ${comma(vol(EXACT))} m³ ≈ ${fmt(vol(EXACT) / 2500, 0)} Olympic pools`, 'var(--amt)', .7]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 13 : 18, fill: c}); });
    if (k > .3) { const bx = W * (n ? .5 : .7), by = H * .78, c = n ? 50 : 70; s += `<path d="M${f1(bx)} ${f1(by)}l${c} 0l${c * .4} ${-c * .3}l${-c} 0Z" fill="var(--rate)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.2"/>` + txt(bx + c * .7, by + 18, '1 m × 1 m × 1 mm = 1 L', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--rate)'}); }
    read = cell('1 mm on 1 m²', '1 litre') + cell('1 mm on 1 km²', '1,000 m³') + cell('Average depth', fmt(EXACT / 70, 1) + ' mm') + cell('Total', comma(vol(EXACT)) + ' m³', true);
    label = `Depth times area gives volume: 1 millimetre on a square metre is a litre, so an average of ${fmt(EXACT / 70, 1)} millimetres over 2.8 square kilometres is about ${comma(vol(EXACT))} cubic metres.`;
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), w = Math.min(W * (n ? .6 : .4), H * .6), h = w * 80 / 120, x0 = W * (n ? .2 : .1), y0 = H * .2;
    s += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(w)}" height="${f1(h)}" fill="var(--grn)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.6"/>` + WX.north(x0 + w - 14, y0 + 22, 10);
    for (let i = 0; i < 24; i++) { const x = x0 + ((i * 37) % 100) / 100 * w, y = y0 + ((i * 23 + p * 300) % 100) / 100 * h; s += seg(x, y, x - 2, y + 7, 'var(--rate)', 1, '', .6); }
    s += txt(x0 + w / 2, y0 + h + 20, '120 m × 80 m, 25 mm of rain', {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--ink)'});
    const tx = n ? 12 : W * .56, ty = n ? H * .78 : H * .3, rh = n ? 19 : 28;
    if (k > .3) s += txt(tx, ty, 'area: 120 × 80 = 9,600 m²', {size: n ? 12 : 16, fill: 'var(--rate)'});
    if (k > .6) s += txt(tx, ty + rh, '0.025 m × 9,600 m² = 240 m³', {size: n ? 12 : 16, fill: 'var(--amt)'}) + txt(tx, ty + 2 * rh, '= 240,000 litres', {size: n ? 12 : 16, fill: 'var(--amt)'});
    read = cell('Field', '9,600 m²') + cell('Rain', '25 mm') + cell('Water', k > .6 ? '240 m³' : '…', true) + cell('In litres', k > .6 ? '240,000' : '…');
    label = 'A 120 by 80 metre school field under 25 millimetres of even rain collects 240 cubic metres of water, 240,000 litres.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WX.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .14;
    const rows = [['1635', 'Bonaventura Cavalieri: two solids with equal slices at every height have equal volume', 'var(--ink)'], ['1907', 'Guido Fubini proves, in general, when adding up in strips one way or the other gives the same total (Euler knew the simple case)', 'var(--amt)'], ['1911', 'Alfred Thiessen draws a polygon round each rain gauge and weighs every reading by its polygon\'s area', 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .25) return; const parts = wrapP(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 70), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 12 : 18); });
    read = cell('Slices', 'Cavalieri 1635') + cell('Either order', 'Fubini 1907', true) + cell('Rain gauges', 'Thiessen 1911') + cell('Same idea', 'add over area');
    label = 'A timeline: Cavalieri\'s slices in 1635, Fubini\'s theorem on adding in either order in 1907, and Thiessen\'s rain-gauge polygons in 1911.';
  } else if (step === 'break') {
    const F = frame(W, H, n, .1, n ? .62 : .86), k = clamp(p / .8);
    s += rainMap(F, 40, 28, {inside: ell, op: .55});
    let d = ''; for (let i = 0; i <= 80; i++) { const t = i / 80 * 2 * Math.PI; d += (i ? 'L' : 'M') + f1(F.X(4.5 + 4 * Math.cos(t))) + ' ' + f1(F.Y(3.5 + 2.6 * Math.sin(t))); }
    s += `<path d="${d}Z" fill="none" stroke="var(--amt)" stroke-width="2"/>`;
    [1.5, 3, 4.5, 6, 7.5].forEach((x, i) => { if (k < i * .15) return; const hh = 2.6 * Math.sqrt(Math.max(0, 1 - (x - 4.5) ** 2 / 16)); s += seg(F.X(x), F.Y(3.5 - hh), F.X(x), F.Y(3.5 + hh), 'var(--rate)', 2.2); });
    const tx = n ? 12 : W * .72, ty = n ? H * .7 : H * .2, rh = n ? 18 : 26;
    [['a real catchment is not a box', 'var(--ink)', 0], ['each strip starts and stops', 'var(--rate)', .3], ['at a different place', 'var(--rate)', .3], [`inside the edge: ${comma(vol(riem(400, 280, rain, ell)))} m³`, 'var(--amt)', .8]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 14, fill: c}); });
    read = cell('Region', 'curved edge') + cell('Strip lengths', 'change', true) + cell('Water inside', comma(vol(riem(400, 280, rain, ell))) + ' m³') + cell('Hardest part', 'the limits');
    label = 'A rounded catchment edge: each north-south strip starts and stops at a different place, so the limits of the adding change from strip to strip.';
  } else if (step === 'names') {
    const F = frame(W, H, n, .1, n ? .56 : .86);
    s += rainMap(F, 10, 7, {grid: true, op: .5});
    const tx = n ? 12 : W * .72, ty = n ? H * .66 : H * .2, rh = n ? 18 : 28;
    [['∬ r(x, y) dA', 'var(--amt)'], ['= ∫ ( ∫ r dy ) dx', 'var(--rate)'], ['average = ∬ r dA ÷ area', 'var(--fam)'], ['region, limits', 'var(--ink)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 13 : 17, fill: c}));
    read = cell('Total over area', 'double integral', true) + cell('Strips, then strips', 'iterated') + cell('Either order', 'Fubini') + cell('Total ÷ area', 'average');
    label = 'The gridded rain map beside the double integral of r over the area, written as an iterated integral, and the average as total over area.';
  }
  return {svg: s, read, label};
};
function wrapP(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '505', title: 'Piling up over an area', real: 'Multiple integrals',
  intro: 'Rain never falls evenly. To find how much water a storm dropped, chop the land into small squares, multiply each square\'s rain depth by its area, and add them all up. Make the squares smaller and the answer settles on the exact total.',
  remember: ['405', 'Water flows into a tank at a changing rate. How do you find the total that went in?', [['Multiply the last rate by the time', 0], ['Add up rate × time over many short pieces', 1], ['Take the biggest rate', 0]], 'Add rate × time over thin slices, and let them shrink: the integral. Today the slices are squares of land.'],
  cards: [
    ['storm', 'hook', 1.6, 'The scene', 'How much rain fell?', '<p>A storm has passed over the weather station\'s catchment, 2 km by 1.4 km. Over the hill it dropped about 40 mm of rain; at the edges, about 10.</p><p>The reservoir keeper wants to know: how much water fell in total?</p>'],
    ['storm', 'squares', 1.4, 'Chop it into squares', 'Depth × area, added up', '<p>Cut the map into squares. In each one, the water is roughly its rain depth times its area. Add every square.</p><p>With 10 × 7 squares the total is 39,252 m³. Make the squares smaller and it settles near 39,236 m³: the same squeeze as 403, now in two directions.</p>'],
    ['storm', 'guess', 1, 'Your guess first', 'Averaging the gauges', '<p>Five rain gauges stand in the catchment. Four are up on the hill, which is a quarter of the land; they read 40 mm. One is down in the flat valley, the other three quarters; it reads 10 mm.</p><p>What is the average rain depth over the whole catchment?</p>', {id: 'avg', correct: '17.5', opts: [['34', '34 mm'], ['25', '25 mm'], ['17.5', '17.5 mm']], ok: 'Yes. Weigh each reading by its area: ¼ × 40 + ¾ × 10 = 17.5 mm.', no: 'Not quite. It\'s 17.5 mm: weigh each reading by its area, ¼ × 40 + ¾ × 10.'}],
    ['storm', 'reveal', 1.4, 'Weigh by area', 'Not by gauge', '<p>Averaging the five gauges gives 34 mm, but four of them sit in the same wet quarter, so that corner is counted four times.</p><p>Weigh each reading by how much land it stands for: ¼ × 40 + ¾ × 10 = 17.5 mm. An average over an area is a total over the area, divided by the area.</p>'],
    ['slice', 'strips', 1.4, 'Two steps instead of one', 'Strips, then strips', '<p>Adding thousands of squares at once is a lot. Instead, slice the map into north–south strips. Total each strip first: that is just a 405 integral along a line. Then add the strip totals.</p><p>Slice east–west first instead and the total comes out the same.</p>'],
    ['slice', 'units', 1.3, 'Getting the units right', 'Millimetres to litres', '<p>Depth × area is a volume. One millimetre of rain on one square metre is exactly one litre; one millimetre on a square kilometre is 1,000 m³.</p><p>The storm averaged 14.0 mm over 2.8 km², about 39,236 m³, roughly 16 Olympic pools. In one study, 73% of calculus students gave wrong units on at least one area or volume task.</p>'],
    ['slice', 'try', 1.3, 'Try it', 'Rain on the school field', '<p>Before you scroll: 25 mm of rain falls evenly on a school field 120 m by 80 m. How much water is that?</p><p>Area 9,600 m², depth 0.025 m: 240 m³, which is 240,000 litres.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'Slices and polygons', '<p>In 1635 Bonaventura Cavalieri argued that two solids with equal slices at every height hold equal volumes. Guido Fubini proved in 1907, in general, when strips one way or the other give the same total.</p><p>In 1911 the meteorologist Alfred Thiessen drew a polygon round each rain gauge and weighed each reading by its polygon\'s area: today\'s guess, done properly.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Edges that curve', '<p>Real catchments aren\'t rectangles. With a curved edge, each strip starts and stops at a different place, so the limits of the inner adding change from strip to strip.</p><p>Setting up those limits is where students most often go wrong, especially when the region has to be cut into pieces.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Double integrals', '<p>The total of r over a region R is the <b>double integral</b> ∬ r dA. Adding strips, then strips, is an <b>iterated integral</b>; <b>Fubini\'s theorem</b> says the order doesn\'t matter (for well-behaved r). The edges of each strip are the <b>limits</b> of integration. Total ÷ area is the <b>average value</b>. Add a third direction and you get <b>triple integrals</b>, for mass in a solid.</p>']
  ],
  sheets: [['storm', '505A'], ['slice', '505B'], ['hist', '505C']],
  prac: [
    ['A 3 m × 2 m rectangle carries a coating whose depth is 2 mm everywhere. What volume of coating is that?', ['Volume = depth × area.', 'Area = 6 m², depth = 0.002 m.', '0.002 × 6 = <b>0.012 m³ = 12 litres</b>.']],
    ['Work out the double integral of f(x, y) = x + y over the square 0 ≤ x ≤ 2, 0 ≤ y ≤ 2.', '<b>8.</b> Inner: ∫₀² (x + y) dy = 2x + 2. Outer: ∫₀² (2x + 2) dx = 4 + 4 = 8.'],
    ['A field is half covered by a 30 mm rain band and half by a 10 mm band. What is the average depth, and how much water falls on 4 km²?', '<b>20 mm; 80,000 m³.</b> ½ × 30 + ½ × 10 = 20 mm, and 20 mm on a km² is 20,000 m³.']
  ],
  names: [['Total over an area', 'A double integral, ∬ f dA.'], ['Strips, then strips', 'An iterated integral.'], ['Either order gives the same total', 'Fubini\'s theorem.'], ['Where each strip starts and stops', 'The limits of integration.'], ['Total ÷ area', 'The average value.'], ['Over a solid', 'A triple integral.']],
  sources: [
    ['Thiessen (1911), Precipitation averages for large areas (Monthly Weather Review)', 'https://en.wikipedia.org/wiki/Alfred_H._Thiessen'],
    ['Fubini\'s theorem: Euler, Lebesgue 1904, Fubini 1907, Tonelli 1909', 'https://en.wikipedia.org/wiki/Fubini%27s_theorem'],
    ['MacTutor: Cavalieri and the method of indivisibles (1635)', 'https://mathshistory.st-andrews.ac.uk/Biographies/Cavalieri/'],
    ['Dorko & Speer (2015): calculus students\' understanding of area and volume units', 'https://umaine.edu/risecenter/publication/calculus-students-understanding-of-area-and-volume-units'],
    ['Students\' conceptions of double integral bounds (APOS study)', 'https://research.utwente.nl/en/publications/students-conceptions-of-double-integral-bounds-an-apos-theory-per/']
  ],
  outro: 'Next door: 506 Flow and swirl adds up flow across a boundary, 704 Center and spread uses areas under curves for chances, and 412 Using it on real things sliced solids one way at a time.'
};
buildPage(PAGE);
