const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const money = n => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 2600); }
const deviceId = () => { let d = get('device', ''); if (!d) put('device', d = crypto.randomUUID()); return d; };
// key: [name, greeting, moving things, rises instead of falling, background]
const THEMES = {
  genna: ['ገና', 'መልካም ገና!', ['❄️','🎄','⭐','🎁','🔔','❄️'], 0, '#eef7f1,#fdeeee'],
  newyear: ['አዲስ ዓመት (ፈረንጅ)', 'Happy New Year!', ['🎆','✨','🎉','🥳','🎊'], 1, '#eef0ff,#fdf6e3'],
  timket: ['ጥምቀት', 'መልካም የጥምቀት በዓል!', ['💧','🕊️','✨','💧'], 0, '#e8f6ff,#f4fbff'],
  adwa: ['ዓድዋ', 'እንኳን ለዓድዋ ድል በዓል አደረሳችሁ!', ['💚','💛','❤️','⭐'], 1, '#eefaf0,#fff8e1'],
  fasika: ['ፋሲካ', 'መልካም ፋሲካ!', ['🌸','🕊️','🌼','✨'], 0, '#fff6ea,#f7f0ff'],
  eid: ['ዒድ', 'ዒድ ሙባረክ!', ['🌙','⭐','✨','🏮'], 0, '#ecfaf4,#fff9e8'],
  enkutatash: ['እንቁጣጣሽ', 'መልካም አዲስ ዓመት!', ['🌼','🌻','🌼','🦋'], 0, '#fffbe0,#eefbe8'],
  meskel: ['መስቀል', 'መልካም የመስቀል በዓል!', ['🌼','🔥','✨','🌼'], 1, '#fff7dc,#ffeede'],
  love: ['የፍቅር ቀን', 'መልካም የፍቅር ቀን!', ['❤️','💝','🌹','💕'], 1, '#fff0f4,#fdf4ff'],
  sale: ['ታላቅ ቅናሽ', 'ታላቅ ቅናሽ!', ['🏷️','🔥','🎈','💥','🎈'], 1, '#fff3e6,#eef2ff']
};
// የበዓል ስምና ሰላምታ በእንግሊዝኛ
const GREET_EN = { genna: 'Merry Christmas!', newyear: 'Happy New Year!', timket: 'Happy Timket!', adwa: 'Happy Adwa Victory Day!', fasika: 'Happy Easter!',
  eid: 'Eid Mubarak!', enkutatash: 'Happy Ethiopian New Year!', meskel: 'Happy Meskel!', love: "Happy Valentine's Day!", sale: 'Big Sale!' };
let shownTheme;
// አድሚን የሚመርጣቸው ፎንቶች (የተመረጠው ብቻ ይወርዳል)
const FONTS = {
  am: { sans: ['ዘመናዊ', 'font-am-sans.woff2'], serif: ['መጽሐፍ', 'font-am-serif.woff2'], classic: ['ባህላዊ', 'font-am-classic.woff2'] },
  en: { modern: ['Modern (Montserrat)', 'font-en-modern.woff2'], round: ['Round (Nunito)', 'font-en-round.woff2'], elegant: ['Elegant (Playfair)', 'font-en-elegant.woff2'] } };
