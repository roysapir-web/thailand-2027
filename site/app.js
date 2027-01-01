{
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app');
let D = null; // decrypted trip data
const IMG = n => `img/${n}.jpg`;

/* ---------- storage ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('tt.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('tt.' + k, JSON.stringify(v)); } catch {} },
};

/* ---------- icons ---------- */
const P = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H17a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 0 1 0-7h8.5"/>',
  ticket: '<path d="M3 8V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a2 2 0 0 0 0 4v2a2 2 0 0 0 0 4v0a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a2 2 0 0 0 0-4V8z"/><path d="M14 5v14" stroke-dasharray="2 2"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  back: '<path d="M9 6l6 6-6 6"/>',
  fwd: '<path d="M15 6l-6 6 6 6"/>',
  rain: '<path d="M7 16a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a3.5 3.5 0 0 1 0 7z"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',
  plane: '<path d="M10.5 13.5L3 11l1.5-1.5 7.5 1L17 5.5a2 2 0 0 1 3 3L15 13.5l1 7.5-1.5 1.5-2.5-7.5-3.5 3.5V21l-1.5 1-1-3-3-1 1-1.5h2.5z"/>',
  car: '<path d="M5 16l1.5-5A2 2 0 0 1 8.4 9.5h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><circle cx="7" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>',
  bed: '<path d="M3 18V7M21 18v-5a3 3 0 0 0-3-3h-7v6M3 15h18"/><circle cx="7" cy="11" r="2"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
  sos: '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clip: '<path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.7 17.2a1.6 1.6 0 0 1-2.3-2.3L15 7.3"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  sunset: '<path d="M17 18a5 5 0 0 0-10 0M12 9V2M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M16 5l-4 4-4-4"/>',
  phone2: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2, '0');
const isoToday = () => { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; } };
const dt = iso => new Date(iso + 'T12:00:00');
const fmt = (iso, o) => new Intl.DateTimeFormat('he-IL', o).format(dt(iso));
const dayName = iso => fmt(iso, { weekday: 'long' });
const dShort = iso => { const d = dt(iso); return `${d.getDate()}/${pad(d.getMonth() + 1)}`; };
const daysBetween = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
const maps = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/* ---------- crypto ---------- */
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function decrypt(code) {
  const res = await fetch('data.bin', { cache: 'no-cache' }).catch(() => caches.match('data.bin'));
  const box = await res.json();
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code.trim().toLowerCase()), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(box.s), iterations: box.it, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(box.i) }, key, b64(box.d));
  return JSON.parse(new TextDecoder().decode(plain));
}

/* ---------- state ---------- */
const S = { tab: 'today', day: null, region: null, cat: 'all', page: null };
const checked = store.get('chk', {});
const done = store.get('done', {});
let exps = store.get('exp', []);
const rates = () => ({ thb: store.get('thb', D.meta.thb), usd: store.get('usd', D.meta.usd) });
const toILS = e => { const r = rates(); return e.cur === 'ILS' ? e.amt : e.cur === 'THB' ? e.amt / r.thb : e.amt * r.usd; };
const money = n => Math.round(n).toLocaleString('he-IL');

function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 2200); }

function go(patch, push = true) {
  Object.assign(S, patch);
  if (push) try { history.pushState({ ...S }, ''); } catch {}
  render();
  window.scrollTo(0, 0);
}
addEventListener('popstate', e => { const v = document.querySelector('.viewer'); if (v) { v.remove(); if (!e.state || !e.state.viewer) { if (e.state && D) { Object.assign(S, e.state); render(); } } return; } if (e.state && D) { Object.assign(S, e.state); render(); } });

const regionOf = id => D.regions.find(r => r.id === id);

