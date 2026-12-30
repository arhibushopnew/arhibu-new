// ፎቶዎች አንዴ ከወረዱ ከስልኩ ይነበባሉ (ዳታ ይቆጥባል)፤ ሌላው ከኢንተርኔት፣ ካልተገኘ ከተቀመጠው
const PHOTOS = 'arhibu-img-v1';
const save = async (name, req, res) => (await caches.open(name)).put(req, res);
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  // የተጫኑ ፎቶዎች ስማቸው አይደገምም፤ ስለዚህ እንደገና ማውረድ አያስፈልግም
  if (/\/storage\/v1\/object\/public\/media\/[^/]+\.(jpg|png|webp)$/.test(u.pathname)) {
    e.respondWith(caches.match(e.request.url).then(hit => hit || fetch(e.request.url, { mode: 'cors', credentials: 'omit' }).then(r => {
      if (r.ok) e.waitUntil(save(PHOTOS, e.request.url, r.clone()).then(async () => { const c = await caches.open(PHOTOS), keys = await c.keys(); for (const k of keys.slice(0, -150)) await c.delete(k); }));
      return r;
    }).catch(() => fetch(e.request))));
    return;
  }
  if (u.origin !== location.origin) return;
  // የዳራ ፎቶዎች አንዴ ከወረዱ ከስልኩ ይነበባሉ
  if (/\/bg-[0-9]{2}\.jpg$/.test(u.pathname)) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) e.waitUntil(save(PHOTOS, e.request, r.clone())); return r; })));
    return;
  }
  e.respondWith(fetch(e.request).then(r => { if (r.ok) e.waitUntil(save('arhibu-web-v1', e.request, r.clone())); return r; }).catch(() => caches.match(e.request)));
});
