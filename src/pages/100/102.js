/* ---------- 102 Groups of groups: scenes ---------- */
const S = {};
const egg = (x, y, s, o = {}) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(s * .3)}" ry="${f1(s * .37)}" fill="${o.hatch ? 'url(#mkhatch)' : 'var(--yel)'}" fill-opacity="${o.hatch ? 1 : o.dim ? .1 : .3}" stroke="${o.col || 'var(--yel)'}" stroke-width="${o.hi ? 2.2 : 1.3}"${o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : ''}/>`;
/* a tray of rows x cols eggs; lit(r, c) says which are lit */
function tray(x, y, rows, cols, s, lit = () => true, o = {}) {
  let g = `<rect x="${f1(x - 5)}" y="${f1(y - 5)}" width="${f1(cols * s + 10)}" height="${f1(rows * s + 10)}" rx="6" fill="var(--quiet)" fill-opacity=".08" stroke="${o.col || 'var(--ink)'}" stroke-width="1.4"/>`;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const on = lit(r, c); g += `<circle cx="${f1(x + c * s + s / 2)}" cy="${f1(y + r * s + s / 2)}" r="${f1(s * .42)}" fill="none" stroke="var(--ink)" stroke-width=".7" opacity=".35"/>` + (on ? egg(x + c * s + s / 2, y + r * s + s / 2, s, {hi: on === 2, col: on === 2 ? 'var(--amt)' : null}) : ''); }
  return g;
}
const sumRow = (k, v) => Array(k).fill(v).join(' + ');

