// Naikkan versi setiap kali file aplikasi diubah.
const CACHE='todo-v5';
const FILES=['./','index.html','manifest.webmanifest','jakarta.woff2','unbounded.woff2','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('todo-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.match('index.html')));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(c=>c.length?c[0].focus():self.clients.openWindow('./')));
});
