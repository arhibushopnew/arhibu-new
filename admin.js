let token, D, tab = 'orders', edit = null;
// የተከፈቱ ትዕዛዞችና ቻቶች ገጹ ሲታደስ ተከፍተው ይቆያሉ
const opened = new Set();
const fold = k => `data-fold="${k}" ${opened.has(k) ? 'open' : ''}`;
document.addEventListener('toggle', e => { const k = e.target.dataset?.fold; if (k) opened[e.target.open ? 'add' : 'delete'](k); }, true);
// "ባክ" ከአድሚን ሳያስወጣ ወደ ቀደመው ክፍል ይመልሳል
let guarded = false, leaving = 0;
function guard() { if (guarded || !token) return; guarded = true; history.replaceState({ root: 1 }, ''); history.pushState({ tab }, ''); }
document.addEventListener('click', () => { if (token) { ss.touch(); guard(); } }, true);
addEventListener('popstate', e => {
  if (!guarded) return;
  const over = $('.viewer, .cardmodal');
  if (over) { over.remove(); return history.pushState({ tab }, ''); }
  if (e.state?.tab) { if (token && D && myTabs().includes(e.state.tab)) { tab = e.state.tab; edit = null; draw(); scrollTo(0, 0); } return; }
  // መጀመሪያው ላይ፦ ሁለት ጊዜ በፍጥነት ካልተነካ አይወጣም
  if (!token || Date.now() - leaving < 2500) { guarded = false; return history.back(); }
  leaving = Date.now(); toast('ለመውጣት "ባክ" ደግመው ይንኩ'); history.pushState({ tab }, '');
});
token = ss.get('adm');
const ST = {pending:'በመጠባበቅ',confirmed:'ተረጋግጧል',shipped:'ተልኳል',delivered:'ደርሷል',cancelled:'ተሰርዟል'};
const PY = {unpaid:'አልተከፈለም',deposit_paid:'ቀብድ ተከፍሏል',paid:'ተከፍሏል',refunded:'ተመላሽ'};
const METHOD = {cod:'ሲደርስ',telebirr:'ቴሌብር',bank:'ባንክ'};
const ERR = {filetype:'ይህ የፋይል ዓይነት አይሰራም (MP4, WebM, MP3, M4A, ፎቶ)',toobig:'ፋይሉ ከ50MB በላይ ነው፤ ያሳንሱት',toolong:'ከ2 ደቂቃ በላይ ነው',wrong:'ስልክ ወይም የይለፍ ቃል ተሳስቷል',stock:'በቂ ክምችት የለም',used:'ምድቡ ምርት አለው',max:'ከፍተኛው ቁጥር ደርሷል',filetype:'የፋይሉ ዓይነት አይፈቀድም (JPG, PNG, WEBP፣ ለባነር MP4/WEBM)',toobig:'ፋይሉ ከ25MB በላይ ነው',invalid:'መረጃውን ይፈትሹ',too_many:'ብዙ ሙከራ፤ ቆይተው ይሞክሩ'};
const opts = (o, v) => Object.entries(o).map(([k,l])=>`<option value="${k}" ${k===v?'selected':''}>${l}</option>`).join('');
const call = (u, method, body) => api('/api/admin'+u, {method, body, token});
let watch;
const deviceName = () => { const u = navigator.userAgent; return (/Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iPhone' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'ሌላ') + ' · ' + (/SamsungBrowser/.test(u) ? 'Samsung' : /Edg/.test(u) ? 'Edge' : /Firefox/.test(u) ? 'Firefox' : /Chrome/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : 'ማሰሻ'); };
const device = (act, id) => api('/api/admin/device', { method: 'POST', body: { act, id, device: deviceId(), name: deviceName() }, token });
// a removed device is thrown out within seconds, even if it just sits there
async function check() {
  if (!token) return;
  try { const me = await device('register'); if (me.status !== 'approved') return waiting(me.status); } catch (e) { if (e.status === 401) { token = null; return draw(); } }
  watch = setTimeout(check, 15000);
}
function waiting(status) {
  clearTimeout(watch); D = null; $('#out').hidden = false; $$('.viewer').forEach(x => x.remove());
  $('#view').innerHTML = `<div class="box"><h2>${status === 'blocked' ? '⛔ ይህ መሣሪያ ታግዷል' : '⏳ ፈቃድ በመጠባበቅ ላይ'}</h2><p>ዋናው አድሚን በ “መሣሪያዎች” ውስጥ ሲፈቅድ ይከፈታል።</p></div>`;
  if (status !== 'blocked') watch = setTimeout(load, 6000);
}
async function load() {
  clearTimeout(watch);
  if (!token) return draw();
  try {
    const me = await device('register');
    if (me.status !== 'approved') return waiting(me.status);
    D = await call('/all'); D.owner = me.owner;
    if (me.owner) D.devices = (await device('list')).devices;
    if (!D.staffPerms) D.times = await asAdmin(t => rpc('staff_log', { act: 'times' }, t)).catch(() => null);
    if (!myTabs().includes(tab)) tab = myTabs()[0];
    applyFonts(D.settings || {}); draw(); watch = setTimeout(check, 15000);
  } catch (e) { if (e.status === 401) { token = null; draw(); } else if (!D) offlineScreen(load); else toast('ስህተት'); }
}
const dt = ms => new Date(ms).toLocaleString();
const when = (k, id) => D.times?.[k]?.[id] ? `<br><span class="mut">${dt(D.times[k][id])}</span>` : '';
const eye = n => `<div class="row"><input class="grow" type="password" name="${n}" required><button type="button" class="light eye" aria-label="የይለፍ ቃል አሳይ">👁</button></div>`;
const V = {
orders: () => `<div class="row"><span class="key s-paid">ሙሉ ተከፍሏል</span><span class="key s-dep">ቀብድ</span><span class="key s-done">ደርሷል</span><span class="grow"></span>${D.orders.length && !D.staffPerms?'<button class="danger" data-clear>ሁሉንም ሰርዝ</button>':''}</div>` + (D.orders.map(o=>`<details class="box fold ${o.status==='delivered'?'s-done':o.payment==='paid'?'s-paid':o.payment==='deposit_paid'?'s-dep':''}" ${fold('o:'+o.id)}><summary><div class="grow"><b>${esc(o.code)}</b><span>${esc(o.name)} · ${dt(o.at)}</span></div><div class="end"><b>${money(o.total)} ብር</b><span>${ST[o.status]}</span></div></summary><div class="body"><div class="row"><span class="mut grow">${new Date(o.at).toLocaleString()}</span>${D.staffPerms?'':`<button class="light" data-odel="${o.id}">🗑</button>`}</div>
  ${esc(o.name)} · <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a><br>${esc(o.address)} <i class="mut" style="white-space:pre-line">${esc(o.note).replace(/https:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)}</i>
  <ul>${o.items.map(i=>`<li>${esc(i.nameAm)} × ${i.qty} @ ${money(i.price)}</li>`).join('')}</ul><b>${money(o.total)} ብር</b> · ${METHOD[o.method]} · ${o.plan==='deposit'?'ቀብድ '+money(o.due):'ሙሉ'}
  ${o.txid?`<br>Transaction ID: <b>${esc(o.txid)}</b>`:''}${o.receipt?`<br><button class="alt" data-receipt="${esc(o.receipt)}">📎 Screenshot አሳይ</button>`:''}
  ${o.history?`<div class="hist">${o.history.map(h=>`<div><span>${dt(h.at)}</span><b>${ST[h.status]} · ${PY[h.payment]}</b></div>`).join('')}</div>`:''}
  ${['delivered','cancelled'].includes(o.status)?'':`<br><button class="light full" data-live="${o.id}">🛵 የአድራሽ ሊንክ</button><button class="light full" data-where="${o.id}">📍 አድራሹ የት ነው?</button>`}
  <div class="row"><label class="grow">ሁኔታ<select data-order="${o.id}" data-k="status">${opts(ST,o.status)}</select></label><label class="grow">ክፍያ<select data-order="${o.id}" data-k="payment">${opts(PY,o.payment)}</select></label></div></div></details>`).join('') || '<p>ትዕዛዝ የለም</p>'),
devices: () => D.devices.map(x=>`<div class="box row ${x.status==='approved'?'s-done':x.status==='pending'?'s-dep':''}"><div class="grow"><b>${esc(x.name)}</b>${x.me?' (ይህ ስልክ)':''}<br><span class="mut">${x.owner?'ዋና አድሚን':{approved:'ተፈቅዶለታል',pending:'ፈቃድ ይጠብቃል',blocked:'ታግዷል'}[x.status]} · ${new Date(x.seen).toLocaleString()}</span></div>${x.owner?'':`${x.status!=='approved'?`<button data-dev="approve" data-id="${x.id}">ፍቀድ</button>`:''}${x.status!=='blocked'?`<button class="danger" data-dev="remove" data-id="${x.id}">አስወጣ</button>`:''}`}</div>`).join(''),
chat: () => { const g = {}; D.messages.forEach(m => (g[m.device] ||= []).push(m));
  return Object.entries(g).sort((a,b)=>b[1].at(-1).at-a[1].at(-1).at).map(([d,a]) => { const who = a.find(m=>m.phone);
    const last = a.at(-1), preview = last.text.replace(/\[photo:[^\]]*\]/g, 'ፎቶ').replace(/\[a?voice:[^\]]*\]/g, 'ድምፅ');
    return `<details class="box fold chat" ${fold('c:'+d)}><summary><div class="grow"><b>${who?esc(who.name):'ያልተመዘገበ ደንበኛ'}</b><span>${esc(preview)}</span></div><div class="end"><span>${dt(last.at)}</span>${last.admin?'':'<em>አዲስ</em>'}</div></summary><div class="body"><div class="row"><span class="mut grow">${who?esc(who.phone):''}</span>${D.staffPerms?'':`<button class="light" data-cdel="${d}">🗑</button>`}</div>${a.map(m=>`<div class="msg ${m.admin?'me':''}">${esc(m.text).replace(/\[photo:([0-9a-f-]{36}\.(?:jpg|png|webp))\]/g, '<br><button class="alt" data-receipt="$1">📎 ፎቶ አሳይ</button>').replace(/\[voice:([0-9a-f-]{36}\.(?:m4a|weba|ogg))\]/g, '<br><button class="alt" data-voice="$1">▶️ ድምፅ አድምጥ</button>').replace(AVOICE, (_, n) => `<br><audio controls preload="none" src="${CONFIG.url}/storage/v1/object/public/media/${n}"></audio>`)}<br><small>${new Date(m.at).toLocaleString()}</small></div>`).join('')}
    <form class="row reply" data-device="${d}"><input class="grow" name="text" required placeholder="መልስ ይጻፉ…"><button>ላክ</button><div class="rec"><button type="button" class="light" data-arec>🎤 ድምፅ ቅዳ</button></div></form></div></details>`; }).join('') || '<p>መልዕክት የለም</p>'; },
products: () => { const p = D.products.find(x=>x.id===edit) || {photos:[],stock:1,discount:0};
  return `<form class="box" id="product"><h3>${edit?'ምርት ማስተካከል':'አዲስ ምርት'}</h3>
  <input name="nameAm" placeholder="ስም (አማርኛ)" value="${esc(p.nameAm)}" required><input name="nameEn" placeholder="Name (English)" value="${esc(p.nameEn)}">
  <textarea name="descAm" rows="6" placeholder="መግለጫ (በ * የጀመሩት መስመር አረንጓዴ ይሆናል)">${esc(p.descAm)}</textarea><textarea name="descEn" rows="6" placeholder="Description">${esc(p.descEn)}</textarea>
  <label>ምድብ<select name="category">${D.categories.map(c=>`<option value="${c.id}" ${c.id===p.category?'selected':''}>${esc(c.am)}</option>`).join('')}</select></label>
  <div class="row"><label class="grow">ዋጋ<input name="price" type="number" min="1" step="0.01" required value="${p.price??''}"></label><label class="grow">ቅናሽ %<input name="discount" type="number" min="0" max="90" value="${p.discount}"></label><label class="grow">ክምችት<input name="stock" type="number" min="0" required value="${p.stock}"></label></div>
  <div class="row">${p.photos.map(u=>`<label>${/\.(mp4|webm)$/i.test(u) ? `<video class="thumb" src="${esc(u)}#t=0.1" muted preload="metadata"></video>` : `<img class="thumb" src="${esc(u)}">`}<br><input type="checkbox" class="keep" value="${esc(u)}" checked>አቆይ</label>`).join('')}</div>
  <label>ፎቶና ቪዲዮ (እስከ 8፤ ቪዲዮ እስከ 2 ደቂቃ)<input type="file" name="photos" accept="image/jpeg,image/png,image/webp,video/*" multiple></label>
  <h3>🎨 ከለሮች (አማራጭ፤ እስከ 12)</h3><div id="colors">${(p.colors||[]).map(colorRow).join('')}</div><label class="btn light full">📷 ብዙ ፎቶ በአንድ ጊዜ ይምረጡ<input type="file" id="cmany" accept="image/jpeg,image/png,image/webp" multiple hidden></label><button type="button" class="light full" data-addcolor>＋ ከለር ጨምር</button>
  <label><input type="checkbox" id="hid" ${p.hidden?'checked':''}>ደብቅ</label><button class="full">አስቀምጥ</button>${edit?'<button type="button" class="light full" data-edit="">ሰርዝ (ማስተካከሉን)</button>':''}</form>
  ${D.products.map(p=>`<div class="box row">${!p.photos[0] && p.colors?.find(c=>c.img) ? `<img class="thumb" src="${esc(p.colors.find(c=>c.img).img)}">` : p.photos[0]?(/\.(mp4|webm)$/i.test(p.photos[0])?`<video class="thumb" src="${esc(p.photos[0])}#t=0.1" muted preload="metadata"></video>`:`<img class="thumb" src="${esc(p.photos[0])}">`):''}<div class="grow"><b>${esc(p.nameAm)}</b> ${p.hidden?'(የተደበቀ)':''}<br>${money(p.final)} ብር · ክምችት ${p.stock}</div><button class="light" data-post="${p.id}" title="ወደ ቻናል ላክ">📢</button><button class="alt" data-edit="${p.id}">✏️</button><button class="light" data-del="/products/${p.id}">🗑</button></div>`).join('')}`; },
banners: () => `<form class="box" id="welcome"><h3>🔊 የእንኳን ደህና መጡ / ማስታወቂያ ድምፅ (እስከ 2 ደቂቃ)</h3>${D.settings.welcomeAudio === undefined ? '<p>መጀመሪያ welcome.sql ያስኪዱ</p>' : `${D.settings.welcomeAudio ? `<audio controls src="${esc(D.settings.welcomeAudio)}"></audio><button type="button" class="light" data-nowelcome>🗑 አጥፋ</button>` : ''}<input type="hidden" name="old" value="${esc(D.settings.welcomeAudio)}"><input type="file" name="file" required accept="audio/mpeg,audio/mp4,audio/x-m4a,audio/ogg,.mp3,.m4a"><button>ጫን</button>`}</form><form class="box" id="banner"><h3>ባነር (16:9፣ እስከ 10) — ${D.banners.length}/10</h3><input type="file" name="file" required accept="image/jpeg,image/png,image/webp,video/*,audio/mpeg,audio/mp4,audio/x-m4a,audio/ogg,.mp3,.m4a"><button>ጫን</button><p>ቪዲዮና ኦዲዮ፦ እስከ 2 ደቂቃ፣ 50MB። ዳታ ለመቆጠብ ከ20MB በታች ቢሆን ይመረጣል።</p></form>
  ${D.banners.map(b=>`<div class="box"><div class="board">${AUDIO.test(b.src)?`<audio src="${esc(b.src)}" controls></audio>`:b.video?`<video src="${esc(b.src)}" controls muted></video>`:`<img src="${esc(b.src)}">`}</div><div class="row"><button data-ban="${b.id}" data-v='{"move":-1}' class="light">↑</button><button data-ban="${b.id}" data-v='{"move":1}' class="light">↓</button><button data-ban="${b.id}" data-v='{"active":${!b.active}}' class="${b.active?'alt':'light'}">${b.active?'በርቷል':'ጠፍቷል'}</button><button class="light" data-del="/banners/${b.id}">🗑</button></div></div>`).join('')}`,
categories: () => [...D.categories, {id:'',am:'',en:'',icon:''}].map(c=>`<form class="box row cform"><input type="hidden" name="id" value="${c.id}"><input style="width:70px" name="icon" value="${esc(c.icon)}" placeholder="🏷️"><input class="grow" name="am" value="${esc(c.am)}" placeholder="አዲስ ምድብ" required><input class="grow" name="en" value="${esc(c.en)}" placeholder="English" required><button>${c.id?'✓':'＋'}</button>${c.id?`<button type="button" class="light" data-del="/categories/${c.id}">🗑</button><label class="grow">ፎቶ <input type="file" data-cimg="${c.id}" accept="image/jpeg,image/png,image/webp"></label>`:''}</form>`).join(''),
report: () => {
  const sold = D.orders.filter(o=>o.status!=='cancelled' && (o.payment==='paid'||o.status==='delivered') && o.payment!=='refunded');
  const sum = a => a.reduce((s,o)=>s+o.total,0), since = d => sold.filter(o=>o.at > Date.now()-d*864e5);
  const top = {}; sold.forEach(o=>o.items.forEach(i=>{ const x = top[i.nameAm] ||= [0,0]; x[0]+=i.qty; x[1]+=i.qty*i.price; }));
  return `<div class="box"><p class="mut">የደረሱ ወይም ሙሉ የተከፈሉ ትዕዛዞች</p>${[['24 ሰዓት',since(1)],['7 ቀን',since(7)],['30 ቀን',since(30)],['ሁሉም',sold]].map(([l,a])=>`<p>${l}: <b>${money(sum(a))} ብር</b> (${a.length} ትዕዛዝ)</p>`).join('')}</div>
  <div class="box scroll"><table><tr><th>ምርት</th><th>ብዛት</th><th>ብር</th></tr>${Object.entries(top).sort((a,b)=>b[1][0]-a[1][0]).map(([n,[q,v]])=>`<tr><td>${esc(n)}</td><td>${q}</td><td>${money(v)}</td></tr>`).join('')}</table></div>`; },
customers: () => `<div class="box scroll"><table><tr><th>ስም</th><th>ስልክ</th><th>ትዕዛዝ</th><th></th></tr>${D.customers.map(c=>`<tr><td>${esc(c.name)}${when('customers', c.id)}</td><td>${esc(c.phone)}</td><td>${c.orders}</td><td><button class="light" data-pin="${c.id}">አዲስ PIN</button></td></tr>`).join('')}</table></div>`,
reviews: () => D.reviews.map(r=>`<div class="box row"><div class="grow"><span class="stars">${'★'.repeat(r.stars)}</span> <b>${esc(r.name)}</b> — ${esc(D.products.find(p=>p.id===r.productId)?.nameAm)}<br>${esc(r.text)}${when('reviews', r.id)}</div><button class="light" data-del="/reviews/${r.id}">🗑</button></div>`).join('') || '<p>ግምገማ የለም</p>',
subscribers: () => `<div class="box">${D.subscribers.map(e=>esc(e) + when('subscribers', e)).join('<br>') || 'የለም'}</div>`,
share: () => `<div class="box"><img class="qr" src="${qrData()}"><a class="btn full" href="${qrData()}" download="arhibu-qr.png">QR እንደ ምስል አስቀምጥ</a><button class="alt full" data-link>ሊንክ ቅዳ</button></div>`,
settings: () => { const s = D.settings, f = (k,l,area) => `<label>${l}${area?`<textarea name="${k}">${esc(s[k])}</textarea>`:`<input name="${k}" value="${esc(s[k])}">`}</label>`;
  const sel = (k, l, o) => `<label>${l}<select name="${k}">${Object.entries(o).map(([v, n]) => `<option value="${v}" ${v === s[k] ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
  const names = g => ({ '': 'የስልኩ (መደበኛ)', ...Object.fromEntries(Object.entries(FONTS[g]).map(([k, v]) => [k, v[0]])) });
  const look = `<form class="box" id="look"><h3>ፎንት እና የምርት ማሳያ</h3>${s.fontAm === undefined ? '<p>መጀመሪያ style.sql ያስኪዱ</p>' : `${sel('fontAm', 'የአማርኛ ፎንት', names('am'))}${sel('fontEn', 'English font', names('en'))}${sel('cardSize', 'የምርት መጠን', { small: 'ትንሽ (3 በአንድ መስመር)', medium: 'መካከለኛ (2 በአንድ መስመር)', large: 'ትልቅ (1 በአንድ መስመር)' })}
    <p id="fontdemo" style="font-size:1.25rem">አርሂቡ ገበያ፤ ጥራት ያለው እቃ<br>ARHIBU Market 3,500</p><button class="full">አስቀምጥ</button>`}</form>`;
  return look + `<form class="box" id="theme"><h3>🎄 የበዓል ገጽታ</h3><select name="theme"><option value="">ተራ (ምንም)</option>${Object.entries(THEMES).map(([k,v])=>`<option value="${k}" ${k===s.theme?'selected':''}>${v[0]}</option>`).join('')}</select><button>ቀይር</button></form>
  <form class="box" id="background"><h3>የጀርባ ፎቶ (አማራጭ)</h3><input type="hidden" name="old" value="${esc(s.bgImage)}"><input type="file" name="file" required accept="image/jpeg,image/png,image/webp"><button>ጫን</button>${s.bgImage?' <button type="button" class="light" data-nobg>ፎቶውን አንሳ</button>':''}</form>
  ${bgDrop('shop', 'የሱቁ ዳራ', bgThumbs('data-shopbg', +(String(s.bgImage || '').match(/bg-(\d\d)\.jpg$/) || [])[1]))}${adminBgBox()}
  <form class="box" id="settings"><h3>ክፍያ</h3>${f('telebirr','የቴሌብር ስልክ')}${f('telebirrName','የቴሌብር ባለቤት ስም')}${f('bank','ባንክ')}${f('bankAccount','የባንክ አካውንት ቁጥር')}${f('bankName','የአካውንት ባለቤት ስም')}${f('depositPct','ቀብድ %')}
  <h3>ማድረሻ</h3>${s.deliveryAreas === undefined ? '<p>መጀመሪያ location.sql ያስኪዱ</p>' : f('deliveryAreas','አካባቢና ክፍያ፤ በአንድ መስመር አንድ (ምሳሌ፦ ቦሌ=150)',1)}<h3>🎁 አረንጓዴ ማስታወቂያ</h3>${s.offersAm === undefined ? '<p>መጀመሪያ offers.sql ያስኪዱ</p>' : f('freeQty','ይህን ያህል ብዛት ለሚገዛ ነፃ ዴሊቨሪ (ምሳሌ፦ 2፤ ባዶ = የለም)') + f('freeMin','ከዚህ ብር በላይ ነፃ ዴሊቨሪ (ምሳሌ፦ 5000፤ ባዶ = የለም)') + f('offersAm','ሌላ ማስታወቂያ፤ በአንድ መስመር አንድ (አማ)',1) + f('offersEn','Other offers, one per line (EN)',1)}<h3>መገናኛ</h3>${f('telegram','Telegram username')}${f('whatsapp','WhatsApp ቁጥር')}${f('addressAm','አድራሻ (አማ)')}${f('addressEn','Address (EN)')}${f('aboutAm','ስለ እኛ (አማ)',1)}${f('aboutEn','About (EN)',1)}<h3>ማህበራዊ ሚዲያ (https://…)</h3>${f('telegramChannel','Telegram Channel ሊንክ')}${f('whatsappChannel','WhatsApp Channel ሊንክ')}${f('facebook','Facebook')}${f('youtube','YouTube')}${f('tiktok','TikTok')}${f('instagram','Instagram')}<h3>ገጾች (ባዶ ከሆነ አይታይም)</h3>${f('faqAm','ተደጋጋሚ ጥያቄዎች (አማ)',1)}${f('faqEn','FAQs (EN)',1)}${f('returnAm','የመመለሻ ፖሊሲ (አማ)',1)}${f('returnEn','Return policy (EN)',1)}${f('privacyAm','የግላዊነት ፖሊሲ (አማ)',1)}${f('privacyEn','Privacy policy (EN)',1)}<button>አስቀምጥ</button></form>
  <form class="box" id="logo"><h3>ሎጎ</h3><input type="file" name="file" required accept="image/jpeg,image/png,image/webp"><button>ጫን</button></form>
  <form class="box" id="password"><h3>የይለፍ ቃል ቀይር (ቢያንስ 8)</h3><label>የአሁኑ${eye('old')}</label><label>አዲስ${eye('password')}</label><button>ቀይር</button></form>`; }
};
V.sell = () => { loadSells(); return '<div id="sells"><p>በመጫን ላይ…</p></div>'; };
const TABS = {orders:'ትዕዛዞች',chat:'ቻት',sell:'የደንበኞች ምርት',design:'ዲዛይን',devices:'መሣሪያዎች',products:'ምርቶች',banners:'ባነር',categories:'ምድቦች',report:'ሪፖርት',customers:'ደንበኞች',reviews:'ግምገማ',subscribers:'ኢሜይሎች',share:'Share',settings:'ቅንብር',staff:'ሰራተኞች',work:'የሰራተኛ ስራ',me:'የይለፍ ቃሌ'};
const PERMS = { orders: 'ትዕዛዝ እና ቻት', products: 'ምርት እና ምድብ', banner: 'ባነር እና ዲዛይን', sell: 'የደንበኞች ምርት' };
const PERM_TABS = { orders: ['orders', 'chat'], products: ['products', 'categories'], banner: ['banners', 'design'], sell: ['sell'] };
// ዋናው አድሚን ሁሉንም ያያል፤ ሰራተኛ የተፈቀደለትን ብቻ
const myTabs = () => D?.staffPerms ? [...D.staffPerms.flatMap(p => PERM_TABS[p] || []), 'me'] : Object.keys(TABS).filter(k => k !== 'me' && (k !== 'devices' || D.owner));
V.staff = () => { loadStaff(); return '<div id="staff"><p>በመጫን ላይ…</p></div>'; };
function draw() {
  $('#out').hidden = !token;
  $('#view').innerHTML = !token ? `<form class="box" id="login"><h2>አድሚን መግቢያ</h2><label>ስልክ ቁጥር<input name="phone" type="tel" required></label><label>የይለፍ ቃል${eye('password')}</label><button class="full">ግባ</button></form>`
    : `${adminMenu()}${tab ? `<h2 class="atitle">${svg(tab)}<span>${TABS[tab]}</span></h2>${tab === 'orders' ? adminStats() : ''}${V[tab]()}` : '<p>ገና ምንም ስራ አልተፈቀደልዎትም</p>'}`;
  document.body.classList.toggle('login', !token);
}
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  try {
    if (b.classList.contains('eye')) { const i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; return; }
    if (b.id === 'out') { token = null; ss.clear(); return draw(); }
    if (d.post) return channelCard(D.products.find(x => x.id === d.post));
    if (d.where) {
      const o = D.orders.find(x => x.id === d.where), r = await rpc('live_track', { code: o.code, phone: o.phone });
      if (typeof r.lat !== 'number') return toast('አድራሹ ገና ሎኬሽን አላጋራም');
      const a = document.createElement('a'); a.className = 'btn full'; a.target = '_blank'; a.rel = 'noopener';
      a.href = `https://maps.google.com/?q=${r.lat},${r.lng}`; a.textContent = `🗺 ካርታ ክፈት (${r.ago < 90 ? 'አሁን' : Math.round(r.ago / 60) + ' ደቂቃ በፊት'})`;
      b.replaceWith(a); return;
    }
    if (d.live) {
      const r = await asAdmin(t => rpc('live_link', { id: d.live }, t));
      if (r.error) throw new Error(r.error);
      // የቴሌግራም ቦት ካለ አድራሹ በእሱ Live Location ያጋራል
      if (r.bot === null) return toast('ከ5 ሰከንድ በኋላ እንደገና ይንኩ');
      const url = r.bot ? `https://t.me/${r.bot}?start=${r.token}` : new URL('driver.html#' + r.token, location.href).href;
      if (navigator.share) { try { await navigator.share({ title: 'ARHIBU አድራሽ', url }); return; } catch (x) { if (x.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(url); toast('ተቀድቷል፤ ለአድራሹ ይላኩ'); } catch { prompt('ለአድራሹ ይላኩ', url); }
      return;
    }
    if (d.odel) { if (!confirm('ይህ ትዕዛዝ ይሰረዝ?')) return; await call('/orders/'+d.odel,'DELETE'); return load(); }
    if (d.clear !== undefined) { if (!confirm('ሁሉም ትዕዛዞች ይሰረዙ? የሽያጭ ሪፖርትም ይጠፋል። መመለስ አይቻልም።')) return; await call('/orders/all','DELETE'); return load(); }
    if (d.cdel) { if (!confirm('ውይይቱ ይሰረዝ?')) return; await api('/api/admin/chat',{method:'DELETE',body:{device:d.cdel},token}); return load(); }
    if (d.nowelcome !== undefined) { await api('/api/admin/welcome',{method:'PUT',body:{old:D.settings.welcomeAudio},token}); return load(); }
    if (d.voice) { const a = document.createElement('audio'); a.controls = true; a.src = await receiptUrl(d.voice); e.target.closest('button').replaceWith(a); a.play().catch(() => {}); return; }
    if (d.receipt) { const img = new Image(); img.className = 'viewer'; img.src = await receiptUrl(d.receipt); img.onclick = () => img.remove(); document.body.append(img); return; }
    if (d.nobg !== undefined) { await api('/api/admin/background',{method:'PUT',body:{old:D.settings.bgImage},token}); return load(); }
    if (d.dev) { await device(d.dev, d.id); return load(); }
    if (d.tab) { if (d.tab !== tab) { guard(); history.pushState({ tab: d.tab }, ''); } tab = d.tab; edit = null; await load(); $('.atitle')?.scrollIntoView({ behavior: 'smooth' }); return; }
    if (d.edit !== undefined) { edit = d.edit || null; draw(); return scrollTo(0,0); }
    if (d.link !== undefined) { await navigator.clipboard.writeText(siteUrl()); return toast('ተቀድቷል'); }
    if (d.del) { if (!confirm('ይሰረዝ?')) return; await call(d.del,'DELETE'); return load(); }
    if (d.ban) { await call('/banners/'+d.ban,'PUT',JSON.parse(d.v)); return load(); }
    if (d.pin && confirm('ለዚህ ደንበኛ አዲስ PIN ይፈጠር? (ማንነቱን በስልክ ያረጋግጡ)')) alert('አዲሱ PIN: ' + (await call('/reset-pin/'+d.pin,'POST')).pin);
  } catch (err) { toast(ERR[err.message] || 'ስህተት'); }
});
document.addEventListener('change', async e => {
  const d = e.target.dataset;
  if (d.cimg && e.target.files[0]) { const fd = new FormData(); fd.set('file', e.target.files[0]); try { await call('/categories/'+d.cimg+'/image','POST',fd); toast('✓'); } catch (err) { toast(ERR[err.message] || 'ስህተት'); } return load(); }
  if (!d.order) return;
  try { await call('/orders/'+d.order,'PUT',{[d.k]:e.target.value}); toast('✓'); } catch (err) { toast(ERR[err.message] || 'ስህተት'); }
  load();
});
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target, fd = new FormData(f), obj = Object.fromEntries(fd), btn = e.submitter; if (btn) btn.disabled = true;
  try {
    if (f.id === 'login') { token = (await api('/api/admin/login',{method:'POST',body:obj})).token; }
    else if (f.classList.contains('reply')) await call('/chat','POST',{...obj, device:f.dataset.device});
    else if (f.id === 'theme') await call('/settings','PUT',obj);
    else if (f.id === 'background') await call('/background','POST',fd);
    else if (f.id === 'product') { fd.set('keep', JSON.stringify($$('.keep:checked',f).map(x=>x.value))); fd.set('hidden', $('#hid',f).checked);
      const before = (D.products.find(x => x.id === edit)?.colors || []).map(c => c.img).filter(Boolean), kept = [];
      fd.delete('cmany');
      fd.set('colors', JSON.stringify($$('.crow', f).filter(r => $('.cam', r).value.trim() || r.file || r.dataset.img || $('.cfile', r).files[0]).map((r, i) => {
        const file = $('.cfile', r).files[0] || r.file, img = file ? '' : r.dataset.img; if (file) fd.set('cimg' + i, file); if (img) kept.push(img);
        const am = $('.cam', r).value.trim().replace(/~/g, '');
        return { am: am || `ዓይነት ${i + 1}`, en: $('.cen', r).value.trim() || (am ? '' : `Option ${i + 1}`), hex: r.dataset.hex, img };
      }).map((c, i, all) => all.findIndex(x => x.am === c.am) < i ? { ...c, am: `${c.am} ${i + 1}` } : c)));
      await call('/products'+(edit?'/'+edit:''),'POST',fd); edit = null; removeFiles(before.filter(u => !kept.includes(u))); }
    else if (f.id === 'welcome') await call('/welcome','POST',fd);
    else if (f.id === 'banner') await call('/banners','POST',fd);
    else if (f.id === 'logo') await call('/logo','POST',fd);
    else if (f.classList.contains('cform')) await call('/categories','POST',obj);
    else if (f.id === 'settings' || f.id === 'look') await call('/settings','PUT',obj);
    else if (f.id === 'password') { await call('/password','PUT',obj); token = null; ss.clear(); toast('ተቀይሯል፤ በአዲሱ ይግቡ'); return draw(); }
    toast('✓'); await load();
  } catch (err) { toast(ERR[err.message] || 'ስህተት'); if (btn) btn.disabled = false; }
});
load();

