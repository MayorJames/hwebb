/* ---------- 3201 How to learn a language: scenes ---------- */
const S = {};

/* The setup. Every number on this page comes from the constants below: the scenes, readouts, cards and answers all read them.
   The clerk's bubble is made up for the lesson: 20 words, and the traveler can follow 9 of them.
   *casa* means house is given as plain Spanish vocabulary, a teaching example and not a sourced claim (logged in work/3201/build.md).
   The other numbers are sourced values: 95 percent and 3,000 word families (English, one study), the decree of 196 BC, 1822. */
const WORDS = 20, PLAIN_AT = [0, 3, 5, 8, 10, 13, 15, 17, 19];                  /* which of the 20 tiles the traveler can follow */
const STATES = Array.from({length: WORDS}, (_, i) => PLAIN_AT.includes(i));      /* true = plain (follow it), false = hatched (goes past) */
const KNOWN = PH.plainCount(STATES), PAST = WORDS - KNOWN;                       /* 9 and 11, counted from the same array that is drawn */
const pct = (k, t) => k * 100 / t;                                                /* share of words known, in percent */
const SHARE = pct(KNOWN, WORDS);
const LINE = 95, GRID = 100, FAMS = 3000;                                         /* the 95 line; a grid of 100 words of talk; 3,000 word families */
const G_STATES = Array.from({length: GRID}, (_, i) => i < LINE);                  /* 95 filled, then 5 hatched */
const G_KNOWN = PH.plainCount(G_STATES), G_PAST = GRID - G_KNOWN;
const need = t => Math.ceil(LINE * t / 100);                                      /* known words needed in a text of t words to reach the line */
const AIM = need(WORDS);
const DECREE = 196, CHAMP = 1822, SCRIPTS = ['hieroglyphs', 'Demotic', 'Greek'];
const PR1 = {t: 40, k: 36}, PR2 = {t: 60, k: 51}, PR3 = {t: 30, k: 24};          /* the three practice texts */
const com = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const fade = (p, a, d = .2) => ease((p - a) / d);

/* the height of a speech bubble that holds the 20 tiles in 2 rows across width w (the bubble's margin is 10% of its short side) */
function bubbleH(w) { let h = 60; for (let i = 0; i < 8; i++) { const m = Math.min(w, h) * .1; h = PH.tilesH(w - 2 * m, WORDS, {rows: 2}) + 2 * m; } return h; }
/* the ticket-window scene: where everything sits (bubble on top, traveler left, window right) */
function lay(W, H) {
  const n = W < 520, bw = W * .9, bx = W * .05, by = H * .04, bh = bubbleH(bw);
  const wy = by + bh + (n ? 24 : 40), ww = W * (n ? .5 : .46), wx = W * (n ? .42 : .44);
  const wh = Math.max(60, Math.min(H - wy - (n ? 30 : 36), ww * 1.25));
  const ct = PH.counterY(wy, wh), cs = (ct - wy - wh * .08) * .9, pw = ww * .38;
  return {W, H, n, bx, by, bw, bh, box: PH.bubbleBox(bx, by, bw, bh), wx, wy, ww, wh, ct, cs, cx: wx + ww * .68, tail: ct - cs * .96 - 3,
    px: wx + ww * .06, py: ct - pw * .62 * .9, pw, fl: wy + wh, ts: wh * .78, tx: W * .2};
}
function town(L, o) {
  const tx = lerp(-L.W * .1, L.tx, o.walk);
  return PH.HATCH + PH.clerk(L.cx, L.ct, L.cs, {talk: o.talk, k: o.win}) + PH.window(L.wx, L.wy, L.ww, L.wh, {k: o.win}) +
    PH.phrasebook(L.px, L.py, L.pw, {ribbon: o.ribbon, k: o.win}) + PH.traveler(tx, L.fl, L.ts, {ph: o.walk < 1 ? o.walk * 4 : 0, k: o.win}) +
    PH.bubble(L.bx, L.by, L.bw, L.bh, L.cx, L.tail, {k: o.bub}) + PH.tiles(L.box.x, L.box.y, L.box.w, STATES, {rows: 2, k: o.tk, lit: o.lit});
}
const topFor = (H, h, min = .06) => Math.max(H * min, (H - h) / 2);                 /* top of a block of height h, centred on the sheet */
const filledAt = lit => Math.floor(lit * KNOWN + 1e-9);                          /* tiles washed green when a fraction lit of the plain ones is lit */
/* a house drawn as a plain outline: (x, y) is the middle of its base, w wide */
function house(x, y, w, op) {
  const h = w * .8, rh = w * .42;
  return `<g opacity="${op.toFixed(2)}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"><path d="M${f1(x - w / 2)} ${f1(y)}L${f1(x - w / 2)} ${f1(y - h)}L${f1(x)} ${f1(y - h - rh)}L${f1(x + w / 2)} ${f1(y - h)}L${f1(x + w / 2)} ${f1(y)}Z"/>` +
    `<path d="M${f1(x - w * .12)} ${f1(y)}L${f1(x - w * .12)} ${f1(y - h * .5)}L${f1(x + w * .12)} ${f1(y - h * .5)}L${f1(x + w * .12)} ${f1(y)}"/></g>`;
}

