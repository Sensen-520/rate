// 離線使用：有網路抓最新，沒網路用上次的
var C = 'rate-app-v1', F = ['./', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(F); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(function (r) {
    if (r.ok) { var k = r.clone(); caches.open(C).then(function (c) { c.put(e.request, k); }); }
    return r;
  }).catch(function () { return caches.open(C).then(function (c) { return c.match(e.request, { ignoreSearch: true }).then(function (h) { return h || c.match('./'); }); }); }));
});
