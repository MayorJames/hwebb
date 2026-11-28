/* ---------- 310 Arrows with size and direction: scenes ---------- */
const S = {};
const len = (a, b) => Math.hypot(a, b);
const vs = (a, b) => `(${a < 0 ? '−' + (-a) : a}, ${b < 0 ? '−' + (-b) : b})`;
/* a field grid in metres-per-unit; returns mapping */
function fieldGrid(W, H, o) {
  const n = W < 520, padL = n ? 16 : 30, padR = n ? 14 : 24, padB = n ? 28 : 34, T = o.T || H * .12;
  const u = Math.min((W - padL - padR) / (o.x1 - o.x0), (H - T - padB) / (o.y1 - o.y0)), L = padL + ((W - padL - padR) - u * (o.x1 - o.x0)) / 2, B = H - padB - ((H - T - padB) - u * (o.y1 - o.y0)) / 2;
  const X = v => L + (v - o.x0) * u, Y = v => B - (v - o.y0) * u;
  let g = '';
  for (let v = o.x0; v <= o.x1; v++) g += seg(X(v), Y(o.y0), X(v), Y(o.y1), 'var(--ink)', .5, '', .25);
  for (let v = o.y0; v <= o.y1; v++) g += seg(X(o.x0), Y(v), X(o.x1), Y(v), 'var(--ink)', .5, '', .25);
  return {X, Y, u, g};
}
/* an arrow from grid point (a, b) by (dx, dy), drawn k of the way */
function arr(G, a, b, dx, dy, c, o = {}) {
  const k = o.k == null ? 1 : clamp(o.k); if (k <= 0) return '';
  const x1 = G.X(a), y1 = G.Y(b), x2 = G.X(a + dx * k), y2 = G.Y(b + dy * k), ang = Math.atan2(y2 - y1, x2 - x1), h = o.head || 11;
  let g = seg(x1, y1, x2, y2, c, o.w || 3, o.dash || '');
  if (k > .9 && Math.hypot(x2 - x1, y2 - y1) > 6) g += `<path d="M${f1(x2)} ${f1(y2)}L${f1(x2 - h * Math.cos(ang - .4))} ${f1(y2 - h * Math.sin(ang - .4))}L${f1(x2 - h * Math.cos(ang + .4))} ${f1(y2 - h * Math.sin(ang + .4))}Z" fill="${c}"/>`;
  if (o.label && k > .9) g += txt((x1 + x2) / 2 + (o.lx || 0), (y1 + y2) / 2 + (o.ly || -8), o.label, {anchor: 'middle', size: o.size || 14, fill: c});
  return g;
}

