// Bump the version number whenever you change index.html (also shown in Settings > Version).
const C='setlist-v12';
const A=['./','index.html','manifest.json',
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
const X=['https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Inter:wght@400;600;700&family=Lexend:wght@400;600&family=Literata:wght@400;600&display=swap'];
// Install: fetch fresh copies straight from the server (cache:'reload' skips the browser's own HTTP cache,
// which could otherwise hand back the previous version of index.html).
const fresh=(c,u)=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw 0;return c.put(u,r)});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fresh(c,u))).then(()=>Promise.all(X.map(u=>fresh(c,u).catch(()=>{}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Fetch: answer instantly from the cache (works offline), and quietly refresh the cache from the server
// so the newest files are used on the next launch.
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET')return;
 e.respondWith(caches.match(e.request).then(hit=>{
  const net=fetch(e.request,{cache:'no-cache'}).then(res=>{
   if(res&&(res.ok||res.type=='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}
   return res}).catch(()=>hit);
  return hit||net}))});
