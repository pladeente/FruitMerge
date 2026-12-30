const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch({args:['--proxy-server=127.0.0.1:9']});const p=await b.newPage();await p.goto('http://localhost:8123/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(2000);
const L=await p.evaluate(()=>Object.keys(CH).filter(k=>!CH[k].dev).map(k=>{const d=CH[k];let rq=d.req;if(typeof rq==='function')rq='fn';else if(rq)rq=[].concat(rq);return {id:k,n:d.n,r:d.r,o:d.o?1:0,fu:d.fu||null,rq,act:d.act?1:0,st:d.st||0,c:d.c,pet:PLK[k]?1:0,lvp:d.lvp||null};}));
fs.writeFileSync('items.json',JSON.stringify(L));
const S=[{name:'None',start:[],noPet:true}];const base=new Set();
for(const it of L){if(it.lvp||it.rq==='fn')continue;let st=[it.id];if(it.rq){const r0=it.rq.find(x=>x[0]!=='!');if(r0){st=[r0,it.id];base.add(r0);}}S.push({name:it.id,start:st,noPet:true});}
fs.writeFileSync('sAll.json',JSON.stringify(S));console.log(S.length,'setups;',L.length,'items; req bases',[...base].join(','));await b.close();})();