S.walk = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'hook') {
    const G = fieldGrid(W, H, {x0: 0, x1: 10, y0: 0, y1: 7}), legs = [[3, 4], [4, -2], [-1, 3]], k = clamp(p / .75) * 4;
    s += G.g + FD.stake(G.X(1), G.Y(1), 24, {label: 'start', size: sz});
    let a = 1, b = 1; legs.forEach(([dx, dy], i) => { s += arr(G, a, b, dx, dy, 'var(--rate)', {k: k - i, label: Math.round(len(dx, dy) * 10) + ' m', size: n ? 11 : 13}); a += dx; b += dy; });
    if (k > 3) s += arr(G, 1, 1, 6, 5, 'var(--amt)', {k: k - 3, w: 3.6, label: 'one arrow: start to finish', ly: 20}) + FD.stake(G.X(7), G.Y(6), 24, {label: 'finish', size: sz, flagCol: 'var(--amt)'});
    const d = len(6, 5) * 10;
    read = cell('Legs walked', Math.min(3, Math.floor(k + 1e-6))) + cell('Distance walked', Math.round((len(3, 4) + len(4, -2) + len(-1, 3)) * 10) + ' m') + cell('Start to finish', k > 3.9 ? d.toFixed(0) + ' m' : '…', true) + cell('As', '(6, 5)');
    label = 'A surveyor walks three legs across the field; one straight arrow joins the start to the finish.';
  } else if (step === 'same') {
    const G = fieldGrid(W, H, {x0: 0, x1: 10, y0: 0, y1: 7}), k = ease(p / .7);
    s += G.g;
    [[1, 1], [5, 2], [2, 4], [6, .5]].forEach(([a, b], i) => s += arr(G, a, b, 3, 2, i === 0 ? 'var(--amt)' : 'var(--rate)', {k: clamp(k * 4 - i), label: i === 0 ? '(3, 2)' : ''}));
    s += txt(W / 2, H * .08, 'same length, same direction: the same arrow', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    read = cell('Size', '√13 ≈ 3.6') + cell('Direction', 'up and right') + cell('Start point', 'doesn\'t matter', true) + cell('Written', '(3, 2)');
    label = 'Four copies of the same arrow, 3 across and 2 up, starting in different places.';
  } else if (step === 'add') {
    const G = fieldGrid(W, H, {x0: 0, x1: 8, y0: 0, y1: 6}), k = clamp(p / .7) * 3;
    s += G.g + arr(G, 1, 1, 4, 0, 'var(--rate)', {k, label: '(4, 0)', ly: 18}) + arr(G, 5, 1, 0, 3, 'var(--fam)', {k: k - 1, label: '(0, 3)', lx: 24, ly: 0}) + arr(G, 1, 1, 4, 3, 'var(--amt)', {k: k - 2, w: 3.6, label: '(4, 3)', lx: -18});
    if (k > 2.9) s += txt(W / 2, H * .08, '(4, 0) + (0, 3) = (4, 3): 5 long, not 7', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--amt)'});
    read = cell('First', '(4, 0): 4') + cell('Then', '(0, 3): 3') + cell('Sum', k > 2.9 ? '(4, 3)' : '…', true) + cell('Its length', k > 2.9 ? '5 (302)' : '…');
    label = 'Arrow 4 across then arrow 3 up, tip to tail: together they make one arrow 4 across and 3 up, 5 long.';
  } else if (step === 'order') {
    const G = fieldGrid(W, H, {x0: 0, x1: 9, y0: 0, y1: 6}), k = clamp(p / .7) * 2, A = [5, 1], B = [2, 4];
    s += G.g + arr(G, 1, 1, ...A, 'var(--rate)', {k, label: 'a'}) + arr(G, 6, 2, ...B, 'var(--fam)', {k, label: 'b', lx: 10}) + arr(G, 1, 1, ...B, 'var(--fam)', {k: k - 1, dash: '6 4', label: 'b', lx: -10}) + arr(G, 3, 5, ...A, 'var(--rate)', {k: k - 1, dash: '6 4', label: 'a', ly: -10});
    if (k > 1.9) s += arr(G, 1, 1, 7, 5, 'var(--amt)', {w: 3.6, label: 'a + b = b + a', lx: 30, ly: 14});
    read = cell('a then b', '(7, 5)') + cell('b then a', k > 1.9 ? '(7, 5)' : '…') + cell('Shape', 'parallelogram', true) + cell('Order', 'doesn\'t matter');
    label = 'Arrows a then b, or b then a, trace the two halves of a parallelogram and end at the same point.';
  }
  return {svg: s, read, label};
};

