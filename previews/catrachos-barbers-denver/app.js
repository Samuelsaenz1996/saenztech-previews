/* Catrachos — shared: Supabase API, shop data, header/footer, language, walk-in dialog */
{
const CFG = {
  url: 'https://saykmycdhspyjsuxqwem.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNheWtteWNkaHNweWpzdXhxd2VtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5Mjc0MDgsImV4cCI6MjExMTUwMzQwOH0.UeOk2YtoJcwXjVCAj2A2tGpCTkdtHxzd0DcarVKuWrw',
  shop: 'catrachos', tz: 'America/Denver'
};
window.CFG = CFG;
/* ?shop=catrachos-demo switches every page to the always-open demo shop (remembered for this tab) */
{
  const SHOPS = ['catrachos', 'catrachos-demo'];
  let q = null; try { q = new URLSearchParams(location.search).get('shop'); } catch(e) {}
  let ss = null; try { ss = sessionStorage.getItem('cat-shop'); } catch(e) {}
  const pick = SHOPS.includes(q) ? q : SHOPS.includes(ss) ? ss : 'catrachos';
  CFG.shop = pick; CFG.demoShop = pick === 'catrachos-demo';
  try { sessionStorage.setItem('cat-shop', pick); } catch(e) {}
}
/* same-origin message bus: screens refresh instantly when another screen changes something */
window.bus = { ch: null, post(m){ try { this.ch && this.ch.postMessage(m); } catch(e) {} }, on(f){ this.ch && this.ch.addEventListener('message', e => f(e.data)); } };
try { window.bus.ch = new BroadcastChannel('catrachos'); } catch(e) {}

const SHOP = {
  phone: '(303) 937-9253', tel: '+13039379253',
  addr: '333 S Federal Blvd, Denver, CO 80219',
  maps: 'https://www.google.com/maps/search/?api=1&query=333+S+Federal+Blvd+Denver+CO+80219',
  ig: 'https://instagram.com/catrachos.barber', fb: 'https://facebook.com/catrachos.barber', tt: 'https://tiktok.com/@catrachosbarbers'
};
window.SHOP = SHOP;

const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} },
  del(k){ try { localStorage.removeItem(k); } catch(e){} }
};
window.store = store;