/* ---------- views ---------- */
function vToday() {
  const today = isoToday();
  const first = D.days[0].d, last = D.days[D.days.length - 1].d;
  const before = today < first, after = today > last;
  const sel = S.day || (before ? first : after ? last : today);
  const day = D.days.find(x => x.d === sel) || D.days[0];
  const idx = D.days.indexOf(day);
  const reg = regionOf(day.r);
  const chips = D.days.map(x => `<button class="chip${x.d === today ? ' now' : ''}" data-day="${x.d}" aria-current="${x.d === day.d}"><span>${esc(dayName(x.d).replace('יום ', ''))}</span><b>${dt(x.d).getDate()}</b></button>`).join('');
  const items = day.items.map(i => {
    const tag = i.tag === 'task' ? '<span class="tag task">לעשות</span>' : i.tag === 'todo' ? '<span class="tag todo">להזמין</span>' : i.tag === 'booked' ? '<span class="tag ok">הוזמן</span>' : i.tag === 'flight' ? '<span class="tag fl">טיסה</span>' : '';
    const t = /^\d/.test(i.t) ? `<span class="t">${esc(i.t)}</span>` : `<span class="t w">${esc(i.t)}</span>`;
    const m = i.q ? `<a class="map" href="${maps(i.q)}" target="_blank" rel="noopener" aria-label="ניווט">${ico('pin')}</a>` : '<span></span>';
    return `<li>${t}<span class="x">${esc(i.x)}${tag}</span>${m}</li>`;
  }).join('');
  const lead = before ? `<div class="card"><div class="muted small">עד הטיסה</div><div class="count"><b>${daysBetween(today, first)}</b><span>ימים</span></div><div class="muted small">זו תצוגה מקדימה. מ-20/01 המסך יפתח לבד על היום הנוכחי.</div></div>`
    : after ? `<div class="card"><b>הטיול הסתיים.</b> <span class="muted">אפשר לדפדף בין הימים ולהיזכר.</span></div>` : '';
  const stay = day.night ? `<div class="sec">${ico('plane')} הלילה</div><div class="card">${esc(day.night)}</div>` : reg ? `<div class="sec">${ico('bed')} הלילה ישנים ב</div>
    <div class="card stay"><div class="ph" style="background-image:url(${IMG(reg.hotel.img)})"></div><div><h3>${esc(reg.hotel.name)}</h3><div class="muted small">${esc(reg.area)}, ${esc(reg.name)}</div>
    <div class="btns"><a class="btn" href="${maps(reg.hotel.q)}" target="_blank" rel="noopener">${ico('pin')} ניווט</a><button class="btn alt" data-driver="${D.regions.indexOf(reg)}">${ico('car')} כרטיס לנהג</button></div></div></div>`
    : `<div class="sec">${ico('plane')} הלילה</div><div class="card">בטיסה לבנגקוק. נוחתים מחר ב-13:50.</div>`;
  const wx = reg ? `<span class="pill" id="wx">${ico('sun')} ${esc(reg.weather.split(',')[0])}</span>` : '';
  return `<section class="view">
    <header class="hero" style="background-image:url(${IMG(day.img)})">
      <div class="top"><span class="pill">יום ${idx + 1} מתוך ${D.days.length}</span>${reg ? `<span class="pill">${ico('sunset')} שקיעה ${esc(reg.sunset)}</span>` : ''}</div>
      <div class="kick">${esc(fmt(day.d, { weekday: 'long', day: 'numeric', month: 'long' }))}${reg ? ` · ${esc(reg.name)}` : ''}</div>
      <h1>${esc(day.title)}</h1>
      <div class="kick">${wx}</div>
    </header>
    ${installBanner()}
    <div class="chips" id="chips">${chips}</div>
    <div class="wrap">${lead}
      <div class="sec">${ico('sun')} מה עושים</div>
      <div class="card"><ul class="tl">${items}</ul></div>
      ${day.rain ? `<div class="rain">${ico('rain')}<div><b>יום גשום או עייף?</b><br>${esc(day.rain)}</div></div>` : ''}
      ${stay}
    </div></section>`;
}

function vRoute() {
  const total = D.regions.reduce((a, r) => a + r.nights, 0);
  return `<section class="view"><div class="bar"><h1>המסלול</h1></div><div class="wrap">
    <div class="route">תל אביב <i>←</i> פטאיה <i>←</i> קוה סמוי <i>←</i> בנגקוק <i>←</i> הביתה · ${total} לילות</div>
    ${D.regions.map((r, i) => `<button class="rcard" data-region="${r.id}" style="background-image:url(${IMG(r.img)})"><span class="pill n">${r.nights} לילות</span><div class="in"><div class="small">${esc(dShort(r.from))} – ${esc(dShort(r.to))} · ${esc(r.area)}</div><h2>${esc(r.name)}</h2><div class="small">${esc(r.hotel.name)}</div></div></button>`).join('')}
    <div class="sec">כל הימים</div>
    <div class="card"><ul class="tl">${D.days.map(d => `<li style="cursor:pointer" data-day="${d.d}" data-go="today"><span class="t w">${esc(dShort(d.d))}</span><span class="x"><b>${esc(d.title)}</b><br><span class="muted small">${esc(dayName(d.d))} · ${esc(regionOf(d.r)?.name || 'טיסה')}</span></span><span class="map" aria-hidden="true">${ico('fwd')}</span></li>`).join('')}</ul></div>
  </div></section>`;
}

const CATS = { all: 'הכול', food: 'אוכל', view: 'נוף ויין', spa: 'עיסוי', shop: 'קניות', see: 'אטרקציות', use: 'שימושי' };
function vRegion() {
  const r = regionOf(S.region);
  const list = r.places.filter(p => S.cat === 'all' || p.cat === S.cat);
  const gal = r.gallery.map(g => `<div style="background-image:url(${IMG(g)})"></div>`).join('');
  return `<section class="view">
    <header class="hero" style="background-image:url(${IMG(r.img)});min-height:38vh">
      <div class="top"><button class="pill" data-back>${ico('back')} המסלול</button><span class="pill">${r.nights} לילות</span></div>
      <div class="kick">${esc(dShort(r.from))} – ${esc(dShort(r.to))} · ${esc(r.area)}</div><h1>${esc(r.name)}</h1><div class="sub">${esc(r.why)}</div>
    </header>
    <div class="wrap">
      <div class="sec">${ico('bed')} המלון</div>
      <div class="card"><h3 style="font-size:20px">${esc(r.hotel.name)}</h3>
        <ul class="facts">${r.hotel.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <div class="btns"><a class="btn" href="${maps(r.hotel.q)}" target="_blank" rel="noopener">${ico('pin')} ניווט</a>
        ${r.hotel.phone ? `<a class="btn alt" href="tel:${esc(r.hotel.phone.replace(/\s/g, ''))}">${ico('phone')} התקשרות</a>` : ''}
        <a class="btn ghost" href="${esc(r.hotel.web)}" target="_blank" rel="noopener">תמונות המלון</a></div></div>
      <div class="sec">מזג אוויר <small>שקיעה ${esc(r.sunset)}</small></div><div class="card small">${esc(r.weather)}</div>
      <div class="gal">${gal}</div>
      <div class="sec">כדאי לדעת</div>
      ${r.tips.map(t => `<div class="card tip"><h4>${esc(t.h)}</h4><p>${esc(t.x)}</p></div>`).join('')}
      <div class="sec">${ico('pin')} מקומות סביב המלון</div>
      <div class="seg">${Object.entries(CATS).map(([k, v]) => `<button data-cat="${k}" aria-pressed="${S.cat === k}">${v}</button>`).join('')}</div>
      <div class="card">${list.map(p => `<div class="place"><div><h4>${esc(p.name)}</h4>
        <div class="meta">${p.price ? `<span>${esc(p.price)}</span>` : ''}${p.dist ? `<span>${esc(p.dist)}</span>` : ''}${p.hours ? `<span>${esc(p.hours)}</span>` : ''}${p.rating ? `<span>${esc(p.rating)}</span>` : ''}</div>
        ${p.why ? `<p>${esc(p.why)}</p>` : ''}${p.who ? `<div class="who">למי: ${esc(p.who)}</div>` : ''}${p.note ? `<div class="note">${esc(p.note)}</div>` : ''}</div>
        <a class="map" href="${maps(p.q || p.name + ' ' + r.city)}" target="_blank" rel="noopener" aria-label="ניווט אל ${esc(p.name)}">${ico('pin')}</a></div>`).join('') || '<p class="muted">אין מקומות בקטגוריה הזו.</p>'}</div>
      <div class="sec">הימים ב${esc(r.name)}</div>
      <div class="card"><ul class="tl">${D.days.filter(d => d.r === r.id).map(d => `<li style="cursor:pointer" data-day="${d.d}" data-go="today"><span class="t w">${esc(dShort(d.d))}</span><span class="x">${esc(d.title)}</span><span class="map" aria-hidden="true">${ico('fwd')}</span></li>`).join('')}</ul></div>
    </div></section>`;
}

