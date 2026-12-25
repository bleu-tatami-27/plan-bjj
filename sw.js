// Changer le numéro de version quand un fichier change.
const V='plan-bjj-4',F=['./','index.html','img.js','archivo.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plan-bjj-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Page : Internet d'abord (3 secondes au plus), copie locale sinon. Le reste : copie locale d'abord.
const page=async q=>{const local=await caches.match(q,{ignoreSearch:true});if(!local)return fetch(q);
try{const r=await Promise.race([fetch(q.url,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,3000))]);return r.ok?r:local}catch(x){return local}};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(e.request.mode==='navigate'?page(e.request):caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
