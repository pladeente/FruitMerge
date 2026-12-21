/* Overripe boss scene: The Negative (Dee's drawing and his answer, 18 Dec 2026). NOT wired into the game yet: see the-negative-notes.md.
   Load after fx.js and art/bosses/the-negative.js. Adds ARENA.B_neg, FXBD.neg (3.4 s defeat), NGV.FL, NGV.SP and FXS.B_neg.
   The rule (Dee): a PvE race. The jar has two sides. On yours you play; on the other side, the Upside Down, the Negative (a large lyrebird
   spirit, the great mimic) plays its own game with your fruit and your charms, trying to beat you to the highest score.
   Every 4th drop of yours (phase 2 "Unfair advantage": every 2nd) the jar spins over and it plays 4 drops (phase 2: 3), then it spins back.
   The look of it:
   - Idle: he stands with his lyre tail raised, breathing, now and then strutting a step or two; his eyes follow your fruit.
   - The countdown: each drop of yours lights more of the see-through notches (lunules) on his two big lyre feathers; when they are all lit he spins.
   - The spin: he raises the tail and throws it forward over his head (his display), and the jar spins half a turn, clockwise, in drawn frames:
     it lifts a cell and winds back, turns in 22 to 27 degree steps (each frame the jar is drawn again cell by cell at its angle, on the boss
     grid, drawn back to 0.8 size on its side so all of it stays on screen; the fruit ride round with it, drawn upright at their turned
     places and kept inside the glass), overshoots and drops back. At the half way frame, the jar
     on its side, a camera flash (he mimics a shutter) and the world turns into its negative: the Upside Down. The second half brings his pile
     round into view, so it lands the right way up. Back is the same half turn again, still clockwise.
   - The Upside Down: everything in negative (one 'difference' fill: the night forest goes pale, the pale spirit becomes a real brown
     lyrebird), pale spores drifting up, film strips down the jar's sides. He crouches and holds his fruit on one silver plume from his beak,
     aims, and each drop makes a camera-shutter click; the film winds on a frame. When he merges he laughs like a kookaburra.
   - Phase 2: a second exposure of him, a faint double a few cells over, and a faster spin.
   - He wins (he reaches the target first): the full display, shimmering, then he laughs; the jar stays on his side.
   - Beaten: shock, the tail droops to the ground, plumes drift off and he fades out; if the jar was on his side it spins back.
   Live state the engine passes (fxLv): B_neg:{p, ph, done, hx, hy, hr (the held fruit: yours, or his on his turn), bot (1 while he plays),
   cd (your drops since the last spin), cm (drops between spins: 4, phase 2: 2)}.
   Events: fx.ev('ngspin',{to:1|0}) to spin to his side and back, fx.ev('ngdrop') on each of his drops, fx.ev('ngmerge',{l,bot}) on every
   merge (bot 1 if his), fx.ev('ngwin') when he reaches the target first.
   Passes the engine calls: bg (arena and bird, behind the jar); while FXS.B_neg.spinning(s) the engine draws neither the jar nor the fruit
   and calls spin(c,g,s,yours,his) in their place (each pile a list of {x,y,r,l}); neg after the jar, fruit, front and falling fruit, before
   the HUD; top after the held fruit. */
ARENA.B_neg={sky:['#07131f','#112b3b'],gr:'#0c1612',jar:['#163246',.05],vg:.45};
if(typeof FXBD!=='undefined')FXBD.neg=3.4;
/* the spin, per phase: lead = the display before the jar moves, ft = seconds a frame (12 and 18 fps).
   NGV.SP: the drawn frames of the half turn, [angle in degrees, lift in cells]: wind back, turn, overshoot, drop back.
   Frame 4 (90, the jar on its side) is the flash, where the world turns over */