function applyFonts(s) {
  if (!$('#fontcss')) {
    const st = document.createElement('style'); st.id = 'fontcss';
    st.textContent = Object.entries(FONTS).flatMap(([lg, list]) => Object.entries(list).map(([k, [, file]]) =>
      `@font-face{font-family:"ar-${lg}-${k}";src:url(${file}) format("woff2");font-weight:${k === 'classic' ? 400 : '200 900'};font-display:swap;unicode-range:${lg === 'am' ? 'U+1200-139F,U+2D80-2DDF,U+AB00-AB2F' : 'U+0000-024F,U+2000-206F,U+20AC,U+2122'}}`)).join('');
    document.head.append(st);
  }
  const list = [FONTS.en[s.fontEn] && `"ar-en-${s.fontEn}"`, FONTS.am[s.fontAm] && `"ar-am-${s.fontAm}"`].filter(Boolean);
  document.body.style.fontFamily = list.length ? [...list, 'system-ui', '"Noto Sans Ethiopic"', 'sans-serif'].join(',') : '';
  document.body.dataset.cards = ['medium', 'large'].includes(s.cardSize) ? s.cardSize : 'small';
}
// ---------- ቅርጽ ያለው ጽሑፍ (ደማቅ፣ ቀለም፣ መጠን…) ----------
// HTML አይቀበልም፤ የተፈቀዱ ምልክቶች ብቻ ይተረጎማሉ፦ [b] [i] [u] [s] [hl] [center] [right] [c=red] [z=l] [f=serif]
const RICH = /\[(\/?)(b|i|u|s|hl|center|right|c|z|f)(?:=(#[0-9a-fA-F]{6}|[a-z]{1,10}))?\]/g;
const RCOLORS = { red: '#e02424', orange: '#f07800', gold: '#d9a400', green: '#00924a', blue: '#0757d8', purple: '#7b2cbf', pink: '#e0247a', black: '#111111', white: '#ffffff' };
const RSIZES = { s: .8, l: 1.3, xl: 1.7 };
const fontName = f => FONTS.am[f] ? `ar-am-${f}` : FONTS.en[f] ? `ar-en-${f}` : '';
function richLines(text) {
  const open = { b: 0, i: 0, u: 0, s: 0, hl: 0, center: 0, right: 0, c: [], z: [], f: [] };
  return String(text ?? '').split('\n').map(line => {
    const runs = []; let at = 0;
    const add = t => { if (t) runs.push({ t, b: open.b > 0, i: open.i > 0, u: open.u > 0, s: open.s > 0, hl: open.hl > 0, al: open.center > 0 ? 'center' : open.right > 0 ? 'right' : '', c: open.c.at(-1) || '', z: open.z.at(-1) || '', f: open.f.at(-1) || '' }); };
    for (const m of line.matchAll(RICH)) {
      add(line.slice(at, m.index)); at = m.index + m[0].length;
      const [, end, tag, val] = m;
      if (Array.isArray(open[tag])) {
        if (end) open[tag].pop();
        else open[tag].push(tag === 'c' ? (val?.[0] === '#' ? val : RCOLORS[val] || '') : tag === 'z' ? (RSIZES[val] ? val : '') : (fontName(val) ? val : ''));
      } else open[tag] = Math.max(0, open[tag] + (end ? -1 : 1));
    }
    add(line.slice(at));
    return runs;
  });
}
const plain = text => String(text ?? '').replace(RICH, '');
function rich(text) {
  const lines = richLines(text);
  return lines.map((runs, n) => {
    const html = runs.map(r => {
      const css = [r.b && 'font-weight:900', r.i && 'font-style:italic', (r.u || r.s) && `text-decoration:${[r.u && 'underline', r.s && 'line-through'].filter(Boolean).join(' ')}`,
        r.hl && 'background:#ffe45c;border-radius:3px;padding:0 2px', r.c ? `color:${r.c}` : r.hl && 'color:#10204a', r.z && `font-size:${RSIZES[r.z]}em`, r.f && `font-family:'${fontName(r.f)}'`].filter(Boolean).join(';');
      return css ? `<span style="${css}">${esc(r.t)}</span>` : esc(r.t);
    }).join('');
    const al = runs.find(r => r.al)?.al;
    return al ? `<span style="display:block;text-align:${al}">${html || ' '}</span>` : html + (n < lines.length - 1 ? '\n' : '');
  }).join('');
}
// የጀርባ ፎቶ ከላይ እስከ ታች (ራስጌና ግርጌ ጀርባም) ይታያል
function setBg(url) {
  if (url) document.body.style.setProperty('--bgimg', `url("${encodeURI(url)}")`);
  document.body.classList.toggle('bg-custom', !!url);
}
function applyTheme(s) {
  applyFonts(s);
  const en = get('lang', 'am') === 'en';
  const key = (s.theme || '') + '|' + (s.bgImage || '') + '|' + en; if (key === shownTheme) return; shownTheme = key;
  $('#fx')?.remove(); $('#greet')?.remove();
  const th = THEMES[s.theme], st = document.body.style;
  const own = /^https?:\/\//.test(s.bgImage || '');
  st.background = !own && th && s.theme !== 'genna' ? `linear-gradient(160deg,${th[4]}) fixed` : '';
  setBg(own ? s.bgImage : '');
  // Christmas uses a photo-style picture (phone and computer versions) instead of emoji
  const photo = s.theme === 'genna';
  document.body.classList.toggle('bg-genna', photo && !s.bgImage);
  if (!th) return;
  $('#top').insertAdjacentHTML('afterend', `<div id="greet">${photo ? '' : th[2][1]} <b>${en ? GREET_EN[s.theme] : th[1]}</b> ${photo ? '' : th[2][1]}</div>`);
  if (photo) return;
  // negative delays: the screen is already full at the start and the loop never pauses
  const fx = document.createElement('div'); fx.id = 'fx'; fx.setAttribute('aria-hidden', 'true'); fx.className = th[3] ? 'rise' : '';
  for (let i = 0; i < 8; i++) {
    const e = document.createElement('span'), dur = 9 + Math.random() * 9; e.textContent = th[2][i % th[2].length];
    Object.assign(e.style, { left: (i * 12 + Math.random() * 8) + '%', fontSize: (13 + Math.random() * 9) + 'px', animationDuration: dur + 's', animationDelay: -Math.random() * dur + 's' });
    fx.append(e);
  }
  document.body.append(fx);
}
const siteUrl = () => new URL('.', location.href).href.split('#')[0] + '?v=2'; // ?v=2: Telegram የሎጎ ምስሉን እንዲያሳይ
function qrData() {
  const q = qrcode(0, 'H'); q.addData(siteUrl()); q.make();
  const n = q.getModuleCount(), s = 10, c = document.createElement('canvas'); c.width = c.height = (n + 4) * s;
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#101C38';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect((k + 2) * s, (r + 2) * s, s, s);
  return c.toDataURL('image/png');
}

// ---------- Supabase ----------
const fail = (code, extra) => Object.assign(new Error(code), extra, { status: code === 'auth' ? 401 : 400 });
// አድሚን 12 ሰዓት ካልተጠቀመ ብቻ እንደገና ይገባል
const IDLE = 12 * 3600e3;
const ss = {
  get: k => { try { if (Date.now() - localStorage.getItem('admat') > IDLE) ss.clear(); return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); ss.touch(); } catch {} },
  touch: () => { try { localStorage.setItem('admat', Date.now()); } catch {} },
  clear: () => { try { ['adm', 'admref', 'admat'].forEach(k => localStorage.removeItem(k)); } catch {} }
};
async function sb(path, { method = 'POST', body, token, raw, type, cache } = {}) {
  const k = CONFIG.key, headers = { apikey: k };
  const bearer = token || (k.startsWith('eyJ') ? k : null); if (bearer) headers.authorization = 'Bearer ' + bearer;
  if (body) headers['content-type'] = type || 'application/json';
  if (cache) headers['cache-control'] = cache;
  const r = await fetch(CONFIG.url + path, { method, headers, body: raw ? body : body && JSON.stringify(body) });
  const d = await r.json().catch(() => null);
  if (!r.ok) throw fail(r.status === 401 || r.status === 403 ? 'auth' : r.status === 429 ? 'too_many' : r.status === 413 ? 'toobig' : 'error', { http: r.status, detail: d });
  return d;
}
async function rpc(fn, p = {}, token) {
  const d = await sb('/rest/v1/rpc/' + fn, { body: { p }, token });
  if (d && d.error) throw fail(d.error, d);
  return d;
}
// admin session: access token lasts about an hour, so renew it with the refresh token
async function signIn(grant, body) {
  const d = await sb('/auth/v1/token?grant_type=' + grant, { body });
  ss.set('adm', d.access_token); ss.set('admref', d.refresh_token); return d.access_token;
}
async function asAdmin(run) {
  try { return await run(ss.get('adm')); }
  catch (e) { if (e.status !== 401 || !ss.get('admref')) throw e;
    let t; try { t = await signIn('refresh_token', { refresh_token: ss.get('admref') }); } catch (x) { if (!x.http) throw x; throw fail('auth'); }
    return run(t); }
}
const admin = p => asAdmin(t => rpc('admin_api', p, t));
const adminEmail = phone => { const m = String(phone).replace(/[\s-]/g, '').match(/^(?:\+?251|0)?([79]\d{8})$/); return (m ? '0' + m[1] : 'x') + '@arhibu.admin'; };
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'video/mp4': 'mp4', 'video/webm': 'webm', 'audio/mpeg': 'mp3', 'audio/mp3': 'mp3', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/ogg': 'ogg', 'audio/webm': 'weba' };
const AVOICE = /\[avoice:([0-9a-f-]{36}\.(?:m4a|weba|ogg))\]/g;
const AUDIO = /\.(mp3|m4a|ogg|weba)$/i;
// የቪዲዮ/ኦዲዮ ርዝመት በሰከንድ (ካልታወቀ 0)
const seconds = file => new Promise(ok => {
  const m = document.createElement(file.type.startsWith('video') ? 'video' : 'audio'), url = URL.createObjectURL(file);
  const done = d => { URL.revokeObjectURL(url); ok(Number.isFinite(d) ? d : 0); };
  m.preload = 'metadata'; m.onloadedmetadata = () => done(m.duration); m.onerror = () => done(0); setTimeout(() => done(0), 5000); m.src = url;
});
// ትልቅ ፎቶ የደንበኛን ዳታ እንዳይበላ እናሳንሳለን
async function lighten(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return file;
  const img = await createImageBitmap(file).catch(() => null); if (!img) return file;
  const k = Math.min(1, 2048 / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const out = await new Promise(ok => c.toBlob(ok, 'image/webp', .92));
  return out && out.size < file.size ? out : file;
}
// በመቶኛ የሚቆጥር ሰሌዳ (1–100)
function progress(label, pct) {
  let el = document.getElementById('prog');
  if (label === null) return el?.remove();
  if (!el) { el = document.createElement('div'); el.id = 'prog'; el.innerHTML = '<div><b></b><progress max="100"></progress><span></span></div>'; document.body.append(el); }
  const n = Math.max(1, Math.min(100, Math.round(pct)));
  el.querySelector('b').textContent = label; el.querySelector('progress').value = n; el.querySelector('span').textContent = n + '%';
}
// ትልቅ ቪዲዮን ወደ 10MB አካባቢ ይቀንሳል (የቪዲዮውን ያህል ጊዜ ይወስዳል)
async function shrinkVideo(file, dur) {
  const type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp8,opus'].find(x => window.MediaRecorder?.isTypeSupported(x));
  if (!type || !dur) return file;
  const v = document.createElement('video'), url = URL.createObjectURL(file);
  v.src = url; v.playsInline = true; v.preload = 'auto';
  const ac = new AudioContext();
  let timer, vis;
  try {
    await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(fail('filetype')); });
    const total = 9.3 * 1024 * 1024 * 8 / dur, bits = Math.min(2500000, Math.max(300000, total - 64000));
    const k = Math.min(1, (bits < 900000 ? 960 : 1280) / Math.max(v.videoWidth, v.videoHeight));
    const c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * k / 2) * 2; c.height = Math.round(v.videoHeight * k / 2) * 2;
    const x = c.getContext('2d'), out = ac.createMediaStreamDestination();
    ac.createMediaElementSource(v).connect(out); await ac.resume();
    x.drawImage(v, 0, 0, c.width, c.height);
    const rec = new MediaRecorder(new MediaStream([...c.captureStream(30).getVideoTracks(), ...out.stream.getAudioTracks()]), { mimeType: type, videoBitsPerSecond: bits, audioBitsPerSecond: 64000 });
    const parts = []; rec.ondataavailable = e => parts.push(e.data);
    const done = new Promise(ok => rec.onstop = ok);
    timer = setInterval(() => { x.drawImage(v, 0, 0, c.width, c.height); progress('ቪዲዮው እየቀነሰ ነው፤ ስልኩን አይዝጉ', v.currentTime / dur * 100); }, 33);
    // ገጹ ከተደበቀ ቀረጻው ይቆማል፤ ሲመለሱ ይቀጥላል
    vis = () => { if (document.hidden) { v.pause(); rec.state === 'recording' && rec.pause(); } else { rec.state === 'paused' && rec.resume(); v.play(); } };
    document.addEventListener('visibilitychange', vis);
    v.onended = () => rec.stop();
    rec.start(1000); await v.play(); await done;
    const small = new Blob(parts, { type: type.split(';')[0] });
    return small.size && small.size < file.size ? small : file;
  } finally { clearInterval(timer); document.removeEventListener('visibilitychange', vis); ac.close(); URL.revokeObjectURL(url); }
}
// ፋይል ሲላክ ስንት ፐርሰንት እንደደረሰ ያሳያል
const send = (path, file, token) => new Promise((ok, no) => {
  const r = new XMLHttpRequest();
  r.open('POST', CONFIG.url + path);
  r.setRequestHeader('apikey', CONFIG.key); r.setRequestHeader('authorization', 'Bearer ' + token);
  r.setRequestHeader('content-type', file.type); r.setRequestHeader('cache-control', 'max-age=31536000');
  r.upload.onprogress = e => e.lengthComputable && progress('እየተጫነ ነው', e.loaded / e.total * 100);
  r.onload = () => r.status < 300 ? ok() : no(Object.assign(fail(r.status === 401 || r.status === 403 ? 'auth' : r.status === 413 ? 'toobig' : 'error'), { status: r.status }));
  r.onerror = () => no(fail('error'));
  r.send(file);
});
async function upload(file, video) {
  file = await lighten(file);
  const isVideo = file.type.startsWith('video'), media = isVideo || file.type.startsWith('audio');
  if ((!EXT[file.type] && !isVideo) || (!video && media)) throw fail('filetype');
  try {
    const dur = media ? await seconds(file) : 0;
    if (dur > 121) throw fail('toolong');
    if (isVideo && file.size > 10 * 1024 * 1024) file = await shrinkVideo(file, dur);
    const ext = EXT[file.type];
    if (!ext) throw fail('filetype');
    if (file.size > 50 * 1024 * 1024) throw fail('toobig');
    const name = crypto.randomUUID() + '.' + ext;
    progress('እየተጫነ ነው', 1);
    await asAdmin(t => send('/storage/v1/object/media/' + name, file, t));
    progress('እየተጫነ ነው', 100);
    return CONFIG.url + '/storage/v1/object/public/media/' + name;
  } finally { progress(null); }
}
async function uploadReceipt(file) {
  const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'audio/mp4': 'm4a', 'audio/webm': 'weba', 'audio/ogg': 'ogg' }[file.type];
  if (!ext) throw fail('filetype');
  if (file.size > 5 * 1024 * 1024) throw fail('toobig');
  const name = crypto.randomUUID() + '.' + ext;
  await sb('/storage/v1/object/receipts/' + name, { body: file, raw: true, type: file.type, token: CONFIG.key });
  return name;
}
async function receiptUrl(name) {
  return asAdmin(async t => {
    const r = await fetch(CONFIG.url + '/storage/v1/object/authenticated/receipts/' + name, { headers: { apikey: CONFIG.key, authorization: 'Bearer ' + t } });
    if (!r.ok) throw fail(r.status === 401 ? 'auth' : 'error');
    return URL.createObjectURL(await r.blob());
  });
}
function removeFiles(urls = []) {
  const names = urls.filter(u => u && u.startsWith(CONFIG.url)).map(u => u.split('/').pop());
  if (names.length) asAdmin(t => sb('/storage/v1/object/media', { method: 'DELETE', body: { prefixes: names }, token: t })).catch(() => {});
}
async function change(p) { const d = await admin(p); removeFiles(d.remove); return d; }

