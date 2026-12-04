// Eski adres: kendini kaldırır ve saklanan dosyaları siler (sayfayı yönlendirme sayfası kendisi taşır).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.registration.unregister(); }));
});
