/* ---------- 109 Which step first?: scenes ---------- */
const S = {};
/* a pocket calculator with a display and a key grid; hot = the key being pressed */
function calc(x, y, w, h, title, disp, hot, o = {}) {
  let g = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="12" fill="var(--card)" stroke="${o.col || 'var(--ink)'}" stroke-width="1.6"/>`;
  g += txt(x + w / 2, y + 20, title, {anchor: 'middle', size: o.size || 13, fill: 'var(--quiet)'});
  g += `<rect x="${f1(x + 10)}" y="${f1(y + 30)}" width="${f1(w - 20)}" height="${f1(h * .2)}" rx="4" fill="var(--grn)" fill-opacity=".12" stroke="var(--grn)" stroke-width="1.2"/>`;
  g += txt(x + w - 18, y + 30 + h * .2 * .7, disp, {anchor: 'end', size: Math.min(26, h * .13), fill: o.dispCol || 'var(--ink)'});
  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'], kw = (w - 20) / 4, ky0 = y + 40 + h * .2, kh = (h - (ky0 - y) - 10) / 4;
  keys.forEach((k, i) => { const kx = x + 10 + (i % 4) * kw, kyy = ky0 + Math.floor(i / 4) * kh, on = k === hot; g += `<rect x="${f1(kx + 2)}" y="${f1(kyy + 2)}" width="${f1(kw - 4)}" height="${f1(kh - 4)}" rx="5" fill="${on ? 'var(--amt)' : 'none'}" fill-opacity="${on ? .35 : 0}" stroke="${on ? 'var(--amt)' : 'var(--line)'}" stroke-width="1.1"/>` + txt(kx + kw / 2, kyy + kh / 2 + 5, k, {anchor: 'middle', size: Math.min(15, kh * .45), fill: on ? 'var(--amt)' : 'var(--ink)'}); });
  return g;
}
/* expression trees: [op, left, right] or a number */
const OPS = {'+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b, '^': (a, b) => a ** b};
const val = t => Array.isArray(t) ? OPS[t[0]](val(t[1]), val(t[2])) : t;
function drawTree(t, x0, x1, y0, dy, done, o = {}) {
  let leaf = 0; const nodes = [], steps = [];
  const lay = (u, d) => { if (!Array.isArray(u)) { const nd = {u, d, i: leaf++}; nodes.push(nd); return nd; } const L = lay(u[1], d + 1), R = lay(u[2], d + 1), nd = {u, d, L, R}; nd.i = (L.i + R.i) / 2; nodes.push(nd); steps.push(nd); return nd; };
  const root = lay(t, 0), X = i => leaf > 1 ? x0 + (x1 - x0) * i / (leaf - 1) : (x0 + x1) / 2, r = o.r || 18, c = o.col || 'var(--amt)';
  const doneSet = new Set(steps.slice(0, done)), hidden = new Set();
  steps.slice(0, done).forEach(nd => { hidden.add(nd.L); hidden.add(nd.R); });
  let g = '';
  nodes.forEach(nd => { if (!nd.L) return; [nd.L, nd.R].forEach(ch => { const op = doneSet.has(nd) ? .4 : 1; g += seg(X(nd.i), y0 + nd.d * dy, X(ch.i), y0 + ch.d * dy, 'var(--quiet)', 1.4, '', op); }); });
  nodes.forEach(nd => {
    let faded = false; steps.slice(0, done).forEach(s2 => { const under = (m) => m === nd || (m.L && (under(m.L) || under(m.R))); if (s2 !== nd && (under(s2.L) || under(s2.R))) faded = true; });
    const x = X(nd.i), y = y0 + nd.d * dy, op = faded ? .45 : 1;
    if (nd.L && doneSet.has(nd)) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2" opacity="${op}"/>` + txt(x, y + 6, fmtv(val(nd.u)), {anchor: 'middle', size: o.size || 16, fill: 'var(--ink)', op});
    else if (nd.L) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.5" opacity="${op}"/>` + txt(x, y + 6, nd.u[0] === '^' ? 'power' : nd.u[0], {anchor: 'middle', size: nd.u[0] === '^' ? 11 : (o.size || 16) + 2, fill: 'var(--ink)', op});
    else g += txt(x, y + 6, nd.u, {anchor: 'middle', size: o.size || 16, fill: 'var(--ink)', op});
  });
  return {svg: g, steps: steps.length, value: val(t)};
}
const fmtv = v => Number.isInteger(v) ? String(v) : String(+v.toFixed(2));

