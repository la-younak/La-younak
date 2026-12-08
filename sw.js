self.addEventListener('install', function () {
    self.skipWaiting();
});

self.addEventListener('activate', function (event) {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function () {
    // فارغ عمداً حتى لا يتعارض مع GitHub Pages أو يمنع فتح الموقع
});
