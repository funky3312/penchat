// Network-Direct Service Worker:
// 1) Chrome / Edge / Samsung Internet 원클릭 웹앱 설치(beforeinstallprompt) 조건 100% 충족
// 2) 구버전 캐시 고착 원천 차단: 기존 CacheStorage 잔재를 즉시 비우고 동일 출처 HTML 내비게이션은 항상 최신 네트워크 응답 사용
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  let url;
  try {
    url = new URL(event.request.url);
  } catch (_) {
    return;
  }
  // 외부 도메인(Firebase Auth/Firestore/RTDB, Cloudflare R2, Google Fonts 등)은 서비스워커 개입 없이 브라우저 직결
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' }).catch(() => fetch(event.request))
    );
    return;
  }

  event.respondWith(fetch(event.request));
});
