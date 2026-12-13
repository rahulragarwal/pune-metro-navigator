self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith('planner-')).map((k) => caches.delete(k))))
  .then(() => self.registration.unregister())
  .then(() => self.clients.matchAll({ type: 'window' }))
  .then((all) => Promise.all(all.map((c) => c.navigate(c.url).catch(() => {}))))));
