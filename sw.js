const C='quadrivium-v1';
const F=['./','icone-180.png','icone-192.png','icone-512.png','manifest.webmanifest','a4.woff2','a4x.woff2','a4i.woff2','a4ix.woff2','a7.woff2','a7x.woff2','a7i.woff2','a7ix.woff2','sc7.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('quadrivium-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)))});
