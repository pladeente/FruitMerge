/* Overripe boss scene: Bleak Night. NOT wired into the game yet: see bleak-night-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js and art/bosses/bleak-night.js. It adds the arena (ARENA.B_bleak), the scene (FXS.B_bleak) and FXBD.bleak (3.4 s defeat).
   From Dee's drawing: a huge full moon with two spiral eyes rises behind the jar, four pines stand on the rim, bats fly round it.
   "Scene will be still with a glowing moon. Quiet. Depressed."
   Who it is: the moon is not angry and does not gloat. It is tired. Its lids hang heavy and slope down at the outer corners, there are
   shadows under its eyes, and its spirals turn slowly, as if it is somewhere else. It watches your fruit anyway, without interest.
   Now and then it sighs: its eyes close, its glow fades and it sinks a little, then it drags itself back up. When you land a big merge it
   looks away and a single tear runs down its face. A golden fruit is the one thing it notices: its spirals slow and a spark shows in its eyes.
   Its night drains the colour out of everything (the whole jar goes black and white), and only gold keeps its colour.
   Phase 2, Anhedonia: its light goes out a step (it flickers dim), mist rises along the rim, its spirals turn the other way. Every so often
   its spirals stop and stare at one fruit, a pale moonbeam falls on it, and the fruit's face lifts off as a little ghost and floats up into a
   crater, where it stays. The fruit is left blank, like wax, and cannot merge. A merge next to it, or turning it golden, brings its face back
   down from the crater.
   Beaten: it closes its eyes, every face floats home, it sinks behind the hills and the colour comes back in from the edges, like dawn.
   Live state (engine fxLv): B_bleak:{p,ph,done,on,hx,hy,hr,hg,df,af,gd}
     hx,hy,hr  the held fruit (its eyes follow it); hg 1 when the held fruit is golden
     df        [x,y,r] of the fruit falling now, or null (its eyes follow it down, speed lines)
     af        [[x,y,r,l,id]] fruit with their faces taken (drawn blank)
     gd        [[x,y,r,l]] golden fruit in the jar (they keep their colour)
   Events: fx.ev('bdrop',{x}), fx.ev('bland',{x,y,r}) a drop lands (no roll), fx.ev('bmerge',{x,y,lv}) a merge scored at the lowest seed level lv,
     fx.ev('bbig',{x,y}) a merge of size 6 or more, fx.ev('btake',{x,y,r,l,id}) it takes a face (the fruit goes blank 0.9 s later),
     fx.ev('bgive',{x,y,r,l,id,why}) a face comes back (why 'merge' or 'gold').
   The black and white: FXS.B_bleak.grey(c,g,s) after the jar and fruit are drawn and before the HUD; top() greys the held fruit.
   Every ambient motion is a smooth function of time (closed bat loops, a sine glow, a turning spiral, a tiled mist), so nothing ever resets. */
