const CACHE_NAME = 'artillery-calc-v2'; // เปลี่ยนเลขเวอร์ชันทุกครั้งที่มีการแก้ไข index.html
const assets = [
  './',
  './index.html',
  './manifest.json'
];

// 1. Install Event: เก็บไฟล์ลง Cache ทันทีที่ติดตั้ง
self.addEventListener('install', e => {
  // บังคับให้ Service Worker ตัวใหม่เข้าทำงานทันที ไม่ต้องรอปิด Browser
  self.skipWaiting(); 
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Service Worker: Caching Files');
      return cache.addAll(assets);
    })
  );
});

// 2. Activate Event: ลบ Cache เก่าที่ไม่ใช้งานแล้ว (สำคัญมากสำหรับการอัปเดต)
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Service Worker: Clearing Old Cache...', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
  // ช่วยให้ Service Worker ตัวใหม่ควบคุมหน้าเว็บได้ทันที
  return self.clients.claim();
});

// 3. Fetch Event: กลยุทธ์ตรวจสอบ Network ก่อน ถ้าล้มเหลวค่อยดึงจาก Cache
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => {
      return caches.match(e.request);
    })
  );
});
