const V="5009cb1f60",S="dict-shell-"+V,O="dict-offline";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(S).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icon-192.png","./apple-touch-icon.png"])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==S&&x!==O).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const bin=u.pathname.endsWith(".bin");
e.respondWith((async()=>{
if(bin){const m=await caches.match(r,{ignoreSearch:true});if(m)return m;
 const n=await fetch(r);return n}
try{const n=await fetch(r);if(n.ok){const c=await caches.open(S);c.put(r,n.clone())}return n}
catch(x){const m=await caches.match(r,{ignoreSearch:true});if(m)return m;
 if(r.mode==="navigate"){const i=await caches.match("./index.html");if(i)return i}
 throw x}})())});
