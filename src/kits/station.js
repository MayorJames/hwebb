/* The Weather Station kit (family 500). Blueprint-line pieces shared by the 500s pages:
   the station hut and mast, a map sheet with a north arrow, contour lines traced from any height rule,
   a thermometer, a mug of cocoa, wind arrows and a heat color scale. */
const WX = {
  HATCH: `<defs><pattern id="wxhatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`,
  /* contour line where f(x, y) = level, traced cell by cell over an nx-by-ny grid (marching squares).
     X and Y turn map coordinates into screen coordinates. Returns path data made of short pieces. */
  contour(f, level, x0, x1, y0, y1, nx, ny, X, Y) {
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny, v = [];
    for (let j = 0; j <= ny; j++) { v.push([]); for (let i = 0; i <= nx; i++) v[j].push(f(x0 + i * dx, y0 + j * dy) - level); }
    let d = '';
    const cut = (xa, ya, va, xb, yb, vb) => { const t = va / (va - vb); return [xa + (xb - xa) * t, ya + (yb - ya) * t]; };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const xa = x0 + i * dx, ya = y0 + j * dy, xb = xa + dx, yb = ya + dy;
      const a = v[j][i], b = v[j][i + 1], c = v[j + 1][i + 1], e = v[j + 1][i], pts = [];
      if ((a > 0) !== (b > 0)) pts.push(cut(xa, ya, a, xb, ya, b));
      if ((b > 0) !== (c > 0)) pts.push(cut(xb, ya, b, xb, yb, c));
      if ((c > 0) !== (e > 0)) pts.push(cut(xb, yb, c, xa, yb, e));
      if ((e > 0) !== (a > 0)) pts.push(cut(xa, yb, e, xa, ya, a));
      for (let k = 0; k + 1 < pts.length; k += 2) d += `M${f1(X(pts[k][0]))} ${f1(Y(pts[k][1]))}L${f1(X(pts[k + 1][0]))} ${f1(Y(pts[k + 1][1]))}`;
    }
    return d;
  },
  /* a map sheet: paper rectangle, tick marks on the frame, a north arrow in the corner */
  sheet(x, y, w, h, o = {}) {
    let g = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="var(--grn)" fill-opacity="${o.fill != null ? o.fill : .06}" stroke="var(--ink)" stroke-width="1.6"/>`;
    for (let i = 1; i < 10; i++) g += seg(x + w * i / 10, y, x + w * i / 10, y + 5, 'var(--ink)', 1, '', .6) + seg(x, y + h * i / 10, x + 5, y + h * i / 10, 'var(--ink)', 1, '', .6);
    if (o.north !== false) g += WX.north(x + w - 18, y + 26, 14);
    return g;
  },
  north(x, y, s) {
    return `<path d="M${f1(x)} ${f1(y - s)}L${f1(x + s * .45)} ${f1(y + s * .6)}L${f1(x)} ${f1(y + s * .25)}L${f1(x - s * .45)} ${f1(y + s * .6)}Z" fill="var(--ink)" fill-opacity=".7" stroke="var(--ink)" stroke-width="1"/>` + txt(x, y - s - 4, 'N', {anchor: 'middle', size: 11, fill: 'var(--ink)'});
  },
  /* the weather station: a slatted screen on legs, and a mast with wind cups and a vane */
  hut(x, y, s, o = {}) {
    const c = o.col || 'var(--ink)', w = s * .5, h = s * .36, top = y - s * .42;
    let g = `<g stroke="${c}" stroke-width="1.5" fill="none"><path d="M${f1(x - w * .4)} ${f1(y)}L${f1(x - w * .35)} ${f1(top + h)}M${f1(x + w * .4)} ${f1(y)}L${f1(x + w * .35)} ${f1(top + h)}"/></g>`;
    g += `<rect x="${f1(x - w / 2)}" y="${f1(top)}" width="${f1(w)}" height="${f1(h)}" fill="var(--sheet)" stroke="${c}" stroke-width="1.6"/><path d="M${f1(x - w / 2 - 4)} ${f1(top)}L${f1(x)} ${f1(top - s * .1)}L${f1(x + w / 2 + 4)} ${f1(top)}Z" fill="var(--sheet)" stroke="${c}" stroke-width="1.6"/>`;
    for (let i = 1; i < 4; i++) g += seg(x - w / 2 + 3, top + h * i / 4, x + w / 2 - 3, top + h * i / 4, c, .8, '', .6);
    const mx = x + w * .9, mt = y - s * 1.05;
    g += seg(mx, y, mx, mt, c, 1.6) + seg(mx - s * .14, mt, mx + s * .14, mt, c, 1.4);
    [-1, 1].forEach(k => g += `<path d="M${f1(mx + k * s * .14)} ${f1(mt)}a${f1(s * .04)} ${f1(s * .04)} 0 1 ${k > 0 ? 1 : 0} 0 ${f1(s * .08)}" fill="none" stroke="${c}" stroke-width="1.3"/>`);
    g += `<path d="M${f1(mx)} ${f1(mt - s * .1)}l${f1(s * .16)} 0l${f1(s * .05)} ${f1(-s * .05)}M${f1(mx)} ${f1(mt - s * .1)}l${f1(-s * .1)} 0" fill="none" stroke="${c}" stroke-width="1.4"/>`;
    return g;
  },
  /* a thermometer: bulb at the bottom; frac 0..1 of the column filled; label beside the top of the column */
  thermo(x, y, h, frac, o = {}) {
    const c = o.col || 'var(--red)', top = y - h, lvl = y - 10 - (h - 18) * clamp(frac);
    let g = `<rect x="${f1(x - 5)}" y="${f1(top)}" width="10" height="${f1(h - 8)}" rx="5" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/>`;
    g += `<rect x="${f1(x - 2.2)}" y="${f1(lvl)}" width="4.4" height="${f1(y - lvl - 2)}" fill="${c}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="${c}" stroke="var(--ink)" stroke-width="1.4"/>`;
    (o.ticks || []).forEach(([f, l]) => { const ty = y - 10 - (h - 18) * f; g += seg(x + 6, ty, x + 12, ty, 'var(--ink)', 1) + txt(x + 15, ty + 4, l, {size: o.size || 11, fill: 'var(--quiet)'}); });
    if (o.label) g += txt(x - 14, lvl + 5, o.label, {anchor: 'end', size: o.lsize || 15, fill: c});
    return g;
  },
  /* a mug; heat 0..1 sets how much steam rises (t animates the wisps) */
  mug(x, y, s, heat = 1, t = 0) {
    let g = `<path d="M${f1(x - s * .4)} ${f1(y - s * .7)}L${f1(x - s * .34)} ${f1(y)}L${f1(x + s * .34)} ${f1(y)}L${f1(x + s * .4)} ${f1(y - s * .7)}Z" fill="var(--wood)" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.6"/>`;
    g += `<path d="M${f1(x + s * .38)} ${f1(y - s * .55)}q${f1(s * .28)} ${f1(s * .05)} ${f1(s * .02)} ${f1(s * .38)}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
    for (let i = -1; i <= 1; i++) { const ox = x + i * s * .16, ph = t * 6 + i; g += `<path d="M${f1(ox)} ${f1(y - s * .78)}c${f1(s * .1 * Math.sin(ph))} ${f1(-s * .15)} ${f1(-s * .1 * Math.sin(ph))} ${f1(-s * .25)} 0 ${f1(-s * .45 * heat)}" fill="none" stroke="var(--quiet)" stroke-width="1.4" opacity="${(.85 * heat).toFixed(2)}"/>`; }
    return g;
  },
  /* a small arrow from (x, y) by (dx, dy) screen pixels */
  arrow(x, y, dx, dy, o = {}) {
    const c = o.col || 'var(--rate)', L = Math.hypot(dx, dy); if (L < 1) return dot(x, y, c, 1.6);
    const ux = dx / L, uy = dy / L, hl = Math.min(o.head || 7, L * .5), x2 = x + dx, y2 = y + dy;
    return seg(x, y, x2, y2, c, o.w || 1.6) + `<path d="M${f1(x2 - ux * hl - uy * hl * .5)} ${f1(y2 - uy * hl + ux * hl * .5)}L${f1(x2)} ${f1(y2)}L${f1(x2 - ux * hl + uy * hl * .5)} ${f1(y2 - uy * hl - ux * hl * .5)}" fill="none" stroke="${c}" stroke-width="${o.w || 1.6}"/>`;
  },
  /* cool (sky) to warm (coral) for t in 0..1 */
  heat(t) { const k = clamp(t); return `hsl(${Math.round(205 - 190 * k)},${Math.round(70 + 15 * k)}%,${Math.round(62 + 4 * k)}%)`; }
};
