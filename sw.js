const CACHE='campus-upc-pwa-v3';
const APP='./campus_upc_cuatrimestres_manual.html';
const ASSETS=[APP,'./index.html','./manifest.webmanifest','./campus-icon-180.png','./campus-icon-192.png','./campus-icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(a=>new Request(a,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('campus-upc-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;if(r.mode==='navigate'){event.respondWith(fetch(r).then(async response=>{if(response.ok&&u.pathname.endsWith('/campus_upc_cuatrimestres_manual.html')){const c=await caches.open(CACHE);await c.put(APP,response.clone())}return response}).catch(()=>caches.match(APP)));return;}if(ASSETS.some(a=>new URL(a,self.registration.scope).href===u.href)){event.respondWith(caches.match(r).then(c=>c||fetch(r)));}});