S.river = (W, H, step, p, G0) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'guess' || step === 'reveal') {
    const bankT = H * .2, bankB = H * .8, rev = step === 'reveal', x0 = W * .2;
    s += `<rect x="0" y="${f1(bankT)}" width="${W}" height="${f1(bankB - bankT)}" fill="var(--rate)" fill-opacity=".12"/>` + seg(0, bankT, W, bankT, 'var(--grn)', 2) + seg(0, bankB, W, bankB, 'var(--grn)', 2);
    for (let i = 0; i < 6; i++) { const yy = bankT + (bankB - bankT) * (i + .5) / 6, xx = ((p * 120 + i * 47) % (W + 60)) - 30; s += `<path d="M${f1(xx)} ${f1(yy)}l22 0l-6 -4M${f1(xx + 22)} ${f1(yy)}l-6 4" fill="none" stroke="var(--rate)" stroke-width="1.2" opacity=".5"/>`; }
    const sc = (bankB - bankT) / 3.4, G = {X: v => x0 + v * sc, Y: v => bankB - v * sc};
    s += arr(G, 0, 0, 0, 3, 'var(--fam)', {label: 'rowing 3 m/s', lx: n ? 58 : 70, ly: 0, size: sz}) + arr(G, 0, 0, 4, 0, 'var(--rate)', {label: 'current 4 m/s', ly: 22, size: sz});
    if (rev) {
      const k = clamp(p / .55); s += arr(G, 0, 0, 4, 3, 'var(--amt)', {k, w: 4, label: '5 m/s', lx: -16, ly: -10, size: sz + 2});
      const bx = G.X(4 * k), by = G.Y(3 * k); s += `<path d="M${f1(bx - 14)} ${f1(by)}L${f1(bx + 14)} ${f1(by)}L${f1(bx + 9)} ${f1(by + 7)}L${f1(bx - 9)} ${f1(by + 7)}Z" fill="var(--wood)" fill-opacity=".4" stroke="var(--ink)" stroke-width="1.2"/>`;
      const gv = G0['310-boat']; if (gv === '7' && k > .95) s += txt(W / 2, H * .94, '7 would need both pushes pointing the same way.', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'});
      if (k > .95) s += txt(W / 2, H * .12, `√(3² + 4²) = 5 m/s, drifting ${(Math.atan2(4, 3) * 180 / Math.PI).toFixed(0)}° downstream`, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'});
      read = cell('Rowing', '3 m/s across') + cell('Current', '4 m/s along') + cell('Actual', k > .95 ? '5 m/s' : '…', true) + cell('Not', '3 + 4 = 7');
      label = 'A boat rowing 3 metres per second across a river flowing at 4: its arrows add to a 5 metres per second arrow pointing downstream.';
    } else {
      s += `<path d="M${f1(x0 - 14)} ${f1(bankB)}L${f1(x0 + 14)} ${f1(bankB)}L${f1(x0 + 9)} ${f1(bankB + 7)}L${f1(x0 - 9)} ${f1(bankB + 7)}Z" fill="var(--wood)" fill-opacity=".4" stroke="var(--ink)" stroke-width="1.2"/>`;
      read = cell('Rowing', '3 m/s across') + cell('Current', '4 m/s along') + cell('Actual speed', '?', true) + cell('Two pushes', 'at right angles');
      label = 'A boat about to row across a river: 3 metres per second across, while the current flows at 4.';
    }
  } else if (step === 'parts') {
    const G = fieldGrid(W, H, {x0: 0, x1: 9, y0: 0, y1: 6}), k = clamp(p / .7) * 2, v = [6, 4];
    s += G.g + arr(G, 1, 1, ...v, 'var(--amt)', {w: 3.6, label: '(6, 4)', lx: -20});
    s += arr(G, 1, 1, 6, 0, 'var(--rate)', {k, label: 'east part 6', ly: 20, dash: '6 4'}) + arr(G, 7, 1, 0, 4, 'var(--fam)', {k: k - 1, label: 'north part 4', lx: 50, ly: 0, dash: '6 4'});
    s += txt(W / 2, H * .08, 'any arrow splits into an east part and a north part', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--ink)'});
    read = cell('Arrow', '(6, 4)') + cell('East part', 6) + cell('North part', k > 1.9 ? 4 : '…') + cell('Length', '√52 ≈ 7.2', true);
    label = 'The arrow 6 across and 4 up splits into an east part of 6 and a north part of 4.';
  } else if (step === 'scale') {
    const G = fieldGrid(W, H, {x0: -5, x1: 7, y0: -3, y1: 5}), k = clamp(p / .7) * 3;
    s += G.g + arr(G, 0, 0, 2, 1, 'var(--amt)', {w: 3.6, label: 'v', lx: -10, ly: -10});
    s += arr(G, 0, 1.6, 4, 2, 'var(--fam)', {k, label: '2v', ly: -10}) + arr(G, 0, -.6, -2, -1, 'var(--rate)', {k: k - 1, label: '−v', ly: 18}) + arr(G, 0, 3.2, 1, .5, 'var(--quiet)', {k: k - 2, label: '½v', ly: -10});
    read = cell('v', '(2, 1)') + cell('2v', '(4, 2)', true) + cell('−v', '(−2, −1)') + cell('½v', '(1, ½)');
    label = 'An arrow v, twice as long 2v, half as long, and minus v pointing the opposite way.';
  }
  return {svg: s, read, label};
};

S.sum = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'try') {
    const G = fieldGrid(W, H, {x0: 0, x1: 8, y0: 0, y1: 7}), legs = [[2, 3], [4, -1], [-1, 2]], k = clamp((p - .05) / .6) * 4;
    s += G.g; let a = 1, b = 1; legs.forEach(([dx, dy], i) => { s += arr(G, a, b, dx, dy, 'var(--rate)', {k: k - i, label: vs(dx, dy), size: n ? 11 : 13}); a += dx; b += dy; });
    if (k > 3) s += arr(G, 1, 1, 5, 4, 'var(--amt)', {k: k - 3, w: 3.6, label: '(5, 4)', lx: 20, ly: 18});
    read = cell('East parts', '2 + 4 − 1 = 5') + cell('North parts', '3 − 1 + 2 = 4') + cell('Sum', k > 3.9 ? '(5, 4)' : '…', true) + cell('How far', k > 3.9 ? '√41 ≈ 6.4' : '…');
    label = 'Three legs (2, 3), (4, −1) and (−1, 2) add part by part to one arrow (5, 4), about 6.4 long.';
  } else if (step === 'stevin') {
    const cx = W * .45, base = H * .82, Lb = Math.min(W * .62, H * 1.1), ang = 30 * Math.PI / 180, k = clamp(p / .7);
    const A = [cx - Lb / 2, base], B = [cx + Lb / 2, base], C = [cx - Lb / 2 + Lb * .75, base - Lb * .75 * Math.tan(ang)];
    s += `<path d="M${f1(A[0])} ${f1(A[1])}L${f1(C[0])} ${f1(C[1])}L${f1(B[0])} ${f1(B[1])}Z" fill="var(--wood)" fill-opacity=".14" stroke="var(--ink)" stroke-width="1.6"/>`;
    const bx = lerp(A[0], C[0], .45), by = lerp(A[1], C[1], .45) - 14;
    s += `<rect x="${f1(bx - 14)}" y="${f1(by - 14)}" width="28" height="28" fill="var(--wood)" fill-opacity=".4" stroke="var(--ink)" stroke-width="1.4" transform="rotate(${(-ang * 180 / Math.PI).toFixed(1)} ${f1(bx)} ${f1(by)})"/>`;
    const g = Math.min(H * .28, 90) * k, sx = Math.sin(ang), cs = Math.cos(ang);
    s += seg(bx, by, bx, by + g, 'var(--ink)', 3) + (k > .9 ? txt(bx + 8, by + g, 'weight', {size: sz, fill: 'var(--ink)'}) : '');
    if (k > .4) { const k2 = clamp((k - .4) / .5); s += seg(bx, by, bx - g * sx * cs * k2, by + g * sx * sx * k2, 'var(--amt)', 2.4, '6 4') + seg(bx, by, bx + g * cs * sx * k2, by + g * cs * cs * k2, 'var(--rate)', 2.4, '6 4'); if (k2 > .9) s += txt(bx - g * sx * cs - 8, by + g * sx * sx, 'down the slope', {anchor: 'end', size: n ? 11 : 13, fill: 'var(--amt)'}) + txt(bx + g * cs * sx + 8, by + g * cs * cs + 4, 'into the slope', {size: n ? 11 : 13, fill: 'var(--rate)'}); }
    read = cell('Who', 'Simon Stevin') + cell('When', '1586') + cell('Idea', 'pushes add', true) + cell('Slope', '30°');
    label = 'A block on a 30 degree slope: its weight splits into a push down the slope and a push into the slope.';
  } else if (step === 'globe') {
    const cx = W / 2, cy = H * .55, R = Math.min(W * .36, H * .4), k = clamp(p / .75) * 3, latR = R * .55;
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" fill="var(--rate)" fill-opacity=".06" stroke="var(--ink)" stroke-width="1.4"/>` + `<ellipse cx="${f1(cx)}" cy="${f1(cy - R * .35)}" rx="${f1(latR)}" ry="${f1(latR * .28)}" fill="none" stroke="var(--quiet)" stroke-width="1" stroke-dasharray="3 3"/>`;
    const P = [cx, cy - R], Q = [cx - latR * .55, cy - R * .35 + latR * .28 * .83], Rr = [cx + latR * .55, cy - R * .35 + latR * .28 * .83];
    s += txt(P[0], P[1] - 10, 'start: North Pole', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) + dot(P[0], P[1], 'var(--amt)', 5);
    if (k > 0) s += `<path d="M${f1(P[0])} ${f1(P[1])}Q${f1(Q[0] - 6)} ${f1((P[1] + Q[1]) / 2)} ${f1(lerp(P[0], Q[0], clamp(k)))} ${f1(lerp(P[1], Q[1], clamp(k)))}" fill="none" stroke="var(--rate)" stroke-width="2.4"/>`;
    if (k > 1) s += `<path d="M${f1(Q[0])} ${f1(Q[1])}Q${f1(cx)} ${f1(Q[1] + latR * .3 * clamp(k - 1))} ${f1(lerp(Q[0], Rr[0], clamp(k - 1)))} ${f1(Q[1])}" fill="none" stroke="var(--fam)" stroke-width="2.4"/>`;
    if (k > 2) s += `<path d="M${f1(Rr[0])} ${f1(Rr[1])}Q${f1(Rr[0] + 6)} ${f1((P[1] + Rr[1]) / 2)} ${f1(lerp(Rr[0], P[0], clamp(k - 2)))} ${f1(lerp(Rr[1], P[1], clamp(k - 2)))}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>`;
    s += txt(cx, H * .95, k > 2.9 ? 'south, east, north: back at the start' : '10 km south, 10 km east, 10 km north…', {anchor: 'middle', size: n ? 12 : 15, fill: k > 2.9 ? 'var(--amt)' : 'var(--quiet)'});
    read = cell('Arrows say', '10 km east') + cell('You end', k > 2.9 ? 'where you began' : '…', true) + cell('Why', 'Earth is curved') + cell('Flat field', 'arrows work');
    label = 'Walking 10 kilometres south from the North Pole, 10 east, then 10 north brings you back to the start, though flat arrows would say 10 kilometres east.';
  } else if (step === 'names') {
    const G = fieldGrid(W, H, {x0: 0, x1: 9, y0: 0, y1: 6});
    s += G.g + arr(G, 1, 1, 6, 4, 'var(--amt)', {w: 3.6}) + arr(G, 1, 1, 6, 0, 'var(--rate)', {dash: '6 4', label: 'component 6', ly: 20}) + arr(G, 7, 1, 0, 4, 'var(--fam)', {dash: '6 4', label: 'component 4', lx: n ? -54 : 56, ly: n ? 30 : 0});
    s += txt(G.X(3.4), G.Y(3.6), 'magnitude √52', {anchor: 'middle', size: sz, fill: 'var(--amt)'}) + FD.arc(G.X(1), G.Y(1), 30, 0, Math.atan2(4, 6) * 180 / Math.PI, {label: 'direction', size: n ? 10 : 12, lr: 40});
    read = cell('The arrow', 'vector') + cell('Its length', 'magnitude', true) + cell('Its parts', 'components') + cell('Plain number', 'scalar');
    label = 'A vector arrow 6 across and 4 up, with its magnitude, direction and two components labelled.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '310', title: 'Arrows with size and direction', real: 'Vectors in the plane',
  intro: 'Some amounts need a direction too: a walk, a push, a current. Draw them as arrows. Arrows add tip to tail, and the answer is usually shorter than adding their lengths would say.',
  remember: ['302', 'Walk 40 m east, then 30 m north. How far are you from the start?', [['70 m', 0], ['50 m', 1], ['10 m', 0]], '√(40² + 30²) = 50 m: a 3-4-5 triangle scaled up. That straight line from start to finish is today\'s arrow.'],
  cards: [
    ['walk', 'hook', 1.6, 'The scene', 'Three legs, one arrow', '<p>A surveyor walks a crooked route across the field: three straight legs, over 120 m of walking.</p><p>Where did she end up? One straight arrow from start to finish says it all: about 78 m, up and to the right.</p>'],
    ['walk', 'same', 1.2, 'Size and direction', 'An arrow is a move', '<p>An arrow 3 across and 2 up is the same move wherever it starts. Only its length and its direction matter.</p><p>Write it as (3, 2), using the east and north numbers from 305.</p>'],
    ['walk', 'add', 1.3, 'Adding arrows', 'Tip to tail', '<p>Walk (4, 0), then (0, 3). Put the second arrow\'s tail on the first arrow\'s tip, and draw the arrow from start to finish: (4, 3).</p><p>That arrow is 5 long, not 4 + 3 = 7. You add arrows, not their lengths.</p>'],
    ['walk', 'order', 1.2, 'Either order', 'a + b = b + a', '<p>Walk a then b, or b then a: the two routes are opposite sides of a parallelogram, and they end at the same corner.</p>'],
    ['river', 'guess', 1, 'Your guess first', 'Rowing across a river', '<p>A boat rows straight across a river at 3 m/s. The current pushes it downstream at 4 m/s. How fast is the boat actually moving?</p>', {id: 'boat', correct: '5', opts: [['7', '7 m/s'], ['5', '5 m/s'], ['1', '1 m/s'], ['3', '3 m/s']], ok: 'Yes. The pushes are at right angles: √(3² + 4²) = 5 m/s, angled downstream.', no: 'Not quite. It\'s 5 m/s. The two pushes are at right angles, so they add like 302\'s triangle: √(3² + 4²) = 5.'}],
    ['river', 'reveal', 1.5, 'Arrows add, lengths don\'t', 'Five, at a slant', '<p>Tip to tail, the rowing and current arrows make a 3-4-5 triangle. The boat moves at 5 m/s, slanting downstream.</p><p>3 + 4 = 7 only works if both pushes point the same way. Many students still trip on this after a physics course.</p>'],
    ['river', 'parts', 1.3, 'Split it up', 'East part, north part', '<p>Any arrow can be split into an east part and a north part. (6, 4) is 6 east and 4 north.</p><p>That makes adding easy: add the east parts, add the north parts.</p>'],
    ['river', 'scale', 1.2, 'Stretch and turn back', 'Twice, half, backwards', '<p>Doubling an arrow doubles both parts: 2 × (2, 1) = (4, 2). Halving halves them.</p><p>Multiplying by −1 flips it around: the walk home is −v.</p>'],
    ['sum', 'try', 1.3, 'Try it', 'Three legs, by numbers', '<p>Before you scroll: add (2, 3) + (4, −1) + (−1, 2). How far from the start do you finish?</p><p>East parts: 2 + 4 − 1 = 5. North parts: 3 − 1 + 2 = 4. You finish at (5, 4), √41 ≈ 6.4 units away.</p>', null, 'try'],
    ['sum', 'stevin', 1.3, 'A little history', 'Forces as arrows', '<p>In 1586 the Flemish engineer Simon Stevin split the weight of a block on a slope into two pushes: one down the slope and one into it.</p><p>It\'s the idea behind the parallelogram of forces: pushes add like arrows. Node 802 builds on it.</p>'],
    ['sum', 'globe', 1.2, 'Where the picture stops', 'A walk on a curved Earth', '<p>Start at the North Pole. Walk 10 km south, 10 km east, then 10 km north. Flat arrows say you end 10 km east of the start.</p><p>You end exactly where you began. Arrows add perfectly on flat ground; on a curved surface they bend.</p>'],
    ['sum', 'names', 1.1, 'Now the real names', 'Vectors', '<p>An arrow with size and direction is a <b>vector</b>; its size is its <b>magnitude</b>. Its east and north parts are its <b>components</b>. A plain number with no direction is a <b>scalar</b>. The sum of vectors is the <b>resultant</b>.</p><p class="formula">(a, b) + (c, d) = (a + c, b + d)</p>']
  ],
  sheets: [['walk', '310A'], ['river', '310B'], ['sum', '310C']],
  prac: [
    ['A drone flies (5, 2) then (1, 6). Where does it end up, and how far from the start?', ['Add the parts: (5 + 1, 2 + 6) = (6, 8).', 'Length: √(6² + 8²) = √100.', '<b>(6, 8), 10 units away.</b>']],
    ['What single arrow brings you home from (6, 8)?', '<b>(−6, −8).</b> The same size, the opposite direction.'],
    ['Two people pull a cart: one with (3, 4), one with (3, −4). What is the total pull?', '<b>(6, 0): 6 straight ahead.</b> The sideways parts cancel. Each pull is 5 long, but together they make 6, not 10.']
  ],
  names: [['An arrow with size and direction', 'A vector.'], ['Its length', 'Its magnitude: √(a² + b²).'], ['Its east and north parts', 'Its components.'], ['A number with no direction', 'A scalar.'], ['Tip to tail', 'Vector addition; the sum is the resultant.'], ['Either order, same corner', 'The parallelogram rule.']],
  sources: [
    ['Nguyen & Meltzer 2003, initial understanding of vector concepts in introductory physics', 'https://doi.org/10.1119/1.1571831'],
    ['Knight 1995, the vector knowledge of beginning physics students', 'https://doi.org/10.1119/1.2344143'],
    ['Students\' vector difficulties persist after instruction (review)', 'https://www.eduhk.hk/apfslt/download/v19_issue2_files/saracoglu.pdf'],
    ['Simon Stevin and the 1586 statics (parallelogram of forces)', 'https://www.britannica.com/biography/Simon-Stevin'],
    ['Parallelogram of force', 'https://en.wikipedia.org/wiki/Parallelogram_of_force']
  ],
  outro: 'Next door: 601 Length and lining up multiplies arrows, 802 Pushes and pulls adds forces, and 810 Charge and its field fills space with arrows.'
};
buildPage(PAGE);
