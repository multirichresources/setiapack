/* Service worker ringkas: supaya dashboard boleh di-install sebagai app. Data sentiasa diambil terus dari server. */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { });
