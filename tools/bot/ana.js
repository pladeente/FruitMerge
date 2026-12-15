const fs=require('fs');const R=JSON.parse(fs.readFileSync(process.argv[2]));const I=JSON.parse(fs.readFileSync('items.json'));const IT={};for(const i of I)IT[i.id]=i;
const RN=['Common','Uncommon','Rare','Fused','Legendary','Cursed','Twice'];
const m=a=>a.reduce((x,r)=>x+r.depth,0)/a.length;const rows=[];
for(const k in R){if(k==='_err')continue;const a=R[k].filter(r=>r.depth!=null);if(!a.length)continue;rows.push({k,d:m(a),w:a.filter(r=>r.win).length,n:a.length,err:R[k].filter(r=>r.err).length,it:IT[k.replace(/^T:/,'')]});}
const base=rows.find(r=>r.k==='None'||r.k==='T:None');console.log('base',base&&base.d.toFixed(2),'n',base&&base.n);
const g={};for(const r of rows){if(!r.it)continue;const key=(r.it.o?'Or ':'')+RN[r.it.r]+(r.it.pet?' pet':'');(g[key]=g[key]||[]).push(r);}
for(const k of Object.keys(g).sort()){const a=g[k];console.log(k.padEnd(20),'n',String(a.length).padStart(3),'mean',(a.reduce((x,r)=>x+r.d,0)/a.length).toFixed(2));}
if(process.argv[3]==='all'){for(const k of Object.keys(g).sort()){console.log('\n##',k);for(const r of g[k].sort((a,b)=>b.d-a.d))console.log(' ',r.k.padEnd(10),(r.it.n||'').padEnd(22),r.d.toFixed(2),'w'+r.w,'c'+r.it.c,r.err?'ERR'+r.err:'');}}
const errs=rows.filter(r=>r.err);if(errs.length)console.log('errors in',errs.map(r=>r.k+':'+r.err).join(' '));