// the pages call api('/api/…'); this maps those calls to Supabase
async function api(url, { method = 'GET', body = {}, token } = {}) {
  const [, , a, b, c, d] = url.split('/');
  if (a === 'shop') return rpc('shop_data');
  if (a === 'reviews') return method === 'GET' ? rpc('reviews_list', { id: b }) : rpc('add_review', { ...body, id: b, token });
  if (a === 'register') return rpc('register_customer', body);
  if (a === 'login') return rpc('login_customer', body);
  if (a === 'my-orders') return rpc('my_orders', { token, device: deviceId() });
  if (a === 'chat') return method === 'GET' ? rpc('chat_list', { device: deviceId() }) : rpc('chat_send', { ...body, device: deviceId(), token });
  if (a === 'orders') {
    const { screenshot, ...data } = body;
    if (screenshot?.size) data.receipt = await uploadReceipt(screenshot);
    return rpc('place_order', { ...data, token, device: deviceId() });
  }
  if (a === 'track') return rpc('track_order', body);
  if (a === 'subscribe') return rpc('subscribe', body);
  if (a !== 'admin') throw fail('invalid');
  if (b === 'login') {
    try { return { token: await signIn('password', { email: adminEmail(body.phone), password: body.password }) }; }
    catch (e) { throw fail(e.http === 429 ? 'too_many' : e.http ? 'wrong' : 'error'); }
  }
  if (b === 'all') return admin({ act: 'all' });
  if (b === 'orders' && (method === 'DELETE' || c === 'all')) {
    const d = await admin(c === 'all' ? { act: 'order_delete', all: true } : { act: 'order_delete', id: c });
    if (d.receipts?.length) await asAdmin(t => sb('/storage/v1/object/receipts', { method: 'DELETE', body: { prefixes: d.receipts }, token: t })).catch(() => {});
    return d;
  }
  if (b === 'chat') return admin({ ...body, act: method === 'DELETE' ? 'chat_delete' : 'chat_reply' });
  if (method === 'DELETE') return change({ act: 'delete', kind: b, id: c });
  if (b === 'orders') return admin({ ...body, act: 'order', id: c });
  if (b === 'products') {
    const f = Object.fromEntries([...body].filter(([k]) => k !== 'photos' && !k.startsWith('cimg')));
    const files = body.getAll('photos').filter(x => x.size), keep = JSON.parse(f.keep || '[]'); delete f.keep;
    if (keep.length + files.length > 8) throw fail('max');
    const added = []; for (const x of files) added.push(await upload(x, x.type.startsWith('video')));
    const colors = JSON.parse(f.colors || '[]');
    for (const [i, col] of colors.entries()) { const x = body.get('cimg' + i); if (x?.size) { col.img = await upload(x); added.push(col.img); } }
    const data = { ...f, colors, hidden: f.hidden === 'true', nameEn: f.nameEn || f.nameAm, descEn: f.descEn || f.descAm, photos: [...keep, ...added.filter(u => !colors.some(c => c.img === u))].sort((a, b) => /\.(mp4|webm)$/i.test(a) - /\.(mp4|webm)$/i.test(b)) }; // ፎቶ መጀመሪያ፣ ቪዲዮ ኋላ
    try { return await change({ act: 'product', id: c || '', data }); } catch (e) { removeFiles(added); throw e; }
  }
  if (b === 'banners' && c) return admin({ ...body, act: 'banner', id: c });
  if (b === 'banners' || b === 'logo' || d === 'image') {
    const src = await upload(body.get('file'), b === 'banners');
    try { return await change({ act: b === 'banners' ? 'banner_add' : b === 'logo' ? 'logo' : 'category_image', id: c, src }); } catch (e) { removeFiles([src]); throw e; }
  }
  if (b === 'categories') return admin({ ...body, act: 'category' });
  if (b === 'welcome') {
    const file = body.get?.('file');
    if (file && !file.type.startsWith('audio')) throw fail('filetype');
    const src = file ? await upload(file, true) : '';
    const old = body.get ? body.get('old') : body.old;
    try { await admin({ act: 'settings', data: { welcomeAudio: src } }); } catch (e) { removeFiles([src]); throw e; }
    removeFiles([old]); return { ok: true };
  }
  if (b === 'background') {
    const src = body.get?.('file') ? await upload(body.get('file')) : '';
    const old = body.get ? body.get('old') : body.old;
    await admin({ act: 'settings', data: { bgImage: src } }); removeFiles([old]); return { ok: true };
  }
  if (b === 'device') return asAdmin(t => rpc('device_api', body, t));
  if (b === 'settings') return admin({ act: 'settings', data: body });
  if (b === 'reset-pin') return admin({ act: 'reset_pin', id: c });
  if (b === 'password') {
    if (String(body.password).length < 8) throw fail('wrong');
    const email = JSON.parse(atob(ss.get('adm').split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email;
    let t; try { t = await signIn('password', { email, password: body.old }); } catch { throw fail('wrong'); }
    await sb('/auth/v1/user', { method: 'PUT', body: { password: body.password }, token: t });
    return { ok: true };
  }
  throw fail('invalid');
}

// ሎጎውን QR መሃል ላይ ያስቀምጣል
document.addEventListener('load', function brandQr(e) {
  const img = e.target;
  if (!img.classList?.contains('qr') || img.dataset.logo) return;
  img.dataset.logo = '1';
  const logo = new Image();
  logo.onload = () => {
    const n = 800, c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = c.height = n; x.imageSmoothingEnabled = false; x.drawImage(img, 0, 0, n, n);
    x.imageSmoothingEnabled = true; x.fillStyle = '#fff';
    x.beginPath(); x.arc(n / 2, n / 2, n * .125, 0, 2 * Math.PI); x.fill();
    x.drawImage(logo, n * .385, n * .385, n * .23, n * .23);
    const url = c.toDataURL('image/png'), a = img.parentElement.querySelector('a[download]');
    img.src = url; if (a) a.href = url;
  };
  logo.src = 'logo.png';
}, true);

// ---------- ኢንተርኔት ሲቋረጥ ----------
const NOWIFI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M8.500 16.500a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.700M19 13a10 10 0 0 0-2-1.500M2 9a15 15 0 0 1 4-2.700M22 9a15 15 0 0 0-11-4M12 20h.01"/></svg>';
function offlineScreen(retry) {
  const v = document.querySelector('#view');
  v.innerHTML = `<div class="offline">${NOWIFI}<h2>ኢንተርኔት ተቋርጧል</h2><p class="en">No internet access</p><p>ዳታዎን ወይም Wi-Fi ያብሩ። ሲገናኝ በራሱ ይከፈታል።</p><button type="button">እንደገና ሞክር</button></div>`;
  let busy = false;
  const again = async () => {
    if (!v.querySelector('.offline')) return removeEventListener('online', again);
    if (busy) return; busy = true;
    try { await retry(); removeEventListener('online', again); } catch { toast('ገና አልተገናኘም'); }
    busy = false;
  };
  v.querySelector('button').addEventListener('click', again);
  addEventListener('online', again);
}
function netBar() {
  let bar = document.querySelector('.netbar');
  if (navigator.onLine) return bar?.remove();
  if (!bar) { bar = document.createElement('div'); bar.className = 'netbar'; bar.textContent = 'ኢንተርኔት ተቋርጧል · No internet access'; document.body.append(bar); }
}
addEventListener('online', netBar); addEventListener('offline', netBar); netBar();
