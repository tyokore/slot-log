const C='slotlog-v37';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon-192.png?v=36','./icon-512.png?v=36'].map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('slotlog-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;if(e.request.mode==='navigate'){e.respondWith(caches.open(C).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));return;}e.respondWith(fetch(e.request).catch(()=>caches.open(C).then(c=>c.match(e.request).then(r=>r||Response.error()))));});