// የአድሚን የድምፅ መልስ (እስከ 2 ደቂቃ)
let aRec, aVoice;
const recIdle = () => '<button type="button" class="light" data-arec>🎤 ድምፅ ቅዳ</button>';
document.addEventListener('click', async e => {
  const box = e.target.closest('.reply .rec'), btn = e.target.closest('button'); if (!box || !btn) return;
  if (btn.dataset.acancel !== undefined) { aVoice = null; box.innerHTML = recIdle(); return; }
  if (btn.dataset.asend !== undefined) {
    btn.disabled = true;
    try {
      const url = await upload(aVoice, true);
      await call('/chat', 'POST', { text: `🎤 [avoice:${url.split('/').pop()}]`, device: box.closest('form').dataset.device });
      aVoice = null; toast('✓'); await load();
    } catch (err) { toast(ERR[err.message] || 'ስህተት'); btn.disabled = false; }
    return;
  }
  if (aRec?.state === 'recording') return aRec.stop();
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return toast('ማይክሮፎን አልተፈቀደም'); }
  const type = ['audio/mp4', 'audio/webm', 'audio/ogg'].find(x => MediaRecorder.isTypeSupported(x)), parts = [];
  const r = aRec = new MediaRecorder(stream, { mimeType: type, audioBitsPerSecond: 32000 });
  let s = 0; const label = () => btn.textContent = `⏹ አቁም ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / 2:00`;
  const tick = setInterval(() => { s++; label(); if (s >= 120 || !box.isConnected) r.stop(); }, 1000); label();
  r.ondataavailable = x => parts.push(x.data);
  r.onstop = () => {
    clearInterval(tick); stream.getTracks().forEach(x => x.stop()); if (!box.isConnected) return;
    aVoice = new Blob(parts, { type });
    box.innerHTML = `<audio controls src="${URL.createObjectURL(aVoice)}"></audio><button type="button" data-asend>ላክ</button><button type="button" class="light" data-acancel>🗑</button>`;
  };
  r.start();
});

