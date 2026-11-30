// Retires the offline version when a returning player next connects.
// HTML release a844ecb50a1dd4f91fd49144a442f24ac35fc92bd8aae4fcd0b0d99bee1eb833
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
