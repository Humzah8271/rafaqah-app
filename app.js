/* Rafaqah app: screens, counters and saved progress. All wording about Umrah is in content.js.
   Premium design v3 (1 Dec 2026): pictures on every screen, ivory pages, gold details, gentle motion.
   The counting, saving and religious wording are unchanged from v1. */
(() => {
  'use strict';
  const C = window.RQ;
  const KEY = 'rafaqah-app-v1';
  const DEFAULTS = { profile: null, scale: 1, translit: true, wake: true, ticks: {}, stages: {}, pack: {}, tawaf: [], sai: [], staleOk: {} };
  const SCALES = [[1, 'Normal'], [1.15, 'Large'], [1.3, 'Larger']];
  const STALE_MS = 6 * 3600e3;   // a count older than this gets a "still the same one?" check
  const LOCK_MS = 3000;          // ignore a second tap this soon after a count (stops double counts)
  const view = document.getElementById('view');
  const LOGO = document.querySelector('.brand .logo-mark').outerHTML;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Pictures (art folder): all 13 were made for the app on kie.ai, 1 Dec 2026, in the rafaqah.com style. */
  const ART = { welcome: 'welcome', prepare: 'prepare', ihram: 'ihram', arrive: 'arrive', tawaf: 'tawaf', sai: 'sai', hair: 'hair', complete: 'complete',
    duas: 'duas', packing: 'packing', mistakes: 'mistakes', journey: 'journey', more: 'more' };
  const artSrc = k => `art/${ART[k] || 'welcome'}.webp`;

  /* ---------- saved state ---------- */
  let saveWarned = false;
  const S = load();
  function load() {
    const base = JSON.parse(JSON.stringify(DEFAULTS));
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && typeof v === 'object') {
        for (const k of Object.keys(base)) if (k in v && typeof v[k] === typeof base[k] || (k === 'profile' && typeof v[k] === 'string')) base[k] = v[k];
        for (const k of ['tawaf', 'sai']) base[k] = Array.isArray(v[k]) ? v[k].filter(Number.isFinite).slice(0, 7) : [];
      }
    } catch (e) { /* storage blocked or corrupt: start clean */ }
    return base;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { if (!saveWarned) { saveWarned = true; toast('This phone is not letting the app save. Your progress may reset.'); } }
  }

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shows = who => !who || !S.profile || S.profile === 'both' || S.profile === who;
  const pill = who => (who && S.profile === 'both') ? `<span class="pill">${who === 'b' ? 'Brothers' : 'Sisters'}</span>` : '';
  const stageById = id => C.stages.find(s => s.id === id);
  const nextStage = () => C.stages.find(s => !S.stages[s.id]) || null;
  const two = n => String(n).padStart(2, '0');
  const time = ts => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const when = ts => (new Date(ts).toDateString() === new Date().toDateString() ? 'today at ' : new Date(ts).toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'short' }) + ' at ') + time(ts);
  const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  const say = t => { const a = document.getElementById('announce'); a.textContent = ''; setTimeout(() => { a.textContent = t; }, 30); };
  let toastTimer;
  function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 2600); }
  const countLabel = kind => { const n = S[kind].length; return n === 0 ? 'Not started' : n >= 7 ? 'Complete' : `${n} of 7 ${kind === 'tawaf' ? 'circuits' : 'lengths'}`; };
  const packTotal = () => { let t = 0, d = 0; C.packing.forEach((g, gi) => { if (!shows(g.who)) return; g.items.forEach((_, ii) => { t++; if (S.pack[gi + '.' + ii]) d++; }); }); return [d, t]; };
  const lower = s => s.charAt(0).toLowerCase() + s.slice(1);
  function dates() {
    const d = new Date(), g = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    let h = '';
    try { const f = new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }); if (/islamic/.test(f.resolvedOptions().calendar)) h = f.format(d); } catch (e) {}
    return [g, h];
  }

  /* small pieces of decoration */
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1"><rect x="5.5" y="5.5" width="13" height="13"/><rect x="5.5" y="5.5" width="13" height="13" transform="rotate(45 12 12)"/></g><circle cx="12" cy="12" r="1.7" fill="currentColor"/></svg>';
  const star = cls => STAR.replace('<svg ', `<svg class="${cls}" `);
  const orn = () => `<div class="orn" aria-hidden="true">${STAR}</div>`;
  const pic = (k, eager) => `<img src="${artSrc(k)}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const hero = (k, mod = '') => `<figure class="hero ${mod}">${pic(k, true)}</figure>`;
  const logo = size => LOGO.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
  const signoff = (extra = '') => `<footer class="signoff rv">${logo(44)}<span class="wm">Rafaqah<small>Kits &amp; Gifts</small></span><p>${esc(C.disclaimer)}</p>${extra}</footer>`;

  function duaCard(id, opts = {}) {
    const d = C.duas[id]; if (!d) return '';
    const body = `<p class="ar" lang="ar" dir="rtl">${esc(d.ar)}</p>
      ${!d.quran && d.tr && S.translit ? `<p class="tr">${esc(d.tr)}</p>` : ''}
      <p class="en">“${esc(d.en)}”</p>
      ${d.ref || d.src ? `<p class="src">${esc(d.ref || d.src)}</p>` : ''}
      ${d.note ? `<p class="note">${esc(d.note)}</p>` : ''}`;
    if (opts.full) return `<article class="dua dua-card rv">${star('orn-top')}<h3>${esc(d.title)}</h3><p class="when">${esc(d.when)}</p>${body}
      <a class="bigger" href="#/dua/${id}">Read it large</a></article>`;
    return `<div class="dua">${body}</div>`;
  }
  const reminder = () => `<aside class="reminder rv" aria-label="Quran reminder">${star('orn-top')}<p class="ar" lang="ar" dir="rtl">${esc(C.reminder.ar)}</p><p class="en">${esc(C.reminder.en)}</p><p class="src">${esc(C.reminder.ref)}</p></aside>`;

  /* ---------- drawings ---------- */
  const GOLD_DEFS = '<defs><linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E6BC"/><stop offset=".55" stop-color="#CBAA68"/><stop offset="1" stop-color="#A9874B"/></linearGradient></defs>';
  function ringSvg(n, opts = {}) {
    const cx = 150, cy = 150, r = 124, step = 360 / 7, gap = 6;
    const pt = (a, rr = r) => [cx + rr * Math.cos(a * Math.PI / 180), cy + rr * Math.sin(a * Math.PI / 180)];
    const ps = (a, rr) => pt(a, rr).map(v => v.toFixed(2)).join(' ');
    let segs = '', ticks = '';
    for (let i = 0; i < 7; i++) {   // anticlockwise from the top, the direction of tawaf
      const a0 = -90 - i * step - gap / 2, a1 = -90 - (i + 1) * step + gap / 2;
      const cls = i < n ? (opts.just && i === n - 1 ? 'seg on just' : 'seg on') : i === n && !opts.mini ? 'seg now' : 'seg';
      segs += `<path class="${cls}" pathLength="100" d="M ${ps(a0)} A ${r} ${r} 0 0 0 ${ps(a1)}"/>`;
      const [tx, ty] = pt(-90 - i * step, 146);
      ticks += `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="1.6" fill="#B99A5B" opacity=".6"/>`;
    }
    const kaaba = y => `<g transform="translate(150 ${y})"><rect x="-15" y="-15" width="30" height="30" rx="2" fill="#0E0A12" stroke="#B99A5B" stroke-width="1"/><rect x="-15" y="-7" width="30" height="3.5" fill="#CBAA68"/></g>`;
    if (opts.mini) return `<svg class="ring mini" viewBox="0 0 300 300" aria-hidden="true">${GOLD_DEFS}${segs}${kaaba(150)}</svg>`;
    let pilgrim = '';
    if (n < 7) { const [px, py] = pt(-90 - n * step); pilgrim = `<circle class="pilgrim" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7"/>`; }
    const center = n >= 7
      ? `${kaaba(100)}<text class="done-word" x="150" y="178" text-anchor="middle">Complete</text><text class="lbl" x="150" y="210" text-anchor="middle">ALL 7 CIRCUITS</text>`
      : `${kaaba(90)}<text class="lbl" x="150" y="134" text-anchor="middle">CIRCUIT</text><text class="num${opts.just ? ' pop' : ''}" x="150" y="210" text-anchor="middle">${n + 1}</text><text class="of" x="150" y="236" text-anchor="middle">of 7</text>`;
    return `<svg class="ring" viewBox="0 0 300 300" role="img" aria-label="${n >= 7 ? 'All 7 circuits done' : `Circuit ${n + 1} of 7, ${n} done`}">${GOLD_DEFS}
      <circle class="track" cx="150" cy="150" r="${r}"/>${ticks}${segs}${pilgrim}${center}</svg>`;
  }
  function trackSvg(n, mini) {
    const done = n >= 7, fwd = (n + 1) % 2 === 1;
    let marks = '';
    for (let i = 0; i < 7; i++) marks += `<rect x="${104 + i * 20}" y="${mini ? 128 : 138}" width="8" height="8" transform="rotate(45 ${108 + i * 20} ${mini ? 132 : 142})" fill="${i < n ? '#CBAA68' : 'none'}" stroke="#B99A5B" stroke-width="1.2"${i === n && !mini ? ' class="dot-now"' : ''}/>`;
    const sx = fwd ? 72 : 268, ex = fwd ? 262 : 78;
    const path = done ? '' : `<line x1="${sx}" y1="96" x2="${ex}" y2="96" stroke="#F3DFB0" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>
      <polygon points="${fwd ? `${ex - 2},88 ${ex + 12},96 ${ex - 2},104` : `${ex + 2},88 ${ex - 12},96 ${ex + 2},104`}" fill="#F3DFB0"/>
      ${mini ? '' : `<circle class="walker" cx="${sx}" cy="96" r="7"/>`}`;
    return `<svg class="saitrack" viewBox="0 0 340 ${mini ? 140 : 156}" ${mini ? 'aria-hidden="true"' : `role="img" aria-label="${done ? 'All 7 lengths done' : `Length ${n + 1} of 7, from ${fwd ? 'Safa to Marwah' : 'Marwah to Safa'}`}"`}>${GOLD_DEFS}
      <path d="M6 106 Q24 64 44 70 Q60 60 74 106 Z" fill="url(#goldGrad)" opacity=".85"/>
      <path d="M266 106 Q280 60 296 70 Q316 64 334 106 Z" fill="url(#goldGrad)" opacity=".85"/>
      <line x1="74" y1="106" x2="266" y2="106" stroke="rgba(214,186,128,.35)" stroke-width="1"/>
      <rect x="128" y="78" width="84" height="36" rx="18" fill="rgba(80,190,140,.16)" stroke="rgba(143,221,181,.35)"/>
      <circle cx="146" cy="72" r="3" fill="#8FDDB5"/><circle cx="170" cy="72" r="3" fill="#8FDDB5"/><circle cx="194" cy="72" r="3" fill="#8FDDB5"/>
      ${mini ? '' : '<text x="170" y="58" text-anchor="middle" class="tl green">GREEN LIGHTS</text><text x="40" y="126" text-anchor="middle" class="tl">SAFA</text><text x="300" y="126" text-anchor="middle" class="tl">MARWAH</text>'}
      ${path}${marks}</svg>`;
  }
  const progressRing = (d, t) => {
    const p = t ? d / t : 0, c = 2 * Math.PI * 30;
    return `<svg viewBox="0 0 74 74" aria-hidden="true">${GOLD_DEFS}<circle cx="37" cy="37" r="30" fill="none" stroke="rgba(185,154,91,.2)" stroke-width="5"/>
      <circle cx="37" cy="37" r="30" fill="none" stroke="url(#goldGrad)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 37 37)"/>
      <text x="37" y="42" text-anchor="middle" style="font:700 15px var(--body);fill:currentColor">${Math.round(p * 100)}%</text></svg>`;
  };

  /* ---------- screens ---------- */
  function welcome() {
    return `<section class="welcome">
      <div class="bg">${pic('welcome', true)}</div>
      <p class="kicker">Assalamu alaikum</p>
      <h1>Your companion<em>for Umrah</em></h1>
      <p class="lede">Every step in order, the words to say, and a gentle counter for tawaf and sa’ee. Once opened, it keeps working without a signal.</p>
      <div class="choices">
        <button class="btn btn-gold" data-profile="b">I’m a brother</button>
        <button class="btn btn-gold" data-profile="s">I’m a sister</button>
        <button class="btn btn-quiet" data-profile="both">Show me both</button>
      </div>
      <p class="fine">So we show the steps that are right for you. You can change this any time.</p>
    </section>`;
  }

  function home() {
    const next = nextStage();
    const doneCount = C.stages.filter(s => S.stages[s.id]).length;
    const live = ['tawaf', 'sai'].find(k => S[k].length > 0 && S[k].length < 7);
    const [pd, pt] = packTotal();
    const mistakes = C.mistakes.filter(m => shows(m.who)).length;
    const [greg, hij] = dates();
    const starsRow = `<div class="stars" aria-label="${doneCount} of ${C.stages.length} steps done">${C.stages.map(s => `<i class="${S.stages[s.id] ? 'on' : next && s.id === next.id ? 'here' : ''}"></i>`).join('')}<span>${doneCount} of ${C.stages.length} steps</span></div>`;
    let head;
    if (!next) head = `<p class="kicker">All six steps</p><h1>Umrah complete.<em>Alhamdulillah.</em></h1><p class="lede">May Allah accept it from you.</p>`;
    else if (doneCount === 0) head = `<p class="kicker">Assalamu alaikum</p><h1>Your Umrah,<em>step by step</em></h1><p class="lede">Six calm steps, the duas you will need, and a counter for the day itself. Begin whenever you are ready.</p>`;
    else head = `<p class="kicker">Step ${two(next.n)} of ${two(C.stages.length)} · ${esc(next.tag)}</p><h1>Next,<em>${esc(next.title)}</em></h1><p class="lede">${esc(next.intro)}</p>`;
    const cta = next
      ? `<a class="btn btn-gold" href="#/step/${next.id}">${doneCount === 0 ? 'Begin with step one' : 'Continue'} <span class="arr">→</span></a>`
      : `<a class="btn btn-gold" href="#/dua/acceptance">A dua for acceptance <span class="arr">→</span></a>`;
    const cards = [
      ['#/tawaf', 'tawaf', 'Counter', 'Tawaf', countLabel('tawaf')],
      ['#/sai', 'sai', 'Counter', 'Sa’ee', countLabel('sai')],
      ['#/duas', 'duas', 'Duas', 'What to say, and when', `${C.duaOrder.length} duas`],
      ['#/dua/talbiyah', 'ihram', 'Talbiyah', 'The talbiyah', 'Large, for reading aloud'],
      ['#/packing', 'packing', 'Packing', 'The packing list', `${pd} of ${pt} packed`],
      ['#/mistakes', 'mistakes', 'Guidance', 'Mistakes to avoid', `${mistakes} to read before you go`]
    ];
    const pool = ['talbiyah', 'yemeni', 'acceptance', 'travel', 'enterMosque', 'ibnMasud', 'leaveMosque', 'intention', 'blackStone'];
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
    const tid = pool[day % pool.length], td = C.duas[tid];
    return `${hero(!next ? 'complete' : doneCount === 0 ? 'welcome' : next.id)}
      <section class="intro">${head}${starsRow}
        <div class="actions">${cta}<a class="btn" href="#/steps">See all six steps</a></div>
        <div class="meta"><span>${esc(greg)}</span>${hij ? `<span>${esc(hij)}</span>` : ''}</div>
      </section>
      ${live ? `<a class="resume rv" href="#/${live}"><span class="pulse"></span><span><b>Your ${live === 'tawaf' ? 'tawaf' : 'sa’ee'} is in progress</b><small>${S[live].length} of 7 counted · tap to carry on</small></span><span class="arr">→</span></a>` : ''}
      ${orn()}
      <div class="sh rv"><p class="kicker">Here for every step</p><h2>Your companions<em>on the way</em></h2></div>
      <div class="rail rv" role="list">${cards.map(([h, a, tag, t, s]) => `<a role="listitem" href="${h}">${pic(a)}<span class="tag">${tag}</span><span class="cap"><b>${esc(t)}</b><small>${esc(s)}<i>→</i></small></span></a>`).join('')}</div>
      <div class="rail-hint" aria-hidden="true">${cards.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>
      ${orn()}
      <section class="today rv"><p class="kicker">Today’s dua</p><h3>${esc(td.title)}</h3>
        <p class="ar" lang="ar" dir="rtl">${esc(td.ar)}</p>${!td.quran && td.tr && S.translit ? `<p class="tr">${esc(td.tr)}</p>` : ''}
        <p class="en">“${esc(td.en)}”</p>${td.ref || td.src ? `<p class="src">${esc(td.ref || td.src)}</p>` : ''}
        <a href="#/dua/${tid}">Read it large</a></section>
      ${orn()}${reminder()}${signoff()}`;
  }

  function steps() {
    const next = nextStage();
    return `${hero('journey', 'short')}
      <section class="intro"><p class="kicker">The journey</p><h1>Umrah in<em>six steps</em></h1>
        <p class="lede">What happens, in the order you will do it. Tap a step for what to do and what to say.</p></section>
      ${orn()}
      <ol class="path">${C.stages.map(s => {
        const done = S.stages[s.id], here = next && s.id === next.id;
        return `<li class="rv${done ? ' done' : ''}${here ? ' here' : ''}"><a href="#/step/${s.id}">
          <span class="thumb">${pic(s.id)}</span>
          <span class="txt"><span class="no">${two(s.n)}</span><b>${esc(s.title)}</b><small>${esc(s.tag)}${done ? ' · done' : ''}</small>${here ? '<span class="here-tag">You are here</span>' : ''}</span>
          <span class="chev" aria-hidden="true">›</span></a></li>`;
      }).join('')}</ol>
      ${orn()}
      <div class="sh rv"><p class="kicker">Before you go</p><h2>Read these<em>once more</em></h2></div>
      <div class="duo rv"><a href="#/mistakes">${pic('mistakes')}<b>Mistakes to avoid</b></a><a href="#/packing">${pic('packing')}<b>The packing list</b></a></div>
      ${orn()}${reminder()}${signoff()}`;
  }

  function itemHtml(st, si, ii, it, sec) {
    const key = `${st.id}.${si}.${ii}`;
    const text = pill(it.who) + esc(it.t);
    return `<li>${sec.todo ? `<label class="check"><input type="checkbox" data-tick="${key}"${S.ticks[key] ? ' checked' : ''}><span>${text}</span></label>` : `<span>${text}</span>`}
      ${it.more ? `<details class="inline"><summary>Where scholars differ</summary><p>${esc(it.more)}</p></details>` : ''}
      ${it.dua ? duaCard(it.dua) : ''}
      ${it.link ? `<p class="link-btn"><a class="btn" href="${it.link}">${esc(it.linkText)} <span class="arr">→</span></a></p>` : ''}</li>`;
  }

  function step(id) {
    const st = stageById(id); if (!st) return null;
    const idx = C.stages.indexOf(st), nextSt = C.stages[idx + 1], done = !!S.stages[st.id];
    let no = 0;
    const blocks = st.sections.map((sec, si) => {
      if (!shows(sec.who)) return '';
      const items = sec.items.map((it, ii) => shows(it.who) ? itemHtml(st, si, ii, it, sec) : '').join('');
      if (!items) return '';
      if (sec.more) return `<details class="more-sec"><summary>${esc(sec.h)}</summary><ul class="list">${items}</ul></details>`;
      if (sec.done) return `<section class="done-card">${star('orn-top')}<h2>${esc(sec.h)}</h2><ul class="list" style="margin-top:22px">${items}</ul></section>`;
      const cls = sec.todo ? 'list todo' : sec.steps ? 'list steps' : sec.warn ? 'list warn' : 'list';
      no++;
      return `<section class="sec"><div class="sec-h"><span class="no">${two(no)}</span><h2>${pill(sec.who)}${esc(sec.h)}</h2></div><ul class="${cls}">${items}</ul></section>`;
    }).filter(Boolean);
    const counter = st.counter ? `<a class="counter-cta" href="#/${st.counter}">${st.counter === 'tawaf' ? ringSvg(Math.min(S.tawaf.length, 7), { mini: true }) : trackSvg(Math.min(S.sai.length, 7), true)}
      <span><b>Open the ${st.counter === 'tawaf' ? 'tawaf' : 'sa’ee'} counter</b><small>${countLabel(st.counter)}</small></span><span class="arr">→</span></a>` : '';
    return `${hero(st.id)}
      <section class="intro"><a class="back" style="margin:0 0 18px" href="#/steps">‹ All steps</a>
        <p class="kicker">Step ${two(st.n)} of ${two(C.stages.length)}</p><h1>${esc(st.title)}<em>${esc(lower(st.tag))}</em></h1><p class="lede">${esc(st.intro)}</p></section>
      ${counter}
      <div class="page">${blocks.join(orn())}
        <div class="actions"><button class="btn ${done ? '' : 'btn-gold'} btn-block" data-stage-done="${st.id}">${done ? '✓ Done · tap to undo' : 'I’ve done this step'}</button></div>
        <p class="disclaimer">${esc(C.disclaimer)}</p>
      </div>
      ${nextSt ? `<div style="margin-top:34px"><a class="next-card rv" href="#/step/${nextSt.id}">${pic(nextSt.id)}<span><span class="kicker">Next step</span><b>${esc(nextSt.title)}</b><small>${esc(nextSt.tag)}</small></span><span class="arr">→</span></a></div>`
        : `<div style="margin-top:34px"><a class="next-card rv" href="#/">${pic('complete')}<span><span class="kicker">The end of the journey</span><b>Back to home</b><small>May Allah accept it from you</small></span><span class="arr">→</span></a></div>`}`;
  }

  function counterHub() {
    const st = k => S[k].length === 0 ? 'Not started' : S[k].length >= 7 ? 'Complete' : `${S[k].length} of 7`;
    return `<section class="intro" style="margin-top:0"><p class="kicker">Counter</p><h1>Count your<em>rounds</em></h1>
        <p class="lede">It is easy to lose count in a crowd. Tap once at the end of each circuit or length. Your count stays on your phone, even if the screen locks or you close the app.</p></section>
      ${orn()}
      <div class="hub">
        <a class="rv" href="#/tawaf">${pic('tawaf')}<span class="state">${st('tawaf')}</span><span><b>Tawaf</b><small>Seven circuits around the Kaaba</small></span></a>
        <a class="rv" href="#/sai">${pic('sai')}<span class="state">${st('sai')}</span><span><b>Sa’ee</b><small>Seven lengths, Safa to Marwah</small></span></a>
      </div>${signoff()}`;
  }

  // after a reload the 3-second guard is rebuilt from the last saved tap, so a reload can't sneak in a double count
  let lockedUntil = Math.max(0, ...S.tawaf.slice(0, 6), ...S.sai.slice(0, 6)) + LOCK_MS, justCounted = null;
  if (lockedUntil > Date.now()) setTimeout(() => render(), lockedUntil - Date.now() + 50);
  function counter(kind) {
    const T = kind === 'tawaf', arr = S[kind], n = Math.min(arr.length, 7), c = n + 1;
    const just = justCounted === kind;
    const last = arr[arr.length - 1];
    const stale = n > 0 && n < 7 && Date.now() - last > STALE_MS && S.staleOk[kind] !== last;
    const locked = Date.now() < lockedUntil && n < 7;
    const to = c % 2 === 1 ? 'Marwah' : 'Safa', from = to === 'Marwah' ? 'Safa' : 'Marwah';
    const name = T ? 'tawaf' : 'sa’ee', unit = T ? 'circuit' : 'length';
    const btn = n >= 7 ? '' : locked
      ? `<button class="count-btn locked" data-count="${kind}" aria-disabled="true"><b>✓ ${unit[0].toUpperCase() + unit.slice(1)} ${n} counted</b><span>Ready again in a moment</span></button>`
      : T ? `<button class="count-btn" data-count="tawaf"><b>Back at the Black Stone</b><span>Tap to count circuit ${c}</span></button>`
          : `<button class="count-btn" data-count="sai"><b>I’ve reached ${to}</b><span>Tap to count length ${c}</span></button>`;
    const complete = n >= 7 ? `<div class="complete-msg">${T ? '' : '<div class="tickmark"></div>'}<h2>${T ? 'Tawaf' : 'Sa’ee'} complete</h2><p>Alhamdulillah. All seven ${unit}s counted${T ? '' : ', finishing at Marwah'}.</p></div>` : '';
    const visual = T ? ringSvg(n, { just }) + complete
      : complete + (n >= 7 ? '' : `<div class="sai-head"><span class="k">Length</span><span class="num${just ? ' pop' : ''}">${c}<small> of 7</small></span><span class="dir">${from} <span aria-hidden="true">→</span> ${to}</span></div>`) + trackSvg(n);
    const log = arr.length ? `<ol class="log" aria-label="Times counted">${arr.map((t, i) => `<li><b>${i + 1}</b>${time(t)}</li>`).join('')}</ol>` : '';
    const wake = 'wakeLock' in navigator && n < 7 ? `<p class="wake">${S.wake ? 'The screen stays on while you count.' : 'The screen may lock while you count.'} <button class="linkish" data-wake-toggle>${S.wake ? 'Let it lock' : 'Keep it on'}</button></p>` : '';
    return `<a class="back" href="#/step/${kind}">‹ ${T ? 'Tawaf' : 'Sa’ee'}, step by step</a>
      <div class="counter-top"><div><p class="kicker">Counter</p><h1>${T ? 'Tawaf' : 'Sa’ee'}</h1></div>
        <a class="switch-to" href="#/${T ? 'sai' : 'tawaf'}">${T ? 'Sa’ee' : 'Tawaf'} →</a></div>
      ${stale ? `<div class="banner" role="alert"><b>Is this the same ${name}?</b> This count (${n} of 7) was last updated ${when(last)}.
        <div class="row"><button class="btn" data-stale-ok="${kind}">Yes, carry on</button><button class="btn" data-reset="${kind}" data-noconfirm>Start again</button></div></div>` : ''}
      <section class="stage">
        ${visual}${btn}${log}
        <div class="tools">
          <button class="btn" data-undo="${kind}"${n === 0 ? ' disabled' : ''}>Undo last</button>
          <button class="btn" data-reset="${kind}"${n === 0 ? ' disabled' : ''}>Start again</button>
        </div>${wake}
      </section>
      <div class="page">${n >= 7 ? afterHtml(kind) : nowHtml(kind, n)}<p class="disclaimer">${esc(C.disclaimer)}</p></div>`;
  }

  const li = (t, who, dua, extra) => shows(who) ? `<li>${pill(who)}${esc(t)}${extra || ''}${dua ? duaCard(dua) : ''}</li>` : '';
  const secH = (no, h) => `<div class="sec-h"><span class="no">${no}</span><h2>${h}</h2></div>`;
  function nowHtml(kind, n) {
    const c = n + 1;
    if (kind === 'tawaf') {
      const lost = stageById('tawaf').sections.find(s => s.h === 'Lost count?').items[0].t;
      return `<section class="sec">${secH(two(c), n === 0 ? 'Before you begin' : `In circuit ${c}`)}<ul class="list">
        ${n === 0 ? li('Right shoulder uncovered (idtiba’) for this tawaf only.', 'b') + li('Start in line with the Black Stone: the brown line on the floor and the green light on the wall. Face it, touch it if easy, otherwise raise your right hand and say:', null, 'blackStone') : ''}
        ${li(c <= 3 ? 'Raml in this circuit: brisk, short steps, if the crowd allows.' : 'Walk normally in this circuit (raml is only for the first 3).', 'b')}
        ${li('Kaaba on your left. Stay outside al-Hijr, the semicircular wall.')}
        ${li('Yemeni corner: touch it with your right hand if it is easy. Don’t kiss it or gesture at it from a distance.')}
        ${li('Between the Yemeni corner and the Black Stone:', null, 'yemeni')}
        ${li(`Back at the Black Stone: raise your right hand, say Allāhu akbar, then tap the button${c === 7 ? '. That completes your tawaf.' : '.'}`)}
        ${li('There is no set dua for each circuit. Use your own words, in any language.')}
      </ul><details class="inline"><summary>Lost count?</summary><p>${esc(lost)}</p></details></section>`;
    }
    const to = c % 2 === 1 ? 'Marwah' : 'Safa';
    const safaFirst = n === 0 ? `<details class="more-sec" open><summary>At Safa, before you set off</summary><ul class="list steps">
        ${li('Climb Safa and recite:', null, 'safaVerse')}${li('Then say:', null, 'abdau')}
        ${li('Face the Kaaba, raise your hands in dua (not as for prayer) and say this three times, with your own dua between each:', null, 'safaDhikr')}</ul></details>${orn()}` : '';
    return `${safaFirst}<section class="sec">${secH(two(c), `Length ${c}<em>${c % 2 === 1 ? 'Safa to Marwah' : 'Marwah to Safa'}</em>`)}<ul class="list">
        ${li('Jog lightly between the two green lights.', 'b')}${li('Walk normally between the green lights.', 's')}
        ${li('Make any dua or dhikr, in any language.')}
        ${c < 7 ? li(`When you reach ${to}: face the Kaaba, raise your hands and repeat the dhikr with your own duas (the verse is only for the start). Then tap the button.`) : li('This is the last length. Tap the button when you reach Marwah: your sa’ee is then complete.')}
      </ul><details class="inline"><summary>A supplication some say during sa’ee</summary>${duaCard('ibnMasud')}</details>
      <details class="inline"><summary>The dhikr for Safa and Marwah</summary>${duaCard('safaDhikr')}</details></section>`;
  }
  function afterHtml(kind) {
    if (kind === 'tawaf') {
      const sec = stageById('tawaf').sections.find(s => s.h === 'After the 7 circuits');
      return `<section class="sec">${secH('✓', 'What to do<em>now</em>')}<ul class="list steps">${sec.items.map(it => li(it.t, it.who, it.dua)).join('')}</ul>
        <div class="actions"><a class="btn btn-gold btn-block" href="#/sai">Go to the sa’ee counter <span class="arr">→</span></a></div></section>`;
    }
    return `<section class="sec">${secH('✓', 'What to do<em>now</em>')}<p>The last step is cutting the hair. Then your Umrah is complete.</p>
      <div class="actions"><a class="btn btn-gold btn-block" href="#/step/hair">Cutting the hair <span class="arr">→</span></a></div></section>`;
  }

  function duas() {
    return `${hero('duas')}
      <section class="intro"><p class="kicker">Duas</p><h1>What to say,<em>and when</em></h1>
        <p class="lede">In the order you will need them on the journey.</p></section>
      ${orn()}
      <div class="group rv" style="margin-bottom:26px"><label class="item switch"><span>Show the Arabic in English letters<small>Quran verses always show the Arabic and the English meaning only.</small></span><input type="checkbox" data-translit${S.translit ? ' checked' : ''}></label></div>
      <div class="dua-list">${C.duaOrder.map(id => duaCard(id, { full: true })).join('')}</div>${signoff()}`;
  }
  function duaOne(id) {
    const d = C.duas[id]; if (!d) return null;
    const i = C.duaOrder.indexOf(id), prev = C.duaOrder[i - 1], nx = C.duaOrder[i + 1];
    return `<a class="back" href="#/duas">‹ All duas</a>
      <article class="dua-solo">${star('orn-top')}<h1>${esc(d.title)}</h1><p class="when">${esc(d.when)}</p>
        <p class="ar" lang="ar" dir="rtl">${esc(d.ar)}</p>
        ${!d.quran && d.tr && S.translit ? `<p class="tr">${esc(d.tr)}</p>` : ''}
        <p class="en">“${esc(d.en)}”</p>
        ${d.ref || d.src ? `<p class="src">${esc(d.ref || d.src)}</p>` : ''}
        ${d.note ? `<p class="note">${esc(d.note)}</p>` : ''}</article>
      ${i >= 0 ? `<div class="row pad" style="margin-top:22px">${prev ? `<a class="btn" href="#/dua/${prev}">‹ Previous</a>` : ''}${nx ? `<a class="btn" href="#/dua/${nx}">Next dua <span class="arr">→</span></a>` : ''}</div>` : ''}
      <p class="disclaimer">${esc(C.disclaimer)}</p>`;
  }

  function packing() {
    const [d, t] = packTotal();
    let no = 0;
    return `${hero('packing', 'short')}
      <section class="intro"><p class="kicker">Packing list</p><h1>${d === t ? 'All packed.' : 'Ready the bag,'}<em>${d === t ? 'Bismillah.' : 'one thing at a time'}</em></h1>
        <p class="lede">Tick things off as they go in the bag.${S.profile === 'both' ? '' : ' Showing the list for ' + (S.profile === 'b' ? 'brothers' : 'sisters') + '.'}</p></section>
      <div class="page">
        <div class="pack-head">${progressRing(d, t)}<span><b>${d} of ${t} packed</b><small>${d === t ? 'Everything is in the bag.' : `${t - d} still to go`}</small></span></div>
        ${C.packing.map((g, gi) => shows(g.who) ? `<section class="sec">${secH(two(++no), esc(g.h))}<ul class="list todo">${g.items.map((it, ii) => `<li><label class="check"><input type="checkbox" data-pack="${gi}.${ii}"${S.pack[gi + '.' + ii] ? ' checked' : ''}><span>${esc(it)}</span></label></li>`).join('')}</ul></section>` : '').join('')}
        <div class="actions"><button class="btn btn-block" data-untick-pack${d === 0 ? ' disabled' : ''}>Untick everything</button></div>
      </div>`;
  }

  function mistakes() {
    const list = C.mistakes.filter(m => shows(m.who));
    return `${hero('mistakes', 'short')}
      <section class="intro"><p class="kicker">Before you go</p><h1>Mistakes<em>to avoid</em></h1>
        <p class="lede">The ${list.length} most common, and how to avoid each one. Read them once before you travel, and again in Makkah.</p></section>
      <div class="page"><ol class="mlist">${list.map((m, i) => `<li><span class="n">${two(i + 1)}</span><b>${pill(m.who)}${esc(m.h)}</b><p>${esc(m.t)}</p></li>`).join('')}</ol>
        <p class="disclaimer">${esc(C.disclaimer)}</p></div>`;
  }

  let installEvent = null, offlineReady = false;
  function more() {
    const seg = (attr, opts, cur) => `<div class="seg-ctl" role="group">${opts.map(([v, l]) => `<button ${attr}="${v}" aria-pressed="${String(v) === String(cur)}">${l}</button>`).join('')}</div>`;
    let install;
    if (standalone) install = '<p style="margin:0">Rafaqah is on your home screen. ✓</p>';
    else if (installEvent) install = '<button class="btn btn-gold btn-block" data-install>Add Rafaqah to my home screen</button>';
    else if (isIOS) install = '<p style="margin:0">On iPhone: open this page in Safari, tap the Share button (the square with an arrow), then <b>Add to Home Screen</b>.</p>';
    else install = '<p style="margin:0">Open your browser menu (⋮) and choose <b>Install app</b> or <b>Add to Home screen</b>.</p>';
    const offline = !/^https?:$/.test(location.protocol) ? '' : offlineReady
      ? '<p class="small" style="color:var(--ok);margin:12px 0 0">✓ Saved on this phone. It works without a signal.</p>'
      : '<p class="small muted" style="margin:12px 0 0">Saving for use without a signal…</p>';
    return `${hero('more', 'short')}
      <section class="intro"><p class="kicker">More</p><h1>Make it<em>yours</em></h1><p class="lede">Set Rafaqah up the way that suits you.</p></section>
      ${orn()}
      <p class="gh">I am a</p><div class="group"><div class="body">${seg('data-profile', [['b', 'Brother'], ['s', 'Sister'], ['both', 'Show both']], S.profile)}</div></div>
      <p class="gh">Text size</p><div class="group"><div class="body">${seg('data-scale', SCALES, S.scale)}</div></div>
      <p class="gh">Options</p><div class="group">
        <label class="item switch"><span>Show the Arabic in English letters<small>Never shown for Quran verses.</small></span><input type="checkbox" data-translit${S.translit ? ' checked' : ''}></label>
        ${'wakeLock' in navigator ? `<label class="item switch"><span>Keep the screen on while counting<small>Only on the counter screens.</small></span><input type="checkbox" data-wake${S.wake ? ' checked' : ''}></label>` : ''}
      </div>
      <p class="gh">On your phone</p><div class="group"><div class="body">${install}${offline}</div></div>
      <p class="gh">Also in the app</p><div class="group"><a class="item" href="#/packing">The packing list</a><a class="item" href="#/mistakes">Mistakes to avoid</a><a class="item" href="#/duas">All the duas</a></div>
      ${orn()}
      <section class="about rv"><div class="in"><div class="about-brand"><span class="medal">${logo(50)}</span><span class="wm">Rafaqah<small>Kits &amp; Gifts</small></span></div><h3>About Rafaqah</h3>
        <p>Rafaqah means companionship. This app is a friend for the journey: the steps in order, what to say, and a counter for the day itself.</p>
        <p>Umrah kits, planners and gifts: <a href="https://rafaqah.com" target="_blank" rel="noopener">rafaqah.com</a></p>
        <p class="small" style="margin:0">Questions or corrections: <a href="mailto:hello@rafaqah.com">hello@rafaqah.com</a></p></div></section>
      <p class="gh" style="margin-top:34px">Start fresh</p><div class="group"><div class="body"><p class="small muted">Clears your ticks, counts and packing list. Your settings stay.</p>
        <button class="btn btn-block btn-danger" data-clear>Clear my progress</button></div></div>
      ${signoff(`<p style="margin-top:8px">Version ${esc(C.version)}</p>`)}`;
  }

  /* ---------- router ---------- */
  let current = '';
  const TITLES = { home: 'Home', steps: 'Steps', counter: 'Counter', tawaf: 'Tawaf counter', sai: 'Sa’ee counter', duas: 'Duas', dua: 'Dua', packing: 'Packing list', mistakes: 'Mistakes to avoid', more: 'More', step: 'Step', welcome: 'Welcome' };
  const TAB = { home: 'home', steps: 'steps', step: 'steps', mistakes: 'steps', counter: 'counter', tawaf: 'counter', sai: 'counter', duas: 'duas', dua: 'duas', packing: 'more', more: 'more' };
  function render() {
    const [name0 = '', arg = ''] = location.hash.replace(/^#\/?/, '').split('/');
    let name = name0 || 'home', html;
    if (!S.profile && name !== 'more') name = 'welcome';
    switch (name) {
      case 'welcome': html = welcome(); break;
      case 'home': html = home(); break;
      case 'steps': html = steps(); break;
      case 'step': html = step(arg); break;
      case 'counter': html = counterHub(); break;
      case 'tawaf': case 'sai': html = counter(name); break;
      case 'duas': html = duas(); break;
      case 'dua': html = duaOne(arg); break;
      case 'packing': html = packing(); break;
      case 'mistakes': html = mistakes(); break;
      case 'more': html = more(); break;
    }
    if (html == null) { location.replace('#/'); return; }
    const key = name + ':' + arg, same = key === current, y = window.scrollY;
    const hadFocus = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.count;
    view.innerHTML = html;
    current = key;
    justCounted = null;
    document.title = (name === 'step' && stageById(arg) ? stageById(arg).title : name === 'dua' ? C.duas[arg].title : TITLES[name]) + ' · Rafaqah';
    document.body.classList.toggle('is-welcome', name === 'welcome');
    document.body.dataset.page = name;
    document.body.dataset.hero = view.querySelector('.hero, .welcome') ? '1' : '0';
    document.querySelectorAll('.tabs a').forEach(a => { if (a.dataset.tab === TAB[name]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    view.querySelectorAll('img').forEach(img => {
      const done = () => img.classList.add('is-loaded');
      if (img.complete && img.naturalWidth) done(); else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
    });
    if (same) window.scrollTo(0, y);
    else {
      window.scrollTo(0, 0); view.focus({ preventScroll: true });
      view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter');
      clearTimeout(render.t); render.t = setTimeout(() => view.classList.remove('enter'), 1600);
    }
    reveal(same);
    onScroll();
    const rail = view.querySelector('.rail'), dots = view.querySelectorAll('.rail-hint i');
    if (rail && dots.length) rail.addEventListener('scroll', () => {   // the little dots follow the swipe
      const w = rail.firstElementChild.getBoundingClientRect().width + 14;
      const at = Math.min(dots.length - 1, Math.round(rail.scrollLeft / w));
      dots.forEach((d, i) => d.classList.toggle('on', i === at));
    }, { passive: true });
    if (hadFocus) { const b = view.querySelector('[data-count]'); if (b) b.focus({ preventScroll: true }); }
    barNote(name);
    wantWake(name === 'tawaf' || name === 'sai');
  }
  function barNote(name) {
    const el = document.getElementById('barNote');
    const live = ['tawaf', 'sai'].find(k => S[k].length > 0 && S[k].length < 7);
    if (live && name !== live) { el.hidden = false; el.href = '#/' + live; el.textContent = `${live === 'tawaf' ? 'Tawaf' : 'Sa’ee'} ${S[live].length}/7`; }
    else el.hidden = true;
  }

  /* ---------- gentle motion ---------- */
  const io = !reduceMotion && 'IntersectionObserver' in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .06 })
    : null;
  if (io) document.documentElement.classList.add('anim');
  function reveal(same) {
    const els = view.querySelectorAll('.rv');
    if (!io || same) { els.forEach(el => el.classList.add('in')); return; }
    io.disconnect();
    els.forEach((el, i) => { el.style.transitionDelay = el.closest('.path, .hub') ? `${Math.min(i, 6) * 60}ms` : ''; io.observe(el); });
  }
  function onScroll() { document.body.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  (function sky() {   // a few stars that twinkle, in the same places every time
    const el = document.querySelector('.sky'); if (!el) return;
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    el.innerHTML = Array.from({ length: 22 }, () => `<i style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 100).toFixed(1)}%;--d:${(3 + rnd() * 5).toFixed(1)}s;--dl:${(rnd() * 5).toFixed(1)}s;transform:scale(${(.6 + rnd() * .9).toFixed(2)})"></i>`).join('');
  })();

  /* ---------- keep the screen on while counting ---------- */
  let wakeLock = null, wakeBusy = false;
  async function wantWake(on) {
    if (!('wakeLock' in navigator) || wakeBusy) return;
    wakeBusy = true;
    try {
      if (on && S.wake && document.visibilityState === 'visible') {
        if (!wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
      } else if (wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch (e) { wakeLock = null; } finally { wakeBusy = false; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { const n = current.split(':')[0]; wantWake(n === 'tawaf' || n === 'sai'); render(); } });

  /* ---------- actions ---------- */
  function count(kind) {
    if (Date.now() < lockedUntil || S[kind].length >= 7) return;
    S[kind].push(Date.now()); save();
    const n = S[kind].length, unit = kind === 'tawaf' ? 'Circuit' : 'Length';
    if (n >= 7) { buzz([60, 80, 60, 80, 120]); say(`${kind === 'tawaf' ? 'Tawaf' : 'Sa’ee'} complete. All 7 counted.`); }
    else { buzz(40); say(`${unit} ${n} counted. Now on ${unit.toLowerCase()} ${n + 1}.`); lockedUntil = Date.now() + LOCK_MS; setTimeout(render, LOCK_MS + 50); }
    justCounted = kind;
    render();
  }
  view.addEventListener('click', e => {
    const t = e.target.closest('button, [data-profile]'); if (!t) return;
    const d = t.dataset;
    if (d.count) count(d.count);
    else if (d.undo) { S[d.undo].pop(); lockedUntil = 0; save(); toast(`Undone. You are on ${d.undo === 'tawaf' ? 'circuit' : 'length'} ${S[d.undo].length + 1}.`); render(); }
    else if (d.reset) { if ('noconfirm' in d || confirm(`Start the ${d.reset === 'tawaf' ? 'tawaf' : 'sa’ee'} count again from zero?`)) { S[d.reset] = []; delete S.staleOk[d.reset]; lockedUntil = 0; save(); render(); } }
    else if (d.staleOk) { S.staleOk[d.staleOk] = S[d.staleOk][S[d.staleOk].length - 1]; save(); render(); }
    else if (d.profile) { S.profile = d.profile; save(); render(); }
    else if (d.scale) { S.scale = Number(d.scale); applyScale(); save(); render(); }
    else if (d.stageDone) {
      const id = d.stageDone; S.stages[id] = !S.stages[id]; save();
      if (S.stages[id]) { const nx = C.stages[C.stages.indexOf(stageById(id)) + 1]; toast('Step done. Alhamdulillah.'); location.hash = nx ? '#/step/' + nx.id : '#/'; }
      render();
    }
    else if ('wakeToggle' in d) { S.wake = !S.wake; save(); render(); }
    else if ('untickPack' in d) { if (confirm('Untick everything on the packing list?')) { S.pack = {}; save(); render(); } }
    else if ('install' in d && installEvent) { installEvent.prompt(); installEvent.userChoice.finally(() => { installEvent = null; render(); }); }
    else if ('clear' in d) { if (confirm('Clear all your ticks, counts and packing list? This cannot be undone.')) { Object.assign(S, { ticks: {}, stages: {}, pack: {}, tawaf: [], sai: [], staleOk: {} }); save(); toast('Progress cleared.'); render(); } }
  });
  view.addEventListener('change', e => {
    const t = e.target, d = t.dataset;
    if (d.tick) { S.ticks[d.tick] = t.checked; if (!t.checked) delete S.ticks[d.tick]; save(); }
    else if (d.pack) { if (t.checked) S.pack[d.pack] = true; else delete S.pack[d.pack]; save(); render(); }
    else if ('translit' in d) { S.translit = t.checked; save(); render(); }
    else if ('wake' in d) { S.wake = t.checked; save(); render(); }
  });

  function applyScale() { document.documentElement.style.setProperty('--scale', S.scale || 1); }

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; if (current.startsWith('more')) render(); });
  window.addEventListener('hashchange', render);
  window.addEventListener('storage', e => { if (e.key === KEY) { Object.assign(S, load()); render(); } });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
    navigator.serviceWorker.ready.then(() => { offlineReady = true; if (current.startsWith('more')) render(); });
    if (standalone && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }

  applyScale();
  render();
})();
