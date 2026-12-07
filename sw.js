const C='escaner-v3';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin&&!/jsdelivr\.net$/.test(u.hostname))return;
  const same=u.origin===location.origin;
  e.respondWith((same?fetch(e.request,{cache:'no-store'}).catch(()=>caches.match(e.request)):caches.match(e.request).then(r=>r||fetch(e.request))).then(n=>{if(n&&(n.ok||n.type==='opaque')){const k=n.clone();caches.open(C).then(c=>c.put(e.request,k))}return n}));
});
