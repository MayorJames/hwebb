/* ---------- 309 Going round and round: scenes ---------- */
const S = {};
const PI = Math.PI, sind = d => Math.sin(d * PI / 180), cosd = d => Math.cos(d * PI / 180);
const f2 = v => (Math.abs(v) < .005 ? 0 : v).toFixed(2);   /* no "-0.00" */
const R = 10, C = 12;                       /* the fair's Ferris wheel: 10 m radius, hub 12 m up, one turn a minute */
const seatH = d => C - R * cosd(d);         /* height of a seat d degrees after leaving the bottom */
/* the wheel: rim, spokes, 8 seats, one of them highlighted at angle d from the bottom (counterclockwise) */
function ferris(cx, cy, r, d, o = {}) {
  let g = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + seg(cx, cy, cx - r * .5, cy + r * 1.22, 'var(--ink)', 2) + seg(cx, cy, cx + r * .5, cy + r * 1.22, 'var(--ink)', 2);
  for (let i = 0; i < 8; i++) {
    const a = d + i * 45, x = cx + r * sind(a), y = cy + r * cosd(a);
    g += seg(cx, cy, x, y, 'var(--ink)', 1, '', .5) + `<rect x="${f1(x - 6)}" y="${f1(y)}" width="12" height="9" rx="2" fill="${i ? 'var(--quiet)' : 'var(--amt)'}" fill-opacity="${i ? .25 : .9}" stroke="var(--ink)" stroke-width="1"/>`;
  }
  return g + dot(cx, cy, 'var(--ink)', 4);
}
/* axes for a height-over-time graph */
function axes(x0, y0, w, h, o = {}) {
  let g = seg(x0, y0, x0 + w, y0, 'var(--ink)', 1.4) + seg(x0, y0, x0, y0 - h, 'var(--ink)', 1.4);
  (o.yt || []).forEach(([v, l]) => { const y = y0 - v * h; g += seg(x0 - 4, y, x0 + w, y, 'var(--ink)', .6, '3 4', .35) + txt(x0 - 7, y + 4, l, {anchor: 'end', size: o.size || 12, fill: 'var(--quiet)'}); });
  (o.xt || []).forEach(([v, l]) => { const x = x0 + v * w; g += seg(x, y0, x, y0 + 4, 'var(--ink)', 1) + txt(x, y0 + 17, l, {anchor: 'middle', size: o.size || 12, fill: 'var(--quiet)'}); });
  return g;
}

