/* ---------- 811 Loops that carry current: scenes ---------- */
const S = {};
/* circuit parts, drawn on a rectangular loop */
const wire = (pts, c = 'var(--ink)', w = 2.4) => `<path d="M${pts.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
function battery(x, y, vert, label) {
  /* two long-short plates, centred at (x, y) on a horizontal (vert=false) or vertical wire */
  let g = vert ? `<rect x="${f1(x - 16)}" y="${f1(y - 10)}" width="32" height="20" fill="var(--bg)"/>` : `<rect x="${f1(x - 10)}" y="${f1(y - 16)}" width="20" height="32" fill="var(--bg)"/>`;
  g += vert ? seg(x - 14, y - 5, x + 14, y - 5, 'var(--ink)', 2.4) + seg(x - 7, y + 5, x + 7, y + 5, 'var(--ink)', 4) : seg(x - 5, y - 14, x - 5, y + 14, 'var(--ink)', 2.4) + seg(x + 5, y - 7, x + 5, y + 7, 'var(--ink)', 4);
  return g + (label ? txt(x + (vert ? 22 : 0), y + (vert ? 5 : -22), label, {anchor: vert ? 'start' : 'middle', size: 13, fill: 'var(--amt)'}) : '');
}
function bulb(x, y, glow, r = 14) {
  return (glow > 0 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 2.2)}" fill="var(--yel)" opacity="${(.35 * glow).toFixed(2)}"/>` : '') + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>` + seg(x - r * .7, y - r * .7, x + r * .7, y + r * .7, glow > 0 ? 'var(--yel)' : 'var(--ink)', 1.6) + seg(x - r * .7, y + r * .7, x + r * .7, y - r * .7, glow > 0 ? 'var(--yel)' : 'var(--ink)', 1.6);
}
const meter = (x, y, reading, letter = 'A') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="15" fill="var(--bg)" stroke="var(--rate)" stroke-width="2"/>` + txt(x, y + 5, letter, {anchor: 'middle', size: 14, fill: 'var(--rate)'}) + (reading != null ? txt(x, y - 22, reading, {anchor: 'middle', size: 13, fill: 'var(--rate)'}) : '');
const resistor = (x, y, label) => { let d = `M${f1(x - 18)} ${f1(y)}`; for (let i = 0; i < 6; i++) d += `L${f1(x - 15 + i * 6)} ${f1(y + (i % 2 ? 7 : -7))}`; d += `L${f1(x + 18)} ${f1(y)}`; return `<rect x="${f1(x - 20)}" y="${f1(y - 9)}" width="40" height="18" fill="var(--bg)"/><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + (label ? txt(x, y - 14, label, {anchor: 'middle', size: 13, fill: 'var(--ink)'}) : ''); };
/* charge dots streaming along a closed path (list of corners), speed v px/s, phase from time t */
function stream(pts, t, gap = 26, c = 'var(--rate)') {
  const segs = []; let tot = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push([a, b, L]); tot += L; }
  let g = ''; for (let d = (t * 40) % gap; d < tot; d += gap) { let r = d; for (const [a, b, L] of segs) { if (r <= L) { g += dot(a[0] + (b[0] - a[0]) * r / L, a[1] + (b[1] - a[1]) * r / L, c, 3.2); break; } r -= L; } }
  return g;
}

S.loop = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  const x0 = W * (n ? .14 : .12), x1 = W * (n ? .86 : .62), y0 = H * .24, y1 = H * .78, box = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  if (step === 'hook') {
    const k = clamp(p / .8), closed = k > .35;
    s += wire([[x0 + 40, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0], [x0 + 6, y0]]);
    const sx = x0 + 6;
    s += dot(sx, y0, 'var(--ink)', 3) + seg(sx, y0, closed ? x0 + 40 : x0 + 34, closed ? y0 : y0 - 18, 'var(--ink)', 2.4) + dot(x0 + 40, y0, 'var(--ink)', 3);
    s += battery(x0, (y0 + y1) / 2, true, '6 V') + bulb(x1, (y0 + y1) / 2, closed ? 1 : 0);
    if (closed) s += stream(box, p * 10);
    s += txt(x0 + 23, y0 - 26, closed ? 'switch closed' : 'switch open', {anchor: 'middle', size: n ? 11 : 13, fill: closed ? 'var(--ok)' : 'var(--quiet)'});
    if (!n) s += txt(W * .7, H * .3, closed ? 'loop complete: lamp on' : 'a gap: nothing flows', {size: 15, fill: 'var(--ink)'});
    read = cell('Battery', '6 V') + cell('Switch', closed ? 'closed' : 'open') + cell('Loop', closed ? 'complete' : 'broken') + cell('Lamp', closed ? 'on' : 'off', true);
    label = `A bench lamp circuit: a 6 volt battery, wires, a switch and a bulb. With the switch ${closed ? 'closed the loop is complete and charge flows, so the lamp lights' : 'open there is a gap and nothing flows'}.`;
  } else if (step === 'water') {
    const k = clamp(p / .8);
    s += `<path d="M${box.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L')}Z" fill="none" stroke="var(--rate)" stroke-width="12" stroke-opacity=".18" stroke-linejoin="round"/>` + wire([...box, box[0]]);
    s += `<circle cx="${f1(x0)}" cy="${f1((y0 + y1) / 2)}" r="22" fill="var(--bg)" stroke="var(--amt)" stroke-width="2"/>` + txt(x0, (y0 + y1) / 2 + 5, 'pump', {anchor: 'middle', size: 11, fill: 'var(--amt)'});
    s += `<rect x="${f1(x1 - 6)}" y="${f1((y0 + y1) / 2 - 26)}" width="12" height="52" fill="url(#mshatch)" stroke="var(--ink)" stroke-width="1.4"/>` + txt(x1 + 14, (y0 + y1) / 2 + 4, 'narrow pipe', {size: n ? 10 : 12, fill: 'var(--ink)'});
    s += stream(box, p * 10);
    const tx = n ? 12 : W * .68, ty = n ? H * .92 : H * .26, rh = n ? 0 : 28;
    [['battery = pump (push)', 'var(--amt)'], ['current = flow', 'var(--rate)'], ['resistance = narrow pipe', 'var(--ink)']].forEach(([t, c], i) => { if (!n && k > i * .25) s += txt(tx, ty + i * rh, t, {size: 14, fill: c}); });
    if (n) s += txt(12, H * .93, 'pump = battery · flow = current · narrow pipe = resistance', {size: 11, fill: 'var(--ink)'});
    read = cell('Voltage', 'the push') + cell('Current', 'the flow', true) + cell('Resistance', 'the narrowing') + cell('Loop', 'never ends');
    label = 'The circuit drawn as water pipes: the battery is a pump, current is the flow of charge, and the bulb is a narrow pipe that resists it.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .75) : 0, my = (y0 + y1) / 2;
    s += wire([...box, box[0]]) + battery(x0, my, true, '6 V') + bulb(x1, my, 1);
    s += meter((x0 + x1) / 2, y0, '0.2 A') + meter((x0 + x1) / 2, y1, rev && k > .3 ? '0.2 A' : '?');
    s += txt((x0 + x1) / 2 + 22, y0 + 26, 'before the bulb', {size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt((x0 + x1) / 2 + 22, y1 - 12, 'after the bulb', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    if (rev) s += stream(box, p * 10);
    if (!rev) {
      read = cell('Before the bulb', '0.2 A') + cell('After the bulb', '?', true) + cell('Battery', '6 V') + cell('Bulb', 'lit');
      label = 'An ammeter before the bulb reads 0.2 amps; the reading of an ammeter after the bulb is the question.';
    } else {
      const gv = G['811-after'];
      if (!n) [['same charge, all the way round', 'var(--rate)'], ['the bulb takes energy,', 'var(--amt)'], ['not charge', 'var(--amt)']].forEach(([t, c], i) => { if (k > .4 + i * .15) s += txt(W * .66, H * .3 + i * 26, t, {size: 15, fill: c}); });
      if (k > .95 && gv && gv !== '0.2') s += txt(n ? 12 : W * .66, n ? H * .94 : H * .3 + 3.4 * 26, gv === '0.1' ? 'Not less: no charge is used up.' : 'Not zero: the charge comes back round.', {size: n ? 11 : 13, fill: 'var(--no)'});
      read = cell('Before', '0.2 A') + cell('After', k > .3 ? '0.2 A' : '…', true) + cell('Used up', 'energy') + cell('Not used up', 'charge');
      label = 'Both ammeters read 0.2 amps: the same charge flows all the way round the loop; the bulb takes energy from it, not charge.';
    }
  }
  return {svg: s, read, label};
};

S.laws = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'ohm') {
    const k = clamp(p / .8), V = Math.round(lerp(1, 12, ease(k))), R = 30, I = V / R;
    const x0 = W * (n ? .1 : .06), x1 = W * (n ? .5 : .32), y0 = H * .3, y1 = H * .7;
    s += wire([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]) + battery(x0, (y0 + y1) / 2, true, `${V} V`) + resistor((x0 + x1) / 2, y0, '30 Ω') + meter(x1, (y0 + y1) / 2, `${fmt(I, 2)} A`);
    const gx = n ? W * .6 : W * .44, gy = n ? H * .7 : H * .82, gw = n ? W * .34 : W * .5, gh = n ? H * .4 : H * .6, Gr = MS.graph(gx, gy - gh, gw, gh, {x0: 0, x1: 12, y0: 0, y1: .4}), X = Gr.X, Y = Gr.Y;
    s += Gr.g + seg(X(0), Y(0), X(V), Y(I), 'var(--rate)', 2.4) + dot(X(V), Y(I), 'var(--amt)', 5);
    s += txt(gx + gw / 2, gy + 18, 'volts', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt(gx - 6, gy - gh - 6, 'amps', {size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('Voltage', V + ' V') + cell('Resistance', '30 Ω') + cell('Current', fmt(I, 2) + ' A', true) + cell('Rule', 'I = V ÷ R');
    label = `Turning the voltage up across a 30 ohm resistor: at ${V} volts the current is ${fmt(I, 2)} amps, and the graph of current against voltage is a straight line.`;
  } else if (step === 'twoways') {
    const k = clamp(p / .75), half = W * (n ? .5 : .46), my = H * .52;
    /* series on the left, parallel on the right */
    const a0 = W * .05, a1 = half - W * .04, b0 = half + W * .02, b1 = W * (n ? .92 : .92), y0 = H * .26, y1 = H * .78;
    s += wire([[a0, y0], [a1, y0], [a1, y1], [a0, y1], [a0, y0]]) + battery(a0, my, true, '6 V') + bulb((a0 + a1) / 2 - (n ? 22 : 30), y0, .45, n ? 11 : 14) + bulb((a0 + a1) / 2 + (n ? 22 : 30), y0, .45, n ? 11 : 14);
    s += wire([[b0, y0], [b1, y0], [b1, y1], [b0, y1], [b0, y0]]) + wire([[(b0 + b1) / 2 + 10, y0], [(b0 + b1) / 2 + 10, y1]]) + battery(b0, my, true, '6 V') + bulb((b0 + b1) / 2 + 10, my, 1, n ? 11 : 14) + bulb(b1, my, 1, n ? 11 : 14);
    if (k > .3) s += txt((a0 + a1) / 2, y1 + 24, 'series: 0.1 A, dim', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)'}) + txt((b0 + b1) / 2, y1 + 24, 'parallel: 0.2 A each, bright', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)'});
    if (k > .6) s += txt((a0 + a1) / 2, y1 + 44, 'one path: 3 V each', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}) + txt((b0 + b1) / 2, y1 + 44, 'battery gives 0.4 A', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'});
    read = cell('Series', 'one path') + cell('Each bulb', '0.1 A, dim') + cell('Parallel', 'two paths', true) + cell('Each bulb', '0.2 A, bright');
    label = 'Two bulbs in series share the battery\'s push and glow dimly at 0.1 amps; two in parallel each get the full 6 volts and glow brightly at 0.2 amps each.';
  } else if (step === 'power') {
    const k = clamp(p / .8), tx = n ? 12 : W * .1, ty = H * .2, rh = n ? 26 : 36;
    [['power = voltage × current', 'var(--ink)', 0], ['bench lamp: 6 V × 0.2 A = 1.2 W', 'var(--amt)', .2], ['kettle: 230 V × 10 A = 2,300 W', 'var(--amt)', .4], ['energy = power × time', 'var(--ink)', .6], ['kettle for 3 minutes: 2.3 kW × 0.05 h = 0.115 kWh', 'var(--rate)', .8]].forEach(([t, c, at], i) => { if (k >= at) s += txt(tx, ty + i * rh, t, {size: n ? 12 : 17, fill: c}); });
    s += bulb(W * (n ? .82 : .8), H * .78, 1, n ? 14 : 20);
    read = cell('Lamp', '1.2 W') + cell('Kettle', '2,300 W', true) + cell('Kettle, 3 min', '0.115 kWh') + cell('Rule', 'P = V × I');
    label = 'Power is voltage times current: the bench lamp uses 1.2 watts, a kettle 2,300 watts, and three minutes of kettle uses 0.115 kilowatt-hours.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), jx = W * (n ? .4 : .3), jy = H * .48, L = n ? W * .3 : W * .2;
    s += wire([[jx - L, jy], [jx, jy]]) + wire([[jx, jy], [jx + L, jy - L * .6]]) + wire([[jx, jy], [jx + L, jy + L * .6]]) + dot(jx, jy, 'var(--ink)', 6);
    s += MS.force(jx - L, jy - 14, L * .7, 0, 'var(--rate)', '0.5 A', {w: 2.4, head: 9, anchor: 'start'}) + MS.force(jx + 10, jy - 10, L * .6, -L * .36, 'var(--rate)', '0.3 A', {w: 2.4, head: 9}) + MS.force(jx + 10, jy + 10, L * .6, L * .36, 'var(--amt)', k > .5 ? '0.2 A' : '?', {w: 2.4, head: 9});
    s += txt(n ? 12 : W * .62, n ? H * .9 : H * .3, k > .5 ? 'in = out: 0.5 = 0.3 + 0.2' : 'what flows down the other branch?', {size: n ? 12 : 16, fill: 'var(--ink)'});
    read = cell('In', '0.5 A') + cell('Branch 1', '0.3 A') + cell('Branch 2', k > .5 ? '0.2 A' : '…', true) + cell('Rule', 'in = out');
    label = 'A junction where 0.5 amps splits into two branches: one carries 0.3 amps, so the other carries 0.2.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .14;
    const rows = [['1800', 'Alessandro Volta describes his pile of metal discs and wet card: the first steady source of current', 'var(--ink)'], ['1826–27', 'Georg Ohm, a school teacher, measures current through wires and publishes the rule now named after him; it is received coldly at first', 'var(--amt)'], ['1845', 'Gustav Kirchhoff, still a student, states the junction and loop rules', 'var(--ink)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .25) return; const parts = wrapC(b, n ? 40 : 60); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 90), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 12 : 18); });
    if (k > .6 && !n) { const px = W * .7, py = H * .82; for (let i = 0; i < 6; i++) s += `<rect x="${f1(px - 24)}" y="${f1(py - i * 10)}" width="48" height="8" fill="${i % 2 ? 'var(--quiet)' : 'var(--wood)'}" fill-opacity=".5" stroke="var(--ink)" stroke-width=".8"/>`; s += txt(px, py + 22, 'a voltaic pile', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)'}); }
    read = cell('First battery', 'Volta 1800') + cell('V = IR', 'Ohm 1827', true) + cell('Loop rules', 'Kirchhoff 1845') + cell('Unit of R', 'the ohm');
    label = 'A timeline: Volta\'s pile in 1800, Ohm\'s law in 1826 and 1827, and Kirchhoff\'s circuit rules in 1845.';
  } else if (step === 'break') {
    const k = clamp(p / .75), n_e = 8.5e28, A = 1e-6, q = 1.6e-19, I = 1, v = I / (n_e * A * q);
    const x0 = W * .06, x1 = W * .94, y = H * .42;
    s += `<rect x="${f1(x0)}" y="${f1(y - 16)}" width="${f1(x1 - x0)}" height="32" rx="16" fill="var(--wood)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4"/>`;
    for (let i = 0; i < 24; i++) { const x = x0 + 14 + ((i * 37) % (x1 - x0 - 28)) + k * 3; s += dot(x, y - 8 + (i * 13) % 16, 'var(--rate)', 2.6); }
    s += MS.force(x0 + 10, y - 34, (x1 - x0 - 20) * clamp(k * 1.5), 0, 'var(--amt)', k > .6 ? 'the push: nearly light speed' : '', {w: 2.4, head: 9, anchor: 'end', lx: -10, ly: -12});
    const tx = n ? 12 : W * .08, ty = H * .66, rh = n ? 20 : 28;
    [[`electrons in 1 mm² copper at 1 A crawl about ${fmt(v * 1000, 2)} mm per second`, 'var(--rate)'], ['yet the lamp lights at once: the push travels, not the charge', 'var(--amt)'], ['the water picture can\'t show that', 'var(--quiet)']].forEach(([t, c], i) => { if (k > i * .3) s += txt(tx, ty + i * rh, t, {size: n ? 11 : 15, fill: c}); });
    read = cell('Electron drift', `${fmt(v * 1000, 2)} mm/s`, true) + cell('Signal', '≈ light speed') + cell('Lamp', 'lights at once') + cell('Water picture', 'misleads here');
    label = `Electrons in a copper wire carrying one amp drift only about ${fmt(v * 1000, 2)} millimetres per second, yet the lamp lights at once, because the push travels along the wire almost at light speed.`;
  } else if (step === 'names') {
    const x0 = W * (n ? .14 : .08), x1 = W * (n ? .86 : .44), y0 = H * .24, y1 = H * (n ? .56 : .7), my = (y0 + y1) / 2;
    s += wire([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]) + battery(x0, my, true, 'V') + resistor((x0 + x1) / 2, y0, 'R') + meter(x1, my, 'I') + bulb((x0 + x1) / 2, y1, 1);
    const tx = n ? 12 : W * .54, ty = n ? H * .72 : H * .24, rh = n ? 18 : 28;
    [['current I, in amperes (A)', 'var(--rate)'], ['voltage V, in volts (V)', 'var(--amt)'], ['resistance R, in ohms (Ω)', 'var(--ink)'], ['V = I × R; P = V × I', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}));
    read = cell('Flow of charge', 'current (A)') + cell('Push', 'voltage (V)') + cell('Narrowing', 'resistance (Ω)') + cell('V = IR', 'Ohm\'s law', true);
    label = 'A circuit labelled with its battery voltage, resistance, current meter and bulb, beside the units and Ohm\'s law.';
  }
  return {svg: s, read, label};
};
function wrapC(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '811', title: 'Loops that carry current', real: 'Circuits',
  intro: 'Make a complete loop from a battery, through a lamp and back, and charge starts flowing round it. Break the loop anywhere and it stops. Three numbers describe what happens: the push, the flow and how much the parts resist it.',
  remember: ['810', 'A small + charge sits near another + charge. Which way is it pushed?', [['Toward it', 0], ['Away from it', 1], ['Not at all', 0]], 'Like charges repel: away. A battery keeps pushing charges the same way, all the way round a loop.'],
  cards: [
    ['loop', 'hook', 1.6, 'The scene', 'The bench lamp', '<p>The machinist\'s bench lamp runs off a 6 V battery: two wires, a switch and a small bulb.</p><p>Open the switch and the lamp is dark. Close it and the lamp lights at once. Charge only flows when there is a complete loop, from the battery and back again.</p>'],
    ['loop', 'water', 1.3, 'A picture to think with', 'Pumps and pipes', '<p>Think of the battery as a pump and the wires as pipes full of water. The pump\'s push is the <i>voltage</i>. The flow, how much charge passes each second, is the <i>current</i>.</p><p>The bulb is a narrow pipe that resists the flow: its <i>resistance</i>.</p>'],
    ['loop', 'guess', 1, 'Your guess first', 'Before and after the bulb', '<p>An ammeter, a flow meter for current, reads 0.2 A in the wire leading into the bulb.</p><p>What does a second ammeter read in the wire coming out of the bulb?</p>', {id: 'after', correct: '0.2', opts: [['0.1', 'Less, about 0.1 A'], ['0.2', 'The same, 0.2 A'], ['0', 'Zero: the bulb used it all']], ok: 'Yes. The same charge flows all the way round; the bulb takes energy, not charge.', no: 'Not quite. It reads 0.2 A too: no charge is used up, only energy.'}],
    ['loop', 'reveal', 1.4, 'Nothing is used up', 'Same flow all the way round', '<p>Both meters read 0.2 A. Every bit of charge that goes into the bulb comes out again and carries on round the loop.</p><p>What the bulb takes is energy, turned into light and heat. "Current gets used up" is one of the most widely reported ideas students hold about circuits, and it is wrong.</p>'],
    ['laws', 'ohm', 1.4, 'Ohm\'s law', 'More push, more flow', '<p>Put a 30 Ω resistor in the loop and turn the voltage up. At 6 V the current is 0.2 A; at 12 V it is 0.4 A. Double the push, double the flow.</p><p>That is Ohm\'s law: V = I × R, or I = V ÷ R. The graph is a straight line through zero, like 205. (A bulb bends the line, because hot filaments resist more.)</p>'],
    ['laws', 'twoways', 1.4, 'Two ways to add a bulb', 'Series and parallel', '<p>Put two bulbs one after the other, <i>in series</i>, and the charge has one path through both. Each gets half the push, the current halves, and both glow dimly.</p><p>Put them side by side, <i>in parallel</i>, and each gets the full 6 V and glows brightly. The battery now supplies twice the current. That is how houses are wired.</p>'],
    ['laws', 'power', 1.3, 'Power', 'How fast energy goes', '<p>Power is how fast energy is delivered: voltage × current. The bench lamp uses 6 × 0.2 = 1.2 W; a kettle on a 230 V supply drawing 10 A uses 2,300 W.</p><p>Energy is power × time, which is what the electricity bill counts, in kilowatt-hours.</p>'],
    ['laws', 'try', 1.3, 'Try it', 'Where the wire splits', '<p>Before you scroll: 0.5 A flows into a junction, and 0.3 A leaves along one branch. How much leaves along the other?</p><p>0.2 A. Charge can\'t pile up or vanish at a junction, so what flows in must flow out. That is Kirchhoff\'s junction rule.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'From a pile of discs', '<p>In 1800 Alessandro Volta stacked zinc and copper discs with wet card between them: the first battery that gave a steady current.</p><p>Georg Ohm, a school teacher, measured how current depends on the wire and published his law in 1826 and 1827; it was coldly received at first. Gustav Kirchhoff stated the junction and loop rules in 1845.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Slow electrons, fast lamp', '<p>The water picture suggests charge races round the loop. It doesn\'t: in a copper wire carrying 1 A, the electrons drift less than a tenth of a millimetre per second.</p><p>Yet the lamp lights instantly, because the push travels along the wire at nearly the speed of light. The pipes can\'t show that.</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Current, voltage, resistance', '<p><b>Current</b> (I) is charge flowing per second, in <b>amperes</b>. <b>Voltage</b> (V) is the push per charge, in <b>volts</b>. <b>Resistance</b> (R) is how strongly a part opposes the flow, in <b>ohms</b> (Ω). <b>Ohm\'s law</b>: V = I × R. <b>Series</b> means one path, <b>parallel</b> several. <b>Kirchhoff\'s laws</b>: current in = current out, and voltages round a loop add to zero. <b>Power</b>, P = V × I, is in <b>watts</b>.</p>']
  ],
  sheets: [['loop', '811A'], ['laws', '811B'], ['hist', '811C']],
  prac: [
    ['A 9 V battery drives current through a 45 Ω resistor. What is the current?', ['Ohm\'s law: I = V ÷ R.', '9 ÷ 45 = 0.2.', 'The current is <b>0.2 A</b>.']],
    ['Two 10 Ω resistors are in series across a 6 V battery. What current flows?', '<b>0.3 A.</b> In series the resistances add: 20 Ω, and 6 ÷ 20 = 0.3.'],
    ['The same two 10 Ω resistors are put in parallel across 6 V. What current does the battery supply?', '<b>1.2 A.</b> Each resistor gets the full 6 V and takes 0.6 A; together 1.2 A (the pair acts like 5 Ω).']
  ],
  names: [['Charge flowing per second', 'Current (I), in amperes (A).'], ['Push per charge', 'Voltage (V), in volts.'], ['Opposition to flow', 'Resistance (R), in ohms (Ω).'], ['V = I × R', 'Ohm\'s law.'], ['One path / several paths', 'Series / parallel.'], ['In = out; loop voltages add to zero', 'Kirchhoff\'s laws.'], ['Energy per second', 'Power, P = V × I, in watts.']],
  sources: [
    ['Victorian Curriculum continuum: the "current consumed" model and other circuit ideas', 'https://www.education.vic.gov.au/school/teachers/teachingresources/discipline/science/continuum/Pages/electriccircuit.aspx'],
    ['Students\' sequential reasoning about current (NSF PAR)', 'https://par.nsf.gov/servlets/purl/10541257'],
    ['MacTutor: Georg Simon Ohm and Die galvanische Kette (1827)', 'https://mathshistory.st-andrews.ac.uk/Biographies/Ohm/'],
    ['Alessandro Volta and the voltaic pile (1800)', 'https://en.wikipedia.org/wiki/Voltaic_pile'],
    ['Drift velocity of electrons in a wire', 'https://en.wikipedia.org/wiki/Drift_velocity']
  ],
  outro: 'Next door: 812 Moving charge makes magnets finds a magnet around every current, 815 Steering by feedback uses circuits to control machines, and 819 Circuits that think builds logic from transistors.'
};
buildPage(PAGE);
