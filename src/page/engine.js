/* Learning Web node-page engine.
   A page sets window.PAGE (content) and window.SCENES (drawing functions), then calls buildPage().
   Paired scrolling, softened swaps, progress rail, locked guesses and settings are shared with the calculus page. */
const root = document.documentElement;
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = p => { p = clamp(p); return p * p * (3 - 2 * p); };
const lerp = (a, b, t) => a + (b - a) * t;
const fmt = (x, d = 2) => String(Math.round(x * 10 ** d) / 10 ** d);
const f1 = v => (+v).toFixed(1);
const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
let still = store.get('cs-motion') ? store.get('cs-motion') === 'still' : mq.matches;
let sheetPref = store.get('cs-sheet') || 'blue';
const guesses = {};
function txt(x, y, s, o = {}) {
  const a = o.anchor ? ` text-anchor="${o.anchor}"` : '', w = o.weight ? ` font-weight="${o.weight}"` : '', op = o.op != null ? ` opacity="${(+o.op).toFixed(2)}"` : '';
  return `<text x="${f1(x)}" y="${f1(y)}" font-size="${o.size || 14}" fill="${o.fill || 'var(--ink)'}"${a}${w}${op}>${s}</text>`;
}
const cell = (l, v, on) => `<div class="${on ? 'on' : ''}"><span>${l}</span><b>${v}</b></div>`;
const seg = (x1, y1, x2, y2, c = 'var(--ink)', w = 1.5, d = '', op = 1) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}${op < 1 ? ` opacity="${op.toFixed(2)}"` : ''}/>`;
const dot = (x, y, c = 'var(--amt)', r = 5) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}"/>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const q = s => String(s).replace(/"/g, '&quot;');
/* nodes.js declares these with const, so they are globals but not window properties */
const gN = () => (typeof NODES !== 'undefined' ? NODES : []), gB = () => (typeof BUILT !== 'undefined' ? BUILT : {}), gC = () => (typeof CLASSES !== 'undefined' ? CLASSES : []);

function nodeLink(code) {
  const n = gN().find(r => r[0] === code); if (!n) return '';
  const v = gB()[code];
  const hue = gC()[Math.floor(+code.split(".")[0] / 100)]?.[2] ?? 205;
  const inner = `<i style="background:hsl(${hue} 70% 60%)"></i>${code} ${esc(n[1])}`;
  if (!v) return `<span class="nchip plan" title="Planned">${inner}</span>`;
  return `<a class="nchip" href="#node-${code}" data-open="${code}">${inner}</a>`;
}

/* a theme's planned topics (from the catalog): the tour's table of contents, lessons still to come */
function insideList(code) {
  const t = typeof THEME_TOPICS !== 'undefined' ? THEME_TOPICS[code] : null; if (!t || !t.length) return '';
  return `<h3 style="margin-top:28px">Inside this theme</h3><p class="meta" style="margin:4px 0 10px">This page is the tour. Each topic below will open into its own lessons, simplest first.</p><ol class="inside">${t.map((x, i) => `<li><b>${code}.${i + 1}</b> ${esc(x[0].toUpperCase() + x.slice(1))}</li>`).join('')}</ol>`;
}

function buildPage(P) {
  const cls = gC()[Math.floor(+P.code.split(".")[0] / 100)] || ['000', '', 205, ''];
  root.style.setProperty('--hue', cls[2]);
  document.title = `${P.code} ${P.title} · Learning Web`;
  const firstGuess = P.cards.findIndex(k => k[6]);
  const cards = P.cards.map(([sc, st, b, tag, h, body, gq, kind], i) => {
    let inner = `<p class="tag${kind === 'try' ? ' try' : ''}">${tag}</p><h3>${h}</h3>${body}`;
    if (gq) inner += `<div class="choices">${gq.opts.map(([g, l]) => `<button type="button" class="g" data-g="${g}" aria-pressed="false">${l}</button>`).join('')}</div><label class="small">Why do you think so?<textarea placeholder="Because..."></textarea></label><div class="choices"><button type="button" class="lock" disabled>Lock in my guess</button><button type="button" class="redo" hidden>Guess again</button></div><p class="fb gfb" aria-live="polite"></p>`;
    const lock = firstGuess >= 0 && i > firstGuess ? '<p class="lockmsg">Lock in your guess first.</p>' : '';
    const ga = gq ? ` data-guess="${P.code}-${gq.id}" data-correct="${gq.correct}" data-ok="${q(gq.ok)}" data-no="${q(gq.no)}"` : '';
    return `<div class="card${kind === 'try' ? ' try' : ''}" data-scene="${sc}" data-step="${st}" data-b="${b}"${ga}><div class="pin"></div>${lock}<div class="body">${inner}</div></div>`;
  }).join('');
  const sheets = P.sheets.map(([sc, st]) => `<div class="sheet" data-scene="${sc}"><div class="svgbox grid-bg"><svg role="img"></svg><div class="stamp">sheet ${st}</div></div><div class="read" aria-live="polite"></div></div>`).join('');
  const rem = P.remember ? `<div class="panel remember"><p class="tag">Remember? (${P.remember[0]})</p><p>${P.remember[1]}</p><div class="choices">${P.remember[2].map(([l, ok]) => `<button type="button" data-r="${ok}">${l}</button>`).join('')}</div><p class="fb" aria-live="polite" data-ex="${q(P.remember[3])}"></p></div>`
    : `<div class="panel howto"><p class="tag">How to read this page</p>${P.howto}</div>`;
  const [w, f, y] = P.prac;
  const leads = gN().filter(r => r[4].includes(P.code)).map(r => r[0]);
  const me = gN().find(r => r[0] === P.code) || [P.code, '', '', '', [], []];
  const near = me[5].filter(c => !leads.includes(c) && !me[4].includes(c));
  const chipRow = (label, codes) => codes.length ? `<div class="panel"><p class="tag">${label}</p><div class="chiprow">${codes.map(nodeLink).join('')}</div></div>` : '';
  const gear = `<div class="gear" id="gear"><button type="button" id="gearBtn" aria-label="Settings" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg></button>
  <div class="menu" id="menu" role="dialog" aria-label="Settings" hidden><p id="lblSheet">Sheet</p><div class="seg" role="radiogroup" aria-labelledby="lblSheet"><button type="button" role="radio" data-set="sheet" data-v="blue">Blueprint</button><button type="button" role="radio" data-set="sheet" data-v="paper">Paper</button></div>
  <p id="lblMotion">Motion</p><div class="seg" role="radiogroup" aria-labelledby="lblMotion"><button type="button" role="radio" data-set="motion" data-v="smooth">Smooth</button><button type="button" role="radio" data-set="motion" data-v="still">Still</button></div></div></div>
  <nav class="rail" id="rail" aria-label="Progress"><div class="track"></div><div class="fill" id="railFill"></div></nav>`;
  document.body.innerHTML = gear + `