S.till = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'hook') {
    const keys = ['5', '+', '3', '×', '2', '='], k = Math.min(6, Math.floor(clamp(p / .75) * 6 + 1e-6)), hot = k > 0 && k <= 6 && p < .8 ? keys[k - 1] : null;
    const basic = ['5', '5', '3', '8', '2', '16'], sci = ['5', '5', '3', '3', '2', '11'];
    const cw = Math.min(W * .38, 190), ch = Math.min(H * .72, 300), y = H * .14;
    s += calc(W * .27 - cw / 2, y, cw, ch, 'basic calculator', k ? basic[k - 1] : '0', hot, {dispCol: k === 6 ? 'var(--no)' : 'var(--ink)', size: sz}) + calc(W * .73 - cw / 2, y, cw, ch, 'phone, scientific', k ? sci[k - 1] : '0', hot, {dispCol: k === 6 ? 'var(--ok)' : 'var(--ink)', size: sz});
    s += txt(W / 2, H * .08, 'keys pressed: ' + keys.slice(0, k).join(' '), {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--ink)'});
    read = cell('Keys', '5 + 3 × 2 =') + cell('Basic says', k === 6 ? 16 : '…') + cell('Scientific says', k === 6 ? 11 : '…', true) + cell('Same keys?', 'yes');
    label = 'Two calculators given the same keys, 5 plus 3 times 2: the basic one shows 16, the scientific one 11.';
  } else if (step === 'groups' || step === 'brackets') {
    const grp = step === 'groups', rx = W * (n ? .08 : .12), rw = Math.min(W * .5, 260), ry = H * .12, k = clamp(p / .7) * 4, lines = Math.floor(k + 1e-6);
    s += `<path d="M${f1(rx)} ${f1(ry)}L${f1(rx + rw)} ${f1(ry)}L${f1(rx + rw)} ${f1(ry + H * .5)}l-10 8l-10 -8l-10 8l-10 -8l-10 8L${f1(rx)} ${f1(ry + H * .5)}Z" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/>`;
    const rows = grp ? [['melon', '5'], ['3 apples × $2', '3 × 2 = 6'], ['', ''], ['TOTAL', '5 + 6 = 11']] : [['basket 1: melon + apples', '5 + 3 = 8'], ['basket 2: the same', '× 2'], ['', ''], ['TOTAL', '(5 + 3) × 2 = 16']];
    rows.forEach(([a, b], i) => { if (i >= lines || !a) return; const yy = ry + 34 + i * (n ? 30 : 38); s += txt(rx + 12, yy, a, {size: n ? 11 : 13, fill: i === 3 ? 'var(--ink)' : 'var(--quiet)', weight: i === 3 ? 700 : null}) + txt(rx + rw - 12, yy + (n ? 16 : 0), b, {anchor: 'end', size: n ? 12 : 14, fill: i === 3 ? 'var(--amt)' : 'var(--ink)'}); });
    if (lines > 2) s += seg(rx + 12, ry + 34 + 2.4 * (n ? 30 : 38), rx + rw - 12, ry + 34 + 2.4 * (n ? 30 : 38), 'var(--ink)', 1, '4 3');
    const px = rx + rw + (n ? 14 : 30), pw = W - px - 10;
    if (grp) { s += MK.fruit(px + pw * .2, H * .3, n ? 14 : 20, 'melon') + txt(px + pw * .2, H * .3 + 36, '$5', {anchor: 'middle', size: sz}); for (let i = 0; i < 3; i++) s += MK.fruit(px + pw * .5 + i * (n ? 18 : 26), H * .3, n ? 8 : 11, 'apple'); s += txt(px + pw * .5 + (n ? 18 : 26), H * .3 + 36, '3 × $2', {anchor: 'middle', size: sz}); }
    else for (let b = 0; b < 2; b++) { const bx = px + pw * (.3 + b * .45), by = H * .36; s += `<path d="M${f1(bx - 34)} ${f1(by)}L${f1(bx + 34)} ${f1(by)}L${f1(bx + 26)} ${f1(by + 24)}L${f1(bx - 26)} ${f1(by + 24)}Z" fill="var(--wood)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.3"/>` + MK.fruit(bx - 12, by - 12, n ? 10 : 13, 'melon') + MK.fruit(bx + 14, by - 8, n ? 6 : 8, 'apple') + txt(bx, by + 44, '$8', {anchor: 'middle', size: sz}); }
    read = grp ? cell('Melon', '$5') + cell('Apples', '3 × 2 = $6') + cell('Total', lines >= 4 ? '$11' : '…', true) + cell('× first', 'it\'s one line')
      : cell('One basket', '5 + 3 = $8') + cell('Baskets', 2) + cell('Total', lines >= 4 ? '$16' : '…', true) + cell('Brackets', 'do me first');
    label = grp ? 'A receipt: melon 5 dollars, 3 apples at 2 dollars is 6, total 11.' : 'Two baskets each holding a 5 dollar melon and 3 dollars of apples: 8 each, 16 in all.';
  } else if (step === 'powers') {
    const k = ease((p - .1) / .5), es = Math.min(W * .045, H * .07, 26), y = H * .22;
    const trayAt = (x, rows, cols, lab) => { let g = `<rect x="${f1(x - 4)}" y="${f1(y - 4)}" width="${f1(cols * es + 8)}" height="${f1(rows * es + 8)}" rx="4" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) g += `<ellipse cx="${f1(x + c * es + es / 2)}" cy="${f1(y + r * es + es / 2)}" rx="${f1(es * .3)}" ry="${f1(es * .37)}" fill="var(--yel)" fill-opacity=".3" stroke="var(--yel)" stroke-width="1.1"/>`; return g + txt(x + cols * es / 2, y + rows * es + 24, lab, {anchor: 'middle', size: sz, fill: 'var(--ink)'}); };
    const lx = W * .06; s += trayAt(lx, 3, 3, '3²') + trayAt(lx + 3 * es + 16, 3, 3, '3²');
    s += txt(lx + 3 * es + 8, y + 3 * es + 52, '2 × 3² = 2 × 9 = 18', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)', op: k});
    const rx = W * .56; if (k > .3) s += `<g opacity="${clamp((k - .3) / .4).toFixed(2)}">${trayAt(rx, 6, 6, '(2 × 3)² = 6² = 36')}</g>`;
    s += txt(W / 2, H * .1, 'the power belongs only to the number it sits on', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
    read = cell('3²', '3 × 3 = 9') + cell('2 × 3²', 18, true) + cell('(2 × 3)²', 36) + cell('Powers go', 'before ×');
    label = 'Two square trays of 3 by 3 eggs make 18; one tray of 6 by 6 makes 36.';
  } else if (step === 'leftright') {
    const y1 = H * .3, y2 = H * .66, k = clamp(p / .7) * 2;
    const tape = (y, a, b, c, l1, r1, l2, r2, wrong) => {
      let g = txt(W * .08, y, a, {size: n ? 22 : 30, fill: 'var(--ink)'});
      if (k > .3) g += txt(W * .08, y + (n ? 30 : 40), '→ ' + b, {size: n ? 17 : 22, fill: 'var(--amt)', op: clamp((k - .3) * 2)});
      if (k > 1.1) g += txt(W * .08, y + (n ? 56 : 74), '→ ' + c, {size: n ? 17 : 22, fill: 'var(--amt)', op: clamp((k - 1.1) * 2)});
      if (k > 1.6) g += txt(W * .92, y + (n ? 30 : 40), wrong, {anchor: 'end', size: n ? 12 : 15, fill: 'var(--no)'}) + seg(W * .92 - (n ? 100 : 150), y + (n ? 25 : 34), W * .92, y + (n ? 25 : 34), 'var(--no)', 1.4);
      return g;
    };
    s += tape(y1, '12 ÷ 3 × 2', '4 × 2', '8', '', '', '', '', '12 ÷ 6 = 2 ✗') + tape(y2, '10 − 4 + 3', '6 + 3', '9', '', '', '', '', '10 − 7 = 3 ✗');
    s += txt(W / 2, H * .1, 'same rank? work left to right, like reading', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--quiet)'});
    read = cell('12 ÷ 3 × 2', k > 1.1 ? 8 : '…', true) + cell('Not', 2) + cell('10 − 4 + 3', k > 1.1 ? 9 : '…', true) + cell('Not', 3);
    label = 'Twelve divided by 3 times 2 worked left to right is 8; ten minus 4 plus 3 is 9.';
  } else if (step === 'ladder') {
    const rungs = [['( )', 'brackets first'], ['x²', 'powers'], ['×  ÷', 'times and divide, left to right'], ['+  −', 'add and take away, left to right']], k = clamp(p / .7) * 4;
    const x0 = W * .14, x1 = W * .86, top = H * .14, gap = (H * .72) / 4;
    s += seg(x0, top - 10, x0, top + gap * 4 - 10, 'var(--wood)', 3) + seg(x1, top - 10, x1, top + gap * 4 - 10, 'var(--wood)', 3);
    rungs.forEach(([a, b], i) => { const y = top + gap * i + gap * .4, on = k > i; s += seg(x0, y, x1, y, on ? 'var(--amt)' : 'var(--wood)', on ? 3 : 2) + txt(x0 + 16, y - 10, a, {size: n ? 18 : 22, fill: on ? 'var(--amt)' : 'var(--quiet)'}) + txt(x0 + (n ? 70 : 90), y - 10, b, {size: n ? 12 : 15, fill: on ? 'var(--ink)' : 'var(--quiet)'}); });
    s += txt(W / 2, top + gap * 4 + 14, 'climb down: higher rungs go first', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    read = cell('1st', 'brackets') + cell('2nd', 'powers') + cell('3rd', '× ÷ together', true) + cell('4th', '+ − together', true);
    label = 'A ladder of four rungs: brackets, powers, times and divide, add and take away.';
  }
  return {svg: s, read, label};
};

S.tree = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  const T1 = ['+', 5, ['×', 3, 2]];
  if (step === 'tree') {
    const k = Math.min(2, Math.floor(clamp((p - .15) / .6) * 2 + 1e-6));
    s += txt(W / 2, H * .12, '5 + 3 × 2', {anchor: 'middle', size: n ? 24 : 32, fill: 'var(--ink)'});
    const t = drawTree(T1, W * .3, W * .7, H * .32, H * .2, k, {r: n ? 18 : 22, size: n ? 16 : 20});
    s += t.svg + txt(W / 2, H * .92, k === 0 ? 'the × sits lower in the tree, so it is worked first' : k === 1 ? '3 × 2 = 6' : '5 + 6 = 11', {anchor: 'middle', size: n ? 13 : 16, fill: k ? 'var(--amt)' : 'var(--quiet)'});
    read = cell('Flat line', '5 + 3 × 2') + cell('Tree root', '+') + cell('First worked', '3 × 2') + cell('Value', k === 2 ? 11 : '…', true);
    label = 'An expression tree for 5 plus 3 times 2: the times node below the plus node is worked first, giving 6 and then 11.';
  } else if (step === 'guess' || step === 'reveal') {
    s += txt(W / 2, H * .14, '6 ÷ 2 × 3 = ?', {anchor: 'middle', size: n ? 26 : 34, fill: 'var(--ink)'});
    if (step === 'guess') {
      const ty = H * .5; s += txt(W * .36, ty, '÷', {anchor: 'middle', size: n ? 30 : 40, fill: 'var(--amt)'}) + txt(W * .64, ty, '×', {anchor: 'middle', size: n ? 30 : 40, fill: 'var(--amt)'}) + txt(W / 2, ty - (n ? 4 : 6), 'or', {anchor: 'middle', size: sz, fill: 'var(--quiet)'}) + txt(W / 2, ty + (n ? 40 : 54), 'which sign goes first?', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--quiet)'});
      read = cell('Signs', '÷ and ×') + cell('Same rank?', 'yes') + cell('Answer', '?', true) + cell('Rule', 'left to right?');
      label = 'The expression 6 divided by 2 times 3, answer unknown.';
    } else {
      const k = clamp((p - .1) / .55), d = Math.floor(k * 2 + 1e-6), gv = G['109-ltr'];
      const A = ['×', ['÷', 6, 2], 3], B = ['÷', 6, ['×', 2, 3]];
      s += drawTree(A, W * .06, W * .42, H * .36, H * .17, d, {r: n ? 15 : 19, size: n ? 13 : 16, col: 'var(--ok)'}).svg + drawTree(B, W * .58, W * .94, H * .36, H * .17, d, {r: n ? 15 : 19, size: n ? 13 : 16, col: 'var(--no)'}).svg;
      s += txt(W * .24, H * .9, 'left to right: 3 × 3 = 9 ✓', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--ok)'}) + txt(W * .76, H * .9, '× first: 6 ÷ 6 = 1 ✗', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)'});
      if (gv === '1') s += txt(W / 2, H * .25, 'The M in PEMDAS doesn\'t outrank the D.', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)'});
      read = cell('Left to right', d === 2 ? 9 : '…', true) + cell('× first', d === 2 ? 1 : '…') + cell('÷ and ×', 'same rung') + cell('Agreed answer', 9);
      label = 'Two trees for 6 divided by 2 times 3: left to right gives 9, multiplying first gives 1.';
    }
  } else if (step === 'viral') {
    const k = clamp((p - .1) / .55), d = Math.floor(k * 3 + 1e-6);
    s += txt(W / 2, H * .14, '8 ÷ 2(2 + 2)', {anchor: 'middle', size: n ? 26 : 34, fill: 'var(--ink)'});
    const A = ['×', ['÷', 8, 2], ['+', 2, 2]], B = ['÷', 8, ['×', 2, ['+', 2, 2]]];
    s += drawTree(A, W * .06, W * .42, H * .34, H * .16, Math.min(3, d), {r: n ? 15 : 18, size: n ? 13 : 15, col: 'var(--rate)'}).svg + drawTree(B, W * .58, W * .94, H * .34, H * .16, Math.min(3, d), {r: n ? 15 : 18, size: n ? 13 : 15, col: 'var(--yel)'}).svg;
    s += txt(W * .24, H * .93, 'read ÷ and × left to right: 16', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--rate)'}) + txt(W * .76, H * .93, '2(…) as one block: 1', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--yel)'});
    read = cell('Reading 1', d >= 3 ? 16 : '…') + cell('Reading 2', d >= 3 ? 1 : '…') + cell('Who\'s right?', 'the writer\'s job', true) + cell('Fix', 'brackets or a bar');
    label = 'Two readings of 8 divided by 2 times the bracket 2 plus 2: one gives 16, the other 1.';
  }
  return {svg: s, read, label};
};

S.bar = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'bar') {
    const cx = W / 2, y = H * .34, fs = n ? 26 : 36, k = clamp(p / .7);
    s += txt(cx, y - 14, k > .35 ? '12' : '3 + 9', {anchor: 'middle', size: fs, fill: k > .35 ? 'var(--amt)' : 'var(--ink)'}) + seg(cx - fs * 1.6, y, cx + fs * 1.6, y, 'var(--ink)', 2.4) + txt(cx, y + fs + 4, '4', {anchor: 'middle', size: fs});
    s += txt(cx + fs * 2.2, y + fs * .3, k > .7 ? '= 3' : '', {size: fs, fill: 'var(--amt)'});
    s += `<rect x="${f1(cx - fs * 1.8)}" y="${f1(y - fs - 14)}" width="${f1(fs * 3.6)}" height="${f1(fs + 8)}" rx="8" fill="none" stroke="var(--amt)" stroke-width="1.4" stroke-dasharray="5 4" opacity="${k > .1 ? 1 : 0}"/>`;
    const y2 = H * .74;
    s += txt(W * .27, y2 - 12, '8', {anchor: 'middle', size: n ? 20 : 26}) + seg(W * .27 - 50, y2, W * .27 + 50, y2, 'var(--ink)', 2) + txt(W * .27, y2 + 26, '2(2 + 2)', {anchor: 'middle', size: n ? 18 : 22}) + txt(W * .27, y2 + 54, '= 1', {anchor: 'middle', size: sz, fill: 'var(--yel)'});
    s += txt(W * .73, y2 + 8, '8 ÷ 2 · (2 + 2)', {anchor: 'middle', size: n ? 16 : 20}) + txt(W * .73, y2 + 54, '= 16', {anchor: 'middle', size: sz, fill: 'var(--rate)'});
    read = cell('Bar works like', 'brackets') + cell('Top first', '3 + 9 = 12') + cell('Then divide', '12 ÷ 4 = 3', true) + cell('Ambiguity', 'gone');
    label = 'Three plus nine over four: the fraction bar groups the top, so it is 12 over 4, which is 3.';
  } else if (step === 'try') {
    const lines = ['20 − 2 × 3 + 4² ÷ 8', '20 − 2 × 3 + 16 ÷ 8', '20 − 6 + 16 ÷ 8', '20 − 6 + 2', '14 + 2', '16'], why = ['', 'power first: 4² = 16', '× and ÷, left to right: 2 × 3 = 6', '16 ÷ 8 = 2', '+ and −, left to right: 20 − 6 = 14', '14 + 2 = 16'];
    const k = Math.min(5, Math.floor(clamp((p - .1) / .65) * 5 + 1e-6)), lh = Math.min(H * .13, 52);
    for (let i = 0; i <= k; i++) { const y = H * .14 + i * lh; s += txt(W * .08, y, lines[i], {size: n ? 16 : 22, fill: i === k ? 'var(--amt)' : 'var(--ink)', op: i === k ? 1 : .55}) + txt(W * .95, y, why[i], {anchor: 'end', size: n ? 10 : 13, fill: 'var(--quiet)'}); }
    read = cell('Step', k + ' of 5') + cell('Doing', ['look first', 'powers', '× ÷', '× ÷', '+ −', 'done'][k]) + cell('Line', lines[k], true) + cell('Answer', k === 5 ? 16 : '…');
    label = `Working 20 minus 2 times 3 plus 4 squared divided by 8 one step at a time: ${lines[k]}.`;
  } else if (step === 'names') {
    const cx = W / 2, y = H * .45, fs = n ? 22 : 30;
    const parts = [['(', 'var(--amt)'], ['7 − 2', 'var(--ink)'], [')', 'var(--amt)'], ['²', 'var(--fam)'], [' × 4', 'var(--ink)'], [' + 1', 'var(--ink)']];
    s += txt(cx, y, '(7 − 2)² × 4 + 1', {anchor: 'middle', size: fs + 6, fill: 'var(--ink)'});
    const lab = (dx, dy, t, c) => seg(cx + dx, y + (dy > 0 ? 10 : -fs), cx + dx, y + dy, c, 1.1) + txt(cx + dx, y + dy + (dy > 0 ? 16 : -6), t, {anchor: 'middle', size: n ? 11 : 14, fill: c});
    s += lab(-fs * 3, -60, 'brackets', 'var(--amt)') + lab(-fs * .8, -96, 'exponent (power)', 'var(--fam)') + lab(fs * 1.3, 50, 'multiply', 'var(--ink)') + lab(fs * 3.1, 90, 'add', 'var(--ink)');
    s += txt(cx, H * .9, 'value: 25 × 4 + 1 = 101', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    read = cell('Agreed order', 'precedence') + cell('US', 'PEMDAS') + cell('UK', 'BODMAS') + cell('Same rung', 'left to right', true);
    label = 'The expression bracket 7 minus 2, squared, times 4, plus 1, with its brackets, exponent, multiply and add labelled; its value is 101.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '109', title: 'Which step first?', real: 'Order of operations',
  intro: 'A line of numbers and signs is a set of instructions. If two people do the steps in different orders, they get different answers. So everyone agreed on an order, and it isn\'t arbitrary: it follows how a receipt is built.',
  remember: ['102', '4 rows of 6 eggs, plus 3 loose eggs. How many eggs?', [['27', 1], ['42', 0], ['36', 0]], 'You counted the rows first, 4 × 6 = 24, then added the 3. That habit is the rule this page names.'],
  cards: [
    ['till', 'hook', 1.4, 'The scene', 'Two calculators, two answers', '<p>The stallholder types 5 + 3 × 2 into her old calculator and gets 16. Her phone, given the same keys, says 11.</p><p>Neither is broken. They follow different rules about which step comes first.</p>'],
    ['till', 'groups', 1.3, 'Times makes a group', 'Read it like a receipt', '<p>A melon for $5 and 3 apples at $2. The receipt prices each line first, 3 × 2 = 6, then adds the lines: 5 + 6 = 11.</p><p>Multiplying makes one amount out of a group (102), so it goes before adding. The phone is right.</p>'],
    ['till', 'brackets', 1.2, 'Brackets', 'Do me first', '<p>Want two of everything? Write <b>(5 + 3) × 2</b>. The brackets say "work this out first": each basket is $8, two baskets are $16.</p><p>That\'s what the old calculator did, because it works each key as soon as you press it.</p>'],
    ['till', 'powers', 1.2, 'Powers', 'Squares go before times', '<p>3² means 3 × 3, a square tray of 9 eggs. So 2 × 3² is two trays: 18.</p><p>A power belongs only to the number it sits on. To square the 6, write (2 × 3)² = 36. Node 107 picks powers up properly.</p>'],
    ['till', 'leftright', 1.3, 'Same rank', 'Left to right', '<p>× and ÷ are equals; so are + and −. When equals meet, work left to right, the way you read.</p><p>12 ÷ 3 × 2 is 4 × 2 = 8, not 12 ÷ 6. And 10 − 4 + 3 is 9, not 3.</p>'],
    ['till', 'ladder', 1.2, 'The whole agreement', 'Four rungs', '<p>Brackets, then powers, then × and ÷ together, then + and − together. On each rung, left to right.</p><p>PEMDAS lists M before D, so many people think multiplying always comes first. They share a rung.</p>'],
    ['tree', 'tree', 1.3, 'What the rules really do', 'A line is secretly a tree', '<p>The rules turn a flat line into a tree. The × sits lower in the tree, so it gets worked first, and its answer climbs up to the +.</p><p>Every expression has one tree. The order of operations is how you find it.</p>'],
    ['tree', 'guess', 1, 'Your guess first', '6 ÷ 2 × 3', '<p>What is 6 ÷ 2 × 3?</p>', {id: 'ltr', correct: '9', opts: [['1', '1'], ['9', '9'], ['6', '6'], ['36', '36']], ok: 'Yes. ÷ and × share a rung, so go left to right: 6 ÷ 2 = 3, then 3 × 3 = 9.', no: 'Not quite. It\'s 9. ÷ and × share a rung, so go left to right: 6 ÷ 2 = 3, then 3 × 3 = 9.'}],
    ['tree', 'reveal', 1.4, 'Two trees', 'Left to right wins', '<p>Read left to right and the tree is (6 ÷ 2) × 3 = 9. Multiply first and you build a different tree, 6 ÷ (2 × 3) = 1.</p><p>Only one tree is the agreed one. If you mean the other, add brackets.</p>'],
    ['tree', 'viral', 1.5, 'Where the rules stop', 'The one that split the internet', '<p>In 2019, 8 ÷ 2(2 + 2) went viral. Left to right gives 16; treating 2(2 + 2) as one block gives 1.</p><p>Writers in the 1910s and 1920s already noted there was no agreement on this case. The real fix: don\'t write it that way.</p>'],
    ['bar', 'bar', 1.3, 'The bar is a bracket', 'Write it so nobody guesses', '<p>A fraction bar groups everything above it and everything below it. (3 + 9)/4 is 3 with no argument.</p><p>Written with a bar, the viral sum has only one reading, whichever one you mean.</p>'],
    ['bar', 'try', 1.4, 'Try it', 'One line, five steps', '<p>Before you scroll, work out 20 − 2 × 3 + 4² ÷ 8.</p><p>Powers, then × and ÷ left to right, then + and − left to right. You should land on 16.</p>', null, 'try'],
    ['bar', 'names', 1.1, 'Now the real names', 'Order of operations', '<p>The agreed order is the <b>order of operations</b> (<b>precedence</b>). A small raised number is an <b>exponent</b>. The US says PEMDAS, Britain BODMAS: same rules.</p><p class="formula">( ) → powers → × ÷ → + −</p>']
  ],
  sheets: [['till', '109A'], ['tree', '109B'], ['bar', '109C']],
  prac: [
    ['Work out 2 + 4 × (7 − 2)² ÷ 10.', ['Brackets: 7 − 2 = 5. Power: 5² = 25.', '× and ÷ left to right: 4 × 25 = 100, then 100 ÷ 10 = 10.', 'Last, add: 2 + 10 = <b>12</b>.']],
    ['A receipt: 3 loaves at $4, 2 cheeses at $6, and a $5 coupon off. Write one line for the total and work it out.', '<b>3 × 4 + 2 × 6 − 5 = 19.</b> Price each line first: 12 + 12 − 5 = $19.'],
    ['Put one pair of brackets into 2 + 3 × 4 − 1 to make it equal 19.', '<b>(2 + 3) × 4 − 1 = 19.</b> Every other place for the brackets gives 11 or 13.']
  ],
  names: [['The agreed order of steps', 'Order of operations, or operator precedence.'], ['Brackets', 'Parentheses ( ), grouping symbols.'], ['A small raised number', 'An exponent, or power.'], ['× and ÷, + and −, left to right', 'Left-to-right (left-associative) evaluation for operations of equal rank.'], ['A calculator that works each key at once', 'Immediate execution. Scientific calculators use precedence.'], ['The flat line as a tree', 'An expression tree (parse tree).'], ['School memory aids', 'PEMDAS (US), BODMAS (UK), BEDMAS (Canada).']],
  sources: [
    ['Order of operations: conventions, acronyms and the ambiguous cases', 'https://en.wikipedia.org/wiki/Order_of_operations'],
    ['The Conversation, the simple reason a viral math equation stumped the internet', 'https://theconversation.com/the-simple-reason-a-viral-math-equation-stumped-the-internet-176518'],
    ['Knill, ambiguity in mathematics (Lennes 1917; no agreement in the 1920s on ÷ with implied ×)', 'https://people.math.harvard.edu/~knill/pedagogy/ambiguity/'],
    ['Scientific American, the only way to win is not to play the game', 'https://www.scientificamerican.com/blog/roots-of-unity/the-only-way-to-win-is-not-to-play-the-game/'],
    ['NZ Maths, simple calculators versus scientific calculators', 'https://nzmaths.co.nz/node/1003'],
    ['Order of operations in teacher education: textbooks and left-to-right errors', 'https://journals.library.columbia.edu/index.php/jmetc/article/download/633/79']
  ],
  outro: 'Next door: 201 A box for an unknown puts letters into these expressions, and 107 Multiplying by itself opens up powers.'
};
buildPage(PAGE);
