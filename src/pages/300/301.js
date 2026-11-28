/* ---------- 301 Points, lines, angles: scenes ---------- */
const S = {};
const deg = v => Math.round(v) + '°';
const kind = a => a < 89.5 ? 'acute' : a < 90.5 ? 'right' : a < 179.5 ? 'obtuse' : a < 180.5 ? 'straight' : 'reflex';
const pathLen = pts => pts.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

S.field = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14, gy = H * .74; let s = FD.HATCH, read = '', label = '';
  if (step === 'hook') {
    const wl = lerp(gy - H * .2, gy + 30, ease(p / .4)), st = ease((p - .4) / .15), sag = lerp(40, 0, ease((p - .62) / .22));
    s += FD.ground(W, gy) + FD.water(W, gy + H * .12, H, p * .3, 2) + txt(W - 14, H - 12, 'the Nile', {anchor: 'end', size: sz, fill: 'var(--rate)'});
    const ax = W * .18, bx = W * .82;
    if (st > 0) s += FD.stake(ax, gy, 46 * st, {label: 'A', op: st}) + FD.stake(bx, gy, 46 * st, {label: 'B', op: st});
    if (p > .55) s += FD.string(ax, gy - 20, bx, gy - 20, {sag});
    if (p > .55) s += FD.surveyor(ax - (n ? 24 : 34), gy, n ? 52 : 70) + FD.surveyor(bx + (n ? 24 : 34), gy, n ? 52 : 70, {point: true});
    if (wl < gy + 20) s += FD.water(W, wl, H, p, 3);
    s += txt(W / 2, H * .12, p < .4 ? 'The flood covers the field…' : p < .6 ? '…and washes the boundary marks away' : sag > 1 ? 'pull the rope tight…' : 'a straight boundary: A to B', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    const L0 = bx - ax, Ls = L0 * (1 + 8 / 3 * (sag / L0) ** 2);
    read = cell('Stakes', st > .5 ? '2' : '0') + cell('Rope', sag > 1 ? 'slack' : 'tight', true) + cell('Rope used', p > .55 ? fmt(Ls / L0 * 100, 0) + '%' : '…') + cell('Geometry means', 'earth measuring');
    label = 'Floodwater drains from a field; surveyors drive two stakes and pull a rope tight between them to mark a straight boundary.';
  } else if (step === 'point') {
    const cx = W * .25, k = clamp(p / .75) * 3, lv = Math.min(3, Math.floor(k + 1e-6));
    s += FD.ground(W, gy) + FD.stake(cx, gy, 60, {label: 'A'});
    const rs = [0, 1, 2, 3].map(i => Math.min(W * .095, H * .16));
    const boxes = [['stake', 1], ['tack', 4], ['ink dot', 16], [n ? 'a point' : 'a point: no size', 64]];
    for (let i = 1; i <= lv; i++) {
      const bx = W * .25 + i * W * .2, by = H * .36, r = rs[i];
      s += `<circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(r)}" fill="var(--sheet)" stroke="var(--quiet)" stroke-width="1.4"/>`;
      s += i < 3 ? dot(bx, by, 'var(--ink)', [0, 9, 4][i]) : `<path d="M${f1(bx - 10)} ${f1(by)}L${f1(bx + 10)} ${f1(by)}M${f1(bx)} ${f1(by - 10)}L${f1(bx)} ${f1(by + 10)}" stroke="var(--amt)" stroke-width="1.2"/>`;
      s += txt(bx, by + r + 20, boxes[i][0], {anchor: 'middle', size: n ? 11 : 13, fill: i === 3 ? 'var(--amt)' : 'var(--quiet)'});
      const px = i === 1 ? cx : W * .25 + (i - 1) * W * .2, py = i === 1 ? gy : H * .36;
      s += seg(px + (i === 1 ? 4 : rs[i - 1]), py - (i === 1 ? 4 : 0), bx - r, by, 'var(--quiet)', 1, '3 4');
    }
    read = cell('Zoom', ['×1', '×10', '×100', '×1000'][lv]) + cell('What you see', boxes[lv][0].split(':')[0], true) + cell('A point has', 'a place') + cell('Size', 'none');
    label = 'Zooming in on the foot of a stake: a tack, then an ink dot, then a point with no size at all.';
  } else if (step === 'line') {
    const xs = [W * .3, W * .6], ys = [H * .24, H * .48, H * .72], k = ease(p / .7);
    const row = (y, nm, kind2) => {
      let g = FD.stake(xs[0], y, 28, {label: 'A', flag: false, size: 13}) + FD.stake(xs[1], y, 28, {label: 'B', flag: false, size: 13});
      if (kind2 === 'seg') g += seg(xs[0], y, xs[0] + (xs[1] - xs[0]) * k, y, 'var(--amt)', 2.4);
      if (kind2 === 'ray') g += seg(xs[0], y, lerp(xs[0], W - 14, k), y, 'var(--amt)', 2.4) + (k > .98 ? FD.ray(W - 40, y, 0, 26, {col: 'var(--amt)', w: 2.4}) : '');
      if (kind2 === 'line') g += seg(lerp(xs[0], 14, k), y, lerp(xs[1], W - 14, k), y, 'var(--amt)', 2.4) + (k > .98 ? FD.ray(W - 40, y, 0, 26, {col: 'var(--amt)', w: 2.4}) + FD.ray(40, y, 180, 26, {col: 'var(--amt)', w: 2.4}) : '');
      return g + txt(14, y - 30, nm, {size: sz, fill: 'var(--quiet)'});
    };
    s += row(ys[0], 'stops at both stakes', 'seg') + row(ys[1], 'starts at A, runs on past B', 'ray') + row(ys[2], 'runs on forever both ways', 'line');
    read = cell('A to B', 'segment') + cell('From A on', 'ray') + cell('Both ways', 'line', true) + cell('Two points fix', 'one line');
    label = 'Three strings through stakes A and B: one stops at both, one starts at A and runs on, one runs on both ways.';
  } else if (step === 'shortest') {
    const ax = W * .14, bx = W * .86, y = H * .5, k = ease(p / .6);
    const wig = (amp, f) => { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([lerp(ax, bx, t), y + amp * Math.sin(t * Math.PI * f) * Math.sin(t * Math.PI)]); } return pts; };
    const paths = [[wig(H * .22, 1), 'var(--quiet)'], [wig(H * .12, 5), 'var(--rate)'], [wig(0, 1), 'var(--amt)']];
    paths.forEach(([pts, c], i) => { const m = Math.max(2, Math.round(pts.length * k)); s += `<path d="M${pts.slice(0, m).map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}" fill="none" stroke="${c}" stroke-width="${i === 2 ? 2.6 : 1.6}"${i < 2 ? ' stroke-dasharray="5 4"' : ''}/>`; });
    s += FD.stake(ax, y, 30, {label: 'A', flag: false}) + FD.stake(bx, y, 30, {label: 'B', flag: false});
    const L = paths.map(([pts]) => pathLen(pts)), base = L[2];
    s += txt(W / 2, H * .9, 'the tight string is the shortest way from A to B', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)', op: k});
    read = cell('Wide curve', fmt(L[0] / base * 100, 0) + '%') + cell('Wiggles', fmt(L[1] / base * 100, 0) + '%') + cell('Straight', '100%', true) + cell('So straight', 'is shortest');
    label = 'Three paths from A to B: a wide curve, a wiggly path and a straight string, which is the shortest.';
  }
  return {svg: s, read, label};
};

