/* loads the real game (unmodified main) in Node; reaper scene can be swapped in with extra files */
process.env.GDIR='../../fruitmerge/';
const E=require('./src/env');const {W,run,vm,createCanvas,fs}=E;
const LIST=['icons','rogue','core','turn','draw','backs','jars','fx','engine','app','social','menus','pets','maps','mapkit','mapset','lodestone','kraken','rogue-ui','boss-slime','boss-bleak','boss-masks','boss-negative','boss-moo','boss-maestro','boss-weaver','boss-rival','boss-portrait','boss-whale','boss-anansi','boss-helix','boss-snd','pxui'];
for(const f of LIST){try{run(f+'.js',undefined,f==='engine'&&process.env.EXTRA?s=>s.replace('B.whale?BSKYB.whale:BSKY','B.whale?BSKYB.whale:B.reaper>1?BSKYB.reaper:BSKY').replace('||B.collect||B.helix?z:0','||B.collect||B.helix||B.reaper?z:0').replace('zm:()=>zm,peek(){','__p2:()=>phase2(),__cur:l=>{cur=l;},zm:()=>zm,peek(){').replace('B_reaper:{p:!!B.reaper,ph,done:!!done,','B_reaper:{p:!!B.reaper,ph,done:!!done,qn:!!J&&J.boss==="queen",hp:window.HP!=null?window.HP:B.reaper&&J?Math.max(0,1-js/J.quota):1,mk:window.MK?window.MK(fr,rad):null,'):0);if(f==='app')vm.runInContext("G.state='rogue'",W);}catch(e){console.error(f,e.stack.split('\n').slice(0,4).join('\n'));}}
const ev=s=>vm.runInContext(s,W);
const extra=(process.env.EXTRA||'').split(',').filter(Boolean);
exports.ready=f=>setTimeout(()=>{ev(`PF.load();lookSync();window.SEED=s=>{Math.random=(()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})};SEED(7);`);
 W.RLV=+(process.env.RLV||2);
 for(const x of extra)vm.runInContext(fs.readFileSync(x,'utf8'),W,{filename:x});
 ev(`window.SCV=document.createElement('canvas');SCV.width=20;SCV.height=20;window.SCX=SCV.getContext('2d');
 window.boss=(b,o={})=>{SEED(o.seed||11);const w=o.W||412,h=o.H||687;const R=RG.new('classic',o.stake||1);R.dev=1;RG.heal(R);RUN=R;R.off=0;G.mode='rogue';R.depth=o.depth||8;R.jar=2;R.sc={};for(let i=0;i<8;i++)R.bs[i]=b;R.ch=(o.ch||[]).map(id=>({id}));RG.heal(R);G.W=w;G.H=h;FLOAT.length=0;G.g=makeGame(w,h,false,null,RG.ro(R,()=>{},()=>{},()=>{}));const c=RG.jarCfg(R);R.cfg=c;G.ptL={};rgEv(R,'start');c.quota=1e9;c.drops=99;G.g.jar(c);G.state='play';return c;};
 window.step=(n,dt=1/60)=>{for(let i=0;i<n;i++){__now+=dt*1000;G.g.update(dt);G.g.draw(SCX,dt);}};window.dropAt=x=>{G.g.up(x);};`);
 f(E,ev);},600);
/* draw the current frame at s px per css px */
exports.shot=(ev,s=2)=>{const w=ev('G.W'),h=ev('G.H'),c=createCanvas(w*s,h*s),x=c.getContext('2d');x.scale(s,s);x.fillStyle='#120a1f';x.fillRect(0,0,w,h);W.__X=x;ev('G.g.draw(__X,0)');return c;};
exports.E=E;
