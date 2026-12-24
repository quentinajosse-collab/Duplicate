// Permet d'ouvrir le jeu sans connexion (après une première visite)
const CACHE='sept-jetons-v1';
const FICHIERS=['sept-jetons-plateau-francais.html','config.js','dictionnaire.txt?v=3','jetons.webmanifest','icone-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!='GET'||url.origin!=location.origin) return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE), copie=await c.match(e.request);
    if(copie&&url.pathname.endsWith('dictionnaire.txt')) return copie;
    try{const r=await fetch(e.request);if(r.ok) c.put(e.request,r.clone());return r}
    catch(err){if(copie) return copie;throw err}
  })());
});
