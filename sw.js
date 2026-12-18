"use strict";
// Cache namespace contains the registration scope, so other GitHub Pages projects
// and other installations on the same origin are never deleted.
const VERSION="1.1.0";
const PREFIX="shuixu-academy::"+self.registration.scope+"::";
const CACHE=PREFIX+"v"+VERSION;
const CORE=[
  "index.html","manifest.webmanifest","icons/icon-16.png","icons/icon-32.png",
  "icons/icon-48.png","icons/icon-192.png","icons/icon-512.png",
  "icons/icon-maskable-512.png","icons/apple-touch-icon.png"
];
const urls=CORE.map(path=>new URL(path,self.registration.scope).href);
const indexURL=urls[0];
const rootURL=new URL("./",self.registration.scope).href;
const known=new Set(urls);
self.addEventListener("install",event=>{
  // Atomic precache: failure preserves the old active service worker.
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    // reload bypasses stale HTTP cache at deployment.
    await cache.addAll(urls.map(url=>new Request(url,{cache:"reload",credentials:"same-origin"})));
  })());
  // No unconditional skipWaiting: avoid replacing an open reading session.
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()){
      if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("message",event=>{
  if(event.data?.type==="ACTIVATE_UPDATE"){
    event.waitUntil(self.skipWaiting());
  }
});
self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  // Serve only this app's exact entry page and bundled assets; do not
  // intercept unrelated pages, other apps, or external legal reference links.
  const canonical=new URL(url.href);canonical.search="";canonical.hash="";
  const target=canonical.href;
  const nav=req.mode==="navigate";
  if(nav&&(target===indexURL||target===rootURL)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const saved=await cache.match(indexURL);
      if(saved)return saved;
      try{const live=await fetch(req);if(live.ok)await cache.put(indexURL,live.clone());return live;}
      catch(err){return new Response("水序學堂教材未完成離線下載。請連上網路重新開啟。",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});}
    })());
  }else if(known.has(target)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const saved=await cache.match(target);
      if(saved)return saved;
      const live=await fetch(req);
      if(live.ok)await cache.put(target,live.clone());
      return live;
    })());
  }
});
