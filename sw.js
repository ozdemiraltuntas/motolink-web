// Eski adres: kendini kaldırır, saklanan dosyaları siler ve açık sayfaları yeni adrese götürür.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll({ type: 'window' }); })
    .then(function (l) { l.forEach(function (c) { try { c.navigate('https://motolink-app.github.io/'); } catch (x) {} }); }));
});
