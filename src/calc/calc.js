
{
const root = document.documentElement;
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = p => { p = clamp(p); return p * p * (3 - 2 * p); };
const fmt = (x, d = 2) => String(Math.round(x * 10 ** d) / 10 ** d);
const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
let still = store.get('cs-motion') ? store.get('cs-motion') === 'still' : mq.matches;
let sheetPref = store.get('cs-sheet') || 'blue';
const guesses = {};
let budget = 1;

function txt(x, y, s, o = {}) {
  const a = o.anchor ? ` text-anchor="${o.anchor}"` : '';
  return `<text x="${x.toFixed ? x.toFixed(1) : x}" y="${y.toFixed ? y.toFixed(1) : y}" font-size="${o.size || 14}" fill="${o.fill || 'var(--ink)'}"${a}>${s}</text>`;
}
function axes(o) {
  const {gL, gR, gT, gB, xMax, yMax} = o;
  const yMin = o.yMin || 0;
  const X = v => gL + (v / xMax) * (gR - gL), Y = v => gB - ((v - yMin) / (yMax - yMin)) * (gB - gT);
  let s = '';
  for (const v of o.yt) { s += `<line x1="${gL}" x2="${gR}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-opacity=".22"/>` + txt(gL - 7, Y(v) + 5, v, {anchor: 'end', size: 13, fill: 'var(--quiet)'}); }
  o.xt.forEach((v, i) => { const last = i === o.xt.length - 1; s += txt(X(v), gB + 19, last && o.xu ? `${v} ${o.xu}` : v, {anchor: last && o.xu ? 'end' : 'middle', size: 13, fill: 'var(--quiet)'}); });
  s += txt(gL, gT - 9, o.yl, {size: 13, fill: 'var(--quiet)'});
  s += `<line x1="${gL}" x2="${gR}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${gL}" x2="${gL}" y1="${gT}" y2="${gB}" stroke="var(--ink)" stroke-width="1.5"/>`;
  return {s, X, Y};
}
function path(f, a, b, X, Y, n = 90) { let d = ''; for (let k = 0; k <= n; k++) { const t = a + (b - a) * k / n; d += (k ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(f(t)).toFixed(1); } return d; }
const cell = (l, v, on) => `<div class="${on ? 'on' : ''}"><span>${l}</span><b>${v}</b></div>`;
const HATCH = `<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--amt)" fill-opacity=".12"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`;

/* ---------- scene: Ferris wheel ---------- */
const FR = 10, FB = 2, FC = 2 * Math.PI * FR;
function drawFerris(W, H, step, p) {
  const narrow = W < 560, d = p, th = 2 * Math.PI * d;
  const h = FB + FR * (1 - Math.cos(th));
  let s = '';
  const wb = narrow ? {x: 0, y: 0, w: W, h: H * 0.42} : {x: 0, y: 0, w: W * 0.42, h: H};
  const R = Math.min(wb.w * 0.36, wb.h * 0.34), cx = wb.x + wb.w / 2, cy = wb.y + wb.h / 2 - (narrow ? 0 : 10);
  const ground = cy + R * (FR + FB) / FR;
  s += `<line x1="${wb.x + 10}" x2="${wb.x + wb.w - 10}" y1="${ground}" y2="${ground}" stroke="var(--quiet)" stroke-width="1.5"/>`;
  s += `<path d="M${cx - R * .55} ${ground} L${cx} ${cy} L${cx + R * .55} ${ground}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  for (let k = 0; k < 8; k++) { const a = th + k * Math.PI / 4; s += `<line x1="${cx}" y1="${cy}" x2="${cx + R * Math.sin(a)}" y2="${cy + R * Math.cos(a)}" stroke="var(--line)"/>`; }
  const seatX = cx - R * Math.sin(th) * -1, seatY = cy + R * Math.cos(th);
  s += `<line x1="${seatX}" x2="${seatX}" y1="${ground}" y2="${seatY}" stroke="var(--amt)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  s += `<rect x="${seatX - 9}" y="${seatY - 5}" width="18" height="12" rx="3" fill="var(--amt)"/>`;
  s += txt(seatX + 14, (seatY + ground) / 2 + 5, `${fmt(h, 1)} m`, {size: 14, fill: 'var(--amt)'});
  s += txt(cx, cy - R - 10, '(a) wheel, 10 m radius', {anchor: 'middle', size: 13, fill: 'var(--quiet)'});
  const g = narrow ? {gL: 40, gR: W - 16, gT: H * 0.42 + 30, gB: H - 30} : {gL: W * 0.42 + 44, gR: W - 22, gT: 44, gB: H - 34};
  const ax = axes({...g, xMax: FC, yMax: 24, xt: [0, 20, 40, 60], xu: 'm', yt: [0, 8, 16, 24], yl: 'height, m'});
  s += ax.s;
  s += txt(g.gR, g.gB - 8, 'distance around, m', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  if (d > 0.001) s += `<path d="${path(x => FB + FR * (1 - Math.cos(x / FR)), 0, FC * d, ax.X, ax.Y)}" fill="none" stroke="var(--rate)" stroke-width="3"/>`;
  s += `<circle cx="${ax.X(FC * d)}" cy="${ax.Y(h)}" r="5.5" fill="var(--amt)"/>`;
  const rise = Math.sin(th);
  const read = cell('distance around', `${fmt(FC * d, 1)} m`) + cell('height', `${fmt(h, 1)} m`) + cell('rising per m', `${fmt(rise, 2)} m`, Math.abs(rise) > .9) + cell('', '');
  return {svg: s, read, label: `Ferris wheel seat at ${fmt(h, 1)} meters after ${fmt(FC * d, 1)} meters around`};
}

/* ---------- scene: bottle ---------- */
const BR = 6, BN = 1.6, BNECK = 8, BHB = BR + Math.sqrt(BR * BR - BN * BN), BH = BHB + BNECK;
const Vs = h => Math.PI * h * h * (3 * BR - h) / 3;
const Vof = h => h <= BHB ? Vs(h) : Vs(BHB) + Math.PI * BN * BN * (h - BHB);
const BV = Vof(BH);
const hOf = v => { let a = 0, b = BH; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; if (Vof(m) < v) a = m; else b = m; } return (a + b) / 2; };
const radAt = y => y <= BHB ? Math.sqrt(Math.max(0, BR * BR - (y - BR) ** 2)) : BN;
function drawBottle(W, H, step, p) {
  const narrow = W < 560;
  const box = narrow ? {x: 0, y: 0, w: W, h: H * 0.44} : {x: 0, y: 0, w: W * 0.4, h: H};
  const k = Math.min((box.h - 50) / BH, (box.w - 40) / (2 * BR));
  const cx = box.x + box.w / 2, by = box.y + box.h / 2 + BH * k / 2;
  const Yb = y => by - y * k;
  let left = '', right = '';
  for (let i = 0; i <= 60; i++) { const y = BH * i / 60; left += `${(cx - radAt(y) * k).toFixed(1)},${Yb(y).toFixed(1)} `; right = `${(cx + radAt(y) * k).toFixed(1)},${Yb(y).toFixed(1)} ` + right; }
  const done = step !== 'bguess' && guesses.b;
  const frac = step === 'bguess' ? 0 : step === 'bpour' ? p : 1;
  const v = BV * frac, hw = hOf(v);
  let water = '';
  for (let i = 0; i <= 60; i++) { const y = hw * i / 60; water += `${(cx - radAt(y) * k).toFixed(1)},${Yb(y).toFixed(1)} `; }
  for (let i = 60; i >= 0; i--) { const y = hw * i / 60; water += `${(cx + radAt(y) * k).toFixed(1)},${Yb(y).toFixed(1)} `; }
  let s = '';
  if (hw > 0.01) s += `<polygon points="${water}" fill="var(--amt)" fill-opacity=".3"/><line x1="${cx - radAt(hw) * k}" x2="${cx + radAt(hw) * k}" y1="${Yb(hw)}" y2="${Yb(hw)}" stroke="var(--amt)" stroke-width="2"/>`;
  s += `<polyline points="${left}" fill="none" stroke="var(--ink)" stroke-width="2.2"/><polyline points="${right}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`;
  s += `<line x1="${cx - BR * k * .5}" x2="${cx + BR * k * .5}" y1="${by + 4}" y2="${by + 4}" stroke="var(--ink)" stroke-width="2"/>`;
  if (step === 'bpour' && p > 0.002 && p < 0.998) s += `<rect x="${cx - 2}" y="${Yb(BH) - 16}" width="4" height="${Yb(hw) - Yb(BH) + 16}" fill="var(--rate)" fill-opacity=".85"/>`;
  s += txt(cx + BN * k + 8, Yb(BH - 2), '(a) neck', {size: 13, fill: 'var(--quiet)'});
  s += txt(cx + BR * k + 8, Yb(BR), '(b) widest', {size: 13, fill: 'var(--quiet)'});
  const g = narrow ? {gL: 40, gR: W - 16, gT: H * 0.44 + 28, gB: H - 30} : {gL: W * 0.4 + 44, gR: W - 22, gT: 44, gB: H - 34};
  const ax = axes({...g, xMax: 1000, yMax: 20, xt: [0, 250, 500, 750, 1000], xu: 'mL', yt: [0, 5, 10, 15, 20], yl: 'height, cm'});
  s += ax.s + txt(g.gR, g.gB - 8, 'water poured', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  const cand = {A: v => BH * v / BV, B: hOf, C: v => BH * Math.sqrt(v / BV)};
  const showC = step === 'bguess' || (done && step === 'bpour');
  if (showC) for (const key of ['A', 'B', 'C']) {
    const pick = guesses.b === key;
    s += `<path d="${path(cand[key], 0, BV, ax.X, ax.Y, 60)}" fill="none" stroke="var(--quiet)" stroke-width="${pick ? 2.4 : 1.4}" stroke-dasharray="5 5" opacity="${step === 'bguess' ? .9 : .45}"/>`;
    const lv = key === 'A' ? BV * .45 : key === 'B' ? BV * .2 : BV * .3;
    const dx = key === 'C' ? -10 : 10;
    s += txt(ax.X(lv) + dx, ax.Y(cand[key](lv)) + (key === 'A' ? 18 : -8), key, {anchor: key === 'C' ? 'end' : 'start', size: 16, fill: 'var(--ink)'});
  }
  let f = hOf;
  if (step === 'bbreaks') { const a = 0.9 * ease(p * 1.3); f = v => hOf(v) + a * Math.sin(v / 9) * Math.sin(v / 37); }
  if (frac > 0.002) s += `<path d="${path(f, 0, v, ax.X, ax.Y, 120)}" fill="none" stroke="var(--rate)" stroke-width="3"/><circle cx="${ax.X(v)}" cy="${ax.Y(f(v))}" r="5" fill="var(--amt)"/>`;
  if (step === 'bnames') {
    s += txt(ax.X(500), g.gB - 26, 'input: V (water poured) →', {anchor: 'middle', size: 14});
    s += txt(g.gL + 10, g.gT + 16, '↑ output: h (height)', {size: 14});
    s += txt(ax.X(620), ax.Y(hOf(620)) - 14, 'h = f(V)', {anchor: 'end', size: 16, fill: 'var(--rate)'});
  }
  const dv = 5, rate = (hOf(Math.min(BV, v + dv)) - hOf(Math.max(0, v - dv))) / (Math.min(BV, v + dv) - Math.max(0, v - dv)) * 100;
  const read = cell('water poured', `${fmt(v, 0)} mL`) + cell('height', `${fmt(hw, 1)} cm`) + cell('rising per 100 mL', frac > 0 ? `${fmt(rate, 1)} cm` : '–', frac > 0) + cell('bottle holds', `${fmt(BV, 0)} mL`);
  return {svg: s, read, label: `Round-bottomed bottle with ${fmt(v, 0)} mL poured, water ${fmt(hw, 1)} cm deep`};
}

/* ---------- scene: ramps ---------- */
function drawRamp(W, H, step, p) {
  const narrow = W < 560;
  let s = '';
  const ramp = (x0, y0, k, rise, run, label, col, prog) => {
    let o = `<polygon points="${x0},${y0} ${x0 + run * k},${y0} ${x0 + run * k},${y0 - rise * k}" fill="${col}" fill-opacity=".14" stroke="${col}" stroke-width="2"/>`;
    o += `<line x1="${x0}" x2="${x0 + run * k}" y1="${y0 + 14}" y2="${y0 + 14}" stroke="var(--quiet)"/>` + txt(x0 + run * k / 2, y0 + 32, `run ${run} ft`, {anchor: 'middle', size: 13, fill: 'var(--quiet)'});
    o += txt(x0 + run * k + 8, y0 - rise * k / 2 + 5, `rise ${rise} ft`, {size: 13, fill: 'var(--quiet)'});
    o += txt(x0, y0 - rise * k - 12 < 20 ? y0 - 40 : y0 - Math.max(24, rise * k + 12), label, {size: 16, fill: col});
    if (prog !== undefined) { const px = x0 + run * k * prog, py = y0 - rise * k * prog; o += `<circle cx="${px}" cy="${py - 7}" r="7" fill="var(--amt)"/><line x1="${px}" x2="${px}" y1="${py}" y2="${y0}" stroke="var(--amt)" stroke-dasharray="3 3"/><line x1="${x0}" x2="${px}" y1="${y0 + 4}" y2="${y0 + 4}" stroke="var(--amt)" stroke-width="2"/>`; }
    return o;
  };
  const L = 24, R = W - (narrow ? 70 : 100);
  let read = '';
  if (step === 'rhook') {
    const k = (R - L) / 24, y0 = H * 0.62;
    s += ramp(L, y0, k, 3, 24, 'ramp A', 'var(--ink)', p);
    s += txt(L, H * 0.62 + 64, 'drawn to true scale: real ramps look gentle', {size: 13, fill: 'var(--quiet)'});
    read = cell('across', `${fmt(24 * p, 1)} ft`) + cell('up', `${fmt(3 * p, 2)} ft`) + cell('up ÷ across', p > 0.01 ? '0.125' : '–', true) + cell('', '');
  } else if (step === 'rguess') {
    const k = (R - L) / 40;
    s += ramp(L, H * 0.36, k, 3, 24, 'ramp A', 'var(--ink)');
    s += ramp(L, H * 0.8, k, 4, 40, 'ramp B', 'var(--ink)');
    read = cell('ramp A', '3 up, 24 across') + cell('ramp B', '4 up, 40 across') + cell('steeper?', 'your call') + cell('', '');
  } else {
    const run = 10 * ease(p * 1.2), k = (R - L) / 11, y0 = H * 0.7, vk = k * 6;
    s += `<line x1="${L}" x2="${L + 10 * k}" y1="${y0}" y2="${y0}" stroke="var(--quiet)" stroke-width="1.5"/>`;
    s += `<line x1="${L}" y1="${y0}" x2="${L + run * k}" y2="${y0 - run * 0.125 * vk}" stroke="var(--amt)" stroke-width="3"/><line x1="${L}" y1="${y0}" x2="${L + run * k}" y2="${y0 - run * 0.1 * vk}" stroke="var(--rate)" stroke-width="3"/>`;
    if (run > 0.5) { s += txt(L + run * k + 6, y0 - run * 0.125 * vk, `A: ${fmt(run * .125, 2)} ft up`, {size: 14, fill: 'var(--amt)'}); s += txt(L + run * k + 6, y0 - run * 0.1 * vk + 16, `B: ${fmt(run * .1, 2)} ft up`, {size: 14, fill: 'var(--rate)'}); }
    s += txt(L + run * k, y0 + 20, `${fmt(run, 1)} ft across`, {anchor: 'middle', size: 13, fill: 'var(--quiet)'});
    s += txt(L, 36, 'height stretched 6× so the difference shows', {size: 13, fill: 'var(--quiet)'});
    read = cell('across', `${fmt(run, 1)} ft`) + cell('A climbed', `${fmt(run * .125, 2)} ft`, true) + cell('B climbed', `${fmt(run * .1, 2)} ft`) + cell('steeper', 'A');
  }
  return {svg: s, read, label: 'Ramps drawn with their rise and run'};
}

/* ---------- scene: cruise (linked panels) ---------- */
function drawCruise(W, H, step, p) {
  const narrow = W < 560;
  const amp = step === 'cbreaks' ? 18 * ease(p * 1.3) : 0;
  const spd = t => 60 + amp * Math.sin(2 * Math.PI * t * 1.2);
  const dist = t => 60 * t - amp / (2 * Math.PI * 1.2) * (Math.cos(2 * Math.PI * 1.2 * t) - 1);
  const t = step === 'chook' ? 2.5 * p : 2.5;
  const gL = narrow ? 40 : 52, gR = W - 20, mid = H * 0.5;
  const top = axes({gL, gR, gT: 36, gB: mid - 26, xMax: 2.5, yMax: 160, xt: [0, 1, 2], yt: [0, 50, 100, 150], yl: 'total: miles driven'});
  const bot = axes({gL, gR, gT: mid + 28, gB: H - 30, xMax: 2.5, yMax: 90, xt: [0, 0.5, 1, 1.5, 2, 2.5], xu: 'h', yt: [0, 30, 60, 90], yl: 'rate: speed, mph'});
  let s = top.s + bot.s;
  let area = '';
  for (let k = 0; k <= 80; k++) { const u = t * k / 80; area += `${bot.X(u).toFixed(1)},${bot.Y(spd(u)).toFixed(1)} `; }
  if (t > 0.001) {
    s += `<polygon points="${bot.X(0)},${bot.Y(0)} ${area}${bot.X(t)},${bot.Y(0)}" fill="var(--amt)" fill-opacity=".3" stroke="var(--amt)" stroke-width="1"/>`;
    s += `<path d="${path(dist, 0, t, top.X, top.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
    s += `<line x1="${top.X(t)}" x2="${bot.X(t)}" y1="${top.Y(dist(t))}" y2="${bot.Y(0)}" stroke="var(--quiet)" stroke-dasharray="3 5"/>`;
    s += `<circle cx="${top.X(t)}" cy="${top.Y(dist(t))}" r="5" fill="var(--amt)"/>`;
  }
  s += `<path d="${path(spd, 0, 2.5, bot.X, bot.Y)}" fill="none" stroke="var(--rate)" stroke-width="3"/>`;
  if (t > 0.4) s += txt(bot.X(t / 2), bot.Y(spd(t / 2)) + 26, amp ? 'area: no longer a box' : `area = 60 × ${fmt(t, 2)}`, {anchor: 'middle', size: 14});
  if (step === 'cnames') { s += txt(top.X(1.2), top.Y(72) - 16, 'slope = 60 miles per hour', {anchor: 'end', size: 14, fill: 'var(--amt)'}); s += txt(top.X(2.4), top.Y(150) + 22, 'y = 60x', {anchor: 'end', size: 16, fill: 'var(--amt)'}); }
  const read = cell('time', `${fmt(t, 2)} h`) + cell('speed now', `${fmt(spd(t), 0)} mph`) + cell('area under speed', `${fmt(dist(t), 1)} mi`, true) + cell('miles driven', `${fmt(dist(t), 1)} mi`, true);
  return {svg: s, read, label: `Distance and speed panels at ${fmt(t, 2)} hours`};
}

/* ---------- scene: tub (chapter 3) ---------- */
const T = 4, CAP = 32, r = t => 2 * t;
const wobble = a => t => 2 * t + a * Math.cos(2 * Math.PI * t);
function sums(n, f) { const dt = T / n; let u = 0, o = 0; for (let i = 0; i < n; i++) { u += f(i * dt) * dt; o += f((i + 1) * dt) * dt; } return {dt, u, o, gap: o - u}; }
function tubState(s, p) {
  const st = {s, p, n: 0, t: T, f: r, strips: 0, hi: -1, box: null};
  if (s === 'hook') st.t = T * p;
  else if (s === 'onebox') st.box = p < 0.5 ? 'start' : 'end';
  else if (s === 'chop') st.n = p < 0.5 ? 2 : 4;
  else if (s === 'guess') { st.n = 4; st.hiStrips = true; }
  else if (s === 'why') { st.n = 4; st.strips = ease(p * 1.25); }
  else if (s === 'double') { st.n = p < 1 / 3 ? 4 : p < 2 / 3 ? 8 : 16; st.strips = 1; }
  else if (s === 'names') { st.n = 4; st.hi = 2; }
  else if (s === 'breaks') { st.n = 4; st.amp = 0.9 * ease(p * 1.3); st.f = wobble(st.amp); st.breaks = true; }
  return st;
}
function drawTub(W, H, step, p) {
  const st = tubState(step, p), narrow = W < 520;
  const g = st.n ? sums(st.n, st.f) : (st.box ? {u: 0, o: 32} : null);
  const pad = 12, H1 = Math.max(100, Math.min(H * 0.36, 220));
  let s = HATCH;
  /* tub */
  const tubW = Math.min(W * (narrow ? 0.44 : 0.4), (H1 - 34) * 2.4), tubH = H1 - 40;
  const tx = W / 2 - tubW / 2, ty = pad + 32, by = ty + tubH;
  const vol = step === 'hook' ? st.t * st.t : 16, flow = step === 'hook' ? r(st.t) : 0;
  const Yv = v => by - 3 - (tubH - 6) * v / CAP, wy = Yv(vol);
  s += `<path d="M${tx} ${ty} V${by - 14} Q${tx} ${by} ${tx + 14} ${by} H${tx + tubW - 14} Q${tx + tubW} ${by} ${tx + tubW} ${by - 14} V${ty}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`;
  s += `<rect x="${tx + 3}" y="${wy}" width="${tubW - 6}" height="${by - 3 - wy}" rx="10" fill="var(--amt)" fill-opacity=".28"/><line x1="${tx + 3}" x2="${tx + tubW - 3}" y1="${wy}" y2="${wy}" stroke="var(--amt)" stroke-width="2"/>`;
  s += `<line x1="${tx + 6}" x2="${tx + tubW - 6}" y1="${Yv(CAP)}" y2="${Yv(CAP)}" stroke="var(--quiet)" stroke-dasharray="2 5"/>` + txt(tx + tubW - 8, Yv(CAP) + 16, narrow ? 'full: 32 gal' : 'full line: 32 gal', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  const sx = tx + tubW * 0.16, py = pad + 10;
  s += `<path d="M${tx - 34} ${py} H${sx} V${py + 12}" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><circle cx="${tx - 18}" cy="${py - 7}" r="6" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  if (flow > 0) s += `<rect x="${sx - (1 + flow * .45)}" y="${py + 13}" width="${2 + flow * .9}" height="${Math.max(0, wy - py - 13)}" fill="var(--rate)" fill-opacity=".85"/>`;
  s += txt(tx - 40, py + 5, '(a) tap', {anchor: 'end'});
  if (!g || st.breaks) {
    const lx = tx + tubW + 10, ly = Math.min(by - 6, Math.max(wy + 4, ty + 30));
    s += `<line x1="${tx + tubW - 4}" y1="${(wy + by) / 2}" x2="${lx - 2}" y2="${ly - 4}" stroke="var(--line)"/>` + txt(lx, ly, narrow ? '(b) water' : '(b) water so far');
  } else {
    const yo = Yv(g.o), yu = Yv(g.u), ox = tx + tubW + 10;
    s += `<line x1="${tx - 6}" x2="${tx + tubW + 6}" y1="${yo}" y2="${yo}" stroke="var(--amt)" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="${tx - 6}" x2="${tx + tubW + 6}" y1="${yu}" y2="${yu}" stroke="var(--amt)" stroke-width="1.6" stroke-dasharray="2 4"/>`;
    let oy = yo + 5, uy = yu + 5; if (uy - oy < 16) { const m = (oy + uy) / 2; oy = m - 8; uy = m + 8; }
    s += txt(ox, Math.max(pad + 14, oy), `${narrow ? 'over' : 'over-guess'} ${fmt(g.o)}`, {fill: 'var(--amt)'}) + txt(ox, Math.min(by + 2, uy), `${narrow ? 'under' : 'under-guess'} ${fmt(g.u)}`, {fill: 'var(--amt)'});
    s += txt(tx - 10, wy + 5, '(b) real water', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  }
  /* graph */
  const gL = narrow ? 34 : 50, gR = W - (narrow ? 14 : 26), gT = pad + H1 + 26, gB = H - 30;
  const ax = axes({gL, gR, gT, gB, xMax: T, yMax: 9, xt: [0, 1, 2, 3, 4], xu: 'min', yt: [0, 2, 4, 6, 8], yl: 'flow, gallons a minute'});
  const X = ax.X, Y = ax.Y, f = st.f;
  s += ax.s;
  if (st.box === 'start') s += `<line x1="${X(0)}" x2="${X(T)}" y1="${gB - 2}" y2="${gB - 2}" stroke="var(--amt)" stroke-width="5"/>` + txt(X(2), gB - 14, 'starting flow 0 × 4 min = 0 gal', {anchor: 'middle', fill: 'var(--amt)'});
  if (st.box === 'end') s += `<rect x="${X(0)}" y="${Y(8)}" width="${X(T) - X(0)}" height="${gB - Y(8)}" fill="url(#hatch)" stroke="var(--amt)" stroke-width="1.5"/>` + txt(X(1.15), Y(8) + 22, 'ending flow 8 × 4 min = 32 gal', {anchor: 'middle', fill: 'var(--amt)'});
  if (st.n) {
    const n = st.n, dt = T / n;
    for (let i = 0; i < n; i++) {
      const a = i * dt, b = a + dt, fu = f(a), hl = i === st.hi;
      s += `<rect x="${X(a)}" y="${Y(fu)}" width="${X(b) - X(a)}" height="${gB - Y(fu)}" fill="var(--amt)" fill-opacity="${hl ? .5 : .25}" stroke="var(--amt)" stroke-width="${hl ? 2.5 : 1}"/>`;
      if (st.breaks) { let lo = fu; for (let k = 1; k <= 20; k++) lo = Math.min(lo, f(a + dt * k / 20)); if (lo < fu - 0.05) s += `<line x1="${X(a)}" x2="${X(b)}" y1="${Y(fu)}" y2="${Y(fu)}" stroke="var(--no)" stroke-width="3.5"/>`; }
    }
    if (!st.breaks) {
      const k = st.strips;
      for (let i = 0; i < n; i++) {
        const a = i * dt, hv = r(a + dt), h = hv - r(a);
        const xa = X(a) + (X(0) - X(a)) * k, y1 = Y(hv) + (Y((i + 1) * h) - Y(hv)) * k;
        s += `<rect x="${xa}" y="${y1}" width="${X(dt) - X(0)}" height="${Y(0) - Y(h)}" fill="url(#hatch)" stroke="var(--amt)" stroke-width="${st.hiStrips ? 2 : 1}"/>`;
      }
      if (k > 0.98) {
        s += `<rect x="${X(0)}" y="${Y(8)}" width="${X(dt) - X(0)}" height="${Y(0) - Y(8)}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
        s += txt(X(0) + 2, Y(8) - 8, `${fmt(dt)} min wide`, {size: 13, fill: 'var(--quiet)'});
        s += txt(X(dt) + 10, Y(7.2), narrow ? `gap ${fmt(8 * dt)} gal` : `gap = 8 × ${fmt(dt)} = ${fmt(8 * dt)} gal`);
      }
    }
  }
  const tEnd = step === 'hook' ? st.t : T;
  if (tEnd > 0.001) s += `<path d="${path(f, 0, tEnd, X, Y)}" fill="none" stroke="var(--rate)" stroke-width="3" stroke-linecap="round"/>`;
  if (step === 'hook') {
    for (let k = 0; k <= 4; k++) if (k <= st.t + 1e-6) { s += `<circle cx="${X(k)}" cy="${Y(r(k))}" r="4.5" fill="var(--rate)"/>`; if (k) s += txt(X(k) - 8, Y(r(k)) - 10, r(k), {anchor: 'end', fill: 'var(--rate)'}); }
  }
  if (st.hi >= 0) {
    const dt = T / st.n, a = st.hi * dt, b = a + dt, mx = (X(a) + X(b)) / 2;
    if (!narrow) s += `<line x1="${X(a) + 10}" x2="${X(a) + 10}" y1="${Y(r(a)) + 4}" y2="${gB - 4}" stroke="var(--ink)" stroke-width="1.2"/>`;
    s += txt(mx + 6, Y(r(a) * .62), narrow ? 'r(t₂) = 4' : 'height r(t₂) = 4', {anchor: 'middle'});
    s += `<line x1="${X(a) + 4}" x2="${X(b) - 4}" y1="${gB - 10}" y2="${gB - 10}" stroke="var(--ink)" stroke-width="1.2"/>` + txt(mx, gB - 18, 'Δt = 1', {anchor: 'middle'});
    s += txt(gL + 10, gT + 18, 'add every bar: Σ r(tᵢ) Δt');
  }
  if (st.amp > 0.3) s += txt(gL + 10, gT + 18, narrow ? 'red tops poke above the line' : 'red tops: "under" bars that poke above the line', {fill: 'var(--no)'});
  let read;
  if (step === 'hook') { const rd = [0, 1, 2, 3, 4].filter(k => k <= st.t + 1e-6).map(r).join(', '); read = cell('time', `${st.t.toFixed(1)} min`) + cell('flow now', `${fmt(r(st.t))} gal/min`) + cell('readings', rd || '–') + cell('', ''); }
  else if (st.box) read = cell('starting‑flow guess', '0 gal', st.box === 'start') + cell('ending‑flow guess', '32 gal', st.box === 'end') + cell('real water', 'between') + cell('', '');
  else if (st.breaks) read = cell('pieces', st.n) + cell('start bars', `${fmt(g.u)} gal`) + cell('end bars', `${fmt(g.o)} gal`) + cell('all under the line?', st.amp > .1 ? 'no' : 'yes', st.amp > .1);
  else read = cell('pieces', st.n) + cell('each piece', `${fmt(T / st.n)} min`) + cell('under‑guess', `${fmt(g.u)} gal`) + cell('over‑guess', `${fmt(g.o)} gal`) + `<div class="gapbar"><span>gap</span><i style="--w:${(g.gap / CAP * 100).toFixed(1)}%"></i><b>${fmt(g.gap)} gal</b></div>`;
  return {svg: s, read, label: 'Tub filling above a graph of flow against time'};
}

/* ---------- scene: gap curve (chapter 4) ---------- */
function drawGap(W, H, step, p) {
  const narrow = W < 520, xMax = 70;
  const gL = narrow ? 36 : 52, gR = W - (narrow ? 16 : 26);
  const ax = axes({gL, gR, gT: 40, gB: H - 34, xMax, yMax: 16, xt: [0, 10, 20, 30, 40, 50, 60, 70], xu: 'pieces', yt: [0, 4, 8, 12, 16], yl: 'gap between guesses, gallons'});
  let s = ax.s;
  const b = step === 'ghook' ? 1 : budget;
  s += `<rect x="${ax.X(0)}" y="${ax.Y(b)}" width="${ax.X(xMax) - ax.X(0)}" height="${ax.Y(0) - ax.Y(b)}" fill="var(--rate)" fill-opacity=".12"/>`;
  s += `<line x1="${ax.X(0)}" x2="${ax.X(xMax)}" y1="${ax.Y(b)}" y2="${ax.Y(b)}" stroke="var(--rate)" stroke-width="2" stroke-dasharray="6 4"/>` + txt(ax.X(xMax) - 4, ax.Y(b) - 8, `budget ${fmt(b, 1)} gal`, {anchor: 'end', fill: 'var(--rate)'});
  s += `<path d="${path(n => 32 / n, 2, xMax, ax.X, ax.Y, 140)}" fill="none" stroke="var(--amt)" stroke-width="2.5"/>`;
  if (step === 'ghook') {
    const n = Math.round(2 + (40 - 2) * p);
    for (const m of [2, 4, 8, 16, 32]) if (m <= n) { s += `<circle cx="${ax.X(m)}" cy="${ax.Y(32 / m)}" r="4" fill="var(--amt)"/>` + txt(ax.X(m) + 8, ax.Y(32 / m) - 8, fmt(32 / m), {size: 13, fill: 'var(--amt)'}); }
    const under = 32 / n < 1;
    s += `<circle cx="${ax.X(n)}" cy="${ax.Y(32 / n)}" r="7" fill="none" stroke="${under ? 'var(--rate)' : 'var(--ink)'}" stroke-width="2.5"/>`;
    return {svg: s, read: cell('pieces', n) + cell('gap', `${fmt(32 / n)} gal`) + cell('budget', '1 gal') + cell('under budget?', under ? 'yes' : 'not yet', under), label: `${n} pieces give a gap of ${fmt(32 / n)} gallons`};
  }
  const need = Math.floor(32 / b + 1e-9) + 1;
  s += `<line x1="${ax.X(need)}" x2="${ax.X(need)}" y1="${ax.Y(0)}" y2="${ax.Y(32 / need) - 14}" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${ax.X(need)}" cy="${ax.Y(32 / need)}" r="6" fill="var(--rate)"/>`;
  s += txt(ax.X(need) + (need > 55 ? -8 : 8), ax.Y(32 / need) - 18, `${need} pieces`, {anchor: need > 55 ? 'end' : 'start'});
  return {svg: s, read: cell('budget', `${fmt(b, 1)} gal`) + cell('pieces needed', need, true) + cell('gap then', `${fmt(32 / need)} gal`) + cell('rule', '32 ÷ n < budget'), label: `A budget of ${fmt(b, 1)} gallons needs ${need} pieces`};
}

/* ---------- scene: number line zoom (chapter 4) ---------- */
function drawLine(W, H, step, p) {
  const z = step === 'nguess' ? 0 : step === 'nzoom' ? 3 * ease(p * 1.1) : step === 'nnames' ? 2 : 1;
  const lo = 1 - 0.2 * 10 ** -z, hi = 1 + 0.06 * 10 ** -z, eps = 0.05 * 10 ** -z;
  const L = 30, R = W - 30, y = H * 0.52;
  const X = v => L + (v - lo) / (hi - lo) * (R - L);
  let s = '';
  if (step !== 'nguess') s += `<rect x="${X(1 - eps)}" y="${y - 50}" width="${X(1 + eps) - X(1 - eps)}" height="100" fill="var(--rate)" fill-opacity=".14" stroke="var(--rate)" stroke-dasharray="5 4"/>` + txt(X(1 - eps) - 6, y - 58, `band: within ${Number(eps.toPrecision(2))} of 1`, {anchor: 'end', size: 14, fill: 'var(--rate)'});
  s += `<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="2"/>`;
  s += `<line x1="${X(1)}" x2="${X(1)}" y1="${y - 16}" y2="${y + 16}" stroke="var(--ink)" stroke-width="2.5"/>` + txt(X(1), y + 38, '1', {anchor: 'middle', size: 20});
  s += txt(L, y + 38, fmt(lo, 7), {size: 13, fill: 'var(--quiet)'});
  let firstIn = 0, shown = 0;
  for (let kk = 1; kk <= 12; kk++) {
    const v = 1 - 10 ** -kk;
    if (!firstIn && 10 ** -kk < eps) firstIn = kk;
    if (v < lo) continue;
    const px = X(v); if (px > X(1) - 3) break;
    shown++;
    s += `<circle cx="${px}" cy="${y}" r="5" fill="var(--amt)"/>`;
    if (shown <= 2) s += txt(px, y - 16, '0.' + '9'.repeat(kk), {anchor: 'middle', size: 14, fill: 'var(--amt)'});
  }
  if (step === 'nguess') s += txt(X(1) + 10, y - 22, '?', {size: 26});
  if (step === 'nnames') s += txt(W / 2, H * 0.2, 'lim (n → ∞) 0.99…9 = 1', {anchor: 'middle', size: 20, fill: 'var(--ink)'});
  if (step === 'nbreaks') s += txt(W / 2, H * 0.2, 'not a trip to 1: a band you can shrink', {anchor: 'middle', size: 18});
  s += txt(R, H - 18, `zoom ×${fmt(10 ** z, 0)}`, {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  const read = cell('zoom', `×${fmt(10 ** z, 0)}`) + cell('band', step === 'nguess' ? '–' : `±${Number(eps.toPrecision(2))}`) + cell('inside from', step === 'nguess' ? '–' : `0.${'9'.repeat(firstIn)} on`, step !== 'nguess') + cell('every later guess', step === 'nguess' ? '–' : 'inside');
  return {svg: s, read, label: 'Guesses 0.9, 0.99, 0.999 on a number line near 1'};
}

const SCENES = {ferris: drawFerris, bottle: drawBottle, ramp: drawRamp, cruise: drawCruise, tub: drawTub, gap: drawGap, line: drawLine};

/* ---------- shared drawing helpers for chapters 5 to 13 ---------- */
const sq = x => x * x;
const dot = (x, y, c = 'var(--amt)', rr = 5) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr}" fill="${c}"/>`;
const seg = (x1, y1, x2, y2, c = 'var(--ink)', w = 1.5, d = '') => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const G = (W, H, n, top = 44, bot = 34) => ({gL: n ? 38 : 52, gR: W - (n ? 16 : 24), gT: top, gB: H - bot});
function poly(f, a, b, X, Y, n = 80) { let s = `${X(a).toFixed(1)},${Y(0).toFixed(1)} `; for (let k = 0; k <= n; k++) { const t = a + (b - a) * k / n; s += `${X(t).toFixed(1)},${Y(f(t)).toFixed(1)} `; } return s + `${X(b).toFixed(1)},${Y(0).toFixed(1)}`; }
function plane(L, R, T, B, xr, yr, o = {}) {
  const X = v => L + (v - xr[0]) / (xr[1] - xr[0]) * (R - L), Y = v => B - (v - yr[0]) / (yr[1] - yr[0]) * (B - T);
  let s = `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="none" stroke="var(--line)" stroke-opacity=".35"/>`;
  if (yr[0] <= 0 && yr[1] >= 0) s += seg(L, Y(0), R, Y(0), 'var(--ink)', 1.3);
  if (xr[0] <= 0 && xr[1] >= 0) s += seg(X(0), T, X(0), B, 'var(--ink)', 1.3);
  if (o.yl) s += txt(L + 6, T + 16, o.yl, {size: 13, fill: 'var(--quiet)'});
  if (o.xl) s += txt(R - 6, B - 8, o.xl, {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  return {s, X, Y};
}
const twoPanels = (W, H) => { const n = W < 520, L = n ? 14 : 22, R = W - (n ? 12 : 22), mid = H * 0.5; return {n, L, R, top: [16, mid - 10], bot: [mid + 10, H - 16]}; };

/* ch5: net flow */
function drawNet(W, H, step, p) {
  const n = W < 520, g = G(W, H, n);
  const ax = axes({...g, xMax: 7, yMax: 4, yMin: -3, xt: [0, 1, 2, 3, 4, 5, 6, 7], xu: 'min', yt: [-2, 0, 2, 4], yl: 'flow into the tub, gal/min'});
  const X = ax.X, Y = ax.Y; let s = HATCH + ax.s;
  const t = step === 'hook5' ? 7 * p : 7, neg = step === 'net5' ? ease(p * 1.3) : step === 'breaks5' ? 1 : 0;
  const tp = Math.min(t, 4);
  if (tp > 0) s += `<rect x="${X(0)}" y="${Y(3)}" width="${X(tp) - X(0)}" height="${Y(0) - Y(3)}" fill="var(--amt)" fill-opacity=".3" stroke="var(--amt)"/>`;
  if (t > 4) s += `<rect x="${X(4)}" y="${Y(0)}" width="${X(t) - X(4)}" height="${Y(-2) - Y(0)}" fill="${neg > .5 ? 'url(#hatch)' : 'var(--amt)'}" fill-opacity="${neg > .5 ? 1 : .3}" stroke="${neg > .5 ? 'var(--no)' : 'var(--amt)'}"/>`;
  let d = `M${X(0)} ${Y(3)} H${X(tp)}`; if (t > 4) d += ` V${Y(-2)} H${X(t)}`;
  if (t > 0.01) s += `<path d="${d}" fill="none" stroke="var(--rate)" stroke-width="3"/>`;
  if (step !== 'hook5') { s += txt(X(2), Y(1.5) + 5, step === 'guess5' ? '12 gal in' : '+12 gal', {anchor: 'middle', size: 16}); s += txt(X(5.5), Y(-1) + 5, step === 'guess5' ? '6 gal out' : (neg > .5 ? '−6 gal' : '6 gal'), {anchor: 'middle', size: 16, fill: neg > .5 ? 'var(--no)' : 'var(--ink)'}); }
  if (step === 'breaks5') s += txt(X(7) - 4, Y(3.6), 'the area is the drawing; the water is the real thing', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  const ch = 3 * Math.min(t, 4) - 2 * Math.max(0, t - 4);
  let read;
  if (step === 'hook5') read = cell('time', `${fmt(t, 1)} min`) + cell('flow now', `${t < 4 ? 3 : -2} gal/min`) + cell('change so far', `${fmt(ch, 1)} gal`, true) + cell('', '');
  else read = cell('flowed in', '12 gal') + cell('drained out', '6 gal') + cell('change in tub', step === 'guess5' ? '?' : `${fmt(18 - 12 * neg, 1)} gal`, step !== 'guess5') + cell('out counts as', step === 'guess5' ? '?' : neg > .5 ? 'minus' : '…');
  return {svg: s, read, label: 'Flow into a tub, positive then negative'};
}
/* ch5: slices converge */
function drawConv(W, H, step, p) {
  const n = W < 520, g = G(W, H, n);
  const ax = axes({...g, xMax: 4, yMax: 9, xt: [0, 1, 2, 3, 4], xu: 'min', yt: [0, 2, 4, 6, 8], yl: 'flow, gal/min'});
  const X = ax.X, Y = ax.Y; let s = HATCH + ax.s;
  const N = step === 'conv5' ? [4, 8, 16, 64][Math.min(3, Math.floor(p * 4))] : 64, dt = 4 / N, faint = step === 'names5';
  if (faint) s += `<polygon points="${poly(r, 0, 4, X, Y)}" fill="var(--amt)" fill-opacity=".3"/>`;
  for (let i = 0; i < N; i++) { const a = i * dt; s += `<rect x="${X(a)}" y="${Y(r(a))}" width="${X(dt) - X(0)}" height="${Y(0) - Y(r(a))}" fill="var(--amt)" fill-opacity="${faint ? .08 : .25}" stroke="var(--amt)" stroke-width="${N > 16 ? .4 : 1}" stroke-opacity="${faint ? .4 : 1}"/>`; if (!faint) s += `<rect x="${X(a)}" y="${Y(r(a + dt))}" width="${X(dt) - X(0)}" height="${Y(r(a)) - Y(r(a + dt))}" fill="url(#hatch)"/>`; }
  s += `<path d="${path(r, 0, 4, X, Y)}" fill="none" stroke="var(--rate)" stroke-width="3"/>`;
  if (faint) s += txt(g.gL + 12, g.gT + 20, '∫₀⁴ 2t dt = 16 gallons', {size: 17}) + txt(g.gL + 12, g.gT + 42, '"the sum of flow × a little bit of time"', {size: 13, fill: 'var(--quiet)'});
  const sm = sums(N, r);
  return {svg: s, read: cell('pieces', N) + cell('under‑guess', `${fmt(sm.u)} gal`) + cell('over‑guess', `${fmt(sm.o)} gal`) + cell('they squeeze', '16 gal', true), label: `${N} slices squeezing the total toward 16 gallons`};
}
/* ch6: secant */
function drawSecant(W, H, step, p) {
  const n = W < 520, g = G(W, H, n);
  const ax = axes({...g, xMax: 5, yMax: 25, xt: [0, 1, 2, 3, 4, 5], xu: 's', yt: [0, 5, 10, 15, 20, 25], yl: 'distance traveled, m'});
  const X = ax.X, Y = ax.Y; let s = ax.s;
  const b = step === 'hook6' ? 5 - (5 - 3.05) * ease(p) : 3.1, m = b + 3;
  s += `<path d="${path(sq, 0, 5, X, Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
  const x1 = Math.max(0, 3 - 9 / m), x2 = Math.min(5, 3 + 16 / m);
  s += seg(X(x1), Y(9 + m * (x1 - 3)), X(x2), Y(9 + m * (x2 - 3)), 'var(--rate)', 2.5);
  s += dot(X(3), Y(9), 'var(--ink)') + dot(X(b), Y(b * b), 'var(--rate)');
  s += txt(X(3) + 8, Y(9) + 18, 'from 3 s', {size: 13}) + txt(X(b) + 8, Y(b * b) - 6, `to ${fmt(b, 2)} s`, {size: 13, fill: 'var(--rate)'});
  if (step === 'names6') s += txt(g.gL + 12, g.gT + 18, 'average rate = [s(b) − s(a)] ÷ (b − a)', {size: 15});
  return {svg: s, read: cell('from', '3 s') + cell('to', `${fmt(b, 2)} s`) + cell('average speed', `${fmt(m, 2)} m/s`, true) + cell('as the stretch shrinks', '→ 6 m/s'), label: `Secant from 3 to ${fmt(b, 2)} seconds, average ${fmt(m, 2)} meters per second`};
}
/* ch6: mean value */
const vMV = t => 60 + 18 * Math.sin(2 * Math.PI * t / 3 + 0.6), MV1 = (Math.PI - 0.6) * 3 / (2 * Math.PI), MV2 = (2 * Math.PI - 0.6) * 3 / (2 * Math.PI);
function drawMVT(W, H, step, p) {
  const n = W < 520, g = G(W, H, n);
  const ax = axes({...g, xMax: 3, yMax: 90, xt: [0, 1, 2, 3], xu: 'h', yt: [0, 30, 60, 90], yl: 'speedometer, mph'});
  const X = ax.X, Y = ax.Y; let s = ax.s + seg(X(0), Y(60), X(3), Y(60), 'var(--quiet)', 1.5, '6 5') + txt(X(3) - 4, Y(60) - 8, 'trip average 60', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  if (step === 'guess6') { s += txt(X(1.5), Y(75), '?', {anchor: 'middle', size: 34}); return {svg: s, read: cell('trip', '180 mi in 3 h') + cell('average', '60 mph') + cell('ever exactly 60?', '?') + cell('', ''), label: 'A trip averaging 60 miles per hour'}; }
  const t = step === 'mvt6' ? 3 * p : 3;
  if (t > 0.01) s += `<path d="${path(vMV, 0, t, X, Y)}" fill="none" stroke="var(--rate)" stroke-width="3"/>` + dot(X(t), Y(vMV(t)), 'var(--rate)');
  let hits = 0; for (const c of [MV1, MV2]) if (t >= c) { hits++; s += `<circle cx="${X(c)}" cy="${Y(60)}" r="8" fill="none" stroke="var(--amt)" stroke-width="2.5"/>` + txt(X(c), Y(60) + 26, 'exactly 60', {anchor: 'middle', size: 13, fill: 'var(--amt)'}); }
  return {svg: s, read: cell('time', `${fmt(t, 2)} h`) + cell('speed now', `${fmt(vMV(t), 0)} mph`) + cell('average', '60 mph') + cell('times at exactly 60', hits, hits > 0), label: 'Speed over a trip crossing its average'};
}
/* ch7: tangent */
function drawTangent(W, H, step, p) {
  const n = W < 520; let s = '', read = '';
  if (step === 'hook7') {
    const w = 2 * 10 ** (-1.6 * ease(p)), hy = 6 * w * 1.15;
    const P = plane(20, W - 20, 20, H - 20, [3 - w, 3 + w], [9 - hy, 9 + hy], {yl: 'y = x²'});
    s += P.s + `<path d="${path(sq, 3 - w, 3 + w, P.X, P.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>` + dot(P.X(3), P.Y(9), 'var(--ink)');
    s += txt(W - 28, H - 30, `zoom ×${fmt(2 / w, 0)}`, {anchor: 'end', size: 14, fill: 'var(--quiet)'});
    if (p > .7) s += txt(P.X(3) + 10, P.Y(9) + 22, 'looks straight', {size: 15});
    read = cell('point', 'x = 3') + cell('zoom', `×${fmt(2 / w, 0)}`) + cell('window width', fmt(2 * w, 3)) + cell('looks', p > .7 ? 'straight' : 'curved', p > .7);
  } else if (step === 'trap7') {
    const P = plane(20, W - 20, 20, H - 20, [0.5, 5], [0, 25], {yl: 'y = x²'});
    const h = 1.5 * (1 - ease(p)) + 0.05, ma = 6 + h, mb = 6 - h;
    s += P.s + `<path d="${path(sq, .5, 5, P.X, P.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
    for (const [m, c] of [[ma, 'var(--rate)'], [mb, 'var(--ink)']]) { const xa = Math.max(.5, 3 - 9 / m), xb = Math.min(5, 3 + 16 / m); s += seg(P.X(xa), P.Y(9 + m * (xa - 3)), P.X(xb), P.Y(9 + m * (xb - 3)), c, 2); }
    s += dot(P.X(3), P.Y(9), 'var(--ink)') + dot(P.X(3 + h), P.Y(sq(3 + h)), 'var(--rate)') + dot(P.X(3 - h), P.Y(sq(3 - h)), 'var(--quiet)');
    read = cell('step size', fmt(h, 2)) + cell('line ahead', fmt(ma, 2)) + cell('line behind', fmt(mb, 2)) + cell('trapped value', '6', h < .2);
  } else {
    const x0 = step === 'slide7' ? -2.5 + 5 * p : 2, T = twoPanels(W, H);
    const A = plane(T.L, T.R, T.top[0], T.top[1], [-3, 3], [-1, 9.5], {yl: 'y = x²'}), B = plane(T.L, T.R, T.bot[0], T.bot[1], [-3, 3], [-6.5, 6.5], {yl: 'steepness of x²'});
    s += A.s + B.s + `<path d="${path(sq, -3, 3, A.X, A.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
    const m = 2 * x0, xa = x0 - 1.2, xb = x0 + 1.2;
    s += seg(A.X(xa), A.Y(sq(x0) + m * (xa - x0)), A.X(xb), A.Y(sq(x0) + m * (xb - x0)), 'var(--rate)', 2.5) + dot(A.X(x0), A.Y(sq(x0)), 'var(--ink)');
    s += `<path d="${path(x => 2 * x, -2.5, x0, B.X, B.Y, 40)}" fill="none" stroke="var(--rate)" stroke-width="3"/>` + dot(B.X(x0), B.Y(m), 'var(--rate)');
    if (step === 'names7') s += txt(B.X(-2.8), B.Y(5), "f′(x) = 2x", {size: 17, fill: 'var(--rate)'}) + txt(A.X(-2.8), A.Y(8.4) + 18, 'dy/dx: a little bit of y over a little bit of x', {size: 13, fill: 'var(--quiet)'});
    read = cell('x', fmt(x0, 2)) + cell('height x²', fmt(sq(x0), 2)) + cell('steepness', fmt(m, 2), true) + cell('pattern', '2x');
  }
  return {svg: s, read, label: 'The curve y equals x squared and its steepness'};
}
/* ch7: crossing tangent and a corner */
function drawCross(W, H, step, p) {
  let s = '';
  if (step === 'guess7') {
    const P = plane(20, W - 20, 20, H - 20, [-2, 2], [-5, 5], {yl: 'y = x³'});
    s += P.s + `<path d="${path(x => x ** 3, -1.7, 1.7, P.X, P.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>` + seg(P.X(-2), P.Y(0), P.X(2), P.Y(0), 'var(--rate)', 2.5) + dot(P.X(0), P.Y(0), 'var(--ink)');
    s += txt(P.X(0) + 10, P.Y(0) - 12, 'tangent at x = 0?', {size: 14, fill: 'var(--rate)'});
    return {svg: s, read: cell('curve', 'y = x³') + cell('line', 'y = 0') + cell('crosses the curve?', 'yes', true) + cell('still the tangent?', guesses.c ? 'yes' : '?'), label: 'The curve y equals x cubed with a flat line through zero'};
  }
  const w = 2 * 10 ** (-2 * ease(p));
  const P = plane(20, W - 20, 20, H - 20, [-w, w], [-w * .25, w * 1.1], {yl: 'y = |x|'});
  s += P.s + `<path d="M${P.X(-w)} ${P.Y(w)} L${P.X(0)} ${P.Y(0)} L${P.X(w)} ${P.Y(w)}" fill="none" stroke="var(--amt)" stroke-width="3"/>` + txt(W - 28, H - 30, `zoom ×${fmt(2 / w, 0)}`, {anchor: 'end', size: 14, fill: 'var(--quiet)'}) + txt(P.X(0), P.Y(0) + 24, 'still a corner', {anchor: 'middle', size: 15});
  return {svg: s, read: cell('zoom', `×${fmt(2 / w, 0)}`) + cell('steepness left', '−1') + cell('steepness right', '+1') + cell('one steepness here?', 'no', true), label: 'A V-shaped corner that stays a corner when zoomed'};
}
/* ch8: gears and a bike */
function gearSVG(cx, cy, R, ang, label) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  const teeth = Math.max(8, Math.round(R / 5));
  for (let k = 0; k < teeth; k++) { const a = ang + k * 2 * Math.PI / teeth; s += seg(cx + R * Math.cos(a), cy + R * Math.sin(a), cx + (R + 6) * Math.cos(a), cy + (R + 6) * Math.sin(a), 'var(--ink)', 2); }
  s += seg(cx, cy, cx + R * .85 * Math.cos(ang), cy + R * .85 * Math.sin(ang), 'var(--amt)', 3) + dot(cx, cy, 'var(--ink)', 3);
  return s + txt(cx, cy + R + 26, label, {anchor: 'middle', size: 14});
}
function drawGears(W, H, step, p) {
  let s = '', read;
  if (step === 'hook8') {
    const R = Math.min(W * .26, H * .3), cy = H * .45, cC = 24 + R + 6, cB = cC + R + R / 2 + 12, cA = cB + R / 2 + R / 6 + 12, th = 2 * Math.PI * p;
    s += gearSVG(cC, cy, R, th, 'C') + gearSVG(cB, cy, R / 2, -2 * th, 'B') + gearSVG(cA, cy, R / 6, 6 * th, 'A');
    s += txt(24, H - 40, 'A turns 3× as fast as B; B turns 2× as fast as C', {size: 14, fill: 'var(--quiet)'});
    read = cell('C turns', fmt(p, 2)) + cell('B turns', fmt(2 * p, 2)) + cell('A turns', fmt(6 * p, 2)) + cell('A per C', '3 × 2 = 6', true);
  } else {
    const k = step === 'chain8' ? p : 0, cy = H * .55, wR = Math.min(H * .28, W * .2), pR = wR * .45, cxw = W * .72, cxp = W * .3;
    s += seg(16, cy + wR + 6, W - 16, cy + wR + 6, 'var(--quiet)', 2);
    s += gearSVG(cxp, cy, pR, 2 * Math.PI * 1.5 * k * 2, 'pedals: 1.5 turns a second');
    s += `<circle cx="${cxw}" cy="${cy}" r="${wR}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` + gearSVG(cxw, cy, pR * .5, 2 * Math.PI * 3 * k * 2, '');
    s += seg(cxp, cy - pR, cxw, cy - pR * .5, 'var(--ink)', 1.2) + seg(cxp, cy + pR, cxw, cy + pR * .5, 'var(--ink)', 1.2);
    s += txt(cxw, cy - wR - 14, 'wheel: 2 turns per pedal turn, 2 m per turn', {anchor: 'middle', size: 13});
    read = cell('pedals', '1.5 turns/s') + cell('× wheel turns per pedal', '2') + cell('× meters per wheel turn', '2') + cell('bike speed', k > .5 ? '6 m/s' : '?', k > .5);
  }
  return {svg: s, read, label: 'Linked gears'};
}
/* ch8: power rule */
function drawPower(W, H, step, p) {
  const x0 = step === 'power8' ? 0.2 + 1.8 * p : 1.6, T = twoPanels(W, H);
  const A = plane(T.L, T.R, T.top[0], T.top[1], [0, 2.1], [0, 9.5], {yl: 'y = x³'}), B = plane(T.L, T.R, T.bot[0], T.bot[1], [0, 2.1], [0, 13.5], {yl: 'steepness of x³'});
  let s = A.s + B.s + `<path d="${path(x => x ** 3, 0, 2.1, A.X, A.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
  const m = 3 * x0 * x0, xa = Math.max(0, x0 - .5), xb = Math.min(2.1, x0 + .5);
  s += seg(A.X(xa), A.Y(x0 ** 3 + m * (xa - x0)), A.X(xb), A.Y(x0 ** 3 + m * (xb - x0)), 'var(--rate)', 2.5) + dot(A.X(x0), A.Y(x0 ** 3), 'var(--ink)');
  s += `<path d="${path(x => 3 * x * x, .2, x0, B.X, B.Y, 40)}" fill="none" stroke="var(--rate)" stroke-width="3"/>` + dot(B.X(x0), B.Y(m), 'var(--rate)');
  if (step === 'names8') s += txt(B.X(.1), B.Y(11), 'power: xⁿ → n·xⁿ⁻¹', {size: 16, fill: 'var(--rate)'}) + txt(B.X(.1), B.Y(11) + 22, 'chain: linked rates multiply', {size: 14});
  return {svg: s, read: cell('x', fmt(x0, 2)) + cell('x³', fmt(x0 ** 3, 2)) + cell('steepness', fmt(m, 2), true) + cell('pattern', '3x²'), label: 'x cubed and its steepness, 3x squared'};
}
/* ch9: fence and ladder */
function drawFence(W, H, step, p) {
  const T = twoPanels(W, H), x = step === 'hook9' ? 2 + 16 * p : 4 + 6 * ease(p * 1.15), len = 20 - x, A = x * len;
  const sc = Math.min((T.R - T.L - 40) / 20, (T.top[1] - T.top[0] - 40) / 18);
  const rx = T.L + 20, ry = T.top[0] + 24;
  let s = `<rect x="${rx}" y="${ry}" width="${len * sc}" height="${x * sc}" fill="var(--amt)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="2 4"/>`;
  s += txt(rx + len * sc / 2, ry - 6, `${fmt(len, 1)} m`, {anchor: 'middle', size: 13}) + txt(rx + len * sc + 6, ry + x * sc / 2 + 5, `${fmt(x, 1)} m`, {size: 13}) + txt(T.R - 6, ry + 6, '40 m of fence', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  const B = plane(T.L, T.R, T.bot[0], T.bot[1], [0, 20], [0, 115], {yl: 'garden area, m²', xl: 'width, m'});
  s += B.s + `<path d="${path(w => w * (20 - w), 0, 20, B.X, B.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>` + dot(B.X(x), B.Y(A), 'var(--ink)');
  if (step === 'top9') { const m = 20 - 2 * x; s += seg(B.X(x - 3), B.Y(A - 3 * m), B.X(x + 3), B.Y(A + 3 * m), 'var(--rate)', 2.5); if (Math.abs(m) < .3) s += txt(B.X(x), B.Y(A) - 14, 'flat at the top', {anchor: 'middle', size: 14, fill: 'var(--rate)'}); }
  return {svg: s, read: cell('width', `${fmt(x, 1)} m`) + cell('length', `${fmt(len, 1)} m`) + cell('area', `${fmt(A, 1)} m²`, true) + cell('steepness', fmt(20 - 2 * x, 1)), label: `Garden ${fmt(x, 1)} by ${fmt(len, 1)} meters`};
}
function drawLadder(W, H, step, p) {
  const x = step === 'ladder9' ? 2 + 7.6 * p : step === 'breaks9' ? 9.6 : 2, y = Math.sqrt(100 - x * x);
  const sc = Math.min((W - 80) / 11, (H - 70) / 11), ox = 40, oy = H - 34;
  let s = seg(ox, oy, W - 20, oy, 'var(--ink)', 2) + seg(ox, oy, ox, 20, 'var(--ink)', 2);
  s += seg(ox + x * sc, oy, ox, oy - y * sc, 'var(--amt)', 5) + dot(ox + x * sc, oy, 'var(--ink)', 5) + dot(ox, oy - y * sc, 'var(--rate)', 6);
  s += txt(ox + x * sc, oy + 22, `foot ${fmt(x, 1)} ft out`, {anchor: 'middle', size: 13}) + txt(ox + 10, oy - y * sc - 8, `top ${fmt(y, 2)} ft up`, {size: 13, fill: 'var(--rate)'});
  s += txt(W - 24, 36, '10 ft ladder; foot slides out 1 ft every second', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  const v = x / y;
  return {svg: s, read: cell('foot out', `${fmt(x, 1)} ft`) + cell('top height', `${fmt(y, 2)} ft`) + cell('foot speed', '1 ft/s') + cell('top falls at', step === 'guess9' ? '?' : `${fmt(v, 2)} ft/s`, step !== 'guess9'), label: 'A ladder sliding down a wall'};
}
/* ch10: fundamental theorem */
const rF = t => 3 * Math.sin(Math.PI * t / 12), FF = t => 36 / Math.PI * (1 - Math.cos(Math.PI * t / 12));
function drawLinked(W, H, step, p) {
  const br = step === 'breaks10', rr = br ? (t => t < 8 ? rF(t) : 0) : rF, FFF = br ? (t => t < 8 ? FF(t) : FF(8)) : FF;
  const n = W < 520, gL = n ? 40 : 52, gR = W - 20, mid = H * .5;
  const top = axes({gL, gR, gT: 36, gB: mid - 26, xMax: 12, yMax: 25, xt: [0, 3, 6, 9, 12], yt: [0, 10, 20], yl: 'total: water in tub, gal'});
  const bot = axes({gL, gR, gT: mid + 28, gB: H - 30, xMax: 12, yMax: 3.5, xt: [0, 3, 6, 9, 12], xu: 'min', yt: [0, 1, 2, 3], yl: 'rate: tap flow, gal/min'});
  let s = top.s + bot.s;
  const t = step === 'hook10' ? 12 * p : step === 'link10' ? 1 + 10 * p : 12;
  if (t > .01) s += `<polygon points="${poly(rr, 0, t, bot.X, bot.Y)}" fill="var(--amt)" fill-opacity=".28"/>` + `<path d="${path(FFF, 0, t, top.X, top.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
  s += `<path d="${path(rr, 0, 12, bot.X, bot.Y, 120)}" fill="none" stroke="var(--rate)" stroke-width="3"/>`;
  if (step === 'guess10') s += dot(top.X(6), top.Y(FF(6)), 'var(--ink)') + txt(top.X(6) + 10, top.Y(FF(6)) + 18, 'steepest here: why?', {size: 14});
  if (step === 'link10') { const m = rr(t) * (top.Y(0) - top.Y(1)) / (top.X(1) - top.X(0)); const dx = 40; s += seg(top.X(t) - dx, top.Y(FFF(t)) + m * dx, top.X(t) + dx, top.Y(FFF(t)) - m * dx, 'var(--rate)', 2.5) + dot(top.X(t), top.Y(FFF(t))) + dot(bot.X(t), bot.Y(rr(t)), 'var(--rate)') + seg(top.X(t), top.Y(FFF(t)), bot.X(t), bot.Y(0), 'var(--quiet)', 1, '3 5'); }
  if (step === 'names10') s += txt(gL + 10, mid + 46, `∫₀¹² r(t) dt = F(12) − F(0) = ${fmt(FF(12), 1)} gal`, {size: 15});
  if (br) s += txt(bot.X(8) + 6, bot.Y(2.6), 'tap slammed shut', {size: 13, fill: 'var(--no)'}) + txt(top.X(8) + 6, top.Y(FF(8)) + 20, 'corner', {size: 13, fill: 'var(--no)'});
  return {svg: s, read: cell('time', `${fmt(t, 1)} min`) + cell('tap flow now', `${fmt(rr(t), 2)} gal/min`) + cell('water so far', `${fmt(FFF(t), 1)} gal`) + cell("total's steepness", `${fmt(rr(t), 2)}`, true), label: 'Rate and total panels for a tap that opens then closes'};
}
/* ch11: plus C */
function drawPlusC(W, H, step, p) {
  let s = '';
  if (step === 'breaks11') {
    const n = W < 520, g = G(W, H, n), ax = axes({...g, xMax: 3, yMax: 1.1, xt: [0, 1, 2, 3], yt: [0, .5, 1], yl: 'flow = e^(−t²): no neat backward formula'});
    s = ax.s; const f = t => Math.exp(-t * t), N = 12, dt = 3 / N;
    for (let i = 0; i < N; i++) s += `<rect x="${ax.X(i * dt)}" y="${ax.Y(f(i * dt))}" width="${ax.X(dt) - ax.X(0)}" height="${ax.Y(0) - ax.Y(f(i * dt))}" fill="var(--amt)" fill-opacity=".25" stroke="var(--amt)" stroke-width=".8"/>`;
    s += `<path d="${path(f, 0, 3, ax.X, ax.Y)}" fill="none" stroke="var(--rate)" stroke-width="3"/>`;
    return {svg: s, read: cell('rate', 'e^(−t²)') + cell('backward formula', 'none neat') + cell('fallback', 'slices', true) + cell('', ''), label: 'A bell-shaped rate added up with slices'};
  }
  const n = W < 520, g = G(W, H, n), ax = axes({...g, xMax: 4, yMax: 28, xt: [0, 1, 2, 3, 4], xu: 'h', yt: [0, 10, 20], yl: 'water in each tub, gal'});
  s = ax.s; const t0 = step === 'hook11' ? .5 + 3 * p : 2.5;
  for (const C of [0, 5, 10]) {
    s += `<path d="${path(t => t * t + C, 0, 4, ax.X, ax.Y)}" fill="none" stroke="${C === 0 ? 'var(--amt)' : 'var(--quiet)'}" stroke-width="${C === 0 ? 3 : 2}"/>`;
    const m = 2 * t0, y0 = t0 * t0 + C; s += seg(ax.X(t0 - .5), ax.Y(y0 - .5 * m), ax.X(t0 + .5), ax.Y(y0 + .5 * m), 'var(--rate)', 2.5) + dot(ax.X(t0), ax.Y(y0), 'var(--ink)', 4);
    s += txt(ax.X(4) - 4, ax.Y(16 + C) + 18, `+ ${C}`, {anchor: 'end', size: 14, fill: 'var(--quiet)'});
  }
  if (step === 'names11') s += txt(g.gL + 10, g.gT + 18, '∫ 2t dt = t² + C', {size: 17});
  if (step === 'guess11') s += txt(g.gL + 10, g.gT + 18, 'same flow all day, different starts', {size: 14});
  return {svg: s, read: cell('time', `${fmt(t0, 2)} h`) + cell('flow (steepness)', `${fmt(2 * t0, 2)} gal/h`, true) + cell('tub levels', `${fmt(t0 * t0, 1)}, ${fmt(t0 * t0 + 5, 1)}, ${fmt(t0 * t0 + 10, 1)}`) + cell('the gaps', '+ C'), label: 'Three tubs with the same flow and different starting water'};
}
/* ch12: vase and average */
function drawVase(W, H, step, p) {
  const P = plane(20, W - 20, 20, H - 20, [-.3, 4.4], [-2.6, 2.6], {yl: 'y = √x, spun around the axis'});
  const f = Math.sqrt; let s = P.s;
  if (step === 'hook12') {
    s += `<path d="${path(f, 0, 4, P.X, P.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
    s += `<g opacity="${ease(p * 1.2)}"><path d="${path(x => -f(x), 0, 4, P.X, P.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/><ellipse cx="${P.X(4)}" cy="${P.Y(0)}" rx="${(P.X(.35) - P.X(0))}" ry="${P.Y(0) - P.Y(2)}" fill="none" stroke="var(--ink)" stroke-width="2"/></g>`;
    return {svg: s, read: cell('curve', 'y = √x') + cell('from', 'x = 0 to 4') + cell('spun into', 'a vase', p > .5) + cell('', ''), label: 'A curve spun into a vase shape'};
  }
  const N = step === 'discs12' ? [4, 8, 16, 32][Math.min(3, Math.floor(p * 4))] : 32, dx = 4 / N; let V = 0;
  for (let i = 0; i < N; i++) { const x = i * dx, rr = f(x); V += Math.PI * rr * rr * dx; s += `<rect x="${P.X(x)}" y="${P.Y(rr)}" width="${P.X(dx) - P.X(0)}" height="${P.Y(-rr) - P.Y(rr)}" fill="var(--amt)" fill-opacity=".25" stroke="var(--amt)" stroke-width="${N > 16 ? .5 : 1}"/>`; }
  s += `<path d="${path(f, 0, 4, P.X, P.Y)}" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="${path(x => -f(x), 0, 4, P.X, P.Y)}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  if (step === 'names12') s += txt(P.X(.2), P.Y(2.3), 'V = ∫₀⁴ π(√x)² dx = 8π', {size: 16});
  return {svg: s, read: cell('discs', N) + cell('each disc', 'π r² × Δx') + cell('stack volume', fmt(V, 2)) + cell('exact', '8π ≈ 25.13', true), label: `${N} discs stacked into a vase`};
}
function drawAvg(W, H, step, p) {
  const n = W < 520, g = G(W, H, n), ax = axes({...g, xMax: 3, yMax: 10, xt: [0, 1, 2, 3], xu: 'h', yt: [0, 3, 6, 9], yl: 'degrees above the dawn low, °F'});
  const X = ax.X, Y = ax.Y, k = step === 'avg12' ? ease(p * 1.2) : 0; let s = ax.s;
  s += seg(X(0), Y(4.5), X(3), Y(4.5), 'var(--quiet)', 1.5, '6 5') + txt(X(3) - 4, Y(4.5) - 8, 'high-low average 4.5', {anchor: 'end', size: 13, fill: 'var(--quiet)'});
  if (step !== 'guess12') { s += `<polygon points="${poly(t => (1 - k) * t * t + k * 3, 0, 3, X, Y)}" fill="var(--amt)" fill-opacity=".3" stroke="var(--amt)"/>`; if (k > .95) s += txt(X(.2), Y(3) - 8, 'same area, flat top: 3', {size: 14, fill: 'var(--amt)'}); }
  s += `<path d="${path(t => t * t, 0, 3, X, Y)}" fill="none" stroke="var(--rate)" stroke-width="3"/>`;
  if (step === 'names12') s += txt(g.gL + 10, g.gT + 18, 'average = (1 ÷ 3) × ∫₀³ t² dt = 9 ÷ 3 = 3', {size: 15});
  return {svg: s, read: cell('low', '0') + cell('high', '9') + cell('high-low average', '4.5') + cell('true average', step === 'guess12' ? '?' : '3', step !== 'guess12'), label: 'A warming morning and its true average'};
}
/* ch13: compounding and e */
const NS = [1, 2, 4, 12, 52, 365];
function drawCompound(W, H, step, p) {
  const n = W < 520, g = G(W, H, n), ax = axes({...g, xMax: 6, yMax: 3, xt: [], yt: [0, 1, 2, 3], yl: 'money after a year from $1, $'});
  let s = ax.s + seg(ax.X(0), ax.Y(Math.E), ax.X(6), ax.Y(Math.E), 'var(--rate)', 2, '6 4') + txt(ax.X(0) + 8, ax.Y(Math.E) - 8, 'ceiling: e ≈ 2.718', {size: 14, fill: 'var(--rate)'});
  const shown = step === 'guess13' ? 1 : step === 'hook13' ? 1 + Math.min(5, Math.floor(p * 6)) : 6, bw = (ax.X(1) - ax.X(0)) * .6;
  const names = ['yearly', 'twice', 'quarterly', 'monthly', 'weekly', 'daily'];
  for (let i = 0; i < shown; i++) { const v = (1 + 1 / NS[i]) ** NS[i], x = ax.X(i + .5) - bw / 2; s += `<rect x="${x}" y="${ax.Y(v)}" width="${bw}" height="${ax.Y(0) - ax.Y(v)}" fill="var(--amt)" fill-opacity=".35" stroke="var(--amt)"/>` + txt(x + bw / 2, ax.Y(v) - 6, '$' + fmt(v, 2), {anchor: 'middle', size: 13}) + txt(x + bw / 2, g.gB + 19, n ? NS[i] + '×' : names[i], {anchor: 'middle', size: 13, fill: 'var(--quiet)'}); }
  const last = NS[shown - 1], v = (1 + 1 / last) ** last;
  return {svg: s, read: cell('interest added', `${last}× a year`) + cell('after a year', '$' + fmt(v, 4), true) + cell('every second', step === 'guess13' ? '?' : '$2.7183') + cell('ceiling', 'e'), label: 'Money from compounding more and more often'};
}
function drawExpo(W, H, step, p) {
  if (step === 'breaks13') {
    const P = plane(20, W - 20, 20, H - 20, [0, 4], [0, 10], {yl: 'population, thousands', xl: 'years'});
    const ex = x => Math.exp(1.05 * x), lg = x => 8 / (1 + 7 * Math.exp(-1.2 * x));
    let s = P.s + `<path d="${path(ex, 0, Math.log(10) / 1.05, P.X, P.Y)}" fill="none" stroke="var(--quiet)" stroke-width="2" stroke-dasharray="6 4"/><path d="${path(lg, 0, 4, P.X, P.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
    s += txt(P.X(1.9), P.Y(9.3), 'pure snowball', {size: 13, fill: 'var(--quiet)'}) + txt(P.X(3.9), P.Y(8) + 20, 'real: runs out of room', {anchor: 'end', size: 13, fill: 'var(--amt)'});
    return {svg: s, read: cell('pure growth', 'forever') + cell('real growth', 'levels off', true) + cell('limit here', '8 thousand') + cell('', ''), label: 'Pure exponential growth against growth that levels off'};
  }
  const x0 = .2 + 1.7 * p, P = plane(20, W - 20, 20, H - 20, [0, 2.1], [0, 8.5], {yl: 'y = eˣ'}), y0 = Math.exp(x0);
  let s = P.s + `<path d="${path(Math.exp, 0, 2.1, P.X, P.Y)}" fill="none" stroke="var(--amt)" stroke-width="3"/>`;
  const xa = Math.max(0, x0 - .5), xb = Math.min(2.1, x0 + .5); s += seg(P.X(xa), P.Y(y0 + y0 * (xa - x0)), P.X(xb), P.Y(y0 + y0 * (xb - x0)), 'var(--rate)', 2.5) + dot(P.X(x0), P.Y(y0), 'var(--ink)');
  s += seg(P.X(x0), P.Y(0), P.X(x0), P.Y(y0), 'var(--quiet)', 1, '3 4');
  return {svg: s, read: cell('x', fmt(x0, 2)) + cell('height eˣ', fmt(y0, 3)) + cell('steepness', fmt(y0, 3), true) + cell('same?', 'always'), label: 'e to the x, whose steepness equals its height'};
}
Object.assign(SCENES, {net: drawNet, conv: drawConv, secant: drawSecant, mvt: drawMVT, tangent: drawTangent, cross: drawCross, gears: drawGears, power: drawPower, fence: drawFence, ladder: drawLadder, linked: drawLinked, plusc: drawPlusC, vase: drawVase, avg: drawAvg, compound: drawCompound, expo: drawExpo});

/* ---------- chapters 5 to 13 as data ---------- */
const GQ = (id, correct, ok, no, opts) => ({id, correct, ok, no, opts});
const MORE = [
{n: 5, act: 'Act 1: Things that pile up', name: 'The exact total', intro: 'Chapter 4 showed the guesses close in on one number. That number is the exact total, and it can count water flowing out as negative.',
 rem: ['What does "limit" mean in plain words?', [['The one number the guesses can get as close to as you like', 1], ['The last guess you can compute', 0], ['A number the guesses can never get near', 0]], 'The limit is the one number the guesses can get as close to as you like.'],
 sheets: [['net', '5A'], ['conv', '5B']],
 cards: [
  ['net', 'hook5', 1.4, 'The scene', 'A tap and a drain', '<p>Water flows in at 3 gallons a minute for 4 minutes. Then the drain wins: 2 gallons a minute flow out for 3 minutes.</p><p>Scroll and the minutes run. Watch the change in the tub.</p>'],
  ['net', 'guess5', 1, 'Your guess first', 'How much did the tub gain?', '<p>Flow is +3 for 4 minutes, then −2 for 3 minutes.</p>', GQ('n5', '6', 'Yes: 12 in, 6 out, so the tub gained 6 gallons.', 'Not quite. Outflow counts against the total: 12 − 6 = +6 gallons.', [['18', '18 gallons'], ['6', '6 gallons'], ['12', '12 gallons']])],
  ['net', 'net5', 1.3, 'Count out as minus', 'Below the line subtracts', '<p>Flow below zero means water leaving, so that area counts as negative. The running total drops from 18 to the real answer, 6.</p>'],
  ['conv', 'conv5', 1.5, 'Back to the climbing tap', 'Slices close in on one number', '<p>For chapter 3\'s tub, scroll to go from 4 slices to 8, 16, then 64. The under-guess and over-guess squeeze together on 16 gallons.</p><p>That squeezed number is the exact total.</p>'],
  ['conv', 'names5', 1.1, 'Now in symbols', 'The integral', '<p class="formula">∫₀⁴ 2t dt = 16</p><p>Read ∫ as "the sum of" and dt as "a little bit of time": the sum of flow × a little bit of time, from 0 to 4 minutes.</p><p><b>Real name:</b> definite integral. It gives the <b>net change</b>.</p>'],
  ['net', 'breaks5', 1.1, 'Where this picture breaks', 'Area is only the drawing', '<p>We drew the total as an area, but the total is water. Area is how we draw it. The same idea totals distance from speed, or money from a rate of pay.</p>']],
 prac: [['A car goes 20 m/s for 5 s, then 10 m/s for 3 s. How far?', ['20 × 5 = 100 m', '10 × 3 = 30 m', 'Total: <b>130 m</b>']], ['An account gains $50 a week for 6 weeks, then loses $30 a week for 4 weeks. Net change: 300 − ___', '<b>120</b>, so the net change is <b>$180</b>.'], ['The flow climbs evenly from 0 to 8 gallons a minute over 4 minutes. What is the exact total?', '<b>16 gallons</b>: a triangle 4 wide and 8 tall. It sits between chapter 3\'s guesses of 12 and 20.']],
 names: [['The exact total', 'Definite integral, ∫ₐᵇ r(t) dt'], ['In minus out', 'Net change'], ['∫ and dt', '"The sum of" and "a little bit of t" (Silvanus Thompson, 1910)']]},
{n: 6, act: 'Act 2: Things that change right now', name: 'Fast over a trip, fast right now', intro: 'Act 2 turns the question around: not how much piles up, but how fast something is changing.',
 rem: ['+3 gal/min for 4 minutes, then −2 for 3 minutes. Change in the tub?', [['+18 gallons', 0], ['+6 gallons', 1], ['+12 gallons', 0]], '12 in, 6 out: +6 gallons.'],
 sheets: [['secant', '6A'], ['mvt', '6B']],
 cards: [
  ['secant', 'hook6', 1.5, 'The scene', 'Average speed over a stretch', '<p>A cart rolls so its distance is t² meters after t seconds. Average speed over a stretch is change in distance ÷ change in time: the steepness of the line joining two points.</p><p>Scroll to shrink the stretch after 3 s. The average settles on 6 m/s.</p>'],
  ['mvt', 'guess6', 1, 'Your guess first', 'Were you ever going exactly 60?', '<p>You drove 180 miles in 3 hours, an average of 60 mph, speeding up and slowing down along the way.</p>', GQ('m6', 'yes', 'Yes. If your speed changes smoothly, it has to pass through 60 at least once.', 'It\'s yes. If your speed changes smoothly, it can\'t stay above 60 or below 60 the whole time and still average 60.', [['no', 'Not necessarily'], ['yes', 'Yes, at least once'], ['steady', 'Only if you drove steady']])],
  ['mvt', 'mvt6', 1.4, 'See it', 'Above, below, and through', '<p>The speedometer swings above and below 60. To average 60 it has to cross 60, and every crossing is a moment at exactly 60.</p>'],
  ['secant', 'names6', 1, 'Now in symbols', 'Average rate of change', '<p class="formula">[s(b) − s(a)] ÷ (b − a)</p><p><b>Real names:</b> average rate of change; the joining line is a <b>secant line</b>. The "has to hit the average" fact is the Mean Value Theorem.</p>'],
  ['mvt', 'breaks6', 1, 'Where this picture breaks', 'Speedometers average too', '<p>A real speedometer also averages over a tiny stretch of time. The math pushes that stretch as small as you like. Chapter 7 does that.</p>']],
 prac: [['Distance s = t² meters. Average speed from t = 1 to t = 3?', ['(9 − 1) ÷ (3 − 1)', '= 8 ÷ 2 = <b>4 m/s</b>']], ['From t = 2 to t = 4: (16 − 4) ÷ (4 − 2) = ___', '<b>6 m/s</b>'], ['From t = 3 to t = 3.1, then guess the speed at exactly t = 3.', '(9.61 − 9) ÷ 0.1 = <b>6.1 m/s</b>, so about <b>6 m/s</b> at t = 3.']],
 names: [['Change ÷ time over a stretch', 'Average rate of change'], ['The line joining two points', 'Secant line'], ['A smooth trip hits its average speed', 'Mean Value Theorem']]},
{n: 7, act: 'Act 2: Things that change right now', name: 'Steepness at one spot', intro: 'Shrink chapter 6\'s stretch to nothing and you get the speed right now.',
 rem: ['Average speed for s = t² from t = 3 to t = 3.1?', [['6 m/s', 0], ['6.1 m/s', 1], ['9.61 m/s', 0]], '(9.61 − 9) ÷ 0.1 = 6.1 m/s.'],
 sheets: [['tangent', '7A'], ['cross', '7B']],
 cards: [
  ['tangent', 'hook7', 1.4, 'The scene', 'Zoom in on a curve', '<p>Zoom in on y = x² at x = 3, like zooming in on a curved road on a map. It starts to look like a straight line.</p><p>That line\'s steepness is the rate right there.</p>'],
  ['tangent', 'trap7', 1.3, 'Trap it', 'From ahead and from behind', '<p>Draw lines to a point just ahead and a point just behind. As the step shrinks, one steepness comes down and the other comes up. They trap one number: 6.</p>'],
  ['cross', 'guess7', 1, 'Your guess first', 'Can a tangent line cross its curve?', '<p>The sheet shows y = x³ with a flat line through x = 0.</p>', GQ('c', 'yes', 'Yes. A tangent matches the curve\'s steepness at the point; it can cross there, and touch elsewhere too.', 'It can. A tangent matches the steepness at the point. At a bend like this one it crosses, and on other curves it can touch again far away.', [['no', 'No, it only touches'], ['yes', 'Yes, it can']])],
  ['tangent', 'slide7', 1.5, 'Slide the point', 'A steepness graph draws itself', '<p>Slide the point along the curve. Underneath, its steepness is plotted at every spot. The pattern: steepness = 2x.</p>'],
  ['tangent', 'names7', 1, 'Now in symbols', 'The derivative', '<p class="formula">f′(x) = 2x &nbsp; or &nbsp; dy/dx = 2x</p><p>Read dy/dx as "a little bit of y over a little bit of x."</p><p><b>Real names:</b> derivative; the zoomed-in line is the <b>tangent line</b>.</p>'],
  ['cross', 'breaks7', 1.2, 'Where this picture breaks', 'Corners never straighten', '<p>At a sharp corner, like the point of a V, zooming in never makes it straight. Steepness is −1 on one side and +1 on the other, so there is no single steepness there.</p>']],
 prac: [['Steepness of y = x² at x = 3, using lines 0.1 ahead and behind.', ['Ahead: (3.1² − 9) ÷ 0.1 = 6.1', 'Behind: (9 − 2.9²) ÷ 0.1 = 5.9', 'Trapped: <b>6</b>']], ['At x = 5: ahead 10.1, behind 9.9, so the steepness is ___', '<b>10</b>'], ['At x = −2.', 'Between −4.1 and −3.9, so <b>−4</b>. Pattern: steepness = 2x.']],
 names: [['Steepness at one spot', 'Derivative, f′(x) or dy/dx'], ['The zoomed-in line', 'Tangent line'], ['Smooth enough to have one', 'Differentiable']]},
{n: 8, act: 'Act 2: Things that change right now', name: 'Shortcuts for steepness', intro: 'Patterns repeat, so we save them as shortcuts.',
 rem: ['Steepness of x² at x = 5?', [['25', 0], ['10', 1], ['5', 0]], 'Steepness of x² is 2x, so 10.'],
 sheets: [['gears', '8A'], ['power', '8B']],
 cards: [
  ['gears', 'hook8', 1.4, 'The scene', 'Linked gears', '<p>Gear A turns 3 times for each turn of B. B turns 2 times for each turn of C. Scroll to turn C once.</p><p>A turns 3 × 2 = 6 times. Linked rates multiply.</p>'],
  ['gears', 'guess8', 1, 'Your guess first', 'How fast is the bike going?', '<p>The pedals turn 1.5 times a second. Each pedal turn spins the back wheel 2 times. Each wheel turn moves the bike 2 m.</p>', GQ('g8', '6', 'Yes: 1.5 × 2 × 2 = 6 m/s. Linked rates multiply.', 'Not quite. Linked rates multiply: 1.5 × 2 × 2 = 6 m/s.', [['5.5', '5.5 m/s'], ['6', '6 m/s'], ['3', '3 m/s']])],
  ['gears', 'chain8', 1.2, 'See it', 'Rates pass down the chain', '<p>Each link in the chain multiplies the rate: turns per second, times wheel turns per pedal turn, times meters per wheel turn.</p><p>This is the <b>chain rule</b>: an inner gear turning inside an outer one.</p>'],
  ['power', 'power8', 1.4, 'The power shortcut', 'Bring the power down', '<p>Slide along y = x³ and plot its steepness. You get 3x². For x² it was 2x. The pattern: bring the power down front and lower it by one.</p>'],
  ['power', 'names8', 1.1, 'Now in symbols', 'The rules', '<p class="formula">xⁿ → n·xⁿ⁻¹<br>(f + g)′ = f′ + g′<br>chain: outer steepness × inner steepness</p><p><b>Real names:</b> power rule, sum rule, constant multiple rule, product rule, chain rule.</p><p>Where this breaks: shortcuts don\'t replace knowing what steepness means. If one gives a strange answer, go back to the zoom.</p>']],
 prac: [['Steepness of 3x⁴ + 2x.', ['Power rule: 3 × 4x³ = 12x³', 'Steepness of 2x is 2', 'Answer: <b>12x³ + 2</b>']], ['Steepness of (2x + 1)³ = 3(2x + 1)² × ___', '<b>2</b>, the inner gear\'s rate, so <b>6(2x + 1)²</b>.'], ['Steepness of (x² + 1)⁵.', '<b>10x(x² + 1)⁴</b>']],
 names: [['Bring the power down', 'Power rule'], ['Linked rates multiply', 'Chain rule'], ['Steepness of a sum', 'Sum rule']]},
{n: 9, act: 'Act 2: Things that change right now', name: 'Tops, bottoms and linked rates', intro: 'Steepness finds the best garden and tells you how fast a ladder falls.',
 rem: ['Steepness of 5x³ − 4x²?', [['15x² − 8x', 1], ['15x³ − 8x²', 0], ['5x² − 4x', 0]], 'Power rule on each part: 15x² − 8x.'],
 sheets: [['fence', '9A'], ['ladder', '9B']],
 cards: [
  ['fence', 'hook9', 1.4, 'The scene', 'The biggest garden from 40 m of fence', '<p>Scroll to stretch the garden. Width plus length is always 20 m. The area rises, peaks, then falls.</p>'],
  ['fence', 'top9', 1.3, 'Find the top', 'Flat at the top', '<p>At a smooth peak the tangent goes flat: steepness 0. Area = 20x − x², steepness = 20 − 2x, which is 0 at x = 10. A 10 × 10 square gives 100 m².</p>'],
  ['ladder', 'guess9', 1, 'Your guess first', 'Does the top slide down steadily?', '<p>A 10 ft ladder\'s foot slides out at a steady 1 ft per second.</p>', GQ('l9', 'faster', 'Yes. The top speeds up as it nears the floor.', 'Not quite. The top speeds up as it nears the floor.', [['steady', 'Yes, steady'], ['faster', 'No, it speeds up'], ['slower', 'No, it slows down']])],
  ['ladder', 'ladder9', 1.5, 'Watch it', 'Tied lengths, tied rates', '<p>Foot and top are tied by one rule: foot² + top² = 10². So their rates are tied too. The top falls at (foot ÷ top) ft per second, which grows as the top gets low.</p><p><b>Real names:</b> optimization, critical point (f′ = 0), related rates.</p>'],
  ['ladder', 'breaks9', 1, 'Where this picture breaks', 'Real "best" has more rules', '<p>Near the floor the formula says the top falls impossibly fast; a real ladder slips off the wall first. And a real garden also needs a gate.</p>']],
 prac: [['40 m of fence around a rectangle. Biggest area?', ['Width x, length 20 − x, area 20x − x²', 'Steepness 20 − 2x = 0 at x = 10', '<b>10 × 10 = 100 m²</b>']], ['60 m of fence: area 30x − x², steepness 30 − 2x = 0 at x = ___', '<b>15</b>, so 225 m².'], ['60 m of fence along a river (no fence on the river side). Sides x, x and 60 − 2x.', '<b>x = 15</b>, length 30, area <b>450 m²</b>.']],
 names: [['Best value', 'Optimization; maximum or minimum'], ['Where steepness is 0', 'Critical point'], ['Tied rates', 'Related rates']]},
{n: 10, act: 'Act 3: How they fit together', name: 'Two sides of one coin', intro: 'Piling up and steepness turn out to undo each other.',
 rem: ['Under-guess for flow readings 0, 2, 4, 6 and 8 gal/min, one minute each?', [['12 gallons', 1], ['20 gallons', 0], ['16 gallons', 0]], '0 + 2 + 4 + 6 = 12; the exact 16 sits above it.'],
 sheets: [['linked', '10']],
 cards: [
  ['linked', 'hook10', 1.4, 'The scene', 'A tap that opens, then closes', '<p>Back to the linked panels: total on top, rate below. The tap opens for 6 minutes, then closes over the next 6.</p>'],
  ['linked', 'guess10', 1, 'Your guess first', 'Why is the total steepest at minute 6?', '<p>The water-in-tub graph climbs fastest at minute 6.</p>', GQ('f10', 'tap', 'Yes. The total grows fastest when water flows in fastest.', 'It\'s the tap. The total grows fastest when water flows in fastest; the tub isn\'t fullest until the end.', [['full', 'The tub is fullest'], ['tap', 'The tap is flowing hardest'], ['off', 'The tap is turning off']])],
  ['linked', 'link10', 1.6, 'See it', 'Rate height = total steepness', '<p>Slide the end time. The tangent on the total always has the same steepness as the rate\'s height right below it.</p><p>The total grows exactly as fast as the rate says.</p>'],
  ['linked', 'names10', 1.1, 'Now in symbols', 'The Fundamental Theorem', '<p class="formula">F′ = f &nbsp;and&nbsp; ∫ₐᵇ f(t) dt = F(b) − F(a)</p><p>To find a total, find any amount whose steepness is the rate, then take how much it changed.</p><p><b>Real name:</b> Fundamental Theorem of Calculus.</p>'],
  ['linked', 'breaks10', 1.1, 'Where this picture breaks', 'Slam the tap', '<p>Slam the tap shut and the total graph gets a corner. Totals still work, but there is no single steepness at that instant.</p>']],
 prac: [['Flow 2t gal/min from 0 to 4 minutes. Total?', ['An amount with steepness 2t is t²', '4² − 0² = <b>16 gallons</b>, same as chapter 5']], ['Speed 3t² m/s from t = 1 to t = 2. t³ has steepness 3t². Distance: 2³ − 1³ = ___', '<b>7 m</b>'], ['The sum of (2t + 1) dt from 0 to 3.', 't² + t, so <b>12</b>.']],
 names: [['Rate and total undo each other', 'Fundamental Theorem of Calculus'], ['An amount whose steepness is the rate', 'Antiderivative, F'], ['F(b) − F(a)', 'Evaluating the definite integral']]},
{n: 11, act: 'Act 3: How they fit together', name: 'Working backward', intro: 'To undo steepness, ask: what amount has this steepness?',
 rem: ['Why does the rate\'s height match the total\'s steepness?', [['The total grows exactly as fast as the rate says', 1], ['They happen to be equal for tubs', 0], ['Because areas are positive', 0]], 'The total grows exactly as fast as the rate says.'],
 sheets: [['plusc', '11']],
 cards: [
  ['plusc', 'hook11', 1.4, 'The scene', 'Rewind the gears', '<p>Flow is 2t gallons an hour. Which amount has steepness 2t? t² does. So does t² + 5, and t² + 10.</p><p>Scroll the marker: all three tubs have the same steepness at every moment.</p>'],
  ['plusc', 'guess11', 1, 'Your guess first', 'Same flow, same water?', '<p>Two tubs get the same flow all day. Do they hold the same amount at 5 pm?</p>', GQ('k11', 'depends', 'Right: it depends on how much each started with. That\'s the + C.', 'Not necessarily. It depends on how much each started with. That\'s the + C.', [['yes', 'Yes'], ['depends', 'Not necessarily']])],
  ['plusc', 'names11', 1.3, 'Now in symbols', 'Power rule backward, plus C', '<p class="formula">∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C</p><p>Raise the power by one, divide by the new power, add C for the unknown start. Undoing the chain rule means spotting the inner gear.</p><p><b>Real names:</b> antiderivative, indefinite integral, u-substitution.</p>'],
  ['plusc', 'breaks11', 1.1, 'Where this picture breaks', 'No neat formula', '<p>Some rates, like e^(−t²), have no neat backward formula. Then we go back to chapter 3\'s slices, and they still work.</p>']],
 prac: [['∫ 6x² dx', ['Raise the power: x³', 'Divide by 3 and keep the 6: 2x³', '<b>2x³ + C</b>. Check: steepness of 2x³ is 6x².']], ['∫ (4x³ + 2x) dx = x⁴ + ___ + C', '<b>x²</b>'], ['∫ 2x(x² + 1)⁴ dx. Hint: the inner gear is x² + 1.', '<b>(x² + 1)⁵ ÷ 5 + C</b>']],
 names: [['An amount with a given steepness', 'Antiderivative'], ['∫ f(x) dx with no limits', 'Indefinite integral'], ['Spot the inner gear', 'u-substitution']]},
{n: 12, act: 'Act 3: How they fit together', name: 'Using it on real things', intro: 'Every use follows the same move: slice it, write a little bit of it, take the sum.',
 rem: ['∫ 6x² dx?', [['12x + C', 0], ['2x³ + C', 1], ['6x³ + C', 0]], 'Raise the power, divide by the new power: 2x³ + C.'],
 sheets: [['vase', '12A'], ['avg', '12B']],
 cards: [
  ['vase', 'hook12', 1.3, 'The scene', 'A vase from a curve', '<p>Take the curve y = √x from 0 to 4 and spin it around the axis. It sweeps out a vase.</p>'],
  ['vase', 'discs12', 1.5, 'Slice it', 'Stack of discs', '<p>Slice the vase into discs. Each is a flat cylinder: π × radius² × a little bit of x. Scroll for thinner discs; the stack closes in on 8π ≈ 25.1.</p>'],
  ['avg', 'guess12', 1, 'Your guess first', 'Average of a warming morning', '<p>The temperature climbs from 0 to 9 degrees above the dawn low, curving upward. Is the average the middle of high and low, 4.5?</p>', GQ('a12', 'no', 'Right. Only a straight-line change averages to the middle. Here the true average is 3.', 'Not here. Only a straight-line change averages to the middle. The true average is total ÷ time = 3.', [['yes', 'Yes, 4.5'], ['no', 'No, something else']])],
  ['avg', 'avg12', 1.4, 'See it', 'Flatten the area', '<p>Squash the area under the curve into a rectangle with the same width. Its flat height is the true average: 9 ÷ 3 = 3.</p>'],
  ['vase', 'names12', 1.1, 'Now in symbols', 'Volume and average value', '<p class="formula">V = ∫ π r² dx<br>average = (1 ÷ (b − a)) ∫ₐᵇ f</p><p><b>Real names:</b> volume by discs, average value, area between curves. Where this breaks: real vases have walls and lumps; the model smooths them.</p>']],
 prac: [['Average of t² from 0 to 3.', ['∫₀³ t² dt = 27 ÷ 3 = 9', 'Divide by the width 3: <b>3</b>', 'The high-low middle, 4.5, is wrong here']], ['Average of 2t from 0 to 4: (1 ÷ 4) × 16 = ___', '<b>4</b>'], ['Spin y = √x from 0 to 4. Volume?', '∫₀⁴ πx dx = <b>8π ≈ 25.1</b>']],
 names: [['Stack of discs', 'Volume by discs (disk method)'], ['Total ÷ width', 'Average value of a function']]},
{n: 13, act: 'Bonus', name: 'Growing by how much you already have', intro: 'When the rate depends on how much you have, growth snowballs.',
 rem: ['Steepness at one spot, in plain words?', [['How fast it\'s changing right there', 1], ['How high the curve is', 0], ['The average over a trip', 0]], 'How fast it\'s changing right there: the steepness of the zoomed-in line.'],
 sheets: [['compound', '13A'], ['expo', '13B']],
 cards: [
  ['compound', 'hook13', 1.5, 'The scene', '$1 at 100% interest', '<p>Add the interest once a year and $1 becomes $2. Add half the interest twice, and you earn interest on interest. Scroll to add it more and more often.</p>'],
  ['compound', 'guess13', 1, 'Your guess first', 'Interest every second?', '<p>Add the interest every second for a year. How much do you end with?</p>', GQ('e13', '272', 'Yes, about $2.72. The totals run up against a ceiling: e.', 'Not quite. It runs up against a ceiling: about $2.72, the number e.', [['272', 'About $2.72'], ['1000', 'About $1,000'], ['inf', 'No limit']])],
  ['expo', 'names13', 1.5, 'The special curve', 'Steepness equals height', '<p>Slide along y = eˣ. At every point, its steepness equals its height. That is what makes e special.</p><p class="formula">d/dx eˣ = eˣ &nbsp;·&nbsp; y′ = ky means exponential growth</p><p><b>Real names:</b> exponential growth and decay, e.</p>'],
  ['expo', 'breaks13', 1.2, 'Where this picture breaks', 'Nothing grows forever', '<p>Money meets fees, populations meet limits on food and room, and coffee stops cooling at room temperature. Real growth levels off.</p>']],
 prac: [['Monthly: (1 + 1/12)¹² ≈ ?', ['1 + 1/12 ≈ 1.0833', 'Raised to the 12th power', '≈ <b>$2.61</b>']], ['Daily: (1 + 1/365)³⁶⁵ ≈ ___', '<b>$2.71</b>'], ['Coffee starts 60°F above room temperature; that gap halves every 10 minutes. After 30 minutes?', '60 × ½ × ½ × ½ = <b>7.5°F</b> above room temperature.']],
 names: [['Growth by how much you have', 'Exponential growth, y′ = ky'], ['The ceiling', 'e ≈ 2.71828'], ['Shrinking the same way', 'Exponential decay']]}
];
function chapterHTML(c) {
  const firstGuess = c.cards.findIndex(k => k[6]);
  const cards = c.cards.map(([sc, st, b, tag, h, body, gq], i) => {
    let inner = `<p class="tag">${tag}</p><h3>${h}</h3>${body}`;
    if (gq) inner += `<div class="choices">${gq.opts.map(([g, l]) => `<button type="button" class="g" data-g="${g}" aria-pressed="false">${l}</button>`).join('')}</div><label class="small">Why do you think so?<textarea placeholder="Because..."></textarea></label><div class="choices"><button type="button" class="lock" disabled>Lock in my guess</button><button type="button" class="redo" hidden>Guess again</button></div><p class="fb gfb" aria-live="polite"></p>`;
    const lock = firstGuess >= 0 && i > firstGuess ? '<p class="lockmsg">Lock in your guess first.</p>' : '';
    const ga = gq ? ` data-guess="${gq.id}" data-correct="${gq.correct}" data-ok="${gq.ok.replace(/"/g, '&quot;')}" data-no="${gq.no.replace(/"/g, '&quot;')}"` : '';
    return `<div class="card" data-scene="${sc}" data-step="${st}" data-b="${b}"${ga}><div class="pin"></div>${lock}<div class="body">${inner}</div></div>`;
  }).join('');
  const sheets = c.sheets.map(([sc, st]) => `<div class="sheet" data-scene="${sc}"><div class="svgbox grid-bg"><svg role="img"></svg><div class="stamp">sheet ${st}</div></div><div class="read" aria-live="polite"></div></div>`).join('');
  const [w, f, y] = c.prac;
  return `<section class="chap" id="ch${c.n}" data-ch="${c.n}" data-name="${c.name}">
<div class="grid-bg"><div class="band wrap"><p class="meta">Chapter ${c.n} · ${c.act}</p><div class="chead"><div><h2>${c.name}</h2><p style="margin-top:12px">${c.intro}</p></div>
<div class="panel remember"><p class="tag">Remember? (chapter ${c.n - 1})</p><p>${c.rem[0]}</p><div class="choices">${c.rem[1].map(([l, ok]) => `<button type="button" data-r="${ok}">${l}</button>`).join('')}</div><p class="fb" aria-live="polite" data-ex="${c.rem[2].replace(/"/g, '&quot;')}"></p></div></div></div></div>
<div class="pair grid-bg"><div class="stage"><div class="cards">${cards}</div><div class="gfx">${sheets}</div></div></div>
<div class="grid-bg"><section class="band wrap"><h3>Practice by hand</h3><div class="practice">
<div class="panel"><p class="tag">1 · Worked</p><p>${w[0]}</p><ol>${w[1].map(x => `<li>${x}</li>`).join('')}</ol></div>
<div class="panel"><p class="tag">2 · Finish it</p><p>${f[0]}</p><button type="button" class="reveal" aria-expanded="false">Show answer</button><div class="ans" hidden>${f[1]}</div></div>
<div class="panel"><p class="tag">3 · Yours</p><p>${y[0]}</p><button type="button" class="reveal" aria-expanded="false">Show answer</button><div class="ans" hidden>${y[1]}</div></div></div>
<details><summary>Real names from this chapter</summary><dl>${c.names.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></details>
${c.n === 13 ? '<p class="foot" style="margin-top:28px">That\'s the whole story: two questions, how fast and how much, and the surprise that each undoes the other.</p>' : ''}</section></div></section>`;
}
document.getElementById('ch4').insertAdjacentHTML('afterend', MORE.map(chapterHTML).join(''));

/* ---------- paired engine ---------- */
const CA = 0.3, GA = 0.24, AEND = 0.93;
const pairs = [...document.querySelectorAll('.pair')].map(el => {
  const cards = [...el.querySelectorAll('.card')];
  const sheets = {}; el.querySelectorAll('.sheet').forEach(sh => sheets[sh.dataset.scene] = {el: sh, svg: sh.querySelector('svg'), read: sh.querySelector('.read'), key: ''});
  const b = cards.map(c => parseFloat(c.dataset.b || 1));
  const total = b.reduce((x, y) => x + y, 0);
  let acc = 0; const seg = b.map(v => { const s = {s: acc / total, e: (acc + v) / total}; acc += v; return s; });
  el.style.height = `calc(${total * 100}svh + 100svh)`;
  seg.forEach((sg, i) => { sg.hold = i === 0 ? 0 : sg.s + (sg.e - sg.s) * CA; });
  return {el, Ls: null, stage: el.querySelector('.stage'), cards, sheets, seg, total, guessIdx: cards.map((c, i) => c.dataset.guess ? i : -1).filter(i => i >= 0)};
});

function lockedBy(P, i) { for (const g of P.guessIdx) if (g < i && !guesses[P.cards[g].dataset.guess]) return g; return -1; }

function drawSheet(P, scene, step, p) {
  const sh = P.sheets[scene]; if (!sh) return;
  const W = sh.svg.clientWidth, H = sh.svg.clientHeight; if (!W || !H) return;
  if (still) p = p < 0.34 ? 0 : p < 0.67 ? 0.5 : 1;
  const key = `${step}|${p.toFixed(3)}|${W}|${H}|${budget}|${guesses.b}|${root.dataset.sheet}`;
  if (sh.key === key) return; sh.key = key;
  const out = SCENES[scene](W, H, step, p);
  sh.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  sh.svg.innerHTML = out.svg; sh.read.innerHTML = out.read; sh.svg.setAttribute('aria-label', out.label);
}

function updatePair(P) {
  const vh = window.innerHeight, rc = P.el.getBoundingClientRect();
  const span = P.el.offsetHeight - vh;
  const tL = clamp(-rc.top / span);
  if (P.Ls === null || still || Math.abs(tL - P.Ls) > 0.2 || rc.top > vh || rc.bottom < 0) P.Ls = tL;
  else { P.Ls += (tL - P.Ls) * 0.1; if (Math.abs(tL - P.Ls) > 0.0003) needMore = true; else P.Ls = tL; }
  const L = P.Ls;
  const narrow = window.innerWidth <= 900;
  let i = P.seg.findIndex(sg => L < sg.e); if (i < 0) i = P.seg.length - 1;
  const sg = P.seg[i], u = (L - sg.s) / (sg.e - sg.s);
  const eff = j => { const lb = lockedBy(P, j); return lb >= 0 ? lb : j; };
  const sceneOf = j => P.cards[eff(j)].dataset.scene;
  /* cards */
  const off = vh * (narrow ? 0.2 : 0.3);
  P.cards.forEach((c, j) => {
    c.classList.toggle('locked', lockedBy(P, j) >= 0);
    let y = off, o = 0, bind = 0, bl = 0;
    if (j < i) { if (j === i - 1 && u < CA) { const k = ease(u / CA); y = -off * k; o = 1 - ease(u / (CA * 0.8)); bl = 7 * Math.sin(Math.PI * k); } else { y = -off; o = 0; } }
    else if (j === i) {
      if (i > 0 && u < CA) { const k = ease(u / CA); y = off * (1 - k); o = ease((u - CA * 0.2) / (CA * 0.8)); bl = 7 * Math.sin(Math.PI * k); } else { y = 0; o = 1; }
      bind = ease((u - CA) / 0.1) * (1 - ease((u - 0.9) / 0.1));
      if (i === 0) bind = ease(u / 0.1) * (1 - ease((u - 0.9) / 0.1));
    }
    c.style.filter = !still && bl > 0.4 ? `blur(${bl.toFixed(1)}px)` : 'none';
    const bx = narrow ? 0 : 14 * bind, by = narrow ? 6 * bind : 0;
    c.style.transform = `translate(${bx}px, ${y + by}px)`;
    c.style.opacity = o; c.style.visibility = o < 0.01 ? 'hidden' : 'visible';
    c.classList.toggle('bound', bind > 0.5);
    c.querySelector('.pin').style.opacity = bind;
  });
  P.stage.classList.toggle('tall', narrow && !!P.cards[i].dataset.guess && lockedBy(P, i) < 0);
  /* sheets */
  const cur = sceneOf(i), prev = i > 0 ? sceneOf(i - 1) : cur, change = cur !== prev;
  const gs = CA, ge = CA + GA;
  const gH = P.el.querySelector('.gfx').clientHeight;
  const tr = gH * 0.35;
  for (const [name, sh] of Object.entries(P.sheets)) {
    let y = tr, vis = false, o = 0, bl = 0;
    if (name === cur) {
      if (change && u < ge) { const k = ease((u - gs) / GA); y = tr * (1 - k); vis = u > gs; o = k; bl = 6 * Math.sin(Math.PI * k); } else { y = 0; vis = true; o = 1; }
    } else if (change && name === prev && u < ge) { const k = ease((u - gs) / GA); y = -tr * k; vis = true; o = 1 - k; bl = 6 * Math.sin(Math.PI * k); }
    sh.el.style.transform = `translateY(${y.toFixed(1)}px)`; sh.el.style.visibility = vis ? 'visible' : 'hidden'; sh.el.style.opacity = o.toFixed(3);
    sh.el.style.filter = !still && bl > 0.4 ? `blur(${bl.toFixed(1)}px)` : 'none';
  }
  /* drawing state */
  const start = change ? ge : CA;
  const ei = eff(i), stepName = P.cards[ei].dataset.step;
  if (lockedBy(P, i) >= 0) drawSheet(P, cur, stepName, 1);
  else if (i > 0 && u < start) {
    if (change) { drawSheet(P, prev, P.cards[eff(i - 1)].dataset.step, 1); drawSheet(P, cur, stepName, 0); }
    else drawSheet(P, cur, P.cards[eff(i - 1)].dataset.step, 1);
  } else {
    const p = i === 0 ? clamp(u / AEND) : clamp((u - start) / (AEND - start));
    drawSheet(P, cur, stepName, p);
  }
}

/* ---------- progress rail ---------- */
const rail = document.getElementById('rail'), railFill = document.getElementById('railFill');
const chaps = [...document.querySelectorAll('.chap')];
function buildRail() {
  rail.querySelectorAll('.tick,.dot').forEach(e => e.remove());
  const docH = document.documentElement.scrollHeight - window.innerHeight, vh = window.innerHeight;
  const frac = y => clamp(y / docH);
  pairs.forEach(P => P.seg.forEach(sg => { const d = document.createElement('div'); d.className = 'dot'; d.style.top = (frac(P.el.offsetTop + sg.hold * P.total * vh) * 100) + '%'; rail.appendChild(d); }));
  chaps.forEach(ch => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tick';
    b.style.top = (frac(ch.offsetTop) * 100) + '%';
    b.innerHTML = `<i></i><span>${ch.dataset.ch} · ${ch.dataset.name}</span>`;
    b.setAttribute('aria-label', `Jump to chapter ${ch.dataset.ch}: ${ch.dataset.name}`);
    b.addEventListener('click', () => window.scrollTo({top: ch.offsetTop, behavior: still ? 'auto' : 'smooth'}));
    b.dataset.y = ch.offsetTop; rail.appendChild(b);
  });
  updateRail();
}
function updateRail() {
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  railFill.style.height = (clamp(window.scrollY / docH) * 100) + '%';
  rail.querySelectorAll('.tick').forEach(t => t.classList.toggle('done', window.scrollY + 2 >= +t.dataset.y));
}

let needMore = false, pending = false;
function frame() { needMore = false; pairs.forEach(updatePair); updateRail(); if (needMore) kick(); }
function kick() { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; frame(); }); }
window.addEventListener('scroll', kick, {passive: true});
const sizer = new ResizeObserver(() => { pairs.forEach(P => Object.values(P.sheets).forEach(s => s.key = '')); frame(); });
pairs.forEach(P => sizer.observe(P.el.querySelector('.gfx')));
let railTimer; window.addEventListener('resize', () => { clearTimeout(railTimer); railTimer = setTimeout(buildRail, 150); });

/* ---------- settings ---------- */
const gearBtn = document.getElementById('gearBtn'), menu = document.getElementById('menu');
function syncMenu() {
  menu.querySelectorAll('[data-set]').forEach(b => { const on = b.dataset.set === 'sheet' ? b.dataset.v === sheetPref : b.dataset.v === (still ? 'still' : 'smooth'); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
}
function applySettings() { root.dataset.sheet = sheetPref; root.style.scrollSnapType = still ? 'none' : ''; syncMenu(); pairs.forEach(P => Object.values(P.sheets).forEach(s => s.key = '')); frame(); }
menu.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.set === 'sheet') { sheetPref = b.dataset.v; store.set('cs-sheet', sheetPref); }
  else { still = b.dataset.v === 'still'; store.set('cs-motion', b.dataset.v); }
  applySettings();
}));
gearBtn.addEventListener('click', e => { e.stopPropagation(); const open = menu.hidden; menu.hidden = !open; gearBtn.setAttribute('aria-expanded', open); if (open) menu.querySelector('[aria-checked=true]').focus(); });
document.addEventListener('click', e => { if (!menu.hidden && !document.getElementById('gear').contains(e.target)) { menu.hidden = true; gearBtn.setAttribute('aria-expanded', 'false'); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { menu.hidden = true; gearBtn.setAttribute('aria-expanded', 'false'); gearBtn.focus(); } });

/* ---------- guesses ---------- */
document.querySelectorAll('.card[data-guess]').forEach(card => {
  const id = card.dataset.guess, gb = [...card.querySelectorAll('.g')], lock = card.querySelector('.lock'), redo = card.querySelector('.redo'), fb = card.querySelector('.gfb');
  let pick = null;
  const show = () => {
    const v = guesses[id], ok = v === card.dataset.correct;
    gb.forEach(x => { x.setAttribute('aria-pressed', x.dataset.g === v); x.disabled = true; });
    lock.hidden = true; redo.hidden = false; fb.className = 'fb gfb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? card.dataset.ok : card.dataset.no;
  };
  gb.forEach(b => b.addEventListener('click', () => { pick = b.dataset.g; gb.forEach(x => x.setAttribute('aria-pressed', x === b)); lock.disabled = false; }));
  lock.addEventListener('click', () => { if (!pick) return; guesses[id] = pick; store.set('cs-g-' + id, pick); show(); pairs.forEach(P => Object.values(P.sheets).forEach(s => s.key = '')); frame(); });
  redo.addEventListener('click', () => { delete guesses[id]; store.set('cs-g-' + id, ''); pick = null; gb.forEach(x => { x.disabled = false; x.setAttribute('aria-pressed', 'false'); }); lock.hidden = false; lock.disabled = true; redo.hidden = true; fb.textContent = ''; pairs.forEach(P => Object.values(P.sheets).forEach(s => s.key = '')); frame(); });
  const saved = store.get('cs-g-' + id); if (saved) { guesses[id] = saved; show(); }
});

/* ---------- back to the guess ---------- */
pairs.forEach(P => P.cards.forEach((c, j) => {
  const lm = c.querySelector('.lockmsg'); if (!lm) return;
  const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Back to the guess';
  b.addEventListener('click', () => { const g = lockedBy(P, j); if (g < 0) return; const span = P.el.offsetHeight - window.innerHeight; window.scrollTo({top: P.el.offsetTop + P.seg[g].hold * span + 2, behavior: still ? 'auto' : 'smooth'}); });
  lm.appendChild(b);
}));

/* ---------- small interactions ---------- */
document.querySelectorAll('.remember').forEach(pn => pn.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => {
  const fb = pn.querySelector('.fb'), ok = b.dataset.r === '1'; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = (ok ? 'Right. ' : 'Not quite. ') + fb.dataset.ex;
})));
const checked = {};
document.querySelectorAll('#check [data-q]').forEach(pn => pn.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
  const ok = b.dataset.a === '1', fb = pn.querySelector('.fb');
  pn.querySelectorAll('[data-a]').forEach(x => x.setAttribute('aria-pressed', x === b));
  fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? 'Right.' : 'Refresher: ' + fb.dataset.hint;
  checked[pn.dataset.q] = ok;
  const n = Object.keys(checked).length, right = Object.values(checked).filter(Boolean).length, sum = document.getElementById('checkSum');
  if (n === 5) { sum.className = 'fb ' + (right === 5 ? 'ok' : 'no'); sum.textContent = right === 5 ? 'All five right. You\'re set: scroll on to chapter 1.' : `${right} of 5 right. Read the refreshers, then scroll on.`; }
})));
document.querySelectorAll('.reveal').forEach(b => b.addEventListener('click', () => {
  const a = b.nextElementSibling, open = a.hidden; a.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = open ? 'Hide answer' : 'Show answer';
}));
const bIn = document.getElementById('budget');
bIn.addEventListener('input', () => { budget = parseFloat(bIn.value); document.getElementById('budgetVal').textContent = `${fmt(budget, 1)} gal`; frame(); });
mq.addEventListener && mq.addEventListener('change', e => { if (!store.get('cs-motion')) { still = e.matches; applySettings(); } });

applySettings();
buildRail();
frame();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { buildRail(); pairs.forEach(P => Object.values(P.sheets).forEach(s => s.key = '')); frame(); });
}
