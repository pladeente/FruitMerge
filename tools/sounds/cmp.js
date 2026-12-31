// node tools/sounds/cmp.js old.json new.json
const o=JSON.parse(require('fs').readFileSync(process.argv[2])),n=JSON.parse(require('fs').readFileSync(process.argv[3]));
const cls=k=>/\.(in|p2|end)$/.test(k)?'big':/\.id$/.test(k)?'id':/\.am$/.test(k)?'am':k.includes('.')?'act':'own';
const av=a=>10*Math.log10(a.filter(x=>x[0]>-90).reduce((s,x)=>s+10**(x[0]/10),0)/a.length);const g={};
for(const k in n){const c=cls(k);(g[c]=g[c]||{o:[],n:[],d:[]});if(o[k]){g[c].o.push(av(o[k]));g[c].d.push(av(n[k])-av(o[k]));}g[c].n.push(av(n[k]));}
const q=(a,p)=>a.sort((x,y)=>x-y)[Math.floor(a.length*p)].toFixed(1);for(const c in g)console.log(c,'old',[.05,.5,.95].map(p=>q(g[c].o,p)).join(' '),'new',[.05,.5,.95].map(p=>q(g[c].n,p)).join(' '),'diff',[.05,.5,.95].map(p=>q(g[c].d,p)).join(' '));
console.log('new only',Object.keys(n).filter(k=>!o[k]).map(k=>k+' '+av(n[k]).toFixed(1)+' '+n[k][0].join('/')).join('\n'));
console.log('bad',Object.keys(n).filter(k=>n[k].some(x=>typeof x==='string'||x[0]<-60)).map(k=>k+JSON.stringify(n[k])).join(' '));
console.log('peaks',Object.keys(n).filter(k=>n[k].some(x=>x[1]>1.2)).map(k=>k+' '+n[k].map(x=>x[1])).join(', '));
