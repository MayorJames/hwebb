/* ---------- 304 How much space: scenes ---------- */
const S = {};
/* a measuring wheel pushed by its handle; a = how far it has turned */
function mWheel(x, y, r, a) { const sx = x + Math.cos(a) * r * .8, sy = y + Math.sin(a) * r * .8; return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>` + seg(x, y, sx, sy, 'var(--amt)', 1.6) + seg(x, y, x - r * 1.6, y - r * 3.2, 'var(--ink)', 1.8) + seg(x - r * 1.8, y - r * 3.2, x - r * 1.3, y - r * 3.2, 'var(--ink)', 2.4); }
/* a plot of w x h unit squares, top-left at (x, y), u px per metre; fill = how many squares are filled (row by row) */
function plot(x, y, w, h, u, fill = 0, o = {}) {
  let g = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w * u)}" height="${f1(h * u)}" fill="var(--grn)" fill-opacity=".06" stroke="${o.edge || 'var(--wood)'}" stroke-width="${o.ew || 3}"/>`;
  for (let i = 0; i < Math.min(fill, w * h); i++) { const c = i % w, r = Math.floor(i / w); g += `<rect x="${f1(x + c * u + 1.5)}" y="${f1(y + r * u + 1.5)}" width="${f1(u - 3)}" height="${f1(u - 3)}" rx="1.5" fill="var(--grn)" fill-opacity=".35" stroke="var(--grn)" stroke-width=".8"/>`; }
  if (o.grid) { for (let i = 1; i < w; i++) g += seg(x + i * u, y, x + i * u, y + h * u, 'var(--ink)', .5, '', .3); for (let j = 1; j < h; j++) g += seg(x, y + j * u, x + w * u, y + j * u, 'var(--ink)', .5, '', .3); }
  return g;
}

