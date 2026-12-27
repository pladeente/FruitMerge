// Old against new, for a changed boss (27 Dec). The same saved boss jars, played on two copies of the game.
//  1. node bosses.js collect 48 4 states.json                       (once, on the old copy)
//  2. node oldnew.js states states.json <out.json> <jars a depth> [item,item..]   depths 2 to 7; the items are added to every jar (Orchard items to the Orchard, charms to the charms), so a build is full of one kind of fruit
//  3. git worktree add <dir> origin/main; serve it with PORT=8130 node <dir>/tools/bot/srv.js, and the new copy on 8131
//  4. PORT=8130 node bosses.js play <out.json> <jars a depth> 1 old.json <boss>, the same with 8131 and new.json (four of these at once on 4 cores)
//  5. node oldnew.js cmp old.json new.json
// A final boss: few bot runs reach depth 8, so put the builds of depths 5 to 8 on it (R.depth=8, R.bs filled up to 8) and cut the target with TGM=.5 (env), so about half the jars are lost
// A boss passes when "new" loses no fewer jars than "old" by more than chance. Look at the jars only one side lost, and at the share of the target: it moves before the losses do.
const fs=require('fs'),path=require('path'),J=f=>JSON.parse(fs.readFileSync(f)),[,,m,a,b,n,items]=process.argv;
if(m==='states'){const S=J(a),src=fs.readFileSync(path.join(__dirname,'..','..','rogue.js'),'utf8'),I=(items||'').split(',').filter(Boolean),out=[],CH=(()=>{const vm=require('vm'),c={console,Math,localStorage:{getItem:()=>null},document:{addEventListener(){},querySelector:()=>null}};c.window=c;vm.createContext(c);for(const f of['icons.js','icons24.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','..',f),'utf8'),c);vm.runInContext(src+';window.CHX0=CH;',c);return c.CHX0;})();
 for(let d=2;d<=7;d++){const q=S.filter(s=>s[0]===d);if(!q.length)continue;for(let i=0;i<+n;i++){const s=q[i%q.length],R=JSON.parse(s[1]);for(const id of I){if(!CH[id])throw Error('no item '+id);const L=CH[id].o?R.or:R.ch;if(!L.some(c=>c.id===id))L.push({id});}out.push([d,JSON.stringify(R),s[2]+'_'+i]);}}
 fs.writeFileSync(b,JSON.stringify(out));console.log(out.length,'jars');}
if(m==='cmp'){const o=new Map(J(a).map(r=>[r.b+r.d+'.'+r.i,r])),P=J(b).filter(r=>o.has(r.b+r.d+'.'+r.i)).map(r=>[o.get(r.b+r.d+'.'+r.i),r]),N=P.length,c=f=>P.filter(f).length,ds=P.map(p=>Math.min(1,p[1].sh)-Math.min(1,p[0].sh)),av=ds.reduce((x,y)=>x+y,0)/N,se=Math.sqrt(ds.reduce((x,y)=>x+(y-av)**2,0))/N;
 console.log(`${N} jars, lost old ${(100*c(p=>!p[0].w)/N).toFixed(1)}%, new ${(100*c(p=>!p[1].w)/N).toFixed(1)}% (only new lost ${c(p=>p[0].w&&!p[1].w)}, only old lost ${c(p=>!p[0].w&&p[1].w)}), share of target ${(100*av).toFixed(1)}±${(196*se).toFixed(1)} points, script errors ${c(p=>p.some(r=>/err|stuck/.test(r.why)))}`);}
