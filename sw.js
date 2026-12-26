// Legt die App auf dem Gerät ab, damit sie ohne Internet läuft
const V='cabo-1.0.1-b8d46d19a2',F=["./", "manifest.webmanifest", "icon-180.png", "icon-512.png", "fonts/LICENSE.txt", "fonts/eng-700.woff2", "fonts/eng-800.woff2", "fonts/text-400.woff2", "fonts/text-600.woff2", "fonts/text-700.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cabo-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
