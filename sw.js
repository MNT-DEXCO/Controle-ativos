const CACHE_NAME='dexco-ativos-fa1-fa2-v14';
const assets=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-192.png','./icon-maskable-512.png',...['firebase-app-compat','firebase-auth-compat','firebase-firestore-compat','html5-qrcode.min','jspdf.umd.min','qrious.min','xlsx.full.min'].map(n=>'./lib/'+n+'.js')];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(assets))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(k=>(k.startsWith('dexco-ativos-fa1-fa2-')||k==='dexco-ativos-v6')&&k!==CACHE_NAME).map(k=>caches.delete(k))))));
self.addEventListener('message',e=>{if(e.data?.action==='skipWaiting'||e.data==='skipWaiting')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!assets.some(a=>new URL(a,self.registration.scope).pathname===new URL(r.url).pathname)||!r.url.startsWith(self.registration.scope))return;
 const cache=caches.open(CACHE_NAME);
 const network=fetch(r).then(async res=>{if(res.ok)await(await cache).put(new URL(r.url).pathname,res.clone());return res}).catch(()=>null);
 e.waitUntil(network.then(()=>{}));
 e.respondWith(cache.then(async c=>await c.match(r,{ignoreSearch:true})||await network||(r.mode==='navigate'&&await c.match('./index.html'))||Response.error()))
});