S.wheel = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  const r = n ? Math.min(W * .22, H * .16) : Math.min(W * .16, H * .27), cx = n ? W * .3 : W * .2, cy = n ? H * .26 : H * .44;
  if (step === 'hook') {
    const k = clamp(p / .8), d = 360 * k, h = seatH(d);
    s += ferris(cx, cy, r, d) + seg(cx - r * 1.3, cy + r * 1.22, cx + r * 1.3, cy + r * 1.22, 'var(--grn)', 1.6);
    const gx = n ? W * .14 : W * .44, gy = n ? H * .9 : H * .82, gw = n ? W * .8 : W * .5, gh = n ? H * .32 : H * .62, Y = v => gy - v / 22 * gh;
    s += axes(gx, gy, gw, gh, {yt: [[2 / 22, '2 m'], [12 / 22, '12'], [1, '22']], xt: [[0, '0'], [.5, '30 s'], [1, '60 s']], size: n ? 10 : 12});
    let path = ''; for (let i = 0; i <= 120 * k; i++) { const dd = i * 3; path += (i ? 'L' : 'M') + f1(gx + dd / 360 * gw) + ' ' + f1(Y(seatH(dd))); }
    s += `<path d="${path}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>` + dot(gx + k * gw, Y(h), 'var(--amt)', 5);
    const sx = cx + r * sind(d), sy = cy + r * cosd(d);
    s += seg(sx + 8, sy + 4, gx + k * gw, Y(h), 'var(--amt)', 1, '3 4', .5);
    s += txt(n ? 12 : W * .44, n ? H * .08 : H * .1, 'the red seat\'s height, second by second', {size: n ? 12 : 16, fill: 'var(--ink)'});
    read = cell('Time', Math.round(60 * k) + ' s') + cell('Turned', Math.round(d) + '°') + cell('Seat height', fmt(h, 1) + ' m', true) + cell('One turn', '60 s');
    label = `A Ferris wheel 20 metres across turns once a minute; after ${Math.round(60 * k)} seconds the red seat is ${fmt(h, 1)} metres up, and its height traces a smooth wave.`;
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .75) : 0;
    s += ferris(cx, cy, r, 0) + seg(cx - r * 1.3, cy + r * 1.22, cx + r * 1.3, cy + r * 1.22, 'var(--grn)', 1.6);
    for (let i = 0; i <= 6; i++) { const a = i * 30, x = cx + r * sind(a), y = cy + r * cosd(a); s += dot(x, y, 'var(--rate)', 3.5); if (i < 6) s += `<path d="M${f1(x)} ${f1(y)}A${f1(r)} ${f1(r)} 0 0 0 ${f1(cx + r * sind(a + 30))} ${f1(cy + r * cosd(a + 30))}" fill="none" stroke="var(--rate)" stroke-width="3" opacity="${i % 2 ? .5 : 1}"/>`; }
    if (!n) s += txt(cx, cy + r * 1.22 + 20, 'equal turns: 30° every 5 s', {anchor: 'middle', size: sz, fill: 'var(--rate)'});
    const bx = n ? W * .14 : W * .5, by = n ? H * .84 : H * .82, bw = n ? W * .76 : W * .42, bh = n ? H * .3 : H * .6, rises = [0, 1, 2, 3, 4, 5].map(i => seatH(30 * i + 30) - seatH(30 * i));
    s += seg(bx, by, bx + bw, by, 'var(--ink)', 1.4) + (n ? '' : txt(bx, by - bh - 10, 'rise in each 5 s step (m)', {size: 14, fill: 'var(--quiet)'}));
    rises.forEach((v, i) => {
      const x = bx + (i + .15) * bw / 6, w = bw / 6 * .7, show = rev ? clamp((k - i * .12) / .2) : 0, hh = (rev ? v : 20 / 6) / 5.5 * bh * (rev ? show : 1);
      s += `<rect x="${f1(x)}" y="${f1(by - hh)}" width="${f1(w)}" height="${f1(hh)}" fill="${rev ? 'var(--amt)' : 'url(#fdhatch)'}" fill-opacity="${rev ? .35 : 1}" stroke="${rev ? 'var(--amt)' : 'var(--quiet)'}" stroke-width="1.4" stroke-dasharray="${rev ? '' : '4 3'}"/>`;
      if (rev && show > .9) s += txt(x + w / 2, by - hh - 6, fmt(v, 2), {anchor: 'middle', size: n ? 10 : 13, fill: 'var(--amt)'});
      s += txt(x + w / 2, by + 15, `${i * 30}–${i * 30 + 30}°`, {anchor: 'middle', size: n ? 8 : 11, fill: 'var(--quiet)'});
    });
    if (!rev) {
      s += txt(bx + bw / 2, by - bh / 2, '?', {anchor: 'middle', size: 28, fill: 'var(--amt)'}) + (n ? '' : txt(bx, by - bh - 34, 'steady turning: does the seat rise steadily?', {size: 16, fill: 'var(--ink)'}));
      read = cell('Wheel', 'steady') + cell('Each step', '30°, 5 s') + cell('Bottom to top', '20 m') + cell('Rise per step', '?', true);
      label = 'The wheel turns 30 degrees every 5 seconds from the bottom seat to the top; how much the seat rises in each step is unknown.';
    } else {
      const gv = G['309-rise'];
      if (k > .95 && gv && gv !== 'side') s += txt(bx, n ? by + 32 : by - bh - 34, gv === 'steady' ? 'Not steady: 1.34 m, then 3.66, then 5.00.' : 'Slowest at the bottom, fastest at the side.', {size: n ? 11 : 14, fill: 'var(--no)'});
      read = cell('Near the bottom', '1.34 m') + cell('Middle step', '3.66 m') + cell('At the side', '5.00 m', true) + cell('Total', '20 m');
      label = 'Equal 30 degree turns lift the seat 1.34, 3.66, 5.00, 5.00, 3.66 and 1.34 metres: slow at the bottom and top, fastest at the sides.';
    }
  }
  return {svg: FD.HATCH + s, read, label};
};