S.window = (W, H, step, p, G) => {
  const n = W < 520, sz = n ? 12 : 15; let s = '', read = '', label = '';
  if (step === 'hook') {
    const L = lay(W, H), lit = clamp((p - .56) / .24), filled = filledAt(lit);
    s += town(L, {win: fade(p, 0, .2), walk: ease(p / .32), talk: p > .3 && p < .8 ? .5 + .5 * Math.sin(p * 38) : 0, bub: fade(p, .3, .12), tk: fade(p, .42, .14), lit, ribbon: lerp(.2, .95, p)});
    s += txt(L.px + L.pw / 2, L.ct + L.wh * .2, 'phrasebook', {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)', op: fade(p, .2, .2)});
    s += txt(L.tx, L.fl + (n ? 16 : 22), `you follow ${KNOWN} of ${WORDS}`, {anchor: 'middle', size: sz, fill: 'var(--amt)', op: fade(lit, .95, .05)});
    read = cell('Words said', WORDS) + cell('Plain tile', 'you follow') + cell('Hatched tile', 'goes past') + cell('You follow', `${filled} of ${WORDS}`, true);
    label = `A ticket window. A clerk talks through the glass, and a speech bubble carries ${WORDS} word tiles. ${KNOWN} are plain, words the traveler can follow, and ${PAST} are hatched, words that go past. A phrasebook lies open on the counter.`;
  } else if (step === 'word') {
    const sw = W * (n ? .58 : .5), sx = W * .07, sh = sw * .4, hw = W * (n ? .22 : .16), gap = n ? 38 : 50, sy = topFor(H, sw * .14 + sh + gap + hw * 1.22 + 10, .05) + sw * .14, k = fade(p, 0, .25);
    s += PH.HATCH + PH.sign(sx, sy, sw, {k});
    if (k > .5) {
      /* the sign's neutral bars are covered, so the page can write its own word on row one and the English match in the slot */
      s += `<rect x="${f1(sx + sw * .05)}" y="${f1(sy + sh * .1)}" width="${f1(sw * .9)}" height="${f1(sh * .36)}" fill="var(--sheet)"/>`;
      s += txt(sx + sw / 2, sy + sh * .39, 'casa', {anchor: 'middle', size: sh * .3, op: fade(p, .2, .15)});
      s += txt(sx + sw / 2, sy + sh * .8, 'house', {anchor: 'middle', size: sh * .2, op: fade(p, .4, .15)});
      s += txt(sx + sw + 10, sy + sh * .36, 'Spanish', {size: n ? 12 : 14, fill: 'var(--ink)', op: fade(p, .2, .15)}) + txt(sx + sw + 10, sy + sh * .8, 'English', {size: n ? 12 : 14, fill: 'var(--ink)', op: fade(p, .4, .15)});
    }
    const hx = W * .5, hb = sy + sh + gap + hw * 1.22, ka = fade(p, .58, .2);
    s += house(hx, hb, hw, ka);
    const lx0 = sx + sw / 2, ly0 = sy + sh + 6, ly1 = hb - hw * 1.22 - 4, my = sy + sh + (n ? 24 : 30), mx = lerp(lx0, hx, (my - ly0) / (ly1 - ly0));   /* the leader's x at the height of the word, so the word sits to its right */
    s += seg(lx0, ly0, hx, ly1, 'var(--amt)', 2, '5 4', ka) + txt(mx + 12, my, 'means', {size: sz, fill: 'var(--amt)', op: ka});
    s += txt(hx + hw / 2 + 10, hb - hw * .5, 'a deal,', {size: sz, fill: 'var(--amt)', op: fade(p, .7, .15)}) + txt(hx + hw / 2 + 10, hb - hw * .5 + (n ? 16 : 20), 'not a picture', {size: sz, fill: 'var(--amt)', op: fade(p, .7, .15)});
    read = cell('Spanish', 'casa') + cell('English', 'house') + cell('Looks like one?', 'no') + cell('Meaning from', 'a deal', true);
    label = 'A station sign shows the Spanish word casa above its English match, house. A plain outline of a house stands below. The letters do not look like a house: what casa means is a deal people agreed.';
  } else if (step === 'guess') {
    const L = lay(W, H), g = G['3201-year'], lit = g ? clamp(p / .7) : 0;
    s += town(L, {win: 1, walk: 1, talk: 0, bub: 1, tk: 1, lit, ribbon: .5});
    const note = g === 'hear' ? 'Hearing it is not following it.' : g === 'classes' ? 'The plain words still teach you.' : g === 'follow' ? 'The plain words are the ones you follow.' : 'a year of this, and no classes';
    s += txt(W / 2, L.fl + (n ? 18 : 24), note, {anchor: 'middle', size: sz, fill: g && g !== 'follow' ? 'var(--no)' : g ? 'var(--ok)' : 'var(--quiet)'});
    read = cell('Hearing it', 'all day') + cell('Classes', 'none') + cell('You follow', g ? 'the plain ones' : '?', true) + cell('The rest', g ? 'goes past' : '?');
    label = `The same ticket window and bubble of ${WORDS} word tiles, heard all day for a year with no classes. ${g ? 'The plain words are the ones you follow and the hatched ones go past.' : 'Which words will you follow after a year is the question.'}`;
  } else if (step === 'breaks') {
    const tx = W * .1, tw = W * .8, ty = H * (n ? .15 : .13), th = PH.tilesH(tw, WORDS, {rows: 2}), bw = (W * .84 - 2 * (n ? 8 : 14)) / 3, bh = H * (n ? .22 : .24), by = ty + th + (n ? 58 : 80);
    s += PH.HATCH + txt(W / 2, H * .08, 'what this picture shows: words you know', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--quiet)'});
    s += PH.tiles(tx, ty, tw, STATES, {rows: 2, k: fade(p, 0, .25), lit: clamp((p - .2) / .2)});
    s += txt(W / 2, by - (n ? 22 : 30), 'what it leaves out', {anchor: 'middle', size: n ? 12 : 15, fill: 'var(--amt)', op: fade(p, .35, .15)});
    [['sounds', 'age matters'], ['grammar', 'a balance'], ['talk', 'disputed']].forEach(([a, b], i) => {
      const x = W * .08 + i * (bw + (n ? 8 : 14)), kk = fade(p, .4 + i * .12, .15);
      s += `<rect x="${f1(x)}" y="${f1(by)}" width="${f1(bw)}" height="${f1(bh)}" rx="4" fill="url(#phhatch)" stroke="var(--amt)" stroke-width="1.4" opacity="${kk.toFixed(2)}"/>` +
        txt(x + bw / 2, by + bh + (n ? 18 : 24), a, {anchor: 'middle', size: n ? 13 : 17, op: kk}) + txt(x + bw / 2, by + bh + (n ? 34 : 44), b, {anchor: 'middle', size: n ? 11 : 14, fill: 'var(--quiet)', op: kk});
    });
    read = cell('It shows', 'words known') + cell('Misses', 'sounds') + cell('Misses', 'grammar') + cell('Disputed', 'talk', true);
    label = `The row of ${WORDS} word tiles is all this picture shows. Three hatched boxes mark what it leaves out: sounds, where age matters; grammar, where a balance is needed; and talk, where speaking is disputed.`;
  } else if (step === 'names') {
    const rows = [['the words you can follow', 'comprehensible input', 'tile'], ['the share of words you know', 'vocabulary coverage', 'row'], ['a word and its close forms', 'word family', 'forms'], ['the words you say', 'output', 'bubble']];
    const rh = Math.min(n ? 86 : 112, H * .86 / 4), y0 = (H - 4 * rh) / 2, ix = n ? 16 : W * .08, tx = ix + (n ? 58 : 82);
    s += PH.HATCH;
    rows.forEach(([plain, real, icon], i) => {
      const cy = y0 + i * rh + rh / 2, a = fade(p, i * .16, .2), b = fade(p, i * .16 + .14, .2), o = {op: a};
      if (icon === 'tile') s += PH.tiles(ix + 4, cy - 12, 30, [true], o);
      else if (icon === 'row') s += PH.tiles(ix, cy - 14, 44, STATES.slice(0, 6), {rows: 2, op: a});
      else if (icon === 'forms') s += seg(ix + 2, cy - 9, ix + 34, cy - 9, 'var(--ink)', 3, '', a) + seg(ix + 2, cy, ix + 42, cy, 'var(--ink)', 3, '', a) + seg(ix + 2, cy + 9, ix + 26, cy + 9, 'var(--ink)', 3, '', a);
      else s += PH.bubble(ix, cy - 16, 42, 26, ix + 12, cy + 16, {op: a}) + seg(ix + 9, cy - 7, ix + 32, cy - 7, 'var(--ink)', 2.4, '', a);
      s += txt(tx, cy - 3, plain, {size: n ? 12 : 16, fill: 'var(--quiet)', op: a}) + txt(tx, cy + (n ? 17 : 22), real, {size: n ? 16 : 21, fill: 'var(--amt)', op: b});
    });
    read = cell('Words you follow', 'input') + cell('Share you know', 'coverage') + cell('A word + forms', 'family') + cell('Words you say', 'output', true);
    label = 'Four plain ideas and their real names: the words you can follow are comprehensible input; the share of words you know is vocabulary coverage; a word and its close forms is a word family; the words you say are output.';
  }
  return {svg: s, read, label};
};

S.tiles = (W, H, step, p) => {
  const n = W < 520, sz = n ? 13 : 16; let s = PH.HATCH, read = '', label = '';
  const tx = W * .06, tw = W * .88, th = PH.tilesH(tw, WORDS, {rows: 2}), lg = n ? 12 : 15;
  const blk = {count: th + (n ? 96 : 130), watch: th + (n ? 134 : 170), try: th + (n ? 86 : 116), number: 0}[step] || 0, ty = topFor(H, blk, .1) + 24;
  if (step === 'count') {
    const lit = clamp((p - .3) / .25);
    s += PH.tiles(tx, ty, tw, STATES, {rows: 2, k: fade(p, 0, .25), lit, label: `the clerk's ${WORDS} words`});
    s += txt(W / 2, ty + th + (n ? 38 : 56), `${KNOWN} known ÷ ${WORDS} words`, {anchor: 'middle', size: n ? 19 : 25, op: fade(p, .55, .15)});
    s += txt(W / 2, ty + th + (n ? 76 : 106), `= ${fmt(KNOWN / WORDS, 2)} = ${fmt(SHARE, 0)}%`, {anchor: 'middle', size: n ? 26 : 34, fill: 'var(--amt)', op: fade(p, .7, .15)});
    read = cell('Words', WORDS) + cell('Known', KNOWN) + cell('Known ÷ words', fmt(KNOWN / WORDS, 2)) + cell('Share', `${fmt(SHARE, 0)}%`, true);
    label = `The ${WORDS} word tiles again. ${KNOWN} are plain, so ${KNOWN} divided by ${WORDS} is ${fmt(KNOWN / WORDS, 2)}, which is ${fmt(SHARE, 0)} out of 100, or ${fmt(SHARE, 0)} percent.`;
  } else if (step === 'watch') {
    const lit = clamp((p - .1) / .55), filled = filledAt(lit), ly = ty + th + (n ? 30 : 44);
    s += txt(W / 2, ty - (n ? 14 : 20), `filled so far: ${filled} of ${WORDS}`, {anchor: 'middle', size: sz, fill: 'var(--ink)'});
    s += PH.tiles(tx, ty, tw, STATES, {rows: 2, lit});
    s += PH.tiles(tx, ly, 26, [true]) + txt(tx + 38, ly + (n ? 15 : 17), 'filled: you can follow it', {size: lg, fill: 'var(--ink)'});
    s += PH.tiles(tx, ly + (n ? 34 : 40), 26, [false]) + txt(tx + 38, ly + (n ? 49 : 57), 'hatched: it goes past you', {size: lg, fill: 'var(--amt)'});
    s += txt(W / 2, ly + (n ? 82 : 100), 'Krashen: the filled words are the ones you learn from', {anchor: 'middle', size: n ? 11 : 15, fill: 'var(--ink)', op: fade(p, .7, .15)});
    read = cell('Words', WORDS) + cell('Filled', `${filled} of ${WORDS}`, true) + cell('Hatched', PAST) + cell('They stay', 'hatched');
    label = `The ${WORDS} word tiles fill in one by one. Words you can follow fill in; ${PAST} stay hatched and go past you. ${filled} of ${WORDS} are filled so far.`;
  } else if (step === 'number') {
    const gw = n ? Math.min(W * .56, H * .56) : Math.min(W * .46, H * .66), gx = W * .06, gh = PH.gridH(gw, GRID), gy = topFor(H, gh + (n ? 22 : 34) + (n ? 48 : 72) + 10, .06), cellW = gw / 10, k = fade(p, 0, .5), rx = gx + gw + (n ? 14 : 28);
    s += PH.grid(gx, gy, gw, G_STATES, {k, line: LINE});
    const sq = (y, on) => PH.grid(rx, y, 20, [on], {cols: 1});
    s += `<g opacity="${fade(p, .55, .15).toFixed(2)}">` + sq(gy + gh * .18, true) + txt(rx + 30, gy + gh * .18 + 15, `${G_KNOWN} filled`, {size: n ? 13 : 17}) + sq(gy + gh * .36, false) + txt(rx + 30, gy + gh * .36 + 15, `${G_PAST} hatched`, {size: n ? 13 : 17, fill: 'var(--amt)'}) + '</g>';
    s += txt(rx, gy + Math.floor(LINE / 10) * cellW + cellW * .6, `the line: ${LINE}`, {size: n ? 13 : 17, fill: 'var(--amt)', op: fade(p, .6, .15)});
    const by = gy + gh + (n ? 22 : 34), lh = n ? 16 : 24, o2 = fade(p, .72, .15);
    s += txt(W / 2, by, 'For English, one study:', {anchor: 'middle', size: n ? 12 : 16, fill: 'var(--quiet)', op: o2}) + txt(W / 2, by + lh, `${com(FAMS)} common words, with close forms,`, {anchor: 'middle', size: n ? 12 : 16, op: o2}) + txt(W / 2, by + 2 * lh, `cover ${LINE} in ${GRID} words of talk`, {anchor: 'middle', size: n ? 12 : 16, op: o2});
    read = cell('Filled', `${G_KNOWN} of ${GRID}`) + cell('Hatched', G_PAST) + cell('The line', `${LINE}%`, true) + cell('Common words', com(FAMS));
    label = `A grid of ${GRID} squares stands for ${GRID} words of talk. ${G_KNOWN} are filled and ${G_PAST} are hatched, and a line marks the ${LINE}. For English, one study counts the ${com(FAMS)} most common words, with their close forms, as covering ${LINE} percent of spoken talk.`;
  } else if (step === 'try') {
    const aimOn = p > .55, st = Array.from({length: WORDS}, (_, i) => aimOn && i < AIM), lit = clamp((p - .55) / .25);
    s += PH.tiles(tx, ty, tw, st, {rows: 2, k: fade(p, 0, .25), lit, label: `your text: ${WORDS} words`});
    const y1 = ty + th + (n ? 40 : 58);
    s += txt(W / 2, y1, `known ÷ ${WORDS} × 100 = your percent`, {anchor: 'middle', size: n ? 14 : 20, fill: 'var(--quiet)', op: 1 - fade(p, .5, .1)});
    s += txt(W / 2, y1, `${LINE}% of ${WORDS} words = ${AIM} words known`, {anchor: 'middle', size: n ? 15 : 21, fill: 'var(--amt)', op: fade(p, .6, .15)}) + txt(W / 2, y1 + (n ? 28 : 38), `${AIM} − your count = words to learn`, {anchor: 'middle', size: n ? 13 : 18, op: fade(p, .6, .15)});
    read = cell('Words', WORDS) + cell('You know', '?') + cell('Aim', `${AIM} known`, true) + cell('Still needed', `${AIM} − yours`);
    label = `A row of ${WORDS} tiles for a text of your own. Counting ${LINE} percent of ${WORDS} words gives ${AIM} words known to reach the line. Take your own count away from ${AIM} to see how many more words you need.`;
  }
  return {svg: s, read, label};
};

S.stone = (W, H, step, p) => {
  const n = W < 520, sz = n ? 12 : 15; let s = PH.HATCH, read = '', label = '';
  const sx = W * (n ? .08 : .1), sw = W * (n ? .34 : .3), sy = H * .08, sh = H * .66, r = sw * .22, k = fade(p, 0, .25);
  const b0 = sy + r + 4, bh = (sh - r - 14) / 3, lx = sx + sw + 12;
  s += `<path d="M${f1(sx)} ${f1(sy + sh)}L${f1(sx)} ${f1(sy + r)}A${f1(sw / 2)} ${f1(r)} 0 0 1 ${f1(sx + sw)} ${f1(sy + r)}L${f1(sx + sw)} ${f1(sy + sh)}Z" fill="var(--wood)" fill-opacity=".16" stroke="var(--ink)" stroke-width="2" opacity="${k.toFixed(2)}"/>`;
  SCRIPTS.forEach((nm, i) => {
    const y = b0 + i * (bh + 4), a = fade(p, .15 + i * .12, .15), plain = i === SCRIPTS.length - 1;
    s += plain ? `<rect x="${f1(sx + 8)}" y="${f1(y)}" width="${f1(sw - 16)}" height="${f1(bh)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.4" opacity="${a.toFixed(2)}"/>` +
      [.25, .5, .75].map((f, j) => seg(sx + 14, y + bh * f, sx + 14 + (sw - 28) * PH.lens[j], y + bh * f, 'var(--ink)', 2.4, '', a)).join('')
      : `<rect x="${f1(sx + 8)}" y="${f1(y)}" width="${f1(sw - 16)}" height="${f1(bh)}" fill="url(#phhatch)" stroke="var(--amt)" stroke-width="1.4" opacity="${a.toFixed(2)}"/>`;
    s += txt(lx, y + bh / 2 - (n ? 2 : 0), nm, {size: sz + 1, fill: plain ? 'var(--ink)' : 'var(--amt)', op: a}) + txt(lx, y + bh / 2 + (n ? 12 : 17), plain ? 'could be read' : 'unread before ' + CHAMP, {size: n ? 10 : 13, fill: 'var(--quiet)', op: a});
  });
  const nw = W * (n ? .24 : .2), nh = H * .3, nx = W - nw - (n ? 10 : W * .06), ny = H * .5, ka = fade(p, .55, .2);
  s += `<g opacity="${ka.toFixed(2)}"><rect x="${f1(nx)}" y="${f1(ny)}" width="${f1(nw)}" height="${f1(nh)}" fill="var(--sheet)" stroke="var(--ink)" stroke-width="1.6"/>` + seg(nx + nw / 2, ny, nx + nw / 2, ny + nh, 'var(--quiet)', 1) +
    seg(nx + 6, ny + 12, nx + nw - 6, ny + 12, 'var(--ink)', 4) + seg(nx + 6, ny + 26, nx + nw * .6, ny + 26, 'var(--ink)', 2.6) + [0, 1, 2, 3].map(i => seg(nx + 6, ny + 40 + i * 10, nx + nw - 6 - (i % 2) * 14, ny + 40 + i * 10, 'var(--quiet)', 1.4)).join('') + '</g>';
  s += txt(nx + nw / 2, ny + nh + (n ? 14 : 18), 'a newspaper hoped:', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)', op: ka}) + txt(nx + nw / 2, ny + nh + (n ? 27 : 34), 'the key?', {anchor: 'middle', size: n ? 10 : 12, fill: 'var(--quiet)', op: ka});
  s += txt(sx, H * .87, `${DECREE} BC: the decree is issued`, {size: sz, op: fade(p, .3, .15)}) + txt(sx, H * .87 + (n ? 18 : 24), `${CHAMP}: Champollion announces his reading`, {size: sz, fill: 'var(--amt)', op: fade(p, .6, .15)});
  read = cell('Decree', `${DECREE} BC`) + cell('Versions', SCRIPTS.length) + cell('Announced', CHAMP, true) + cell('Where', 'Paris');
  label = `The Rosetta Stone, a tall stone with ${SCRIPTS.length} bands of writing: ${SCRIPTS[0]} and ${SCRIPTS[1]} are hatched, unread before ${CHAMP}, and ${SCRIPTS[2]} is plain, a script people could read. The decree was issued in ${DECREE} BC. A newspaper hoped the stone might be the key, and Champollion announced his reading in Paris in ${CHAMP}.`;
  return {svg: s, read, label};
};
/* each sheet is its own <svg> in one document, so a shared pattern id would resolve to the first sheet's copy (hidden while another sheet shows):
   give every sheet its own hatch id */
Object.keys(S).forEach(k => { const f = S[k]; S[k] = (...a) => { const r = f(...a); r.svg = r.svg.split('phhatch').join('phhatch-' + k); return r; }; });
window.SCENES = S;

/* ---------- content ---------- */
const shortBy = LINE - pct(PR1.k, PR1.t), q2 = need(PR2.t), q3 = need(PR3.t);
const PAGE = {
  code: '3201', title: 'How to learn a language', real: 'Language learning methods',
  intro: 'Hear a language all day and you may still not learn it. Krashen argues that what counts is how much of what you hear you can follow. This page counts that, and gives a number to aim for.',
  remember: ['001', 'The Spanish word <i>casa</i> means house to a Spanish reader. What makes that work?', [['The letters look like a house.', 0], ['Both sides agreed what it means.', 1], ['It is the oldest Spanish word.', 0]], 'A word is a mark that people agreed on. Each language has its own agreements, and learning one means learning its deals.'],
  cards: [
    ['window', 'hook', 1.6, 'The scene', 'Words through the glass', `<p>You stand at a ticket window in a town where you do not speak the language. The clerk talks through the glass, and ${WORDS} words come out as one bubble.</p><p>You can follow ${KNOWN} of them. The rest go past. Scroll to see which ones get through.</p>`],
    ['window', 'word', 1.2, 'Builds on 001', 'A word is a deal', `<p>On a station sign, <i>casa</i> means house to a Spanish reader. The letters do not look like a house. People agreed it.</p><p>Every language is made of deals like this one. Learning a language means learning its deals.</p>`],
    ['tiles', 'count', 1.3, 'Count what you follow', 'Count the words you know', `<p>Take the ${WORDS} words in the bubble. You know ${KNOWN} of them. Divide ${KNOWN} by ${WORDS} and you get ${fmt(KNOWN / WORDS, 2)}. That is ${fmt(SHARE, 0)} out of 100, or ${fmt(SHARE, 0)} percent.</p><p>That share is how much of this bubble you can follow.</p>`],
    ['window', 'guess', 1, 'Your guess first', 'A year of hearing it', '<p>A year in a town where everyone speaks the language. You hear it all day and take no classes. What is most likely true after that?</p>',
      {id: 'year', correct: 'follow', opts: [['hear', 'You understand it. You heard it all day.'], ['follow', 'You understand the parts you could follow.'], ['classes', 'You understand nothing. No classes.']],
        ok: 'Right. Krashen argues that input helps when you can follow it: just any input is not sufficient.',
        no: 'Not quite. Some people may think hearing it all day is enough. That is no guarantee. Grammar study helps too, but a balance is needed.'}],
    ['tiles', 'watch', 1.4, 'What gets through', 'Hearing is not following', '<p>Words you cannot follow stay hatched. Words you can follow fill in.</p><p>Krashen argues that the filled words are the ones you can learn from, and the hatched ones go past. Critics say this gives input too much weight.</p>'],
    ['tiles', 'number', 1.3, 'A number to aim for', `About ${LINE} in ${GRID}`, `<p>For English, one study counts the ${com(FAMS)} most common words, each with its close forms, as covering ${LINE} percent of spoken talk.</p><p>Picture ${GRID} words of talk: ${G_KNOWN} filled, ${G_PAST} hatched. It is a number to aim for, not a promise.</p>`],
    ['stone', 'history', 1.2, 'A little history', 'One decree, three scripts', `<p>One decree, issued in ${DECREE} BC, is written three times on the Rosetta Stone: in hieroglyphs, Demotic and Greek.</p><p>A French-run newspaper hoped the stone might be the key to hieroglyphs. Champollion announced his reading of the Egyptian scripts in Paris in ${CHAMP}.</p>`],
    ['tiles', 'try', 1.3, 'Try it', 'Count your own', `<p>Pick a short text in a language you are learning. Take exactly ${WORDS} words of it, and count the ones you know.</p><p>Divide by ${WORDS} and write the percent. Then work out how many more known words you would need to reach ${LINE} percent.</p>`, null, 'try'],
    ['window', 'breaks', 1.3, 'Where the picture stops', 'Sounds, grammar and talk', '<p>This picture counts words only. It misses sounds, grammar and talk. Starting young is said to help most with sounds.</p><p>Whether speaking helps you find your gaps is disputed. Krashen argues more input is the more reasonable plan; Swain says speaking may help.</p>'],
    ['window', 'names', 1.1, 'Now the real names', 'Words you follow and count', '<p>The words you can follow are <b>comprehensible input</b> (Krashen\'s term). The share of words you know is <b>vocabulary coverage</b>.</p><p>A word and its close forms is a <b>word family</b>. The words you say are <b>output</b> (Swain: <b>comprehensible output</b>).</p>']
  ],
  sheets: [['window', '3201A'], ['tiles', '3201B'], ['stone', '3201C']],
  prac: [
    [`A text has ${PR1.t} words. You know ${PR1.k} of them. What share of the words do you know, and is it at the ${LINE} percent line?`, [`Divide: ${PR1.k} ÷ ${PR1.t} = ${(PR1.k / PR1.t).toFixed(2)}.`, `Turn it into a percent: ${(PR1.k / PR1.t).toFixed(2)} × 100 = <b>${fmt(pct(PR1.k, PR1.t), 0)}%</b>.`, `${fmt(pct(PR1.k, PR1.t), 0)} is below ${LINE}, so <b>no</b>. You are ${fmt(shortBy, 0)} points short.`]],
    [`A text has ${PR2.t} words. You know ${PR2.k} of them. How many more known words would put you at the ${LINE} percent line?`, `<b>${q2 - PR2.k}.</b> You know ${PR2.k} ÷ ${PR2.t} = ${(PR2.k / PR2.t).toFixed(2)}, so ${fmt(pct(PR2.k, PR2.t), 0)}%. The line is ${LINE}% of ${PR2.t} = ${q2} known words. ${q2} − ${PR2.k} = ${q2 - PR2.k} more.`],
    [`A text has ${PR3.t} words. You know ${PR3.k} of them. What is your percent, and how many more known words do you need to reach ${LINE} percent?`, `<b>${fmt(pct(PR3.k, PR3.t), 0)}%, and ${q3 - PR3.k} more words.</b> ${PR3.k} ÷ ${PR3.t} = ${(PR3.k / PR3.t).toFixed(2)}, so ${fmt(pct(PR3.k, PR3.t), 0)}%. ${LINE}% of ${PR3.t} = ${fmt(LINE * PR3.t / 100, 1)}, so you need ${q3} known words (${q3 - 1} gives only ${fmt(pct(q3 - 1, PR3.t), 1)}%, which is short). ${q3} − ${PR3.k} = ${q3 - PR3.k}.`]
  ],
  names: [['The words you can follow', 'Comprehensible input (Krashen\'s term).'], ['The share of words you know', 'Vocabulary coverage.'], ['A word and its close forms', 'Word family.'], ['The words you say', 'Output (comprehensible output is Swain\'s term).']],
  sources: [
    ['List of common misconceptions about language learning (Wikipedia): immersion, grammar, pronunciation', 'https://en.wikipedia.org/wiki/List_of_common_misconceptions_about_language_learning'],
    ['Input hypothesis (Wikipedia): Krashen\'s comprehensible input', 'https://en.wikipedia.org/wiki/Input_hypothesis'],
    ['Comprehensible output (Wikipedia): Swain, and Krashen\'s reply', 'https://en.wikipedia.org/wiki/Comprehensible_output'],
    ['Vocabulary size (Wikipedia): 3,000 word families and 95 percent of spoken talk. It cites Adolphs and Schmitt 2003; that paper was not read', 'https://en.wikipedia.org/wiki/Vocabulary_size'],
    ['Rosetta Stone (Wikipedia): the decree, the newspaper, Champollion', 'https://en.wikipedia.org/wiki/Rosetta_Stone']
  ],
  outro: 'Next door: 2910 How children learn language is the nearby page. 3202 Spanish and the Romance languages builds on this page, and looks at the languages that grew from Latin.'
};
buildPage(PAGE);
