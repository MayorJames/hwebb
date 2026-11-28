/* The Workshop kit (family 200). Blueprint-line pieces shared by the 200s pages:
   the bench, boards cut to length, lettered boxes, parts bins, the balance beam and the number machine. */
const WS = {
  HATCH: `<defs><pattern id="wshatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`,
  bench(x0, x1, y, o = {}) {
    let g = `<rect x="${f1(x0)}" y="${f1(y)}" width="${f1(x1 - x0)}" height="14" rx="2" fill="var(--wood)" fill-opacity=".22" stroke="var(--ink)" stroke-width="1.4"/>`;
    g += seg(x0 + 16, y + 14, x0 + 10, y + (o.leg || 70), 'var(--ink)', 2.4) + seg(x1 - 16, y + 14, x1 - 10, y + (o.leg || 70), 'var(--ink)', 2.4) + seg(x0 + 14, y + (o.leg || 70) * .7, x1 - 14, y + (o.leg || 70) * .7, 'var(--ink)', 1.2, '', .6);
    return g;
  },
  /* a plank: o.hatch marks an unknown length; o.label sits on it */
  board(x, y, len, h, o = {}) {
    const c = o.col || 'var(--wood)', op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
    let g = `<g${op}><rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(1, len))}" height="${f1(h)}" rx="2" fill="${o.hatch ? 'url(#wshatch)' : c}" fill-opacity="${o.hatch ? 1 : .3}" stroke="${o.hi ? 'var(--amt)' : 'var(--ink)'}" stroke-width="${o.hi ? 2 : 1.3}"/>`;
    if (!o.hatch && len > 30) for (let k = 1; k < 3; k++) g += `<path d="M${f1(x + 6)} ${f1(y + h * k / 3)}Q${f1(x + len * .4)} ${f1(y + h * k / 3 - 2)} ${f1(x + len - 6)} ${f1(y + h * k / 3 + 1)}" fill="none" stroke="var(--ink)" stroke-width=".6" opacity=".35"/>`;
    if (o.label != null) g += txt(x + len / 2, y + h / 2 + 5, o.label, {anchor: 'middle', size: o.size || 14, fill: o.labelCol || 'var(--ink)'});
    return g + '</g>';
  },
  /* a lidded box with a letter on its front; o.val shows the number inside with the lid tipped open */
  box(x, y, s, letter, o = {}) {
    const c = o.col || 'var(--fam)', open = o.val != null;
    let g = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(s)}" height="${f1(s * .8)}" rx="3" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="1.8"/>`;
    g += open ? `<path d="M${f1(x)} ${f1(y)}L${f1(x - s * .18)} ${f1(y - s * .42)}L${f1(x + s * .78)} ${f1(y - s * .5)}L${f1(x + s)} ${f1(y)}" fill="var(--sheet)" stroke="${c}" stroke-width="1.6"/>` : `<rect x="${f1(x - 3)}" y="${f1(y - 8)}" width="${f1(s + 6)}" height="8" rx="2" fill="var(--sheet)" stroke="${c}" stroke-width="1.6"/>`;
    g += txt(x + s / 2, y + s * .52, letter, {anchor: 'middle', size: s * .42, fill: c, weight: 700});
    if (open) g += txt(x + s / 2, y - s * .12, o.val, {anchor: 'middle', size: Math.min(20, s * .3), fill: 'var(--amt)'});
    return g;
  },
  screw(x, y, s, o = {}) {
    const c = o.col || 'var(--ink)';
    return `<g><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s * .3)}" fill="var(--quiet)" fill-opacity=".2" stroke="${c}" stroke-width="1.1"/>` + seg(x - s * .18, y, x + s * .18, y, c, 1.1) + `<path d="M${f1(x - s * .1)} ${f1(y + s * .3)}L${f1(x)} ${f1(y + s)}L${f1(x + s * .1)} ${f1(y + s * .3)}" fill="var(--quiet)" fill-opacity=".2" stroke="${c}" stroke-width="1"/></g>`;
  },
  hinge(x, y, s, o = {}) {
    const c = o.col || 'var(--ink)';
    return `<g><rect x="${f1(x - s * .55)}" y="${f1(y - s * .4)}" width="${f1(s * .5)}" height="${f1(s * .8)}" rx="1" fill="var(--quiet)" fill-opacity=".2" stroke="${c}" stroke-width="1.2"/><rect x="${f1(x + s * .05)}" y="${f1(y - s * .4)}" width="${f1(s * .5)}" height="${f1(s * .8)}" rx="1" fill="var(--quiet)" fill-opacity=".2" stroke="${c}" stroke-width="1.2"/>` + seg(x, y - s * .45, x, y + s * .45, c, 2) + '</g>';
  },
  /* a parts bin with a label tag */
  bin(x, y, w, h, label, o = {}) {
    let g = `<path d="M${f1(x)} ${f1(y)}L${f1(x + w)} ${f1(y)}L${f1(x + w - 6)} ${f1(y + h)}L${f1(x + 6)} ${f1(y + h)}Z" fill="var(--quiet)" fill-opacity=".08" stroke="${o.hi ? 'var(--amt)' : 'var(--ink)'}" stroke-width="1.5"/>`;
    if (label != null) g += `<rect x="${f1(x + w / 2 - 22)}" y="${f1(y + h - 22)}" width="44" height="18" rx="3" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1"/>` + txt(x + w / 2, y + h - 8, label, {anchor: 'middle', size: 13, fill: 'var(--ink)'});
    return g;
  },
  /* the woodworker: stick figure with an apron and a flat cap */
  maker(x, y, s, o = {}) {
    const head = s * .13, hip = y - s * .45, sh = y - s * .78, c = o.col || 'var(--ink)';
    let g = `<g stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"><circle cx="${f1(x)}" cy="${f1(sh - head * 1.2)}" r="${f1(head)}"/>`;
    g += `<path d="M${f1(x)} ${f1(sh - head * .2)}L${f1(x)} ${f1(hip)}L${f1(x + s * .12)} ${f1(y)}M${f1(x)} ${f1(hip)}L${f1(x - s * .12)} ${f1(y)}"/>`;
    const ax = o.point ? s * .34 : s * .2, ay = o.point ? -s * .06 : s * .26;
    g += `<path d="M${f1(x)} ${f1(sh + s * .04)}L${f1(x + ax)} ${f1(sh + ay)}M${f1(x)} ${f1(sh + s * .04)}L${f1(x - s * .2)} ${f1(sh + s * .26)}"/>`;
    g += `<path d="M${f1(x - head * 1.2)} ${f1(sh - head * 1.9)}Q${f1(x)} ${f1(sh - head * 2.9)} ${f1(x + head * 1.2)} ${f1(sh - head * 1.9)}L${f1(x + head * 2)} ${f1(sh - head * 1.7)}" stroke="var(--fam)" stroke-width="2.2"/>`;
    g += `<path d="M${f1(x - s * .12)} ${f1(sh + s * .1)}L${f1(x + s * .12)} ${f1(sh + s * .1)}L${f1(x + s * .15)} ${f1(hip + s * .16)}L${f1(x - s * .15)} ${f1(hip + s * .16)}Z" stroke="var(--fam)" stroke-width="1.6" fill="var(--fam)" fill-opacity=".15"/></g>`;
    return g;
  },
  /* a tape measure strip: v -> x mapping from a..b */
  tape(x0, x1, y, a, b, o = {}) {
    let g = `<rect x="${f1(x0 - 4)}" y="${f1(y - 10)}" width="${f1(x1 - x0 + 8)}" height="20" rx="3" fill="var(--yel)" fill-opacity=".14" stroke="var(--yel)" stroke-width="1.2"/>`;
    const st = o.step || 10;
    for (let v = a; v <= b + 1e-9; v += st) { const x = x0 + (x1 - x0) * (v - a) / (b - a), big = Math.round(v / st) % (o.lab || 5) === 0; g += seg(x, y - 10, x, y - (big ? 0 : 4), 'var(--ink)', 1, '', .8); if (big) g += txt(x, y + 6, v, {anchor: 'middle', size: 10, fill: 'var(--quiet)'}); }
    return g;
  },
  /* the number machine: hopper on top, chute out the right, gears inside, the rule on its face */
  machine(x, y, w, h, rule, o = {}) {
    const c = o.col || 'var(--fam)', t = o.t || 0;
    let g = `<path d="M${f1(x + w * .18)} ${f1(y - h * .32)}L${f1(x + w * .42)} ${f1(y - h * .32)}L${f1(x + w * .36)} ${f1(y)}L${f1(x + w * .24)} ${f1(y)}Z" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.5"/>`;
    g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="${c}" fill-opacity=".1" stroke="${o.broken ? 'var(--no)' : c}" stroke-width="2"/>`;
    g += `<path d="M${f1(x + w)} ${f1(y + h * .62)}L${f1(x + w + w * .2)} ${f1(y + h * .78)}L${f1(x + w + w * .2)} ${f1(y + h * .95)}L${f1(x + w)} ${f1(y + h * .82)}Z" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.5"/>`;
    const gear = (gx, gy, r, a) => { let d = ''; for (let i = 0; i < 8; i++) { const an = a + i * Math.PI / 4; d += seg(gx + Math.cos(an) * r * .7, gy + Math.sin(an) * r * .7, gx + Math.cos(an) * r * 1.1, gy + Math.sin(an) * r * 1.1, 'var(--ink)', 2.4, '', .6); } return d + `<circle cx="${f1(gx)}" cy="${f1(gy)}" r="${f1(r * .75)}" fill="none" stroke="var(--ink)" stroke-width="1.4" opacity=".6"/><circle cx="${f1(gx)}" cy="${f1(gy)}" r="${f1(r * .2)}" fill="var(--ink)" opacity=".6"/>`; };
    g += gear(x + w * .25, y + h * .28, Math.min(w, h) * .13, t) + gear(x + w * .25 + Math.min(w, h) * .25, y + h * .28 + Math.min(w, h) * .08, Math.min(w, h) * .1, -t * 1.3);
    g += `<rect x="${f1(x + w * .1)}" y="${f1(y + h * .56)}" width="${f1(w * .8)}" height="${f1(h * .3)}" rx="4" fill="var(--sheet)" stroke="${c}" stroke-width="1.3"/>` + txt(x + w / 2, y + h * .56 + h * .21, rule, {anchor: 'middle', size: o.size || Math.min(18, h * .16), fill: o.broken ? 'var(--no)' : c});
    if (o.name) g += txt(x + w * .82, y + h * .3, o.name, {anchor: 'middle', size: Math.min(30, h * .26), fill: c, weight: 700});
    return g;
  },
  /* a number on a little token, for feeding the machine */
  token(x, y, v, o = {}) { const c = o.col || 'var(--amt)', r = o.r || 15; return `<g${o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : ''}><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="1.6"/>${txt(x, y + 5, v, {anchor: 'middle', size: o.size || Math.min(15, r * .9), fill: 'var(--ink)'})}</g>`; },
  bracket(x1, x2, y, label, o = {}) {
    const c = o.col || 'var(--amt)';
    let g = seg(x1, y, x2, y, c, 1.4) + seg(x1, y - 6, x1, y + 6, c, 1.4) + seg(x2, y - 6, x2, y + 6, c, 1.4);
    if (label != null) g += txt((x1 + x2) / 2, y + (o.below ? 18 : -7), label, {anchor: 'middle', size: o.size || 14, fill: c});
    return g;
  }
};