S.tray = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'hook' || step === 'rows') {
    const rows = step === 'hook' ? 5 : 4, cols = 6, es = Math.min((W - 60) / cols, (H * .62) / rows, 54), x = W / 2 - cols * es / 2, y = H * .2;
    const k = clamp(p / .78) * rows, done = Math.min(rows, Math.floor(k + 1e-6));
    s += tray(x, y, rows, cols, es, (r) => r < done ? 1 : r === done && k - done > .05 ? 2 : 0);
    for (let r = 0; r < done; r++) s += txt(x + cols * es + (n ? 12 : 18), y + r * es + es / 2 + 5, (r + 1) * cols, {size: sz, fill: 'var(--amt)'});
    if (step === 'hook') {
      const one = Math.min(30, Math.floor(clamp(p / .78) * 6));
      s += MK.seller(n ? 30 : 60, H * .92, n ? 50 : 70, {point: true});
      s += txt(W / 2, H * .1, `by rows: ${done * 6}   ·   one by one: ${one}`, {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--ink)'});
      read = cell('Rows counted', done) + cell('Eggs by rows', done * 6, true) + cell('One by one', one) + cell('Tray', '5 rows of 6');
      label = `A tray of eggs counted a row at a time: ${done * 6} so far, while counting one by one has reached only ${one}.`;
    } else {
      const sum = done ? sumRow(done, 6) + ' = ' + done * 6 : '';
      s += txt(W / 2, H * .1, done === 4 ? '6 + 6 + 6 + 6 = 24' : sum, {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--ink)'});
      if (done === 4) s += txt(W / 2, y + rows * es + (n ? 34 : 44), '4 rows of 6:  4 × 6 = 24', {anchor: 'middle', size: n ? 18 : 24, fill: 'var(--amt)'});
      read = cell('Rows', done) + cell('In each row', 6) + cell('Total', done * 6, true) + cell('Read × as', 'groups of');
      label = `${done} rows of 6 eggs: ${done * 6} eggs.`;
    }
  } else if (step === 'turn') {
    const es = Math.min((W - 80) / 7, H * .1, 46), cx = W / 2, cy = H * .48, k = ease((p - .2) / .5), a = k * Math.PI / 2;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const dx = (c - 2.5) * es, dy = (r - 1.5) * es, X = cx + dx * Math.cos(a) - dy * Math.sin(a), Y = cy + dx * Math.sin(a) + dy * Math.cos(a);
      s += egg(X, Y, es, {});
    }
    const w0 = 6 * es, h0 = 4 * es, ww = lerp(w0, h0, k), hh = lerp(h0, w0, k);
    s += `<rect x="${f1(cx - ww / 2 - 6)}" y="${f1(cy - hh / 2 - 6)}" width="${f1(ww + 12)}" height="${f1(hh + 12)}" rx="6" fill="none" stroke="var(--ink)" stroke-width="1.3" opacity="${(1 - Math.sin(k * Math.PI) * .8).toFixed(2)}"/>`;
    s += txt(cx, H * .1, k < .5 ? '4 rows of 6:  6 + 6 + 6 + 6' : '6 rows of 4:  4 + 4 + 4 + 4 + 4 + 4', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    s += txt(cx, H * .93, k > .98 ? '4 × 6 = 6 × 4 = 24: same eggs, turned' : 'turn the tray a quarter turn…', {anchor: 'middle', size: n ? 14 : 17, fill: k > .98 ? 'var(--amt)' : 'var(--quiet)'});
    read = cell('Before', '4 × 6') + cell('After', '6 × 4') + cell('Eggs', 24, true) + cell('Eggs moved', 'none');
    label = 'A tray of 4 rows of 6 eggs turns a quarter turn and becomes 6 rows of 4: still 24 eggs.';
  } else if (step === 'split') {
    const rows = 7, cols = 6, es = Math.min((W - (n ? 150 : 120)) / cols, (H * .7) / rows, 44), x = W / 2 - cols * es / 2 - (n ? 40 : 30), y = H * .14;
    const k = ease((p - .15) / .45), gap = k * (n ? 14 : 20);
    s += tray(x, y, 5, cols, es) + tray(x, y + 5 * es + gap, 2, cols, es);
    const bx = x + cols * es + 14;
    if (k > .3) s += `<g opacity="${k.toFixed(2)}">${HBv(bx, y, y + 5 * es, '5 × 6 = 30', sz)}${HBv(bx, y + 5 * es + gap, y + 7 * es + gap, '2 × 6 = 12', sz)}</g>`;
    if (p > .7) s += txt(W / 2, y + 7 * es + gap + (n ? 30 : 40), '7 × 6 = 30 + 12 = 42', {anchor: 'middle', size: n ? 17 : 22, fill: 'var(--amt)'});
    read = cell('Top part', '5 × 6 = 30') + cell('Bottom part', '2 × 6 = 12') + cell('Whole tray', p > .7 ? '42' : '…', true) + cell('Trick', 'split a factor');
    label = 'A tray of 7 rows of 6 eggs splits into 5 rows and 2 rows: 30 plus 12 is 42.';
  } else if (step === 'big') {
    const A = 23, B = 14, u = Math.min((W - (n ? 90 : 120)) / A, (H * .66) / B), x = (W - A * u) / 2 + (n ? 18 : 0), y = H * .16, k = ease((p - .1) / .4), k2 = ease((p - .45) / .3);
    for (let i = 0; i <= A; i++) s += seg(x + i * u, y, x + i * u, y + B * u, 'var(--ink)', i % 10 === 0 || i === A ? 1.4 : .5, '', i % 10 === 0 || i === A ? 1 : .35);
    for (let j = 0; j <= B; j++) s += seg(x, y + j * u, x + A * u, y + j * u, 'var(--ink)', j % 10 === 0 || j === B ? 1.4 : .5, '', j % 10 === 0 || j === B ? 1 : .35);
    const parts = [[0, 0, 20, 10, '20 × 10 = 200', 'var(--amt)'], [20, 0, 3, 10, '30', 'var(--fam)'], [0, 10, 20, 4, '20 × 4 = 80', 'var(--rate)'], [20, 10, 3, 4, '12', 'var(--yel)']];
    parts.forEach(([a, b, w, h, l, c], i) => { const o = clamp(k * 4 - i); if (o <= 0) return; s += `<rect x="${f1(x + a * u)}" y="${f1(y + b * u)}" width="${f1(w * u)}" height="${f1(h * u)}" fill="${c}" fill-opacity="${(.22 * o).toFixed(2)}" stroke="${c}" stroke-width="2" stroke-opacity="${o.toFixed(2)}"/>`; s += txt(x + (a + w / 2) * u, y + (b + h / 2) * u + 5, w < 5 && n ? l.split(' ').pop() : l, {anchor: 'middle', size: w < 5 ? (n ? 11 : 13) : (n ? 13 : 16), fill: 'var(--ink)', op: o}); });
    s += txt(x + A * u / 2, y - 10, '20 + 3', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + txt(x - 8, y + B * u / 2, '10 + 4', {anchor: 'end', size: sz, fill: 'var(--quiet)'});
    s += txt(W / 2, y + B * u + (n ? 30 : 40), k2 > .5 ? '23 × 14 = 200 + 30 + 80 + 12 = 322' : '23 × 14 = ?', {anchor: 'middle', size: n ? 15 : 20, fill: k2 > .5 ? 'var(--amt)' : 'var(--ink)'});
    read = cell('Tens × tens', 200) + cell('Ones × tens', '30 + 80') + cell('Ones × ones', 12) + cell('Total', k2 > .5 ? 322 : '…', true);
    label = 'A field of 23 by 14 squares split along the tens lines into pieces of 200, 30, 80 and 12: 322 in all.';
  }
  return {svg: s, read, label};
};
/* vertical bracket with a label to its right */
function HBv(x, y1, y2, l, sz) { const c = 'var(--amt)'; return seg(x, y1, x, y2, c, 1.4) + seg(x - 6, y1, x + 6, y1, c, 1.4) + seg(x - 6, y2, x + 6, y2, c, 1.4) + txt(x + 10, (y1 + y2) / 2 + 5, l, {size: sz, fill: c}); }

S.share = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  const es = n ? 20 : 32;
  if (step === 'share' || step === 'pack') {
    const share = step === 'share', k = Math.min(12, Math.floor(clamp((p - .05) / .72) * 12 + 1e-6));
    const bowlX = W / 2, bowlY = H * .26;
    s += `<path d="M${f1(bowlX - 80)} ${f1(bowlY)}Q${f1(bowlX)} ${f1(bowlY + 60)} ${f1(bowlX + 80)} ${f1(bowlY)}Z" fill="var(--wood)" fill-opacity=".15" stroke="var(--ink)" stroke-width="1.5"/>`;
    for (let i = k; i < 12; i++) s += egg(bowlX - 60 + (i % 6) * 24, bowlY + 4 + Math.floor(i / 6) * 14 - 10, es * .9);
    const nb = share ? 3 : 4, bw = Math.min((W - 40) / nb - 12, 160), by = H * .74;
    for (let b = 0; b < nb; b++) {
      const bx = W / 2 + (b - (nb - 1) / 2) * (bw + 12);
      s += share ? `<path d="M${f1(bx - bw / 2)} ${f1(by - 30)}L${f1(bx + bw / 2)} ${f1(by - 30)}L${f1(bx + bw / 2 - 10)} ${f1(by)}L${f1(bx - bw / 2 + 10)} ${f1(by)}Z" fill="var(--wood)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.4"/>`
        : `<rect x="${f1(bx - bw / 2)}" y="${f1(by - 34)}" width="${f1(bw)}" height="34" rx="4" fill="var(--quiet)" fill-opacity=".08" stroke="${k >= (b + 1) * 3 ? 'var(--amt)' : 'var(--ink)'}" stroke-width="1.4"/>`;
      const inThis = share ? Math.floor((k - b + 2) / 3) : clamp(k - b * 3, 0, 3);
      const sp = Math.min(bw / (share ? 4.6 : 3.4), es * 1.05); for (let e = 0; e < inThis; e++) s += egg(bx + (e - ((share ? 4 : 3) - 1) / 2) * sp, by - 16, es * .95);
      s += txt(bx, by + 24, share ? `basket ${b + 1}: ${inThis}` : `box ${b + 1}`, {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'});
    }
    if (k < 12 && k > 0) { const last = k - 1, b = share ? last % 3 : Math.floor(last / 3); const bx = W / 2 + (b - (nb - 1) / 2) * (bw + 12); s += seg(bowlX, bowlY + 20, bx, by - 40, 'var(--quiet)', 1, '3 4'); }
    s += txt(W / 2, H * .1, share ? 'Share 12 eggs among 3 baskets' : 'Pack 12 eggs in boxes of 3', {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--ink)'});
    const ans = share ? Math.floor(k / 3) : Math.floor(k / 3);
    read = share ? cell('Eggs dealt', k) + cell('Baskets', 3) + cell('Each basket', ans, true) + cell('Question', 'how many each?')
      : cell('Eggs packed', k) + cell('Box holds', 3) + cell('Full boxes', ans, true) + cell('Question', 'how many boxes?');
    label = share ? `Twelve eggs dealt one at a time into 3 baskets: ${k} dealt so far.` : `Twelve eggs packed 3 to a box: ${Math.floor(k / 3)} boxes full so far.`;
  } else if (step === 'undo') {
    const es2 = Math.min(50, (W - 120) / 4, H * .14), x = W / 2 - 2 * es2, y = H * .28, ph = Math.min(3, Math.floor(p * 4)), show = (p * 4) % 1 > .45 || p >= 1;
    const sent = [['3 × 4 = ', '12', 'all'], ['4 × 3 = ', '12', 'all'], ['12 ÷ 3 = ', '4', 'cols'], ['12 ÷ 4 = ', '3', 'rows']][ph];
    s += tray(x, y, 3, 4, es2, () => true);
    if (sent[2] === 'cols' || sent[2] === 'rows' || !show) {
      if (sent[2] === 'all' && !show) s += `<rect x="${f1(x - 5)}" y="${f1(y - 5)}" width="${f1(4 * es2 + 10)}" height="${f1(3 * es2 + 10)}" fill="url(#mkhatch)" opacity=".7"/>`;
    }
    s += MK.bracket(x, x + 4 * es2, y - 16, sent[2] === 'cols' && !show ? '?' : '4 in each row', {size: sz, col: sent[2] === 'cols' ? 'var(--amt)' : 'var(--quiet)'});
    s += HBvq(x - 18, y, y + 3 * es2, sent[2] === 'rows' && !show ? '?' : '3 rows', sz, sent[2] === 'rows');
    s += txt(W / 2, H * .12, sent[0] + (show ? sent[1] : '?'), {anchor: 'middle', size: n ? 22 : 28, fill: ph < 2 ? 'var(--amt)' : 'var(--rate)'});
    s += txt(W / 2, y + 3 * es2 + (n ? 34 : 44), '12 eggs in all', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    const all = ['3 × 4 = 12', '4 × 3 = 12', '12 ÷ 3 = 4', '12 ÷ 4 = 3'];
    read = all.map((t, i) => cell(i < 2 ? 'groups → total' : 'total ÷ one side', t, i === ph)).join('');
    label = `A tray of 3 rows of 4 eggs, read as ${sent[0]}${sent[1]}.`;
  } else if (step === 'guess' || step === 'left') {
    const cs = n ? 13 : 17, cw = 6 * cs + 8, gap = n ? 8 : 14, nCart = 5, tot = nCart * cw + (nCart - 1) * gap, sc = Math.min(1, (W - 20) / tot), x0 = (W - tot * sc) / 2, cy = H * .62;
    s += `<g transform="translate(${f1(x0)} ${f1(cy)}) scale(${sc.toFixed(3)})">`;
    const revealed = step === 'left', k = revealed ? Math.min(50, Math.floor(clamp(p / .7) * 50 + 1e-6)) : 0;
    for (let c = 0; c < nCart; c++) { const inC = clamp(k - c * 12, 0, 12); const need = c === 4; s += `<g opacity="${need && !revealed ? .35 : 1}">` + MK.carton(c * (cw + gap) + 4, 0, 6, 2, cs, inC, {hi: revealed && need && k >= 50}) + '</g>'; if (!revealed && need) s += txt(c * (cw + gap) + cw / 2, 2 * cs + 28, '?', {anchor: 'middle', size: 18, fill: 'var(--quiet)'}); }
    s += '</g>';
    const left = 50 - k;
    for (let i = 0; i < left; i++) s += egg(W / 2 - 150 + (i % 13) * 23 * (n ? .8 : 1) + (n ? 30 : 0), H * .2 + Math.floor(i / 13) * 20, n ? 18 : 22);
    s += txt(W / 2, H * .1, revealed ? (k >= 50 ? '50 ÷ 12 = 4 r 2: you need 5 cartons' : `packing… ${k} of 50`) : '50 eggs. Cartons hold 12.', {anchor: 'middle', size: n ? 15 : 18, fill: revealed && k >= 50 ? 'var(--amt)' : 'var(--ink)'});
    if (revealed) {
      const gv = G['102-cart'];
      if (k >= 50 && gv && gv !== '5') s += txt(W / 2, H * .9, `${gv === '4.17' ? '4.17' : gv === '4r2' ? '4 r 2' : '4'} cartons? Then 2 eggs have nowhere to go.`, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)'});
      read = cell('Packed', Math.min(k, 48)) + cell('Full cartons', Math.floor(Math.min(k, 48) / 12)) + cell('Left over', k >= 50 ? 2 : '…') + cell('Cartons needed', k >= 50 ? 5 : '…', true);
      label = `Packing 50 eggs into cartons of 12: ${Math.floor(Math.min(k, 48) / 12)} full cartons${k >= 50 ? ' and a fifth carton for the last 2' : ''}.`;
    } else {
      read = cell('Eggs', 50) + cell('Carton holds', 12) + cell('Cartons needed', '?', true) + cell('All packed?', 'must be');
      label = 'Fifty loose eggs and empty cartons that hold 12 each.';
    }
  }
  return {svg: s, read, label};
};
function HBvq(x, y1, y2, l, sz, hi) { const c = hi ? 'var(--amt)' : 'var(--quiet)'; return seg(x, y1, x, y2, c, 1.4) + seg(x - 6, y1, x + 6, y1, c, 1.4) + seg(x - 6, y2, x + 6, y2, c, 1.4) + txt(x - 10, (y1 + y2) / 2 + 5, l, {anchor: 'end', size: sz, fill: c}); }

S.cheese = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'egypt') {
    const px = n ? 20 : 60, pw = W - 2 * px, py = H * .14, rh = n ? 34 : 44, rows = [[1, 12], [2, 24], [4, 48], [8, 96]], pick = [0, 2, 3];
    s += `<rect x="${f1(px)}" y="${f1(py)}" width="${f1(pw)}" height="${f1(rh * 5.4)}" fill="var(--wood)" fill-opacity=".1" stroke="var(--ink)" stroke-width="1.4"/>` + `<ellipse cx="${f1(px)}" cy="${f1(py + rh * 2.7)}" rx="8" ry="${f1(rh * 2.7)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/><ellipse cx="${f1(px + pw)}" cy="${f1(py + rh * 2.7)}" rx="8" ry="${f1(rh * 2.7)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/>`;
    const c1 = px + pw * .32, c2 = px + pw * .62, k = clamp(p / .4) * 4, k2 = clamp((p - .45) / .2) * 3, k3 = ease((p - .7) / .1);
    s += txt(c1, py + rh * .75, 'times', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + txt(c2, py + rh * .75, 'twelve', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    rows.forEach(([a, b], i) => {
      if (k < i + .2) return; const yy = py + rh * (i + 1.75), on = pick.indexOf(i) >= 0 && k2 > pick.indexOf(i);
      s += txt(c1, yy, a, {anchor: 'middle', size: n ? 17 : 21, fill: on ? 'var(--amt)' : 'var(--ink)'}) + txt(c2, yy, b, {anchor: 'middle', size: n ? 17 : 21, fill: on ? 'var(--amt)' : 'var(--ink)'});
      if (i > 0) s += txt(px + pw * .82, yy, 'double', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
      if (on) s += txt(c1 - (n ? 30 : 44), yy, '✓', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'});
    });
    s += txt(W / 2, py + rh * 5.4 + (n ? 34 : 44), k3 > .5 ? '1 + 4 + 8 = 13, so 13 × 12 = 12 + 48 + 96 = 156' : '13 × 12: which rows add up to 13?', {anchor: 'middle', size: n ? 13 : 17, fill: k3 > .5 ? 'var(--amt)' : 'var(--ink)'});
    read = cell('Rows doubled', Math.min(4, Math.floor(k + 1e-6))) + cell('Rows ticked', '1, 4, 8') + cell('They make', '13') + cell('13 × 12', k3 > .5 ? 156 : '…', true);
    label = 'An Egyptian-style doubling table for 12: 1, 2, 4 and 8 times. Ticking 1, 4 and 8 makes 13, so 13 times 12 is 12 plus 48 plus 96, which is 156.';
  } else if (step === 'half') {
    const x0 = n ? 40 : 80, x1 = W - (n ? 20 : 40), y0 = H * .78, top = H * .16, X = MK.X(x0, x1, 0, 2.2), Y = v => y0 - (y0 - top) * v / 28;
    s += seg(x0, y0, x1, y0, 'var(--ink)', 1.6) + seg(x0, y0, x0, top - 10, 'var(--ink)', 1.6);
    [0, .5, 1, 1.5, 2].forEach(v => s += seg(X(v), y0, X(v), y0 + 6, 'var(--ink)', 1.2) + txt(X(v), y0 + 22, v + ' kg', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'}));
    [0, 6, 12, 18, 24].forEach(v => s += seg(x0 - 6, Y(v), x0, Y(v), 'var(--ink)', 1.2) + txt(x0 - 9, Y(v) + 4, '$' + v, {anchor: 'end', size: n ? 11 : 13, fill: 'var(--quiet)'}));
    s += seg(X(0), Y(0), X(2.2), Y(26.4), 'var(--fam)', 1.5, '6 5');
    const wv = lerp(2, .5, ease((p - .1) / .65)), pr = 12 * wv;
    s += `<rect x="${f1(X(wv) - 7)}" y="${f1(Y(pr))}" width="14" height="${f1(y0 - Y(pr))}" fill="var(--amt)" fill-opacity=".3" stroke="var(--amt)" stroke-width="1.6"/>` + dot(X(wv), Y(pr), 'var(--amt)', 5);
    s += txt(X(wv) + 12, Y(pr) - 8, `12 × ${fmt(wv, 2)} = $${fmt(pr, 2)}`, {size: n ? 13 : 16, fill: 'var(--amt)'});
    s += MK.pie(x0 + (n ? 40 : 70), top + (n ? 24 : 34), n ? 22 : 30, 8, [...Array(Math.round(wv / 2 * 8)).keys()], {col: 'var(--yel)'});
    s += txt(x0 + (n ? 40 : 70), top + (n ? 60 : 82), `${fmt(wv, 2)} kg of a 2 kg wheel`, {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    const word = wv > 1.02 ? 'bigger' : wv > .98 ? 'the same' : 'smaller';
    read = cell('Weight', fmt(wv, 2) + ' kg') + cell('Price', '$' + fmt(pr, 2), true) + cell('Sum', '12 × ' + fmt(wv, 2)) + cell('Answer vs 12', word);
    label = `Cheese at $12 a kilogram: ${fmt(wv, 2)} kilograms costs 12 times ${fmt(wv, 2)}, which is $${fmt(pr, 2)}.`;
  } else if (step === 'names') {
    const cx = W / 2, fs = n ? 26 : 36, g = n ? 30 : 46, rows = [[H * .28, ['4', '×', '6', '=', '24'], ['factor', '', 'factor', '', 'product']], [H * .56, ['24', '÷', '6', '=', '4'], ['dividend', '', 'divisor', '', 'quotient']], [H * .84, ['50', '÷', '12', '=', '4 r 2'], ['', '', '', '', 'remainder 2']]];
    rows.forEach(([y, t, l]) => t.forEach((c, i) => { const x = cx + (i - 2) * g * (i === 4 && c.length > 2 ? 1.25 : 1); s += txt(x, y, c, {anchor: 'middle', size: fs, fill: i % 2 ? 'var(--ink)' : i === 4 ? 'var(--amt)' : 'var(--fam)'}); if (l[i]) s += txt(x, y - fs - 4, l[i], {anchor: 'middle', size: n ? 10 : 13, fill: 'var(--quiet)'}); }));
    read = cell('Groups of groups', 'multiplication') + cell('Sharing or packing', 'division') + cell('Result of ×', 'product') + cell('Result of ÷', 'quotient', true);
    label = 'Four times six equals twenty-four labelled factor, factor, product; twenty-four divided by six labelled dividend, divisor, quotient; fifty divided by twelve is four remainder two.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '102', title: 'Groups of groups', real: 'Multiplication and division',
  intro: 'Adding the same number again and again gets slow. Group it: rows of eggs, trays of rows. Multiplying counts the groups, and dividing undoes it two different ways.',
  remember: ['101', 'If 8 − 3 = 5, which of these is true too?', [['3 − 8 = 5', 0], ['5 + 3 = 8', 1], ['8 + 5 = 3', 0]], 'One fact, four sentences: taking away undoes putting together. Today multiplying and dividing make the same kind of pair.'],
  cards: [
    ['tray', 'hook', 1.4, 'The scene', 'Count by rows', '<p>The egg seller never counts eggs one by one. A tray has 5 rows of 6, so she counts rows: six, twelve, eighteen, twenty-four, thirty.</p><p>By the time you\'d have counted the first row, she\'s done.</p>'],
    ['tray', 'rows', 1.3, 'Groups of groups', 'Four rows of six', '<p>4 rows of 6 eggs is 6 + 6 + 6 + 6 = 24. Writing the same number four times gets old, so we write <b>4 × 6</b>.</p><p>Read the × sign as "groups of": 4 groups of 6.</p>'],
    ['tray', 'turn', 1.3, 'Turn the tray', '4 × 6 is 6 × 4', '<p>6 + 6 + 6 + 6 and 4 + 4 + 4 + 4 + 4 + 4 don\'t look like the same sum. Turn the tray a quarter turn and they are: the same 24 eggs, read the other way.</p><p>The order of multiplying doesn\'t matter. The tray shows you why.</p>'],
    ['tray', 'split', 1.3, 'Split the tray', '7 × 6 = 30 + 12', '<p>Forgot 7 × 6? Slide a divider across the tray: 5 rows of 6 is 30, and 2 rows of 6 is 12.</p><p>30 + 12 = 42. Any factor can be split into easy pieces.</p>'],
    ['tray', 'big', 1.5, 'Try it', '23 × 14 as a field', '<p>Before you scroll: split 23 × 14 in your head.</p><p>Now picture a field 23 squares wide and 14 deep. Cut it along the tens lines from 004: 200 + 30 + 80 + 12 = 322. Long multiplication is exactly this, written small.</p>', null, 'try'],
    ['share', 'share', 1.3, 'Division, job one', 'Share it out', '<p>12 eggs, 3 baskets. Deal them out one at a time like cards until the bowl is empty. Each basket gets 4.</p><p>The question was "how many in each group?"</p>'],
    ['share', 'pack', 1.3, 'Division, job two', 'Pack it up', '<p>Now pack the same 12 eggs into boxes that hold 3. You fill 4 boxes.</p><p>Same sum, 12 ÷ 3 = 4, different question: "how many groups?" Sharing and packing are the two jobs of division.</p>'],
    ['share', 'undo', 1.4, 'One fact, four sentences', 'Dividing undoes multiplying', '<p>A tray of 3 rows of 4 eggs holds four sentences:</p><p class="formula">3 × 4 = 12 · 4 × 3 = 12 · 12 ÷ 3 = 4 · 12 ÷ 4 = 3</p><p>Dividing asks for a missing side when you know the total.</p>'],
    ['share', 'guess', 1, 'Your guess first', '50 eggs, cartons of 12', '<p>You have 50 eggs to pack. A carton holds 12. How many cartons do you need?</p>', {id: 'cart', correct: '5', opts: [['4', '4'], ['4r2', '4 r 2'], ['4.17', '4.17'], ['5', '5']], ok: 'Yes. 4 cartons hold 48, and the last 2 eggs still need a carton: 5.', no: 'Not quite. 50 ÷ 12 is 4 r 2, but the 2 left over still need a carton. The answer is 5.'}],
    ['share', 'left', 1.5, 'Leftovers count', 'The remainder needs a carton', '<p>4 full cartons, 2 eggs over. Those 2 need a fifth carton.</p><p>A US test asked 13-year-olds how many 36-seat buses carry 1,128 soldiers. About 70% divided correctly, but only 23% said 32 buses. Many wrote "31 remainder 12."</p>'],
    ['cheese', 'egypt', 1.4, 'A little history', 'Multiplying by doubling', '<p>Egyptian scribes about 3,500 years ago multiplied with only doubling and adding. For 13 × 12: double 12 to get 24, 48, 96. Pick the rows that make 13 (1 + 4 + 8) and add those.</p><p>The Rhind papyrus is full of it.</p>'],
    ['cheese', 'half', 1.4, 'Where the picture stops', 'Half a group?', '<p>Cheese is $12 a kilo. Half a kilo is 12 × ½ = $6. You multiplied and got <i>less</i>.</p><p>"Groups of" breaks for half a group. Many trainee teachers in studies reach for division here, sure that multiplying makes bigger. It only does for numbers above 1.</p>'],
    ['cheese', 'names', 1.1, 'Now the real names', 'Multiplication and division', '<p>You multiply <b>factors</b> to get a <b>product</b>. In a division the total is the <b>dividend</b>, you divide by the <b>divisor</b>, the answer is the <b>quotient</b>, and what\'s left is the <b>remainder</b>.</p><p class="formula">a × (b + c) = a × b + a × c']
  ],
  sheets: [['tray', '102A'], ['share', '102B'], ['cheese', '102C']],
  prac: [
    ['Work out 6 × 14 by splitting the tray.', ['Split 14 into 10 + 4.', '6 × 10 = 60 and 6 × 4 = 24.', '60 + 24 = <b>84</b>.']],
    ['75 eggs, cartons of 12. How many cartons do you need to pack them all?', '<b>7.</b> 75 ÷ 12 = 6 r 3: six full cartons hold 72, and the last 3 eggs need a seventh.'],
    ['A tray holds 5 rows of 6 eggs. The stall has 7 full trays and 4 loose eggs. How many eggs? How many full dozens is that?', '<b>214 eggs; 17 full dozen.</b> 7 × 30 + 4 = 214. Then 214 ÷ 12 = 17 r 10.']
  ],
  names: [['Groups of groups', 'Multiplication. The numbers are factors; the result is the product.'], ['Rows and columns', 'An array. Its area is the product.'], ['Turn the tray', 'The commutative property: a × b = b × a.'], ['Split the tray', 'The distributive property: a × (b + c) = a × b + a × c.'], ['Share it out', 'Partitive (sharing) division: how many in each group.'], ['Pack it up', 'Quotitive (measurement) division: how many groups.'], ['What\'s left over', 'The remainder. 50 ÷ 12 = 4 r 2.'], ['Doubling and adding', 'Egyptian multiplication, also called duplation; its cousin is Russian peasant multiplication.']],
  sources: [
    ['Schoenfeld 1988, When good teaching leads to bad results (the NAEP bus problem)', 'https://jwilson.coe.uga.edu/EMAT7050/SchoenfeldGoodTchngBadRslts.pdf'],
    ['Fischbein, Deri, Nello & Marino 1985, implicit models in multiplication and division', 'https://www.bohrium.com/paper-details/the-role-of-implicit-models-in-solving-verbal-problems-in-multiplication-and-division/812097290608050178-10867'],
    ['Tirosh & Graeber 1989, preservice teachers\' explicit beliefs about multiplication and division', 'https://doi.org/10.1007/BF00356042'],
    ['Barmby, Harries, Higgins & Suggate 2009, the array representation in multiplication', 'https://doi.org/10.1007/s10649-008-9145-1'],
    ['MacTutor, Mathematics in Egyptian papyri (doubling in the Rhind papyrus)', 'https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/']
  ],
  outro: 'Next door: 103 Parts of a whole cuts groups into equal parts, 107 Multiplying by itself repeats multiplying, and 109 Which step first? settles the order of operations.'
};
buildPage(PAGE);