// ===== ወደ ቴሌግራም ቻናል የሚላክ የምርት ካርድ =====
const CARD_STYLES = [
  { name: 'ሰማያዊ', bg: ['#031c55', '#0757d8'], ink: '#ffffff', accent: '#ffc928' },
  { name: 'ቀይ', bg: ['#4a0410', '#c8102e'], ink: '#ffffff', accent: '#ffd34d' },
  { name: 'ነጭ', bg: ['#ffffff', '#e6efff'], ink: '#062a78', accent: '#ff7a00' }];
const bitmap = async u => createImageBitmap(await (await fetch(u)).blob());
function drawCard(cv, p, st, photo, logo) {
  const g = cv.getContext('2d'), W = cv.width = 1080, H = cv.height = 1350;
  const font = (px, w = 800) => { g.font = `${w} ${px}px ${document.body.style.fontFamily || 'system-ui, "Noto Sans Ethiopic", sans-serif'}`; };
  const box = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, st.bg[0]); bg.addColorStop(1, st.bg[1]);
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffffff14'; for (const [x, y, r] of [[1010, 140, 260], [60, 1180, 300]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  const gold = g.createLinearGradient(0, 0, W, H);
  ['#8a6420', '#f6e27a', '#b88a2e', '#fff4b8', '#c59a39', '#f6e27a', '#8a6420'].forEach((c, i) => gold.addColorStop(i / 6, c));
  g.strokeStyle = gold; g.lineWidth = 16; box(20, 20, W - 40, H - 40, 34); g.stroke(); g.lineWidth = 3; box(42, 42, W - 84, H - 84, 24); g.stroke();
  g.save(); g.beginPath(); g.arc(140, 140, 70, 0, 7); g.fillStyle = '#fff'; g.fill(); g.clip(); g.drawImage(logo, 70, 70, 140, 140); g.restore();
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = st.ink; font(58, 900); g.fillText('ARHIBU', 235, 138); g.fillStyle = st.accent; g.fillText('Market', 235, 196);
  g.fillStyle = '#fff'; g.shadowColor = '#0006'; g.shadowBlur = 40; g.shadowOffsetY = 18; box(75, 240, 930, 750, 40); g.fill(); g.shadowColor = 'transparent';
  const k = Math.min(880 / photo.width, 700 / photo.height), w = photo.width * k, h = photo.height * k;
  g.drawImage(photo, 540 - w / 2, 615 - h / 2, w, h);
  if (p.discount) { g.fillStyle = '#e5231b'; g.beginPath(); g.arc(930, 270, 100, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; font(64, 900); g.fillText(`-${p.discount}%`, 930, 292); }
  g.textAlign = 'center'; g.fillStyle = st.ink;
  let size = 62; font(size, 900); while (g.measureText(p.nameAm).width > 930 && size > 30) font(size -= 2, 900);
  g.fillText(p.nameAm, 540, 1070, 930);
  g.fillStyle = st.accent; font(96, 900); g.fillText(`${money(p.final)} ብር`, 540, 1175);
  if (p.discount) { const t = `${money(p.price)} ብር`; g.fillStyle = st.ink; g.globalAlpha = .7; font(38, 600); g.fillText(t, 900, 1170); const m = g.measureText(t).width; g.fillRect(900 - m / 2, 1156, m, 4); g.globalAlpha = 1; }
  g.fillStyle = st.accent; box(290, 1205, 500, 84, 42); g.fill(); g.fillStyle = '#062a78'; font(42, 900); g.fillText('🛒 አሁን ይዘዙ', 540, 1262);
}
// ከ"ቅንብር" የሚነበቡ የመገናኛ መረጃዎች
// ቴሌግራም የሚፈቅዳቸው ብቻ (ደማቅ፣ ዘንበል፣ ስር/መሃል መስመር)፤ SQL ካልተስኬደ ተራ ጽሑፉ ይሄዳል
function tgCaption(text) {
  const out = { caption: plain(text).slice(0, 1000) };
  if (plain(text).length > 1000) return out;
  const html = richLines(text).map(runs => runs.map(r => ['b', 'i', 'u', 's'].reduce((h, k) => r[k] ? `<${k}>${h}</${k}>` : h,
    r.t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'))).join('')).join('\n');
  if (/<[bius]>/.test(html)) out.html = html;
  return out;
}
function contactLines() {
  const s = D.settings || {}, num = String(s.whatsapp || '0983474897').replace(/\D/g, '').replace(/^0/, '251');
  const user = (String(s.telegram || 'ARHIBUSHOP').match(/[A-Za-z0-9_]+(?=\/?$)/) || ['ARHIBUSHOP'])[0];
  return `📞 ስልክ፦ +${num}\n💬 WhatsApp፦ https://wa.me/${num}\n✈️ Telegram፦ @${user}`;
}
async function channelCard(p) {
  const src = p.photos.find(u => !/\.(mp4|webm)$/i.test(u));
  if (!src) return toast('ይህ ምርት ፎቶ የለውም');
  const url = new URL(`./#/p/${p.id}`, location.href).href;
  const caption = `🛍 ${p.nameAm}\n💰 ${money(p.final)} ብር${p.discount ? ` (-${p.discount}%)` : ''}${p.descAm ? `\n\n${(plain(p.descAm).length > 600 ? plain(p.descAm).slice(0, 600) : p.descAm).replace(/^[ \t]*\*[ \t]*/gm, '🎁 ')}` : ''}\n\n${contactLines()}`;
  const el = document.createElement('div'); el.className = 'cardmodal';
  el.innerHTML = `<div class="box"><canvas></canvas><div class="row">${CARD_STYLES.map((s, i) => `<button type="button" class="${i ? 'light' : 'alt'} grow" data-st="${i}">${s.name}</button>`).join('')}</div>
    <textarea rows="5">${esc(caption)}</textarea><button type="button" class="full" data-send>📢 ወደ ቻናል ላክ</button><button type="button" class="light full" data-close>ተው</button></div>`;
  document.body.append(el);
  const cv = el.querySelector('canvas'), send = el.querySelector('[data-send]');
  send.disabled = true;
  let photo, logo;
  try { [photo, logo] = await Promise.all([bitmap(src), bitmap('logo.png')]); } catch { el.remove(); return toast('ፎቶውን ማንበብ አልተቻለም'); }
  drawCard(cv, p, CARD_STYLES[0], photo, logo); send.disabled = false;
  el.onclick = async e => {
    e.stopPropagation();
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.close !== undefined) return el.remove();
    if (b.dataset.st !== undefined) { el.querySelectorAll('[data-st]').forEach(x => { x.className = `${x === b ? 'alt' : 'light'} grow`; }); return drawCard(cv, p, CARD_STYLES[b.dataset.st], photo, logo); }
    send.disabled = true; send.textContent = '⏳ በመላክ ላይ…';
    let image;
    try {
      const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .9));
      image = await upload(new File([blob], 'card.jpg', { type: 'image/jpeg' }));
      const r = await asAdmin(t => rpc('post_channel', { url: image, link: url, ...tgCaption(el.querySelector('textarea').value) }, t));
      let res = {};
      for (let i = 0; i < 20 && !res.status; i++) { await new Promise(x => setTimeout(x, 1500)); res = await asAdmin(t => rpc('post_result', { id: r.id }, t)); }
      if (!res.status) { el.remove(); return toast('ተልኳል፤ ቻናሉን ይመልከቱ'); }
      removeFiles([image]);
      if (!res.ok) throw new Error(res.detail || 'error');
      el.remove(); note('channel', p.nameAm); toast('✅ ቻናል ላይ ተለጥፏል');
    } catch (x) {
      send.disabled = false; send.textContent = '📢 ወደ ቻናል ላክ';
      alert(/not found|not a member|rights|admin|Forbidden/i.test(x.message) ? 'ቦቱን የቻናሉ አድሚን ያድርጉ (Post Messages ፈቃድ)።' : 'አልተላከም፦ ' + x.message);
    }
  };
}

