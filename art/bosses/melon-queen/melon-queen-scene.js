/* The Melon Queen as Conquest: her jar scene. Loads after fx.js, boss-maestro.js (NBK) and melon-queen.js. Sets FXS.B_melon, ARENA.B_melon, BSKYB.melon and FXBD.melon.
   Reads l: p, ph, done, hx, hy, hr, q = her Watermelon in the jar {x,y,r}, mh = seconds until she lets go of it (null once it has dropped, or on a jar that was loaded), map = 1 on the run map.
   Event: mrock {x,y,r}: the rock is hers to throw. It lands MLQ.rock seconds later. */
(function(){
const M=MQN,K=NBK,{C,cl,lp,HD}=M,{grid,part,put,ell,poly,cap,chain,by,hs,bake}=K,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);},st=(v,f)=>Math.floor(v*f+.001)/f,P2=M.P;
/* timings the engine shares: hold = when her Watermelon drops, up = how high above the line she lets go (jar widths), rock = from the phase 2 roar to the rock landing, z = the closest the camera may stand, so her cape and sceptre are in view on a tall phone too */
if(typeof window!=='undefined'&&!window.MLQ)window.MLQ={hold:2.3,up:.22,rock:1.5,z:.76};
BSKYB.melon=1.2;FXBD.melon=5.2;
ARENA.B_melon={sky:['#150b2e','#c49cc4'],gr:'#22143e',wx:'petals',wn:.55,wc:['#ffffff','#e8c8ec','#ff8a94'],dk:0,jar:['#b8a4e0',.06],vg:.35};
const SKY=[['#150b2e','#1f1244','#2c1c5e','#3e2a78','#563c90','#7454a4','#9a74b4','#c49cc4','#ecc8d4'],['#1c0414','#30081e','#4a0c28','#680f30','#8a1636','#ac223a','#d03c3c','#ec6640','#fa9a50']];
const MOON=[['#8e78bc','#b4a2d8','#d8ccee','#f6f0ff','#e4daf6'],['#7a1430','#a81e34','#d8383a','#ff7a48','#f25a40']],CITY=[['#4a3680','#36265f','#24163f','#ffd98a'],['#5a1030','#400a26','#2a0618','#ffb04a']];
const F=FXS.B_melon={L:null,HY:-45,
 lay(g){const W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||ZBS,MLQ.z,H/(BSKYB.melon*W+H-l0)),wd=typeof G!=='undefined'&&G.wd?1:0,sl=wd?G.wdX0:W/2-(W/2)/z,sr=wd?G.wdX1:W/2+(W/2)/z,so=H-H/z,hb=H+(60-H)/z,Q=Math.min(fxBP(g),Math.floor((fxRim(g)-hb)/96*20)/20),x0=Math.round((g.L+g.R)/2/Q)*Q,rim=Math.round(fxRim(g)/Q)*Q,Y={Q,sl,sr,st:so,x0,rim,k:[W,H,Q,Math.round(sl),Math.round(so)].join()};if(!F.L||F.L.k!==Y.k)F.L={k:Y.k,m:new Map()};return Y;},
 p(k,fn,d){let v=F.L.m.get(k);if(v===undefined){if(d){const G=grid(...d);G.ol=C.ol;fn(G);v=bake(G);}else v=fn();F.L.m.set(k,v);if(F.L.m.size>700){const o=F.L.m.keys().next().value;F.L.m.delete(o);}}return v;},
 blit(c,b,Y,dx=0,dy=0){if(!b)return;c.imageSmoothingEnabled=false;c.drawImage(b.cv,Y.x0+(b.ax+dx)*Y.Q,Y.rim+(b.ay+dy)*Y.Q,b.w*Y.Q,b.h*Y.Q);},
 /* ---- the place: night over a city she has just taken. A pale moon the size of the throne room, her colours on every tower ---- */
 field(g,r){const Y=F.lay(g),{Q}=Y,i0=Math.floor((Y.sl-Y.x0)/Q)-2,i1=Math.ceil((Y.sr-Y.x0)/Q)+2,j0=Math.floor((Y.st-Y.rim)/Q)-2,j1=Math.ceil((g.H-Y.rim)/Q)+2,G=grid(i1-i0,j1-j0,-i0,-j0);G.ol=null;const S=SKY[r],H=-6,N=MOON[r],T=CITY[r];
  for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const u=cl((j+104)/(H+104),0,.999)*S.length,b=Math.floor(u),f=u-b;put(G,i,j,S[f>.82&&(i+j)&1?Math.min(8,b+1):b]);}
  /* stars */
  for(let k=0;k<70;k++){const x=i0+hs(k,3)*(i1-i0),y=j0+hs(k,5)*50;put(G,x,y,N[k%3===0?3:1]);if(k%9===0){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])put(G,x+a,y+b,N[0]);}}
  /* the moon, with flat seas and a soft ring */
  const mx=0,my=-52,mr=62;for(let j=j0;j<H;j++)for(let i=-90;i<90;i++){const x=i+.5-mx,y=j+.5-my,d=Math.hypot(x,y);if(d>mr+7)continue;if(d>mr+3){if((i+j)&1)put(G,i,j,N[0]);continue;}if(d>mr){put(G,i,j,N[0]);continue;}put(G,i,j,d>mr-2.5?N[1]:Math.hypot(x+7,y+7)<mr-9?N[3]:N[2]);}
  for(const[x,y,a]of[[-52,-60,5],[-46,-78,3.4],[51,-70,4.6],[54,-50,6],[-55,-38,4.4],[44,-88,3.4],[-34,-98,4.4],[58,-34,3]])ell(G,x,y,a,a*.86,(i,j,u,v)=>u+v<-.5?N[1]:N[4]);
  /* long flat clouds drawn across it */
  for(const[x,y,l]of[[-66,-30,22],[64,-42,20],[-70,-74,14],[70,-82,16]])for(let a=0;a<3;a++){const n=l-a*5;for(let i=-n;i<n;i++)if(i>-n+2&&i<n-2||(i+a)&1)put(G,x+i+a*3,y-a,a===2?S[6]:S[4+(a&1)]);}
  /* the city: a broken wall, towers with lit windows, pennants (they move in bg) */
  for(let i=i0;i<i1;i++){const h=Math.round(9+3*Math.sin(i*.11+2)+2*hs(Math.floor(i/5),2));for(let j=H-h;j<H+6;j++)put(G,i,j,T[0]);}
  const tower=(x,w,h,k)=>{for(let j=H-h;j<H+8;j++)for(let a=0;a<w;a++){if(j===H-h&&a%3===2)continue;put(G,x+a,j,a<2?T[k-1]:T[k]);}for(let q=0;q<h/9-1;q++)if(hs(x+q,7)<.75)for(const b of[0,1])put(G,x+(w>>1),H-h+5+q*8+b,T[3]);};
  for(let n=-3;n<4;n++){if(!n&&0)continue;const X=n*96;[[-70,9,26,1],[-58,7,18,1],[52,8,22,1],[64,10,30,1]].forEach(([x,w,h,k])=>tower(X+x,w,h,k));[[-64,8,14,2],[58,7,12,2]].forEach(([x,w,h,k])=>tower(X+x,w,h,k));}
  for(let j=H+2;j<j1;j++)for(let i=i0;i<i1;i++){const q=(j-H+Math.round(Math.sin(i*.09)*1.3)+90)%11;put(G,i,j,j<H+4?T[1]:q===0?T[1]:T[2]);}
  return bake(G);},
 /* one of her guards: a melon in a helmet, holding her standard. f 0..3 a small march on the spot, run: he has thrown it down and is off */
 guard(f,run,sd=1){return F.p('gd'+f+(run?1:0)+sd,G=>{const b=run?[0,-1,0,-1][f]:[0,0,-1,-1][f],leg=run?[[-5,3],[-1,-1],[4,-3],[1,1]][f]:[0,0];
   for(const s of[-1,1])P2(G,G=>cap(G,s*3,-6+b,2.2,s*3+(run?leg[s<0?0:1]:0),-1,2,()=>C.gown[1]));for(const s of[-1,1])P2(G,G=>cap(G,s*3+(run?leg[s<0?0:1]:0),-1,1.9,s*3+(run?leg[s<0?0:1]:0)+2,-1,1.7,()=>C.vel[1]));
   P2(G,G=>poly(G,[[-6,-6+b],[6,-6+b],[4.4,-17+b],[-4.4,-17+b]],(i,j)=>Math.abs(i+.5)<1.2?C.gold[2]:i<-2?C.vel[3]:i>2?C.vel[1]:C.vel[2]));
   P2(G,G=>ell(G,0,-22+b,8,7.4,(i,j,u,v)=>{const q=Math.sin(u*6.6+Math.sin(v*6)*.5);return(q>.35&&Math.abs(u)>.42?C.str:C.rind)[u+v<-.5?3:u+v>.7?0:u+v>.1?1:2];}));
   P2(G,G=>poly(G,[[-9,-24+b],[9,-24+b],[7,-31+b],[0,-34+b],[-7,-31+b]],(i,j,u)=>C.wh[u<.3?3:u<.65?2:0]));P2(G,G=>poly(G,[[-1.6,-33+b],[1.6,-33+b],[4.5,-40+b],[-1,-39+b]],C.fl[2]));
   if(run){for(const s of[-1,1]){P2(G,G=>ell(G,s*3,-21+b,2.3,2.6,C.wh[3]));put(G,s*3,-21+b,C.seed);put(G,s*3,-22+b,C.seed);}P2(G,G=>ell(G,0,-16.6+b,2.2,1.6,C.seed));}else{for(const s of[-1,1])for(let a=0;a<4;a++)put(G,s<0?-5+a:1+a,-21+b,C.seed);for(const s of[-1,1])for(let a=0;a<3;a++)put(G,s<0?-5+a+1:1+a,-20+b,a===1?C.seed:C.wh[3]);for(let a=-2;a<2;a++)put(G,a,-17+b,C.seed);}
   if(run)for(const s of[-1,1])P2(G,G=>cap(G,s*6,-14+b,1.9,s*11,-22+b-(f%2)*2,1.8,()=>C.rind[1]));else P2(G,G=>cap(G,5*sd,-13+b,1.9,8*sd,-15+b,2.1,()=>C.rind[2]));},[70,60,35,50]);},
 /* her standard: a gold pole, a white swallowtail with a slice of melon under a crown. f 0..7 the wind */
 std(f,fall=0){return F.p('sd'+f+','+fall,G=>{const a=fall*1.45,cs=Math.cos(a),sn=Math.sin(a),at=(x,y)=>[x*cs-y*sn,x*sn+y*cs],h=f/8*6.283;
   P2(G,G=>cap(G,...at(0,0),1.3,...at(0,-74),1.3,(i,j,s,n)=>C.gold[n>.2?1:2]));P2(G,G=>poly(G,[at(-3,-74),at(3,-74),at(0,-82)],C.gold[3]));P2(G,G=>cap(G,...at(-10,-70),1.2,...at(10,-70),1.2,(i,j,s)=>C.gold[s<.5?3:1]));
   P2(G,G=>{for(let j=0;j<34;j++)for(let i=-9;i<9;i++){const sw=Math.sin(j*.22-h)*(j/34)*2.2,cut=j>26?(9-Math.abs(i+.5))<0?0:(j-26)-Math.abs(i+.5)*.9:0;if(cut>0)continue;const p=at(i+.5+sw,-69+j),q=Math.sin(i*.5+j*.12-h);let k=q>.55?1:q<-.7?3:2;const x=i+.5,y=j-15;let col=C.wh[k];if(Math.abs(x)>7.6)col=C.gold[k>1?2:1];const d=Math.hypot(x,y);if(y>=0&&d<6)col=d>5?C.gst[1]:d>4.2?C.wh[3]:(Math.abs(Math.abs(x)-1.6)<.6&&y>1&&y<2.4)?C.seed:C.fl[2];if(y<-1&&y>-7&&Math.abs(x)<5&&(y>-4||Math.abs(Math.abs(x)-2.5)>1.4&&(Math.abs(x)<1.2||Math.abs(x)>3.8)))col=C.gold[k>1?2:1];put(G,p[0],p[1],col);if(fall)put(G,p[0]+1,p[1],col);}});},[200,120,100,96]);},

 /* ---- the throne. u 0..1 how far the arrows are out, h hot ---- */
 throne(u){return F.p('th'+u,G=>{M.arrows(G,k=>cl(u*2.2-Math.abs(k)*.24,0,1)*(1+.12*Math.sin(cl(u*2.2-Math.abs(k)*.24,0,1)*Math.PI)));M.arch(G);},[150,120,75,108]);},
 body(f,y1=130){return F.p('bd'+f+','+y1,G=>{M.collar(G);M.cape(G,{sw:f*Math.PI/2,y1});M.bodice(G);},[160,236,80,80]);},
 HB:[90,90,45,92],
 head(o){const k='hd'+[o.x||0,o.a||0,o.s||1,o.mw==null?'':o.mw,o.mo||'',o.op||0,o.bg||0].join();return F.p(k,G=>{const q={...o,y:F.HY};M.head(G,q);if(o.mw!=null)M.maw(G,{...q,op:o.mw});else M.mouth(G,q);},[90,80,45,85]);},
 face(o){const k='fc'+[o.x||0,o.a||0,o.s||1,o.lid,o.lk,o.mad||0,o.big||0,o.br==null?1:o.br].join();return F.p(k,G=>{const q={...o,y:F.HY};M.eyes(G,q);M.brows(G,q);},[90,80,45,85]);},
 crown(o){return F.p('cr'+[o.x||0,o.a||0,o.s||1,o.hot||0].join(),G=>M.crown(G,{...o,y:F.HY}),[90,90,45,108]);},
 /* an arm: shoulder, elbow by reach, long glove, hand. s -1 left, 1 right. kind: rim, fist, palm, open */
 SH:[30,-15],
 arm(s,hx,hy,kind,o={}){hx=Math.round(hx);hy=Math.round(hy);const k='ar'+[s,hx,hy,kind,o.f==null?-1:o.f,o.claw||0,o.a||0,o.dy||0].join();return F.p(k,G=>{const S=[s*F.SH[0],F.SH[1]+(o.dy||0)],wr=kind==='rim'?[hx+s*3,hy-3]:kind==='palm'?[hx+s*6,hy+1]:[hx,hy+(kind==='open'?2:1)],dx=wr[0]-S[0],dy=wr[1]-S[1],d=Math.hypot(dx,dy)||1,L=Math.max(19,d/2+.5),h=Math.sqrt(Math.max(0,L*L-d*d/4)),mx=S[0]+dx/2,my=S[1]+dy/2,px=s*50-mx,py=-4-my,pl=Math.hypot(px,py)||1,E=kind==='fist'&&s>0?[40,-3]:[mx+px/pl*h,my+py/pl*h] /* the elbow always bends toward the same spot beside her, so it never flips */;
   M.sleeve(G,S,E);M.glove(G,E,wr);if(kind==='rim')M.handRim(G,hx,hy,-s,o.f==null?-1:o.f,o);else if(kind==='fist')M.fist(G,hx,hy,-s,o);else if(kind==='palm')M.palm(G,hx,hy,s,o);else M.open(G,hx,hy,s,o.a||0,o);},[100,150,s<0?80:20,108]);},
 scep(x,y,h){return F.p('sc'+[x,y,h||0],G=>M.sceptre(G,x+4.6,y+17,x-6.4,y-39,{hot:h}),[60,110,85,100]);},

 half(h,n){return F.p('hf'+h+n,G=>{const u=n/14,o={y:0,x:0,a:h*u*1.15,half:h,mo:'oh',big:1,lid:0,lk:[0,.4]};M.head(G,o);M.mouth(G,o);M.eyes(G,o);if(u>.05)M.cut(G,{...o,w:2+17*Math.min(1,u*2)});},[90,90,45,45]);},
 crackd(n,j){return F.p('ck'+n+j,G=>{const o={y:F.HY,mo:'oh',big:1,lid:0,lk:[j?.5:-.5,.3]};M.head(G,o);M.mouth(G,o);M.eyes(G,o);M.brows(G,o);if(n)M.crack(G,{...o,u:n/6});},[90,80,45,85]);},
 loose(n){return F.p('lc'+n,G=>{const a=n/12*6.283;M.crown(G,{x:-27*Math.sin(a),y:27*Math.cos(a),a});},[60,60,30,30]);},
 glint(n){return F.p('gl'+n,G=>{const l=[2,5,7,4][n];for(let k=-l;k<=l;k++){const w=Math.abs(k)<l*.4?1:0;for(let q=-w;q<=w;q++){put(G,k,q,'#ffffff');put(G,q,k,'#ffffff');}}for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])for(let q=1;q<l*.45;q++)put(G,a*q,b*q,'#fff6c0');},[20,20,10,10]);},
 hem(){return F.p('hem',G=>{for(const s of[-1,1])P2(G,G=>{for(let a=0;a<19;a++)for(let j=0;j<4;j++)put(G,s<0?-50-a:49+a,j,C.gold[j===0?3:j===3?1:2]);});},[150,12,75,4]);},

 /* ---- time. Every mode is a function of its own clock, so a coming moment can be drawn ahead of time ---- */
 IN:3.5,P2T:2.05,LEAN:4.8,TAP:1.05,ROAR:1.25,
 REST:{R:[27,0],L:[-50,-14]},
 mode(s,m){s.mo=m;s.mt=0;s.q={};s.r0=s.R?[s.R[0],s.R[1]]:null;s.l0=s.Lh?[s.Lh[0],s.Lh[1]]:null;},
 /* where everything is, s.mt seconds into the mode. dy the throne's rise, br breath, h the head, R and L the hands [x,y,kind,extra], u the arrows, y1 how far the cape has unrolled, gd the guards, mel her Watermelon, gl a glint */
 pose(s,g,t){const l=s.l,m=s.mo||'idle',k=st(s.mt||0,24),T=RMO?0:t,p2=s.p2on?1:0,by2=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
  const w=RMO?0:Math.floor(T*(p2?3.4:2.2))%4,br=w>1?-1:0,lx=s.lx||0,o={u:1,dy:0,br,hy:br,f:RMO?0:Math.floor(T*2)%4,fg:-1,y1:1,gd:0,sy:0,gl:0,sc:1,mel:null,R:[...F.REST.R,'rim'],L:[...F.REST.L,'fist'],h:null};
  const H=q=>({x:0,a:0,s:p2?1.1:1,lid:p2?.2:.42,lk:[Math.round(lx*2)/2,0],mo:'smirk',mad:p2,hot:p2,...q}),nod=Math.round(lx*2)*.03,bl=s.bl>0?(s.bl>.24||s.bl<.08?.7:1):null;
  o.h=H({a:nod,...(p2?{mw:[.55,.65,.72,.62][w]}:{})});if(bl!=null)o.h.lid=bl;
  if(s.dr>=0&&m==='idle'){const n=Math.floor(s.dr/.085)%6;o.fg=n<4?3-n:-1;}
  if(m==='in'){const hold=s.hold,r=cl((k-.08)/.62,0,1);o.dy=Math.round(r<1?118*Math.pow(1-r,2)-5*Math.sin(r*Math.PI)*r:k<.8?-4:k<.88?2:0);o.br=0;o.hy=0;o.u=cl((k-.86)/.5,0,1);o.y1=cl((k-1)/.42,0,1);o.gd=Math.round(44*(1-sm(.15,.5,k)));o.sc=0;
   const y=hold?lp(-45,-20,sm(1.4,1.66,k)):0;
   if(hold&&k<MLQ.hold){o.mel=y;const f=k>1.05&&k<1.4?Math.floor((k-1.05)/.085)%4:-1;o.R=[28,y+2,'palm',f];o.L=[-28,y+2,'palm',f];const e=k<1.7?0:k<1.9?-1:k<2.1?1:0;o.h=H({lid:k<1.62?.42:k<2.14?.1:.42,lk:[e,k>2.1?.6:0],a:e*.03});}
   else{const a=hold?MLQ.hold:1.1,u=sm(a,a+.32,k),fr=hold?[28,-18]:[36,-8],v=sm(a+.25,a+.6,k),d=[-54,16],z=k-a;o.R=[...by2(fr,F.REST.R,u),u<.8?'open':'rim'];o.R[1]-=Math.sin(u*Math.PI)*8;o.L=v<=0?[...by2([-fr[0],fr[1]],d,u),'open']:[...by2(d,F.REST.L,v),'fist'];o.sc=v>0?1:0;o.sy=v>0?Math.round(30*(1-v)):0;
    o.h=H({mo:z>.45&&z<1.05?'grin':'smirk',lk:[z<.5?0:Math.round(lx*2)/2,z<.5?.8:0],lid:z<.5?.5:.42});if(z>.5&&z<.86)o.gl=1+Math.floor((z-.5)/.09);}}
  else if(m==='lean'){const E=F.LEAN,u=sm(0,.5,k)*(1-sm(E-.5,E,k)),z=k>.5&&k<E-.5;o.R=[...by2(F.REST.R,[24,-24],u),u<.12?'rim':'fist'];o.h=H({a:Math.round(u*4)*.035+(u<.3?nod*(1-u):0),x:Math.round(u),lid:z?(k>2.6&&k<3.1?.95:.56):.46,lk:z?[k<1.6?-1:k<2.6?0:-1,-.2]:[0,0],mo:z?'pout':'smirk'});if(z)o.R[1]+=br;}
  else if(m==='tap'){o.L[1]+=Math.round(k<.3?-7*sm(0,.3,k):k<.4?-7:k<.46?0:k<.56?-1:0);if(k>=.46&&k<.82)o.gl=-1-Math.floor((k-.46)/.09);if(k>.46&&k<.72)o.gd=-Math.round(5*Math.sin((k-.46)/.26*Math.PI));if(k>.42&&k<.9&&!p2){o.h.mo='grin';o.h.lid=.6;}}
  else if(m==='p2'){const R0=s.r0||F.REST.R,L0=s.l0||F.REST.L,tk=s.rock?1:0,tear=k<.32?0:k<.5?(k-.32)/.18:k<1?1:k<1.3?.8:.62,sh=k<.62&&!RMO?(Math.floor(k*24)%2?1:-1):0;o.br=0;o.hy=k>.42&&k<.95?-3:0;
   o.h=k<.3?{x:sh,a:0,s:1,lid:k<.12?.1:.24,lk:[0,0],mo:'pout',mad:k>.12?1:0,hot:k>.2?1:0}:{x:sh,a:k<1?0:k<1.12?.07:k<1.4?-.07:0,s:k<.38?1.04:1.1,lid:k<1?.05:.2,lk:[0,k>1.1?.6:0],mad:1,hot:1,mw:Math.round((.1+.9*tear)*20)/20};
   const A=[56,8],B=[41,-56],W1=[46,-62],Z=[24,-36];
   if(!tk){const u=sm(.2,.4,k)*(1-sm(.9,1.1,k));o.R=[...by2(F.REST.R,[40,-34],u),u<.1?'rim':'open'];}
   else o.R=k<.5?[...by2(R0,A,sm(.12,.5,k)),'open',0]:k<.95?[...by2(A,B,sm(.5,.92,k)),'open',.12]:k<1.1?[...by2(B,W1,sm(.95,1.08,k)),'open',.3]:k<1.26?[...by2(W1,Z,sm(1.1,1.24,k)),'open',-1]:k<1.66?[...by2(Z,F.REST.R,sm(1.32,1.62,k)),k<1.56?'open':'rim',-1]:[...F.REST.R,'rim'];
   const v=sm(0,.35,k);o.L=[...by2(L0,F.REST.L,v),'fist'];if(L0[0]>-40)o.sc=v>.6?1:0;if(tk&&k>=.5&&k<1.2)o.rk=1;}
  else if(m==='roar'){const u=k<.2?sm(0,.2,k):k<.85?1:1-sm(.85,1.2,k),j=k>.2&&k<.85&&!RMO?Math.floor(k*24)%2:0;o.hy=-Math.round(3*u);o.h=H({a:0,x:j,mw:Math.round((.62+.38*u)*20)/20,lid:Math.round((.2-.15*u)*20)/20,lk:[0,0]});}
  return o;},

 /* ---- drawing ---- */
 low(c,g,s,o,Y,t){const wd=typeof G!=='undefined'&&G.wd?2:1,run=s.gr>0,fl=s.fall?Math.round(cl(s.fall,0,1)*6)/6:0;
  for(const sd of[-1,1]){if(fl<1)F.blit(c,F.std(fl||RMO?0:Math.floor(t*7+(sd>0?4:0))%8,fl*sd),Y,sd*68,16+Math.max(0,o.gd));const X=sd*(60+(s.gr||0)*30*(1+.1*sd));if(Math.abs(X)<120*wd)F.blit(c,F.guard(RMO?0:Math.floor(t*(run?12:3)+(sd>0?2:0))%4,run,sd),Y,Math.round(X),14+o.gd);}},
 /* under the rim: the place, her guards, her cape down both sides of the jar. Over the rim: bg */
 bg0(c,g,s,t){if(s.l&&s.l.map)return;const Y=F.lay(g),u=s.red||0,o=F.now(s,g,t);F.blit(c,F.p('f0',()=>F.field(g,0)),Y);if(u>0){const a=c.globalAlpha;c.globalAlpha=a*u;F.blit(c,F.p('f1',()=>F.field(g,1)),Y);c.globalAlpha=a;}
  c.save();c.beginPath();c.rect(Y.sl-40,Y.rim,Y.sr-Y.sl+80,g.H-Y.rim+40);c.clip();F.low(c,g,s,o,Y,t);if(o.y1>0&&!o.gone){const n=Math.round(o.y1*124);c.save();if(o.y1<1){c.beginPath();c.rect(Y.sl-40,Y.rim,Y.sr-Y.sl+80,n*Y.Q);c.clip();}F.blit(c,F.body(o.f),Y,0,o.dy);c.restore();if(o.y1<1)F.blit(c,F.hem(),Y,0,n);}c.restore();},
 bg(c,g,s,t){const Y=F.lay(g),o=F.now(s,g,t);if(!s.l.map)F.low(c,g,s,o,Y,t);if(o.gone)return;
  F.blit(c,F.throne(Math.round(o.u*16)/16),Y,0,o.dy);F.blit(c,F.body(o.f),Y,0,o.dy+o.br);if(o.hv){F.blit(c,F.p('nk',G=>{P2(G,G=>cap(G,0,-20,6,0,-26,6,(i,j,s,n)=>C.rind[n>.3?0:n<-.4?2:1]));P2(G,G=>ell(G,0,-28,7,3.4,(i,j,u,v)=>{const d=Math.hypot(u,v);return d>.8?C.wh[3]:u<-.1&&v<0?C.fl[3]:C.fl[2];}));},[40,40,20,38]),Y,0,o.dy);return;}const h=o.h,y=o.dy+o.hy;
  if(o.ck!=null){F.blit(c,F.crackd(o.ck,o.cj),Y,o.cx||0,y);if(!o.nc)F.blit(c,F.crown({}),Y,o.cx||0,y);return;}
  F.blit(c,F.head(h),Y,0,y);F.blit(c,F.face(h),Y,0,y);if(!o.nc)F.blit(c,F.crown(h),Y,0,y);},
 now(s,g,t){return s.dnt!=null&&s.mo==='dead'?F.dying(s,g,t):F.pose(s,g,t);},
 hand(c,Y,o,s,sd){const a=sd<0?o.L:o.R;if(!a)return;const[x,y,k,v]=a,p2=s.p2on||s.mo==='p2'&&s.mt>.34?1:0,cw=k==='rim'||k==='open'?p2:0;F.blit(c,F.arm(sd,x,y,k,k==='rim'?{f:o.fg,claw:cw,dy:o.br}:k==='palm'?{f:v,dy:o.br}:k==='open'?{a:Math.round((v||0)*5)/5*sd,claw:cw,dy:o.br}:{dy:o.br}),Y,0,o.dy);},
 front(c,g,s,t){const Y=F.lay(g),{Q}=Y,o=F.now(s,g,t),X=i=>Y.x0+i*Q,Z=j=>Y.rim+j*Q,over=d=>{c.beginPath();c.rect(Y.sl-40,Y.st-40,Y.sr-Y.sl+80,Y.rim+d*Q-Y.st+40);c.clip();};
  if(o.hv>0){const u=o.hv,n=Math.min(14,Math.round(u*14));for(const h of[-1,1])F.blit(c,F.half(h,n),Y,Math.round(h*(2+u*34)),Math.round(F.HY-14*Math.sin(Math.min(1,u*1.6)*Math.PI*.6)+u*u*120));}
  if(!o.gone){const hot=s.p2on||s.mo==='p2'&&s.mt>.3?1:0;
   if(o.sc){const f=o.sf||0;if(f)F.blit(c,F.p('sx'+f+hot,G=>{const a=f*.16,L=56;M.sceptre(G,-46,3,-46-Math.sin(.2+a)*L,3-Math.cos(.2+a)*L,{hot});},[150,130,140,80]),Y,0,Math.round(f*f*1.6));else F.blit(c,F.scep(Math.round(o.L[0]),Math.round(o.L[1]),hot),Y,0,o.sy);}
   if(o.mel!=null){c.save();if(o.dy>0)over(0);drawFruit(c,(g.L+g.R)/2,Z(o.mel+o.dy),FRUIT[10][1]*g.W,10,'');c.restore();}
   if(o.rk&&s.rock){const r=s.rock.r;drawStone(c,X(o.R[0]+Math.sin(o.R[3]||0)*8),Z(o.R[1]-7)-r*.92,r);}
   c.save();if(o.dy>0)over(0);F.hand(c,Y,o,s,-1);F.hand(c,Y,o,s,1);c.restore();
   if(o.gl>0)F.blit(c,F.glint(Math.min(3,o.gl-1)),Y,-12,-76);if(o.gl<0)F.blit(c,F.glint(Math.min(3,-o.gl-1)),Y,-57,-58);}
  /* her crown once it is off */
  if(s.lc){const q=s.lc,b=F.loose(((Math.round(q.a)%12)+12)%12);if(b){c.imageSmoothingEnabled=false;c.drawImage(b.cv,fq(q.x,Q)+b.ax*Q,fq(q.y,Q)+b.ay*Q,b.w*Q,b.h*Q);}}
  if(o.fl){c.save();over(0);F.blit(c,F.p('fg'+o.fl[1]+','+o.fl[2],G=>M.flag(G,o.fl[1]*.12,o.fl[2]),[100,100,50,66]),Y,8,o.fl[0]);c.restore();}},
 /* ---- beaten: she stares, the crown leaves, a crack runs down her, she falls open like a cut melon. The guards drop her colours and run, the throne goes down, a glove comes up with a white flag ---- */
 dying(s,g,t){const d=st(s.dnt,24),o={u:1,dy:0,br:0,hy:0,f:0,fg:-1,y1:1,gd:0,sy:0,gl:0,sc:1,sf:0,mel:null,nc:1,h:null},j=RMO?0:Math.floor(d*24)%2,up=sm(0,.18,d);
  o.R=[lp(27,37,up),lp(0,-38,up),'open',.25];o.L=[lp(-50,-39,up),lp(-14,-38,up),'open',.25];o.sf=Math.min(8,Math.max(d>.05?1:0,Math.floor((d-.05)/.05)));if(o.sf>=8)o.sc=0;if(d<.1)o.nc=0;
  if(d<1.45){o.ck=d<.5?0:Math.min(6,1+Math.floor((d-.5)/.14));o.cj=Math.floor(d*9)%2;o.cx=(d<.2||d>.5)&&!RMO?(j?1:-1):0;}
  else{const u=(d-1.45)/.95,v=sm(1.5,1.85,d);o.hv=u>=1?-1:cl(u,.001,1);o.R=[lp(37,40,v),lp(-38,-11,v),'open',lp(.25,2.3,v)];o.L=[lp(-39,-40,v),lp(-38,-11,v),'open',lp(.25,2.3,v)];}
  o.u=1-cl((d-1.7)/.4,0,1);o.dy=d<2?0:Math.round(125*Math.pow(cl((d-2)/1.05,0,1),1.7));if(d>=3.05)o.gone=1;
  if(d>3.2){const r=1-Math.pow(1-cl((d-3.2)/.25,0,1),2);o.fl=[Math.round(52*(1-r)),d>3.45&&!RMO?Math.round(Math.sin((d-3.45)*7)*3):0,RMO?0:Math.floor(d*9)%4];}
  return o;},

 /* pictures she will need, one at a time while she only sits there, so a move never has to stop to be drawn */
 NUL:(()=>{const n=()=>{};return new Proxy({},{get:(o,k)=>k in o?o[k]:n,set:(o,k,v)=>{o[k]=v;return true;}});})(),
 jobs(s,g,p2){const J=[],at=o=>J.push(()=>{const q={...s,dnt:null,bl:0,dr:-1,lc:null,...o};F.bg(F.NUL,g,q,0);F.front(F.NUL,g,q,0);}),run=(m,E,o={})=>{for(let k=0;k<E;k+=1/24)at({mo:m,mt:k+.001,...o});};
  for(let f=0;f<4;f++)J.push(()=>F.body(f));for(const x of[-1,-.5,0,.5,1])for(const b of[0,.2,.3])at({mo:'idle',lx:x,bl:b});for(let k=0;k<8;k++)J.push(()=>F.std(k,0));for(const b of[0,-1])for(let k=0;k<4;k++)J.push(()=>F.arm(1,27,0,'rim',{f:k,claw:p2,dy:b}));
  if(!p2){run('tap',F.TAP);run('lean',F.LEAN);J.push(()=>F.p('f1',()=>F.field(g,1)));run('p2',F.P2T,{r0:F.REST.R,l0:F.REST.L,rock:{x:0,y:0,r:20}});}
  else{run('roar',F.ROAR);for(let k=0;k<12;k++)J.push(()=>F.loose(k));for(let n=0;n<7;n++)for(const j of[0,1])J.push(()=>F.crackd(n,j));for(let n=0;n<=14;n++)for(const h of[-1,1])J.push(()=>F.half(h,n));for(let d=0;d<4.6;d+=1/12)J.push(()=>{const q={...s,mo:'dead',dnt:d,lc:null};F.bg(F.NUL,g,q,0);F.front(F.NUL,g,q,0);});}
  return J;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,Y=F.lay(g),{Q,x0,rim}=Y,dead=s.dnt!=null,R=(a,b)=>a+Math.random()*(b-a),shake=(a,d)=>{if(!RMO&&!l.map)A.shakeJar(a*(g.K||1),d);},W=(i,j)=>[x0+i*Q,rim+j*Q];
  if(s.age<=dt*1.01||!s.mo){Object.assign(s,{hold:l.mh!=null,p2on:0,red:0,rock:null,lc:null,gr:0,fall:0,lx:0,bl:0,bk:2,dr:-1,dn:3,nl:R(6,9),nt:R(9,13),nr:R(5,8),ld:0,R:null,Lh:null,job:null});F.mode(s,l.map?'idle':'in');if(l.map)s.age=9;}
  s.mt+=dt;const m=s.mo,k=s.mt,at=(n,T,fn)=>{if(k>=T&&!s.q[n]){s.q[n]=1;if(k<T+.4)fn();}};
  if(!l.map&&!dead){if(!s.job||s.jp!==s.p2on){s.jp=s.p2on;s.job=F.jobs(s,g,s.p2on);}if(m!=='p2'&&m!=='in'&&s.job.length&&(s.jt=(s.jt||0)+1)%3===0){const n=F.L.m.size;for(let q=0;q<8&&s.job.length&&F.L.m.size===n;q++)s.job.shift()();}}
  s.lx+=(cl(((l.hx!=null?l.hx:x0)-x0)/(g.W*.36),-1,1)-s.lx)*Math.min(1,dt*5);
  if(s.bl>0)s.bl-=dt;else if((s.bk-=dt)<=0){s.bl=.32;s.bk=R(2.4,5.5);}
  /* her Watermelon lands */
  if(l.q&&!s.ld&&l.q.y+l.q.r>g.bot-8){s.ld=1;if(s.hold||s.age<3){shake(7,.4);for(const q of[-.6,.6])A.burst(l.q.x+l.q.r*q,g.bot-4,['#93dc4c','#ffffff','#e8c8ec'],8,{v:120,vy:-60,s:2});}}
  if(dead){if(m!=='dead')F.mode(s,'dead');const d=s.dnt,D=(n,T,fn)=>{if(d>=T&&!s.q[n]){s.q[n]=1;fn();}};if(d>1.5)s.red=Math.max(0,s.red-dt*.9);
   D('hit',.02,()=>shake(6,.35));D('cr',.1,()=>{const p=W(0,F.HY-28);s.lc={x:p[0],y:p[1],vx:135,vy:-330,a:0,va:9};A.burst(p[0],p[1],[C.gold[3],C.gold[2],'#ffffff'],14,{v:220,T:.6,s:2});});
   D('c1',.5,()=>shake(3,.9));if(d>.5&&d<1.45&&!RMO&&Math.random()<dt*26){const p=W(R(-6,6),F.HY+R(-18,16));A.add({k:'sq',x:p[0],y:p[1],vx:R(-90,90),vy:-R(20,140),g:520,T:R(.4,.7),col:[C.fl[2],C.fl[3],C.seed][Math.random()*3|0],s:2});}
   D('open',1.45,()=>{shake(10,.6);const p=W(0,F.HY);A.burst(p[0],p[1],[C.fl[2],C.fl[1],C.fl[3],C.seed,C.wh[3]],46,{v:380,vy:-90,T:1,s:3,w:20*Q});A.burst(p[0],p[1],[C.seed],22,{v:300,vy:-140,T:1.1,s:2});});
   if(d>1.3)s.fall=Math.min(1,(d-1.3)/.5);if(d>1.55)s.gr=d-1.55;D('arr',1.7,()=>shake(3,.3));D('dn',2.05,()=>shake(5,1));
   if(d>2.05&&d<3.05&&!RMO&&Math.random()<dt*40)A.add({k:'sq',x:x0+R(-44,44)*Q,y:rim-R(0,4)*Q,vx:R(-60,60),vy:-R(30,110),g:420,T:R(.4,.7),col:[C.gold[2],C.gold[3],C.vel[2],C.wh[2]][Math.random()*4|0],s:2});
   if(s.lc){const q=s.lc,fl=g.bot-15*Q;q.vy+=640*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;if(q.y>fl){q.y=fl;if(q.vy>60)shake(2,.12);q.vy=-q.vy*.38;q.vx*=.6;q.va*=.45;if(Math.abs(q.vy)<50){q.vy=0;q.va=0;q.a+=(Math.round(q.a/12)*12-q.a)*Math.min(1,dt*14);}}if(q.x>g.R-21*Q){q.x=g.R-21*Q;q.vx=-q.vx*.6;}}
   return;}
  /* phase 2 waits until she has let go of her Watermelon */
  if(l.ph>1&&!s.p2on&&m!=='p2'&&!(m==='in'&&s.age<(s.hold?MLQ.hold+.05:.9))){F.mode(s,'p2');s.dr=-1;}
  if(s.mo==='in'){at('slam',.8,()=>{shake(8,.45);for(const q of[-44,44])A.burst(x0+q*Q,rim,[C.gold[2],C.gold[3],'#ffffff'],10,{v:180,vy:-90,s:2});});at('ar',.95,()=>shake(2,.4));if(k>=F.IN)F.mode(s,'idle');}
  else if(s.mo==='p2'){const z=s.mt,a2=(n,T,fn)=>{if(z>=T&&!s.q[n]){s.q[n]=1;fn();}};if(z>.3)s.red=Math.min(1,s.red+dt*3);
   a2('tear',.34,()=>{shake(10,.6);const p=W(0,F.HY+10);A.burst(p[0],p[1],[C.seed,C.fl[1],C.fl[2],C.wh[3]],34,{v:320,T:.8,s:2,w:30*Q});});
   if(s.rock)a2('th',1.2,()=>{const o=F.pose(s,g,0),h=s.rock,x=x0+(o.R[0]-6)*Q,y=rim+(o.R[1]-8)*Q-h.r*.92,T=Math.max(.1,MLQ.rock-1.2);A.add({k:'fn',x,y,vx:(h.x-x)/T,vy:(h.y-y-.5*900*T*T)/T,g:900,T,fa:1,d:(c,q)=>drawStone(c,q.x,q.y,h.r),end:B=>{B.burst(h.x,h.y,['#c9c4d8','#8a8398','#5f586e'],16,{v:190,T:.6,s:2});shake(6,.3);}});});
   a2('grip',1.6,()=>{shake(4,.25);A.burst(x0+27*Q,rim,['#ffffff',C.gold[3]],8,{v:110,vy:-70,s:2});});if(z>=F.P2T){s.p2on=1;s.red=1;s.rock=null;F.mode(s,'idle');}}
  else if(s.mo==='roar'){at('r',.2,()=>{shake(4,.6);const p=W(0,F.HY+12);A.burst(p[0],p[1],[C.seed,C.fl[2]],16,{v:300,vy:40,T:.7,s:2,w:22*Q});});if(k>=F.ROAR)F.mode(s,'idle');}
  else if(s.mo==='tap'){at('t',.46,()=>{shake(2.5,.18);A.burst(x0-46*Q,rim,[C.gold[3],'#ffffff'],7,{v:120,vy:-60,s:2});});if(k>=F.TAP)F.mode(s,'idle');}
  else if(s.mo==='lean'){if(k>=F.LEAN)F.mode(s,'idle');}
  else if(!l.map){/* idle: she drums her fingers, leans on her fist when you take too long, raps the sceptre. Torn open, she roars */
   if(s.dr>=0){s.dr+=dt;if(s.dr>1.02)s.dr=-1;}else if((s.dn-=dt)<=0){s.dr=0;s.dn=R(3.5,6.5);}
   s.nl-=dt;s.nt-=dt;s.nr-=dt;if(s.dr<0){if(s.p2on&&s.nr<=0){F.mode(s,'roar');s.nr=R(6,10);}else if(s.nt<=0){F.mode(s,'tap');s.nt=R(9,14);}else if(!s.p2on&&s.nl<=0){F.mode(s,'lean');s.nl=R(13,19);}}
   if(s.p2on&&!RMO&&Math.random()<dt*2.2){const p=W(R(-14,14),F.HY+20);A.add({k:'sq',x:p[0],y:p[1],vx:0,vy:20,g:500,T:.7,col:C.fl[1+(Math.random()*2|0)],s:2});}}
  {const o=F.pose(s,g,0);s.R=o.R;s.Lh=o.L;}},
 ev(s,n,o={},A,g){if(n!=='mrock'||!s.l.p||s.dnt!=null||s.p2on||s.mo==='p2'&&s.mt>.1)return;s.rock={x:o.x,y:o.y,r:o.r};}};
