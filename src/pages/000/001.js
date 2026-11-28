const FLAGS = [['split', 'fuel on board'], ['cross', 'need a pilot'], ['diag', 'wait at the outer buoy']];
/* letter stages in a unit box, -1..1 */
const STAGES = [
  ['picture: ox head', 'Egypt, hieroglyph', 'M-0.45 -0.15 Q-0.5 0.5 0 0.8 Q0.5 0.5 0.45 -0.15 Z M-0.45 -0.15 Q-0.95 -0.35 -0.72 -0.85 M0.45 -0.15 Q0.95 -0.35 0.72 -0.85 M-0.2 0.15 h0.01 M0.2 0.15 h0.01', 0],
  ['early alphabet', 'Sinai, c. 1850 BCE', 'M-0.62 -0.75 Q-0.58 -0.15 -0.35 -0.12 L0 0.72 L0.35 -0.12 Q0.58 -0.15 0.62 -0.75', 0],
  ['Phoenician aleph', 'c. 1050 BCE', 'M0.7 -0.55 L-0.5 0 L0.7 0.55 M0.22 -0.85 L0.06 0.85', 0],
  ['Greek alpha, on its side', 'c. 800 BCE', 'M0.8 -0.6 L-0.8 0 L0.8 0.6 M0.15 -0.35 L0.15 0.35', 0],
  ['Latin A', 'Rome, and your keyboard', 'M-0.6 0.8 L0 -0.8 L0.6 0.8 M-0.35 0.18 L0.35 0.18', 0]
];
function glyph(d, cx, cy, sz, o = {}) {
  return `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${(o.rot || 0).toFixed(1)}) scale(${f1(sz)})" opacity="${(o.op ?? 1).toFixed(2)}"><path d="${d}" fill="none" stroke="${o.col || 'var(--ink)'}" stroke-width="${(3 / sz).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - o.dash).toFixed(3)}"` : ''}/></g>`;
}
/* dock scale: beam tilts by angle a (radians, + means right side down) */
function scaleBeam(W, H, left, right, a, o = {}) {
  const n = W < 520, cx = W / 2, py = H * 0.34, Lb = Math.min(W * 0.36, 230), cs = n ? 15 : 20, ch = H * 0.16;
  const lx = cx - Lb * Math.cos(a), ly = py - Lb * Math.sin(a), rx = cx + Lb * Math.cos(a), ry = py + Lb * Math.sin(a);
  let s = `<path d="M${f1(cx - 26)} ${f1(H * 0.86)} L${f1(cx)} ${f1(py)} L${f1(cx + 26)} ${f1(H * 0.86)}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + seg(cx - 60, H * 0.86, cx + 60, H * 0.86, 'var(--ink)', 2);
  s += seg(lx, ly, rx, ry, o.level ? 'var(--ok)' : 'var(--ink)', 3.5) + dot(cx, py, 'var(--ink)', 5);
  const pan = (x, y, items) => {
    const pw = 4.4 * (cs + 2) + 10, py2 = y + ch;
    let g = seg(x, y, x - pw / 2, py2, 'var(--quiet)', 1) + seg(x, y, x + pw / 2, py2, 'var(--quiet)', 1) + `<path d="M${f1(x - pw / 2 - 4)} ${f1(py2)} Q${f1(x)} ${f1(py2 + 16)} ${f1(x + pw / 2 + 4)} ${f1(py2)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.8"/>`;
    let k = 0;
    items.forEach(it => { for (let i = 0; i < it.n; i++, k++) { const col = k % 4, row = Math.floor(k / 4); g += HB.crate(x - 2 * (cs + 2) + col * (cs + 2), py2 - (row + 1) * (cs + 2) + 2, cs, {hi: it.hi, hiCol: it.col}); } });
    return g;
  };
  s += pan(lx, ly, left) + pan(rx, ry, right);
  if (o.box != null) { const x = Math.min(W - 22, rx + 3.2 * (cs + 2)), y = ry + ch - 2 * (cs + 2); s += `<rect x="${f1(x - 18)}" y="${f1(y - 30)}" width="36" height="30" rx="3" fill="var(--card)" stroke="var(--amt)" stroke-width="2"/>` + txt(x, y - 9, o.box, {anchor: 'middle', size: 17, fill: 'var(--amt)'}); }
  return s;
}
const S1 = {};
S1.mast = (W, H, step, p) => {
  const n = W < 520;
  let s = '', read = '', label = '';
  if (step === 'hook') {
    const sea = H * 0.7, sw = n ? 150 : 210, sx = lerp(-sw, W * (n ? 0.05 : 0.08), ease(p / 0.5));
    s += HB.water(W, sea, H, p, 2);
    s += HB.ship(sx, sea + 4, sw, {mast: false, label: ''}) + seg(sx + sw * 0.35, sea - sw * 0.22, sx + sw * 0.35, sea - sw * 0.22 - (n ? 120 : 160), 'var(--ink)', 2);
    FLAGS.forEach(([k], i) => { const show = ease((p - 0.2 - i * 0.12) / 0.15); s += HB.flag(sx + sw * 0.35 + 2, sea - sw * 0.22 - (n ? 116 : 156) + i * (n ? 30 : 38), n ? 34 : 46, n ? 22 : 28, k, {op: show}); });
    const bx = W - (n ? 168 : 250), by = H * 0.12, bw = n ? 156 : 230;
    const kb = ease((p - 0.55) / 0.3);
    s += `<rect x="${f1(bx)}" y="${f1(by)}" width="${bw}" height="${n ? 118 : 150}" rx="6" fill="var(--card)" stroke="var(--ink)" stroke-width="1.4" opacity="${kb.toFixed(2)}"/>` + txt(bx + 10, by + 20, 'harbor master\'s code book', {size: 12, fill: 'var(--quiet)', op: kb});
    FLAGS.forEach(([k, m], i) => { s += HB.flag(bx + 10, by + 32 + i * (n ? 28 : 38), n ? 26 : 34, n ? 17 : 22, k, {op: kb}) + txt(bx + (n ? 44 : 54), by + 46 + i * (n ? 28 : 38), m, {size: n ? 12 : 14, op: kb}); });
    read = cell('Flags up', 3) + cell('Words shouted', 0) + cell('Message', kb > 0.5 ? 'understood' : '…', true) + cell('How?', 'agreed in advance');
    label = 'A ship enters the harbor flying three signal flags; the harbor master reads them from a code book agreed in advance.';
  } else if (step === 'mark') {
    const rows = [['flag', 'fuel on board'], ['A', 'the sound "ah"'], ['7', 'seven crates']], top = H * 0.16, rh = (H * 0.72) / 3;
    rows.forEach(([m, mean], i) => {
      const y = top + i * rh + rh / 2, k = ease((p - i * 0.25) / 0.3), mx = W * 0.22, ax = W * 0.42;
      if (m === 'flag') s += HB.flag(mx - (n ? 22 : 30), y - (n ? 16 : 20), n ? 44 : 60, n ? 30 : 40, 'split');
      else s += txt(mx, y + (n ? 14 : 18), m, {anchor: 'middle', size: n ? 40 : 54});
      s += `<path d="M${f1(ax)} ${f1(y)} H${f1(lerp(ax, W * 0.58, k))}" stroke="var(--amt)" stroke-width="2" fill="none"/>` + (k > 0.9 ? `<path d="M${f1(W * 0.58)} ${f1(y)} l-8 -5 v10z" fill="var(--amt)"/>` : '');
      s += txt(W * 0.61, y + 5, mean, {size: n ? 14 : 18, fill: 'var(--ink)', op: k});
    });
    s += txt(W * 0.22, H * 0.1, 'mark', {anchor: 'middle', size: 14, fill: 'var(--quiet)'}) + txt(W * 0.61, H * 0.1, 'what we agreed it means', {size: 14, fill: 'var(--quiet)'});
    read = cell('Flag', 'a mark') + cell('Letter', 'a mark') + cell('Digit', 'a mark') + cell('Meaning comes from', 'agreement', true);
    label = 'Three marks, a flag, the letter A and the digit 7, each pointing to what people agreed it means.';
  } else if (step === 'strip') {
    const sym = ['3', '+', 'x', '=', '10'], k = ease((p - 0.2) / 0.6), cy = H * 0.48, gap = Math.min(W / 6.2, 110);
    const kinds = ['yel', 'cross', 'split', 'diag', 'blue'];
    sym.forEach((c, i) => { const x = W / 2 + (i - 2) * gap; s += HB.flag(x - 26, cy - 40, 52, 34, kinds[i], {op: 1 - k}); s += txt(x, cy + 12, c, {anchor: 'middle', size: n ? 36 : 50, fill: c === 'x' ? 'var(--amt)' : 'var(--ink)', op: k}); });
    s += txt(W / 2, H * 0.16, k < 0.5 ? 'flags on a mast' : 'marks on a page: same idea', {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--quiet)'});
    s += txt(W / 2, H * 0.8, 'numbers, actions, a placeholder, and "same as"', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--quiet)', op: k});
    read = cell('Numbers', '3, 10') + cell('Action', '+') + cell('Placeholder', 'x', true) + cell('Relation', '=');
    label = 'Five signal flags fade into the five marks of the equation 3 + x = 10.';
  }
  return {svg: s, read, label};
};

S1.oxa = (W, H, step, p) => {
  const n = W < 520, sz = Math.min(W, H) * (n ? 0.2 : 0.22);
  let s = '', read = '', label = '';
  if (step === 'picture') {
    const k1 = ease(p / 0.45), k2 = ease((p - 0.5) / 0.4), y = H * 0.44;
    s += glyph(STAGES[0][2], W * 0.28, y, sz, {dash: k1, col: 'var(--ink)'});
    s += txt(W * 0.28, y + sz * 1.3, 'ox: ʾalp → A', {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--amt)', op: k1});
    s += glyph('M-0.7 -0.6 H0.7 V0.7 H-0.7 Z M-0.15 0.7 V0.15 H0.15 V0.7', W * 0.72, y, sz * 0.9, {dash: k2});
    s += txt(W * 0.72, y + sz * 1.3, 'house: bêt → B', {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--amt)', op: k2});
    s += txt(W / 2, H * 0.1, 'each picture stood for the first sound of its name', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--quiet)'});
    read = cell('Ox', 'ʾalp') + cell('First sound', 'ʾa → A', true) + cell('House', 'bêt') + cell('First sound', 'b → B', true);
    label = 'An ox head picture gives the letter A, from ʾalp; a house plan gives B, from bêt.';
  } else if (step === 'morph') {
    const t = 4 * ease(p), k = Math.min(3, Math.floor(t)), f = t - k, y = H * 0.42;
    const a = STAGES[k], b = STAGES[Math.min(4, k + 1)];
    s += glyph(a[2], W / 2, y, sz * 1.15, {op: 1 - ease(f * 1.6), rot: -20 * ease(f)});
    s += glyph(b[2], W / 2, y, sz * 1.15, {op: ease((f - 0.35) * 1.6), rot: 20 * (1 - ease(f)), col: 'var(--amt)'});
    const cur = STAGES[Math.round(t)];
    s += txt(W / 2, y + sz * 1.5, cur[0], {anchor: 'middle', size: n ? 16 : 20}) + txt(W / 2, y + sz * 1.5 + 22, cur[1], {anchor: 'middle', size: n ? 13 : 15, fill: 'var(--quiet)'});
    const L = n ? 24 : 60, R = W - (n ? 24 : 60), ty = H * 0.9;
    s += seg(L, ty, R, ty, 'var(--line)', 1.5);
    STAGES.forEach((st, i) => { const x = L + (R - L) * i / 4, on = t >= i - 0.05; s += dot(x, ty, on ? 'var(--amt)' : 'var(--ink)', on ? 6 : 4) + glyph(st[2], x, ty - (n ? 20 : 26), n ? 9 : 12, {op: on ? 1 : 0.4}); });
    read = cell('Stage', `${Math.round(t) + 1} of 5`) + cell('Looks like an ox?', t < 1.5 ? 'yes' : 'not anymore', true) + cell('Still means', 'the "a" sound') + cell('Because', 'we agree');
    label = `The ox-head picture turning step by step into the letter A; now at: ${cur[0]}.`;
  }
  return {svg: s, read, label};
};

S1.scale = (W, H, step, p, G) => {
  const n = W < 520;
  let s = '', read = '', label = '';
  if (step === 'words') {
    const sent = 'The thing, with three more of it, is equal to ten.', k = ease(p / 0.55), m = ease((p - 0.6) / 0.3);
    const shown = sent.slice(0, Math.round(sent.length * k));
    const lines = n ? [shown.slice(0, 26), shown.slice(26)] : [shown];
    lines.forEach((l, i) => s += txt(W / 2, H * 0.32 + i * 26, l, {anchor: 'middle', size: n ? 17 : 22, op: 1 - m * 0.6}));
    s += txt(W / 2, H * 0.62, 'x + 3 = 10', {anchor: 'middle', size: n ? 34 : 46, fill: 'var(--amt)', op: m});
    s += txt(W / 2, H * 0.12, 'how math was written for most of history', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--quiet)'});
    read = cell('In words', `${sent.length} letters`) + cell('In symbols', m > 0.5 ? '10 marks' : '…', m > 0.5) + cell('Euclid used', 'words') + cell('Symbols took off', '1500s');
    label = 'A sentence written in words, "the thing, with three more of it, is equal to ten," shrinks to the symbols x + 3 = 10.';
  } else if (step === 'recorde') {
    const k = ease(p / 0.4), m = ease((p - 0.45) / 0.4), top = H * 0.16;
    for (let i = 0; i < 4; i++) s += txt(W * 0.1, top + i * 28, '... is equalle to ...', {size: n ? 15 : 18, fill: 'var(--quiet)', op: Math.min(1, Math.max(0, k * 4 - i)) * (1 - m * 0.7)});
    const len = lerp(Math.min(W * 0.6, 340), n ? 40 : 54, m), cx = W / 2, y = H * 0.62;
    s += seg(cx - len / 2, y - 7, cx + len / 2, y - 7, 'var(--amt)', 4) + seg(cx - len / 2, y + 7, cx + len / 2, y + 7, 'var(--amt)', 4);
    s += txt(cx, y + 50, '"bicause noe 2 thynges can be moare equalle"', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)', op: k}) + txt(cx, y + 74, 'Robert Recorde, The Whetstone of Witte, 1557', {anchor: 'middle', size: n ? 12 : 14, fill: 'var(--quiet)', op: k});
    read = cell('Who', 'Robert Recorde') + cell('When', 1557) + cell('Why', 'tired of writing it', true) + cell('Shape', 'twin lines');
    label = 'Robert Recorde replaces the repeated words "is equal to" with two long parallel lines, which shrink into the modern equals sign.';
  } else if (step === 'balance') {
    const flip = p > 0.55;
    s += scaleBeam(W, H, [{n: 4}, {n: 6, hi: true, col: 'var(--rate)'}], [{n: 10}], 0, {level: true});
    s += txt(W / 2, H * 0.12, flip ? '10 = 4 + 6' : '4 + 6 = 10', {anchor: 'middle', size: n ? 26 : 34, fill: 'var(--amt)'});
    read = cell('Left pan', '4 + 6') + cell('Right pan', 10) + cell('Beam', 'level', true) + cell('Read it', flip ? 'right to left too' : 'left to right');
    label = 'A dock scale with 4 and 6 crates on the left and 10 on the right sits level; it reads 4 + 6 = 10 or 10 = 4 + 6.';
  } else if (step === 'guess') {
    s += scaleBeam(W, H, [{n: 8}, {n: 4, hi: true, col: 'var(--rate)'}], [{n: 5}], -0.18, {box: '?'});
    s += txt(W / 2, H * 0.12, '8 + 4 = ? + 5', {anchor: 'middle', size: n ? 26 : 34, fill: 'var(--amt)'});
    read = cell('Left pan', '8 + 4') + cell('Right pan', '5 + ?') + cell('Beam', 'tips left') + cell('Box needs', '?', true);
    label = 'The left pan holds 8 and 4 crates; the right holds 5 and a box marked with a question mark.';
  } else if (step === 'fill') {
    const c = p < 0.7 ? Math.round(12 * ease(p / 0.65)) : p < 0.82 ? 12 : 7;
    const diff = 12 - (5 + c), a = Math.max(-0.22, Math.min(0.22, -diff * 0.035));
    s += scaleBeam(W, H, [{n: 8}, {n: 4, hi: true, col: 'var(--rate)'}], [{n: 5}, {n: c, hi: true}], a, {box: c, level: diff === 0});
    const msg = diff === 0 ? (c === 7 ? 'level at 7' : '') : c === 12 ? '12? the right pan crashes down' : diff > 0 ? 'left still heavier' : 'too much';
    s += txt(W / 2, H * 0.12, `8 + 4 = ${c} + 5`, {anchor: 'middle', size: n ? 26 : 34, fill: diff === 0 ? 'var(--ok)' : 'var(--amt)'}) + txt(W / 2, H * 0.12 + 28, msg, {anchor: 'middle', size: n ? 14 : 16, fill: diff === 0 ? 'var(--ok)' : 'var(--quiet)'});
    read = cell('Box holds', c, true) + cell('Left', 12) + cell('Right', 5 + c) + cell('Level?', diff === 0 ? 'yes' : 'no');
    label = `The box holds ${c} crates; the right pan has ${5 + c} against 12 on the left${diff === 0 ? ', and the beam is level' : ''}.`;
  } else if (step === 'blank') {
    const forms = ['8 + 4 = □ + 5', '8 + 4 = ___ + 5', '8 + 4 = x + 5'], top = H * 0.24, rh = Math.min(70, H * 0.18);
    forms.forEach((f, i) => { const k = ease((p - i * 0.25) / 0.3); s += txt(W * (n ? 0.08 : 0.16), top + i * rh, f, {size: n ? 24 : 32, fill: i === 2 ? 'var(--amt)' : 'var(--ink)', op: k}); });
    const k = ease((p - 0.75) / 0.2); s += HB.flag(W * (n ? 0.66 : 0.68), top + rh * 1 - 30, 46, 30, 'yel', {op: k}) + txt(W * (n ? 0.66 : 0.68), top + rh * 1 + 22, 'a number goes here', {size: 14, fill: 'var(--quiet)', op: k});
    read = cell('Box', '□') + cell('Blank', '___') + cell('Letter', 'x', true) + cell('All mean', 'number here');
    label = 'Three ways to mark a missing number: a box, a blank and the letter x.';
  } else if (step === 'names') {
    const y = H * 0.45, parts = [['3', 'numeral'], ['+', 'operation'], ['x', 'variable'], ['=', 'equals sign'], ['10', 'numeral']], gap = Math.min(W / 6, 110);
    parts.forEach(([c, nm], i) => { const x = W / 2 + (i - 2) * gap, k = ease((p - i * 0.12) / 0.2); s += txt(x, y, c, {anchor: 'middle', size: n ? 36 : 50, fill: c === 'x' ? 'var(--amt)' : 'var(--ink)'}); s += seg(x, y + 12, x, y + 36, 'var(--quiet)', 1, '', k) + txt(x, y + 54 + (i % 2) * 20, nm, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)', op: k}); });
    const L = W / 2 - 2.4 * gap, M = W / 2 + 0.5 * gap * 0.5, k2 = ease((p - 0.7) / 0.25);
    s += HB.bracket(L, W / 2 + 0.4 * gap, y - (n ? 48 : 62), 'expression', {col: 'var(--rate)'});
    s += HB.bracket(L, W / 2 + 2.4 * gap, y + 110, 'equation: two expressions, one "same as"', {below: true});
    read = cell('Numerals', '3, 10') + cell('Variable', 'x', true) + cell('Expression', '3 + x') + cell('Equation', '3 + x = 10');
    label = 'The equation 3 + x = 10 labeled: numerals, an operation, a variable, the equals sign, an expression and the whole equation.';
  }
  return {svg: s, read, label};
};
window.SCENES = S1;

const PAGE = {
  code: '001', title: 'Marks that stand for things', real: 'Alphabet and symbols',
  intro: 'Every letter, digit and sign in math is a mark that people agreed would stand for something. The marks don\'t carry meaning on their own; the deal does.',
  howto: '<p>Scroll, and the drawing on the right moves with you. Cards marked <b>Your guess first</b> lock the page until you commit to an answer; there\'s no penalty for a wrong one.</p><p>The gear at top right switches between blueprint and paper, and between smooth and still motion.</p>',
  cards: [
    ['mast', 'hook', 1.4, 'The scene', 'Three flags, no words', '<p>A ship rounds the breakwater flying three flags. Nobody shouts, but the harbor master already knows: fuel on board, needs a pilot, wait at the outer buoy.</p><p>How? Both sides agreed what the flags mean before the ship ever left port.</p>'],
    ['mast', 'mark', 1.3, 'A mark and a meaning', 'Marks mean what we agree', '<p>A flag, a letter, a digit: each is a mark that people agreed would stand for something.</p><p>Change the agreement and the same mark means something else. "7" is seven in English and in Japanese; the word you say for it isn\'t.</p>'],
    ['oxa', 'picture', 1.3, 'Where letters came from', 'Letters started as pictures', '<p>Nearly 4,000 years ago, workers in the Sinai borrowed little pictures from Egyptian writing. Each picture stood for the first sound of its name.</p><p>An ox head, <i>ʾalp</i>, gave the sound that became A. A house, <i>bêt</i>, gave B. That\'s where the word "alphabet" comes from: alpha, beta.</p>'],
    ['oxa', 'morph', 1.6, 'The picture fades', 'The deal stays', '<p>Watch the ox turn on its side, then flip, then stand on its horns. By the time it reaches you as A, nobody sees an ox.</p><p>The letter works anyway, because the meaning was never in the drawing. It was in the agreement.</p>'],
    ['scale', 'words', 1.2, 'Math in words', 'For most of history, no symbols', '<p>Before the 1500s, almost all math was written out in sentences. Euclid\'s geometry uses no symbols beyond letters that label points.</p><p>A problem looked like the first line here. Today we\'d write the second.</p>'],
    ['scale', 'recorde', 1.3, 'A tired writer', 'Recorde\'s twin lines', '<p>In 1557 a Welsh doctor and mathematician, Robert Recorde, got tired of writing "is equal to" over and over. So he drew two parallel lines of the same length.</p><p>His reason: no two things could be more equal. He drew them long; they shrank over time.</p>'],
    ['scale', 'balance', 1.3, '= is a balance', 'Not an arrow', '<p>The = sign says both sides name the same amount, like a dock scale sitting level.</p><p>So it reads both ways. 4 + 6 = 10 and 10 = 4 + 6 say the same thing. The "answer" doesn\'t have to come last.</p>'],
    ['scale', 'balance', 1, 'Try it', 'Answer on the left', '<p>Write a true sentence with the "answer" on the left of the =, like 10 = 4 + 6.</p><p>If it feels odd, that\'s the habit this page is trying to loosen.</p>', null, 'try'],
    ['scale', 'guess', 1, 'Your guess first', 'Fill the box', '<p>What number goes in the box?</p><p class="formula">8 + 4 = ? + 5</p>', {id: 'q', correct: '7', opts: [['12', '12'], ['17', '17'], ['7', '7'], ['3', '3']], ok: 'Yes, 7. The right side has to come to 12 as well: 7 + 5 = 12.', no: 'Not quite. It\'s 7. The = isn\'t "write the answer here": both sides must be the same amount, and 7 + 5 = 12.'}],
    ['scale', 'fill', 1.6, 'Check it on the scale', 'Level at 7', '<p>The box fills one crate at a time. At 12 (the answer to the left side) the right pan crashes down. At 7 the beam sits level.</p><p>Lots of students write 12 or 17 here, and it\'s not a math slip. It\'s reading = as "the answer goes next."</p>'],
    ['scale', 'blank', 1.1, 'A blank is a flag too', 'Marks for "not known yet"', '<p>A box, a blank line or a letter like x: each says "a number goes here, and we don\'t know it yet."</p><p>The letter is just the most portable version of the box.</p>'],
    ['mast', 'strip', 1.3, 'Strip the harbor away', 'From flags to symbols', '<p>Five flags on a mast become five marks on a page: 3 + x = 10.</p><p>Numbers, an action, a placeholder and a "same as." Everything else in math is built from marks like these.</p>'],
    ['scale', 'names', 1.1, 'Now the real names', 'Symbols and equations', '<p>A written number is a <b>numeral</b>. A letter standing for a number is a <b>variable</b>. A phrase like 3 + x is an <b>expression</b>. Two expressions joined by = make an <b>equation</b>.</p>']
  ],
  sheets: [['mast', '001A'], ['oxa', '001B'], ['scale', '001C']],
  prac: [
    ['In 3 + x = 10, which marks are numbers, which are actions, and which is a placeholder? What does x stand for?', ['Numbers: 3 and 10. Action: +. Relation: =. Placeholder: x.', 'The right side is 10, so the left must be 10 too: x = <b>7</b>.']],
    ['Write "five more than a number is twelve" in symbols and solve it.', '<b>n + 5 = 12, so n = 7.</b> Any letter works for the number.'],
    ['The harbor has flags in three colors. A signal is two flags, top and bottom, and a color can repeat. How many signals can it send?', '<b>9.</b> 3 choices for the top × 3 for the bottom.']
  ],
  names: [['A written number', 'Numeral.'], ['A letter or box for an unknown number', 'Variable, or placeholder.'], ['+, −, ×, ÷', 'Operations.'], ['3 + x', 'Expression.'], ['3 + x = 10', 'Equation.'], ['A picture standing for its first sound', 'Acrophony.']],
  sources: [
    ['Smithsonian, inventing the alphabet', 'https://www.smithsonianmag.com/history/inventing-alphabet-180976520/'],
    ['Semitic alphabet and acrophony', 'https://www.wikipedia.org/wiki/Semitic_alphabet'],
    ['Mazur, a brief history of mathematical symbols', 'https://newsroom.unl.edu/announce/csmce/3610/19272'],
    ['MacTutor, earliest uses of the equals sign (Recorde, 1557)', 'https://mathshistory.st-andrews.ac.uk/Miller/mathsym/relation/'],
    ['Knuth, Stephens, McNeil & Alibali 2006, does understanding the equal sign matter?', 'https://alibali.psych.wisc.edu/wp-content/uploads/sites/371/2018/02/KnuthStephensMcNeilAlibali2006.pdf'],
    ['Replication of Falkner et al.\'s 8 + 4 = __ + 5 task', 'https://discovery.ucl.ac.uk/10188686/1/proceedings-pme-45-vol2-32.pdf'],
    ['Powell 2012, equation types in curricula', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3374577']
  ],
  outro: 'Next door: 002 How many? uses number words as marks, and 005 And, or, not pins down the little words of reasoning.'
};
buildPage(PAGE);
