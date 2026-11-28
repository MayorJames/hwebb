/* ---------- 308 Angles from ratios: scenes ---------- */
const S = {};
const tand = d => Math.tan(d * Math.PI / 180), sind = d => Math.sin(d * Math.PI / 180), cosd = d => Math.cos(d * Math.PI / 180);
/* a simple field tree: trunk from (x, gy) up to height h (px), round crown at the top */
function tree(x, gy, h, o = {}) {
  const c = o.col || 'var(--grn)', cr = Math.max(10, h * .2);
  return `<g><rect x="${f1(x - 4)}" y="${f1(gy - h + cr)}" width="8" height="${f1(h - cr)}" fill="var(--wood)" fill-opacity=".45" stroke="var(--ink)" stroke-width="1.2"/>`
    + `<ellipse cx="${f1(x)}" cy="${f1(gy - h + cr * .9)}" rx="${f1(cr * .9)}" ry="${f1(cr)}" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="1.6"/>` + dot(x, gy - h, 'var(--amt)', 4) + '</g>';
}
/* a plain tower (water tower / silo outline) of height h px */
function tower(x, gy, h, w, label, o = {}) {
  const c = o.col || 'var(--ink)';
  return `<rect x="${f1(x - w / 2)}" y="${f1(gy - h)}" width="${f1(w)}" height="${f1(h)}" fill="var(--quiet)" fill-opacity=".1" stroke="${c}" stroke-width="1.6"/>` + txt(x, gy + 18, label, {anchor: 'middle', size: o.size || 14, fill: c});
}

