// node log.js boss=a,b [dir=up] [n1=14] [n2=14] [jar=classic] : plays each boss and prints the time line of sounds
const K='../check/kit.js';const {A,srv,launch,open}=require(K);
(async()=>{const s=await srv(),url='http://localhost:'+s.address().port+'/';const b=await launch();const errs=[];const p0=await open(b,url,A.dir||'up',(w,E)=>errs.push(E));const L=A.boss?A.boss.split(','):await p0.evaluate(()=>Object.keys(BOSS));await p0.context().close();
const out={};await Promise.all([0,1,2,3].map(async()=>{while(L.length){const k=L.shift();const p=await open(b,url,A.dir||'up',(w,E)=>errs.push(E));
 const r=await p.evaluate(async([boss,n1,n2,sp])=>{const go=async(n,b=10)=>{for(;n>0;n-=b){__step(Math.min(b,n));await __rest();}};
  window.__L=[];let T=0;snd=function(n,...a){__L.push([+(T).toFixed(2),n,a.join()]);};const st0=__step;
  Math.random=mb32(sdH('log'+boss));const R=RG.new('classic',1,'log');G.over=null;rgStart(R);R.dev=1;R.coins=60;RG.chAdd(R,{id:'pet'});for(const t of['midas'])R.tl.push(RG.tool(t,R));R.depth=BOSS[boss].fin?8:5;R.jar=2;R.bs[R.depth-1]=boss;R.sc={};rgGo();__L.push([0,'== jar','']);RUN.cfg.quota=1e6;G.g.jar(Object.assign({},RUN.cfg,{drops:60}));
  const g=G.g,up0=g.update;g.update=function(dt){T+=dt;return up0.call(g,dt);};const D=g.draw;let k=0;g.draw=(c,dt)=>{D.call(g,c,dt);};
  const E0=g.fx.ev;g.fx.ev=function(n,o){if(!['drop','merge','bmerge','jar','land','timer'].includes(n))__L.push([+T.toFixed(2),'ev:'+n,'']);return E0.call(this,n,o);};
  const drops=async m=>{for(let i=0;i<m&&G.state==='play'&&!G.over;i++){const p=G.g.peek();const sn=G.g.snap(),m2=sn.find(x=>x[2]===p.cur),x=p.L+(m2&&Math.random()<.85?m2[0]:Math.random())*(p.Rw-p.L);const V=sp[i%(sp.length||1)];if(V&&i%2&&G.g.give)G.g.give(p.cur,V);G.g.up(x,p.line-30);await go(36);}};
  await go(150);await drops(n1);__L.push([+T.toFixed(2),'== cheat p2','']);if(G.state==='play')G.g.cheat(.62);await go(60);await drops(1);__L.push([+T.toFixed(2),'== ph '+(G.state==='play'&&G.g.peek().ph),'']);await drops(n2);__L.push([+T.toFixed(2),'== cheat end','']);if(G.state==='play')G.g.cheat(1.2);await go(330);
  return{L:__L,E:__E,st:G.state,ov:!!G.over};},[k,+(A.n1||13),+(A.n2||13),A.sp?A.sp.split(','):[]]);out[k]=r;await p.context().close();}}));
await b.close();s.close();require('fs').writeFileSync(require('os').tmpdir()+'/sounds-'+(A.tag||'x')+'.json',JSON.stringify(out));
const SK=/^(merge|drop|combo|land|ui|bump|ready|ovtk|coin|fly|charge)$/;
for(const k in out){const r=out[k];console.log('\n### '+k+' '+r.st+(r.ov?' OVER':'')+(r.E.length?' ERR '+JSON.stringify(r.E):''));if(A.full)console.log(r.L.filter(x=>!SK.test(x[1])).map(x=>x[0]+' '+x[1]+(x[2]?'('+x[2]+')':'')).join(' | '));else{const c={};let ph='1';for(const x of r.L){if(x[1].startsWith('== ph'))ph='2';if(x[1]=='== cheat end')ph='E';if(x[1].startsWith('==')||SK.test(x[1]))continue;const q=x[1];(c[q]=c[q]||{1:0,2:0,E:0})[ph]++;}console.log(Object.entries(c).map(([q,o])=>q+' '+o[1]+'/'+o[2]+'/'+o.E).join(', '));}}
if(errs.length)console.log('ERRS',JSON.stringify(errs).slice(0,2000));})();
