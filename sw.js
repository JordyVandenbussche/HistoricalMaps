/* Bewaart enkel de eigen bestanden van de app, zodat ze ook zonder verbinding opent.
   Altijd eerst het netwerk: een wijziging op GitHub is er bij de volgende keer openen. Kaartbeelden van andere diensten worden niet bewaard. */
const CACHE='historische-kaart-1';
const EIGEN=['./','index.html','kaart.css','kaart.js','lagen.js','manifest.webmanifest','lib/ol.css','lib/ol.js','lib/proj4.js','icoon/icoon-180.png','icoon/icoon-192.png','icoon/icoon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(EIGEN)).then(()=>self.skipWaiting()))});
/* andere sites op hetzelfde adres (github.io) hebben hun eigen caches: enkel oude versies van deze app opruimen */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('historische-kaart-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const c=await caches.open(CACHE);
    try{const a=await fetch(r.url,{cache:'no-cache',credentials:'same-origin'});if(a.ok)e.waitUntil(c.put(r.url.split(/[?#]/)[0],a.clone()));return a}
    catch(f){return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('./'))||Response.error()}})())});
