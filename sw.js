/* Imaan service worker: offline shell. Cache-first; a new version waits until the user taps Update. */
const VER="1.3.2",CACHE="imaan2-shell-"+VER,
/* translations the reader downloaded live here, so app updates do not delete them */
DATA="imaan2-data-tr",PREFIX="imaan2-";
const CORE=["./","index.html","manifest.webmanifest"],OPTIONAL=["favicon.ico","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","privacy.html"].concat(["fonts/nastaleeq.woff", "fonts/naskh.woff", "fonts/dmsans.woff", "fonts/serif.woff", "fonts/indopak.ttf", "quran/text.json", "quran/index.json", "quran/tr/en.sahih.json", "quran/tr/ur.jalandhry.json", "quran/text_indopak.json"]);
self.addEventListener("install",e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(CORE.map(u=>new Request(u,{cache:"reload"}))); /* fails loudly: a half-cached app is worse than none */
  await Promise.all(OPTIONAL.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})));
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  const data=await caches.open(DATA);
  for(const k of await caches.keys()){
    if(k.startsWith("imaan2-shell-")&&k!==CACHE){
      const old=await caches.open(k);
      for(const q of await old.keys())if(q.url.includes("/quran/tr/")){const x=await old.match(q);if(x)await data.put(q,x).catch(()=>{})}
    }
    /* only our own caches, plus the previous generation of this app's shell caches */
    if((k.startsWith(PREFIX)&&k!==CACHE&&k!==DATA)||k.startsWith("imaan-shell-"))await caches.delete(k);
  }
  await self.clients.claim();
})()));
self.addEventListener("message",e=>{if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const nav=r.mode==="navigate";
    const tr=u.pathname.includes("/quran/tr/");
    const data=tr?await caches.open(DATA):null;
    const m=await c.match(r,{ignoreSearch:true})||(data?await data.match(r,{ignoreSearch:true}):null);
    if(m)return m;
    try{
      const res=await fetch(r);
      if(res.status===200&&res.type==="basic"&&!res.redirected)e.waitUntil((data||c).put(r,res.clone()).catch(()=>{}));
      return res;
    }catch(err){
      /* offline: only now fall back to the app shell, so welcome.html and other pages are not replaced by it */
      return (nav&&await c.match("index.html"))||new Response("Offline",{status:503,headers:{"Content-Type":"text/plain"}});
    }
  })());
});
