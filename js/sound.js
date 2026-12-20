/* What is on screen now, the voice, sounds and the call for help. */
/* ---------- state ---------- */
let mode='talk',board='home',page=0,part='',last='',typed='',act=null,loop=0;
/* ---------- speech and sound ---------- */
const sy=window.speechSynthesis;let ac,spoken=0;
/* on iPad, play through silent mode like a music app does */
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
/* Browsers do not say whether a voice is a man's or a woman's, so guess from its name: m, f or '' when unknown */
const MEN=/\b(male|man|daniel|alex|fred|aaron|arthur|gordon|oliver|tom|ralph|albert|junior|evan|nathan|lee|reed|rocko|eddy|grandpa|rishi|david|mark|george|guy|ryan|christopher|eric|roger|steffan|william|liam|connor|prabhat|mitchell|luke|thomas|james|richard|sean|brian|matthew|joey|justin|russell|geraint|kevin|jamie|neil|stephen)\b|-x-(iol|iom|tpd|gbb|gbd|rjs|aub|aud)\b/i,
WOMEN=/\b(female|woman|samantha|karen|moira|tessa|martha|nicky|catherine|veena|fiona|serena|kathy|vicki|victoria|allison|ava|susan|zoe|joelle|noelle|sandy|shelley|grandma|flo|zira|hazel|aria|jenny|sonia|libby|michelle|ana|natasha|clara|emily|neerja|molly|leah|maisie|heera|linda|kate|amy|emma|joanna|kendra|kimberly|salli|ivy|nicole|olivia|ruth|raveena|aditi|niamh|ayanda|google us english)\b|-x-(iob|iog|sfg|tpc|tpf|gba|gbc|gbg|aua|auc)\b/i;
const sex=v=>{const n=v.name+' '+v.voiceURI;return /female|woman/i.test(n)?'f':MEN.test(n)?'m':WOMEN.test(n)?'f':''};
/* the chosen voice; with none chosen, the best English voice of the chosen kind (man or woman) */
const pickVoice=()=>{const l=sy.getVoices(),off=navigator.onLine===false,ok=x=>!off||x.localService;let v=l.find(v=>v.voiceURI===S.voice&&ok(v));if(v)return v;
const en=l.filter(x=>/^en/i.test(x.lang)&&ok(x)),loc=(navigator.language||'').toLowerCase(),score=x=>(sex(x)==S.vg?8:sex(x)?0:2)+(x.lang.toLowerCase().replace('_','-')==loc?4:/^en[-_]gb/i.test(x.lang)?2:0)+(x.localService?1:0)+(x.default?.5:0);
return en.sort((a,b)=>score(b)-score(a))[0]};
/* without a voice of the chosen kind, speak the standard voice lower for a man or higher for a woman */
/* (an unnamed standard voice is usually a woman's, so it is left as it is for a woman) */
const pitch=v=>{const k=v?sex(v):'';return k==S.vg?1:S.vg=='m'?.7:k=='m'?1.25:1};
function speak(t,scanOnly){if(!scanOnly)spoken=performance.now()+900+t.length*90;if(!sy)return;try{if(sy.speaking||sy.pending)sy.cancel();const u=new SpeechSynthesisUtterance(t);u.volume=1;u.rate=+S.rate;const v=pickVoice();u.pitch=pitch(v);if(v){u.voice=v;u.lang=v.lang}else u.lang='en';sy.speak(u)}catch(e){}}
function tone(f,at=0,d=.25,v=.12,loud){if(!loud)v*=+S.snd;if(!v)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
/* engine note: hum(0) stops it */
let eng;function hum(f){try{if(!f||!+S.snd){if(eng){eng.g.gain.setTargetAtTime(0,ac.currentTime,.08);eng.o.stop(ac.currentTime+.5);eng=null}return}if(!ac)return;if(!eng){const o=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';l.frequency.value=320;g.gain.value=0;g.gain.setTargetAtTime(.05*S.snd,ac.currentTime,.2);o.frequency.value=f;o.connect(l).connect(g).connect(ac.destination);o.start();eng={o,g}}eng.o.frequency.setTargetAtTime(f,ac.currentTime,.08)}catch(e){eng=null}}
/* the help call: a full-volume square wave, the loudest a web page can play; the tablet's own volume is still the ceiling */
function siren(f,at,d){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.01);g.gain.setValueAtTime(1,t+d-.02);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
let alT;
function alarm(t){clearInterval(alT);$('#alarmT').textContent=t;$('#alarm').hidden=false;scan();hum(0);const f=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}siren(880,0,.3);siren(660,.35,.3);siren(880,.7,.3);setTimeout(()=>{if(!$('#alarm').hidden)speak(t)},1100)};f();alT=setInterval(f,6000)}
function quiet(){clearInterval(alT);$('#alarm').hidden=true;sy&&sy.cancel();spoken=0;scan()}
