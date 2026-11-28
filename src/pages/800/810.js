/* ---------- 810 Charge and its field: scenes ---------- */
const S = {};
/* a charge marker: + (coral) or − (sky) in a small circle */
const chg = (x, y, sgn, r = 9) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${sgn > 0 ? 'var(--amt)' : 'var(--rate)'}" fill-opacity=".3" stroke="${sgn > 0 ? 'var(--amt)' : 'var(--rate)'}" stroke-width="1.4"/>` + txt(x, y + r * .45, sgn > 0 ? '+' : '−', {anchor: 'middle', size: r * 1.4, fill: 'var(--ink)'});
/* a ball hanging on a thread from (px, py), length L, swung by angle a (radians, + to the right) */
function hanging(px, py, L, a, sgn, r = 14) {
  const x = px + L * Math.sin(a), y = py + L * Math.cos(a);
  return seg(px, py, x, y, 'var(--ink)', 1.2) + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/>` + (sgn ? chg(x, y, sgn, r * .7) : '');
}
/* the field of point charges [x, y, q] at (x, y) in screen units */
const field = (Q, x, y) => Q.reduce(([ex, ey], [qx, qy, q]) => { const dx = x - qx, dy = y - qy, r2 = dx * dx + dy * dy + 40, r = Math.sqrt(r2); return [ex + q * dx / (r2 * r), ey + q * dy / (r2 * r)]; }, [0, 0]);
const pot = (Q, x, y) => Q.reduce((v, [qx, qy, q]) => v + q / Math.sqrt((x - qx) ** 2 + (y - qy) ** 2 + 40), 0);

S.rub = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'hook') {
    const k = clamp(p / .8), gy = H * .86, mx = W * (n ? .16 : .14);
    s += MS.floor(W, gy) + MS.machinist(mx, gy, n ? 80 : 110, {hands: [mx + (n ? 40 : 56), gy - (n ? 52 : 72)]});
    const rubbing = k < .45, wob = rubbing ? Math.sin(p * 60) * 10 : 0, rx = mx + (n ? 40 : 56) + wob, ry = gy - (n ? 52 : 72), len = n ? 90 : 130;
    const rag = [rx + len * .25, ry];
    s += `<rect x="${f1(rx)}" y="${f1(ry - 5)}" width="${f1(len)}" height="10" rx="4" fill="var(--fam)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.4"/>`;
    if (rubbing) s += `<path d="M${f1(rag[0] - 14)} ${f1(ry - 12)}q14 -8 28 0v24q-14 8 -28 0Z" fill="var(--wood)" fill-opacity=".45" stroke="var(--ink)" stroke-width="1.2"/>`;
    const charges = Math.round(8 * clamp(k / .45));
    for (let i = 0; i < charges; i++) s += chg(rx + 12 + i * (len - 20) / 8, ry - 16, -1, n ? 6 : 7);
    if (!rubbing) s += `<path d="M${f1(mx - 30)} ${f1(gy - 22)}q14 -8 28 0v20q-14 8 -28 0Z" fill="var(--wood)" fill-opacity=".45" stroke="var(--ink)" stroke-width="1.2"/>` + [0, 1, 2].map(i => chg(mx - 24 + i * 9, gy - 30, 1, 5)).join('');
    /* bits of paper on the bench jump up toward the rod */
    const bx = rx + len * .5, lift = ease(clamp((k - .55) / .3));
    for (let i = 0; i < 7; i++) { const x0 = bx - 40 + i * 13, y0 = gy - 4, y1 = ry + 10 + (i % 3) * 3; s += `<rect x="${f1(x0)}" y="${f1(lerp(y0, y1, lift * (i % 2 ? 1 : .85)) - 3)}" width="8" height="5" fill="var(--sheet)" stroke="var(--ink)" stroke-width=".8" transform="rotate(${(i * 37) % 60 - 30} ${f1(x0 + 4)} ${f1(lerp(y0, y1, lift))})"/>`; }
    s += txt(W / 2, H * .1, rubbing ? 'rubbing a plastic rod on a wool rag…' : lift > .9 ? 'the rod lifts bits of paper it never touched' : 'now hold it over some paper scraps…', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
    read = cell('Rod', charges ? 'negative' : 'neutral') + cell('Rag', !rubbing ? 'positive' : '…') + cell('Paper', lift > .9 ? 'jumps up' : 'still', true) + cell('Air', 'dry winter day');
    label = 'A machinist rubs a plastic rod on wool; electrons move onto the rod, leaving the rag short of them, and the charged rod lifts scraps of paper it never touched.';
  } else if (step === 'kinds') {
    const k = ease(clamp(p / .7)), L = H * .5, py = H * .14, cx1 = W * (n ? .3 : .25), cx2 = W * (n ? .72 : .62), a = .32 * k;
    s += seg(cx1 - 60, py, cx1 + 60, py, 'var(--ink)', 3) + seg(cx2 - 60, py, cx2 + 60, py, 'var(--ink)', 3);
    s += hanging(cx1 - 18, py, L, -a, -1) + hanging(cx1 + 18, py, L, a, -1) + hanging(cx2 - 34, py, L, a * .55, 1) + hanging(cx2 + 34, py, L, -a * .55, -1);
    s += txt(cx1, py + L + 50, 'same kind: push apart', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)'}) + txt(cx2, py + L + 50, 'opposite kinds: pull together', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--rate)'});
    read = cell('Kinds of charge', '2: + and −') + cell('Same kind', 'repel', true) + cell('Opposite', 'attract') + cell('Forces', 'come in pairs');
    label = 'Two pairs of charged balls on threads: two negative balls swing apart; a positive and a negative ball swing together.';
  } else if (step === 'guess' || step === 'reveal') {
    const rev = step === 'reveal', k = rev ? clamp(p / .75) : 0;
    if (!rev) {
      const y = H * .34, y2 = H * .7, x1 = W * .2, u = n ? W * .3 : W * .26;
      s += chg(x1, y, -1, 18) + chg(x1 + u, y, -1, 18) + MS.force(x1 + u + 20, y, 34, 0, 'var(--amt)', 'F') + MS.force(x1 - 20, y, -34, 0, 'var(--amt)', '');
      s += MS.bracket(x1, x1 + u, y + 40, '10 cm', {below: true});
      s += chg(x1, y2, -1, 18) + `<circle cx="${f1(x1 + 2 * u)}" cy="${f1(y2)}" r="18" fill="none" stroke="var(--rate)" stroke-dasharray="4 3"/>` + txt(x1 + 2 * u, y2 + 6, '?', {anchor: 'middle', size: 20, fill: 'var(--amt)'}) + MS.bracket(x1, x1 + 2 * u, y2 + 40, '20 cm', {below: true});
      s += txt(W / 2, H * .12, 'double the distance: how strong is the push now?', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
      read = cell('At 10 cm', 'push F') + cell('At 20 cm', '?', true) + cell('Charges', 'unchanged') + cell('Distance', '× 2');
      label = 'Two negatively charged balls 10 centimetres apart push each other with force F; the question is the push at 20 centimetres.';
    } else {
      /* the spray-paint picture: the same lines spread over 1, then 4, then 9 squares */
      const cx = W * (n ? .1 : .08), cy = H * .46, d = n ? W * .25 : W * .2, c0 = n ? 22 : 34;
      s += chg(cx, cy, -1, 12);
      [1, 2, 3].forEach(m => { if (k < (m - 1) * .3) return; const x = cx + m * d, side = c0 * m; for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) s += `<rect x="${f1(x - side / 2 + i * c0)}" y="${f1(cy - side / 2 + j * c0)}" width="${f1(c0)}" height="${f1(c0)}" fill="var(--amt)" fill-opacity="${(.5 / (m * m)).toFixed(2)}" stroke="var(--ink)" stroke-width=".8"/>`; s += txt(x, cy + side / 2 + 18, `${m * 10} cm: ${m === 1 ? 'F' : `F ÷ ${m * m}`}`, {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--ink)'}); });
      [-1, 1].forEach(b => s += seg(cx, cy, cx + 3 * d, cy + b * c0 * 1.5, 'var(--rate)', 1.2, '4 4', .8));
      const gv = G['810-far'];
      if (k > .95 && gv && gv !== 'quarter') s += txt(W / 2, H * .9, gv === 'half' ? 'Not half: twice as far, spread over four times the area.' : 'It weakens: the same push is spread over more space.', {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--no)'});
      s += txt(W / 2, H * .12, 'the same field lines spread over 1, 4, then 9 squares', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--ink)'});
      read = cell('At 10 cm', 'F') + cell('At 20 cm', k > .3 ? 'F ÷ 4' : '…', true) + cell('At 30 cm', k > .6 ? 'F ÷ 9' : '…') + cell('Rule', 'inverse square');
      label = 'A charge with lines spreading out through squares at 10, 20 and 30 centimetres: the same lines cover 1, 4 and 9 squares, so the push falls to a quarter, then a ninth.';
    }
  }
  return {svg: s, read, label};
};

S.field = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  const cx = W * (n ? .5 : .36), cy = H * (n ? .4 : .5), sep = n ? W * .26 : W * .16, Q = [[cx - sep, cy, 1], [cx + sep, cy, -1]];
  if (step === 'field') {
    const k = clamp(p / .8), gx = n ? 9 : 13, gyN = n ? 9 : 9, x0 = n ? 16 : W * .06, x1 = n ? W - 16 : W * .68, y0 = H * .12, y1 = H * (n ? .72 : .88);
    for (let i = 0; i < gx; i++) for (let j = 0; j < gyN; j++) {
      const x = x0 + (x1 - x0) * (i + .5) / gx, y = y0 + (y1 - y0) * (j + .5) / gyN; if (Q.some(([a, b]) => Math.hypot(x - a, y - b) < 22)) continue;
      const [ex, ey] = field(Q, x, y), m = Math.hypot(ex, ey), L = Math.min(18, 4 + Math.log10(1 + m * 3e6) * 4);
      s += MS.force(x - ex / m * L / 2, y - ey / m * L / 2, ex / m * L, ey / m * L, 'var(--quiet)', '', {w: 1.3, head: 5});
    }
    /* a small + test charge sliding along a line from + to − */
    let x = cx - sep + 16 * Math.cos(-1.1), y = cy + 16 * Math.sin(-1.1); const steps = Math.floor(400 * k);
    let d = `M${f1(x)} ${f1(y)}`;
    for (let i = 0; i < steps; i++) { const [ex, ey] = field(Q, x, y), m = Math.hypot(ex, ey); x += ex / m * 2; y += ey / m * 2; if (Math.hypot(x - (cx + sep), y - cy) < 14) break; d += `L${f1(x)} ${f1(y)}`; }
    s += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2"/>` + chg(x, y, 1, 6) + chg(Q[0][0], Q[0][1], 1, 14) + chg(Q[1][0], Q[1][1], -1, 14);
    if (!n) s += txt(W * .72, H * .2, 'each arrow: which way a', {size: 15, fill: 'var(--quiet)'}) + txt(W * .72, H * .2 + 24, 'small + charge is pushed', {size: 15, fill: 'var(--quiet)'}) + txt(W * .72, H * .2 + 56, 'follow them: a field line', {size: 15, fill: 'var(--amt)'});
    read = cell('Arrows show', 'push on +') + cell('Starts at', '+ charge') + cell('Ends at', '− charge') + cell('Field', 'everywhere', true);
    label = 'Arrows fill the space around a positive and a negative charge, showing the push on a small positive charge; a test charge follows them from plus to minus.';
  } else if (step === 'voltage') {
    const k = clamp(p / .8), x0 = n ? 10 : W * .04, x1 = n ? W - 10 : W * .68, y0 = H * .1, y1 = H * (n ? .74 : .9);
    const f = (u, v) => pot(Q, u, v) * 1000, X = u => u, Y = v => v;
    const levels = [-30, -15, -7, 7, 15, 30].slice(0, Math.max(1, Math.round(6 * clamp(k * 1.3))));
    levels.forEach(L => s += `<path d="${WX.contour(f, L, x0, x1, y0, y1, 70, 50, X, Y)}" fill="none" stroke="${L > 0 ? 'var(--amt)' : 'var(--rate)'}" stroke-width="1.5" stroke-linecap="round"/>`);
    s += `<path d="${WX.contour(f, 0, x0, x1, y0, y1, 70, 50, X, Y)}" fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="5 4"/>` + chg(Q[0][0], Q[0][1], 1, 14) + chg(Q[1][0], Q[1][1], -1, 14);
    if (!n) [['equal-voltage lines,', 'var(--ink)'], ['like contours (503)', 'var(--quiet)'], ['a + charge rolls', 'var(--amt)'], ['from high to low', 'var(--amt)']].forEach(([t, c], i) => s += txt(W * .72, H * .2 + i * 24, t, {size: 15, fill: c}));
    read = cell('Near +', 'high voltage') + cell('Near −', 'low voltage') + cell('Lines', 'equal voltage', true) + cell('Like', 'a hill map');
    label = 'Lines of equal voltage around a positive and a negative charge, drawn like contour lines on a hill: high near the plus, low near the minus.';
  } else if (step === 'polar') {
    const k = ease(clamp(p / .7)), px = W * (n ? .5 : .4), py = H * .62, pw = n ? 90 : 130, ph = 26, ry = H * .22;
    s += `<rect x="${f1(px - (n ? 80 : 120))}" y="${f1(ry - 6)}" width="${n ? 160 : 240}" height="12" rx="4" fill="var(--fam)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.4"/>`;
    for (let i = 0; i < 9; i++) s += chg(px - (n ? 70 : 105) + i * (n ? 17.5 : 26), ry - 16, -1, n ? 6 : 7);
    s += `<rect x="${f1(px - pw / 2)}" y="${f1(py - ph / 2)}" width="${f1(pw)}" height="${f1(ph)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/>`;
    for (let i = 0; i < 5; i++) { const x = px - pw / 2 + 14 + i * (pw - 28) / 4; s += chg(x, py - ph * .2 * k - 2, 1, 5) + chg(x, py + ph * .2 * k + 2, -1, 5); }
    s += MS.force(px, py - ph / 2 - 4, 0, -(n ? 34 : 50) * k, 'var(--rate)', k > .6 ? 'pull on near +' : '', {w: 3}) + MS.force(px + 30, py + ph / 2 + 4, 0, (n ? 18 : 26) * k, 'var(--amt)', k > .6 ? 'push on far −' : '', {w: 2});
    s += txt(W / 2, H * .93, 'near side pulled harder than far side pushed: the scrap rises', {anchor: 'middle', size: n ? 11 : 15, fill: 'var(--ink)'});
    read = cell('Paper overall', 'neutral') + cell('Near side', '+ (pulled)') + cell('Far side', '− (pushed)') + cell('Closer wins', 'inverse square', true);
    label = 'A neutral paper scrap under the negative rod: its charges shift so the near side is slightly positive; the near pull beats the far push, so the scrap rises.';
  } else if (step === 'try') {
    const k = clamp((p - .1) / .55), tx = n ? 12 : W * .1, ty = H * .2, rh = n ? 24 : 34;
    const rows = [['5 cm apart', '8 mN', 0], ['10 cm (twice as far)', '8 ÷ 4 = 2 mN', .4], ['2.5 cm (half as far)', '8 × 4 = 32 mN', .75]];
    rows.forEach(([a, b, at], i) => { if (k >= at) { s += txt(tx, ty + i * rh * 1.6, a, {size: n ? 13 : 17, fill: 'var(--ink)'}) + txt(tx + (n ? 0 : 280), ty + i * rh * 1.6 + (n ? 20 : 0), b, {size: n ? 13 : 17, fill: i ? 'var(--amt)' : 'var(--quiet)'}); } });
    s += chg(W * (n ? .7 : .78), H * .7, 1, 14) + chg(W * (n ? .86 : .9), H * .7, 1, 14);
    read = cell('At 5 cm', '8 mN') + cell('At 10 cm', k > .4 ? '2 mN' : '…') + cell('At 2.5 cm', k > .75 ? '32 mN' : '…', true) + cell('Rule', '1 ÷ distance²');
    label = 'Two charges push with 8 millinewtons at 5 centimetres; at 10 centimetres the push is 2, and at 2.5 centimetres it is 32.';
  }
  return {svg: s, read, label};
};

