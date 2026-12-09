// Offline-Cache: App-Dateien und Bibliotheken; KI-Anfragen gehen immer ins Netz.
const C='physio-lernraum-v59';
const CORE=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','vorbild-muskel.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('physio-lernraum')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.hostname.includes('googleapis.com')&&!u.hostname.startsWith('fonts'))return;
 if(u.origin===location.origin){ // Netz zuerst, damit Updates ankommen; offline aus dem Cache
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
 if(/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.hostname)){ // Bibliotheken: Cache zuerst
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open('pl-libs').then(c=>c.put(e.request,cp))}return n})))}});
