// Retires the offline version when a returning player next connects.
// HTML release 33330b01c5fe051d5c3b6e901dc0bd91ca8e2d83650f8d284bd9f0edeafe45eb
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const scope=new URL(self.registration.scope);
    const prefix='mj67:'+scope.pathname+':';
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(prefix)).map(key=>caches.delete(key)));
    await self.clients.claim();
    await self.registration.unregister();
    const pages=await self.clients.matchAll({type:'window'});
    await Promise.allSettled(pages.map(page=>{
      const url=new URL(page.url);
      if(url.origin===scope.origin&&(url.pathname===scope.pathname||url.pathname===scope.pathname+'index.html')){
        url.searchParams.set('edition','online');
        return page.navigate(url.href);
      }
    }));
  })());
});
