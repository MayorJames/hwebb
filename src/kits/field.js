/* The Surveyor's Field kit (family 300). Blueprint-line pieces shared by the 300s pages.
   Angles are in degrees, measured counterclockwise from east, with the screen's y axis flipped so "up" is up. */
const FD = {
  HATCH: `<defs><pattern id="fdhatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`,
  rad: d => d * Math.PI / 180,
  /* point at distance L from (x, y) in direction a degrees */
  at(x, y, a, L) { const r = a * Math.PI / 180; return [x + L * Math.cos(r), y - L * Math.sin(r)]; },
  ground(W, y, o = {}) {
    let g = seg(0, y, W, y, 'var(--grn)', 1.6, '', .8);
    for (let x = 14; x < W; x += o.step || 38) { const h = 5 + ((x * 7) % 5); g += `<path d="M${f1(x - 4)} ${f1(y)}l2 -${h}M${f1(x)} ${f1(y)}l0 -${h + 2}M${f1(x + 4)} ${f1(y)}l-2 -${h}" stroke="var(--grn)" stroke-width="1" fill="none" opacity=".6"/>`; }
    return g;
  },
  /* a wooden stake driven in at (x, y); the exact point is the dot at its foot */
  stake(x, y, h, o = {}) {
    const c = o.hi ? 'var(--amt)' : 'var(--ink)', op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    let g = `<g${op}><path d="M${f1(x - 4)} ${f1(y - h)}L${f1(x + 4)} ${f1(y - h)}L${f1(x + 4)} ${f1(y - 6)}L${f1(x)} ${f1(y)}L${f1(x - 4)} ${f1(y - 6)}Z" fill="var(--wood)" fill-opacity=".3" stroke="${c}" stroke-width="1.4"/>`;
    if (o.flag !== false) g += `<path d="M${f1(x + 4)} ${f1(y - h + 2)}l${o.flagW || 14} 5l-${o.flagW || 14} 5Z" fill="${o.flagCol || 'var(--red)'}" fill-opacity=".8"/>`;
    if (o.label) g += txt(x + (o.lx || 0), y - h - 8, o.label, {anchor: 'middle', size: o.size || 15, fill: c});
    return g + dot(x, y, c, 2.6) + '</g>';
  },
  /* string between two points; sag > 0 hangs it slack */
  string(x1, y1, x2, y2, o = {}) {
    const sag = o.sag || 0, c = o.col || 'var(--amt)';
    if (sag < .5) return seg(x1, y1, x2, y2, c, o.w || 1.8, o.dash || '');
    return `<path d="M${f1(x1)} ${f1(y1)}Q${f1((x1 + x2) / 2)} ${f1((y1 + y2) / 2 + 2 * sag)} ${f1(x2)} ${f1(y2)}" fill="none" stroke="${c}" stroke-width="${o.w || 1.8}"/>`;
  },
  /* a straight line from (x, y) in direction a, with an arrowhead if o.arrow */
  ray(x, y, a, L, o = {}) {
    const [x2, y2] = FD.at(x, y, a, L), c = o.col || 'var(--ink)';
    let g = seg(x, y, x2, y2, c, o.w || 2, o.dash || '');
    if (o.arrow !== false) { const [l1x, l1y] = FD.at(x2, y2, a + 155, 11), [l2x, l2y] = FD.at(x2, y2, a - 155, 11); g += `<path d="M${f1(l1x)} ${f1(l1y)}L${f1(x2)} ${f1(y2)}L${f1(l2x)} ${f1(l2y)}" fill="none" stroke="${c}" stroke-width="${o.w || 2}"/>`; }
    return g;
  },
  /* angle arc at (x, y) from a1 to a2 degrees (counterclockwise), shaded wedge, optional label */
  arc(x, y, r, a1, a2, o = {}) {
    const c = o.col || 'var(--amt)', d = ((a2 - a1) % 360 + 360) % 360 || (a2 !== a1 ? 360 : 0);
    if (d < .3) return '';
    if (d >= 359.5) return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" fill-opacity="${o.fill != null ? o.fill : .16}" stroke="${c}" stroke-width="${o.w || 2}"/>` + (o.label != null ? txt(x, y - r - 8, o.label, {anchor: 'middle', size: o.size || 15, fill: c}) : '');
    const [sx, sy] = FD.at(x, y, a1, r), [ex, ey] = FD.at(x, y, a1 + d, r), big = d > 180 ? 1 : 0;
    let g = `<path d="M${f1(x)} ${f1(y)}L${f1(sx)} ${f1(sy)}A${f1(r)} ${f1(r)} 0 ${big} 0 ${f1(ex)} ${f1(ey)}Z" fill="${o.hatch ? 'url(#fdhatch)' : c}" fill-opacity="${o.hatch ? 1 : o.fill != null ? o.fill : .16}" stroke="none"/>`;
    g += `<path d="M${f1(sx)} ${f1(sy)}A${f1(r)} ${f1(r)} 0 ${big} 0 ${f1(ex)} ${f1(ey)}" fill="none" stroke="${c}" stroke-width="${o.w || 2}"/>`;
    if (o.label != null) { const [lx, ly] = FD.at(x, y, a1 + d / 2, r + (o.lr || 18)); g += txt(lx, ly + 5, o.label, {anchor: 'middle', size: o.size || 15, fill: c}); }
    return g;
  },
  /* little square that marks a right angle; a = direction of one arm */
  square(x, y, a, s = 12, o = {}) {
    const [p1x, p1y] = FD.at(x, y, a, s), [p3x, p3y] = FD.at(x, y, a + 90, s), p2x = p1x + p3x - x, p2y = p1y + p3y - y;
    return `<path d="M${f1(p1x)} ${f1(p1y)}L${f1(p2x)} ${f1(p2y)}L${f1(p3x)} ${f1(p3y)}" fill="none" stroke="${o.col || 'var(--amt)'}" stroke-width="1.6"/>`;
  },
  /* tripod with a telescope on top, pointing along a degrees */
  theodolite(x, y, s, a, o = {}) {
    const top = y - s, c = o.col || 'var(--ink)';
    let g = `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M${f1(x)} ${f1(top + 6)}L${f1(x - s * .38)} ${f1(y)}M${f1(x)} ${f1(top + 6)}L${f1(x)} ${f1(y)}M${f1(x)} ${f1(top + 6)}L${f1(x + s * .38)} ${f1(y)}"/></g>`;
    g += `<rect x="${f1(x - 9)}" y="${f1(top - 4)}" width="18" height="10" rx="2" fill="var(--sheet)" stroke="${c}" stroke-width="1.5"/>`;
    const [ex, ey] = FD.at(x, top - 9, a, s * .32), [bx, by] = FD.at(x, top - 9, a + 180, s * .14);
    g += seg(bx, by, ex, ey, c, 6) + seg(bx, by, ex, ey, 'var(--sheet)', 3) + dot(x, top - 9, c, 3);
    return g;
  },
  surveyor(x, y, s, o = {}) {
    const head = s * .13, hip = y - s * .45, sh = y - s * .78, c = o.col || 'var(--ink)';
    let g = `<g stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="${f1(x)}" cy="${f1(sh - head * 1.2)}" r="${f1(head)}"/>`;
    g += `<path d="M${f1(x)} ${f1(sh - head * .2)}L${f1(x)} ${f1(hip)}L${f1(x + s * .12)} ${f1(y)}M${f1(x)} ${f1(hip)}L${f1(x - s * .12)} ${f1(y)}"/>`;
    const ax = o.point ? s * .34 : s * .18, ay = o.point ? -s * .08 : s * .28;
    g += `<path d="M${f1(x)} ${f1(sh + s * .04)}L${f1(x + ax)} ${f1(sh + ay)}M${f1(x)} ${f1(sh + s * .04)}L${f1(x - s * .2)} ${f1(sh + s * .26)}"/>`;
    g += `<path d="M${f1(x - head * 2)} ${f1(sh - head * 1.6)}L${f1(x + head * 2)} ${f1(sh - head * 1.6)}M${f1(x - head * .9)} ${f1(sh - head * 1.6)}L${f1(x - head * .8)} ${f1(sh - head * 2.6)}L${f1(x + head * .8)} ${f1(sh - head * 2.6)}L${f1(x + head * .9)} ${f1(sh - head * 1.6)}" stroke="var(--fam)" stroke-width="2.2"/></g>`;
    return g;
  },
  /* half-circle protractor centred at (x, y), base along a0 degrees */
  protractor(x, y, r, a0 = 0, o = {}) {
    const [sx, sy] = FD.at(x, y, a0, r), [ex, ey] = FD.at(x, y, a0 + 180, r);
    let g = `<path d="M${f1(sx)} ${f1(sy)}A${f1(r)} ${f1(r)} 0 0 0 ${f1(ex)} ${f1(ey)}Z" fill="var(--rate)" fill-opacity=".08" stroke="var(--rate)" stroke-width="1.3" opacity="${o.op != null ? o.op : 1}"/>`;
    for (let d = 0; d <= 180; d += 10) { const [ax, ay] = FD.at(x, y, a0 + d, r), [bx, by] = FD.at(x, y, a0 + d, r - (d % 30 === 0 ? 10 : 6)); g += seg(ax, ay, bx, by, 'var(--rate)', 1, '', o.op != null ? o.op : 1); if (d % 30 === 0 && o.labels !== false) { const [lx, ly] = FD.at(x, y, a0 + d, r - 20); g += txt(lx, ly + 4, d, {anchor: 'middle', size: 10, fill: 'var(--rate)', op: o.op != null ? o.op : 1}); } }
    return g;
  },
  fence(x1, y1, x2, y2, o = {}) {
    const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / (o.gap || 40)));
    let g = seg(x1, y1 - 8, x2, y2 - 8, 'var(--wood)', 1.6) + seg(x1, y1 - 18, x2, y2 - 18, 'var(--wood)', 1.6);
    for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; g += seg(x, y, x, y - 24, 'var(--wood)', 2.4); }
    return g;
  },
  bracket(x1, x2, y, label, o = {}) {
    const c = o.col || 'var(--amt)';
    let g = seg(x1, y, x2, y, c, 1.4) + seg(x1, y - 6, x1, y + 6, c, 1.4) + seg(x2, y - 6, x2, y + 6, c, 1.4);
    if (label != null) g += txt((x1 + x2) / 2, y + (o.below ? 18 : -7), label, {anchor: 'middle', size: o.size || 14, fill: c});
    return g;
  },
  water(W, y, H, t = 0, amp = 3) {
    let d = `M0 ${f1(y)}`;
    for (let x = 0; x <= W + 20; x += 20) d += ` Q${f1(x + 5)} ${f1(y - amp * Math.sin(t * 6 + x / 30))} ${f1(x + 10)} ${f1(y)} T${f1(x + 20)} ${f1(y)}`;
    return `<path d="${d} L${W} ${H} L0 ${H}Z" fill="var(--rate)" fill-opacity=".14" stroke="var(--rate)" stroke-width="1.5"/>`;
  }
};
