/* ---------- 806 Back and forth: scenes ---------- */
const S = {};
const g = 9.81, TAU = 2 * Math.PI;
const period = L => TAU * Math.sqrt(L / g);
/* the exact period of a pendulum swinging to angle a0 (radians), relative to the small-swing period: 1 / AGM(1, cos(a0/2)) */
const agm = (a, b) => { for (let i = 0; i < 30; i++) { const m = (a + b) / 2; b = Math.sqrt(a * b); a = m; } return a; };
const bigSwing = a0 => 1 / agm(1, Math.cos(a0 / 2));
/* a coil spring from (x, y0) down to (x, y1) */
function spring(x, y0, y1, w = 12, coils = 9) { const h = (y1 - y0 - 12) / coils; let yy = y0 + 6, d = `M${f1(x)} ${f1(y0)}L${f1(x)} ${f1(yy)}`; for (let i = 0; i < coils; i++) { yy += h; d += `L${f1(x + (i % 2 ? -w : w))} ${f1(yy - h / 2)}L${f1(x)} ${f1(yy)}`; } return `<path d="${d}L${f1(x)} ${f1(y1)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`; }
const weight = (x, y, s, label) => `<rect x="${f1(x - s / 2)}" y="${f1(y)}" width="${f1(s)}" height="${f1(s * .8)}" rx="3" fill="var(--quiet)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.4"/>` + (label ? txt(x, y + s * .5, label, {anchor: 'middle', size: Math.min(13, s * .4), fill: 'var(--ink)'}) : '');
function pendulum(px, py, L, ang, r, c = 'var(--amt)') { const x = px + L * Math.sin(ang), y = py + L * Math.cos(ang); return seg(px, py, x, y, 'var(--ink)', 1.4) + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" fill-opacity=".45" stroke="var(--ink)" stroke-width="1.4"/>`; }

S.bob = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .85), t = k * 4, sx = W * (n ? .2 : .16), top = H * .1, rest = H * .5, A = H * .14, y = rest + A * Math.cos(TAU * t / 1.6);
    s += seg(sx - 40, top, sx + 40, top, 'var(--ink)', 4) + spring(sx, top, y) + weight(sx, y, n ? 30 : 40, '2 kg');
    /* a paper strip slides left under a pen fixed to the weight: the trace is a wave */
    const px = W * (n ? .34 : .3), pw = W * (n ? .6 : .64);
    s += `<rect x="${f1(px)}" y="${f1(rest - A - 30)}" width="${f1(pw)}" height="${f1(2 * A + 60)}" fill="var(--sheet)" fill-opacity=".5" stroke="var(--line)"/>` + seg(sx + 22, y + 12, px, y + 12, 'var(--amt)', 1, '3 3', .6);
    let d = ''; const span = 4; for (let i = 0; i <= 200; i++) { const tt = t - span * i / 200; if (tt < 0) break; d += (i ? 'L' : 'M') + f1(px + pw * i / 200) + ' ' + f1(rest + 12 + A * Math.cos(TAU * tt / 1.6)); }
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.2"/>` + seg(px, rest + 12, px + pw, rest + 12, 'var(--rate)', 1, '5 4', .6);
    s += txt(px, rest - A - 40, 'a pen on the weight draws on a moving strip', {size: n ? 11 : 14, fill: 'var(--quiet)'});
    read = cell('Mass', '2 kg') + cell('One bounce', '1.6 s') + cell('Time', fmt(t, 1) + ' s') + cell('Trace', 'a smooth wave', true);
    label = 'A 2 kilogram weight bouncing on a spring under the hoist; a pen on it draws a smooth repeating wave on a moving strip of paper.';
  } else if (step === 'hooke') {
    const k = clamp(p / .8), kg = Math.min(3, Math.floor(k * 3.99)), top = H * .12, x0 = W * (n ? .2 : .14), gap = n ? W * .22 : W * .12, unit = n ? 22 : 30;
    for (let m = 0; m <= 3; m++) { const x = x0 + m * gap, y1 = top + 70 + m * unit; s += seg(x - 18, top, x + 18, top, 'var(--ink)', 3) + spring(x, top, y1, 9, 7) + (m ? weight(x, y1, n ? 24 : 30, m + ' kg') : '') + (m <= kg ? txt(x, H * .86, `${m * 2} cm`, {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--amt)'}) : ''); }
    s += seg(x0 - 30, top + 70, x0 + 3 * gap + 30, top + 70, 'var(--rate)', 1, '4 4', .7) + txt(x0 + 3 * gap + 34, top + 74, 'unstretched', {size: n ? 10 : 12, fill: 'var(--rate)'});
    if (!n) s += txt(W * .72, H * .24, 'twice the weight,', {size: 15, fill: 'var(--ink)'}) + txt(W * .72, H * .24 + 24, 'twice the stretch', {size: 15, fill: 'var(--amt)'}) + txt(W * .72, H * .24 + 56, 'the spring pulls back', {size: 15, fill: 'var(--ink)'}) + txt(W * .72, H * .24 + 80, 'harder the further it goes', {size: 15, fill: 'var(--rate)'});
    read = cell('1 kg', '2 cm') + cell('2 kg', '4 cm') + cell('3 kg', '6 cm') + cell('Pull back', '∝ stretch', true);
    label = 'One, two and three kilograms stretch the same spring 2, 4 and 6 centimetres: stretch grows in step with force.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .8) : 0, py = H * .1, L = H * .58, a0 = .35, t = k * 6, ang = rev ? a0 * Math.cos(TAU * t / period(1)) : a0;
    const x1 = W * (n ? .3 : .24), x2 = W * (n ? .7 : .5);
    s += seg(x1 - 40, py, x2 + 40, py, 'var(--ink)', 4) + pendulum(x1, py, L, ang, n ? 10 : 13) + pendulum(x2, py, L, ang, n ? 15 : 19, 'var(--fam)');
    s += txt(x1, py + L + 40, '1 kg bob', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--amt)'}) + txt(x2, py + L + 40, '2 kg bob', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--fam)'});
    if (!rev) {
      s += txt(W / 2, H * .96, 'same 1 m string: which swings back first?', {anchor: 'middle', size: n ? 11 : 15, fill: 'var(--ink)'});
      read = cell('String', '1 m') + cell('Bob A', '1 kg') + cell('Bob B', '2 kg') + cell('Swing time', '?', true);
      label = 'Two pendulums on 1 metre strings, one with a 1 kilogram bob and one with 2 kilograms; which completes a swing first is the question.';
    } else {
      if (!n) [['they stay in step', 'var(--ink)'], [`one swing there and back: ${fmt(period(1), 2)} s`, 'var(--amt)'], ['the weight cancels: a heavier bob', 'var(--quiet)'], ['is pulled harder but is harder to move', 'var(--quiet)']].forEach(([tx, c], i) => s += txt(W * .66, H * .22 + i * 26, tx, {size: 14, fill: c}));
      const gv = G['806-heavy'];
      if (k > .9 && gv && gv !== 'same') s += txt(W / 2, H * .96, gv === 'faster' ? 'Not faster: the mass cancels out.' : 'Not slower: only the length matters.', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('1 kg', fmt(period(1), 2) + ' s') + cell('2 kg', fmt(period(1), 2) + ' s', true) + cell('Depends on', 'length') + cell('Not on', 'mass');
      label = `Both pendulums swing in step, each taking ${fmt(period(1), 2)} seconds there and back: the mass makes no difference, only the length.`;
    }
  }
  return {svg: s, read, label};
};

S.wave = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'length') {
    const k = clamp(p / .85), t = k * 8, py = H * .1, Ls = [.25, 1], scale = H * .66, xs = [W * (n ? .3 : .22), W * (n ? .66 : .44)];
    s += seg(xs[0] - 40, py, xs[1] + 40, py, 'var(--ink)', 4);
    Ls.forEach((L, i) => { const ang = .3 * Math.cos(TAU * t / period(L)); s += pendulum(xs[i], py, L * scale, ang, n ? 11 : 14, i ? 'var(--fam)' : 'var(--amt)') + txt(xs[i], py + L * scale + 40, `${L * 100} cm: ${fmt(period(L), 2)} s`, {anchor: 'middle', size: n ? 11 : 14, fill: i ? 'var(--fam)' : 'var(--amt)'}); });
    if (!n) [['4 × the length', 'var(--ink)'], ['2 × the swing time', 'var(--amt)'], ['T = 2π √(L ÷ g)', 'var(--rate)']].forEach(([tx, c], i) => s += txt(W * .66, H * .26 + i * 28, tx, {size: 15, fill: c}));
    read = cell('25 cm', fmt(period(.25), 2) + ' s') + cell('1 m', fmt(period(1), 2) + ' s') + cell('Length × 4', 'time × 2', true) + cell('Rule', 'T = 2π√(L/g)');
    label = `A 25 centimetre pendulum swings there and back in ${fmt(period(.25), 2)} seconds and a 1 metre one in ${fmt(period(1), 2)}: four times the length, twice the time.`;
  } else if (step === 'circle') {
    const k = clamp(p / .85), th = k * TAU * 1.5, cx = W * (n ? .26 : .18), cy = H * .46, r = Math.min(W * (n ? .18 : .1), H * .2);
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>` + seg(cx, cy, cx + r * Math.cos(th), cy - r * Math.sin(th), 'var(--quiet)', 1.2) + dot(cx + r * Math.cos(th), cy - r * Math.sin(th), 'var(--rate)', 6);
    s += seg(cx + r * Math.cos(th), cy - r * Math.sin(th), cx + r * 1.6, cy - r * Math.sin(th), 'var(--rate)', 1, '3 3', .6);
    const sx = cx + r * 1.7; s += seg(sx - 20, cy - r * 1.5, sx + 20, cy - r * 1.5, 'var(--ink)', 3) + spring(sx, cy - r * 1.5, cy - r * Math.sin(th) - 10, 8, 7) + weight(sx, cy - r * Math.sin(th) - 10, 22, '');
    const gx = sx + 40, gw = W - gx - 16; let d = ''; for (let i = 0; i <= 120; i++) { const a = th - i * .05; if (a < 0) break; d += (i ? 'L' : 'M') + f1(gx + i * gw / 120) + ' ' + f1(cy - r * Math.sin(a)); }
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2"/>`;
    s += txt(n ? 12 : cx - r, H * .9, 'the weight moves exactly like the shadow of a point going round', {size: n ? 11 : 14, fill: 'var(--ink)'});
    read = cell('Point on circle', 'steady turn') + cell('Its height', 'sin θ') + cell('The weight', 'same motion', true) + cell('Pull back', '∝ distance');
    label = 'A point going steadily round a circle beside a bouncing weight: the weight\'s height matches the point\'s height exactly, tracing a sine wave.';
  } else if (step === 'energy') {
    const k = clamp(p / .85), t = k * 3.25, ang = .5 * Math.cos(TAU * t / 2), py = H * .1, L = H * .5, px = W * (n ? .32 : .3);
    const hgt = 1 - Math.cos(ang), hMax = 1 - Math.cos(.5), pe = hgt / hMax, ke = 1 - pe;
    s += seg(px - 40, py, px + 40, py, 'var(--ink)', 4) + pendulum(px, py, L, ang, n ? 12 : 15) + `<path d="M${f1(px - L * Math.sin(.5))} ${f1(py + L * Math.cos(.5))}A${f1(L)} ${f1(L)} 0 0 0 ${f1(px + L * Math.sin(.5))} ${f1(py + L * Math.cos(.5))}" fill="none" stroke="var(--quiet)" stroke-dasharray="3 4"/>`;
    const bx = W * (n ? .62 : .58), by = H * .82, bh = H * .5, bw = n ? 36 : 50;
    s += `<rect x="${f1(bx)}" y="${f1(by - bh * ke)}" width="${bw}" height="${f1(bh * ke)}" fill="var(--rate)" fill-opacity=".55"/><rect x="${f1(bx + bw + 20)}" y="${f1(by - bh * pe)}" width="${bw}" height="${f1(bh * pe)}" fill="var(--amt)" fill-opacity=".55"/>`;
    s += seg(bx - 10, by, bx + 2 * bw + 30, by, 'var(--ink)', 1.2) + txt(bx + bw / 2, by + 16, 'motion', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--rate)'}) + txt(bx + bw * 1.5 + 20, by + 16, 'height', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--amt)'});
    read = cell('Motion energy', Math.round(ke * 100) + '%') + cell('Height energy', Math.round(pe * 100) + '%') + cell('Total', '100%', true) + cell('Fastest', 'at the bottom');
    label = `As the pendulum swings, energy passes back and forth between motion and height: now ${Math.round(ke * 100)} percent motion and ${Math.round(pe * 100)} percent height, always the same total.`;
  } else if (step === 'resonance') {
    const k = clamp(p / .8), gx = W * (n ? .14 : .1), gy = H * .84, gw = W * (n ? .8 : .56), gh = H * .62;
    const amp = f => 1 / Math.sqrt((1 - f * f) ** 2 + (0.12 * f) ** 2), X = f => gx + f / 2 * gw, Y = a => gy - Math.min(a, 9) / 9 * gh;
    s += seg(gx, gy, gx + gw, gy, 'var(--ink)', 1.3) + seg(gx, gy, gx, gy - gh, 'var(--ink)', 1.3);
    let d = ''; for (let i = 0; i <= 200 * k; i++) { const f = i / 100; d += (i ? 'L' : 'M') + f1(X(f)) + ' ' + f1(Y(amp(f))); }
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>` + seg(X(1), gy, X(1), gy - gh, 'var(--rate)', 1.2, '5 4');
    s += txt(X(1), gy + 16, 'its own rhythm', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--rate)'}) + txt(gx + gw, gy + 16, 'pushes per second →', {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt(gx + 6, gy - gh - 6, 'size of swing', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    if (!n) [['push a swing in time with it', 'var(--ink)'], ['and small pushes build big swings', 'var(--amt)'], ['push off-beat and little happens', 'var(--quiet)']].forEach(([tx, c], i) => s += txt(W * .7, H * .22 + i * 26, tx, {size: 14, fill: c}));
    read = cell('Pushing slowly', 'small swing') + cell('In time', 'huge swing', true) + cell('Too fast', 'small again') + cell('Name', 'resonance');
    label = 'How big the swing grows for pushes of different rhythms: small for slow or fast pushes, and a tall peak when the pushes match the swing\'s own rhythm.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), L = g * (2 / TAU) ** 2, px = W * (n ? .5 : .2), py = n ? H * .4 : H * .1, len = n ? H * .46 : H * .66;
    s += `<rect x="${f1(px - 40)}" y="${f1(py - 10)}" width="80" height="${f1(len + 50)}" rx="6" fill="var(--wood)" fill-opacity=".12" stroke="var(--ink)" stroke-width="1.4"/>` + pendulum(px, py, len, .2 * Math.cos(p * 12), n ? 12 : 15);
    const tx = n ? W * .5 : W * .5, ty = H * .24, rh = n ? 20 : 28;
    [['a clock needs a swing there and back of 2 s', 'var(--quiet)', 0], ['T = 2π√(L ÷ g), so L = g × (T ÷ 2π)²', 'var(--rate)', .35], [`L = 9.81 × (2 ÷ 2π)² ≈ ${fmt(L, 3)} m`, 'var(--amt)', .65], ['about a metre: a grandfather clock', 'var(--ink)', .85]].forEach(([t, c, at], i) => { if (k >= at) s += txt(n ? 12 : tx, (n ? H * .08 : ty) + i * rh, t, {size: n ? 11 : 15, fill: c}); });
    read = cell('Full swing', '2 s') + cell('g', '9.81 m/s²') + cell('Length', k > .65 ? fmt(L, 3) + ' m' : '…', true) + cell('Found in', 'tall clocks');
    label = `A clock pendulum that swings there and back in 2 seconds must be about ${fmt(L, 3)} metres long, the length in a grandfather clock.`;
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .14;
    const rows = [['1600s', 'Galileo notices that a pendulum\'s swing time hardly depends on how wide it swings (the story of a swaying cathedral lamp comes from his biographer)', 'var(--ink)'], ['1657', 'Christiaan Huygens patents the pendulum clock; clocks go from losing many minutes a day to under a minute', 'var(--amt)'], ['1676–78', 'Robert Hooke prints an anagram, ceiiinosssttuv, then solves it: ut tensio, sic vis, "as the stretch, so the force"', 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .25) return; const parts = wrapO(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 90), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 12 : 18); });
    read = cell('Swing time', 'Galileo') + cell('Clock', 'Huygens 1657', true) + cell('Spring law', 'Hooke') + cell('Hidden in', 'an anagram');
    label = 'A timeline: Galileo\'s pendulum observations, Huygens\'s pendulum clock patent of 1657, and Hooke\'s anagram for the spring law in 1676 to 1678.';
  } else if (step === 'break') {
    const k = clamp(p / .75), gx = W * (n ? .14 : .1), gy = H * .84, gw = W * (n ? .8 : .56), gh = H * .6, X = d => gx + d / 90 * gw, Y = r => gy - (r - 1) / .2 * gh;
    s += seg(gx, gy, gx + gw, gy, 'var(--ink)', 1.3) + seg(gx, gy, gx, gy - gh, 'var(--ink)', 1.3);
    let d = ''; for (let i = 0; i <= 90 * k; i++) d += (i ? 'L' : 'M') + f1(X(i)) + ' ' + f1(Y(bigSwing(i * Math.PI / 180)));
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.4"/>`;
    [10, 60, 90].forEach(a => { if (k * 90 >= a) { const r = bigSwing(a * Math.PI / 180); s += dot(X(a), Y(r), 'var(--rate)', 5) + txt(X(a) - 6, Y(r) - 10, `${a}°: +${fmt((r - 1) * 100, 1)}%`, {anchor: 'end', size: n ? 10 : 13, fill: 'var(--rate)'}); } });
    s += txt(gx + gw, gy + 16, 'swing angle →', {anchor: 'end', size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt(gx + 6, gy - gh - 6, 'extra swing time', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('10° swing', '+' + fmt((bigSwing(Math.PI / 18) - 1) * 100, 1) + '%') + cell('60° swing', '+' + fmt((bigSwing(Math.PI / 3) - 1) * 100, 1) + '%', true) + cell('90° swing', '+' + fmt((bigSwing(Math.PI / 2) - 1) * 100, 1) + '%') + cell('Rule holds for', 'small swings');
    label = `Wide swings take longer than the simple rule says: ${fmt((bigSwing(Math.PI / 3) - 1) * 100, 1)} percent longer at 60 degrees and ${fmt((bigSwing(Math.PI / 2) - 1) * 100, 1)} percent at 90.`;
  } else if (step === 'names') {
    const gx = W * (n ? .1 : .08), gy = H * .5, gw = W * (n ? .82 : .5), A = H * .2;
    let d = ''; for (let i = 0; i <= 200; i++) d += (i ? 'L' : 'M') + f1(gx + i * gw / 200) + ' ' + f1(gy - A * Math.sin(TAU * i / 100));
    s += seg(gx, gy, gx + gw, gy, 'var(--ink)', 1) + `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.2"/>` + MS.bracket(gx + gw * .125, gx + gw * .625, gy - A - 22, 'period', {}) + seg(gx + gw * .125, gy, gx + gw * .125, gy - A, 'var(--rate)', 1.4, '3 3') + txt(gx + gw * .125 + 6, gy - A / 2, 'amplitude', {size: n ? 10 : 12, fill: 'var(--rate)'});
    const tx = n ? 12 : W * .62, ty = n ? H * .76 : H * .24, rh = n ? 18 : 28;
    [['F = −kx: Hooke\'s law', 'var(--ink)'], ['frequency = 1 ÷ period (Hz)', 'var(--rate)'], ['T = 2π√(L ÷ g)', 'var(--amt)'], ['resonance, damping', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}));
    read = cell('One full swing', 'period') + cell('Swings per second', 'frequency (Hz)') + cell('Biggest distance', 'amplitude') + cell('The motion', 'simple harmonic', true);
    label = 'A sine wave marked with its period and amplitude, beside Hooke\'s law, frequency, the pendulum formula, resonance and damping.';
  }
  return {svg: s, read, label};
};
function wrapO(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '806', title: 'Back and forth', real: 'Oscillations and springs',
  intro: 'Pull something away from where it likes to rest, and a pull back toward rest can send it swinging past, again and again. Springs, pendulums, guitar strings and car suspensions all do this, and they all trace the same wave from 309.',
  remember: ['309', 'Plot a Ferris wheel seat\'s height against time. What shape do you get?', [['A straight line', 0], ['A smooth wave', 1], ['A zigzag', 0]], 'A smooth repeating wave: the sine wave. Today it comes from springs and swings.'],
  cards: [
    ['bob', 'hook', 1.6, 'The scene', 'A weight on a spring', '<p>Under the hoist, a 2 kg weight hangs from a spring. Pull it down and let go: it bounces up and down, taking the same time for every bounce.</p><p>Fix a pen to it and slide a strip of paper past. The pen draws a smooth, repeating wave.</p>'],
    ['bob', 'hooke', 1.3, 'The pull back', 'Twice the weight, twice the stretch', '<p>Hang 1 kg on the spring and it stretches 2 cm. Hang 2 kg: 4 cm. Hang 3 kg: 6 cm.</p><p>So the spring pulls back in proportion to how far it is stretched. That steady pull toward rest is what makes the bouncing even.</p>'],
    ['bob', 'guess', 1, 'Your guess first', 'A heavier bob', '<p>Two pendulums hang on 1 m strings. One bob is 1 kg, the other 2 kg. Pull both aside the same amount and let go.</p><p>How does the heavier one\'s swing time compare?</p>', {id: 'heavy', correct: 'same', opts: [['faster', 'It swings faster'], ['same', 'Exactly the same'], ['slower', 'It swings slower']], ok: 'Yes. They stay in step: the mass cancels out.', no: 'Not quite. They take exactly the same time: the mass cancels out.'}],
    ['bob', 'reveal', 1.4, 'Mass cancels', 'Only the length matters', '<p>Let them go and they stay in step, each taking 2.01 s to swing there and back. The heavier bob is pulled down harder, but it is also harder to get moving, and the two effects cancel.</p><p>Teaching guides list "heavier swings faster" as one of the most common beliefs about pendulums.</p>'],
    ['wave', 'length', 1.3, 'What does matter', 'Four times as long, twice as slow', '<p>Shorten the string and the swing quickens. A 25 cm pendulum swings there and back in 1.00 s; a 1 m pendulum takes 2.01 s.</p><p>Four times the length gives twice the time: T = 2π√(L ÷ g). Square roots again, as in 107.</p>'],
    ['wave', 'circle', 1.3, 'Why a sine wave', 'The shadow of a turning wheel', '<p>Watch a point going steadily round a circle, and look only at its height. It rises fast, slows, turns, falls: exactly like the bouncing weight.</p><p>That is why springs draw the sine wave from 309. Any pull back that grows with the distance from rest gives this same motion.</p>'],
    ['wave', 'energy', 1.3, 'Energy swaps', 'Fast in the middle, still at the ends', '<p>At the ends of its swing the pendulum stops for an instant: all its energy is in height. At the bottom it is fastest: all in motion.</p><p>The energy pours back and forth between the two (803), with the total staying the same until friction steals some.</p>'],
    ['wave', 'resonance', 1.3, 'Pushing in time', 'Resonance', '<p>Push a playground swing at random and not much happens. Push in time with its own rhythm and small pushes build big swings.</p><p>That is resonance. Engineers chase it in instruments and fight it in bridges and buildings; shock absorbers add damping to calm it down.</p>'],
    ['wave', 'try', 1.3, 'Try it', 'A clock pendulum', '<p>Before you scroll: a clock needs a pendulum that swings there and back in exactly 2 s. How long must it be?</p><p>Turn the rule round: L = g × (T ÷ 2π)² = 9.81 × (1 ÷ π)² ≈ 0.994 m. About a metre, the length in a grandfather clock.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'Clocks and springs', '<p>Galileo noticed that a pendulum keeps nearly the same time whether it swings wide or narrow. Christiaan Huygens patented the pendulum clock in 1657, and clocks went from losing many minutes a day to under one.</p><p>Robert Hooke hid his spring law in an anagram, ceiiinosssttuv, and later revealed it: <i>ut tensio, sic vis</i>, "as the stretch, so the force."</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Wide swings run slow', '<p>"Swing time doesn\'t depend on the swing\'s width" is only true for small swings. At 60° a pendulum takes 7.3% longer than the rule says; at 90°, 18% longer.</p><p>Springs have a limit too: stretch one too far and it bends for good, and Hooke\'s law stops.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Oscillations', '<p>Moving back and forth over and over is <b>oscillation</b>. One full cycle takes the <b>period</b>; cycles per second is the <b>frequency</b>, in <b>hertz</b>; the biggest distance from rest is the <b>amplitude</b>. A pull back proportional to distance, F = −kx (<b>Hooke\'s law</b>), gives <b>simple harmonic motion</b>. Pushing at the <b>natural frequency</b> gives <b>resonance</b>; friction that shrinks the swings is <b>damping</b>.</p>']
  ],
  sheets: [['bob', '806A'], ['wave', '806B'], ['hist', '806C']],
  prac: [
    ['A spring stretches 3 cm under a 6 N pull. How far does it stretch under 10 N?', ['Stretch is proportional to force: 6 N gives 3 cm, so each newton gives 0.5 cm.', '10 N × 0.5 cm per newton.', '<b>5 cm</b> (the spring constant is 200 N/m).']],
    ['A pendulum takes 2 s for each full swing. What is its frequency?', '<b>0.5 Hz.</b> Frequency = 1 ÷ period = 1 ÷ 2.'],
    ['A 0.5 m pendulum is replaced by one four times as long. What happens to the swing time?', '<b>It doubles:</b> from about 1.42 s to about 2.84 s.']
  ],
  names: [['Moving back and forth', 'Oscillation.'], ['One full cycle', 'The period (T).'], ['Cycles per second', 'The frequency, in hertz (Hz).'], ['Biggest distance from rest', 'The amplitude.'], ['Pull back ∝ distance', 'Hooke\'s law, F = −kx.'], ['The resulting motion', 'Simple harmonic motion.'], ['Pushing in time', 'Resonance (at the natural frequency).'], ['Swings dying away', 'Damping.']],
  sources: [
    ['APS News: June 1657, Huygens patents the first pendulum clock', 'https://www.aps.org/apsnews/2017/06/huygens-patents-first-pendulum-clock'],
    ['Pendulum clock: accuracy before and after Huygens', 'https://en.wikipedia.org/wiki/Pendulum_clock'],
    ['Hooke\'s law: the 1676 anagram and its 1678 solution', 'https://en.wikipedia.org/wiki/Hooke%27s_law'],
    ['APS PhysicsQuest, Swinging Science: what does and doesn\'t change a pendulum\'s swing', 'https://aps.org/learning-resources/swinging-science'],
    ['Pendulum (mechanics): large-amplitude period', 'https://en.wikipedia.org/wiki/Pendulum_(mechanics)']
  ],
  outro: 'Next door: 807 Ripples that travel sends this back-and-forth through water and air, 507 Rules about rates writes it as a rate rule, and 815 Steering by feedback tames swings with control.'
};
buildPage(PAGE);
