// Network first, so a new version always wins; the cache is only for playing offline.
const N='hamsterkast-8',FILES=['./','index.html','css/style.css','fonts/bowlby.woff2','fonts/jersey.woff2','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png',
 ...['main','pixel','gfx','data','economy','costs','costs2','galaxy','engine','render','world','audio'].map(f=>`js/${f}.js`),...['kit','power','hamster','launchers','things','space','scenery','galaxy','props','sweden','europe','africa'].map(f=>`js/art/${f}.js`)];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hamsterkast-')&&n!==N).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(k=>k.put(e.request,c)));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
