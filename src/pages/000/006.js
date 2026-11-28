/* ---------- 006 Groups of things: scenes ---------- */
const S = {};
/* fifteen boats: 7 with nets only, 5 with both, 3 with pots only */
const NETS = 12, POTS = 8, BOTH = 5, ALL = NETS + POTS - BOTH;
function boats(W, H, o = {}) {
  const n = W < 520, bw = n ? Math.min(W / 11, 32) : Math.min(W / 9, 62), sx = bw * 1.25, sy = bw * .95, cx = W / 2 + sx * .2, cy = o.cy || H * .58, list = [];
  const slots = (xs, k, kind) => { let c = 0; for (const r of [-1, 0, 1]) for (const x of xs) if (c++ < k) list.push({x: cx + x * sx, y: cy + r * sy + sy * .3, kind}); };
  slots([-3.2, -2.2, -1.2], 7, 'net'); slots([-.15, .85], 5, 'both'); slots([2.1], 3, 'pot');
  return {list, cx, cy, sx, sy, bw, nl: {x: cx - 1.2 * sx, rx: 2.65 * sx}, pl: {x: cx + 1.3 * sx, rx: 1.95 * sx}, ry: 1.95 * sy};
}
const flagOf = k => k === 'net' ? 'blue' : k === 'pot' ? 'yel' : 'split';
function loop(cx, cy, rx, ry, c, o = {}) { return `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c}" fill-opacity="${o.fill != null ? o.fill : .06}" stroke="${c}" stroke-width="2.4" stroke-dasharray="${o.dash || '7 5'}"/>`; }

