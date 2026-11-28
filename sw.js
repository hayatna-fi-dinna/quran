const V='hfd-quran-v101',SHELL=['./','index.html','style.css','app.js','meta.json','manifest.webmanifest','fonts/amiriquran.ttf','fonts/naskh.ttf','fonts/tajawal4.ttf','fonts/tajawal7.ttf','icons/icon-192.png','p/1.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const isShell=/\/(index\.html|app\.js|style\.css)?$/.test(u.pathname);
  if(isShell){ // network first for code so updates arrive, cache fallback offline
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})));
});
