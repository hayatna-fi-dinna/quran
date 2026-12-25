const V='hfd-quran-v118d',SHELL=['./','index.html','style.css','app.js','meta.json','qdata.json','adhkar.json','manifest.webmanifest','fonts/amiriquran.ttf','fonts/naskh.ttf','fonts/tajawal4.ttf','fonts/tajawal7.ttf','icons/icon-192.png','icons/apple-touch-icon.png','p/1.json'];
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

self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=e.notification&&e.notification.tag==='hfd-prayer'?'./':'./?wird=1';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c){c.navigate&&c.navigate(url);return c.focus()}}
    return clients.openWindow(url);
  }));
});
self.addEventListener('periodicsync',e=>{
  if(e.tag!=='hfd-wird')return;
  e.waitUntil((async()=>{
    const c=await caches.open('hfd-wird-state');const r=await c.match('wird.json');if(!r)return;
    const j=await r.json();if(!j.time)return;
    const n=new Date(),p=x=>String(x).padStart(2,'0'),d=n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate());
    const [h,m]=j.time.split(':').map(Number);
    if(n.getHours()*60+n.getMinutes()<h*60+m||j.done[d]||!j.days[d])return;
    const ns=await self.registration.getNotifications({tag:'wird-'+d});if(ns.length)return;
    await self.registration.showNotification('وردك اليوم من القرآن',{body:'وردك اليوم: '+j.days[d],icon:'icons/icon-192.png',badge:'icons/apple-touch-icon.png',tag:'wird-'+d,lang:'ar',dir:'rtl'});
  })());
});