/* ───────── API ───────── */
const ERR = {
  slot_taken: ['That time was just taken. Please pick another.', 'Ese horario se acaba de ocupar. Escoge otro.'],
  shop_closed: ["We're closed right now — the line opens when we do.", 'Estamos cerrados — la fila abre cuando abrimos.'],
  phone_invalid: ['Please enter a 10-digit phone number.', 'Escribe un número de 10 dígitos.'],
  phone_required: ['We need your mobile number to text you.', 'Necesitamos tu celular para avisarte.'],
  name_required: ['Please enter your name.', 'Escribe tu nombre.'],
  email_invalid: ['That email doesn\'t look right.', 'Ese correo no parece correcto.'],
  too_many_bookings: ['You already have 3 upcoming bookings. Call us to change one.', 'Ya tienes 3 citas próximas. Llámanos para cambiar una.'],
  line_full: ['The line is full right now. Please try again soon.', 'La fila está llena. Intenta de nuevo pronto.'],
  service_required: ['Pick at least one main service (designs are add-ons).', 'Escoge al menos un servicio principal (los diseños son adicionales).'],
  service_conflict: ['Pick either Haircut or Kids cut — for a second person, check them in separately.', 'Escoge Corte o Corte de niños — para otra persona, regístrala por separado.'],
  service_invalid: ['Something changed on the menu — please refresh.', 'Algo cambió en el menú — recarga la página.'],
  invalid_credentials: ['Wrong email or password.', 'Correo o contraseña incorrectos.'],
  bad_login: ['Wrong email or password.', 'Correo o contraseña incorrectos.'],
  not_allowed: ['This account isn\'t set up as staff for this shop.', 'Esta cuenta no está registrada como personal de esta barbería.'],
  not_enough_stamps: ['Not enough stamps for a free cut yet.', 'Aún no tiene suficientes sellos para un corte gratis.'],
  note_required: ['Add a reason for the change.', 'Escribe el motivo del cambio.'],
  bad_amount: ['That change would put stamps below zero or is too big.', 'Ese cambio deja los sellos bajo cero o es muy grande.'],
  schedule_empty: ['Pick at least one work day.', 'Escoge al menos un día de trabajo.'],
  bad_hours: ['Each day must end after it starts.', 'Cada día debe terminar después de empezar.'],
  bad_time: ['That time already passed.', 'Esa hora ya pasó.'],
  bad_status: ['That person was already moved — refreshing.', 'Esa persona ya se movió — actualizando.'],
  network: ["We couldn't reach the shop's system. Check your connection and try again.", 'No pudimos conectar. Revisa tu conexión e intenta de nuevo.']
};
class ApiError extends Error { constructor(code){ super(code); this.code = code; } }
const api = {
  live: false,
  async req(path, opts = {}){
    let r;
    try {
      r = await fetch(`${CFG.url}/rest/v1/${path}`, { ...opts, headers: {
        apikey: CFG.key, Authorization: `Bearer ${api.token || CFG.key}`, 'Content-Type': 'application/json', ...(opts.headers||{}) } });
    } catch(e) { throw new ApiError('network'); }
    const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch(e) { j = t; }
    if (r.status === 401 && api.onUnauthorized) api.onUnauthorized();
    if (!r.ok) throw new ApiError((j && (j.message || j.error_description || j.msg)) || 'network');
    return j;
  },
  token: null, onUnauthorized: null,
  async auth(grant, body){
    let r;
    try { r = await fetch(`${CFG.url}/auth/v1/token?grant_type=${grant}`, { method:'POST', headers:{ apikey: CFG.key, 'Content-Type':'application/json' }, body: JSON.stringify(body) }); }
    catch(e) { throw new ApiError('network'); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new ApiError(j.error_code || j.error || 'bad_login');
    return j;
  },
  rpc(fn, args){ return api.req(`rpc/${fn}`, { method:'POST', body: JSON.stringify(args || {}) }); },
  msg(e){ const m = ERR[e && e.code] || ERR.network; return window.lang && window.lang()==='es' ? m[1] : m[0]; }
};
window.api = api; window.ApiError = ApiError;

/* Hours fallback (0=Sun … 6=Sat), replaced by the database when live */
window.HOURS = {0:[10,14],1:[10,20],2:[10,20],3:[10,20],4:[10,20],5:[10,20],6:[9,18]};

/* ───────── Load shop data from the database (falls back to data.js) ───────── */
window.ready = (async () => {
  try {
    const sel = 'id,name,first_visit_discount_cents,stamps_for_reward,' +
      'services(id,slug,name_en,name_es,desc_en,desc_es,price_cents,price_max_cents,duration_min,is_addon,sort,active,exclusive_group),' +
      'barbers(id,slug,name,specialty_en,specialty_es,years,tags,photo_url,instagram,sort,active),' +
      'business_hours(weekday,opens,closes)';
    const rows = await api.req(`shops?slug=eq.${CFG.shop}&select=${encodeURIComponent(sel)}`);
    const s = rows && rows[0];
    if (!s) throw new ApiError('network');
    window.SHOP_ID = s.id;
    window.SERVICES = s.services.filter(x=>x.active).sort((a,b)=>a.sort-b.sort).map(x => ({
      id:x.slug, uuid:x.id, en:x.name_en, es:x.name_es, den:x.desc_en||'', des:x.desc_es||'',
      price:x.price_cents/100, max:x.price_max_cents ? x.price_max_cents/100 : undefined,
      from:!!x.price_max_cents, mins:x.duration_min, addon:x.is_addon, group:x.exclusive_group || null }));
    window.BARBERS = s.barbers.filter(x=>x.active).sort((a,b)=>a.sort-b.sort).map(x => ({
      id:x.slug, uuid:x.id, name:x.name, i:(x.name||'?')[0].toUpperCase(), yrs:x.years,
      en:x.specialty_en||'', es:x.specialty_es||'', tags:x.tags||[], photo:x.photo_url, ig:x.instagram }));
    const H = {}; s.business_hours.forEach(h => { H[h.weekday] = [parseInt(h.opens,10), parseInt(h.closes,10)]; });
    window.HOURS = H;
    window.STAMPS_NEEDED = s.stamps_for_reward;
    api.live = true;
  } catch(e) { api.live = false; }
  document.documentElement.dataset.mode = api.live ? 'live' : 'demo';
  return api.live;
})();

/* ───────── helpers ───────── */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.esc = esc;
/* toggle a service in a selection; services sharing a group (Haircut / Kids cut) replace each other */
window.toggleService = (list, id) => {
  if (list.includes(id)) return list.filter(x => x !== id);
  const s = (window.SERVICES||[]).find(x => x.id === id);
  const same = s && s.group ? (window.SERVICES||[]).filter(x => x.group === s.group).map(x => x.id) : [];
  return [...list.filter(x => !same.includes(x)), id];
};
const L = (en,es) => `<span lang="en">${en}</span><span lang="es">${es}</span>`;
window.L = L;
const fmt = h => { const ap = h >= 12 ? 'pm' : 'am'; const x = h % 12 || 12; return `${x}:00 ${ap}`; };
window.fmtHour = fmt;
const dayNames = [['Sunday','Domingo'],['Monday','Lunes'],['Tuesday','Martes'],['Wednesday','Miércoles'],['Thursday','Jueves'],['Friday','Viernes'],['Saturday','Sábado']];
const shopToday = () => new Date(new Date().toLocaleString('en-US',{timeZone:CFG.tz})).getDay();
window.hoursRows = () => [1,2,3,4,5,6,0].filter(d => HOURS[d]).map(d => {
  const [o,c] = HOURS[d]; const today = shopToday() === d;
  return `<tr${today?' class="today"':''}><td>${L(dayNames[d][0],dayNames[d][1])}${today?' · '+L('today','hoy'):''}</td><td>${fmt(o)} – ${fmt(c)}</td></tr>`;
}).join('');
/* text of the visible language variant inside an element: the exact consent wording shown */
window.shownText = el => { const v = el.querySelector(`[lang="${window.lang()}"]`) || el; return v.textContent.replace(/\s+/g,' ').trim(); };

const chrome = document.body.dataset.chrome !== 'none';
/* concept label when hosted as a Saenztech preview (never on the shop's real domain) */
const isPreviewHost = /github\.io$/.test(location.hostname);
if (isPreviewHost) {
  const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.append(m);
}
const page = document.body.dataset.page;

/* SVG sprite */
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-ig" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></symbol>
<symbol id="i-fb" viewBox="0 0 24 24"><path fill="currentColor" d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></symbol>
<symbol id="i-tt" viewBox="0 0 24 24"><path fill="currentColor" d="M16 3c.4 2.4 1.9 4 4.5 4.3v3.5a8 8 0 0 1-4.4-1.4v6.3A6 6 0 1 1 10 9.8v3.6a2.5 2.5 0 1 0 2.5 2.5V3z"/></symbol>
</svg>`);

const links = [
  ['index.html','home','Home','Inicio'], ['services.html','services','Services','Servicios'],
  ['barbers.html','barbers','Barbers','Barberos'], ['gallery.html','gallery','Gallery','Galería'],
  ['rewards.html','rewards','Rewards','Recompensas'], ['visit.html','visit','Visit','Visítanos']
];

let header = null;
if (chrome) {
  header = document.createElement('header');
  header.className = 'top';
  header.innerHTML = `<div class="wrap">
    <a class="brand" href="index.html" aria-label="Catrachos Barbers home">
      <img src="img/logo-sticker.png" alt="" width="64" height="52">
      <span><b>CATRACHOS</b><small>BARBERS · DENVER</small></span>
    </a>
    <nav class="nav" aria-label="Main">${links.map(([h,k,en,es]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${L(en,es)}</a>`).join('')}</nav>
    <div class="tools">
      <div class="lang" role="group" aria-label="Language"><button type="button" data-l="en" aria-pressed="false">EN</button><button type="button" data-l="es" aria-pressed="false">ES</button></div>
      <a class="btn primary sm" href="book.html">${L('Book now','Reservar')}</a>
      <button class="menu" type="button" aria-expanded="false">${L('Menu','Menú')}</button>
    </div></div>`;
  document.body.prepend(header);
  header.querySelector('.menu').addEventListener('click', e => {
    const open = header.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', open);
  });

  const footer = document.createElement('footer');
  footer.className = 'foot';
  footer.innerHTML = `<div class="wrap"><div class="grid">
    <div><img class="wm" src="img/wordmark-white.png" alt="Catrachos Barber's" loading="lazy"><p class="muted">${L('Family-owned and proud. Sharp cuts, clean fades and a chair that feels like home, for every age.','Negocio familiar y orgulloso. Cortes finos, fades limpios y una silla que se siente como en casa, para todas las edades.')}</p>
    <div class="social"><a href="${SHOP.ig}" aria-label="Instagram"><svg><use href="#i-ig"/></svg></a><a href="${SHOP.fb}" aria-label="Facebook"><svg><use href="#i-fb"/></svg></a><a href="${SHOP.tt}" aria-label="TikTok"><svg><use href="#i-tt"/></svg></a></div></div>
    <div><h4>${L('Visit us','Visítanos')}</h4><ul><li><a href="${SHOP.maps}">${SHOP.addr}</a></li><li><a href="tel:${SHOP.tel}">${SHOP.phone}</a></li></ul></div>
    <div><h4>${L('Hours','Horario')}</h4><ul class="muted"><li>${L('Mon–Fri','Lun–Vie')} 10am – 8pm</li><li>${L('Saturday','Sábado')} 9am – 6pm</li><li>${L('Sunday','Domingo')} 10am – 2pm</li><li style="color:#fff;font-weight:700">${L('Cash only','Solo efectivo')}</li></ul></div>
    <div><h4>${L('Explore','Explora')}</h4><ul>${links.slice(1).map(([h,,en,es]) => `<li><a href="${h}">${L(en,es)}</a></li>`).join('')}<li><a href="book.html">${L('Book an appointment','Reservar una cita')}</a></li></ul></div>
  </div>
  <div class="copy"><span>© ${new Date().getFullYear()} Catrachos Barbers. ${L('All rights reserved.','Todos los derechos reservados.')}</span><span>${L('Walk-ins always welcome','Siempre bienvenidos sin cita')} · <a href="kiosk.html">${L('In-shop check-in','Registro en tienda')}</a> · <a href="board.html">${L('TV board','Pantalla TV')}</a> · <a href="staff.html">${L('Barber login','Acceso barberos')}</a> · <a href="#" data-install>${L('Get the app','Descarga la app')}</a></span></div></div>`;
  footer.querySelector('.wrap').insertAdjacentHTML('beforeend', `<a class="made" href="https://saenz-tech.com/?utm_source=catrachos&utm_medium=footer" target="_blank" rel="noopener"><span>${L('Website by','Sitio web por')}</span><b>Saenztech</b><i>${L('Want one like it?','¿Quieres uno así?')} →</i></a>`);
  document.body.append(footer);
  if (isPreviewHost) footer.querySelector('.copy').insertAdjacentHTML('afterend', `<p class="note" style="margin-top:14px">${L('Design concept prepared by Saenztech for Catrachos Barbers — not the shop\'s official website.','Concepto de diseño preparado por Saenztech para Catrachos Barbers — no es el sitio oficial de la barbería.')}</p>`);
  document.body.insertAdjacentHTML('beforeend', `<div class="sticky-cta"><a class="btn primary" href="book.html">${L('Book','Reservar')}</a><button class="btn blue" type="button" data-join>${L('Join the line','Unirme a la fila')}</button></div>`);
}

/* ───────── language ───────── */
const setLang = l => {
  document.documentElement.dataset.lang = l; document.documentElement.lang = l;
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  document.querySelectorAll('[data-ph-en]').forEach(i => i.placeholder = i.dataset['ph' + (l==='es'?'Es':'En')]);
  document.querySelectorAll('option[data-en]').forEach(o => o.textContent = l==='es' ? o.dataset.es : o.dataset.en);
  store.set('cat-lang', l);
  document.dispatchEvent(new CustomEvent('langchange', {detail:l}));
};
window.setLang = setLang;
document.addEventListener('click', e => { const b = e.target.closest('.lang button'); if (b) { setLang(b.dataset.l); bus.post({ type:'lang', lang:b.dataset.l }); } });
bus.on(m => { if (m && m.type === 'lang' && m.lang !== window.lang()) setLang(m.lang); });
window.lang = () => document.documentElement.dataset.lang;
setLang(store.get('cat-lang') || ((navigator.language||'').toLowerCase().startsWith('es') ? 'es' : 'en'));

/* ───────── live wait (home + anywhere with [data-wait]) ───────── */
window.QUEUE = { open:true, waiting:3, est_wait_min:25 };
const paintWait = q => {
  document.querySelectorAll('[data-wait]').forEach(el => el.textContent = q.est_wait_min);
  document.querySelectorAll('[data-ahead]').forEach(el => el.textContent = q.waiting);
  document.querySelectorAll('[data-open]').forEach(el => el.hidden = !q.open);
  document.querySelectorAll('[data-closed]').forEach(el => el.hidden = q.open);
};
window.refreshQueue = async () => {
  if (api.live) { try { window.QUEUE = await api.rpc('queue_summary', { p_slug: CFG.shop }); } catch(e) {} }
  paintWait(window.QUEUE);
  return window.QUEUE;
};

bus.on(m => { if (m && m.type === 'changed') refreshQueue(); });

/* ───────── walk-in sheet (website) ───────── */
if (chrome) {
  const dlg = document.createElement('dialog'); dlg.className = 'sheet';
  dlg.innerHTML = `<div class="in"><button class="x" type="button" aria-label="Close">×</button><div id="jbody"></div></div>`;
  document.body.append(dlg);
  const $ = s => dlg.querySelector(s);
  const J = { step: 1, phone: '', r: null, name: '', barber: '', err: '' };
  const head = () => `<div class="sh-head"><span class="sh-dot"></span><span data-open>${L('<b data-ahead>–</b> waiting · about <b><span data-wait>–</span> min</b>','<b data-ahead>–</b> esperando · unos <b><span data-wait>–</span> min</b>')}</span><span data-closed hidden>${L('Closed right now','Cerrado ahora')}</span></div>`;
  const drawJ = () => {
    const body = $('#jbody'), err = J.err ? `<p class="err">${esc(J.err)}</p>` : '';
    if (J.step === 1) {
      body.innerHTML = `${head()}<h2 class="sh-t">${L('Hold your spot','Aparta tu lugar')}</h2>
        <p class="sh-s">${L('Wait wherever you like — we’ll text you when you’re up.','Espera donde quieras — te mandamos un texto cuando sigas.')}</p>
        <label class="sh-l" for="jp">${L('Mobile number','Celular')}</label>
        <input id="jp" class="sh-in" type="tel" inputmode="tel" autocomplete="tel" placeholder="(303) 555-0123" value="${esc(fmtTyping(J.phone))}">
        <p class="fine">${smsFine()}</p>${err}
        <button class="btn primary sh-go" type="button" id="jnext">${L('Continue','Continuar')}</button>`;
      bindPhone($('#jp')); setTimeout(() => $('#jp') && $('#jp').focus(), 60);
    } else if (J.step === 2) {
      const known = J.r && J.r.member && J.r.first_name;
      body.innerHTML = `${head()}${known ? welcomeHTML(J.r) : `<h2 class="sh-t">${L('Nice to meet you','Mucho gusto')}</h2>
        <label class="sh-l" for="jn">${L('First name','Nombre')}</label><input id="jn" class="sh-in" autocomplete="given-name" maxlength="40" value="${esc(J.name)}">`}
        <p class="sh-l" style="margin-top:16px">${L('Barber','Barbero')}</p>
        <div class="chips2" role="group">${[['', L('First available','El primero')]].concat((window.BARBERS || []).map(b => [b.uuid || b.id, esc(b.name)])).map(([v, t]) => `<button type="button" class="chip2" data-jb="${esc(v)}" aria-pressed="${J.barber === v}">${t}</button>`).join('')}</div>
        ${known && J.r.rewards_on ? '' : switchHTML('jrw', false)}${err}
        <button class="btn primary sh-go" type="button" id="jgo">${L('Hold my spot','Apartar mi lugar')}</button>
        <button class="sh-back" type="button" id="jback">${known ? L('Not you? Change number','¿No eres tú? Cambiar número') : L('← Change number','← Cambiar número')}</button>`;
      if (!known) setTimeout(() => $('#jn') && $('#jn').focus(), 60);
    } else {
      const r = J.done;
      body.innerHTML = `<div class="ok"><div class="sh-num">${r.status === 'called' ? '✓' : '#' + r.position}</div>
        <h3>${r.status === 'called' ? L(`${esc(r.name)}, you’re up next! Head to the shop.`,`¡${esc(r.name)}, ya sigues! Ven a la barbería.`) : L(`${esc(r.name)}, you’re #${r.position} in line`,`${esc(r.name)}, eres el #${r.position} en la fila`)}</h3>
        ${r.status === 'called' ? '' : `<p class="muted">${L(`About ${r.wait} min. We’ll text you when you’re up next.`,`Unos ${r.wait} min. Te mandamos un texto cuando sigas.`)}</p>`}
        ${r.card || ''}
        <button class="btn ghost sm" type="button" id="jleave">${L('Leave the line','Salir de la fila')}</button></div>`;
    }
    setLang(window.lang()); refreshQueue();
  };
  window.ready.then(() => { if (/[?&]join=1/.test(location.search)) openDialog(); });
  const openDialog = async () => {
    dlg.showModal();
    const saved = store.get('cat-entry');
    if (saved && api.live) {
      try {
        const st = await api.rpc('queue_status', { p_entry: saved });
        if (st && (st.status === 'waiting' || st.status === 'called')) { J.step = 3; J.done = { name: st.display_name, position: st.position, wait: st.est_wait_min ?? 0, status: st.status }; return drawJ(); }
      } catch(e) {}
      store.del('cat-entry');
    }
    Object.assign(J, { step: 1, phone: digits10(store.get('cat-phone') || ''), r: null, name: (store.get('cat-name') || '').split(' ')[0], barber: '', err: '' });
    drawJ();
  };
  $('.x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('click', e => { if (e.target.closest('[data-join]')) { e.preventDefault(); openDialog(); } });
  dlg.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ($('#jnext') || $('#jgo') || {}).click?.(); } });
  dlg.addEventListener('click', async e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.jb !== undefined) { J.barber = t.dataset.jb; dlg.querySelectorAll('[data-jb]').forEach(b => b.setAttribute('aria-pressed', b.dataset.jb === J.barber)); return; }
    if (t.id === 'jback') { J.step = 1; J.err = ''; return drawJ(); }
    if (t.id === 'jleave') { const saved = store.get('cat-entry'); if (saved && api.live) { try { await api.rpc('leave_queue', { p_entry: saved }); } catch(e) {} } store.del('cat-entry'); J.step = 1; drawJ(); return; }
    if (t.id === 'jnext') {
      J.phone = digits10($('#jp').value);
      if (J.phone.length !== 10) { J.err = api.msg({ code: 'phone_invalid' }); return drawJ(); }
      J.err = ''; t.disabled = true;
      try { J.r = await lookupRewards(J.phone); } catch(e) { J.r = null; }
      J.step = 2; return drawJ();
    }
    if (t.id === 'jgo') {
      const known = J.r && J.r.member && J.r.first_name;
      const n = known ? J.r.first_name : ($('#jn').value || '').trim();
      if (!n) { J.err = api.msg({ code: 'name_required' }); J.name = ''; return drawJ(); }
      J.name = n; const rw = $('#jrw'), mkt = !!(rw && rw.checked);
      t.disabled = true;
      try {
        let res;
        if (api.live) {
          res = await api.rpc('join_queue', { p_slug: CFG.shop, p_name: n, p_phone: J.phone, p_barber: J.barber || null, p_lang: window.lang(), p_source: 'web',
            p_sms_consent: true, p_sms_consent_text: smsFine().replace(/<[^>]+>/g, ''), p_marketing_consent: mkt, p_marketing_consent_text: mkt ? shownText($('#jrwt')) : null,
            p_user_agent: navigator.userAgent });
          store.set('cat-entry', res.entry_id); bus.post({ type: 'changed' });
        } else res = { display_name: n, position: (window.QUEUE.waiting || 0) + 1, est_wait_min: window.QUEUE.est_wait_min };
        store.set('cat-phone', J.phone); if (!known) store.set('cat-name', n);
        const st = J.r ? J.r.stamps : 0, need = J.r ? J.r.needed : 10;
        J.done = { name: n, position: res.position, wait: res.est_wait_min, status: 'waiting',
          card: (known && (J.r.rewards_on || st)) || mkt ? `<div class="punch" style="margin:14px auto">${punchHTML(st, need)}</div><p class="note">${mkt && !known ? L('Rewards on — your $5 off is applied at checkout.','Recompensas activas — tus $5 de descuento se aplican al pagar.') : L('Your stamp is added at checkout.','Tu sello se suma al pagar.')}</p>` : '' };
        J.step = 3; drawJ(); refreshQueue();
      } catch(err) { J.err = api.msg(err); t.disabled = false; drawJ(); }
    }
  });
}

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
window.ready.then(() => { if (chrome) setInterval(refreshQueue, 60000); });
}

/* ───────── app (Add to Home Screen) ───────── */
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
const platform = () => { const u = navigator.userAgent; if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'ios'; if (/Android/.test(u)) return 'android'; return 'desktop'; };
window.isStandalone = isStandalone; window.platform = platform;
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; document.dispatchEvent(new Event('installready')); });
window.addEventListener('appinstalled', () => { deferredPrompt = null; try { document.getElementById('installDlg')?.close(); } catch(e) {} });
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude\.ai|claudeusercontent/.test(location.host)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
const shareIcon = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="vertical-align:-5px"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const plusIcon = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="vertical-align:-5px"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
window.installSteps = (os) => {
  const ios = [
    [shareIcon, L('Tap the <b>Share</b> button','Toca el botón de <b>Compartir</b>'), L('At the bottom of Safari (or next to the address bar).','Abajo en Safari (o junto a la barra de dirección).')],
    [plusIcon, L('Tap <b>Add to Home Screen</b>','Toca <b>Agregar a inicio</b>'), L('Scroll down the list if you don’t see it.','Desliza hacia abajo si no lo ves.')],
    ['✓', L('Tap <b>Add</b>','Toca <b>Agregar</b>'), L('Catrachos is now on your Home Screen, like any app.','Catrachos ya está en tu pantalla de inicio, como cualquier app.')]];
  const android = [
    ['⋮', L('Tap the <b>⋮ menu</b> in Chrome','Toca el <b>menú ⋮</b> de Chrome'), L('Top-right corner.','Arriba a la derecha.')],
    [plusIcon, L('Tap <b>Add to Home screen</b> or <b>Install app</b>','Toca <b>Agregar a la pantalla principal</b> o <b>Instalar app</b>'), ''],
    ['✓', L('Tap <b>Install</b>','Toca <b>Instalar</b>'), L('Catrachos is now on your Home Screen, like any app.','Catrachos ya está en tu pantalla de inicio, como cualquier app.')]];
  return (os === 'android' ? android : ios).map(([i, t, s], n) => `<li><span class="si">${i}</span><span><b class="sn">${n + 1}</b> ${t}${s ? `<small>${s}</small>` : ''}</span></li>`).join('');
};
window.openInstall = () => {
  let dlg = document.getElementById('installDlg');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'installDlg'; document.body.append(dlg); dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); }); }
  const os = platform();
  if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.finally(() => { deferredPrompt = null; }); return; }
  dlg.innerHTML = `<div class="in"><button class="x" data-close aria-label="Close">×</button>
    <div style="display:flex;gap:14px;align-items:center;margin-bottom:12px"><img src="img/apple-touch-icon.png" alt="" style="width:64px;height:64px;border-radius:14px"><div><h2 style="font-size:24px;margin:0">${L('Get the Catrachos app','Descarga la app de Catrachos')}</h2><p class="muted" style="margin:2px 0 0">${L('Free · no app store · 10 seconds','Gratis · sin tienda de apps · 10 segundos')}</p></div></div>
    ${os === 'desktop' ? `<p>${L('Open this page on your phone, then:','Abre esta página en tu celular y luego:')}</p>` : ''}
    ${os === 'desktop' ? `<p class="note" style="margin:6px 0 4px">iPhone</p><ol class="isteps">${installSteps('ios')}</ol><p class="note" style="margin:10px 0 4px">Android</p><ol class="isteps">${installSteps('android')}</ol>` : `<ol class="isteps">${installSteps(os)}</ol>`}
    <p class="note" style="margin-top:12px">${L('Book in two taps, see your stamps and join the line from anywhere.','Reserva en dos toques, ve tus sellos y únete a la fila desde donde estés.')}</p>
    <button class="btn primary" data-close style="width:100%;margin-top:10px" type="button">${L('Got it','Entendido')}</button></div>`;
  dlg.showModal();
};
document.addEventListener('click', e => { const a = e.target.closest('[data-install]'); if (a) { e.preventDefault(); openInstall(); } });

/* ───────── rewards card (shared) ───────── */
window.punchHTML = (st, need) => Array.from({ length: need }, (_, i) => i === need - 1
  ? `<b class="${st >= need ? 'on' : 'free'}">${st >= need ? '✓' : L('FREE','GRATIS')}</b>`
  : `<b class="${i < st ? 'on' : ''}">${i < st ? '✓' : i + 1}</b>`).join('');
window.rewardsText = r => {
  if (!r.member || r.new) return L(`New here? Join rewards below and get <b class="gold">$${(r.first_visit_off_cents || 500) / 100} off</b> your first visit.`, `¿Primera vez? Únete a recompensas abajo y obtén <b class="gold">$${(r.first_visit_off_cents || 500) / 100} de descuento</b> en tu primera visita.`);
  if (r.stamps >= r.needed) return L('🎉 <b>You have a free cut!</b> Tell your barber at checkout.', '🎉 <b>¡Tienes un corte gratis!</b> Díselo a tu barbero al pagar.');
  const left = r.needed - r.stamps;
  return L(`Welcome back! <b>${r.stamps} of ${r.needed}</b> stamps — ${left} more ${left === 1 ? 'cut' : 'cuts'} to a free one.`, `¡Bienvenido de nuevo! <b>${r.stamps} de ${r.needed}</b> sellos — te ${left === 1 ? 'falta 1 corte' : `faltan ${left} cortes`} para uno gratis.`);
};
window.lookupRewards = async phone => {
  const d = String(phone || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  if (d.length !== 10) throw new ApiError('phone_invalid');
  if (api.live) return api.rpc('rewards_lookup', { p_slug: CFG.shop, p_phone: d });
  const last = +d.slice(-1); // preview: sample answers
  return last === 0 ? { member: false, new: true, stamps: 0, needed: 10, visits: 0, rewards_on: false, first_name: null, first_visit_off_cents: 500 } : { member: true, new: false, stamps: last === 9 ? 10 : last, needed: 10, visits: last, rewards_on: true, first_name: 'Kevin', first_visit_off_cents: 500 };
};

/* ───────── shared sign-up pieces ───────── */
window.digits10 = v => String(v || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '').slice(0, 10);
window.fmtTyping = d => d.length < 4 ? d : d.length < 7 ? `(${d.slice(0,3)}) ${d.slice(3)}` : `(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`;
window.bindPhone = el => { if (!el || el.dataset.bound) return; el.dataset.bound = 1;
  const f = () => { const d = digits10(el.value); const v = fmtTyping(d); if (el.value !== v) el.value = v; };
  el.addEventListener('input', f); f(); };
window.smsFine = () => L('By entering your number you agree to get texts about your visit from Catrachos. Msg & data rates may apply. Reply STOP to opt out.','Al poner tu número aceptas recibir textos de Catrachos sobre tu visita. Pueden aplicar tarifas. Responde STOP para cancelar.');
window.rewardsCopy = () => L('Join Catrachos Rewards: $5 off my first visit, a stamp every cut, 10th cut free, plus deals by text. Reply STOP anytime.','Unirme a Recompensas Catrachos: $5 menos en mi primera visita, un sello por corte, el 10º gratis y ofertas por texto. Responde STOP cuando quieras.');
window.switchHTML = (id, on, big) => `<label class="rswitch${big ? ' big' : ''}"><input type="checkbox" role="switch" id="${id}" ${on ? 'checked' : ''}><span class="knob" aria-hidden="true"></span>
  <span class="rs-txt"><b>${L('Join rewards — $5 off today','Únete a recompensas — $5 menos hoy')}</b><small id="${id}t">${rewardsCopy()}</small></span></label>`;
window.welcomeHTML = r => `<div class="wb"><p class="wb-hi">${r.first_name ? L(`Welcome back, <b>${esc(r.first_name)}</b>`,`¡Qué gusto verte, <b>${esc(r.first_name)}</b>!`) : L('Welcome back!','¡Bienvenido de nuevo!')}</p>
  ${r.rewards_on || r.stamps ? `<div class="punch">${punchHTML(r.stamps, r.needed)}</div><p class="wb-sub">${r.stamps >= r.needed ? L('🎉 Your free cut is ready — tell your barber.','🎉 Tu corte gratis está listo — díselo a tu barbero.') : L(`${r.stamps} of ${r.needed} stamps · this visit adds one`,`${r.stamps} de ${r.needed} sellos · esta visita suma uno`)}</p>` : ''}</div>`;

