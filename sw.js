const SHELL='tn-shell-v16',TILES='tn-tiles-v2',MAX_TILES=2500;
const FILES=['./','./index.html','./app.js?v=17','./scooter3d.js?v=17','./config.js?v=17','./manifest.json','./icon-192.png','./icon-512.png',
  'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js','https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==SHELL&&n!==TILES).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
let puts=0;
async function trim(){const c=await caches.open(TILES);const k=await c.keys();for(let i=0;i<k.length-MAX_TILES;i++)await c.delete(k[i])}
async function tile(req){const c=await caches.open(TILES);const hit=await c.match(req);if(hit)return hit;const res=await fetch(req);if(res.ok){c.put(req,res.clone());if(++puts%100===0)trim()}return res}
async function shell(req){try{const same=new URL(req.url).origin===location.origin;const res=await fetch(same?req.url:req,same?{cache:'no-cache',credentials:'same-origin'}:undefined);if(res.ok){const c=await caches.open(SHELL);c.put(req,res.clone())}return res}catch(e){const hit=await caches.match(req);if(hit)return hit;throw e}}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(/tiles\.openfreemap\.org|fonts\.gstatic\.com/.test(u.hostname))e.respondWith(tile(r));
  else if(u.origin===location.origin||u.hostname==='unpkg.com'||u.hostname==='cdn.jsdelivr.net'||u.hostname==='fonts.googleapis.com')e.respondWith(shell(r));
});
