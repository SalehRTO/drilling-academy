// Change CACHE for every release. Install all shell assets before activating.
const CACHE='drilling-academy-1.2.0';const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))})())});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('drilling-academy-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',event=>{let r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;if(r.mode==='navigate'){event.respondWith((async()=>{let c=await caches.open(CACHE);return await c.match('./index.html')||fetch(r)})());return}event.respondWith((async()=>{let c=await caches.open(CACHE);return await c.match(r)||fetch(r)})())});
