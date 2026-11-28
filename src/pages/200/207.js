/* ---------- 207 The shape of a thrown ball: scenes ---------- */
const S = {};
/* the apprentice's throw across the workshop yard: 5 m/s across, 20 m/s up, gravity rounded to 10 m/s² */
const hgt = t => 20 * t - 5 * t * t, acr = t => 5 * t;
/* an axes frame: t from 0 to tm across, h from 0 to hm up */
function frame(x0, y0, w, h, tm, hm, o = {}) {
  const X = t => x0 + t / tm * w, Y = v => y0 - v / hm * h;
  let g = seg(x0, y0, x0 + w, y0, 'var(--ink)', 1.3) + seg(x0, y0, x0, y0 - h, 'var(--ink)', 1.3);
  (o.yt || []).forEach(v => g += seg(x0, Y(v), x0 + w, Y(v), 'var(--ink)', .6, '3 4', .3) + txt(x0 - 6, Y(v) + 4, String(v), {anchor: 'end', size: o.size || 11, fill: 'var(--quiet)'}));
  (o.xt || []).forEach(t => g += seg(X(t), y0, X(t), y0 + 4, 'var(--ink)', 1) + txt(X(t), y0 + 16, `${t}${o.unit || ''}`, {anchor: 'middle', size: o.size || 11, fill: 'var(--quiet)'}));
  return {g, X, Y};
}
const curve = (f, a, b, X, Y, n = 80, o = {}) => { let d = ''; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; d += (i ? 'L' : 'M') + f1(X(t)) + ' ' + f1(Y(f(t))); } return `<path d="${d}" fill="none" stroke="${o.col || 'var(--amt)'}" stroke-width="${o.w || 2.4}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`; };
const ball = (x, y, r = 6, c = 'var(--amt)') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" fill-opacity=".85" stroke="var(--ink)" stroke-width="1"/>`;