S.scope = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'turn' || step === 'degrees') {
    const vx = W * .42, vy = H * .62, L = Math.min(W * .42, H * .5), a1 = 10;
    const a2 = step === 'turn' ? lerp(a1, 75, ease((p - .1) / .6)) : lerp(0, 360, ease((p - .05) / .75));
    s += FD.ground(W, vy + 2, {step: 50});
    if (step === 'turn') {
      const [sx, sy] = FD.at(vx, vy, a1, L), [tx, ty] = FD.at(vx, vy, 75, L * .9);
      s += FD.stake(sx, sy, 26, {label: 'A', size: 13}) + FD.stake(tx, ty, 26, {label: 'B', size: 13});
      s += seg(vx, vy, sx, sy, 'var(--ink)', 1.4, '4 4') + FD.arc(vx, vy, L * .35, a1, a2, {label: deg(a2 - a1)});
      s += FD.ray(vx, vy, a2, L * .82, {col: 'var(--amt)', arrow: false, dash: '2 5'}) + FD.theodolite(vx, vy, n ? 54 : 70, a2);
      read = cell('From', 'stake A') + cell('Turned', deg(a2 - a1), true) + cell('Toward', a2 > 74 ? 'stake B' : '…') + cell('Angle is', 'the turn');
      label = `The surveyor's scope turns from stake A toward stake B: ${deg(a2 - a1)} so far.`;
    } else {
      s += seg(vx, vy, vx + L * .9, vy, 'var(--ink)', 2) + FD.arc(vx, vy, L * .3, 0, a2, {label: a2 > 3 ? deg(a2) : null, fill: .12});
      [90, 180, 270].forEach(m => { if (a2 >= m - .5) { const [mx, my] = FD.at(vx, vy, m, L * .55); s += seg(vx, vy, mx, my, 'var(--quiet)', 1, '3 4') + txt(mx, my + (m === 270 ? 18 : -8), m === 90 ? 'quarter turn 90°' : m === 180 ? 'half turn 180°' : '270°', {anchor: m === 180 ? 'start' : 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'}); } });
      if (a2 >= 89.5) s += FD.square(vx, vy, 0, 14);
      s += FD.ray(vx, vy, a2, L * .82, {col: 'var(--amt)', arrow: false}) + FD.theodolite(vx, vy, n ? 54 : 70, a2);
      read = cell('Turned', deg(a2), true) + cell('Kind', a2 < 1 ? '—' : a2 >= 359.5 ? 'full turn' : kind(a2)) + cell('Right angle', '90°') + cell('Full turn', '360°');
      label = `The scope sweeps a full turn; it has turned ${deg(a2)}.`;
    }
  } else if (step === 'guess' || step === 'arms') {
    const rev = step === 'arms', k = rev ? ease((p - .1) / .45) : 0;
    const cxA = W * .27, cxB = W * .73, cy = H * .62;
    const LA = lerp(Math.min(W * .22, H * .5), Math.min(W * .1, H * .22), k), LB = lerp(Math.min(W * .1, H * .22), Math.min(W * .22, H * .5), k);
    const A = 35, B = 50;
    s += seg(cxA - LA * .3, cy, cxA + LA, cy, 'var(--ink)', 2.2) + FD.ray(cxA - LA * .3, cy, A, LA * 1.3, {arrow: false, w: 2.2});
    s += seg(cxB - LB * .3, cy, cxB + LB, cy, 'var(--ink)', 2.2) + FD.ray(cxB - LB * .3, cy, B, LB * 1.3, {arrow: false, w: 2.2});
    s += txt(cxA, H * .9, 'A', {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--ink)'}) + txt(cxB, H * .9, 'B', {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--ink)'});
    s += FD.arc(cxA - LA * .3, cy, 26, 0, A, {label: rev && p > .6 ? '35°' : null, size: sz}) + FD.arc(cxB - LB * .3, cy, 26, 0, B, {label: rev && p > .6 ? '50°' : null, size: sz});
    if (rev && p > .6) s += FD.protractor(cxB - LB * .3, cy, n ? 50 : 70, 0, {op: .8, labels: !n});
    if (rev) {
      const gv = G['301-arms'];
      if (gv === 'A' || gv === 'same') s += txt(W / 2, H * .12, gv === 'A' ? 'Longer arms, same opening: arm length is not the angle.' : 'Same? Lay a protractor on each: 35° and 50°.', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)'});
      else s += txt(W / 2, H * .12, 'Swap the arm lengths: A is still 35°, B is still 50°.', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--ink)'});
      read = cell('Angle A', p > .6 ? '35°' : '?') + cell('Angle B', p > .6 ? '50°' : '?', true) + cell('Longer arms', k > .5 ? 'now B' : 'A') + cell('Bigger turn', 'B');
      label = 'Angle A opens 35 degrees and angle B opens 50 degrees; swapping their arm lengths changes nothing.';
    } else {
      read = cell('Angle A', 'long arms') + cell('Angle B', 'short arms') + cell('Bigger angle?', '?', true) + cell('Measure', 'the turn');
      label = 'Two angles: A with long arms, B with short arms.';
    }
  }
  return {svg: s, read, label};
};

S.cross = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'straight' || step === 'cross') {
    const cx = W / 2, cy = H * .55, L = Math.min(W * .42, H * .42), t = step === 'straight' ? lerp(30, 140, ease((p - .1) / .65)) : lerp(25, 75, (1 - Math.cos(clamp((p - .05) / .8) * Math.PI * 2)) / 2 * 1);
    s += seg(cx - L, cy, cx + L, cy, 'var(--wood)', 3) + FD.fence(cx - L, cy + 26, cx + L, cy + 26, {gap: 50});
    if (step === 'straight') {
      s += FD.ray(cx, cy, t, L * .9, {col: 'var(--amt)'}) + FD.arc(cx, cy, L * .28, 0, t, {label: deg(t), col: 'var(--amt)'}) + FD.arc(cx, cy, L * .22, t, 180, {label: deg(180 - t), col: 'var(--rate)'});
      s += txt(cx, H * .12, `${deg(t)} + ${deg(180 - t)} = 180°`, {anchor: 'middle', size: n ? 17 : 22, fill: 'var(--ink)'});
      read = cell('Left of string', deg(180 - t)) + cell('Right of string', deg(t)) + cell('Together', '180°', true) + cell('Why', 'half a turn');
      label = `A string meets a straight fence; the two angles are ${deg(t)} and ${deg(180 - t)}, always 180 degrees together.`;
    } else {
      const [ax, ay] = FD.at(cx, cy, t, L), [bx, by] = FD.at(cx, cy, t + 180, L);
      s += seg(ax, ay, bx, by, 'var(--amt)', 2.4) + dot(cx, cy, 'var(--ink)', 4);
      s += FD.arc(cx, cy, L * .26, 0, t, {label: deg(t), col: 'var(--amt)'}) + FD.arc(cx, cy, L * .26, 180, 180 + t, {label: deg(t), col: 'var(--amt)'});
      s += FD.arc(cx, cy, L * .2, t, 180, {label: deg(180 - t), col: 'var(--rate)', fill: .1}) + FD.arc(cx, cy, L * .2, 180 + t, 360, {label: deg(180 - t), col: 'var(--rate)', fill: .1});
      s += txt(cx, H * .12, 'opposite angles stay equal as the string turns', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
      read = cell('Orange pair', `${deg(t)} = ${deg(t)}`, true) + cell('Blue pair', `${deg(180 - t)} = ${deg(180 - t)}`) + cell('Neighbours add to', '180°') + cell('All four', '360°');
      label = `Two crossing strings: opposite angles ${deg(t)} and ${deg(t)}, ${deg(180 - t)} and ${deg(180 - t)}.`;
    }
  } else if (step === 'triangle') {
    const P = [[W * .18, H * .5], [W * .78, H * .5], [W * .52, H * .14]];
    const ang = (i) => { const [x, y] = P[i], [x1, y1] = P[(i + 1) % 3], [x2, y2] = P[(i + 2) % 3]; const a1 = Math.atan2(-(y1 - y), x1 - x) * 180 / Math.PI, a2 = Math.atan2(-(y2 - y), x2 - x) * 180 / Math.PI; let lo = a1, d = ((a2 - a1) % 360 + 360) % 360; if (d > 180) { lo = a2; d = 360 - d; } return [lo, d]; };
    const As = [0, 1, 2].map(ang), k = ease((p - .15) / .55);
    s += `<path d="M${P.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}Z" fill="var(--grn)" fill-opacity=".08" stroke="var(--ink)" stroke-width="2"/>`;
    P.forEach(q => s += FD.stake(q[0], q[1], 22, {flag: false}));
    const base = [W / 2, H * .84], cols = ['var(--amt)', 'var(--rate)', 'var(--yel)'], r = Math.min(W, H) * .09;
    s += seg(base[0] - r * 2.6, base[1], base[0] + r * 2.6, base[1], 'var(--ink)', 1.6);
    let start = 0;
    [1, 2, 0].forEach(i => {
      const [lo, d] = As[i], x = lerp(P[i][0], base[0], k), y = lerp(P[i][1], base[1], k), a0 = lerp(lo, start, k);
      s += FD.arc(x, y, r, a0, a0 + d, {col: cols[i], fill: .35, label: k > .9 ? deg(d) : null, size: n ? 11 : 13});
      start += d;
    });
    const tot = As.reduce((t, a) => t + a[1], 0);
    s += txt(W / 2, H * .97, k > .95 ? `${As.map(a => deg(a[1])).join(' + ')} = ${deg(tot)}` : 'tear off the three corners…', {anchor: 'middle', size: n ? 12 : 15, fill: k > .95 ? 'var(--amt)' : 'var(--quiet)'});
    read = As.map((a, i) => cell(`Corner ${'ABC'[i]}`, deg(a[1]))).join('') + cell('Together', k > .95 ? deg(tot) : '…', true);
    label = `A triangular plot with corners ${As.map(a => deg(a[1])).join(', ')}; torn off and lined up they make a straight line, 180 degrees.`;
  } else if (step === 'globe') {
    const cx = W / 2, cy = H * .5, R = Math.min(W * .32, H * .38), k = ease((p - .1) / .6);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" fill="var(--rate)" fill-opacity=".08" stroke="var(--ink)" stroke-width="1.6"/>`;
    s += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(R)}" ry="${f1(R * .28)}" fill="none" stroke="var(--quiet)" stroke-width="1.2"/>`;
    const N = [cx, cy - R], E1 = [cx - R * .7, cy + R * .2], E2 = [cx + R * .7, cy + R * .2];
    const mer = (e) => `<path d="M${f1(N[0])} ${f1(N[1])}Q${f1((N[0] + e[0]) / 2 + (e[0] - cx) * .55)} ${f1((N[1] + e[1]) / 2 - R * .05)} ${f1(e[0])} ${f1(e[1])}" fill="none" stroke="var(--amt)" stroke-width="2.2"/>`;
    s += mer(E1) + mer(E2) + `<path d="M${f1(E1[0])} ${f1(E1[1])}Q${f1(cx)} ${f1(cy + R * .34)} ${f1(E2[0])} ${f1(E2[1])}" fill="none" stroke="var(--amt)" stroke-width="2.2"/>`;
    const sq = (x, y, a) => FD.square(x, y, a, 11);
    if (k > .3) s += sq(E1[0], E1[1], 0) + sq(E2[0], E2[1], 90) + txt(E1[0] - 10, E1[1] + 22, '90°', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) + txt(E2[0] + 10, E2[1] + 22, '90°', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    if (k > .6) s += FD.arc(N[0], N[1], 20, 225, 315, {col: 'var(--amt)'}) + txt(N[0], N[1] - 10, 'North Pole: 90°', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    s += txt(cx, H * .95, k > .9 ? '90° + 90° + 90° = 270°' : 'walk down, along the equator, and back up', {anchor: 'middle', size: n ? 13 : 16, fill: k > .9 ? 'var(--amt)' : 'var(--quiet)'});
    read = cell('At the equator', '90° and 90°') + cell('At the pole', k > .6 ? '90°' : '…') + cell('Triangle total', k > .9 ? '270°' : '…', true) + cell('Flat field', '180°');
    label = 'A triangle on a globe from the North Pole down to the equator and back has three right angles: 270 degrees.';
  } else if (step === 'names') {
    const cx = W * .4, cy = H * .6, L = Math.min(W * .4, H * .45);
    s += FD.ray(cx, cy, 0, L, {}) + FD.ray(cx, cy, 52, L * .9, {}) + FD.arc(cx, cy, 34, 0, 52, {label: 'angle', size: sz});
    s += dot(cx, cy, 'var(--amt)', 5) + txt(cx - 10, cy + 22, 'vertex', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    s += txt(cx + L * .7, cy + 22, 'ray', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    const py1 = H * .16, px = W * .08;
    s += seg(px, py1, px + W * .34, py1, 'var(--ink)', 2) + seg(px, py1 + 22, px + W * .34, py1 + 22, 'var(--ink)', 2) + txt(px + W * .17, py1 + 44, 'parallel: never meet', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    const qx = W * .76, qy = H * .2;
    s += seg(qx - W * .12, qy, qx + W * .12, qy, 'var(--ink)', 2) + seg(qx, qy - H * .1, qx, qy + H * .1, 'var(--ink)', 2) + FD.square(qx, qy, 0, 11) + txt(qx, qy + H * .1 + 18, 'perpendicular', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    read = cell('Corner point', 'vertex') + cell('Under 90°', 'acute') + cell('Exactly 90°', 'right', true) + cell('90° to 180°', 'obtuse');
    label = 'An angle labelled with its vertex and rays, beside a pair of parallel lines and a pair of perpendicular lines.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '301', title: 'Points, lines, angles', real: 'Basic geometry',
  intro: 'Every drawing, map and building plan is made of three parts: places, straight paths between them, and how much you turn. Here they are in the field where geometry got its name.',
  remember: ['001', 'Robert Recorde chose two parallel lines for the equals sign in 1557. Why?', [['They look like a balance', 0], ['No two things can be more equal', 1], ['They were the letter E on its side', 0]], 'His words: "noe 2 thynges can be moare equalle." Two lines the same length that never meet. Today those lines get their real name: parallel.'],
  cards: [
    ['field', 'hook', 1.6, 'The scene', 'After the flood', '<p>Every year the Nile flooded and washed away the stakes marking whose field was whose. The Greek writer Herodotus was told that officials then re-measured the land, and that geometry grew from that work.</p><p>The word means "earth measuring." First job: two stakes and a rope pulled tight.</p>'],
    ['field', 'point', 1.3, 'A place, no size', 'The point', '<p>A stake marks a spot, but it isn\'t the spot. Zoom in on its tip: a tack, an ink dot, smaller, smaller.</p><p>A <b>point</b> is a place with no size at all. Euclid put it this way around 300 BCE: "A point is that which has no part."</p>'],
    ['field', 'line', 1.3, 'Straight paths', 'Stops, starts, or runs forever', '<p>Tie a string from stake A to stake B: it stops at both. Sight from A through B and on: it starts at A and never stops. Picture it running both ways forever.</p><p>Through any two points there\'s exactly one straight line.</p>'],
    ['field', 'shortest', 1.2, 'Why pull it tight', 'Straight is shortest', '<p>Any slack in the rope makes it longer. Pulled tight, it takes the shortest way from A to B.</p><p>That\'s how the rope stretchers made straight boundaries with no ruler at all.</p>'],
    ['scope', 'turn', 1.4, 'Angles are turns', 'How far you turn', '<p>Stand at a corner with a sighting scope. Aim at stake A, then swing round to stake B. The <b>angle</b> is how far you turned.</p><p>Not how long the strings are. Not how far away the stakes are. Just the turn.</p>'],
    ['scope', 'degrees', 1.5, 'Counting the turn', 'A full turn is 360°', '<p>Split a full turn into 360 steps called <b>degrees</b>. A quarter turn is 90°, a fence\'s square corner. A half turn is 180°, a straight line.</p><p>360 comes from Babylonian astronomers. No one knows exactly why, but it splits evenly many ways.</p>'],
    ['scope', 'guess', 1, 'Your guess first', 'Which angle is bigger?', '<p>Angle A has long arms. Angle B has short arms. Which angle is bigger?</p>', {id: 'arms', correct: 'B', opts: [['A', 'A'], ['B', 'B'], ['same', 'The same']], ok: 'Yes. B turns 50°, A only 35°. Arm length has nothing to do with it.', no: 'Not quite. B is bigger: it turns 50°, A only 35°. The long arms on A fool the eye.'}],
    ['scope', 'arms', 1.5, 'Long arms fool the eye', 'Arm length isn\'t the angle', '<p>Swap the arm lengths: A is still 35°, B still 50°. A protractor settles it.</p><p>Students often judge longer-armed angles as bigger, and in lab tests adults\' eyes do too. Measure the turn, not the arms.</p>'],
    ['cross', 'straight', 1.3, 'Try it', 'A string meets a fence', '<p>Before you scroll: a string meets a straight fence at 65° on one side. What\'s on the other side?</p><p>The two angles share a half turn, so they always add to 180°. Answer: 115°.</p>', null, 'try'],
    ['cross', 'cross', 1.3, 'Crossing strings', 'Opposite angles match', '<p>Cross two strings and you get four angles. Turn one string: the angles across from each other always stay equal.</p><p>Each pair of neighbours makes a straight line, so neighbours add to 180°.</p>'],
    ['cross', 'triangle', 1.5, 'Three corners', 'A triangle adds to 180°', '<p>Stake out any three-sided plot. Tear off its three corners and lay them side by side: they always make a straight line.</p><p>Every triangle\'s angles add to 180°, a half turn. Euclid proved it about 2,300 years ago.</p>'],
    ['cross', 'globe', 1.3, 'Where the picture stops', 'On a round Earth', '<p>All this holds on a flat field. On a globe, walk from the North Pole down to the equator, turn 90°, go a quarter of the way round, turn 90°, and walk back up.</p><p>Three right angles: 270°. Curved surfaces change the rules; one field is flat enough not to notice.</p>'],
    ['cross', 'names', 1.1, 'Now the real names', 'Basic geometry', '<p>The corner point of an angle is its <b>vertex</b>. Under 90° is <b>acute</b>, exactly 90° is a <b>right angle</b>, between 90° and 180° is <b>obtuse</b>. Lines that never meet are <b>parallel</b>; lines that cross at 90° are <b>perpendicular</b>.</p>']
  ],
  sheets: [['field', '301A'], ['scope', '301B'], ['cross', '301C']],
  prac: [
    ['Two strings cross. One angle is 70°. Find the other three.', ['The angle next to it shares a straight line: 180 − 70 = 110°.', 'Opposite angles match: 70° across from 70°, 110° across from 110°.', 'The four angles: <b>70°, 110°, 70°, 110°</b> (they add to 360°).']],
    ['A triangular plot has corners of 50° and 65°. What is the third corner?', '<b>65°.</b> 180 − 50 − 65 = 65. Two equal corners, so two equal sides too.'],
    ['From north, the scope turns 35° to stake A and 160° to stake B. What angle is between the stakes, and what kind is it?', '<b>125°, obtuse.</b> How far apart is a subtraction (101): 160 − 35 = 125, between 90° and 180°.']
  ],
  names: [['A place with no size', 'A point.'], ['Stops at both ends / starts at one / runs forever', 'A segment, a ray, a line.'], ['How far you turn between two rays', 'An angle, measured in degrees.'], ['The corner point', 'The vertex.'], ['Under 90°, exactly 90°, 90° to 180°, exactly 180°', 'Acute, right, obtuse, straight.'], ['Angles on a straight line', 'Supplementary angles: they add to 180°.'], ['Angles across from each other', 'Vertical (opposite) angles: always equal.'], ['Never meet / cross at 90°', 'Parallel / perpendicular.']],
  sources: [
    ['Herodotus, Histories 2.109: land re-measured after the flood', 'https://cts.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/2.108.4-2.110.1'],
    ['Egyptian geometry and the rope stretchers', 'https://en.wikipedia.org/wiki/Egyptian_geometry'],
    ['Euclid, Elements Book I definitions (Heath translation)', 'https://www.maths.tcd.ie/~dwilkins/Euclid/Elements_Heath1908/BookI/EuclidElementsBk01Definitions_Heath1908.php'],
    ['Euclid, Elements Book I (Joyce), including I.32: a triangle\'s angles make two right angles', 'https://mathcs.clarku.edu/~djoyce/elements/bookI/bookI.html'],
    ['History Today, why a circle has 360 degrees', 'https://www.historytoday.com/archive/history-matters/why-circle-has-360-degrees'],
    ['The effects of angle arm length on judgments of angle magnitude', 'https://researchers.mq.edu.au/en/publications/the-effects-of-angle-arm-length-on-judgments-of-angle-magnitude-a/'],
    ['Students\' angle misconceptions, including "longer arms, bigger angle"', 'https://ijres.net/index.php/ijres/article/view/210/pdf'],
    ['Spherical geometry: triangles with more than 180°', 'https://en.wikipedia.org/wiki/Spherical_geometry']
  ],
  outro: 'Next door: 302 Right triangles, 303 Round things, 304 How much space and 305 A grid for the plane all start from these parts.'
};
buildPage(PAGE);
