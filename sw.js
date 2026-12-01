const C='platen-v14',F=['./','index.html','manifest.webmanifest','icon.svg','folha-coracao.jpg','folha-estrelas.jpg','folha-historia.jpg','folha-lua.jpg','folha-coracao-p.jpg','folha-estrelas-p.jpg','folha-historia-p.jpg','folha-lua-p.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return n}).catch(()=>r)))});
