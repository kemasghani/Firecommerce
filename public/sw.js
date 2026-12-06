/* Service worker for repeat-visit speed and offline resilience.
 *  - /_astro/* (content-hashed, immutable): cache-first
 *  - pages (navigations *and* hover-prefetches of HTML): network-first, falling back to the cached copy
 *    of that same page; offline with no copy gets a small offline response, never another page's HTML
 *  - other same-origin GETs (favicon, og image, …): stale-while-revalidate
 * Bump VERSION to invalidate everything.
 */
const VERSION = 'v2';
const STATIC = `static-${VERSION}`;
const PAGES = `pages-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PAGES).then((c) => c.add('/')).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => ![STATIC, PAGES].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.startsWith('/_astro/')) {
    event.respondWith(cacheFirst(request));
  } else if (request.mode === 'navigate' || isPage(url)) {
    event.respondWith(networkFirst(request));
  } else {
    event.respondWith(staleWhileRevalidate(request));
  }
});

/** Built pages are extensionless directory URLs (/blog/, /contact). Prefetches aren't navigations, so classify by path. */
function isPage(url) {
  return !/\.[a-z0-9]+$/i.test(url.pathname) || url.pathname.endsWith('.html');
}

const offline = () =>
  new Response('<!doctype html><meta charset="utf-8"><title>Offline</title><p>You’re offline and this page isn’t cached yet.</p>', {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });

async function cacheFirst(request) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

async function networkFirst(request) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch {
    return (await cache.match(request)) || offline();
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(request);
  const refresh = fetch(request)
    .then((res) => {
      if (res.ok) cache.put(request, res.clone());
      return res;
    })
    .catch(() => hit || Response.error());
  return hit || refresh;
}
