const V='up-1797887528';const CORE=['./','index.html','data.json','icon.svg','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(r,res)=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin&&!/^(fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)&&!(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')))return;
 const fresh=u.origin===location.origin&&(/\.(html|json)$/.test(u.pathname)||u.pathname.endsWith('/'));
 if(fresh)e.respondWith(fetch(r).then(res=>put(r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
 else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))))});
