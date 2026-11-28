const WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/* eleven crates in a loose heap: [column, row] in crate units, counted in this order */
const HEAP = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [0.5, 1], [1.5, 1], [2.6, 1], [3.6, 1], [1.1, 2], [2.2, 2]];
function heap(W, H, dock, cs, tags = [], o = {}) {
  const x0 = W / 2 - 2.6 * (cs + 3);
  let s = '';
  HEAP.forEach(([c, r], i) => {
    const x = x0 + c * (cs + 3), y = dock - (r + 1) * (cs + 2);
    const t = tags[i];
    s += HB.crate(x, y, cs, {hi: t && t.hi, hiCol: t && t.col, label: t ? t.l : null, labelCol: t && t.col});
  });
  return s;
}
const S2 = {};
S2.dock = (W, H, step, p) => {
  const n = W < 520, dock = H * 0.78, cs = n ? 34 : 46;
  let s = HB.water(W, dock + 16, H, p, 2) + seg(0, dock, W, dock, 'var(--ink)', 2), read = '', label = '';
  const tagsUpTo = (k, f = i => i + 1) => HEAP.map((_, i) => i < k ? {l: f(i), hi: i === k - 1} : null);
  if (step === 'hook') {
    s += heap(W, H, dock, cs);
    const lx = n ? 26 : 50, rx = W - (n ? 26 : 50), fs = n ? 50 : 66;
    s += HB.dockhand(lx, dock, fs, 0) + HB.dockhand(rx, dock, fs, 0);
    const board = (x, nm, v, anchor) => `<rect x="${f1(anchor === 'start' ? x - 6 : x - 74)}" y="${f1(dock - fs - 66)}" width="80" height="50" rx="5" fill="var(--card)" stroke="var(--ink)" stroke-width="1.3"/>` + txt(anchor === 'start' ? x + 34 : x - 34, dock - fs - 48, nm, {anchor: 'middle', size: 12, fill: 'var(--quiet)'}) + txt(anchor === 'start' ? x + 34 : x - 34, dock - fs - 23, v, {anchor: 'middle', size: 22, fill: 'var(--amt)'});
    s += board(lx, 'captain', 12, 'start') + board(rx, 'dockmaster', 11, 'end');
    read = cell('Captain', 12, true) + cell('Dockmaster', 11, true) + cell('Same crates?', 'yes') + cell('Who\'s right?', '?');
    label = 'A heap of crates on the dock; the captain counted 12 and the dockmaster counted 11.';
  } else if (step === 'onetoone') {
    const first = p < 0.5, k = first ? Math.round(11 * ease(p / 0.45)) : Math.round(12 * ease((p - 0.5) / 0.45));
    let tags;
    if (first) tags = tagsUpTo(k);
    else { tags = HEAP.map((_, i) => { const t = i < 5 ? i + 1 : i === 5 ? '6,7' : i + 2; const shown = i < 5 ? i < k : i === 5 ? k >= 6 : i + 2 <= k; if (!shown) return null; if (i === 5) return {l: k >= 7 ? '6,7' : '6', hi: true, col: k >= 7 ? 'var(--red)' : 'var(--amt)'}; return {l: t, hi: false}; }); }
    s += heap(W, H, dock, cs, tags);
    s += txt(W / 2, H * 0.14, first ? 'The dockmaster: one number per crate' : 'The captain: one crate got two numbers', {anchor: 'middle', size: n ? 14 : 17, fill: first ? 'var(--quiet)' : 'var(--red)'});
    read = first ? cell('Counting', 'dockmaster') + cell('Said so far', k, true) + cell('Crates touched', k) + cell('Match?', 'one each')
      : cell('Counting', 'captain') + cell('Said so far', k, true) + cell('Crates touched', Math.min(11, k > 6 ? k - 1 : k)) + cell('Problem', k >= 7 ? 'double tag' : '…');
    label = first ? `The dockmaster tags each crate once; ${k} so far.` : 'The captain gives one crate two numbers, so his count comes out one too high.';
  } else if (step === 'order') {
    const skip = WORDS.filter(w => w !== 'three'), k = Math.round(11 * ease(p));
    const tags = HEAP.map((_, i) => i < k ? {l: i < 2 ? i + 1 : i + 2, hi: i === k - 1, col: i >= 2 ? 'var(--red)' : null} : null);
    s += heap(W, H, dock, cs, tags);
    s += txt(W / 2, H * 0.12, 'one, two, four, five ... skipped "three"', {anchor: 'middle', size: n ? 14 : 17, fill: 'var(--quiet)'});
    if (k === 11) s += txt(W / 2, H * 0.12 + 28, 'ends on "twelve" for 11 crates', {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--red)'});
    read = cell('Word list', 'skips three') + cell('Last word', k ? skip[k - 1] : '…', true) + cell('Really', 11) + cell('Rule', 'same words, same order');
    label = 'Counting with a word list that skips three: the last word is twelve, though there are only eleven crates.';
  } else if (step === 'cardinal') {
    const tags = tagsUpTo(11).map((t, i) => ({l: t.l, hi: i === 10}));
    s += heap(W, H, dock, cs, tags);
    const k = ease((p - 0.3) / 0.5), x0 = W / 2 - 2.6 * (cs + 3), lx = x0 + 2.2 * (cs + 3) + cs / 2, ly = dock - 3 * (cs + 2) + cs / 2;
    const bx = W - (n ? 70 : 110), by = H * 0.18;
    s += txt(lerp(lx, bx, k), lerp(ly, by, k), k > 0.95 ? '11 crates' : 'eleven', {anchor: 'middle', size: lerp(16, n ? 24 : 30, k), fill: 'var(--amt)'});
    read = cell('Last word said', 'eleven') + cell('How many', k > 0.5 ? 11 : '…', true) + cell('Tag becomes', 'the total') + cell('Real name', 'cardinality');
    label = 'The last number word, eleven, stops being a tag and becomes the answer: 11 crates.';
  } else if (step === 'abstract') {
    const items = ['k', 'g', 'k', 'b', 'g', 'k', 'b', 'g', 'k', 'g', 'b'], k = Math.round(11 * ease(p)), L = n ? 26 : 50, R = W - (n ? 20 : 40);
    items.forEach((t, i) => {
      const x = L + (R - L) * (i + 0.5) / 11, y = H * 0.5, on = i < k, sz = n ? 11 : 15;
      if (t === 'k') s += HB.crate(x - sz, y - sz, sz * 2, {hi: on});
      if (t === 'g') s += HB.gull(x, y, sz, {hi: on});
      if (t === 'b') s += `<circle cx="${f1(x)}" cy="${f1(y - 2)}" r="${sz * 0.8}" fill="none" stroke="${on ? 'var(--amt)' : 'var(--ink)'}" stroke-width="1.6"/>` + txt(x, y + sz + 16, 'ding', {anchor: 'middle', size: 11, fill: 'var(--quiet)'});
      if (on) s += txt(x, y - sz - 12, i + 1, {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--amt)'});
    });
    s += txt(W / 2, H * 0.18, 'crates, gulls and bell rings, counted together', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--quiet)'});
    read = cell('Crates', 4) + cell('Gulls', 4) + cell('Bell rings', 3) + cell('All together', k, true);
    label = `Crates, gulls and bell rings counted in one list: ${k} so far.`;
  }
  return {svg: s, read, label};
};

S2.spread = (W, H, step, p, G) => {
  const n = W < 520, dock = H * 0.62, L = n ? 18 : 34, R = W - (n ? 18 : 34);
  let s = HB.water(W, H * 0.86, H, p, 2) + seg(0, dock, W, dock, 'var(--ink)', 2), read = '', label = '';
  if (step === 'rguess' || step === 'ropes') {
    const N = 10, gap = (R - L) / N, cs = Math.min(gap * 0.55, 34), xs = i => L + gap * (i + 0.5) - cs / 2;
    const k = step === 'ropes' ? Math.round(9 * ease(p / 0.85)) : 0;
    for (let i = 0; i < N - 1; i++) {
      const x1 = xs(i) + cs, x2 = xs(i + 1), y = dock - cs * 0.55, on = i < k;
      if (step === 'rguess') s += `<path d="M${f1(x1)} ${f1(y)} Q${f1((x1 + x2) / 2)} ${f1(y + 8)} ${f1(x2)} ${f1(y)}" fill="none" stroke="var(--quiet)" stroke-width="1.4" stroke-dasharray="3 3"/>`;
      else { s += `<path d="M${f1(x1)} ${f1(y)} Q${f1((x1 + x2) / 2)} ${f1(y + 8)} ${f1(x2)} ${f1(y)}" fill="none" stroke="${on ? 'var(--amt)' : 'var(--quiet)'}" stroke-width="${on ? 2.4 : 1}" stroke-dasharray="${on ? '' : '3 3'}"/>`; if (on) s += txt((x1 + x2) / 2, y + 24, i + 1, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'}); }
    }
    for (let i = 0; i < N; i++) s += HB.crate(xs(i), dock - cs, cs, {label: i + 1, labelCol: 'var(--quiet)'});
    if (step === 'rguess') s += txt(W / 2, H * 0.2, '10 crates. How many ropes?', {anchor: 'middle', size: n ? 16 : 19, fill: 'var(--quiet)'});
    else if (k === 9) s += txt(xs(9) + cs / 2, dock - cs - 14, 'no rope to its right', {anchor: 'end', size: 13, fill: 'var(--amt)'}) + txt(W / 2, H * 0.2, '9 ropes: one per gap, not one per crate', {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--amt)'});
    read = step === 'rguess' ? cell('Crates', 10) + cell('Ropes', '?', true) + cell('Rope goes', 'crate to next') + cell('Your call', 'lock it in')
      : cell('Crates', 10) + cell('Ropes', k, true) + cell('Gaps', 9) + cell('Count the', 'right thing');
    label = step === 'rguess' ? 'Ten crates in a row with dashed places for ropes between them.' : `Ropes light up one per gap: ${k} so far, nine in all.`;
  } else if (step === 'order') {
    const N = 11, gap = (R - L) / N, cs = Math.min(gap * 0.6, 34), xs = i => L + gap * (i + 0.5) - cs / 2, k = Math.round(11 * ease(p));
    for (let i = 0; i < N; i++) {
      s += HB.crate(xs(i), dock - cs, cs, {hi: i < k || N - 1 - i < k});
      if (i < k) s += txt(xs(i) + cs / 2, dock - cs - 12, i + 1, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'});
      const j = N - 1 - i; if (j < k) s += txt(xs(i) + cs / 2, dock + 22, j + 1, {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--rate)'});
    }
    s += txt(L, dock - cs - 40, 'captain: left to right →', {size: n ? 13 : 15, fill: 'var(--amt)'}) + txt(R, dock + 48, '← dockmaster: right to left', {anchor: 'end', size: n ? 13 : 15, fill: 'var(--rate)'});
    read = cell('Left to right', k, true) + cell('Right to left', k, true) + cell('Same answer?', k === 11 ? 'yes, 11' : '…') + cell('Real name', 'order irrelevance');
    label = 'The same eleven crates counted left to right and right to left; both counts end at 11.';
  } else if (step === 'spreadbunch') {
    const N = 11, k = ease(p < 0.5 ? p / 0.45 : 1 - (p - 0.55) / 0.4), cs = n ? 22 : 30, gap = (R - L) / N;
    for (let i = 0; i < N; i++) {
      const ax = L + gap * (i + 0.5) - cs / 2, ay = dock - cs, col = i % 4, row = Math.floor(i / 4);
      const bx = W / 2 - 2 * (cs + 2) + col * (cs + 2), by = dock - (row + 1) * (cs + 2);
      s += HB.crate(lerp(bx, ax, k), lerp(by, ay, k), cs);
    }
    s += `<rect x="${f1(W - (n ? 110 : 150))}" y="${f1(H * 0.1)}" width="${n ? 92 : 128}" height="40" rx="8" fill="var(--card)" stroke="var(--amt)" stroke-width="1.6"/>` + txt(W - (n ? 64 : 86), H * 0.1 + 27, '11 crates', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'});
    s += txt(L, H * 0.1 + 26, k > 0.5 ? 'spread out' : 'bunched up', {size: n ? 15 : 18, fill: 'var(--quiet)'});
    read = cell('Layout', k > 0.5 ? 'long row' : 'tight block') + cell('Count', 11, true) + cell('Looks like more?', k > 0.5 ? 'yes' : 'no') + cell('Is more?', 'no');
    label = 'Eleven crates slide from a long row into a tight block and back; the count stays 11.';
  }
  return {svg: s, read, label};
};

S2.tally = (W, H, step, p) => {
  const n = W < 520, L = n ? 20 : 40, R = W - (n ? 20 : 40), cy = H * 0.42, sh = n ? 34 : 44;
  let s = '', read = '', label = '';
  const dx = (R - L - 48) / 20, notchX = i => L + 28 + Math.floor(i / 5) * 5 * dx + (i % 5) * dx;
  const notches = (k, y0, y1, o = {}) => { let g = ''; for (let i = 0; i < k; i++) { const grp = Math.floor(i / 5), inG = i % 5; if (inG === 4) { const xa = notchX(grp * 5) - 4, xb = notchX(grp * 5 + 3) + 4; g += seg(xa, y1 - 2, xb, y0 + 2, o.col || 'var(--amt)', 2.4); } else g += seg(notchX(i), y0 + 4, notchX(i), y1 - 4, o.col || 'var(--ink)', 2.2); } return g; };
  const stick = (y, h, o = {}) => `<rect x="${f1(L)}" y="${f1(y)}" width="${f1(R - L)}" height="${f1(h)}" rx="${f1(h / 2)}" fill="var(--wood)" fill-opacity=".22" stroke="var(--ink)" stroke-width="1.5"${o.op != null ? ` opacity="${o.op.toFixed(2)}"` : ''}/>`;
  if (step === 'tally') {
    const k = Math.round(18 * ease(p));
    s += stick(cy - sh / 2, sh) + notches(k, cy - sh / 2, cy + sh / 2);
    const cs = n ? 14 : 18; for (let i = 0; i < k; i++) s += HB.crate(L + (i % 9) * (cs + 3), H * 0.68 + Math.floor(i / 9) * (cs + 3), cs, {op: 0.8});
    s += txt(L, cy - sh / 2 - 14, 'one cut per crate; every fifth cut crosses four', {size: n ? 13 : 15, fill: 'var(--quiet)'});
    read = cell('Cuts', k, true) + cell('Bundles of 5', Math.floor(k / 5)) + cell('Singles', k % 5) + cell('Read it', `${Math.floor(k / 5)} × 5 + ${k % 5}`);
    label = `A tally stick with ${k} cuts, bundled in fives.`;
  } else if (step === 'split') {
    const k = ease(p / 0.6), gapY = k * (n ? 36 : 50);
    s += stick(cy - sh / 2 - gapY, sh / 2) + notches(18, cy - sh / 2 - gapY, cy - gapY);
    s += stick(cy + gapY, sh / 2) + notches(18, cy + gapY, cy + sh / 2 + gapY);
    s += txt(L, cy - sh / 2 - gapY - 10, "captain's half", {anchor: 'start', size: 14, fill: 'var(--amt)', op: k}) + txt(L, cy + sh / 2 + gapY + 22, "dockmaster's half", {anchor: 'start', size: 14, fill: 'var(--rate)', op: k});
    const k2 = ease((p - 0.65) / 0.3);
    if (k2 > 0) { const x = notchX(18); s += seg(x, cy - sh / 2 - gapY + 4, x, cy - gapY - 4, 'var(--red)', 2.6, '', k2) + txt(x, cy + sh + gapY + 44, "sneak an extra cut onto one half? the halves won't match", {anchor: 'end', size: 13, fill: 'var(--red)', op: k2}); }
    s += txt(L, H * 0.12, 'A tally stick split down its length: one half each', {size: n ? 13 : 16, fill: 'var(--quiet)'});
    read = cell('Cuts', 18) + cell('Halves', 2, true) + cell('Extra cut', k2 > 0.5 ? 'caught' : '…') + cell('Used as', 'a receipt');
    label = 'A tally stick split lengthwise into two matching halves; an extra cut on one half would not match the other.';
  } else if (step === 'names') {
    const rules = [['one-to-one', 'one number per thing'], ['stable order', 'same words, same order'], ['cardinality', 'last word = how many'], ['abstraction', 'anything can be counted'], ['order irrelevance', 'any order, same count']];
    const top = H * 0.12, rh = Math.min(48, (H - top - 20) / 5);
    rules.forEach(([a, b], i) => { const op = ease((p - i * 0.15) / 0.2); s += txt(L, top + i * rh + 20, a, {size: n ? 15 : 19, fill: 'var(--amt)', op}) + txt(n ? L : L + 210, top + i * rh + (n ? 38 : 20), b, {size: n ? 13 : 16, fill: 'var(--quiet)', op}); });
    read = cell('How to count', '3 rules') + cell('What to count', '2 rules') + cell('From', 'Gelman & Gallistel') + cell('Year', 1978);
    label = 'The five counting rules: one-to-one, stable order, cardinality, abstraction and order irrelevance.';
  }
  return {svg: s, read, label};
};
window.SCENES = S2;

const PAGE = {
  code: '002', title: 'How many?', real: 'Counting',
  intro: 'Counting looks like the easiest thing in math. Underneath it are five quiet rules, and two grown-ups can still get different answers when one of them slips.',
  remember: ['001', 'Why does the letter A still work even though nobody sees the ox head it came from?', [['It still looks like an ox', 0], ['People agree on what it means', 1], ['It was the first letter', 0]], 'A mark means what people agreed it means. Number words are marks too.'],
  cards: [
    ['dock', 'hook', 1.3, 'The scene', 'Two counts, one pile', '<p>A ship unloads crates onto the dock. The captain counts 12. The dockmaster counts 11.</p><p>Somebody is getting short-changed, and the only job was counting. How do two grown-ups get different answers?</p>'],
    ['dock', 'onetoone', 1.6, 'Rule 1', 'One crate, one number', '<p>Watch the dockmaster: each crate gets exactly one number. Then the captain: he tags one crate twice.</p><p>Skip a crate or double-tag one and the count breaks. That\'s where his 12 came from.</p>'],
    ['dock', 'order', 1.3, 'Rule 2', 'Same words, same order', '<p>The number words have to come in the same order every time. Skip "three" and you finish on "twelve" for eleven crates.</p><p>Little kids sometimes count "one, two, ten" but do it the same way every time. The order matters more than the words.</p>'],
    ['dock', 'cardinal', 1.2, 'Rule 3', 'The last word is the answer', '<p>Here\'s the quiet jump. While you count, "eleven" is just the tag on the last crate. When you stop, "eleven" becomes how many there are.</p>'],
    ['dock', 'abstract', 1.2, 'Rule 4', 'Anything can be counted', '<p>Crates, gulls and bell rings can all go in one count. Counting doesn\'t care what the things are, only that each gets one number.</p>'],
    ['spread', 'rguess', 1, 'Your guess first', 'Ropes between crates', '<p>10 crates sit in a row on the dock. You tie a rope from each crate to the next one. How many ropes?</p>', {id: 'r', correct: '9', opts: [['10', '10'], ['9', '9'], ['11', '11'], ['20', '20']], ok: 'Yes, 9. A rope goes in each gap, and 10 crates have 9 gaps.', no: 'Not quite. It\'s 9. A rope goes in each gap between crates, and 10 crates have only 9 gaps.'}],
    ['spread', 'ropes', 1.4, 'Count the right thing', 'One per gap', '<p>The ropes light up one at a time. The last crate has no neighbor to its right, so it gets no rope.</p><p>Counting is matching. Before you count, be sure what you\'re matching your numbers to: crates or gaps.</p>'],
    ['spread', 'order', 1.4, 'Rule 5', 'Any order works', '<p>The captain counts left to right. The dockmaster counts right to left. Both land on 11.</p><p>Each crate still gets one number, so the order you go in can\'t change the total.</p>'],
    ['spread', 'order', 1, 'Try it', 'Count twice, two ways', '<p>Count the windows (or chairs) around you. Now count them again in a different order. Same number?</p>', null, 'try'],
    ['spread', 'spreadbunch', 1.4, 'Spread out is not more', 'Slide the crates around', '<p>Spread the crates into a long row and they look like more. Bunch them into a block and they look like fewer.</p><p>The count never changes. Young kids get fooled by this; adults get fooled by its cousin, the rope question.</p>'],
    ['tally', 'tally', 1.4, 'Before writing', 'Tally marks', '<p>One cut per crate. Every fifth cut crosses the four before it, like a hand. Three bundles and three singles: 18.</p><p>People were cutting marks like this into bone over 40,000 years ago. The Lebombo bone from southern Africa is one.</p>'],
    ['tally', 'split', 1.4, 'The oldest receipt', 'The split stick', '<p>Cut the notches into a wooden stick, then split it down its length. The captain keeps one half, the dockmaster the other.</p><p>Nobody can quietly add a notch: the halves would stop matching. Tally sticks like this were used as receipts for centuries.</p>'],
    ['tally', 'names', 1.1, 'Now the real names', 'The five counting rules', '<p>Psychologists Rochel Gelman and Randy Gallistel named them in 1978: <b>one-to-one</b>, <b>stable order</b> and <b>cardinality</b> (how to count), plus <b>abstraction</b> and <b>order irrelevance</b> (what to count).</p>']
  ],
  sheets: [['dock', '002A'], ['spread', '002B'], ['tally', '002C']],
  prac: [
    ['The captain counts 7 crates left to right. The dockmaster counts the same crates right to left. What does she get?', ['Each crate still gets exactly one number.', 'Order doesn\'t change a count, so she gets <b>7</b>.']],
    ['A tally shows three full bundles of five and three single marks. How many crates?', '<b>18.</b> 3 × 5 + 3 = 18.'],
    ['The pier has 12 posts in a row, 3 meters apart. How long is the pier from the first post to the last?', '<b>33 m.</b> 12 posts have 11 gaps, and 11 × 3 = 33. (Counting posts instead of gaps gives 36, the rope trap again.)']
  ],
  names: [['One number per thing', 'One-to-one correspondence.'], ['Same words, same order', 'Stable order.'], ['Last word = how many', 'Cardinality (the cardinal principle).'], ['Anything can be counted', 'Abstraction.'], ['Any order, same count', 'Order irrelevance.'], ['Cuts that keep a count', 'Tally marks.']],
  sources: [
    ['Stanford summary of Gelman & Gallistel\'s five counting principles', 'https://prek-math-te.stanford.edu/system/files/media/document/2017/The%20Principal%20Counting%20Principles.pdf'],
    ['Johnson et al. 2019, surfacing preschoolers\' understanding of counting', 'https://www.sci.sdsu.edu/crmse/msed/papers/johnson_et_al_2019_mtl.pdf'],
    ['Infant counting study (stable but unusual word lists)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3151703'],
    ['Lebombo bone', 'https://en.wikipedia.org/wiki/Lebombo_bone'],
    ['Ishango bone', 'https://en.wikipedia.org/wiki/Ishango_bone'],
    ['Bruderer, tally sticks as split receipts (CACM)', 'https://cacm.acm.org/blogcacm/the-african-enigma-who-knows-more']
  ],
  outro: 'Next door: 003 lays the counts end to end into a number line, and 004 packs them into tens.'
};
buildPage(PAGE);
