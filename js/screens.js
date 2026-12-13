/* The top bar, the tiles and what each button does. */
/* ---------- screens ---------- */
const when=()=>new Date().toLocaleString('en',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'});
const lines=()=>S.words.split('\n').map(s=>s.trim()).filter(Boolean),mineAt=t=>lines().findIndex(s=>bare(s)==bare(t));
function bar(){const b=B[board];let sub='',main='';
if(mode=='listen')[sub,main]=listenBar();
else if(mode=='hands'){sub=act?act.hud||(act.free?'':`${Math.min(act.n,+S.reps)} of ${S.reps}`):'';main=act?act.tip:'Choose an exercise'}
else if(board=='spell'){sub='Spell a word';main=typed.toUpperCase()||'…'}
else{const q=b.t||when();main=last||q;sub=!sy?'No voice here: open this page in Chrome or Safari':last?q:''}
$('#msg').innerHTML=(sub?`<span id="sub">${esc(sub)}</span>`:'')+esc(main);
$('#clock').hidden=!(act&&act.clock);const kp=mode=='talk'&&board=='spell'&&!!typed.trim(),inIt=kp&&mineAt(typed)>=0;$('#keep').hidden=!kp;$('#keep span').textContent=inIt?'Added. Tap to remove':'Add to My words';$('#keep use').setAttribute('href',inIt?'#bookmark-check':'#bookmark-plus');$('#bar').className=act?act.clock?'fix clk':'fix':'';$('#homeB').hidden=mode=='talk'&&board=='home';$('#back').hidden=mode=='talk'?board=='home':!act;$('#micB').hidden=$('#typB').hidden=mode!='listen';$('#again').hidden=!!(act&&act.clock)||mode=='listen'||mode=='talk'&&(board=='spell'||!last)}
function tiles(){let k=board=='mine'?S.words.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>say(s,'message-circle')):B[board].k;const per=+S.per;
if(k.length>per){const n=per-1;if(page*n>=k.length)page=0;k=[...k.slice(page*n,page*n+n),{l:'More',i:'ellipsis',more:1}]}return k}
let shown=[],rows=null;
function render(){hum(0);cancelAnimationFrame(loop);$('#mTalk').setAttribute('aria-pressed',mode=='talk');$('#mHands').setAttribute('aria-pressed',mode=='hands');$('#mListen').setAttribute('aria-pressed',mode=='listen');if(mode!='listen'&&(cap.on||cap.rec))listen(false);const st=$('#stage');rows=null;
if(mode=='listen')listenScreen(st);
else if(mode=='hands'){if(act){st.innerHTML='<div id="play"></div>';bar();act.start()}else st.innerHTML=`<div class="grid many" id="hands">${Object.keys(A).map(k=>`<button class="tile" data-a="${modes[k]?'ways':'act'}:${k}">${thumb(k)}<span>${A[k]}</span></button>`).join('')}</div>`}
else if(board=='spell'){const sug=guess(typed),full=finishLine(typed);
const L=s=>[...s].map(c=>`<button class="tile" data-a="ch:${c}"><span>${c}</span></button>`).join(''),K=(a,i,l)=>`<button class="tile k" data-a="${a}">${ic(i)}<span>${l}</span></button>`;
st.innerHTML=`<div class="spell">${[sug.map(s=>`<button class="tile w" data-a="word:${esc(s)}"><span>${esc(s=='i'||s.startsWith("i'")?'I'+s.slice(1):s)}</span></button>`).join('')+(full?`<button class="tile w full" data-a="line:${esc(full)}"><span>${esc(full[0].toUpperCase()+full.slice(1))}</span></button>`:'')||'<button class="tile w" data-a="say"><span>Say it</span></button>',L('ABCD')+K('sp','space','Space')+K('del','delete','Delete'),L('EFGH')+K('say','volume-2','Say it')+K('clr','trash-2','Clear'),L('IJKLMN'),L('OPQRST'),L('UVWXYZ')].map(r=>`<div class="row">${r}</div>`).join('')}</div>`;rows=[...st.querySelectorAll('.row')]}
else{shown=tiles();st.innerHTML=`<div class="grid ${shown.length>4?'many':''}">${shown.map((k,i)=>`<button class="tile ${k.c||''}" data-a="t:${i}">${k.body?body(k.body):ic(k.i)}<span>${esc(k.l)}</span></button>`).join('')}</div>`}
bar();scan()}
function talk(t,al){last=t;bar();if(al)alarm(t);else{speak(t);scan()}}
function fire(a){const i=a.indexOf(':'),c=i<0?a:a.slice(0,i),v=a.slice(i+1);
if(c=='help')return alarm('I need help, please');
if(c=='home'){mode='talk';act=null;board='home';page=0;last='';return render()}
if(c=='reply')return reply(v);if(c=='mic')return micMode();if(c=='typ')return typeMode();
if(c=='mode'){if(v=='listen'){cap.paused=cap.typing=false;cap.why=''}mode=v;act=null;board='home';page=0;last='';return render()}
if(c=='back'){if(mode=='hands'){if(act&&act.back&&act.back())return;if(act&&parent[act.k]){act=chooser(parent[act.k]);return render()}act=null}else{board=board=='bad'?'hurt':'home';page=0;last=''}return render()}
if(c=='again')return speak(mode=='hands'?(act?act.tip:'Choose an exercise'):last);
if(c=='veh'){const g=G(v);g.v=(g.v+1)%have(v);save();act&&act.do&&act.do(c,v);showcase(v);return speak(garage[v]()[1])}
if(c=='col'||c=='art'||c=='pick')return act&&act.do&&act.do(c,v);
if(c=='holes'){golfSave().n=+v;save();return render()}
if(c=='course'){golfSave().co=+v;save();act=make.golf();act.k='golf';render();return speak(act.tip)}
if(c=='ways'){act=chooser(v);render();return speak(act.tip)}
if(c=='act'){act=make[v]();act.k=v;render();return speak(act.tip)}
if(c=='t'){const k=shown[+v];if(k.more){page++;return render()}
if(k.go){board=k.go;page=0;last='';return render()}
if(k.part){part=k.part;board='bad';last='';return render()}
if(k.level)return talk(`My ${part} ${/s$/.test(part)?'hurt':'hurts'} ${k.level}`,part=='chest');
return talk(k.s,k.alarm)}
if(c=='ch'){typed+=v;speak(v.toLowerCase())}
if(c=='keep'){const t=typed.trim().toLowerCase(),i=mineAt(t),l=lines();if(i>=0)l.splice(i,1);else if(t)l.unshift((t[0].toUpperCase()+t.slice(1)).replace(/\bi\b/g,'I'));S.words=l.join('\n');save();speak(i>=0?'Removed from My words':'Added to My words');bar();return scan()}
if(c=='line'){typed=v+' ';speak(v);learn(v)}
if(c=='word'){typed=typed.slice(0,typed.lastIndexOf(' ')+1)+v+' ';speak(v)}
if(c=='sp'&&typed&&!typed.endsWith(' '))typed+=' ';if(c=='del')typed=typed.slice(0,-1);if(c=='clr')typed='';
if(c=='say'&&typed.trim()){speak(typed.toLowerCase());learn(typed)}render()}
/* ---------- words and icons grow with the button; a label that still does not fit shrinks until it does ---------- */
let fitQ=0;function fitAll(){fitQ=0;for(const s of document.querySelectorAll('#stage .tile>span')){const t=s.parentNode,k=t.clientWidth+'x'+t.clientHeight;if(!t.clientWidth||s.dataset.fit==k)continue;s.style.fontSize='';s.style.overflowWrap='';s.style.whiteSpace='';
const box=()=>{const a=t.getBoundingClientRect(),c=[...t.children].map(e=>e.getBoundingClientRect());return s.scrollWidth>s.clientWidth+1||Math.min(...c.map(r=>r.top))<a.top-1||Math.max(...c.map(r=>r.bottom))>a.bottom+1};
let f=parseFloat(getComputedStyle(s).fontSize),n=0;while(box()&&f>13&&n++<14){f=Math.max(13,f*.9);s.style.fontSize=f+'px'}if(box()){s.style.whiteSpace='normal';s.style.overflowWrap='anywhere'}s.dataset.fit=k}}
const refit=()=>{if(!fitQ)fitQ=requestAnimationFrame(fitAll)};new MutationObserver(refit).observe($('#stage'),{childList:true,subtree:true});addEventListener('resize',refit);
