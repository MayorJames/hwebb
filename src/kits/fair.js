/* The County Fair kit (family 700). Blueprint-line pieces shared by the 700s pages:
   dice, raffle tickets and the drum, pies on the prize table, ice cream cones, booth bunting and ribbons. */
const CF = {
  HATCH: `<defs><pattern id="cfhatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--amt)" fill-opacity=".1"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--amt)" stroke-width="2.2"/></pattern></defs>`,
  PIPS: {1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]},
  /* a die of side s centred at (x, y) showing face v; o.col tints it */
  die(x, y, s, v, o = {}) {
    const c = o.col || 'var(--ink)';
    let g = `<rect x="${f1(x - s / 2)}" y="${f1(y - s / 2)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(s * .18)}" fill="${o.fill || 'var(--sheet)'}" stroke="${c}" stroke-width="${o.w || 1.6}"/>`;
    (CF.PIPS[v] || []).forEach(([a, b]) => g += `<circle cx="${f1(x + a * s * .27)}" cy="${f1(y + b * s * .27)}" r="${f1(s * .09)}" fill="${c}"/>`);
    return g;
  },
  /* a raffle ticket with a number */
  ticket(x, y, w, h, num, o = {}) {
    const c = o.col || 'var(--amt)';
    return `<path d="M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h * .35)}a${f1(h * .15)} ${f1(h * .15)} 0 0 0 0 ${f1(h * .3)}v${f1(h * .35)}h${f1(-w)}v${f1(-h * .35)}a${f1(h * .15)} ${f1(h * .15)} 0 0 0 0 ${f1(-h * .3)}Z" fill="${c}" fill-opacity="${o.op != null ? o.op : .25}" stroke="${c}" stroke-width="1.3"/>` + (num != null ? txt(x + w / 2, y + h / 2 + 4, String(num), {anchor: 'middle', size: o.size || Math.min(13, h * .5), fill: 'var(--ink)'}) : '');
  },
  /* the raffle drum on its stand, turned by a radians */
  drum(x, y, r, a = 0) {
    let g = seg(x - r * .7, y + r * 1.4, x, y, 'var(--ink)', 2) + seg(x + r * .7, y + r * 1.4, x, y, 'var(--ink)', 2);
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="var(--rate)" fill-opacity=".08" stroke="var(--ink)" stroke-width="2"/>`;
    for (let i = 0; i < 6; i++) { const t = a + i * Math.PI / 3; g += seg(x, y, x + r * Math.cos(t), y + r * Math.sin(t), 'var(--ink)', 1, '', .4); }
    const t = a + .4; g += seg(x + r * Math.cos(t), y + r * Math.sin(t), x + (r + 14) * Math.cos(t), y + (r + 14) * Math.sin(t), 'var(--ink)', 2.4);
    return g + dot(x, y, 'var(--ink)', 3);
  },
  /* a pie seen from above at an angle; kind picks the filling colour; o.label under it */
  pie(x, y, r, kind = 0, o = {}) {
    const cols = ['var(--red)', 'var(--yel)', 'var(--wood)', 'var(--grn)', 'var(--amt)', 'var(--fam)', 'var(--rate)', 'var(--quiet)'], c = cols[kind % cols.length];
    let g = `<ellipse cx="${f1(x)}" cy="${f1(y + r * .18)}" rx="${f1(r)}" ry="${f1(r * .42)}" fill="var(--wood)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.3"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * .86)}" ry="${f1(r * .34)}" fill="${c}" fill-opacity=".55" stroke="var(--ink)" stroke-width="1"/>`;
    for (let i = -1; i <= 1; i++) g += seg(x + i * r * .3 - r * .1, y - r * .12, x + i * r * .3 + r * .1, y + r * .12, 'var(--ink)', .8, '', .6);
    if (o.label != null) g += txt(x, y + r * .6 + (o.size || 12) + 4, String(o.label), {anchor: 'middle', size: o.size || 12, fill: 'var(--ink)'});
    return g;
  },
  /* an ice cream cone with scoops stacked bottom to top, each a colour index */
  cone(x, y, s, scoops) {
    const cols = ['var(--red)', 'var(--yel)', 'var(--wood)', 'var(--grn)', 'var(--rate)'];
    let g = `<path d="M${f1(x - s * .3)} ${f1(y - s)}L${f1(x)} ${f1(y)}L${f1(x + s * .3)} ${f1(y - s)}Z" fill="var(--wood)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.4"/>`;
    g += seg(x - s * .18, y - s * .8, x + s * .1, y - s * .45, 'var(--ink)', .8, '', .5) + seg(x + s * .18, y - s * .8, x - s * .1, y - s * .45, 'var(--ink)', .8, '', .5);
    scoops.forEach((k, i) => g += `<circle cx="${f1(x)}" cy="${f1(y - s - s * .26 - i * s * .44)}" r="${f1(s * .3)}" fill="${cols[k % cols.length]}" fill-opacity=".6" stroke="var(--ink)" stroke-width="1.3"/>`);
    return g;
  },
  /* striped bunting along the top of a booth from x0 to x1 */
  bunting(x0, x1, y, o = {}) {
    let g = `<path d="M${f1(x0)} ${f1(y)}Q${f1((x0 + x1) / 2)} ${f1(y + 14)} ${f1(x1)} ${f1(y)}" fill="none" stroke="var(--ink)" stroke-width="1"/>`;
    const n = Math.max(3, Math.round((x1 - x0) / (o.gap || 26)));
    for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = lerp(x0, x1, t), yy = y + 14 * 4 * t * (1 - t) * .5; g += `<path d="M${f1(x - 7)} ${f1(yy)}L${f1(x + 7)} ${f1(yy)}L${f1(x)} ${f1(yy + 13)}Z" fill="${i % 2 ? 'var(--amt)' : 'var(--fam)'}" fill-opacity=".55"/>`; }
    return g;
  },
  /* a prize rosette with a short label */
  ribbon(x, y, r, label, o = {}) {
    const c = o.col || 'var(--yel)';
    let g = `<path d="M${f1(x - r * .4)} ${f1(y)}L${f1(x - r * .7)} ${f1(y + r * 1.8)}L${f1(x - r * .2)} ${f1(y + r * 1.5)}M${f1(x + r * .4)} ${f1(y)}L${f1(x + r * .7)} ${f1(y + r * 1.8)}L${f1(x + r * .2)} ${f1(y + r * 1.5)}" fill="${c}" fill-opacity=".4" stroke="${c}" stroke-width="1.3"/>`;
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2" stroke-dasharray="3 2"/>`;
    return g + (label ? txt(x, y + 4, label, {anchor: 'middle', size: o.size || 12, fill: 'var(--ink)'}) : '');
  }
};
