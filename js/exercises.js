/* The four gentle hand exercises. */
/* ---------- hand exercises ---------- */
const today=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function tally(k){const d=S.log[today()]=S.log[today()]||{};d[k]=(d[k]||0)+1;save()}
function rep(k){act.n++;tally(k);tone(523);tone(659,.12);bar()}
const ends={prac:'Good driving.',fly:'Smooth landing.',lily:'The lilies are open.',sun:'The sun is up.',boat:'The boat is home.',flower:'The flower is open.'};
function finish(k){const a=act;a.over=true;setTimeout(()=>{if(act!=a||!$('#play')||$('#done'))return;const r=a.result,t=r?r.t:ends[k],s=r?r.s:'Rest your hand.',d=document.createElement('div');d.id='done';d.innerHTML=`${r&&r.m?trophy(r.m):''}<p>${t}<small>${s}</small></p><button data-a="act:${k}">${r?r.b:'Again'}</button>${r&&have(r.v)>1?`<button data-a="veh:${r.v}">Change ${noun[r.v]}</button>`:''}<button data-a="back">Stop</button>`;$('#play').append(d);if(r)showcase(r.v);speak(t+' '+s)},900)}
const pts=new Map();
function area(draw,on){const p=$('#play'),r=p.getBoundingClientRect(),w=r.width,h=r.height;pts.clear();p.innerHTML=`<svg viewBox="0 0 ${w} ${h}"></svg>`;const s=p.firstChild;
const paint=()=>{if(draw)s.innerHTML=draw(w,h)},at=e=>({x:e.clientX-r.left,y:e.clientY-r.top,m:e.pointerType=='mouse'});
const f=n=>e=>{if(n=='down'){pts.set(e.pointerId,at(e));try{s.setPointerCapture(e.pointerId)}catch(_){}}else if(n=='move'){if(!pts.has(e.pointerId))return;pts.set(e.pointerId,at(e))}else pts.delete(e.pointerId);if(!act||act.over)return;on&&on(n,at(e));paint()};
s.addEventListener('pointerdown',f('down'));s.addEventListener('pointermove',f('move'));s.addEventListener('pointerup',f('up'));s.addEventListener('pointercancel',f('up'));
return{w,h,paint,v:s}}
const tipper=a=>t=>{if(a.tip!=t){a.tip=t;bar();speak(t)}};
const make={
lily(){let size=+S.size,run=0,miss=0,lastMiss=-1e3,open=[],cur;const a={n:0,tip:'Touch the closed lily',start(){let g;const R=()=>Math.max(34,Math.min(g.w,g.h)*size);
const next=()=>{const r=R(),m=Math.min(g.w,g.h),lo=S.side=='right'?.5:0,hi=S.side=='left'?.5:1;let best=-1e9;for(let i=0;i<40;i++){const x=Math.min(g.w-r-10,Math.max(r+10,g.w*(lo+Math.random()*(hi-lo)))),y=r+10+Math.random()*Math.max(0,g.h-2*r-20),d=Math.min(9999,...open.map(o=>Math.hypot(o.x*g.w-x,o.y*g.h-y)-o.r*m));if(d>best){best=d;cur={x:x/g.w,y:y/g.h,r:r/m,rot:Math.random()*360}}}};
g=area((w,h)=>{const m=Math.min(w,h),o=(f,v)=>lily(f.x*w,f.y*h,f.r*m,v,f.rot);return pond(w,h,'pw')+open.map(f=>o(f,1)).join('')+(a.over||!cur?'':o(cur,.12)+`<circle class="ring" cx="${cur.x*w}" cy="${cur.y*h}" r="${cur.r*m+6}" fill="none" stroke="#ffd23f" stroke-width="6"/>`)},
(n,p)=>{if(n!='down'||!cur)return;const m=Math.min(g.w,g.h),t=performance.now();if(Math.hypot(cur.x*g.w-p.x,cur.y*g.h-p.y)<=cur.r*m+12){open.push(cur);cur=null;miss=0;if(++run>=3){size=Math.max(.07,size*.92);run=0}rep('lily');if(a.n>=+S.reps)finish('lily');else setTimeout(()=>{if(act==a&&$('#play')&&!cur){next();g.paint()}},700)}
else if(t-lastMiss>800){lastMiss=t;run=0;if(++miss>=2){miss=0;size=Math.min(.36,size*1.15);const r=R();cur.r=r/m;cur.x=Math.min(1-r/g.w,Math.max(r/g.w,cur.x));cur.y=Math.min(1-r/g.h,Math.max(r/g.h,cur.y))}}});
if(!cur&&!a.over)next();g.paint();if(a.over)finish('lily')}};return a},
sun(){let p=0,top=false,t0;const a={n:0,tip:'Press and hold',start(){const g=area((w,h)=>dawn(w,h,p,'dw')),tip=tipper(a);t0=performance.now();
const tick=t=>{if(act!=a||!$('#play'))return;const dt=Math.min(.1,Math.max(0,(t-t0)/1000)),need=1.5+Math.min(3.5,a.n*.5),b=p;t0=t;
if(!a.over){if(!top){p=Math.min(1,Math.max(0,p+(pts.size?dt/need:-dt/6)));if(p==1){top=true;tone(784);tip('Now let go')}}
else if(a.tip=='Now let go'){if(!pts.size){a.tip='Good';rep('sun');if(a.n>=+S.reps)finish('sun')}}
else{p=Math.max(0,p-dt*1.2);if(p==0){top=false;tip('Press and hold')}}}
if(p!=b)g.paint();loop=requestAnimationFrame(tick)};g.paint();loop=requestAnimationFrame(tick);if(a.over)finish('sun')}};return a},
boat(){let t=0,grab=false,lap=0;const lv=[[0,0],[.14,.5],[.2,1],[.24,1.5],[.26,2]],a={n:0,tip:'Slide the boat along the dots',start(){let g;
const P=u=>{const[H,k]=lv[Math.min(lap,lv.length-1)],[l,e]=reg(),W=g.w*(e-l),m=Math.min(80,W*.14),f=lap%2?1-u:u;return{x:g.w*l+m+(W-2*m)*f,y:g.h/2+H*g.h*Math.sin(2*Math.PI*k*f)}},sz=()=>Math.max(40,Math.min(g.w,g.h)*.12);
g=area((w,h)=>{const q=P(t),z=P(Math.min(1,t+.01)),y=P(Math.max(0,t-.01)),e=P(1),s=sz();let d='';for(let i=0;i<=60;i++){const c=P(i/60);d+=(i?'L':'M')+c.x+' '+c.y}
return pond(w,h,'pb')+`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="${s*1.5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="1 20" stroke-linecap="round"/><circle cx="${e.x}" cy="${e.y}" r="${s*.9}" fill="none" stroke="#ffd23f" stroke-width="6"/>`+(a.over?'':`<circle class="${grab?'':'ring'}" cx="${q.x}" cy="${q.y}" r="${s*1.15}" fill="#ffd23f" fill-opacity="${grab?.5:.25}"/>`)+boat(q.x,q.y,s,Math.atan2(z.y-y.y,z.x-y.x)*180/Math.PI)},
(n,p)=>{const s=sz(),q=P(t);if(n=='up'){if(!pts.size)grab=false;return}if(Math.hypot(q.x-p.x,q.y-p.y)<s*1.7)grab=true;if(!grab)return;
let bt=t,bd=1e9;for(let u=t;u<=Math.min(1,t+.14);u+=.004){const c=P(u),d=Math.hypot(c.x-p.x,c.y-p.y);if(d<bd){bd=d;bt=u}}if(bd<s*1.7)t=bt;else grab=false;
if(t>.97){grab=false;rep('boat');if(a.n>=+S.reps){t=1;finish('boat')}else{t=0;lap++}}});g.paint();if(a.over)finish('boat')}};return a},
flower(){let o=0,base=null,need=60,wide=false;const one='Two fingers: spread them apart',a={n:0,tip:one,start(){const tip=tipper(a);const g=area((w,h)=>pond(w,h,'pf')+lily(w/2,h/2,Math.min(w,h)*.42,a.over?1:o,20)+(a.over?[]:[...pts.values()]).map(p=>`<circle cx="${p.x}" cy="${p.y}" r="44" fill="none" stroke="#ffd23f" stroke-width="6"/>`).join(''),
()=>{const v=[...pts.values()];let d=null;if(v.length>=2)d=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y);else if(v.length==1&&v[0].m)d=2*Math.hypot(v[0].x-g.w/2,v[0].y-g.h/2);
if(d==null){base=null;return}if(base==null)base=wide?Math.max(0,d-need):d;base=Math.min(base,d);o=Math.max(0,Math.min(1,(d-base)/need));
if(!wide&&o>=1){wide=true;tone(784);tip('Now bring them together')}else if(wide&&o<=.35){wide=false;need=Math.min(Math.min(g.w,g.h)*.45,need*1.12);rep('flower');if(a.n>=+S.reps)finish('flower');else tip(one)}});g.paint();if(a.over)finish('flower')}};return a}};
