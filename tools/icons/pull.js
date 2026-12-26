/* node tools/icons/pull.js <drawings.json> [--write]: puts the user's own drawings from the audit page into icons24.js. The file is what db_list (collection `edits`, as_file) saved: documents {id, data:{g: 576 letters, or '' for no drawing, t}}. Without --write it only lists what would change. With it the page's own copy (page/icons.json) changes too, with the picture before kept as `b`. A drawing with no round (rv), or from an earlier round of the icon, is skipped */
const fs=require('fs'),vm=require('vm'),path=require('path'),F=path.join(__dirname,'../../icons24.js');
const t=fs.readFileSync(process.argv[2],'utf8'),D=[];const add=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(add);return;}if(o.id&&o.data&&typeof o.data.g==='string')D.push(o);else if(o.docs)add(o.docs);};
try{add(JSON.parse(t));}catch(e){for(const l of t.split('\n'))try{add(JSON.parse(l));}catch(_){}}
let s=fs.readFileSync(F,'utf8');const c={};vm.runInNewContext(s+';this.P=PXP24;this.D=PXD24',c);let n=0;
const IC=path.join(__dirname,'page/icons.json'),L=JSON.parse(fs.readFileSync(IC,'utf8')),by=Object.fromEntries(L.map(r=>[r.id,r]));
for(const {id,data:{g,rv}} of D){if(!g||!rv||by[id]&&rv<(by[id].rv||1))continue;if(!/^[a-z0-9_]+$/.test(id)||g.length!==576||[...g].some(q=>q!=='.'&&!c.P[q])){console.log('BAD',id);continue;}
 const R=g.match(/.{24}/g),gap=[];R.forEach((r,y)=>[...r].forEach((q,x)=>{if(q!=='.'&&q!=='k'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>((R[y+b]||'')[x+a]||'.')==='.'))gap.push('ABCDEFGHIJKLMNOPQRSTUVWX'[x]+(y+1));}));
 if(!c.D[id]){console.log('not in the game yet:',id);continue;}if(c.D[id].trim()===R.join('\n'))continue;
 const i=s.indexOf('\n'+id+':`')+id.length+3,j=s.indexOf('`',i);s=s.slice(0,i)+'\n'+R.join('\n')+s.slice(j);if(by[id]&&by[id].g!==g){by[id].b=by[id].g;by[id].g=g;}n++;console.log('changed',id,gap.length?'gaps in the outline: '+gap.join(' '):'');}
if(process.argv.includes('--write')&&n){fs.writeFileSync(F,s);fs.writeFileSync(IC,'[\n'+L.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n');}console.log(D.length+' drawings read, '+n+(process.argv.includes('--write')?' written':' to write'));
