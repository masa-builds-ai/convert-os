'use strict';
const CACHE='convert-os-shell-v1.0.0';
const ROOT=new URL('./',self.location.href).href;
const INDEX=new URL('./index.html',self.location.href).href;
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);const res=await fetch(INDEX,{cache:'reload'});if(!res.ok)throw new Error('Could not cache app');await cache.put(INDEX,res.clone());await cache.put(ROOT,res);await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('convert-os-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})())});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||req.mode!=='navigate')return;const url=new URL(req.url);if(url.origin!==self.location.origin||(url.pathname!==new URL(ROOT).pathname&&url.pathname!==new URL(INDEX).pathname))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req);if(response.ok&&!response.redirected&&response.type==='basic'){await cache.put(INDEX,response.clone());await cache.put(ROOT,response.clone())}if(response.ok)return response;const cached=await cache.match(INDEX);return cached||response}catch(error){const saved=await cache.match(INDEX);if(saved)return saved;throw error}})())
});
