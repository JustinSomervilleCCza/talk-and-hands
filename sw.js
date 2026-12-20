/* Keeps the whole app on the tablet so it opens without Wi-Fi.
   V comes from the files' contents (run: node tools/stamp.mjs), so any change makes the tablet
   fetch a complete new set of files in the background. Until every file has arrived, it keeps using the old set. */
const V='ecd3c081ff70',C='talk-hands-'+V,FILES=['./index.html','./css/app.css','./fonts/atkinson-hyperlegible-400.woff2','./fonts/atkinson-hyperlegible-700.woff2','./js/core.js','./js/boards.js','./js/words.js','./js/predict.js','./js/sound.js','./js/drawings.js','./js/screens.js','./js/touch.js','./js/exercises.js','./js/race-fly.js','./js/paint.js','./js/menus.js','./js/golf.js','./js/listen.js','./js/setup.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
/* a redirected or failed answer (such as a hospital Wi-Fi sign-in page) never goes into the saved copy */
self.addEventListener('install',e=>e.waitUntil((async()=>{const got=await Promise.all(FILES.map(async f=>{const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok||r.redirected)throw new Error('could not fetch '+f);return[f,r]}));
const c=await caches.open(C);await Promise.all(got.map(([f,r])=>c.put(f,r)));await self.skipWaiting()})().catch(async x=>{await caches.delete(C);throw x})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C&&n.startsWith('talk-hands')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(e.request.mode=='navigate'?'./index.html':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