S.toss = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), tEnd = 4 * k, gy = H * .86, u = Math.min((W - 60) / 22, H * .72 / 21), x0 = (W - 20 * u) / 2, X = m => x0 + m * u, Y = m => gy - m * u;
    s += seg(0, gy, W, gy, 'var(--wood)', 2) + WS.maker(x0 - 14, gy, n ? 40 : 54, {point: true});
    for (let i = 0; i <= 16 * k; i++) { const t = i / 4; s += ball(X(acr(t)), Y(hgt(t)), i % 2 ? 3.5 : 5.5, i % 2 ? 'var(--quiet)' : 'var(--amt)'); if (i % 2 === 0) s += seg(X(acr(t)), gy, X(acr(t)), Y(hgt(t)), 'var(--rate)', 1, '2 3', .5); }
    if (k > .98) s += WS.bracket(X(0), X(2.5), gy + 18, 'equal steps across', {below: true, size: n ? 11 : 13, col: 'var(--rate)'});
    s += txt(W / 2, H * .08, k > .98 ? 'equal steps across; the rises shrink, then turn into drops' : 'a dot every quarter second…', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
    const t = Math.round(tEnd * 2) / 2;
    read = cell('Time', fmt(tEnd, 2) + ' s') + cell('Across', fmt(acr(tEnd), 1) + ' m') + cell('Height', fmt(hgt(tEnd), 1) + ' m', true) + cell('Top', '20 m at 2 s');
    label = `A ball thrown across the workshop yard, drawn every quarter second: after ${fmt(tEnd, 2)} seconds it is ${fmt(hgt(tEnd), 1)} metres up; the path is a smooth arch.`;
  } else if (step === 'odd') {
    const k = clamp(p / .8), shown = Math.min(4, Math.floor(k * 4.99)), L = Math.min(W * (n ? .86 : .64), H * 1.4), x0 = n ? W * .06 : W * .05, y0 = H * (n ? .2 : .16), ang = n ? .12 : .3;
    const P = d => [x0 + d / 16 * L * Math.cos(ang), y0 + d / 16 * L * Math.sin(ang)];
    s += seg(...P(0), ...P(16.5), 'var(--wood)', 6) + seg(P(0)[0], P(0)[1] + 6, P(16.5)[0], P(16.5)[1] + 6, 'var(--ink)', 1, '', .5);
    const cols = ['var(--amt)', 'var(--fam)', 'var(--rate)', 'var(--yel)'];
    for (let i = 1; i <= shown; i++) { const [a, b] = [P((i - 1) ** 2), P(i * i)]; s += seg(a[0], a[1] - 10, b[0], b[1] - 10, cols[i - 1], 3) + txt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 18, String(2 * i - 1), {anchor: 'middle', size: n ? 12 : 15, fill: cols[i - 1]}) + ball(b[0], b[1] - 6, 6, cols[i - 1]); }
    s += ball(P(0)[0], P(0)[1] - 6, 6, 'var(--ink)');
    /* the odd numbers stack into squares */
    const gx = n ? W * .5 - 2 * 18 : W * .7, gy = n ? H * .92 : H * .82, c = n ? 18 : 26;
    for (let i = 1; i <= shown; i++) for (let a = 0; a < i; a++) for (let b = 0; b < i; b++) { if (a < i - 1 && b < i - 1) continue; s += `<rect x="${f1(gx + a * c)}" y="${f1(gy - (b + 1) * c)}" width="${f1(c - 2)}" height="${f1(c - 2)}" fill="${cols[i - 1]}" fill-opacity=".45"/>`; }
    if (shown) s += txt(gx, gy + 16, `total after ${shown} s: ${shown * shown}`, {size: n ? 11 : 13, fill: 'var(--ink)'});
    read = cell('Each second', shown ? Array.from({length: shown}, (_, i) => 2 * i + 1).join(', ') : '…') + cell('Total', shown ? String(shown * shown) : '…', true) + cell('After t seconds', 't × t') + cell('Found by', 'Galileo');
    label = `A ball rolling down a plank from rest covers 1, 3, 5 and 7 units in equal seconds; the odd numbers stack into squares, so after ${shown} seconds the total is ${shown * shown}.`;
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .75) : 0;
    const F = frame(n ? W * .14 : W * .1, H * .86, n ? W * .8 : W * .5, H * .7, 4, 25, {yt: [0, 5, 10, 15, 20, 25], xt: [0, 1, 2, 3, 4], unit: ' s', size: n ? 10 : 11});
    s += F.g;
    if (rev) s += curve(hgt, 0, 4 * clamp(k * 1.4), F.X, F.Y);
    [[0, 0], [1, 15], [2, 20]].forEach(([t, v]) => s += dot(F.X(t), F.Y(v), 'var(--amt)', 5) + txt(F.X(t) + 8, F.Y(v) - 6, v + ' m', {size: n ? 11 : 13, fill: 'var(--amt)'}));
    if (!rev) {
      s += txt(F.X(3), F.Y(12), '?', {anchor: 'middle', size: 26, fill: 'var(--amt)'});
      read = cell('At 0 s', '0 m') + cell('At 1 s', '15 m') + cell('At 2 s', '20 m') + cell('At 3 s', '?', true);
      label = 'A graph of the ball\'s height: 0 metres at the start, 15 at one second, 20 at two seconds; the height at three seconds is the question.';
    } else {
      if (k > .5) s += dot(F.X(3), F.Y(15), 'var(--rate)', 6) + dot(F.X(4), F.Y(0), 'var(--rate)', 6);
      const tx = n ? 12 : W * .66, ty = n ? H * .1 : H * .2, rh = n ? 19 : 28;
      [['heights: 0, 15, 20, 15, 0', 'var(--ink)'], ['change: +15, +5, −5, −15', 'var(--rate)'], ['each change is 10 less', 'var(--amt)'], ['h = 20t − 5t²', 'var(--fam)']].forEach(([t, c], i) => { if (k > .3 + i * .15) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}); });
      const gv = G['207-three'];
      if (k > .95 && gv && gv !== '15') s += txt(tx, ty + 4.3 * rh, gv === '25' ? 'Not 25: that\'s a straight line.' : 'It\'s on the way down.', {size: n ? 11 : 13, fill: 'var(--no)'});
      if (gv === '25' && k > .6) s += seg(F.X(1), F.Y(15), F.X(3), F.Y(25), 'var(--no)', 1.4, '5 4') + txt(F.X(3) + 8, F.Y(25) + 4, 'straight-line guess', {size: n ? 10 : 12, fill: 'var(--no)'});
      read = cell('At 3 s', k > .5 ? '15 m' : '…', true) + cell('At 4 s', k > .5 ? '0 m' : '…') + cell('Changes', '+15 +5 −5 −15') + cell('Change of change', '−10');
      label = 'The full arch: 15 metres at three seconds and back on the ground at four. The rises shrink by 10 every second, the mark of a quadratic.';
    }
  }
  return {svg: s, read, label};
};

