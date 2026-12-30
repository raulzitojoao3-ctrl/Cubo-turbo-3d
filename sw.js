// Cubo Turbo 3D: jogo sempre atualizado com internet, e funcionando sem ela
const C='cubo-turbo',LIB='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(C);await c.addAll(['./','manifest.json','icone.png']);
 await c.add(new Request(LIB,{mode:'cors'}));self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const own=u.origin===location.origin,lib=/^(cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com)$/.test(u.hostname);
 if(!own&&!lib)return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(q,{ignoreSearch:own});
  if(lib&&old)return old;                       // biblioteca e fontes nao mudam
  try{const n=await fetch(q);if(n.ok||n.type==='opaque')await c.put(q,n.clone());return n}
  catch(x){if(old)return old;throw x}})())});