/* inside the jar: her throne room, pale, with her two banners and the carpet, as before but in the colours of the night */
F.back=function(c,g,s,t){const u=fxArU(s);if(u<=0||s.l.map)return;F.lay(g);const P=g.P,w=Math.ceil((g.R-g.L)/P),h=Math.ceil((g.bot-g.top)/P),cv=F.p('tr'+w+','+h,()=>{const G=grid(w,h,0,0);G.ol=null;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const r=Math.floor(j/9),e=j%9===0||(i+(r%2)*8)%16===0;put(G,i,j,e?'#b4a4d8':j%9===1?'#f2ecfc':'#e0d6f2');}
  const bw=Math.floor(w*.17),bh=Math.floor(h*.4);for(const q of[0,1]){const b0=q?w-7-bw:7;for(let i=-2;i<bw+2;i++){put(G,b0+i,3,C.gold[2]);put(G,b0+i,4,C.gold[1]);}for(let j=5;j<5+bh;j++)for(let i=0;i<bw;i++){const cu=j-(5+bh-bw/2);if(cu>0&&Math.abs(i-(bw-1)/2)<cu)continue;put(G,b0+i,j,i<2||i>bw-3?C.gold[2]:i===2||i===bw-3?C.vel[1]:C.vel[3]);}ell(G,b0+bw/2,5+bh*.4,bw*.3,bw*.3,(i,j,a,b)=>{if(b<0)return null;const d=Math.hypot(a,b);return d>.86?C.str[3]:d>.7?C.wh[3]:(i*3+j*5)%7===0?C.seed:C.fl[2];});}
  const ch=Math.floor(h*.2);for(let j=0;j<ch;j++){const hw=Math.round(w*(.15+.12*j/ch));for(let i=-hw;i<hw;i++)put(G,(w>>1)+i,h-ch+j,Math.abs(i)>hw-3?C.gold[2]:C.vel[3]);}return bake(G);});
 c.save();c.globalAlpha=Math.ceil(u*3)/3*.28;c.imageSmoothingEnabled=false;c.drawImage(cv.cv,g.L,g.top,w*P,h*P);c.restore();};
FXFR.add('B_melon');
})();
