self.addEventListener('install', e => {
  e.waitUntil(caches.open('classicplus-fix-v1756607453').then(cache => cache.addAll([
    './','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'
  ])));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k!== 'classicplus-fix-v1756607453' && caches.delete(k)))));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).then(r => {const c=r.clone(); if(e.request.method==='GET'&&r.status===200) caches.open('classicplus-fix-v1756607453').then(cc=>cc.put(e.request,c)); return r;}).catch(()=>cached)));
});