S.hist = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 14; let s = MS.HATCH, read = '', label = '';
  if (step === 'history') {
    const k = clamp(p / .7), tx = n ? 12 : W * .08, ty = H * .14;
    const rows = [['ancient', 'Rubbed amber, Greek elektron, picks up straw', 'var(--quiet)'], ['1600', 'William Gilbert\'s De Magnete names amber-like materials electricus', 'var(--ink)'], ['1646', 'Thomas Browne uses the English word "electricity"', 'var(--ink)'], ['1767', 'Joseph Priestley guesses the push falls as 1 ÷ distance²', 'var(--ink)'], ['1785', 'Charles-Augustin de Coulomb measures it with a torsion balance', 'var(--amt)']];
    let y = ty;
    rows.forEach(([a, b, c], i) => { if (k < i * .16) return; const parts = wrapE(b, n ? 40 : 62); s += txt(tx, y, a, {size: n ? 14 : 17, fill: 'var(--fam)'}); parts.forEach((ln, j) => s += txt(tx + (n ? 0 : 90), y + (n ? 18 : 0) + j * (n ? 16 : 20), ln, {size: n ? 12 : 15, fill: c})); y += (n ? 18 : 0) + parts.length * (n ? 16 : 20) + (n ? 10 : 16); });
    read = cell('Named for', 'amber') + cell('Inverse square', 'Priestley guess') + cell('Measured', 'Coulomb 1785', true) + cell('Tool', 'torsion balance');
    label = 'A timeline from amber to Coulomb: Gilbert named electricity-like materials in 1600, Priestley guessed the inverse square in 1767, and Coulomb measured it in 1785.';
  } else if (step === 'break') {
    const k = clamp(p / .75), x0 = W * (n ? .12 : .1), y0 = H * .16, h = H * .62, gap = n ? W * .5 : W * .36;
    s += `<rect x="${f1(x0)}" y="${f1(y0)}" width="10" height="${f1(h)}" fill="var(--amt)" fill-opacity=".35" stroke="var(--amt)" stroke-width="1.4"/><rect x="${f1(x0 + gap)}" y="${f1(y0)}" width="10" height="${f1(h)}" fill="var(--rate)" fill-opacity=".35" stroke="var(--rate)" stroke-width="1.4"/>`;
    for (let i = 0; i < 8; i++) { s += chg(x0 + 5, y0 + 20 + i * (h - 40) / 7, 1, 6) + chg(x0 + gap + 5, y0 + 20 + i * (h - 40) / 7, -1, 6); if (k > .3) s += MS.force(x0 + 18, y0 + 20 + i * (h - 40) / 7, gap - 30, 0, 'var(--quiet)', '', {w: 1.2, head: 6}); }
    if (k > .6) [.25, .5, .75].forEach((f, i) => s += chg(x0 + 12 + (gap - 14) * f, y0 + h * .5 + 26, 1, 5) + MS.force(x0 + 18 + (gap - 14) * f, y0 + h * .5 + 26, 26, 0, 'var(--amt)', '', {w: 2.4, head: 8}));
    const tx = n ? 12 : W * .62, ty = n ? H * .9 : H * .24, rh = n ? 0 : 28;
    [['two big charged plates:', 'var(--ink)'], ['the push is the same', 'var(--amt)'], ['anywhere between them', 'var(--amt)'], ['1 ÷ distance² is for small charges', 'var(--quiet)']].forEach(([t, c], i) => { if (!n || i === 1) s += txt(tx, ty + i * rh, n ? 'between big plates the push stays the same' : t, {size: n ? 12 : 15, fill: c}); });
    read = cell('Small charge', '1 ÷ d²') + cell('Big flat plates', 'even field', true) + cell('Moving charges', 'magnetism') + cell('Used in', 'capacitors');
    label = 'Two large charged plates with straight, evenly spaced field lines between them: a test charge feels the same push anywhere in the gap.';
  } else if (step === 'names') {
    const Q = [[W * (n ? .3 : .22), H * .45, 1]], x0 = n ? 10 : W * .04, x1 = n ? W * .6 : W * .46;
    for (let a = 0; a < 12; a++) { const t = a * Math.PI / 6; s += MS.force(Q[0][0] + 20 * Math.cos(t), Q[0][1] + 20 * Math.sin(t), (n ? 60 : 90) * Math.cos(t), (n ? 60 : 90) * Math.sin(t), 'var(--quiet)', '', {w: 1.3, head: 6}); }
    s += chg(Q[0][0], Q[0][1], 1, 14);
    const tx = n ? 12 : W * .56, ty = n ? H * .8 : H * .2, rh = n ? 17 : 28;
    [['charge q, in coulombs', 'var(--ink)'], ['F = k q₁ q₂ ÷ r²', 'var(--amt)'], ['field E = F ÷ q (N/C)', 'var(--rate)'], ['voltage, in volts', 'var(--fam)']].forEach(([t, c], i) => s += txt(tx, ty + i * rh, t, {size: n ? 12 : 16, fill: c}));
    read = cell('Push between charges', 'Coulomb\'s law', true) + cell('Push per charge', 'electric field') + cell('Electric "height"', 'voltage') + cell('Charge shift', 'polarization');
    label = 'A positive charge with field lines pointing outward, beside Coulomb\'s law, the definition of electric field and the unit of voltage.';
  }
  return {svg: s, read, label};
};
function wrapE(t, max) { const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
window.SCENES = S;

/* ---------- content ---------- */
const PAGE = {
  code: '810', title: 'Charge and its field', real: 'Electric charge and fields',
  intro: 'Rub a plastic rod on wool and it can lift paper without touching it. Some invisible push is reaching across the gap. Charge is the stuff doing the pushing, and the field is the way that push fills the space around it.',
  remember: ['802', 'You push a wall with 50 N. How hard does the wall push back on you?', [['Not at all', 0], ['50 N', 1], ['100 N', 0]], 'Forces come in pairs: 50 N back. Two charges push or pull on each other the same way, equally and oppositely.'],
  cards: [
    ['rub', 'hook', 1.6, 'The scene', 'A push across a gap', '<p>On a dry winter day in the shop, the machinist rubs a plastic rod with a wool rag. Then they hold the rod over some paper scraps on the bench.</p><p>The scraps jump up and cling to it. Nothing touched them. Rubbing moved tiny charged bits, electrons, from the wool onto the rod.</p>'],
    ['rub', 'kinds', 1.3, 'Two kinds', 'Like repels, unlike attracts', '<p>There are two kinds of charge, named plus and minus. Hang two balls charged the same way and they swing apart. Charge them oppositely and they swing together.</p><p>Each ball pushes the other with the same strength, just as 802\'s third law says.</p>'],
    ['rub', 'guess', 1, 'Your guess first', 'Twice as far', '<p>Two charged balls 10 cm apart push each other with some force F.</p><p>Move them to 20 cm apart. How strong is the push now?</p>', {id: 'far', correct: 'quarter', opts: [['half', 'Half as strong'], ['quarter', 'A quarter as strong'], ['same', 'Just as strong']], ok: 'Yes. Twice as far means a quarter of the push: 1 ÷ 2².', no: 'Not quite. It drops to a quarter: twice as far, so 1 ÷ 2² = 1/4.'}],
    ['rub', 'reveal', 1.4, 'The inverse square', 'Spread thinner', '<p>Picture the push spreading out from a charge like spray paint. At twice the distance the same spray covers four times the area, so each patch gets a quarter. At three times, a ninth.</p><p>That is the inverse-square law. In one study of high-school students, only 7 to 9% could link it to the electric force and field.</p>'],
    ['field', 'field', 1.4, 'The field', 'A push waiting everywhere', '<p>Put a tiny + charge anywhere near the rod and it gets pushed in some direction. Draw that push as an arrow at every spot: that map is the electric field.</p><p>Follow the arrows and you trace a field line, running from + charges to − charges.</p>'],
    ['field', 'voltage', 1.3, 'Voltage', 'An electric hill', '<p>Moving a + charge toward another + takes work, like carrying a ball uphill. Voltage measures that electric height.</p><p>Lines of equal voltage look just like the contour lines in 503. A + charge rolls "downhill," from high voltage to low.</p>'],
    ['field', 'polar', 1.3, 'Back to the paper', 'Why neutral things get pulled', '<p>The paper scraps had no overall charge, so why did they jump? The rod\'s minus charge pushes the paper\'s electrons slightly away, leaving the near side a little plus.</p><p>The near side is pulled, the far side pushed, and closer means stronger (the inverse square), so the pull wins.</p>'],
    ['field', 'try', 1.3, 'Try it', 'Closer and farther', '<p>Before you scroll: two charges push with 8 mN when 5 cm apart. What is the push at 10 cm? At 2.5 cm?</p><p>Twice as far: 8 ÷ 4 = 2 mN. Half as far: 8 × 4 = 32 mN. Halving the distance quadruples the force.</p>', null, 'try'],
    ['hist', 'history', 1.2, 'A little history', 'From amber to Coulomb', '<p>Rubbed amber (Greek <i>elektron</i>) picks up straw. In 1600 William Gilbert called such materials <i>electricus</i>, "like amber."</p><p>Joseph Priestley guessed the inverse square in 1767. Charles-Augustin de Coulomb measured it with a twisting wire, a torsion balance, in 1785, though historians argue over how well his device could really show it.</p>'],
    ['hist', 'break', 1.3, 'Where the picture stops', 'Big flat plates', '<p>The inverse square is for small charges. Spread charge over two big flat plates and the field between them is the same strength everywhere: it doesn\'t fade with distance.</p><p>That even field is how a capacitor stores energy. And once charges move, they make magnetism too (812).</p>'],
    ['hist', 'names', 1.1, 'Now the real names', 'Coulomb\'s law', '<p><b>Charge</b> is measured in coulombs. The push between two charges is <b>Coulomb\'s law</b>: F = k q₁ q₂ ÷ r², an <b>inverse-square law</b>. The push per unit charge at a spot is the <b>electric field</b>, shown by <b>field lines</b>. Electric height is <b>voltage</b> (volts), and lines of equal voltage are <b>equipotentials</b>. The charge shift in neutral paper is <b>polarization</b>.</p>']
  ],
  sheets: [['rub', '810A'], ['field', '810B'], ['hist', '810C']],
  prac: [
    ['Two charges repel with 0.9 N when 10 cm apart. What is the force at 30 cm?', ['30 cm is 3 times as far.', 'Inverse square: divide by 3² = 9.', '0.9 ÷ 9 = <b>0.1 N</b>.']],
    ['Keep the distance at 10 cm but double one of the charges. What is the force now?', '<b>1.8 N.</b> The force is proportional to each charge, so doubling one doubles it.'],
    ['An electric field has strength 500 N/C. What force acts on a 2 µC charge placed in it?', '<b>0.001 N (1 mN).</b> F = qE = 0.000002 × 500.']
  ],
  names: [['The stuff that pushes and pulls', 'Electric charge, in coulombs (C).'], ['Push between two charges', 'Coulomb\'s law, F = k q₁ q₂ ÷ r².'], ['Falls as 1 ÷ distance²', 'An inverse-square law.'], ['Push per charge at a spot', 'The electric field, in N/C.'], ['Electric "height"', 'Voltage (potential), in volts.'], ['Lines of equal voltage', 'Equipotentials.'], ['Charge shifting inside a neutral object', 'Polarization.']],
  sources: [
    ['APS News: June 1785, Coulomb measures the electric force', 'https://www.aps.org/apsnews/2016/06/coulomb-measures-electric-force'],
    ['Coulomb\'s law: Priestley\'s 1767 conjecture, and doubts about the torsion balance', 'https://en.wikipedia.org/wiki/Coulomb%27s_law'],
    ['William Gilbert, De Magnete (1600), and the word electricus', 'https://en.wikipedia.org/wiki/William_Gilbert_(physicist)'],
    ['Maloney et al. (2001): the Conceptual Survey of Electricity and Magnetism', 'https://mycourses.aalto.fi/pluginfile.php/1975489/mod_resource/content/1/Maloney_CSEM.pdf'],
    ['Students\' understanding of the inverse-square law in electrostatics (SPC 2021)', 'https://indico.cern.ch/event/973315/papers/4338490/files/10780-SPC2021%20article%2084%20Students%E2%80%99%20Understanding%20of%20the%20Inverse%20Square%20Law%20in%20Electrostatics%20(Sep%20ver).pdf']
  ],
  outro: 'Next door: 811 Loops that carry current sets charge moving round a circuit, 812 Moving charge makes magnets finds magnetism in moving charge, and 503 Surfaces over a map drew the contour lines that voltage borrows.'
};
buildPage(PAGE);
