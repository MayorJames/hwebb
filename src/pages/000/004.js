const rnd = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/* one seat's stack: n objects of a kind, drawn in a box */
function stack(kind, n, x, y, w, h, o = {}) {
  let s = '';
  if (kind === 'c') { const bw = Math.min(w * 0.8, 110), bh = Math.min((h - 8) / 9 - 2, 24); for (let k = 0; k < n; k++) s += HB.container(x + (w - bw) / 2, y + h - (k + 1) * (bh + 2), bw, bh, {op: o.op, hi: o.hi && k >= (o.hiFrom || 0)}); }
  if (kind === 'p') { const bw = Math.min(w * 0.8, 110), bh = Math.min((h - 8) / 12 - 5, 10); for (let k = 0; k < n; k++) s += HB.pallet(x + (w - bw) / 2, y + h - (k + 1) * (bh + 6), bw, bh, {op: o.op, hi: o.hi && k >= (o.hiFrom || 0)}); }
  if (kind === 'k') { const cs = Math.min(w / 4.4, 26); for (let k = 0; k < n; k++) s += HB.crate(x + w / 2 - 1.5 * cs - 2 + (k % 3) * (cs + 2), y + h - (Math.floor(k / 3) + 1) * (cs + 2), cs, {op: o.op}); }
  return s;
}
function board(W, H, digits, o = {}) {
  const n = W < 520, L = n ? 14 : 30, R = W - (n ? 14 : 30), top = o.top || Math.max(18, H * 0.08), sw = (R - L) / 3, dh = n ? 58 : 70;
  const heads = ['containers', 'pallets', 'crates'], worth = ['× 100', '× 10', '× 1'];
  let s = '';
  for (let k = 0; k < 3; k++) {
    const x = L + k * sw;
    s += `<rect x="${f1(x + 4)}" y="${f1(top + 22)}" width="${f1(sw - 8)}" height="${dh}" rx="6" fill="var(--card)" stroke="${o.hiSeat === k ? 'var(--amt)' : 'var(--line)'}" stroke-width="${o.hiSeat === k ? 2.4 : 1.5}"/>`;
    s += txt(x + sw / 2, top + 14, heads[k], {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--quiet)'});
    s += txt(x + sw / 2, top + 22 + dh + 18, worth[k], {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--quiet)'});
  }
  return {s, L, R, sw, top, dh, mid: k => L + k * sw + sw / 2, dy: top + 22 + dh / 2 + (n ? 16 : 20)};
}
const S4 = {};
S4.bundle = (W, H, step, p) => {
  const n = W < 520, dock = H * 0.8;
  let s = HB.water(W, dock + 18, H, p, 2) + seg(0, dock, W, dock, 'var(--ink)', 2), read = '', label = '';
  if (step === 'hook') {
    const cx = W * 0.5;
    s += HB.ship(W * 0.06, dock + 20, n ? 110 : 160, {flag: 'blue'});
    s += `<path d="M${f1(W * 0.2)} ${f1(dock - 120)} q 30 -40 70 -10" fill="none" stroke="var(--quiet)" stroke-width="1.4" stroke-dasharray="4 4"/>` + txt(W * 0.08, dock - 130, '"six hundred forty-five"', {size: n ? 14 : 17, fill: 'var(--quiet)'});
    const bx = cx - (n ? 20 : 10), by = dock - (n ? 150 : 170), bw = n ? 150 : 200, bh = n ? 120 : 140;
    s += `<rect x="${f1(bx)}" y="${f1(by)}" width="${bw}" height="${bh}" rx="6" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>` + txt(bx + 12, by + 22, 'clerk writes:', {size: 13, fill: 'var(--quiet)'});
    s += txt(bx + bw / 2, by + 62, '600405', {anchor: 'middle', size: n ? 30 : 38, fill: 'var(--amt)'});
    const k = ease((p - 0.4) / 0.4);
    s += txt(bx + bw / 2, by + 98, 'cranes booked for', {anchor: 'middle', size: 13, fill: 'var(--quiet)', op: k}) + txt(bx + bw / 2, by + 118, '600,405 crates', {anchor: 'middle', size: 15, fill: 'var(--amt)', op: k});
    s += HB.dockhand(bx - 20, dock, n ? 46 : 58, 0);
    read = cell('Heard', '645, aloud') + cell('Written', '600405', true) + cell('Meant', '645') + cell('Off by', '×930');
    label = 'The clerk hears six hundred forty-five and writes 600405, so the port books cranes for 600,405 crates.';
  } else if (step === 'pile' || step === 'pallet') {
    const total = 37, shown = step === 'pile' ? Math.round(total * ease(p)) : total, cs = n ? 13 : 17;
    const k = step === 'pallet' ? ease(p) : 0;
    const pileX = W * 0.55, pileY = dock;
    for (let i = 0; i < shown; i++) {
      const col = i % 8, row = Math.floor(i / 8);
      const ax = pileX - 4 * (cs + 1) + col * (cs + 1) + (rnd(i) - 0.5) * cs * 0.9, ay = pileY - (row + 1) * (cs + 1) + (rnd(i + 50) - 0.5) * 4;
      let bx = ax, by = ay;
      if (i < 30) { const pl = Math.floor(i / 10), j = i % 10, pw = 10 * (cs + 1); bx = (n ? 12 : 30) + j * (cs + 1); by = dock - 14 - pl * (cs + 26) - cs; }
      else { bx = W * (n ? 0.7 : 0.66) + (i - 30) % 4 * (cs + 2); by = dock - (Math.floor((i - 30) / 4) + 1) * (cs + 2); }
      s += HB.crate(lerp(ax, bx, k), lerp(ay, by, k), cs, {label: step === 'pile' ? null : null});
    }
    if (step === 'pallet') for (let pl = 0; pl < 3; pl++) { const pw = 10 * (cs + 1); s += HB.pallet(n ? 12 : 30, dock - 13 - pl * (cs + 26), pw, 4, {op: k}); s += txt((n ? 12 : 30) + pw + 8, dock - 14 - pl * (cs + 26) - cs / 2 + 4, `pallet ${pl + 1}`, {size: 13, fill: 'var(--quiet)', op: k}); }
    if (step === 'pallet') s += txt(W * (n ? 0.7 : 0.66), dock - 4 * (cs + 2) - 10, '7 loose', {size: 13, fill: 'var(--quiet)', op: k});
    read = step === 'pile' ? cell('Crates', shown, true) + cell('Counting', 'one by one') + cell('Easy to lose track?', 'yes') + cell('Fix', 'bundle them')
      : cell('Pallets', k > 0.5 ? 3 : '…', true) + cell('Loose crates', k > 0.5 ? 7 : '…') + cell('Total', 37) + cell('Read it as', '3 tens, 7 ones');
    label = step === 'pile' ? `A loose pile of ${shown} crates on the dock.` : 'Thirty of the 37 crates are stacked as 3 pallets of ten, with 7 loose crates left over.';
  } else if (step === 'container') {
    const N = Math.round(245 * ease(p)), c = Math.floor(N / 100), pl = Math.floor(N % 100 / 10), cr = N % 10;
    const cw = n ? 90 : 120, ch = n ? 34 : 44, cs = n ? 11 : 14;
    for (let k = 0; k < c; k++) s += HB.container((n ? 10 : 24) + k * (cw + 8), dock - ch, cw, ch, {hi: k === c - 1 && N % 100 < 12});
    const pw = 10 * cs * 0.8, px = (n ? 10 : 24) + Math.max(c, 2) * (cw + 8) + 6;
    for (let k = 0; k < pl; k++) s += HB.pallet(px, dock - 6 - (k + 1) * 13, pw, 6);
    for (let k = 0; k < cr; k++) s += HB.crate(W - (n ? 20 : 36) - (k % 3 + 1) * (cs + 2), dock - (Math.floor(k / 3) + 1) * (cs + 2), cs);
    s += txt(W - 16, H * 0.12, `label: ${c}${pl}${cr}`.replace('label: 00', 'label: ').replace('label: 0', 'label: '), {anchor: 'end', size: n ? 18 : 22, fill: 'var(--amt)'});
    read = cell('Containers', c, c > 0) + cell('Pallets', pl) + cell('Crates', cr) + cell('Total', N, true);
    label = `${N} crates packed as ${c} containers, ${pl} pallets and ${cr} loose crates.`;
  } else if (step === 'why10') {
    const lx = W * 0.27, rx = W * 0.73, cy = H * 0.42, R = Math.min(W * 0.17, H * 0.26);
    const lit = Math.round(10 * ease(p / 0.5));
    for (let hnd = 0; hnd < 2; hnd++) {
      const hx = lx + (hnd ? 1 : -1) * R * 0.55;
      s += `<ellipse cx="${f1(hx)}" cy="${f1(cy + R * 0.45)}" rx="${f1(R * 0.38)}" ry="${f1(R * 0.32)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
      for (let f = 0; f < 5; f++) { const a = -Math.PI / 2 + (f - 2) * 0.32, i = hnd * 5 + f, on = i < lit; s += seg(hx + Math.cos(a) * R * 0.3, cy + R * 0.3 + Math.sin(a) * R * 0.2, hx + Math.cos(a) * R * 0.85, cy + R * 0.3 + Math.sin(a) * R * 0.85, on ? 'var(--amt)' : 'var(--ink)', on ? 3 : 1.6); }
    }
    s += txt(lx, cy + R * 1.2, `${lit} fingers`, {anchor: 'middle', size: 15, fill: 'var(--amt)'}) + txt(lx, cy - R * 0.85, 'base ten', {anchor: 'middle', size: 15, fill: 'var(--quiet)'});
    const k2 = ease((p - 0.45) / 0.5);
    s += `<circle cx="${f1(rx)}" cy="${f1(cy + R * 0.2)}" r="${f1(R * 0.75)}" fill="none" stroke="var(--ink)" stroke-width="1.6" opacity="${k2.toFixed(2)}"/>`;
    for (let t = 0; t < 60; t++) { const a = t / 60 * Math.PI * 2 - Math.PI / 2, r1 = R * 0.75, r0 = r1 - (t % 5 ? 4 : 9); s += seg(rx + Math.cos(a) * r0, cy + R * 0.2 + Math.sin(a) * r0, rx + Math.cos(a) * r1, cy + R * 0.2 + Math.sin(a) * r1, 'var(--ink)', 1, '', k2); }
    const ha = k2 * Math.PI * 2 - Math.PI / 2; s += seg(rx, cy + R * 0.2, rx + Math.cos(ha) * R * 0.6, cy + R * 0.2 + Math.sin(ha) * R * 0.6, 'var(--amt)', 2.4, '', k2);
    s += txt(rx, cy - R * 0.85, 'Babylon: base sixty', {anchor: 'middle', size: 15, fill: 'var(--quiet)', op: k2}) + txt(rx, cy + R * 1.2, '60 seconds, 60 minutes', {anchor: 'middle', size: 14, fill: 'var(--amt)', op: k2});
    read = cell('Our base', 10, true) + cell('Why', '10 fingers') + cell('Babylon', 60) + cell('Still in', 'every clock');
    label = 'Ten fingers give us base ten; a clock face with sixty ticks shows the Babylonian base sixty that survives in minutes and seconds.';
  }
  return {svg: s, read, label};
};

S4.board = (W, H, step, p, G) => {
  const n = W < 520;
  const B = board(W, H, null, {hiSeat: step === 'gq' || step === 'pack' ? 1 : -1});
  let s = B.s, read = '', label = '';
  const big = n ? 40 : 52;
  const stackTop = B.top + 22 + B.dh + 34, stackH = H - stackTop - 12;
  const stacks = (c, pl, k, o = {}) => stack('c', c, B.L + 4, stackTop, B.sw - 8, stackH, o.c || {}) + stack('p', pl, B.L + B.sw + 4, stackTop, B.sw - 8, stackH, o.p || {}) + stack('k', k, B.L + 2 * B.sw + 4, stackTop, B.sw - 8, stackH, o.k || {});
  const digit = (x, d, o = {}) => txt(x, B.dy, d, {anchor: 'middle', size: o.size || big, fill: o.fill || 'var(--ink)', op: o.op});
  if (step === 'label') {
    const ds = [6, 4, 5];
    ds.forEach((d, k) => { const a = ease((p - k * 0.25) / 0.25); s += digit(B.mid(k), d, {op: a}); });
    s += stacks(ease(p / 0.25) > 0.5 ? 6 : 0, ease((p - 0.25) / 0.25) > 0.5 ? 4 : 0, ease((p - 0.5) / 0.25) > 0.5 ? 5 : 0);
    read = cell('Containers', '6 × 100') + cell('Pallets', '4 × 10') + cell('Crates', '5 × 1') + cell('Label', p > 0.75 ? '645' : '…', true);
    label = 'The shipping label reads 6, 4, 5: six containers, four pallets and five crates.';
  } else if (step === 'swap') {
    const k = ease(p / 0.6), from = [0, 1, 2], to = [1, 2, 0], ds = [6, 4, 5];
    ds.forEach((d, i) => { const x = lerp(B.mid(from[i]), B.mid(to[i]), k), lift = Math.sin(Math.PI * k) * (n ? 26 : 34) * (i === 2 ? -1 : 1); s += txt(x, B.dy - lift, d, {anchor: 'middle', size: big}); });
    const done = p > 0.65;
    s += done ? stacks(5, 6, 4) : stacks(6, 4, 5, {c: {op: 1 - k}, p: {op: 1 - k}, k: {op: 1 - k}});
    read = cell('Before', '645') + cell('After', done ? '564' : '…', true) + cell('Same digits?', 'yes') + cell('Same amount?', 'no');
    label = 'The same three digits swap seats, and 645 becomes 564: the stacks behind the seats change.';
  } else if (step === 'gq') {
    s += digit(B.mid(0), 3) + digit(B.mid(1), 12, {fill: 'var(--amt)', size: big * 0.85}) + digit(B.mid(2), 5);
    s += stacks(3, 12, 5, {p: {hi: true, hiFrom: 9}});
    s += txt(W / 2, H - 6, 'One seat holds a 12. What goes on the label?', {anchor: 'middle', size: n ? 13 : 15, fill: 'var(--quiet)'});
    read = cell('Containers', 3) + cell('Pallets', 12, true) + cell('Crates', 5) + cell('Label', '?');
    label = 'A tally of 3 containers, 12 pallets and 5 crates; the pallets seat is overfull.';
  } else if (step === 'pack') {
    const k = ease(p / 0.6), done = p > 0.6;
    s += digit(B.mid(0), done ? 4 : 3, {fill: done ? 'var(--amt)' : 'var(--ink)'}) + digit(B.mid(1), done ? 2 : 12, {size: done ? big : big * 0.85, fill: done ? 'var(--amt)' : 'var(--ink)'}) + digit(B.mid(2), 5);
    s += stack('c', done ? 4 : 3, B.L + 4, stackTop, B.sw - 8, stackH, {hi: done, hiFrom: 3}) + stack('p', done ? 2 : 12 - Math.round(10 * k), B.L + B.sw + 4, stackTop, B.sw - 8, stackH) + stack('k', 5, B.L + 2 * B.sw + 4, stackTop, B.sw - 8, stackH);
    if (!done) { const ax = lerp(B.mid(1), B.mid(0), k); s += `<path d="M${f1(B.mid(1))} ${f1(stackTop - 6)} Q${f1((B.mid(0) + B.mid(1)) / 2)} ${f1(stackTop - 40)} ${f1(ax)} ${f1(stackTop - 6)}" fill="none" stroke="var(--amt)" stroke-width="1.6" stroke-dasharray="5 4"/>` + txt((B.mid(0) + B.mid(1)) / 2, stackTop - 44, '10 pallets → 1 container', {anchor: 'middle', size: 13, fill: 'var(--amt)'}); }
    read = cell('Containers', done ? 4 : 3, done) + cell('Pallets', done ? 2 : 12, done) + cell('Crates', 5) + cell('Label', done ? '425' : '…', true);
    label = 'Ten of the twelve pallets pack into a fourth container: 4 containers, 2 pallets, 5 crates, so the label reads 425.';
  } else if (step === 'names') {
    [6, 4, 5].forEach((d, k) => s += digit(B.mid(k), d));
    const y = stackTop + 26, k = ease(p);
    s += txt(W / 2, y, '645 = 6 × 100 + 4 × 10 + 5 × 1', {anchor: 'middle', size: n ? 17 : 22, fill: 'var(--amt)', op: k});
    s += txt(B.mid(0), y + 40, 'hundreds', {anchor: 'middle', size: 15, fill: 'var(--quiet)', op: k}) + txt(B.mid(1), y + 40, 'tens', {anchor: 'middle', size: 15, fill: 'var(--quiet)', op: k}) + txt(B.mid(2), y + 40, 'ones', {anchor: 'middle', size: 15, fill: 'var(--quiet)', op: k});
    s += txt(W / 2, y + 76, 'each seat is worth ten of the seat to its right', {anchor: 'middle', size: n ? 13 : 15, fill: 'var(--quiet)', op: k});
    read = cell('Digit', 'the mark') + cell('Place', 'its seat') + cell('Place value', 'digit × seat', true) + cell('Base', 'ten');
    label = '645 written as 6 hundreds plus 4 tens plus 5 ones.';
  }
  return {svg: s, read, label};
};

S4.seat = (W, H, step, p) => {
  const n = W < 520;
  let s = '', read = '', label = '';
  if (step === 'zero') {
    const B = board(W, H, null, {hiSeat: 1}); s += B.s;
    const big = n ? 40 : 52, k = ease((p - 0.35) / 0.4), stackTop = B.top + 22 + B.dh + 34, stackH = H - stackTop - 12;
    s += txt(B.mid(0) + (B.mid(1) - B.mid(0)) * k, B.dy, 3, {anchor: 'middle', size: big});
    s += txt(B.mid(1), B.dy - k * 50, 0, {anchor: 'middle', size: big, fill: 'var(--amt)', op: 1 - k});
    s += txt(B.mid(2), B.dy, 7, {anchor: 'middle', size: big});
    s += stack('c', 3, B.L + 4, stackTop, B.sw - 8, stackH, {op: 1 - k}) + stack('p', 3, B.L + B.sw + 4, stackTop, B.sw - 8, stackH, {op: k}) + stack('k', 7, B.L + 2 * B.sw + 4, stackTop, B.sw - 8, stackH);
    if (k < 0.05) s += txt(B.mid(1), stackTop + stackH * 0.6, 'empty, but marked', {anchor: 'middle', size: 13, fill: 'var(--amt)'});
    read = cell('With the 0', '307', k < 0.5) + cell('Without it', k > 0.5 ? '37' : '…', k > 0.5) + cell('Lost', k > 0.5 ? '270 crates' : '…') + cell('Zero is', 'a placeholder');
    label = k > 0.5 ? 'Pulling out the zero lets the 3 slide into the pallets seat, so 307 becomes 37.' : 'The label 307: three containers, no pallets, seven crates. The zero marks the empty pallets seat.';
  } else if (step === 'odo') {
    const v = 97 + 6 * ease(p), cx = W / 2, cy = H * 0.45, dw = n ? 50 : 66, dh = n ? 70 : 90;
    const digs = 4;
    s += `<rect x="${f1(cx - digs * dw / 2 - 10)}" y="${f1(cy - dh / 2 - 10)}" width="${f1(digs * dw + 20)}" height="${f1(dh + 20)}" rx="8" fill="var(--card)" stroke="var(--ink)" stroke-width="1.6"/>`;
    s += `<clipPath id="odc"><rect x="${f1(cx - digs * dw / 2)}" y="${f1(cy - dh / 2)}" width="${f1(digs * dw)}" height="${dh}"/></clipPath><g clip-path="url(#odc)">`;
    for (let d = 0; d < digs; d++) {
      const place = 10 ** (digs - 1 - d), raw = v / place;
      const whole = Math.floor(raw), below = v % place, frac = below > place - 1 ? below - (place - 1) : 0;
      const shown = whole % 10, x = cx - digs * dw / 2 + d * dw;
      s += seg(x, cy - dh / 2, x, cy + dh / 2, 'var(--line)', 1);
      for (let j = -1; j <= 1; j++) { const dv = ((shown + j) % 10 + 10) % 10; s += txt(x + dw / 2, cy + (n ? 14 : 18) + (j - frac) * dh, dv, {anchor: 'middle', size: n ? 40 : 52, fill: d === digs - 1 ? 'var(--amt)' : 'var(--ink)'}); }
    }
    s += '</g>';
    s += txt(cx, cy + dh / 2 + 40, 'the right drum turns fastest; passing 9 nudges its neighbor', {anchor: 'middle', size: n ? 13 : 15, fill: 'var(--quiet)'});
    read = cell('Reading', Math.floor(v), true) + cell('Fastest drum', 'ones') + cell('After 9', '0, carry 1') + cell('Same as', 'packing a pallet');
    label = `An odometer rolling from 0097 toward 0103, now at ${Math.floor(v)}.`;
  } else if (step === 'trip') {
    const stops = [['Babylon', 'two wedges, c. 300 BCE'], ['India', 'Brahmagupta, 628'], ['Baghdad', 'al-Khwarizmi, c. 825'], ['Pisa', 'Fibonacci, 1202']];
    const L = n ? 62 : 90, R = W - (n ? 50 : 80), y = H * 0.48, X = k => L + (R - L) * k / 3;
    s += HB.water(W, H * 0.74, H, p, 2);
    const off = [0, -34, 12, -18], Y = k => y + off[k];
    s += `<path d="M${f1(X(0))} ${f1(Y(0))} C ${f1(X(1) - 40)} ${f1(Y(1))}, ${f1(X(1) + 40)} ${f1(Y(1))}, ${f1(X(2))} ${f1(Y(2))} S ${f1(X(3) - 30)} ${f1(Y(3))}, ${f1(X(3))} ${f1(Y(3))}" fill="none" stroke="var(--quiet)" stroke-width="1.5" stroke-dasharray="6 5"/>`;
    const at = 3 * ease(p);
    stops.forEach(([nm, sub], k) => { const on = at >= k - 0.05, yy = Y(k); s += dot(X(k), yy, on ? 'var(--amt)' : 'var(--ink)', on ? 7 : 5); s += txt(X(k), yy - 16, nm, {anchor: 'middle', size: n ? 14 : 17, fill: on ? 'var(--ink)' : 'var(--quiet)'}); if (!n || Math.round(3 * ease(p)) === k) s += txt(Math.min(W - 60, Math.max(60, X(k))), yy + 26, sub, {anchor: 'middle', size: n ? 12 : 13, fill: 'var(--quiet)', op: on ? 1 : 0.5}); });
    const k = Math.min(2, Math.floor(at)), t = at - k;
    const bx = lerp(X(k), X(Math.min(3, k + 1)), t);
    s += HB.ship(bx - (n ? 24 : 32), H * 0.74 + 2, n ? 48 : 64, {mast: true, flag: 'yel'});
    s += txt(W / 2, H * 0.14, 'The long trip of zero', {anchor: 'middle', size: n ? 16 : 19, fill: 'var(--quiet)'});
    const cur = stops[Math.min(3, Math.round(at))];
    read = cell('Stop', cur[0], true) + cell('Who / when', cur[1]) + cell('Word we got', 'algorithm') + cell('Zero as a mark', 'took 1000+ years');
    label = `Zero travels from Babylon to India to Baghdad to Pisa; now at ${cur[0]}.`;
  }
  return {svg: s, read, label};
};
window.SCENES = S4;

const PAGE = {
  code: '004', title: 'Ones, tens, hundreds', real: 'Place value',
  intro: 'Counting a big pile one by one is slow and easy to botch. So we pack things in tens, and a number becomes a shipping label: where each digit sits says what it\'s worth.',
  remember: ['002', 'Two dockhands count the same crates in different orders. One gets 23. What does the other get, if both count right?', [['23', 1], ['Could be anything', 0], ['32', 0]], 'Order doesn\'t change a count. Counting is matching one number to each thing.'],
  cards: [
    ['bundle', 'hook', 1.3, 'The scene', 'Six hundred forty-five', '<p>The radio crackles: "Inbound, six hundred forty-five crates." The new clerk writes down what she hears: 600405.</p><p>The port books cranes for six hundred thousand crates. A digit in the wrong seat is an expensive mistake.</p>'],
    ['bundle', 'pile', 1.2, 'The problem', 'Big piles are slow to count', '<p>Scroll and crates come off the ship one at a time. Thirty-seven of them, in a heap.</p><p>Count that twice and you might get two answers. So the dock bundles.</p>'],
    ['bundle', 'pallet', 1.3, 'Bundle in tens', 'Ten crates make a pallet', '<p>Every ten crates get wrapped onto a pallet. Thirty-seven crates become 3 pallets and 7 loose crates.</p><p>Now you count pallets and leftovers, not 37 separate things.</p>'],
    ['bundle', 'container', 1.5, 'Bundle again', 'Ten pallets fill a container', '<p>Every ten pallets go into one shipping container. Scroll and 245 crates pack themselves up: 2 containers, 4 pallets, 5 crates.</p><p>Same idea, one level up.</p>'],
    ['board', 'label', 1.3, 'Write it down', 'A number is a shipping label', '<p>The label has three seats: containers, pallets, crates. 6 4 5 means 6 containers, 4 pallets and 5 crates.</p><p>You read it left to right: "six hundred forty-five."</p>'],
    ['board', 'swap', 1.2, 'The seat sets the worth', 'Same digits, new seats', '<p>Swap the digits around and the label reads 564. Same three marks, a very different shipment.</p><p>A digit\'s worth depends on its seat. That\'s place value.</p>'],
    ['seat', 'zero', 1.3, 'Zero holds a seat', 'An empty seat still needs a mark', '<p>307: three containers, no pallets, seven crates. The 0 says "this seat is empty."</p><p>Pull the 0 out and the 3 slides into the pallets seat. Now it says 37, and 270 crates have vanished.</p>'],
    ['seat', 'odo', 1.2, 'Try it', 'Watch a counter roll over', '<p>Watch a car\'s odometer or a timer. Which digit changes fastest? What happens when it passes 9?</p><p>That nudge to the next drum is the same move as packing ten crates onto a pallet.</p>', null, 'try'],
    ['board', 'gq', 1, 'Your guess first', 'An overfull seat', '<p>A tally sheet says 3 containers, 12 pallets and 5 crates. What number goes on the label?</p>', {id: 'v', correct: '425', opts: [['3125', '3125'], ['425', '425'], ['3215', '3215'], ['325', '325']], ok: 'Yes. 12 pallets is 1 container and 2 pallets, so it\'s 4 containers, 2 pallets, 5 crates: 425.', no: 'Not quite. It\'s 425. A seat holds only one digit, so 12 pallets pack into 1 more container with 2 pallets left: 4, 2, 5.'}],
    ['board', 'pack', 1.4, 'Pack them up', 'Ten pallets make a container', '<p>The crane lifts ten of the twelve pallets into a fourth container. Two pallets stay behind.</p><p>The label now fits: 425. This move has a school name, <b>carrying</b> (or regrouping).</p>'],
    ['bundle', 'why10', 1.3, 'Why ten?', 'Ten fingers, sixty seconds', '<p>We bundle in tens because we have ten fingers. Nothing forces it.</p><p>The Babylonians bundled in sixties, over 4,000 years ago. That\'s why a minute has 60 seconds and an hour 60 minutes.</p>'],
    ['seat', 'trip', 1.4, 'The long trip of zero', 'From clay to Pisa', '<p>Babylon used seats for over 1,000 years with no mark for an empty one. Around 300 BCE they started pressing two little wedges.</p><p>Brahmagupta in India explained zero in 628. Al-Khwarizmi wrote it up in Baghdad; his Latin name gave us "algorithm." Fibonacci put it in a European textbook in 1202.</p>'],
    ['board', 'names', 1.1, 'Now the real names', 'Place value', '<p>Each mark is a <b>digit</b>. Each seat is a <b>place</b>: ones, tens, hundreds. What a digit is worth there is its <b>place value</b>.</p><p class="formula">645 = 6 × 100 + 4 × 10 + 5 × 1</p><p>Bundling in tens is <b>base ten</b>.</p>']
  ],
  sheets: [['bundle', '004A'], ['board', '004B'], ['seat', '004C']],
  prac: [
    ['3 containers, 0 pallets, 7 crates. Write the label.', ['Containers seat: 3. Pallets seat: empty, so 0. Crates seat: 7.', 'Label: <b>307</b>.']],
    ['4 containers, 0 pallets, 17 crates. Write the label.', '<b>417.</b> 17 crates is 1 pallet and 7 crates, so 4 containers, 1 pallet, 7 crates.'],
    ['In 2,407, what is the 4 worth?', '<b>400.</b> It sits in the hundreds seat: four hundreds.']
  ],
  names: [['A single mark', 'Digit (0 to 9).'], ['A seat on the label', 'Place: ones, tens, hundreds, thousands.'], ['What a digit is worth in its seat', 'Place value.'], ['Bundling in tens', 'Base ten, or decimal.'], ['The 0 in an empty seat', 'Placeholder zero.'], ['Packing ten into the next seat', 'Regrouping, or carrying.']],
  sources: [
    ['Byrge, Smith & Mix 2014, how preschoolers write three-digit numbers', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4445456'],
    ['Bower, Mix et al., smart errors in learning multidigit numbers', 'https://par.nsf.gov/servlets/purl/10506169'],
    ['MacTutor, a history of zero', 'https://mathshistory.st-andrews.ac.uk/HistTopics/Zero/'],
    ['Scientific American on the Babylonian wedges, Brahmagupta and Fibonacci', 'https://www.scientificamerican.com/article/zero/'],
    ['Ronan, how numbers came to Europe (al-Khwarizmi and "algorithm")', 'https://engelsbergideas.com/?p=7758'],
    ['Frontiers for Young Minds on base 60 in our clocks', 'https://kids.frontiersin.org/articles/10.3389/frym.2019.00128']
  ],
  outro: 'Next door: 104 takes the seats past the ones place into tenths and hundredths, and 110 uses them for very big and very small sizes.'
};
buildPage(PAGE);
