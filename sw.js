// Rede primeiro (para receber atualizações), cópia guardada quando não há internet.
const C = 'contratempo-3';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  ...['agogo-agudo', 'agogo-grave', 'tamborim-forte', 'tamborim', 'bongo-forte', 'bongo',
    'clave-forte', 'clave', 'ganza-forte', 'ganza', 'aro-forte', 'aro'].map(n => `sons/${n}.wav`)];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('contratempo-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    e.waitUntil(caches.open(C).then(c => c.put(e.request, copy)).catch(() => {}));
    return r;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
