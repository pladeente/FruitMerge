// node icons.js <work folder> : the boss icons as pictures
const {srv,launch}=require('../../check/kit.js');const fs=require('fs');
(async()=>{const s=await srv(),b=await launch(),c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage();await p.route(u=>u.hostname!=='localhost',r=>r.abort());await p.goto('http://localhost:'+s.address().port+'/',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof bsOn!=='undefined');
await p.evaluate(()=>{const d=document.createElement('div');d.id='zz';d.innerHTML=Object.keys(BSND).map(k=>'<b data-k="'+k+'">'+ic('b_'+k)+'</b>').join('');document.body.append(d);});await p.waitForTimeout(2500);
const o=await p.evaluate(()=>{const r={};for(const b of document.querySelectorAll('#zz b'))r[b.dataset.k]=[BOSS[b.dataset.k].n,0,(()=>{const k=ICN[b.dataset.k]||b.dataset.k,c=pxC(k);return c?'url('+c.toDataURL()+') '+k:'';})()];return r;});fs.writeFileSync(process.argv[2]+'/ic.json',JSON.stringify(o));
await b.close();s.close();})();
