/* ---------- 108 Building blocks of numbers: scenes ---------- */
const S = {};
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const factorPairs = n => { const out = []; for (let a = 1; a * a <= n; a++) if (n % a === 0) out.push([a, n / a]); return out; };
const primeFactors = n => { const out = []; for (let d = 2; d * d <= n; d++) while (n % d === 0) { out.push(d); n /= d; } if (n > 1) out.push(n); return out; };
const power = fs => { const c = {}; fs.forEach(f => c[f] = (c[f] || 0) + 1); return Object.keys(c).map(Number).sort((a, b) => a - b).map(p => p + (c[p] > 1 ? ['', '', '²', '³', '⁴', '⁵'][c[p]] : '')).join(' × '); };
const BIG = 151 * 157;

S.trays = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), num = k < .5 ? 12 : 13, pairs = factorPairs(num), shown = Math.min(pairs.length, Math.floor((k < .5 ? k / .5 : (k - .5) / .5) * (pairs.length + .99)));
    const c = n ? 15 : 20; let x = n ? 14 : W * .06, y = H * .2;
    s += txt(n ? 14 : W * .06, H * .1, `${num} eggs: every rectangle they make`, {size: n ? 13 : 17, fill: 'var(--ink)'});
    pairs.slice(0, Math.max(1, shown)).forEach(([a, b]) => { const cols = b, rows = a; if (x + cols * c > W - 14) { x = n ? 14 : W * .06; y += 4 * c; } s += MK.carton(x, y, cols, rows, c, num) + txt(x, y + rows * c + 20, `${a} × ${b}`, {size: n ? 12 : 14, fill: 'var(--amt)'}); x += cols * c + 30; });
    if (num === 13 && shown >= 1) s += txt(n ? 14 : W * .06, H * .86, '13 only makes one long row: a prime number', {size: n ? 12 : 16, fill: 'var(--amt)'});
    read = cell('Eggs', String(num)) + cell('Rectangles', String(Math.max(1, shown))) + cell('Factors', factorPairs(num).flat().sort((a, b) => a - b).filter((v, i, a) => a.indexOf(v) === i).join(', ')) + cell('Prime?', num === 13 ? 'yes' : 'no', true);
    label = `${num} eggs packed into every possible rectangle: ${factorPairs(num).map(([a, b]) => a + ' by ' + b).join(', ')}. ${num === 13 ? 'Thirteen only makes a single row, so it is prime.' : ''}`;
  } else if (step === 'tree') {
    const k = clamp(p / .8), cx = W * (n ? .26 : .22), y0 = H * .16, dy = n ? H * .14 : H * .15;
    const trees = [[360, [[36, 10], [6, 6, 2, 5], [2, 3, 2, 3, 2, 5]], [[0, 0], [0, 0, 1, 1], [0, 0, 1, 1, 2, 3]]], [360, [[8, 45], [2, 4, 5, 9], [2, 2, 2, 5, 3, 3]], [[0, 0], [0, 0, 1, 1], [0, 1, 1, 2, 3, 3]]]];
    trees.forEach(([root, rows, par], t) => {
      if (k < t * .5) return; const ox = t ? W * (n ? .74 : .56) : cx, col = t ? 'var(--fam)' : 'var(--rate)';
      s += txt(ox, y0, String(root), {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
      const sp = r => (n ? 30 : 50) / (r + 1) * 1.5, xAt = (r, i, len) => ox + (i - (len - 1) / 2) * sp(r);
      rows.forEach((row, r) => { const kr = clamp((k - t * .5) * 2 * 3 - r); if (kr <= 0) return; const prev = r ? rows[r - 1] : [root]; row.forEach((v, i) => { const x = xAt(r, i, row.length), y = y0 + (r + 1) * dy, pi = par[r][i], px = r ? xAt(r - 1, pi, prev.length) : ox; s += seg(px, y0 + r * dy + 6, x, y - 14, 'var(--line)', 1) + txt(x, y, String(v), {anchor: 'middle', size: n ? 12 : 15, fill: isPrime(v) ? 'var(--amt)' : col, weight: isPrime(v) ? 700 : 400}); }); });
    });
    if (k > .9) s += txt(W / 2, H * .9, `either way: 360 = ${power(primeFactors(360))}`, {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--amt)'});
    read = cell('Start', '360') + cell('Split', 'any way') + cell('Primes', '2, 2, 2, 3, 3, 5') + cell('Always', power(primeFactors(360)), true);
    label = 'Two factor trees for 360, one starting 36 times 10 and one 8 times 45: both end in the same primes, 2 cubed times 3 squared times 5.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .8) : 0, tx = n ? 14 : W * .08, ty = H * .2, rh = n ? 24 : 32;
    s += MK.tag(tx, ty, String(BIG.toLocaleString('en-US')), {size: n ? 16 : 20, w: n ? 110 : 140, h: n ? 32 : 40});
    const tried = [2, 3, 5, 7, 11];
    tried.forEach((d, i) => s += txt(tx + i * (n ? 50 : 70), ty + rh * 1.6, `÷${d} ✗`, {size: n ? 12 : 15, fill: 'var(--quiet)'}));
    if (!rev) {
      s += txt(tx, ty + rh * 3, 'none of these go in. Is it prime?', {size: n ? 13 : 17, fill: 'var(--ink)'});
      read = cell('Number', BIG.toLocaleString('en-US')) + cell('Tried', '2, 3, 5, 7, 11') + cell('None divide', 'true') + cell('Prime?', '?', true);
      label = 'The number 23,707 on a price tag; dividing by 2, 3, 5, 7 and 11 leaves remainders each time. Whether it is prime is the question.';
    } else {
      const lines = [['a factor pair always has one side', 'var(--ink)', .15], [`no bigger than √${BIG.toLocaleString('en-US')} ≈ ${Math.floor(Math.sqrt(BIG))}`, 'var(--rate)', .3], ['so check every prime up to 154…', 'var(--ink)', .5], [`…and 151 goes in: ${BIG.toLocaleString('en-US')} = 151 × 157`, 'var(--amt)', .7]];
      lines.forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + rh * (3 + i), t, {size: n ? 12 : 16, fill: c}); });
      const gv = G['108-big'];
      if (k > .95 && gv && gv !== 'unknown') s += txt(tx, ty + rh * 7.4, gv === 'prime' ? 'Small primes failing proves nothing.' : 'Not yet: you had to check up to 154.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('√23,707', '≈ 154') + cell('Check up to', '154') + cell('Factor found', k > .7 ? '151' : '…', true) + cell('So', k > .7 ? 'not prime' : '…');
      label = '23,707 equals 151 times 157. Every factor pair has one member at most the square root, about 154, so checking primes up to 154 finds 151.';
    }
  }
  return {svg: s, read, label};
};