S.sight = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'hook') {
    const gy = H * .84, ox = W * (n ? .12 : .14), u = Math.min(W * .74 / 30, H * .66 / 22.5), k = clamp(p / .65), ang = 35 * ease(k);
    const tx = ox + 30 * u, eye = 1.5 * u, rise = 30 * tand(35);
    s += FD.ground(W, gy) + tree(tx, gy, (rise + 1.5) * u) + FD.theodolite(ox, gy, eye, ang);
    const [ex, ey] = FD.at(ox, gy - eye - 9, ang, 30 * u / cosd(Math.max(ang, .1)));
    s += seg(ox, gy - eye - 9, ex, ey, 'var(--rate)', 1.6, '6 4', .9) + FD.arc(ox, gy - eye - 9, 34, 0, ang, {label: Math.round(ang) + '°', size: sz});
    s += FD.bracket(ox, tx, gy + 22, '30 m (paced out)', {below: true, size: sz});
    const done = k > .98;
    s += `<rect x="${f1(tx + 10)}" y="${f1(gy - (rise + 1.5) * u)}" width="${n ? 16 : 22}" height="${f1((rise + 1.5) * u)}" fill="url(#fdhatch)" opacity="${done ? 1 : .5}"/>` + txt(tx + (n ? 32 : 40), gy - (rise + 1.5) * u / 2, '?', {size: n ? 22 : 28, fill: 'var(--amt)'});
    s += txt(W / 2, H * .1, done ? 'the telescope reads 35° to the top' : 'tilting the telescope up to the treetop…', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
    read = cell('Paced out', '30 m') + cell('Angle up', Math.round(ang) + '°', true) + cell('Height', '?') + cell('Climbing', 'not needed');
    label = `A surveyor 30 metres from a tall tree tilts a theodolite up to its top; the angle reads ${Math.round(ang)} degrees and the height is unknown.`;
  } else if (step === 'same') {
    const gy = H * .84, ox = W * (n ? .08 : .12), u = Math.min(W * .78 / 30, H * .68 / 21), k = clamp(p / .7);
    const runs = [10, 20, 30], cols = ['var(--rate)', 'var(--fam)', 'var(--amt)'];
    s += FD.ground(W, gy);
    runs.forEach((r, i) => {
      const t = clamp((k - i * .28) / .3); if (t <= 0) return;
      const rr = r * t, h = rr * tand(35);
      s += `<path d="M${f1(ox)} ${f1(gy)}L${f1(ox + rr * u)} ${f1(gy)}L${f1(ox + rr * u)} ${f1(gy - h * u)}Z" fill="${cols[i]}" fill-opacity=".1" stroke="${cols[i]}" stroke-width="2"/>`;
      if (t > .98) s += FD.square(ox + r * u, gy, 180, 10, {col: cols[i]}) + txt(ox + r * u + 6, gy - h * u / 2 + 5, `${fmt(r * tand(35), 1)} m`, {size: sz, fill: cols[i]}) + txt(ox + r * u - 4, gy + 18, `${r} m`, {anchor: 'end', size: sz, fill: cols[i]});
    });
    s += FD.arc(ox, gy, 40, 0, 35, {label: '35°', size: sz});
    const shown = runs.filter((r, i) => clamp((k - i * .28) / .3) > .98);
    s += txt(n ? 12 : W * .06, H * .1, shown.length ? shown.map(r => `${fmt(r * tand(35), 1)} ÷ ${r} = ${tand(35).toFixed(2)}`).join(n ? ' · ' : '    ') : '', {size: n ? 11 : 15, fill: 'var(--ink)'});
    read = cell('Corner', '35°') + cell('Runs', shown.length ? shown.join(', ') + ' m' : '…') + cell('Rise ÷ run', shown.length ? tand(35).toFixed(2) : '…', true) + cell('Same shape', 'see 307');
    label = 'Three right triangles with the same 35 degree corner and runs of 10, 20 and 30 metres; each has rise divided by run equal to 0.70.';
  } else if (step === 'table') {
    const k = clamp(p / .78), ang = Math.round(lerp(10, 80, ease(k))), gy = H * .86, ox = W * (n ? .08 : .1), run = Math.min(W * (n ? .26 : .22), H * .7 / tand(80));
    const h = run * tand(ang);
    s += `<path d="M${f1(ox)} ${f1(gy)}L${f1(ox + run)} ${f1(gy)}L${f1(ox + run)} ${f1(gy - h)}Z" fill="var(--amt)" fill-opacity=".12" stroke="var(--ink)" stroke-width="2"/>` + FD.square(ox + run, gy, 180, 9);
    s += FD.arc(ox, gy, 26, 0, ang, {label: ang + '°', size: sz}) + txt(ox + run / 2, gy + 18, '1 m', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + txt(ox + run + 6, gy - h / 2, `${tand(ang).toFixed(2)} m`, {size: sz, fill: 'var(--amt)'});
    const tx = W * (n ? .56 : .6), ty = H * .14, rh = Math.min(n ? 26 : 32, H * .74 / 9);
    s += txt(tx, ty, 'angle', {size: sz, fill: 'var(--quiet)'}) + txt(tx + (n ? 70 : 96), ty, 'rise per 1 m', {size: sz, fill: 'var(--quiet)'});
    for (let d = 10; d <= 80; d += 10) {
      const i = d / 10, on = ang >= d, y = ty + i * rh;
      s += txt(tx, y, d + '°', {size: n ? 14 : 17, fill: on ? 'var(--ink)' : 'var(--quiet)', op: on ? 1 : .35}) + txt(tx + (n ? 70 : 96), y, on ? tand(d).toFixed(2) : '·', {size: n ? 14 : 17, fill: d === 30 || d === 60 ? 'var(--amt)' : 'var(--ink)', op: on ? 1 : .35});
    }
    read = cell('Angle', ang + '°') + cell('Rise per 1 m', tand(ang).toFixed(2), true) + cell('At 45°', '1.00') + cell('Toward 90°', 'huge');
    label = `A right triangle with a 1 metre run and a ${ang} degree corner rises ${tand(ang).toFixed(2)} metres; a table lists the rise for every 10 degrees.`;
  }
  return {svg: s, read, label};
};

S.double = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'guess' || step === 'reveal') {
    const gy = H * .86, ox = W * (n ? .1 : .14), u = Math.min(W * .7 / 20, H * .72 / 34.7), rev = step === 'reveal', k = rev ? clamp(p / .7) : 0;
    const hA = 20 * tand(30), hB = 20 * tand(60), xA = ox + 20 * u - (n ? 14 : 22), xB = ox + 20 * u + (n ? 14 : 22), w = n ? 22 : 34;
    s += FD.ground(W, gy) + tower(xA, gy, hA * u, w, 'A', {size: sz}) + tower(xB, gy, hB * u, w, 'B', {size: sz});
    s += seg(ox, gy, xA - w / 2, gy - hA * u, 'var(--rate)', 1.6, '6 4') + seg(ox, gy, xB - w / 2, gy - hB * u, 'var(--fam)', 1.6, '6 4');
    s += FD.arc(ox, gy, 46, 0, 30, {label: '30°', size: sz, col: 'var(--rate)'}) + FD.arc(ox, gy, 30, 30, 60, {label: '60°', size: sz, col: 'var(--fam)', lr: 14});
    s += FD.bracket(ox, ox + 20 * u, gy + 22, '20 m', {below: true, size: sz}) + dot(ox, gy, 'var(--ink)', 4);
    if (!rev) {
      s += txt(xB + w / 2 + 8, gy - hB * u / 2, '?', {size: 24, fill: 'var(--amt)'}) + txt(xA - w / 2 - 8, gy - hA * u / 2, '?', {anchor: 'end', size: 20, fill: 'var(--amt)'});
      s += txt(n ? 10 : 30, H * .1, n ? 'twice the angle:' : 'twice the angle: how many times taller?', {size: n ? 12 : 16, fill: 'var(--ink)'}) + (n ? txt(10, H * .1 + 17, 'how many times taller?', {size: 12, fill: 'var(--ink)'}) : '');
      read = cell('From', '20 m away') + cell('Tower A', '30° up') + cell('Tower B', '60° up') + cell('B ÷ A', '?', true);
      label = 'From one spot 20 metres away, tower A\'s top is 30 degrees up and tower B\'s top is 60 degrees up; their heights are unknown.';
    } else {
      const a = k > .3, b = k > .6;
      if (a) s += txt(xA - w / 2 - 8, gy - hA * u / 2, `${fmt(hA, 1)} m`, {anchor: 'end', size: sz, fill: 'var(--rate)'});
      if (b) s += txt(xB + w / 2 + 8, gy - hB * u / 2, `${fmt(hB, 1)} m`, {size: sz, fill: 'var(--fam)'});
      const lines = [`20 × ${tand(30).toFixed(3)} = ${fmt(hA, 1)} m`, `20 × ${tand(60).toFixed(3)} = ${fmt(hB, 1)} m`, `${fmt(hB, 1)} ÷ ${fmt(hA, 1)} = ${fmt(hB / hA, 1)}`];
      lines.forEach((t, i) => { if (k > i * .3 + .05) s += txt(n ? 10 : 30, H * .08 + i * (n ? 19 : 26), t, {size: n ? 12 : 17, fill: i === 2 ? 'var(--amt)' : 'var(--ink)'}); });
      const gv = G['308-towers'];
      if (k > .95 && gv && gv !== '3') s += txt(n ? 10 : 30, H * .08 + 3.2 * (n ? 19 : 26), gv === '2' ? (n ? 'Not twice: the rise outgrows the angle.' : 'Not twice: the rise grows faster than the angle.') : 'Three times: tan 60° ÷ tan 30° = 3.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('Tower A', a ? fmt(hA, 1) + ' m' : '…') + cell('Tower B', b ? fmt(hB, 1) + ' m' : '…') + cell('Angle ×', '2') + cell('Height ×', k > .9 ? fmt(hB / hA, 1) : '…', true);
      label = `From 20 metres, 30 degrees up gives ${fmt(hA, 1)} metres and 60 degrees up gives ${fmt(hB, 1)} metres: doubling the angle makes the tower three times taller.`;
    }
  } else if (step === 'ladder') {
    const ang = lerp(40, 75, (1 - Math.cos(clamp((p - .05) / .8) * Math.PI)) / 2), L = 5, gy = H * .84, u = Math.min(W * (n ? .56 : .42) / 5, H * .7 / 5), wx = W * (n ? .66 : .5);
    const fx = wx - L * cosd(ang) * u, top = gy - L * sind(ang) * u;
    s += FD.ground(W, gy) + `<rect x="${f1(wx)}" y="${f1(gy - 5.4 * u)}" width="${n ? 14 : 22}" height="${f1(5.4 * u)}" fill="var(--wood)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4"/>`;
    s += seg(fx, gy, wx, top, 'var(--fam)', 4) + seg(wx - 3, gy, wx - 3, top, 'var(--amt)', 3) + seg(fx, gy + 6, wx, gy + 6, 'var(--rate)', 3) + FD.square(wx, gy, 180, 11);
    s += FD.arc(fx, gy, 30, 0, ang, {label: Math.round(ang) + '°', size: sz, col: 'var(--ink)'});
    s += txt((fx + wx) / 2 - 12, (gy + top) / 2 - 6, '5 m ladder', {anchor: 'end', size: sz, fill: 'var(--fam)'}) + txt(wx + (n ? 20 : 30), (gy + top) / 2, `up ${fmt(L * sind(ang), 2)} m`, {size: sz, fill: 'var(--amt)'}) + txt((fx + wx) / 2, gy + 24, `out ${fmt(L * cosd(ang), 2)} m`, {anchor: 'middle', size: sz, fill: 'var(--rate)'});
    const tx = n ? 10 : 30, ty = H * .1, rh = n ? 19 : 24;
    [[`up ÷ ladder = ${sind(ang).toFixed(2)}`, 'var(--amt)'], [`out ÷ ladder = ${cosd(ang).toFixed(2)}`, 'var(--rate)'], [`up ÷ out = ${tand(ang).toFixed(2)}`, 'var(--ink)']].forEach(([t, c], i) => { s += txt(tx, ty + i * rh, t, {size: n ? 13 : 16, fill: c}); });
    read = cell('Angle', Math.round(ang) + '°') + cell('Up ÷ ladder', sind(ang).toFixed(2), true) + cell('Out ÷ ladder', cosd(ang).toFixed(2)) + cell('Up ÷ out', tand(ang).toFixed(2));
    label = `A 5 metre ladder at ${Math.round(ang)} degrees reaches ${fmt(L * sind(ang), 2)} metres up with its foot ${fmt(L * cosd(ang), 2)} metres out; the three ratios are shown.`;
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), gy = H * .86, ox = W * (n ? .12 : .16), u = Math.min(W * .72 / 34.6, H * .66 / 20), ang = 30;
    const [kx, ky] = FD.at(ox, gy, ang, 40 * u);
    s += FD.ground(W, gy) + FD.surveyor(ox - 10, gy, n ? 46 : 60) + `<path d="M${f1(ox)} ${f1(gy - 30)}Q${f1((ox + kx) / 2)} ${f1((gy + ky) / 2 + 8)} ${f1(kx)} ${f1(ky)}" fill="none" stroke="var(--fam)" stroke-width="1.6"/>`;
    s += `<path d="M${f1(kx)} ${f1(ky - 16)}L${f1(kx + 12)} ${f1(ky)}L${f1(kx)} ${f1(ky + 18)}L${f1(kx - 12)} ${f1(ky)}Z" fill="var(--red)" fill-opacity=".5" stroke="var(--ink)" stroke-width="1.4"/>`;
    s += FD.arc(ox, gy, 36, 0, ang, {label: '30°', size: sz}) + txt((ox + kx) / 2 - 8, (gy + ky) / 2 - 14, '40 m of string', {anchor: 'end', size: sz, fill: 'var(--fam)'});
    if (k > .4) s += seg(kx, ky, kx, gy, 'var(--amt)', 2.2, '5 4') + txt(kx - 10, (ky + gy) / 2 + 20, k > .7 ? `40 × sin 30° = ${fmt(40 * sind(30), 1)} m` : '?', {anchor: 'end', size: sz, fill: 'var(--amt)'});
    s += txt(W / 2, H * .1, 'string 40 m, angle 30°: which ratio gives the height?', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
    read = cell('String (slant)', '40 m') + cell('Angle', '30°') + cell('Ratio', k > .5 ? 'up ÷ slant' : '…') + cell('Height', k > .7 ? fmt(40 * sind(30), 1) + ' m' : '…', true);
    label = 'A kite on 40 metres of string, flying at 30 degrees; the height is 40 times the sine of 30 degrees, 20 metres (ignoring sag in the string).';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = FD.HATCH, read = '', label = '';
  if (step === 'chords') {
    const k = clamp(p / .75), cx = W * (n ? .5 : .3), cy = H * (n ? .34 : .5), r = Math.min(W * (n ? .3 : .22), H * (n ? .24 : .34)), a = 50;
    const P = [cx + r * cosd(a), cy - r * sind(a)], Q = [cx + r * cosd(a), cy + r * sind(a)];
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="var(--ink)" stroke-width="1.4" opacity=".6"/>`;
    s += `<path d="M${f1(P[0])} ${f1(P[1])}A${f1(r)} ${f1(r)} 0 0 1 ${f1(Q[0])} ${f1(Q[1])}" fill="none" stroke="var(--wood)" stroke-width="5"/>` + seg(P[0], P[1], Q[0], Q[1], 'var(--fam)', 2.2);
    s += seg(cx, cy, P[0], P[1], 'var(--ink)', 1.2, '4 3') + seg(cx, cy, cx + r * cosd(a), cy, 'var(--ink)', 1.2, '4 3');
    if (k > .3) s += seg(P[0], P[1], P[0], cy, 'var(--amt)', 3.2) + txt(P[0] + 8, (P[1] + cy) / 2 + 4, 'half-chord', {size: sz, fill: 'var(--amt)'});
    s += txt((P[0] + Q[0]) / 2 + 10, cy + r * .55, 'chord: the bowstring', {size: sz, fill: 'var(--fam)'});
    const steps = [['Hipparchus, 2nd c. BCE', 'a table of chords'], ['Āryabhaṭa, 499 CE', 'jyā: "bowstring", half-chords'], ['Arabic', 'jība, written jb'], ['read as jaib', '"fold" or "pocket"'], ['Latin, 12th c.', 'sinus → sine']];
    const tx = n ? 12 : W * .58, ty = n ? H * .66 : H * .16, rh = n ? 19 : 44;
    steps.forEach(([a1, b1], i) => { if (k < i * .18 + .05) return; s += txt(tx, ty + i * rh, a1, {size: n ? 12 : 15, fill: 'var(--quiet)'}) + txt(tx + (n ? 150 : 0), ty + i * rh + (n ? 0 : 16), b1, {size: n ? 12 : 16, fill: i === 4 ? 'var(--amt)' : 'var(--ink)'}); });
    read = cell('First tables', 'chords') + cell('Indian astronomy', 'half-chords') + cell('Word', 'jyā → sinus', true) + cell('Meaning', 'bowstring');
    label = 'A circle with a chord drawn like a bowstring and its half-chord; the word sine comes from Sanskrit jya, bowstring, by way of Arabic and a Latin misreading.';
  } else if (step === 'break') {
    const ang = lerp(60, 89.5, ease(clamp(p / .8))), gy = H * .86, L = Math.min(W * (n ? .7 : .4), H * .72), ox = W * (n ? .14 : .3);
    const fx = ox + L * cosd(ang), top = gy - L * sind(ang);
    s += `<path d="M${f1(ox)} ${f1(gy)}L${f1(fx)} ${f1(gy)}L${f1(fx)} ${f1(top)}Z" fill="var(--amt)" fill-opacity=".1" stroke="var(--ink)" stroke-width="2"/>` + FD.arc(ox, gy, 28, 0, ang, {label: fmt(ang, 1) + '°', size: sz, lr: 22});
    const t = tand(ang), tx = W - (n ? 10 : 30), ty = H * .12, rh = n ? 22 : 28;
    s += txt(tx, ty, `up ÷ out = ${t > 99 ? Math.round(t) : t.toFixed(2)}`, {anchor: 'end', size: n ? 15 : 19, fill: t > 10 ? 'var(--no)' : 'var(--ink)'});
    s += txt(tx, ty + rh, `up ÷ slant = ${sind(ang).toFixed(3)}`, {anchor: 'end', size: n ? 14 : 17, fill: 'var(--amt)'}) + txt(tx, ty + 2 * rh, `out ÷ slant = ${cosd(ang).toFixed(3)}`, {anchor: 'end', size: n ? 14 : 17, fill: 'var(--rate)'});
    s += txt(tx, ty + 3.3 * rh, 'the slant is the longest side: these never pass 1', {anchor: 'end', size: n ? 10 : 13, fill: 'var(--quiet)'});
    s += txt(tx, ty + 4.3 * rh, 'at 90° there is no triangle: up ÷ out has no value', {anchor: 'end', size: n ? 10 : 13, fill: 'var(--quiet)'});
    read = cell('Angle', fmt(ang, 1) + '°') + cell('Up ÷ out', t > 99 ? String(Math.round(t)) : t.toFixed(2), true) + cell('Up ÷ slant', sind(ang).toFixed(3)) + cell('At 90°', 'undefined');
    label = `As the corner opens toward 90 degrees the run shrinks and up divided by out climbs to ${Math.round(t)}; up divided by the slant stays below 1.`;
  } else if (step === 'names') {
    const gy = H * .8, ox = W * (n ? .14 : .2), L = Math.min(W * (n ? .66 : .44), H * .9), ang = 35, fx = ox + L * cosd(ang), top = gy - L * sind(ang);
    s += `<path d="M${f1(ox)} ${f1(gy)}L${f1(fx)} ${f1(gy)}L${f1(fx)} ${f1(top)}Z" fill="var(--wood)" fill-opacity=".15" stroke="var(--ink)" stroke-width="2"/>` + FD.square(fx, gy, 180, 12) + FD.arc(ox, gy, 34, 0, ang, {label: 'θ', size: n ? 15 : 18});
    s += seg(fx + 4, gy, fx + 4, top, 'var(--amt)', 3) + seg(ox, gy + 5, fx, gy + 5, 'var(--rate)', 3) + seg(ox, gy, fx, top, 'var(--fam)', 3);
    s += txt(fx + 12, (gy + top) / 2, 'opposite', {size: sz, fill: 'var(--amt)'}) + txt((ox + fx) / 2, gy + 24, 'adjacent', {anchor: 'middle', size: sz, fill: 'var(--rate)'}) + txt((ox + fx) / 2 - 14, (gy + top) / 2 - 8, 'hypotenuse', {anchor: 'end', size: sz, fill: 'var(--fam)'});
    const tx = n ? 12 : W * .62, ty = n ? H * .12 : H * .2, rh = n ? 22 : 30;
    [['sin θ = opposite ÷ hypotenuse', 'var(--amt)'], ['cos θ = adjacent ÷ hypotenuse', 'var(--rate)'], ['tan θ = opposite ÷ adjacent', 'var(--ink)'], ['SOH · CAH · TOA', 'var(--quiet)']].forEach(([t, c], i) => { s += txt(tx, ty + i * rh, t, {size: n ? 13 : 16, fill: c}); });
    read = cell('Up ÷ slant', 'sine') + cell('Out ÷ slant', 'cosine') + cell('Up ÷ out', 'tangent', true) + cell('Angle up', 'elevation');
    label = 'A right triangle labelled with the angle theta, the opposite side, the adjacent side and the hypotenuse, with the sine, cosine and tangent ratios.';
  }
  return {svg: s, read, label};
};
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '308', title: 'Angles from ratios', real: 'Trigonometric ratios',
  intro: 'Every right triangle with the same corner angle has the same shape, so its sides keep the same ratios. Give each angle its ratios once and you can measure trees, towers and kites without climbing anything.',
  remember: ['307', 'A 2 m pole casts a 3 m shadow. At the same moment a tower\'s shadow is 30 m. How tall is the tower?', [['29 m', 0], ['20 m', 1], ['45 m', 0]], 'Same Sun, same shape: the tower is 2/3 of its shadow, 20 m. Same angle means same ratio, and that is today\'s whole idea.'],
  cards: [
    ['sight', 'hook', 1.6, 'The scene', 'How tall is the tree?', '<p>The farm wants to know if a tall tree could fall on the barn. Nobody wants to climb it.</p><p>The surveyor paces 30 m from the trunk, sets up the theodolite, and tilts its telescope until it points at the treetop. It reads 35°. That is enough to find the height.</p>'],
    ['sight', 'same', 1.3, 'Same angle, same shape', 'Every 35° triangle', '<p>Draw right triangles with a 35° corner: runs of 10, 20 and 30 m. They are the same shape at different sizes, like the plans in 307.</p><p>So rise ÷ run is the same for all of them: 0.70. For the tree, 30 × 0.70 = 21.0 m above the telescope. Add the 1.5 m tripod: about 22.5 m.</p>'],
    ['sight', 'table', 1.4, 'A number for every angle', 'Rise per metre', '<p>Every angle has its own rise ÷ run. Work it out once and write it in a table: 10° rises 0.18 m per metre, 45° rises exactly 1, 80° rises 5.67.</p><p>Surveyors carried tables like this for centuries. A calculator\'s tan key looks it up for you.</p>'],
    ['double', 'guess', 1, 'Your guess first', 'Twice the angle', '<p>From one spot 20 m away, tower A\'s top is 30° up and tower B\'s top is 60° up. B\'s angle is twice A\'s.</p><p>How many times taller is tower B?</p>', {id: 'towers', correct: '3', opts: [['2', 'Twice as tall'], ['3', 'Three times as tall'], ['1.5', '1.5 times as tall'], ['4', 'Four times as tall']], ok: 'Yes. 20 × 0.577 = 11.5 m and 20 × 1.732 = 34.6 m: three times.', no: 'Not quite. It\'s three times: 20 × 0.577 = 11.5 m, but 20 × 1.732 = 34.6 m.'}],
    ['double', 'reveal', 1.4, 'Not twice', 'The ratio isn\'t the angle', '<p>Look the ratios up: 30° rises 0.577 per metre, 60° rises 1.732. So A is 11.5 m and B is 34.6 m: three times as tall.</p><p>The rise grows faster and faster as the angle opens. Treating "tan" like a number you can multiply the angle by is the classic slip.</p>'],
    ['double', 'ladder', 1.4, 'Three ratios', 'Up, out, and the slant', '<p>A triangle has three sides, so it has three useful ratios. Lean a 5 m ladder at different angles: up ÷ ladder, out ÷ ladder, and up ÷ out.</p><p>Each one depends only on the angle. At 60°, the ladder reaches 5 × 0.87 = 4.33 m up, with its foot 2.5 m out.</p>'],
    ['double', 'try', 1.3, 'Try it', 'How high is the kite?', '<p>Before you scroll: a kite flies on 40 m of string at 30° up. You know the slant and want the height. Which ratio uses those two?</p><p>Up ÷ slant. At 30° it is exactly 0.5, so the kite is about 20 m up (less, really, because the string sags).</p>', null, 'try'],
    ['hist', 'chords', 1.3, 'A little history', 'From bowstring to sine', '<p>Hipparchus made the first known table for this, in the 2nd century BCE, using chords of a circle. Indian astronomers switched to half-chords; Āryabhaṭa called one a <i>jyā</i>, a bowstring.</p><p>Arabic writers spelled it <i>jb</i>, which a Latin translator read as <i>jaib</i>, "fold," and wrote <i>sinus</i>. That is our "sine."</p>'],
    ['hist', 'break', 1.3, 'Where the ratios stop', 'No triangle at 90°', '<p>Open the corner toward 90° and the run shrinks to nothing. Up ÷ out climbs past 10, past 100, and at 90° it has no value at all.</p><p>Up ÷ slant never passes 1, because the slant is always the longest side. And these ratios belong to right triangles: other triangles need other rules.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Sine, cosine, tangent', '<p>The angle up from flat is the <b>angle of elevation</b>. The slant is the <b>hypotenuse</b>, the side across from the angle is <b>opposite</b>, the one beside it is <b>adjacent</b>. Opposite ÷ hypotenuse is the <b>sine</b>, adjacent ÷ hypotenuse the <b>cosine</b>, opposite ÷ adjacent the <b>tangent</b>. Students remember them as <b>SOH CAH TOA</b>.</p>']
  ],
  sheets: [['sight', '308A'], ['double', '308B'], ['hist', '308C']],
  prac: [
    ['From 25 m away, the top of a flagpole is 40° up. How tall is the pole above your eye?', ['You know the run (25 m) and want the rise: that is the tangent.', 'tan 40° ≈ 0.839.', '25 × 0.839 ≈ <b>21.0 m</b>.']],
    ['A 6 m ladder makes 70° with the ground. How high up the wall does it reach?', '<b>About 5.64 m.</b> You know the slant and want the rise: sin 70° ≈ 0.940, and 6 × 0.940 ≈ 5.64.'],
    ['A ramp rises 1 m over 12 m along the ground (the limit from 205). What angle does it make?', '<b>About 4.8°.</b> tan θ = 1 ÷ 12 ≈ 0.083; the angle with that tangent is about 4.76°.']
  ],
  names: [['The angle up from flat', 'The angle of elevation.'], ['The slant side', 'The hypotenuse.'], ['The side across from the angle', 'Opposite.'], ['The side beside the angle', 'Adjacent.'], ['Opposite ÷ hypotenuse', 'Sine (sin).'], ['Adjacent ÷ hypotenuse', 'Cosine (cos).'], ['Opposite ÷ adjacent', 'Tangent (tan).'], ['A way to remember them', 'SOH CAH TOA.']],
  sources: [
    ['MacTutor: Hipparchus and his table of chords', 'https://mathshistory.st-andrews.ac.uk/Biographies/Hipparchus/'],
    ['Britannica: trigonometry in India and the Islamic world (jya, half-chords)', 'https://www.britannica.com/science/trigonometry/India-and-the-Islamic-world'],
    ['Jyā, koti-jyā and utkrama-jyā: from jiba to jaib to sinus (the translator is disputed)', 'https://en.wikipedia.org/wiki/Jy%C4%81,_koti-jy%C4%81_and_utkrama-jy%C4%81'],
    ['Paul\'s Online Notes: common trig errors such as cos(3x) = 3 cos(x)', 'https://tutorial.math.lamar.edu/Extras/CommonErrors/TrigErrors.aspx'],
    ['De Bock, Verschaffel & Janssens (1998): the illusion of linearity', 'https://dx.doi.org/10.1023/A:1003151011999'],
    ['Moore (2014): building the sine function from quantities, the case of Zac', 'https://www.nctm.org/Publications/journal-for-research-in-mathematics-education/2014/Vol45/Issue1/Quantitative-Reasoning-and-the-Sine-Function_-The-Case-of-Zac/']
  ],
  outro: 'Next door: 309 Going round and round turns these ratios into waves, 805 Turning things uses them to find the turning part of a push, and 310 Arrows with size and direction splits arrows into up and across with them.'
};
buildPage(PAGE);