S.shape = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  if (step === 'vertex') {
    const k = ease(clamp(p / .75)), F = frame(n ? W * .14 : W * .1, H * .86, n ? W * .8 : W * .52, H * .7, 4, 25, {yt: [0, 10, 20], xt: [0, 1, 2, 3, 4], unit: ' s', size: n ? 10 : 11});
    const f = t => lerp((t - 2) ** 2, 20 - 5 * (t - 2) ** 2, k);
    s += F.g + curve(f, 0, 4, F.X, F.Y, 80, {col: k > .98 ? 'var(--amt)' : 'var(--fam)'}) + seg(F.X(2), F.Y(0), F.X(2), F.Y(24), 'var(--rate)', 1.3, '6 4');
    if (k > .98) s += dot(F.X(2), F.Y(20), 'var(--amt)', 6) + txt(F.X(2) + 8, F.Y(20) - 8, 'top: (2, 20)', {size: sz, fill: 'var(--amt)'}) + [[1, 3], [.5, 3.5]].map(([a, b]) => seg(F.X(a), F.Y(f(a)), F.X(b), F.Y(f(b)), 'var(--quiet)', 1, '2 3')).join('');
    const tx = n ? 12 : W * .68, ty = n ? H * .1 : H * .2, rh = n ? 19 : 28;
    s += txt(tx, ty, k < .5 ? 'start: y = t²' : 'flip it, stretch it, move the top', {size: n ? 12 : 15, fill: 'var(--ink)'}) + (k > .98 ? txt(tx, ty + rh, 'h = 20 − 5(t − 2)²', {size: n ? 13 : 17, fill: 'var(--fam)'}) + txt(tx, ty + 2 * rh, 'mirror line: t = 2', {size: n ? 12 : 15, fill: 'var(--rate)'}) : '');
    read = cell('Top (vertex)', '(2 s, 20 m)', true) + cell('Mirror line', 't = 2') + cell('Same height', 'at 1 s and 3 s') + cell('Form', 'vertex form');
    label = 'The basic curve y equals t squared flipped, stretched and moved so its top sits at 2 seconds and 20 metres; the arch is a mirror image about t equals 2.';
  } else if (step === 'roots') {
    const k = clamp(p / .75), F = frame(n ? W * .14 : W * .1, H * .78, n ? W * .8 : W * .52, H * .6, 4.5, 25, {yt: [0, 20], xt: [0, 1, 2, 3, 4], unit: ' s', size: n ? 10 : 11});
    s += F.g + curve(hgt, -.2, 4.2, F.X, F.Y) + seg(F.X(-.2), F.Y(0), F.X(4.4), F.Y(0), 'var(--wood)', 2.4);
    if (k > .4) s += dot(F.X(0), F.Y(0), 'var(--rate)', 7) + dot(F.X(4), F.Y(0), 'var(--rate)', 7) + txt(F.X(4), F.Y(0) + 30, 'lands: t = 4', {anchor: 'middle', size: sz, fill: 'var(--rate)'});
    const tx = n ? 12 : W * .66, ty = n ? H * .88 : H * .2, rh = n ? 0 : 28;
    const lines = ['when is h = 0?', '20t − 5t² = 5t × (4 − t)', 'zero if 5t = 0 or 4 − t = 0', 't = 0 or t = 4'];
    lines.forEach((t, i) => { if (k > i * .22 && (!n || i === lines.length - 1 || k < (i + 1) * .22)) s += txt(tx, ty + i * rh, t, {size: n ? 13 : 16, fill: i === 3 ? 'var(--amt)' : 'var(--ink)'}); });
    read = cell('Factored', '5t(4 − t)') + cell('A product is 0', 'if a factor is') + cell('Roots', 't = 0, 4', true) + cell('Airtime', '4 s');
    label = 'Twenty t minus five t squared factors into five t times four minus t, which is zero when t is 0 or 4: the ball leaves at 0 seconds and lands at 4.';
  } else if (step === 'square') {
    const k = clamp(p / .8), u = Math.min(W * (n ? .07 : .045), H * .065), x0 = n ? W * .1 : W * .08, y0 = H * .18, X = 3, B = 5;
    /* x² + 10x = 39: an x-by-x square and a 10-by-x strip, split in two and laid round the square */
    s += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(X * u)}" height="${f1(X * u)}" fill="var(--fam)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.6"/>` + txt(x0 + X * u / 2, y0 + X * u / 2 + 5, 'x²', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    const move = ease(clamp((k - .1) / .3));
    const r1 = [lerp(x0 + X * u + 10, x0 + X * u, move), y0], r2 = [lerp(x0 + X * u + 10 + B * u + 6, x0, move), lerp(y0, y0 + X * u, move)];
    s += `<rect x="${f1(r1[0])}" y="${f1(r1[1])}" width="${f1(B * u)}" height="${f1(X * u)}" fill="var(--amt)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.4"/>` + txt(r1[0] + B * u / 2, r1[1] + X * u / 2 + 5, '5x', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    s += `<rect x="${f1(r2[0])}" y="${f1(r2[1])}" width="${f1(move > .5 ? X * u : B * u)}" height="${f1(move > .5 ? B * u : X * u)}" fill="var(--amt)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.4"/>` + txt(r2[0] + (move > .5 ? X : B) * u / 2, r2[1] + (move > .5 ? B : X) * u / 2 + 5, '5x', {anchor: 'middle', size: n ? 13 : 16, fill: 'var(--ink)'});
    if (k > .45) s += `<rect x="${f1(x0 + X * u)}" y="${f1(y0 + X * u)}" width="${f1(B * u)}" height="${f1(B * u)}" fill="${k > .65 ? 'var(--rate)' : 'url(#wshatch)'}" fill-opacity="${k > .65 ? .3 : 1}" stroke="var(--ink)" stroke-width="1.4"/>` + txt(x0 + X * u + B * u / 2, y0 + X * u + B * u / 2 + 5, k > .65 ? '25' : '?', {anchor: 'middle', size: n ? 14 : 18, fill: 'var(--ink)'});
    const tx = n ? 12 : W * .56, ty = n ? H * .74 : H * .22, rh = n ? 18 : 28;
    [['x² + 10x = 39', 'var(--ink)', 0], ['split 10x into two strips of 5x', 'var(--amt)', .1], ['the corner is missing: 5 × 5', 'var(--quiet)', .45], ['add 25: a full square of 64', 'var(--rate)', .65], ['side x + 5 = 8, so x = 3', 'var(--fam)', .85]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 15, fill: c}); });
    read = cell('Known area', '39') + cell('Corner added', k > .65 ? '25' : '…') + cell('Whole square', k > .65 ? '64 = 8²' : '…') + cell('x', k > .85 ? '3' : '…', true);
    label = 'Completing the square: an x by x square plus two 5 by x strips has area 39; adding the missing 5 by 5 corner makes a square of 64, side 8, so x is 3.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), f = t => 15 * t - 5 * t * t, F = frame(n ? W * .14 : W * .1, H * .86, n ? W * .8 : W * .52, H * .7, 3.5, 15, {yt: [0, 5, 10, 15], xt: [0, 1, 2, 3], unit: ' s', size: n ? 10 : 11});
    s += F.g + (k > .3 ? curve(f, 0, 3, F.X, F.Y) : '');
    if (k > .6) s += dot(F.X(3), F.Y(0), 'var(--rate)', 6) + dot(F.X(1.5), F.Y(11.25), 'var(--amt)', 6) + txt(F.X(1.5) + 8, F.Y(11.25) - 8, 'top 11.25 m at 1.5 s', {size: n ? 11 : 13, fill: 'var(--amt)'});
    const tx = n ? 12 : W * .66, ty = n ? H * .1 : H * .22, rh = n ? 19 : 28;
    s += txt(tx, ty, 'h = 15t − 5t²', {size: n ? 13 : 17, fill: 'var(--fam)'});
    if (k > .3) s += txt(tx, ty + rh, '= 5t(3 − t): lands at 3 s', {size: n ? 12 : 15, fill: 'var(--rate)'});
    if (k > .6) s += txt(tx, ty + 2 * rh, 'top halfway: 1.5 s, 11.25 m', {size: n ? 12 : 15, fill: 'var(--amt)'});
    read = cell('Rule', '15t − 5t²') + cell('Lands', k > .3 ? '3 s' : '…') + cell('Top at', k > .6 ? '1.5 s' : '…') + cell('Top height', k > .6 ? '11.25 m' : '…', true);
    label = 'A gentler throw, h equals 15 t minus 5 t squared: it lands after 3 seconds and peaks halfway, at 1.5 seconds and 11.25 metres.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = WS.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .16;
    const rows = [['c. 1800 BCE', 'Old Babylonian scribes solve "a square and its side make 3/4" by cutting and rearranging areas (tablet BM 13901)', 'var(--ink)'], ['c. 820 CE', 'al-Khwarizmi solves x² + 10x = 39 by completing the square, the same picture as above', 'var(--amt)'], ['1638', 'Galileo publishes that a falling body\'s distance grows as the square of the time', 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .25) return; const parts = wrapT(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 120), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 12 : 18); });
    read = cell('Oldest recipe', 'Babylon') + cell('Algebra named', 'al-Khwarizmi', true) + cell('Falling', 'Galileo') + cell('Method', 'squares');
    label = 'A timeline: Old Babylonian scribes completing squares around 1800 BCE, al-Khwarizmi around 820 CE, and Galileo\'s square law for falling bodies in 1638.';
  } else if (step === 'break') {
    const k = clamp(p / .75), F = frame(n ? W * .14 : W * .1, H * .86, n ? W * .8 : W * .6, H * .66, 25, 22, {yt: [0, 10, 20], xt: [0, 10, 20], unit: ' m', size: n ? 10 : 11});
    /* illustration only: a simple drag model, stepped numerically */
    let x = 0, y = 0, vx = 5, vy = 20, d = `M${f1(F.X(0))} ${f1(F.Y(0))}`; const c = .02, dt = .01;
    for (let i = 0; i < 1000 * k && y >= 0; i++) { const v = Math.hypot(vx, vy); vx -= c * v * vx * dt; vy -= (10 + c * v * vy) * dt; x += vx * dt; y += vy * dt; d += `L${f1(F.X(x))} ${f1(F.Y(Math.max(0, y)))}`; }
    s += F.g + `<path d="${(() => { let q = ''; for (let i = 0; i <= 80 * k; i++) { const t = 4 * i / 80; q += (i ? 'L' : 'M') + f1(F.X(acr(t))) + ' ' + f1(F.Y(hgt(t))); } return q; })()}" fill="none" stroke="var(--rate)" stroke-width="2" stroke-dasharray="6 4"/><path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>`;
    const tx = n ? 12 : W * .74, ty = n ? H * .1 : H * .2, rh = n ? 18 : 26;
    s += txt(tx, ty, 'dashed: no air', {size: n ? 11 : 14, fill: 'var(--rate)'}) + txt(tx, ty + rh, 'solid: with air drag', {size: n ? 11 : 14, fill: 'var(--amt)'}) + txt(tx, ty + 2 * rh, '(drawn to show the idea, not data)', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('Perfect arch', 'no air') + cell('With drag', 'falls short', true) + cell('Very long throws', 'orbits (817)') + cell('Good enough for', 'slow balls');
    label = 'An illustration: with air drag a thrown ball falls short of the perfect arch and comes down more steeply.';
  } else if (step === 'names') {
    const F = frame(n ? W * .14 : W * .1, H * .82, n ? W * .8 : W * .5, H * .62, 4.5, 25, {yt: [0, 20], xt: [0, 2, 4], size: n ? 10 : 11});
    s += F.g + curve(hgt, -.1, 4.1, F.X, F.Y) + seg(F.X(2), F.Y(0), F.X(2), F.Y(23), 'var(--rate)', 1.3, '6 4') + dot(F.X(2), F.Y(20), 'var(--amt)', 6) + dot(F.X(0), F.Y(0), 'var(--fam)', 6) + dot(F.X(4), F.Y(0), 'var(--fam)', 6);
    s += txt(F.X(2) + 8, F.Y(20) - 8, 'vertex', {size: sz, fill: 'var(--amt)'}) + txt(F.X(2) + 6, F.Y(10), 'axis of symmetry', {size: n ? 10 : 12, fill: 'var(--rate)'}) + txt(F.X(4), F.Y(0) + 30, 'roots', {anchor: 'middle', size: sz, fill: 'var(--fam)'});
    const tx = n ? 12 : W * .66, ty = n ? H * .08 : H * .2, rh = n ? 18 : 28;
    [['y = ax² + bx + c', 'var(--ink)'], ['vertex form: a(x − h)² + k', 'var(--amt)'], ['factored: a(x − r)(x − s)', 'var(--fam)'], ['x = (−b ± √(b² − 4ac)) ÷ 2a', 'var(--rate)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 11 : 15, fill: c}));
    read = cell('The curve', 'parabola') + cell('Its top', 'vertex', true) + cell('Mirror line', 'axis') + cell('Where it\'s 0', 'roots');
    label = 'The arch labelled as a parabola with its vertex, axis of symmetry and roots, beside the standard, vertex and factored forms and the quadratic formula.';
  }
  return {svg: s, read, label};
};
function wrapT(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '207', title: 'The shape of a thrown ball', real: 'Quadratics',
  intro: 'Throw a ball and it rises, slows, turns and falls along a smooth arch. That arch comes from one small rule: the height changes by a little less every second. Squaring a number is all it takes.',
  remember: ['205', 'A taxi charges $3 plus $2 a kilometre. What do 4 km cost?', [['$11', 1], ['$20', 0], ['$9', 0]], '3 + 2 × 4 = $11: a straight line, the same change every kilometre. Today the change itself changes.'],
  cards: [
    ['toss', 'hook', 1.6, 'The scene', 'A ball across the yard', '<p>The apprentice tosses a ball across the workshop yard while a camera flashes every quarter second.</p><p>Across, the dots are evenly spaced. Up, they are not: the rises get smaller, stop at the top, then turn into drops that grow. The path is a smooth arch.</p>'],
    ['toss', 'odd', 1.3, 'Squares hiding in a fall', '1, 3, 5, 7', '<p>Let a ball roll down a long plank from rest and mark where it is each second. It covers 1 unit, then 3, then 5, then 7.</p><p>Add them up: 1, 4, 9, 16, the square numbers. Galileo found this: the distance grows as the time multiplied by itself.</p>'],
    ['toss', 'guess', 1, 'Your guess first', 'Three seconds in', '<p>The thrown ball is 15 m up after 1 second and 20 m up after 2 seconds.</p><p>How high is it after 3 seconds?</p>', {id: 'three', correct: '15', opts: [['25', '25 m'], ['20', '20 m'], ['15', '15 m'], ['10', '10 m']], ok: 'Yes. It topped out at 2 seconds and is coming down: 15 m again.', no: 'Not quite. It is 15 m: the ball topped out at 2 seconds and is on its way down.'}],
    ['toss', 'reveal', 1.4, 'The change changes', 'Not a straight line', '<p>The heights go 0, 15, 20, 15, 0. The changes go +15, +5, −5, −15: each is 10 less than the one before.</p><p>That steady change in the change is the fingerprint of a quadratic: h = 20t − 5t². Adding 5 again, to get 25, is the straight-line habit from 205.</p>'],
    ['shape', 'vertex', 1.3, 'The top', 'A curve with a mirror', '<p>Every arch like this is the basic curve y = t² flipped, stretched and slid. Here the top, the vertex, sits at 2 seconds and 20 m.</p><p>Written as h = 20 − 5(t − 2)², the top is plain to see. And the curve is a mirror image: at 1 s and 3 s the ball is at the same height.</p>'],
    ['shape', 'roots', 1.3, 'Where it lands', 'Make the height zero', '<p>When does the ball hit the ground? When 20t − 5t² = 0. Pull out the common part: 5t × (4 − t).</p><p>A product is zero only when one of its factors is. So t = 0 (the throw) or t = 4 (the landing). Factoring finds where the curve meets the ground.</p>'],
    ['shape', 'square', 1.4, 'When it won\'t factor', 'Complete the square', '<p>Some quadratics don\'t factor neatly. Take x² + 10x = 39. Draw x² as a square and split 10x into two strips of 5x along its sides.</p><p>A 5 × 5 corner is missing. Add 25 to both sides: a full square of 64, so its side x + 5 is 8 and x = 3. Doing this once in general gives the quadratic formula.</p>'],
    ['shape', 'try', 1.3, 'Try it', 'A gentler throw', '<p>Before you scroll: a softer throw follows h = 15t − 5t². When does it land, and how high does it get?</p><p>15t − 5t² = 5t(3 − t), so it lands at 3 s. The top is halfway, at 1.5 s: 15 × 1.5 − 5 × 2.25 = 11.25 m.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'The oldest recipe', '<p>Around 1800 BCE, Babylonian scribes solved problems like "a square and its side make 3/4" by cutting and rearranging areas, on tablets such as BM 13901.</p><p>Around 820 CE, al-Khwarizmi, whose book gave us the word <i>algebra</i>, solved x² + 10x = 39 with the same picture you just saw.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Air gets in the way', '<p>The perfect arch assumes nothing but gravity. Real air drags on the ball, so it falls short and comes down more steeply than it went up.</p><p>For a slow ball the arch is close enough. For a cannon shell or a satellite it isn\'t: very long throws become orbits (817).</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Quadratics and parabolas', '<p>A rule with a squared term, y = ax² + bx + c, is a <b>quadratic</b>; its graph is a <b>parabola</b>. The turning point is the <b>vertex</b>, the mirror line is the <b>axis of symmetry</b>, and where y = 0 are the <b>roots</b> (or zeros). The solve-anything rule is the <b>quadratic formula</b>, x = (−b ± √(b² − 4ac)) ÷ 2a.</p>']
  ],
  sheets: [['toss', '207A'], ['shape', '207B'], ['hist', '207C']],
  prac: [
    ['Solve x² − 5x + 6 = 0.', ['Find two numbers that multiply to 6 and add to −5: −2 and −3.', 'So x² − 5x + 6 = (x − 2)(x − 3).', 'A product is zero when a factor is: <b>x = 2 or x = 3</b>.']],
    ['Where is the vertex of y = (x − 3)² + 1, and what is the lowest value of y?', '<b>(3, 1); the lowest y is 1.</b> (x − 3)² is never negative and is 0 at x = 3.'],
    ['A garden is 2 m longer than it is wide and has an area of 48 m². How wide is it?', '<b>6 m.</b> w(w + 2) = 48, so w² + 2w − 48 = 0 = (w − 6)(w + 8), and a width can\'t be −8.']
  ],
  names: [['A rule with a squared term', 'A quadratic, y = ax² + bx + c.'], ['Its graph', 'A parabola.'], ['The turning point', 'The vertex.'], ['The mirror line', 'The axis of symmetry.'], ['Where y = 0', 'The roots or zeros.'], ['Adding the missing corner', 'Completing the square.'], ['The general solution', 'The quadratic formula.']],
  sources: [
    ['Galileo, Two New Sciences (1638): distance grows as the square of the time', 'https://en.wikipedia.org/wiki/Two_New_Sciences'],
    ['Museo Galileo: the inclined plane and the odd-number rule', 'https://catalogue.museogalileo.it/multimedia/InclinedPlaneBis.html'],
    ['MPRL: Old Babylonian problems on squares and rectangles (BM 13901)', 'https://mprl-series.mpg.de/textbooks/2/4/index.html'],
    ['Completing the square, from Babylon to al-Khwarizmi (Stony Brook)', 'https://math.stonybrook.edu/~tony/whatsnew/oct20/square.html'],
    ['Students carry linear reasoning into quadratics (University of Washington dissertation)', 'https://digital.lib.washington.edu/researchworks/items/d1fe62e2-00f5-4223-ac54-f4d16c8070af/full']
  ],
  outro: 'Next door: 208 Sums of powers adds higher powers, 211 Choosing a model picks between lines, arches and growth curves, 312 Slices of a cone finds the parabola in a sliced cone, and 801 Where, how fast, how fast that changes uses this arch for every thrown thing.'
};
buildPage(PAGE);
