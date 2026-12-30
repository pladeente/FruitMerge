const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch({args:['--proxy-server=127.0.0.1:9']});const p=await b.newPage();await p.goto('http://localhost:8123/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(2000);
const r=await p.evaluate(()=>({tl:Object.keys(TL).map(k=>({id:k,n:TL[k].n,fu:TL[k].fu||null,c:TL[k].c,ch:TL[k].ch,tg:TL[k].tg?1:0,tog:TL[k].tog?1:0})),act:Object.keys(CH).filter(k=>CH[k].act)}));
fs.writeFileSync('tools.json',JSON.stringify(r.tl));
const TC=['juggle','spark','show','drive','crowd','encore','battery','dynamo','jstart','tremor','recyc','tsmith','fright','ipact','headline','wshop','kindl','csq','citblast','sbush','dbomb','play'];
const S=[{name:'T:None',start:[],tools:true,noPet:true}];
for(const t of r.tl){if(['sling','moon','knife','hibachi','rewind','reach','tilt','anchor','lead','petrify','medusa','shears'].includes(t.id))continue;S.push({name:'T:'+t.id,start:[t.id],tools:true,noPet:true});}
for(const k of TC.concat(r.act))S.push({name:'T:'+k,start:[k],tools:true,noPet:true});
fs.writeFileSync('sT.json',JSON.stringify(S));console.log(S.length);await b.close();})();
