const F=['./','index.html','manifest.webmanifest','icon.png'];
oninstall=e=>e.waitUntil(caches.open('h1').then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(caches.open('h1').then(async c=>{const hit=await c.match(e.request);const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(hit){net.catch(()=>{});return hit}return net}));
