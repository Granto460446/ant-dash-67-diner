// Retires the offline version when a returning player next connects.
// HTML release 34754a3c55fed89b336b95f461258382323fee75f9bfe17d63196b5aaf75420d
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
