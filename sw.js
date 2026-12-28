// 콩콩 파티게임: 한 번 열면 인터넷 없이도 열리도록 파일을 저장해 둡니다.
// 게임을 고친 뒤에는 아래 버전 숫자를 올려 주세요.
const VERSION = 'kongkong-v40-icon';
// 확대 사진 퀴즈 사진은 버전이 바뀌어도 지우지 않는 별도 보관함에 둡니다.
const IMG = 'kk-img';
const FILES = ['./', './index.html', './data.js?v=40', './kk3d-three.js?v=40', './kk3d.js?v=40', './kk3d-house.js?v=40', './kk-ui.css?v=40', './kk-ui.js?v=40', './kk-games.js?v=40', './kk-mp.js?v=40', './kk-bagel.woff2', './manifest.json', './kk-icon-192.png', './kk-icon-512.png', './kk-icon-maskable.png', './kk-apple-touch-icon.png', './kk-logo.webp', './fb.js'];

self.addEventListener('install', e => {
  // 새 버전 파일은 브라우저 캐시를 건너뛰고 서버에서 바로 받아 둡니다
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 게임 파일: 저장해 둔 것을 바로 보여 줘서 빠르게 켜집니다.
  // 새 버전은 위 VERSION 숫자가 바뀌면 설치 단계에서 한꺼번에 받아 두고, 앱이 한 번 새로 고쳐집니다.
  // 배경음악: 한 번 받으면 버전이 바뀌어도 다시 받지 않습니다
  if (url.origin === location.origin && url.pathname.includes('/bgm/')) {
    e.respondWith(caches.open(IMG).then(c => c.match(req.url).then(hit => hit ||
      fetch(req.url).then(r => { if (r.ok && r.status === 200) c.put(req.url, r.clone()); return r; }))));
    return;
  }
  if (url.origin === location.origin) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const nav = req.mode === 'navigate';
      const hit = nav ? (await c.match('./') || await c.match('./index.html')) : await c.match(req);
      if (hit) return hit;
      const r = await fetch(req).catch(() => null);
      if (r && r.ok && r.type === 'basic' && !nav) c.put(req, r.clone());
      return r || (await c.match('./index.html')) || Response.error();
    }));
    return;
  }
  // 확대 사진 퀴즈 사진: 저장해 둔 것을 먼저 쓰고, 없으면 받아서 저장합니다
  if (url.hostname === 'upload.wikimedia.org' || url.hostname === 'thumb.wikimedia.org') {
    e.respondWith(caches.open(IMG).then(c => c.match(req.url).then(hit => hit ||
      fetch(req.url, { mode: 'cors', credentials: 'omit' }).then(r => { if (r.ok) c.put(req.url, r.clone()); return r; })
        .catch(() => fetch(req)))));
    return;
  }
  // 글꼴: 저장해 둔 것을 먼저 씁니다
  if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r; })));
  }
});
