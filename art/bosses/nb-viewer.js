/* Overripe boss viewer kit (19 Dec 2026), shared by the five new boss viewers. Not part of the game.
   A phone-sized jar (412 x 839, as fxlab draws it) with a small physics sim: verlet fruit with per-fruit gravity, rope strands, merges with
   a rule hook, score pop-ups, the HUD, a held fruit and a timeline of modes. The boss file brings its scene; the viewer page brings a config:
   NBV.run({id:'B_x', title, modes:[...], rules:{...}, hud(x,c), lv(c,t)}).
   rules hooks (all optional): drop(c,o) before a fruit is dropped (may delay it or change it), canMerge(c,a,b), merged(c,a,b,n,pts),
   tick(c,dt), score(c,a,b,n) returns points, fruit(x,c,f) draws over a fruit, pre(c) at reset. */
(function(root){
const W=412,H=839,TOP=372,BOT=H-12,L=12,R=W-12,K=W/400,P=Math.max(2,Math.round(3*K)),HY=TOP+(BOT-TOP)*.3,GR=1500;
const geo=()=>({L,R,top:TOP,bot:BOT,W,H,K,P,hy:HY,z:1,sw:(x,y)=>[x,y],l0:TOP});
const rd=l=>FRUIT[Math.max(0,Math.min(10,l))][1]*W;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
let C=null,CFG=null,M=null,SLOW=0,F2=0,seed=1;
const mkF=(l,x,y,o={})=>Object.assign({l,r:rd(l),x,y,px:x,py:y,gs:1,id:++C.nid,age:0},o);
/* ---- physics ---- */
function phys(c,dt){const fr=c.fr,n=fr.length,g=GR*dt*dt;
 for(const f of fr){f.age+=dt;if(f.pin){f.px=f.x;f.py=f.y;continue;}const vx=(f.x-f.px)*.985,vy=(f.y-f.py)*.985;f.px=f.x;f.py=f.y;f.x+=vx+(c.gx||0)*g;f.y+=vy+g*(f.gs*(c.gm==null?1:c.gm));}
 for(const s of c.ropes)for(const p of s.n){if(p.pin)continue;const vx=(p.x-p.px)*.97,vy=(p.y-p.py)*.97;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+g*.6;}
 for(let it=0;it<6;it++){
  for(let i=0;i<n;i++){const a=fr[i];for(let j=i+1;j<n;j++){const b=fr[j],dx=b.x-a.x,dy=b.y-a.y,rr=a.r+b.r;if(dx>rr||dx<-rr||dy>rr||dy<-rr)continue;const d=Math.hypot(dx,dy)||.01,o=rr-d;if(o>0){
    const ma=a.pin?1e9:a.r*a.r,mb=b.pin?1e9:b.r*b.r,s=o/(ma+mb)*.9;if(!a.pin){a.x-=dx/d*s*mb;a.y-=dy/d*s*mb;}if(!b.pin){b.x+=dx/d*s*ma;b.y+=dy/d*s*ma;}}}}
  for(const s of c.ropes){const N=s.n;for(let k=0;k+1<N.length;k++){const p=N[k],q=N[k+1],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||.01,e=(d-s.seg)/d*.5;s.st=Math.max(s.st||0,d/s.seg);if(!p.pin){p.x+=dx*e;p.y+=dy*e;}if(!q.pin){q.x-=dx*e;q.y-=dy*e;}}
   if(s.broke)continue;for(const f of fr){if(f.pin)continue;for(let k=0;k+1<N.length;k++){const p=N[k],q=N[k+1],ex=q.x-p.x,ey=q.y-p.y,L2=ex*ex+ey*ey||1;let u=((f.x-p.x)*ex+(f.y-p.y)*ey)/L2;u=u<0?0:u>1?1:u;
     const cx=p.x+ex*u,cy=p.y+ey*u,dx=f.x-cx,dy=f.y-cy,d=Math.hypot(dx,dy)||.01;if(d<f.r+1.5&&dy<0){const o=f.r+1.5-d,w=f.r*f.r/(f.r*f.r+40);f.x+=dx/d*o*(1-w)*.9;f.y+=dy/d*o*(1-w)*.9;
      if(!p.pin){p.x-=dx/d*o*w*(1-u);p.y-=dy/d*o*w*(1-u);}if(!q.pin){q.x-=dx/d*o*w*u;q.y-=dy/d*o*w*u;}f.on=s;if(s.sticky&&f.age>.15){f.px=f.x;f.py=f.y;}}}}}
  const top=c.ceil!=null?c.ceil:-1e9;for(const f of fr){if(f.pin)continue;if(f.x<L+f.r)f.x=L+f.r;if(f.x>R-f.r)f.x=R-f.r;if(f.y>BOT-f.r)f.y=BOT-f.r;if(f.gs<0&&f.y<top+f.r)f.y=top+f.r;}}}
/* ---- merges ---- */
function merges(c){const fr=c.fr,ru=CFG.rules||{};for(let i=0;i<fr.length;i++)for(let j=i+1;j<fr.length;j++){const a=fr[i],b=fr[j];if(a.l!==b.l||a.l>=10||a.dead||b.dead)continue;if(Math.hypot(a.x-b.x,a.y-b.y)>a.r+b.r+1.2)continue;
  if(a.age<.12||b.age<.12)continue;if(ru.canMerge&&!ru.canMerge(c,a,b))continue;a.dead=b.dead=1;const x=(a.x+b.x)/2,y=(a.y+b.y)/2,nf=mkF(a.l+1,x,y);nf.px=x;nf.py=y;
  let pts=Math.round(10*Math.pow(2.2,a.l+1));if(c.quiet){c.fr.push(nf);continue;}if(ru.merged)pts=ru.merged(c,a,b,nf,pts);if(pts!=null&&pts!==false){c.score+=pts;pop(c,x,y,nf.r,'+'+pts,nf.pc||'#7a2fe0');}
  c.fr.push(nf);c.mc++;if(nf.l>=5&&c.fx)c.fx.ev(CFG.big||'big',{x,y,l:nf.l});}
 c.fr=c.fr.filter(f=>!f.dead);}
function pop(c,x,y,r,s,col,big){c.pops.push({x,y,r,t:0,s,c:col,big:big||1});}
/* ---- dropping ---- */
function drop(c,o={}){const ru=CFG.rules||{},l=o.l!=null?o.l:c.nl,x=o.x!=null?o.x:c.hx;const d={l,x,f:{}};c.nl=c.rnd()<.35?Math.floor(c.rnd()*2):Math.floor(c.rnd()*5);
 if(ru.drop&&ru.drop(c,d)===false)return;const f=mkF(d.l,Math.max(L+rd(d.l),Math.min(R-rd(d.l),d.x)),TOP-rd(d.l)-4,d.f);f.py=f.y-2;c.fr.push(f);c.dn++;if(c.fx)c.fx.ev('drop',{x:f.x,y:f.y,l:f.l});return f;}
/* aim like a fair player: over a fruit of the same size if one is near the top, else the lowest gap */
function aim(c,l){let best=null,bs=-1e9;for(const f of c.fr){if(f.gs<0||f.pin)continue;const s=(f.l===l?400:0)-f.y*.2-Math.abs(f.x-c.hx)*.05;if(s>bs){bs=s;best=f;}}
 return best&&best.l===l?best.x+(c.rnd()-.5)*8:L+30+c.rnd()*(R-L-60);}
function pile(c,sizes){for(const l of sizes){const rr=rd(l);c.fr.push(mkF(l,L+rr+c.rnd()*(R-L-2*rr),TOP+40+c.rnd()*200));for(let s=0;s<30;s++){phys(c,1/60);}}for(let s=0;s<240;s++)phys(c,1/60);for(const f of c.fr){f.px=f.x;f.py=f.y;f.age=9;}}
/* ---- one run of a mode ---- */
function reset(){seed=(seed*9301+49297)%233280;C={t:0,nid:0,fx:fxNew(),fr:[],ropes:[],pops:[],score:0,mc:0,dn:0,hx:W/2,nl:1,ei:0,rnd:rng(seed+(M.seed||0)),nx:M.first!=null?M.first:1.2,w:1};
 if(CFG.rules&&CFG.rules.pre)CFG.rules.pre(C);pile(C,M.pile||CFG.pile||[6,5,4,4,3,3,2,2,2,1,1,0,0,3,2,1,0,4,1,5,3,0,2,1,6,4,2,0]);C.quiet=1;for(let k=0;k<200;k++){phys(C,1/60);merges(C);}C.quiet=0;C.pops=[];C.mc=0;for(const f of C.fr)f.age=9;C.score=Math.round((M.pg?M.pg(0):.2)*(CFG.target||2100));
 for(let k=0;k<(M.warm||0)*60;k++)tick(1/60,1);C.w=0;C.t=0;C.ei=0;C.score=Math.round((M.pg?M.pg(0):.2)*(CFG.target||2100));}
function lv(){const c=C,t=c.w?0:c.t,ph=F2?2:(M.ph?M.ph(t):1),dn=M.done?M.done(t):false,o={p:1,ph,done:dn,on:1,hx:c.hx,hy:TOP-rd(c.nl)-6,hr:rd(c.nl),hl:c.nl,t};
 if(CFG.lv)Object.assign(o,CFG.lv(c,t,o));const r={};r[CFG.id]=o;r._f=c.fr.map(f=>({x:f.x,y:f.y,r:f.r,l:f.l}));return r;}
function tick(dt,silent){const c=C,g=geo();c.t+=dt;const v=lv()[CFG.id];c.ph=v.ph;c.done=v.done;
 c.hx=M.hold?M.hold(c.t,c):W*(.5+.34*Math.sin(c.t*.63));
 if(!silent){while(M.ev&&c.ei<M.ev.length&&M.ev[c.ei][0]<=c.t){const e=M.ev[c.ei++];e[1](c,g);}}
 if(M.auto&&!c.done&&!silent&&c.t>=c.nx){c.nx=c.t+(M.auto.every||1.5)*(c.ph>1&&M.auto.p2?M.auto.p2:1);c.hx=aim(c,c.nl);drop(c);}
 if(CFG.rules&&CFG.rules.tick)CFG.rules.tick(c,dt,g);
 const n=2;for(let k=0;k<n;k++)phys(c,dt/n);merges(c);
 if(!silent&&c.score<(CFG.target||2100)*.97&&M.pgLive)c.score=Math.max(c.score,Math.round(M.pgLive(c.t)*(CFG.target||2100)));
 for(const p of c.pops)p.t+=dt;c.pops=c.pops.filter(p=>p.t<1);c.fx.tick(dt,g,lv());}
/* ---- HUD, as the game's top bar looks ---- */
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function hud(x){const c=C,pr=W-96,pg=Math.min(1,c.score/(CFG.target||2100));x.fillStyle='#fff3e6dd';rr(x,6,6,pr-6,48,12);x.fill();rr(x,9,9,40,40,10);x.fill();x.strokeStyle='#ff6b6b';x.lineWidth=2;rr(x,10,10,38,38,9);x.stroke();
 T(x,CFG.title,54,18,16,'#3b2346','left',FD);x.fillStyle='#3b2346';rr(x,54,26,pr-62,20,7);x.fill();x.fillStyle='#2a1a3a';rr(x,56,28,pr-66,16,5);x.fill();x.fillStyle='#e63946';rr(x,56,28,Math.max(10,(pr-66)*pg),12,5);x.fill();
 T(x,Math.round(c.score)+' / '+(CFG.target||2100),54+(pr-62)/2,37,15,'#fff8ec','center',FD);
 x.fillStyle='#fff3e6dd';rr(x,W-90,6,84,48,12);x.fill();const bt=CFG.badge?CFG.badge(c):null;T(x,bt?bt[0]:'Mult ×2',W-48,18,14,bt?bt[1]:'#7a2fe0','center',FB,900);T(x,'Next',W-62,42,12,'#3b2346aa','center');drawFruit(x,W-28,41,11,c.nl);
 if(CFG.hud)CFG.hud(x,c,{W,H,TOP,rr});}
let cv=null,x=null,dp=1;
function draw(){const g=geo(),c=C;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,H);drawBg(x,W,H,c.t,TOP);c.fx.arena(x,g);const j=c.fx.jsh();if(j){x.save();x.translate(j[0],j[1]);}
 drawJar(x,L,R,TOP,BOT,c.t);c.fx.back(x,g);if(CFG.rules&&CFG.rules.under)CFG.rules.under(x,c);for(const f of c.fr){drawFruit(x,f.x,f.y,f.r,f.l);if(CFG.rules&&CFG.rules.fruit)CFG.rules.fruit(x,c,f);}c.fx.front(x,g);if(j)x.restore();
 if(!c.done&&!(CFG.noHeld&&CFG.noHeld(c))){drawFruit(x,c.hx,TOP-rd(c.nl)-6,rd(c.nl),c.nl);if(CFG.rules&&CFG.rules.held)CFG.rules.held(x,c);}hud(x);c.fx.top(x,g);
 for(const p of c.pops){const u=p.t;x.globalAlpha=Math.max(0,1-u*1.6);x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(p.x,p.y,p.r*(1+u*1.2),0,7);x.stroke();x.globalAlpha=Math.max(0,1-Math.max(0,u-.55)*2.2);
  T(x,p.s,p.x,p.y-p.r-10-u*26,18*p.big,p.c,'center',FD);x.globalAlpha=1;}}
/* ---- page wiring (a browser), or a test driver (Node) ---- */
function run(cfg){CFG=cfg;M=cfg.modes[0];if(typeof frIcons!=='function')root.frIcons=()=>{};if(typeof cosIcons!=='function')root.cosIcons=()=>{};
 const el=document.getElementById('cv');if(!el){return;}cv=el;x=cv.getContext('2d');dp=Math.min(2,root.devicePixelRatio||1);cv.width=W*dp;cv.height=H*dp;
 const mb=document.getElementById('modes');for(const m of cfg.modes){const b=document.createElement('button');b.textContent=m.n;b.dataset.id=m.id;b.setAttribute('aria-pressed',m===M);mb.appendChild(b);}
 mb.onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;M=cfg.modes.find(m=>m.id===b.dataset.id);for(const q of mb.querySelectorAll('[data-id]'))q.setAttribute('aria-pressed',q===b);reset();};
 const p2=document.getElementById('p2');if(p2)p2.onclick=e=>{F2^=1;e.target.setAttribute('aria-pressed',!!F2);};
 const sl=document.getElementById('slow');if(sl)sl.onclick=e=>{SLOW^=1;e.target.setAttribute('aria-pressed',!!SLOW);};
 const rp=document.getElementById('replay');if(rp)rp.onclick=reset;
 artLoad();reset();let last=0;const now=document.getElementById('now');
 const loop=ts=>{const dt=Math.min(.05,(ts-last)/1000||0)*(SLOW?.35:1);last=ts;try{tick(dt);if(C.t>=M.dur)reset();draw();}catch(e){console.error(e);}if(now)now.textContent=M.txt?M.txt(C.t,C):'';requestAnimationFrame(loop);};requestAnimationFrame(loop);}
/* Node: drive a mode and hand back frames */
function test(cfg,mode,ctx){CFG=cfg;M=cfg.modes.find(m=>m.id===mode)||cfg.modes[0];x=ctx;dp=1;reset();return{step:dt=>tick(dt),draw,get c(){return C;},get M(){return M;},set F2(v){F2=v;}};}
root.NBV={run,test,geo,rd,drop,pop,aim,mkF:(l,x,y,o)=>mkF(l,x,y,o),W,H,TOP,BOT,L,R,P,K,rr};
})(typeof window!=='undefined'?window:globalThis);