// ===== የደንበኞች ምርት =====
let sells = [];
async function loadSells() {
  let html;
  try {
    sells = (await asAdmin(t => rpc('sell_list', {}, t))).list;
    html = sells.map(x => `<details class="box fold" data-sell="${x.id}" ${fold('s:'+x.id)}><summary><div class="grow"><b>${esc(x.name)}</b><span>${esc(x.seller)}${x.at ? ' · ' + dt(x.at) : ''}</span></div><div class="end"><b>${money(x.price)} ብር</b><span>${{ new: '⏳ አዲስ', listed: '✅ ሱቅ ላይ', rejected: '❌ ውድቅ' }[x.status]}</span></div></summary><div class="body">
      ${x.at ? `<p class="mut">የገባበት፦ ${dt(x.at)}${x.doneAt ? '<br>የተወሰነበት፦ ' + dt(x.doneAt) : ''}</p>` : ''}<p>👤 ${esc(x.seller)} · <a href="tel:${esc(x.phone)}">${esc(x.phone)}</a>${x.contact ? ` · ${esc(x.contact)}` : ''}<br>${x.cond === 'new' ? 'አዲስ' : 'ያገለገለ'} · ${money(x.price)} ብር × ${x.qty}<br><span style="white-space:pre-line">${esc(x.desc)}</span></p>
      <div class="row" style="flex-wrap:wrap">${x.photos.map(n => `<button type="button" class="light" data-ph="${esc(n)}">📷</button>`).join('')}</div>
      ${x.status === 'listed' ? `<p>ተሽጦ የደረሰ፦ ${x.sold} · ለባለቤቱ (80%)፦ <b>${money(x.money * .8)} ብር</b> · የእርስዎ (20%)፦ ${money(x.money * .2)} ብር</p>`
        : `<label>ስም<input data-k="nameAm" value="${esc(x.name)}"></label><label>መሸጫ ዋጋ<input data-k="price" type="number" value="${x.price}"></label><label>ብዛት<input data-k="stock" type="number" value="${x.qty}"></label>
        <label>ምድብ<select data-k="category">${D.categories.map(c => `<option value="${esc(c.id)}" ${c.id === x.category ? 'selected' : ''}>${esc(c.am)}</option>`).join('')}</select></label>
        <button type="button" class="full" data-sact="publish">➕ ወደ ምርቶች አስገባ</button>${x.status === 'new' ? '<button type="button" class="light full" data-sact="reject">አልቀበልም</button>' : ''}`}
      <button type="button" class="light" data-sact="delete">🗑</button></div></details>`).join('') || '<p>ገና ምንም የለም</p>';
  } catch (e) { html = '<p>መጀመሪያ sell.sql ያስኪዱ</p>'; }
  const el = $('#sells'); if (el) el.innerHTML = html;
}
document.addEventListener('click', async e => {
  const box = e.target.closest('[data-sell]'), b = e.target.closest('button'); if (!box || !b) return;
  const x = sells.find(s => s.id === box.dataset.sell); if (!x) return;
  let added = [];
  try {
    if (b.dataset.ph) { const img = new Image(); img.className = 'viewer'; img.src = await receiptUrl(b.dataset.ph); img.onclick = () => img.remove(); document.body.append(img); return; }
    const act = b.dataset.sact; if (!act) return;
    if (act !== 'publish' && !confirm(act === 'delete' ? 'ይሰረዝ?' : 'ውድቅ ይደረግ?')) return;
    let data;
    if (act === 'publish') {
      data = Object.fromEntries($$('[data-k]', box).map(i => [i.dataset.k, i.value]));
      if (!confirm(`"${data.nameAm}" በ${data.price} ብር ሱቁ ላይ ይውጣ?`)) return;
      b.disabled = true;
      // ፎቶዎቹ ከግል ማከማቻ ወደ ምርት ፎቶ ይቀዳሉ
      for (const n of x.photos) { const blob = await asAdmin(async t => { const r = await fetch(CONFIG.url + '/storage/v1/object/authenticated/receipts/' + n, { headers: { apikey: CONFIG.key, authorization: 'Bearer ' + t } }); if (!r.ok) throw fail('error'); return r.blob(); }); added.push(await upload(new File([blob], n, { type: { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[n.split('.').pop()] }))); }
      data.photos = added; data.descAm = x.desc + (x.cond === 'used' ? '\n(ያገለገለ)' : '\n(አዲስ)');
    }
    await asAdmin(t => rpc('sell_act', { id: x.id, act, data }, t));
    if (act === 'publish') { toast('✅ ወደ ምርቶች ገብቷል'); await load(); } else loadSells();
  } catch (err) { removeFiles(added); b.disabled = false; toast('ስህተት፦ ' + err.message); }
});

// ===== ዲዛይን፦ የማስታወቂያ ባነር እና ቢዝነስ ካርድ =====
const DZ_THEMES = [
  { n: 'ወርቃማ ነጭ', bg: ['#ffffff', '#e6efff'], ink: '#062a78', acc: '#ff7a00' },
  { n: 'ሰማያዊ', bg: ['#031c55', '#0757d8'], ink: '#ffffff', acc: '#ffc928' },
  { n: 'ቀይ', bg: ['#4a0410', '#c8102e'], ink: '#ffffff', acc: '#ffd34d' },
  { n: 'አረንጓዴ', bg: ['#04301c', '#0f8a4a'], ink: '#ffffff', acc: '#ffdd4a' },
  { n: 'ጥቁር ወርቅ', bg: ['#07070a', '#232330'], ink: '#ffffff', acc: '#e8c45a' }];
// [ስም, ምልክት, ማስጌጫ, ርዕስ, ዝርዝር, ቁልፍ, ቀለም]
const DZ_ADS = [
  ['ገና', '🎄', '⭐❄️', 'መልካም የገና በዓል!', 'ለበዓሉ የሚሆኑ ስጦታዎች እና እቃዎች በአርሂቡ ይገኛሉ', 'አሁን ይዘዙ', 2],
  ['ጥምቀት', '🕊️', '✨💧', 'መልካም የጥምቀት በዓል!', 'በዓሉን በአዲስ ልብስ እና ጫማ ያድምቁ', 'አሁን ይዘዙ', 1],
  ['ፋሲካ', '🌸', '✨🌿', 'መልካም የትንሣኤ በዓል!', 'የበዓል እቃዎችን ከቤትዎ ሆነው ይዘዙ', 'አሁን ይዘዙ', 3],
  ['ኢድ', '🌙', '⭐✨', 'ኢድ ሙባረክ!', 'መልካም የኢድ በዓል ከአርሂቡ ገበያ', 'አሁን ይዘዙ', 3],
  ['እንቁጣጣሽ', '🌼', '🌼✨', 'መልካም አዲስ ዓመት!', 'አዲሱን ዓመት በአዳዲስ እቃዎች ይቀበሉ', 'አሁን ይዘዙ', 3],
  ['መስቀል', '🔥', '🌼✨', 'መልካም የመስቀል በዓል!', 'መልካም በዓል ከአርሂቡ ገበያ', 'አሁን ይዘዙ', 4],
  ['ቻናል', '📢', '💬✨', 'ቻናላችንን ይቀላቀሉ!', 'አዳዲስ እቃዎችና ቅናሾች በየቀኑ፦ @ARHIBUSHOP1', 'Join @ARHIBUSHOP1', 1],
  ['ቅናሽ', '🏷️', '🔥💥', 'ታላቅ ቅናሽ!', 'በተመረጡ እቃዎች ላይ ለተወሰነ ጊዜ ብቻ', 'ፈጥነው ይዘዙ', 2],
  ['አዲስ እቃ', '🛍️', '✨⭐', 'አዲስ እቃ ገብቷል!', 'ጥራት ያለው እቃ በተመጣጣኝ ዋጋ', 'አሁን ይዘዙ', 0],
  ['ማድረስ', '🚚', '📦✨', 'ያሉበት ድረስ እናደርሳለን!', 'ይዘዙ፣ ይክፈሉ፣ በአድራሻዎ ይቀበሉ', 'አሁን ይዘዙ', 1],
  ['እቃዎን ይሸጡ', '🤝', '💰✨', 'እቃዎን በእኛ ይሸጡ!', 'አዲስ ወይም ያገለገለ እቃ፤ ከተሸጠው ዋጋ 20% ብቻ እንወስዳለን', 'እቃዎን ይላኩ', 0]];
const DZ_CARDS = ['ወርቃማ', 'ሰማያዊ ሞገድ', 'ጥቁር ወርቅ', 'የጎን መስመር', 'ዘመናዊ ቀይ'];
const dz = { bg: 1, bgs: [], mode: 'story', theme: 2, ad: 0, photo: null, card: 0, side: 0, text: null, who: null };
// ልዩ ልዩ ዳራዎች (bg-01.jpg … bg-16.jpg)፤ LIGHT = ነጣ ያሉት
const BG_COUNT = 16, BG_LIGHT = [2, 3, 11, 12];
const bgFile = n => `bg-${String(n).padStart(2, '0')}.jpg`;
const bgDrop = (key, title, body) => `<details class="box fold" ${fold('bg:' + key)}><summary><div class="grow"><b>${title}</b><span>ለመምረጥ ይንኩ</span></div></summary><div class="body">${body}</div></details>`;
const bgThumbs = (attr, on) => `<div class="bgpick">${Array.from({ length: BG_COUNT }, (_, i) => `<button type="button" ${attr}="${i + 1}" class="${on === i + 1 ? 'on' : ''}" aria-label="ዳራ ${i + 1}" style="background:url(bg-thumbs.jpg) ${(i % 8) * 100 / 7}% ${Math.floor(i / 8) * 100}% / 800% 200%"></button>`).join('')}</div>`;
function dzMisc(cv, logo, bg) {
  const W = cv.width = 1080, H = cv.height = 1920, g = cv.getContext('2d'), light = BG_LIGHT.includes(dz.bg), [title, sub, cta] = dz.text;
  const ink = light ? '#0b1f4d' : '#ffffff', acc = light ? '#8a5600' : '#ffd45a';
  g.imageSmoothingQuality = 'high';
  if (bg) { const k = Math.max(W / bg.width, H / bg.height); g.drawImage(bg, (W - bg.width * k) / 2, (H - bg.height * k) / 2, bg.width * k, bg.height * k); }
  dzLogo(g, logo, 540, 135, 100);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.shadowColor = light ? '#ffffff' : '#000000cc'; g.shadowBlur = 22;
  g.fillStyle = ink; const many = /\n/.test(sub.trim()), end = dz.photo ? 1320 : 1560;
  let y = dzWrap(g, title, 540, many ? 720 : 960, 960, 92, 2, 900, 320);
  g.fillStyle = acc; y = dzWrap(g, sub, 540, y + 6, 880, many ? 52 : 46, 3, 700, end - y);
  g.shadowColor = 'transparent'; g.shadowBlur = 0;
  let top = Math.max(y, 1180);
  if (cta.trim()) { dzBox(g, 70, top, 480, 104, 52, '#ffc928'); g.fillStyle = '#10204a'; dzFit(g, cta, 310, top + 68, 420, 46, 900); top += 130; }
  if (dz.photo) {
    const h = Math.min(460, 1700 - top), k = Math.min(440 / dz.photo.width, (h - 40) / dz.photo.height), w = dz.photo.width * k, hh = dz.photo.height * k;
    dzBox(g, 70, top, 480, h, 32, '#fff'); g.drawImage(dz.photo, 310 - w / 2, top + h / 2 - hh / 2, w, hh);
  }
  const s = D.settings || {}, user = (String(s.telegram || 'ARHIBUSHOP').match(/[A-Za-z0-9_]+(?=\/?$)/) || ['ARHIBUSHOP'])[0];
  dzBox(g, 60, 1740, 960, 140, 34, '#031437d9'); g.fillStyle = '#fff';
  dzFit(g, `${dzNum(s.whatsapp || '0983474897')}   ·   @${user}`, 540, 1800, 900, 44);
  g.fillStyle = '#ffd45a'; dzFit(g, dzSite().replace(/^https?:\/\/|\/$/g, ''), 540, 1852, 900, 30, 600);
}
const dzSite = () => new URL('./', location.href).href;
const dzNum = v => '+' + String(v).replace(/\D/g, '').replace(/^0/, '251');
function dzFont(g, px, w = 800) { g.font = `${w} ${px}px ${document.body.style.fontFamily || 'system-ui, "Noto Sans Ethiopic", sans-serif'}`; }
function dzBox(g, x, y, w, h, r, fill) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); }
function dzGrad(g, W, H, colors) { const x = g.createLinearGradient(0, 0, W, H); colors.forEach((c, i) => x.addColorStop(i / (colors.length - 1), c)); return x; }
const dzGold = (g, W, H) => dzGrad(g, W, H, ['#8a6420', '#f6e27a', '#b88a2e', '#fff4b8', '#c59a39', '#f6e27a', '#8a6420']);
function dzFit(g, text, x, y, max, px, w = 800) { dzFont(g, px, w); while (g.measureText(text).width > max && px > 14) dzFont(g, px -= 2, w); g.fillText(text, x, y, max); }
// ቅርጽ ያለው ረጅም ጽሑፍን በመስመር ከፍሎ ይጽፋል፤ የሚቀጥለውን ቦታ ይመልሳል። Enter እና ቁጥር ዝርዝር ይጠበቃሉ
function dzWrap(g, text, x, y, max, px, lines, w = 800, maxH = Infinity) {
  const paras = richLines(text.trim()), words = paras.map(p => p.map(r => r.t).join(''));
  const list = paras.length > 1 && words.some(p => /^\s*(\d+[.)]|•)\s/.test(p));
  if (paras.length > 1) lines = Math.max(lines, paras.length + 2);
  const base = g.fillStyle, family = document.body.style.fontFamily || 'system-ui, "Noto Sans Ethiopic", sans-serif';
  const font = r => { const size = px * (RSIZES[r.z] || 1); g.font = `${r.i ? 'italic ' : ''}${r.b ? 900 : w} ${size}px ${r.f ? `"${fontName(r.f)}", ` : ''}${family}`; return size; };
  let out, wide, high;
  for (;;) {
    out = [];
    paras.forEach((runs, k) => {
      const mark = list && words[k].match(/^\s*(\d+[.)]|•)\s+/);
      font({}); const pad = mark ? g.measureText(mark[0]).width : 0;
      let line = { items: [], w: 0, indent: 0, size: px, al: runs.find(r => r.al)?.al };
      for (const r of runs) for (const tok of r.t.match(/\s+|\S+/g) || []) {
        const size = font(r), tw = g.measureText(tok).width, space = !tok.trim();
        if (!space && line.items.length && line.w + tw > max - line.indent) { out.push(line); line = { items: [], w: 0, indent: pad, size: px, al: line.al }; }
        if (space && !line.items.length) continue;
        line.items.push({ r, tok, tw }); line.w += tw; line.size = Math.max(line.size, size);
      }
      out.push(line);
    });
    wide = Math.max(...out.map(l => l.w + l.indent)); high = out.reduce((n, l) => n + l.size * 1.25, 0);
    if ((out.length <= lines && wide <= max && high <= maxH) || px <= 20) break;
    px -= 2;
  }
  const align = g.textAlign, block = Math.min(wide, max);
  g.textAlign = 'left';
  let top = y;
  for (const l of out) {
    const al = l.al || (list ? 'list' : 'center'), by = top + l.size - px;
    let cx = al === 'center' ? x - l.w / 2 : al === 'right' ? x + max / 2 - l.w : x - block / 2 + l.indent;
    for (const { r, tok, tw } of l.items) {
      const size = font(r);
      if (r.hl) { g.fillStyle = '#ffe45c'; g.fillRect(cx, by - size * .9, tw, size * 1.18); }
      g.fillStyle = r.c || (r.hl ? '#10204a' : base);
      g.fillText(tok, cx, by);
      if (r.u) g.fillRect(cx, by + size * .14, tw, Math.max(2, size / 14));
      if (r.s) g.fillRect(cx, by - size * .32, tw, Math.max(2, size / 14));
      cx += tw;
    }
    top += l.size * 1.25;
  }
  g.fillStyle = base; g.textAlign = align;
  return top;
}
function dzQR(g, text, x, y, size) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), s = size / n;
  dzBox(g, x - 12, y - 12, size + 24, size + 24, 14, '#fff'); g.fillStyle = '#000';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) g.fillRect(x + c * s, y + r * s, s + .5, s + .5);
}
function dzLogo(g, logo, cx, cy, r) { g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = '#fff'; g.fill(); g.clip(); g.drawImage(logo, cx - r, cy - r, r * 2, r * 2); g.restore(); }
// ኢሞጂ ሳይሆን የተሳሉ ምልክቶች
const DZ_ICONS = {
  phone: ['#1fa855', 'M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.5.6 3.6.1.3 0 .7-.2 1z'],
  chat: ['#25d366', 'M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 1-2z'],
  tg: ['#229ed9', 'M3 20l18-8L3 4v6l11 2-11 2z'],
  pin: ['#e5231b', 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z']};
function dzIcon(g, type, cx, cy, r) {
  const [color, d] = DZ_ICONS[type];
  g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = color; g.fill();
  g.translate(cx - r * .62, cy - r * .62); g.scale(r * 1.24 / 24, r * 1.24 / 24); g.fillStyle = '#fff'; g.fill(new Path2D(d), 'evenodd'); g.restore();
}
function dzSpark(g, x, y, r) { g.beginPath(); g.moveTo(x, y - r); for (const [a, b] of [[x + r, y], [x, y + r], [x - r, y], [x, y - r]]) g.quadraticCurveTo(x, y, a, b); g.fillStyle = '#ffe08acc'; g.fill(); }
function dzBanner(cv, logo, art) {
  const tall = dz.mode === 'story', W = cv.width = tall ? 1080 : 1920, H = cv.height = tall ? 1920 : 1080, g = cv.getContext('2d');
  const st = DZ_THEMES[dz.theme], [title, sub, cta] = dz.text;
  g.fillStyle = dzGrad(g, W, H, st.bg); g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffffff14'; for (const [x, y, r] of [[W - 60, 140, 320], [60, H - 180, 340]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const spots = tall ? [[120, 400], [950, 330], [100, 640], [990, 690], [130, 1590], [960, 1610]] : [[90, 330], [950, 110], [960, 640], [100, 820], [110, 90], [980, 900]];
  spots.forEach(([x, y], i) => dzSpark(g, x, y, i % 2 ? 18 : 30));
  g.strokeStyle = dzGold(g, W, H); g.lineWidth = 18; g.beginPath(); g.roundRect(22, 22, W - 44, H - 44, 36); g.stroke(); g.lineWidth = 3; g.beginPath(); g.roundRect(46, 46, W - 92, H - 92, 24); g.stroke();
  const tx = tall ? 540 : 530, lx = tall ? 290 : 250, ly = tall ? 170 : 150;
  dzLogo(g, logo, lx, ly, 80); g.textAlign = 'left'; g.fillStyle = st.ink; dzFont(g, 68, 900); g.fillText('ARHIBU', lx + 105, ly - 2); g.fillStyle = st.acc; g.fillText('Market', lx + 105, ly + 68);
  g.textAlign = 'center'; g.fillStyle = st.ink;
  let y = dzWrap(g, title, tx, tall ? 390 : 360, tall ? 920 : 860, tall ? 104 : 96, 2, 900, tall ? 300 : 240);
  g.fillStyle = st.acc; y = dzWrap(g, sub, tx, y + 20, tall ? 880 : 840, tall ? 52 : 46, 3, 700, (tall ? 1110 : 790) - y);
  const P = tall ? { x: 100, y: Math.max(y + 10, 740), w: 880, b: 1520 } : { x: 1040, y: 80, w: 800, b: 920 };
  P.h = P.b - P.y;
  g.shadowColor = '#0006'; g.shadowBlur = 45; g.shadowOffsetY = 20; dzBox(g, P.x, P.y, P.w, P.h, 44, '#fff'); g.shadowColor = 'transparent';
  if (dz.photo) { const k = Math.min((P.w - 50) / dz.photo.width, (P.h - 50) / dz.photo.height), w = dz.photo.width * k, h = dz.photo.height * k; g.drawImage(dz.photo, P.x + P.w / 2 - w / 2, P.y + P.h / 2 - h / 2, w, h); }
  else if (art) { // ad-art.jpg፦ 4×3 ምስሎች
    const t = art.width / 4, a = (P.w - 20) / (P.h - 20), sw = a > 1 ? t : t * a, sh = a > 1 ? t / a : t;
    g.save(); g.beginPath(); g.roundRect(P.x + 10, P.y + 10, P.w - 20, P.h - 20, 36); g.clip();
    g.drawImage(art, (dz.ad % 4) * t + (t - sw) / 2, Math.floor(dz.ad / 4) * t + (t - sh) / 2, sw, sh, P.x + 10, P.y + 10, P.w - 20, P.h - 20); g.restore();
  }
  const by = tall ? 1580 : 790;
  dzBox(g, tx - 320, by, 640, 112, 56, st.acc); g.fillStyle = '#10204a'; dzFit(g, cta, tx, by + 73, 570, 52, 900);
  const s = D.settings || {}, user = (String(s.telegram || 'ARHIBUSHOP').match(/[A-Za-z0-9_]+(?=\/?$)/) || ['ARHIBUSHOP'])[0];
  g.fillStyle = st.ink;
  const mid = tall ? 540 : 960, cy = tall ? 1780 : 985, num = dzNum(s.whatsapp || '0983474897'), tg = '@' + user;
  dzFont(g, 46); const a = g.measureText(num).width, c = g.measureText(tg).width, x0 = mid - (a + c + 190) / 2;
  g.textAlign = 'left'; dzIcon(g, 'phone', x0 + 28, cy - 16, 30); g.fillStyle = st.ink; g.fillText(num, x0 + 70, cy);
  dzIcon(g, 'tg', x0 + a + 148, cy - 16, 30); g.fillStyle = st.ink; g.fillText(tg, x0 + a + 190, cy); g.textAlign = 'center';
  dzFit(g, dzSite().replace(/^https?:\/\/|\/$/g, ''), tall ? 540 : 960, tall ? 1845 : 1032, W - 160, 34, 600);
}
// ቢዝነስ ካርድ 3.5×2 ኢንች (1050×600, 300dpi)
function dzCard(cv, logo, side) {
  const W = cv.width = 1050, H = cv.height = 600, g = cv.getContext('2d'), k = dz.card, w = dz.who;
  const st = [{ bg: ['#ffffff', '#eef4ff'], ink: '#062a78', acc: '#ff7a00' }, { bg: ['#031c55', '#0757d8'], ink: '#fff', acc: '#ffc928' },
    { bg: ['#07070a', '#232330'], ink: '#fff', acc: '#e8c45a' }, { bg: ['#ffffff', '#ffffff'], ink: '#10204a', acc: '#0757d8' }, { bg: ['#4a0410', '#c8102e'], ink: '#fff', acc: '#ffd34d' }][k];
  g.textBaseline = 'alphabetic'; g.fillStyle = dzGrad(g, W, H, st.bg); g.fillRect(0, 0, W, H);
  const frame = () => { g.strokeStyle = dzGold(g, W, H); g.lineWidth = 8; g.beginPath(); g.roundRect(22, 22, W - 44, H - 44, 18); g.stroke(); };
  if (k === 0 || k === 2) frame();
  if (k === 1) { g.fillStyle = st.acc; g.beginPath(); g.moveTo(0, 578); g.bezierCurveTo(300, 550, 700, 620, 1050, 520); g.lineTo(1050, 600); g.lineTo(0, 600); g.fill(); g.fillStyle = '#ffffff22'; g.beginPath(); g.moveTo(0, 562); g.bezierCurveTo(300, 530, 700, 600, 1050, 490); g.lineTo(1050, 600); g.lineTo(0, 600); g.fill(); }
  if (k === 3 && !side) { g.fillStyle = dzGrad(g, 340, H, ['#031c55', '#0757d8']); g.fillRect(0, 0, 340, H); g.fillStyle = '#ff7a00'; g.fillRect(340, 0, 14, H); }
  if (k === 4) { g.fillStyle = '#ffffff16'; for (const [x, y, r] of [[1000, 60, 220], [940, 40, 130]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = st.acc; g.fillRect(0, 0, 22, H); }
  if (side) { // ጀርባ
    g.textAlign = 'center'; dzLogo(g, logo, 270, 210, 115); g.fillStyle = st.ink; dzFit(g, 'ARHIBU', 270, 405, 430, 74, 900); g.fillStyle = st.acc; dzFit(g, 'Market', 270, 475, 430, 74, 900);
    dzQR(g, dzSite(), 620, 125, 300); g.fillStyle = st.ink; dzFit(g, 'ስካን አድርገው ይዘዙ', 770, 500, 420, 34);
    return;
  }
  const side3 = k === 3, x = side3 ? 400 : 70, max = side3 ? 600 : 620;
  if (side3) { dzLogo(g, logo, 170, 220, 105); g.textAlign = 'center'; g.fillStyle = '#fff'; dzFit(g, 'ARHIBU', 170, 400, 300, 54, 900); g.fillStyle = '#ffc928'; dzFit(g, 'Market', 170, 460, 300, 54, 900); }
  else { dzLogo(g, logo, 905, 150, 88); g.textAlign = 'left'; g.fillStyle = st.ink; dzFont(g, 44, 900); g.fillText('ARHIBU', x, 100); const m = g.measureText('ARHIBU ').width; g.fillStyle = st.acc; g.fillText('Market', x + m, 100); }
  g.textAlign = 'left'; g.fillStyle = st.ink; dzFit(g, w.name, x, side3 ? 120 : 215, max, 62, 900);
  g.fillStyle = st.acc; dzFit(g, w.title, x, side3 ? 172 : 265, max, 34, 700);
  g.fillRect(x, side3 ? 200 : 292, 130, 7);
  g.fillStyle = st.ink;
  const lines = [w.phone && ['phone', dzNum(w.phone)], w.phone && ['chat', 'WhatsApp: ' + dzNum(w.phone)], w.telegram && ['tg', '@' + w.telegram.replace(/^@/, '')], w.address && ['pin', w.address]].filter(Boolean);
  lines.forEach(([icon, l], i) => { const y = (side3 ? 285 : 365) + i * 55; dzIcon(g, icon, x + 20, y - 12, 21); g.fillStyle = st.ink; dzFit(g, l, x + 56, y, side3 ? 550 : 750, 33, 600); });
}
function dzSheet(card) { // A4 ላይ 10 ካርድ (ለህትመት)
  const c = document.createElement('canvas'); c.width = 2480; c.height = 3508;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 10; i++) { const x = 190 + (i % 2) * 1050, y = 254 + Math.floor(i / 2) * 600; g.drawImage(card, x, y); g.strokeStyle = '#bbb'; g.lineWidth = 1; g.strokeRect(x, y, 1050, 600); }
  return c;
}
function dzSave(cv, name) { note('design', name); cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }, 'image/png'); }
function dzPick(ad) { dz.ad = ad; const a = DZ_ADS[ad]; dz.theme = a[6]; dz.text = [a[3], a[4], a[5]]; }
V.design = () => {
  if (!dz.text) dzPick(0);
  if (!dz.who) { const s = D.settings || {}; dz.who = { name: 'ስምዎ', title: 'ሥራ አስኪያጅ', phone: s.whatsapp || '0983474897', telegram: 'ARHIBUSHOP', address: 'አዲስ አበባ' }; try { Object.assign(dz.who, JSON.parse(localStorage.getItem('dzwho') || '{}')); } catch {} }
  setTimeout(dzUI);
  return '<div id="dz"></div>';
};
async function dzUI() {
  const root = $('#dz'); if (!root) return;
  const card = dz.mode === 'card', misc = dz.mode === 'misc', btn = (attr, on, label) => `<button type="button" class="${on ? 'alt' : 'light'}" ${attr}>${label}</button>`;
  const row = h => `<div class="row" style="flex-wrap:wrap;gap:6px;margin:8px 0">${h}</div>`;
  root.innerHTML = `<div class="box">${row(btn('data-dzm="story"', dz.mode === 'story', '9:16 ባነር') + btn('data-dzm="wide"', dz.mode === 'wide', '16:9 ባነር') + btn('data-dzm="card"', card, 'ቢዝነስ ካርድ') + btn('data-dzm="misc"', misc, 'ልዩ ልዩ'))}
    ${misc ? bgDrop('design', 'ዳራ ይምረጡ', bgThumbs('data-dzb', dz.bg)) : ''}
    ${card ? row(DZ_CARDS.map((n, i) => btn(`data-dzc="${i}"`, i === dz.card, n)).join('')) : row(DZ_ADS.map((a, i) => btn(`data-dza="${i}"`, i === dz.ad, a[0])).join('')) + (misc ? '' : '<small>ቀለም</small>' + row(DZ_THEMES.map((t, i) => btn(`data-dzt="${i}"`, i === dz.theme, t.n)).join('')))}
    <canvas id="dzcv" style="display:block;margin:auto;max-width:100%;max-height:70vh;border-radius:10px"></canvas>${card ? '<canvas id="dzcv2" style="display:block;margin:10px auto 0;max-width:100%;border-radius:10px"></canvas>' : ''}
    ${card ? Object.entries({ name: 'ስም', title: 'የሥራ ድርሻ', phone: 'ስልክ', telegram: 'Telegram', address: 'አድራሻ' }).map(([k, n]) => `<label>${n}<input data-dzw="${k}" value="${esc(dz.who[k])}" maxlength="60"></label>`).join('')
      : ['ርዕስ', 'ዝርዝር', 'ቁልፍ'].map((n, i) => `<label>${n}${i < 2 ? `<textarea data-dzx="${i}" rows="${i ? 5 : 2}" maxlength="${i ? 900 : 300}">${esc(dz.text[i])}</textarea>` : `<input data-dzx="${i}" value="${esc(dz.text[i])}" maxlength="120">`}</label>`).join('') + `<label>ፎቶ (አማራጭ)<input type="file" id="dzfile" accept="image/*"></label>${dz.photo ? btn('data-dzdo="nophoto"', 0, 'ፎቶውን አስወግድ') : ''}`}
    ${card ? row(btn('data-dzdo="front"', 1, 'ፊት አስቀምጥ') + btn('data-dzdo="back"', 1, 'ጀርባ አስቀምጥ') + btn('data-dzdo="sheet"', 0, 'A4 ፊት (10)') + btn('data-dzdo="sheet2"', 0, 'A4 ጀርባ (10)'))
      : row(btn('data-dzdo="save"', 1, 'ምስሉን አስቀምጥ') + btn('data-dzdo="post"', 0, 'ወደ ቻናል ላክ'))}</div>`;
  let logo, art;
  try { dz.art ||= await bitmap('ad-art.jpg'); art = dz.art; } catch { toast('ad-art.jpg አልተጫነም'); }
  try { logo = await bitmap('logo.png'); } catch { return toast('ሎጎውን ማንበብ አልተቻለም'); }
  await document.fonts.ready;
  const cv = $('#dzcv', root); if (!cv) return;
  let bg;
  if (misc) try { bg = dz.bgs[dz.bg] ||= await bitmap(bgFile(dz.bg)); } catch { toast(bgFile(dz.bg) + ' አልተጫነም'); }
  if (!cv.isConnected) return;
  const draw = () => { if (card) { dzCard(cv, logo, 0); dzCard($('#dzcv2', root), logo, 1); } else if (misc) dzMisc(cv, logo, bg); else dzBanner(cv, logo, art); };
  const fonts = () => Promise.all([...dz.text.join(' ').matchAll(/\[f=([a-z]+)\]/g)].map(m => fontName(m[1])).filter(Boolean).map(n => document.fonts.load(`40px "${n}"`, 'አA'))).catch(() => {});
  draw(); fonts().then(draw);
  root.oninput = e => {
    const d = e.target.dataset;
    if (d.dzw) { dz.who[d.dzw] = e.target.value; try { localStorage.setItem('dzwho', JSON.stringify(dz.who)); } catch {} draw(); }
    if (d.dzx) { dz.text[d.dzx] = e.target.value; draw(); if (/\[f=/.test(e.target.value)) fonts().then(draw); }
  };
  root.onchange = async e => { if (e.target.id !== 'dzfile' || !e.target.files[0]) return; try { dz.photo = await createImageBitmap(e.target.files[0]); dzUI(); } catch { toast('ፎቶውን ማንበብ አልተቻለም'); } };
  root.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.dzm) dz.mode = d.dzm; else if (d.dzc) dz.card = +d.dzc; else if (d.dza) dzPick(+d.dza); else if (d.dzt) dz.theme = +d.dzt; else if (d.dzb) dz.bg = +d.dzb; else if (d.dzdo === 'nophoto') dz.photo = null;
    else if (d.dzdo === 'save') return dzSave(cv, `arhibu-${dz.mode === 'wide' ? '16x9' : '9x16'}.png`);
    else if (d.dzdo === 'front') return dzSave(cv, 'arhibu-card-front.png');
    else if (d.dzdo === 'back') return dzSave($('#dzcv2', root), 'arhibu-card-back.png');
    else if (d.dzdo === 'sheet') return dzSave(dzSheet(cv), 'arhibu-cards-A4-front.png');
    else if (d.dzdo === 'sheet2') return dzSave(dzSheet($('#dzcv2', root)), 'arhibu-cards-A4-back.png');
    else if (d.dzdo === 'post') {
      if (!confirm('ይህ ማስታወቂያ ወደ ቻናል ይላክ?')) return;
      b.disabled = true; let image;
      try {
        const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .9));
        image = await upload(new File([blob], 'ad.jpg', { type: 'image/jpeg' }));
        const r = await asAdmin(t => rpc('post_channel', { url: image, link: dzSite() + '#/p/home', ...tgCaption(`${dz.text[0]}\n${dz.text[1]}\n\n${contactLines()}`) }, t));
        let res = {};
        for (let i = 0; i < 20 && !res.status; i++) { await new Promise(x => setTimeout(x, 1500)); res = await asAdmin(t => rpc('post_result', { id: r.id }, t)); }
        if (res.status && !res.ok) { removeFiles([image]); throw new Error(res.detail || 'error'); }
        toast(res.status ? '✅ ቻናል ላይ ተለጥፏል' : 'ተልኳል፤ ቻናሉን ይመልከቱ');
      } catch (x) { alert('አልተላከም፦ ' + x.message); }
      b.disabled = false; return;
    } else return;
    dzUI();
  };
}

