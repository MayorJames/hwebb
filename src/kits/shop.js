/* The Machine Shop kit (family 800). Blueprint-line pieces shared by the 800s pages:
   floor and rails, a wheeled trolley, crates, a ramp with a rolling ball, force arrows, spring scales,
   a pulley and hook, a stopwatch, a speed dial, a flywheel and the machinist. */
const MS = {
  HATCH: `<defs><pattern id="mshatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern><pattern id="msfloor" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--ink)" stroke-width="1" opacity=".35"/></pattern></defs>`,
  floor(x0, x1, y, o = {}) { return `<rect x="${f1(x0)}" y="${f1(y)}" width="${f1(x1 - x0)}" height="${o.h || 10}" fill="url(#msfloor)"/>` + seg(x0, y, x1, y, 'var(--ink)', 2); },
  /* a sloped track from (x0, y0) down to (x1, y1) with tick marks at fractions ts */
  track(x0, y0, x1, y1, o = {}) {
    let g = seg(x0, y0, x1, y1, 'var(--ink)', 2.4) + seg(x0, y0 + 6, x1, y1 + 6, 'var(--ink)', 1, '', .5) + `<path d="M${f1(x0)} ${f1(y0 + 6)}L${f1(x0)} ${f1(y1 + 6)}L${f1(x1)} ${f1(y1 + 6)}Z" fill="var(--wood)" fill-opacity=".12" stroke="none"/>` + seg(x0, y0 + 6, x0, y1 + 6, 'var(--ink)', 1.4);
    (o.ticks || []).forEach(([t, lab, hi]) => { const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, nx = (y1 - y0), ny = -(x1 - x0), L = Math.hypot(nx, ny); g += seg(x, y, x + nx / L * 10, y + ny / L * 10, hi ? 'var(--amt)' : 'var(--ink)', hi ? 2 : 1.2); if (lab != null) g += txt(x + nx / L * 22, y + ny / L * 22 + 4, lab, {anchor: 'middle', size: o.size || 12, fill: hi ? 'var(--amt)' : 'var(--quiet)'}); });
    return g;
  },
  ball(x, y, r, o = {}) { const c = o.col || 'var(--yel)'; return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="1.8"/><path d="M${f1(x - r * .4)} ${f1(y - r * .35)}a${f1(r * .5)} ${f1(r * .5)} 0 0 1 ${f1(r * .6)} -${f1(r * .2)}" fill="none" stroke="var(--ink)" stroke-width="1" opacity=".5"/>`; },
  /* a wheeled trolley, body w wide, sitting on the floor at y */
  trolley(x, y, w, o = {}) {
    const h = o.h || w * .38, r = Math.max(5, w * .1), c = o.hi ? 'var(--amt)' : 'var(--ink)', spin = o.spin || 0;
    let g = `<rect x="${f1(x)}" y="${f1(y - 2 * r - h)}" width="${f1(w)}" height="${f1(h)}" rx="3" fill="${o.fill || 'var(--quiet)'}" fill-opacity=".18" stroke="${c}" stroke-width="1.8"/>`;
    [x + w * .22, x + w * .78].forEach(cx => { g += `<circle cx="${f1(cx)}" cy="${f1(y - r)}" r="${f1(r)}" fill="var(--sheet)" stroke="${c}" stroke-width="1.6"/>` + seg(cx, y - r, cx + Math.cos(spin) * r * .8, y - r + Math.sin(spin) * r * .8, c, 1.2); });
    if (o.label) g += txt(x + w / 2, y - 2 * r - h / 2 + 5, o.label, {anchor: 'middle', size: o.size || 13, fill: 'var(--ink)'});
    return g;
  },
  crate(x, y, w, h, o = {}) {
    const c = o.hi ? 'var(--amt)' : 'var(--ink)';
    let g = `<rect x="${f1(x)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h)}" fill="var(--wood)" fill-opacity=".25" stroke="${c}" stroke-width="1.6"/>` + seg(x + 3, y - h + 3, x + w - 3, y - 3, c, .9, '', .5) + seg(x + w - 3, y - h + 3, x + 3, y - 3, c, .9, '', .5);
    if (o.label) g += `<rect x="${f1(x + w / 2 - 22)}" y="${f1(y - h / 2 - 10)}" width="44" height="20" fill="var(--sheet)" stroke="none"/>` + txt(x + w / 2, y - h / 2 + 5, o.label, {anchor: 'middle', size: o.size || 13, fill: 'var(--ink)'});
    return g;
  },
  /* a force arrow from (x, y) along (dx, dy) pixels; label at its tip */
  force(x, y, dx, dy, c, label, o = {}) {
    const L = Math.hypot(dx, dy); if (L < 2) return '';
    const ux = dx / L, uy = dy / L, h = o.head || 12, x2 = x + dx, y2 = y + dy;
    let g = seg(x, y, x2 - ux * h * .6, y2 - uy * h * .6, c, o.w || 4) + `<path d="M${f1(x2)} ${f1(y2)}L${f1(x2 - ux * h - uy * h * .55)} ${f1(y2 - uy * h + ux * h * .55)}L${f1(x2 - ux * h + uy * h * .55)} ${f1(y2 - uy * h - ux * h * .55)}Z" fill="${c}"/>`;
    if (label) g += txt(x2 + ux * 10 + (o.lx || 0), y2 + uy * 10 + 5 + (o.ly || 0), label, {anchor: o.anchor || (Math.abs(ux) > .5 ? (ux > 0 ? 'start' : 'end') : 'middle'), size: o.size || 14, fill: c});
    return g;
  },
  /* a horizontal spring scale from x1 to x2 at height y, reading shown on its dial */
  springScale(x1, y, x2, reading, o = {}) {
    const n = 9, w = x2 - x1, sx0 = x1 + w * .15, sx1 = x1 + w * .7;
    let d = `M${f1(x1)} ${f1(y)}L${f1(sx0)} ${f1(y)}`; for (let i = 0; i < n; i++) { const xa = sx0 + (sx1 - sx0) * (i + .5) / n; d += `L${f1(xa)} ${f1(y + (i % 2 ? 6 : -6))}`; } d += `L${f1(sx1)} ${f1(y)}`;
    let g = `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>` + `<rect x="${f1(sx1)}" y="${f1(y - 10)}" width="${f1(x2 - sx1)}" height="20" rx="4" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4"/>`;
    if (reading != null) g += txt((sx1 + x2) / 2, y + 5, reading, {anchor: 'middle', size: o.size || 12, fill: 'var(--amt)'});
    return g;
  },
  pulley(x, y, r, o = {}) { return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.8"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * .25)}" fill="var(--ink)"/>` + seg(x, y, x, y - r - (o.mount || 16), 'var(--ink)', 2); },
  hook(x, y) { return `<path d="M${f1(x)} ${f1(y)}l0 8a6 6 0 1 1 -6 6" fill="none" stroke="var(--ink)" stroke-width="2"/>`; },
  stopwatch(x, y, r, t, o = {}) {
    const a = t / (o.period || 60) * Math.PI * 2 - Math.PI / 2;
    let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.8"/><rect x="${f1(x - 4)}" y="${f1(y - r - 7)}" width="8" height="6" fill="var(--ink)"/>`;
    for (let i = 0; i < 12; i++) { const b = i / 12 * Math.PI * 2; g += seg(x + Math.cos(b) * r * .8, y + Math.sin(b) * r * .8, x + Math.cos(b) * r * .92, y + Math.sin(b) * r * .92, 'var(--ink)', 1, '', .6); }
    g += seg(x, y, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, 'var(--amt)', 2);
    if (o.label != null) g += txt(x, y + r + 16, o.label, {anchor: 'middle', size: o.size || 13, fill: 'var(--ink)'});
    return g;
  },
  /* a speed dial: v from 0 to max sweeps a needle over 240 degrees */
  dial(x, y, r, v, max, label, o = {}) {
    const a0 = Math.PI * .75, span = Math.PI * 1.5, a = a0 + span * clamp(v / max, -.05, 1.05);
    let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.6"/>`;
    for (let i = 0; i <= (o.ticks || 6); i++) { const b = a0 + span * i / (o.ticks || 6); g += seg(x + Math.cos(b) * r * .78, y + Math.sin(b) * r * .78, x + Math.cos(b) * r * .92, y + Math.sin(b) * r * .92, 'var(--ink)', 1.2); }
    g += seg(x, y, x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82, o.col || 'var(--rate)', 2.4) + dot(x, y, 'var(--ink)', 3);
    if (label) g += txt(x, y + r + 16, label, {anchor: 'middle', size: o.size || 12, fill: o.col || 'var(--rate)'});
    return g;
  },
  flywheel(x, y, r, ang, o = {}) {
    let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="var(--quiet)" fill-opacity=".1" stroke="var(--ink)" stroke-width="3"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * .2)}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    for (let i = 0; i < 6; i++) { const b = ang + i * Math.PI / 3; g += seg(x + Math.cos(b) * r * .2, y + Math.sin(b) * r * .2, x + Math.cos(b) * r * .95, y + Math.sin(b) * r * .95, 'var(--ink)', 2); }
    return g;
  },
  /* the machinist: stick figure with safety glasses and an apron; lean > 0 leans forward to push */
  machinist(x, y, s, o = {}) {
    const lean = o.lean || 0, head = s * .13, hip = [x, y - s * .45], sh = [x + lean * s * .25, y - s * .78], c = o.col || 'var(--ink)';
    let g = `<g stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="${f1(sh[0] + lean * s * .05)}" cy="${f1(sh[1] - head * 1.2)}" r="${f1(head)}"/>`;
    g += `<path d="M${f1(sh[0])} ${f1(sh[1] - head * .2)}L${f1(hip[0])} ${f1(hip[1])}L${f1(x + s * .14 + lean * s * .1)} ${f1(y)}M${f1(hip[0])} ${f1(hip[1])}L${f1(x - s * .14 - lean * s * .15)} ${f1(y)}"/>`;
    const hx = o.hands ? o.hands[0] : sh[0] + s * .3, hy = o.hands ? o.hands[1] : sh[1] + s * .12;
    g += `<path d="M${f1(sh[0])} ${f1(sh[1] + s * .04)}L${f1(hx)} ${f1(hy)}M${f1(sh[0])} ${f1(sh[1] + s * .04)}L${f1(hx - s * .02)} ${f1(hy + s * .06)}"/>`;
    g += seg(sh[0] + lean * s * .05 - head * .9, sh[1] - head * 1.3, sh[0] + lean * s * .05 + head * 1.1, sh[1] - head * 1.3, 'var(--rate)', 2.4) + '</g>';
    return g;
  },
  bracket(x1, x2, y, label, o = {}) {
    const c = o.col || 'var(--amt)';
    let g = seg(x1, y, x2, y, c, 1.4) + seg(x1, y - 6, x1, y + 6, c, 1.4) + seg(x2, y - 6, x2, y + 6, c, 1.4);
    if (label != null) g += txt((x1 + x2) / 2, y + (o.below ? 18 : -7), label, {anchor: 'middle', size: o.size || 14, fill: c});
    return g;
  },
  /* a small graph frame; returns {X, Y, g} */
  graph(x, y, w, h, o) {
    const X = v => x + w * (v - o.x0) / (o.x1 - o.x0), Y = v => y + h - h * (v - o.y0) / (o.y1 - o.y0);
    let g = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="var(--sheet)" fill-opacity=".4" stroke="var(--line)" stroke-width="1"/>`;
    if (o.y0 < 0 && o.y1 > 0) g += seg(x, Y(0), x + w, Y(0), 'var(--ink)', 1.2); else g += seg(x, y + h, x + w, y + h, 'var(--ink)', 1.2);
    g += seg(x, y, x, y + h, 'var(--ink)', 1.2);
    if (o.label) g += txt(x + 6, y + 14, o.label, {size: o.size || 12, fill: o.col || 'var(--ink)'});
    return {X, Y, g};
  }
};
