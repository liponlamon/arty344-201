const CACHE_NAME = 'artillery-calc-v1';
const assets = [
  './',
  './index.html',
  './manifest.json'
];

// ติดตั้งและเก็บไฟล์ลง Cache
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// เรียกใช้งานไฟล์จาก Cache เมื่อ Offline
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});