// Safe cleanup Service Worker (Monetag removed 2026-12-18)
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(
    self.registration.unregister().then(function () {
      return self.clients.matchAll();
    }).then(function (clients) {
      clients.forEach(function (client) {
        if ('navigate' in client) client.navigate(client.url);
      });
    }).catch(function () {})
  );
});
