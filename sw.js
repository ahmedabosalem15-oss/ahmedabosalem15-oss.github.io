const V="3f9c1d7a42";
const PS="75f837b8f6";
const FS={"a_0.bin":2534112,"a_1.bin":2201328,"a_2.bin":86688,"a_3.bin":3022704,"a_4.bin":2743776,"a_5.bin":3077568,"a_6.bin":2194560,"a_7.bin":3208320,"a_8.bin":1976688,"a_9.bin":1850544,"a_10.bin":1811376,"a_11.bin":2107440,"a_12.bin":2683872,"a_13.bin":2513664,"a_14.bin":3068928,"a_15.bin":2798064,"a_16.bin":2412144,"a_17.bin":2355840,"a_18.bin":147024,"a_19.bin":160560,"a_20.bin":1359936,"a_21.bin":1035648,"a_22.bin":1507392,"a_23.bin":2652480,"a_24.bin":780768,"a_25.bin":2422368,"a_26.bin":938736,"a_27.bin":90432,"a_28.bin":1212624,"a_29.bin":1225584,"a_30.bin":885312,"a_31.bin":1048320,"a_32.bin":332352,"a_33.bin":4562064,"a_34.bin":365760,"a_35.bin":574128,"a_36.bin":1003104,"a_37.bin":45504,"a_38.bin":22464,"a_39.bin":163440,"a_40.bin":48960,"a_41.bin":174960,"a_42.bin":24048,"a_43.bin":292608,"a_44.bin":568080,"a_45.bin":566208,"h_0.bin":3848481,"h_1.bin":3450885,"h_2.bin":303051,"h_3.bin":5330337,"h_4.bin":4482918,"h_5.bin":5108982,"h_6.bin":3833739,"h_7.bin":4865604,"h_8.bin":2609640,"h_9.bin":2464482,"h_10.bin":2538507,"h_11.bin":3090624,"h_12.bin":4013139,"h_13.bin":3681018,"h_14.bin":4352160,"h_15.bin":3906162,"h_16.bin":3454245,"h_17.bin":3322299,"h_18.bin":316764,"h_19.bin":339321,"h_20.bin":1714113,"h_21.bin":1408305,"h_22.bin":2026404,"h_23.bin":4982190,"h_24.bin":1949325,"h_25.bin":3738264,"h_26.bin":1552179,"h_27.bin":129099,"h_28.bin":834960,"h_29.bin":1678488,"h_30.bin":1408476,"h_31.bin":1638171,"h_32.bin":536988,"h_33.bin":6034293,"h_34.bin":556512,"h_35.bin":832218,"h_36.bin":1396344,"h_37.bin":74820,"h_38.bin":36042,"h_39.bin":246822,"h_40.bin":75252,"h_41.bin":259392,"h_42.bin":32586,"h_43.bin":402069,"h_44.bin":775389,"h_45.bin":764013,"manifest.webmanifest":481,"icon-192.png":13090,"icon-512.png":44893,"apple-touch-icon.png":12240};
const S="dict-shell-"+V,O="dict-offline-"+PS;
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(S).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icon-192.png","./apple-touch-icon.png","./logo-ahmed-salem-white.svg","./logo-ahmed-salem-navy.svg"])))});
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 const ks=await caches.keys();
 if(ks.indexOf("dict-offline")>=0&&ks.indexOf(O)<0){
  const old=await caches.open("dict-offline"),nw=await caches.open(O);
  for(const req of await old.keys()){
   const nm=new URL(req.url).pathname.split("/").pop();
   if(!FS[nm])continue;
   const res=await old.match(req);
   if(res&&+res.headers.get("content-length")===FS[nm])await nw.put(new Request(new URL(req.url).pathname+"?ps="+PS),res);
  }
  await caches.delete("dict-offline");
 }
 const keep=[S,O];
 await Promise.all((await caches.keys()).filter(x=>keep.indexOf(x)<0).map(x=>caches.delete(x)));
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const bin=u.pathname.endsWith(".bin"),nm=u.pathname.split("/").pop();
e.respondWith((async()=>{
if(bin){const c=await caches.open(O);let m=await c.match(r);
 if(m&&FS[nm]&&+m.headers.get("content-length")!==FS[nm]){await c.delete(r);m=null}
 if(m)return m;
 return fetch(r)}
try{const n=await fetch(r);if(n.ok){const c=await caches.open(S);c.put(r,n.clone())}return n}
catch(x){const m=await caches.match(r,{ignoreSearch:true});if(m)return m;
 if(r.mode==="navigate"){const i=await caches.match("./index.html");if(i)return i}
 throw x}})())});