S.circ = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  const r = n ? Math.min(W * .26, H * .2) : Math.min(W * .16, H * .3), cx = n ? W * .5 : W * .22, cy = n ? H * .28 : H * .48;
  const grid = () => seg(cx - r * 1.25, cy, cx + r * 1.25, cy, 'var(--ink)', 1, '', .6) + seg(cx, cy - r * 1.25, cx, cy + r * 1.25, 'var(--ink)', 1, '', .6) + `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
  if (step === 'unit' || step === 'wave') {
    const k = clamp(p / .8), d = step === 'unit' ? lerp(20, 340, ease(k)) : 360 * k, x = cx + r * cosd(d), y = cy - r * sind(d);
    s += grid() + seg(cx, cy, x, y, 'var(--fam)', 2.4) + seg(x, cy, x, y, 'var(--amt)', 3) + seg(cx, cy, x, cy, 'var(--rate)', 3) + dot(x, y, 'var(--amt)', 6);
    s += FD.arc(cx, cy, r * .22, 0, d, {label: Math.round(d) + '°', size: sz, lr: 12}) + txt(cx + r + 6, cy - 6, '1', {size: n ? 11 : 13, fill: 'var(--quiet)'});
    if (step === 'unit') {
      const tx = n ? 12 : W * .54, ty = n ? H * .64 : H * .26, rh = n ? 22 : 32;
      s += txt(tx, ty, `across = cos ${Math.round(d)}° = ${f2(cosd(d))}`, {size: n ? 14 : 18, fill: 'var(--rate)'}) + txt(tx, ty + rh, `up = sin ${Math.round(d)}° = ${f2(sind(d))}`, {size: n ? 14 : 18, fill: 'var(--amt)'});
      s += txt(tx, ty + 2.2 * rh, d > 90 && d < 270 ? 'left of centre: across is negative' : d > 180 ? 'below centre: up is negative' : 'a right triangle, radius 1: just like 308', {size: n ? 11 : 14, fill: 'var(--quiet)'});
      read = cell('Angle', Math.round(d) + '°') + cell('Across (cos)', f2(cosd(d))) + cell('Up (sin)', f2(sind(d)), true) + cell('Radius', '1');
      label = `A point on a circle of radius 1 at ${Math.round(d)} degrees: across is cos, ${f2(cosd(d))}; up is sin, ${f2(sind(d))}.`;
    } else {
      const gx = n ? W * .08 : W * .44, gw = n ? W * .86 : W * .52, gy = n ? H * .76 : cy, gh = n ? H * .14 : r, X = dd => gx + dd / 360 * gw, Y = v => gy - v * gh;
      s += seg(gx, gy, gx + gw, gy, 'var(--ink)', 1.2) + seg(gx, gy - gh * 1.2, gx, gy + gh * 1.2, 'var(--ink)', 1.2);
      [[90, '90°'], [180, '180°'], [270, '270°'], [360, '360°']].forEach(([v, l]) => s += seg(X(v), gy - 4, X(v), gy + 4, 'var(--ink)', 1) + txt(X(v), gy + 17, l, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}));
      let ps = '', pc = ''; for (let i = 0; i <= 120 * k; i++) { const dd = i * 3; ps += (i ? 'L' : 'M') + f1(X(dd)) + ' ' + f1(Y(sind(dd))); pc += (i ? 'L' : 'M') + f1(X(dd)) + ' ' + f1(Y(cosd(dd))); }
      s += `<path d="${pc}" fill="none" stroke="var(--rate)" stroke-width="1.8" opacity=".75"/><path d="${ps}" fill="none" stroke="var(--amt)" stroke-width="2.6"/>` + dot(X(d), Y(sind(d)), 'var(--amt)', 5);
      if (!n) s += seg(x, y, X(d), Y(sind(d)), 'var(--amt)', 1, '3 4', .5);
      s += txt(n ? 12 : W * .44, n ? H * .56 : H * .12, 'up (sin) in coral, across (cos) in sky', {size: n ? 11 : 15, fill: 'var(--ink)'});
      read = cell('Angle', Math.round(d) + '°') + cell('sin', f2(sind(d)), true) + cell('cos', f2(cosd(d))) + cell('Repeats every', '360°');
      label = `As the point goes round, its up value draws a sine wave and its across value a cosine wave; at ${Math.round(d)} degrees sin is ${f2(sind(d))}.`;
    }
  } else if (step === 'radian') {
    const k = clamp(p / .8), wraps = 2 * PI * k;
    s += grid() + seg(cx, cy, cx + r, cy, 'var(--fam)', 2.4) + txt(cx + r / 2, cy + 16, 'r', {anchor: 'middle', size: n ? 14 : 16, fill: 'var(--fam)'});
    for (let i = 0; i < Math.ceil(wraps); i++) {
      const a0 = i, a1 = Math.min(wraps, i + 1); if (a1 <= a0) break;
      const P = t => [cx + r * Math.cos(t), cy - r * Math.sin(t)], [x0, y0] = P(a0), [x1, y1] = P(a1);
      s += `<path d="M${f1(x0)} ${f1(y0)}A${f1(r)} ${f1(r)} 0 0 0 ${f1(x1)} ${f1(y1)}" fill="none" stroke="${i % 2 ? 'var(--rate)' : 'var(--amt)'}" stroke-width="5"/>`;
      if (a1 - a0 > .98) { const [lx, ly] = [cx + (r + 16) * Math.cos(i + .5), cy - (r + 16) * Math.sin(i + .5)]; s += txt(lx, ly + 4, String(i + 1), {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--ink)'}); }
    }
    const tx = n ? 12 : W * .5, ty = n ? H * .66 : H * .26, rh = n ? 21 : 32;
    [['one radius of rim: 1 radian ≈ 57.3°', 'var(--ink)', 0], ['half a turn: π ≈ 3.14 radians', 'var(--amt)', .5], ['a full turn: 2π ≈ 6.28 radians', 'var(--fam)', .95]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}); });
    read = cell('Radii laid round', fmt(wraps, 2)) + cell('Turned', Math.round(wraps * 180 / PI) + '°') + cell('1 radian', '57.3°', true) + cell('Full turn', '2π');
    label = `Radius-long pieces of arc laid around a circle: ${fmt(wraps, 2)} radii so far; six and a bit, 2 pi, go all the way round.`;
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), wr = n ? Math.min(W * .22, H * .16) : Math.min(W * .16, H * .27), wx = n ? W * .3 : W * .22, wy = n ? H * .3 : H * .44;
    s += ferris(wx, wy, wr, 120) + seg(wx - wr * 1.3, wy + wr * 1.22, wx + wr * 1.3, wy + wr * 1.22, 'var(--grn)', 1.6) + FD.arc(wx, wy, wr * .3, 270, 270 + 120, {size: sz, label: '120°', lr: 10});
    const tx = n ? 12 : W * .5, ty = n ? H * .7 : H * .28, rh = n ? 21 : 32;
    s += txt(tx, ty, 'hub 12 m up, radius 10 m', {size: n ? 13 : 16, fill: 'var(--quiet)'}) + txt(tx, ty + rh, 'a third of a turn from the bottom: 120°', {size: n ? 13 : 16, fill: 'var(--ink)'});
    if (k > .4) s += txt(tx, ty + 2 * rh, 'height = 12 − 10 × cos 120°', {size: n ? 13 : 16, fill: 'var(--rate)'});
    if (k > .75) s += txt(tx, ty + 3 * rh, `= 12 − 10 × (−0.5) = ${fmt(seatH(120), 1)} m`, {size: n ? 13 : 16, fill: 'var(--amt)'});
    read = cell('Hub', '12 m') + cell('Radius', '10 m') + cell('Turned', '120°') + cell('Seat height', k > .75 ? fmt(seatH(120), 1) + ' m' : '…', true);
    label = 'A third of a turn after leaving the bottom, the red seat is 12 minus 10 times cos 120 degrees: 17 metres up.';
  }
  return {svg: FD.HATCH + s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .16, rh = n ? 24 : 36;
    const rows = [['1714', 'Roger Cotes measures angles by arc ÷ radius', 'var(--ink)'], ['1873', 'James Thomson prints the word "radian" in exam questions at Queen\'s College, Belfast', 'var(--amt)'], ['1874', 'Thomas Muir adopts it after talking with Thomson', 'var(--ink)'], ['1890', 'school books still call it "circular measure"', 'var(--quiet)']];
    let y = ty;
    rows.forEach(([yr, t, c], i) => {
      if (k < i * .22) return;
      const parts = wrapText(t, n ? 40 : 56);
      s += txt(tx, y, yr, {size: n ? 15 : 18, fill: 'var(--fam)'});
      parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 70), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c}));
      y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 12 : 16);
    });
    read = cell('Idea', 'Cotes, 1714') + cell('Word', 'Thomson, 1873', true) + cell('Why', 'calculus') + cell('1 radian', '57.3°');
    label = 'A timeline: Roger Cotes measured angles by arc over radius in 1714; James Thomson printed the word radian in 1873.';
  } else if (step === 'break') {
    const k = clamp(p / .75), gx = n ? 12 : W * .08, gw = W - 2 * gx, gy = H * .52, gh = Math.min(H * .22, 80), X = t => gx + t * gw, Y = v => gy - v * gh;
    s += seg(gx, gy, gx + gw, gy, 'var(--ink)', 1);
    let sq = ''; for (let i = 0; i <= 400; i++) { const t = i / 400, v = Math.sin(2 * PI * 2 * t) >= 0 ? 1 : -1; sq += (i ? 'L' : 'M') + f1(X(t)) + ' ' + f1(Y(v * .8)); }
    s += `<path d="${sq}" fill="none" stroke="var(--yel)" stroke-width="2" opacity=".8"/>`;
    const terms = Math.max(1, Math.round(1 + k * 4) * 2 - 1); let fs = '';
    for (let i = 0; i <= 400; i++) { const t = i / 400; let v = 0; for (let m = 1; m <= terms; m += 2) v += Math.sin(2 * PI * 2 * m * t) / m; fs += (i ? 'L' : 'M') + f1(X(t)) + ' ' + f1(Y(v * 4 / PI * .8)); }
    s += `<path d="${fs}" fill="none" stroke="var(--amt)" stroke-width="2.2"/>`;
    s += txt(gx, H * .12, 'a lighthouse blink repeats, but it jumps: not a sine wave', {size: n ? 12 : 16, fill: 'var(--yel)'}) + txt(gx, H * .12 + (n ? 18 : 24), `sines stacked up (${(terms + 1) / 2} of them) start to copy it: see 509`, {size: n ? 12 : 16, fill: 'var(--amt)'});
    read = cell('Repeats', 'yes') + cell('Smooth', 'no') + cell('Sines used', String((terms + 1) / 2), true) + cell('More in', '509');
    label = `A square on-off wave like a lighthouse blink, and a sum of ${(terms + 1) / 2} sine waves starting to match it.`;
  } else if (step === 'names') {
    const r = n ? Math.min(W * .2, H * .16) : Math.min(W * .13, H * .26), cx = n ? W * .26 : W * .16, cy = n ? H * .3 : H * .5, d = 50, x = cx + r * cosd(d), y = cy - r * sind(d);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>` + seg(cx, cy, x, y, 'var(--fam)', 2) + seg(x, cy, x, y, 'var(--amt)', 3) + seg(cx, cy, x, cy, 'var(--rate)', 3) + dot(x, y, 'var(--amt)', 5) + FD.arc(cx, cy, r * .3, 0, d, {label: 'θ', size: sz});
    const gx = n ? W * .52 : W * .36, gw = n ? W * .44 : W * .3, gy = cy, gh = r * .9; let ps = '';
    for (let i = 0; i <= 120; i++) { const dd = i * 3; ps += (i ? 'L' : 'M') + f1(gx + dd / 360 * gw) + ' ' + f1(gy - sind(dd) * gh); }
    s += seg(gx, gy, gx + gw, gy, 'var(--ink)', 1) + `<path d="${ps}" fill="none" stroke="var(--amt)" stroke-width="2.2"/>` + FD.bracket(gx, gx + gw, gy + gh + 18, 'period: 360° or 2π', {below: true, size: n ? 10 : 12}) + seg(gx + gw / 4, gy, gx + gw / 4, gy - gh, 'var(--rate)', 1.4, '3 3') + txt(gx + gw / 4 + 5, gy - gh / 2, 'amplitude', {size: n ? 10 : 12, fill: 'var(--rate)'});
    const tx = n ? 12 : W * .7, ty = n ? H * .7 : H * .3, rh = n ? 20 : 30;
    [['unit circle: radius 1', 'var(--ink)'], ['(cos θ, sin θ)', 'var(--amt)'], ['radian: arc ÷ radius', 'var(--fam)'], ['sine wave', 'var(--amt)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: c}));
    read = cell('Circle of radius 1', 'unit circle') + cell('Point', '(cos, sin)') + cell('One repeat', 'period', true) + cell('Half the swing', 'amplitude');
    label = 'A unit circle with the point cos theta, sin theta, beside one repeat of a sine wave marked with its period and amplitude.';
  }
  return {svg: s, read, label};
};
function wrapText(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '309', title: 'Going round and round', real: 'Unit circle and waves',
  intro: 'Follow one seat on a turning wheel and write down its height. The numbers rise and fall in a smooth, repeating wave. That wave is the sine from 308, set free to go all the way round.',
  remember: ['308', 'A 5 m ladder leans at 30° to the ground. How high does it reach? (sin 30° = 0.5)', [['2.5 m', 1], ['1.5 m', 0], ['4.3 m', 0]], 'Up = slant × sin: 5 × 0.5 = 2.5 m. Today the ladder becomes a spoke that keeps turning.'],
  cards: [
    ['wheel', 'hook', 1.6, 'The scene', 'Watch one seat', '<p>The county fair has put up a Ferris wheel at the edge of the field: 20 m across, hub 12 m up, one turn a minute.</p><p>Follow the red seat and plot its height every second. Up, over, down, round again: a smooth repeating wave.</p>'],
    ['wheel', 'guess', 1, 'Your guess first', 'Steady wheel, steady climb?', '<p>The wheel turns at a steady speed: 30° every 5 seconds. The red seat starts at the bottom.</p><p>Does the seat\'s height go up by the same amount every 5 seconds?</p>', {id: 'rise', correct: 'side', opts: [['steady', 'Yes, the same each time'], ['side', 'No: slow at the bottom, fastest at the side'], ['bottom', 'No: fastest at the bottom']], ok: 'Yes. 1.34 m, then 3.66, then 5.00: the climb is fastest at the side.', no: 'Not quite. It climbs 1.34 m, then 3.66, then 5.00: slow at the bottom, fastest at the side.'}],
    ['wheel', 'reveal', 1.4, 'Fast in the middle', 'Equal turns, unequal climbs', '<p>From the bottom, the seat is moving sideways, so a 30° turn barely lifts it: 1.34 m. At the side it moves straight up: 5.00 m for the same turn.</p><p>Then it slows again toward the top. That easing in and out is what makes the wave smooth instead of a zigzag.</p>'],
    ['circ', 'unit', 1.4, 'Past 90°', 'A circle of radius 1', '<p>Shrink the wheel to radius 1 and measure from the middle. A point at angle θ is cos θ across and sin θ up, the same ratios as 308.</p><p>Now keep going past 90°. Left of the middle, across is negative; below it, up is negative. The ratios work all the way round.</p>'],
    ['circ', 'wave', 1.3, 'Unroll it', 'The sine wave', '<p>Let the point go round and plot its up value against the angle. That is the sine wave: up to 1 at 90°, back to 0 at 180°, down to −1 at 270°, home at 360°.</p><p>The across value draws the same wave, a quarter turn earlier: the cosine.</p>'],
    ['circ', 'radian', 1.3, 'Measuring a turn', 'Radians', '<p>Degrees split a turn into 360 parts, a number chosen long ago. A more natural ruler: bend the radius around the rim. That much turn is 1 radian, about 57.3°.</p><p>Half a turn is π radii of rim (303!), so 180° = π radians, and a full turn is 2π ≈ 6.28.</p>'],
    ['circ', 'try', 1.3, 'Try it', 'Where is the seat?', '<p>Before you scroll: hub 12 m up, radius 10 m. A third of a turn (120°) after leaving the bottom, how high is the red seat?</p><p>Height = 12 − 10 × cos 120° = 12 − 10 × (−0.5) = 17 m: above the hub, on the way to the top.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'Naming the radian', '<p>Roger Cotes measured angles as arc ÷ radius by 1714. The word came much later: James Thomson printed "radian" in exam questions at Queen\'s College, Belfast, in 1873.</p><p>Calculus is why it stuck: with radians, the rules for sine and cosine come out clean.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Repeating isn\'t always a sine', '<p>A lighthouse blinks on, off, on: it repeats, but it jumps. That square wave is not a sine wave, and no single wheel draws it.</p><p>Stack up several sine waves of different speeds, though, and they start to copy it. 509 Building waves from waves is all about that.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Unit circle, sine wave', '<p>A circle of radius 1 centred at the middle is the <b>unit circle</b>; the point at angle θ is <b>(cos θ, sin θ)</b>. Arc ÷ radius measures angle in <b>radians</b>. The wave is a <b>sine wave</b>; one full repeat is its <b>period</b> (360° or 2π), and half its swing from top to bottom is its <b>amplitude</b>.</p>']
  ],
  sheets: [['wheel', '309A'], ['circ', '309B'], ['hist', '309C']],
  prac: [
    ['Where is the point at 150° on the unit circle?', ['Across = cos 150° ≈ −0.87 (left of the middle).', 'Up = sin 150° = 0.5 (above it).', 'The point is about <b>(−0.87, 0.5)</b>.']],
    ['How many radians is a quarter turn?', '<b>π/2 ≈ 1.57 radians.</b> A full turn is 2π, so a quarter is 2π ÷ 4.'],
    ['The fair\'s wheel (hub 12 m, radius 10 m) turns once a minute. How high is a seat 15 seconds after leaving the bottom?', '<b>12 m.</b> 15 s is a quarter turn, 90°: 12 − 10 × cos 90° = 12 − 0 = 12, level with the hub.']
  ],
  names: [['A circle of radius 1 around the middle', 'The unit circle.'], ['The point at angle θ', '(cos θ, sin θ).'], ['Arc ÷ radius', 'The angle in radians; 180° = π radians.'], ['The up-and-down wave', 'A sine wave (the across one is a cosine wave).'], ['One full repeat', 'The period.'], ['Half the swing, top to bottom', 'The amplitude.']],
  sources: [
    ['Moore (2014), Quantitative reasoning and the sine function: the case of Zac', 'https://www.nctm.org/Publications/journal-for-research-in-mathematics-education/2014/Vol45/Issue1/Quantitative-Reasoning-and-the-Sine-Function_-The-Case-of-Zac/'],
    ['Hobson (2017): how experts graph a Ferris wheel cart\'s height, cutting the wheel into equal arcs', 'https://openscholar.uga.edu/record/9765/files/hobson_natalie_l_201708_ma.pdf'],
    ['Johnson, McClintock & Hornbein: Ferris wheel and filling-bottle tasks', 'https://link.springer.com/article/10.1007/s11858-017-0866-4'],
    ['Earliest known uses of the word "radian" (Thomson, 1873; Muir, 1874)', 'https://mathshistory.st-andrews.ac.uk/Miller/mathword/r/'],
    ['Radian: history, and Roger Cotes in 1714', 'https://en.wikipedia.org/wiki/Radian']
  ],
  outro: 'Next door: 806 Back and forth finds this wave in springs and pendulums, 807 Ripples that travel sends it across water and air, 509 Building waves from waves stacks sines into any repeating shape, and 606 Numbers with a turn makes the turn itself a number.'
};
buildPage(PAGE);
