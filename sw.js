const V='hm-1796706869808',FILES=["./","index.html","manifest.webmanifest","icon-192b.png","icon-512b.png","icon-180b.png","img/day1.jpg","img/day2.jpg","img/day3.jpg","img/day4.jpg","img/day5.jpg","img/day6.jpg","img/day7.jpg","img/day8.jpg","img/dayb1.jpg","img/dayb2.jpg","img/dayb3.jpg","img/dayb4.jpg","img/dayb5.jpg","img/dayb6.jpg","img/dayb7.jpg","img/dayb8.jpg","img/deck03.jpg","img/deck04.jpg","img/deck05.jpg","img/deck09.jpg","img/deck11.jpg","img/deck12.jpg","img/deck13.jpg","img/gbbmap.jpg","img/hero.jpg","img/icon.png","img/map1.jpg","img/map2.jpg","img/map3.jpg","img/map4.jpg","img/map5.jpg","img/map6.jpg","img/map7.jpg","img/map8.jpg","img/penangmap.jpg","img/route.jpg","img/sentosamap.jpg","img/shipmap.jpg","img/ussmap.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
 const page=r.mode==='navigate'||u.pathname.endsWith('index.html');
 const net=()=>fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x});
 e.respondWith(page?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))):caches.match(r).then(x=>x||net()))});
