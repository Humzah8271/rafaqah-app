/* Rafaqah app: screens, counters and saved progress. All wording about Umrah is in content.js.
   v2 (1 Dec 2026): short and sweet wording; Help tab (translator, Arabic phrases with audio, My card);
   app languages (Google Translate, like rafaqah.com); prayer times; dua list; how-to videos;
   packing list unlocked with the code from the Umrah Packing Checklist email.
   The counting, saving and religious wording rules are unchanged. */
(() => {
  'use strict';
  const C = window.RQ;
  const KEY = 'rafaqah-app-v1';
  const DEFAULTS = { profile: null, scale: 1, translit: true, wake: true, ticks: {}, stages: {}, pack: {}, tawaf: [], sai: [], staleOk: {},
    city: 'makkah', tfrom: '', tto: 'ar', card: {}, requests: [], unlock: {}, phG: 0, instHide: 0 };
  const SCALES = [[1, 'Normal'], [1.15, 'Large'], [1.3, 'Larger']];
  const STALE_MS = 6 * 3600e3;   // a count older than this gets a "still the same one?" check
  const LOCK_MS = 3000;          // ignore a second tap this soon after a count (stops double counts)
  /* Unlock codes: only SHA-256 of each code (capitals and digits only) is kept here. The codes are in
     "Unlock codes (private).txt" and in the email for the matching product on rafaqah.com. */
  const UNLOCKS = { pack: ['472fa82d52d3c7f66d54da177e160344dfb34f072232568eb51d27c17e45c50e'] };
  const SHOP_PACK = 'https://rafaqah.com/products/umrah-packing-checklist';
  const SHOP_KITS = 'https://rafaqah.com/pages/kits', APP_URL = 'https://app.rafaqah.com/';
  const view = document.getElementById('view');
  const LOGO = document.querySelector('.brand .logo-mark').outerHTML;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Pictures (art folder): all made for the app on kie.ai, 1 Dec 2026, in the rafaqah.com style. */
  const ART = { welcome: 'welcome', prepare: 'prepare', ihram: 'ihram', arrive: 'arrive', tawaf: 'tawaf', sai: 'sai', hair: 'hair', complete: 'complete',
    duas: 'duas', packing: 'packing', mistakes: 'mistakes', journey: 'journey', more: 'more', phrases: 'phrases' };
  const artSrc = k => `art/${ART[k] || 'welcome'}.webp`;

  /* ---------- languages (same list as the rafaqah.com language button) ---------- */
  const LANGS = [['en', 'English', 'English'], ['ar', 'العربية', 'Arabic'], ['ur', 'اردو', 'Urdu'], ['bn', 'বাংলা', 'Bengali'], ['tr', 'Türkçe', 'Turkish'],
    ['ms', 'Bahasa Melayu', 'Malay'], ['id', 'Bahasa Indonesia', 'Indonesian'], ['fr', 'Français', 'French'], ['es', 'Español', 'Spanish'], ['de', 'Deutsch', 'German'],
    ['so', 'Soomaali', 'Somali'], ['hi', 'हिन्दी', 'Hindi'], ['zh-CN', '简体中文', 'Chinese (Simplified)'], ['zh-TW', '繁體中文', 'Chinese (Traditional)'], ['ru', 'Русский', 'Russian'],
    ['fa', 'فارسی', 'Persian'], ['ps', 'پښتو', 'Pashto'], ['ha', 'Hausa', 'Hausa'], ['sw', 'Kiswahili', 'Swahili'], ['nl', 'Nederlands', 'Dutch'], ['it', 'Italiano', 'Italian'],
    ['pt', 'Português', 'Portuguese'], ['pa', 'ਪੰਜਾਬੀ', 'Punjabi'], ['gu', 'ગુજરાતી', 'Gujarati'], ['ta', 'தமிழ்', 'Tamil'], ['te', 'తెలుగు', 'Telugu'], ['mr', 'मराठी', 'Marathi'],
    ['ml', 'മലയാളം', 'Malayalam'], ['ne', 'नेपाली', 'Nepali'], ['si', 'සිංහල', 'Sinhala'], ['sd', 'سنڌي', 'Sindhi'], ['dv', 'ދިވެހި', 'Dhivehi'], ['ja', '日本語', 'Japanese'],
    ['ko', '한국어', 'Korean'], ['th', 'ไทย', 'Thai'], ['vi', 'Tiếng Việt', 'Vietnamese'], ['tl', 'Filipino', 'Filipino'], ['my', 'မြန်မာ', 'Burmese'], ['km', 'ខ្មែរ', 'Khmer'],
    ['pl', 'Polski', 'Polish'], ['uk', 'Українська', 'Ukrainian'], ['ro', 'Română', 'Romanian'], ['el', 'Ελληνικά', 'Greek'], ['cs', 'Čeština', 'Czech'], ['hu', 'Magyar', 'Hungarian'],
    ['sv', 'Svenska', 'Swedish'], ['no', 'Norsk', 'Norwegian'], ['da', 'Dansk', 'Danish'], ['fi', 'Suomi', 'Finnish'], ['sq', 'Shqip', 'Albanian'], ['bs', 'Bosanski', 'Bosnian'],
    ['az', 'Azərbaycanca', 'Azerbaijani'], ['uz', 'Oʻzbekcha', 'Uzbek'], ['kk', 'Қазақша', 'Kazakh'], ['ky', 'Кыргызча', 'Kyrgyz'], ['tg', 'Тоҷикӣ', 'Tajik'], ['tk', 'Türkmençe', 'Turkmen'],
    ['am', 'አማርኛ', 'Amharic'], ['yo', 'Yorùbá', 'Yoruba']];
  const RTL = /^(ar|ur|fa|ps|sd|dv|he|yi|ug|ckb)$/;
  const lang = c => LANGS.find(l => l[0] === c) || LANGS[0];
  function readLang() {   // the same cookie the Google Translate page widget uses (shared with rafaqah.com)
    const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/;]*\/([^;]+)/);
    const c = m ? decodeURIComponent(m[1]) : 'en';
    return LANGS.some(l => l[0] === c) ? c : 'en';
  }
  function writeLang(code) {
    const h = location.hostname, parts = h.split('.'), past = '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    const doms = ['', h, '.' + h]; if (parts.length > 2) doms.push('.' + parts.slice(-2).join('.'));
    doms.forEach(d => { document.cookie = 'googtrans=; path=/' + (d ? '; domain=' + d : '') + past; });
    if (code !== 'en') {
      document.cookie = `googtrans=/en/${code}; path=/; max-age=31536000; SameSite=Lax`;
      if (parts.length > 2) document.cookie = `googtrans=/en/${code}; path=/; max-age=31536000; SameSite=Lax; domain=.${parts.slice(-2).join('.')}`;
    }
  }
  const LANG = readLang(), TRANSLATING = LANG !== 'en';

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
        base.requests = Array.isArray(v.requests) ? v.requests.filter(r => r && typeof r.n === 'string').slice(0, 300) : [];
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
  function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 2800); }
  const countLabel = kind => { const n = S[kind].length; return n === 0 ? 'Not started' : n >= 7 ? 'Complete' : `${n} of 7 ${kind === 'tawaf' ? 'circuits' : 'lengths'}`; };
  const packTotal = () => { let t = 0, d = 0; C.packing.forEach((g, gi) => { if (!shows(g.who)) return; g.items.forEach((_, ii) => { t++; if (S.pack[gi + '.' + ii]) d++; }); }); return [d, t]; };
  const lower = s => s.charAt(0).toLowerCase() + s.slice(1);
  const sha256 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');

  /* small pieces of decoration */
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1"><rect x="5.5" y="5.5" width="13" height="13"/><rect x="5.5" y="5.5" width="13" height="13" transform="rotate(45 12 12)"/></g><circle cx="12" cy="12" r="1.7" fill="currentColor"/></svg>';
  const star = cls => STAR.replace('<svg ', `<svg class="${cls}" `);
  const orn = () => `<div class="orn" aria-hidden="true">${STAR}</div>`;
  const pic = (k, eager) => `<img src="${artSrc(k)}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const hero = (k, mod = '') => `<figure class="hero ${mod}">${pic(k, true)}</figure>`;
  const logo = size => LOGO.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
  const signoff = (extra = '') => `<footer class="signoff rv">${logo(44)}<span class="wm">Rafaqah<small>Kits &amp; Gifts</small></span><p>${esc(C.disclaimer)}</p>${extra}</footer>`;
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3.5" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    swap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h12l-3.5-3.5M17 17H5l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    card: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 15.5c.6-1.3 1.5-2 2.5-2s1.9.7 2.5 2M14 10h4.5M14 13.5h3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    share: '<svg class="ico-in" viewBox="0 0 24 24" aria-label="Share"><path d="M12 3.5v11M8 7l4-3.5L16 7M7.5 10.5H6a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 6 20.5h12a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5h-1.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    addsq: '<svg class="ico-in" viewBox="0 0 24 24" aria-label="Add"><rect x="4" y="4" width="16" height="16" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 8.5v7M8.5 12h7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    tick: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const UA = navigator.userAgent, isAndroid = /android/i.test(UA), iosSafari = isIOS && !/crios|fxios|edgios|opios|gsa\//i.test(UA);

  /* "More": a tap-to-open box for the longer explanation, closed to start with (Humzah, 6 Dec: short and sweet) */
  const moreBox = (text, cls = '', label = 'More') => `<details class="inline ${cls}"><summary>${esc(label)}</summary><p>${esc(text)}</p></details>`;
  function duaCard(id, opts = {}) {
    const d = C.duas[id]; if (!d) return '';
    const body = `<p class="ar" lang="ar" dir="rtl">${esc(d.ar)}</p>
      ${!d.quran && d.tr && S.translit ? `<p class="tr">${esc(d.tr)}</p>` : ''}
      <p class="en">“${esc(d.en)}”</p>
      ${d.ref || d.src ? `<p class="src">${esc(d.ref || d.src)}</p>` : ''}
      ${d.note ? moreBox(d.note, 'note') : ''}`;
    if (opts.full) return `<article class="dua dua-card rv">${star('orn-top')}<h3>${esc(d.title)}</h3><p class="when">${esc(d.when)}</p>${body}
      <a class="bigger" href="#/dua/${id}">Read it large</a></article>`;
    return `<div class="dua">${body}</div>`;
  }

  /* ---------- prayer times (Umm al-Qura method, worked out on the phone, no signal needed) ---------- */
  const CITIES = { makkah: { name: 'Makkah', lat: 21.4225, lng: 39.8262 }, madinah: { name: 'Madinah', lat: 24.4672, lng: 39.6111 } };
  const PRAYERS = [['fajr', 'Fajr'], ['dhuhr', 'Dhuhr'], ['asr', 'Asr'], ['maghrib', 'Maghrib'], ['isha', 'Isha']];
  const DEG = Math.PI / 180;
  const sn = d => Math.sin(d * DEG), cs = d => Math.cos(d * DEG), tn = d => Math.tan(d * DEG);
  const fix = (a, b) => ((a % b) + b) % b;
  function julian(y, m, d) { if (m <= 2) { y -= 1; m += 12; } const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5; }
  function sunPos(jd) {
    const D = jd - 2451545, g = fix(357.529 + .98560028 * D, 360), q = fix(280.459 + .98564736 * D, 360);
    const L = fix(q + 1.915 * sn(g) + .02 * sn(2 * g), 360), e = 23.439 - .00000036 * D;
    const RA = Math.atan2(cs(e) * sn(L), cs(L)) / DEG / 15;
    return { decl: Math.asin(sn(e) * sn(L)) / DEG, eqt: q / 15 - fix(RA, 24) };
  }
  function prayerTimes(city, y, m, d) {   // minutes after midnight, Saudi time (UTC+3)
    const { lat, lng } = CITIES[city], jd = julian(y, m, d) - lng / (15 * 24);
    const mid = t => fix(12 - sunPos(jd + t).eqt, 24);
    const at = (ang, t, ccw) => { const dc = sunPos(jd + t).decl; const T = Math.acos((-sn(ang) - sn(dc) * sn(lat)) / (cs(dc) * cs(lat))) / DEG / 15; return mid(t) + (ccw ? -T : T); };
    const asr = t => { const dc = sunPos(jd + t).decl; return at(-Math.atan(1 / (1 + tn(Math.abs(lat - dc)))) / DEG, t); };
    let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18 };
    for (let i = 0; i < 2; i++) { const p = k => t[k] / 24; t = { fajr: at(18.5, p('fajr'), true), sunrise: at(.833, p('sunrise'), true), dhuhr: mid(p('dhuhr')), asr: asr(p('asr')), maghrib: at(.833, p('maghrib')) }; }
    let ramadan = false;
    try { ramadan = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d, 12))) === '9'; } catch (e) {}
    const out = {};
    for (const k of Object.keys(t)) out[k] = Math.round((t[k] + 3 - lng / 15) * 60);
    out.isha = out.maghrib + (ramadan ? 120 : 90);
    return out;
  }
  const saudiNow = () => new Date(Date.now() + 3 * 3600e3);   // read with getUTC*
  const hm = min => { const h = Math.floor(min / 60) % 24, mm = String(min % 60).padStart(2, '0'); return `${(h + 11) % 12 + 1}:${mm}<small>${h < 12 ? 'am' : 'pm'}</small>`; };
  function ptInner() {
    const n = saudiNow(), now = n.getUTCHours() * 60 + n.getUTCMinutes();
    const t = prayerTimes(S.city, n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
    let next = PRAYERS.find(([k]) => t[k] > now), mins, nt;
    if (next) { nt = t[next[0]]; mins = nt - now; }
    else { const tm = new Date(n.getTime() + 864e5), t2 = prayerTimes(S.city, tm.getUTCFullYear(), tm.getUTCMonth() + 1, tm.getUTCDate()); next = PRAYERS[0]; nt = t2.fajr; mins = t2.fajr + 1440 - now; }
    const left = mins >= 60 ? `${Math.floor(mins / 60)} h ${mins % 60} min` : `${mins} min`;
    /* Short on purpose (6 Dec): just the next prayer. The city switch and all five times open with a tap. */
    return `<p class="kicker">Next prayer · ${CITIES[S.city].name}</p>
      <p class="pt-next"><b>${next[1]}</b><span class="pt-at">${hm(nt)}</span><span class="pt-in">in ${left}</span></p>
      <details class="pt-more"><summary>All prayer times</summary>
        <div class="pt-city" role="group" aria-label="City">${Object.entries(CITIES).map(([k, c]) => `<button data-city="${k}" aria-pressed="${S.city === k}">${c.name}</button>`).join('')}</div>
        <ol class="pt-list">${PRAYERS.map(([k, l]) => `<li class="${k === next[0] ? 'next' : t[k] <= now ? 'past' : ''}"><span>${l}</span><b>${hm(t[k])}</b></li>`).join('')}</ol>
        <p class="pt-foot">${CITIES[S.city].name} time ${hm(now)} · approximate, follow the adhan</p></details>`;
  }
  function paintPt(keepOpen) {   // redraw the prayer card; an open list stays open
    const el = view.querySelector('[data-pt]'); if (!el) return;
    const open = keepOpen || !!el.querySelector('details[open]');
    el.innerHTML = ptInner(); if (open) el.querySelector('details').open = true; protect(el);
  }
  setInterval(() => paintPt(false), 30000);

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
      <p class="lede">Steps, duas, counters and Arabic help. Works without a signal.</p>
      <div class="choices">
        <button class="btn btn-gold" data-profile="b">I’m a brother</button>
        <button class="btn btn-gold" data-profile="s">I’m a sister</button>
        <button class="btn btn-quiet" data-profile="both">Show me both</button>
      </div>
      <p class="fine">So we show the right steps. <button class="linkish" data-lang-open>Language: ${esc(lang(LANG)[1])}</button></p>
    </section>`;
  }

  function home() {
    const next = nextStage();
    const doneCount = C.stages.filter(s => S.stages[s.id]).length;
    const live = ['tawaf', 'sai'].find(k => S[k].length > 0 && S[k].length < 7);
    const [pd, pt] = packTotal();
    const starsRow = `<div class="stars" aria-label="${doneCount} of ${C.stages.length} steps done">${C.stages.map(s => `<i class="${S.stages[s.id] ? 'on' : next && s.id === next.id ? 'here' : ''}"></i>`).join('')}<span>${doneCount} of ${C.stages.length} steps</span></div>`;
    let head;
    if (!next) head = `<p class="kicker">All six steps</p><h1>Umrah complete.<em>Alhamdulillah.</em></h1><p class="lede">May Allah accept it from you.</p>`;
    else if (doneCount === 0) head = `<p class="kicker">Assalamu alaikum</p><h1>Your Umrah,<em>step by step</em></h1><p class="lede">Six simple steps. Begin when you’re ready.</p>`;
    else head = `<p class="kicker">Step ${two(next.n)} of ${two(C.stages.length)} · ${esc(next.tag)}</p><h1>Next,<em>${esc(next.title)}</em></h1><p class="lede">${esc(next.intro)}</p>`;
    const cta = next
      ? `<a class="btn btn-gold" href="#/step/${next.id}">${doneCount === 0 ? 'Begin' : 'Continue'} <span class="arr">→</span></a>`
      : `<a class="btn btn-gold" href="#/dua/acceptance">A dua for acceptance <span class="arr">→</span></a>`;
    /* Four big tiles, not eight (6 Dec). Videos, dua list and mistakes are on the Steps tab and in More. */
    const cards = [
      ['#/counter', 'tawaf', 'Counter', live ? `${S[live].length} of 7 counted` : 'Tawaf and sa’ee'],
      ['#/duas', 'duas', 'Duas', 'What to say'],
      ['#/help', 'phrases', 'Speak Arabic', 'Phrases and translate'],
      ['#/packing', 'packing', 'Packing list', S.unlock.pack ? `${pd} of ${pt} packed` : 'Unlock with your code']
    ];
    const pool = ['talbiyah', 'yemeni', 'acceptance', 'travel', 'enterMosque', 'ibnMasud', 'leaveMosque', 'intention', 'blackStone'];
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
    const tid = pool[day % pool.length], td = C.duas[tid];
    return `${hero(!next ? 'complete' : doneCount === 0 ? 'welcome' : next.id)}
      <section class="intro">${head}${starsRow}
        <div class="actions">${cta}</div>
      </section>
      ${live ? `<a class="resume rv" href="#/${live}"><span class="pulse"></span><span><b>Your ${live === 'tawaf' ? 'tawaf' : 'sa’ee'} is in progress</b><small>${S[live].length} of 7 counted · tap to carry on</small></span><span class="arr">→</span></a>` : ''}
      <section class="pt rv" data-pt>${ptInner()}</section>
      ${orn()}
      <div class="sh rv"><p class="kicker">Here for every step</p><h2>Your<em>companions</em></h2></div>
      <div class="duo tiles rv">${cards.map(([h, a, t, s]) => `<a href="${h}">${pic(a)}<span class="cap"><b>${esc(t)}</b><small>${esc(s)}</small></span></a>`).join('')}</div>
      ${orn()}
      <section class="today rv"><p class="kicker">Today’s dua</p><h3>${esc(td.title)}</h3>
        <p class="ar" lang="ar" dir="rtl">${esc(td.ar)}</p>${!td.quran && td.tr && S.translit ? `<p class="tr">${esc(td.tr)}</p>` : ''}
        <p class="en">“${esc(td.en)}”</p>${td.ref || td.src ? `<p class="src">${esc(td.ref || td.src)}</p>` : ''}
        <a href="#/dua/${tid}">Read it large</a></section>
      ${signoff()}`;
  }

  function steps() {
    const next = nextStage();
    return `${hero('journey', 'short')}
      <section class="intro"><p class="kicker">The journey</p><h1>Umrah in<em>six steps</em></h1>
        <p class="lede">Tap a step to see what to do.</p></section>
      ${orn()}
      <ol class="path">${C.stages.map(s => {
        const done = S.stages[s.id], here = next && s.id === next.id;
        return `<li class="rv${done ? ' done' : ''}${here ? ' here' : ''}"><a href="#/step/${s.id}">
          <span class="thumb">${pic(s.id)}</span>
          <span class="txt"><span class="no">${two(s.n)}</span><b>${esc(s.title)}</b><small>${esc(s.tag)}${done ? ' · done' : ''}</small>${here ? '<span class="here-tag">You are here</span>' : ''}</span>
          <span class="chev" aria-hidden="true">›</span></a></li>`;
      }).join('')}</ol>
      ${orn()}
      <div class="sh rv"><p class="kicker">Before you go</p><h2>Worth<em>a look</em></h2></div>
      <div class="duo rv"><a href="#/videos">${pic('journey')}<b>How-to videos</b></a><a href="#/mistakes">${pic('mistakes')}<b>Mistakes to avoid</b></a>
        <a href="#/packing">${pic('packing')}<b>Packing list</b></a><a href="#/requests">${pic('complete')}<b>My dua list</b></a></div>
      ${signoff()}`;
  }

  function itemHtml(st, si, ii, it, sec) {
    const key = `${st.id}.${si}.${ii}`;
    const text = pill(it.who) + esc(it.t);
    return `<li>${sec.todo ? `<label class="check"><input type="checkbox" data-tick="${key}"${S.ticks[key] ? ' checked' : ''}><span>${text}</span></label>` : `<span>${text}</span>`}
      ${it.more ? moreBox(it.more) : ''}
      ${it.dua ? (it.duaMore ? `<details class="inline"><summary>Show the dua</summary>${duaCard(it.dua)}</details>` : duaCard(it.dua)) : ''}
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
        <p class="lede">Tap once at the end of each round. Your count is saved.</p></section>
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
      /* Only what this circuit needs; the rest opens with "More tips" (6 Dec). */
      return `<section class="sec">${secH(two(c), n === 0 ? 'Before you begin' : `In circuit ${c}`)}<ul class="list">
        ${n === 0 ? li('Right shoulder uncovered (idtiba’) for this tawaf only.', 'b') + li('Start at the Black Stone. Touch it if easy, or raise your right hand and say:', null, 'blackStone') : ''}
        ${c <= 3 ? li('Walk briskly this circuit (raml), if the crowd allows.', 'b') : ''}
        ${li('Kaaba on your left. Stay outside the curved wall (al-Hijr).')}
        ${li('Between the Yemeni corner and the Black Stone:', null, 'yemeni')}
        ${li(`At the Black Stone: raise your right hand, say Allāhu akbar, then tap${c === 7 ? '. Tawaf done.' : '.'}`)}
      </ul><details class="more-sec tips"><summary>More tips</summary><ul class="list">
        ${n === 0 ? li('The Black Stone corner has a green light on the wall and a brown line on the floor.') : ''}
        ${c > 3 ? li('Walk normally now. Raml is only for the first 3 circuits.', 'b') : ''}
        ${li('Yemeni corner: touch it if easy. Don’t kiss or wave at it.')}
        ${li('No set dua per circuit. Use your own words.')}
        ${li(`Lost count? ${lost}`)}
      </ul></details></section>`;
    }
    const to = c % 2 === 1 ? 'Marwah' : 'Safa';
    /* Before length 1 the Safa duas are what you need right now, so they stay open as plain steps. */
    const safaFirst = n === 0 ? `<section class="sec">${secH('00', 'At Safa<em>before you set off</em>')}<ul class="list steps">
        ${li('Climb Safa and recite:', null, 'safaVerse')}${li('Then say:', null, 'abdau')}
        ${li('Face the Kaaba, raise your hands and say this 3 times:', null, 'safaDhikr')}</ul></section>${orn()}` : '';
    return `${safaFirst}<section class="sec">${secH(two(c), `Length ${c}<em>${c % 2 === 1 ? 'Safa to Marwah' : 'Marwah to Safa'}</em>`)}<ul class="list">
        ${li('Jog lightly between the green lights.', 'b')}${li('Walk normally between the green lights.', 's')}
        ${c < 7 ? li(`At ${to}: face the Kaaba, repeat the dhikr and make dua. Then tap.`) : li('Last length. Tap at Marwah to finish.')}
      </ul>${n === 0 || c >= 7 ? '' : `<details class="more-sec tips"><summary>The dhikr at ${to}</summary>${duaCard('safaDhikr')}</details>`}
      <details class="more-sec tips"><summary>Duas on the way</summary><p class="tip-p">Make any dua or dhikr. One that some say:</p>${duaCard('ibnMasud')}</details></section>`;
  }
  function afterHtml(kind) {
    if (kind === 'tawaf') {
      const sec = stageById('tawaf').sections.find(s => s.h === 'After the 7 circuits');
      return `<section class="sec">${secH('✓', 'What to do<em>now</em>')}<ul class="list steps">${sec.items.map(it => li(it.t, it.who, it.dua)).join('')}</ul>
        <div class="actions"><a class="btn btn-gold btn-block" href="#/sai">Go to the sa’ee counter <span class="arr">→</span></a></div></section>`;
    }
    return `<section class="sec">${secH('✓', 'What to do<em>now</em>')}<p>Last step: cutting the hair.</p>
      <div class="actions"><a class="btn btn-gold btn-block" href="#/step/hair">Cutting the hair <span class="arr">→</span></a></div></section>`;
  }

  function duas() {
    return `${hero('duas')}
      <section class="intro"><p class="kicker">Duas</p><h1>What to say,<em>and when</em></h1>
        <p class="lede">In the order you’ll need them.</p></section>
      ${orn()}
      <ol class="dlist">${C.duaOrder.map((id, i) => { const d = C.duas[id];   /* a short list; each dua opens on its own page (6 Dec) */
        return `<li class="rv"><a href="#/dua/${id}"><span class="no">${two(i + 1)}</span><span class="txt"><b>${esc(d.title)}</b><small>${esc(d.when)}</small></span><span class="chev" aria-hidden="true">›</span></a></li>`; }).join('')}</ol>
      ${signoff()}`;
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
        ${d.note ? moreBox(d.note, 'note') : ''}</article>
      ${!d.quran && d.tr ? `<div class="group" style="margin-top:22px"><label class="item switch"><span>Show English letters<small>Never shown for Quran verses.</small></span><input type="checkbox" data-translit${S.translit ? ' checked' : ''}></label></div>` : ''}
      ${i >= 0 ? `<div class="row pad" style="margin-top:22px">${prev ? `<a class="btn" href="#/dua/${prev}">‹ Previous</a>` : ''}${nx ? `<a class="btn" href="#/dua/${nx}">Next dua <span class="arr">→</span></a>` : ''}</div>` : ''}
      <p class="disclaimer">${esc(C.disclaimer)}</p>`;
  }

  function packing() {
    if (!S.unlock.pack) return packLock();
    const [d, t] = packTotal();
    let no = 0;
    return `${hero('packing', 'short')}
      <section class="intro"><p class="kicker">Packing list</p><h1>${d === t ? 'All packed.' : 'Ready the bag,'}<em>${d === t ? 'Bismillah.' : 'one thing at a time'}</em></h1>
        <p class="lede">Tick things off as they go in.</p></section>
      <div class="page">
        <div class="pack-head">${progressRing(d, t)}<span><b>${d} of ${t} packed</b><small>${d === t ? 'Everything is in the bag.' : `${t - d} still to go`}</small></span></div>
        ${C.packing.map((g, gi) => shows(g.who) ? `<section class="sec">${secH(two(++no), esc(g.h))}<ul class="list todo">${g.items.map((it, ii) => `<li><label class="check"><input type="checkbox" data-pack="${gi}.${ii}"${S.pack[gi + '.' + ii] ? ' checked' : ''}><span>${esc(it)}</span></label></li>`).join('')}</ul></section>` : '').join('')}
        <div class="actions"><button class="btn btn-block" data-untick-pack${d === 0 ? ' disabled' : ''}>Untick everything</button></div>
      </div>`;
  }
  function packLock() {
    const groups = C.packing.filter(g => shows(g.who));
    return `${hero('packing', 'short')}
      <section class="intro"><p class="kicker">Packing list</p><h1>Unlock your<em>packing list</em></h1>
        <p class="lede">It comes with the Umrah Packing Checklist. Your code is in its email.</p></section>
      <div class="page">
        <form class="lockbox" data-unlock="pack" autocomplete="off">
          <span class="lock-ico">${ICON.lock}</span>
          <label for="code" class="lock-l">Your code</label>
          <input id="code" name="code" class="notranslate" translate="no" autocapitalize="characters" spellcheck="false" placeholder="RQ-PACK-…" required>
          <p class="lock-err" data-lock-err hidden>That code didn’t work. Check it and try again.</p>
          <button class="btn btn-gold btn-block" type="submit">Unlock</button>
          <a class="btn btn-block" href="${SHOP_PACK}" target="_blank" rel="noopener">Get the checklist <span class="arr">→</span></a>
        </form>
        <ul class="lock-peek">${groups.map(g => `<li><span>${esc(g.h)}</span><small>${g.items.length} items</small>${ICON.lock}</li>`).join('')}</ul>
      </div>`;
  }

  function mistakes() {
    const list = C.mistakes.filter(m => shows(m.who));
    return `${hero('mistakes', 'short')}
      <section class="intro"><p class="kicker">Before you go</p><h1>Mistakes<em>to avoid</em></h1>
        <p class="lede">Read these once before you go.</p></section>
      <div class="page"><ol class="mlist">${list.map((m, i) => `<li><span class="n">${two(i + 1)}</span><b>${pill(m.who)}${esc(m.h)}</b><p>${esc(m.t)}</p></li>`).join('')}</ol>
        <p class="disclaimer">${esc(C.disclaimer)}</p></div>`;
  }

  /* ---------- Help: translator, Arabic phrases, My card ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let txText = '', txOut = '', txErr = '', txSeq = 0, txTimer = null, rec = null;
  const txFrom = () => S.tfrom || LANG;
  const txTo = () => { const f = txFrom(); return S.tto && S.tto !== f ? S.tto : f === 'ar' ? 'en' : 'ar'; };
  const opts = cur => LANGS.map(([c, n, e]) => `<option value="${c}"${c === cur ? ' selected' : ''}>${esc(n === e ? n : `${n} · ${e}`)}</option>`).join('');
  function txOutHtml() {
    if (txErr) return `<p class="tx-msg">${esc(txErr)}</p>`;
    if (!txOut) return `<p class="tx-msg">Your ${esc(lang(txTo())[2])} will appear here.</p>`;
    return `<p class="tx-res" lang="${txTo()}" dir="${RTL.test(txTo()) ? 'rtl' : 'ltr'}">${esc(txOut)}</p>`;
  }
  function help() {
    const g = S.phG, list = C.phrases.filter(p => g === -1 || p.g === g);
    const hasCard = Object.values(S.card || {}).some(v => v && String(v).trim());
    return `${hero('phrases', 'short')}
      <section class="intro"><p class="kicker">Help in Makkah</p><h1>Speak<em>Arabic</em></h1>
        <p class="lede">Translate anything, or use a ready phrase.</p></section>
      <section class="tx rv notranslate" translate="no" aria-label="Translator">
        <div class="tx-langs">
          <select data-tx-from aria-label="Translate from">${opts(txFrom())}</select>
          <button class="tx-swap" type="button" data-tx-swap aria-label="Swap languages">${ICON.swap}</button>
          <select data-tx-to aria-label="Translate to">${opts(txTo())}</select>
        </div>
        <div class="tx-in"><textarea data-tx-in rows="3" dir="auto" lang="${txFrom()}" placeholder="Type or speak here">${esc(txText)}</textarea>
          ${SR ? `<button class="tx-mic" type="button" data-tx-mic aria-label="Speak instead of typing">${ICON.mic}</button>` : ''}</div>
        <div class="tx-out" data-tx-out aria-live="polite">${txOutHtml()}</div>
        <div class="tx-btns"><button class="btn btn-gold" type="button" data-tx-show${txOut ? '' : ' disabled'}>Show it large</button><button class="btn" type="button" data-tx-speak${txOut ? '' : ' disabled'}>${ICON.play} Play</button></div>
        <p class="tx-foot">Needs a signal.</p>
      </section>
      ${orn()}
      <div class="sh rv"><p class="kicker">Works without a signal</p><h2>Arabic<em>phrases</em></h2></div>
      <div class="chips rv" role="group" aria-label="Topic">${C.phraseGroups.map((n, i) => `<button data-ph-g="${i}" aria-pressed="${g === i}">${esc(n)}</button>`).join('')}<button data-ph-g="-1" aria-pressed="${g === -1}">All</button></div>
      <ul class="phs">${list.map(p => `<li class="ph rv" data-ph="${p.id}"><p class="ph-en">${esc(p.en)}</p><p class="ph-ar" lang="ar" dir="rtl">${esc(p.ar)}</p><p class="ph-say">${esc(p.say)}</p>
        <div class="ph-btns"><button class="btn btn-gold btn-sm" type="button" data-ph-play="${p.id}" aria-pressed="false">${ICON.play}<span>Play</span></button><button class="btn btn-sm" type="button" data-ph-show="${p.id}">Show</button></div></li>`).join('')}</ul>
      ${orn()}
      <a class="mycard rv" href="#/card"><span class="mc-ico">${ICON.card}</span><span><b>My card</b><small>${hasCard ? 'Ready to show' : 'Your hotel and group, if you get lost'}</small></span><span class="arr">→</span></a>
      ${signoff()}`;
  }

  /* My card: details to show a guard, driver or hotel staff. Stays on this phone only. */
  const CARD = [['name', 'Your name', 'الاسم'], ['hotel', 'Hotel', 'الفندق'], ['address', 'Hotel area or address', 'العنوان'], ['room', 'Room', 'رقم الغرفة'],
    ['leader', 'Group leader', 'قائد المجموعة'], ['phone', 'Group leader’s phone', 'رقم الهاتف'], ['gate', 'Meeting point (gate)', 'نقطة اللقاء'],
    ['home', 'Emergency contact at home', 'جهة اتصال للطوارئ'], ['medical', 'Medical notes', 'معلومات طبية']];
  function card() {
    return `<a class="back" href="#/help">‹ Help</a>
      <section class="intro" style="margin-top:0"><p class="kicker">My card</p><h1>If you<em>get lost</em></h1>
        <p class="lede">Fill it in once. Show it to anyone helping you.</p></section>
      <div class="page"><form class="cardform" autocomplete="off">
        ${CARD.map(([k, l, a]) => `<label class="cf"><span>${esc(l)} <i lang="ar" dir="rtl">${a}</i></span>
          ${k === 'medical' ? `<textarea data-card="${k}" rows="2" class="notranslate" translate="no">${esc(S.card[k] || '')}</textarea>` : `<input data-card="${k}" class="notranslate" translate="no" value="${esc(S.card[k] || '')}"${k === 'phone' || k === 'home' ? ' type="tel" inputmode="tel"' : ''}>`}</label>`).join('')}
      </form>
      <div class="actions"><button class="btn btn-gold btn-block" data-card-show>Show my card</button></div>
      <p class="small muted" style="margin-top:14px">Saved on this phone only.</p></div>`;
  }

  /* Dua list: people who asked to be remembered in dua */
  function requests() {
    const n = S.requests.length, d = S.requests.filter(r => r.d).length;
    return `<section class="intro" style="margin-top:0"><p class="kicker">My dua list</p><h1>Remember<em>them in dua</em></h1>
        <p class="lede">The people who asked you to pray for them.</p></section>
      <div class="page">
        <form class="reqform" data-req-add autocomplete="off">
          <input name="n" class="notranslate" translate="no" placeholder="Name" aria-label="Name" required maxlength="60">
          <input name="t" class="notranslate" translate="no" placeholder="Their request (optional)" aria-label="Their request" maxlength="140">
          <button class="btn btn-gold btn-block" type="submit">Add to my list</button>
        </form>
        ${n ? `<p class="req-count">${d} of ${n} remembered</p><ul class="reqs">${S.requests.map((r, i) => `<li${r.d ? ' class="on"' : ''}><label class="check"><input type="checkbox" data-req="${i}"${r.d ? ' checked' : ''}><span><b class="notranslate" translate="no">${esc(r.n)}</b>${r.t ? `<small class="notranslate" translate="no">${esc(r.t)}</small>` : ''}</span></label>
          <button class="req-x" data-req-del="${i}" aria-label="Remove ${esc(r.n)}">×</button></li>`).join('')}</ul>
          <div class="actions"><button class="btn btn-block" data-req-reset${d ? '' : ' disabled'}>Untick all, for your next visit</button></div>`
          : '<p class="muted" style="text-align:center;margin:26px 0 0">No names yet.</p>'}
      </div>`;
  }

  function videos() {
    const list = C.videos.filter(v => shows(v.who));
    return `${hero('arrive', 'short')}
      <section class="intro"><p class="kicker">How-to videos</p><h1>Watch<em>before you go</em></h1>
        <p class="lede">Short and silent. They need a signal.</p></section>
      ${orn()}
      <div class="vids">${list.map(v => `<button class="vid rv" type="button" data-vid="${v.id}">${pic(v.art)}<span class="vplay">${ICON.play}</span><span class="vcap"><b>${esc(v.title)}</b><small>${esc(v.len)}</small></span></button>`).join('')}</div>
      ${signoff()}`;
  }

  /* Add to home screen: the rafaqah.com buttons open app.rafaqah.com/#/install.
     Android (Chrome, Edge, Samsung): the phone's own one-tap install box. iPhone: Apple allows no automatic
     install, so we show the two taps (Share, Add to Home Screen). Computer: a QR code for the phone. */
  let installEvent = null, offlineReady = false, justInstalled = false, instOS = isIOS ? 'ios' : 'android';
  /* Picture guides: phone screens drawn to match iOS 26 Safari (Apple support, "Turn a website into an app")
     and Android Chrome (Google: More, then Install app). Each step: [caption, screen]. */
  const appIco = '<img class="m-ico" src="icons/apple-touch-icon.png" alt="">';
  const tapDot = '<i class="m-tap" aria-hidden="true"></i>';
  const mPage = `<div class="m-page"><div class="m-brand">${appIco}<b>Rafaqah</b></div><p class="m-h">Add Rafaqah<br><em>to your home screen</em></p><span class="m-line"></span><span class="m-line s"></span></div>`;
  const mHome = `<div class="m-home">${Array.from({ length: 11 }, (_, i) => i === 6 ? `<span class="m-app me">${appIco}<small>Rafaqah</small>${tapDot}</span>` : `<span class="m-app"><i style="--h:${(i * 47) % 360}"></i><small></small></span>`).join('')}</div>`;
  const GUIDE = {
    /* iPhone: real screenshots from Humzah's iPhone (iOS 26 Safari, 1 Dec 2026), private parts blurred, taps ringed in gold. */
    ios: [
      ['Tap <b>⋯</b> at the bottom right of Safari, then tap <b>Share</b>. <small>Older iPhone? Tap the Share button at the bottom instead.</small>', 'guide/ios-1.webp'],
      ['Tap <b>View More</b>.', 'guide/ios-2.webp'],
      ['Tap <b>Add to Home Screen</b>.', 'guide/ios-3.webp'],
      ['Leave <b>Open as Web App</b> on, then tap <b>Add</b>.', 'guide/ios-4.webp'],
      ['Done. Rafaqah is on your Home Screen. Tap it to open, like any app.', 'guide/ios-5.webp']
    ],
    android: [
      ['Tap the gold <b>Add to home screen</b> button. <small>No button? Tap <b>⋮</b> at the top right, then <b>Install app</b>.</small>',
        `<div class="m-cbar"><span class="m-url">app.rafaqah.com</span><span>⋮</span></div>${mPage}<div class="m-gold m-hit">Add to home screen${tapDot}</div>`],
      ['Tap <b>Install</b>.',
        `${mPage}<div class="m-shade"></div><div class="m-adlg"><b>Install app</b><div class="m-card">${appIco}<span><b>Rafaqah</b><small>app.rafaqah.com</small></span></div>
          <div class="m-btns"><span>Cancel</span><span class="m-hit m-blue">Install${tapDot}</span></div></div>`],
      ['Done. Open <b>Rafaqah</b> from your home screen, like any app.', mHome]
    ]
  };
  const guide = os => `<ol class="shots">${GUIDE[os].map(([cap, screen], i) => `<li class="shot rv"><p class="shot-cap"><span class="n">${i + 1}</span><span>${cap}</span></p>
      ${/\.webp$/.test(screen) ? `<div class="mock mock--real"><img class="m-real" src="${screen}" alt="" loading="lazy" decoding="async"></div>`
        : `<div class="mock mock--${os}"><div class="m-screen">${screen}</div></div>`}</li>`).join('')}</ol>`;
  function install() {
    if (standalone || justInstalled) return `${hero('welcome', 'short')}<section class="intro"><p class="kicker">Free app</p><h1>Rafaqah is on<em>your home screen</em></h1></section>
      <div class="page inst"><div class="inst-done"><span class="inst-tick">${ICON.tick}</span><p>Open it from your home screen any time. It works with no signal.</p>
      <a class="btn btn-gold btn-block" href="#/">Open the app <span class="arr">→</span></a></div></div>`;
    /* Simple on purpose (Humzah, 2 Dec): title, phone switch, a short silent video, then the same steps as pictures. */
    const os = instOS;
    const desk = !isIOS && !isAndroid ? `<div class="inst-desk"><img class="inst-qr" src="promo/app-qr.svg" alt="QR code for app.rafaqah.com" width="160" height="160"><p>On a computer? Scan this with your phone’s camera first.</p></div>` : '';
    return `<section class="intro" style="margin-top:0"><p class="kicker">Free app</p><h1>Add Rafaqah<em>to your home screen</em></h1></section>
      <div class="page inst">${desk}
        <button class="btn btn-gold btn-block inst-big" data-a2hs>${ICON.addsq} Add to Home Screen</button>
        <p class="inst-or">Not sure how? Watch:</p>
        <div class="seg-ctl inst-os" role="group" aria-label="Phone">${[['ios', 'iPhone'], ['android', 'Android']].map(([k, l]) => `<button data-inst-os="${k}" aria-pressed="${os === k}">${l}</button>`).join('')}</div>
        <video class="inst-vid" src="guide/${os}.mp4" poster="guide/${os}-poster.webp" autoplay muted loop playsinline controls preload="metadata" aria-label="How to add Rafaqah to your ${os === 'ios' ? 'iPhone' : 'Android'} home screen"></video>
        <details class="inst-pics"><summary>Show the steps as pictures</summary>${guide(os)}</details>
      </div>`;
  }

  /* The gold "Add to Home Screen" button. Android: the phone's own install box. iPhone: Apple lets no page open
     Safari's menus, so we bring Safari's bar back into view (scroll to the top) and point at the exact button. */
  const safariVer = +((UA.match(/Version\/(\d+)/) || [])[1] || 0);
  function addToHome() {
    if (installEvent) { installEvent.prompt(); installEvent.userChoice.finally(() => { installEvent = null; render(); }); return; }
    let where, steps;
    if (isIOS && iosSafari && safariVer >= 26) { where = 'br'; steps = ['Tap <b>⋯</b> down here', 'Tap <b>Share</b>, then <b>View More</b>', 'Tap <b>Add to Home Screen</b>, then <b>Add</b>']; }
    else if (isIOS && iosSafari) { where = 'bc'; steps = ['Tap <b>Share</b> down here', 'Tap <b>Add to Home Screen</b>', 'Tap <b>Add</b>']; }
    else if (isIOS) { where = 'tr'; steps = ['Tap <b>Share</b> up here', 'Tap <b>Add to Home Screen</b>', 'Tap <b>Add</b>']; }
    else if (isAndroid) { where = 'tr'; steps = ['Tap <b>⋮</b> up here', 'Tap <b>Install app</b>', 'Tap <b>Install</b>']; }
    else { const q = view.querySelector('.inst-desk'); if (q) q.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Open this on your phone to add it.'); return; }
    window.scrollTo(0, 0);   // Safari shows its bar again at the top of the page
    const el = document.createElement('div');
    el.className = `ptr ptr--${where}`; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'How to add Rafaqah to your Home Screen');
    el.innerHTML = `<div class="ptr-card"><ol>${steps.map((s, i) => `<li><span class="n">${i + 1}</span><span>${s}</span></li>`).join('')}</ol>
      <button class="btn btn-gold btn-block" type="button">Got it</button></div>
      <svg class="ptr-arrow" viewBox="0 0 48 64" aria-hidden="true"><path d="M24 4v44M8 34l16 18 16-18" fill="none" stroke="#E9CF8F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    el.addEventListener('click', () => { el.remove(); document.body.classList.remove('ptr-open'); });
    document.body.classList.add('ptr-open');   // hide the app's own bars so the arrow can only mean the phone's button
    document.body.appendChild(el); protect(el);
  }

  /* Send the app to a friend: the phone's own share menu, or copy the link where there isn't one. */
  async function shareApp() {
    const text = 'A free app for Umrah: every step in order, the duas, and a counter for tawaf and sa’ee. It works without a signal.';
    if (navigator.share) { try { await navigator.share({ title: 'Rafaqah: Umrah companion', text, url: APP_URL }); } catch (e) { /* they closed the menu */ } return; }
    try { await navigator.clipboard.writeText(APP_URL); toast('Link copied: app.rafaqah.com'); } catch (e) { toast('Share this link: app.rafaqah.com'); }
  }

  function more() {
    const seg = (attr, o, cur) => `<div class="seg-ctl" role="group">${o.map(([v, l]) => `<button ${attr}="${v}" aria-pressed="${String(v) === String(cur)}">${l}</button>`).join('')}</div>`;
    const install = standalone ? '<p style="margin:0">Rafaqah is on your home screen. ✓</p>'
      : installEvent ? '<button class="btn btn-gold btn-block" data-install>Add to home screen</button>'
      : '<a class="btn btn-gold btn-block" href="#/install">Add to home screen</a>';
    const offline = !/^https?:$/.test(location.protocol) ? '' : offlineReady
      ? '<p class="small" style="color:var(--ok);margin:12px 0 0">✓ Works without a signal.</p>'
      : '<p class="small muted" style="margin:12px 0 0">Saving for use without a signal…</p>';
    return `${hero('more', 'short')}
      <section class="intro"><p class="kicker">More</p><h1>Make it<em>yours</em></h1></section>
      ${orn()}
      <p class="gh">Language</p><div class="group"><button class="item" data-lang-open><span>${esc(lang(LANG)[1])}</span><span class="go">Change ›</span></button></div>
      <p class="gh">I am a</p><div class="group"><div class="body">${seg('data-profile', [['b', 'Brother'], ['s', 'Sister'], ['both', 'Show both']], S.profile)}</div></div>
      <p class="gh">Text size</p><div class="group"><div class="body">${seg('data-scale', SCALES, S.scale)}</div></div>
      <p class="gh">Options</p><div class="group">
        <label class="item switch"><span>Show English letters<small>Never shown for Quran verses.</small></span><input type="checkbox" data-translit${S.translit ? ' checked' : ''}></label>
        ${'wakeLock' in navigator ? `<label class="item switch"><span>Keep the screen on while counting</span><input type="checkbox" data-wake${S.wake ? ' checked' : ''}></label>` : ''}
      </div>
      <p class="gh">On your phone</p><div class="group"><div class="body">${install}${offline}</div></div>
      <p class="gh">Also in the app</p><div class="group"><a class="item" href="#/help">Help and Arabic phrases</a><a class="item" href="#/card">My card</a><a class="item" href="#/requests">My dua list</a><a class="item" href="#/videos">How-to videos</a><a class="item" href="#/packing">Packing list${S.unlock.pack ? '' : ' (code)'}</a><a class="item" href="#/mistakes">Mistakes to avoid</a></div>
      <p class="gh">From Rafaqah</p><div class="group"><button class="item" data-share><span>Send this app to someone<small>Free, for anyone going for Umrah.</small></span><span class="go">Share ›</span></button><a class="item" href="${SHOP_KITS}" target="_blank" rel="noopener"><span>Umrah kits, packed for you<small>Opens rafaqah.com.</small></span></a></div>
      ${orn()}
      <section class="about rv"><div class="in"><div class="about-brand"><span class="medal">${logo(50)}</span><span class="wm">Rafaqah<small>Kits &amp; Gifts</small></span></div>
        <p>Rafaqah means companionship: a friend for the journey.</p>
        <p class="small" style="margin:0"><a href="https://rafaqah.com" target="_blank" rel="noopener">rafaqah.com</a> · <a href="mailto:hello@rafaqah.com">hello@rafaqah.com</a></p></div></section>
      <p class="gh" style="margin-top:44px">Start fresh</p><div class="group"><div class="body">
        <button class="btn btn-block btn-danger" data-clear>Clear my progress</button>
        ${moreBox('Clears your ticks, counts and packing list. Your card, dua list and settings stay.', 'dark', 'What does this clear?')}</div></div>
      ${signoff(`<p style="margin-top:8px">Version ${esc(C.version)}</p>`)}`;
  }

  /* ---------- the big "show it" screen, the language list and the video player ---------- */
  const showEl = document.getElementById('show'), showBody = document.getElementById('showBody');
  const sheetEl = document.getElementById('sheet'), sheetIn = document.getElementById('sheetIn');
  let lastFocus = null;
  function openShow(html) {
    lastFocus = document.activeElement; showBody.innerHTML = html; showEl.hidden = false; document.body.classList.add('locked');
    showEl.querySelector('.show-x').focus();
  }
  function closeShow() { if (showEl.hidden) return; stopAudio(); showEl.hidden = true; showBody.innerHTML = ''; document.body.classList.remove('locked'); if (lastFocus) lastFocus.focus({ preventScroll: true }); }
  function openSheet(html, cls) {
    lastFocus = document.activeElement; sheetIn.className = 'sheet-in ' + (cls || ''); sheetIn.innerHTML = html; sheetEl.hidden = false; document.body.classList.add('locked');
    const f = sheetIn.querySelector('input, .sheet-x'); if (f) f.focus({ preventScroll: true });
  }
  function closeSheet() { if (sheetEl.hidden) return; sheetEl.hidden = true; sheetIn.innerHTML = ''; document.body.classList.remove('locked'); if (lastFocus) lastFocus.focus({ preventScroll: true }); }
  const cardVal = k => String(S.card[k] || '').trim();
  const telLink = v => `<a href="tel:${esc(v.replace(/[^\d+]/g, ''))}">${esc(v)}</a>`;
  function cardRows(keys) {
    return keys.filter(k => cardVal(k)).map(k => { const [, l, a] = CARD.find(c => c[0] === k), v = cardVal(k);
      return `<div class="sc-row"><span class="sc-l"><i lang="ar" dir="rtl">${a}</i> ${esc(l)}</span><span class="sc-v">${k === 'phone' || k === 'home' ? telLink(v) : esc(v)}</span></div>`; }).join('');
  }
  function showPhrase(id) {
    const p = C.phrases.find(x => x.id === id); if (!p) return;
    const extra = p.card === 'hotel' ? cardRows(['hotel', 'address', 'room']) : p.card === 'leader' ? cardRows(['leader', 'phone']) : p.card === 'gate' ? cardRows(['gate']) : '';
    openShow(`<p class="show-ar" lang="ar" dir="rtl">${esc(p.ar)}</p><p class="show-en">${esc(p.en)}</p>${extra ? `<div class="show-card">${extra}</div>` : ''}
      <button class="btn btn-gold" type="button" data-ph-play="${p.id}" aria-pressed="false">${ICON.play}<span>Play</span></button>`);
  }
  function showCard() {
    const rows = cardRows(CARD.map(c => c[0]));
    openShow(rows ? `<p class="show-k">My details · <span lang="ar" dir="rtl">معلوماتي</span></p><div class="show-card big">${rows}</div>`
      : '<p class="show-en">Your card is empty. Fill it in first.</p>');
  }
  function langSheet() {
    openSheet(`<div class="sheet-h"><b>Language</b><button class="sheet-x" type="button" data-sheet-close aria-label="Close">×</button></div>
      <input class="lang-q notranslate" translate="no" type="search" placeholder="Search languages" aria-label="Search languages" data-lang-q>
      <p class="lang-note">${navigator.onLine ? 'Arabic, duas and phrases always stay as they are.' : 'You have no signal. Changing language needs one.'}</p>
      <ul class="lang-list notranslate" translate="no">${LANGS.map(([c, n, e]) => `<li><button type="button" data-lang="${c}"${c === LANG ? ' aria-current="true"' : ''} data-find="${esc((n + ' ' + e + ' ' + c).toLowerCase())}"><span lang="${c}" dir="${RTL.test(c) ? 'rtl' : 'ltr'}">${esc(n)}</span>${n !== e ? `<small>${esc(e)}</small>` : ''}${c === LANG ? '<i>✓</i>' : ''}</button></li>`).join('')}</ul>`, 'lang-sheet');
  }
  function videoSheet(id) {
    const v = C.videos.find(x => x.id === id); if (!v) return;
    openSheet(`<div class="sheet-h"><b>${esc(v.title)}</b><button class="sheet-x" type="button" data-sheet-close aria-label="Close">×</button></div>
      ${navigator.onLine ? '' : '<p class="lang-note">You have no signal, so the video may not load.</p>'}
      <video class="vplayer" src="${v.src}" controls autoplay playsinline preload="auto"></video>`, 'video-sheet');
  }

  /* ---------- phrase audio: one at a time; tap again to stop ---------- */
  const audios = {};
  let playing = null;
  function markPlay(id, on) {
    document.querySelectorAll(`[data-ph-play="${id}"]`).forEach(b => { b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? 'Stop' : 'Play'; const c = b.closest('.ph'); if (c) c.classList.toggle('is-playing', on); });
  }
  function stopAudio() { if (!playing) return; const id = playing; playing = null; const a = audios[id]; a.pause(); try { a.currentTime = 0; } catch (e) {} markPlay(id, false); }
  function playPhrase(id) {
    const same = playing === id; stopAudio(); if (same) return;
    let a = audios[id];
    if (!a) { a = audios[id] = new Audio(`audio/ph-${id}.mp3`); a.preload = 'auto'; a.addEventListener('ended', () => { if (playing === id) stopAudio(); }); a.addEventListener('error', () => { if (playing === id) stopAudio(); }); }
    try { a.currentTime = 0; } catch (e) {}
    playing = id; markPlay(id, true);
    const p = a.play(); if (p) p.catch(() => { if (playing === id) stopAudio(); });
  }

  /* ---------- translator ---------- */
  async function translateNow() {
    const q = txText.trim(), seq = ++txSeq, from = txFrom(), to = txTo();
    txErr = '';
    if (!q) { txOut = ''; paintTx(); return; }
    if (!navigator.onLine) { txOut = ''; txErr = 'No signal right now. The Arabic phrases below still work.'; paintTx(); return; }
    const out = view.querySelector('[data-tx-out]'); if (out) out.classList.add('busy');
    let res = '';
    try {
      const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(q)}`);
      if (!r.ok) throw new Error(r.status); const j = await r.json(); res = (j[0] || []).map(x => x[0]).join('');
    } catch (e) {
      try { const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${from}|${to}`); const j = await r.json(); res = (j.responseData && j.responseData.translatedText) || ''; }
      catch (e2) { res = ''; }
    }
    if (seq !== txSeq) return;
    txOut = res; if (!res) txErr = 'Couldn’t translate just now. Try again in a moment.';
    paintTx();
  }
  function paintTx() {
    const out = view.querySelector('[data-tx-out]'); if (!out) return;
    out.classList.remove('busy'); out.innerHTML = txOutHtml();
    view.querySelectorAll('[data-tx-show], [data-tx-speak]').forEach(b => { b.disabled = !txOut; });
  }
  function speak(text, code) {
    if (!('speechSynthesis' in window)) { toast('This phone can’t read text aloud.'); return; }
    const base = code.split('-')[0].toLowerCase();
    const v = speechSynthesis.getVoices().find(x => x.lang.toLowerCase().replace('_', '-').startsWith(base));
    if (!v) { toast(`This phone has no ${lang(code)[2]} voice.`); return; }
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .9; speechSynthesis.speak(u);
  }
  if ('speechSynthesis' in window) { speechSynthesis.getVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => {}); }
  function listen(btn) {
    if (rec) { rec.stop(); return; }
    try { rec = new SR(); } catch (e) { rec = null; return; }
    rec.lang = txFrom(); rec.interimResults = true; rec.continuous = false;
    btn.classList.add('on');
    rec.onresult = e => { txText = Array.from(e.results).map(r => r[0].transcript).join(''); const ta = view.querySelector('[data-tx-in]'); if (ta) ta.value = txText; if (e.results[e.results.length - 1].isFinal) translateNow(); };
    rec.onerror = e => { if (e.error === 'not-allowed') toast('Allow the microphone to speak instead of typing.'); };
    rec.onend = () => { rec = null; const b = view.querySelector('[data-tx-mic]'); if (b) b.classList.remove('on'); };
    rec.start();
  }

  /* ---------- app languages: the free Google Translate page widget, as on rafaqah.com ---------- */
  function protect(root) {
    if (!TRANSLATING || !root) return;
    root.querySelectorAll('[lang="ar"], .ar, .tr, .ph-ar, .ph-say, .brand, .wm, svg, .src, .dua .en, .dua-solo .en, .today .en, input, textarea, select, .tx, .lang-list, .show').forEach(el => { el.classList.add('notranslate'); el.setAttribute('translate', 'no'); });
  }
  function startTranslation() {
    if (!TRANSLATING) return;
    document.documentElement.classList.add('rf-translated');
    if (RTL.test(LANG)) document.documentElement.classList.add('rf-rtl');
    protect(document.body);
    if (!navigator.onLine) { toast(`${lang(LANG)[1]} needs a signal. Showing English for now.`); return; }
    window.rfGTInit = () => {
      try { new google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: LANGS.map(l => l[0]).filter(c => c !== 'en').join(','), autoDisplay: false }, 'rf-gt'); } catch (e) { return; }
      let tries = 0; const t = setInterval(() => {   // make sure the chosen language is applied
        const combo = document.querySelector('.goog-te-combo'); if (++tries > 40) clearInterval(t);
        if (!combo || !combo.options.length) return; clearInterval(t);
        if (document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl')) return;
        combo.value = LANG; combo.dispatchEvent(new Event('change'));
      }, 150);
    };
    const s = document.createElement('script'); s.src = 'https://translate.google.com/translate_a/element.js?cb=rfGTInit'; s.async = true; document.head.appendChild(s);
  }
  function chooseLang(code) {
    if (code === LANG) { closeSheet(); return; }
    if (code !== 'en' && !navigator.onLine) { toast('Changing language needs a signal.'); return; }
    writeLang(code); S.tfrom = ''; save(); location.reload();
  }

  /* ---------- router ---------- */
  let current = '';
  const TITLES = { home: 'Home', steps: 'Steps', counter: 'Counter', tawaf: 'Tawaf counter', sai: 'Sa’ee counter', duas: 'Duas', dua: 'Dua', packing: 'Packing list', mistakes: 'Mistakes to avoid', more: 'More', step: 'Step', welcome: 'Welcome', help: 'Help', card: 'My card', requests: 'My dua list', videos: 'How-to videos', install: 'Add to home screen' };
  const TAB = { home: 'home', steps: 'steps', step: 'steps', mistakes: 'steps', counter: 'counter', tawaf: 'counter', sai: 'counter', duas: 'duas', dua: 'duas', requests: 'duas', help: 'help', card: 'help' };
  function render() {
    const [name0 = '', arg = ''] = location.hash.replace(/^#\/?/, '').split('/');
    let name = name0 || 'home', html;
    if (!S.profile && name !== 'more' && name !== 'install') name = 'welcome';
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
      case 'help': html = help(); break;
      case 'card': html = card(); break;
      case 'requests': html = requests(); break;
      case 'videos': html = videos(); break;
      case 'install': html = install(); break;
      case 'more': html = more(); break;
    }
    if (html == null) { location.replace('#/'); return; }
    const key = name + ':' + arg, same = key === current, y = window.scrollY;
    const hadFocus = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.count;
    stopAudio();
    // a refresh of the same screen (a tick, a count) keeps open "More" boxes open, matched by their label
    const label = d => d.querySelector('summary') ? d.querySelector('summary').textContent.trim() : '';
    const wasOpen = same ? [...view.querySelectorAll('details[open]')].map(label) : [];
    view.innerHTML = html;
    if (wasOpen.length) view.querySelectorAll('details').forEach(d => { const i = wasOpen.indexOf(label(d)); if (i > -1) { d.open = true; wasOpen.splice(i, 1); } });
    protect(view);
    current = key;
    justCounted = null;
    document.title = (name === 'step' && stageById(arg) ? stageById(arg).title : name === 'dua' ? C.duas[arg].title : TITLES[name]) + ' · Rafaqah';
    document.body.classList.toggle('is-welcome', name === 'welcome');
    document.body.dataset.page = name;
    document.body.dataset.hero = view.querySelector('.hero, .welcome') ? '1' : '0';
    document.querySelectorAll('.tabs a').forEach(a => { if (a.dataset.tab === TAB[name]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const mb = document.getElementById('moreBtn'); if (mb) { if (name === 'more') mb.setAttribute('aria-current', 'page'); else mb.removeAttribute('aria-current'); }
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
    const ib = document.getElementById('instBar');   // gentle reminder in the browser; never inside the installed app
    if (ib) ib.hidden = standalone || justInstalled || ['install', 'welcome', 'tawaf', 'sai'].includes(name) || Date.now() < (S.instHide || 0);
  }
  function barNote(name) {
    const el = document.getElementById('barNote');
    const live = ['tawaf', 'sai'].find(k => S[k].length > 0 && S[k].length < 7);
    if (live && name !== live) { el.hidden = false; el.href = '#/' + live; el.textContent = `${live === 'tawaf' ? 'Tawaf' : 'Sa’ee'} ${S[live].length}/7`; }
    else el.hidden = true;
    document.body.classList.toggle('has-note', !el.hidden);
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
    els.forEach((el, i) => { el.style.transitionDelay = el.closest('.path, .hub, .phs, .vids') ? `${Math.min(i, 6) * 60}ms` : ''; io.observe(el); });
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
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') { const n = current.split(':')[0]; wantWake(n === 'tawaf' || n === 'sai'); if (!['help', 'card', 'requests'].includes(n)) render(); }
    else stopAudio();
  });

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
    else if (d.city) { S.city = d.city; save(); paintPt(true); }
    else if (d.stageDone) {
      const id = d.stageDone; S.stages[id] = !S.stages[id]; save();
      if (S.stages[id]) { const nx = C.stages[C.stages.indexOf(stageById(id)) + 1]; toast('Step done. Alhamdulillah.'); location.hash = nx ? '#/step/' + nx.id : '#/'; }
      render();
    }
    else if ('wakeToggle' in d) { S.wake = !S.wake; save(); render(); }
    else if ('untickPack' in d) { if (confirm('Untick everything on the packing list?')) { S.pack = {}; save(); render(); } }
    else if ('install' in d && installEvent) { installEvent.prompt(); installEvent.userChoice.finally(() => { installEvent = null; render(); }); }
    else if ('clear' in d) { if (confirm('Clear your ticks, counts and packing list? This cannot be undone.')) { Object.assign(S, { ticks: {}, stages: {}, pack: {}, tawaf: [], sai: [], staleOk: {} }); save(); toast('Progress cleared.'); render(); } }
    else if (d.phPlay) playPhrase(d.phPlay);
    else if (d.phShow) showPhrase(d.phShow);
    else if (d.phG) { S.phG = Number(d.phG); save(); render(); }
    else if ('txSwap' in d) { const f = txFrom(), to = txTo(); S.tfrom = to; S.tto = f; if (txOut) { txText = txOut; txOut = ''; } save(); render(); if (txText) translateNow(); }
    else if ('txShow' in d && txOut) openShow(`<p class="show-tx" lang="${txTo()}" dir="${RTL.test(txTo()) ? 'rtl' : 'ltr'}">${esc(txOut)}</p><p class="show-en">${esc(txText)}</p>`);
    else if ('txSpeak' in d && txOut) speak(txOut, txTo());
    else if ('txMic' in d && SR) listen(t);
    else if ('cardShow' in d) showCard();
    else if (d.reqDel) { const i = Number(d.reqDel); if (confirm(`Remove ${S.requests[i].n} from your list?`)) { S.requests.splice(i, 1); save(); render(); } }
    else if ('reqReset' in d) { S.requests.forEach(r => { r.d = false; }); save(); render(); }
    else if (d.vid) videoSheet(d.vid);
    else if (d.instOs) { instOS = d.instOs; render(); }
    else if ('a2hs' in d) addToHome();
    else if ('langOpen' in d) langSheet();
    else if ('share' in d) shareApp();
  });
  view.addEventListener('change', e => {
    const t = e.target, d = t.dataset;
    if (d.tick) { S.ticks[d.tick] = t.checked; if (!t.checked) delete S.ticks[d.tick]; save(); }
    else if (d.pack) { if (t.checked) S.pack[d.pack] = true; else delete S.pack[d.pack]; save(); render(); }
    else if ('translit' in d) { S.translit = t.checked; save(); render(); }
    else if ('wake' in d) { S.wake = t.checked; save(); render(); }
    else if (d.req) { const r = S.requests[Number(d.req)]; if (r) { r.d = t.checked; save(); render(); } }
    else if ('txFrom' in d) { S.tfrom = t.value === LANG ? '' : t.value; if (S.tto === t.value) S.tto = t.value === 'ar' ? 'en' : 'ar'; save(); render(); if (txText) translateNow(); }
    else if ('txTo' in d) { S.tto = t.value; save(); render(); if (txText) translateNow(); }
  });
  view.addEventListener('input', e => {
    const t = e.target, d = t.dataset;
    if ('txIn' in d) { txText = t.value; clearTimeout(txTimer); txTimer = setTimeout(translateNow, 700); }
    else if (d.card) { S.card[d.card] = t.value.slice(0, 200); save(); }
  });
  view.addEventListener('submit', async e => {
    const f = e.target; e.preventDefault();
    if (f.dataset.unlock) {
      const kind = f.dataset.unlock, code = f.code.value.toUpperCase().replace(/[^A-Z0-9]/g, ''), err = f.querySelector('[data-lock-err]');
      if (!(window.crypto && crypto.subtle)) { toast('Open the app at app.rafaqah.com to unlock.'); return; }
      const ok = code && UNLOCKS[kind].includes(await sha256(code));
      if (ok) { S.unlock[kind] = true; save(); toast('Unlocked. Bismillah.'); render(); }
      else { err.hidden = false; f.code.focus(); buzz(80); }
    } else if ('reqAdd' in f.dataset) {
      const n = f.n.value.trim(), t = f.t.value.trim(); if (!n) return;
      S.requests.push({ n, t, d: false }); save(); render();
      const inp = view.querySelector('[data-req-add] [name="n"]'); if (inp) inp.focus({ preventScroll: true });
    }
  });

  /* clicks on the overlays and the header */
  showEl.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('show-x')) closeShow(); else if (b.dataset.phPlay) playPhrase(b.dataset.phPlay);
  });
  sheetEl.addEventListener('click', e => {
    if (e.target === sheetEl) { closeSheet(); return; }
    const b = e.target.closest('button'); if (!b) return;
    if ('sheetClose' in b.dataset) closeSheet(); else if (b.dataset.lang) chooseLang(b.dataset.lang);
  });
  sheetEl.addEventListener('input', e => {
    if (!('langQ' in e.target.dataset)) return;
    const q = e.target.value.trim().toLowerCase();
    sheetIn.querySelectorAll('[data-find]').forEach(b => { b.parentElement.hidden = !!q && !b.dataset.find.includes(q); });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeShow(); closeSheet(); } });
  document.getElementById('langBtn').addEventListener('click', langSheet);
  document.getElementById('langCode').textContent = LANG.split('-')[0].toUpperCase();

  function applyScale() { document.documentElement.style.setProperty('--scale', S.scale || 1); }

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; if (/^(more|install)/.test(current)) render(); });
  window.addEventListener('appinstalled', () => { installEvent = null; justInstalled = true; toast('Added to your home screen.'); render(); });
  document.getElementById('instBar').addEventListener('click', e => {
    if (e.target.closest('[data-inst-hide]')) { e.preventDefault(); S.instHide = Date.now() + 3 * 864e5; save(); render(); }
    else if (e.target.closest('a')) { e.preventDefault(); addToHome(); }   // the bar is the same one-step button
  });
  window.addEventListener('hashchange', () => { closeShow(); closeSheet(); render(); });
  window.addEventListener('storage', e => { if (e.key === KEY) { Object.assign(S, load()); render(); } });
  window.addEventListener('pagehide', stopAudio);

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
    // when a new version takes over, reload once so nobody sees an old copy (never while counting)
    const hadController = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloaded || /^(tawaf|sai)/.test(current)) return;
      reloaded = true; location.reload();
    });
    navigator.serviceWorker.ready.then(() => { offlineReady = true; if (current.startsWith('more')) render(); });
    if (standalone && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }

  applyScale();
  render();
  startTranslation();
})();
