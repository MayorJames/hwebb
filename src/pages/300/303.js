/* ---------- 303 Round things: scenes ---------- */
const S = {};
const PI = Math.PI;
/* a spoked wheel centred at (cx, cy), radius r, turned by a radians; a red mark sits on the rim */
function wheel(cx, cy, r, a, o = {}) {
  const c = o.col || 'var(--ink)';
  let g = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="var(--wood)" fill-opacity=".12" stroke="${c}" stroke-width="${o.w || 3}"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(Math.max(3, r * .1))}" fill="var(--sheet)" stroke="${c}" stroke-width="1.5"/>`;
  for (let i = 0; i < (o.spokes || 8); i++) { const t = a + i * 2 * PI / (o.spokes || 8); g += seg(cx + r * .1 * Math.cos(t), cy + r * .1 * Math.sin(t), cx + r * .94 * Math.cos(t), cy + r * .94 * Math.sin(t), c, 1.2, '', .7); }
  return g + dot(cx + r * Math.cos(a + PI / 2), cy + r * Math.sin(a + PI / 2), 'var(--red)', o.mark || 5);
}

S.wheel = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'hook') {
    const gy = H * .78, u = Math.min((W - 40) / (PI + 1.25), H * .5), r = u / 2, x0 = (W - PI * u) / 2 - (n ? 4 : 0), k = ease(clamp(p / .75)), a = k * 2 * PI;
    const cx = x0 + a * r;
    s += FD.ground(W, gy) + seg(x0, gy + 6, cx, gy + 6, 'var(--amt)', 3) + dot(x0, gy, 'var(--red)', 4);
    for (let i = 1; i <= 3; i++) if (x0 + i * u <= cx + .5) s += seg(x0 + i * u, gy + 1, x0 + i * u, gy + 12, 'var(--rate)', 2) + txt(x0 + i * u, gy + 28, `${i} m`, {anchor: 'middle', size: sz, fill: 'var(--rate)'});
    s += wheel(cx, gy - r, r, a) + FD.bracket(cx - r, cx + r, gy - 2 * r - 14, '1 m across', {size: sz, col: 'var(--rate)'});
    if (k > .98) s += dot(x0 + PI * u, gy, 'var(--red)', 4) + txt(x0 + PI * u, gy + 48, '3.14 m', {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--amt)'});
    s += txt(W / 2, H * .1, k > .98 ? 'one turn rolls a little more than 3 times across' : 'one full turn of the wheel…', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
    read = cell('Across', '1 m') + cell('Turned', Math.round(k * 360) + '°') + cell('Rolled', fmt(k * PI, 2) + ' m', true) + cell('Around ÷ across', k > .98 ? '3.14' : '…');
    label = `A cart wheel 1 metre across rolls along the ground; after ${Math.round(k * 360)} degrees of turning it has rolled ${fmt(k * PI, 2)} metres, and a full turn rolls 3.14 metres.`;
  } else if (step === 'same') {
    const ds = [.5, 1, 1.5], cols = ['var(--rate)', 'var(--fam)', 'var(--amt)'], k = clamp(p / .7), u = Math.min((W - 60) / (PI * 1.5 + 1.6), H * .2), x0 = n ? 12 : 30;
    ds.forEach((d, i) => {
      const t = clamp((k - i * .25) / .35), y = H * (.24 + i * .27), r = d * u / 2, cx = x0 + 1.5 * u / 2;
      s += `<circle cx="${f1(cx)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="${cols[i]}" stroke-width="2"/>` + seg(cx - r, y, cx + r, y, cols[i], 1.2, '3 3');
      const lx = x0 + 1.6 * u, L = PI * d * u * t;
      s += seg(lx, y, lx + L, y, cols[i], 3);
      for (let j = 1; j <= 3; j++) if (j * d * u <= L) s += seg(lx + j * d * u, y - 7, lx + j * d * u, y + 7, 'var(--ink)', 1.4);
      if (t > .98) s += txt(lx + L + 6, y + 5, n ? `${fmt(PI * d, 2)}` : `${fmt(PI * d, 2)} m around`, {size: sz, fill: cols[i]}) + txt(cx, y - r - 6, `${d} m`, {anchor: 'middle', size: n ? 11 : 13, fill: cols[i]});
    });
    s += txt(n ? 12 : 30, H * .07, 'unrolled: each rim is 3 diameters and a bit', {size: n ? 12 : 15, fill: 'var(--quiet)'});
    read = cell('Across', '0.5, 1, 1.5 m') + cell('Around', k > .9 ? '1.57, 3.14, 4.71' : '…') + cell('Around ÷ across', '3.14…', true) + cell('Measuring wheel', '31.8 cm');
    label = 'Circles 0.5, 1 and 1.5 metres across, each rim unrolled into a straight line about 3.14 times its width.';
  } else if (step === 'poly') {
    const ns = [6, 12, 24, 48, 96], k = clamp(p / .8), idx = Math.min(4, Math.floor(k * 5)), m = ns[idx];
    const r = Math.min(W * (n ? .36 : .24), H * (n ? .26 : .36)), cx = n ? W / 2 : W * .3, cy = n ? H * .3 : H * .5;
    const pts = (R, off) => Array.from({length: m}, (_, i) => { const t = 2 * PI * i / m + off; return f1(cx + R * Math.cos(t)) + ' ' + f1(cy + R * Math.sin(t)); }).join('L');
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
    s += `<path d="M${pts(r / Math.cos(PI / m), PI / m)}Z" fill="none" stroke="var(--amt)" stroke-width="1.6"/><path d="M${pts(r, 0)}Z" fill="var(--rate)" fill-opacity=".08" stroke="var(--rate)" stroke-width="1.6"/>`;
    const lo = m * Math.sin(PI / m), hi = m * Math.tan(PI / m), tx = n ? 12 : W * .6, ty = n ? H * .64 : H * .2, rh = n ? 19 : 30;
    s += txt(tx, ty, 'sides', {size: sz, fill: 'var(--quiet)'}) + txt(tx + (n ? 60 : 80), ty, 'inside', {size: sz, fill: 'var(--rate)'}) + txt(tx + (n ? 140 : 180), ty, 'outside', {size: sz, fill: 'var(--amt)'});
    ns.forEach((q, i) => { if (i > idx) return; const y = ty + (i + 1) * rh; s += txt(tx, y, String(q), {size: n ? 13 : 16, fill: 'var(--ink)'}) + txt(tx + (n ? 60 : 80), y, (q * Math.sin(PI / q)).toFixed(4), {size: n ? 13 : 16, fill: 'var(--rate)'}) + txt(tx + (n ? 140 : 180), y, (q * Math.tan(PI / q)).toFixed(4), {size: n ? 13 : 16, fill: 'var(--amt)'}); });
    if (idx === 4) s += txt(tx, ty + 6.4 * rh, 'Archimedes: between 3 10/71 and 3 1/7', {size: n ? 12 : 15, fill: 'var(--fam)'});
    read = cell('Sides', String(m)) + cell('Inside', lo.toFixed(4)) + cell('Outside', hi.toFixed(4)) + cell('Gap', (hi - lo).toFixed(4), true);
    label = `A circle squeezed between two ${m}-sided shapes: around divided by across must lie between ${lo.toFixed(4)} and ${hi.toFixed(4)}.`;
  }
  return {svg: s, read, label};
};

S.rope = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .7) : 0;
    /* the Earth is too big to draw: a slice of its surface, nearly flat, with the rope just above */
    const gy = H * (n ? .62 : .66), R = W * 6, cx = W / 2, cy = gy + R, gapPx = rev ? lerp(3, n ? 36 : 46, ease(k)) : 3;
    s += `<path d="M${f1(cx - W)} ${f1(cy - Math.sqrt(R * R - W * W))}A${f1(R)} ${f1(R)} 0 0 1 ${f1(cx + W)} ${f1(cy - Math.sqrt(R * R - W * W))}L${W} ${H}L0 ${H}Z" fill="var(--grn)" fill-opacity=".14" stroke="var(--grn)" stroke-width="1.6"/>`;
    s += `<path d="M${f1(cx - W)} ${f1(cy - Math.sqrt((R + gapPx) ** 2 - W * W))}A${f1(R + gapPx)} ${f1(R + gapPx)} 0 0 1 ${f1(cx + W)} ${f1(cy - Math.sqrt((R + gapPx) ** 2 - W * W))}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>`;
    s += txt(n ? 10 : 30, H * .1, 'a rope hugs the equator, 40,000 km around', {size: n ? 12 : 16, fill: 'var(--ink)'}) + txt(n ? 10 : 30, H * .1 + (n ? 18 : 24), 'add 1 m and lift it evenly all the way round', {size: n ? 12 : 16, fill: 'var(--amt)'});
    if (!rev) {
      s += txt(cx, gy - 18, 'gap?', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'});
      read = cell('Rope now', '40,000 km') + cell('Added', '1 m') + cell('Lifted', 'evenly') + cell('Gap', '?', true);
      label = 'A slice of the Earth\'s surface with a rope lying on it; the rope is made 1 metre longer and lifted evenly; the gap is unknown.';
    } else {
      const gx = cx + (n ? 40 : 90);
      if (k > .5) s += seg(gx, gy, gx, gy - gapPx, 'var(--ink)', 1.4) + seg(gx - 6, gy - gapPx, gx + 6, gy - gapPx, 'var(--ink)', 1.4) + txt(gx + 10, gy - gapPx / 2 + 5, '15.9 cm', {size: n ? 14 : 17, fill: 'var(--amt)'});
      if (k > .7) { const fx = cx - (n ? 60 : 120); s += `<g stroke="var(--ink)" stroke-width="1.6" fill="var(--sheet)"><ellipse cx="${f1(fx)}" cy="${f1(gy - gapPx * .32)}" rx="${f1(gapPx * .7)}" ry="${f1(gapPx * .3)}"/><circle cx="${f1(fx + gapPx * .78)}" cy="${f1(gy - gapPx * .5)}" r="${f1(gapPx * .22)}"/></g>` + txt(fx, gy + 22, 'a cat fits under', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'}); }
      const lines = ['around = π × across', '1 m more around → 1 ÷ π = 31.8 cm more across', 'half of that on each side: 15.9 cm'];
      lines.forEach((t, i) => { if (k > i * .25 + .1) s += txt(n ? 10 : 30, H * .1 + (i + 2.4) * (n ? 18 : 24), t, {size: n ? 11 : 15, fill: i === 2 ? 'var(--amt)' : 'var(--ink)'}); });
      const gv = G['303-rope'];
      if (k > .95 && gv === 'hair') s += txt(n ? 10 : 30, H * .1 + 5.6 * (n ? 18 : 24), 'Not a hair: the Earth\'s size cancels out.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('Added around', '1 m') + cell('Added across', '31.8 cm') + cell('Gap', k > .5 ? '15.9 cm' : '…', true) + cell('Earth\'s size', 'cancels');
      label = 'The rope lifts 15.9 centimetres all the way round, enough for a cat to crawl under: 1 metre more around is 1 over pi more across, whatever the size of the ball.';
    }
  } else if (step === 'area') {
    const m = 12, k = ease(clamp((p - .05) / .65)), r = Math.min(W * (n ? .2 : .14), H * .2), cx = W * (n ? .5 : .24), cy = H * (n ? .28 : .5);
    const rowX = n ? (W - PI * r) / 2 : W * .48, rowY = n ? H * .7 : H * .56, w = PI * r / (m / 2);
    let g = '';
    for (let i = 0; i < m; i++) {
      const a0 = 2 * PI * i / m - PI / 2, a1 = a0 + 2 * PI / m, up = i % 2 === 0;
      /* a wedge: apex at the centre, arc on the rim; in the row the wedges alternate point-up and point-down */
      const j = Math.floor(i / 2), ax = up ? rowX + j * w + w / 2 : rowX + j * w + w, ay = up ? rowY - r / 2 : rowY + r / 2;
      const rot = up ? -(a0 + a1) / 2 + PI / 2 : -(a0 + a1) / 2 - PI / 2;
      const tx = lerp(cx, ax, k), ty = lerp(cy, ay, k), tr = lerp(0, rot, k);
      const P = t => [tx + r * Math.cos(t + tr), ty + r * Math.sin(t + tr)], [x1, y1] = P(a0), [x2, y2] = P(a1);
      g += `<path d="M${f1(tx)} ${f1(ty)}L${f1(x1)} ${f1(y1)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x2)} ${f1(y2)}Z" fill="${up ? 'var(--amt)' : 'var(--fam)'}" fill-opacity=".3" stroke="var(--ink)" stroke-width="1"/>`;
    }
    s += g;
    if (k > .95) s += FD.bracket(rowX - w / 2, rowX + PI * r, rowY + r / 2 + 20, 'half the rim: π × r', {below: true, size: sz}) + seg(rowX - w / 2 - 10, rowY - r / 2, rowX - w / 2 - 10, rowY + r / 2, 'var(--rate)', 2) + txt(rowX - w / 2 - 16, rowY + 5, 'r', {anchor: 'end', size: n ? 15 : 18, fill: 'var(--rate)'});
    s += txt(W / 2, H * .08, k > .95 ? 'nearly a rectangle: π r wide, r tall, so the area is π × r × r' : 'cut the circle into wedges…', {anchor: 'middle', size: n ? 11 : 15, fill: 'var(--ink)'});
    read = cell('Wedges', '12') + cell('Width', 'π × r') + cell('Height', 'r') + cell('Area', k > .95 ? 'π × r²' : '…', true);
    label = 'A circle cut into 12 wedges and laid out alternately up and down: nearly a rectangle pi times r wide and r tall, so the area is pi r squared.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), r = Math.min(W * (n ? .3 : .2), H * .3), cx = W * (n ? .5 : .32), cy = H * (n ? .42 : .52);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="var(--grn)" fill-opacity=".14" stroke="var(--wood)" stroke-width="3"/>`;
    for (let i = 0; i < 16; i++) { const t = 2 * PI * i / 16; s += seg(cx + r * Math.cos(t), cy + r * Math.sin(t), cx + r * Math.cos(t), cy + r * Math.sin(t) - 12, 'var(--wood)', 2.4); }
    s += seg(cx, cy, cx + r, cy, 'var(--rate)', 2) + txt(cx + r / 2, cy - 8, '5 m', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + dot(cx, cy, 'var(--ink)', 3);
    const tx = n ? 12 : W * .62, ty = n ? H * .82 : H * .3, rh = n ? 20 : 30;
    s += txt(tx, ty, 'fence = around:', {size: n ? 13 : 16, fill: 'var(--quiet)'}) + txt(tx, ty + 2 * rh, 'grass = inside:', {size: n ? 13 : 16, fill: 'var(--quiet)'});
    if (k > .4) s += txt(n ? tx + 120 : tx, ty + (n ? 0 : rh), `2 × π × 5 = ${fmt(10 * PI, 1)} m`, {size: n ? 13 : 17, fill: 'var(--amt)'});
    if (k > .75) s += txt(n ? tx + 120 : tx, ty + (n ? 2 : 3) * rh, `π × 5 × 5 = ${fmt(25 * PI, 1)} m²`, {size: n ? 13 : 17, fill: 'var(--fam)'});
    read = cell('Radius', '5 m') + cell('Fence', k > .4 ? fmt(10 * PI, 1) + ' m' : '…') + cell('Grass', k > .75 ? fmt(25 * PI, 1) + ' m²' : '…', true) + cell('Which?', 'around vs inside');
    label = 'A round sheep pen 5 metres in radius: the fence around it is 31.4 metres and the grass inside is 78.5 square metres.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'rhind') {
    const k = clamp(p / .7), u = n ? Math.min(W * .055, H * .05) : Math.min(W * .045, H * .075), cx = W * (n ? .5 : .3), cy = H * (n ? .3 : .5), x0 = cx - 4 * u, y0 = cy - 4 * u;
    for (let i = 0; i <= 8; i++) s += seg(x0 + i * u, y0, x0 + i * u, y0 + 8 * u, 'var(--ink)', .6, '', .3) + seg(x0, y0 + i * u, x0 + 8 * u, y0 + i * u, 'var(--ink)', .6, '', .3);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(4.5 * u)}" fill="var(--grn)" fill-opacity=".14" stroke="var(--grn)" stroke-width="2"/>`;
    if (k > .3) s += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(8 * u)}" height="${f1(8 * u)}" fill="var(--amt)" fill-opacity=".14" stroke="var(--amt)" stroke-width="2"/>`;
    s += FD.bracket(cx - 4.5 * u, cx + 4.5 * u, cy + 4.5 * u + 18, 'field 9 across', {below: true, size: sz, col: 'var(--grn)'});
    const tx = n ? 12 : W * .6, ty = n ? H * .74 : H * .26, rh = n ? 19 : 30;
    const lines = [['Rhind papyrus, about 1550 BCE', 'var(--quiet)'], ['take away 1/9 of 9: a square 8 on a side', 'var(--ink)'], ['8 × 8 = 64; the true area is 63.6', 'var(--ink)'], ['so π ≈ 256 ÷ 81 = 3.16', 'var(--amt)']];
    lines.forEach(([t, c], i) => { if (k > i * .22) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: c}); });
    read = cell('Field across', '9') + cell('Square side', '8') + cell('Areas', '64 vs 63.6') + cell('Their π', '3.16', true);
    label = 'The Rhind papyrus method: a round field 9 across is given the area of a square 8 on a side, 64 instead of 63.6, which amounts to pi about 3.16.';
  } else if (step === 'globe') {
    const k = clamp(p / .7), r = Math.min(W * (n ? .34 : .22), H * (n ? .28 : .36)), cx = W * (n ? .5 : .3), cy = H * (n ? .36 : .52);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="var(--rate)" fill-opacity=".08" stroke="var(--ink)" stroke-width="1.6"/>`;
    s += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(r)}" ry="${f1(r * .28)}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>`;
    const arc = clamp(k * 1.4);
    if (arc > 0) { const t = PI * arc; s += `<path d="M${f1(cx - r)} ${f1(cy)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(cx - r * Math.cos(t))} ${f1(cy - r * Math.sin(t))}" fill="none" stroke="var(--fam)" stroke-width="3"/>`; }
    s += dot(cx, cy - r, 'var(--ink)', 4) + txt(cx, cy - r - 10, 'North Pole', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--ink)'}) + txt(cx + r * .4, cy + r * .28 + 18, 'equator', {size: sz, fill: 'var(--amt)'});
    const tx = n ? 12 : W * .6, ty = n ? H * .76 : H * .26, rh = n ? 19 : 30;
    [['around the equator: about 40,000 km', 'var(--amt)'], ['across it, over the pole: about 20,000 km', 'var(--fam)'], ['around ÷ across ≈ 2, not 3.14', 'var(--no)']].forEach(([t, c], i) => { if (k > i * .3) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: c}); });
    read = cell('Around', '≈ 40,000 km') + cell('Across, on the ground', '≈ 20,000 km') + cell('Ratio', '≈ 2', true) + cell('π needs', 'flat ground');
    label = 'The equator drawn on a globe: about 40,000 kilometres around, but only about 20,000 kilometres across if you walk over the North Pole, so the ratio is about 2.';
  } else if (step === 'names') {
    const r = Math.min(W * (n ? .3 : .2), H * .3), cx = W * (n ? .5 : .3), cy = H * (n ? .34 : .5);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="var(--fam)" fill-opacity=".1" stroke="var(--amt)" stroke-width="3"/>` + seg(cx - r, cy, cx + r, cy, 'var(--rate)', 2) + seg(cx, cy, cx + r * Math.cos(-1), cy + r * Math.sin(-1), 'var(--fam)', 2.4) + dot(cx, cy, 'var(--ink)', 4);
    s += txt(cx - r / 2, cy + 18, 'diameter', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + txt(cx + r * .32, cy - r * .5, 'radius', {size: sz, fill: 'var(--fam)'}) + txt(cx, cy + r + 22, 'circumference', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) + txt(cx + 8, cy + 18, 'centre', {size: n ? 11 : 13, fill: 'var(--ink)'});
    const tx = n ? 12 : W * .6, ty = n ? H * .74 : H * .28, rh = n ? 20 : 30;
    [['π = C ÷ d ≈ 3.14159…', 'var(--ink)'], ['C = π × d = 2 × π × r', 'var(--amt)'], ['A = π × r²', 'var(--fam)']].forEach(([t, c], i) => { s += txt(tx, ty + i * rh, t, {size: n ? 13 : 16, fill: c}); });
    read = cell('Around', 'C') + cell('Across', 'd') + cell('Half across', 'r') + cell('C ÷ d', 'π', true);
    label = 'A circle labelled with its centre, radius, diameter and circumference, with the formulas C equals pi d and A equals pi r squared.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '303', title: 'Round things', real: 'Circles and pi',
  intro: 'Roll any wheel one full turn and it travels a bit more than three times its own width. Every circle, from a coin to a planet, shares that same number. It has a name you have heard: π.',
  remember: ['103', 'About how big is 3 and 1/7 as a decimal?', [['3.7', 0], ['3.14', 1], ['3.17', 0]], '1/7 is about 0.14, so 3 1/7 ≈ 3.14. Archimedes used 3 1/7 as the top end of π, and you will meet it again below.'],
  cards: [
    ['wheel', 'hook', 1.6, 'The scene', 'One turn of a wheel', '<p>A cart wheel is 1 m across. Paint a red mark where it touches the ground and push the cart until the mark comes round again.</p><p>The wheel has rolled 3.14 m: three times its width and a little bit more.</p>'],
    ['wheel', 'same', 1.3, 'Every circle', 'Three across and a bit', '<p>Unroll the rim of a small wheel, a middle one, a big one. Each rim is about 3.14 times as long as the wheel is wide.</p><p>That\'s why a surveyor\'s measuring wheel is 31.8 cm across: 1 ÷ 3.14 = 0.318, so one turn rolls exactly 1 m.</p>'],
    ['wheel', 'poly', 1.4, 'Pinning the number down', 'Squeezed between shapes', '<p>Archimedes trapped the circle between two many-sided shapes, one inside and one outside. The circle\'s rim must be longer than the inside one and shorter than the outside one.</p><p>With 96 sides he got around ÷ across between 3 10/71 and 3 1/7: 3.1408 to 3.1429.</p>'],
    ['rope', 'guess', 1, 'Your guess first', 'A rope round the world', '<p>A rope lies tight around the equator, 40,000 km long. Add just 1 m to it and lift it the same height all the way round.</p><p>How high is the gap?</p>', {id: 'rope', correct: '16', opts: [['hair', 'Thinner than a hair'], ['16', 'About 16 cm'], ['1m', 'About 1 m']], ok: 'Yes, about 16 cm: 1 m more around is 1 ÷ π = 31.8 cm more across.', no: 'Not quite. It\'s about 16 cm, enough for a cat to crawl under.'}],
    ['rope', 'reveal', 1.4, 'The Earth cancels out', 'Around is π times across', '<p>Around = π × across, so 1 m more around means 1 ÷ π = 31.8 cm more across. Half of that is on each side: a 15.9 cm gap.</p><p>The Earth\'s size never came into it. A tennis ball\'s rope would lift the same 15.9 cm. The puzzle goes back at least to 1702.</p>'],
    ['rope', 'area', 1.4, 'What\'s inside', 'Wedges into a rectangle', '<p>Cut a circle into thin wedges and lay them in a row, alternately point-up and point-down. It is nearly a rectangle.</p><p>Its height is the radius r. Its width is half the rim, π × r. So the area is π × r × r, written π r².</p>'],
    ['rope', 'try', 1.3, 'Try it', 'A round sheep pen', '<p>Before you scroll: a round pen has a radius of 5 m. How much fence goes around it, and how much grass is inside?</p><p>Fence: 2 × π × 5 ≈ 31.4 m. Grass: π × 5 × 5 ≈ 78.5 m². One is a length, the other is an area.</p>', null, 'try'],
    ['hist', 'rhind', 1.3, 'A little history', 'A square for a circle', '<p>The Rhind papyrus, copied in Egypt about 1550 BCE, finds the area of a round field 9 across by taking a square 8 on a side: 64.</p><p>The true area is 63.6, so their rule amounts to π ≈ 3.16. Not bad for 3,500 years ago.</p>'],
    ['hist', 'globe', 1.3, 'Where the picture stops', 'On a ball, π fails', '<p>The rule needs flat ground. The equator is about 40,000 km around, but walk across it over the North Pole and it is only about 20,000 km.</p><p>Around ÷ across is about 2 there, not 3.14. Like the 270° triangle in 301, curved ground breaks flat rules.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Circumference and π', '<p>The distance around is the <b>circumference</b>; straight across through the centre is the <b>diameter</b>; half of it is the <b>radius</b>. Their ratio is <b>π</b> ("pi"), about 3.14159, and its digits never end or repeat. So C = π d = 2 π r, and the area is A = π r².</p>']
  ],
  sheets: [['wheel', '303A'], ['rope', '303B'], ['hist', '303C']],
  prac: [
    ['A bicycle wheel is 0.7 m across. How far does the bike go in 100 turns?', ['One turn rolls the circumference: π × 0.7 ≈ 2.20 m.', '100 turns: 100 × 2.20.', 'About <b>220 m</b>.']],
    ['A round pond has a radius of 3 m. How long is the path around its edge?', '<b>About 18.8 m.</b> 2 × π × 3 ≈ 18.85.'],
    ['One 30 cm pizza, or two 20 cm pizzas: which is more pizza?', '<b>The one 30 cm pizza.</b> π × 15² ≈ 707 cm², but two 20 cm pizzas are 2 × π × 10² ≈ 628 cm².']
  ],
  names: [['The distance around', 'The circumference.'], ['Straight across, through the centre', 'The diameter.'], ['Centre to edge', 'The radius, half the diameter.'], ['Around ÷ across, the same for every circle', 'π (pi), about 3.14159.'], ['C = π d = 2 π r', 'The circumference formula.'], ['A = π r²', 'The area of a circle.']],
  sources: [
    ['Measurement of a Circle: Archimedes\' bounds 3 10/71 < π < 3 1/7 with 96-gons', 'https://en.wikipedia.org/wiki/Measurement_of_a_Circle'],
    ['Britannica: Measurement of the Circle', 'https://www.britannica.com/topic/Measurement-of-the-Circle'],
    ['Rhind Mathematical Papyrus: problem 50, the round field of diameter 9', 'https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus'],
    ['David Darling: the rope-around-the-Earth puzzle (Whiston, 1702, "or one very like it")', 'https://www.daviddarling.info/encyclopedia/R/rope-around-the-Earth_puzzle.html'],
    ['String girdling Earth', 'https://en.wikipedia.org/wiki/String_girdling_Earth'],
    ['De Bock, Verschaffel & Janssens (1998): the illusion of linearity with enlarged figures', 'https://dx.doi.org/10.1023/A:1003151011999']
  ],
  outro: 'Next door: 309 Going round and round turns a wheel\'s turning into a wave, 304 How much space measured flat areas with squares, and 403 Piling up when the rate changes adds up thin slices the way the wedges did here.'
};
buildPage(PAGE);
