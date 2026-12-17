const CACHE_NAME = 'termkryt-offline';

const ALLOWED_HOSTS = [
  self.location.hostname,
  'cdn.jsdelivr.net'
];

const BLOCKED_SUBSTRINGS = [
  'supabase.co',
  'opencv.js',
  'tesseract',
  'tessdata',
  'emojilib'
  'termkryt_word_distance.json'
];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (event.request.method !== 'GET') return;
  if (!ALLOWED_HOSTS.includes(url.hostname)) return;
  if (BLOCKED_SUBSTRINGS.some((s) => url.href.includes(s))) return;

  // Serve from cache immediately if available, and update in the background
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request, { ignoreSearch: true });

      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            cache.put(event.request, res.clone());
          }
          return res;
        })
        .catch(() => null);

      return cached || networkFetch;
    })
  );
});
