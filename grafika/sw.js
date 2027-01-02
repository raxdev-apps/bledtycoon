/* Bled Tycoon: datoteke z oznako verzije iz pomnilnika, stran najprej s spleta */
/* testna različica ima svoj pomnilnik, da ne pobriše glavnega */ const P=/\/grafika\//.test(location.pathname)?'bledtest-':'bledtycoon-',V=P+'7.3.769eea',MOJE=u=>u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname);
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||!MOJE(u)||u.searchParams.has('code'))return;
  const shrani=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(q=>q.put(e.request,c)))}return r};
  if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).then(shrani).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
  if(u.searchParams.has('v')||/\/(pisave|slike|lib)\//.test(u.pathname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(shrani))); });
