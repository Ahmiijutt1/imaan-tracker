/* Imaan service worker: offline shell. Cache-first; a new version waits until the user taps Update. */
const VER="5.12.0",CACHE="imaan2-shell-"+VER,PREFIX="imaan2-";
const CORE=["./","index.html","manifest.webmanifest"],OPTIONAL=["favicon.ico","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","privacy.html"].concat(["fonts/nastaleeq.woff", "fonts/naskh.woff", "fonts/indopak.ttf", "quran/text.json", "quran/index.json", "quran/tr/en.sahih.json", "quran/tr/ur.jalandhry.json", "quran/text_indopak.json"]);
self.addEventListener("install",e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(CORE.map(u=>new Request(u,{cache:"reload"}))); /* fails loudly: a half-cached app is worse than none */
  await Promise.all(OPTIONAL.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})));
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()){
    /* only our own caches, plus the previous generation of this app's shell caches */
    if((k.startsWith(PREFIX)&&k!==CACHE)||k.startsWith("imaan-shell-"))await caches.delete(k);
  }
  await self.clients.claim();
})()));
self.addEventListener("message",e=>{if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const m=await c.match(r,{ignoreSearch:true})||(r.mode==="navigate"?await c.match("index.html"):null);
    if(m)return m;
    try{const res=await fetch(r);if(res&&res.ok&&res.type==="basic")c.put(r,res.clone());return res.ok?res:(m||res)}
    catch(err){return new Response("Offline",{status:503,headers:{"Content-Type":"text/plain"}})}
  })());
});