S.loops = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  const B = boats(W, H), k = clamp(p / .7);
  s += HB.water(W, H * .2, H, p, 2);
  if (step === 'hook') {
    B.list.forEach((b, i) => s += HB.ship(b.x - B.bw / 2, b.y, B.bw, {flag: k > .1 ? flagOf(b.kind) : null, op: clamp(k * 3 - i * .1)}));
    const k2 = clamp((p - .45) / .3);
    if (k2 > 0) s += txt(W / 2, H * .1, `nets: 12 · pots: 8 · but only ${ALL} boats`, {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)', op: k2});
    s += txt(n ? 10 : 20, H * .94, 'blue flag: nets · yellow: pots · both colours: both', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('Boats with nets', 12) + cell('Boats with pots', 8) + cell('12 + 8', 20) + cell('Boats in harbor', ALL, true);
    label = `Fifteen fishing boats in the harbor flying flags for nets, pots or both.`;
  } else {
    B.list.forEach(b => s += HB.ship(b.x - B.bw / 2, b.y, B.bw, {flag: flagOf(b.kind)}));
    const showN = true, showP = step !== 'set', kk = ease(k);
    s += loop(B.nl.x, B.cy, B.nl.rx * (showN ? 1 : 0), B.ry, 'var(--rate)', {fill: step === 'and' ? .04 : step === 'or' ? .12 : .06});
    if (showP) s += loop(B.pl.x, B.cy, B.pl.rx * (step === 'and' || step === 'or' ? 1 : kk), B.ry, 'var(--yel)', {fill: step === 'or' ? .12 : .04});
    s += txt(B.nl.x - B.nl.rx * .55, B.cy - B.ry - 8, 'NETS', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + (showP ? txt(B.pl.x + B.pl.rx * .5, B.cy - B.ry - 8, 'POTS', {anchor: 'middle', size: sz, fill: 'var(--yel)'}) : '');
    if (step === 'set') {
      read = cell('The rule', 'carries nets') + cell('Inside the loop', 12, true) + cell('Each boat', 'in or out') + cell('Name', 'a set');
      label = 'A rope loop on the water rings the twelve boats that carry nets.';
    } else if (step === 'and') {
      const cnt = Math.round(kk * BOTH); B.list.filter(b => b.kind === 'both').forEach((b, i) => { if (i < cnt) s += `<circle cx="${f1(b.x)}" cy="${f1(b.y - B.bw * .2)}" r="${f1(B.bw * .7)}" fill="var(--amt)" fill-opacity=".18" stroke="var(--amt)" stroke-width="1.6"/>`; });
      s += txt(W / 2, H * .1, 'in both loops: nets AND pots', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--amt)'});
      read = cell('Nets', 12) + cell('Pots', 8) + cell('Both (AND)', cnt, true) + cell('Where', 'the overlap');
      label = `The two loops overlap; ${cnt} boats sit in both: nets and pots.`;
    } else if (step === 'or') {
      s += txt(W / 2, H * .1, k > .6 ? '12 + 8 − 5 = 15' : 'in either loop (or both): 12 + 8 = 20?', {anchor: 'middle', size: n ? 14 : 18, fill: k > .6 ? 'var(--amt)' : 'var(--ink)'});
      read = cell('Nets', 12) + cell('Pots', 8) + cell('Counted twice', 5) + cell('Either (OR)', k > .6 ? 15 : '…', true);
      label = 'Every boat inside either loop: 12 plus 8 counts the five in the overlap twice, so take 5 away: 15.';
    }
  }
  return {svg: s, read, label};
};

S.venn = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  const cx = W / 2, cy = H * .56, R = Math.min(W * .22, H * .3), d = R * .9;
  const two = (labA, labB, cA, cB) => `<rect x="${f1(cx - R * 2.6)}" y="${f1(cy - R * 1.45)}" width="${f1(R * 5.2)}" height="${f1(R * 2.9)}" rx="8" fill="none" stroke="var(--line)" stroke-width="1.2"/>` + loop(cx - d / 2, cy, R, R, cA, {dash: ''}) + loop(cx + d / 2, cy, R, R, cB, {dash: ''}) + txt(cx - d / 2 - R * .5, cy - R - 10, labA, {anchor: 'middle', size: sz, fill: cA}) + txt(cx + d / 2 + R * .5, cy - R - 10, labB, {anchor: 'middle', size: sz, fill: cB});
  if (step === 'guess' || step === 'kai') {
    if (step === 'guess') {
      s += txt(W / 2, H * .3, 'Kai: 35, grew up on the harbor,', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'}) + txt(W / 2, H * .3 + (n ? 24 : 30), 'spends weekends rebuilding outboard motors.', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
      s += txt(W / 2, H * .62, 'A: a fisher', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--rate)'}) + txt(W / 2, H * .62 + (n ? 28 : 36), 'B: a fisher AND a mechanic', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'});
      read = cell('A', 'fisher') + cell('B', 'both') + cell('More likely?', '?', true) + cell('Sounds like', 'B');
      label = 'A description of Kai, and two choices: a fisher, or a fisher and a mechanic.';
    } else {
      const k = ease(p / .6);
      s += two('fishers', 'mechanics', 'var(--rate)', 'var(--yel)');
      const hh = Math.sqrt(R * R - d * d / 4); s += `<path d="M${f1(cx)} ${f1(cy - hh)}A${f1(R)} ${f1(R)} 0 0 1 ${f1(cx)} ${f1(cy + hh)}A${f1(R)} ${f1(R)} 0 0 1 ${f1(cx)} ${f1(cy - hh)}Z" fill="var(--amt)" fill-opacity="${(.4 * k).toFixed(2)}"/>`;
      s += txt(cx, cy + 5, 'B', {anchor: 'middle', size: n ? 16 : 20, fill: 'var(--amt)'}) + txt(cx - d / 2 - R * .45, cy + 5, 'A includes B', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--rate)'});
      const gv = G['006-kai']; if (gv === 'B' && k > .9) s += txt(W / 2, H * .1, 'Every fisher-mechanic is a fisher: B can\'t beat A.', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--no)'});
      read = cell('Fishers', 'whole blue loop') + cell('Fisher AND mechanic', 'just the overlap', true) + cell('Smaller group', 'less likely') + cell('In 1983', '85% chose "and"');
      label = 'A Venn diagram: the fisher-and-mechanic overlap sits inside the fishers loop, so it cannot be more likely.';
    }
  } else if (step === 'try') {
    const k = clamp((p - .05) / .65);
    s += two('swim', 'row', 'var(--rate)', 'var(--grn)');
    const nums = [[cx - d / 2 - R * .45, '11'], [cx, '7'], [cx + d / 2 + R * .45, '8']];
    if (k > .5) nums.forEach(([x, t]) => s += txt(x, cy + 6, t, {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--ink)'}));
    s += txt(cx + R * 2.3, cy + R * 1.25, '4 neither', {anchor: 'end', size: sz, fill: 'var(--quiet)'}) + txt(W / 2, H * .1, k > .5 ? '30 − 4 = 26 in a loop; 18 + 15 − 26 = 7 both' : '30 sailors: 18 swim, 15 row, 4 neither', {anchor: 'middle', size: n ? 12 : 16, fill: k > .5 ? 'var(--amt)' : 'var(--ink)'});
    read = cell('In a loop', '30 − 4 = 26') + cell('18 + 15', 33) + cell('Both', k > .5 ? 7 : '?', true) + cell('Check', '11 + 7 + 8 + 4 = 30');
    label = 'Thirty sailors: 18 can swim, 15 can row, 4 can do neither, so 7 can do both.';
  } else if (step === 'venn') {
    const k = clamp(p / .7);
    s += two('A', 'B', 'var(--rate)', 'var(--yel)');
    if (k > .3) { s += loop(cx, cy + R * .55, R * .9, R * .9, 'var(--grn)', {dash: ''}) + txt(cx, cy + R * 1.62, 'C', {anchor: 'middle', size: sz, fill: 'var(--grn)'}); }
    s += txt(W / 2, H * .08, 'Venn, 1880: every possible overlap gets its own region', {anchor: 'middle', size: n ? 11 : 15, fill: 'var(--ink)'});
    read = cell('Two loops', '4 regions') + cell('Three loops', k > .3 ? '8 regions' : '…', true) + cell('Who', 'John Venn') + cell('He called them', 'Eulerian circles');
    label = 'Two overlapping circles make four regions; a third circle makes eight.';
  }
  return {svg: s, read, label};
};

S.more = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = '', read = '', label = '';
  const B = boats(W, H);
  if (step === 'not') {
    s += HB.water(W, H * .2, H, p, 2) + `<rect x="8" y="${f1(H * .2)}" width="${W - 16}" height="${f1(H * .78)}" fill="var(--quiet)" fill-opacity="${(.12 * clamp(p / .5)).toFixed(2)}" stroke="var(--line)" stroke-width="1.2"/>`;
    s += loop(B.nl.x, B.cy, B.nl.rx, B.ry, 'var(--rate)', {fill: .25});
    B.list.forEach(b => s += HB.ship(b.x - B.bw / 2, b.y, B.bw, {flag: flagOf(b.kind), op: b.kind === 'pot' ? 1 : .5}));
    s += txt(W - 16, H * .27, 'NOT nets: outside the loop', {anchor: 'end', size: sz, fill: 'var(--ink)'}) + txt(16, H * .96, 'the whole harbor: everything we\'re talking about', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('Whole harbor', 15) + cell('Nets', 12) + cell('NOT nets', 3, true) + cell('Name', 'complement');
    label = 'Everything in the harbor outside the nets loop: the three boats that carry only pots.';
  } else if (step === 'sub') {
    const k = ease(p / .6), cx = W / 2, cy = H * .55;
    s += loop(cx, cy, Math.min(W * .42, 320), Math.min(H * .36, 170), 'var(--fam)', {dash: ''}) + txt(cx, cy - Math.min(H * .36, 170) - 10, 'every boat in the harbor', {anchor: 'middle', size: sz, fill: 'var(--fam)'});
    s += loop(cx - Math.min(W * .1, 70), cy, Math.min(W * .26, 200) * (.4 + .6 * k), Math.min(H * .24, 110) * (.4 + .6 * k), 'var(--rate)', {dash: ''}) + txt(cx - Math.min(W * .1, 70), cy - 6, 'fishing boats', {anchor: 'middle', size: sz, fill: 'var(--rate)'});
    s += loop(cx + Math.min(W * .3, 220), cy + Math.min(H * .1, 50), 26, 18, 'var(--quiet)', {dash: '3 3'}) + txt(cx + Math.min(W * .3, 220), cy + Math.min(H * .1, 50) + 40, 'boats taller than the lighthouse: none', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('Fishing boats', 'inside boats') + cell('Name', 'subset', true) + cell('An empty loop', 'still a set') + cell('Written', '∅');
    label = 'The fishing boats form a loop inside the loop of all boats; an empty loop stands for boats taller than the lighthouse.';
  } else if (step === 'barber') {
    const k = clamp(p / .75), cx = W / 2, cy = H * .55, R = Math.min(W * .22, H * .28);
    s += loop(cx - R * .6, cy, R, R, 'var(--rate)', {dash: ''}) + txt(cx - R * .6, cy - R - 10, 'shaved by the barber', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + txt(cx + R * 1.3, cy - R - 10, 'shave themselves', {anchor: 'middle', size: sz, fill: 'var(--quiet)'});
    const bx = lerp(cx - R * .6, cx + R * 1.3, (Math.sin(k * Math.PI * 4 - Math.PI / 2) + 1) / 2);
    s += HB.dockhand(bx, cy + 26, n ? 40 : 54, k * 4) + txt(bx, cy + 48, 'the barber?', {anchor: 'middle', size: sz, fill: 'var(--amt)'});
    read = cell('If inside', 'must leave') + cell('If outside', 'must join') + cell('So', 'no such set', true) + cell('Russell', '1901');
    label = 'The harbor barber flips between inside and outside the loop of men he shaves: neither place works.';
  } else if (step === 'names') {
    const cx = W / 2, cy = H * .5, R = Math.min(W * .2, H * .27), d = R * .9;
    s += `<rect x="${f1(cx - R * 2.6)}" y="${f1(cy - R * 1.5)}" width="${f1(R * 5.2)}" height="${f1(R * 3)}" rx="8" fill="none" stroke="var(--line)" stroke-width="1.2"/>` + loop(cx - d / 2, cy, R, R, 'var(--rate)', {dash: ''}) + loop(cx + d / 2, cy, R, R, 'var(--yel)', {dash: ''});
    s += txt(cx - d / 2 - R * .4, cy + 5, 'A', {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--rate)'}) + txt(cx + d / 2 + R * .4, cy + 5, 'B', {anchor: 'middle', size: n ? 18 : 22, fill: 'var(--yel)'}) + txt(cx, cy + 5, 'A ∩ B', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'});
    s += txt(cx, cy + R * 1.5 + 22, 'A ∪ B: everything in either loop', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)'});
    read = cell('AND', 'intersection ∩', true) + cell('OR', 'union ∪') + cell('NOT', 'complement') + cell('Member', '∈');
    label = 'A Venn diagram of sets A and B with the overlap labelled A intersect B.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '006', title: 'Groups of things', real: 'Sets',
  intro: 'A set is a group picked out by a rule: the boats with nets, the sailors who can swim. Draw it as a loop. The AND, OR and NOT of 005 turn into overlaps, joins and outsides, and counting them has one classic trap.',
  remember: ['005', 'The harbor light flashes if it\'s foggy OR night. It\'s foggy and it\'s night. Does it flash?', [['No: only one is allowed', 0], ['Yes: OR includes both', 1]], 'Math\'s OR includes both. Today OR becomes "inside either loop," and the both part is where counting goes wrong.'],
  cards: [
    ['loops', 'hook', 1.4, 'The scene', '12 + 8 isn\'t 20', '<p>The harbor master\'s board says 12 boats carry nets and 8 carry lobster pots. Every boat carries one or the other.</p><p>So there are 20 boats? Count them: 15. Some boats are being counted twice.</p>'],
    ['loops', 'set', 1.2, 'A group by a rule', 'Rope a loop around it', '<p>Lay a rope loop on the water around every boat that carries nets. That group is a <b>set</b>: each boat is either inside it or not.</p><p>The rule decides, not the shape of the loop.</p>'],
    ['loops', 'and', 1.3, 'AND', 'Inside both loops', '<p>Lay a second loop around the boats with pots. The loops overlap, and 5 boats sit in both: nets AND pots.</p><p>That overlap is 005\'s AND, drawn.</p>'],
    ['loops', 'or', 1.3, 'OR', 'Don\'t count the overlap twice', '<p>Boats in either loop is 005\'s inclusive OR. Adding 12 + 8 counts the 5 in the overlap twice, once in each loop.</p><p>Take them back out: 12 + 8 − 5 = 15.</p>'],
    ['venn', 'guess', 1, 'Your guess first', 'Which is more likely?', '<p>Kai is 35, grew up on the harbor and spends weekends rebuilding outboard motors. Which is more likely?</p>', {id: 'kai', correct: 'A', opts: [['A', 'A: Kai is a fisher'], ['B', 'B: Kai is a fisher and a mechanic'], ['same', 'Equally likely']], ok: 'Yes. Every fisher-and-mechanic is also a fisher, so B can never be more likely than A.', no: 'Not quite. A. Every fisher-and-mechanic is also a fisher, so the "and" group can never be bigger.'}],
    ['venn', 'kai', 1.5, 'The overlap sits inside', 'AND can\'t be bigger', '<p>"Fisher AND mechanic" is the overlap, and the overlap lies inside the fishers loop. A part can\'t beat the whole.</p><p>In Tversky and Kahneman\'s 1983 "Linda" version, 85% picked the "and" answer. The story sounds right; the loops disagree.</p>'],
    ['more', 'not', 1.2, 'NOT', 'Everything outside', '<p>The boats NOT carrying nets are everything in the harbor outside the nets loop: 3 boats.</p><p>"Outside" only makes sense once you say what "everything" is: here, the whole harbor.</p>'],
    ['more', 'sub', 1.3, 'Loops inside loops', 'Subsets and the empty set', '<p>Every fishing boat is a boat, so the fishing-boats loop sits wholly inside the all-boats loop: a <b>subset</b>.</p><p>A loop for "boats taller than the lighthouse" holds nothing. It\'s still a set: the <b>empty set</b>.</p>'],
    ['venn', 'try', 1.3, 'Try it', 'Swim or row', '<p>Before you scroll: 30 sailors. 18 can swim, 15 can row, 4 can do neither. How many can do both?</p><p>26 are in a loop. 18 + 15 = 33 counts the both group twice, so both = 33 − 26 = 7.</p>', null, 'try'],
    ['venn', 'venn', 1.2, 'A little history', 'Venn\'s circles', '<p>In 1880 the English logician John Venn drew overlapping circles so that every possible combination got its own region. He called them Eulerian circles, after Leonhard Euler\'s earlier diagrams.</p><p>Two loops make 4 regions; three make 8.</p>'],
    ['more', 'barber', 1.3, 'Where the picture stops', 'The harbor barber', '<p>The harbor barber shaves every sailor who doesn\'t shave himself, and no one else. Is the barber in the loop of men he shaves?</p><p>If he is, he shaves himself, so he shouldn\'t be. If he isn\'t, he should be. Bertrand Russell found this trap in 1901: not every rule makes a set.</p>'],
    ['more', 'names', 1.1, 'Now the real names', 'Sets', '<p>A group picked out by a rule is a <b>set</b>; its members are <b>elements</b> (∈). AND is the <b>intersection</b> ∩, OR the <b>union</b> ∪, NOT the <b>complement</b>. A loop inside a loop is a <b>subset</b>; a loop holding nothing is the <b>empty set</b> ∅.</p><p class="formula">|A ∪ B| = |A| + |B| − |A ∩ B|</p>']
  ],
  sheets: [['loops', '006A'], ['venn', '006B'], ['more', '006C']],
  prac: [
    ['At the market, 40 stalls sell fruit, 25 sell vegetables and 10 sell both. How many stalls sell fruit or vegetables?', ['Fruit plus vegetables counts the 10 "both" stalls twice.', '40 + 25 = 65.', '65 − 10 = <b>55 stalls</b>.']],
    ['A = {2, 4, 6, 8}, B = {3, 6, 9}. Write A ∩ B and A ∪ B.', '<b>A ∩ B = {6}; A ∪ B = {2, 3, 4, 6, 8, 9}.</b> The 6 is listed once.'],
    ['Of 50 boats, 30 have radios, 20 have radar and 12 have both. How many have neither?', '<b>12.</b> With at least one: 30 + 20 − 12 = 38. Neither: 50 − 38 = 12.']
  ],
  names: [['A group picked by a rule', 'A set; its members are elements (x ∈ A).'], ['In both loops', 'The intersection, A ∩ B.'], ['In either loop', 'The union, A ∪ B.'], ['Everything outside a loop', 'The complement.'], ['A loop inside a loop', 'A subset, A ⊆ B.'], ['A loop holding nothing', 'The empty set, ∅.'], ['Don\'t count the overlap twice', 'Inclusion–exclusion.'], ['Thinking "A and B" beats "A"', 'The conjunction fallacy.']],
  sources: [
    ['Tversky & Kahneman 1983, extensional versus intuitive reasoning: the conjunction fallacy', 'https://pages.ucsd.edu/~mckenzie/TverskyKahneman1983PsychRev.pdf'],
    ['Charness, Karni & Levin 2010, on the conjunction fallacy (the 85% figure and incentives)', 'https://www.umass.edu/preferen/You%20Must%20Read%20This/Charness-Karni-Levin-Linda.pdf'],
    ['Venn diagram: Venn 1880, "Eulerian circles"', 'https://en.wikipedia.org/wiki/Venn_diagram'],
    ['Stanford Encyclopedia of Philosophy, Russell\'s paradox', 'https://plato.stanford.edu/entries/russell-paradox/']
  ],
  outro: 'Next door: 607 Dots and links builds networks from sets, and 701 Ways to choose counts arrangements.'
};
buildPage(PAGE);
