const CACHE_NAME='turing-cypher-any-url-adaptive-bits-1-security2';
const scope=new URL(self.registration.scope);
const root=scope.href;
const assets=['./','./style.css?v=turing-any-url-adaptive-bits-1','./app.js?v=turing-any-url-adaptive-bits-1','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,scope).href);
const allowed=new Set(assets);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE_NAME);
 for(const url of assets){
  const response=await fetch(new Request(url,{cache:'reload',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'}));
  if(!response.ok||response.redirected||((response.headers.get('content-type')||'').includes('text/html')!==(url===root)))throw Error('App asset unavailable');
  await cache.put(url,response);
 }
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('turing-cypher-any-url-')&&key!==CACHE_NAME)await caches.delete(key);
 // Do not force a reload of a currently open tab.
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||request.headers.has('Authorization')||url.origin!==scope.origin)return;
 if(request.mode==='navigate'){
  if(url.pathname!==scope.pathname&&url.pathname!==new URL('index.html',scope).pathname)return;
  event.respondWith((async()=>{try{return await fetch(request,{cache:'no-store'})}catch{return (await (await caches.open(CACHE_NAME)).match(root))||Response.error()}})());return;
 }
 if(!allowed.has(url.href))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME);return (await cache.match(url.href))||fetch(request)})());
});
