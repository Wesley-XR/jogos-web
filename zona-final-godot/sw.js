// Battle Zone PWA - cache-first versionado.
// index.html: rede primeiro (pega versao nova). Arquivos do jogo com
// ?v=VERSAO: cache primeiro (reabrir nao baixa de novo; offline funciona).
// Nova versao = novo VERSION = cache antigo apagado na ativacao.
const VERSION = "20261217v3";
const CACHE = "battle-zone-" + VERSION;
const CORE = ["./","./index.html","./index.js","./index.png","./index.icon.png",
 "./index.apple-touch-icon.png","./index.audio.worklet.js",
 "./index.audio.position.worklet.js","./manifest.webmanifest",
 "./icon-192.png","./icon-512.png"];
self.addEventListener("install",(e)=>{
  e.waitUntil(caches.open(CACHE)
    .then(c=>Promise.allSettled(CORE.map(u=>c.add(u))))
    .then(()=>self.skipWaiting()));
});
self.addEventListener("activate",(e)=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
async function cacheFirst(req){
  const cache=await caches.open(CACHE);
  const hit=await cache.match(req,{ignoreSearch:false});
  if(hit) return hit;
  const res=await fetch(req);
  if(res&&res.ok) cache.put(req,res.clone()).catch(()=>{});
  return res;
}
async function networkFirst(req){
  const cache=await caches.open(CACHE);
  try{
    const res=await fetch(req);
    if(res&&res.ok) cache.put(req,res.clone()).catch(()=>{});
    return res;
  }catch(err){
    const hit=await cache.match(req,{ignoreSearch:true});
    if(hit) return hit;
    throw err;
  }
}
self.addEventListener("fetch",(e)=>{
  if(e.request.method!=="GET") return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin) return;
  const path=url.pathname;
  if(path.endsWith("/")||path.endsWith("/index.html")||path.endsWith("/sw.js")){
    e.respondWith(networkFirst(e.request).catch(()=>caches.match("./index.html")));
  }else{
    e.respondWith(cacheFirst(e.request));
  }
});
