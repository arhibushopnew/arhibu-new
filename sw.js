// network first; cached shell only when offline
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open('arhibu-web-v1').then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
});
