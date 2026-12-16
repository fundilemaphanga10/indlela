// Offline support. Page and service details: newest copy first, saved copy if offline.
// Streets and map data: saved copy first. Change V after rebuilding the map data.
importScripts('pages.js');
const V='map-4',CORE=['./','app.css','app.js','view.js','pages.js','config.js','services.js','siswati.js','geo.js','manifest.webmanifest','icons/icon-192.png',...PAGES.map(p=>p.u+'/')];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('map-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const keep=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r};
 const big=/\/(streets\/|geo\.js|icons\/)/.test(u.pathname);
 e.respondWith(big?caches.match(e.request).then(r=>r||fetch(e.request).then(keep)):fetch(e.request,{cache:'no-cache'}).then(keep).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?Response.redirect(registration.scope):Response.error()))));
});
