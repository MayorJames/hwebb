/* The Harbor kit (family 000). Blueprint-line pieces shared by pages 001-005.
   Every piece returns an SVG string. Coordinates are in pixels of the sheet. */
const HB = {
  water(W, y, H, t = 0, amp = 3) {
    let d = `M0 ${f1(y)}`;
    for (let x = 0; x <= W + 20; x += 20) d += ` Q${f1(x + 5)} ${f1(y - amp * Math.sin(t * 6 + x / 30))} ${f1(x + 10)} ${f1(y)} T${f1(x + 20)} ${f1(y)}`;
    return `<path d="${d} L${W} ${H} L0 ${H}Z" fill="var(--rate)" fill-opacity=".13" stroke="var(--rate)" stroke-width="1.5"/>`;
  },
  crate(x, y, s, o = {}) {
    const c = o.hi ? (o.hiCol || 'var(--amt)') : 'var(--ink)', op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    let g = `<g${op}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(s)}" height="${f1(s)}" rx="1.5" fill="var(--wood)" fill-opacity="${o.hi ? .35 : .16}" stroke="${c}" stroke-width="${o.hi ? 2.2 : 1.3}"/>`;
    if (s > 9) g += `<path d="M${f1(x + 2)} ${f1(y + 2)}L${f1(x + s - 2)} ${f1(y + s - 2)}M${f1(x + s - 2)} ${f1(y + 2)}L${f1(x + 2)} ${f1(y + s - 2)}" stroke="${c}" stroke-width=".8" opacity=".55"/>`;
    if (o.label != null) g += txt(x + s / 2, y + s / 2 + Math.min(s * 0.22, 7), o.label, {anchor: 'middle', size: Math.max(10, Math.min(18, s * 0.6)), fill: o.labelCol || 'var(--ink)'});
    return g + '</g>';
  },
  pallet(x, y, w, h, o = {}) {
    const op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    let g = `<g${op}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="var(--wood)" fill-opacity=".22" stroke="${o.hi ? 'var(--amt)' : 'var(--ink)'}" stroke-width="${o.hi ? 2 : 1.3}"/>`;
    for (let k = 1; k < 10; k++) g += seg(x + w * k / 10, y, x + w * k / 10, y + h, 'var(--ink)', .7, '', .5);
    g += seg(x, y + h + 2, x + w, y + h + 2, 'var(--ink)', 1.2) + seg(x + 2, y + h + 2, x + 2, y + h + 5, 'var(--ink)', 1.2) + seg(x + w - 2, y + h + 2, x + w - 2, y + h + 5, 'var(--ink)', 1.2);
    return g + '</g>';
  },
  container(x, y, w, h, o = {}) {
    const op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    let g = `<g${op}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="var(--amt)" fill-opacity=".14" stroke="${o.hi ? 'var(--amt)' : 'var(--ink)'}" stroke-width="${o.hi ? 2.2 : 1.4}"/>`;
    const n = Math.max(3, Math.floor(w / 7));
    for (let k = 1; k < n; k++) g += seg(x + w * k / n, y + 3, x + w * k / n, y + h - 3, 'var(--ink)', .6, '', .4);
    return g + '</g>';
  },
  dockhand(x, y, s, ph = 0, o = {}) {
    const head = s * 0.13, hip = y - s * 0.45, sh = y - s * 0.78, sw = Math.sin(ph * Math.PI * 2) * s * 0.16, c = o.col || 'var(--ink)';
    let g = `<g stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="${f1(x)}" cy="${f1(sh - head * 1.2)}" r="${f1(head)}"/>`;
    g += `<path d="M${f1(x)} ${f1(sh - head * 0.2)}L${f1(x)} ${f1(hip)}M${f1(x)} ${f1(hip)}L${f1(x + sw)} ${f1(y)}M${f1(x)} ${f1(hip)}L${f1(x - sw)} ${f1(y)}"/>`;
    const ax = o.point ? s * 0.32 : -sw * 0.8, ay = o.point ? -s * 0.05 : s * 0.3;
    g += `<path d="M${f1(x)} ${f1(sh + s * 0.04)}L${f1(x + ax)} ${f1(sh + ay)}M${f1(x)} ${f1(sh + s * 0.04)}L${f1(x + sw * 0.8)} ${f1(sh + s * 0.3)}"/>`;
    g += `<path d="M${f1(x - head * 1.3)} ${f1(sh - head * 1.7)}L${f1(x + head * 1.3)} ${f1(sh - head * 1.7)}" stroke-width="2.4"/></g>`;
    return g;
  },
  post(x, yTop, yBot, w = 14) {
    return `<rect x="${f1(x - w / 2)}" y="${f1(yTop)}" width="${f1(w)}" height="${f1(yBot - yTop)}" fill="var(--wood)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.5"/>`;
  },
  planks(x0, x1, y, n, o = {}) {
    let g = seg(x0, y, x1, y, 'var(--ink)', 2);
    for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n; g += seg(x, y, x, y + 7, 'var(--ink)', 1, '', .7); }
    if (o.legs) for (let k = 0; k <= n; k += o.legs) { const x = x0 + (x1 - x0) * k / n; g += seg(x, y + 7, x, y + 7 + (o.legH || 40), 'var(--ink)', 1.4, '', .7); }
    return g;
  },
  mast(x, yBase, h) {
    return seg(x, yBase, x, yBase - h, 'var(--ink)', 2.5) + seg(x - 12, yBase - h + 10, x + 12, yBase - h + 10, 'var(--ink)', 1.5) + dot(x, yBase - h - 3, 'var(--ink)', 3);
  },
  flag(x, y, w, h, kind, o = {}) {
    const op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    const box = (fx, fy, fw, fh, c) => `<rect x="${f1(fx)}" y="${f1(fy)}" width="${f1(fw)}" height="${f1(fh)}" fill="${c}" fill-opacity=".85"/>`;
    let g = `<g${op}>`;
    if (kind === 'red') g += box(x, y, w, h, 'var(--red)');
    else if (kind === 'blue') g += box(x, y, w, h, 'var(--rate)');
    else if (kind === 'yel') g += box(x, y, w, h, 'var(--yel)');
    else if (kind === 'split') g += box(x, y, w / 2, h, 'var(--yel)') + box(x + w / 2, y, w / 2, h, 'var(--rate)');
    else if (kind === 'cross') g += box(x, y, w, h, 'var(--rate)') + box(x + w * 0.4, y, w * 0.2, h, 'var(--ink)') + box(x, y + h * 0.4, w, h * 0.2, 'var(--ink)');
    else if (kind === 'diag') g += `<path d="M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}Z" fill="var(--red)" fill-opacity=".85"/><path d="M${f1(x)} ${f1(y)}v${f1(h)}h${f1(w)}Z" fill="var(--yel)" fill-opacity=".85"/>`;
    g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`;
    return g + '</g>';
  },
  ship(x, y, w, o = {}) {
    const h = w * 0.22, op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    let g = `<g${op}><path d="M${f1(x)} ${f1(y - h)}L${f1(x + w)} ${f1(y - h)}L${f1(x + w * 0.9)} ${f1(y)}L${f1(x + w * 0.08)} ${f1(y)}Z" fill="var(--sheet)" stroke="${o.hi ? 'var(--amt)' : 'var(--ink)'}" stroke-width="${o.hi ? 2.4 : 1.6}"/>`;
    g += `<rect x="${f1(x + w * 0.62)}" y="${f1(y - h - w * 0.14)}" width="${f1(w * 0.2)}" height="${f1(w * 0.14)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.3"/>`;
    if (o.mast !== false) g += seg(x + w * 0.3, y - h, x + w * 0.3, y - h - w * 0.38, 'var(--ink)', 1.8);
    if (o.flag) g += HB.flag(x + w * 0.3 + 1, y - h - w * 0.38, w * 0.2, w * 0.13, o.flag);
    if (o.label) g += txt(x + w * 0.46, y - h * 0.3, o.label, {anchor: 'middle', size: Math.max(11, Math.min(16, w * 0.13)), fill: o.labelCol || 'var(--ink)'});
    return g + '</g>';
  },
  light(x, yBase, h, on, ang = 0) {
    const top = yBase - h, w = h * 0.22;
    let g = `<path d="M${f1(x - w / 2)} ${f1(yBase)}L${f1(x - w * 0.3)} ${f1(top + 14)}L${f1(x + w * 0.3)} ${f1(top + 14)}L${f1(x + w / 2)} ${f1(yBase)}Z" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.6"/>`;
    for (let k = 1; k < 4; k++) { const yy = yBase - (h - 14) * k / 4, ww = lerp(w / 2, w * 0.3, k / 4); g += seg(x - ww, yy, x + ww, yy, 'var(--ink)', 1, '', .5); }
    g += `<rect x="${f1(x - w * 0.34)}" y="${f1(top)}" width="${f1(w * 0.68)}" height="14" fill="${on ? 'var(--yel)' : 'var(--sheet)'}" fill-opacity="${on ? .9 : 1}" stroke="var(--ink)" stroke-width="1.4"/>`;
    if (on) { const L = h * 2.2, a = ang; g = `<path d="M${f1(x)} ${f1(top + 7)}L${f1(x + L * Math.cos(a - 0.12))} ${f1(top + 7 + L * Math.sin(a - 0.12))}L${f1(x + L * Math.cos(a + 0.12))} ${f1(top + 7 + L * Math.sin(a + 0.12))}Z" fill="var(--yel)" fill-opacity=".22"/>` + g; }
    return g;
  },
  bracket(x1, x2, y, label, o = {}) {
    const c = o.col || 'var(--amt)';
    let g = seg(x1, y, x2, y, c, 1.4) + seg(x1, y - 6, x1, y + 6, c, 1.4) + seg(x2, y - 6, x2, y + 6, c, 1.4);
    if (label != null) g += txt((x1 + x2) / 2, y + (o.below ? 18 : -7), label, {anchor: 'middle', size: o.size || 14, fill: c});
    return g;
  },
  vbracket(x, y1, y2, label, o = {}) {
    const c = o.col || 'var(--amt)';
    let g = seg(x, y1, x, y2, c, 1.4) + seg(x - 6, y1, x + 6, y1, c, 1.4) + seg(x - 6, y2, x + 6, y2, c, 1.4);
    if (label != null) g += txt(x + (o.left ? -9 : 9), (y1 + y2) / 2 + 5, label, {anchor: o.left ? 'end' : 'start', size: o.size || 14, fill: c});
    return g;
  },
  gull(x, y, s, o = {}) {
    return `<path d="M${f1(x - s)} ${f1(y)}Q${f1(x - s / 2)} ${f1(y - s * 0.6)} ${f1(x)} ${f1(y)}Q${f1(x + s / 2)} ${f1(y - s * 0.6)} ${f1(x + s)} ${f1(y)}" fill="none" stroke="${o.hi ? 'var(--amt)' : 'var(--ink)'}" stroke-width="${o.hi ? 2.2 : 1.6}"/>`;
  },
  tag(x, y, s, col = 'var(--amt)') { return `<g><circle cx="${f1(x)}" cy="${f1(y)}" r="11" fill="var(--sheet)" stroke="${col}" stroke-width="1.6"/>${txt(x, y + 5, s, {anchor: 'middle', size: 13, fill: col})}</g>`; },
  title(W, s) { return txt(16, 26, s, {size: 15, fill: 'var(--quiet)'}); }
};
