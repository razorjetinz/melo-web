const CACHE='melo-web-shell-v2';
const ASSETS=['./','./index.html','./style.css?v=2','./app.js?v=2','./core.js','./ui.js','./providers.js','./manifest.webmanifest','./melo-mark.png','./wordmark-dark.png','./wordmark-light.png','./spotify.html','./spotify.js?v=2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('melo-web-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('code')||u.searchParams.has('state')||u.searchParams.has('error'))return;
 e.respondWith(fetch(e.request).catch(async()=>{const hit=await caches.match(e.request);if(hit)return hit;if(e.request.mode==='navigate')return caches.match(u.pathname.endsWith('spotify.html')?'./spotify.html':'./index.html');return Response.error()}));
});