S.sieve = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'sieve') {
    const k = clamp(p / .85), stage = Math.min(4, Math.floor(k * 4.99)), struck = [2, 3, 5, 7].slice(0, stage), c = Math.min((W - 30) / 10, H * .074), x0 = (W - 10 * c) / 2, y0 = H * .1;
    const cols = {2: 'var(--rate)', 3: 'var(--fam)', 5: 'var(--yel)', 7: 'var(--red)'};
    let primes = 0;
    for (let v = 1; v <= 100; v++) {
      const i = v - 1, x = x0 + (i % 10) * c, y = y0 + Math.floor(i / 10) * c, by = struck.find(q => v !== q && v % q === 0), pr = stage === 4 && isPrime(v);
      if (pr) primes++;
      s += `<rect x="${f1(x + 1)}" y="${f1(y + 1)}" width="${f1(c - 2)}" height="${f1(c - 2)}" fill="${pr ? 'var(--amt)' : by ? cols[by] : 'none'}" fill-opacity="${pr ? .45 : by ? .2 : 0}" stroke="var(--line)"/>` + txt(x + c / 2, y + c / 2 + 4, String(v), {anchor: 'middle', size: n ? 10 : 12, fill: by || v === 1 ? 'var(--quiet)' : 'var(--ink)', op: by || v === 1 ? .5 : 1});
    }
    read = cell('Crossed out', struck.length ? '×' + struck.join(', ×') : 'none yet') + cell('Why stop at 7', '√100 = 10') + cell('Primes to 100', stage === 4 ? String(primes) : '…', true) + cell('1 is', 'not prime');
    label = `The sieve of Eratosthenes on 1 to 100: crossing out multiples of ${struck.join(', ') || 'nothing yet'}${stage === 4 ? `; the ${primes} numbers left are the primes` : ''}.`;
  } else if (step === 'gcf') {
    const k = clamp(p / .8), c = n ? 13 : 18, x0 = n ? 14 : W * .06, y1 = H * .2, y2 = H * .48;
    s += txt(x0, y1 - 14, '12 lemons and 18 limes, packed into identical bags', {size: n ? 11 : 14, fill: 'var(--ink)'});
    for (let i = 0; i < 12; i++) s += MK.fruit(x0 + (i % 6) * c * 1.4 + c, y1 + Math.floor(i / 6) * c * 1.4 + c, c * .55, 'lemon', {col: 'var(--yel)'});
    for (let i = 0; i < 18; i++) s += MK.fruit(x0 + (i % 9) * c * 1.4 + c, y2 + Math.floor(i / 9) * c * 1.4 + c, c * .55, 'lime', {col: 'var(--grn)'});
    const tx = n ? 12 : W * .62, ty = n ? H * .74 : H * .22, rh = n ? 18 : 28;
    [['12 = 2 × 2 × 3', 'var(--ink)', 0], ['18 = 2 × 3 × 3', 'var(--ink)', .15], ['shared: 2 × 3 = 6 bags', 'var(--amt)', .35], ['(2 lemons + 3 limes each)', 'var(--quiet)', .5], ['both restocked together:', 'var(--ink)', .65], ['2 × 2 × 3 × 3 = every 36', 'var(--rate)', .8]].forEach(([t, cc, at], i) => { if (k >= at) s += txt(tx, ty + (n ? [0, 0, 1, 1, 2, 2][i] : i) * rh + (n && i % 2 ? 0 : 0), t, {size: n ? 11 : 15, fill: cc, op: n && i % 2 && i < 4 ? 0 : 1}); });
    read = cell('12', '2² × 3') + cell('18', '2 × 3²') + cell('Most bags', k > .35 ? '6' : '…', true) + cell('Together every', k > .8 ? '36' : '…');
    label = '12 lemons and 18 limes: they share the primes 2 and 3, so they fit 6 identical bags, the greatest common factor; their least common multiple is 36.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), tx = n ? 14 : W * .1, ty = H * .24, rh = n ? 24 : 34;
    s += MK.tag(tx, ty, '91', {size: n ? 16 : 20, w: 70, h: n ? 32 : 40});
    [['looks prime: odd, not 3 × anything, not 5 × anything', 'var(--quiet)', 0], ['√91 ≈ 9.5: check primes up to 9', 'var(--rate)', .3], ['91 ÷ 7 = 13', 'var(--amt)', .6], ['91 = 7 × 13, not prime', 'var(--ink)', .8]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + rh * (1.6 + i), t, {size: n ? 12 : 16, fill: c}); });
    read = cell('Number', '91') + cell('√91', '≈ 9.5') + cell('Check', '2, 3, 5, 7') + cell('Factors', k > .6 ? '7 × 13' : '…', true);
    label = '91 looks prime, but checking the primes up to its square root finds 7: 91 is 7 times 13.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MK.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .14;
    const rows = [['c. 300 BCE', 'Euclid proves there are more primes than any list: multiply the list together, add 1, and the result has a prime factor not on the list', 'var(--amt)'], ['c. 240 BCE', 'Eratosthenes is credited with the sieve', 'var(--ink)'], ['Oct 2024', `the largest prime known then: 2¹³⁶ ²⁷⁹ ⁸⁴¹ − 1, with 41,024,320 digits, found by a volunteer in the GIMPS project`, 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .25) return; const parts = wrapQ(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 110), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 12 : 18); });
    if (k > .75) s += txt(tx, y + 10, 'e.g. 2 × 3 × 5 × 7 + 1 = 211, a prime not on the list', {size: n ? 11 : 14, fill: 'var(--rate)'});
    read = cell('Endless primes', 'Euclid', true) + cell('Sieve', 'Eratosthenes') + cell('2024 record', '41M digits') + cell('Found by', 'volunteers');
    label = 'A timeline: Euclid\'s proof that primes never run out, Eratosthenes\' sieve, and the record prime of October 2024 with over 41 million digits.';
  } else if (step === 'break') {
    const k = clamp(p / .75), x0 = n ? 14 : W * .06, x1 = W - (n ? 14 : W * .06), y = H * .34, X = v => x0 + (v - 80) / 40 * (x1 - x0);
    s += seg(x0, y, x1, y, 'var(--ink)', 1.4);
    for (let v = 80; v <= 120; v++) { const pr = isPrime(v); s += seg(X(v), y - (pr ? 10 : 4), X(v), y + (pr ? 10 : 4), pr ? 'var(--amt)' : 'var(--ink)', pr ? 2.4 : 1, '', pr ? 1 : .4); if (pr) s += txt(X(v), y + 26, String(v), {anchor: 'middle', size: n ? 9 : 12, fill: 'var(--amt)'}); }
    if (k > .3) s += `<rect x="${f1(X(89))}" y="${f1(y - 16)}" width="${f1(X(97) - X(89))}" height="32" fill="url(#mkhatch)" opacity=".7"/>` + txt((X(89) + X(97)) / 2, y - 22, 'gap of 8', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--amt)'});
    if (k > .5) s += txt((X(101) + X(103)) / 2, y - 22, 'twins', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--rate)'});
    const tx = n ? 12 : W * .08, ty = H * .6, rh = n ? 20 : 28;
    [['no simple formula gives the primes in order', 'var(--ink)', .3], ['gaps jump about: 2, 4, 6, 8 …', 'var(--quiet)', .5], ['and 1 is not prime: if it were, 6 = 2 × 3 = 1 × 2 × 3', 'var(--rate)', .7], ['would break "only one way to build it"', 'var(--rate)', .7]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 15, fill: c}); });
    read = cell('80 to 120', String(Array.from({length: 41}, (_, i) => 80 + i).filter(isPrime).length)) + cell('Biggest gap', '89 → 97', true) + cell('Twins', '101, 103') + cell('1', 'not prime');
    label = 'The primes between 80 and 120 on a line: a gap of 8 from 89 to 97, then twin primes 101 and 103. There is no simple formula for where they fall.';
  } else if (step === 'names') {
    const tx = n ? 12 : W * .08, ty = H * .16, rh = n ? 26 : 34;
    [['prime: exactly two factors, 1 and itself', 'var(--amt)'], ['composite: more than two factors', 'var(--ink)'], ['360 = 2³ × 3² × 5: prime factorization', 'var(--rate)'], ['only one way: Fundamental Theorem of Arithmetic', 'var(--fam)'], ['GCF(12, 18) = 6; LCM(12, 18) = 36', 'var(--ink)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh * (n ? 1.2 : 1.1), t, {size: n ? 12 : 16, fill: c}));
    read = cell('Two factors', 'prime') + cell('More', 'composite') + cell('Unique build', 'FTA', true) + cell('Shared', 'GCF, LCM');
    label = 'The names: prime and composite numbers, prime factorization, the Fundamental Theorem of Arithmetic, and the greatest common factor and least common multiple.';
  }
  return {svg: s, read, label};
};
function wrapQ(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '108', title: 'Building blocks of numbers', real: 'Primes and factoring',
  intro: 'Some numbers can be split into smaller whole-number factors; some can\'t. The ones that can\'t, the primes, are the building blocks: every whole number is built from them in exactly one way, like a code that names it.',
  remember: ['102', '24 chairs in equal rows. Which of these rows works?', [['5 rows of 5', 0], ['4 rows of 6', 1], ['7 rows of 3', 0]], '4 × 6 = 24. Rectangles of chairs or eggs are factor pairs, and that is where today begins.'],
  cards: [
    ['trays', 'hook', 1.6, 'The scene', 'Packing eggs', '<p>The egg seller packs eggs into rectangular trays. 12 eggs pack as 1 × 12, 2 × 6 or 3 × 4. Each tray is a factor pair.</p><p>Then a customer brings 13. There is only one way: a single long row. 13 is a <i>prime</i>: its only factors are 1 and itself.</p>'],
    ['trays', 'tree', 1.3, 'Split until you can\'t', 'Factor trees', '<p>Split 360 into any two factors, then split those, and keep going until only primes are left.</p><p>Start with 36 × 10 or with 8 × 45: you always end with 2 × 2 × 2 × 3 × 3 × 5. Every number has exactly one set of prime building blocks.</p>'],
    ['trays', 'guess', 1, 'Your guess first', 'Is it prime?', '<p>A price tag reads 23,707. You try dividing by 2, 3, 5, 7 and 11. None of them goes in.</p><p>Is 23,707 prime?</p>', {id: 'big', correct: 'unknown', opts: [['prime', 'Yes, it must be prime'], ['unknown', 'You can\'t tell yet'], ['no', 'No, it can\'t be']], ok: 'Yes. You must check every prime up to about 154; 151 goes in.', no: 'Not quite. You can\'t tell yet: you must check up to 154, and 151 goes in.'}],
    ['trays', 'reveal', 1.4, 'How far to check', 'Up to the square root', '<p>In every factor pair, one side is at most the square root. √23,707 ≈ 154, so you must check every prime up to 154. Check them all and 151 goes in: 23,707 = 151 × 157.</p><p>In one study, future teachers given 151 × 157 tried a few small primes and declared it prime. A big number can have only big factors.</p>'],
    ['sieve', 'sieve', 1.4, 'Finding them all', 'The sieve', '<p>Write 1 to 100. Cross out every multiple of 2 (except 2), then of 3, then 5, then 7. You can stop there, because √100 = 10.</p><p>The 25 numbers left are the primes up to 100. They thin out as numbers grow, but never stop.</p>'],
    ['sieve', 'gcf', 1.3, 'What they share', 'Common factors and multiples', '<p>Pack 12 lemons and 18 limes into identical bags with none left over. 12 = 2 × 2 × 3 and 18 = 2 × 3 × 3 share 2 × 3, so 6 bags, each with 2 lemons and 3 limes.</p><p>If lemons arrive every 12 days and limes every 18, both arrive together every 2 × 2 × 3 × 3 = 36 days.</p>'],
    ['sieve', 'try', 1.3, 'Try it', 'Is 91 prime?', '<p>Before you scroll: is 91 prime? It is odd, its digits don\'t add to a multiple of 3, and it doesn\'t end in 0 or 5.</p><p>√91 ≈ 9.5, so check 7 too: 91 = 7 × 13. Not prime.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'They never run out', '<p>Around 300 BCE Euclid proved there are more primes than any list. Multiply the list together and add 1: the result leaves remainder 1 on every listed prime, so its prime factors are new. Eratosthenes is credited with the sieve.</p><p>The hunt goes on: in October 2024 a volunteer in the GIMPS project found 2<sup>136,279,841</sup> − 1, over 41 million digits long.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'No pattern, and why 1 is left out', '<p>Primes follow no simple formula. Between 89 and 97 there are none; then 101 and 103 sit side by side. Where they fall is still being studied.</p><p>And 1 is not a prime. If it were, 6 could be built as 2 × 3 or 1 × 2 × 3 or 1 × 1 × 2 × 3, and "exactly one way" would fail.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Primes and the fundamental theorem', '<p>A whole number with exactly two factors, 1 and itself, is <b>prime</b>; one with more is <b>composite</b>. Writing a number as a product of primes is its <b>prime factorization</b>, and the <b>Fundamental Theorem of Arithmetic</b> says it is unique. The biggest number dividing two numbers is their <b>greatest common factor</b>; the smallest number both divide is their <b>least common multiple</b>.</p>']
  ],
  sheets: [['trays', '108A'], ['sieve', '108B'], ['hist', '108C']],
  prac: [
    ['Write 84 as a product of primes.', ['84 = 2 × 42.', '42 = 2 × 21, and 21 = 3 × 7.', '84 = <b>2² × 3 × 7</b>.']],
    ['Find the greatest common factor and least common multiple of 48 and 180.', '<b>GCF 12, LCM 720.</b> 48 = 2⁴ × 3 and 180 = 2² × 3² × 5. Shared: 2² × 3 = 12. Everything: 2⁴ × 3² × 5 = 720.'],
    ['Is 221 prime?', '<b>No: 221 = 13 × 17.</b> √221 ≈ 14.9, so check 2, 3, 5, 7, 11 and 13; 13 goes in.']
  ],
  names: [['Exactly two factors', 'A prime number.'], ['More than two', 'A composite number.'], ['A product of primes', 'The prime factorization.'], ['Only one way to build it', 'The Fundamental Theorem of Arithmetic.'], ['Biggest shared factor', 'The greatest common factor (GCF).'], ['Smallest shared multiple', 'The least common multiple (LCM).'], ['Crossing out multiples', 'The sieve of Eratosthenes.']],
  sources: [
    ['Zazkis & Campbell (1996): prime decomposition and understanding uniqueness', 'https://link.springer.com/article/10.1023/A:1023682216523'],
    ['Cambridge Mathematics Espresso: factors, multiples and prime numbers (the 151 × 157 study)', 'https://www.cambridgemaths.org/Images/espresso_43_factors_multiples_and_prime_numbers.pdf'],
    ['Euclid, Elements IX.20 (Joyce): infinitely many primes', 'https://mathcs.clarku.edu/~djoyce/elements/bookIX/propIX20.html'],
    ['Live Science: the largest known prime, 2^136,279,841 − 1 (October 2024)', 'https://www.livescience.com/physics-mathematics/mathematics/largest-known-prime-number-spanning-41-million-digits-discovered-by-amateur-mathematician-using-free-software'],
    ['Prime Pages: the largest known primes by year', 'https://t5k.org/notes/by_year.html']
  ],
  outro: 'Next door: 208 Sums of powers factors expressions the same way, 609 Clock arithmetic and secrets turns primes into codes, and 103 Parts of a whole simplifies fractions with common factors.'
};
buildPage(PAGE);
