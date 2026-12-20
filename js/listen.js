/* Listen: what other people say, shown as very large captions, with quick replies. */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const cap={lines:[],live:'',on:false,paused:false,typing:false,rec:null,why:'',ai:'',said:'',saidT:0,rt:0,fails:0};
const replies=[['Yes','Yes'],['No','No'],['Say it again','Please say that again'],['Slower','Please speak more slowly'],['Write it down','Please write it down for me']];
/* without Claude: capital letters, I, and a full stop or question mark */
const QW=/^(what|where|when|why|how|who|which|whose|do|does|did|are|is|am|was|were|can|could|would|will|shall|should|have|has|had|may|might|isn't|aren't|don't|doesn't|didn't|won't|can't|couldn't|wouldn't|shouldn't)\b/i;
function neat(t){t=String(t).trim().replace(/\s+/g,' ').replace(/\bi\b/g,'I').replace(/\bi'(m|ll|ve|d)\b/gi,"I'$1");if(!t)return t;t=t[0].toUpperCase()+t.slice(1);return /[.?!…]$/.test(t)?t:t+(QW.test(t)?'?':'.')}
function listenScreen(st){st.innerHTML=`<div class="listen cap-${esc(S.capc)}"><div id="cap"></div><textarea id="typeIn" rows="2" enterkeyhint="send" placeholder="Type here. Press Enter to show it." ${cap.typing?'':'hidden'}></textarea><div class="row replies">${replies.map(([l],i)=>`<button class="tile" data-a="reply:${i}"><span>${l}</span></button>`).join('')}</div></div>`;
const ti=$('#typeIn');ti.addEventListener('input',()=>{cap.live=ti.value;showCap()});ti.addEventListener('keydown',e=>{if(e.key=='Enter'&&!e.shiftKey){e.preventDefault();if(ti.value.trim())cap.lines.push({t:neat(ti.value)});ti.value='';cap.live='';showCap()}});
if(cap.typing)ti.focus();else if(!cap.paused)listen(true);showCap()}
/* the newest words as large as the space allows; the two before them smaller above */
function showCap(){const c=$('#cap');if(!c)return;const L=cap.lines,live=cap.live.trim(),cut=live?L.length:L.length-1,now=live?'':L[cut]?L[cut].t:'';
c.innerHTML=L.slice(Math.max(0,cut-2),cut).map(l=>`<p class="old">${esc(l.t)}</p>`).join('')+(live?`<p class="now"><span class="${cap.typing?'':'live'}">${esc(live)}</span></p>`:now?`<p class="now">${esc(now)}</p>`:`<p class="now hint">${cap.typing?'Type below.':'Speak to him. Your words appear here.'}</p>`);fitCap()}
function fitCap(){const c=$('#cap');if(!c||!c.clientHeight)return;const m=c.querySelector('.now'),o=[...c.querySelectorAll('.old')];
const put=f=>{m.style.fontSize=f+'px';for(const e of o)e.style.fontSize=Math.max(16,Math.min(f*.4,48))+'px'},fits=()=>c.scrollHeight<=c.clientHeight+1&&[m,...o].every(e=>e.scrollWidth<=e.clientWidth+1);
let lo=18,hi=+S.capz||400;put(hi);if(fits())return;for(let i=0;i<9;i++){const f=(lo+hi)/2;put(f);if(fits())lo=f;else hi=f}put(Math.floor(lo));
while(!fits()&&o.length)o.shift().remove();if(!fits())m.style.overflowWrap='anywhere'}
/* the tablet's own speech recognition: Google on Android, Apple on iPad; both need Wi-Fi */
function listen(on){cap.on=on;clearTimeout(cap.rt);
if(!on){if(cap.rec){cap.rec.onend=null;try{cap.rec.abort()}catch(e){}cap.rec=null}cap.live='';showCap();return bar()}
if(!SR){cap.on=false;cap.why='This browser cannot listen. Use Chrome on Android or Safari on iPad, or tap Type.';return bar()}
if(cap.rec)return;const r=new SR();cap.rec=r;r.continuous=true;r.interimResults=true;r.lang=/^en/i.test(navigator.language||'')?navigator.language:'en-US';
r.onresult=e=>{const echo=performance.now()<spoken;let live='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i],t=x[0].transcript;if(!x.isFinal)live+=t;else if(t.trim()&&!echo)heard(t,r)}cap.live=echo?'':live;cap.fails=0;if(cap.why){cap.why='';bar()}showCap()};
r.onerror=e=>{const w={'not-allowed':'Allow the microphone for this app, then tap Listen.','service-not-allowed':'Allow the microphone for this app, then tap Listen.',network:'Listening needs Wi-Fi. Tap Type to write instead.','audio-capture':'No microphone found. Tap Type to write instead.'}[e.error];if(w){cap.why=w;if(e.error!='network'){cap.on=false;cap.paused=true}}bar()};
r.onend=()=>{cap.rec=null;cap.live='';showCap();if(cap.on&&mode=='listen'&&!document.hidden){cap.fails++;cap.rt=setTimeout(()=>{if(cap.on&&mode=='listen')listen(true)},Math.min(5000,200*cap.fails))}else bar()};
try{r.start()}catch(e){cap.rec=null}bar()}
/* Some tablets (Chrome on Android especially) send a sentence again and again as it grows, each time as finished:
   "how are you", then "how are you today". Words that repeat the caption before them only update it, so each sentence shows once. */
const capKey=x=>x.toLowerCase().replace(/[^\p{L}\p{N}']/gu,''),capBegins=(a,b)=>b.length<=a.length&&b.every((w,i)=>a[i]===w);
function heard(raw,src){const T=raw.trim().split(/\s+/).filter(capKey),k=T.map(capKey),last=cap.lines[cap.lines.length-1],now=performance.now();if(!T.length)return;
if(last&&last.src===src&&last.full){if(capBegins(last.full,k))return;if(capBegins(k,last.full)){if(now-last.at<8000){last.full=k;last.at=now;last.raw=T.slice(last.pre).join(' ');last.t=neat(last.raw);showCap();return tidy(last)}
return addCap({raw:T.slice(last.full.length).join(' '),src,full:k,pre:last.full.length,at:now})}}
addCap({raw:T.join(' '),src,full:k,pre:0,at:now})}
function addCap(l){l.t=neat(l.raw);cap.lines.push(l);if(cap.lines.length>80)cap.lines.shift();tidy(l)}
/* optional: Claude Haiku (fast and low-cost) adds punctuation and fixes grammar and misheard words, using the last few captions as context */
const TIDY='You tidy live speech-to-text captions for a hospital patient who is hard of hearing and reads them on a tablet. Family, nurses and doctors are speaking to him. Rewrite only the new caption: add punctuation and capital letters, fix the grammar, and fix words the speech recogniser clearly misheard, using the earlier captions as context. Keep the speaker\'s meaning, words and tone. Do not add, answer, explain, summarise or soften anything. Keep medical words and names unless they were clearly misheard. If the caption is already right, return it unchanged. Reply with the corrected caption only.';
async function claudeTidy(raw,before){const k=(S.ckey||'').trim();if(!k)throw new Error('no key');
const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':k,'anthropic-version':'2026-10-21','anthropic-dangerous-direct-browser-access':'true'},
body:JSON.stringify({model:'claude-haiku-5-5',max_tokens:2000,output_config:{effort:'low'},system:TIDY,messages:[{role:'user',content:`Earlier captions:\n${before||'(none)'}\n\nNew caption:\n${raw}`}]})});
const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(r.status==401||r.status==403?'The Claude key was not accepted.':r.status==429?'Claude is busy or the spending limit was reached.':'Claude could not be reached.');
if(j.stop_reason!='end_turn')return '';const t=(j.content||[]).filter(b=>b.type=='text').map(b=>b.text).join('').trim();return t&&t.length<=raw.length*2+40?t:''}
async function tidy(l){if(!(S.ckey||'').trim()||navigator.onLine===false)return;const i=cap.lines.indexOf(l),before=cap.lines.slice(Math.max(0,i-6),i).map(x=>x.t).join('\n');
const raw=l.raw;try{const t=await claudeTidy(raw,before);if(t&&l.raw==raw){l.t=t;showCap()}if(cap.ai){cap.ai='';bar()}}catch(e){if(cap.ai!=e.message){cap.ai=e.message;bar()}}}
function reply(i){const s=replies[+i][1];if(cap.rec){cap.rec.onend=null;try{cap.rec.abort()}catch(e){}cap.rec=null}speak(s);cap.said=s;clearTimeout(cap.saidT);cap.saidT=setTimeout(()=>{cap.said='';if(mode=='listen')bar()},6000);bar();
if(cap.on&&!cap.typing){clearTimeout(cap.rt);cap.rt=setTimeout(()=>{if(cap.on&&mode=='listen')listen(true)},Math.max(300,spoken-performance.now()))}}
function typeMode(){cap.said='';cap.typing=!cap.typing;if(cap.typing){listen(false);cap.on=false}else{cap.live='';if(!cap.paused)listen(true)}render()}
function micMode(){cap.said='';cap.paused=cap.on;cap.why='';if(cap.on)listen(false);else{cap.typing=false;render();listen(true)}}
function listenBar(){const m=$('#micB');m.querySelector('span').textContent=cap.on?'Pause':'Listen';m.querySelector('use').setAttribute('href',cap.on?'#mic-off':'#mic');$('#typB span').textContent=cap.typing?'Done':'Type';$('#typB').setAttribute('aria-pressed',cap.typing);
return cap.why?['',cap.why]:cap.said?['He said',cap.said]:[cap.ai?'Tidying is off: '+cap.ai:'',cap.typing?'Type to him':cap.on?'Listening. Speak clearly to him.':'Not listening. Tap Listen to start.']}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode=='listen'&&!cap.paused&&!cap.typing&&!cap.rec)listen(true)});
let capT;addEventListener('resize',()=>{clearTimeout(capT);capT=setTimeout(fitCap,150)});
