const C="lbs-v3";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll([".","index.html","manifest.webmanifest","icons/icon.svg"])).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return; // CDN OCR engine: browser cache only, never SW-cache
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));}
    return r;
  }).catch(()=>caches.match(e.request)));
});
