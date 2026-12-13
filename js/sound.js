/* What is on screen now, the voice, sounds and the call for help. */
/* ---------- state ---------- */
let mode='talk',board='home',page=0,part='',last='',typed='',act=null,loop=0;
/* ---------- speech and sound ---------- */
const sy=window.speechSynthesis;let ac,spoken=0;
/* on iPad, play through silent mode like a music app does */
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
const pickVoice=()=>{const l=sy.getVoices(),v=l.find(v=>v.voiceURI===S.voice);if(navigator.onLine===false&&(!v||!v.localService)){const en=l.filter(x=>x.localService&&/^en/i.test(x.lang));return en.find(x=>x.default)||en[0]||v}return v};
function speak(t,scanOnly){if(!scanOnly)spoken=performance.now()+900+t.length*90;if(!sy)return;try{if(sy.speaking||sy.pending)sy.cancel();const u=new SpeechSynthesisUtterance(t);u.volume=1;u.rate=+S.rate;const v=pickVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang='en';sy.speak(u)}catch(e){}}
function tone(f,at=0,d=.25,v=.12,loud){if(!loud)v*=+S.snd;if(!v)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
/* engine note: hum(0) stops it */
let eng;function hum(f){try{if(!f||!+S.snd){if(eng){eng.g.gain.setTargetAtTime(0,ac.currentTime,.08);eng.o.stop(ac.currentTime+.5);eng=null}return}if(!ac)return;if(!eng){const o=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';l.frequency.value=320;g.gain.value=0;g.gain.setTargetAtTime(.05*S.snd,ac.currentTime,.2);o.frequency.value=f;o.connect(l).connect(g).connect(ac.destination);o.start();eng={o,g}}eng.o.frequency.setTargetAtTime(f,ac.currentTime,.08)}catch(e){eng=null}}
/* the help call: a full-volume square wave, the loudest a web page can play; the tablet's own volume is still the ceiling */
function siren(f,at,d){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.01);g.gain.setValueAtTime(1,t+d-.02);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
let alT;
function alarm(t){clearInterval(alT);$('#alarmT').textContent=t;$('#alarm').hidden=false;scan();hum(0);const f=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}siren(880,0,.3);siren(660,.35,.3);siren(880,.7,.3);setTimeout(()=>{if(!$('#alarm').hidden)speak(t)},1100)};f();alT=setInterval(f,6000)}
function quiet(){clearInterval(alT);$('#alarm').hidden=true;sy&&sy.cancel();spoken=0;scan()}
