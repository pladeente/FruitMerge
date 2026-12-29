/* The Ideas tab of the audit page (29 Dec, the user: put your proposals there, it makes them easier to read). page/ideas.json holds the ideas, written by hand.
   node tools/icons/ideas.js read <file> [--save]: the user's answers in words. The file is what db_list (collection `ideas`, as_file) saved. --save keeps them in saved/ideas.json */
const fs=require('fs'),path=require('path'),D={},J=JSON.parse(fs.readFileSync(path.join(__dirname,'page/ideas.json'),'utf8')),L=J.g.flatMap(g=>g.i);
if(process.argv[2]!=='read')return console.log('read <file> [--save]');
for(const l of fs.readFileSync(process.argv[3],'utf8').split('\n'))try{const o=JSON.parse(l);if(o.id&&o.data)D[o.id]=o.data;}catch(e){}
for(const[v,t]of[['yes','BUILD'],['change','CHANGE'],['no','NO'],['','NO ANSWER YET']]){const a=L.filter(x=>((D[x.id]||{}).v||'')===v);console.log(`\n${t} (${a.length})`);for(const x of a){console.log(`  ${x.n} [${x.id}]`);const n=(D[x.id]||{}).n;if(n){if(x.q)console.log('    asked: '+x.q);console.log('    they wrote: '+n);}}}
if((D.more||{}).n)console.log('\nANYTHING ELSE: '+D.more.n);for(const k in D)if(k!=='more'&&!L.some(x=>x.id===k))console.log('an answer to an idea that has gone: '+k,D[k]);
if(process.argv.includes('--save')){fs.writeFileSync(path.join(__dirname,'saved/ideas.json'),'{\n'+Object.keys(D).sort().map(k=>JSON.stringify(k)+':'+JSON.stringify(D[k])).join(',\n')+'\n}\n');console.log('\nkept in saved/ideas.json');}
