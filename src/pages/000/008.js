/* ---------- 008 How big, how long, how heavy: scenes ---------- */
const S = {};
/* ONE SETUP for the whole page. Every number a scene, a readout, a card or an answer shows comes from these. */
const POSTS = 12;                                               /* the Remember question */
const PIER = 12, ROD = 1, STEP = .5, MATE = .75;                /* metres: the pier, the agreed rod, the dockhand's step, the mate's step */
const RODS = PIER / ROD, DN = PIER / STEP, MN = PIER / MATE;    /* 12 rods; 24 of his steps; 16 of the mate's */
const RATIO = MATE / STEP, TEMPT = DN * RATIO;                  /* 1.5 times as long; 36 is the tempting wrong answer */
const CM = 100, MM = 10, KM = 1000, EDGE = 10;                  /* 1 m = 100 cm; 1 cm = 10 mm; 1 km = 1000 m; the litre crate is 10 cm each way */
const FOOT = .3048, NMI = 1852;                                 /* metres in a foot and in a nautical mile (both exact) */
const PIER_CM = PIER * CM, PIER_MM = PIER * CM * MM, PIER_FT = PIER / FOOT;   /* 1200; 12000; 39.37 */
const NM = 12, HRS = 1.5, KN = NM / HRS, KMH = KN * NMI / KM;   /* 12 nautical miles in 1.5 h: 8 knots, 14.8 km/h */
const GLASS = 28, KFT = 47, KIN = 3, KNOT_M = (KFT + KIN / 12) * FOOT;  /* a 28 s glass; knots 47 ft 3 in apart (14.4 m): one common form */
const SLIP_MIN = 50, T0 = 9 * 60 + 40, DUR = 2.5 * 60, T1 = T0 + DUR, SLIP = T0 + 2 * 60 + SLIP_MIN;   /* minutes after midnight: 9:40 start; 12:10 end; 12:30 is the slip (2.5 read as 2 h 50) */
const FUEL_KG = 2000, KG_L = .8, FUEL_L = FUEL_KG / KG_L, FUEL_BAD = FUEL_KG * KG_L;   /* 2500 litres; the meaningless 1600 */
const NEED_KG = 22300, LB_KG = .45359237, LOAD_KG = NEED_KG * LB_KG, LOAD_R = Math.round(LOAD_KG / 100) * 100;   /* the 22,300 figure was read as pounds: about 10,100 kg aboard */
const D_KG = .803, D_LB = 1.77;                                 /* the fuel's weight per litre, in kg and in pounds */
const QUAD = 10000000, C_LIGHT = 299792458, HOUR_S = 3600;     /* the 1791 metre is 1/QUAD of pole to equator; light's speed in m/s (1983); seconds in an hour */
const FERRY_H = 1.5;                                            /* practice 2: 1 h 30 min */
const ROPE = 3.47, MARKS = [1, .1, .01];                        /* a rope end (made-up) read on metre, 10 cm and 1 cm marks */
const PLANK = 2.4, CRATE_CM = 30, FERRY_NM = 18, WALL_POSTS = 15, WALL_GAP = 2;   /* the three practice problems */
const PLANK_CM = Math.round(PLANK * CM);
const near = (x, m) => Math.round(x / m) * m;
const FEET = [.84, 1.14, 1, .78, 1.2, .92, 1.06, .82, 1.16, .9, 1.04, .8, 1.1, .96, 1.22, .86], MEN = FEET.length;   /* made-up foot lengths: a drawing, not data */
const NB = '\u00a0';                                           /* a space that does not break a line */
const th = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');                       /* 12000 -> 12,000 */
const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;            /* minutes after midnight -> 9:40 */
const sx = u => `<tspan text-decoration="line-through" stroke="none" fill="var(--no)">${u}</tspan>`;   /* a cancelled unit */
function wrap(t, max) { if (!max || t.includes('<')) return [t]; const out = []; let line = ''; t.split(' ').forEach(w => { if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }); if (line) out.push(line); return out; }
/* stacked, wrapped lines: items are [text, colour, appears-at]; room is kept for all of them so nothing jumps; text with markup is not wrapped */
function para(p, x, y, items, max, size, lh) {
  let s = '', yy = y;
  items.forEach(([t, c, at]) => { wrap(t, max).forEach(ln => { if (p > at) s += txt(x, yy, ln, {size, fill: c, op: clamp((p - at) / .08)}); yy += lh; }); yy += lh * .3; });
  return s;
}
const board = (x, y, w, h, c, label, size, fill) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="5" fill="var(--card)" stroke="${c}" stroke-width="1.6"/>` + txt(x + w / 2, y + h * .72, label, {anchor: 'middle', size, fill});

/* a measuring rod (one-off; a kit candidate): top-left x, y; w long, h tall; end ticks and a half-way tick; tint colours the first half */
function rod(x, y, w, h, o = {}) {
  const c = o.hi ? 'var(--amt)' : 'var(--ink)';
  let g = `<g${o.op != null && o.op < 1 ? ` opacity="${o.op.toFixed(2)}"` : ''}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="var(--wood)" fill-opacity=".32" stroke="${c}" stroke-width="1.4"/>`;
  if (o.tint) g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w / 2)}" height="${f1(h)}" fill="var(--amt)" fill-opacity=".45"/>`;
  return g + seg(x + w / 2, y, x + w / 2, y + h * .65, c, 1) + seg(x, y - 3, x, y + h + 3, c, 1.4) + seg(x + w, y - 3, x + w, y + h + 3, c, 1.4) + '</g>';
}
/* a ruler from x0 to x1 covering values a..b, a tick every `each`, longer every `big` ticks; o.t0..o.t1 limit where ticks are drawn */
function ruler(x0, x1, y, h, a, b, each, o = {}) {
  const X = v => x0 + (x1 - x0) * (v - a) / (b - a);
  let g = `<rect x="${f1(x0)}" y="${f1(y)}" width="${f1(x1 - x0)}" height="${f1(h)}" fill="var(--wood)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.4"/>`;
  for (let i = Math.ceil(Math.max(a, o.t0 != null ? o.t0 : a) / each - 1e-9); i * each <= Math.min(b, o.t1 != null ? o.t1 : b) + 1e-9; i++) {
    const big = o.big && i % o.big === 0;
    g += seg(X(i * each), y, X(i * each), y + h * (big ? .62 : .4), 'var(--ink)', big ? 1.3 : .8);
  }
  return {g, X};
}
/* a sand glass: f is the share of sand still in the top half */
function glass(cx, cy, h, f) {
  const w = h * .55, t = cy - h / 2, b = cy + h / 2;
  return `<path d="M${f1(cx - w / 2 * f)} ${f1(cy - f * h / 2)}L${f1(cx + w / 2 * f)} ${f1(cy - f * h / 2)}L${f1(cx)} ${f1(cy)}Z M${f1(cx - w / 2 * (1 - f))} ${f1(b)}L${f1(cx + w / 2 * (1 - f))} ${f1(b)}L${f1(cx)} ${f1(b - (1 - f) * h / 2)}Z" fill="var(--amt)" fill-opacity=".6"/>`
    + `<path d="M${f1(cx - w / 2)} ${f1(t)}L${f1(cx + w / 2)} ${f1(t)}L${f1(cx)} ${f1(cy)}L${f1(cx + w / 2)} ${f1(b)}L${f1(cx - w / 2)} ${f1(b)}L${f1(cx)} ${f1(cy)}Z" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>`
    + seg(cx - w / 2 - 3, t, cx + w / 2 + 3, t, 'var(--ink)', 2.4) + seg(cx - w / 2 - 3, b, cx + w / 2 + 3, b, 'var(--ink)', 2.4);
}
/* a foot mark, heel on the left, toe on the right */
const foot = (x, y, w, h) => `<path d="M${f1(x + h * .4)} ${f1(y)}L${f1(x + w * .62)} ${f1(y + h * .05)}Q${f1(x + w)} ${f1(y)} ${f1(x + w)} ${f1(y + h * .5)}Q${f1(x + w)} ${f1(y + h)} ${f1(x + w * .62)} ${f1(y + h * .95)}L${f1(x + h * .4)} ${f1(y + h)}Q${f1(x)} ${f1(y + h)} ${f1(x)} ${f1(y + h * .5)}Q${f1(x)} ${f1(y)} ${f1(x + h * .4)} ${f1(y)}Z" fill="var(--wood)" fill-opacity=".4" stroke="var(--ink)" stroke-width="1.3"/>`;

