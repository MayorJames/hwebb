const TF = b => b ? 'T' : 'F';
function table(x, y, heads, rows, o = {}) {
  const cw = o.cw || 54, rh = o.rh || 24, shown = o.shown ?? rows.length;
  let s = '';
  heads.forEach((h, j) => s += txt(x + j * cw + cw / 2, y, h, {anchor: 'middle', size: o.hs || 13, fill: j === heads.length - 1 || (o.hiCols || []).includes(j) ? 'var(--amt)' : 'var(--quiet)'}));
  s += seg(x, y + 8, x + heads.length * cw, y + 8, 'var(--line)', 1.2);
  rows.forEach((r, i) => {
    if (i >= shown) return;
    const yy = y + 8 + (i + 1) * rh;
    if (o.hi === i || (o.his || []).includes(i)) s += `<rect x="${f1(x - 4)}" y="${f1(yy - rh + 4)}" width="${f1(heads.length * cw + 8)}" height="${f1(rh - 2)}" rx="4" fill="var(--amt)" fill-opacity=".18" stroke="var(--amt)" stroke-width="1.2"/>`;
    r.forEach((v, j) => s += txt(x + j * cw + cw / 2, yy - 6, v, {anchor: 'middle', size: o.vs || 15, fill: v === 'T' || v === 'open' || v === 'on' ? 'var(--ok)' : v === 'F' || v === 'shut' || v === 'off' ? 'var(--quiet)' : 'var(--ink)'}));
  });
  return s;
}
function lamp(x, y, on, lbl, n) { return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${n ? 9 : 11}" fill="${on ? 'var(--ok)' : 'var(--sheet)'}" fill-opacity="${on ? .9 : 1}" stroke="var(--ink)" stroke-width="1.5"/>` + txt(x, y + (n ? 26 : 30), lbl, {anchor: 'middle', size: n ? 11 : 13, fill: 'var(--quiet)'}); }
const S5 = {};
S5.gate = (W, H, step, p) => {
  const n = W < 520, wide = !n && W > 600, sceneW = wide ? W * 0.55 : W, base = H * (wide ? 0.62 : 0.5);
  const gx = sceneW * 0.5, gw = n ? 14 : 18, gh = H * 0.32;
  let A = true, B = true, C = true, read = '', label = '', s = '';
  let idx = 0;
  if (step === 'hook') { A = true; B = false; C = false; }
  if (step === 'statement') { B = p > 0.5; A = true; C = false; }
  if (step === 'and') { idx = Math.min(7, Math.floor(p * 8.0001)); A = !!(idx & 4); B = !!(idx & 2); C = !!(idx & 1); }
  const open = A && B && C;
  const leftW = base - gh * 0.55, rightW = B ? leftW : base - gh * 0.15;
  s += `<path d="M0 ${f1(leftW)} H${f1(gx - gw / 2)} V${f1(base + 20)} H0Z" fill="var(--rate)" fill-opacity=".14"/>` + seg(0, leftW, gx - gw / 2, leftW, 'var(--rate)', 1.5);
  s += `<path d="M${f1(gx + gw / 2)} ${f1(rightW)} H${f1(sceneW)} V${f1(base + 20)} H${f1(gx + gw / 2)}Z" fill="var(--rate)" fill-opacity=".14"/>` + seg(gx + gw / 2, rightW, sceneW, rightW, 'var(--rate)', 1.5);
  s += seg(0, base + 20, sceneW, base + 20, 'var(--ink)', 2);
  const lift = open ? gh * 0.75 * (step === 'and' ? ease((p * 8 - 7) * 1.2) : 1) : 0;
  s += seg(gx - gw / 2 - 6, base - gh, gx - gw / 2 - 6, base + 20, 'var(--ink)', 1.4) + seg(gx + gw / 2 + 6, base - gh, gx + gw / 2 + 6, base + 20, 'var(--ink)', 1.4);
  s += `<rect x="${f1(gx - gw / 2)}" y="${f1(base - gh * 0.75 - lift)}" width="${gw}" height="${f1(gh * 0.75 + 20)}" fill="var(--wood)" fill-opacity=".3" stroke="${open ? 'var(--ok)' : 'var(--ink)'}" stroke-width="2"/>`;
  s += HB.ship(gx - (n ? 120 : 170), leftW + 4, n ? 90 : 130, {mast: false, label: 'barge'});
  s += HB.dockhand(gx + gw + (n ? 34 : 50), base - gh - 2, n ? 40 : 52, 0, {point: C});
  if (C) s += HB.flag(gx + gw + (n ? 46 : 66), base - gh - (n ? 40 : 52), n ? 18 : 24, n ? 12 : 16, 'blue');
  s += seg(gx + gw / 2 + 6, base - gh, sceneW, base - gh, 'var(--ink)', 1.4);
  const ly = H * (wide ? 0.82 : 0.6), lx = k => sceneW * (0.2 + 0.3 * k);
  s += lamp(lx(0), ly, A, 'harbor side level', n) + lamp(lx(1), ly, B, 'river side level', n) + lamp(lx(2), ly, C, 'keeper says go', n);
  s += txt(sceneW / 2, H * 0.1, open ? 'all three true: the gate lifts' : 'gate stays shut', {anchor: 'middle', size: n ? 15 : 18, fill: open ? 'var(--ok)' : 'var(--quiet)'});
  if (step === 'statement') {
    s += txt(sceneW / 2, H * 0.1 + 28, `"The river side is level": ${B ? 'TRUE' : 'FALSE'}`, {anchor: 'middle', size: n ? 15 : 18, fill: B ? 'var(--ok)' : 'var(--amt)'});
    read = cell('Statement', 'river side is level') + cell('Right now', B ? 'true' : 'false', true) + cell('Can it be both?', 'no') + cell('Real name', 'truth value');
    label = `The statement "the river side is level" is ${B ? 'true' : 'false'} right now.`;
  } else if (step === 'and') {
    const rows = []; for (let i = 0; i < 8; i++) rows.push([TF(i & 4), TF(i & 2), TF(i & 1), (i === 7) ? 'open' : 'shut']);
    if (wide) s += table(W * 0.6, H * 0.12, ['harbor', 'river', 'keeper', 'gate'], rows, {shown: idx + 1, hi: idx, cw: (W * 0.38) / 4, rh: Math.min(30, H * 0.8 / 9)});
    else s += table(n ? 14 : 30, H * 0.8, ['harbor', 'river', 'keeper', 'gate'], [rows[idx]], {cw: (W - (n ? 28 : 60)) / 4, rh: 26, hi: 0});
    read = cell('Harbor side', A ? 'level' : 'not level') + cell('River side', B ? 'level' : 'not level') + cell('Keeper', C ? 'go' : 'wait') + cell('Gate', open ? 'opens' : 'shut', true);
    label = `Row ${idx + 1} of 8: the lock gate opens only when all three conditions are true.`;
  } else {
    read = cell('Harbor side', 'level') + cell('River side', 'not level') + cell('Keeper', 'wait') + cell('Gate', 'shut', true);
    label = 'A barge waits at a lock gate; the river side is lower and the keeper has not signaled, so the gate stays shut.';
  }
  return {svg: s, read, label};
};

S5.light = (W, H, step, p) => {
  const n = W < 520, wide = !n && W > 600, sceneW = wide ? W * 0.5 : W, sea = H * (wide ? 0.72 : 0.52);
  let fog = false, night = false, idx = 0, read = '', label = '', s = '';
  if (step === 'or' || step === 'twoor' || step === 'demorgan') { idx = step === 'or' ? Math.min(3, Math.floor(p * 4.0001)) : 3; if (step === 'demorgan') idx = Math.min(3, Math.floor(p * 4.0001)); fog = !!(idx & 2); night = !!(idx & 1); }
  if (step === 'not') { night = p > 0.5; }
  const on = fog || night;
  if (night) s += `<rect x="0" y="0" width="${f1(sceneW)}" height="${f1(sea)}" fill="var(--bg)" fill-opacity=".55"/>` + `<circle cx="${f1(sceneW * 0.18)}" cy="${f1(H * 0.12)}" r="12" fill="var(--yel)" fill-opacity=".8"/><circle cx="${f1(sceneW * 0.18 + 6)}" cy="${f1(H * 0.12 - 4)}" r="11" fill="var(--sheet)"/>`;
  else s += `<circle cx="${f1(sceneW * 0.18)}" cy="${f1(H * 0.12)}" r="12" fill="none" stroke="var(--yel)" stroke-width="2"/>`;
  s += HB.water(W, sea, H, p, 2);
  s += HB.light(sceneW * 0.62, sea, H * (wide ? 0.42 : 0.32), on, Math.PI + 0.35 + Math.sin(p * 6) * 0.1);
  if (fog) for (let k = 0; k < 4; k++) s += `<path d="M0 ${f1(sea - 30 - k * 22)} Q${f1(sceneW * 0.25)} ${f1(sea - 44 - k * 22)} ${f1(sceneW * 0.5)} ${f1(sea - 30 - k * 22)} T${f1(sceneW)} ${f1(sea - 30 - k * 22)}" fill="none" stroke="var(--quiet)" stroke-width="5" stroke-opacity=".35" stroke-linecap="round"/>`;
  const tx = wide ? W * 0.56 : (n ? 14 : 30), ty = wide ? H * 0.14 : sea + (n ? 34 : 40), cwAll = wide ? W * 0.42 : W - (n ? 28 : 60);
  if (step === 'statement' || step === 'not') {
    s += txt(sceneW / 2 + (wide ? 0 : 0), H * 0.08, step === 'not' ? `night: ${night ? 'T' : 'F'}   ·   not night: ${night ? 'F' : 'T'}` : '', {anchor: 'middle', size: n ? 15 : 18, fill: 'var(--amt)'});
    if (wide) s += table(tx, ty, ['night', 'not night'], [['F', 'T'], ['T', 'F']], {cw: cwAll / 2, rh: 30, hi: night ? 1 : 0});
    else s += table(tx, ty, ['night', 'not night'], [[TF(night), TF(!night)]], {cw: cwAll / 2, rh: 28, hi: 0});
    read = cell('Night', TF(night), true) + cell('Not night', TF(!night), true) + cell('NOT does', 'flips it') + cell('Sun', night ? 'down' : 'up');
    label = `It is ${night ? 'night' : 'day'}; "not night" is ${night ? 'false' : 'true'}.`;
  } else if (step === 'or') {
    const rows = [['F', 'F', 'off'], ['F', 'T', 'on'], ['T', 'F', 'on'], ['T', 'T', 'on']];
    if (wide) s += table(tx, ty, ['fog', 'night', 'light'], rows, {shown: idx + 1, hi: idx, cw: cwAll / 3, rh: 34});
    else s += table(tx, ty, ['fog', 'night', 'light'], [rows[idx]], {cw: cwAll / 3, rh: 28, hi: 0});
    read = cell('Fog', TF(fog)) + cell('Night', TF(night)) + cell('Light', on ? 'flashing' : 'off', true) + cell('Both true?', idx === 3 ? 'still on' : '…');
    label = `Fog ${fog ? 'yes' : 'no'}, night ${night ? 'yes' : 'no'}: the harbor light is ${on ? 'on' : 'off'}. OR is on when at least one is true.`;
  } else if (step === 'twoor') {
    const rows = [['F', 'F', 'F', 'F'], ['F', 'T', 'T', 'T'], ['T', 'F', 'T', 'T'], ['T', 'T', 'T', 'F']];
    const k = ease(p);
    s += table(tx, ty, ['fog', 'night', 'or', 'pick one'], rows, {cw: cwAll / 4, rh: wide ? 34 : 24, hi: k > 0.4 ? 3 : -1, hiCols: [2]});
    read = cell('Math OR', 'one or both', true) + cell('"Soup or salad"', 'pick one') + cell('Differ on', 'both true') + cell('Harbor light', 'math OR');
    label = 'A table comparing math OR with pick-one OR; they differ only when both are true.';
  } else if (step === 'demorgan') {
    const rows = [['F', 'F', 'off', 'T'], ['F', 'T', 'on', 'F'], ['T', 'F', 'on', 'F'], ['T', 'T', 'on', 'F']];
    if (wide) s += table(tx, ty, ['fog', 'night', 'light', 'neither'], rows, {shown: idx + 1, cw: cwAll / 4, rh: 34, his: idx >= 0 ? [0] : []});
    else s += table(tx, ty, ['fog', 'night', 'light', 'neither'], [rows[idx]], {cw: cwAll / 4, rh: 28, hi: idx === 0 ? 0 : -1});
    s += txt(wide ? tx : W / 2, wide ? ty + 34 * 5 + 30 : H - 12, 'light off = not fog AND not night', {anchor: wide ? 'start' : 'middle', size: n ? 13 : 15, fill: 'var(--amt)'});
    read = cell('Fog', TF(fog)) + cell('Night', TF(night)) + cell('Light off?', on ? 'no' : 'yes', !on) + cell('Only when', 'neither');
    label = 'The light is off in exactly one row: no fog and not night. Not (fog or night) equals not fog and not night.';
  }
  return {svg: s, read, label};
};

S5.inspect = (W, H, step, p, G) => {
  const n = W < 520, L = n ? 10 : 24, R = W - (n ? 10 : 24), slot = (R - L) / 4, sea = H * 0.66;
  let s = '', read = '', label = '';
  const rule = txt(W / 2, H * 0.1, 'If a ship carries fuel, it must fly a red flag.', {anchor: 'middle', size: n ? 13 : 17, fill: 'var(--ink)'});
  const shipAt = (k, o) => HB.ship(L + slot * k + slot * 0.08, sea, slot * 0.84, o);
  if (step === 'ifthen') {
    s += rule + HB.water(W, sea, H, p, 2);
    const cases = [['FUEL', 'red', true], ['GRAIN', 'blue', true], ['GRAIN', 'red', true], ['FUEL', 'blue', false]];
    const k = Math.min(4, Math.floor(p * 5));
    cases.forEach(([c, f, ok], i) => { if (i >= k) return; s += shipAt(i, {label: c, flag: f, hi: !ok}); s += txt(L + slot * (i + 0.5), sea + 34, ok ? 'fine' : 'BREAKS IT', {anchor: 'middle', size: n ? 12 : 15, fill: ok ? 'var(--ok)' : 'var(--red)'}); });
    read = cell('Fuel + red', 'fine') + cell('Grain + anything', 'fine') + cell('Fuel + blue', k >= 4 ? 'breaks it' : '…', k >= 4) + cell('Only one way', 'to break it');
    label = 'Four ships pass the inspector: only a fuel ship flying a blue flag breaks the rule.';
  } else if (step === 'cards' || (step === 'board' && p > 0.62) || step === 'cardsdone') {
    s += txt(W / 2, H * 0.1, 'If a card has a vowel on one side, it has an even number on the other.', {anchor: 'middle', size: n ? 12 : 16});
    const faces = ['E', 'K', '4', '7'], pick = step === 'cards' ? [] : [0, 3];
    const cw = Math.min(slot * 0.7, 90), ch = cw * 1.35;
    faces.forEach((f, i) => { const x = L + slot * (i + 0.5) - cw / 2, y = H * 0.45 - ch / 2, hi = pick.includes(i); s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(cw)}" height="${f1(ch)}" rx="8" fill="var(--card)" stroke="${hi ? 'var(--amt)' : 'var(--ink)'}" stroke-width="${hi ? 2.6 : 1.5}"/>` + txt(x + cw / 2, y + ch / 2 + 14, f, {anchor: 'middle', size: n ? 30 : 40, fill: hi ? 'var(--amt)' : 'var(--ink)'}); if (step !== 'cards') s += txt(x + cw / 2, y + ch + 24, ['= fuel', '= grain', '= red', '= blue'][i], {anchor: 'middle', size: 13, fill: 'var(--quiet)'}); });
    if (step === 'cards') { read = cell('Rule', 'vowel → even') + cell('Cards', 'E K 4 7') + cell('Flip', '?', true) + cell('Hint', 'what could break it?'); label = 'Four cards showing E, K, 4 and 7, with the rule: a vowel on one side means an even number on the other.'; }
    else { read = cell('Flip E', 'is it even?') + cell('Flip 7', 'is it a vowel?', true) + cell('Skip K', 'rule silent') + cell('Skip 4', 'breaks nothing'); label = 'The ships turn back into the cards: E and 7 are the ones to flip, the same as fuel and blue flag.'; }
  } else if (step === 'ships' || step === 'board') {
    s += rule + HB.water(W, sea, H, p, 2);
    const k = step === 'board' ? ease(p / 0.55) : 0;
    const shown = [{label: 'FUEL', flag: k > 0.25 ? 'red' : null}, {label: 'GRAIN'}, {label: '?', flag: 'red'}, {label: k > 0.7 ? 'FUEL' : '?', flag: 'blue', hi: k > 0.7}];
    if (step === 'ships') { shown[0].flag = null; }
    shown.forEach((o, i) => { s += shipAt(i, {...o, labelCol: o.label === '?' ? 'var(--quiet)' : 'var(--ink)'}); if (!o.flag && i < 2) s += txt(L + slot * i + slot * 0.33, sea - slot * 0.5, '?', {anchor: 'middle', size: 16, fill: 'var(--quiet)'}); });
    if (step === 'board') {
      const verdict = [k > 0.25 ? 'boarded: red, fine' : 'board it', 'skip', 'skip', k > 0.7 ? 'boarded: hiding fuel!' : 'board it'];
      verdict.forEach((v, i) => s += txt(L + slot * (i + 0.5), sea + 34, v, {anchor: 'middle', size: n ? 11 : 14, fill: v.startsWith('skip') ? 'var(--quiet)' : v.includes('!') ? 'var(--red)' : 'var(--amt)'}));
      const ix = k < 0.5 ? L + slot * 0.5 : L + slot * 3.5; s += HB.dockhand(ix, sea - slot * 0.22 - 2, n ? 26 : 36, 0, {col: 'var(--amt)'});
      read = cell('Fuel ship', 'check its flag', true) + cell('Blue flag ship', 'check its cargo', true) + cell('Grain ship', 'rule says nothing') + cell('Red flag ship', 'breaks nothing');
      label = 'The inspector boards the fuel ship to check its flag and the blue-flag ship to check its cargo, which turns out to be fuel.';
    } else { read = cell('Ship 1', 'fuel') + cell('Ship 2', 'grain') + cell('Ship 3', 'red flag') + cell('Ship 4', 'blue flag'); label = 'Four ships, each showing one side: fuel, grain, a red flag and a blue flag.'; }
  } else if (step === 'names') {
    const rows = [['AND', '∧', 'gate: all three'], ['OR', '∨', 'light: fog or night'], ['NOT', '¬', 'not night'], ['IF … THEN', '→', 'fuel → red flag']];
    const top = H * 0.14, rh = Math.min(56, (H - top) / 5);
    rows.forEach(([a, b, c], i) => { const op = ease((p - i * 0.18) / 0.25); s += txt(L + 6, top + i * rh + 24, a, {size: n ? 15 : 19, fill: 'var(--amt)', op}) + txt(L + (n ? 110 : 160), top + i * rh + 26, b, {anchor: 'middle', size: n ? 24 : 30, op}) + txt(L + (n ? 140 : 210), top + i * rh + 24, c, {size: n ? 13 : 16, fill: 'var(--quiet)', op}); });
    read = cell('AND', '∧') + cell('OR', '∨ (both ok)') + cell('NOT', '¬') + cell('IF-THEN', '→', true);
    label = 'The logic symbols: and, or, not, and if-then, each with its harbor example.';
  }
  return {svg: s, read, label};
};
window.SCENES = S5;

const PAGE = {
  code: '005', title: 'And, or, not', real: 'Logic',
  intro: 'Harbors run on rules: open the gate only when, light the lamp if, a ship carrying this must fly that. Logic is the habit of making those little words mean exactly one thing.',
  remember: ['001', 'In 10 = 4 + 6, what does the = say?', [['The answer comes next', 0], ['Both sides name the same amount', 1], ['Add these up', 0]], '= is a two-way "same as." Now we pin down "and," "or" and "not" just as tightly.'],
  cards: [
    ['gate', 'hook', 1.3, 'The scene', 'A barge at the lock', '<p>A barge waits in the lock between the harbor and the river. The gate may open only when the water on both sides is level <b>and</b> the lockkeeper gives the signal.</p><p>Read that "and" wrong and the gate opens onto a wall of water.</p>'],
    ['gate', 'statement', 1.1, 'True or false', 'Statements', '<p>"The river side is level" is a statement. Right now it\'s either true or false, never both, never somewhere in between.</p><p>Scroll and watch it flip as the water rises.</p>'],
    ['gate', 'and', 1.8, 'AND', 'AND needs all of them', '<p>Three lamps: harbor side level, river side level, keeper says go. Scroll through all eight ways they can be set.</p><p>The gate lifts in one row only: all three true. One false and AND is false.</p>'],
    ['light', 'or', 1.5, 'OR', 'OR needs at least one', '<p>The harbor light flashes if there\'s fog <b>or</b> it\'s night. Scroll through the four cases.</p><p>Watch the last row: fog and night together. The light is still on. Math\'s OR includes both.</p>'],
    ['light', 'twoor', 1.2, 'Two kinds of or', '"Soup or salad"', '<p>At a diner, "soup or salad" means pick one, not both. That everyday "or" only works when exactly one is true.</p><p>The two kinds agree everywhere except one row: when both are true. In math, "or" always lets both be true.</p>'],
    ['light', 'twoor', 1, 'Try it', 'Find an "or"', '<p>Find one "or" in something you read today: a sign, a text, a form. Does it allow both?</p>', null, 'try'],
    ['light', 'not', 1.2, 'NOT', 'NOT flips it', '<p>"Not night" is true during the day and false at night. NOT just swaps true and false.</p>'],
    ['light', 'demorgan', 1.4, 'Flip an OR, get an AND', 'When is the light off?', '<p>The light is off in exactly one row: no fog <b>and</b> not night.</p><p class="formula">not (fog or night) = (not fog) and (not night)</p><p>Flipping an OR turns it into an AND of flips. It works the other way too.</p>'],
    ['inspect', 'ifthen', 1.5, 'If-then rules', 'A rule an inspector enforces', '<p>"If a ship carries fuel, it must fly a red flag." Watch four ships go past.</p><p>Fuel with red: fine. Grain with any flag: the rule doesn\'t care. Only one combination breaks it: fuel with a blue flag.</p>'],
    ['inspect', 'cards', 1, 'Your guess first', 'Four cards', '<p>Each card has a letter on one side and a number on the other. Rule: if a card has a vowel on one side, it has an even number on the other.</p><p>Which cards must you flip to check the rule?</p>', {id: 'a', correct: 'E7', opts: [['E4', 'E and 4'], ['E7', 'E and 7'], ['E', 'Just E'], ['all', 'All four']], ok: 'Locked in, and right: E and 7. Hold that thought; the harbor version comes next.', no: 'Locked in. Hold that thought: the harbor version comes next, and then we\'ll check both together.'}],
    ['inspect', 'ships', 1, 'Your guess again', 'Four ships', '<p>Same rule as before: if a ship carries fuel, it must fly a red flag. Each ship shows you only one thing: its cargo or its flag.</p><p>Which ships do you board?</p>', {id: 'h', correct: 'FB', opts: [['FR', 'Fuel and red flag'], ['FB', 'Fuel and blue flag'], ['F', 'Just the fuel ship'], ['all', 'All four']], ok: 'Yes: the fuel ship (is its flag red?) and the blue-flag ship (is it hiding fuel?).', no: 'Not quite. Board the fuel ship (is its flag red?) and the blue-flag ship (is it hiding fuel?). Those are the only two that could break the rule.'}],
    ['inspect', 'board', 1.8, 'Hunt for the break', 'Board the ships that could break it', '<p>The inspector boards the fuel ship: red flag, fine. Then the blue-flag ship: it\'s hiding fuel. Caught.</p><p>The grain ship can\'t break a rule about fuel. A red flag with grain breaks nothing. Then the ships turn back into the cards: E is the fuel ship, 7 the blue flag. Same puzzle, same answer.</p><p>Most people miss the bare-card version. Far more get it right when it\'s a rule someone could break.</p>'],
    ['inspect', 'names', 1.1, 'Now the real names', 'The logic words', '<p>True or false is a <b>truth value</b>. AND, OR, NOT and IF-THEN are <b>connectives</b>. A list of every case is a <b>truth table</b>. A case that breaks a rule is a <b>counterexample</b>, and hunting for one is how you test any rule.</p>']
  ],
  sheets: [['gate', '005A'], ['light', '005B'], ['inspect', '005C']],
  prac: [
    ['The harbor side is level, the river side is level, but the keeper hasn\'t signaled. Does the gate open?', ['AND needs every part to be true.', 'The keeper part is false, so <b>no</b>, the gate stays shut.']],
    ['It\'s foggy and it\'s night. Does the light flash?', '<b>Yes.</b> OR is true when at least one part is true, and that includes both.'],
    ['When exactly is the harbor light off? Say it with AND.', '<b>When it\'s not foggy and not night.</b> "Not (fog or night)" is the same as "not fog and not night"; the truth table checks all four cases.']
  ],
  names: [['True or false', 'Truth value.'], ['AND, OR, NOT, IF-THEN', 'Logical connectives: ∧, ∨, ¬, →.'], ['Every case in a grid', 'Truth table.'], ['OR that allows both', 'Inclusive or (the math default). Pick-one is exclusive or, XOR.'], ['Flip an OR, get an AND', 'De Morgan\'s laws.'], ['A case that breaks a rule', 'Counterexample.'], ['The four-card puzzle', 'The Wason selection task (1966).']],
  sources: [
    ['Stanovich & West, performance on the abstract selection task', 'https://researchgate.net/profile/Keith-Stanovich/publication/228580834_Cognitive_Ability_and_Variation_in_Selection_Task_Performance/links/0deec5268138eeb619000000/Cognitive-Ability-and-Variation-in-Selection-Task-Performance.pdf'],
    ['Cheng & Holyoak 1985, pragmatic reasoning schemas (81% vs 15%)', 'https://deepblue.lib.umich.edu/bitstream/handle/2027.42/25556/0000098.pdf?sequence=1'],
    ['Nautilus on Griggs & Cox\'s drinking-age version', 'https://nautil.us/?p=235449'],
    ['Language Log on Cosmides and social rules', 'https://languagelog.ldc.upenn.edu/nll/?p=2449'],
    ['Is "or" inclusive or exclusive? (divisbyzero)', 'https://divisbyzero.com/2009/09/27/is-or-an-inclusive-or-or-an-exclusive-or/'],
    ['Noveck, Chierchia et al., how people interpret "or"', 'https://scholar.harvard.edu/sites/scholar.harvard.edu/files/chierchia/files/2002_tr_linguisticpragmaticfactorsinterpretingdisjunction.pdf']
  ],
  outro: 'Next door: 006 Groups of things turns AND and OR into overlaps of sets, and 010 Showing it must be true chains rules into proofs.'
};
buildPage(PAGE);
