const scope = new URL(self.registration.scope);
const prefix = 'tempo-shell:' + scope.pathname + ':';
const cacheName = prefix + 'exercise-photos-v2';
const files = ['./', './index.html', './styles.css', './app.js', './manifest.json', './icons/icon.svg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files.map(file => new Request(new URL(file, scope), {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => (key.startsWith(prefix) && key !== cacheName) ||
      (scope.pathname === '/tempo-tracker/' && key === 'tempo-shell-v1'))
    .map(key => caches.delete(key)))));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== scope.origin) return;
  if (!files.some(file => new URL(file, scope).pathname === url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(event.request) || fetch(event.request);
  })());
});
