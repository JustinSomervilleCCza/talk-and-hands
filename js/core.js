/* Shared helpers and the saved settings. Loaded first; the other files use what is here. */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
/* ---------- saved settings ---------- */
const S={snd:'1',sel:'touch',per:'8',hold:'0',spd:'2.5',aud:'',vg:'m',voice:'',rate:'0.9',reps:'5',side:'all',size:'.22',capz:'400',capc:'bw',ckey:'',words:'Thank you\nI love you\nPlease stay with me\nHold my hand\nPlease call my family\nTell me some news\nGood morning\nGood night',log:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem('talk-hands')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('talk-hands',JSON.stringify(S))}catch(e){}};