/* ===== sheet A: the pier (hook, unit, guess, reveal) ===== */
/* the pier from the side: water, a deck strip, legs every 2 m, a start post and an end post */
function deck(W, H, p, dyf = .56) {
  const n = W < 520, L = n ? 26 : 44, R = W - (n ? 52 : 84), sc = (R - L) / PIER, dy = H * dyf, dh = n ? 18 : 26, leg = n ? 30 : 56, ph = n ? 22 : 44;
  let g = HB.water(W, dy + dh + leg * .7, H, p * 4, 2);
  g += `<rect x="${f1(L - 12)}" y="${f1(dy)}" width="${f1(W - 8 - L + 12)}" height="${dh}" fill="var(--wood)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.5"/>`;
  for (let i = 0; i <= PIER / 2; i++) g += seg(L + i * 2 * sc, dy + dh, L + i * 2 * sc, dy + dh + leg, 'var(--ink)', 1.4, '', .7);
  g += HB.post(L, dy - ph, dy + dh, n ? 10 : 16) + HB.post(R, dy - ph, dy + dh, n ? 10 : 16);
  return {g, n, L, R, sc, dy, dh, ph};
}
/* a row of equal step cells along the pier: `count` cells of `w` metres; `shown` of them drawn */
function row(L, sc, y, h, w, count, shown, col) {
  let g = '';
  for (let i = 0; i < Math.min(count, shown); i++) g += `<rect x="${f1(L + i * w * sc)}" y="${f1(y)}" width="${f1(w * sc)}" height="${f1(h)}" fill="${col}" fill-opacity="${i % 2 ? .3 : .5}" stroke="var(--ink)" stroke-width="1"/>`;
  return g;
}

function pHook(W, H, p) {
  const D = deck(W, H, p, .6), {n, L, R, sc, dy, dh} = D, k = Math.round(clamp(p / .8) * DN), s = n ? 64 : 120, fy = dy + dh * .45, top = fy - s * 1.1, bw = n ? 46 : 82, bh = n ? 28 : 48, by = top - bh - 10;
  let g = D.g;
  for (let i = 0; i < k; i++) g += `<ellipse cx="${f1(L + (i + .5) * STEP * sc)}" cy="${f1(dy + dh / 2 + (i % 2 ? 3 : -3))}" rx="${n ? 2.4 : 4.5}" ry="${n ? 3.2 : 6}" fill="var(--amt)" fill-opacity=".65"/>`;
  const x = L + k * STEP * sc, xm = R + (n ? 26 : 40), done = k === DN;
  g += HB.dockhand(xm, fy, s, 0, {col: 'var(--quiet)'}) + HB.dockhand(x, fy, s, k * .5);
  g += board(x - bw / 2, by, bw, bh, 'var(--amt)', k, n ? 18 : 32, 'var(--amt)');
  if (done) { const mw = n ? 78 : 130; g += board(W - 6 - mw, by - bh - 8, mw, bh, 'var(--quiet)', `${DN} what?`, n ? 15 : 26, 'var(--ink)'); }
  g += txt(L, H * .08, 'the new dockhand paces the pier, counting his steps', {size: n ? 12 : 18, fill: 'var(--quiet)'}) + txt(L, dy - D.ph - 8, 'start', {anchor: 'middle', size: n ? 11 : 15, fill: 'var(--quiet)'});
  const ly = dy + dh + (n ? 44 : 76), lf = n ? 11 : 15;   /* names under the deck, on two rows so they never meet */
  g += txt(x, ly, 'dockhand', {anchor: 'middle', size: lf, fill: 'var(--ink)'}) + txt(W - 6, ly + (n ? 15 : 22), 'harbor master', {anchor: 'end', size: lf, fill: 'var(--quiet)'});
  return {svg: g, read: cell('Steps', k, true) + cell('Length', '?') + cell('Counted in', 'his steps') + cell('For you?', '?'),
    label: `The dockhand paces the pier counting his own steps; after ${k} steps ${done ? `the harbor master asks "${DN} what?"` : 'he is still walking'}.`};
}
function pUnit(W, H, p) {
  const D = deck(W, H, p, .58), {n, L, R, sc, dy, dh} = D, k = clamp(p / .8) * RODS, rh = n ? 11 : 20, kk = Math.min(RODS, Math.floor(k + 1e-9)), fs = n ? 12 : 18;
  let g = D.g;
  for (let i = 0; i < RODS; i++) {
    const f = clamp(k - i); if (f <= 0) break;
    g += rod(L + i * ROD * sc, dy + (dh - rh) / 2 - (1 - ease(f)) * 40, ROD * sc, rh, {op: f, tint: i === 0});
    if (f > .5) g += txt(L + (i + .5) * ROD * sc, dy - 10, i + 1, {anchor: 'middle', size: n ? 11 : 16, fill: 'var(--amt)'});
  }
  g += txt(L, dy - D.ph - 8, '0', {anchor: 'middle', size: n ? 12 : 17, fill: 'var(--ink)'});
  if (kk === RODS) g += HB.bracket(L, R, dy - D.ph - (n ? 40 : 56), `${RODS} rods = ${PIER} m`, {size: n ? 13 : 19});
  g += txt(L, H * .08, `one rod = ${ROD} metre (m)`, {size: fs, fill: 'var(--ink)'}) + txt(L, H * .08 + (n ? 18 : 28), 'his step = half a rod (the shaded half)', {size: fs, fill: 'var(--amt)'});
  return {svg: g, read: cell('Rods laid', kk) + cell('Pier', kk === RODS ? `${PIER} m` : '…', true) + cell('His step', `${STEP / ROD} rod`) + cell('His steps', kk === RODS ? DN : '…'),
    label: `${kk} rods of ${ROD} metre laid end to end from the zero post; ${kk === RODS ? `${RODS} rods cover the pier, ${PIER} m, which is ${DN} of his half-rod steps` : 'still laying rods'}.`};
}
function pRows(W, H, p, G, step) {
  const rev = step === 'reveal', n = W < 520, L = n ? 26 : 44, R = W - (n ? 52 : 84), sc = (R - L) / PIER, fs = n ? 12 : 17;
  const ch = clamp(H * (rev ? .09 : .1), 14, 34), yA = H * (rev ? .3 : .38), yB = H * (rev ? .6 : .68);
  const k = rev ? clamp(p / .75) : 0, m = Math.round(k * MN), done = m === MN, gv = G && G['008-stride'];
  let s = rev ? '' : HB.bracket(L, R, H * .2, 'the same pier', {col: 'var(--quiet)', size: fs});
  s += txt(L, yA - 9, `the dockhand: ${DN} steps`, {size: fs, fill: 'var(--amt)'}) + row(L, sc, yA, ch, STEP, DN, DN, 'var(--amt)') + txt(R + (n ? 6 : 10), yA + ch * .85, DN, {size: n ? 20 : 30, fill: 'var(--amt)'});
  s += txt(L, yB - 9, rev ? `the mate: ${MN} steps` : 'the mate: ? steps', {size: fs, fill: 'var(--fam)'});
  if (rev) s += row(L, sc, yB, ch, MATE, MN, m, 'var(--fam)');
  else {
    s += row(L, sc, yB, ch, MATE, 1, 1, 'var(--fam)') + `<rect x="${f1(L + MATE * sc)}" y="${f1(yB)}" width="${f1(R - L - MATE * sc)}" height="${f1(ch)}" fill="none" stroke="var(--fam)" stroke-width="1.4" stroke-dasharray="5 4"/>` + txt((L + MATE * sc + R) / 2, yB + ch * .8, '?', {anchor: 'middle', size: fs + 3, fill: 'var(--fam)'});
    s += txt(L, yB + ch + (n ? 15 : 22), `one mate's step = ${RATIO} dockhand steps`, {size: fs - 1, fill: 'var(--fam)'});
  }
  s += txt(R + (n ? 6 : 10), yB + ch * .85, rev ? m : '?', {size: n ? 20 : 30, fill: 'var(--fam)'});
  if (rev) {
    s += HB.bracket(L, R, yA + ch + 10, `${DN} × ${STEP} m = ${PIER} m`, {below: true, col: 'var(--amt)', size: fs});
    if (done) s += HB.bracket(L, R, yB + ch + 10, `${MN} × ${MATE} m = ${PIER} m`, {below: true, col: 'var(--fam)', size: fs}) + txt(W / 2, H * .13, 'a longer unit needs fewer copies', {anchor: 'middle', size: n ? 13 : 20, fill: 'var(--ink)'});
    if (done && gv && gv !== String(MN)) {
      const reach = fmt(+gv * MATE), lines = n ? [`${gv} of the mate's steps`, `would reach ${reach} m. The pier is ${PIER} m.`] : [`${gv} of the mate's steps would reach ${reach} m. The pier is ${PIER} m.`];
      lines.forEach((t, i) => s += txt(W / 2, H * .9 + i * (n ? 16 : 24), t, {anchor: 'middle', size: n ? 12 : 17, fill: 'var(--no)'}));
    }
  }
  return {svg: s, read: rev ? cell('Dockhand', `${DN}×${STEP} m`) + cell('Mate', `${m}×${MATE} m`) + cell('Pier', done ? `${PIER} m` : '…') + cell('Longer unit', 'fewer', true)
    : cell('Dockhand', `${DN} steps`) + cell("Mate's step", `${RATIO} times`) + cell("Mate's steps", '?', true) + cell('Pier', 'same'),
    label: rev ? `The mate's ${m} steps of ${MATE} m fill the same pier as the dockhand's ${DN} steps of ${STEP} m: both make ${PIER} m.` : `The dockhand's ${DN} steps cover the pier; the mate's step is ${RATIO} times as long, and the number of his steps is the question.`};
}
S.pier = (W, H, step, p, G) => ({hook: pHook, unit: pUnit, guess: pRows, reveal: pRows}[step])(W, H, p, G, step);

