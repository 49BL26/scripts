const CACHE_NAME = 'termkryt-offline';

const ALLOWED_HOSTS = [
  self.location.hostname,
  'cdn.jsdelivr.net'
];

const BLOCKED_SUBSTRINGS = [
  'supabase.co',
  'opencv.js',
  'tesseract',
  'tessdata'
];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (event.request.method !== 'GET') return;
  if (!ALLOWED_HOSTS.includes(url.hostname)) return;
  if (BLOCKED_SUBSTRINGS.some((s) => url.href.includes(s))) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