NGV.FL={1:{lead:.36,ft:.08},2:{lead:.24,ft:.055}};
NGV.SP=[[-9,1],[18,1],[45,1],[68,1],[90,1],[112,1],[135,1],[162,1],[189,1],[180,0]];
(()=>{
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);};
const BY=(i,j)=>FBY[((i+64)&3)*4+((j+64)&3)];
/* a fixed hash, so stars, bark, spores and plumes keep their places (no crawling) */
const HS=i=>{let h=(i*374761393)^0x5bd1e995;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
const U=s=>Math.ceil(Math.min(1,(s.age||0)/.6)*(s.p==null?1:s.p)*3)/3;
/* the forest: night sky in stepped bands, a moonbeam, mountain ash trunks with ribbons of bark, tree ferns at the edges */
const SK=['#061019','#081620','#0a1c28','#0d2330','#102a38'],TR=['#4b6c7c','#3a5868','#2b4554','#1d3340'],RB=['#7fa2b0','#5f8392'],
 FN=['#3e8a76','#2c6a5b','#1e4c42','#13342e'],FT='#0e1c1a',MB='#24485a',MI=['#9fc3cf','#6f97a6'];
FXS.B_neg={
 /* the frame in world units at the settled zoom, as the Masks do */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.neg)||1,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,
   cx=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),ox=fq(sl-4*Q,Q),oy=fq(st-4*Q,Q),gw=Math.ceil((sr-sl+8*Q)/Q),gh=Math.ceil((rim+4*Q-oy)/Q),
   ci=Math.round((cx-ox)/Q),fr=Math.round((rim-oy)/Q),lc=Math.round((sl-ox)/Q),rc=Math.round((sr-ox)/Q);
  return{Q,z,sl,sr,st,cx,rim,fy:rim-Q,ox,oy,gw,gh,ci,fr,lc,rc,k:[W,H,Q,Math.round(sl),g.L,g.R,g.bot].join('|')};},
 /* the arena, cached once per frame size */
 ar(g){const Y=this.lay(g);if(this._a&&this._a.k===Y.k)return this._a;const Q=Y.Q,B=document.createElement('canvas');B.width=Y.gw*Q;B.height=Y.gh*Q;const x=B.getContext('2d'),
   R=(i,j,col)=>{x.fillStyle=col;x.fillRect(i*Q,j*Q,Q,Q);};
  /* the sky: five bands, dithered into each other two cells deep */
  const bh=Y.fr/SK.length;for(let j=0;j<Y.gh;j++){const b=Math.min(SK.length-1,Math.floor(j/bh)),f=(j-b*bh)/bh;for(let i=0;i<Y.gw;i++){let k=b;if(b<SK.length-1&&f>.8&&BY(i,j)<(f-.8)*5*16)k=b+1;R(i,j,SK[k]);}}
  /* stars, a few, fixed */
  for(let n=0;n<26;n++){const i=Math.floor(HS(n*7+1)*Y.gw),j=Math.floor(HS(n*11+3)*Y.fr*.45);R(i,j,n%4?'#3d5d70':'#8fb3c4');}
  /* the moonbeam: a pale shaft from the top down onto where he stands, a dither that thins out at its edges */
  for(let j=0;j<Y.fr;j++)for(let i=-16;i<=16;i++){const a=Math.abs(i)/16,d=(1-a)*(.35+.4*j/Y.fr);if(BY(Y.ci+i,j)<d*16*.55)R(Y.ci+i,j,MB);}
  /* mountain ash: tall pale trunks behind, with long ribbons of shed bark hanging */
  for(const[ti,w,sh]of[[-30,5,2],[-50,4,3],[27,6,1],[47,4,3],[-12,3,3],[14,3,3]]){const i0=Y.ci+ti,sk=sh;for(let j=0;j<Y.fr;j++)for(let i=0;i<w;i++){const col=i===0?TR[Math.min(3,sk)]:i===w-1?TR[3]:TR[Math.min(3,sk-1+((i+j)%7===0?1:0))];R(i0+i,j,col);}
   for(let r=0;r<3;r++){const ri=i0+1+Math.floor(HS(ti*13+r)*(w-1)),rj=Math.floor(HS(ti*7+r)*Y.fr*.6),rl=6+Math.floor(HS(ti+r*5)*10);for(let j=0;j<rl;j++)R(ri+(j>rl*.6?1:0),rj+j,RB[sh>2?1:0]);}}
  /* tree ferns at the edges: dark trunks, crowns of arching fronds with leaflets */
  const fern=(fi,fj,sd)=>{for(let j=fj;j<Y.fr+4;j++){R(fi,j,FT);R(fi+1,j,FT);}
   for(let n=0;n<7;n++){const an=(-80+n*27)*Math.PI/180,L=14+(n%2)*4;let px=fi,py=fj;for(let s=0;s<L;s++){const u=s/L,dx=Math.sin(an)*1.1,dy=-Math.cos(an)*1.1+u*2.1,ii=Math.round(fi+dx*s*1.2),jj=Math.round(fj+(dy*s*.6+u*u*L*.6));
     R(ii,jj,FN[1]);if(s%2&&s>2){R(ii,jj+1,FN[2]);R(ii+(dx>0?1:-1),jj-1,FN[0]);}px=ii;py=jj;}R(px,py+1,FN[3]);}};
  fern(Y.lc+3,Math.round(Y.fr*.5),1);fern(Y.rc-5,Math.round(Y.fr*.56),-1);fern(Y.lc-2,Math.round(Y.fr*.7),1);fern(Y.rc,Math.round(Y.fr*.74),-1);
  /* the forest floor at the rim line */
  for(let j=Y.fr-2;j<Y.gh;j++)for(let i=0;i<Y.gw;i++)R(i,j,j===Y.fr-2?'#1a2a22':'#0c1612');
  this._a={B,Y,k:Y.k};
  /* the mist: one tile, 64 cells wide, two rows of dithered wisps; it scrolls a cell at a time and wraps, so it never seams */
  const M=document.createElement('canvas');M.width=64*Q;M.height=6*Q;const mx=M.getContext('2d');
  for(let j=0;j<6;j++)for(let i=0;i<64;i++){const d=.5+.5*Math.sin(i/64*Math.PI*4+j*.7),e=1-Math.abs(j-2.5)/3;if(BY(i,j)<d*e*16*.5){mx.fillStyle=MI[j<3?0:1];mx.fillRect(i*Q,j*Q,Q,Q);}}
  this._a.M=M;return this._a;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l||{},F=this,dead=s.dnt!=null;
  if(!s.ini){s.ini=1;s.sp=null;s.side=0;s.act=null;s.d=0;s.sh=null;s.fe=[];s.film=0;s.fst=0;s.lf=null;s.win=null;s.wq=NGV.jobs();
   /* the spin frames' jars join the warm-up list, so the first spin never waits on a build */
   for(let k=0;k<NGV.SP.length;k++){const a=NGV.SP[k][0];s.wq.push(()=>F.jar(g,a));}}
  /* warm the caches a little each frame: at least one job, then more only while under 4 ms */
  {const t0=performance.now();do{if(s.wq.length)s.wq.shift()();}while(s.wq.length&&performance.now()-t0<4);}
  s.t=(s.t||0)+dt;
  /* where he looks: at the held fruit, turning his head left, ahead or right, with a little give */
  const Y=F.lay(g),dx=(l.hx!=null?l.hx:Y.cx)-Y.cx,dz=6*Y.Q;if(dx>dz)s.d=1;else if(dx<-dz)s.d=-1;else if(Math.abs(dx)<dz*.4)s.d=0;
  if(s.sp){s.sp.t+=dt;const fl=s.sp.FL;if(s.sp.t>=fl.lead+NGV.SP.length*fl.ft){s.side=s.sp.to;s.sp=null;if(A&&A.shakeJar)A.shakeJar(1.2,.15);}}
  if(s.act){s.act.t+=dt;if(s.act.t>s.act.d)s.act=null;}
  if(s.sh){s.sh.t+=dt;if(s.sh.t>.3)s.sh=null;}
  if(s.fst>0)s.fst-=dt;
  if(s.win!=null)s.win+=dt;
  /* beaten: if the jar is on his side it spins back; plumes come loose and drift off */
  if(dead){if(s.side&&!s.sp)F.ev(s,'ngspin',{to:0},A,g);
   if(s.dnt>.9&&s.fe.length<10&&s.t-(s.lf||0)>.12){s.lf=s.t;const k=s.fe.length;s.fe.push({x:(HS(k*3+1)*2-1)*26,y:-34-HS(k*5)*24,vx:(HS(k)*2-1)*6,vy:6+HS(k*9)*6,f:0,ft:0,k});}
   for(const f of s.fe){f.x+=f.vx*dt;f.y+=f.vy*dt;f.ft+=dt;if(f.ft>.18){f.ft=0;f.f=(f.f+1)%4;}}}
  /* the falling leaf: every so often one gum leaf spins down through the scene */
  if(!s.lv&&!dead&&s.t>4&&HS(Math.floor(s.t*2))<.02)s.lv={x:(HS(Math.floor(s.t))*2-1)*50,y:-50,t:0};
  if(s.lv){s.lv.t+=dt;s.lv.y+=7*dt;s.lv.x+=Math.sin(s.lv.t*1.3)*3*dt;if(s.lv.y>0)s.lv=null;}},
 ev(s,n,o,A,g){if(!s.ini)return;const ph=(s.l&&s.l.ph)||1;
  if(n==='ngspin'){if(s.sp||s.side===(o.to|0))return;s.sp={to:o.to|0,t:0,FL:NGV.FL[ph>1?2:1]};s.act=null;}
  if(n==='ngdrop'){s.sh={t:0};s.act={k:'click',t:0,d:.3};s.fst=.34;s.film++;}
  if(n==='ngmerge'){if(o.bot)s.act={k:'laugh',t:0,d:1};else if((o.l|0)>=6)s.act={k:'shock',t:0,d:.9};else s.act={k:'sing',t:0,d:.5};}
  if(n==='ngwin'){s.win=0;s.act=null;}},
 /* the spin now: null before the jar moves or when there is none; else {k frame, a angle, up lift in cells, from, to} */
 sf(s){const w=s&&s.sp;if(!w)return null;const u=w.t-w.FL.lead;if(u<0)return null;const k=Math.min(NGV.SP.length-1,Math.floor(u/w.FL.ft)),f=NGV.SP[k];return{k,a:f[0],up:f[1],from:1-w.to,to:w.to};},
 /* for the engine: while this is true it draws neither the jar nor the fruit, and calls spin() in their place */
 spinning(s){return!!FXS.B_neg.sf(s);},
 /* is the world shown the Upside Down (negative) now */
 isNeg(s){const f=FXS.B_neg.sf(s);if(f)return f.k>=4?f.to:f.from;return s.side;},
 /* the jar at an angle, drawn cell by cell on the boss grid: every cell's centre is turned back into the jar's own frame and
    coloured by where it falls (inside, the frame band, the frame's edges). Cached per angle; the colours are the jar skin's own */
 /* how far the jar draws back at each angle: 1 upright or upside down, 0.8 on its side, in steps of 0.05 */
 jz(a){return Math.round((1-.2*Math.abs(Math.sin(a*Math.PI/180)))*20)/20;},
 jar(g,a){const F_z=v=>this.jz(v);const Q=fxBP(g),cl0=(typeof jaF==='function'?jaF(1.2):'#f6dcc0'),ce=(typeof jaE==='function'?jaE(1.2):'#c4935f'),ci=(typeof LK!=='undefined'&&LK.jk&&LK.jk.i)||'#fffaf3',
   kk=[a,Q,g.L,g.R,g.top,g.bot,cl0,ce,ci].join('|');this._j=this._j||new Map();let e=this._j.get(kk);if(e)return e;
  /* the jar draws back a little as it turns side on, so the whole of it stays on screen */
  const th=a*Math.PI/180,z=F_z(a),iw=(g.R-g.L)/2*z,ih=(g.bot-g.top)/2*z,B=8,ow=iw+B,oh=ih+B,rr=14,cs=Math.cos(th),sn=Math.sin(th),
   ext=Math.ceil(Math.hypot(ow,oh)/Q)+1,n=2*ext+1,cv=document.createElement('canvas');cv.width=n;cv.height=n;const x=cv.getContext('2d'),im=x.createImageData(n,n),
   hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],rgb=v=>{if(v[0]==='#'&&v.length>=7)return hex(v);const m=v.match(/\d+(\.\d+)?/g);if(!m)return[240,220,190];
    /* an hsl() skin (the prism) */const H=+m[0]/360,S=+m[1]/100,L=+m[2]/100,q=L<.5?L*(1+S):L+S-L*S,pp=2*L-q,f=t=>{t=(t+1)%1;return t<1/6?pp+(q-pp)*6*t:t<.5?q:t<2/3?pp+(q-pp)*(2/3-t)*6:pp;};return[f(H+1/3),f(H),f(H-1/3)].map(v2=>Math.round(v2*255));},
   CF=rgb(cl0),CE=rgb(ce),CI=rgb(ci);
  /* the distance from a point outside to the rounded outer edge (negative inside) */
  const sd=(u,v)=>{const qx=Math.abs(u)-(ow-rr),qy=Math.abs(v)-(oh-rr);return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-rr;};
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const wx=(i-ext)*Q,wy=(j-ext)*Q,u=wx*cs+wy*sn,v=-wx*sn+wy*cs,d=sd(u,v);if(d>0)continue;let col;
   if(Math.abs(u)<iw&&Math.abs(v)<ih)col=(Math.abs(u)>iw-Q||Math.abs(v)>ih-Q)?CE:CI;else col=d>-Q?CE:CF;
   const o=(j*n+i)*4;im.data[o]=col[0];im.data[o+1]=col[1];im.data[o+2]=col[2];im.data[o+3]=255;}
  x.putImageData(im,0,0);e={c:cv,ext,z,iw,ih};this._j.set(kk,e);if(this._j.size>40)this._j.delete(this._j.keys().next().value);return e;},
 /* the spin pass: the jar at this frame's angle and the pile riding round with it (his or yours), each fruit drawn upright at its turned
    place, snapped to the grid. At the half way frame the jar is on its side and the flash hides the fruit */
 spin(c,g,s,pa,pb){const F=FXS.B_neg,f=F.sf(s);if(!f)return;const Q=fxBP(g),px=fq((g.L+g.R)/2,Q),py=fq((g.top+g.bot)/2,Q)-f.up*Q,e=F.jar(g,f.a);
  c.save();const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(e.c,px-e.ext*Q,py-e.ext*Q,e.c.width*Q,e.c.height*Q);c.imageSmoothingEnabled=sm;
  if(f.k!==4){const pile=f.k<4?(f.from?pb:pa):(f.to?pb:pa),th=(f.k<4?f.a:f.a-180)*Math.PI/180,cs=Math.cos(th),sn=Math.sin(th),ox=(g.L+g.R)/2,oy=(g.top+g.bot)/2,z=e.z,
    t2=f.a*Math.PI/180,c2=Math.cos(t2),s2=Math.sin(t2),hx=e.iw-Q,hy=e.ih-Q;
   /* the fruit stay inside the glass: clipped to the turned inside of the jar, whose wall is drawn right against it */
   c.beginPath();for(const[u,v]of[[-hx,-hy],[hx,-hy],[hx,hy],[-hx,hy]])c.lineTo(px+u*c2-v*s2,py+u*s2+v*c2);c.closePath();c.clip();
   for(const q of pile||[]){const dx=(q.x-ox)*z,dy=(q.y-oy)*z;drawFruit(c,fq(px+dx*cs-dy*sn,Q),fq(py+dx*sn+dy*cs,Q),Math.max(2,q.r*z),q.l);}}
  c.restore();},
 /* which drawn pose he is in now */
 pose(s){const l=s.l||{},t=s.t,age=s.age||0,dead=s.dnt!=null;
  if(dead){const d=s.dnt;return d<.5?'shock':d<1.2?'droop0':'droop1';}
  if(s.win!=null){const w=s.win;if(w<.2)return'rise';if(w<.34)return'over';if(w<1.6)return Math.floor(w*12)%2?'veil1':'veil0';return Math.floor(w*8)%2?'laugh1':'laugh0';}
  if(age<1.1)return age<.7?'call':'idle0';
  if(s.sp){const w=s.sp,L=w.FL.lead;if(w.to){if(w.t<L*.55)return'rise';if(w.t<L)return'over';return Math.floor(w.t*12)%2?'veil1':'veil0';}
   const e=L+NGV.SP.length*w.FL.ft;return w.t<e*.35?'veil0':w.t<e*.6?'over':w.t<e*.85?'rise':'idle0';}
  const a=s.act;
  if(a&&a.k==='laugh')return Math.floor(a.t*8)%2?'laugh1':'laugh0';
  if(a&&a.k==='shock')return'shock';
  if(a&&a.k==='sing')return a.t<.25?'sing0':'sing1';
  if(s.side||l.bot){if(a&&a.k==='click')return'sing0';return Math.floor(t*2)%2?'play1':'play0';}
  /* now and then a little strut: two steps */
  const sc=t%7;if(sc>5&&sc<6.6)return Math.floor(sc*4)%2?'step1':'step0';
  return Math.floor(t*1.25)%2?'idle1':'idle0';},
 /* the lunules lit: your drops since the last spin, out of four steps; all lit while the jar is on his side */
 lit(s){const l=s.l||{};if(s.dnt!=null)return 0;if(s.side||s.sp||s.win!=null)return 4;const cm=l.cm||4;return Math.round(4*cl(l.cd|0,0,cm)/cm);},
 bg(c,g,s,t,A){if(!s.ini)return;const F=this,T=F.ar(g),Y=T.Y,Q=Y.Q,u=U(s);if(u<=0)return;const dead=s.dnt!=null,dn=dead?s.dnt:0;
  c.save();c.globalAlpha=u;const sm0=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(T.B,Y.ox,Y.oy);
  /* the mist, low, drifting a cell every 0.4 s */
  const mo=Math.floor(s.t/.4)%64;for(let k=-1;k*64<Y.gw+64;k++)c.drawImage(T.M,Y.ox+(k*64-mo)*Q,Y.oy+(Y.fr-9)*Q);
  /* the leaf: two drawn turns, flat and edge on */
  if(s.lv){const lx=Y.cx+Math.round(s.lv.x)*Q,ly=Y.fy+Math.round(s.lv.y)*Q,fl=Math.floor(s.lv.t*3)%2;c.fillStyle='#4f7d5a';
   for(const[a,b]of fl?[[0,0],[0,1],[1,1],[1,2]]:[[0,0],[1,0],[2,1],[1,1]])c.fillRect(lx+a*Q,ly+b*Q,Q,Q);c.fillStyle='#8fb38a';c.fillRect(lx,ly,Q,Q);}
  /* the bird */
  const pn=F.pose(s),lit=F.lit(s),bx=Y.cx,by=Y.fy;let al=1;if(dead&&dn>1.6)al=Math.max(0,Math.ceil((1-(dn-1.6)/1.4)*4)/4);
  if(al>0){
   /* phase 2, the unfair advantage: a second exposure of him a few cells over, faint, swapping sides now and then */
   if(s.p2t!=null&&!dead){const sd=Math.floor(s.t/1.6)%2?1:-1,ga=Math.min(1,s.p2t/.4);if(ga>0){NGV.draw(c,bx+sd*5*Q,by-Q,Q,pn,-s.d||0,lit,.3*Math.ceil(ga*3)/3);}}
   NGV.draw(c,bx,by,Q,pn,s.d,lit,al);
   /* his eyes: the pupil looks at the fruit */
   const l=s.l||{};for(const[i,j]of NGV.eyes(pn,s.d)){const ex=bx+i*Q,ey=by+j*Q,dx=(l.hx!=null?l.hx:bx)-ex,dy=(l.hy!=null?l.hy:ey)-ey,px=Math.abs(dx)>4*Q?Math.sign(dx):0,py=dy>6*Q?1:dy<-6*Q?-1:0;
    c.globalAlpha=u*al;c.fillStyle=NGV.C.r[1];c.fillRect(ex,ey,Q,Q);c.fillStyle=NGV.C.e;c.fillRect(ex+px*Q,ey+py*Q,Q,Q);}}
  /* loose plumes drifting down in the defeat: three drawn tilts and back */
  c.globalAlpha=u;for(const f of s.fe){const fr=[0,1,2,1][f.f];NGV.blit(c,Y.cx+Math.round(f.x)*Q,Y.fy+Math.round(f.y)*Q,Q,NGV.spr('plu',fr),dead?Math.max(0,1-Math.max(0,s.dnt-2.6)/.6):1);}
  c.imageSmoothingEnabled=sm0;c.restore();},
 /* the Upside Down: everything drawn so far turns into its negative with one 'difference' fill. Then, in colour over it: pale spores
    drifting up a cell at a time, the film strips down the jar's sides (they wind on a frame each of his drops), and the camera flash on
    the half way frame of the spin (a dither of white over the whole view) */
 neg(c,g,s){if(!s||!s.ini)return;const F=FXS.B_neg,Y=F.lay(g),Q=Y.Q,f=F.sf(s);
  if(F.isNeg(s)){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='difference';c.fillStyle='#ffffff';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore();
   c.save();
   /* the spores: 28, each on its own slow climb and sideways drift, stepping a whole cell; three sizes of grey-lilac ash */
   for(let n=0;n<28;n++){const sp=.9+HS(n*7)*1.6,ph=HS(n*3+2),span=(g.H-Y.st)/Q+8,yv=Math.floor((ph*span-s.t*sp)%span+span)%span,xv=Math.floor(HS(n*5+1)*(Y.sr-Y.sl)/Q)+Math.round(Math.sin(s.t*.7+n)*1.4),
     X=fq(Y.sl,Q)+xv*Q,YY=fq(Y.st,Q)+yv*Q,sz=n%7===0?2:1;c.fillStyle=n%3?'#5d5474':'#8e84a8';c.fillRect(X,YY,sz*Q,sz*Q);if(n%5===0){c.fillStyle='#b9b0cf';c.fillRect(X,YY,Q,Q);}}
   /* the film strips: orange film base with dark sprocket holes, outside both jar walls from the rim down (not while the jar turns) */
   if(!f){const rt=Y.rim,fo=s.fst>0?Math.floor((1-s.fst/.34)*4):0,sh=(s.film*4+fo)%4;
    for(const sx of[g.L-3*Q,g.R+Q]){const x0=fq(sx,Q);for(let j=0;;j++){const yj=rt+j*Q;if(yj>g.bot+Q)break;c.fillStyle=j===0?'#e6a35a':'#b8631e';c.fillRect(x0,yj,2*Q,Q);if((j+sh)%4===1){c.fillStyle='#2a1206';c.fillRect(x0+(sx<g.L?0:Q),yj,Q,Q);}}}}
   c.restore();}
  /* the flash: on the half way frame, white over every other cell, then a lighter dither the frame after */
  if(f&&(f.k===4||f.k===5)){if(!F._fp||F._fq!==Q){const p=document.createElement('canvas');p.width=p.height=4*Q;const x=p.getContext('2d');x.fillStyle='#ffffff';
    for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(BY(i,j)<8)x.fillRect(i*Q,j*Q,Q,Q);F._fp=p;F._fq=Q;const p2=document.createElement('canvas');p2.width=p2.height=4*Q;const x2=p2.getContext('2d');x2.fillStyle='#ffffff';
    for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(BY(i,j)<3)x2.fillRect(i*Q,j*Q,Q,Q);F._fp2=p2;}
   c.save();c.fillStyle=c.createPattern(f.k===4?F._fp:F._fp2,'repeat');c.translate(fq(Y.sl,Q),fq(Y.st,Q));c.fillRect(-8*Q,-8*Q,Y.sr-Y.sl+16*Q,g.H-Y.st+16*Q);c.restore();}},
 /* the held fruit: in the Upside Down it is turned too; while he plays he holds it on a silver plume from his beak, and each of his drops
    he makes a camera-shutter click (the little shutter snaps shut by his beak) */
 top(c,g,s){if(!s||!s.ini)return;const F=FXS.B_neg,Y=F.lay(g),Q=Y.Q,l=s.l||{};if(F.spinning(s))return;
  if(F.isNeg(s)&&l.hx!=null&&l.hy!=null){c.save();c.beginPath();c.arc(l.hx,l.hy,(l.hr||10)+1,0,7);c.clip();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='difference';c.fillStyle='#ffffff';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore();}
  if(s.dnt!=null||s.win!=null)return;const pn=F.pose(s),[bi,bj]=NGV.beak(pn,s.d),bx=Y.cx+bi*Q,by=Y.fy+bj*Q;
  c.save();c.imageSmoothingEnabled=false;
  if(s.side&&l.bot&&!s.sp&&l.hx!=null){const tx=l.hx,ty=l.hy-(l.hr||10),n=Math.max(2,Math.ceil(Math.hypot(tx-bx,ty-by)/Q));let pi=null,pj=null;
   for(let k=0;k<=n;k++){const u=k/n,x=bx+(tx-bx)*u,yv=by+(ty-by)*u+Math.sin(u*Math.PI)*3*Q,i=Math.round(x/Q),j=Math.round(yv/Q);if(i===pi&&j===pj)continue;pi=i;pj=j;
    c.fillStyle=(k+Math.floor(s.t*6))%5===0?'#7ff3f0':'#16233f';c.fillRect(i*Q,j*Q,Q,Q);}}
  if(s.sh){const f=s.sh.t<.08?0:s.sh.t<.16?1:s.sh.t<.24?2:1;NGV.blit(c,bx+(s.d>=0?3:-8)*Q,by-6*Q,Q,NGV.spr('sh',f));}
  c.restore();},
 back(){},front(){}};
})();