// ===== ሰራተኞች =====
let staff = [];
const permBoxes = on => Object.entries(PERMS).map(([k, n]) => `<label style="display:block;margin:8px 0"><input type="checkbox" value="${k}" ${on.includes(k) ? 'checked' : ''}> ${n}</label>`).join('');
const checked = box => $$('input[type=checkbox]:checked', box).map(i => i.value);
async function loadStaff(req = { act: 'list' }) {
  let html;
  try {
    const r = await asAdmin(t => rpc('staff_api', req, t));
    staff = r.staff;
    html = `<div class="box" id="stnew"><h3>አዲስ ሰራተኛ</h3><p class="mut">መጀመሪያ Supabase → Authentication → Add user ላይ <b>ስልኩ@arhibu.admin</b> እና የይለፍ ቃል ይፍጠሩለት።</p>
      <label>ስም<input id="stname" maxlength="60"></label><label>ስልክ ቁጥር<input id="stphone" type="tel"></label>${permBoxes([])}<button type="button" class="full" data-st="add">ጨምር</button></div>`
      + staff.map(x => `<div class="box" data-sid="${x.id}"><b>${esc(x.name)}</b> · ${esc(x.phone)}${permBoxes(x.perms)}<label>አዲስ የይለፍ ቃል ስጠው (ቢያንስ 8)<div class="row"><input class="grow" type="password" autocomplete="new-password"><button type="button" class="light eye">👁</button></div></label><button type="button" class="light full" data-newpass="${x.id}">የይለፍ ቃሉን ቀይር</button><div class="row"><button type="button" class="alt" data-st="perms">ፈቃዱን አስቀምጥ</button><button type="button" class="danger" data-st="remove">አስወጣ</button></div></div>`).join('');
  } catch (e) {
    if (req.act !== 'list') { toast({ gone: 'መጀመሪያ Supabase ላይ ተጠቃሚውን ይፍጠሩ', used: 'ይህ የዋና አድሚን ስልክ ነው', invalid: 'ስምና ስልኩን ይፈትሹ' }[e.message] || 'ስህተት'); return; }
    html = '<p>መጀመሪያ staff.sql ያስኪዱ</p>';
  }
  const el = $('#staff'); if (el) el.innerHTML = html;
  if (req.act !== 'list') toast('✓');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-st]'); if (!b) return;
  const act = b.dataset.st, box = b.closest('.box');
  if (act === 'add') return loadStaff({ act, name: $('#stname').value, phone: $('#stphone').value, perms: checked(box) });
  if (act === 'remove' && !confirm('ሰራተኛው ይውጣ?')) return;
  loadStaff({ act, id: box.dataset.sid, perms: checked(box) });
});

