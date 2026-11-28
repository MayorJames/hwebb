/* The Market kit (family 100). Blueprint-line pieces shared by the 100s pages.
   Same rules as the Harbor kit: every piece returns an SVG string in sheet pixels. */
const MK = {
  HATCH: `<defs><pattern id="mkhatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`,
  /* number scale painted along the counter: v -> x */
  X(x0, x1, a, b) { return v => x0 + (x1 - x0) * (v - a) / (b - a); },
  rule(x0, x1, y, a, b, o = {}) {
    const X = MK.X(x0, x1, a, b), step = o.step || 1, lab = o.lab || 1, n = o.n;
    let g = seg(x0 - 6, y, x1 + 6, y, 'var(--ink)', 2);
    for (let i = 0; a + i * step <= b + 1e-9; i++) {
      const v = +(a + i * step).toFixed(6), x = X(v), big = i % lab === 0, z = Math.abs(v) < 1e-9 && o.zero;
      g += seg(x, y - (big ? 7 : 4), x, y + (big ? 7 : 4), z ? 'var(--amt)' : 'var(--ink)', z ? 2.2 : big ? 1.4 : 1, '', big ? 1 : .6);
      if (big && o.labels !== false) g += txt(x, y + 24, o.fmt ? o.fmt(v) : (v < 0 ? '−' + (-v) : v), {anchor: 'middle', size: o.size || 14, fill: v < 0 ? 'var(--quiet)' : z ? 'var(--amt)' : 'var(--ink)'});
    }
    return g;
  },
  /* a jump along the scale: an arc with an arrowhead */
  hop(xa, xb, y, o = {}) {
    const c = o.col || 'var(--amt)', d = xb - xa, h = o.h != null ? o.h : Math.min(70, Math.abs(d) * .45 + 8), mx = (xa + xb) / 2, k = o.k == null ? 1 : clamp(o.k);
    if (k <= 0) return '';
    const bx = (t) => (1 - t) * (1 - t) * xa + 2 * (1 - t) * t * mx + t * t * xb, by = (t) => (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y - 2 * h) + t * t * y;
    let path = `M${f1(xa)} ${f1(y)}`; for (let i = 1; i <= 16; i++) { const t = k * i / 16; path += ` L${f1(bx(t))} ${f1(by(t))}`; }
    let g = `<path d="${path}" fill="none" stroke="${c}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
    if (k > .97) { const s = Math.sign(d) || 1; g += `<path d="M${f1(xb)} ${f1(y)}l${f1(-6 * s)} -9M${f1(xb)} ${f1(y)}l${f1(-9 * s)} -2" stroke="${c}" stroke-width="2" fill="none"/>`; }
    if (o.label && k > .5) g += txt(mx, y - h - 6, o.label, {anchor: 'middle', size: o.size || 13, fill: c, op: clamp((k - .5) * 2)});
    return g;
  },
  coin(x, y, r, label, o = {}) {
    const c = o.col || 'var(--yel)', op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    return `<g${op}><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="1.6"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r - 3)}" fill="none" stroke="${c}" stroke-width=".8" opacity=".7"/>${label ? txt(x, y + Math.min(5, r * .35), label, {anchor: 'middle', size: Math.max(10, Math.min(14, r * .78)), fill: 'var(--ink)'}) : ''}</g>`;
  },
  note(x, y, w, h, label, o = {}) {
    const op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    return `<g${op}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="2" fill="var(--grn)" fill-opacity=".16" stroke="var(--grn)" stroke-width="1.5"/><rect x="${f1(x + 4)}" y="${f1(y + 4)}" width="${f1(w - 8)}" height="${f1(h - 8)}" rx="1" fill="none" stroke="var(--grn)" stroke-width=".8" opacity=".7"/>${txt(x + w / 2, y + h / 2 + 5, label, {anchor: 'middle', size: Math.min(15, h * .5), fill: 'var(--ink)'})}</g>`;
  },
  /* price tag hanging from a string; o.hatch marks an unknown price */
  tag(x, y, label, o = {}) {
    const w = o.w || Math.max(46, String(label).length * 9 + 22), h = o.h || 26, c = o.col || 'var(--ink)', op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    const d = `M${f1(x)} ${f1(y)}L${f1(x + 10)} ${f1(y - h / 2)}L${f1(x + w)} ${f1(y - h / 2)}L${f1(x + w)} ${f1(y + h / 2)}L${f1(x + 10)} ${f1(y + h / 2)}Z`;
    let g = `<g${op}>${o.string !== false ? seg(x + 6, y, x + 6 - (o.sx || 0), y - (o.sy || 0), 'var(--quiet)', 1) : ''}<path d="${d}" fill="${o.hatch ? 'url(#mkhatch)' : 'var(--sheet)'}" stroke="${o.hatch ? 'var(--amt)' : c}" stroke-width="${o.hi ? 2.2 : 1.5}"/><circle cx="${f1(x + 7)}" cy="${f1(y)}" r="2.4" fill="none" stroke="${c}" stroke-width="1"/>`;
    g += txt(x + 10 + (w - 10) / 2, y + 5, label, {anchor: 'middle', size: o.size || 14, fill: o.hatch ? 'var(--amt)' : o.textCol || 'var(--ink)'});
    return g + '</g>';
  },
  fruit(x, y, r, kind, o = {}) {
    const op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '', c = o.col || (kind === 'apple' ? 'var(--red)' : kind === 'pear' ? 'var(--grn)' : kind === 'lemon' ? 'var(--yel)' : 'var(--grn)');
    let body;
    if (kind === 'pear') body = `<path d="M${f1(x)} ${f1(y - r * 1.25)}C${f1(x + r * .45)} ${f1(y - r * 1.25)} ${f1(x + r * .4)} ${f1(y - r * .5)} ${f1(x + r * .85)} ${f1(y + r * .1)}C${f1(x + r * 1.25)} ${f1(y + r * .75)} ${f1(x + r * .6)} ${f1(y + r)} ${f1(x)} ${f1(y + r)}C${f1(x - r * .6)} ${f1(y + r)} ${f1(x - r * 1.25)} ${f1(y + r * .75)} ${f1(x - r * .85)} ${f1(y + r * .1)}C${f1(x - r * .4)} ${f1(y - r * .5)} ${f1(x - r * .45)} ${f1(y - r * 1.25)} ${f1(x)} ${f1(y - r * 1.25)}Z"`;
    else if (kind === 'melon') body = `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 1.25)}" ry="${f1(r)}"`;
    else body = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"`;
    let g = `<g${op}>${body} fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="1.6"/>`;
    if (kind === 'melon') for (let k = -1; k <= 1; k++) g += `<path d="M${f1(x + k * r * .5)} ${f1(y - r * .95)}Q${f1(x + k * r * .75)} ${f1(y)} ${f1(x + k * r * .5)} ${f1(y + r * .95)}" fill="none" stroke="${c}" stroke-width=".9" opacity=".7"/>`;
    else g += seg(x, y - r * (kind === 'pear' ? 1.25 : .95), x + r * .15, y - r * (kind === 'pear' ? 1.6 : 1.3), 'var(--wood)', 1.8);
    return g + '</g>';
  },
  sack(x, y, w, h, label, o = {}) {
    const op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '', c = o.hi ? 'var(--amt)' : 'var(--ink)';
    let g = `<g${op}><path d="M${f1(x + w * .18)} ${f1(y)}Q${f1(x - w * .05)} ${f1(y + h * .55)} ${f1(x + w * .06)} ${f1(y + h)}L${f1(x + w * .94)} ${f1(y + h)}Q${f1(x + w * 1.05)} ${f1(y + h * .55)} ${f1(x + w * .82)} ${f1(y)}Z" fill="${o.hatch ? 'url(#mkhatch)' : 'var(--wood)'}" fill-opacity="${o.hatch ? 1 : .2}" stroke="${c}" stroke-width="${o.hi ? 2 : 1.4}"/>`;
    g += `<path d="M${f1(x + w * .2)} ${f1(y + 2)}L${f1(x + w * .5)} ${f1(y - h * .14)}L${f1(x + w * .8)} ${f1(y + 2)}" fill="none" stroke="${c}" stroke-width="1.3"/>`;
    if (label != null) g += txt(x + w / 2, y + h * .62, label, {anchor: 'middle', size: o.size || 14, fill: o.labelCol || 'var(--ink)'});
    return g + '</g>';
  },
  /* a bell weight with a knob; s = height */
  weight(x, y, s, label, o = {}) {
    const op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '', c = o.hatch ? 'var(--amt)' : o.col || 'var(--ink)', w = s * (o.wide || 1.1);
    let g = `<g${op}><path d="M${f1(x - w * .32)} ${f1(y - s)}L${f1(x + w * .32)} ${f1(y - s)}L${f1(x + w / 2)} ${f1(y)}L${f1(x - w / 2)} ${f1(y)}Z" fill="${o.hatch ? 'url(#mkhatch)' : 'var(--quiet)'}" fill-opacity="${o.hatch ? 1 : .22}" stroke="${c}" stroke-width="1.5"/><circle cx="${f1(x)}" cy="${f1(y - s - 4)}" r="4" fill="none" stroke="${c}" stroke-width="1.4"/>`;
    if (label != null) g += txt(x, y - s * .3, label, {anchor: 'middle', size: o.size || Math.max(11, Math.min(15, s * .45)), fill: o.hatch ? 'var(--amt)' : 'var(--ink)'});
    return g + '</g>';
  },
  /* balance scale: pivot (cx, py), half-beam L, tilt in radians (+ = right side down); left/right draw what sits in each pan */
  scale(cx, py, L, tilt, o = {}) {
    const hang = o.hang || 46, base = o.base || py + 120, pw = o.pan || Math.min(70, L * .7);
    const lx = cx - L * Math.cos(tilt), ly = py - L * Math.sin(tilt), rx = cx + L * Math.cos(tilt), ry = py + L * Math.sin(tilt);
    let g = `<path d="M${f1(cx - 34)} ${f1(base)}L${f1(cx + 34)} ${f1(base)}L${f1(cx + 8)} ${f1(base - 10)}L${f1(cx - 8)} ${f1(base - 10)}Z" fill="var(--wood)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.5"/>`;
    g += seg(cx, base - 10, cx, py, 'var(--ink)', 3) + seg(lx, ly, rx, ry, 'var(--ink)', 3) + `<path d="M${f1(cx - 7)} ${f1(py - 12)}L${f1(cx + 7)} ${f1(py - 12)}L${f1(cx)} ${f1(py)}Z" fill="var(--ink)"/>`;
    g += seg(cx, py - 4, cx + Math.sin(tilt) * 26, py - 4 - Math.cos(tilt) * 26, 'var(--amt)', 2);
    [[lx, ly, o.left], [rx, ry, o.right]].forEach(([x, y, f]) => {
      const pyy = y + hang;
      g += seg(x, y, x - pw / 2 + 4, pyy, 'var(--quiet)', 1) + seg(x, y, x + pw / 2 - 4, pyy, 'var(--quiet)', 1);
      g += `<path d="M${f1(x - pw / 2)} ${f1(pyy)}Q${f1(x)} ${f1(pyy + 16)} ${f1(x + pw / 2)} ${f1(pyy)}Z" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.6"/>`;
      if (f) g += f(x, pyy);
    });
    return g;
  },
  /* tape-diagram bar for comparing amounts */
  bar(x, y, w, h, label, o = {}) {
    const c = o.col || 'var(--amt)', op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    let g = `<g${op}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(h)}" rx="2" fill="${o.hatch ? 'url(#mkhatch)' : c}" fill-opacity="${o.hatch ? 1 : .25}" stroke="${c}" stroke-width="1.6"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
    if (label != null) g += txt(x + (o.left ? 8 : w / 2), y + h / 2 + 5, label, {anchor: o.left ? 'start' : 'middle', size: o.size || 15, fill: 'var(--ink)'});
    return g + '</g>';
  },
  bracket(x1, x2, y, label, o = {}) {
    const c = o.col || 'var(--amt)';
    let g = seg(x1, y, x2, y, c, 1.4) + seg(x1, y - 6, x1, y + 6, c, 1.4) + seg(x2, y - 6, x2, y + 6, c, 1.4);
    if (label != null) g += txt((x1 + x2) / 2, y + (o.below ? 18 : -7), label, {anchor: 'middle', size: o.size || 14, fill: c});
    return g;
  },
  /* the stallholder: a stick figure in an apron */
  seller(x, y, s, o = {}) {
    const head = s * .13, hip = y - s * .45, sh = y - s * .78, c = o.col || 'var(--ink)';
    let g = `<g stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="${f1(x)}" cy="${f1(sh - head * 1.2)}" r="${f1(head)}"/>`;
    g += `<path d="M${f1(x)} ${f1(sh - head * .2)}L${f1(x)} ${f1(hip)}L${f1(x + s * .12)} ${f1(y)}M${f1(x)} ${f1(hip)}L${f1(x - s * .12)} ${f1(y)}"/>`;
    const ax = o.point ? s * .34 : s * .2, ay = o.point ? -s * .06 : s * .26;
    g += `<path d="M${f1(x)} ${f1(sh + s * .04)}L${f1(x + ax)} ${f1(sh + ay)}M${f1(x)} ${f1(sh + s * .04)}L${f1(x - s * .2)} ${f1(sh + s * .26)}"/>`;
    g += `<path d="M${f1(x - s * .13)} ${f1(sh + s * .08)}L${f1(x + s * .13)} ${f1(sh + s * .08)}L${f1(x + s * .17)} ${f1(hip + s * .14)}L${f1(x - s * .17)} ${f1(hip + s * .14)}Z" stroke="var(--fam)" stroke-width="1.6" fill="var(--fam)" fill-opacity=".15"/></g>`;
    return g;
  },
  bubble(x, y, s, o = {}) {
    const w = Math.max(60, String(s).length * (o.size || 14) * .55 + 20), h = 28;
    return `<g${o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : ''}><rect x="${f1(x)}" y="${f1(y - h)}" width="${f1(w)}" height="${h}" rx="12" fill="var(--card)" stroke="var(--line)" stroke-width="1.3"/><path d="M${f1(x + 12)} ${f1(y)}l-8 10l16 -10" fill="var(--card)" stroke="var(--line)" stroke-width="1.3"/>${txt(x + w / 2, y - 9, s, {anchor: 'middle', size: o.size || 14, fill: o.col || 'var(--ink)'})}</g>`;
  },
  /* the counter: a plank with legs and, if asked, a striped awning above */
  counter(x0, x1, y, h, o = {}) {
    let g = `<rect x="${f1(x0)}" y="${f1(y)}" width="${f1(x1 - x0)}" height="${f1(h)}" rx="2" fill="var(--wood)" fill-opacity=".12" stroke="var(--quiet)" stroke-width="1.2"/>` + seg(x0 + 14, y + h, x0 + 14, y + h + 22, 'var(--quiet)', 1.4, '', .7) + seg(x1 - 14, y + h, x1 - 14, y + h + 22, 'var(--quiet)', 1.4, '', .7);
    if (o.awning) { const ay = o.awning, n = Math.max(4, Math.round((x1 - x0) / 46)), sw = (x1 - x0) / n; g += seg(x0, ay, x1, ay, 'var(--ink)', 1.6); for (let i = 0; i < n; i++) { const xa = x0 + i * sw; g += `<path d="M${f1(xa)} ${f1(ay)}L${f1(xa + sw)} ${f1(ay)}L${f1(xa + sw)} ${f1(ay + 14)}Q${f1(xa + sw / 2)} ${f1(ay + 24)} ${f1(xa)} ${f1(ay + 14)}Z" fill="${i % 2 ? 'var(--sheet)' : 'var(--fam)'}" fill-opacity="${i % 2 ? 1 : .22}" stroke="var(--ink)" stroke-width="1.1"/>`; } g += seg(x0 + 2, ay, x0 + 2, y, 'var(--ink)', 1.4, '', .6) + seg(x1 - 2, ay, x1 - 2, y, 'var(--ink)', 1.4, '', .6); }
    return g;
  },
  /* egg carton: cols x rows cups of size s, the first k holding eggs */
  carton(x, y, cols, rows, s, k, o = {}) {
    let g = `<rect x="${f1(x - 4)}" y="${f1(y - 4)}" width="${f1(cols * s + 8)}" height="${f1(rows * s + 8)}" rx="5" fill="var(--quiet)" fill-opacity=".1" stroke="${o.hi ? 'var(--amt)' : 'var(--ink)'}" stroke-width="${o.hi ? 2 : 1.4}"/>`;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c, cx = x + c * s + s / 2, cy = y + r * s + s / 2;
      g += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(s * .4)}" fill="none" stroke="var(--ink)" stroke-width=".8" opacity=".5"/>`;
      if (i < k) g += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(s * .3)}" ry="${f1(s * .36)}" fill="var(--yel)" fill-opacity=".28" stroke="var(--yel)" stroke-width="1.3"/>`;
    }
    return g;
  },
  /* a stacked fraction a over b */
  frac(x, y, a, b, o = {}) {
    const sz = o.size || 18, c = o.col || 'var(--ink)', w = Math.max(String(a).length, String(b).length) * sz * .55 + 6;
    return txt(x, y - sz * .18, a, {anchor: 'middle', size: sz, fill: c}) + seg(x - w / 2, y, x + w / 2, y, c, Math.max(1.2, sz / 14)) + txt(x, y + sz * .92, b, {anchor: 'middle', size: sz, fill: c});
  },
  /* a wheel cut in n equal slices; take = slices lifted out and coloured, lift = how far (px) */
  wheel(x, y, r, n, take = [], o = {}) {
    const a0 = o.a0 != null ? o.a0 : -Math.PI / 2, c = o.col || 'var(--yel)', lift = o.lift || 0;
    let g = '';
    for (let i = 0; i < n; i++) {
      const a = a0 + i * 2 * Math.PI / n, b = a0 + (i + 1) * 2 * Math.PI / n, on = take.includes(i), m = (a + b) / 2, dx = on ? Math.cos(m) * lift : 0, dy = on ? Math.sin(m) * lift : 0;
      const d = n === 1 ? `M${f1(x + r)} ${f1(y)}A${f1(r)} ${f1(r)} 0 1 1 ${f1(x - r)} ${f1(y)}A${f1(r)} ${f1(r)} 0 1 1 ${f1(x + r)} ${f1(y)}Z` : `M${f1(x + dx)} ${f1(y + dy)}L${f1(x + dx + r * Math.cos(a))} ${f1(y + dy + r * Math.sin(a))}A${f1(r)} ${f1(r)} 0 ${b - a > Math.PI ? 1 : 0} 1 ${f1(x + dx + r * Math.cos(b))} ${f1(y + dy + r * Math.sin(b))}Z`;
      if (o.only && !on) continue;
      g += `<path d="${d}" fill="${on ? (o.hatch ? 'url(#mkhatch)' : c) : 'var(--wood)'}" fill-opacity="${on ? (o.hatch ? 1 : .38) : .1}" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>`;
    }
    return g;
  },
  /* a round pie or cheese wheel cut into n equal slices; shade = which slices are coloured */
  pie(x, y, r, n, shade = [], o = {}) {
    let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="var(--wood)" fill-opacity=".1" stroke="var(--ink)" stroke-width="1.6"/>`;
    const a0 = o.a0 != null ? o.a0 : -Math.PI / 2;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * 2 * Math.PI / n, b = a0 + (i + 1) * 2 * Math.PI / n, on = shade.includes(i);
      if (on) g += `<path d="M${f1(x)} ${f1(y)}L${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}A${f1(r)} ${f1(r)} 0 ${n === 1 ? 1 : 0} 1 ${f1(x + r * Math.cos(b))} ${f1(y + r * Math.sin(b))}Z" fill="${o.hatch ? 'url(#mkhatch)' : o.col || 'var(--amt)'}" fill-opacity="${o.hatch ? 1 : .35}" stroke="none"/>`;
      if (n > 1) g += seg(x, y, x + r * Math.cos(a), y + r * Math.sin(a), 'var(--ink)', 1.2);
    }
    return g;
  }
};
