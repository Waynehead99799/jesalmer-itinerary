const V='jaisalmer-v33';
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","img/city.jpg","img/badabagh.jpg","img/fort.jpg","img/haveli.jpg","img/hero.jpg","img/lake.jpg","img/safari.jpg","img/tanot.jpg","img/food-lassi.jpg","img/food-dalbaati.jpg","img/food-kersangri.jpg","img/food-kachori.jpg","img/doodle-smit.webp","audio/smit2.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Show the saved copy at once (weak signal in the desert), refresh it in the background.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(e.request,r.clone());return r}).catch(()=>hit||c.match('index.html'));
    return hit||net;
  })));
});
