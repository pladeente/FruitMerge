// run.js: the release check, one command: node tools/check/run.js [old=origin/main]
// names.js (2 s), play.js (about 2.5 min), cost.js (about 1.5 min), one after the other so play does not disturb cost. Prints a line each, or what broke. Run it in the background and before the merge: cost.js compares with origin/main.
const{spawnSync}=require('child_process'),path=require('path');let bad=0;
for(const[f,o]of[['names.js',['--expose-internals']],['play.js',[]],['cost.js',[]]]){const r=spawnSync(process.execPath,[...o,path.join(__dirname,f),...process.argv.slice(2)],{encoding:'utf8',maxBuffer:1e8}),t=r.stdout.trim().split('\n');if(r.status)bad=1;
 if(f==='names.js')console.log(r.status?t.filter((l,i)=>/FAULT/.test(l)||/FAULT/.test(t[i-1]||'')).join('\n'):'ok names');else console.log(t.join('\n').slice(0,4000));if(r.status&&r.stderr.trim())console.log(f+' stopped: '+r.stderr.trim().split('\n').filter(l=>/Error|error/.test(l)).slice(0,3).join('\n'));}
console.log(bad?'FAULT: not ready to release':'ok: ready to release');process.exitCode=bad;
