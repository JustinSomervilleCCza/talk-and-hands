/* One-tap scanning, and touches where the first spot touched counts. */
/* ---------- one tap anywhere ---------- */
let scT,pos=0,inRow=null,laps=0;
const scanning=()=>(mode=='talk'||mode=='listen')&&S.sel=='scan';
function list(){if(inRow)return [...inRow.children];return [...(rows?[...rows,...($('#keep').hidden?[]:[$('#keep')])]:document.querySelectorAll('#stage [data-a]')),...[$('#back'),$('#homeB')].filter(b=>!b.hidden),$('#help')]}
const unlit=()=>document.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'));
function light(){unlit();const l=list(),e=l[pos%l.length];e.classList.add('lit');if(S.aud)speak(e.classList.contains('row')?[...e.children].map(x=>x.textContent).join(', '):e.textContent,true)}
function scan(keep){clearInterval(scT);unlit();if(!keep){pos=0;inRow=null;laps=0}if(!scanning()||$('#dlg').open||!$('#alarm').hidden)return;
const run=()=>{light();scT=setInterval(()=>{pos++;if(pos>=list().length){pos=0;if(inRow&&++laps>1){pos=rows.indexOf(inRow);inRow=null;laps=0}}light()},+S.spd*1000)},gap=S.aud?spoken-performance.now():0;
if(gap>0)scT=setTimeout(run,gap);else run()}
function choose(e){if(!e||!e.isConnected)return scan();if(e.classList.contains('row')){inRow=e;pos=0;laps=0;return scan(true)}fire(e.dataset.a)}
/* ---------- touches: the first spot touched counts, so a drifting finger still works ---------- */
const held=new Map();let busy=-1e3;
function ok(){const t=performance.now();if(t-busy<350)return false;busy=t;return true}
$('#app').addEventListener('pointerdown',e=>{if(e.target.closest('#settings'))return;const b=e.target.closest('[data-a]');
if(scanning()&&!(b&&b.closest('header,#micB,#typB'))&&!e.target.closest('#typeIn')){if(held.size)return;clearInterval(scT);held.set(e.pointerId,{scan:document.querySelector('.lit')});return}
if(!b)return;b.classList.add('down');const h={b};if(+S.hold)h.t=setTimeout(()=>{drop(e.pointerId);if(ok())fire(b.dataset.a)},+S.hold);held.set(e.pointerId,h)});
function drop(id){const h=held.get(id);if(h){held.delete(id);clearTimeout(h.t);h.b&&h.b.classList.remove('down')}return h}
addEventListener('pointerup',e=>{const h=drop(e.pointerId);if(!h)return;if('scan' in h){h.scan&&ok()?choose(h.scan):scan(true);return}if(!+S.hold&&ok())fire(h.b.dataset.a)});
addEventListener('pointercancel',e=>{const h=drop(e.pointerId);if(h&&'scan' in h)scan(true)});
$('#app').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&e.detail===0&&!scanning())fire(b.dataset.a)});
addEventListener('keydown',e=>{if(!$('#alarm').hidden){if(e.key=='Escape')quiet();else if(e.key==' '||e.key=='Enter')e.preventDefault();return}if(scanning()&&!$('#dlg').open&&(e.key==' '||e.key=='Enter')&&!e.target.closest('#settings,textarea,input')){e.preventDefault();if(!e.repeat&&ok())choose(document.querySelector('.lit'))}});
addEventListener('contextmenu',e=>{if(!e.target.closest('dialog,textarea'))e.preventDefault()});
let stT;const stop=$('#stop');stop.addEventListener('pointerdown',()=>{stop.classList.add('down');stT=setTimeout(()=>{stop.classList.remove('down');quiet()},1000)});
for(const n of['pointerup','pointerleave','pointercancel'])stop.addEventListener(n,()=>{clearTimeout(stT);stop.classList.remove('down')});
