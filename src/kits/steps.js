/* The Temple Steps kit (family 2700, Religion and belief). Plain stone pieces: a flight of steps, a hall at the top with its door open,
   a basin and a shoe rack at the foot, a bell, a notice board, visitors and a visitor's notebook.
   Nothing here belongs to one tradition: no emblem, dress, headwear, dome, spire, cross, crescent or wheel. The hall is a plain front
   with an open door, and the visitors are plain line figures.
   Every piece returns an SVG string in sheet pixels. Where (x, y) sits: steps() takes the foot of the flight, visitor() the middle of
   the feet, bell() the centre of its bracket arm. Every other piece takes its top left corner.
   Options: o.op opacity, o.col colour (visitor, bell, board), o.label text, o.hi highlight (coral), o.k draw-in 0..1 (default 1).
   o.t (basin drip), o.ph (bell swing, visitor steps) are phases: only the part after the decimal point counts, so 0..1 is one turn.
   Colours come only from the sheet variables. Hatching marks the unknown: hall() hatches its inside when o.unknown is true. */
const TS = {
  HATCH: `<defs><pattern id="tshatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`,
  op(o) { return o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : ''; },
  k(o) { return o.k == null ? 1 : clamp(o.k); },
  /* the part after the decimal point, so any phase works */
  frac(v) { v = +v || 0; return v - Math.floor(v); },
  ink(o) { return o.hi ? 'var(--amt)' : (o.col || 'var(--ink)'); },
  /* font size that keeps n characters inside width w */
  fit(s, n, w) { return Math.max(9, Math.min(s, w / (Math.max(1, n) * 0.56))); },
  /* split s into at most two lines of about n characters, broken at a space */
  wrap(s, n) {
    s = String(s);
    if (s.length <= n) return [s];
    const words = s.split(' ');
    let a = '', i = 0;
    while (i < words.length && (a + ' ' + words[i]).trim().length <= n) a = (a + ' ' + words[i++]).trim();
    if (i === 0) return [words[0], words.slice(1).join(' ')];
    return [a, words.slice(i).join(' ')];
  },
  /* top of tread i (0 is the bottom tread) for a flight with its foot at y and rise h over n treads */
  stepY(i, y, h, n) { return y - h * (i + 1) / n; },
  /* middle of tread i across a flight that starts at x and runs w over n treads */
  stepX(i, x, w, n) { return x + w * (i + .5) / n; },

  /* a flight of broad stone steps: foot at (x, y), run w to the right, rise h, n treads. o.k draws the treads in one by one */
  steps(x, y, w, h, n = 6, o = {}) {
    n = Math.max(1, Math.round(n));
    const k = TS.k(o), vis = Math.min(n, Math.ceil(k * n)), tw = w / n, r = h / n, sw = o.hi ? 2.2 : 1.6;
    if (vis < 1) return '';
    let d = `M${f1(x)} ${f1(y)}`;
    for (let i = 0; i < vis; i++) d += `L${f1(x + i * tw)} ${f1(y - (i + 1) * r)}L${f1(x + (i + 1) * tw)} ${f1(y - (i + 1) * r)}`;
    d += `L${f1(x + vis * tw)} ${f1(y)}Z`;
    let g = `<g${TS.op(o)}><path d="${d}" fill="var(--wood)" fill-opacity=".16" stroke="${TS.ink(o)}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    if (o.label != null) g += txt(x + w / 2, y - h - 10, o.label, {anchor: 'middle', size: TS.fit(13, String(o.label).length, w), fill: 'var(--ink)'});
    return g + '</g>';
  },

  /* a plain stone hall: a cornice, a front, a lintel over a doorway. o.open (default true) shows the door open on a dark inside;
     o.unknown hatches that inside, since it cannot be seen from the steps. */
  hall(x, y, w, h, o = {}) {
    const k = TS.k(o), c = TS.ink(o), sw = o.hi ? 2.2 : 1.6, open = o.open !== false;
    const wallH = h * .9 * k, wallY = y + h - wallH, dw = w * .26, dx = x + (w - dw) / 2, dtop = y + h * .4, dh = y + h - dtop;
    let g = `<g${TS.op(o)}>`;
    if (k > 0) g += `<rect x="${f1(x)}" y="${f1(wallY)}" width="${f1(w)}" height="${f1(wallH)}" fill="var(--wood)" fill-opacity=".16" stroke="${c}" stroke-width="${sw}"/>`;
    if (k > .5) [.3, .55, .8].forEach(f => g += seg(x + w * .05, y + h * f, dx - dw * .2, y + h * f, 'var(--quiet)', 1, '', .6) + seg(dx + dw * 1.2, y + h * f, x + w * .95, y + h * f, 'var(--quiet)', 1, '', .6));
    if (k > .4) {
      g += `<rect x="${f1(dx - dw * .2)}" y="${f1(dtop - h * .07)}" width="${f1(dw * 1.4)}" height="${f1(h * .07)}" fill="var(--wood)" fill-opacity=".3" stroke="${c}" stroke-width="1.2"/>`;
      if (open) {
        g += `<rect x="${f1(dx)}" y="${f1(dtop)}" width="${f1(dw)}" height="${f1(dh)}" fill="var(--bg)" stroke="${c}" stroke-width="1.2"/>`;
        if (o.unknown) g += `<rect x="${f1(dx)}" y="${f1(dtop)}" width="${f1(dw)}" height="${f1(dh)}" fill="url(#tshatch)" stroke="none"/>`;
        g += `<path d="M${f1(dx)} ${f1(dtop)}L${f1(dx - dw * .22)} ${f1(dtop + dh * .05)}L${f1(dx - dw * .22)} ${f1(y + h - dh * .05)}L${f1(dx)} ${f1(y + h)}Z" fill="var(--wood)" fill-opacity=".3" stroke="${c}" stroke-width="1.2" stroke-linejoin="round"/>`;
      } else {
        g += `<rect x="${f1(dx)}" y="${f1(dtop)}" width="${f1(dw)}" height="${f1(dh)}" fill="var(--wood)" fill-opacity=".35" stroke="${c}" stroke-width="1.2"/>` + dot(dx + dw * .8, y + h * .72, c, 2.2);
      }
    }
    if (k > .6) g += `<rect x="${f1(x - w * .04)}" y="${f1(y)}" width="${f1(w * 1.08)}" height="${f1(h * .1)}" fill="var(--wood)" fill-opacity=".3" stroke="${c}" stroke-width="${sw}"/>`;
    g += '</g>';
    if (o.label != null) g += txt(x + w / 2, y - 8, o.label, {anchor: 'middle', size: TS.fit(13, String(o.label).length, w * 1.1), fill: 'var(--ink)'});
    return g;
  },

  /* a low stone basin with a tap on a pipe at its back. (x, y) is the top left of the bowl, which is 2s wide and s/2 high.
     A drop falls from the tap into the water; o.t sets where it is in its fall. */
  basin(x, y, s, o = {}) {
    const W = s * 2, H = s * .5, c = TS.ink(o), k = TS.k(o), t = TS.frac(o.t);
    const tipX = x + W * .62, tipY = y - s * .22, pipeX = x + W * .84, pipeTop = y - s * .75;
    let g = `<g${TS.op(o)}>`;
    if (k > 0) g += `<rect x="${f1(x + W * .12)}" y="${f1(y + H)}" width="${f1(W * .76)}" height="${f1(s * .22)}" fill="var(--wood)" fill-opacity=".22" stroke="${c}" stroke-width="1.3"/>`;
    g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(W)}" height="${f1(H)}" rx="${f1(s * .12)}" fill="var(--wood)" fill-opacity=".3" stroke="${c}" stroke-width="${o.hi ? 2.2 : 1.6}"/>`;
    g += `<rect x="${f1(x + W * .06)}" y="${f1(y + H * .35)}" width="${f1(W * .88)}" height="${f1(H * .5)}" rx="${f1(s * .06)}" fill="var(--rate)" fill-opacity=".2"/>`;
    g += seg(pipeX, pipeTop, pipeX, tipY, c, 2.2) + seg(pipeX, tipY, tipX, tipY, c, 2.2) + seg(pipeX - s * .12, pipeTop, pipeX + s * .12, pipeTop, c, 2.6);
    if (k > 0) g += dot(tipX, lerp(tipY + s * .05, y + H * .35, t), 'var(--rate)', Math.max(1.5, s * .045));
    g += '</g>';
    if (o.label != null) g += txt(x + W / 2, y + H + s * .22 + 14, o.label, {anchor: 'middle', size: TS.fit(12, String(o.label).length, W), fill: 'var(--ink)'});
    return g;
  },

  /* a slatted shoe rack, 1.6s wide and 0.8s high. o.n pairs of shoes (default 3, up to 9), the bottom shelf filled first */
  shoerack(x, y, s, o = {}) {
    const n = Math.max(0, Math.min(9, Math.round(o.n == null ? 3 : o.n))), W = s * 1.6, H = s * .8, c = TS.ink(o), k = TS.k(o), per = 3;
    const sh = [y + H * .34, y + H * .67, y + H];
    let g = `<g${TS.op(o)}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(W)}" height="${f1(H)}" fill="var(--wood)" fill-opacity=".12" stroke="${c}" stroke-width="1.5"/>`;
    for (let i = 1; i < 6; i++) g += seg(x + W * i / 6, y, x + W * i / 6, y + H, c, .7, '', .3);
    g += seg(x, sh[0], x + W, sh[0], c, 1.3) + seg(x, sh[1], x + W, sh[1], c, 1.3);
    for (let i = 0; i < n; i++) {
      if (k * (n + 1) <= i) break;
      const fy = sh[2 - Math.floor(i / per)] - s * .045, cx = x + W * (i % per + .5) / per;
      g += `<ellipse cx="${f1(cx - s * .1)}" cy="${f1(fy)}" rx="${f1(s * .085)}" ry="${f1(s * .045)}" fill="var(--wood)" fill-opacity=".45" stroke="${c}" stroke-width="1.1"/>`;
      g += `<ellipse cx="${f1(cx + s * .1)}" cy="${f1(fy)}" rx="${f1(s * .085)}" ry="${f1(s * .045)}" fill="var(--wood)" fill-opacity=".45" stroke="${c}" stroke-width="1.1"/>`;
    }
    return g + '</g>';
  },

  /* a bell hung from the end of a bracket arm on a post. (x, y) is the centre of the arm, s the size.
     o.ph (0..1) swings the bell about the hanger; 0 is still. */
  bell(x, y, s, o = {}) {
    const k = TS.k(o), c = TS.ink(o), a = Math.sin(TS.frac(o.ph) * 2 * Math.PI) * .18 * k;
    const bw = s * .34, bh = s * .38, T = y + s * .12, px = x - s * .5;
    const body = `M${f1(x - bw * .12)} ${f1(T)}L${f1(x - bw * .12)} ${f1(T + bh * .2)}Q${f1(x - bw * .6)} ${f1(T + bh * .35)} ${f1(x - bw * .5)} ${f1(T + bh)}L${f1(x + bw * .5)} ${f1(T + bh)}Q${f1(x + bw * .6)} ${f1(T + bh * .35)} ${f1(x + bw * .12)} ${f1(T + bh * .2)}L${f1(x + bw * .12)} ${f1(T)}Z`;
    let g = `<g${TS.op(o)}><rect x="${f1(px - s * .05)}" y="${f1(y - s * .3)}" width="${f1(s * .1)}" height="${f1(s * 1.5)}" fill="var(--wood)" fill-opacity=".2" stroke="${c}" stroke-width="1.4"/>`;
    g += seg(px, y, x, y, c, 2.2) + seg(px + s * .02, y + s * .4, px + s * .32, y, c, 1.4);
    g += `<g transform="rotate(${f1(a * 180 / Math.PI)} ${f1(x)} ${f1(y)})">` + seg(x, y, x, T, c, 1.4);
    g += `<path d="${body}" fill="var(--wood)" fill-opacity=".3" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`;
    g += seg(x - bw * .5, T + bh, x + bw * .5, T + bh, c, 2.2) + dot(x, T + bh + s * .06, c, Math.max(1.5, s * .05)) + '</g>';
    if (o.label != null) g += txt(x, T + bh + s * .3, o.label, {anchor: 'middle', size: TS.fit(12, String(o.label).length, s * 1.2), fill: 'var(--ink)'});
    return g + '</g>';
  },

  /* a notice board on two posts. (x, y) is the top left of the board, w by h, with posts going down 0.7h.
     o.label is the heading under the top rule; o.lines is a list of short texts (the hours), one per ruled row (default four empty rows). */
  board(x, y, w, h, o = {}) {
    const k = TS.k(o), c = TS.ink(o), sw = o.hi ? 2.2 : 1.6, pad = Math.max(4, w * .06), lines = o.lines || [], rows = Math.max(2, lines.length || 4), hh = h * .2;
    let g = `<g${TS.op(o)}>`;
    const legH = h * .7 * k;
    if (legH > 0) g += seg(x + w * .12, y + h, x + w * .12, y + h + legH, c, 2.2) + seg(x + w * .88, y + h, x + w * .88, y + h + legH, c, 2.2);
    if (k > 0) g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="var(--sheet)" stroke="${c}" stroke-width="${sw}"/>`;
    if (k > .3) {
      g += seg(x + pad, y + pad + hh, x + w - pad, y + pad + hh, c, 1.2);
      if (o.label != null) g += txt(x + w / 2, y + pad + hh * .72, o.label, {anchor: 'middle', size: TS.fit(12, String(o.label).length, (w - pad * 2) * .9), fill: 'var(--ink)'});
    }
    const top = y + pad + hh + h * .1, sp = (y + h - pad - top) / rows, fs = Math.max(9, Math.min(13, sp * .7));
    for (let i = 0; i < rows; i++) {
      if (k * (rows + 1) <= i) break;
      const by = top + sp * (i + 1);
      if (lines[i] != null) g += txt(x + pad, by - sp * .28, lines[i], {size: TS.fit(fs, String(lines[i]).length, w - pad * 2), fill: 'var(--ink)'});
      g += seg(x + pad, by, x + w - pad, by, 'var(--quiet)', 1, '', .6);
    }
    return g + '</g>';
  },

  /* a plain line figure with no clothes, hat or sign of any tradition. (x, y) is the middle of the feet, s the height.
     pose: 'stand' (default), 'walk' (o.ph swings the legs), 'sit' (on a tread whose top is y), 'basin' (leaning forward, to the right,
     with the hands at a basin on that side). o.face -1 turns the figure to face left. */
  visitor(x, y, s, pose = 'stand', o = {}) {
    const head = s * .13, k = TS.k(o), c = o.col || (o.hi ? 'var(--amt)' : 'var(--ink)'), st = Math.cos(TS.frac(o.ph) * 2 * Math.PI) * s * .16;
    const S = (dx, dy) => [x + dx * s, y + dy * s];
    let hip, sho, legs, arms, hd;
    if (pose === 'sit') {
      hip = S(0, -.2); sho = S(-.02, -.7);
      legs = [[hip, S(.22, -.2), S(.22, 0)]];
      arms = [[sho, S(.2, -.24)], [sho, S(.24, -.25)]];
      hd = [sho[0], sho[1] - head * 1.2];
    } else if (pose === 'basin') {
      hip = S(0, -.45); sho = S(.2, -.74);
      legs = [[hip, S(-.06, 0)], [hip, S(.04, 0)]];
      arms = [[sho, S(.5, -.34)], [sho, S(.44, -.34)]];
      hd = [sho[0] + s * .13, sho[1] - s * .04];
    } else if (pose === 'walk') {
      hip = S(0, -.45); sho = S(0, -.78);
      legs = [[hip, [x + st, y]], [hip, [x - st, y]]];
      arms = [[sho, [x - st * .8, y - .32 * s]], [sho, [x + st * .8, y - .32 * s]]];
      hd = [x, sho[1] - head * 1.2];
    } else {
      hip = S(0, -.45); sho = S(0, -.78);
      legs = [[hip, S(-.06, 0)], [hip, S(.06, 0)]];
      arms = [[sho, S(-.08, -.34)], [sho, S(.08, -.34)]];
      hd = [x, sho[1] - head * 1.2];
    }
    const pl = pts => 'M' + pts.map(p => `${f1(p[0])} ${f1(p[1])}`).join('L');
    const d = [...legs, ...arms, [hip, sho]].map(pl).join('');
    const flip = o.face === -1 ? ` transform="translate(${f1(2 * x)} 0) scale(-1 1)"` : '';
    const op = (o.op == null ? 1 : +o.op) * k;
    return `<g stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${op.toFixed(2)}"${flip}><path d="${d}"/><circle cx="${f1(hd[0])}" cy="${f1(hd[1])}" r="${f1(head)}"/></g>`;
  },

  /* the three column edges of notebook(x, y, w, h): [{x0, x1}, x1 of one column is x0 of the next] in sheet pixels */
  notebookCols(x, w) {
    const L = x + w * .14, R = x + w * .97, cw = (R - L) / 3;
    return [0, 1, 2].map(i => ({x0: L + cw * i, x1: L + cw * (i + 1)}));
  },

  /* a visitor's notebook page, seen flat: a binding with rings on the left, a header over each of three columns (o.heads, three labels,
     two lines at most), ruled rows under them. o.hi as a column number (0, 1 or 2) tints that column coral; o.hi true outlines the page. */
  notebook(x, y, w, h, o = {}) {
    const k = TS.k(o), c = TS.ink(o), heads = o.heads || ['', '', ''], hi = typeof o.hi === 'number' ? o.hi : -1;
    const cols = TS.notebookCols(x, w), cw = cols[0].x1 - cols[0].x0, L = cols[0].x0, R = cols[2].x1;
    const sz = Math.max(9, Math.min(13, cw / 10.5)), nc = Math.max(6, Math.floor(cw * .9 / (sz * .56)));
    const hl = [0, 1, 2].map(i => TS.wrap(heads[i] == null ? '' : heads[i], nc));
    const hh = Math.max(h * .2, sz * 2.6 + 6), sp = Math.max(5, h * .075), rows = Math.max(0, Math.floor((h * .96 - hh) / sp));
    let g = `<g${TS.op(o)}>`;
    g += `<rect x="${f1(x + w * .1)}" y="${f1(y)}" width="${f1(w * .9)}" height="${f1(h)}" fill="var(--sheet)" stroke="${c}" stroke-width="1.5"/>`;
    g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w * .1)}" height="${f1(h)}" fill="var(--wood)" fill-opacity=".3" stroke="${c}" stroke-width="1.5"/>`;
    for (let i = 0; i < 4; i++) g += `<circle cx="${f1(x + w * .05)}" cy="${f1(y + h * (.14 + .24 * i))}" r="${f1(Math.max(1.5, w * .02))}" fill="var(--sheet)" stroke="${c}" stroke-width="1"/>`;
    if (k > 0 && hi >= 0 && hi < 3) g += `<rect x="${f1(cols[hi].x0)}" y="${f1(y)}" width="${f1(cw)}" height="${f1(h)}" fill="var(--amt)" fill-opacity=".1"/>`;
    g += seg(L, y + hh, R, y + hh, c, 1.2);
    [1, 2].forEach(i => g += seg(cols[i].x0, y, cols[i].x0, y + h, 'var(--quiet)', 1, '3 3', .7));
    hl.forEach((lines, i) => {
      const col = i === hi ? 'var(--amt)' : c, cx = cols[i].x0 + cw / 2, lh = sz * 1.15, y0 = y + (hh - lines.length * lh) / 2 + sz * .9;
      lines.forEach((s, j) => g += txt(cx, y0 + j * lh, s, {anchor: 'middle', size: sz, fill: col}));
    });
    for (let i = 0; i < rows; i++) {
      if (k * (rows + 1) <= i) break;
      const yy = y + hh + sp * (i + 1);
      g += seg(L, yy, R, yy, 'var(--quiet)', 1, '', .6);
    }
    return g + '</g>';
  }
};
