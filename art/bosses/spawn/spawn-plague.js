/* Spawn's plague: eggs, tadpoles and toads, how they move and look. Loads after spawn.js. The scene owns one of these.
   The rule itself (who lays, who hunts, how long a stun lasts, what each shrink is worth) belongs to the engine; the numbers in R are Dee's (stun) or suggestions, in one place.
   api: new PLG(); eggsAt(x,y0,n); drop() = one of the player's drops has landed; stunAt(x,y,r) = a merge there; tick(dt,g,fr,hooks); draw(c,P,t); leave() = he is beaten, they all go.
   fr: the fruit [{x,y,r,l,ref}]. hooks: shrink(ref,w) the fruit loses a size now, w 1 = a toad did it, 0 = the pool; ev(name,{x,y}) */
(function(root){
const T=CTD,{small,cl,lp}=T,hs=NBK.hs;
const R={egg:2,tad:3,lay:4,from:2,cap:50,stun:3,per:4,max:6}; /* drops as eggs, drops as a tadpole, drops before a toad lays, toads from a string, most toads, drops a stun lasts (Dee: 3), 1 in per awake toads hunts, at most max */
let ID=1;
class Plague{
 constructor(){this.t=0;this.toads=[];this.tads=[];this.eggs=[];this.fx=[];this.gone=null;this.R={...R};}
 rnd(){this.q=(this.q||0)+1;return hs(this.q*1.37,this.seed||5);}
 eggsAt(x,y,n=R.from,fast){this.eggs.push({x,y,vy:fast?0:30,n,age:0,v:Math.floor(this.rnd()*4),id:ID++,in:0,t:0});}
 toad(x,y,o={}){const q={x,y,vx:0,vy:0,st:'fall',t:0,fl:this.rnd()<.5,id:ID++,age:0,ph:this.rnd()*9,nx:1+this.rnd()*4,face:this.rnd()<.55?'sit':'side',...o};this.toads.push(q);return q;}
 tadAt(x,y,age=0){this.tads.push({x,y,dir:this.rnd()<.5?1:-1,age,ph:this.rnd()*9,v:14+this.rnd()*16,id:ID++,yy:y});}
 /* the height of the pile at x for a toad's feet: fruit, or the back of a toad already settled below */
 top(x,g,fr,B){let y=g.bot-12*g.P,on=null;for(const f of fr){if(f.air&&f.y<g.top+120)continue;const W=f.r+6,d=Math.abs(x-f.x);if(d<W){const q=f.y-Math.sqrt(W*W-d*d)+7;if(q<y){y=q;on=f;}}}for(const t of B){const d=Math.abs(t.x-x);if(d<33){const q=t.sy-Math.sqrt(1-d*d/1089)*29;if(q<y){y=q;on=null;}}}return[y,on];}
 /* a jump: high enough to look like a toad's, T seconds */
 hop(t,x,y,h,T,then){Object.assign(t,{st:'hop',t:0,x0:t.x,y0:t.y,x1:x,y1:y,h,T,then});t.fl=x<t.x;}
 drop(){if(this.gone!=null)return;const R=this.R,L=this.toads;
  for(const e of this.eggs)if(e.in){e.age++;}for(const e of this.eggs)if(e.age>=R.egg&&!e.dead){e.dead=1;for(let k=0;k<e.n;k++)this.tadAt(e.x+(k-(e.n-1)/2)*22,e.y-6,0);this.fx.push({k:'hatch',x:e.x,y:e.y,t:0});}
  for(const q of this.tads){q.age++;if(q.age>=R.tad&&L.length<R.cap)q.out=1;}
  for(const t of L){if(t.n>0){if(--t.n<=0){t.st='wake';t.t=0;}continue;}t.age++;if(t.age===R.lay&&!t.laid){t.laid=1;if(L.length+this.tads.length+this.eggs.length*2<R.cap)t.want='lay';}}
  /* last drop's hunters strike; new ones are picked from those sitting on fruit */
  for(const t of L)if(t.hot&&!t.n){t.want='strike';}
  const aw=L.filter(t=>!t.n&&!t.hot),k=Math.min(R.max,Math.ceil(L.filter(t=>!t.n).length/R.per)),C=aw.filter(t=>t.on).sort((a,b)=>hs(a.id,this.t*9|0)-hs(b.id,this.t*9|0)),used=new Set(L.filter(t=>t.hot&&t.on).map(t=>t.on.ref));let m=0;for(const t of C){if(m>=k)break;if(used.has(t.on.ref))continue;used.add(t.on.ref);t.soon=.5+this.rnd()*.4;m++;}}
 stunAt(x,y,r){let n=0;for(const t of this.toads)if(t.st!=='hop'&&Math.hypot(t.x-x,t.y-18-y)<r+30&&!t.n){t.n=this.R.stun;t.hot=0;t.soon=0;t.want=null;t.st='fall';t.vy=-90;t.hit=.12;n++;}return n;}
 leave(){if(this.gone==null){this.gone=0;for(const t of this.toads){t.n=0;t.hot=0;t.soon=0;t.want=null;t.go=.9+this.rnd()*2.1;}for(const q of this.tads)q.out=1;}}
 tick(dt,g,fr,H={}){this.t+=dt;const P=g.P,pool=g.bot-13*P*4/3,flo=g.bot-4*P,ev=H.ev||(()=>{});if(this.gone!=null)this.gone+=dt;
  for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<(f.T||.5));
  for(const e of this.eggs){e.t+=dt;if(!e.in){e.vy+=520*dt;e.y+=e.vy*dt;if(e.y>=pool){e.in=1;e.vy=Math.min(60,e.vy*.2);ev('plop',{x:e.x,y:pool});}}else if(e.y<flo-2*P){e.vy=Math.max(9,e.vy-120*dt);e.y=Math.min(flo-2*P,e.y+e.vy*dt);}}
  this.eggs=this.eggs.filter(e=>!e.dead);
  for(const q of this.tads){if(q.out&&this.gone==null&&(q.wt=(q.wt==null?this.rnd()*.7:q.wt)-dt)<0){q.dead=1;const x=cl(q.x+(this.rnd()-.5)*90,g.L+26,g.R-26),B=this.toads.filter(t=>t.st!=='hop'),[y]=this.top(x,g,fr,B),t=this.toad(q.x,pool+4);this.hop(t,x,y,Math.max(40,t.y-y+36),.55);ev('plop',{x:q.x,y:pool});continue;}
   q.x+=q.dir*q.v*dt*(this.gone!=null?3:1);q.y=q.yy+Math.sin(this.t*1.7+q.ph)*5;if(q.x<g.L+24||q.x>g.R-24){q.dir=q.x<g.L+24?1:-1;}else if(this.rnd()<dt*.25)q.dir*=-1;}
  this.tads=this.tads.filter(q=>!q.dead);
  /* toads, lowest first, so each one can rest on those already placed. Someone jumping out of the pile lets the rest drop */
  const B=[],L=this.toads.slice().sort((a,b)=>b.y-a.y);
  for(const t of L){t.t+=dt;if(t.hit>0)t.hit-=dt;
   if(t.st==='hop'){const u=Math.min(1,t.t/t.T);t.x=lp(t.x0,t.x1,u);t.y=lp(t.y0,t.y1,u)-Math.sin(u*Math.PI)*t.h*(1-.0*u);if(u>=1){if(t.off){t.dead=1;continue;}t.st='land';t.t=0;t.y=t.y1;t.vy=0;if(t.then){const f=t.then;t.then=null;f(t);}}else continue;}
   let[y,on]=this.top(t.x,g,fr,B);if(!on&&!t.hot&&t.st!=='strike'&&y<g.bot-14*P){const L1=t.x>g.L+40?this.top(t.x-18,g,fr,B)[0]:-1e9,R1=t.x<g.R-40?this.top(t.x+18,g,fr,B)[0]:-1e9;if(Math.max(L1,R1)>y+3.2){t.x+=(Math.abs(L1-R1)<1?(t.id%2?1:-1):L1>R1?-1:1)*130*dt;[y,on]=this.top(t.x,g,fr,B);}}
   if(!t.hot&&t.st!=='strike')for(let k=0;k<2;k++){const a=t.x>g.L+25?this.top(t.x-3,g,fr,B)[0]:-1e9,b=t.x<g.R-25?this.top(t.x+3,g,fr,B)[0]:-1e9;if(a>y+2.4&&a>=b){t.x-=60*dt;}else if(b>y+2.4)t.x+=60*dt;else break;[y,on]=this.top(t.x,g,fr,B);}
   if(t.y<y-1){t.vy=Math.min(620,t.vy+900*dt);t.y=Math.min(y,t.y+t.vy*dt);if(t.y>=y&&t.vy>200&&t.st!=='strike'){t.st='land';t.t=0;}if(t.y>=y)t.vy=0;}else{t.y=Math.max(y,t.y-240*dt);t.vy=0;}
   t.on=Math.abs(t.y-y)<5?on:null;t.sy=t.y;B.push(t);const still=t.y>=y-3;
   if((t.st==='land'||t.st==='wake')&&t.t>(t.st==='land'?.12:.4))t.st='sit';if(t.st==='fall'&&still&&!t.n)t.st='sit';
   if(this.gone!=null){if((t.go-=dt)<0&&still){const d=t.dir||(t.dir=t.x<(g.L+g.R)/2?-1:1),rim=g.top-10;
      if(!t.up){t.up=1;this.hop(t,d<0?g.L-6-this.rnd()*12:g.R+6+this.rnd()*12,rim,Math.max(30,34),.62,q=>{q.st='rim';q.t=0;});t.face='side';}}continue;}
   if(t.n>0)continue;
   if(t.soon>0&&(t.soon-=dt)<=0){t.hot=1;t.st='sit';t.t=0;ev('hot',{x:t.x,y:t.y});}
   if(t.want==='lay'&&still){t.want=null;t.st='lay';t.t=0;}
   if(t.st==='lay'){if(t.t>.45&&!t.eg){t.eg=1;this.eggsAt(t.x+(t.fl?14:-14),t.y-8,R.from,1);this.eggs[this.eggs.length-1].small=1;}if(t.t>.9){t.st='sit';t.eg=0;}}
   if(t.want==='strike'){t.want=null;if(t.on){t.st='strike';t.t=0;t.f=t.on;t.done=0;}else t.hot=0;}
   if(t.st==='strike'){const f=t.f&&fr.find(q=>q.ref===t.f.ref);if(!f){t.st='sit';t.hot=0;t.coat=null;}else{t.f=f;t.x=lp(t.x,f.x,Math.min(1,dt*8));t.coat=cl((t.t-.14)/.6,0,1);if(t.t>=.86&&!t.done){t.done=1;t.coat=null;this.fx.push({k:'pop',x:f.x,y:f.y,r:f.r,l:f.l,t:0,T:.34});if(H.shrink)H.shrink(f.ref,1,f);t.vy=-210;}if(t.t>1){t.st='fall';t.hot=0;t.f=null;}}}
   /* restless: now and then an idle one hops to another spot */
   if(t.st==='sit'&&!t.hot&&(t.nx-=dt)<0&&still){t.nx=2.5+this.rnd()*6;const top=!L.some(q=>q!==t&&q.st!=='hop'&&Math.abs(q.x-t.x)<26&&q.y<t.y-12);if(top){const x=cl(t.x+(this.rnd()-.5)*190,g.L+26,g.R-26),y1=this.top(x,g,fr,L.filter(q=>q!==t&&q.st!=='hop').map(q=>({x:q.x,sy:q.y})))[0];if(y1>g.top+50)this.hop(t,x,y1,Math.max(26,t.y-y1+24),.42+Math.abs(x-t.x)*.0012);}}
  }
  for(const t of this.toads)if(t.st==='rim'&&(t.t+=dt)>.24){const d=t.dir;t.off=1;this.hop(t,t.x+d*(90+this.rnd()*70),g.bot+60,70+this.rnd()*30,.95);}
  this.toads=this.toads.filter(t=>!t.dead);}
 /* what one toad looks like now */
 pic(t,tm){const w=Math.floor(tm*5+t.ph*3);
  if(t.n>0)return'stun';if(t.st==='hop'){const u=t.t/t.T;return u<.1?(t.hot?'hotduck':'duck'):t.hot?'hotleap':'leap';}
  if(t.st==='land')return t.hot?'hotduck':'duck';if(t.st==='wake')return w%2?'blink':'stun';if(t.st==='lay')return t.t<.3?'duck':'croak';
  if(t.st==='strike')return t.t<.12?'hotduck':t.done?'hot':w%2?'hot2':'hot';
  if(t.hot)return Math.floor(tm*7+t.ph)%4<2?'hot2':'hot';
  const c=(tm*.21+t.ph)%1;if(t.face==='side')return w%6<2?'side2':'side';if(c>.9)return Math.floor(tm*9)%2?'croak':'sit2';if(w%17===0)return'blink';return w%6<2?'sit2':'sit';}
 back(c,P,tm){/* in the pool: eggs and tadpoles */
  for(const e of this.eggs){const st=e.age>=1?1:0,wv=e.in?Math.floor(tm*2+e.id)%4:Math.floor(tm*9)%4,b=T.eggPic(e.small?1:0,e.in?0:1,wv,st);c.imageSmoothingEnabled=false;c.drawImage(b.cv,Math.round(e.x+b.ax*P),Math.round(e.y+(e.in?-3*P:0)+b.ay*P),b.w*P,b.h*P);}
  for(const q of this.tads){const f=Math.floor(tm*7+q.ph)%2,k=q.age>=2?(q.out?'tad3':'tad2'):f?'tad1':'tad0';small(c,k,q.x,q.y+12,P,q.dir<0);}
  for(const f of this.fx)if(f.k==='hatch')for(let k=0;k<4;k++)small(c,k%2?'hatch0':'hatch1',f.x+(k-1.5)*(8+f.t*30),f.y-Math.sin(f.t*6+k)*8,P,k<2);}
 draw(c,P,tm){const L=this.toads.slice().sort((a,b)=>a.y-b.y);for(const t of L){const x=t.x+(t.hit>0?(Math.floor(tm*30)%2?2:-2):0);small(c,this.pic(t,tm),x,t.y,P,t.fl);
   if(t.n>0){const a=tm*5+t.ph;for(let k=0;k<3;k++){const q=a+k*2.09;if(Math.sin(q)>-.75)small(c,'star',x+Math.cos(q)*8*P,t.y-13*P+Math.sin(q)*2*P,P);}}}
 }}
/* egg ropes, a few shapes each: in the water, falling, and a short one for a toad */
const EP=new Map();T.eggPic=(sm,fall,wv,st)=>{const k=[sm,fall,wv,st].join();let v=EP.get(k);if(v)return v;const n=sm?3:5,w=[0,1,0,-1][wv],P=[];for(let q=0;q<n;q++){const s=(q%2?1:-1)*2.2+(q%2?w:-w)*.9;P.push(fall?[s,q*6]:[(q-(n-1)/2)*6.4,s*.7]);}EP.set(k,v=T.eggs(P,st));return v;};
root.PLG=Plague;root.PLG.R=R;
})(typeof window!=='undefined'?window:globalThis);