<section class="chap" id="top" data-name="${q(P.title)}">
<div class="famstripe"></div>
<div class="grid-bg"><div class="band wrap"><p class="meta">Learning Web · ${P.code} · ${esc(cls[1])} · <span class="fam">${esc(cls[3])}</span></p>
<div class="chead"><div><h1>${P.title}</h1><p class="meta" style="margin-top:8px">Real name: ${esc(P.real)}</p><p style="margin-top:12px">${P.intro}</p></div>${rem}</div></div></div>
<div class="pair grid-bg"><div class="stage"><div class="cards">${cards}</div><div class="gfx">${sheets}</div></div></div>
</section>
<section class="chap" id="practice" data-name="Practice and names"><div class="grid-bg"><section class="band wrap">
<h3>Practice by hand</h3><div class="practice">
<div class="panel"><p class="tag">1 · Worked</p><p>${w[0]}</p><ol>${w[1].map(x => `<li>${x}</li>`).join('')}</ol></div>
<div class="panel"><p class="tag">2 · Finish it</p><p>${f[0]}</p><button type="button" class="reveal" aria-expanded="false">Show answer</button><div class="ans" hidden>${f[1]}</div></div>
<div class="panel"><p class="tag">3 · Yours</p><p>${y[0]}</p><button type="button" class="reveal" aria-expanded="false">Show answer</button><div class="ans" hidden>${y[1]}</div></div></div>
<details><summary>Real names from this page</summary><dl>${P.names.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></details>
<details><summary>Where the ideas on this page come from</summary><ul class="src">${P.sources.map(([l, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${l}</a></li>`).join('')}</ul></details>
<h3 style="margin-top:28px">Where this sits in the web</h3>
<div class="links">${chipRow('Builds on', me[4])}${chipRow('Leads to', leads)}${chipRow('Nearby', near)}</div>${insideList(P.code)}
<p class="foot" style="margin-top:24px">${P.outro || ''}</p>
</section></div></section>`;
  initEngine(P);
}

function initEngine(PG) {
  const CA = 0.3, GA = 0.24, AEND = 0.93;
  const pairs = [...document.querySelectorAll('.pair')].map(el => {
    const cards = [...el.querySelectorAll('.card')];
    const sheets = {}; el.querySelectorAll('.sheet').forEach(sh => sheets[sh.dataset.scene] = {el: sh, svg: sh.querySelector('svg'), read: sh.querySelector('.read'), key: ''});
    const b = cards.map(c => parseFloat(c.dataset.b || 1));
    const total = b.reduce((x, y) => x + y, 0);
    let acc = 0; const sg = b.map(v => { const s = {s: acc / total, e: (acc + v) / total}; acc += v; return s; });
    el.style.height = `calc(${total * 100}svh + 100svh)`;
    sg.forEach((s, i) => { s.hold = i === 0 ? 0 : s.s + (s.e - s.s) * CA; });
    return {el, Ls: null, stage: el.querySelector('.stage'), cards, sheets, seg: sg, total, guessIdx: cards.map((c, i) => c.dataset.guess ? i : -1).filter(i => i >= 0)};
  });
  /* scroll cue: mark a card while text is hidden past its top or bottom edge (16 px slack, so padding and the pin tab do not count) */
  const cue = c => { const max = c.scrollHeight - c.clientHeight, more = max > 16; c.classList.toggle('more-below', more && c.scrollTop < max - 16); c.classList.toggle('more-above', more && c.scrollTop > 16); };
  pairs.forEach(P => P.cards.forEach(c => { c.addEventListener('scroll', () => cue(c), {passive: true}); new MutationObserver(() => cue(c)).observe(c, {childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'disabled']}); cue(c); }));
  const cueAll = () => pairs.forEach(P => P.cards.forEach(cue));
  addEventListener('resize', cueAll); addEventListener('load', cueAll); setTimeout(cueAll, 400);
  const lockedBy = (P, i) => { for (const g of P.guessIdx) if (g < i && !guesses[P.cards[g].dataset.guess]) return g; return -1; };
  const resetKeys = () => pairs.forEach(P => Object.values(P.sheets).forEach(s => s.key = ''));
  function drawSheet(P, scene, step, p) {
    const sh = P.sheets[scene]; if (!sh) return;
    const W = sh.svg.clientWidth, H = sh.svg.clientHeight; if (!W || !H) return;
    if (still) p = p < 0.34 ? 0 : p < 0.67 ? 0.5 : 1;
    const key = `${step}|${p.toFixed(3)}|${W}|${H}|${JSON.stringify(guesses)}|${root.dataset.sheet}`;
    if (sh.key === key) return; sh.key = key;
    const out = SCENES[scene](W, H, step, p, guesses);
    sh.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    /* every sheet is its own <svg> in one document, and url(#id) resolves to the FIRST element with that id, which may sit on a hidden sheet.
       So give each id a per-sheet suffix (patterns, gradients, clips) and rewrite its references. */
    const suf = '-' + String(scene).replace(/[^\w-]/g, '');
    let svg = out.svg;
    const ids = [...new Set([...svg.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))];
    for (const id of ids) svg = svg.split(`id="${id}"`).join(`id="${id}${suf}"`).split(`url(#${id})`).join(`url(#${id}${suf})`).split(`href="#${id}"`).join(`href="#${id}${suf}"`);
    sh.svg.innerHTML = svg; sh.read.innerHTML = out.read; sh.svg.setAttribute('aria-label', out.label);
  }
  let needMore = false, pending = false;
  function updatePair(P) {
    const vh = window.innerHeight, rc = P.el.getBoundingClientRect();
    const span = P.el.offsetHeight - vh;
    const tL = clamp(-rc.top / span);
    if (P.Ls === null || still || Math.abs(tL - P.Ls) > 0.2 || rc.top > vh || rc.bottom < 0) P.Ls = tL;
    else { P.Ls += (tL - P.Ls) * 0.1; if (Math.abs(tL - P.Ls) > 0.0003) needMore = true; else P.Ls = tL; }
    const L = P.Ls, narrow = window.innerWidth <= 900;
    let i = P.seg.findIndex(s => L < s.e); if (i < 0) i = P.seg.length - 1;
    const sg = P.seg[i], u = (L - sg.s) / (sg.e - sg.s);
    const eff = j => { const lb = lockedBy(P, j); return lb >= 0 ? lb : j; };
    const sceneOf = j => P.cards[eff(j)].dataset.scene;
    const off = vh * (narrow ? 0.2 : 0.3);
    P.cards.forEach((c, j) => {
      c.classList.toggle('locked', lockedBy(P, j) >= 0);
      let y = off, o = 0, bind = 0, bl = 0;
      if (j < i) { if (j === i - 1 && u < CA) { const k = ease(u / CA); y = -off * k; o = 1 - ease(u / (CA * 0.8)); bl = 7 * Math.sin(Math.PI * k); } else { y = -off; o = 0; } }
      else if (j === i) {
        if (i > 0 && u < CA) { const k = ease(u / CA); y = off * (1 - k); o = ease((u - CA * 0.2) / (CA * 0.8)); bl = 7 * Math.sin(Math.PI * k); } else { y = 0; o = 1; }
        bind = ease((u - CA) / 0.1) * (1 - ease((u - 0.9) / 0.1));
        if (i === 0) bind = ease(u / 0.1) * (1 - ease((u - 0.9) / 0.1));
      }
      c.style.filter = !still && bl > 0.4 ? `blur(${bl.toFixed(1)}px)` : 'none';
      const bx = narrow ? 0 : 14 * bind, by = narrow ? 6 * bind : 0;
      c.style.transform = `translate(${bx}px, ${y + by}px)`;
      c.style.opacity = o; c.style.visibility = o < 0.01 ? 'hidden' : 'visible';
      c.classList.toggle('bound', bind > 0.5);
      c.querySelector('.pin').style.opacity = bind;
    });
    P.stage.classList.toggle('tall', narrow && !!P.cards[i].dataset.guess && lockedBy(P, i) < 0);
    const cur = sceneOf(i), prev = i > 0 ? sceneOf(i - 1) : cur, change = cur !== prev;
    const gs = CA, ge = CA + GA, tr = P.el.querySelector('.gfx').clientHeight * 0.35;
    for (const [name, sh] of Object.entries(P.sheets)) {
      let y = tr, vis = false, o = 0, bl = 0;
      if (name === cur) {
        if (change && u < ge) { const k = ease((u - gs) / GA); y = tr * (1 - k); vis = u > gs; o = k; bl = 6 * Math.sin(Math.PI * k); } else { y = 0; vis = true; o = 1; }
      } else if (change && name === prev && u < ge) { const k = ease((u - gs) / GA); y = -tr * k; vis = true; o = 1 - k; bl = 6 * Math.sin(Math.PI * k); }
      sh.el.style.transform = `translateY(${y.toFixed(1)}px)`; sh.el.style.visibility = vis ? 'visible' : 'hidden'; sh.el.style.opacity = o.toFixed(3);
      sh.el.style.filter = !still && bl > 0.4 ? `blur(${bl.toFixed(1)}px)` : 'none';
    }
    const start = change ? ge : CA;
    const ei = eff(i), stepName = P.cards[ei].dataset.step;
    if (lockedBy(P, i) >= 0) drawSheet(P, cur, stepName, 1);
    else if (i > 0 && u < start) {
      if (change) { drawSheet(P, prev, P.cards[eff(i - 1)].dataset.step, 1); drawSheet(P, cur, stepName, 0); }
      else drawSheet(P, cur, P.cards[eff(i - 1)].dataset.step, 1);
    } else {
      const p = i === 0 ? clamp(u / AEND) : clamp((u - start) / (AEND - start));
      drawSheet(P, cur, stepName, p);
    }
  }
  const rail = document.getElementById('rail'), railFill = document.getElementById('railFill');
  const chaps = [...document.querySelectorAll('.chap')];
  function buildRail() {
    rail.querySelectorAll('.tick,.dot').forEach(e => e.remove());
    const docH = document.documentElement.scrollHeight - window.innerHeight, vh = window.innerHeight;
    const frac = y => clamp(y / docH);
    pairs.forEach(P => P.seg.forEach(s => { const d = document.createElement('div'); d.className = 'dot'; d.style.top = (frac(P.el.offsetTop + s.hold * P.total * vh) * 100) + '%'; rail.appendChild(d); }));
    chaps.forEach(ch => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'tick';
      b.style.top = (frac(ch.offsetTop) * 100) + '%';
      b.innerHTML = `<i></i><span>${ch.dataset.name}</span>`;
      b.setAttribute('aria-label', `Jump to ${ch.dataset.name}`);
      b.addEventListener('click', () => window.scrollTo({top: ch.offsetTop, behavior: still ? 'auto' : 'smooth'}));
      b.dataset.y = ch.offsetTop; rail.appendChild(b);
    });
    updateRail();
  }
  function updateRail() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    railFill.style.height = (clamp(window.scrollY / docH) * 100) + '%';
    rail.querySelectorAll('.tick').forEach(t => t.classList.toggle('done', window.scrollY + 2 >= +t.dataset.y));
  }
  function frame() { needMore = false; pairs.forEach(updatePair); updateRail(); if (needMore) kick(); }
  function kick() { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; frame(); }); }
  window.addEventListener('scroll', kick, {passive: true});
  const sizer = new ResizeObserver(() => { resetKeys(); frame(); });
  pairs.forEach(P => sizer.observe(P.el.querySelector('.gfx')));
  let railTimer; window.addEventListener('resize', () => { clearTimeout(railTimer); railTimer = setTimeout(buildRail, 150); });
  /* settings */
  const gearBtn = document.getElementById('gearBtn'), menu = document.getElementById('menu');
  const syncMenu = () => menu.querySelectorAll('[data-set]').forEach(b => { const on = b.dataset.set === 'sheet' ? b.dataset.v === sheetPref : b.dataset.v === (still ? 'still' : 'smooth'); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  function applySettings() { root.dataset.sheet = sheetPref; syncMenu(); resetKeys(); frame(); }
  menu.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.set === 'sheet') { sheetPref = b.dataset.v; store.set('cs-sheet', sheetPref); } else { still = b.dataset.v === 'still'; store.set('cs-motion', b.dataset.v); }
    applySettings();
  }));
  gearBtn.addEventListener('click', e => { e.stopPropagation(); const open = menu.hidden; menu.hidden = !open; gearBtn.setAttribute('aria-expanded', open); if (open) menu.querySelector('[aria-checked=true]').focus(); });
  document.addEventListener('click', e => { if (!menu.hidden && !document.getElementById('gear').contains(e.target)) { menu.hidden = true; gearBtn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { menu.hidden = true; gearBtn.setAttribute('aria-expanded', 'false'); gearBtn.focus(); } });
  /* guesses */
  document.querySelectorAll('.card[data-guess]').forEach(card => {
    const id = card.dataset.guess, gb = [...card.querySelectorAll('.g')], lock = card.querySelector('.lock'), redo = card.querySelector('.redo'), fb = card.querySelector('.gfb');
    let pick = null;
    const show = () => {
      const v = guesses[id], ok = v === card.dataset.correct;
      gb.forEach(x => { x.setAttribute('aria-pressed', x.dataset.g === v); x.disabled = true; });
      lock.hidden = true; redo.hidden = false; fb.className = 'fb gfb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? card.dataset.ok : card.dataset.no;
    };
    gb.forEach(b => b.addEventListener('click', () => { pick = b.dataset.g; gb.forEach(x => x.setAttribute('aria-pressed', x === b)); lock.disabled = false; }));
    lock.addEventListener('click', () => { if (!pick) return; guesses[id] = pick; store.set('cs-g-' + id, pick); show(); resetKeys(); frame(); const d = fb.getBoundingClientRect().bottom - card.getBoundingClientRect().bottom; if (d > -10) card.scrollTop += d + 14; /* bring the explanation into the card's window (the card scrolls, the page does not) */ });
    redo.addEventListener('click', () => { delete guesses[id]; store.set('cs-g-' + id, ''); pick = null; gb.forEach(x => { x.disabled = false; x.setAttribute('aria-pressed', 'false'); }); lock.hidden = false; lock.disabled = true; redo.hidden = true; fb.textContent = ''; card.scrollTop = 0; resetKeys(); frame(); });
    const saved = store.get('cs-g-' + id); if (saved) { guesses[id] = saved; show(); }
  });
  pairs.forEach(P => P.cards.forEach((c, j) => {
    const lm = c.querySelector('.lockmsg'); if (!lm) return;
    const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Back to the guess';
    b.addEventListener('click', () => { const g = lockedBy(P, j); if (g < 0) return; const span = P.el.offsetHeight - window.innerHeight; window.scrollTo({top: P.el.offsetTop + P.seg[g].hold * span + 2, behavior: still ? 'auto' : 'smooth'}); });
    lm.appendChild(b);
  }));
  document.querySelectorAll('.remember').forEach(pn => pn.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => {
    const fb = pn.querySelector('.fb'), ok = b.dataset.r === '1'; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = (ok ? 'Right. ' : 'Not quite. ') + fb.dataset.ex;
  })));
  document.querySelectorAll('.reveal').forEach(b => b.addEventListener('click', () => {
    const a = b.nextElementSibling, open = a.hidden; a.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = open ? 'Hide answer' : 'Show answer';
  }));
  mq.addEventListener && mq.addEventListener('change', e => { if (!store.get('cs-motion')) { still = e.matches; applySettings(); } });
  applySettings(); buildRail(); frame();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { buildRail(); resetKeys(); frame(); });
  document.addEventListener('click', e => { const a = e.target.closest('a[data-open]'); if (!a) return; e.preventDefault(); if (window.parent !== window) window.parent.postMessage({lwOpen: a.dataset.open}, '*'); });
  window.__frame = frame;
}
