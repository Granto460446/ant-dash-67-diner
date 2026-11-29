const release='1475ef844896288a63b6fe6d3f5b4cd22ef801a52d32106953bcd6551c372f3c';
const home=self.registration.scope;
const entry=new URL('index.html',home).href;
const prefix='mj67:'+new URL(home).pathname+':';
const shellPrefix=prefix+'page:';
const shellCache=shellPrefix+release;
const mediaCache=prefix+'media';
const optionalMedia=new Set(["media/theme-babb83b28f7dd0d9.mp3", "media/joker-345935149286b9a9.json", "media/sounds-ad78ebb99fdf2405.wav"].map(path=>new URL(path,home).href));

function isEntry(url){
  const path=new URL(url);
  path.search='';path.hash='';
  return path.href===home||path.href===entry;
}

async function matchesHash(response,expected){
  const bytes=await response.clone().arrayBuffer();
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  return Array.from(digest,byte=>byte.toString(16).padStart(2,'0')).join('').startsWith(expected);
}
function verifiedPage(response){
  return response.ok&&response.headers.get('Content-Type')?.includes('text/html')&&matchesHash(response,release);
}
async function saveMedia(store,request,response){
  const fingerprint=new URL(request.url).pathname.match(/-([\da-f]{16})\.\w+$/)?.[1];
  if(fingerprint&&await matchesHash(response,fingerprint))await store.put(request,response);
}

async function saveStartup(){
  const cache=await caches.open(shellCache);
  if(await cache.match(home))return;
  // Reuse the exact navigation the player just downloaded, including its query string.
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const visited=new Set(windows.map(client=>client.url).filter(isEntry));
  for(const url of visited){
    try{
      const hit=await fetch(url,{cache:'only-if-cached',mode:'same-origin'});
      if(await verifiedPage(hit)){await cache.put(home,hit);return;}
    }catch{}
  }
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),45000);
  try{
    const fresh=await fetch(entry+'?v='+release,{cache:'reload',signal:controller.signal});
    if(!await verifiedPage(fresh))throw new Error('Incomplete or outdated game');
    await cache.put(home,fresh);
  }finally{clearTimeout(timer);}
}

self.addEventListener('install',event=>{
  event.waitUntil(saveStartup().then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(shellPrefix)&&k!==shellCache).map(k=>caches.delete(k)));
    const media=await caches.open(mediaCache);
    for(const key of await media.keys())if(!optionalMedia.has(key.url))await media.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  if(request.mode==='navigate'&&isEntry(request.url)){
    event.respondWith((async()=>{
      const hit=await caches.match(home,{cacheName:shellCache}).catch(()=>null);
      return hit||fetch(request);
    })());
    return;
  }
  if(!optionalMedia.has(request.url)||request.headers.has('Range'))return;
  const load=(async()=>{
    const store=await caches.open(mediaCache).catch(()=>null);
    const cached=await store?.match(request).catch(()=>null);
    if(cached)return {response:cached};
    const response=await fetch(request);
    const write=store&&response.status===200?saveMedia(store,request,response.clone()).catch(()=>{}):null;
    return {response,write};
  })();
  event.respondWith(load.then(item=>item.response));
  event.waitUntil(load.then(item=>item.write).catch(()=>{}));
});
