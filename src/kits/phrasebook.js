/* The Phrasebook kit (family 3200, World languages). A station ticket window: a traveler asks, a clerk answers through the glass,
   a phrasebook lies open on the counter, and a speech bubble holds the words that come through.
   Words the traveler can follow are plain tiles with word bars; words that go past are hatched. Cards and a grid of 100 show how many.
   Nothing here belongs to one language: no flag, no script, no emblem. Words are bars with no letters. The only text is o.label, the page's own English.
   Every piece returns an SVG string in sheet pixels. Where (x, y) sits: window, bubble, sign, phrasebook, tiles and grid take the top left corner;
   clerk takes the middle of its base (on the counter line); traveler the middle of its feet; cards the centre of its ring.
   Options: o.op opacity, o.col colour, o.label text above the piece, o.hi highlight (coral), o.k draw-in 0..1 (default 1).
   o.ph (traveler) is a phase: only the part after the decimal point counts, so 0..1 is one swing. o.talk (clerk) runs 0..1.
   Tile and grid states are data: an array of booleans, true for a plain word (one the traveler can follow), false for a hatched one.
   The page prints PH.plainCount(states) from the same array it draws, so the count and the picture cannot disagree.
   Colours come only from the sheet variables. Plain words take a green wash (--grn), the coverage line is coral (an amount),
   hatching marks the unknown. A ribbon is yellow, the glass is a faint sky. */
