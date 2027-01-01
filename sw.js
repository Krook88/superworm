// Eerst het net (zo krijg je altijd de nieuwste versie), zonder internet de bewaarde kopie.
const NAME = 'superworm-1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(['./', 'manifest.json', 'icon-180.png', 'icon-192.png']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const net = fetch(e.request).then(async r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); await (await caches.open(NAME)).put(e.request, k); } return r; });
  const old = () => caches.match(e.request, { ignoreSearch: new URL(e.request.url).origin === location.origin });
  e.waitUntil(net.catch(() => { }));
  // bij traag of geen internet na 3 seconden de bewaarde kopie
  e.respondWith(Promise.race([net.catch(() => null), new Promise(f => setTimeout(f, 3000, null))]).then(async r => r || await old() || net.catch(() => Response.error())));
});