/* ===== sheet B: agreeing, the metric family, converting, speed ===== */
function uAgree(W, H, p) {
  const n = W < 520, xa = n ? 18 : 36, xb = W - xa, tot = FEET.reduce((a, b) => a + b, 0), ry = H * .3, rh = n ? 22 : 54, fs = n ? 12 : 17, k = clamp(p / .5) * MEN, kk = Math.floor(k + 1e-9);
  let s = txt(xa, H * .09, `${MEN} left feet, heel to toe`, {size: fs + 1}) + txt(xa, H * .09 + (n ? 16 : 24), '(a drawing, not data)', {size: fs - 1, fill: 'var(--quiet)'}), x = xa;
  FEET.forEach((f, i) => {
    const w = f / tot * (xb - xa), a = clamp(k - i);
    if (a > 0) s += `<g opacity="${a.toFixed(2)}">` + foot(x + 1, ry - (1 - ease(a)) * 30, w - 2, rh) + '</g>' + (a > .6 ? txt(x + w / 2, ry + rh + (n ? 12 : 18), i + 1, {anchor: 'middle', size: n ? 9 : 13, fill: 'var(--quiet)'}) : '');
    x += w;
  });
  const done = kk >= MEN;
  if (done) s += HB.bracket(xa, xb, ry + rh + (n ? 38 : 56), 'one rood', {size: n ? 13 : 18});
  const k2 = ease((p - .56) / .2);
  if (k2 > 0) {
    const cy = H * .64, cw = n ? 92 : 170, ch = n ? 34 : 64, cx = xa + 8;
    s += `<g opacity="${k2.toFixed(2)}">` + HB.post(cx + cw / 2, cy + ch, cy + ch + (n ? 44 : 90), 14) + `<rect x="${f1(cx)}" y="${f1(cy)}" width="${cw}" height="${ch}" rx="5" fill="var(--card)" stroke="var(--amt)" stroke-width="1.8"/>` + rod(cx + 10, cy + ch / 2 - (n ? 6 : 10), cw - 20, n ? 12 : 20) + dot(cx + cw, cy + ch / 2, 'var(--amt)', n ? 4 : 6) + `</g>`;
    s += para(1, cx + cw + (n ? 16 : 28), cy + (n ? 14 : 20), [['one agreed rod, kept safe in a case: copy it and strangers get the same number', 'var(--amt)', 0]], n ? 28 : 32, fs, n ? 16 : 24).replace(/<text /g, `<text opacity="${k2.toFixed(2)}" `);
  }
  return {svg: s, read: cell('Left feet', Math.min(kk, MEN)) + cell('Lengths', 'all differ') + cell('Lined up', done ? 'one rood' : '…', true) + cell('Better', k2 > .5 ? 'one rod' : '…'),
    label: `${Math.min(kk, MEN)} men's left feet of different lengths in a row, heel to toe, make one rood (a drawing, not data); an agreed rod kept in a case lets strangers get the same number.`};
}
function uDefs(W, H, p) {
  const n = W < 520, xa = n ? 16 : 36, rh = H * .31, wc = n ? 38 : 64, items = [
    ['1791', `the metre declared to be 1/${th(QUAD)} of the way from the North Pole to the equator, through Paris`, 'var(--amt)'],
    ['1983', `the metre fixed by the speed of light: how far light goes in empty space in 1/${th(C_LIGHT)} of a second`, 'var(--rate)'],
    ['2019', 'the kilogram, once set by a metal cylinder, now set by a constant of nature', 'var(--fam)']];
  let s = '';
  items.forEach(([yr, t, c], i) => {
    const a = i === 0 ? 1 : ease((p - i * .27) / .2); if (a <= 0) return;
    const y = H * .03 + i * rh, ix = xa, iy = y + 8;
    s += `<g opacity="${a.toFixed(2)}">`;
    if (i === 0) s += `<path d="M${f1(ix + 4)} ${f1(iy)}A${wc} ${wc} 0 0 1 ${f1(ix + 4 + wc)} ${f1(iy + wc)}" fill="none" stroke="${c}" stroke-width="2.4"/>` + seg(ix + 4, iy, ix + 4, iy + wc, 'var(--quiet)', 1, '3 3') + seg(ix + 4, iy + wc, ix + 4 + wc, iy + wc, 'var(--quiet)', 1, '3 3') + dot(ix + 4 + wc * .707, iy + wc * (1 - .707), c, n ? 3.5 : 5);
    else if (i === 1) s += `<path d="M${f1(ix)} ${f1(iy + wc / 2)}q${f1(wc / 8)} ${f1(-wc / 3)} ${f1(wc / 4)} 0t${f1(wc / 4)} 0t${f1(wc / 4)} 0t${f1(wc / 4)} 0" fill="none" stroke="${c}" stroke-width="2.4"/>` + `<path d="M${f1(ix + wc - 7)} ${f1(iy + wc / 2 - 7)}L${f1(ix + wc + 4)} ${f1(iy + wc / 2)}L${f1(ix + wc - 7)} ${f1(iy + wc / 2 + 7)}" fill="none" stroke="${c}" stroke-width="2.4"/>`;
    else s += `<rect x="${f1(ix + wc * .12)}" y="${f1(iy + wc * .2)}" width="${f1(wc * .6)}" height="${f1(wc * .7)}" rx="4" fill="var(--wood)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.4"/>` + seg(ix, iy + wc * .1, ix + wc * .85, iy + wc, c, 3) + seg(ix + wc * .85, iy + wc * .1, ix, iy + wc, c, 3);
    const tx = xa + wc + (n ? 18 : 30);
    s += txt(tx, y + (n ? 24 : 34), yr, {size: n ? 20 : 32, fill: c}) + para(1, tx, y + (n ? 44 : 62), [[t, 'var(--ink)', 0]], n ? 38 : 50, n ? 12 : 17, n ? 16 : 24);
    s += '</g>';
  });
  return {svg: s, read: cell('1791', 'the Earth') + cell('1983', 'light') + cell('2019', 'a constant', true) + cell('Once metal', 'kilogram'),
    label: 'Three steps in how units are fixed: 1791 the metre from the size of the Earth, 1983 the metre from the speed of light, 2019 the kilogram from a constant of nature.'};
}
function uMetric(W, H, p) {
  const n = W < 520, xa = n ? 20 : 40, xb = W - xa, rh = n ? 18 : 34, fs = n ? 11 : 16, y = [H * (n ? .15 : .11), H * (n ? .32 : .3), H * (n ? .49 : .49)];
  const k = [1, ease((p - .22) / .2), ease((p - .44) / .2)], kc = ease((p - .58) / .2);
  const specs = [[0, CM, MM, `1 metre = ${CM} cm`, '1 m'], [0, MM, 1, `the first ${MM} cm, zoomed: ticks are 1 cm`, `${MM} cm`], [0, 1, 1 / MM, `the first 1 cm, zoomed: ticks are 1 mm`, '1 cm']];
  let s = '';
  specs.forEach(([a, b, each, lab, endl], i) => {
    if (k[i] <= 0) return;
    const R = ruler(xa, xb, y[i], rh, a, b, each, {big: 5});
    s += `<g opacity="${k[i].toFixed(2)}">` + txt(xa + 8, y[i] - 8, lab, {size: fs + 1, fill: i === 0 ? 'var(--ink)' : 'var(--rate)'}) + R.g + txt(xb, y[i] + rh + (n ? 14 : 20), endl, {anchor: 'end', size: fs, fill: 'var(--quiet)'}) + txt(xa + 8, y[i] + rh + (n ? 14 : 20), '0', {size: fs, fill: 'var(--quiet)'}) + '</g>';
    if (i > 0) { const prev = ruler(xa, xb, y[i - 1], rh, specs[i - 1][0], specs[i - 1][1], specs[i - 1][2]).X(specs[i][1]); s += seg(xa, y[i - 1] + rh, xa, y[i], 'var(--rate)', 1, '4 3', k[i] * .8) + seg(prev, y[i - 1] + rh, xb, y[i], 'var(--rate)', 1, '4 3', k[i] * .8); }
  });
  if (k[2] > .5) s += txt(xa, y[2] + rh + (n ? 40 : 58), `so 1 m = ${CM} cm = ${th(CM * MM)} mm, and 1 km = ${th(KM)} m`, {size: n ? 12 : 18, fill: 'var(--amt)', op: k[2]});
  if (kc > 0) {
    const cs = n ? 56 : 104, cx = xa + 4, cy = H * .96 - cs - (n ? 4 : 6);
    s += `<g opacity="${kc.toFixed(2)}">` + HB.crate(cx, cy, cs) + txt(cx + cs / 2, cy - 8, `${EDGE} cm`, {anchor: 'middle', size: fs + 1, fill: 'var(--quiet)'});
    s += para(1, cx + cs + (n ? 14 : 28), cy + (n ? 18 : 26), [[`${th(EDGE ** 3)} cubes of 1 cm = one litre (L); a litre of water weighs about 1 kilogram (kg)`, 'var(--ink)', 0]], n ? 30 : 34, n ? 12 : 17, n ? 16 : 25) + '</g>';
  }
  return {svg: s, read: cell('1 m', `${CM} cm`) + cell('1 cm', `${MM} mm`) + cell('1 m', `${th(CM * MM)} mm`) + cell('1 km', `${th(KM)} m`, true),
    label: `A metre ruler zooms into centimetres and millimetres: 1 m is ${CM} cm and ${th(CM * MM)} mm; a crate ${EDGE} cm each way holds ${th(EDGE ** 3)} cubic centimetres, one litre.`};
}
function uConvert(W, H, p) {
  const n = W < 520, xa = n ? 18 : 40, xb = W - (n ? 82 : 140), bw = xb - xa, bh = n ? 20 : 36, gap = n ? 58 : 96, y0 = H * .14, k = clamp(p / .5), fs = n ? 11 : 16;
  const rows = [['in metres', PIER / ROD, ROD, 'm', c => th(Math.round(c))], ['in centimetres', PIER_CM, 1 / CM, 'cm', c => th(Math.round(c))], ['in feet', PIER_FT, FOOT, 'ft', c => fmt(c)]];
  let s = `<defs><pattern id="cmh" width="3" height="${bh}" patternUnits="userSpaceOnUse"><line x1="1" y1="0" x2="1" y2="${bh}" stroke="var(--ink)" stroke-width="1"/></pattern></defs>`;
  rows.forEach(([lab, count, u, un, f], i) => {
    const y = y0 + i * gap, cnt = count * k, wpx = u * bw / PIER;
    s += txt(xa, y - 9, lab, {size: fs + 1, fill: 'var(--quiet)'}) + `<rect x="${f1(xa)}" y="${f1(y)}" width="${f1(bw)}" height="${bh}" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`;
    if (un === 'cm') s += `<rect x="${f1(xa)}" y="${f1(y)}" width="${f1(bw * k)}" height="${bh}" fill="url(#cmh)" opacity=".7"/>` + txt(xa + bw / 2, y + bh + (n ? 13 : 19), 'too many to draw one by one', {anchor: 'middle', size: fs - 1, fill: 'var(--quiet)'});
    else for (let j = 0; j * wpx < bw * k - .01; j++) s += `<rect x="${f1(xa + j * wpx)}" y="${f1(y)}" width="${f1(Math.min(wpx, bw - j * wpx))}" height="${bh}" fill="var(--amt)" fill-opacity="${j % 2 ? .22 : .42}" stroke="var(--ink)" stroke-width=".8"/>`;
    s += txt(xb + 10, y + bh * .78, `${f(cnt)} ${un}`, {size: n ? 13 : 22, fill: 'var(--amt)'});
  });
  const yf = y0 + 3 * gap - (n ? 12 : 4), on = p > .5, a = ease((p - .55) / .2) > .5, st = a ? sx : u => u, fz = n ? 13 : 21;
  if (on) {
    s += txt(xa, yf, `${PIER} ${st('m')} × ${CM} cm ÷ 1 ${st('m')} = ${th(PIER_CM)} cm`, {size: fz, op: ease((p - .5) / .1)});
    s += txt(xa, yf + (n ? 24 : 36), `${PIER} ${st('m')} ÷ ${FOOT} ${st('m')} per foot = ${fmt(PIER_FT)} feet`, {size: fz, op: ease((p - .5) / .1)});
    if (a) s += txt(xa, yf + (n ? 48 : 70), 'a foot is shorter than a metre, so the number must grow', {size: n ? 11 : 16, fill: 'var(--quiet)'});
  }
  return {svg: s, read: cell('Metres', `${PIER} m`) + cell('Centimetres', `${th(PIER_CM)}`) + cell('Millimetres', `${th(PIER_MM)}`) + cell('Feet', fmt(PIER_FT), true),
    label: `The same ${PIER} m pier counted in three units: ${PIER} metres, ${th(PIER_CM)} centimetres, ${fmt(PIER_FT)} feet. The metres cancel when you multiply by ${CM} cm over 1 m.`};
}
function uSpeed(W, H, p) {
  const n = W < 520, w = n ? 76 : 170, xa = n ? 24 : 44, xb = W - (n ? 22 : 40) - w, wy = H * (n ? .4 : .36), fs = n ? 12 : 17;
  const k1 = ease(clamp(p / .4)), x = lerp(xa, xb, k1), tg = clamp((p - .4) / .35), j = Math.floor(tg * KN + 1e-9), sd = (xb - xa) / (KN + .5);
  let s = HB.water(W, wy, H, p * 4, 2) + HB.bracket(xa, xb, H * (n ? .2 : .15), `${NM} nautical miles`, {col: 'var(--amt)', size: n ? 13 : 19});
  s += HB.bracket(xa, xb, wy + (n ? 30 : 50), `${HRS} hours`, {below: true, col: 'var(--rate)', size: n ? 13 : 19});
  if (p > .4) {
    s += seg(xb, wy + (n ? 8 : 12), xb - tg * (KN + .5) * sd * .98, wy + (n ? 8 : 12), 'var(--wood)', n ? 2.6 : 3.4);
    for (let i = 1; i <= j; i++) s += dot(xb - i * sd, wy + (n ? 8 : 12), 'var(--rate)', n ? 4 : 6);
    const gx = xb - (n ? 30 : 56), gh = n ? 34 : 64, gy = wy - (n ? 30 : 52);   /* the glass hangs low, clear of the bracket above */
    s += glass(gx, gy, gh, 1 - tg) + txt(gx + (n ? 18 : 30), gy + 4, `${GLASS} s`, {size: fs, fill: 'var(--amt)'});
  }
  s += `<g transform="translate(${f1(2 * x + w)} 0) scale(-1 1)">` + HB.ship(x, wy, w, {flag: 'blue'}) + '</g>';   /* mirrored: the bridge is aft, so the ship sails bow first */
  s += para(p, xa, wy + (n ? 66 : 108), [
    [`${NM} ÷ ${HRS} = ${KN} nautical miles per hour = ${KN} knots`, 'var(--rate)', .15],
    [`1 nautical mile = ${th(NMI)} m, so ${KN} knots = ${f1(KMH)} km/h`, 'var(--ink)', .3],
    [`log line: knots tied ${f1(KNOT_M)} m (${KFT} ft ${KIN} in) apart, in one common form, run out for ${GLASS} s`, 'var(--ink)', .45],
    [`${GLASS} s is about 1/${Math.round(HOUR_S / GLASS)} of an hour; ${f1(KNOT_M)} m is about 1/${Math.round(NMI / KNOT_M)} of a nautical mile`, 'var(--quiet)', .62]], n ? 44 : 60, n ? 12 : 17, n ? 16 : 25);
  return {svg: s, read: cell('Nautical', `${NM} miles`) + cell('Hours', HRS) + cell('Speed', `${KN} knots`, true) + cell('Km/h', f1(KMH)),
    label: `A ship goes ${NM} nautical miles in ${HRS} hours: ${KN} nautical miles per hour, ${KN} knots, which is ${f1(KMH)} km/h. On the log line ${j} knots have run out during the ${GLASS}-second glass.`};
}
S.units = (W, H, step, p) => ({agree: uAgree, defs: uDefs, metric: uMetric, convert: uConvert, speed: uSpeed}[step])(W, H, p);