(function(){
if(typeof FXS==='undefined'||typeof BKN==='undefined')return;
ARENA.B_bleak={sky:['#060609','#1c1c23'],gr:'#0b0b0f',st:1,dk:.06,jar:['#16161c',.22],vg:.62};
if(typeof FXBD!=='undefined')FXBD.bleak=3.4;
const{by,hs,cl}=BKN,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 MR=44,EX=26,EY=-23,EE=10,MY=16; /* the moon's radius, the eyes' place and size (cells), the moon's centre above the rim (cells): all from the drawing */
const PINES=[[-33,'S'],[-12,'S'],[-1,'M'],[28,'S']]; /* the drawing's four pines: [cells from the moon's centre, which pine] */
const BATS=[[30,8,1,2,.3,1.1,-8],[22,6,2,1,2.2,.4,-17],[34,10,1,1,4.1,2.6,-3],[18,7,1,2,1.3,5.2,-23]]; /* far off, slow: closed 96 s loops [rx, ry, fx, fy, phase x, phase y, centre y] */
FXS.B_bleak={
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.bleak)||1,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,
   x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),hz=fq(fxRim(g)+6,Q),cy=rim-MY*Q,ox=fq(sl-8*Q,Q),oy=fq(st-8*Q,Q),gw=Math.ceil((sr-sl+16*Q)/Q),gh=Math.ceil((g.H+8*Q-oy)/Q);
  return{Q,z,sl,sr,st,hb,x0,rim,hz,cy,ox,oy,gw,gh,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 L:null,
 lay2(g){const F=FXS.B_bleak,Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const ew=2*(EX+EE+2),eh=2*(EE+2),ecv=BKN.canvas(ew,eh);
   F.L={k:Y.k,m:[BKN.moon(MR,{E:EE,ex:EX,ey:EY}),BKN.moon(MR,{dim:1,E:EE,ex:EX,ey:EY})],h:[[0,1,2,3].map(k=>BKN.halo(MR,k)),[0,1,2,3].map(k=>BKN.halo(MR,k,1))],
    e:{cv:ecv,x:ecv.getContext('2d'),img:new ImageData(ew,eh),w:ew,h:eh},tl:null,mist:null,bat:BKN.BAT.map(r=>BKN.grid(r,BKN.BATC)),
    face:BKN.grid(BKN.FACE,BKN.FACEC),face5:BKN.grid(BKN.FACE5,BKN.FACEC)};}return Y;},
 /* the hills and pines, painted once per size at one pixel a cell. The four pines of the drawing stand on the horizon at the jar's rim,
    in front of the moon; the hills rise higher out in the side strips, with two bigger pines framing each side */
 treeline(g){const F=FXS.B_bleak,Y=F.lay2(g);if(F.L.tl)return F.L.tl;const{Q,ox,x0,hz}=Y,i0=Math.floor((ox)/Q),top=hz-30*Q,w=Y.gw,h=Math.ceil((g.H+8*Q-top)/Q),
   m=new Uint8Array(w*h),G={set(i,j,v){if(i>=0&&j>=0&&i<w&&j<h)m[j*w+i]=v;}},hzj=Math.round((hz-top)/Q),ci=Math.round((x0-ox)/Q),wl=Math.round((g.L-ox)/Q),wr=Math.round((g.R-ox)/Q);
  for(let i=0;i<w;i++){const out=i<wl?(wl-i):i>wr?(i-wr):0,hh=Math.round(1+.7*Math.sin(i*.31)+(out>0?Math.min(9,out*.45)+2.2*Math.sin(i*.13+1)+1.2*Math.sin(i*.41):0));
   for(let j=hzj-Math.max(0,hh);j<h;j++)G.set(i,j,j<=hzj+1||out>0?5:0);}
  for(const[pi,pk]of PINES)BKN.pine(G,ci+pi,hzj,pk);
  for(const[pi,pk]of[[wl-6,'L'],[wl-17,'M'],[wr+7,'L'],[wr+18,'M']])BKN.pine(G,pi,hzj-Math.round(Math.min(9,Math.abs(pi<wl?wl-pi:pi-wr)*.45))+1,pk);
  const cv=BKN.canvas(w,h),x=cv.getContext('2d'),img=x.createImageData(w,h),d=img.data,C=['','#0d1610','#1e140d','#060a07','#4a6a52','#0c110d'].map(c=>c&&BKN.rgb(c)),HL=BKN.rgb('#26342b');
  const at=(i,j)=>i<0||j<0||i>=w||j>=h?0:m[j*w+i];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=at(i,j);if(!v)continue;let c=C[v];
   if(v===5&&!at(i,j-1))c=HL; /* the hills' moonlit crest */
   const p=(j*w+i)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255;}
  x.putImageData(img,0,0);F.L.tl={cv,x:ox,y:top,w:w*Q,h:h*Q,tips:PINES.map(([pi,pk])=>[x0+pi*Q,hz-(BKN.PINE[pk].length+1)*Q])};return F.L.tl;},
 /* the mist (phase 2): a tiled band of dithered cells that drifts slowly along the rim, wrapping with no seam */
 mist(g){const F=FXS.B_bleak,Y=F.lay2(g);if(F.L.mist)return F.L.mist;const T=64,h=9,out=[];
  for(const th of[.16,.3]){const cv=BKN.canvas(T,h),x=cv.getContext('2d');x.fillStyle='#b8b8c2';for(let j=0;j<h;j++)for(let i=0;i<T;i++){const n=.5+.25*Math.sin(i*Math.PI*2/T*3+j*.4)+.25*Math.sin(i*Math.PI*2/T*5+1.3),f=Math.sin(Math.PI*(j+.5)/h);if(by(i,j)<th*n*f*2)x.fillRect(i,j,1,1);}out.push(cv);}
  F.L.mist={cv:out,T,h};return F.L.mist;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_bleak,Y=F.lay(g),{Q,x0,cy}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(a<=dt*1.01||s.rot==null)Object.assign(s,{rot:0,gx:0,gy:0,lid:1,bt:4,blk:0,sg:14,sgT:null,tear:null,lk:0,lkT:0,tk:[],gh:[],slot:[],du:[],sd:[],fl:[],sink:62,mi:0,bat0:0});
  /* ---- the rise: from behind the hills, eyes shut, while the night drains the colour; then the eyes drag open ---- */
  if(!dead){s.sink=Math.round((1-sm((a-.1)/2.1))*62);}
  /* ---- where it looks: the fruit falling now, else the one you hold; away from a big merge for a moment ---- */
  const ex=x0+(l.hx!=null&&l.hx<x0?-EX:EX)*Q,ey=cy+EY*Q;let tx=l.hx!=null?l.hx:x0,ty=l.hy!=null?l.hy:Y.rim;if(l.df){tx=l.df[0];ty=l.df[1];}
  const stare=s.tk.find(k=>k.t<.9);if(stare){tx=stare.x;ty=stare.y;}
  let gx=cl((tx-x0)/(g.W*.36),-1,1)*1.3,gy=cl((ty-ey)/(g.H*.3),-1,1)*1.3;if(s.lkT>0){s.lkT-=dt;gx=-s.lk*1.2;gy=1.1;}
  if(dead){gx=0;gy=.6;}s.gx=ez(s.gx,gx,stare?9:4,dt);s.gy=ez(s.gy,gy,stare?9:4,dt);
  /* the spirals: slow; the other way and quicker in phase 2; still while it stares; slower and with a spark for a golden fruit */
  const rs=dead?0:stare?1.6:p2?-.3:l.hg?0:.14;s.rs=ez(s.rs||0,rs,stare?12:2,dt);s.rot+=s.rs*dt;
  /* ---- its lids: heavy, a slow blink now and then, a long sigh every 14 to 22 s ---- */
  let lid=p2?.36:.29;if(l.hg)lid=.14;
  if(!dead&&a<2.4)lid=1;else if(!dead&&a<3.4)lid=1-(1-lid)*sm((a-2.4)/1);
  if(!dead&&a>3.4){s.bt-=dt;if(s.bt<0&&s.blk<=0&&!stare){s.blk=.34;s.bt=3.5+Math.random()*4;}s.sg-=dt;if(s.sg<0&&s.sgT==null&&!stare&&!(p2&&s.p2t<1.8)){s.sgT=0;s.sg=14+Math.random()*8;}}
  if(s.blk>0){s.blk-=dt;const u=1-s.blk/.34;lid=Math.max(lid,u<.35?u/.35:1-(u-.35)/.65);}
  if(s.sgT!=null){s.sgT+=dt;const u=s.sgT;lid=Math.max(lid,u<.9?sm(u/.9):u<1.5?1:1-sm((u-1.5)/1));if(u>2.5)s.sgT=null;}
  if(p2){const u=s.p2t;if(u<.5)lid=Math.max(lid,sm(u/.5));else if(u<1.2)lid=1;else if(u<1.8)lid=Math.max(lid,1-sm((u-1.2)/.6)*(1-lid));}
  if(s.tear&&s.tear.t<.6)lid=Math.max(lid,lid+.12);
  if(dead){const dn=s.dnt;lid=Math.max(s.lidD==null?(s.lidD=s.lid):s.lidD,sm(dn/.9));if(dn>1)s.sink=Math.round(sm((dn-1)/2.2)*62);}
  s.lid=lid;
  /* the sigh: it slumps a cell and its glow fades */
  s.slump=s.sgT!=null?Math.round(Math.sin(Math.PI*cl(s.sgT/2.5,0,1))*1.4):0;
  if(s.tear){s.tear.t+=dt;if(s.tear.t>3.2)s.tear=null;}
  /* ---- phase 2: the mist rises ---- */
  s.mi=ez(s.mi,p2&&!dead?1:0,.8,dt);
  /* ---- the faces it takes and gives back ---- */
  for(const k of s.tk){k.t+=dt;if(k.t>=.9&&!k.up){k.up=1;const si=s.slot.findIndex(v=>!v)>=0?s.slot.findIndex(v=>!v):s.slot.length;s.slot[si]=k.id;s.gh.push({x:k.x,y:k.y-k.r*.15,id:k.id,si,t:0,T:1.5,up:1});}}
  s.tk=s.tk.filter(k=>k.t<1.6);
  for(const q of s.gh){q.t+=dt;if(q.t>=q.T&&!q.up&&q.f)s.fl.push({x:q.f[0],y:q.f[1],r:q.f[2],l:q.f[3],gd:q.gd||0,t:0});}s.gh=s.gh.filter(q=>q.t<q.T);
  for(const q of s.fl)q.t+=dt;s.fl=s.fl.filter(q=>q.t<.5);
  if(dead&&!s.home){s.home=1;const af=l.af||[];s.slot.forEach((id,si)=>{if(id==null)return;const f=af.find(q=>q[4]===id);s.gh.push(f?{x:f[0],y:f[1]-f[2]*.15,id,si,f,t:-.3,T:1.3,up:0}:{x:x0+(hs(si,3)-.5)*15*Q,y:Y.rim+40*Q,id,si,t:-.3,T:1.3,up:0});s.slot[si]=null;});}
  for(const q of s.du){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=200*dt;q.vx*=Math.pow(.2,dt);}s.du=s.du.filter(q=>q.t<.55);
  for(const q of s.sd){q.t+=dt;q.vy+=900*dt;q.y=Math.min(q.y+q.vy*dt,q.fy);}s.sd=s.sd.filter(q=>q.t<1.1);},
 /* ---- drawing ---- */
 /* behind the jar: the glow, the moon, its eyes and the tear, the treeline, the bats */
 bg0(c,g,s,t){if(!s.l||s.rot==null)return;const F=FXS.B_bleak,Y=F.lay2(g),{Q,x0,cy,rim,hz}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,a=s.age,sk=(s.sink+s.slump)*Q;
  c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  /* is it in its dim (phase 2) light? It flickers between the two while its light goes out */
  let dim=p2?1:0;if(p2&&s.p2t>=.5&&s.p2t<1.2)dim=[0,1,0,0,1,0,1,1][Math.floor((s.p2t-.5)/.09)%8];
  c.save();c.beginPath();c.rect(-g.W,-g.H,3*g.W,hz+g.H);c.clip();
  /* the glow: four breath steps on an 8 s sine, faded right down while it sighs */
  {const br=Math.round((Math.sin(t*Math.PI*2/8)+1)*1.5),k=s.sgT!=null?Math.max(0,br-2):br,H=F.L.h[dim][k];c.drawImage(H.cv,x0-H.c0*Q,cy-H.c0*Q+sk,H.n*Q,H.n*Q);}
  const M=F.L.m[dim];c.drawImage(M.cv,x0-M.c0*Q,cy-M.c0*Q+sk,M.n*Q,M.n*Q);
  /* the stolen faces, sitting in their craters */
  s.slot.forEach((id,si)=>{if(id==null||s.gh.some(q=>q.si===si&&q.up))return;const cr=BKN.CR[BKN.SLOT[si%BKN.SLOT.length]],fx=x0+Math.round(cr[0]*MR)*Q,fy=cy+Math.round(cr[1]*MR)*Q+sk;c.globalAlpha=s.p*.8;c.drawImage(F.L.face5,fx-2*Q,fy-2*Q,5*Q,4*Q);c.globalAlpha=s.p;});
  /* the eyes, painted fresh each frame */
  {const E=F.L.e,d=E.img.data;d.fill(0);const sad=1;for(const sx of[-1,1])BKN.eye(E.img,E.w,E.w/2+sx*EX,E.h/2,{E:EE,gx:Math.round(s.gx),gy:Math.round(s.gy),fr:Math.floor(s.rot*4)*(sx>0?-1:1),mir:sx>0,lid:s.lid,sad:sx*sad,dim,glint:!dead&&s.l.hg});
   E.x.putImageData(E.img,0,0);c.drawImage(E.cv,x0-E.w/2*Q,cy+EY*Q-E.h/2*Q+sk,E.w*Q,E.h*Q);}
  /* a single tear runs from the inner corner of one eye, down its face, leaving a wet streak that dries */
  if(s.tear){const u=s.tear.t,sx=s.tear.sx,ix=x0+sx*(EX-5)*Q,iy=cy+(EY+5)*Q+sk,run=sm((u-.5)/2.2)*24;
   for(let k=0;k<run;k++){const y=iy+k*Q,x=ix+Math.round(Math.sin(k*.5+sx)*.6)*Q,age=(run-k)/24+Math.max(0,u-2.4)*2;if(by(k,Math.round(x/Q))<.55-age*.6){c.fillStyle='#8a8a96';c.fillRect(x,y,Q,Q);}}
   if(u<2.9){const y=iy+Math.round(run)*Q,x=ix+Math.round(Math.sin(run*.5+sx)*.6)*Q,sw=u<.5?Math.ceil(u/.5*2):2;c.fillStyle='#1c1c24';c.fillRect(x-Q,y-Q*(sw-1),Q,Q*sw);c.fillRect(x+Q,y-Q*(sw-1),Q,Q*sw);c.fillRect(x,y+Q,Q,Q);c.fillStyle='#f4f4fa';c.fillRect(x,y-Q*(sw-1),Q,Q*sw);}}
  /* the bats, far off behind the pines: they climb slowly out from behind the hills as it rises, then drift round the moon on closed loops (they never reset) */
  F.bats(c,g,s,t,Y);
  c.restore();
  /* the hills and pines, in front of the moon */
  const tl=F.treeline(g);c.drawImage(tl.cv,tl.x,tl.y,tl.w,tl.h);
  /* the mist (phase 2) along the horizon */
  if(s.mi>.2){const Mi=F.mist(g),lv=s.mi>.6?1:0,off=fq((t*.7)%Mi.T*Q,Q),y=hz-(Mi.h-2)*Q; /* no see-through: thinner mist is a sparser dither */
   for(let x=Y.sl-16*Q-off;x<Y.sr+16*Q;x+=Mi.T*Q)c.drawImage(Mi.cv[lv],fq(x,Q),y,Mi.T*Q,Mi.h*Q);c.globalAlpha=s.p;}
  c.restore();},
 bats(c,g,s,t,Y){const F=FXS.B_bleak,{Q,x0,cy,hz}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,a=s.age,p2=s.p2t!=null,w=Math.PI*2/96,lo=hz+3*Q;
  BATS.forEach((b,k)=>{const[rx,ry,fx,fy,px,py,yc]=b,sc=p2?1-.14*sm(s.p2t/3):1;let x=x0+Math.sin(w*t*fx+px)*rx*sc*Q,y=cy+yc*Q+Math.sin(w*t*fy+py)*ry*sc*Q;
   /* rising: up slowly from behind the hills (the clip and the treeline hide it until it clears them) */
   const off=2.4+k*.7,u=dead?1:sm((a-off)/4.5);if(u<=0)return;if(u<1)y=lo+(y-lo)*u;
   /* beaten: they sink back down behind the hills, one after another */
   if(dead){const v=sm((dn-.3-k*.35)/3.4);y+=(lo-y)*v;x+=(x-x0)*v*.25;}
   /* mostly a long glide; now and then a few slow beats (4 a second). Always beating while they climb */
   const flap=u<1||(dead&&dn>.3)||Math.sin(t*Math.PI*2/14+k*2.3)>.35,fr=flap?[0,1,2,1][(Math.floor(t*4)+k)%4]:1;
   c.drawImage(F.L.bat[fr],fq(x-3*Q,Q),fq(y-2*Q,Q),7*Q,5*Q);});},
 /* over the fruit: the moonbeam, the blank fruit, the faces in flight, speed lines, dust, the seeds */
 front(c,g,s,t){if(!s.l||s.rot==null)return;const F=FXS.B_bleak,Y=F.lay2(g),{Q,x0,cy}=Y,l=s.l,dead=s.dnt!=null,sk=(s.sink+s.slump)*Q;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  /* the moonbeam: it stares, then a pale dithered shaft falls on the fruit it will take, and a ring of light closes on it */
  for(const k of s.tk){const u=k.t,den=u<.9?Math.min(.3,u*.5):Math.max(0,.3-(u-.9)*.5);if(den<=0)continue;const sx=x0,sy=cy+(EY+10)*Q+sk,n=Math.max(1,Math.round((k.y-sy)/Q));c.fillStyle='#e8e8f0';
   for(let j=0;j<n;j++){const v=j/n,cx=sx+(k.x-sx)*v,hw=Math.round((2+v*(k.r/Q)*.9)),ci=Math.round(cx/Q),cj=Math.round(sy/Q)+j;for(let i=-hw;i<=hw;i++){const e=1-Math.abs(i)/(hw+1);if(by(ci+i,cj)<den*(.4+.6*e))c.fillRect((ci+i)*Q,cj*Q,Q,Q);}}
   if(u<.9){const R=k.r+Q*(1+(1-u/.9)*6);c.fillStyle='#f4f4fa';for(let q=0;q<10;q++){const an=q*Math.PI/5+u*1.5;c.fillRect(fq(k.x+Math.cos(an)*R,Q),fq(k.y+Math.sin(an)*R,Q),Q,Q);}}}
  /* fruit with their faces taken: blank, like wax (and still blank while a face is on its way home) */
  const bl=(l.af||[]).filter(f=>!s.gh.some(q=>!q.up&&q.f&&q.f[4]===f[4]));for(const q of s.gh)if(!q.up&&q.f&&!(q.gd))bl.push(q.f);
  for(const f of bl){const[x,y,r,lv,id]=f,k=s.tk.find(q=>q.id===id),u=k?(k.t-.9)/.3:1;if(u<=0)continue;const im=BKN.blank(lv);if(!im)continue;const q=r*((typeof ARS!=='undefined'&&ARS[lv])||1);
   c.globalAlpha=s.p*Math.ceil(cl(u,0,1)*3)/3;c.drawImage(im,x-q,y-q,q*2,q*2);c.globalAlpha=s.p;}
  /* the faces in flight: up from the fruit into a crater, or back down home */
  for(const q of s.gh){if(q.t<0)continue;const u=sm(q.t/q.T),cr=BKN.CR[BKN.SLOT[q.si%BKN.SLOT.length]],mx=x0+Math.round(cr[0]*MR)*Q,my=cy+Math.round(cr[1]*MR)*Q+sk,[ax,ay,bx,by2]=q.up?[q.x,q.y,mx,my]:[mx,my,q.x,q.y],
    x=ax+(bx-ax)*u+Math.sin(q.t*5+q.si)*2*Q*(1-Math.abs(u*2-1)),y=ay+(by2-ay)*u,sz=q.up?(u<.75?1:1-(u-.75)/.25*.45):(u<.25?.55+u/.25*.45:1),w=Math.max(5,Math.round(9*sz));
   c.globalAlpha=s.p*(q.up?(u>.85?.66:1):(u<.1?.66:1));c.drawImage(w>6?F.L.face:F.L.face5,fq(x-w/2*Q,Q),fq(y-w/2*Q,Q),w*Q,(w>6?w:4)*Q*(w>6?1:4/5));c.globalAlpha=s.p;}
  /* extreme gravity: the falling fruit drags speed lines; it lands dead, with a puff of dust */
  if(l.df&&!dead){const[x,y,r]=l.df,k=Math.floor(t*20);c.fillStyle='#d8d8e0';for(const o of[-.55,0,.55]){const lx=fq(x+o*r,Q),n=4+((k+Math.round(o*4))%3);for(let j=0;j<n;j++)if(j%3!==2||o===0)c.fillRect(lx,fq(y-r-(j+2)*Q*1.6,Q),Q,Q*(j<n-2?2:1));}}
  for(const q of s.du){c.globalAlpha=s.p*Math.ceil((1-q.t/.55)*3)/3;c.fillStyle=q.c;c.fillRect(fq(q.x,Q),fq(q.y,Q),Q*q.s,Q*q.s);}c.globalAlpha=s.p;
  /* every merge scores at your lowest seed level: a small grey seed with its level drops out of the merge, heavy */
  for(const q of s.sd){const al=q.t<.8?1:Math.ceil((1.1-q.t)/.3*3)/3;c.globalAlpha=s.p*al;const x=fq(q.x,Q),y=fq(q.y,Q);c.fillStyle='#16161c';c.fillRect(x-Q,y-2*Q,3*Q,4*Q);c.fillRect(x,y-3*Q,Q,Q);c.fillRect(x,y+2*Q,Q,Q);c.fillStyle='#b8b8c2';c.fillRect(x,y-2*Q,Q,3*Q);c.fillStyle='#e8e8ee';c.fillRect(x,y-2*Q,Q,Q);
   if(typeof T==='function')T(c,'Lv '+q.lv,x+3*Q,y,Math.round(13*(g.K||1)),'#e8e8ee','left');}
  c.restore();},
 /* the black and white: everything drawn so far loses its colour, inside a ring that spreads out from the moon as it rises (and shrinks back
    to it when beaten, like dawn). Its edge is dithered on the boss grid. Golden fruit, and a fruit whose face just came home, keep their colour */
 grey(c,g,s){if(!s||!s.l||s.rot==null)return;const F=FXS.B_bleak,Y=F.lay(g),{Q,x0,cy}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,a=s.age,RM=Math.hypot(g.W*1.6,g.H*1.3);
  let gr=dead?(1-sm((dn-.9)/2.1))*RM:sm((a-.5)/1.9)*RM;if(gr<=0)return;gr*=s.p;const mc=cy+(s.sink+s.slump)*Q;
  c.save();c.globalCompositeOperation='saturation';c.fillStyle='#808080';
  if(gr>=RM*.999){c.setTransform(1,0,0,1,0,0);c.fillRect(0,0,c.canvas.width,c.canvas.height);}
  else{c.save();c.beginPath();c.arc(x0,mc,gr,0,7);c.clip();c.setTransform(1,0,0,1,0,0);c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore();
   /* the dithered edge: three cells deep, on the boss grid, only where it is on screen */
   const sl=Y.sl-4*Q,sr=Y.sr+4*Q,st=Y.st-4*Q,n=Math.ceil(gr*Math.PI*2/Q),ri=Math.ceil(gr/Q);
   for(let b=0;b<3;b++){const R=gr+(b+.5)*Q,th=.75-b*.25;for(let k=0;k<n;k++){const an=k/n*Math.PI*2,x=x0+Math.cos(an)*R,y=mc+Math.sin(an)*R;if(x<sl||x>sr||y<st||y>g.H+Q)continue;const i=Math.round(x/Q),j=Math.round(y/Q);if(by(i,j)<th)c.fillRect(i*Q,j*Q,Q,Q);}}}
  c.restore();
  /* gold keeps its colour: draw the golden fruit again over the grey */
  const l=s.l;if(typeof drawFruit==='function'){for(const f of(l.gd||[]))drawFruit(c,f[0],f[1],f[2],f[3],0,1);
   for(const q of s.fl){const al=Math.ceil((1-q.t/.5)*3)/3;if(al<=0)continue;c.save();c.globalAlpha=al;drawFruit(c,q.x,q.y,q.r,q.l,0,q.gd);c.restore();}}},
 /* over the HUD: the held fruit loses its colour too (unless it is golden) */
 top(c,g,s,t){if(!s.l||s.rot==null)return;const l=s.l;if(l.hx==null||l.hg)return;const F=FXS.B_bleak,Y=F.lay(g),dead=s.dnt!=null,a=s.age;
  const RM=Math.hypot(g.W*1.6,g.H*1.3),gr=(dead?(1-sm((s.dnt-.9)/2.1)):sm((a-.5)/1.9))*RM,d=Math.hypot(l.hx-Y.x0,l.hy-(Y.cy+(s.sink+s.slump)*Y.Q));if(gr<d)return;
  c.save();c.beginPath();c.arc(l.hx,l.hy,l.hr*1.12,0,7);c.clip();c.globalCompositeOperation='saturation';c.fillStyle='#808080';c.setTransform(1,0,0,1,0,0);c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore();},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null||s.rot==null)return;const F=FXS.B_bleak,Y=F.lay(g),Q=Y.Q,K=g.K||1;
  if(n==='bland'){for(let k=0;k<8;k++){const sd=k%2?1:-1;s.du.push({x:o.x+sd*o.r*.6,y:o.y+o.r*.7,vx:sd*(40+Math.random()*70)*K,vy:-(20+Math.random()*40)*K,t:Math.random()*.1,s:Math.random()<.4?2:1,c:k%3?'#8a8a94':'#c8c8d0'});}if(!RMO)A.shakeJar(1.6*K,.12);}
  if(n==='bmerge')s.sd.push({x:o.x,y:o.y,fy:o.y+26*Q,vy:-120*K,t:0,lv:o.lv});
  if(n==='bbig'){if(!s.tear)s.tear={t:0,sx:o.x<Y.x0?1:-1};s.lk=o.x<Y.x0?-1:1;s.lkT=1.6;}
  if(n==='btake'&&s.p2t!=null)s.tk.push({x:o.x,y:o.y,r:o.r,l:o.l,id:o.id,t:0});
  if(n==='bgive'){const si=s.slot.indexOf(o.id);if(si>=0){s.slot[si]=null;s.gh.push({x:o.x,y:o.y-o.r*.15,id:o.id,si,f:[o.x,o.y,o.r,o.l,o.id],gd:o.why==='gold'?1:0,t:0,T:.8,up:0});}else s.fl.push({x:o.x,y:o.y,r:o.r,l:o.l,gd:o.why==='gold'?1:0,t:0});s.tk=s.tk.filter(k=>k.id!==o.id);}}
};
})();