S.plot = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'hook') {
    const w = 10, h = 6, u = Math.min((W - 80) / w, (H * .58) / h), x = (W - w * u) / 2, y = H * .2, per = 2 * (w + h);
    const k1 = clamp(p / .4), k2 = clamp((p - .45) / .35), d = k1 * per;
    s += plot(x, y, w, h, u, Math.round(k2 * w * h), {edge: 'var(--quiet)', ew: 1.5});
    const along = t => { const L = t; if (L <= w) return [x + L * u, y + h * u, 0]; if (L <= w + h) return [x + w * u, y + h * u - (L - w) * u, -Math.PI / 2]; if (L <= 2 * w + h) return [x + w * u - (L - w - h) * u, y, Math.PI]; return [x, y + (L - 2 * w - h) * u, Math.PI / 2]; };
    let path = `M${f1(x)} ${f1(y + h * u)}`; for (let t = .25; t <= d + 1e-9; t += .25) { const [px, py] = along(t); path += `L${f1(px)} ${f1(py)}`; }
    s += `<path d="${path}" fill="none" stroke="var(--amt)" stroke-width="3.4"/>`;
    if (k1 < 1) { const [px, py] = along(d); s += mWheel(px, py, n ? 8 : 11, d * 2); }
    s += txt(W / 2, H * .1, k2 > 0 ? `inside: ${Math.round(k2 * w * h)} squares of 1 m²` : `around: ${fmt(d, 0)} m of fence`, {anchor: 'middle', size: n ? 14 : 18, fill: k2 > 0 ? 'var(--grn)' : 'var(--amt)'});
    read = cell('Around (fence)', fmt(Math.min(d, per), 0) + ' m', k2 === 0) + cell('Inside (grass)', Math.round(k2 * w * h) + ' m²', k2 > 0) + cell('Field', '10 m × 6 m') + cell('Two questions', 'two answers');
    label = `A 10 by 6 metre plot: the wheel has measured ${fmt(Math.min(d, per), 0)} metres around it, and ${Math.round(k2 * w * h)} one-metre squares cover it.`;
  } else if (step === 'units' || step === 'rect') {
    const w = 6, h = 4, u = Math.min((W - 120) / w, (H * .55) / h, 60), x = (W - w * u) / 2, y = H * .22, k = clamp(p / .7);
    if (step === 'units') {
      s += plot(x, y, w, h, u, Math.round(k * w * h), {grid: true});
      const ux = n ? x : x + w * u + 30, uy = n ? y + h * u + 24 : y; s += `<rect x="${f1(ux)}" y="${f1(uy)}" width="${f1(u)}" height="${f1(u)}" fill="var(--grn)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.4"/>` + txt(n ? ux + u + 8 : ux + u / 2, n ? uy + u / 2 + 5 : uy + u + 18, '1 m²', {anchor: n ? 'start' : 'middle', size: sz});
      read = cell('One square', '1 m by 1 m') + cell('Counted', Math.round(k * w * h), true) + cell('Area', 'count squares') + cell('Unit', 'm²');
      label = `Counting one-metre squares in a 6 by 4 plot: ${Math.round(k * w * h)} so far.`;
    } else {
      const rows = Math.min(h, Math.floor(k * h + 1e-6) + (p > .02 ? 1 : 0));
      s += plot(x, y, w, h, u, rows * w, {grid: true});
      for (let r = 0; r < rows; r++) s += txt(x + w * u + 12, y + (r + .5) * u + 5, (r + 1) * w, {size: sz, fill: 'var(--grn)'});
      s += FD.bracket(x, x + w * u, y - 14, '6 m') + `<g>${seg(x - 16, y, x - 16, y + h * u, 'var(--amt)', 1.4) + txt(x - 22, y + h * u / 2 + 5, '4 m', {anchor: 'end', size: sz, fill: 'var(--amt)'})}</g>`;
      if (rows >= h) s += txt(W / 2, y + h * u + (n ? 34 : 44), 'area = 6 × 4 = 24 m²', {anchor: 'middle', size: n ? 17 : 22, fill: 'var(--grn)'});
      read = cell('Rows', rows) + cell('Each row', '6 squares') + cell('Area', rows * w + ' m²', true) + cell('Rule', 'length × width');
      label = `A 6 by 4 metre plot filled a row at a time: ${rows * w} square metres.`;
    }
  } else if (step === 'guess' || step === 'fence') {
    const rev = step === 'fence', P = 20, wv = rev ? lerp(18, 10, ease((p - .05) / .55)) : null, u = Math.min((W - 60) / 20, H * .03);
    if (!rev) {
      const uu = Math.min((W - 60) / 30, (H * .45) / 10);
      s += plot(n ? 14 : 30, H * .3, 10, 10, uu, 0, {grid: true});
      const x2 = (n ? 14 : 30) + 10 * uu + (n ? 16 : 30);
      s += plot(x2, H * .3, 18, 2, uu, 0, {grid: true});
      s += txt((n ? 14 : 30) + 5 * uu, H * .3 - 10, 'A: 10 m × 10 m', {anchor: 'middle', size: sz}) + txt(x2 + 9 * uu, H * .3 - 10, 'B: 18 m × 2 m', {anchor: 'middle', size: sz});
      s += txt(W / 2, H * .14, 'Both use 40 m of fence', {anchor: 'middle', size: n ? 15 : 19, fill: 'var(--amt)'});
      read = cell('Fence A', '40 m') + cell('Fence B', '40 m') + cell('More grass?', '?', true) + cell('Count', 'the squares');
      label = 'Two plots with 40 metres of fence each: a 10 by 10 square and an 18 by 2 strip.';
    } else {
      const hv = P - wv, area = wv * hv, uu = Math.min((W * .5) / 18, (H * .5) / 10), x = n ? 14 : 30, y = H * .22;
      s += plot(x, y, wv, hv, uu, 0) + txt(x + wv * uu / 2, y + hv * uu / 2 + 6, `${fmt(area, 0)} m²`, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--grn)'});
      s += txt(x, y - 10, `${fmt(wv, 1)} m × ${fmt(hv, 1)} m`, {size: sz, fill: 'var(--ink)'});
      const gx0 = W * (n ? .56 : .6), gx1 = W - (n ? 14 : 30), gy = H * .78, gt = H * .2, GX = v => gx0 + (gx1 - gx0) * v / 20, GY = v => gy - (gy - gt) * v / 100;
      s += seg(gx0, gy, gx1, gy, 'var(--ink)', 1.4) + seg(gx0, gy, gx0, gt, 'var(--ink)', 1.4) + txt(gx0, gt - 8, 'area', {size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt(gx1, gy + 16, 'width', {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'});
      s += `<path d="M${Array.from({length: 41}, (_, i) => f1(GX(i / 2)) + ' ' + f1(GY((i / 2) * (20 - i / 2)))).join('L')}" fill="none" stroke="var(--grn)" stroke-width="2"/>` + dot(GX(wv), GY(area), 'var(--amt)', 5);
      const gv = G['304-fence']; if (gv === 'same' && p > .6) s += txt(W / 2, H * .94, 'Same fence, not same grass: 36 m² against 100 m².', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'});
      read = cell('Fence', '40 m') + cell('Shape', `${fmt(wv, 1)} × ${fmt(hv, 1)}`) + cell('Grass', fmt(area, 0) + ' m²', true) + cell('Most at', 'the square');
      label = `The same 40 metres of fence around a ${fmt(wv, 1)} by ${fmt(hv, 1)} plot encloses ${fmt(area, 0)} square metres.`;
    }
  } else if (step === 'triangle') {
    const b = 8, h = 5, u = Math.min((W - 80) / b, (H * .55) / h), x = (W - b * u) / 2, y = H * .25, k = ease((p - .1) / .5), apex = 3;
    s += plot(x, y, b, h, u, 0, {edge: 'var(--quiet)', ew: 1, grid: true});
    const A = [x, y + h * u], B = [x + b * u, y + h * u], C = [x + apex * u, y];
    s += `<path d="M${A.map(f1).join(' ')}L${B.map(f1).join(' ')}L${C.map(f1).join(' ')}Z" fill="var(--grn)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.8"/>`;
    s += `<path d="M${f1(x)} ${f1(y)}L${C.map(f1).join(' ')}L${A.map(f1).join(' ')}Z" fill="url(#fdhatch)" stroke="var(--amt)" stroke-width="1" opacity="${(1 - k * .4).toFixed(2)}"/><path d="M${f1(x + b * u)} ${f1(y)}L${C.map(f1).join(' ')}L${B.map(f1).join(' ')}Z" fill="url(#fdhatch)" stroke="var(--amt)" stroke-width="1" opacity="${(1 - k * .4).toFixed(2)}"/>`;
    s += seg(C[0], C[1], C[0], A[1], 'var(--rate)', 1.6, '5 4') + txt(C[0] + 6, y + h * u / 2, 'height 5', {size: sz, fill: 'var(--rate)'}) + FD.bracket(x, x + b * u, y + h * u + 18, 'base 8', {below: true});
    if (k > .9) s += txt(W / 2, y - 14, 'the two hatched pieces make the other half: ½ × 8 × 5 = 20 m²', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)'});
    read = cell('Box', '8 × 5 = 40') + cell('Triangle', 'half the box') + cell('Area', '20 m²', true) + cell('Rule', '½ × base × height');
    label = 'A triangle with base 8 and height 5 inside an 8 by 5 rectangle; the two leftover pieces match it, so its area is 20.';
  } else if (step === 'odd') {
    const u = Math.min((W - 60) / 14, (H * .62) / 9), x = (W - 14 * u) / 2, y = H * .18, k = clamp(p / .7);
    const shape = Array.from({length: 61}, (_, i) => { const a = i / 60 * Math.PI * 2, r = 3.6 + .9 * Math.sin(3 * a) + .5 * Math.cos(5 * a); return [7 + r * Math.cos(a) * 1.5, 4.5 + r * Math.sin(a)]; });
    for (let i = 0; i <= 14; i++) s += seg(x + i * u, y, x + i * u, y + 9 * u, 'var(--ink)', .5, '', .3); for (let j = 0; j <= 9; j++) s += seg(x, y + j * u, x + 14 * u, y + j * u, 'var(--ink)', .5, '', .3);
    const inside = (px, py) => { let c = false; for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) { const [xi, yi] = shape[i], [xj, yj] = shape[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c; } return c; };
    let full = 0, part = 0;
    for (let i = 0; i < 14; i++) for (let j = 0; j < 9; j++) { const cs = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1], [i + .5, j + .5]].filter(([a, b2]) => inside(a, b2)).length; if (cs === 5) { full++; if (k > .3) s += `<rect x="${f1(x + i * u + 1)}" y="${f1(y + j * u + 1)}" width="${f1(u - 2)}" height="${f1(u - 2)}" fill="var(--grn)" fill-opacity=".35"/>`; } else if (cs > 0) { part++; if (k > .6) s += `<rect x="${f1(x + i * u + 1)}" y="${f1(y + j * u + 1)}" width="${f1(u - 2)}" height="${f1(u - 2)}" fill="url(#fdhatch)" opacity=".7"/>`; } }
    s += `<path d="M${shape.map(([a, b2]) => f1(x + a * u) + ' ' + f1(y + b2 * u)).join('L')}Z" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    let ar = 0; for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) ar += (shape[j][0] + shape[i][0]) * (shape[j][1] - shape[i][1]); ar = Math.abs(ar / 2);
    read = cell('Whole squares', k > .3 ? full : '…') + cell('Part squares', k > .6 ? part : '…') + cell('Between', k > .6 ? `${full} and ${full + part}` : '…', true) + cell('True area', k > .9 ? fmt(ar, 1) + ' m²' : '?');
    label = `An odd-shaped field over a grid: ${full} whole squares inside and ${part} squares cut by the edge, so its area is between ${full} and ${full + part}.`;
  }
  return {svg: s, read, label};
};

S.solid = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  const iso = (x0, y0, u) => (i, j, k) => [x0 + (i - j) * u * .87, y0 + (i + j) * u * .5 - k * u];
  const cube = (P, i, j, k, c = 'var(--grn)', o = .3) => { const p3 = (a, b, cc) => P(i + a, j + b, k + cc).map(f1).join(' '); return `<path d="M${p3(0, 0, 1)}L${p3(1, 0, 1)}L${p3(1, 1, 1)}L${p3(0, 1, 1)}Z" fill="${c}" fill-opacity="${o + .15}" stroke="var(--ink)" stroke-width=".9"/><path d="M${p3(1, 0, 1)}L${p3(1, 1, 1)}L${p3(1, 1, 0)}L${p3(1, 0, 0)}Z" fill="${c}" fill-opacity="${o}" stroke="var(--ink)" stroke-width=".9"/><path d="M${p3(0, 1, 1)}L${p3(1, 1, 1)}L${p3(1, 1, 0)}L${p3(0, 1, 0)}Z" fill="${c}" fill-opacity="${o - .1}" stroke="var(--ink)" stroke-width=".9"/>`; };
  if (step === 'cubes') {
    const a = 4, b = 3, c = 2, u = Math.min(W, H) * (n ? .1 : .1), P = iso(W * .45, H * .45, u), k = clamp(p / .7), layers = Math.min(c, Math.floor(k * c + 1e-6) + 1);
    const cells = []; for (let kk = 0; kk < layers; kk++) for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) cells.push([i, j, kk]);
    cells.sort((m, q) => (m[2] - q[2]) || ((m[0] + m[1]) - (q[0] + q[1]))).forEach(([i, j, kk]) => s += cube(P, i, j, kk, kk === layers - 1 ? 'var(--amt)' : 'var(--grn)'));
    s += txt(W / 2, H * .12, `${layers} layer${layers > 1 ? 's' : ''} of 4 × 3 = ${12 * layers} m³`, {anchor: 'middle', size: n ? 15 : 19, fill: 'var(--ink)'});
    read = cell('Floor', '4 × 3 = 12 m²') + cell('Layers', layers) + cell('Volume', 12 * layers + ' m³', true) + cell('Rule', 'floor × height');
    label = `A soil bin 4 by 3 metres, ${layers} metre${layers > 1 ? 's' : ''} deep: ${12 * layers} cubic metres.`;
  } else if (step === 'cavalieri') {
    const N = 14, cw = Math.min(W * .22, 120), ch = Math.min(H * .045, 16), base = H * .82, k = ease((p - .1) / .5);
    for (let i = 0; i < N; i++) { const y = base - (i + 1) * ch; s += `<ellipse cx="${f1(W * .28)}" cy="${f1(y + ch / 2)}" rx="${f1(cw / 2)}" ry="${f1(ch * .5)}" fill="var(--yel)" fill-opacity=".3" stroke="var(--yel)" stroke-width="1"/>`; const off = k * (Math.sin(i / N * Math.PI * 1.2) * cw * .6 + i * cw * .03); s += `<ellipse cx="${f1(W * .7 + off)}" cy="${f1(y + ch / 2)}" rx="${f1(cw / 2)}" ry="${f1(ch * .5)}" fill="var(--yel)" fill-opacity=".3" stroke="var(--yel)" stroke-width="1"/>`; }
    s += seg(8, base, W - 8, base, 'var(--ink)', 1.4) + txt(W * .28, H * .12, 'straight stack', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + txt(W * .7, H * .12, 'pushed stack', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    read = cell('Coins each', N) + cell('Every slice', 'same size') + cell('Volume', 'the same', true) + cell('Shape', k > .5 ? 'different' : 'same');
    label = 'Two stacks of 14 coins, one straight and one pushed into a curve: the same slices, so the same volume.';
  } else if (step === 'chain') {
    const k = clamp(p / .7), x0 = n ? 14 : 30, x1 = W - (n ? 14 : 30), y = H * .2, links = 20;
    for (let i = 0; i < links; i++) { const xa = x0 + (x1 - x0) * i / links, xb = x0 + (x1 - x0) * (i + 1) / links; s += `<ellipse cx="${f1((xa + xb) / 2)}" cy="${f1(y)}" rx="${f1((xb - xa) / 2 - 1)}" ry="4" fill="none" stroke="var(--ink)" stroke-width="1.3" opacity="${k > i / links ? 1 : .2}"/>`; }
    s += txt(W / 2, y + 26, 'one chain = 66 ft = 100 links (20 shown)', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    const ay = H * .42, aw = x1 - x0, ah = Math.min(aw / 10, H * .07), k2 = ease((p - .35) / .4);
    s += `<rect x="${f1(x0)}" y="${f1(ay)}" width="${f1(aw)}" height="${f1(ah)}" fill="var(--grn)" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.4"/>`;
    for (let i = 1; i < 10; i++) s += seg(x0 + aw * i / 10, ay, x0 + aw * i / 10, ay + ah, 'var(--ink)', .8, '3 3', k2);
    s += txt(W / 2, ay + ah + 22, '1 chain × 10 chains = 1 acre', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--grn)'});
    if (k2 > .5) { const sq = Math.sqrt(10) * ah, sx = W / 2 - sq / 2, sy = ay + ah + 44; s += `<rect x="${f1(sx)}" y="${f1(sy)}" width="${f1(sq)}" height="${f1(sq)}" fill="var(--grn)" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.4"/>` + txt(sx + sq + 10, sy + sq / 2 + 5, n ? 'also 1 acre' : 'also 1 acre: 10 square chains', {size: n ? 11 : 13, fill: 'var(--quiet)'}); }
    read = cell('Chain', '66 ft, 100 links') + cell('Acre', '10 square chains', true) + cell('In feet', (66 * 660).toLocaleString('en-US') + ' ft²') + cell('Since', '1620');
    label = 'Gunter\'s chain of 100 links, and an acre drawn as a 1 by 10 chain strip and as a square of the same area.';
  }
  return {svg: s, read, label};
};

S.units = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'try') {
    const u = Math.min((W - 60) / 12, (H * .62) / 8), x = (W - 12 * u) / 2, y = H * .2, k = clamp((p - .1) / .5);
    s += plot(x, y, 12, 8, u, 96, {grid: true});
    if (k > .3) { s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(u)}" height="${f1(u)}" fill="none" stroke="var(--amt)" stroke-width="2"/>` + seg(x + u / 2, y, x + u / 2, y + u, 'var(--amt)', 1.2) + seg(x, y + u / 2, x + u, y + u / 2, 'var(--amt)', 1.2); }
    s += txt(W / 2, y + 8 * u + (n ? 28 : 36), k > .6 ? '96 slabs of 1 m², or 96 × 4 = 384 slabs of 50 cm' : '12 m × 8 m garden', {anchor: 'middle', size: n ? 13 : 16, fill: k > .6 ? 'var(--amt)' : 'var(--ink)'});
    read = cell('1 m slabs', 96) + cell('Per m²', k > .3 ? '4 small slabs' : '?') + cell('50 cm slabs', k > .6 ? 384 : '?', true) + cell('Not', '192');
    label = 'A 12 by 8 metre garden takes 96 one-metre slabs; each square metre holds four 50 centimetre slabs, so 384.';
  } else if (step === 'circle') {
    const R = Math.min(W * .3, H * .36), cx = W / 2, cy = H * .5, lv = Math.min(3, Math.floor(clamp(p / .7) * 3 + 1e-6));
    const u = [R / 2, R / 4, R / 8, R / 16][lv];
    let cnt = 0; for (let i = -R; i < R; i += u) for (let j = -R; j < R; j += u) { if ((i + u) ** 2 + (j + u) ** 2 <= R * R && i * i + j * j <= R * R && (i + u) ** 2 + j * j <= R * R && i * i + (j + u) ** 2 <= R * R) { cnt++; s += `<rect x="${f1(cx + i)}" y="${f1(cy + j)}" width="${f1(u)}" height="${f1(u)}" fill="var(--grn)" fill-opacity=".35" stroke="var(--grn)" stroke-width=".4"/>`; } }
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    const frac = cnt * u * u / (Math.PI * R * R);
    read = cell('Square size', ['½', '¼', '⅛', '1/16'][lv] + ' radius') + cell('Squares inside', cnt) + cell('Covered', fmt(frac * 100, 0) + '%', true) + cell('Ever 100%?', 'never exactly');
    label = `Squares a ${['half', 'quarter', 'eighth', 'sixteenth'][lv]} of the radius fit inside a circle and cover ${fmt(frac * 100, 0)} percent of it.`;
  } else if (step === 'names') {
    const u = Math.min(W * .075, H * .085, 40), x = W * .08, y = H * .3;
    s += plot(x, y, 5, 3, u, 15, {grid: true}) + `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(5 * u)}" height="${f1(3 * u)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
    s += txt(x + 2.5 * u, y + 3 * u + 22, 'area: 15 m² inside', {anchor: 'middle', size: sz, fill: 'var(--grn)'}) + txt(x + 2.5 * u, y - 10, 'perimeter: 16 m around', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    const P = (i, j, k) => [W * .72 + (i - j) * u * .87, H * .42 + (i + j) * u * .5 - k * u];
    for (let k = 0; k < 2; k++) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const q = (a, b, c) => P(i + a, j + b, k + c).map(f1).join(' '); s += `<path d="M${q(0, 0, 1)}L${q(1, 0, 1)}L${q(1, 1, 1)}L${q(0, 1, 1)}Z" fill="var(--grn)" fill-opacity=".4" stroke="var(--ink)" stroke-width=".8"/><path d="M${q(1, 0, 1)}L${q(1, 1, 1)}L${q(1, 1, 0)}L${q(1, 0, 0)}Z" fill="var(--grn)" fill-opacity=".25" stroke="var(--ink)" stroke-width=".8"/><path d="M${q(0, 1, 1)}L${q(1, 1, 1)}L${q(1, 1, 0)}L${q(0, 1, 0)}Z" fill="var(--grn)" fill-opacity=".15" stroke="var(--ink)" stroke-width=".8"/>`; }
    s += txt(W * .72, H * .42 + 3.6 * u, 'volume: 12 m³', {anchor: 'middle', size: sz, fill: 'var(--grn)'});
    read = cell('Around', 'perimeter') + cell('Flat inside', 'area, m²', true) + cell('Solid inside', 'volume, m³') + cell('Same slices', 'Cavalieri');
    label = 'A 5 by 3 plot with area 15 square metres and perimeter 16 metres, beside a block of 12 cubic metres.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '304', title: 'How much space', real: 'Area and volume',
  intro: 'How far around a field and how much ground it holds are different questions with different answers. Area counts unit squares; volume counts unit cubes. Both grow out of the egg tray from 102.',
  remember: ['301', 'A fence corner that makes a perfect square corner measures…', [['45°', 0], ['90°', 1], ['180°', 0]], 'A right angle, 90°. Right angles make rectangles, and rectangles split neatly into squares.'],
  cards: [
    ['plot', 'hook', 1.6, 'The scene', 'Fence or seed?', '<p>A farmer needs fence for a 10 m by 6 m plot, and grass seed to cover it. A wheel rolled around the edge says 32 m of fence.</p><p>Seed is a different question: how much ground is inside? 60 squares, each 1 m on a side.</p>'],
    ['plot', 'units', 1.2, 'The unit square', 'Count the squares', '<p>Area is measured in squares: one <b>square metre</b> is a square 1 m on each side. A field\'s area is how many of them it takes to cover it.</p>'],
    ['plot', 'rect', 1.2, 'Rows of squares', 'Length times width', '<p>A 6 m by 4 m plot holds 4 rows of 6 squares: 6 × 4 = 24 m². It\'s the egg tray from 102 again.</p>'],
    ['plot', 'guess', 1, 'Your guess first', 'Same fence, more grass?', '<p>Two plots each use exactly 40 m of fence: a 10 m by 10 m square, and an 18 m by 2 m strip. Which holds more grass?</p>', {id: 'fence', correct: 'A', opts: [['same', 'The same: same fence'], ['A', 'The square'], ['B', 'The strip']], ok: 'Yes. The square holds 100 m², the strip only 36 m².', no: 'Not quite. The square holds 100 m², the strip only 36 m². Same fence, very different grass.'}],
    ['plot', 'fence', 1.5, 'Reshape the fence', 'Around isn\'t inside', '<p>Bend the same 40 m loop from a strip to a square: the grass climbs from 36 m² to 100 m². Among rectangles, the square holds the most.</p><p>In a well-known study, many teachers struggled with a student\'s claim that more perimeter always means more area.</p>'],
    ['plot', 'triangle', 1.3, 'Triangles', 'Half a box', '<p>Put a triangle in the box around it. The two leftover pieces fit together into a copy of the triangle, so the triangle is half the box.</p><p>Base 8, height 5: ½ × 8 × 5 = 20 m².</p>'],
    ['plot', 'odd', 1.3, 'Odd shapes', 'Squares inside, squares cut', '<p>Real fields aren\'t rectangles. Lay a grid over one: count the squares fully inside, then the ones the edge cuts. The true area is somewhere between.</p><p>Smaller squares squeeze the gap. That\'s the idea behind the slices in 403.</p>'],
    ['solid', 'cubes', 1.3, 'Volume', 'Layers of cubes', '<p>A soil bin 4 m by 3 m holds 12 cubes in each layer. Two layers deep: 24 <b>cubic metres</b>.</p><p>Volume is floor area times height.</p>'],
    ['solid', 'cavalieri', 1.3, 'Push the stack', 'Same slices, same volume', '<p>Push a stack of coins into a curve. Its shape changes; its volume doesn\'t, because every slice is the same coin.</p><p>Cavalieri made it a rule in 1635: same slices at every height, same volume. Calculus slices solids this way (412).</p>'],
    ['solid', 'chain', 1.3, 'A little history', 'The surveyor\'s chain', '<p>In 1620 Edmund Gunter made a surveyor\'s chain 66 feet long, with 100 links. Ten square chains make one acre.</p><p>So an acre can be a long strip 1 chain by 10, or a square about 3.16 chains on a side: same area, very different fences.</p>'],
    ['units', 'try', 1.2, 'Try it', 'Paving the garden', '<p>Before you scroll: a 12 m by 8 m garden. How many 1 m slabs? How many 50 cm slabs?</p><p>96 big slabs. Half the side fits 4 small slabs in each square metre, not 2: 384.</p>', null, 'try'],
    ['units', 'circle', 1.3, 'Where the picture stops', 'A shape squares never fill', '<p>Fill a circle with squares. Smaller squares get closer, but there\'s always a sliver left at the curved edge.</p><p>No finite count of squares gives a circle\'s exact area. It takes a limit (404) and a special number (303).</p>'],
    ['units', 'names', 1.1, 'Now the real names', 'Area and volume', '<p>The distance around is the <b>perimeter</b>. The flat space inside is the <b>area</b>, in square units; the space inside a solid is the <b>volume</b>, in cubic units.</p><p class="formula">rectangle: l × w · triangle: ½ × b × h · box: l × w × h</p>']
  ],
  sheets: [['plot', '304A'], ['solid', '304B'], ['units', '304C']],
  prac: [
    ['An L-shaped plot is a 10 m by 6 m rectangle with a 4 m by 3 m corner cut out. What is its area?', ['Whole rectangle: 10 × 6 = 60 m².', 'Cut-out corner: 4 × 3 = 12 m².', 'L-shape: 60 − 12 = <b>48 m²</b>.']],
    ['A triangular bed has a base of 8 m and a height of 5 m. What is its area?', '<b>20 m².</b> Half of the 8 × 5 box: ½ × 40.'],
    ['A box is 50 cm by 40 cm by 30 cm. How many litres does it hold? (1 litre = 1,000 cm³)', '<b>60 litres.</b> 50 × 40 × 30 = 60,000 cm³ = 60 × 1,000 cm³.']
  ],
  names: [['Distance around', 'Perimeter.'], ['Space inside a flat shape', 'Area, in square units (m², acres).'], ['Space inside a solid', 'Volume, in cubic units (m³, litres).'], ['Half the box', 'Triangle area: ½ × base × height.'], ['Same slices, same volume', 'Cavalieri\'s principle.'], ['66 feet of 100 links', 'Gunter\'s chain; 10 square chains = 1 acre.']],
  sources: [
    ['Ma\'s teacher interview task: more perimeter, more area? (National Academies workshop)', 'https://www.nationalacademies.org/read/10050/chapter/4'],
    ['Issues with learning about area and perimeter (Open University)', 'https://www.open.edu/openlearncreate/mod/oucontent/view.php?id=57309&section=3'],
    ['Area and perimeter calculations by education majors', 'https://squ.elsevierpure.com/en/publications/area-and-perimeter-calculations-by-education-majors'],
    ['Gunter\'s chain: 66 feet, 100 links, 10 square chains to the acre', 'https://en.wikipedia.org/wiki/Gunter%27s_chain'],
    ['MacTutor biography of Bonaventura Cavalieri (indivisibles, 1635)', 'https://mathshistory.st-andrews.ac.uk/Biographies/Cavalieri/']
  ],
  outro: 'Next door: 403 Piling up when the rate changes slices areas, 412 Using it on real things slices volumes, and 303 Round things finds the circle\'s area.'
};
buildPage(PAGE);