// ===== የአድሚን ገጽ መልክ =====
const SVG = { me: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5zM12 14.500v2.500', work: 'M8 4h8v3H8zM6 5H5v16h14V5h-1M8 12l2 2 4-4M8 18h8',
  orders: 'M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0', chat: 'M4 5h16v11H9l-5 4z', sell: 'M3 12V4h8l10 10-7 7zM7.5 8h.01', design: 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',
  devices: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2', products: 'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10',
  banners: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9h.01', categories: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', report: 'M4 20V10M10 20V4M16 20v-7M2 20h20',
  customers: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-4 3-6 7-6s7 2 7 6M16 4a3.5 3.5 0 0 1 0 7M18 14c2.5.6 4 2.6 4 6',
  reviews: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z', subscribers: 'M3 6h18v12H3zM3 7l9 7 9-7',
  share: 'M16 6a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M3 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M16 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M8 11l8-4M8 13l8 4',
  settings: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 4v6M10 14v6', staff: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.5 3.5-7 8-7s8 2.500 8 7M9 15l3 3 3-3',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6', edit: 'M4 20l4-1L19 8l-3-3L5 16z', send: 'M3 20l18-8L3 4v6l11 2-11 2z', clip: 'M8 12l6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l8-8',
  pin: 'M12 21s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', bike: 'M5 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 16l4-7h6l4 7M9 9H6M14 5h3l1 4',
  plus: 'M12 5v14M5 12h14', mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3', play: 'M7 4l13 8-13 8z', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  cam: 'M4 8h4l2-3h4l2 3h4v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z' };
const svg = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${SVG[k] || SVG.categories}"/></svg>`;
function adminMenu() {
  const chats = {}; (D?.messages || []).forEach(m => chats[m.device] = !m.admin);
  const count = { orders: (D?.orders || []).filter(o => o.status === 'pending').length, chat: Object.values(chats).filter(Boolean).length, devices: (D?.devices || []).filter(x => x.status === 'pending').length };
  return `<nav class="amenu">${myTabs().map(k => `<button type="button" class="${k === tab ? 'on' : 'light'}" data-tab="${k}">${svg(k)}<span>${TABS[k]}</span>${count[k] ? `<em>${count[k]}</em>` : ''}</button>`).join('')}</nav>`;
}
function adminStats() {
  const o = D.orders, today = new Date().toDateString();
  const cards = [['አዲስ ትዕዛዝ', o.filter(x => x.status === 'pending').length], ['በሂደት ላይ', o.filter(x => ['confirmed', 'shipped'].includes(x.status)).length], ['የዛሬ ትዕዛዝ', o.filter(x => new Date(x.at).toDateString() === today).length]];
  if (!D.staffPerms) cards.push(['የዛሬ ሽያጭ (ብር)', money(o.filter(x => x.status !== 'cancelled' && new Date(x.at).toDateString() === today).reduce((a, x) => a + x.total, 0))]);
  return `<div class="stats">${cards.map(([l, v]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
}
// በቁልፎች ላይ ያሉትን ኢሞጂዎች በተሳሉ አይኮኖች መተካት
const EMO = { '🗑': 'trash', '✏️': 'edit', '📢': 'send', '📎': 'clip', '📍': 'pin', '🛵': 'bike', '➕': 'plus', '🎤': 'mic', '▶️': 'play', '👁': 'eye', '📷': 'cam' };
new MutationObserver(() => {
  $$('#view button').forEach(b => {
    const t = b.firstChild; if (!t || t.nodeType !== 3) return;
    const e = Object.keys(EMO).find(k => t.textContent.startsWith(k)); if (!e) return;
    t.textContent = t.textContent.slice(e.length).trimStart();
    b.insertAdjacentHTML('afterbegin', svg(EMO[e]));
  });
}).observe($('#view'), { childList: true, subtree: true });
const style = document.createElement('style');
style.textContent = `
body{background:linear-gradient(180deg,#eef2fb,#f7f8fc) fixed;color:#101c38}
header{background:linear-gradient(135deg,#031437,#0a3184 70%,#1455d9);border-bottom:3px solid #e8c45a;box-shadow:0 6px 24px #03143755;padding:12px 16px}
header img{border-radius:50%;box-shadow:0 0 0 2px #e8c45a}
main#view{max-width:760px;margin:auto;padding:12px 12px 40px}
.ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;vertical-align:-4px;flex:none}
button .ic+*,button .ic{margin-right:2px}
.amenu{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;background:#fff;border-radius:22px;padding:10px;box-shadow:0 10px 30px #0a318418}
.amenu button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;padding:10px 2px;border-radius:16px;font-size:.72rem;line-height:1.25;background:transparent!important;color:#44506b;box-shadow:none}
.amenu .ic{width:24px;height:24px;color:#0757d8}
.amenu button.on{background:linear-gradient(150deg,#0a3184,#1455d9)!important;color:#fff;box-shadow:0 8px 18px #0a318455}
.amenu button.on .ic{color:#ffd45a}
.amenu em{position:absolute;top:3px;right:10px;min-width:18px;height:18px;border-radius:9px;background:#e5231b;color:#fff;font:700 11px/18px system-ui;padding:0 4px}
.atitle{scroll-margin-top:96px;display:flex;align-items:center;gap:10px;margin:20px 4px 10px;font-size:1.2rem}
.atitle .ic{width:38px;height:38px;padding:8px;border-radius:12px;background:#fff;color:#0757d8;box-shadow:0 4px 12px #0a318422}
.stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:12px}
.stats div{border-radius:18px;padding:14px;color:#fff;background:linear-gradient(135deg,#0a3184,#1455d9);box-shadow:0 8px 18px #0a318433}
.stats div:nth-child(2){background:linear-gradient(135deg,#a85b00,#f59e0b)}.stats div:nth-child(3){background:linear-gradient(135deg,#075e54,#12a67c)}.stats div:nth-child(4){background:linear-gradient(135deg,#4c1d95,#7c3aed)}
.stats b{display:block;font-size:1.6rem}.stats span{font-size:.78rem;opacity:.9}
#view .box{border:0;border-radius:20px;padding:16px;box-shadow:0 8px 26px #0a318414}
#view label{font-size:.86rem;font-weight:700;color:#44506b}
#view input:not([type=checkbox]):not([type=radio]),#view select,#view textarea{background:#f6f8fd;border:1px solid #dde3f0;border-radius:12px;font-weight:400}
#view button:not(.amenu button){border-radius:12px}
#view button.light:not([data-tab]){background:#eef2fb;color:#0a3184}
#view button.alt{background:linear-gradient(135deg,#0a3184,#1455d9);color:#fff}
#view button.danger{background:linear-gradient(135deg,#c81e16,#f0564a);color:#fff}
#view .box.row:has(.thumb){flex-wrap:nowrap;gap:6px;padding:12px}#view .box.row:has(.thumb) button{padding:10px}
header{padding:8px 14px}header img{width:42px;height:42px}header b{font-size:1.05rem}header .ghost{padding:8px 14px;font-size:.85rem}
.amenu{gap:4px;padding:8px;border-radius:18px}.amenu button{padding:8px 2px;gap:4px;font-size:.68rem}.amenu .ic{width:21px;height:21px}
.atitle{margin:14px 4px 8px;font-size:1.05rem}.atitle .ic{width:32px;height:32px;padding:7px;border-radius:10px}
.stats{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.stats div{border-radius:14px;padding:9px 6px;text-align:center}.stats b{font-size:1.15rem}.stats span{display:block;font-size:.62rem;line-height:1.25}
#view .box{border-radius:16px;padding:12px;margin-bottom:8px}
#view .box.fold{padding:0;overflow:hidden}
.fold summary{display:flex;align-items:center;gap:10px;padding:11px 12px;list-style:none;cursor:pointer}
.fold summary::-webkit-details-marker{display:none}
.fold summary::after{content:'';width:7px;height:7px;border:solid #7a869f;border-width:0 2px 2px 0;transform:rotate(45deg);flex:none;margin-top:-4px}
.fold[open] summary::after{transform:rotate(225deg);margin-top:4px}
.fold summary .grow{flex:1;min-width:0}.fold summary b{display:block;font-size:.88rem}.fold summary span{display:block;font-size:.74rem;color:#5d6880;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fold summary .end{text-align:right;flex:none}.fold summary em{display:inline-block;background:#e5231b;color:#fff;font:700 .65rem/1.6 system-ui;border-radius:8px;padding:0 6px}
.fold .body{padding:8px 12px 12px;border-top:1px solid #0a318414;font-size:.86rem}
.fold .msg{font-size:.86rem;padding:8px 10px}.fold audio{width:220px;max-width:100%;height:36px}.fold button{padding:8px 12px;font-size:.82rem}
body.login main#view{max-width:420px;padding-top:36px}
body.login #login{padding:26px 20px;border-top:5px solid #e8c45a}
body.login #login h2{text-align:center}
`;
document.head.append(style);
if (!token) draw();

// የፎንት ምርጫ ሲቀየር ወዲያው ያሳያል
document.addEventListener('change', e => { const f = e.target.closest('#look'); if (f) applyFonts(Object.fromEntries(new FormData(f))); });

// ===== የሰራተኛ ስራ እና ደረጃ (ለዋናው አድሚን ብቻ) =====
function note(kind, label) { asAdmin(t => rpc('staff_log', { act: 'note', kind, label }, t)).catch(() => {}); }
const ACTS = { sold: 'ሸጠ (ደረሰ)', order: 'ትዕዛዝ አዘመነ', order_del: 'ትዕዛዝ ሰረዘ', product_add: 'ምርት ጨመረ', product_edit: 'ምርት አስተካከለ', product_del: 'ምርት ሰረዘ',
  banner_add: 'ባነር ጫነ', banner_edit: 'ባነር አስተካከለ', banner_del: 'ባነር ሰረዘ', design: 'ዲዛይን ሰራ', channel: 'ቻናል ላይ ለጠፈ', chat: 'ቻት መለሰ',
  category: 'ምድብ', password: 'የይለፍ ቃል ቀየረ', listing: 'የደንበኛ ምርት ወሰነ', listing_del: 'የደንበኛ ምርት ሰረዘ', settings: 'ቅንብር' };
// ነጥብ፦ ሽያጭ 10፣ ምርት/ባነር/ዲዛይን/ቻናል 3፣ የደንበኛ ምርት 2፣ ትዕዛዝ ማዘመንና ቻት 1
const POINTS = { sold: 10, product_add: 3, banner_add: 3, design: 3, channel: 3, listing: 2, order: 1, chat: 1 };
let workDays = '30';
function score(rows) {
  const s = { sold: 0, money: 0, product_add: 0, banner: 0, chat: 0, points: 0 }, seen = new Set();
  for (const r of rows) {
    // አንድ ትዕዛዝ ወይም ምርት ደጋግሞ ቢነካ ነጥብ አንዴ ብቻ
    const key = r.act + ':' + (r.ref || r.label);
    if (!r.live || (r.act !== 'chat' && seen.has(key))) continue;
    seen.add(key);
    s.points += POINTS[r.act] || 0;
    if (r.act === 'sold') { s.sold++; s.money += r.amount || 0; }
    if (r.act === 'product_add') s.product_add++;
    if (['banner_add', 'design', 'channel'].includes(r.act)) s.banner++;
    if (r.act === 'chat') s.chat++;
  }
  return s;
}
const nice = l => l.replace(/(\w+)\/(\w+)$/, (m, s, y) => ST[s] ? ST[s] + ' · ' + PY[y] : m).replace(/ · listed$/, ' · ተቀበለ').replace(/ · rejected$/, ' · ውድቅ አደረገ');
const day = ms => new Date(ms).toLocaleDateString();
const acts = (rows, who) => rows.slice(0, 200).map((r, i, a) => `${i && day(a[i - 1].at) === day(r.at) ? '' : `<h4>${day(r.at)}</h4>`}<div><span>${new Date(r.at).toLocaleTimeString()}${who ? ' · ' + esc(r.name) : ''}</span><b>${ACTS[r.act] || r.act}</b> ${esc(nice(r.label))}${r.amount ? ` · ${money(r.amount)} ብር` : ''}</div>`).join('') || '<p class="mut">ምንም የለም</p>';
async function loadWork() {
  let html;
  try {
    const r = await asAdmin(t => rpc('staff_log', { act: 'report', days: workDays }, t));
    const ids = new Set(r.staff.map(x => x.id)), people = r.staff.slice();
    r.rows.forEach(x => { if (x.name !== 'ዋና አድሚን' && !ids.has(x.uid)) { ids.add(x.uid); people.push({ id: x.uid, name: x.name + ' (የወጣ)' }); } });
    const list = people.map(p => { const rows = r.rows.filter(x => x.uid === p.id); return { ...p, rows, ...score(rows) }; }).sort((a, b) => b.points - a.points);
    const boss = r.rows.filter(x => x.name === 'ዋና አድሚን');
    html = `<div class="row chips">${[['1', 'ዛሬ'], ['7', '7 ቀን'], ['30', '30 ቀን'], ['0', 'ሁሉም']].map(([v, n]) => `<button type="button" class="${v === workDays ? 'alt' : 'light'} grow" data-days="${v}">${n}</button>`).join('')}</div>`
      + `<details class="box fold" ${fold('w:all')}><summary><div class="grow"><b>ሁሉም ለውጦች</b><span>${r.rows.length} · በቀንና በሰዓት</span></div></summary><div class="body hist">${acts(r.rows, true)}</div></details>`
      + (list.map((x, i) => { const rank = x.points ? list.findIndex(y => y.points === x.points) + 1 : 0;
        return `<details class="box fold" ${fold('w:' + x.id)}><summary><i class="rank r${rank}">${rank || '–'}</i><div class="grow"><b>${esc(x.name)}</b><span>ሽያጭ ${x.sold} · ምርት ${x.product_add} · ባነር ${x.banner} · ቻት ${x.chat}</span></div><div class="end"><b>${x.points} ነጥብ</b><span>${money(x.money)} ብር</span></div></summary><div class="body hist">${acts(x.rows)}</div></details>`; }).join('') || '<p>ገና ሰራተኛ የለም</p>')
      + `<details class="box fold" ${fold('w:boss')}><summary><div class="grow"><b>ዋና አድሚን</b><span>${boss.length} ስራዎች</span></div></summary><div class="body hist">${acts(boss)}</div></details>`
      + '<p class="mut">ነጥብ፦ ሽያጭ 10 · ምርት፣ ባነር፣ ዲዛይን፣ ቻናል 3 · የደንበኛ ምርት 2 · ትዕዛዝ ማዘመንና ቻት 1</p>';
  } catch (e) { html = '<p>መጀመሪያ activity.sql ያስኪዱ</p>'; }
  const el = $('#work'); if (el) el.innerHTML = html;
}
V.work = () => { loadWork(); return '<div id="work"><p>በመጫን ላይ…</p></div>'; };
V.me = () => `<form class="box" id="password"><h3>የይለፍ ቃሌን ቀይር (ቢያንስ 8)</h3><label>የአሁኑ${eye('old')}</label><label>አዲስ${eye('password')}</label><button class="full">ቀይር</button></form>${adminBgBox()}`;
document.addEventListener('click', e => { const b = e.target.closest('[data-days]'); if (b) { workDays = b.dataset.days; loadWork(); } });
style.textContent += `
.hist h4{margin:10px 0 2px;font-size:.78rem;color:#0a3184;background:#eef2fb;border-radius:8px;padding:3px 8px}.hist{margin-top:8px}.hist div{padding:6px 0;border-bottom:1px solid #0a318412;font-size:.8rem;overflow-wrap:anywhere}.hist span{display:block;font-size:.68rem;color:#7a869f}
.chips{gap:6px;margin-bottom:8px}.chips button{padding:8px 4px;font-size:.8rem}
.rank{width:30px;height:30px;border-radius:50%;background:#eef2fb;color:#0a3184;font:800 .85rem/30px system-ui;text-align:center;flex:none}
.rank.r1{background:linear-gradient(135deg,#ffd45a,#c99a1e);color:#3d2b00}.rank.r2{background:linear-gradient(135deg,#e5e9f2,#aab3c5)}.rank.r3{background:linear-gradient(135deg,#eab894,#b9764a);color:#fff}
`;

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-newpass]'); if (!b) return;
  const input = b.closest('.box').querySelector('input:not([type=checkbox])');
  if (input.value.length < 8) return toast('ቢያንስ 8 ፊደል ወይም ቁጥር');
  if (!confirm('የዚህ ሰራተኛ የይለፍ ቃል ይቀየር?')) return;
  try { await asAdmin(t => rpc('staff_pass', { id: b.dataset.newpass, password: input.value }, t)); input.value = ''; toast('✓ ተቀይሯል፤ ለሰራተኛው ይንገሩ'); }
  catch (err) { toast(err.message === 'invalid' ? 'የይለፍ ቃሉን ይፈትሹ' : 'መጀመሪያ activity.sql ያስኪዱ'); }
});

// የአድሚን ዳራ፦ በዚህ ስልክ ብቻ ይቀመጣል
const adminBg = () => get('adbg', 0);
const adminBgBox = () => bgDrop('admin', 'የአድሚን ዳራ (ለዚህ ስልክ)', bgThumbs('data-adbg', adminBg()) + '<button type="button" class="light full" data-adbg="0">ተራ ዳራ</button>');
const showAdminBg = () => setBg(adminBg() ? new URL(bgFile(adminBg()), location.href).href : '');
showAdminBg();
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-adbg],[data-shopbg]'); if (!b) return;
  if (b.dataset.adbg !== undefined) { put('adbg', +b.dataset.adbg); showAdminBg(); return draw(); }
  try { await call('/settings', 'PUT', { bgImage: new URL(bgFile(+b.dataset.shopbg), location.href).href }); toast('✓ የሱቁ ዳራ ተቀይሯል'); await load(); }
  catch (err) { toast(ERR[err.message] || 'ስህተት'); }
});
style.textContent += `
body.bg-custom .amenu{background:transparent;box-shadow:none;padding:2px 0;gap:6px}
body.bg-custom .amenu button{background:rgba(3,20,55,.55)!important;color:#fff;box-shadow:inset 0 0 0 1px #ffffff2b}
body.bg-custom .amenu .ic{color:#ffd45a}
body.bg-custom .amenu button.on{background:linear-gradient(135deg,#ffd45a,#f0b51e)!important;color:#10204a}
body.bg-custom .amenu button.on .ic{color:#10204a}
body.bg-custom .atitle{width:fit-content;background:rgba(3,20,55,.6);color:#fff;border-radius:30px;padding:4px 16px 4px 5px}
body.bg-custom .atitle .ic{border-radius:50%}
body.bg-custom #view .box:not(.s-done):not(.s-paid):not(.s-dep){background:rgba(255,255,255,.86)}
body.bg-custom #view>p,body.bg-custom #work>p,body.bg-custom #staff>p,body.bg-custom #sells>p{background:rgba(255,255,255,.88);border-radius:12px;padding:8px 12px}
`;

// ===== ወደ ታች መጻፍ፤ ቁጥርና ነጥብ ዝርዝር =====
const LIST = /^(\s*)(?:(\d+)([.)])|•)\s+/;
function setText(t, value, at) { t.value = value; t.focus(); t.setSelectionRange(at, at); t.dispatchEvent(new Event('input', { bubbles: true })); }
// የተመረጡትን (ወይም ያሉበትን) መስመሮች ቁጥር/ነጥብ ይሰጣል
function listify(t, numbered) {
  const v = t.value, a = v.lastIndexOf('\n', t.selectionStart - 1) + 1, from = t.selectionStart === 0 ? 0 : a;
  let b = v.indexOf('\n', t.selectionEnd); if (b < 0) b = v.length;
  if (t.selectionStart === t.selectionEnd) b = v.length;
  let n = Number(v.slice(0, from).trimEnd().split('\n').pop().match(LIST)?.[2] || 0);
  const out = v.slice(from, b).split('\n').map((l, i, all) => l.trim() || all.length === 1 ? (numbered ? `${++n}. ` : '• ') + l.replace(LIST, '') : l).join('\n');
  setText(t, v.slice(0, from) + out + v.slice(b), from + out.length);
}
function textTools() {
  $$('textarea').forEach(t => {
    if (t.dataset.tools || !t.matches('[data-dzx], [name$="Am"], [name$="En"], .cardmodal textarea') || t.name.startsWith('offers')) return;
    t.dataset.tools = 1;
    const bar = document.createElement('span'); bar.className = 'row'; bar.style.cssText = 'gap:6px;margin:4px 0';
    for (const [label, numbered] of [['1. 2. 3.', true], ['• • •', false]]) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'light'; b.textContent = label; b.style.cssText = 'padding:6px 14px;font-size:.85rem';
      b.onclick = e => { e.preventDefault(); e.stopPropagation(); listify(t, numbered); };
      bar.append(b);
    }
    (t.closest('label') || t).after(bar); // label ውስጥ ከሆነ መለያው ቁልፉን እንዳይነካ
    formatBar(t, bar, !!t.closest('.cardmodal')); // ቴሌግራም caption አራቱን ቅርጽ ብቻ ይቀበላል
    // Enter ሲነካ ቀጣዩ ቁጥር በራሱ ይመጣል፤ ባዶ መስመር ላይ Enter ዝርዝሩን ያቆማል
    t.addEventListener('beforeinput', e => {
      if (e.inputType !== 'insertLineBreak') return;
      const v = t.value, at = t.selectionStart, a = v.lastIndexOf('\n', at - 1) + 1, line = v.slice(a, at), m = at && line.match(LIST);
      if (!m) return;
      e.preventDefault();
      if (line === m[0]) return setText(t, v.slice(0, a) + v.slice(t.selectionEnd), a);
      const next = '\n' + (m[2] ? `${+m[2] + 1}${m[3]} ` : '• ');
      setText(t, v.slice(0, at) + next + v.slice(t.selectionEnd), at + next.length);
    });
  });
}
// የተመረጠውን (ምንም ካልተመረጠ ያለበትን መስመር) ቅርጽ ይሰጣል
function format(t, tag, val) {
  let v = t.value, a = t.selectionStart, b = t.selectionEnd;
  if (a === b) { a = v.lastIndexOf('\n', a - 1) + 1; if (t.selectionStart === 0) a = 0; b = v.indexOf('\n', t.selectionEnd); if (b < 0) b = v.length; }
  let seg = v.slice(a, b);
  const same = tag ? new RegExp(`\\[\\/?${tag}(=[^\\]]*)?\\]`, 'g') : RICH, had = seg.search(same) >= 0;
  seg = seg.replace(same, '');
  // መቀያየር፦ ቀለም/መጠን/ፎንት ይተካል፤ ደማቅ ወዘተ ዳግም ሲነካ ይጠፋል
  if (tag && (val || (val === undefined && !had)))
    seg = seg.split('\n').map(l => { const head = l.match(/^\s*(?:\*|\d+[.)]|•)?\s*/)[0], body = l.slice(head.length); return body ? `${head}[${tag}${val ? '=' + val : ''}]${body}[/${tag}]` : l; }).join('\n');
  setText(t, v.slice(0, a) + seg + v.slice(b), a);
  t.setSelectionRange(a, a + seg.length);
}
const RNAMES = { red: 'ቀይ', orange: 'ብርቱካናማ', gold: 'ወርቃማ', green: 'አረንጓዴ', blue: 'ሰማያዊ', purple: 'ወይንጠጅ', pink: 'ሮዝ', black: 'ጥቁር', white: 'ነጭ' };
function formatBar(t, after, telegram) {
  const bar = document.createElement('span'); bar.className = 'fbar';
  const button = (html, label, run) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'light'; b.innerHTML = html; b.setAttribute('aria-label', label);
    b.onpointerdown = e => e.preventDefault(); // የተመረጠው ጽሑፍ እንዳይለቅ
    b.onclick = e => { e.preventDefault(); e.stopPropagation(); run(); };
    bar.append(b);
  };
  const pick = (title, options, tag) => {
    const s = document.createElement('select'); s.setAttribute('aria-label', title);
    s.innerHTML = `<option value="-">${title}</option>` + options.map(([v, n]) => `<option value="${v}">${n}</option>`).join('');
    s.onchange = e => { e.stopPropagation(); if (s.value !== '-') format(t, tag, s.value); s.value = '-'; };
    s.oninput = e => e.stopPropagation();
    bar.append(s);
  };
  button('<b>B</b>', 'bold', () => format(t, 'b'));
  button('<i>I</i>', 'italic', () => format(t, 'i'));
  button('<u>U</u>', 'underline', () => format(t, 'u'));
  button('<s>S</s>', 'strike', () => format(t, 's'));
  if (!telegram) {
  button('🖍', 'highlight', () => format(t, 'hl'));
  button('↔', 'center', () => format(t, 'center'));
  button('⇥', 'right', () => format(t, 'right'));
  }
  button('✖', 'clear', () => format(t, ''));
  if (telegram) return preview(t, bar, after, true);
  pick('ቀለም', Object.entries(RNAMES), 'c');
  pick('መጠን', [['s', 'ትንሽ'], ['', 'መደበኛ'], ['l', 'ትልቅ'], ['xl', 'በጣም ትልቅ']], 'z');
  pick('ፎንት', [['', 'መደበኛ'], ...Object.values(FONTS).flatMap(list => Object.entries(list).map(([k, [n]]) => [k, n]))], 'f');
  const color = document.createElement('input'); color.type = 'color'; color.value = '#e02424'; color.setAttribute('aria-label', 'color');
  color.oninput = e => e.stopPropagation(); color.onchange = e => { e.stopPropagation(); format(t, 'c', color.value); };
  bar.append(color);
  if (t.dataset.dzx !== undefined) return after.after(bar); // ዲዛይን ላይ ምስሉ ራሱ ቅድመ እይታ ነው
  preview(t, bar, after);
}
function preview(t, bar, after, telegram) {
  after.after(bar);
  const view = document.createElement('span'); view.className = 'rprev'; view.dataset.raw = 1; // ቋንቋ ቀያሪው እንዳይነካው
  bar.after(view);
  const show = () => { const on = t.value.search(RICH) >= 0; view.hidden = !on; view.innerHTML = on ? rich(telegram ? t.value.replace(/\[\/?(c|z|f|hl|center|right)(=[^\]]*)?\]/g, '') : t.value) : ''; };
  t.addEventListener('input', show); show();
}
new MutationObserver(textTools).observe(document.body, { childList: true, subtree: true });

// ===== የምርት ከለሮች =====
function colorRow(c = {}) {
  return `<div class="crow" data-img="${esc(c.img || '')}" data-hex="${esc(c.hex || '')}"><div class="row"><input type="color" class="chex" value="${/^#[0-9a-f]{6}$/i.test(c.hex) ? c.hex : '#0757d8'}" aria-label="ቀለም">
    <input class="grow cam" placeholder="የከለሩ ስም (ቀይ)" value="${esc(c.am)}" maxlength="30"><input class="grow cen" placeholder="Name (Red)" value="${esc(c.en)}" maxlength="30"><button type="button" class="light" data-delcolor aria-label="ሰርዝ">✖</button></div>
    <div class="row">${c.img ? `<img class="thumb" src="${esc(c.img)}">` : ''}<label class="grow">የዚህ ከለር ፎቶ (አማራጭ)<input type="file" class="cfile" accept="image/jpeg,image/png,image/webp"></label></div></div>`;
}
document.addEventListener('change', e => {
  if (e.target.classList.contains('chex')) e.target.closest('.crow').dataset.hex = e.target.value;
  if (e.target.id !== 'cmany') return;
  const files = [...e.target.files], room = 12 - $$('#colors .crow').length;
  if (files.length > room) toast('ከፍተኛው ቁጥር ደርሷል');
  for (const file of files.slice(0, Math.max(room, 0))) {
    $('#colors').insertAdjacentHTML('beforeend', colorRow());
    const row = $('#colors').lastElementChild; row.file = file;
    const im = document.createElement('img'); im.className = 'thumb'; im.src = URL.createObjectURL(file); $('.cfile', row).closest('.row').prepend(im);
  }
  e.target.value = '';
});
document.addEventListener('click', e => {
  if (e.target.closest('[data-delcolor]')) return e.target.closest('.crow').remove();
  if (!e.target.closest('[data-addcolor]')) return;
  if ($$('#colors .crow').length >= 12) return toast('ከፍተኛው ቁጥር ደርሷል');
  $('#colors').insertAdjacentHTML('beforeend', colorRow());
});
