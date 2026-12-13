/* Run after changing any file of the app:  node tools/stamp.mjs
   It sets the version in sw.js from the files' contents, so tablets pick up the change,
   and stops if the page uses a file that sw.js would not save for offline use.
   node tools/stamp.mjs --check  only checks, and fails if the version is out of date. */
import fs from 'fs';import path from 'path';import crypto from 'crypto';
const R=path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1')),'..'),rd=f=>fs.readFileSync(path.join(R,f));
let sw=rd('sw.js').toString();const files=JSON.parse(sw.match(/FILES=(\[[^\]]*\])/)[1].replace(/'/g,'"')).map(f=>f.replace(/^\.\//,''));
const need=new Set(['index.html']),local=(f,from)=>{if(!/^(https?:|data:|#|mailto:)/.test(f))need.add(path.posix.normalize(path.posix.join(path.posix.dirname(from),f.split(/[?#]/)[0])))};
const html=rd('index.html').toString();for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g))local(m[1],'index.html');
for(const f of [...need].filter(f=>f.endsWith('.css')))for(const m of rd(f).toString().matchAll(/url\(["']?([^"')]+)/g))local(m[1],f);
for(const i of JSON.parse(rd('manifest.webmanifest')).icons)local(i.src,'manifest.webmanifest');
const missing=[...need].filter(f=>!files.includes(f));if(missing.length)throw new Error('add to FILES in sw.js: '+missing.join(', '));
for(const f of files)if(!fs.existsSync(path.join(R,f)))throw new Error('FILES in sw.js names a file that does not exist: '+f);
const h=crypto.createHash('sha256');for(const f of files)h.update(f+'\0').update(rd(f));const v=h.digest('hex').slice(0,12);
const now=sw.match(/const V='([^']*)'/)[1];
if(process.argv.includes('--check')){if(now!==v){console.error(`sw.js is out of date: run node tools/stamp.mjs`);process.exit(1)}console.log('sw.js is up to date: '+v)}
else{fs.writeFileSync(path.join(R,'sw.js'),sw.replace(`const V='${now}'`,`const V='${v}'`));console.log(now===v?'no change: '+v:'version '+v)}
