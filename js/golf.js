/* Mini golf: courses, holes and the rolling ball. */
/* ---------- mini golf: each hole is drawn on a 1000 by 500 board, turned on its side when the tablet is upright ---------- */
const box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],wide=box(60,60,880,380),gem=[[60,250],[300,60],[700,60],[940,250],[700,440],[300,440]],bend=[[60,50],[940,50],[940,450],[60,450],[60,290],[700,290],[700,210],[60,210]];
/* p par, o outline, t tee, c cup, b blocks, r bumpers, s sand, w water, m moving block: x y w h travel seconds */
const courses=[{n:'Garden',d:'A gentle start',g:['#2c6e49','#6abf5e','#8a5a33'],show:3,h:[
{p:2,o:box(80,140,840,220),t:[180,250],c:[780,250]},
{p:2,o:wide,t:[170,350],c:[800,150]},
{p:3,o:wide,t:[160,250],c:[830,250],b:[[470,170,60,160]]},
{p:3,o:[[60,50],[940,50],[940,235],[290,235],[290,450],[60,450]],t:[175,375],c:[830,142]},
{p:3,o:wide,t:[150,250],c:[850,250],b:[[380,60,50,150],[600,290,50,150]]},
{p:2,o:[[60,60],[940,170],[940,330],[60,440]],t:[150,160],c:[860,250],r:[[560,250,36]]},
{p:3,o:gem,t:[150,250],c:[850,250],b:[[470,180,60,140]]},
{p:3,o:[[360,50],[640,50],[640,170],[940,170],[940,330],[640,330],[640,450],[360,450],[360,330],[60,330],[60,170],[360,170]],t:[140,250],c:[500,110]},
{p:4,o:bend,t:[150,130],c:[150,370]}]},
{n:'Beach',d:'Sand and water',g:['#e3c88b','#5cb56a','#b5623f'],show:4,h:[
{p:3,o:wide,t:[160,340],c:[820,170],s:[[490,250,110,75],[860,330,60,50]]},
{p:3,o:wide,t:[150,250],c:[850,250],w:[[500,250,120,78]]},
{p:2,o:wide,t:[150,250],c:[850,250],s:[[500,130,150,55],[500,370,150,55]]},
{p:3,o:[[60,270],[710,270],[710,50],[940,50],[940,450],[60,450]],t:[140,360],c:[825,130],w:[[540,405,80,32]]},
{p:3,o:wide,t:[140,350],c:[860,150],w:[[420,150,120,60],[580,350,120,60]]},
{p:3,o:wide,t:[150,250],c:[850,250],b:[[480,215,40,70]],w:[[500,118,95,45],[500,382,95,45]]},
{p:4,o:wide,t:[150,130],c:[850,370],w:[[420,360,130,55],[640,140,110,55]],r:[[520,240,32]]},
{p:3,o:wide,t:[140,250],c:[820,250],s:[[820,250,95,95]],w:[[480,250,60,105]]},
{p:4,o:bend,t:[150,130],c:[150,370],w:[[860,250,45,50]]}]},
{n:'Night',d:'Bumpers and moving gates',g:['#16213f','#2f8f78','#c9983f'],show:4,h:[
{p:3,o:wide,t:[150,250],c:[850,250],r:[[400,170,34],[400,330,34],[590,250,40]]},
{p:3,o:wide,t:[150,250],c:[850,250],b:[[480,60,44,110],[480,330,44,110]],m:[480,205,44,90,62,4.5]},
{p:2,o:wide,t:[150,250],c:[850,250],m:[500,195,44,110,130,6]},
{p:4,o:wide,t:[140,360],c:[860,140],b:[[320,60,44,230],[620,210,44,230]]},
{p:3,o:gem,t:[140,250],c:[860,250],r:[[350,150,30],[350,350,30],[510,250,34],[670,140,28],[670,360,28]]},
{p:3,o:[[60,50],[500,50],[500,180],[940,180],[940,450],[420,450],[420,320],[60,320]],t:[150,180],c:[850,330],m:[620,270,40,90,80,5]},
{p:4,o:wide,t:[140,130],c:[860,370],b:[[300,60,44,200],[660,240,44,200]],m:[480,205,44,90,110,5]},
{p:3,o:wide,t:[150,250],c:[850,250],b:[[250,235,500,30]],s:[[500,350,85,60]],m:[500,118,44,60,50,4]},
{p:4,o:wide,t:[140,250],c:[820,250],s:[[820,250,105,105]],r:[[660,150,30],[660,350,30]],m:[500,195,44,110,105,5]}]},
{n:'Castle',d:'Walls, moats and tight corners',g:['#474b63','#7fb56d','#a3aab9'],show:4,h:[
{p:2,o:wide,t:[150,330],c:[850,170],b:[[480,60,50,135],[480,305,50,135]]},
{p:4,o:wide,t:[140,370],c:[860,130],b:[[260,60,40,200],[420,240,40,200],[580,60,40,200],[740,240,40,200]]},
{p:3,o:wide,t:[150,250],c:[850,250],w:[[450,125,70,58],[450,375,70,58]],m:[620,205,40,90,110,5]},
{p:5,o:box(60,40,880,420),t:[140,102],c:[860,398],b:[[60,165,680,26],[260,310,680,26]]},
{p:4,o:wide,t:[140,390],c:[410,250],b:[[300,160,400,30],[300,160,30,180],[300,310,250,30]]},
{p:3,o:gem,t:[150,250],c:[840,250],r:[[740,160,28],[740,340,28],[640,250,30]]},
{p:4,o:wide,t:[150,130],c:[850,370],b:[[350,60,40,130],[350,310,40,130],[640,60,40,130],[640,310,40,130]],m:[495,200,40,100,120,5]},
{p:4,o:wide,t:[140,300],c:[860,200],w:[[640,120,90,52],[640,385,90,50]],s:[[860,350,55,50]],m:[420,190,44,120,120,5]},
{p:4,o:wide,t:[140,250],c:[770,250],b:[[670,150,30,200],[670,150,170,30],[670,320,170,30]]}]}];
const balls=['#ffffff','#ffd23f','#ff8a1f','#f07ab0','#48b4e6'],ballR=15;
/* golf physics */
const golfing=(O,cupR)=>{const inE=(q,l)=>(l||[]).some(([x,y,A,B])=>((q[0]-x)/A)**2+((q[1]-y)/B)**2<1),C=O.c;
const gate=T=>O.m?[O.m[0],O.m[1]+O.m[4]*Math.sin(T*2*Math.PI/O.m[5]),O.m[2],O.m[3]]:null;
const loops=l=>l.flatMap(q=>q.map((z,j)=>[z,q[(j+1)%q.length]])),still=loops([O.o,...(O.b||[]).map(b=>box(...b))]),edges=T=>{const m=gate(T);return m?still.concat(loops([box(...m)])):still};
const near=(q,[A,B])=>{const ex=B[0]-A[0],ey=B[1]-A[1],t=Math.max(0,Math.min(1,((q[0]-A[0])*ex+(q[1]-A[1])*ey)/(ex*ex+ey*ey)));return[A[0]+t*ex,A[1]+t*ey]};
const bump=(q,z,E)=>{let hit=false;const push=(x,y,r,e)=>{const dx=q[0]-x,dy=q[1]-y,d=Math.hypot(dx,dy)||.01;if(d>=r)return;const nx=dx/d,ny=dy/d,s=z[0]*nx+z[1]*ny;q[0]=x+nx*r;q[1]=y+ny*r;if(s<0){z[0]-=(1+e)*s*nx;z[1]-=(1+e)*s*ny;hit=true}};
for(const e of E){const[x,y]=near(q,e);push(x,y,ballR+7,.72)}for(const[x,y,r]of O.r||[])push(x,y,r+ballR,.95);return hit};
/* one slice of rolling: 'in', 'wet', or whether the ball touched something */
const roll=(q,z,dt,E)=>{const n=Math.max(1,Math.ceil(Math.hypot(...z)*dt/6)),d=dt/n;let hit=false;for(let j=0;j<n;j++){q[0]+=z[0]*d;q[1]+=z[1]*d;hit=bump(q,z,E)||hit;const s=Math.hypot(...z),f=(inE(q,O.s)?s*3.2+90:s*.9+60)*d;if(s<=f||s<6){z[0]=z[1]=0}else{z[0]*=1-f/s;z[1]*=1-f/s}
if(Math.hypot(q[0]-C[0],q[1]-C[1])<cupR&&s<640)return 'in';if(inE(q,O.w))return 'wet'}return hit};
const clear=(p,T)=>{const d=Math.hypot(C[0]-p[0],C[1]-p[1]),E=edges(T);for(let s=0;s<d-cupR;s+=12){const q=[p[0]+(C[0]-p[0])*s/d,p[1]+(C[1]-p[1])*s/d];if(inE(q,O.w)||(O.r||[]).some(([x,y,r])=>Math.hypot(q[0]-x,q[1]-y)<r+ballR)||E.some(e=>{const[x,y]=near(q,e);return Math.hypot(q[0]-x,q[1]-y)<ballR}))return false}return true};
return{gate,edges,bump,roll,clear,speed:pw=>170+980*Math.pow(pw,1.15)}};
/* end golf physics */
const poly=q=>'M'+q.map(z=>z.join(' ')).join('L')+'Z';
const greenArt=(O,th,cupR=30,flagTurn='')=>{const el=l=>(l||[]).map(([x,y,A,B])=>`<ellipse cx="${x}" cy="${y}" rx="${A}" ry="${B}"/>`).join(''),o=poly(O.o),C=O.c;return `<path d="${o}" fill="#000" opacity=".25" transform="translate(6 10)" stroke="#000" stroke-width="24" stroke-linejoin="round"/><path d="${o}" fill="${th[1]}" stroke="${th[2]}" stroke-width="24" stroke-linejoin="round"/><g fill="#f0dca4" stroke="#d9bd78" stroke-width="4">${el(O.s)}</g><g fill="#2f9bd6" stroke="#c5ecfa" stroke-width="6">${el(O.w)}</g><g fill="${th[2]}" stroke="#00000040" stroke-width="4">${(O.b||[]).map(b=>`<path d="${poly(box(...b))}"/>`).join('')}</g>${(O.r||[]).map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e1342a"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#fff"/>`).join('')}<circle cx="${C[0]}" cy="${C[1]}" r="${cupR}" fill="#14301f"/><circle cx="${C[0]}" cy="${C[1]}" r="${cupR+4}" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>~<g id="flag" transform="translate(${C[0]} ${C[1]})${flagTurn}" pointer-events="none"><path d="M0 0V-92" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M3 -92L56 -74L3 -56Z" fill="#e1342a"/></g>`};
const golfSave=()=>{const g=G('golf');g.c=g.c||[0,0,0,0];g.n=g.n||3;g.co=g.co||0;g.b=g.b||{};return g};
modes.golf=[];parent.golf='golf';
function golfMenu(){return{n:0,free:true,tip:'How many holes, and which course?',start(){const g=golfSave();$('#play').innerHTML=`<div class="golfm"><div class="cnt">${[3,6,9,18].map(n=>`<button data-a="holes:${n}" aria-pressed="${n==g.n}">${n} holes</button>`).join('')}</div><div class="grid many ways">${courses.map((c,i)=>`<button class="tile" data-a="course:${i}"><svg viewBox="30 20 940 460" style="background:${c.g[0]}" aria-hidden="true">${greenArt(c.h[c.show],c.g).replace('~','').replace('id="flag"','')}</svg><span>${c.n}<small>${g.n<9&&g.c[i]%9?`Next is hole ${g.c[i]%9+1}`:c.d}</small></span></button>`).join('')}</div></div>`}}}
make.golf=()=>{const g0=golfSave(),co=g0.co,total=g0.n,first=total<9?g0.c[co]%9:0,where=j=>[(co+(total>9?Math.floor((first+j)/9):0))%courses.length,(first+j)%9];let i=0,p=null,u=[0,0],safe,hits=0,sum=0,par=0,state='aim',T=0,sunk=0,turn=0;
const a={n:0,tip:'Pull back, then let go',start(){hum(0);const[ci,hi]=where(i),K=courses[ci],O=K.h[hi],C=O.c,id=ci*9+hi;if(!p){p=[...O.t];safe=[...p];turn=Math.min(2,Math.floor(g0.c[ci]/9))}const cupR=30-turn*3,Z=golfing(O,cupR);
let grab=null,aim=null,lf=null,t0=performance.now();
const toV=(dx,dy)=>tall?[dy/k,-dx/k]:[dx/k,dy/k],g=area(null,(n,q)=>{if(state!='aim')return;const f=[...pts.values()][0];
if(n=='down'&&!grab)grab={x:q.x,y:q.y};else if(n=='up'){if(f){if(grab&&lf)grab={x:grab.x+f.x-lf.x,y:grab.y+f.y-lf.y};lf={...f};return}if(aim&&aim.pw>.05)putt();grab=aim=lf=null;show();return}if(f)lf={...f};
if(!grab||!f)return;const d=toV(grab.x-f.x,grab.y-f.y),px=Math.hypot(grab.x-f.x,grab.y-f.y);if(px<12){aim=null;show();return}
let r=Math.atan2(d[1],d[0]);const c=Math.atan2(C[1]-p[1],C[0]-p[0]),off=Math.atan2(Math.sin(r-c),Math.cos(r-c));if(turn<2&&Math.abs(off)<(turn?.07:.13)&&Z.clear(p,T))r=c;aim={r,pw:Math.min(1,(px-12)/(Math.min(w,h)*.3))};show()}),{w,h,v}=g,tall=h>w;
const xs=O.o.map(z=>z[0]),ys=O.o.map(z=>z[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),cx=(x0+x1)/2,cy=(y0+y1)/2,bw=x1-x0+70,bh=y1-y0+70,k=tall?Math.min(h/bw,w/bh):Math.min(w/bw,h/bh);
const scr=q=>tall?[w/2-(q[1]-cy)*k,h/2+(q[0]-cx)*k]:[w/2+(q[0]-cx)*k,h/2+(q[1]-cy)*k];
v.innerHTML=`<rect width="${w}" height="${h}" fill="${K.g[0]}"/><g transform="translate(${w/2} ${h/2})${tall?' rotate(90)':''} scale(${k}) translate(${-cx} ${-cy})">${greenArt(O,K.g,cupR,tall?' rotate(-90)':'').replace('~',`<path id="gt" fill="#e1342a" stroke="#fff" stroke-width="5"/><path id="dots" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><g id="club"><rect x="-13" y="-34" width="13" height="68" rx="5" fill="#3b4248"/><path d="M-7 0H-120" stroke="#c9d3d8" stroke-width="7" stroke-linecap="round"/></g><circle id="halo" class="ring" r="46" fill="none" stroke="#ffd23f" stroke-width="7"/><g id="ball"><circle cx="3" cy="5" r="${ballR+1}" opacity=".3"/><circle id="bc" r="${ballR}" stroke="#15191c" stroke-width="2.5"/></g>`)}</g>`;
const q=j=>v.querySelector('#'+j),ball=q('ball'),halo=q('halo'),club=q('club'),dots=q('dots'),gt=q('gt'),say=t=>{const z=scr(C);pop(v,clamp(z[0],150,w-150),Math.max(60,z[1]-40),t)};
const hud=()=>{a.hud=`${K.n} hole ${hi+1}, par ${O.p}, ${hits} ${hits==1?'stroke':'strokes'}${g0.b[id]&&!hits?`, best ${g0.b[id]}`:''}`;bar()};
/* the dots show the real path and where the ball would stop; playing a course again shows less of it */
const show=()=>{const on=state=='aim';halo.style.display=on&&!aim?'':'none';club.style.display=dots.style.display=on&&aim?'':'none';ball.style.display=state=='in'&&sunk>.35?'none':'';ball.setAttribute('transform',`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${state=='in'?Math.max(.3,1-sunk*2):1})`);halo.setAttribute('cx',p[0]);halo.setAttribute('cy',p[1]);const m=Z.gate(T);if(m)gt.setAttribute('d',poly(box(...m)));
if(on&&aim){const s=Z.speed(aim.pw),z=[Math.cos(aim.r)*s,Math.sin(aim.r)*s],b=[...p],E=Z.edges(T),line=[];let run=0,next=34,pv=[...b];for(let j=0;j<400&&(z[0]||z[1]);j++){const r=Z.roll(b,z,1/60,E);run+=Math.hypot(b[0]-pv[0],b[1]-pv[1]);pv=[...b];if(run>=next){line.push(`M${b[0].toFixed(0)} ${b[1].toFixed(0)}h.1`);next=run+30}if(r=='in'||r=='wet')break}dots.setAttribute('d',line.slice(0,Math.max(2,Math.ceil(line.length*[1,.6,.35][turn]))).join(''));club.setAttribute('transform',`translate(${p[0]-Math.cos(aim.r)*(ballR+8+aim.pw*70)} ${p[1]-Math.sin(aim.r)*(ballR+8+aim.pw*70)}) rotate(${aim.r*180/Math.PI})`)}};
const putt=()=>{const s=Z.speed(aim.pw);u=[Math.cos(aim.r)*s,Math.sin(aim.r)*s];safe=[...p];hits++;state='roll';tone(320,0,.07,.2);hud()};
const drop=()=>{state='in';sunk=0;u=[0,0];const d=hits-O.p,old=g0.b[id],t=hits==1?'Hole in one!':old&&hits<old?'Your best yet!':d<0?'Under par!':d==0?'Par!':'In the hole!';say(t);speak(t);sum+=hits;par+=O.p;g0.b[id]=old?Math.min(old,hits):hits;g0.h=(g0.h||0)+1;if(total<9)g0.c[co]++;else if(hi==8)g0.c[ci]=(Math.floor(g0.c[ci]/9)+1)*9;rep('golf');hud()};
a.do=()=>q('bc').setAttribute('fill',balls[g0.v]);a.do();hud();show();if(a.over)return finish('golf');
const tick=t=>{if(act!=a||a.over||!v.isConnected)return;const dt=clamp((t-t0)/1000,0,.04);t0=t;const was=state;if(O.m&&!aim)T+=dt;
if(state=='roll'){const c=Math.hypot(C[0]-p[0],C[1]-p[1]),s=Math.hypot(...u),pull=cupR*(hits>=O.p?4:2.2);if(c<pull&&s<300){u[0]+=(C[0]-p[0])/c*700*dt;u[1]+=(C[1]-p[1])/c*700*dt}
const r=Z.roll(p,u,dt,Z.edges(T));if(r=='in'){p=[...C];drop()}else if(r=='wet'){const z=scr(p);pop(v,z[0],z[1],'Splash!');tone(200,0,.3);p=[...safe];u=[0,0];state='aim'}else{if(r)tone(190,0,.05,.15);if(!u[0]&&!u[1]){if(hits>=8){p=[...C];drop()}else state='aim'}}}
else if(state=='in'){sunk+=dt;if(sunk>1.7){if(a.n>=total){confetti(v,w,h);const m=sum<=par?3:sum<=par+total?2:1;a.tip='Round finished';a.hud=`${total} holes`;bar();return award('golf',m,`${sum} strokes, par ${par}.`,'Play on')}i++;p=null;hits=0;state='aim';a.start();return}}
else if(O.m)Z.bump(p,[0,0],Z.edges(T));
if(was!='aim'||O.m)show();loop=requestAnimationFrame(tick)};loop=requestAnimationFrame(tick)}};return a};
