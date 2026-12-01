/* The Archive kit (family 42, Doing history). Reading-room pieces for 4201-4210 and the 47xx pages that borrow them.
   Every piece returns an SVG string in sheet pixels. y is the top of a piece unless the piece says otherwise.
   Options: o.op opacity, o.col colour, o.label text, o.hi highlight (coral), o.k draw-in 0..1 (default 1).
   Colours come only from the sheet variables. Rate (sky) is a rate, amount (coral) is an amount, hatching marks the unknown.
   Years are signed: 431 BCE is -431, 79 CE is 79. Lengths are in metres. No people are drawn. */
const AR = {
  HATCH: `<defs><pattern id="arhatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`,
  op(o) { return o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : ''; },
  k(o) { return o.k == null ? 1 : clamp(o.k); },
  /* font size that keeps n characters inside width w */
  fit(s, n, w) { return Math.max(9, Math.min(s, w / (Math.max(1, n) * 0.56))); },
  /* astronomical year for the strip: there is no year 0, so 1 BCE sits next to 1 CE */
  yr(t) { return t < 0 ? t + 1 : t; },
  year(t) { return t < 0 ? `${-t} BCE` : `${t} CE`; },
  /* ruled lines with slightly different lengths, drawn in order as k rises */
  ruled(x, y, w, n, sp, k = 1, c = 'var(--ink)', op = .5) {
    let g = '';
    for (let i = 0; i < n; i++) if (k * (n + 1) > i) g += seg(x, y + i * sp, x + w * [1, .94, .97, .88, .6][i % 5], y + i * sp, c, 1, '', op);
    return g;
  },

  /* reading-room table: y is the tabletop, legs run down h (default 0.42 w) */
  table(x, y, w, o = {}) {
    const h = o.h || w * .42, c = o.hi ? 'var(--amt)' : 'var(--ink)', k = AR.k(o), lh = h * k, x1 = x + w, lw = 6;
    let g = `<g${AR.op(o)}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="8" rx="1.5" fill="var(--wood)" fill-opacity=".24" stroke="${c}" stroke-width="${o.hi ? 2.2 : 1.6}"/>`;
    g += seg(x + 8, y + 4, x1 - 8, y + 4, 'var(--quiet)', 1, '', .6);
    if (k > 0) {
      g += `<rect x="${f1(x + w * .07)}" y="${f1(y + 8)}" width="${lw}" height="${f1(lh)}" fill="var(--wood)" fill-opacity=".18" stroke="${c}" stroke-width="1.3"/>`;
      g += `<rect x="${f1(x1 - w * .07 - lw)}" y="${f1(y + 8)}" width="${lw}" height="${f1(lh)}" fill="var(--wood)" fill-opacity=".18" stroke="${c}" stroke-width="1.3"/>`;
      if (k > .6) g += seg(x + w * .07 + lw, y + 8 + lh * .6, x1 - w * .07 - lw, y + 8 + lh * .6, 'var(--quiet)', 1.2, '', .7);
    }
    return g + '</g>';
  },

  /* document box: y is the top of the lid's hinge area. lid 0 = shut, 1 = open (default). An open lid rises up to 0.3 h above y. */
  box(x, y, w, h, o = {}) {
    const lid = o.lid == null ? 1 : clamp(o.lid), c = o.hi ? 'var(--amt)' : 'var(--ink)', yF = y + h * .2;
    const lidH = h * (.1 + .4 * lid);
    const lx0 = lerp(x - w * .03, x, lid), lx1 = lerp(x + w * 1.03, x + w, lid), tx0 = lerp(x - w * .03, x + w * .1, lid), tx1 = lerp(x + w * 1.03, x + w * .9, lid);
    const lidS = `<path d="M${f1(lx0)} ${f1(yF)}L${f1(lx1)} ${f1(yF)}L${f1(tx1)} ${f1(yF - lidH)}L${f1(tx0)} ${f1(yF - lidH)}Z" fill="var(--wood)" fill-opacity=".26" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`;
    const stack = `<rect x="${f1(x + w * .1)}" y="${f1(y + h * .02)}" width="${f1(w * .8)}" height="${f1(h * .24)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1"/>` +
      [1, 2, 3].map(i => seg(x + w * .14, y + h * (.02 + .06 * i), x + w * .86, y + h * (.02 + .06 * i), 'var(--ink)', .7, '', .5)).join('');
    const front = `<rect x="${f1(x)}" y="${f1(yF)}" width="${f1(w)}" height="${f1(h * .8)}" rx="1.5" fill="var(--wood)" fill-opacity=".16" stroke="${c}" stroke-width="${o.hi ? 2.2 : 1.5}"/>` +
      `<rect x="${f1(x + w * .42)}" y="${f1(yF + h * .1)}" width="${f1(w * .16)}" height="4" rx="2" fill="none" stroke="${c}" stroke-width="1.1"/>` +
      (o.label != null ? txt(x + w / 2, y + h * .72, o.label, {anchor: 'middle', size: AR.fit(13, String(o.label).length, w * .7), fill: 'var(--ink)'}) : '');
    return `<g${AR.op(o)}>` + (lid > .5 ? lidS + stack + front : stack + front + lidS) + '</g>';
  },

  /* letter sheet: folded-edge crease, date line top right, ruled text, signature bottom right.
     o.date string, o.sign (default true), o.lines (default 5), o.rot degrees, o.tear torn top-right corner */
  letter(x, y, w, h, o = {}) {
    const c = o.hi ? 'var(--amt)' : 'var(--ink)', k = AR.k(o), pad = Math.max(6, w * .08), cx = x + w / 2, cy = y + h / 2;
    const rot = o.rot ? ` transform="rotate(${f1(o.rot)} ${f1(cx)} ${f1(cy)})"` : '';
    const outline = o.tear
      ? `M${f1(x)} ${f1(y)}L${f1(x + w * .78)} ${f1(y)}L${f1(x + w * .84)} ${f1(y + h * .05)}L${f1(x + w * .88)} ${f1(y + h * .02)}L${f1(x + w * .93)} ${f1(y + h * .12)}L${f1(x + w)} ${f1(y + h * .2)}L${f1(x + w)} ${f1(y + h)}L${f1(x)} ${f1(y + h)}Z`
      : `M${f1(x)} ${f1(y)}L${f1(x + w)} ${f1(y)}L${f1(x + w)} ${f1(y + h)}L${f1(x)} ${f1(y + h)}Z`;
    let g = `<g${AR.op(o)}${rot}><path d="${outline}" fill="var(--sheet)" stroke="${c}" stroke-width="${o.hi ? 2.2 : 1.5}" stroke-linejoin="round"/>`;
    g += seg(x, y + h * .34, x + w, y + h * .34, 'var(--quiet)', 1, '2 3', .7);
    const dx = x + w - pad - (o.tear ? w * .2 : 0);
    if (o.date) g += txt(dx, y + pad + 7, o.date, {anchor: 'end', size: AR.fit(12, String(o.date).length, w * .45), fill: 'var(--ink)'});
    g += seg(dx - w * .4, y + pad + 11, dx, y + pad + 11, 'var(--quiet)', 1, '', .7);
    const sp = Math.max(4.5, h * .075), y0 = y + h * .44, n = Math.max(0, Math.min(o.lines == null ? 5 : o.lines, Math.floor((h * .74 - h * .44) / sp) + 1));
    g += AR.ruled(x + pad, y0, w - pad * 2, n, sp, k, 'var(--ink)', .55);
    if (o.sign !== false && k > .5) g += `<path d="M${f1(x + w * .5)} ${f1(y + h * .86)}q${f1(w * .04)} ${f1(-h * .1)} ${f1(w * .08)} 0t${f1(w * .08)} 0t${f1(w * .08)} 0t${f1(w * .08)} 0t${f1(w * .08)} 0" fill="none" stroke="${c}" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>`;
    return g + '</g>';
  },

  /* back of a letter: a pencil note (o.note, use \n for a second line; blank draws scribbles) and a round date stamp (o.stamp) in red */
  back(x, y, w, h, o = {}) {
    const pad = Math.max(6, w * .08), cx = x + w / 2, cy = y + h / 2;
    const rot = o.rot ? ` transform="rotate(${f1(o.rot)} ${f1(cx)} ${f1(cy)})"` : '';
    let g = `<g${AR.op(o)}${rot}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.5"/>`;
    const ny = y + h * .3;
    if (o.note) {
      const parts = String(o.note).split('\n'), fs = AR.fit(13, Math.max(...parts.map(s => s.length)), w * .62);
      parts.forEach((s, i) => { g += txt(x + pad, ny + i * (fs + 5), s, {size: fs, fill: 'var(--ink)', op: .9}); });
    } else {
      for (let i = 0; i < 3; i++) g += seg(x + pad, ny + i * 9, x + w * (.72 - .14 * i), ny + i * 9, 'var(--ink)', 1, '', .45);
    }
    const r = Math.min(w, h) * .2, sx = x + w * .7, sy = y + h * .7;
    g += `<g transform="rotate(-10 ${f1(sx)} ${f1(sy)})"><circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(r)}" fill="none" stroke="var(--red)" stroke-width="1.8" opacity=".9"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(r - 3)}" fill="none" stroke="var(--red)" stroke-width=".8" stroke-dasharray="2 2"/>`;
    g += o.stamp ? txt(sx, sy + 4, o.stamp, {anchor: 'middle', size: AR.fit(11, String(o.stamp).length, r * 1.6), fill: 'var(--red)'}) : seg(sx - r * .5, sy, sx + r * .5, sy, 'var(--red)', 1.2, '', .8);
    return g + '</g></g>';
  },

  /* reading lamp on a desk: y is the base, h the height. on = light and cone of light (cone grows with o.k) */
  lamp(x, y, h, on = true, o = {}) {
    const k = AR.k(o), c = o.hi ? 'var(--amt)' : 'var(--ink)', top = y - h, sb = top + h * .16, bw = h * .18;
    let g = `<g${AR.op(o)}>`;
    if (on && k > 0) g += `<path d="M${f1(x - bw)} ${f1(sb)}L${f1(x - h * .5)} ${f1(sb + h * .84 * k)}L${f1(x + h * .5)} ${f1(sb + h * .84 * k)}L${f1(x + bw)} ${f1(sb)}Z" fill="var(--yel)" fill-opacity=".2"/>`;
    g += seg(x, y - h * .04, x, top + h * .02, c, 2.2);
    g += `<rect x="${f1(x - h * .2)}" y="${f1(y - h * .04)}" width="${f1(h * .4)}" height="${f1(h * .04)}" rx="1.5" fill="var(--wood)" fill-opacity=".22" stroke="${c}" stroke-width="1.4"/>`;
    g += `<path d="M${f1(x - h * .07)} ${f1(top)}L${f1(x + h * .07)} ${f1(top)}L${f1(x + bw)} ${f1(sb)}L${f1(x - bw)} ${f1(sb)}Z" fill="${on ? 'var(--yel)' : 'var(--sheet)'}" fill-opacity="${on ? .9 : 1}" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`;
    g += `<circle cx="${f1(x)}" cy="${f1(sb)}" r="3" fill="${on ? 'var(--yel)' : 'var(--sheet)'}" stroke="${c}" stroke-width="1"/>`;
    return g + '</g>';
  },

  /* magnifying glass: (x, y) is the lens centre, r the lens radius, ang the direction of the handle in radians.
     The rim draws itself in as o.k rises. */
  glass(x, y, r, ang = 0, o = {}) {
    const c = o.hi ? 'var(--amt)' : 'var(--ink)', k = AR.k(o), ca = Math.cos(ang), sa = Math.sin(ang), hw = Math.max(5, r * .26);
    const hx = x + ca * r, hy = y + sa * r, L = r * 1.5, ex = hx + ca * L * k, ey = hy + sa * L * k, C = 2 * Math.PI * r, hr = r * .68;
    let g = `<g${AR.op(o)}>`;
    if (k > 0) g += seg(hx, hy, ex, ey, c, hw + 3) + seg(hx, hy, ex, ey, 'var(--wood)', hw, '', .9);
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="var(--rate)" fill-opacity=".1"/>`;
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="${c}" stroke-width="${o.hi ? 3.2 : 2.6}" stroke-dasharray="${f1(C)} ${f1(C)}" stroke-dashoffset="${f1(C * (1 - k))}"/>`;
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r - 4)}" fill="none" stroke="var(--quiet)" stroke-width="1" opacity=".6"/>`;
    if (k > .5) g += `<path d="M${f1(x + hr * Math.cos(-2.5))} ${f1(y + hr * Math.sin(-2.5))}A${f1(hr)} ${f1(hr)} 0 0 1 ${f1(x + hr * Math.cos(-1.9))} ${f1(y + hr * Math.sin(-1.9))}" fill="none" stroke="var(--rate)" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`;
    return g + '</g>';
  },

  /* tracing paper: a translucent sheet with faint traced lines. o.dx slides it sideways so two copies can line up */
  tracing(x, y, w, h, o = {}) {
    const c = o.hi ? 'var(--amt)' : 'var(--rate)', dx = o.dx || 0;
    let g = `<g${AR.op(o)} transform="translate(${f1(dx)} 0)"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="var(--rate)" fill-opacity=".08" stroke="${c}" stroke-width="1.4" stroke-dasharray="6 3"/>`;
    for (let i = 0; i < 5; i++) g += seg(x + w * .12, y + h * (.2 + .15 * i), x + w * (.88 - .08 * (i % 2)), y + h * (.2 + .15 * i), 'var(--rate)', 1, '', .45);
    return g + '</g>';
  },

  /* bound volume standing on a stand. o.label is the title on the spine block. o.open shows an open page with o.date */
  volume(x, y, w, h, o = {}) {
    const c = o.hi ? 'var(--amt)' : 'var(--ink)', sp = w * .14, sy = y + h;
    let g = `<g${AR.op(o)}><rect x="${f1(x - w * .06)}" y="${f1(sy)}" width="${f1(w * 1.12)}" height="${f1(h * .05)}" fill="var(--wood)" fill-opacity=".3" stroke="${c}" stroke-width="1.3"/>`;
    const bands = (wd) => [.12, .22, .78, .88].map(f => seg(x, y + h * f, x + wd, y + h * f, c, 1.2)).join('');
    if (o.open) {
      g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(sp)}" height="${f1(h)}" fill="var(--wood)" fill-opacity=".35" stroke="${c}" stroke-width="1.5"/>` + bands(sp);
      const px = x + sp, pw = w - sp - w * .03, pad = pw * .08;
      g += `<rect x="${f1(px)}" y="${f1(y + h * .03)}" width="${f1(pw)}" height="${f1(h * .94)}" fill="var(--sheet)" stroke="${c}" stroke-width="1.2"/>`;
      if (o.date) g += txt(px + pw - pad, y + h * .03 + pad + 9, o.date, {anchor: 'end', size: AR.fit(11, String(o.date).length, pw * .6), fill: 'var(--ink)'});
      g += seg(px + pad, y + h * .03 + pad + 13, px + pw - pad, y + h * .03 + pad + 13, 'var(--quiet)', 1, '', .7);
      const sp2 = Math.max(4, h * .075);
      g += AR.ruled(px + pad, y + h * .3, pw - pad * 2, Math.max(0, Math.floor((h * .9 - h * .3) / sp2) + 1), sp2, 1, 'var(--ink)', .5);
    } else {
      g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="1.5" fill="var(--wood)" fill-opacity=".2" stroke="${c}" stroke-width="${o.hi ? 2.2 : 1.6}"/>`;
      g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(sp)}" height="${f1(h)}" fill="var(--wood)" fill-opacity=".35" stroke="${c}" stroke-width="1.2"/>` + bands(sp);
      const tx = x + sp + w * .12, tw = w - sp - w * .24, ty = y + h * .14, th = h * .22;
      g += `<rect x="${f1(tx)}" y="${f1(ty)}" width="${f1(tw)}" height="${f1(th)}" fill="var(--sheet)" stroke="${c}" stroke-width="1"/>`;
      if (o.label) g += txt(tx + tw / 2, ty + th / 2 + 5, o.label, {anchor: 'middle', size: AR.fit(13, String(o.label).length, tw * .9), fill: 'var(--ink)'});
    }
    return g + '</g>';
  },

  /* printed page: a headline bar, a rule, a date line (o.date) and two columns of small text */
  page(x, y, w, h, o = {}) {
    const c = o.hi ? 'var(--amt)' : 'var(--ink)', pad = Math.max(5, w * .07), cw = (w - pad * 3) / 2, sp = Math.max(3.5, h * .055);
    let g = `<g${AR.op(o)}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="var(--sheet)" stroke="${c}" stroke-width="${o.hi ? 2.2 : 1.4}"/>`;
    g += `<rect x="${f1(x + pad)}" y="${f1(y + pad)}" width="${f1(w * .5)}" height="${f1(Math.max(3, h * .06))}" fill="var(--ink)" fill-opacity=".75"/>`;
    if (o.date) g += txt(x + w - pad, y + pad + 9, o.date, {anchor: 'end', size: AR.fit(11, String(o.date).length, w * .4), fill: 'var(--ink)'});
    g += seg(x + pad, y + h * .26, x + w - pad, y + h * .26, 'var(--ink)', .8, '', .6);
    const n = Math.max(0, Math.floor((h * .92 - h * .3) / sp) + 1);
    g += AR.ruled(x + pad, y + h * .3, cw, n, sp, 1, 'var(--quiet)', .7);
    g += AR.ruled(x + pad * 2 + cw, y + h * .3, cw, n, sp, 1, 'var(--quiet)', .7);
    return g + '</g>';
  },

  /* dated strip across the sheet. ticks = [{t, label, about, hi}] with t a signed year.
     about: true draws a dashed tick and says "about"; a number of years draws a hatched band that wide.
     o.range = [tMin, tMax] fixes the ends. Labels alternate above and below the line. */
  strip(x0, x1, y, ticks = [], o = {}) {
    const c = o.col || 'var(--ink)', k = AR.k(o), n = ticks.length, sz = o.size || 12;
    let lo = o.range ? AR.yr(o.range[0]) : Math.min(...ticks.map(t => AR.yr(t.t))), hi = o.range ? AR.yr(o.range[1]) : Math.max(...ticks.map(t => AR.yr(t.t)));
    if (!isFinite(lo) || !isFinite(hi)) { lo = 0; hi = 1; }
    if (hi - lo < 1e-9) hi = lo + 1;
    const X = t => x0 + (AR.yr(t) - lo) / (hi - lo) * (x1 - x0);
    let g = `<g${AR.op(o)}>` + seg(x0, y, x1, y, c, 1.6) + seg(x0, y - 5, x0, y + 5, c, 1.4) + seg(x1, y - 5, x1, y + 5, c, 1.4);
    const placed = [[], []];   /* labels already placed: [above, below], each {l, r, L} */
    ticks.forEach((tk, i) => {
      if (k * (n + 1) <= i) return;
      const px = X(tk.t), col = tk.hi ? 'var(--amt)' : c, side = i % 2;
      if (typeof tk.about === 'number' && tk.about > 0) {
        const a = X(tk.t - tk.about), b = X(tk.t + tk.about);
        g += `<rect x="${f1(a)}" y="${f1(y - 6)}" width="${f1(Math.max(2, b - a))}" height="12" fill="url(#arhatch)" stroke="var(--amt)" stroke-width=".8"/>`;
      }
      g += seg(px, y - 9, px, y + 9, col, tk.about ? 1 : 1.4, tk.about ? '3 3' : '');
      g += dot(px, y, col, 3.5);
      const ax = px < x0 + 30 ? 'start' : px > x1 - 30 ? 'end' : 'middle';
      const label = (tk.about ? 'about ' : '') + (tk.label != null ? tk.label : AR.year(tk.t));
      const wl = label.length * sz * .56 + 4, l = ax === 'start' ? px : ax === 'end' ? px - wl : px - wl / 2, r = l + wl;
      /* nearest free row: row 0 is next to the line, rows 1 and 2 sit further out; the other side is a fallback */
      let pick = null;
      for (let L = 0; L < 3 && !pick; L++) for (const s of [side, 1 - side]) if (!pick && !placed[s].some(p => p.L === L && p.l < r && l < p.r)) pick = {s, L};
      if (!pick) pick = {s: side, L: 2};
      placed[pick.s].push({l, r, L: pick.L});
      const up = pick.s === 0, base = up ? y - 20 - pick.L * 18 : y + 30 + pick.L * 18;
      g += seg(px, up ? y - 9 : y + 9, px, up ? base + 4 : base - 10, col, .8, '', .7) + txt(px, base, label, {anchor: ax, size: sz, fill: col});
    });
    return g + '</g>';
  },

  /* a wall with painted height bands in metres. (x, yBase) is the bottom left, yTop the top of the wall.
     o.w wall width, o.max the height in metres at yTop (default 1.15 times the highest mark).
     marks = [{m, label, tag, dash, unknown, hi}]: tag is a letter like "(a)"; unknown hatches a 0.3 m band. */
  wallscale(x, yBase, yTop, marks = [], o = {}) {
    const w = o.w || 90, k = AR.k(o), M = o.max || Math.max(1, ...marks.map(m => m.m)) * 1.15, ppm = (yBase - yTop) / M, Y = m => yBase - m * ppm, Mv = k * M;
    const sorted = marks.slice().sort((a, b) => a.m - b.m);
    let g = `<g${AR.op(o)}><rect x="${f1(x)}" y="${f1(Y(Mv))}" width="${f1(w)}" height="${f1(yBase - Y(Mv))}" fill="var(--wood)" fill-opacity=".14" stroke="var(--ink)" stroke-width="1.5"/>`;
    let prev = 0;
    sorted.forEach((mk, i) => {
      const b = Math.min(mk.m, Mv);
      if (b > prev) g += `<rect x="${f1(x)}" y="${f1(Y(b))}" width="${f1(w)}" height="${f1((b - prev) * ppm)}" fill="var(--rate)" fill-opacity="${i % 2 ? .08 : .18}"/>`;
      prev = mk.m;
    });
    for (let j = 1; j <= Math.floor(Mv + 1e-9); j++) g += seg(x, Y(j), x + 5, Y(j), 'var(--ink)', 1, '', .6);
    sorted.forEach(mk => {
      if (mk.m > Mv + 1e-9) return;
      const col = mk.hi ? 'var(--amt)' : 'var(--ink)', py = Y(mk.m);
      if (mk.unknown) g += `<rect x="${f1(x)}" y="${f1(Y(mk.m + .3))}" width="${f1(w)}" height="${f1(.6 * ppm)}" fill="url(#arhatch)" stroke="none"/>`;
      g += seg(x - 8, py, x + w + 8, py, col, mk.hi ? 2.2 : 1.6, mk.dash ? '5 4' : '');
      if (mk.tag) g += txt(x - 12, py + 4, mk.tag, {anchor: 'end', size: 13, fill: col});
      g += txt(x + w + 12, py + 4, mk.label != null ? mk.label : `${fmt(mk.m, 1)} m`, {size: 12, fill: col});
    });
    g += seg(x - 20, yBase, x + w + 20, yBase, 'var(--ink)', 2);
    return g + '</g>';
  }
};