function attachUI(id) {
  return `<div class="att" data-att="${esc(id)}"></div><div class="btns"><label class="btn ghost">${ico('clip')} צרף אישור<input type="file" accept="image/*,application/pdf" data-attach="${esc(id)}" hidden></label></div>`;
}

function vBook() {
  const fl = D.flights.map((f, i) => `<div class="pass"><div class="hd"><span>${esc(f.date)} · ${esc(f.air)}</span><span class="code">${esc(f.no)}</span></div>
    <div class="bd"><div><b>${esc(f.dep)}</b><span>${esc(f.from)}</span></div>${ico('plane')}<div><b>${esc(f.arr.split(' ')[0])}</b><span>${esc(f.to)}${f.arr.includes('(') ? ' · ' + esc(f.arr.split(' ')[1].replace(/[()]/g, '')) : ''}</span></div></div>
    <div class="ft"><span>הזמנה: <span class="code">${esc(f.ref)}</span></span>${f.note ? `<span class="muted">${esc(f.note)}</span>` : ''}</div>
    <div style="padding:0 16px 14px">${attachUI('fl' + i)}</div></div>`).join('');
  const ho = D.hotels.map((h, i) => `<div class="card"><div class="row"><h3 style="font-size:19px">${esc(h.name)}</h3><span class="status ok">סגור</span></div>
    <div class="muted small">${esc(h.dates)}</div>
    <dl class="kv"><dt>הזמנה</dt><dd class="code" style="font-size:14px">${esc(h.ref)}</dd><dt>חדר</dt><dd>${esc(h.room)}</dd><dt>תשלום</dt><dd>${esc(h.pay)}</dd><dt>ביטול</dt><dd>${esc(h.cancel)}</dd></dl>
    <div class="btns"><a class="btn alt" href="${maps(h.q)}" target="_blank" rel="noopener">${ico('pin')} ניווט</a></div>${attachUI('ho' + i)}</div>`).join('');
  const tr = D.transfers.map((t, i) => { const k = 'tr' + i, ok = !!done[k]; return `<div class="card"><div class="row"><b>${esc(t.what)}</b><button class="status ${ok ? 'ok' : 'todo'}" style="border:0" data-done="${k}">${ok ? 'הוזמן ✓' : 'לא הוזמן'}</button></div>
    <div class="muted small">${esc(t.when)} · ${esc(t.dur)} · ${esc(t.price)}</div><p class="small" style="margin:6px 0 0">${esc(t.how)}</p>${attachUI(k)}</div>`; }).join('');
  const rs = D.reserve.map((t, i) => { const k = 'rs' + i, ok = t.status === 'ok' || !!done[k]; return `<div class="card"><div class="row"><b>${esc(t.what)}</b><button class="status ${ok ? 'ok' : 'todo'}" style="border:0" ${t.status === 'ok' ? '' : `data-done="${k}"`}>${ok ? 'הוזמן ✓' : 'להזמין'}</button></div>
    <div class="muted small">${esc(t.when)}${t.note ? ' · ' + esc(t.note) : ''}</div>${attachUI(k)}</div>`; }).join('');
  return `<section class="view"><div class="bar"><h1>הזמנות ומסמכים</h1></div><div class="wrap">
    <p class="muted small" style="margin-top:0">לחיצה על "לא הוזמן" מסמנת שהוזמן. אישורים שמצרפים נשמרים רק בטלפון הזה.</p>
    <div class="sec">${ico('plane')} טיסות</div>${fl}
    <div class="sec">${ico('bed')} מלונות</div>${ho}
    <div class="sec">${ico('car')} העברות <small>עוד לא הוזמנו</small></div>${tr}
    <div class="sec">${ico('ticket')} פעילויות ומסעדות</div>${rs}
    <div class="sec">חיובים צפויים</div><div class="card"><ul class="facts">${D.charges.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
  </div></section>`;
}

