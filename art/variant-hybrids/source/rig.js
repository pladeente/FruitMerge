const E=require('./src/env');const {W,run,vm,createCanvas,fs}=E;
W.devicePixelRatio=+process.env.D||2.625;
const LIST=fs.readFileSync(E.GD+'index.html','utf8').match(/S\.js='([^']+)'/)[1].split(' ').filter(f=>!/^(tutorial|boot|dev|glue|demo)$/.test(f)).map(f=>f+'.js');
const X=(process.env.X||'var-hybrids.js').split(',').filter(Boolean);LIST.splice(LIST.indexOf('var-looks.js')+1,0,...X.map(x=>'@'+x));
for(let f of LIST){let D;if(f[0]==='@'){f=f.slice(1);D=f[0]==='/'?'':__dirname+'/';}
 try{run(f,D,f==='engine.js'?s=>s.replace('f:m.nf}; /* f: the fruit','f:m.nf};if(window.__MG)__MG(fx,fo,m,ro); /* f: the fruit').replace('zm:()=>zm,','__rad:l=>rad(l),__fr:()=>fr,__fx:()=>fx,__cur:(l,s)=>{cur=l;curSp=s||null;},__jd:v=>{jd=v;},__cool:v=>{cool=v;},zm:()=>zm,'):0);if(f==='app.js')vm.runInContext("G.state='rogue'",W);}catch(e){console.error('LOAD',f,e.message);}}
const ev=s=>vm.runInContext(s,W);
exports.ready=f=>setTimeout(()=>{ev(`PF.load();lookSync();window.SEED=s=>{Math.random=(()=>{s|=0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()};SEED(7);`);
 W.RLV=2;W.__hr=()=>Number(process.hrtime.bigint())/1e6;ev(`if(typeof HYB!=='undefined')for(const k in HYB)DVP[k]=HYB[k].p`);
 ev(`window.SCV=document.createElement('canvas');SCV.width=20;SCV.height=20;window.SCX=SCV.getContext('2d');
 window.jar=(o={})=>{SEED(o.seed||11);const w=o.W||411,h=o.H||700;const R=RG.new('classic',1);R.dev=1;RG.heal(R);RUN=R;R.off=0;G.mode='rogue';R.depth=o.depth||3;R.jar=0;R.sc={};for(const id of o.ch||[])RG.chAdd(R,{id});for(const id of o.or||[])R.or.push({id});RG.heal(R);G.W=w;G.H=h;G.wd=o.wd||0;FLOAT.length=0;G.g=makeGame(w,h,false,null,RG.ro(R,()=>{},()=>{},()=>{}));const c=RG.jarCfg(R);R.cfg=c;G.ptL={};rgEv(R,'start');c.quota=1e9;c.drops=99;G.g.jar(c);G.state='play';return c;};
 window.step=(n,dt=1/60)=>{for(let i=0;i<n;i++){__now+=dt*1000;G.g.update(dt);if(!window.NODRAW)G.g.draw(SCX,dt);}};`);
 Promise.resolve(f(E,ev)).catch(e=>{console.error(e);process.exit(1);});},700);
exports.shot=(ev,s=2)=>{const w=ev('G.W'),h=ev('G.H'),c=createCanvas(Math.round(w*s),Math.round(h*s)),x=c.getContext('2d');x.scale(s,s);x.fillStyle='#120a1f';x.fillRect(0,0,w,h);W.__X=x;ev('G.g.draw(__X,0)');return c;};
exports.E=E;
