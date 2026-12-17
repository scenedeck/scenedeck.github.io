/* SceneDeck service worker: serves the files of each loaded presentation from Cache Storage
   under <scope>v/<role>/<bundle>/<path>, so relative links (images, JSON, CSS, JS…) just work. */
const SCOPE = new URL(self.registration.scope).pathname;
const PREFIX = SCOPE + 'v/';

// Same canonical form the page uses: decoded, lower-cased, re-encoded segments.
function canon(p) {
  return p.split('/').filter(s => s && s !== '.').map(s => {
    try { s = decodeURIComponent(s); } catch (e) {}
    return encodeURIComponent(s.toLowerCase());
  }).join('/');
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || !u.pathname.startsWith(PREFIX)) return;
  const key = u.origin + PREFIX + canon(u.pathname.slice(PREFIX.length));
  e.respondWith(
    caches.match(key, { ignoreSearch: true, ignoreVary: true }).then(r => r ||
      new Response('Not found in this presentation: ' + decodeURIComponent(u.pathname.slice(PREFIX.length)),
        { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))
  );
});