const ECATS = ['אוכל', 'תחבורה', 'עיסוי', 'אטרקציות', 'קניות', 'מלון', 'אחר'];
function vMoney() {
  const tot = exps.reduce((a, e) => a + toILS(e), 0);
  const r = rates();
  const by = ECATS.map(c => [c, exps.filter(e => e.cat === c).reduce((a, e) => a + toILS(e), 0)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
  const max = by[0]?.[1] || 1;
  const days = [...new Set(exps.map(e => e.d))].sort().reverse();
  const pre = store.get('pre', 17326);
  const used = pre + tot, pct = Math.min(100, used / D.meta.budget * 100);
  return `<section class="view"><div class="bar"><h1>הוצאות</h1><button class="icon-btn" data-sheet="rates" aria-label="שערים">${ico('gear')}</button></div><div class="wrap">
    <div class="card"><div class="muted small">הוצאנו בטיול</div><div class="big">₪${money(tot)}</div>
      <div class="muted small num">≈ ${money(tot * r.thb)} באט · ${exps.length} הוצאות</div>
      <div class="prog${used > D.meta.budget ? ' over' : ''}"><i style="width:${pct}%"></i></div>
      <div class="muted small" style="margin-top:6px">כולל ₪${money(pre)} ששולמו מראש (מלונות וטיסות פנימיות), נשארו <b>₪${money(D.meta.budget - used)}</b> מתוך ₪${money(D.meta.budget)}</div></div>
    ${by.length ? `<div class="card bars">${by.map(([c, v]) => `<div class="b"><span>${c}</span><span class="tr"><i style="width:${v / max * 100}%"></i></span><span class="num">₪${money(v)}</span></div>`).join('')}</div>` : ''}
    ${days.map(d => `<div class="dayh">${esc(fmt(d, { weekday: 'long', day: 'numeric', month: 'long' }))}</div><div class="card" style="padding:4px 16px">${exps.filter(e => e.d === d).map(e => `<div class="exp"><div><b>${esc(e.note || e.cat)}</b><div class="c">${esc(e.cat)}</div></div><div class="num" style="text-align:end"><b>${e.cur === 'THB' ? money(e.amt) + ' ฿' : e.cur === 'USD' ? '$' + money(e.amt) : '₪' + money(e.amt)}</b>${e.cur !== 'ILS' ? `<div class="c">₪${money(toILS(e))}</div>` : ''}</div><button class="x" data-del="${e.id}" aria-label="מחיקה">×</button></div>`).join('')}</div>`).join('')}
    ${exps.length ? '' : '<div class="card muted">עוד אין הוצאות. לוחצים על "הוצאה" כדי להוסיף.</div>'}
    <div class="btns"><button class="btn ghost" data-copy-exp>העתקת סיכום</button></div>
  </div><button class="fab" data-sheet="exp">${ico('plus')} הוצאה</button></section>`;
}

function vMore() {
  const tiles = [['photos', 'image', 'תמונות', (D.photos || []).length ? `${D.photos.length} תמונות` : 'בקרוב'], ['pack', 'list', 'רשימת ציוד', `${countDone('p')} מסומנים`], ['pre', 'check', 'לפני הטיסה', `${countDone('t')} מתוך ${D.pretrip.length}`], ['thai', 'chat', 'תאילנדית ונהג', 'ביטויים וכרטיסים'], ['info', 'info', 'מידע שימושי', 'ויזה, כסף, חוקים'], ['install', 'phone2', 'התקנה', 'אייפון ואנדרואיד'], ['about', 'gear', 'הגדרות', 'קרדיטים ואיפוס']];
  return `<section class="view"><div class="bar"><h1>עוד</h1></div><div class="wrap">
    <div class="grid"><button class="tile sos" data-page="sos">${ico('sos')}<div><b>חירום</b><br><span>טלפונים ובתי חולים</span></div></button>
    ${tiles.map(([p, i, t, s]) => `<button class="tile" data-page="${p}">${ico(i)}<div><b>${t}</b><br><span>${s}</span></div></button>`).join('')}</div>
  </div></section>`;
}
const countDone = pre => Object.keys(checked).filter(k => k.startsWith(pre) && checked[k]).length;

function vPage() {
  const p = S.page, back = `<button class="icon-btn" data-back aria-label="חזרה">${ico('back')}</button>`;
  const bar = t => `<div class="bar">${back}<h1>${t}</h1></div>`;
  if (p === 'photos') return vPhotos(bar);
  if (p === 'pack') {
    const all = D.packing.reduce((a, g) => a + g.items.length, 0);
    return `<section class="view">${bar('רשימת ציוד')}<div class="wrap"><div class="card"><div class="row"><b>ארוזים</b><span class="num">${countDone('p')} / ${all}</span></div><div class="prog"><i style="width:${countDone('p') / all * 100}%"></i></div></div>
      ${D.packing.map((g, gi) => `<div class="sec">${esc(g.g)}</div><div class="card" style="padding:4px 16px">${g.items.map((t, ii) => chk(`p${gi}.${ii}`, t)).join('')}</div>`).join('')}
      <p class="muted small">הסימונים נשמרים בטלפון הזה בלבד.</p></div></section>`;
  }
  if (p === 'pre') return `<section class="view">${bar('לפני הטיסה')}<div class="wrap"><div class="card" style="padding:4px 16px">${D.pretrip.map((t, i) => chk('t' + i, t)).join('')}</div>
    <div class="btns"><a class="btn" href="https://tdac.immigration.go.th" target="_blank" rel="noopener">טופס TDAC הרשמי</a></div></div></section>`;
  if (p === 'thai') return `<section class="view">${bar('תאילנדית ונהג')}<div class="wrap">
    <div class="sec">${ico('car')} כרטיס לנהג <small>לוחצים ומראים</small></div>
    <div class="card" style="padding:4px 16px">${D.driver.map((x, i) => `<div class="phrase" style="cursor:pointer" data-drv="${i}"><div><b>${esc(x[0])}</b><div class="th">${esc(x[2])}</div></div><span class="map">${ico('fwd')}</span></div>`).join('')}</div>
    <div class="sec">${ico('chat')} מילים שימושיות</div>
    <div class="card" style="padding:4px 16px">${D.phrases.map((x, i) => `<div class="phrase" style="cursor:pointer" data-phr="${i}"><div><b>${esc(x[0])}</b><div class="th">${esc(x[1])}</div><div class="say">${esc(x[2])}</div></div><span class="map">${ico('fwd')}</span></div>`).join('')}</div></div></section>`;
  if (p === 'sos') return `<section class="view">${bar('חירום')}<div class="wrap"><div class="card" style="padding:4px 16px">${D.emergency.map(e => `<div class="tel"><span>${esc(e[0])}</span><a href="tel:${esc(e[1])}">${esc(e[2] || e[1])}</a></div>`).join('')}</div>
    <div class="card small">שגרירות ישראל: Ocean Tower 2, ‏Sukhumvit Soi 19, בנגקוק. בבית חולים פרטי מבקשים לפתוח תיק דרך הביטוח.</div></div></section>`;
  if (p === 'info') return `<section class="view">${bar('מידע שימושי')}<div class="wrap">${D.info.map(s => `<div class="sec">${esc(s.h)}</div><div class="card"><ul class="facts">${s.x.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>`;
  if (p === 'install') return `<section class="view">${bar('התקנה למסך הבית')}<div class="wrap">${installSteps()}</div></section>`;
  if (p === 'about') return `<section class="view">${bar('הגדרות')}<div class="wrap">
    <div class="card"><b>גרסה ${esc(D.meta.version || '1.0')}</b> · <span class="muted">עודכנה ${esc(D.meta.updated)}</span></div><div class="card"><b>האפליקציה עובדת גם בלי אינטרנט.</b><p class="small muted" style="margin:6px 0 0">כל המידע נשמר בטלפון אחרי הפתיחה הראשונה. הוצאות, סימונים ואישורים שמצרפים נשמרים רק במכשיר הזה. עודכן: ${esc(D.meta.updated)}.</p>
    <div class="btns"><button class="btn alt" data-update>בדיקת עדכון</button></div></div>
    <div class="sec">איפוס</div><div class="card"><p class="small" style="margin-top:0">מוחק מהטלפון הזה את ההוצאות והסימונים.</p><button class="btn ghost" data-reset>איפוס הנתונים במכשיר</button><span id="rs2"></span></div>
    <div class="sec">קרדיט לתמונות</div><ul class="card credits">${D.credits.map(c => `<li>${esc(c[0])}: ${esc(c[1])}, ${esc(c[2])}, Wikimedia Commons</li>`).join('')}</ul></div></section>`;
  return '';
}
const PSECS = [['pattaya', 'פטאיה'], ['samui', 'קוסמוי'], ['bangkok', 'בנגקוק'], ['thai', 'מיוחד לתאילנד']];
const photoList = () => PSECS.flatMap(([id]) => (D.photos || []).filter(p => p.sec === id));
const credit = p => p.need && (p.credit || p.lic) ? `צילום: ${p.credit || 'לא ידוע'}${p.lic ? ' · ' + p.lic : ''}${p.chg ? ' · ' + p.chg : ''}` : '';
function vPhotos(bar) {
  const all = photoList();
  const head = `${bar('תמונות')}<div class="wrap"><p class="lead">תמונות מהמקומות שלנו בתאילנד, לפי חלקי הטיול. לוחצים על תמונה כדי להגדיל אותה.</p>`;
  if (!all.length) return `<section class="view">${head}<div class="card"><b>עוד אין כאן תמונות.</b><p class="muted" style="margin:6px 0 0">התמונות יופיעו כאן אחרי העדכון הבא של האפליקציה, מחולקות לפטאיה, קוסמוי, בנגקוק ומיוחד לתאילנד.</p></div></div></section>`;
  let i = 0;
  return `<section class="view">${head}
    <div class="seg" role="navigation" aria-label="מעבר לחלק">${PSECS.map(([id, n]) => `<button data-jump="ps-${id}">${n}</button>`).join('')}</div>
    ${PSECS.map(([id, n]) => { const list = all.filter(p => p.sec === id); return `<h2 class="sec" id="ps-${id}">${n}<small>${list.length ? list.length + ' תמונות' : ''}</small></h2>
      ${list.length ? `<div class="pgrid">${list.map(p => { const k = i++; return `<figure class="pcard"><button class="pbtn" data-photo="${k}" aria-label="הגדלת התמונה${p.cap ? ': ' + esc(p.cap) : ''}"><img src="photos/${esc(p.id)}.jpg" alt="${esc(p.cap)}" loading="lazy" width="${+p.w || 4}" height="${+p.h || 3}"></button><figcaption>${esc(p.cap) || '<span class="muted">בלי כיתוב</span>'}${credit(p) ? `<span class="cr">${esc(credit(p))}</span>` : ''}</figcaption></figure>`; }).join('')}</div>` : '<div class="card muted">אין תמונות בחלק הזה.</div>'}`; }).join('')}
    <div class="btns" style="margin-top:20px"><button class="btn ghost" data-jump="top">חזרה למעלה</button></div></div></section>`;
}
function viewer(k) {
  const all = photoList(); if (!all.length) return;
  k = (k + all.length) % all.length;
  const p = all[k];
  let v = document.querySelector('.viewer');
  if (!v) { v = document.createElement('div'); v.className = 'viewer'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); document.body.append(v); try { history.pushState({ ...S, viewer: 1 }, ''); } catch {} }
  v.dataset.k = k;
  v.setAttribute('aria-label', 'תמונה ' + (k + 1) + ' מתוך ' + all.length);
  v.innerHTML = `<div class="vtop"><span class="vcount">${k + 1} מתוך ${all.length}</span><button class="vbtn" data-v="close">סגירה ×</button></div>
    <div class="vimg"><img src="photos/${esc(p.id)}.jpg" alt="${esc(p.cap)}"></div>
    <div class="vcap">${esc(p.cap)}${credit(p) ? `<span class="cr">${esc(credit(p))}</span>` : ''}</div>
    <div class="vnav"><button class="vbtn" data-v="prev">${ico('back')} הקודמת</button><button class="vbtn" data-v="next">הבאה ${ico('fwd')}</button></div>`;
  v.querySelector('[data-v=close]').focus();
}
const closeViewer = () => { const v = document.querySelector('.viewer'); if (v) { v.remove(); if (history.state && history.state.viewer) history.back(); } };
document.addEventListener('click', e => {
  const b = e.target.closest('.viewer [data-v]'); if (!b) return;
  const k = +document.querySelector('.viewer').dataset.k;
  if (b.dataset.v === 'close') closeViewer(); else viewer(k + (b.dataset.v === 'next' ? 1 : -1));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { const sc = document.querySelector('.scrim'); if (sc) { sc.remove(); return; } const dr = document.querySelector('.driver'); if (dr) { dr.remove(); return; } }
  const v = document.querySelector('.viewer'); if (!v) return;
  if (e.key === 'Escape') closeViewer();
  else if (e.key === 'ArrowLeft') viewer(+v.dataset.k + 1);
  else if (e.key === 'ArrowRight') viewer(+v.dataset.k - 1);
});
let tx0 = null;
document.addEventListener('touchstart', e => { if (e.target.closest('.viewer .vimg')) tx0 = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', e => { const v = document.querySelector('.viewer'); if (!v || tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; tx0 = null; if (Math.abs(dx) > 50) viewer(+v.dataset.k + (dx > 0 ? 1 : -1)); }, { passive: true });
const chk = (k, t) => `<label class="check"><input type="checkbox" data-chk="${k}" ${checked[k] ? 'checked' : ''}><span>${esc(t)}</span></label>`;

/* ---------- install ---------- */
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let deferredPrompt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; if (S.tab === 'today') render(); });
function installBanner() {
  if (standalone() || store.get('noBanner', false)) return '';
  return `<div class="banner">${ico('download')}<p>להתקנה כאפליקציה במסך הבית</p><button class="btn" data-page-go="install">איך?</button></div>`;
}
function installSteps() {
  const ios = `<div class="card"><h3>אייפון (Safari)</h3><ol class="small"><li>לפתוח את הקישור ב-<b>Safari</b> (לא בוואטסאפ או בכרום)</li><li>ללחוץ על כפתור השיתוף (ריבוע עם חץ למעלה)</li><li>לגלול ולבחור <b>הוסף למסך הבית</b>, ואז <b>הוסף</b></li><li>לפתוח מהאייקון שנוצר. בפעם הראשונה צריך אינטרנט</li></ol></div>`;
  const and = `<div class="card"><h3>אנדרואיד (Chrome)</h3>${deferredPrompt ? `<button class="btn full" data-install>${ico('download')} התקנה עכשיו</button>` : `<ol class="small"><li>לפתוח את הקישור ב-<b>Chrome</b></li><li>ללחוץ על שלוש הנקודות למעלה</li><li>לבחור <b>הוספה למסך הבית</b> או <b>התקנת אפליקציה</b></li></ol>`}</div>`;
  return (isIOS ? ios + and : and + ios) + `<div class="card small">אם האפליקציה מבקשת קוד משפחתי, הוא בהודעה שקיבלתם עם הקישור.</div><button class="btn ghost" data-nobanner>לא להציג שוב את ההצעה</button>`;
}

/* ---------- attachments (IndexedDB) ---------- */
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('tt', 1); r.onupgradeneeded = () => r.result.createObjectStore('files', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function tx(mode, fn) { const db = await idb(); return new Promise((ok, no) => { const t = db.transaction('files', mode); const s = t.objectStore('files'); const r = fn(s); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); }
async function drawAtt() {
  const boxes = document.querySelectorAll('[data-att]');
  if (!boxes.length) return;
  let all = [];
  try { all = await tx('readonly', s => s.getAll()); } catch { return; }
  boxes.forEach(b => { b.innerHTML = all.filter(f => f.ref === b.dataset.att).map(f => `<span class="f"><b data-open="${f.id}" style="cursor:pointer">${esc(f.name)}</b><button class="del" data-rm="${f.id}" aria-label="הסרה">×</button></span>`).join(''); });
}
async function openFile(id) {
  const f = await tx('readonly', s => s.get(id));
  if (!f) return;
  const url = URL.createObjectURL(f.blob);
  if (f.blob.type.startsWith('image/')) sheet(`<h2>${esc(f.name)}</h2><img src="${url}" alt="" style="width:100%;border-radius:14px">`);
  else { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); }
}

/* ---------- overlays ---------- */
function sheet(html) {
  const s = document.createElement('div');
  s.className = 'scrim';
  s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="row"><div class="grab"></div><button class="btn alt" data-close>סגירה ×</button></div>${html}</div>`;
  s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) s.remove(); });
  document.body.append(s);
  return s;
}
function bigCard(he, en, th) {
  const d = document.createElement('div');
  d.className = 'driver';
  d.innerHTML = `<button class="icon-btn" aria-label="סגירה">×</button><div class="th" lang="th">${esc(th)}</div>${en ? `<div class="en">${esc(en)}</div>` : ''}<div class="he">${esc(he)}</div>`;
  d.addEventListener('click', () => d.remove());
  document.body.append(d);
}
function expSheet() {
  let cur = store.get('lastCur', 'THB'), cat = 'אוכל';
  const s = sheet(`<h2>הוצאה חדשה</h2>
    <input class="in amount" id="amt" inputmode="decimal" placeholder="0" autocomplete="off">
    <label class="f">מטבע</label><div class="opts" id="cur">${[['THB', 'באט ฿'], ['ILS', 'שקל ₪'], ['USD', 'דולר $']].map(([k, v]) => `<button data-v="${k}" aria-pressed="${k === cur}">${v}</button>`).join('')}</div>
    <label class="f">קטגוריה</label><div class="opts" id="cat">${ECATS.map(c => `<button data-v="${c}" aria-pressed="${c === cat}">${c}</button>`).join('')}</div>
    <label class="f" for="note">על מה</label><input class="in" id="note" placeholder="למשל: ארוחת ערב ב-PuPen">
    <label class="f" for="edate">תאריך</label><input class="in" id="edate" type="date" value="${isoToday()}">
    <div class="btns" style="margin-top:18px"><button class="btn full" id="save">שמירה</button></div>`);
  const pick = (id, set) => s.querySelector('#' + id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; s.querySelectorAll(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', x === b)); set(b.dataset.v); });
  pick('cur', v => cur = v); pick('cat', v => cat = v);
  setTimeout(() => s.querySelector('#amt').focus(), 50);
  s.querySelector('#save').addEventListener('click', () => {
    const amt = parseFloat(s.querySelector('#amt').value.replace(',', '.'));
    if (!(amt > 0)) { toast('צריך להזין סכום'); return; }
    exps.push({ id: Date.now().toString(36), amt, cur, cat, note: s.querySelector('#note').value.trim(), d: s.querySelector('#edate').value || isoToday() });
    store.set('exp', exps); store.set('lastCur', cur); s.remove(); render(); toast('נשמר');
  });
}
function ratesSheet() {
  const r = rates();
  const s = sheet(`<h2>שערים ותקציב</h2>
    <label class="f" for="r1">כמה באט בשקל אחד</label><input class="in" id="r1" inputmode="decimal" value="${r.thb}">
    <label class="f" for="r2">כמה שקלים בדולר אחד</label><input class="in" id="r2" inputmode="decimal" value="${r.usd}">
    <label class="f" for="r3">שולם מראש (₪), נספר בתקציב</label><input class="in" id="r3" inputmode="numeric" value="${store.get('pre', 17326)}">
    <p class="small muted">ברירת מחדל: מלונות 14,956 ₪ וטיסות פנימיות כ-2,370 ₪, לפי המדריך.</p>
    <div class="btns"><button class="btn full" id="rs">שמירה</button></div>`);
  s.querySelector('#rs').addEventListener('click', () => {
    const a = parseFloat(s.querySelector('#r1').value), b = parseFloat(s.querySelector('#r2').value), c = parseFloat(s.querySelector('#r3').value);
    if (a > 0) store.set('thb', a); if (b > 0) store.set('usd', b); if (c >= 0) store.set('pre', c);
    s.remove(); render();
  });
}

/* ---------- weather (online only) ---------- */
async function weather() {
  const el = $('#wx'); if (!el) return;
  const day = D.days.find(x => x.d === (S.day || isoToday())); if (!day) return;
  const r = regionOf(day.r); if (!r) return;
  const diff = daysBetween(isoToday(), day.d); if (diff < 0 || diff > 14) return;
  const key = 'wx.' + day.d; const c = store.get(key);
  const show = w => { el.innerHTML = `${ico(w.p >= 50 ? 'rain' : 'sun')} ${Math.round(w.t)}° · ${w.p}% גשם`; };
  if (c && Date.now() - c.at < 3 * 36e5) return show(c);
  try {
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${r.lat}&longitude=${r.lon}&daily=temperature_2m_max,precipitation_probability_max&timezone=Asia%2FBangkok&start_date=${day.d}&end_date=${day.d}`;
    const j = await (await fetch(u)).json();
    const w = { t: j.daily.temperature_2m_max[0], p: j.daily.precipitation_probability_max[0] ?? 0, at: Date.now() };
    store.set(key, w); if ($('#wx')) show(w);
  } catch {}
}

/* ---------- render ---------- */
const TABS = [['today', 'sun', 'היום'], ['route', 'route', 'מסלול'], ['book', 'ticket', 'הזמנות'], ['money', 'wallet', 'הוצאות'], ['more', 'more', 'עוד']];
function render() {
  let html;
  if (S.tab === 'route' && S.region) html = vRegion();
  else if (S.tab === 'more' && S.page) html = vPage();
  else html = { today: vToday, route: vRoute, book: vBook, money: vMoney, more: vMore }[S.tab]();
  app.innerHTML = html + `<nav class="tabs"><div class="in">${TABS.map(([k, i, t]) => `<button data-tab="${k}" aria-current="${S.tab === k}">${ico(i)}${t}</button>`).join('')}</div></nav>`;
  if (S.tab === 'today') { const c = $('#chips [aria-current=true]'); if (c) c.scrollIntoView({ inline: 'center', block: 'nearest' }); weather(); }
  drawAtt();
}

app.addEventListener('click', async e => {
  const t = e.target.closest('[data-tab],[data-day],[data-region],[data-cat],[data-back],[data-page],[data-page-go],[data-driver],[data-drv],[data-phr],[data-done],[data-del],[data-sheet],[data-open],[data-rm],[data-copy-exp],[data-reset],[data-update],[data-install],[data-nobanner],[data-photo],[data-jump]');
  if (!t) return;
  const d = t.dataset;
  if (d.photo !== undefined) return viewer(+d.photo);
  if (d.jump) { if (d.jump === 'top') window.scrollTo({ top: 0, behavior: 'smooth' }); else document.getElementById(d.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (d.tab) return go({ tab: d.tab, region: null, page: null, day: d.tab === 'today' ? null : S.day });
  if (d.day) return go({ tab: 'today', day: d.day, region: null });
  if (d.region) return go({ region: d.region, cat: 'all' });
  if (d.cat) { S.cat = d.cat; return render(); }
  if (d.back !== undefined) return history.length > 1 ? history.back() : go({ region: null, page: null });
  if (d.page) return go({ page: d.page });
  if (d.pageGo) return go({ tab: 'more', page: d.pageGo });
  if (d.driver !== undefined) { const r = D.driver[+d.driver]; return bigCard(r[0], r[1], r[2]); }
  if (d.drv !== undefined) { const r = D.driver[+d.drv]; return bigCard(r[0], r[1], r[2]); }
  if (d.phr !== undefined) { const r = D.phrases[+d.phr]; return bigCard(r[0] + ' · ' + r[2], '', r[1]); }
  if (d.done) { done[d.done] = !done[d.done]; store.set('done', done); return render(); }
  if (d.del) {
    if (t.dataset.sure) { exps = exps.filter(x => x.id !== d.del); store.set('exp', exps); return render(); }
    t.dataset.sure = 1; t.textContent = 'למחוק?'; t.style.width = 'auto'; t.style.padding = '0 8px'; t.style.color = 'var(--red)'; return;
  }
  if (d.sheet === 'exp') return expSheet();
  if (d.sheet === 'rates') return ratesSheet();
  if (d.open) return openFile(d.open);
  if (d.rm) { await tx('readwrite', s => s.delete(d.rm)); return drawAtt(); }
  if (d.copyExp !== undefined) {
    const txt = ['הוצאות הטיול לתאילנד'].concat(exps.map(x => `${x.d} · ${x.cat} · ${x.note || ''} · ${x.amt} ${x.cur}`), [`סה״כ: ₪${money(exps.reduce((a, x) => a + toILS(x), 0))}`]).join('\n');
    try { await navigator.clipboard.writeText(txt); toast('הסיכום הועתק'); } catch { toast('לא הצלחתי להעתיק'); }
    return;
  }
  if (d.reset !== undefined) {
    if (!t.dataset.sure) { t.dataset.sure = 1; t.textContent = 'ללחוץ שוב לאישור המחיקה'; return; }
    ['exp', 'chk', 'done'].forEach(k => localStorage.removeItem('tt.' + k)); location.reload(); return;
  }
  if (d.update !== undefined) { const r = await navigator.serviceWorker?.getRegistration(); await r?.update(); toast(r?.installing || r?.waiting ? 'יש עדכון, האפליקציה תתרענן' : 'זו הגרסה העדכנית'); return; }
  if (d.install !== undefined && deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; return; }
  if (d.nobanner !== undefined) { store.set('noBanner', true); toast('בסדר, לא נציג'); return; }
});
app.addEventListener('change', async e => {
  const c = e.target.closest('[data-chk]');
  if (c) { checked[c.dataset.chk] = c.checked; store.set('chk', checked); if (S.page === 'pack') { const all = D.packing.reduce((a, g) => a + g.items.length, 0); const b = $('.prog i'); if (b) b.style.width = countDone('p') / all * 100 + '%'; const n = $('.card .num'); if (n) n.textContent = `${countDone('p')} / ${all}`; } return; }
  const f = e.target.closest('[data-attach]');
  if (f && f.files[0]) {
    const file = f.files[0];
    try { await tx('readwrite', s => s.put({ id: Date.now().toString(36), ref: f.dataset.attach, name: file.name || 'אישור', blob: file })); toast('האישור נשמר בטלפון'); }
    catch { toast('לא הצלחתי לשמור את הקובץ'); }
    f.value = ''; drawAtt();
  }
});

/* ---------- boot ---------- */
function lockScreen(err) {
  app.innerHTML = `<section class="lock" style="background-image:linear-gradient(180deg,rgba(5,25,28,.1),rgba(5,25,28,.85)),url(${IMG('choengmon')})">
    <h1>תאילנד 2027</h1><p>פטאיה · קוה סמוי · בנגקוק<br>20/01 – 03/02</p>
    <label class="f" for="code" style="color:#fff">הקוד המשפחתי</label>
    <input class="in" id="code" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="xxxxx-xxxxx">
    <div class="err" id="err">${esc(err || '')}</div>
    <button class="btn full" id="go" style="background:#f08a24;color:#fff;min-height:54px;font-size:18px">כניסה</button></section>`;
  const tryIt = async () => { const v = $('#code').value; $('#go').textContent = 'פותח...'; await unlock(v, true); };
  $('#go').addEventListener('click', tryIt);
  $('#code').addEventListener('keydown', e => { if (e.key === 'Enter') tryIt(); });
}
async function unlock(code, manual) {
  try {
    D = await decrypt(code);
    store.set('key', code.trim().toLowerCase());
    try { history.replaceState({ ...S }, ''); } catch {}
    render();
  } catch (e) {
    if (manual) lockScreen(navigator.onLine === false && !(await caches.has?.('tt-v1').catch(() => false)) ? 'אין חיבור לאינטרנט. בפעם הראשונה צריך אינטרנט.' : 'הקוד לא נכון. כדאי לבדוק שוב בהודעה.');
    else lockScreen();
  }
}
const hk = (location.hash.match(/k=([\w-]+)/) || [])[1];
const saved = store.get('key', '');
if (hk || saved) unlock(hk || saved, false); else lockScreen();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  let had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) location.reload(); had = true; });
}
}