/* ===== sheet C: checking ===== */
function cTry(W, H, p) {
  const n = W < 520, r = n ? Math.min(W * .2, H * .2) : Math.min(W * .21, H * .24), cx = n ? W / 2 : W * .27, cy = n ? H * .27 : H * .3;
  const k = ease(clamp(p / .75)), t = T0 + DUR * k, ang = m => m / 60 % 12 * 30, pt = (a, len) => [cx + len * Math.sin(a * Math.PI / 180), cy - len * Math.cos(a * Math.PI / 180)];
  let s = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>`;
  for (let i = 0; i < 12; i++) { const a = pt(i * 30, r * .9), b = pt(i * 30, r * (i % 3 ? .96 : .82)); s += seg(...a, ...b, 'var(--ink)', i % 3 ? 1.2 : 2.2); }
  [[0, '12'], [90, '3'], [180, '6'], [270, '9']].forEach(([a, l]) => { const q = pt(a, r * .7); s += txt(q[0], q[1] + 6, l, {anchor: 'middle', size: n ? 12 : 19, fill: 'var(--quiet)'}); });
  const a0 = ang(T0), a1 = ang(t), rr = r * .6, P0 = pt(a0, rr), P1 = pt(a1, rr);
  if (k > 0) s += `<path d="M${f1(cx)} ${f1(cy)}L${f1(P0[0])} ${f1(P0[1])}A${f1(rr)} ${f1(rr)} 0 ${(a1 - a0 + 360) % 360 > 180 ? 1 : 0} 1 ${f1(P1[0])} ${f1(P1[1])}Z" fill="var(--amt)" fill-opacity=".25" stroke="var(--amt)" stroke-width="1.4"/>`;
  s += seg(cx, cy, ...pt(ang(t), r * .5), 'var(--ink)', 3.4) + seg(cx, cy, ...pt(t % 60 * 6, r * .82), 'var(--ink)', 2) + dot(cx, cy, 'var(--ink)', 4) + dot(...P0, 'var(--amt)', 4);
  s += txt(cx, cy + r + (n ? 22 : 34), hm(Math.round(t)), {anchor: 'middle', size: n ? 18 : 30, fill: 'var(--amt)'});
  const extra = DUR % 60, whole = Math.floor(DUR / 60), tx = n ? 20 : W * .52, ty = n ? cy + r + 60 : H * .2, lh = n ? 21 : 34;
  if (k > 0) s += txt(cx, cy + r + (n ? 40 : 64), `shaded: ${whole}${NB}h ${extra}${NB}min`, {anchor: 'middle', size: n ? 12 : 17, fill: 'var(--amt)', op: Math.min(1, k * 4)});
  s += para(k, tx, ty, [[`${hm(T0)} + ${whole} h = ${hm(T0 + whole * 60)}`, 'var(--ink)', .2], [`+ ${extra} min = ${hm(T1)}`, 'var(--amt)', .6], [`not ${hm(SLIP)}: that reads ${DUR / 60} as ${whole}${NB}h${NB}${SLIP_MIN}${NB}min`, 'var(--no)', .85], ['clocks count in sixties: a habit thought to go back to Sumer and Babylon', 'var(--quiet)', .9]], n ? 40 : 30, n ? 13 : 18, lh);
  if (!n) s += HB.water(W, H * .92, H, p * 4, 2) + HB.ship(W * .08, H * .92, 190) + seg(W * .08 + 215, H * .92, W * .95, H * .92, 'var(--ink)', 2) + [0, 1, 2].map(i => HB.crate(W * .08 + 250 + i * 50, H * .92 - 46, 44)).join('') + HB.crate(W * .08 + 275, H * .92 - 92, 44);
  return {svg: s, read: cell('Starts', hm(T0)) + cell('Takes', `${DUR / 60} hours`) + cell('Now', hm(Math.round(t))) + cell('Finishes', k > .95 ? hm(T1) : '…', true),
    label: `A clock sweeps from ${hm(T0)} through ${DUR / 60} hours to ${hm(T1)}; reading ${DUR / 60} as ${whole} hours ${SLIP_MIN} minutes would wrongly give ${hm(SLIP)}.`};
}
function cFuel(W, H, p) {
  const n = W < 520, tw = n ? 100 : 190, hh = n ? 56 : 110, tx = n ? 16 : W * .08, ty = n ? H * .07 : H * .1, k = ease(p / .5), fs = n ? 13 : 20;
  const wt = n ? 84 : 160, xt = tx + tw + (n ? 40 : 100), yt = ty + hh * .92, ht = wt * .22, hx = xt + wt * .45, hy = ty + hh * .4;   /* a tug takes the fuel by hose */
  let s = `<rect x="${f1(tx)}" y="${f1(ty)}" width="${tw}" height="${hh}" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/>` + `<rect x="${f1(tx + 3)}" y="${f1(ty + hh - 3 - (hh - 6) * k)}" width="${tw - 6}" height="${f1((hh - 6) * k)}" rx="6" fill="var(--amt)" fill-opacity=".4"/>`;
  s += `<path d="M${f1(tx + tw)} ${f1(hy)}C${f1(tx + tw + (n ? 26 : 50))} ${f1(hy)} ${f1(hx)} ${f1(yt - ht - (n ? 30 : 60))} ${f1(hx)} ${f1(yt - ht)}" fill="none" stroke="var(--ink)" stroke-width="2.4"/>` + HB.ship(xt, yt, wt, {label: 'tug', mast: false}) + txt(tx + tw / 2, ty + hh / 2 + 6, `${th(Math.round(FUEL_L * k))} litres`, {anchor: 'middle', size: n ? 14 : 21});
  s += para(p, n ? 16 : W * .08, ty + hh + (n ? 40 : 70), [
    [`${th(FUEL_KG)} ${sx('kg')} ÷ ${KG_L} ${sx('kg')} per litre = ${th(FUEL_L)} litres`, 'var(--ink)', .2],
    [`${th(FUEL_KG)} kg × ${KG_L} kg per litre = ${th(FUEL_BAD)} kg × kg per litre?`, 'var(--no)', .4],
    [`a litre of this fuel weighs ${KG_L} kg, less than 1 kg, so you need more litres than kilograms: ${th(FUEL_L)} > ${th(FUEL_KG)}`, 'var(--rate)', .6]], n ? 36 : 46, fs, n ? 22 : 34);
  return {svg: s, read: cell('Fuel needed', `${th(FUEL_KG)} kg`) + cell('Fuel litre', `${KG_L} kg`) + cell('Litres', p > .3 ? th(FUEL_L) : '…', true) + cell('Other way', p > .55 ? 'nonsense' : '…'),
    label: `${th(FUEL_KG)} kg of fuel at ${KG_L} kg per litre needs ${th(FUEL_L)} litres: the kilograms cancel. Multiplying instead gives ${th(FUEL_BAD)} of kilograms times kilograms per litre, which means nothing.`};
}
function cGimli(W, H, p) {
  const n = W < 520, xa = n ? 18 : 40, bw = W - 2 * xa, bh = n ? 28 : 50, k = ease(p / .5), fs = n ? 12 : 18, y1 = H * .15, y2 = y1 + (n ? 70 : 120);
  let s = txt(xa, y1 - 10, `needed: ${th(NEED_KG)} kg`, {size: fs + 1}) + `<rect x="${f1(xa)}" y="${f1(y1)}" width="${f1(bw)}" height="${bh}" fill="var(--amt)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.4"/>`;
  s += txt(xa, y2 - 10, `aboard: about ${th(LOAD_R)} kg`, {size: fs + 1}) + `<rect x="${f1(xa)}" y="${f1(y2)}" width="${f1(bw)}" height="${bh}" fill="none" stroke="var(--quiet)" stroke-width="1.2" stroke-dasharray="5 4"/>` + `<rect x="${f1(xa)}" y="${f1(y2)}" width="${f1(bw * LOAD_KG / NEED_KG * k)}" height="${bh}" fill="var(--amt)" fill-opacity=".55" stroke="var(--ink)" stroke-width="1.4"/>`;
  if (k > .95) s += txt(xa + bw * LOAD_KG / NEED_KG + 12, y2 + bh * .7, 'less than half', {size: fs + 1, fill: 'var(--no)'});
  s += para(p, xa, y2 + bh + (n ? 36 : 58), [
    [`the same fuel: ${D_KG} kg per litre = ${D_LB} pounds per litre`, 'var(--ink)', .25],
    [`a pound is smaller (about ${fmt(LB_KG)} kg), so its number is bigger`, 'var(--rate)', .4],
    [`${th(NEED_KG)} pounds is only about ${th(LOAD_R)} kg`, 'var(--no)', .55],
    ['reports differ on who made the error', 'var(--ink)', .7]], n ? 42 : 56, n ? 12 : 18, n ? 18 : 28);
  return {svg: s, read: cell('Needed', `${th(NEED_KG)} kg`) + cell('Aboard', `${th(LOAD_R)} kg`, true) + cell('Pound/litre', D_LB) + cell('Kg/litre', D_KG),
    label: `The jet needed ${th(NEED_KG)} kg of fuel but had only about ${th(LOAD_R)} kg aboard, less than half, because ${D_LB} (pounds per litre) was used where ${D_KG} (kilograms per litre) was needed.`};
}
function cFuzz(W, H, p) {
  const n = W < 520, xa = n ? 16 : 36, xb = W - xa, a = 2.4, b = 4.1, X = v => lerp(xa, xb, (v - a) / (b - a)), ry = H * .13, rh = n ? 16 : 28, fs = n ? 12 : 17;
  const kr = ease(p / .15), kk = [ease((p - .15) / .2), ease((p - .38) / .2), ease((p - .6) / .2)], nm = ['metre marks', '10 cm marks', '1 cm marks'];
  const reads = MARKS.map(m => near(ROPE, m)), halves = MARKS.map(m => m / 2), top = H * .27, bl = H * (n ? .2 : .19);
  let d = `M${f1(xa)} ${f1(ry)}`; for (let x = xa; x <= X(ROPE) * kr + xa * (1 - kr); x += 4) d += `L${f1(x)} ${f1(ry + 3 * Math.sin(x / 9))}`;
  let s = txt(xa, ry - 16, `a rope end that is really ${ROPE} m (a made-up number)`, {size: fs, fill: 'var(--quiet)'}) + `<path d="${d}" fill="none" stroke="var(--wood)" stroke-width="${n ? 5 : 7}" stroke-linecap="round"/>` + (kr > .95 ? dot(X(ROPE), ry, 'var(--amt)', n ? 4 : 6) : '');
  MARKS.forEach((m, i) => {
    if (kk[i] <= 0) return;
    const y = top + i * bl, R = ruler(xa, xb, y, rh, a, b, m, {big: m === .01 ? 10 : 0, t0: m === .01 ? 3.2 : a, t1: m === .01 ? 3.75 : b});
    s += `<g opacity="${kk[i].toFixed(2)}">` + txt(xa, y - 8, `${nm[i]}: reads ${fmt(reads[i], 3)} m`, {size: fs}) + R.g + seg(X(ROPE), i === 0 ? ry : y - bl + rh + (n ? 36 : 40), X(ROPE), y + rh, 'var(--amt)', 1, '3 3', .6) + dot(X(reads[i]), y + rh, 'var(--amt)', n ? 4 : 6);
    s += HB.bracket(X(reads[i] - halves[i]), X(reads[i] + halves[i]), y + rh + (n ? 12 : 16), `off by up to ${fmt(halves[i], 3)} m`, {below: true, size: fs - 1}) + '</g>';
  });
  if (kk[2] > .8) s += para(1, xa, H * (n ? .88 : .89), [[`${fmt(reads[1], 3)} m = ${fmt(reads[1] * CM, 3)} cm, still good to only ${fmt(halves[1] * CM, 3)} cm`, 'var(--amt)', 0], ['the last rod never fits exactly', 'var(--quiet)', 0]], 60, n ? 12 : 17, n ? 16 : 24);
  return {svg: s, read: cell('Metre marks', `${fmt(reads[0], 3)} m`) + cell('10 cm marks', `${fmt(reads[1], 3)} m`) + cell('1 cm marks', `${fmt(reads[2], 3)} m`) + cell('Really', `${ROPE} m`, true),
    label: `A rope end of ${ROPE} m reads ${fmt(reads[0], 3)} m on metre marks, ${fmt(reads[1], 3)} m on 10 cm marks and ${fmt(reads[2], 3)} m on 1 cm marks, off by up to half a mark each time.`};
}
function cNames(W, H, p) {
  const n = W < 520, xa = n ? 14 : 36, top = H * .08, rh = n ? 26 : 44, rows = [['unit', 'the thing you count copies of'], ['measure', 'the count itself'], ['metric system', 'the ten-based family of units'], ['SI', "today's agreed set of units"], ['prefixes', 'centi-, milli-, kilo-'], ['conversion factor', 'a fraction equal to one'], ['compound unit', 'two units in one, like knots'], ['unit analysis', 'carry units through each step'], ['precision', 'how fine your marks are'], ['error', 'how far off a reading can be']];
  let s = '';
  rows.forEach(([a, b], i) => { const o = i === 0 ? 1 : ease((p - i * .07) / .12); s += txt(xa, top + i * rh + 16, `<tspan fill="var(--amt)">${a}</tspan>: ${b}`, {size: n ? 13 : 20, op: o}); });
  s += para(p, xa, top + 10 * rh + 24, [["NIST, the US standards institute, has a policy: a result is complete only with a statement of its uncertainty (how far off it may be)", 'var(--quiet)', .66]], n ? 44 : 56, n ? 12 : 17, n ? 16 : 26);
  return {svg: s, read: cell('Unit', 'the copy') + cell('Measure', 'the count') + cell('Rounded', 'always', true) + cell('Check with', 'the units'), label: 'The real names: unit, measure, metric system, SI, prefixes, conversion factor, compound unit, unit analysis, precision and error.'};
}
S.check = (W, H, step, p) => ({try: cTry, fuel: cFuel, gimli: cGimli, fuzz: cFuzz, names: cNames}[step])(W, H, p);
window.SCENES = S;

/* ---------- content ---------- */
const WH = Math.floor(DUR / 60), EXTRA = DUR % 60;               /* 2 h and 30 min in 2.5 hours */
const PAGE = {
  code: '008', title: 'How big, how long, how heavy', real: 'Units and measurement',
  intro: 'A measurement is a count of copies of a unit everyone agrees on. So the same thing gets a bigger number in a smaller unit, and a number with no unit says almost nothing.',
  remember: ['002', `${POSTS} posts stand in a row along the pier. How many gaps are there between neighboring posts?`, [[`${POSTS}`, 0], [`${POSTS - 1}`, 1], [`${POSTS + 1}`, 0]], `Count the gaps, not the posts: ${POSTS} posts have ${POSTS - 1} gaps. Measuring counts gaps too.`],
  cards: [
    ['pier', 'hook', 1.5, 'The scene', `${DN} what?`, `<p>A new dockhand paces the pier, counting his steps. At the far end he calls out, “${DN}!”</p><p>The harbor master asks, “${DN} what?” Measuring is counting copies of something. That something is the unit.</p>`],
    ['pier', 'unit', 1.4, 'The idea', 'Count the copies', `<p>To compare piers far apart, carry a rod and lay it end to end: no gaps, no overlap. Call the rod one metre (m).</p><p>Count the copies, like the gaps. ${RODS} rods cover the pier: ${PIER} m. His step is half a rod, so ${DN} steps.</p>`],
    ['pier', 'guess', 1, 'Your guess first', 'A longer step', `<p>Same pier. A mate's step is ${RATIO} times the dockhand's: how many mate steps?</p>`,
      {id: 'stride', correct: String(MN), opts: [[String(TEMPT), `${TEMPT} steps`], [String(MN), `${MN} steps`], [String(DN), `${DN} steps`]], ok: `Yes, ${MN}. A longer step means fewer steps: ${DN} ÷ ${RATIO} = ${MN}.`, no: `Not quite. It's ${MN}: a longer step means fewer steps. ${DN} ÷ ${RATIO} = ${MN}.`}],
    ['pier', 'reveal', 1.4, 'Fewer copies', 'Same pier, fewer steps', `<p>Steps × length of a step = length: ${DN} × ${STEP} m = ${PIER} m, and ${MN} × ${MATE} m = ${PIER} m.</p><p>The pier didn't change, so a bigger unit needs fewer copies: ${DN} ÷ ${RATIO} = ${MN}. A longer step feels like it should give a bigger number, so ${TEMPT} is a fair guess.</p>`],
    ['units', 'agree', 1.3, 'Agreeing', 'Whose foot?', `<p>Feet differ, so two harbors get two numbers. Agree on one length instead.</p><p>A woodcut in Jacob Köbel's surveying book, from the 1500s, shows a length called a rood: the left feet of ${MEN} men leaving church.</p>`],
    ['units', 'defs', 1.3, 'Agreeing', 'One metre for all', `<p>In 1791 France's National Assembly declared the metre one ten-millionth of the way from pole to equator.</p><p>Today the speed of light fixes the metre (since 1983), and a constant of nature the kilogram (mass, since 2019).</p>`],
    ['units', 'metric', 1.3, 'Metric', 'Tens all the way down', `<p>A centimetre (cm) is a hundredth of a metre, a millimetre (mm) a thousandth. So 1 m = ${CM} cm = ${th(CM * MM)} mm.</p><p>A ${EDGE} cm crate holds ${th(EDGE ** 3)} cubes of 1 cm: one litre (L), about a kilogram (kg) of water.</p>`],
    ['units', 'convert', 1.5, 'Converting', 'Same pier, new units', `<p>The pier is ${th(PIER_CM)} cm, ${th(PIER_MM)} mm, or ${fmt(PIER_FT)} feet (a foot is exactly ${FOOT} m). A smaller unit gives a bigger number.</p><p>To switch, multiply by a fraction equal to one: ${CM} cm over 1 m. The m's cancel: ${PIER} m × ${CM} cm ÷ 1 m = ${th(PIER_CM)} cm.</p>`],
    ['units', 'speed', 1.4, 'Units with “per”', 'Knots', `<p>A speed is distance per time. ${NM} nautical miles in ${HRS} hours is ${NM} ÷ ${HRS} = ${KN} nautical miles per hour, or ${KN} knots.</p><p>The name comes from a knotted rope let out behind a ship while a sand glass runs.</p>`],
    ['check', 'try', 1.2, 'Try it', `${DUR / 60} hours`, `<p>Before you scroll: a ship starts unloading at ${hm(T0)} and needs ${DUR / 60} hours. When does it finish?</p><p>Clocks count in sixties, not tens, so ${DUR / 60 % 1} hour is ${EXTRA} minutes. ${hm(T0)} + ${WH} h = ${hm(T0 + WH * 60)}, plus ${EXTRA} min = <b>${hm(T1)}</b>, not ${hm(SLIP)}.</p>`, null, 'try'],
    ['check', 'fuel', 1.4, 'Checking', 'Let the units check you', `<p>A tug needs ${th(FUEL_KG)} kg of fuel at ${KG_L} kg per litre (made up). How many litres?</p><p>Carry the units: ${th(FUEL_KG)} kg ÷ ${KG_L} kg per litre = ${th(FUEL_L)} litres. The kg cancel. Multiply instead and you get “kg times kg per litre”: nonsense.</p>`],
    ['check', 'gimli', 1.3, 'When it goes wrong', 'A real mix-up', `<p>In 1983 an Air Canada jet ran out of fuel in the air. Its sums used pounds per litre instead of kilograms per litre.</p><p>It ended up with about ${th(LOAD_R)} kg aboard, not the ${th(NEED_KG)} kg it needed, and glided down at Gimli, Manitoba.</p>`],
    ['check', 'fuzz', 1.3, 'Where the picture stops', 'Always rounded', `<p>A rope end really ${ROPE} m long reads ${fmt(near(ROPE, MARKS[0]), 3)} m on metre marks, ${fmt(near(ROPE, MARKS[1]), 3)} m on 10 cm marks and ${fmt(near(ROPE, MARKS[2]), 3)} m on 1 cm marks.</p><p>Each reading is off by up to half the smallest mark. Converting can't fix that: ${fmt(near(ROPE, MARKS[1]), 3)} m is ${fmt(near(ROPE, MARKS[1]) * CM, 3)} cm, still good to only ${fmt(MARKS[1] / 2 * CM, 3)} cm.</p>`],
    ['check', 'names', 1.1, 'Now the real names', 'Units and conversion', `<p>What you count copies of is a <b>unit</b>; the count is the <b>measure</b>. Switching units is <b>conversion</b>; checking with units is <b>unit analysis</b>.</p><p>How fine your marks are is <b>precision</b>; how far off you may be is <b>error</b>.</p>`]
  ],
  sheets: [['pier', '008A'], ['units', '008B'], ['check', '008C']],
  prac: [
    [`A plank is ${PLANK} m long. (a) How many centimetres is that? (b) How many ${CRATE_CM} cm crates laid end to end match it?`, ['Centimetres are smaller than metres, so expect a bigger number.', `${PLANK} m × ${CM} cm ÷ 1 m = ${PLANK_CM} cm.`, `${PLANK_CM} cm ÷ ${CRATE_CM} cm per crate = ${PLANK_CM / CRATE_CM} crates.`, `<b>${PLANK_CM} cm, and ${PLANK_CM / CRATE_CM} crates.</b>`]],
    [`A ferry goes ${FERRY_NM} nautical miles in ${Math.floor(FERRY_H)} hour ${FERRY_H % 1 * 60} minutes. What is its speed in knots, and in km/h? (1 knot = ${NMI / KM} km/h.) Start: ${Math.floor(FERRY_H)} h ${FERRY_H % 1 * 60} min is ${FERRY_H} hours, because ${FERRY_H % 1 * 60} minutes is a half, not 0.30. So ${FERRY_NM} ÷ ${FERRY_H} = ${FERRY_NM / FERRY_H} knots. Now ${FERRY_NM / FERRY_H} × ${NMI / KM} = ___ km/h.`, `<b>${FERRY_NM / FERRY_H} knots, and ${fmt(FERRY_NM / FERRY_H * NMI / KM, 3)} km/h, so about ${f1(FERRY_NM / FERRY_H * NMI / KM)} km/h.</b>`],
    [`A harbor wall has ${WALL_POSTS} posts in a row, ${WALL_GAP} m apart. How long is the wall from the first post to the last, in centimetres?`, `<b>${th((WALL_POSTS - 1) * WALL_GAP * CM)} cm.</b> ${WALL_POSTS} posts have ${WALL_POSTS - 1} gaps, and ${WALL_POSTS - 1} × ${WALL_GAP} m = ${(WALL_POSTS - 1) * WALL_GAP} m = ${th((WALL_POSTS - 1) * WALL_GAP * CM)} cm. (Counting posts instead of gaps gives ${WALL_POSTS * WALL_GAP} m, the posts trap again.)`]
  ],
  names: [['The thing you count copies of', 'A unit (of measurement).'], ['Counting copies of a unit', 'Measuring. The count is the measure.'], ['The ten-based family of units', 'The metric system: metre (m), centimetre (cm), millimetre (mm), kilometre (km), litre (L), kilogram (kg).'], ['Today\'s agreed set of units', 'The SI (International System of Units).'], ['Hundredth, thousandth, thousand', 'The prefixes centi-, milli- and kilo-.'], ['A fraction that equals one, like 100 cm over 1 m', 'A conversion factor.'], ['A unit made of two units, like knots', 'A compound unit, or rate unit.'], ['Carrying units through every step to check', 'Unit analysis (also called dimensional analysis).'], ['How fine your smallest mark is', 'Precision.'], ['How far off a reading can be', 'Error, or uncertainty.']],
  sources: [
    ['Wikipedia: foot (unit): Köbel\'s woodcut and his instruction for finding a rood from the left feet of 16 men (about 1535)', 'https://en.wikipedia.org/wiki/Foot_(unit)'],
    ['Wikipedia: metre (the 1791 declaration by the French National Assembly; the 1983 definition)', 'https://en.wikipedia.org/wiki/Metre'],
    ['Physics World: the evolution of the metre (1983, the speed of light)', 'https://physicsworld.com/a/the-evolution-of-the-metre-how-a-product-of-the-french-revolution-became-a-mainstay-of-worldwide-scientific-collaboration/'],
    ['BIPM: history of the metre (light in vacuum; read 2026-11-28)', 'https://www.bipm.org/en/history-si/metre'],
    ['NIST: the 2019 redefinition of the SI (the kilogram)', 'https://www.nist.gov/si-redefinition/introduction-redefining-worlds-measurement-system'],
    ['NIST: the kilogramme des Archives and the litre of water', 'https://www.nist.gov/node/1338201'],
    ['Wikipedia: litre (10 cm each way is 1,000 cm3; a litre of water is almost exactly a kilogram)', 'https://en.wikipedia.org/wiki/Litre'],
    ['BIPM: SI prefixes', 'https://www.bipm.org/en/measurement-units/si-prefixes'],
    ['NIST: the foot is exactly 0.3048 m', 'https://www.nist.gov/pml/us-surveyfoot'],
    ['Wikipedia: pound (mass), exactly 0.45359237 kg', 'https://en.wikipedia.org/wiki/Pound_(mass)'],
    ['Wikipedia: nautical mile (1,852 m)', 'https://en.wikipedia.org/wiki/Nautical_mile'],
    ['Wikipedia: knot (unit), the log line and the 28-second glass', 'https://en.wikipedia.org/wiki/Knot_(unit)'],
    ['Live Science: why 60 minutes in an hour', 'https://www.livescience.com/44964-why-60-minutes-in-an-hour.html'],
    ['CBC Archives: the Gimli Glider', 'https://www.cbc.ca/archives/when-a-metric-mix-up-led-to-the-gimli-glider-emergency-1.4754039'],
    ['Wikipedia: Gimli Glider', 'https://en.wikipedia.org/wiki/Gimli_Glider'],
    ['NIST Technical Note 1297, Appendix C: a measurement result is complete only with a statement of its uncertainty', 'https://www.nist.gov/pml/nist-tn-1297-appendix-c-nist-technical-communications-program']
  ],
  outro: 'Next door: 110 Very big, very small stretches counting to numbers too large or too small to write out, and 801 Where, how fast, how fast that changes puts distance, time and speed together as motion.'
};
buildPage(PAGE);
