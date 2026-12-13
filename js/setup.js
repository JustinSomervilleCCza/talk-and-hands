/* The set-up dialog, keeping the screen awake, the offline copy and backups. Loaded last; it starts the app. */
/* ---------- set up ---------- */
const D=$('#dlg'),F=['snd','sel','per','hold','spd','aud','voice','rate','reps','side','size','words'];
function voices(){const en=x=>/^en/i.test(x.lang)?0:1,v=sy?[...sy.getVoices()].sort((a,b)=>en(a)-en(b)||b.localService-a.localService||a.name.localeCompare(b.name)):[];$('#voice').innerHTML='<option value="">Standard voice</option>'+v.map(x=>`<option value="${esc(x.voiceURI)}">${esc(x.name)}${x.localService?'':' (needs internet)'}</option>`).join('');$('#voice').value=v.some(x=>x.voiceURI===S.voice)?S.voice:''}
if(sy&&sy.addEventListener)sy.addEventListener('voiceschanged',voices);voices();
const outs=()=>{$('#spdO').value=S.spd;$('#rateO').value=S.rate};
$('#settings').onclick=()=>{for(const k of F)if(k!='voice')$('#'+k).value=S[k];voices();outs();$('#forget').textContent='Forget learned sentences';$('#vst').textContent='';$('#prog').textContent=`Progress: flying challenge level ${(G('chal').lv||0)+1}, race difficulty ${(G('race').d||0)+1} of 9, ${G('golf').h||0} golf holes played.`;
$('#log').innerHTML=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);const r=S.log[today(d)]||{};return `<tr><td>${i?d.toLocaleDateString('en',{weekday:'short',day:'numeric',month:'short'}):'Today'}</td>${Object.keys(A).map(k=>`<td>${+r[k]||0}</td>`).join('')}</tr>`}).join('');offline();$('#bk').value='';$('#bkS').textContent='';D.showModal();D.scrollTop=0;scan()};
for(const k of F)$('#'+k).addEventListener('input',e=>{S[k]=e.target.value;save();outs();if(k=='voice'||k=='rate')speak('This is how I sound')});
D.addEventListener('close',()=>{page=0;$('#settings').blur();render()});
$('#forget').onclick=e=>{S.said={};save();LM.u.clear();LM.n.clear();mineKey='';taught.clear();talkLines.forEach(s=>teach(s,1));e.target.textContent='Forgotten'};
$('#vtest').onclick=()=>{const o=$('#vst'),no='No voice here. Open this page in Chrome on Android or Safari on iPad, and check the volume and silent mode.';if(!sy){o.textContent=no;return}o.textContent='Listening for the voice…';let ok=false;try{sy.cancel();const u=new SpeechSynthesisUtterance('Hello. This is how I sound.');u.rate=+S.rate;u.lang='en';const v=pickVoice();if(v){u.voice=v;u.lang=v.lang}window.lastU=u;u.onstart=()=>{ok=true;o.textContent=v&&!v.localService?'The voice works. This one needs internet.':'The voice works. If you heard nothing, turn up the volume and turn off silent mode.'};u.onerror=()=>{if(!ok)o.textContent=no};sy.speak(u)}catch(e){o.textContent=no}setTimeout(()=>{if(!ok)o.textContent=no},4000)};
$('#full').onclick=()=>{try{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p&&p.catch(()=>{})}catch(e){}};
/* keep the screen awake where the browser allows it */
const awake=()=>{try{navigator.wakeLock&&document.visibilityState=='visible'&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}};
document.addEventListener('visibilitychange',awake);awake();
setInterval(()=>{if(mode=='talk'&&board=='home'&&!last)bar()},20000);
/* keeps a full copy on the tablet when the page has its own address; the copy inside claude.ai cannot */
const alone=window.top===window&&location.protocol.startsWith('http')&&'serviceWorker' in navigator;let offT='';
const offline=async()=>{let t='This copy needs Wi-Fi to open. Install it from its own web address to use it without Wi-Fi.';if(location.protocol=='file:')t='This copy is a file on this device, so it needs no Wi-Fi.';else if(alone){t='Saving a copy to this tablet. Keep Wi-Fi on for a moment.';try{const k=await caches.match('./index.html');if(k&&navigator.serviceWorker.controller)t='Ready. This works without Wi-Fi.'+(matchMedia('(display-mode: standalone)').matches||navigator.standalone?'':' Add it to the home screen, then open it once from there while Wi-Fi is on.')}catch(e){}}if($('#off').textContent!=t)$('#off').textContent=t};
if(alone){navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',offline);navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}
setInterval(()=>{if($('#dlg').open)offline()},2000);
$('#bkMake').onclick=async()=>{const b=$('#bk');let x='';try{x=localStorage.getItem('talk-hands-art')||''}catch(e){}b.value=JSON.stringify({app:'talk-hands',s:S,art:x});b.select();try{await navigator.clipboard.writeText(b.value);$('#bkS').textContent='Copied. Keep it in a note or message to yourself.'}catch(e){$('#bkS').textContent='Select all the code above and copy it.'}};
$('#bkUse').onclick=()=>{try{const o=JSON.parse($('#bk').value.trim());if(o.app!='talk-hands'||!o.s||typeof o.s.words!='string')throw 0;localStorage.setItem('talk-hands',JSON.stringify(o.s));if(o.art)localStorage.setItem('talk-hands-art',o.art);$('#bkS').textContent='Restored.';setTimeout(()=>location.reload(),600)}catch(e){$('#bkS').textContent='That is not a complete backup code. Nothing was changed.'}};
let rzT;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(mode=='hands'&&act)render()},200)});
render();