const PH = {
  HATCH: `<defs><pattern id="phhatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`,
  op(o) { return o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : ''; },
  k(o) { return o.k == null ? 1 : clamp(o.k); },
  /* the part after the decimal point, so any phase works */
  frac(v) { v = +v || 0; return v - Math.floor(v); },
  ink(o) { return o.hi ? 'var(--amt)' : (o.col || 'var(--ink)'); },
  /* font size that keeps n characters inside width w */
  fit(s, n, w) { return Math.max(9, Math.min(s, w / (Math.max(1, n) * 0.56))); },
  /* lengths of the word bars, as fractions of a tile; each tile takes the next one, so neighbours differ */
  lens: [.8, .55, .95, .65, .75, .5, .9],

  /* how many of the states are plain (true). Pages print this number and draw the same array. */
  plainCount(states) { return (Array.isArray(states) ? states : []).filter(Boolean).length; },
  /* the y of the counter top of a window at y with height h */
  counterY(y, h) { return y + h * .7; },
  /* the inside of a speech bubble at x, y, w, h: where tiles go, with a margin */
  bubbleBox(x, y, w, h) { const p = Math.min(w, h) * .1; return {x: x + p, y: y + p, w: w - 2 * p, h: h - 2 * p}; },
  /* layout of n tiles in o.rows rows (default 1) across width w: rows, columns, gap, tile width and tile height */
  geo(w, n, rows) {
    const R = Math.max(1, Math.round(rows || 1)), N = Math.max(1, Math.round(n)), cols = Math.ceil(N / R);
    const gap = Math.max(3, (w / cols) * .12), tw = (w - gap * (cols - 1)) / cols;
    return {rows: R, cols, gap, tw, th: Math.max(12, tw * .8)};
  },
  /* the height that tiles(x, y, w, states, o) will take */
  tilesH(w, n, o = {}) { const g = PH.geo(w, n, o.rows); return g.rows * g.th + g.gap * (g.rows - 1); },
  /* the height that grid(x, y, w, states, o) will take */
  gridH(w, n, o = {}) { const cols = Math.max(1, Math.round(o.cols || 10)), rows = Math.ceil(Math.max(1, n) / cols); return rows * (w / cols) - (w / cols) * .14; },

  /* a station ticket window: a frame with glass, a counter at counterY(y, h) and a slot in the counter front. (x, y) is the top left, w by h.
     Draw the clerk before the window, so the glass sits over her. */
  window(x, y, w, h, o = {}) {
    const k = PH.k(o), c = PH.ink(o), sw = o.hi ? 2.2 : 1.6, ct = PH.counterY(y, h), gx = x + w * .08, gw = w * .84, gh = ct - y - h * .08;
    if (k <= 0) return '';
    let g = `<g${PH.op(o)}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="var(--wood)" fill-opacity=".14" stroke="${c}" stroke-width="${sw}"/>`;
    if (k > .3) g += `<rect x="${f1(gx)}" y="${f1(y + h * .08)}" width="${f1(gw)}" height="${f1(gh)}" fill="var(--rate)" fill-opacity=".1" stroke="var(--quiet)" stroke-width="1"/>` +
      seg(gx + gw * .14, y + h * .2, gx + gw * .26, y + h * .46, 'var(--rate)', 1.2, '', .8) + seg(gx + gw * .3, y + h * .2, gx + gw * .36, y + h * .34, 'var(--rate)', 1.2, '', .8);
    if (k > .6) g += seg(x - w * .05, ct, x + w * 1.05, ct, c, sw + .4) +
      `<rect x="${f1(x - w * .03)}" y="${f1(ct + h * .04)}" width="${f1(w * 1.06)}" height="${f1(y + h - ct - h * .04)}" fill="var(--wood)" fill-opacity=".22" stroke="${c}" stroke-width="1.2"/>` +
      `<rect x="${f1(gx + gw * .36)}" y="${f1(ct + h * .1)}" width="${f1(gw * .28)}" height="${f1(h * .08)}" rx="2" fill="var(--sheet)" stroke="${c}" stroke-width="1.2"/>`;
    g += '</g>';
    if (o.label != null) g += txt(x + w / 2, y - 8, o.label, {anchor: 'middle', size: PH.fit(13, String(o.label).length, w), fill: 'var(--ink)'});
    return g;
  },

  /* a clerk behind the glass: head and shoulders, the base on the counter line at (x, y). s is the height to the top of the head.
     o.talk 0..1 raises the arm toward the counter and opens the mouth. Draw the clerk first, then the window, so the glass sits over her. */
  clerk(x, y, s, o = {}) {
    const k = PH.k(o), c = PH.ink(o), t = clamp(+o.talk || 0), r = s * .12, hy = y - s * .84;
    if (k <= 0) return '';
    const S = [x + s * .26, y - s * .5], E = [lerp(x + s * .34, x + s * .22, t), lerp(y - s * .24, y - s * .34, t)], H = [lerp(x + s * .3, x + s * .1, t), lerp(y - s * .04, y - s * .1, t)];
    const op = (o.op == null ? 1 : +o.op) * k;
    let g = `<g stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${op.toFixed(2)}">`;
    g += `<path d="M${f1(x - s * .3)} ${f1(y)}L${f1(x - s * .28)} ${f1(y - s * .5)}Q${f1(x - s * .24)} ${f1(y - s * .6)} ${f1(x - s * .1)} ${f1(y - s * .62)}L${f1(x + s * .1)} ${f1(y - s * .62)}Q${f1(x + s * .24)} ${f1(y - s * .6)} ${f1(x + s * .28)} ${f1(y - s * .5)}L${f1(x + s * .3)} ${f1(y)}"/>`;
    g += `<path d="M${f1(x)} ${f1(hy + r)}L${f1(x)} ${f1(y - s * .62)}"/>`;
    g += `<path d="M${f1(S[0])} ${f1(S[1])}L${f1(E[0])} ${f1(E[1])}L${f1(H[0])} ${f1(H[1])}"/>`;
    g += `<circle cx="${f1(x)}" cy="${f1(hy)}" r="${f1(r)}"/>`;
    g += `<ellipse cx="${f1(x)}" cy="${f1(hy + r * .45)}" rx="${f1(r * .28)}" ry="${f1(r * (.08 + .2 * t))}" fill="${c}" stroke="none"/>`;
    return g + '</g>';
  },

  /* a traveler with a small bag, facing the window (to the right; o.face -1 turns to the left). (x, y) is the middle of the feet, s the height.
     o.ph sways the legs a little. */
  traveler(x, y, s, o = {}) {
    const k = PH.k(o), c = o.col || (o.hi ? 'var(--amt)' : 'var(--ink)'), head = s * .13;
    if (k <= 0) return '';
    const st = Math.cos(PH.frac(o.ph) * 2 * Math.PI) * s * .07;
    const S = (dx, dy) => [x + dx * s, y + dy * s];
    const hip = S(0, -.45), sho = S(0, -.78), elbow = S(.1, -.6), hand = S(.16, -.36), back = S(-.1, -.36);
    const pl = pts => 'M' + pts.map(p => `${f1(p[0])} ${f1(p[1])}`).join('L');
    const d = [[hip, [x + st, y]], [hip, [x - st, y]], [sho, hip], [sho, elbow, hand], [sho, back]].map(pl).join('');
    const bx = hand[0] - s * .03, by = hand[1];
    const flip = o.face === -1 ? ` transform="translate(${f1(2 * x)} 0) scale(-1 1)"` : '';
    const op = (o.op == null ? 1 : +o.op) * k;
    return `<g stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${op.toFixed(2)}"${flip}>` +
      `<path d="${d}"/><circle cx="${f1(sho[0])}" cy="${f1(sho[1] - head * 1.2)}" r="${f1(head)}"/>` +
      `<path d="M${f1(bx + s * .03)} ${f1(by)}Q${f1(bx + s * .07)} ${f1(by - s * .07)} ${f1(bx + s * .17)} ${f1(by)}" stroke-width="1.6"/>` +
      `<rect x="${f1(bx)}" y="${f1(by)}" width="${f1(s * .2)}" height="${f1(s * .2)}" rx="2" fill="var(--wood)" fill-opacity=".3" stroke-width="1.6"/></g>`;
  },

  /* a phrasebook lying open on the counter: two pages with plain bars for lines, a spine and a ribbon bookmark.
     (x, y) is the top left, w the width of the open book (its height is 0.62 w). o.ribbon 0..1 sets how far the ribbon hangs out of the
     bottom (0 tucked inside, 1 hanging out full length). */
  phrasebook(x, y, w, o = {}) {
    const k = PH.k(o), c = PH.ink(o), H = w * .62, mx = x + w / 2, rb = clamp(o.ribbon == null ? .5 : o.ribbon);
    if (k <= 0) return '';
    const sw = o.hi ? 2.2 : 1.5;
    const left = `M${f1(x)} ${f1(y + H * .1)}Q${f1(x + w * .25)} ${f1(y - H * .02)} ${f1(mx)} ${f1(y + H * .04)}L${f1(mx)} ${f1(y + H)}Q${f1(x + w * .25)} ${f1(y + H * .9)} ${f1(x)} ${f1(y + H * .92)}Z`;
    const right = `M${f1(mx)} ${f1(y + H * .04)}Q${f1(x + w * .75)} ${f1(y - H * .02)} ${f1(x + w)} ${f1(y + H * .1)}L${f1(x + w)} ${f1(y + H * .92)}Q${f1(x + w * .75)} ${f1(y + H * .9)} ${f1(mx)} ${f1(y + H)}Z`;
    let g = `<g${PH.op(o)}><path d="${left}" fill="var(--sheet)" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    g += `<path d="${right}" fill="var(--sheet)" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    if (k > .5) {
      for (let j = 0; j < 4; j++) {
        const ly = y + H * (.3 + .16 * j), L = PH.lens[j], R = PH.lens[j + 2];
        g += seg(x + w * .1, ly, x + w * .1 + w * .3 * L, ly, 'var(--quiet)', 1.6, '', .9) + seg(mx + w * .06, ly, mx + w * .06 + w * .3 * R, ly, 'var(--quiet)', 1.6, '', .9);
      }
    }
    g += seg(mx, y + H * .04, mx, y + H, c, 1.2);
    const rx0 = mx + w * .03, rx1 = mx + w * .08, yT = y + H * .02, yE = lerp(y + H * .62, y + H * 1.4, rb);
    g += `<path d="M${f1(rx0)} ${f1(yT)}L${f1(rx1)} ${f1(yT)}L${f1(rx1)} ${f1(yE)}L${f1((rx0 + rx1) / 2)} ${f1(yE - H * .06)}L${f1(rx0)} ${f1(yE)}Z" fill="var(--yel)" fill-opacity=".85" stroke="${c}" stroke-width=".8" stroke-linejoin="round"/>`;
    g += '</g>';
    if (o.label != null) g += txt(x + w / 2, y - 8, o.label, {anchor: 'middle', size: PH.fit(13, String(o.label).length, w), fill: 'var(--ink)'});
    return g;
  },

  /* a speech bubble with its tail on the bottom edge, pointing to (tailX, tailY), which should sit below the bubble.
     (x, y) is the top left, w by h. Put word tiles inside PH.bubbleBox(x, y, w, h). o.k pops it in. */
  bubble(x, y, w, h, tailX, tailY, o = {}) {
    const k = PH.k(o), c = PH.ink(o), r = Math.min(w, h) * .18, bc = clamp(tailX, x + w * .2, x + w * .8), t1 = bc - w * .06, t2 = bc + w * .06;
    if (k <= 0) return '';
    const d = `M${f1(x + r)} ${f1(y)}L${f1(x + w - r)} ${f1(y)}Q${f1(x + w)} ${f1(y)} ${f1(x + w)} ${f1(y + r)}L${f1(x + w)} ${f1(y + h - r)}Q${f1(x + w)} ${f1(y + h)} ${f1(x + w - r)} ${f1(y + h)}` +
      `L${f1(t2)} ${f1(y + h)}L${f1(tailX)} ${f1(tailY)}L${f1(t1)} ${f1(y + h)}L${f1(x + r)} ${f1(y + h)}Q${f1(x)} ${f1(y + h)} ${f1(x)} ${f1(y + h - r)}L${f1(x)} ${f1(y + r)}Q${f1(x)} ${f1(y)} ${f1(x + r)} ${f1(y)}Z`;
    const sc = lerp(.7, 1, ease(k)), cx = x + w / 2, cy = y + h;
    const op = (o.op == null ? 1 : +o.op) * Math.min(1, k * 2);
    return `<g opacity="${op.toFixed(2)}" transform="translate(${f1(cx)} ${f1(cy)}) scale(${sc.toFixed(3)}) translate(${f1(-cx)} ${f1(-cy)})">` +
      `<path d="${d}" fill="var(--sheet)" stroke="${c}" stroke-width="${o.hi ? 2.2 : 1.6}" stroke-linejoin="round"/></g>`;
  },

  /* a row of word tiles, one per entry of states (true = plain, false = hatched). (x, y) is the top left, w the width of all the rows.
     o.rows wraps them (default 1). o.lit 0..1 washes the plain tiles green from the left (default 1, all lit); unlit plain tiles stay outlined.
     A plain tile has two word bars and no letters; a hatched tile is hatched. o.k draws the tiles one by one. */
  tiles(x, y, w, states, o = {}) {
    states = Array.isArray(states) ? states : [];
    const n = states.length;
    if (!n) return '';
    const G = PH.geo(w, n, o.rows), k = PH.k(o), c = PH.ink(o), plainN = PH.plainCount(states), lit = o.lit == null ? 1 : clamp(o.lit);
    let g = `<g${PH.op(o)}>`, p = 0;
    states.forEach((on, i) => {
      const idx = on ? p++ : -1;
      if (k * (n + 1) <= i) return;
      const tx = x + (i % G.cols) * (G.tw + G.gap), ty = y + Math.floor(i / G.cols) * (G.th + G.gap), rr = G.tw * .15;
      if (on) {
        const a = clamp(lit * plainN - idx), L = PH.lens[i % PH.lens.length] * G.tw * .7, bx = tx + G.tw * .15;
        g += `<rect x="${f1(tx)}" y="${f1(ty)}" width="${f1(G.tw)}" height="${f1(G.th)}" rx="${f1(rr)}" fill="var(--sheet)" stroke="${c}" stroke-width="1.2"/>`;
        if (a > 0) g += `<rect x="${f1(tx)}" y="${f1(ty)}" width="${f1(G.tw)}" height="${f1(G.th)}" rx="${f1(rr)}" fill="var(--grn)" fill-opacity="${(.45 * a).toFixed(2)}"/>`;
        g += seg(bx, ty + G.th * .36, bx + L, ty + G.th * .36, 'var(--ink)', Math.max(1.4, G.th * .1), '', .8);
        g += seg(bx, ty + G.th * .66, bx + L * .6, ty + G.th * .66, 'var(--ink)', Math.max(1.2, G.th * .08), '', .6);
      } else {
        g += `<rect x="${f1(tx)}" y="${f1(ty)}" width="${f1(G.tw)}" height="${f1(G.th)}" rx="${f1(rr)}" fill="url(#phhatch)" stroke="var(--amt)" stroke-width="1.2"/>`;
      }
    });
    g += '</g>';
    if (o.label != null) g += txt(x + w / 2, y - 8, o.label, {anchor: 'middle', size: PH.fit(13, String(o.label).length, w), fill: 'var(--ink)'});
    return g;
  },

  /* a grid of word squares, cols per row (default 10), one per entry of states (100 for the full grid). (x, y) is the top left, w wide.
     o.line = n draws a coral stepped line after the first n squares (the line you aim for). o.k draws the squares one by one. */
  grid(x, y, w, states, o = {}) {
    states = Array.isArray(states) ? states : [];
    const n = states.length;
    if (!n) return '';
    const cols = Math.max(1, Math.round(o.cols || 10)), cell = w / cols, gap = cell * .14, sq = cell - gap, k = PH.k(o);
    let g = `<g${PH.op(o)}>`;
    states.forEach((on, i) => {
      if (k * (n + 1) <= i) return;
      const sx = x + (i % cols) * cell, sy = y + Math.floor(i / cols) * cell, rr = sq * .18;
      g += on
        ? `<rect x="${f1(sx)}" y="${f1(sy)}" width="${f1(sq)}" height="${f1(sq)}" rx="${f1(rr)}" fill="var(--grn)" fill-opacity=".42" stroke="var(--ink)" stroke-width="1"/>`
        : `<rect x="${f1(sx)}" y="${f1(sy)}" width="${f1(sq)}" height="${f1(sq)}" rx="${f1(rr)}" fill="url(#phhatch)" stroke="var(--amt)" stroke-width="1"/>`;
    });
    const L = Math.round(o.line || 0);
    if (k >= 1 && L > 0 && L < n) {
      const r = Math.floor(L / cols), cc = L % cols, gL = x - gap / 2, gR = x + cols * cell - gap / 2, xc = x + cc * cell - gap / 2;
      const yT = y + r * cell - gap / 2, yB = y + (r + 1) * cell - gap / 2;
      let d = '';
      if (r > 0) d += `M${f1(xc)} ${f1(yT)}L${f1(gR)} ${f1(yT)}`;
      if (cc > 0) d += `M${f1(xc)} ${f1(yT)}L${f1(xc)} ${f1(yB)}L${f1(gL)} ${f1(yB)}`;
      if (d) g += `<path d="${d}" fill="none" stroke="var(--amt)" stroke-width="2.4" stroke-linejoin="round"/>`;
    }
    g += '</g>';
    if (o.label != null) g += txt(x + w / 2, y - 8, o.label, {anchor: 'middle', size: PH.fit(13, String(o.label).length, w), fill: 'var(--ink)'});
    return g;
  },

  /* a station sign hung on two chains from a bar. (x, y) is the top left of the board, w wide, 0.4 w high; the bar is 0.14 w above it.
     Row one is a word of neutral bars (o.n bars, default 4, up to 8). Row two is a plain dashed slot for a second word;
     o.fill2 true fills the slot with bars. No letters are drawn. */
  sign(x, y, w, o = {}) {
    const k = PH.k(o), c = PH.ink(o), h = w * .4, n = Math.max(1, Math.min(8, Math.round(o.n == null ? 4 : o.n))), bar = y - w * .14, sw = o.hi ? 2.2 : 1.6;
    if (k <= 0) return '';
    let g = `<g${PH.op(o)}>` + seg(x - w * .08, bar, x + w * 1.08, bar, c, 2);
    if (k > .3) g += seg(x + w * .2, bar, x + w * .2, y, 'var(--quiet)', 1.2) + seg(x + w * .8, bar, x + w * .8, y, 'var(--quiet)', 1.2);
    g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="var(--sheet)" stroke="${c}" stroke-width="${sw}"/>`;
    if (k > .5) {
      g += seg(x + w * .08, y + h * .5, x + w * .92, y + h * .5, 'var(--quiet)', 1, '', .7);
      const slotW = w * .84 / n, bh = Math.max(2, h * .09);
      for (let i = 0; i < n; i++) g += seg(x + w * .08 + i * slotW, y + h * .27, x + w * .08 + i * slotW + slotW * .6 * PH.lens[i % PH.lens.length], y + h * .27, 'var(--ink)', bh, '', .85);
      g += `<rect x="${f1(x + w * .08)}" y="${f1(y + h * .6)}" width="${f1(w * .84)}" height="${f1(h * .26)}" rx="2" fill="none" stroke="var(--quiet)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
      if (o.fill2) for (let i = 0; i < 3; i++) g += seg(x + w * .12 + i * w * .26, y + h * .73, x + w * .12 + i * w * .26 + w * .16 * PH.lens[i], y + h * .73, 'var(--ink)', bh, '', .7);
    }
    g += '</g>';
    if (o.label != null) g += txt(x + w / 2, bar - 8, o.label, {anchor: 'middle', size: PH.fit(13, String(o.label).length, w), fill: 'var(--ink)'});
    return g;
  },

  /* a ring of flash cards: n cards (default 8, up to 12) stand on a ring of radius 0.78 s, each with its top edge on the ring and its
     face pointing outward, like cards on a split ring. (x, y) is the centre of the ring; the piece reaches about 1.3 s from it.
     o.k adds the cards one by one. o.hi outlines the cards in coral. */
  cards(x, y, s, n = 8, o = {}) {
    const N = Math.max(1, Math.min(12, Math.round(n))), k = PH.k(o), c = PH.ink(o), R = s * .78, cw = s * .4, ch = s * .52;
    if (k <= 0) return '';
    let g = `<g${PH.op(o)}><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" fill="none" stroke="var(--quiet)" stroke-width="1.6"/>`;
    for (let i = 0; i < N; i++) {
      if (k * (N + 1) <= i) break;
      const th = -Math.PI / 2 + i * 2 * Math.PI / N, a = (th - Math.PI / 2) * 180 / Math.PI;
      const px = x + R * Math.cos(th), py = y + R * Math.sin(th);
      g += `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(a)})"><rect x="${f1(-cw / 2)}" y="0" width="${f1(cw)}" height="${f1(ch)}" rx="2" fill="var(--sheet)" stroke="${c}" stroke-width="1.3"/>` +
        seg(-cw * .3, ch * .36, cw * .3, ch * .36, 'var(--ink)', 1.4, '', .8) + seg(-cw * .2, ch * .6, cw * .2, ch * .6, 'var(--quiet)', 1.2, '', .7) + '</g>';
    }
    return g + '</g>';
  }
};
