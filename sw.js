// Service worker minimo: existe so para o aviso aparecer no Android. Nao guarda arquivo nenhum.
self.addEventListener('install', function () { self.skipWaiting() })
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()) })
self.addEventListener('fetch', function () {})
self.addEventListener('notificationclick', function (e) { e.notification.close() })
