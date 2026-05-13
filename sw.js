const CACHE = 'sakhi-ai-v1';
const FILES = [
  '/',
  '/contacts',
  '/ai-chat',
  '/journey',
  '/evidence',
  '/tips'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(c) {
      return c.addAll(FILES);
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    fetch(e.request).catch(function() {
      return caches.match(e.request);
    })
  );
});