/* Natural MELI PWA shell. API requests and private/member data are never cached. */
const CACHE_NAME = 'natural-meli-shell-v65';
/* A browser refuses a redirected response for a page load (ERR_FAILED), and hosts redirect /x.html to /x. */
async function clean(r) {
  if (!r || !r.redirected) return r;
  return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers });
}

const CORE_ASSETS = [
  '/',
  '/index.html', '/login.html', '/signup.html', '/final.css', '/ui.css', '/ui.js',
  '/pwa.js',
  '/images/favicon.ico',
  '/images/logo.svg',
  '/manifest.webmanifest',
  '/images/icon-192.png',
  '/images/icon-512.png',
  '/images/icon-apple-touch-icon.png'
];

self.addEventListener('install', event => {
  /* Cache each file on its own: one missing file must never stop the app from installing. */
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(CORE_ASSETS.map(url => fetch(url, { cache: 'no-cache' }).then(async r => { if (r.ok) await cache.put(url, await clean(r)); }).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('natural-meli-') && k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  /* Never cache API, authentication, wallet, payment, or member data. */
  if (url.pathname.startsWith('/api/')) return;

  /* Pages: network first so updates show up, cached copy when offline. */
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await clean((await caches.match(request, { ignoreSearch: true })) || (await caches.match('/index.html')) || (await caches.match('/')))) || Response.error())
    );
    return;
  }

  /* Split app parts: network first, so an edited part shows on the next load. */
  if (url.pathname.startsWith('/parts/')) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || Response.error())
    );
    return;
  }

  /* Code: network first, so an old version never wins while online. */
  if (/\.(?:html|css|js|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || Response.error())
    );
    return;
  }

  /* Images and fonts: cached copy first, refreshed in the background. */
  if (/\.(?:png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then(cached => {
        const network = fetch(request)
          .then(response => {
            if (response && response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached || Response.error());
        return cached || network;
      })
    );
  }
});
