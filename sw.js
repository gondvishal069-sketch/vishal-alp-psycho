const C='vishal-alp-v10',P='vishal-alp-practice',CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==P).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin&&/\/practice-(mem|fd|dp|cn|ps)\.json$/.test(u.pathname)){e.respondWith(caches.open(P).then(c=>c.match(r.url).then(m=>{const net=fetch(r).then(res=>{if(res.ok)c.put(r.url,res.clone());return res}).catch(()=>m);return m||net})));return}
  const fresh=u.origin===location.origin&&(r.mode==='navigate'||/\.(html|json)$/.test(u.pathname)||u.pathname.endsWith('/'));
  if(fresh){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r.url.split('?')[0],cp))}return res}).catch(()=>caches.match(r.url.split('?')[0]).then(m=>m||caches.match('./index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});return res})))});
