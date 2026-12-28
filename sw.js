// Henter nyeste udgave, når der er net, og bruger den gemte kopi, når der ikke er.
importScripts('saet/liste.js');
const LAGER='ridderskak';
const FILER=['./','index.html','stil.css','app.js','grafik.js','motor.js','worker.js','opgaver.js','manifest.webmanifest','ikoner/ikon.svg','ikoner/ikon-180.png','ikoner/ikon-512.png','saet/liste.js',...SAET_FILER.map(f=>'saet/'+f+'.js')];
self.addEventListener('install',e=>e.waitUntil(caches.open(LAGER).then(c=>c.addAll(FILER.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(LAGER),gemt=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;});
    if(!gemt)return net;
    return Promise.race([net.then(r=>r.ok?r:gemt).catch(()=>gemt),new Promise(r=>setTimeout(()=>r(gemt),2500))]);
  })());
});
