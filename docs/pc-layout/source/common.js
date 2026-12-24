const E=require('./load');const {W,ev,createCanvas,fs}=E;
E.ready=f=>setTimeout(()=>{ev(`PF.load();lookSync();window.PCW=1;window.SEED=s=>{Math.random=(()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})};SEED(7);
function mk(items,depth,jar,boss,H){const R=RG.new('classic',1);R.dev=1;RG.heal(R);RUN=R;R.off=0;G.mode='rogue';R.depth=depth;R.jar=jar;if(boss)for(let i=0;i<8;i++)R.bs[i]=boss;R.sc={};R.ch=items.map(id=>({id}));G.W=480;G.H=H;G.g=makeGame(480,H,false,null,RG.ro(R,()=>{},()=>{},()=>{}));const c=RG.jarCfg(R);R.cfg=c;G.ptL={};rgEv(R,'start');G.g.jar(c);G.state='play';return c;}
window.step=(n,dt=.016)=>{for(let i=0;i<n;i++){__now+=dt*1000;G.g.update(dt);}};window.dropAt=x=>{G.g.up(x);step(45);};`);f(E);},700);
module.exports=E;
