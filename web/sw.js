const PREFIX='melo-web-shell-'+encodeURIComponent(new URL(self.registration.scope).pathname)+'-';
const CACHE=PREFIX+'v2.0.2';
const ASSETS=['./','./index.html','./style.css?v=2.0.2','./app.js?v=2.0.2','./core.js?v=2.0.2','./ui.js?v=2.0.2','./providers.js?v=2.0.2','./config.js?v=2.0.2','./manifest.webmanifest','./melo-mark.png','./wordmark-dark.png','./wordmark-light.png','./spotify.html','./spotify.js?v=2.0.2','./developer.html','./developer.js?v=2.0.2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith(PREFIX)||['melo-web-shell-v1','melo-web-shell-v2'].includes(k))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname)||u.searchParams.has('code')||u.searchParams.has('state')||u.searchParams.has('error'))return;
 e.respondWith(fetch(e.request).catch(async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(e.request);if(hit)return hit;if(e.request.mode==='navigate')return cache.match(u.pathname.endsWith('spotify.html')?'./spotify.html':'./index.html');return Response.error()}));
});
