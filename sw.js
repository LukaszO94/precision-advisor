const C='pa2-2026-12-10a',F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "lib/jspdf.umd.min.js", "lib/three.min.js", "lib/xlsx.full.min.js", "fonts/archivo-latin-ext-wdth-normal.woff2", "fonts/archivo-latin-wdth-normal.woff2", "models/dm290.txt", "models/dm380.txt", "models/dm390.txt", "models/dm8700.txt", "models/l38.txt", "models/m2800c.txt", "models/m2800mt.txt", "models/m3900.txt", "models/m3900c45.txt", "models/m3900c60.txt", "models/m3900c75.txt", "models/m3900dome.txt", "models/m3900hr.txt", "models/m3900mt.txt", "models/m8900.txt"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// strona: najpierw sieć (świeża wersja), bez sieci z pamięci; pliki statyczne: z pamięci
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put('index.html',y));return x}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
