/* Keeps the whole app on the tablet so it opens without Wi-Fi.
   It always opens the saved copy first, then quietly looks for a newer one for next time. */
const C='talk-hands-v1',FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C&&n.startsWith('talk-hands')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* only accept a new page that really is this app, never a hospital Wi-Fi sign-in page */
async function refresh(){try{const r=await fetch('./index.html',{cache:'no-cache'});if(!r.ok||r.redirected)return;const t=await r.clone().text();if(!t.includes('talk-hands')||!t.trimEnd().endsWith('</html>'))return;const c=await caches.open(C);await c.put('./index.html',r.clone());await c.put('./',r)}catch(e){}}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
if(e.request.mode=='navigate'){e.respondWith(caches.match('./index.html').then(r=>r||fetch(e.request)));e.waitUntil(refresh());return}
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
