/* Overripe boss scene: Anansi, the Collector. NOT wired into the game yet: see anansi-notes.md (engine, core.js, sw.js, index.html).
   Load after fx.js and art/bosses/anansi.js. It replaces the Collector's arena (ARENA.B_collect), its scene (FXS.B_collect) and FXBD.collect.
   Who he is: Kwaku Anansi, the spider of the old West African tales, who bought every story in the world from Nyame the sky god by
   catching Onini the python, the Mmoboro hornets and Osebo the leopard. Clever, vain, greedy, always laughing at his own tricks.
   Here he collects fruit the way he collected stories: the fruit he wants hangs in a silk cocoon in his hand, a dark shape until you make it.
   He changes as his health runs down (health = what is left of the jar's target):
     form 1, full health: a tall, slender trickster with four arms, a woven cap and a storyteller's stole. Two hands grip the rim and drum on it.
     form 2, phase 2 (half way): his lower arms stretch into legs, three more pairs grow out, a striped abdomen swells up behind him:
       a man's body on a spider's.
     form 3, the last quarter: he spins himself into a cocoon, it swells, splits, and the great spider climbs out, cap still on its head.
   His habits: his eyes and his lean follow the fruit you hold. He blinks, drums his fingers, rubs his hands together when he schemes,
   throws his head back and laughs at his own cleverness, covets your biggest fruit (points at it, eyes wide), and hugs the cocoon
   when you finally make the fruit he wants. Beaten, he shrieks, the stories burst out of their cocoons and float home to the sky,
   and he does what Anansi always does: he runs. Up his own thread and away.
   His forest: Nyame's starry sky, a giant kapok tree with its web, story cocoons hanging from the branch, and the captives of his tale:
   Onini the python on the branch (it draws back when he looks its way), the hornets round their gourd, Osebo's eyes in the ferns.
   Live state (engine fxLv): B_collect:{p,ph,done,hx,hy,hr,l,got,big,hp}
     l      the size he wants (6 Pear, 7 Pineapple); got 1 once made; big {x,y,r,l} the biggest fruit in the jar
     hp     NEW: 1 - jar score / target (form 3 at 0.25 or less). Without it he never takes form 3.
   Smooth like the Kraken: no fixed frames. Every frame his body is stamped on the boss grid from curves that ease between poses. */
(function(){
if(typeof FXS==='undefined'||typeof ANS==='undefined')return;
const S=ANS,MM=S.M;
ARENA.B_collect={sky:['#05071a','#1a1438'],gr:'#07080e',wx:'dust',wn:.55,wc:['#e4ff74','#8ee05a'],dk:.12,jar:['#2c3a62',.07],vg:.62};
if(typeof FXBD!=='undefined')FXBD.collect=4.2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},L=(a,b,u)=>a+(b-a)*u,
 LP=(a,b,u)=>a.map((p,k)=>[L(p[0],b[k][0],u),L(p[1],b[k][1],u)]),
 bk=u=>{u=cl(u,0,1);const c1=1.7,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);},hs=S.hs,pulse=(T,d)=>T==null?0:Math.sin(Math.PI*cl(T/d,0,1));
/* part ids: each its own group of 8, so a part drawn over another gets a dark line where it overlaps */
const P_L4=8,P_L3=16,P_L2=24,P_AB=32,P_CT=40,P_L1=48,P_TO=56,P_AL=64,P_HD=72,P_CAP=80,P_AR=88,P_CO=96,P_WR=104,P_TH=120;
/* form 2 and form 3 leg rests, one side (x to the right, y up is negative), in cells from the jar's centre at the rim */
const LEG2=[[[8,-6],[23,-26],[31,-12],[33,1]],[[11,-7],[33,-34],[45,-16],[47,1]],[[11,-9],[40,-38],[56,-14],[55,20]],[[10,-11],[38,-46],[60,-24],[58,50]]];
const LEG3=[[[8,-17],[26,-40],[38,-19],[38,1]],[[12,-20],[40,-50],[55,-24],[56,8]],[[13,-23],[47,-54],[63,-20],[60,34]],[[12,-26],[45,-62],[66,-32],[62,66]]];
const ARM1=[[5.5,0],[19,-16],[28,-5],[30,0]]; /* form 1 lower arm: socket (y from the chest), elbow, wrist, hand on the rim */
FXS.B_collect={
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.collect)||1.05,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,
   x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),ox=fq(sl-8*Q,Q),oy=fq(st-24*Q,Q),gw=Math.ceil((sr-sl+16*Q)/Q),gh=Math.ceil((g.bot+24*Q-oy)/Q);
  return{Q,z,sl,sr,st,hb,x0,rim,ox,oy,gw,gh,cx:Math.round((x0-ox)/Q),cy:Math.round((rim-oy)/Q),k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 lay2(g){const F=FXS.B_collect,Y=F.lay(g),cu=F.cur,kk=Y.k+'#'+(cu?cu.__ak||(cu.__ak=F.nid=(F.nid||0)+1):0);F.LS=F.LS||{};F.L=F.LS[kk]||null;if(!F.L){const mk=()=>{const G=S.grid(Y.gw,Y.gh),cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;
    return{G,cv,x:cv.getContext('2d'),img:new ImageData(Y.gw,Y.gh)};};F.L=F.LS[kk]={k:Y.k,b:mk(),f:mk(),bed:null,yard:null,fr:{},cast:mk(),rt:null,cocAt:null,pyT:null,pyB:null};const ks=Object.keys(F.LS);if(ks.length>6)delete F.LS[ks[0]];}return Y;},
 /* ---- the rig: where every part is this frame, in cells from the jar's centre at the rim ---- */
 rig(g,Y,s,t){const mp=!!(s.l&&s.l.map),dead=s.dnt!=null,dn=dead?s.dnt:0,a=s.age,w=s.w12,c3=s.c3,burst=c3>=.62,u3=burst?bk((c3-.62)/.38):0,R={};
  const br=Math.sin(t*1.7),lean=s.lean,lk=s.lk||0; /* breathing; lean toward the held fruit (-1..1); a laugh's shake */
  /* the whole body's lift: the descent at the start, the escape up the thread when beaten */
  let yo=0;if(a<1.35&&!dead&&!mp)yo=-120*(1-bk(a/1.35));if(dead)yo=-Math.pow(sm((dn-.9)/1.9),1.6)*170;
  R.yo=yo;R.dead=dead;R.burst=burst;R.u3=u3;
  /* the body: a human torso and head (forms 1 and 2) */
  const hipY=L(3,-11,w),chY=L(-29,-38,w)+br*.4+lk,nkY=L(-41,-49,w)+br*.5+lk+yo,lx=lean*2.2,cov=pulse(s.cvT,1.8)*(s.cvS||0);
  R.spine=[[lx*.1,hipY+yo],[lx*.35,(hipY+chY)/2+yo],[lx*.7+cov,chY+yo],[lx+cov*1.4,nkY]];
  const lau=pulse(s.laT,1.5),hx=lx*1.25+cov*2+s.hl,hy=nkY-8.6-lau*1.2;R.head={x:hx,y:hy};
  R.sh=[[lx+cov*1.4-8.2,nkY+3.6],[lx+cov*1.4+8.2,nkY+3.6]];
  /* the upper arms: [elbow, hand] for each side from blended poses */
  const S0=R.sh[0],S1=R.sh[1];let A=[[[S0[0]-8.5,S0[1]+9],[S0[0]-13,S0[1]-1]],[[S1[0]+8.5,S1[1]+9],[S1[0]+16,S1[1]-4]]];
  const bl=(k,E,H,u)=>{if(u<=0)return;A[k]=[[L(A[k][0][0],E[0],u),L(A[k][0][1],E[1],u)],[L(A[k][1][0],H[0],u),L(A[k][1][1],H[1],u)]];};
  /* the gesture: his free left hand turns over, palm up, as he talks */
  {const u=.5+.5*Math.sin(t*.8);bl(0,[S0[0]-9,S0[1]+8],[S0[0]-15,S0[1]-4+u*2],.6);}
  /* the scheme: both hands meet in front of his chest and rub together */
  const ru=pulse(s.ruT,1.9),rj=Math.sin(t*26)*.9*ru;bl(0,[S0[0]-7,S0[1]+10],[hx-1.6+rj,S0[1]+7],ru);bl(1,[S1[0]+7,S1[1]+10],[hx+1.6-rj,S1[1]+7],ru*.9);
  /* the laugh: a hand on his belly, the other slaps the air */
  bl(0,[S0[0]-6,S0[1]+12],[lx-2,chY+yo+6],lau);
  /* covet: his left hand points at your biggest fruit */
  if(s.cvT!=null){const u=pulse(s.cvT,1.8),tx=cl(s.cvX,-60,60),ty=cl(s.cvY,-6,40);const d=Math.hypot(tx-S0[0],ty-S0[1])||1,rch=Math.min(24,d);
   bl(0,[S0[0]+(tx-S0[0])/d*rch*.45-2,S0[1]+(ty-S0[1])/d*rch*.45+3],[S0[0]+(tx-S0[0])/d*rch,S0[1]+(ty-S0[1])/d*rch],u);}
  /* the intro: both hands up on his thread while he lowers himself down, then the right hand tips his cap */
  const hang=mp?1:a<1.5&&!dead?1:a<1.9&&!dead?1-sm((a-1.5)/.4):0,tip=!dead&&!mp?pulse(a-1.75,.9):0;
  bl(0,[hx-6,hy+2],mp?[hx-.3,hy-16]:[hx-1.5,hy-12],hang);bl(1,[hx+6,hy+2],[hx+1.5,hy-14],mp?0:hang);bl(1,[S1[0]+5,hy+4],[hx+5,hy-6],tip);
  /* hug: when you make his fruit he clutches the cocoon to his chest */
  const hug=pulse(s.gtT,2.4);bl(0,[S0[0]-5,S0[1]+9],[lx-4,chY+yo-1],hug);bl(1,[S1[0]+5,S1[1]+9],[lx+5,chY+yo-1],hug);
  /* beaten: both hands up the thread */
  if(dead){const u=sm(dn/.6);bl(0,[hx-6,hy+2],[hx-1.5,hy-12],u);bl(1,[hx+6,hy+2],[hx+1.5,hy-15],u);}
  R.arm=A;R.lau=lau;R.ru=ru;R.hug=hug;R.tip=tip;R.hang=hang;
  /* the lower arms that become legs (form 1 -> 2), and the three more pairs of legs */
  R.legs=[];for(const sx of[-1,1]){
   for(let k=0;k<4;k++){let pts;
    if(k===0){let a1=ARM1.map((p,n)=>[p[0],n===0?chY+9:p[1]]);if(mp||!dead&&a<1.25){const dg=[[5.5,chY+9],[11,chY+18+yo],[13,chY+25+yo],[12,chY+29+yo]];a1=LP(dg,a1,mp?0:sm((a-1.02)/.23));}pts=LP(a1,LEG2[0],w);}else pts=LEG2[k].map(p=>p.slice());
    if(burst)pts=LP(pts,LEG3[k],u3);
    /* the drum: form 1's fingers tap the rim; form 2/3's front tips lift and tap in turn */
    const tp=s.tap&&s.tap[k]?s.tap[k][sx<0?0:1]:0;if(tp>0){pts[3][1]-=tp*3;pts[2][1]-=tp*1.5;}
    /* form 3 holds the cocoon up on its right front leg */
    if(burst&&k===0&&sx>0){const hp=[[8,-17],[25,-42],[36,-54],[41,-52]];pts=LP(pts,hp,sm((c3-.7)/.3));}
    /* the legs breathe with the body; form 2's sit higher when he laughs */
    pts=pts.map((p,n)=>[sx*p[0]+(n<2?lx*.4:0),p[1]+(n===0?yo:k===0&&(mp||a<1.25&&!dead)?0:n===1?yo*.8+br*.3:n===2?yo*.4:yo*.15)]);
    if(k===0)pts[0][1]=L(chY+9+yo,pts[0][1],w);
    /* beaten: the legs curl in under him as he climbs */
    if(dead){const u=sm((dn-.5)/.8),c=pts[0];pts=pts.map((p,n)=>n?[L(p[0],c[0]+sx*(4+n*2),u*.85),L(p[1],c[1]+n*3,u*.85)]:p);}
    const gr=k===0?1:sm((w-.15-.18*k)/.45);
    R.legs.push({k,sx,pts,gr,p:[P_L1,P_L2,P_L3,P_L4][k],r0:L(k===0?2.2:2.1,burst?2.7:2.1,k===0?w:1)+(burst?u3*.3:0),r1:k===0?L(1.5,.8,w):.8});}}
  /* the spider body: cephalothorax and abdomen grow in during form 2, bigger in form 3 */
  const ab=sm((w-.1)/.6);R.ab={x:0,y:L(-26,-52,u3)+yo*.6+br*.4,rx:L(19,27,u3)*(burst?1:ab),ry:L(15,22,u3)*(burst?1:ab)+br*.3};
  R.ct={x:L(0,0,u3)+lx*.15*(burst?1:0),y:L(-5,-21,u3)+yo,rx:L(12,17,u3)*(burst?1:sm(w/.5)),ry:L(7,12,u3)*(burst?1:sm(w/.5))};
  /* the cocoon with the fruit he wants: on a thread from his right hand, then hugged; in form 3 from the raised front leg */
  const h1=A[1][1];let cx,cy,ty;
  if(!burst){const sw=Math.sin(t*1.3)*1.6+lean*-1.2;cx=L(h1[0]+sw,lx+.5,hug);cy=L(h1[1]+12,chY+yo+2,hug);ty=h1[1];}
  else{const lg=R.legs.find(q=>q.k===0&&q.sx>0),tp2=lg.pts[3];cx=tp2[0]+Math.sin(t*1.1)*1.4;cy=tp2[1]+14;ty=tp2[1];}
  R.coc={x:cx,y:cy,hx:burst?R.legs.find(q=>q.k===0&&q.sx>0).pts[3][0]:h1[0],hy:ty,r:8,on:(s.cg||0)*(burst&&c3<1?sm((c3-.9)/.1):1)};
  return R;},
 /* the head (forms 1 and 2): a long face, a pointed chin, gold eyes and four small spider eyes on the brow, a sly grin, the woven cap */
 head(G,hx,hy,o){const X=Math.round(hx),Yc=Math.round(hy),P=(dx,dy,m,sh)=>S.put(G,X+dx,Yc+dy,m,sh,P_HD),Mi=(dx,dy,m,sh)=>{P(dx,dy,m,sh);P(-1-dx,dy,m,sh);};
  S.ell(G,X,Yc,7,8.8,{m:MM.CH,p:P_HD,top:1,f:(nx,ny)=>ny>.3&&Math.abs(nx)>1-(ny-.3)*1.05?null:undefined});
  /* the neck runs up into the jaw */
  /* eyes: 3 x 2 each, set wide, gold; the pupil follows the fruit */
  const lid=o.lid,px=cl(Math.round(o.lx*1.2),-1,1),py=o.ly>.35?0:-1,ey=-1;
  for(const sd of[-1,1]){const e0=sd<0?-4:1;
   for(let i=0;i<3;i++)for(let j=0;j<2;j++){let m=MM.EY,sh=j?2:3;if(o.mood==='laugh'){m=MM.CH;sh=1;if(j===1&&i!==1)m=MM.PU;if(j===0&&i===1)m=MM.PU;}
    else if(lid>.85){m=j?MM.PU:MM.CH;sh=1;}else if(lid>.3&&j===0){m=MM.CH;sh=1;}
    P(e0+i,ey+j,m,sh);}
   if(o.mood!=='laugh'&&lid<=.85){P(e0+1+px,ey+(lid>.3?1:py+1),MM.PU,0);if(lid<=.3)P(e0+1+px+(sd<0?-1:1)*(px===0?0:0),ey+py+(py?0:0),MM.EY,3);}
   /* the brow: low at the inside, the sly look */
   const ins=sd<0?-2:1,out=sd<0?-4:3;const bw=o.mood==='wide'?-1:0;P(out,ey-2+bw,MM.CH,0);P(e0+1,ey-2+bw,MM.CH,0);P(ins,ey-1+(o.ang?0:-1)+bw,MM.CH,0);}
  /* the four little spider eyes on his brow */
  Mi(0,-5,MM.EY,3);Mi(2,-4,MM.EY,2);
  /* the nose: a lit ridge */
  P(0,1,MM.CH,4);P(-1,1,MM.CH,2);
  /* the mouth: a wide, thin, toothy grin; open when he laughs; a black O when he shrieks */
  if(o.mood==='laugh'||o.mood==='shriek'){const op=o.mood==='shriek'?3:2;
   for(let i=-3;i<3;i++){P(i,3,MM.TH,3);for(let j=1;j<=op;j++)P(i,3+j,MM.MO,j===op?0:1);}Mi(3,2,MM.PU,0);if(o.mood==='laugh')for(let i=-2;i<2;i++)P(i,3+op,MM.TH,2);}
  else{for(let i=-3;i<3;i++){P(i,3,MM.TH,(i&1)?3:2);P(i,4,MM.PU,0);}Mi(3,3,MM.PU,0);Mi(4,2,MM.PU,0);Mi(4,1,MM.CH,1);}
  /* the cap: a tall woven cap, tilted, banded gold, red and green */
  const base=Math.round(hy-5.6-o.cap),cx=hx+o.capX,tl=o.capX*.35;
  S.ell(G,cx,base,6.6,7.4,{m:MM.RD,p:P_CAP,top:1,clip:base,f:(nx,ny,i,j,s)=>{const d=base-j;if(d===3||d===4)return[MM.GN,Math.max(1,s)];return undefined;}});
  for(let i=-7;i<7;i++){const ii=Math.round(cx)+i;S.put(G,ii,base+1,MM.GB,i===-7||i===6?2:3,P_CAP);S.put(G,ii,base+2,(i&1)?MM.RD:MM.GB,(i&1)?2:2,P_CAP);}
  S.put(G,Math.round(cx+tl),base-8,MM.GB,4,P_CAP);S.put(G,Math.round(cx+tl)-1,base-8,MM.GB,3,P_CAP);S.put(G,Math.round(cx+tl),base-9,MM.GB,3,P_CAP);
 },
 /* the face of the great spider (form 3): eight eyes, the fangs and the little cap */
 face3(G,X,Yc,o){X=Math.round(X);Yc=Math.round(Yc);const P=(dx,dy,m,sh,p)=>S.put(G,X+dx,Yc+dy,m,sh,p||P_CT),Mi=(dx,dy,m,sh,p)=>{P(dx,dy,m,sh,p);P(-1-dx,dy,m,sh,p);};
  const px=cl(Math.round(o.lx*1.8),-2,1),py=o.ly>.35?1:o.ly<-.4?-1:0,lid=o.lid,shut=lid>.85;
  /* the two great eyes: round, gold, a two-cell pupil that follows the fruit and a glint */
  for(const sd of[-1,1]){const ex=sd*5.6;S.ell(G,X+ex,Yc-6,3.8,3.6,{m:shut?MM.CH:MM.EY,p:P_CT,top:1,sh:shut?-1:.4,f:(nx,ny,i,j,s)=>shut?(ny>-.15&&ny<.25?[MM.PU,0]:[MM.CH,1]):lid>.3&&ny<-.3?[MM.CH,1]:[MM.EY,Math.min(3,s)]});
   if(!shut){const ci=Math.round(X+ex-.5)+px,cj=Yc-6+py-(lid>.3?0:1);for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])S.put(G,ci+a-(sd<0?0:0),cj+b,MM.PU,0,P_CT);S.put(G,Math.round(X+ex-2.2),Yc-8+(lid>.3?1:0),MM.GL,4,P_CT);S.put(G,Math.round(X+ex-1.2),Yc-9+(lid>.3?1:0),MM.GL,3,P_CT);}
   /* the brow ridge over it, low at the inside: the sly look */
   for(let k=0;k<7;k++)S.put(G,Math.round(X+ex-3.5)+k,Yc-10-(sd<0?(k>3?0:1):(k<3?0:1))+(o.mood==='wide'?-1:0),MM.CH,0,P_CT);}
  /* the six smaller eyes */
  for(const sd of[-1,1]){S.ell(G,X+sd*11.6,Yc-5,1.7,1.7,{m:MM.EY,p:P_CT,f:(nx,ny,i,j,s)=>[MM.EY,shut?0:Math.min(3,s)]});}
  for(const[ax,ay]of[[1,-13],[9,-12]])for(const[a,b2]of[[0,0],[1,0],[0,1],[1,1]])Mi(ax+a,ay+b2,MM.EY,shut?0:(a+b2?2:3));
  /* his grin, still: a row of teeth between the fangs */
  const op=o.mood==='laugh'||o.mood==='shriek'?(o.mood==='shriek'?3:2):0;
  for(let i=-4;i<4;i++){P(i,1,MM.TH,(i&1)?3:2);for(let j=1;j<=op;j++)P(i,1+j,MM.MO,j===op?0:1);P(i,2+op,MM.PU,0);}Mi(4,0,MM.PU,0);Mi(5,-1,MM.PU,0);
  /* the fangs: thick jaws either side of the mouth, hooked tips that twitch */
  for(const sd of[-1,1]){const fx=sd*(5.2+op*.6+o.tw*.5);S.tube(G,S.samples([[X+fx,Yc+1],[X+fx*1.18,Yc+5],[X+fx*.68,Yc+10]]),{r0:2.7,r1:.9,m:MM.FG,p:P_CT+2,f:(q,v,i,j,s2)=>q.s>.74?[MM.CL,Math.min(4,s2+1)]:[MM.FG,v*sd<-.3?4:Math.min(3,s2)]});
   }
  /* the palps either side, rubbing when he schemes */
  for(const sd of[-1,1]){const r=o.rub*Math.sin(o.t*22);S.tube(G,S.samples([[X+sd*10,Yc],[X+sd*12,Yc+3+r*.5],[X+sd*(10-o.rub*3)+r,Yc+6]]),{r0:1.5,r1:1,m:MM.CH,p:P_CT+4});}
  /* the cap, cocky on the crown */
  const cx=X-1+o.capX,base=Yc-14-Math.round(o.cap);S.ell(G,cx,base,5.4,6,{m:MM.RD,p:P_CAP,top:1,clip:base,f:(nx,ny,i,j,s)=>{const d=base-j;return d===2||d===3?[MM.GN,Math.max(1,s)]:undefined;}});
  for(let i=-6;i<6;i++){S.put(G,Math.round(cx)+i,base+1,MM.GB,i===-6||i===5?2:3,P_CAP);S.put(G,Math.round(cx)+i,base+2,(i&1)?MM.RD:MM.GB,2,P_CAP);}
  S.put(G,Math.round(cx),base-6,MM.GB,4,P_CAP);S.put(G,Math.round(cx),base-7,MM.GB,3,P_CAP);},
 /* doubles the knee and the ankle so the leg bends sharply there */
 kink(p){return[p[0],p[1],[p[1][0]+.01,p[1][1]+.01],p[2],[p[2][0]+.01,p[2][1]+.01],p[3]];},
 /* patterns */
 fLeg(clipT,clipB){return(q,v,i,j,s)=>{if(clipT!=null&&j<clipT)return null;if(clipB!=null&&j>clipB)return null;const f=q.u-Math.floor(q.u),n=Math.floor(q.u);
   if(q.s>.93)return[MM.CL,Math.min(3,s)];const u=q.u;if(u>.93&&u<2.06||u>2.94&&u<4.06)return[MM.GB,Math.min(4,s+1)];if(u>4.5&&u<4.56)return[MM.GB,s];return undefined;};},
 fAb(t,gl){return(nx,ny,i,j,s,q)=>{if(q>.8)s=Math.max(0,s-1);const ax=Math.abs(nx);
   const wf=.34*Math.cos((ny+.15)*1.45)*(1+.18*Math.sin(ny*11));
   if(ax<wf){const b=((ny+1)*2.6+ax*1.8)%1;if(b<.1)return[MM.GB,1];return[MM.CH,Math.max(0,s-2)];}
   if(ax<wf+.07)return[MM.GB,Math.min(4,s+1)];
   for(const[xx,yy]of[[.62,-.38],[.6,.22]])if((ax-xx)**2+(ny-yy)**2<.011)return[MM.RD,Math.min(4,s+1)];
   if(q>.93)return[MM.CH,0];return undefined;};},
 fTorso(cxr,nj){return(q,v,i,j,s)=>{const av=Math.abs(v);
   if(j>=nj&&j<=nj+2&&q.s>.7)return(((i+j)&1)?[MM.GB,Math.min(4,s+1)]:[MM.RD,s]);
   if(q.s>.5&&q.s<.9&&av>.46&&av<.74){const c=((j>>1)+(i&1))%3;return[c===0?MM.GN:c===1?MM.RD:MM.GB,Math.max(1,s)];}
   if(q.s>.69&&q.s<.72&&av<.55)return[MM.CH,Math.max(0,s-1)];
   if(q.s>.6&&q.s<.8&&av<.24){const r=(j+Math.abs(i-cxr))%4;if(r===0)return[MM.GB,Math.min(3,s+1)];}
   return undefined;};},
 /* ---- build both layers for this frame ---- */
 render(g,s,t){const F=FXS.B_collect;F.cur=s;const Y=F.lay2(g);F.L.rt=t;const Lb=F.L.b,Lf=F.L.f,B=Lb.G,Fg=Lf.G,R=F.rig(g,Y,s,t),cx=Y.cx,cy=Y.cy,C=p=>[cx+p[0],cy+p[1]];
  S.clear(B);S.clear(Fg);const rimJ=cy,clipT=rimJ-3,burst=R.burst,c3=s.c3,dead=R.dead,w=s.w12;
  /* the legs, back to front; the front tips that rest on the rim go in the front layer too */
  const legs=R.legs.slice().sort((a,b)=>b.k-a.k);
  for(const lg of legs){if(lg.k===0&&w<.5&&!burst)continue;if(lg.gr<=0)continue;const Sx=S.samples(F.kink(lg.pts.map(C))),onRim=lg.pts[3][1]>-3&&Math.abs(lg.pts[3][0])<49;
   S.tube(B,Sx,{r0:lg.r0,r1:lg.r1,m:MM.CH,p:lg.p,grow:lg.gr,f:F.fLeg()});if(onRim&&lg.gr>=1)S.tube(Fg,Sx,{r0:lg.r0,r1:lg.r1,m:MM.CH,p:lg.p,f:F.fLeg(clipT)});}
  /* the abdomen and the cephalothorax */
  if(R.ab.rx>.8){const a=R.ab;S.ell(B,cx+a.x,cy+a.y,a.rx,a.ry,{m:MM.CH,p:P_AB,top:1,f:F.fAb(t)});
   /* the spinnerets */
   if(a.rx>8)S.ell(B,cx+a.x,cy+a.y-a.ry+1.5,2.2,1.6,{m:MM.CH,p:P_AB,sh:-1});}
  if(R.ct.rx>.8)S.ell(B,cx+R.ct.x,cy+R.ct.y,R.ct.rx,R.ct.ry,{m:MM.CH,p:P_CT,top:1,f:(nx,ny,i,j,s,q)=>{if(q>.9&&ny<0)return[MM.GB,2];return undefined;}});
  /* the lower arms (form 1): socket, elbow, wrist, then a long hand curled over the rim */
  if(!burst&&w<.5){for(const lg of R.legs)if(lg.k===0){const pts=lg.pts.map(C),Sx=S.samples(pts),gone=w*2;
    S.tube(B,Sx,{r0:2.2,r1:1.5,m:MM.CH,p:P_L1,f:(q,v,i,j,s)=>q.s>.5&&q.s<.58?[MM.GB,s]:undefined});S.tube(Fg,Sx,{r0:2.2,r1:1.5,m:MM.CH,p:P_L1,f:(q,v,i,j)=>j<clipT?null:undefined});
    if(gone<.6){const h=pts[3],dr=s.drm?s.drm[lg.sx<0?0:1]:[0,0,0];F.hand(Fg,h[0],h[1],{p:P_L1,dir:Math.PI/2+lg.sx*.15,sx:lg.sx,curl:.7,tap:dr});}}}
  /* the torso, then the arms, the head and the cap (forms 1 and 2) */
  if(!burst){const sp=R.spine.map(C),Sx=S.samples(sp),cxr=Math.round(cx+R.spine[2][0]);
   S.tube(B,Sx,{p:P_TO,m:MM.CH,top:1,clip:rimJ,r:q=>{const u=q.s;return u<.3?L(5.2,3.9,u/.3):u<.8?L(3.9,8,(u-.3)/.5):u<.91?L(8,6.8,(u-.8)/.11):2.7;},f:F.fTorso(cxr,Math.round(cy+R.spine[3][1])+1)});
   {const wy=cy+R.spine[1][1]-1,wx=cx+R.spine[1][0],by=Math.min(rimJ,wy+12);
    S.poly(B,[[wx-5,wy],[wx+5,wy],[wx+8.5,by],[wx-8.5,by]],MM.RD,(i,j)=>{const c=((i-Math.round(wx)+40)>>1)%3;return 1;},P_AL+2,rimJ);
    const bb0=Math.round(wy),bb1=Math.round(by);for(let j=bb0;j<=bb1;j++)for(let i=Math.round(wx-9);i<=Math.round(wx+9);i++){const k=j*B.w+i;if(B.p[k]!==P_AL+2)continue;const e=i-Math.round(wx),hw=L(5,8.5,(j-wy)/(by-wy)),v=e/hw,
      c=((e+40)>>1)%4,sh=v<-.5?3:v>.45?1:2;let m=c===0?MM.GB:c===2?MM.GN:MM.RD;if(j===bb0||j===bb0+1){m=MM.GB;}
      if(j===bb1&&((e+40)%3===0))B.m[k]=0;else{B.m[k]=m;B.s[k]=j===bb0?Math.min(4,sh+1):sh;}}}
   const o=F.look(s,R,t);
   for(let k=0;k<2;k++){const sh=C(R.sh[k]),el=C(R.arm[k][0]),hd=C(R.arm[k][1]),Sx2=S.samples([sh,el,hd]);
    S.tube(B,Sx2,{r0:2.5,r1:1.6,m:MM.CH,p:k?P_AR:P_AL,f:(q,v,i,j,s)=>q.s>.84&&q.s<.9?[MM.GB,Math.min(4,s+1)]:q.s>.27&&q.s<.33?[MM.GB,s]:undefined});
    const dir=Math.atan2(hd[1]-el[1],hd[0]-el[0]);F.hand(B,hd[0],hd[1],{p:k?P_AR+2:P_AL+2,dir,sx:k?1:-1,curl:k===1&&!R.hang?.85:R.hang>.5?.9:R.ru>.3?.5:.15,tap:[0,0,0]});}
   F.head(B,cx+R.head.x,cy+R.head.y,o);}
  else{const o=F.look(s,R,t);F.face3(B,cx+R.ct.x,cy+R.ct.y+2,o);}
  /* the molt: silk spirals wrap him (form 2 -> 3), a cocoon closes over him, swells, shakes and splits */
  if(c3>0&&c3<.62){const cov=sm(c3/.42),sw=sm((c3-.3)/.18),bb=S.box(B);if(bb){for(let j=bb[1];j<=bb[3];j++)for(let i=bb[0];i<=bb[2];i++){const k=j*B.w+i;if(!B.m[k]||B.p[k]<P_AB)continue;
     if(((i*.6+j+t*14)%5+5)%5<1.3&&S.by(i,j)<cov)S.put(B,i,j,MM.SL,3,B.p[k]);}}
   if(sw>0){const ex=(c3>.45?Math.sin(t*40)*.8*sm((c3-.45)/.17):0),sc=1+sm((c3-.45)/.17)*.12;
    S.ell(B,cx+ex,cy-30,13*sc*sw+.5,31*sc*sw+.5,{m:MM.SL,p:P_WR,top:1,clip:rimJ,f:(nx,ny,i,j,s)=>{if(S.by(i,j)>sw*1.05)return null;const band=((j*1.0+nx*6+100)%4);return[MM.SL,band<1?Math.min(4,s+1):Math.max(1,s)];}});}}
  /* the cocoon with the fruit he wants, on its thread */
  const cc=R.coc;if(cc.on>0&&!(c3>0&&c3<.9)){const ccx=cx+cc.x,ccy=cy+cc.y,r=cc.r*cc.on;
   if(!R.hug||R.hug<.5)F.line(B,cx+cc.hx,cy+cc.hy+1,ccx,ccy-r*1.3,P_TH);
   S.ell(B,ccx,ccy,r,r*1.3,{m:MM.SL,p:P_CO,top:1,f:(nx,ny,i,j,s,q)=>q<.7?[MM.SL,0]:undefined});F.L.cocAt=[Math.round(ccx),Math.round(ccy),r];}else F.L.cocAt=null;
  /* his thread: down from the sky while he lowers himself, and up again when he runs */
  if(R.hang>0||dead){const hd=R.head,top=-200;F.line(B,cx+hd.x+.5,cy+top,cx+hd.x+.5,cy+hd.y-12,P_TH);}
  /* nothing of his shows inside the jar below the rim, except what grips the rim in front */
  if(!(s.l&&s.l.map)){const i0=Math.ceil((g.L-Y.ox)/Y.Q),i1=Math.floor((g.R-Y.ox)/Y.Q)-1;for(let j=rimJ+1;j<B.h;j++){const k0=j*B.w;for(let i=i0;i<=i1;i++)B.m[k0+i]=0;}}
  S.outline(B,null,P_TH);S.outline(Fg,B,P_TH);
  const pp={eye:s.eyeC||'gold',pale:dead?sm((s.dnt-.3)/1.2):0,flash:s.flash||0,glow:s.glow||0};
  for(const Ly of[Lb,Lf]){const b=S.paint(Ly.G,Ly.img,pp),pb=Ly.G.pb;if(pb)Ly.x.clearRect(pb[0],pb[1],pb[2]-pb[0]+1,pb[3]-pb[1]+1);if(b)Ly.x.putImageData(Ly.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);}
  /* the fruit inside the cocoon: a dark shape until you make it, then the real fruit; silk strands over it */
  if(F.L.cocAt){const[ci,cj,r]=F.L.cocAt,mc=F.mini(s.want,Math.max(3,Math.round(r*1.7)),s.got?1:0),x=Lb.x;
   x.drawImage(mc,ci-Math.floor(mc.width/2),cj-Math.floor(mc.height/2));
   /* two silk bands wound across it, still (they never crawl); once made, the bands slip off */
   if(!s.got){const ri=Math.round(r*1.3),rr=Math.round(r);for(let j=-ri;j<=ri;j++)for(let i=-rr;i<=rr;i++){const e=(i/r)**2+(j/(r*1.3))**2;if(e>=.62)continue;
    for(const[k,o2]of[[.55,-r*.42],[-.5,r*.38]]){const dd=j-(i*k+o2);if(dd>=-.5&&dd<.5){x.fillStyle=e>.4?'#b8b8d4':'#eeeefa';x.fillRect(ci+i,cj+j,1,1);}else if(dd>=.5&&dd<1.5){x.fillStyle='rgba(20,16,40,.55)';x.fillRect(ci+i,cj+j,1,1);}}}}}},
 /* a hand: a palm and three long fingers with claws; curl closes them, tap lifts each in turn (the drum) */
 hand(G,x,y,o){const sx=o.sx||1,d=o.dir,cu=o.curl||0,ux=Math.cos(d),uy=Math.sin(d),p=o.p;
  S.ell(G,x,y,1.9,1.9,{m:MM.CH,p,top:1});
  for(let f=0;f<3;f++){const a=d+(f-1)*.42*(1-cu*.5),tp=(o.tap&&o.tap[f])||0,b=[x+ux*1.3,y+uy*1.3],
    m=[b[0]+Math.cos(a)*2.2,b[1]+Math.sin(a)*2.2-tp*1.2],a2=a+sx*cu*1.5,e=[m[0]+Math.cos(a2)*2,m[1]+Math.sin(a2)*2-tp*1.6];
   S.tube(G,S.samples([b,m,e]),{r0:.95,r1:.7,m:MM.CH,p});S.put(G,Math.round(e[0]+Math.cos(a2)*.8-.5),Math.round(e[1]+Math.sin(a2)*.8-.5),MM.CL,3,p);}},
 /* a silk thread: one cell wide, pale, no outline */
 line(G,x0,y0,x1,y1,p){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let k=0;k<=n;k++){const u=k/n;S.put(G,Math.round(L(x0,x1,u)-.5),Math.round(L(y0,y1,u)-.5),MM.SL,k%7===3?4:3,p);}},
 /* the face for this frame: where he looks, his lids, his mood */
 look(s,R,t){const dead=s.dnt!=null,cv=s.cvT!=null&&pulse(s.cvT,1.8)>.15;
  const mood=dead?'shriek':R.lau>.25?'laugh':cv||(s.flash||0)>.3?'wide':'grin';
  const lid=dead?0:s.blk>0?1:R.ru>.3?.5:mood==='wide'?0:.2;
  return{lx:s.lx||0,ly:s.ly||0,lid,mood,ang:R.ru>.3?1:0,rub:R.ru||0,tw:Math.sin(t*9)*.5,cap:(R.tip||0)*3.2,capX:(R.tip||0)*1.6,t};},
 mini(l,d,got){const F=FXS.B_collect,key=l+':'+d+':'+got;if(F.L.fr[key])return F.L.fr[key];const cv=document.createElement('canvas');cv.width=cv.height=d;const x=cv.getContext('2d');
  x.imageSmoothingEnabled=true;if(typeof drawFruit==='function')drawFruit(x,d/2,d/2,d/2,l);const im=x.getImageData(0,0,d,d),D=im.data;
  for(let k=0;k<D.length;k+=4){if(D[k+3]<110){D[k+3]=0;continue;}D[k+3]=255;if(0){const v=(D[k]+D[k+1]+D[k+2])/3;
    /* not made yet: the fruit is veiled in silk, its colours pale and cold */
    const q=v>170?[200,196,224]:v>110?[150,144,186]:v>60?[110,104,150]:[70,64,104];D[k]=(D[k]*.6+q[0]*.4)|0;D[k+1]=(D[k+1]*.6+q[1]*.4)|0;D[k+2]=(D[k+2]*.6+q[2]*.4)|0;}}
  x.putImageData(im,0,0);F.L.fr[key]=cv;return cv;},
 /* ---- the clock: poses and beats ---- */
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_collect;F.cur=s;const Y=F.lay(g),{Q,x0,rim}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age,hp=l.hp!=null?l.hp:1;
  if(a<=dt*1.01||s.lean==null){Object.assign(s,{lean:0,lx:0,ly:0,hl:0,blk:0,bt:3,ruT:null,rt:5,laT:null,lt:8,cvT:null,gtT:null,p2T:null,w12:p2?1:0,c3:!p2||hp>.25?0:1,cg:0,
    tap:[[0,0],[0,0],[0,0],[0,0]],drm:[[0,0,0],[0,0,0]],tq:0,flash:0,glow:0,want:l.l,got:l.got,bigL:l.big?l.big.l:0,mote:[],husk:[],shake:{},cast:null,eyeC:'gold'});}
  /* the landing: his lower hands slap onto the rim */
  const hit=(k,at,amp,dur)=>{if(a>=at&&!s.shake[k]){s.shake[k]=1;if(!RMO)A.shakeJar(amp*K,dur);return 1;}return 0;};
  if(l.map){s.cg=1;}else if(!dead){hit('land',1.2,6,.45);if(a>1.9)s.cg=Math.min(1,s.cg+dt*1.6);} /* the cocoon spins into his hand after he tips his cap */
  /* he looks at the fruit you hold */
  const hx=l.hx!=null?l.hx:x0,hy=l.hy!=null?l.hy:rim,headY=rim+(s.c3>=.62?-12:L(-45,-54,s.w12))*Q;
  s.lean=ez(s.lean,dead?0:l.map?Math.sin(a*Math.PI/3+.6)*.5:cl((hx-x0)/(g.W*.42),-1,1),2.4,dt);s.lx=ez(s.lx,l.map?Math.sin(a*Math.PI/3)*.7:cl((hx-x0)/(g.W*.28),-1,1),7,dt);s.ly=ez(s.ly,cl((hy-headY)/(g.H*.12),-1,1),7,dt);
  s.hl=ez(s.hl,s.lean*.8,3,dt);
  /* the change to form 2 when the rule changes (phase 2); to form 3 when a quarter of his health is left */
  if(p2&&s.w12<1){if(s.p2T==null)s.p2T=0;s.w12=Math.min(1,s.w12+dt/1.9);if(!s.shake.p2&&s.w12>.55){s.shake.p2=1;if(!RMO)A.shakeJar(5*K,.5);}}
  if(s.p2T!=null){s.p2T+=dt;if(s.p2T>3)s.p2T=null;}
  if(l.l!==s.want){s.want=l.l;s.flash=Math.max(s.flash,.7);s.cg=.35;}
  if(s.w12>=1&&hp<=.25&&s.c3<1&&!dead){s.c3=Math.min(1,s.c3+dt/2.9);if(s.c3>=.62&&!s.shake.burst){s.shake.burst=1;s.flash=1;s.eyeC='red';if(!RMO)A.shakeJar(9*K,.7);F.huskBurst(s,Y);}}
  if(s.c3>=.62)s.eyeC=dead?s.eyeC:'red';
  /* you made his fruit: he hugs the cocoon and laughs */
  if(l.got&&!s.got){s.got=1;s.gtT=0;s.laT=.2;s.glow=1;}
  /* your biggest fruit grew: he covets it */
  const bg=l.big;if(bg&&bg.l>s.bigL){if(bg.l>=4&&s.cvT==null&&a>3&&!dead){s.cvT=0;s.cvS=bg.x<x0?-1:1;}s.bigL=bg.l;}
  if(bg){s.cvX=(bg.x-x0)/Q;s.cvY=(bg.y-rim)/Q;}
  /* the beats */
  const tk=(k,d)=>{if(s[k]!=null){s[k]+=dt;if(s[k]>d)s[k]=null;}};tk('ruT',1.9);tk('laT',1.5);tk('cvT',1.8);tk('gtT',2.4);
  s.flash=Math.max(0,s.flash-dt*4.5);s.glow=Math.max(0,s.glow-dt*.6);if(s.blk>0)s.blk-=dt;
  if(!dead&&a>2.6){s.bt-=dt;if(s.bt<0&&s.blk<=0){s.blk=.13;s.bt=2.4+Math.random()*3.4;}
   s.rt-=dt;if(s.rt<0&&s.ruT==null&&s.laT==null&&s.cvT==null){s.ruT=0;s.rt=7+Math.random()*4;}
   s.lt-=dt;if(s.lt<0&&s.laT==null&&s.ruT==null){s.laT=0;s.lt=9+Math.random()*5;}}
  /* the laugh shakes his shoulders, at a stepped beat */
  s.lk=s.laT!=null?(Math.floor(s.laT*12)%2?-.8:.4)*pulse(s.laT,1.5):0;
  /* the drum: form 1 taps one finger after another on the rim; the spider forms tap their front feet in turn */
  if(!dead){const sp=s.w12<.5?1:0;for(let sd=0;sd<2;sd++){const ph=a*(sp?7:3.2)+sd*1.7;for(let f=0;f<3;f++){const u=((ph-f*.55)%3+3)%3;s.drm[sd][f]=sp&&u<.5?Math.sin(u/.5*Math.PI)*1.6:0;}}
   for(let k=0;k<4;k++)for(let sd=0;sd<2;sd++){const u=((a*1.1+k*.37+sd*1.9)%4.2);s.tap[k][sd]=!sp&&k<2&&u<.35?Math.sin(u/.35*Math.PI):0;}}
  else{s.tap.forEach(q=>{q[0]=q[1]=0;});}
  /* beaten: his shriek, then the stories burst out of the cocoons and float home to the sky */
  if(dead&&!s.shake.dead){s.shake.dead=1;s.flash=.8;s.eyeC='pale';if(!RMO)A.shakeJar(6*K,.5);F.storyBurst(s,g,Y);}
  for(const m of s.mote){m.t+=dt;m.vy-=dt*6*Q;m.x+=m.vx*dt+Math.sin(m.t*3+m.ph)*Q*.4;m.y+=m.vy*dt;}s.mote=s.mote.filter(m=>m.t<m.T);
  for(const h of s.husk){h.t+=dt;h.vy+=dt*90*Q/4;h.x+=h.vx*dt;h.y+=h.vy*dt;}s.husk=s.husk.filter(h=>h.t<1.4);
  F.castTick(s,g,Y,dt);
  F.lay2(g);const rt=F.L.rt;if(rt==null||a<rt||a-rt>.03||dead&&s.dnt<.05)F.render(g,s,a);},
 huskBurst(s,Y){const{Q,x0,rim}=Y;for(let k=0;k<16;k++){const an=-Math.PI*(.05+.9*Math.random());s.husk.push({x:x0+(Math.random()-.5)*20*Q,y:rim-30*Q+(Math.random()-.5)*40*Q,vx:Math.cos(an)*(40+Math.random()*90)*Q/4*(Math.random()<.5?-1:1),vy:Math.sin(an)*(60+Math.random()*60)*Q/4,t:0,w:1+(k%3),c:k%4});}},
 storyBurst(s,g,Y){const{Q,x0,rim}=Y,F=FXS.B_collect;const src=[];if(F.L.cocAt)src.push([Y.ox+F.L.cocAt[0]*Q,Y.oy+F.L.cocAt[1]*Q,10]);for(const c of F.webCoc(Y))src.push([c[0],c[1]+c[2]*Q,5]);
  for(const q of src)for(let k=0;k<q[2];k++)s.mote.push({x:q[0]+(Math.random()-.5)*6*Q,y:q[1]+(Math.random()-.5)*6*Q,vx:(Math.random()-.5)*30*Q/4,vy:-(10+Math.random()*30)*Q/4,t:0,T:2.4+Math.random()*1.6,ph:Math.random()*6,c:k%3});s.storyGone=1;},
 /* ---- the forest's cast: Onini the python, the hornets, Osebo's eyes, the story cocoons on the branch ---- */
 webCoc(Y){const{Q,sl,sr,st}=Y,by=Y.rim-82*Q;return[[Y.x0-38*Q,by,9],[Y.x0+18*Q,by,6],[Y.x0+60*Q,by,11]];},
 castTick(s,g,Y,dt){if(!s.cast)s.cast={py:0,sn:0,hz:[],ls:1,lb:0,lt:2,tg:0};const c=s.cast,dead=s.dnt!=null,p2=s.p2t!=null;
  /* the python draws back when he looks its way (right) */
  c.py=ez(c.py,s.lx>.3&&!dead?1:0,s.lx>.3?5:1.4,dt);c.tg=(c.tg+dt)%2.6;
  /* the leopard's eyes: blink; in the last form it slinks away */
  c.lt-=dt;if(c.lt<0){c.lb=.15;c.lt=2+Math.random()*4;}if(c.lb>0)c.lb-=dt;c.ls=ez(c.ls,s.c3>=.62&&!dead?0:1,.8,dt);
  if(!c.hz.length)for(let k=0;k<6;k++)c.hz.push({a:Math.random()*6.28,r:3+Math.random()*5,v:2+Math.random()*2,y:Math.random()});
  for(const h of c.hz){h.a+=dt*h.v*(p2?1.8:1);}},
 /* ---- drawing ---- */
 /* Nyame's sky and the forest, painted once per size at one pixel a cell */
 yard(g){const F=FXS.B_collect,Y=F.lay2(g);if(F.L.yard)return F.L.yard;const{Q,sl,sr,st,rim,x0}=Y,ox=fq(sl-8*Q,Q),oy=fq(st-8*Q,Q),w=Math.ceil((sr-sl+16*Q)/Q)+1,h=Math.ceil((g.H-st+16*Q)/Q)+1,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
  const I=x=>Math.floor((x-ox)/Q),J=y=>Math.floor((y-oy)/Q),px=(i,j,col)=>{c.fillStyle=col;c.fillRect(i,j,1,1);},row=(i0,i1,j,col)=>{if(i1>i0){c.fillStyle=col;c.fillRect(i0,j,i1-i0,1);}};
  const ci=I(x0),rj=J(rim),wl=I(g.L),wr=I(g.R),bj=J(g.bot);
  /* stars, a few twinkling ones are drawn live; a faint dithered band of the sky river */
  for(let k=0;k<150;k++){const i=Math.floor(hs(k,1)*w),j=Math.floor(hs(k,2)*(rj-20));if(j<0)continue;const b=hs(k,3);px(i,j,b>.85?'#fff6d8':b>.5?'#a8b0e0':'#5a5c94');}
  for(let j=0;j<rj-10;j++)for(let i=0;i<w;i++){const d=Math.abs((i-w*.15)-(j*.9))-12;if(d<0&&S.by(i,j)<.1*(1+d/12))px(i,j,'#2c2a5c');}
  /* the far tree line: two layers of rounded crowns either side, dark against the sky */
  for(const[sd,col,hgt,amp]of[[0,'#10122a',24,5],[1,'#0a0b1c',14,6]])for(let i=0;i<w;i++){const top=rj-hgt-Math.round(amp*Math.abs(Math.sin(i*(.19+sd*.07)+sd*2))+3*Math.sin(i*.05+sd));for(let j=top;j<h;j++)px(i,j,col);}
  /* the kapok: a huge pale-barked trunk on the left with flaring buttress roots, and a branch across the top */
  const tL=I(sl)-2,tR=wl-3,brJ=rj-84;
  for(let j=brJ-6;j<h;j++){let a=tL,b=tR;const root=j>bj-30?Math.pow((j-(bj-30))/30,1.6)*10:0;b+=Math.round(root);
   for(let i=a;i<=b;i++){const e=i-a,f=b-i,st=(e*3+Math.floor(j/5)*2)%11;let col=f<1?'#05060c':f<3?'#2c2426':st===0?'#241c1e':'#3e3436';if(f>=3&&f<6)col=S.by(i,j)<.5?'#5a4e4c':'#4a4042';if(S.by(i,j)<.05)col='#5a4e4c';px(i,j,col);}
   /* kapok thorns: little cones on the bark */
   if(j%9===4){const tx=b-1+((j/9|0)%2);px(tx+1,j,'#5a4e4c');px(tx+2,j,'#3e3436');px(tx+1,j+1,'#2c2426');}}
  /* buttress fins */
  for(let k=0;k<3;k++){const j0=bj-26+k*6;for(let j=j0;j<h;j++){const e=Math.round((j-j0)*.7);row(tR,tR+e+2,j,'#2a2834');px(tR+e+2,j,'#05060c');}}
  /* the branch: thick at the trunk, thinning to the right, bark lit along its top */
  for(let i=tL;i<w;i++){const u=(i-tL)/(w-tL),th=Math.round(L(9,4,u)),sag=Math.round(Math.sin(u*3.1)*2);for(let j=-1;j<th;j++){const jj=brJ+sag+j;px(i,jj,j===-1?'#05060c':j===0?'#5a4e4c':j===th-1?'#05060c':j===th-2?'#241c1e':(i*2+j*5)%13===0?'#241c1e':'#3e3436');}
   if(i%17===5)px(i,brJ+sag-2,'#3e3436');}
  /* the web between the trunk and the branch: spokes and a spiral */
  const wx=tR+2,wy=brJ+4;for(let k=0;k<7;k++){const an=Math.PI*(.02+.48*k/6),ln=22+(k%2)*4;for(let r=0;r<ln;r++){const i=Math.round(wx+Math.cos(an)*r),j=Math.round(wy+Math.sin(an)*r);if(S.by(i,j)<.75)px(i,j,'#8a8aa8');}}
  for(let r=4;r<24;r+=3)for(let k=0;k<28;k++){const an=Math.PI*.5*k/27,i=Math.round(wx+Math.cos(an)*(r+an*1.2)),j=Math.round(wy+Math.sin(an)*(r+an*1.2));if(S.by(i,j)<.6)px(i,j,'#6a6a8a');}
  /* hanging vines on the right */
  for(let k=0;k<4;k++){const i0=wr+3+k*5,ln=20+(k*13)%25;for(let j=0;j<ln;j++){const i=i0+Math.round(Math.sin(j*.3+k)*1.2);px(i,brJ+4+j,k%2?'#1c3424':'#24402c');if(j%5===2)px(i+1,brJ+4+j,'#2e5a36');}}
  /* the undergrowth: ferns and broad leaves along the foot, either side of the jar */
  for(let k=0;k<22;k++){const side=k%2,i0=side?wr+1+Math.floor(hs(k,5)*(w-wr-2)):Math.floor(hs(k,5)*(wl-1)),j0=bj+2-Math.floor(hs(k,6)*40),ln=6+Math.floor(hs(k,7)*8),dir=hs(k,8)<.5?-1:1;
   for(let r=0;r<ln;r++){const i=i0+Math.round(dir*r*.7),j=j0-Math.round(r*.9-r*r*.03);px(i,j,'#1c4a2a');if(r%2===0){px(i-1,j+1,'#123620');px(i+1,j+1,'#123620');}if(r===ln-1)px(i,j-1,'#2e6a3a');}}
  F.L.yard={cv,ox,oy,w:w*Q,h:h*Q,brJ,wx,wy};return F.L.yard;},
 bg0(c,g,s,t){if(!s.l)return;FXS.B_collect.cur=s;const F=FXS.B_collect,Y=F.lay2(g),{Q,x0,rim}=Y,yd=F.yard(g),dead=s.dnt!=null;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;c.drawImage(yd.cv,yd.ox,yd.oy,yd.w,yd.h);
  const cell=(i,j,col)=>{c.fillStyle=col;c.fillRect(yd.ox+i*Q,yd.oy+j*Q,Q,Q);},IJ=(x,y)=>[Math.floor((x-yd.ox)/Q),Math.floor((y-yd.oy)/Q)];
  /* twinkling stars */for(let k=0;k<14;k++){const i=Math.floor(hs(k,11)*yd.w/Q),j=Math.floor(hs(k,12)*(yd.brJ-4));if(((t*1.5+hs(k,13)*9)|0)%5===0)cell(i,j,'#ffffff');}
  /* dew on the web, catching the light now and then */for(let k=0;k<6;k++){const an=Math.PI*(.06+.07*k),r=6+k*3;if(((t*1.1+k*.7)|0)%4===0)cell(Math.round(yd.wx+Math.cos(an)*r),Math.round(yd.wy+Math.sin(an)*r),'#e8f4ff');}
  const cs=s.cast||{py:0,tg:0,hz:[],ls:1,lb:0};
  /* the story cocoons hanging from the branch: they sway, and burst when he is beaten */
  if(!s.storyGone)for(const q of F.webCoc(Y)){const[i0,j0]=IJ(q[0],q[1]),sw=Math.round(Math.sin(t*.9+q[2])*1);for(let j=0;j<q[2];j++)cell(i0+Math.round(sw*j/q[2]),j0+j,'#6e6e90');
   const ci=i0+sw,cj=j0+q[2]+3;for(let j=-3;j<=3;j++){const hw=Math.round(Math.sqrt(1-(j/3.6)**2)*2.2);for(let i=-hw;i<=hw;i++)cell(ci+i,cj+j,i===-hw||j===-3?'#d2d2e6':(i+j+20)%3===0?'#a2a2c2':'#bcbcd6');}
   cell(ci,cj+4,'#6e6e90');if(((t*.8+q[2])|0)%3===0)cell(ci-1,cj-1,'#fff6d0');}
  /* the hornets' gourd on the left, and the hornets circling it */
  {const[gi,gj]=IJ(x0-44*Q,rim-80*Q);for(let j=0;j<6;j++)cell(gi,gj+j,'#6e6e90');const gc=gj+11;for(let j=-5;j<=5;j++){const hw=Math.round(Math.sqrt(1-(j/5.4)**2)*(j<-2?2:4));for(let i=-hw;i<=hw;i++)cell(gi+i,gc+j,i===-hw||j===5?'#3e2006':i<0?'#b8781a':i<2?'#7a4a0e':'#5a360a');}
   cell(gi,gc+2,'#120a0c');cell(gi-1,gc+2,'#120a0c');
   for(const h of cs.hz){const hx=gi+Math.round(Math.cos(h.a)*h.r*(s.p2t!=null?1.6:1)),hy=gc+Math.round(Math.sin(h.a*1.3)*h.r*.7);cell(hx,hy,'#ffcc3a');cell(hx+(Math.cos(h.a)>0?-1:1),hy,'#1a1408');if(((t*20)|0)%2)cell(hx,hy-1,'#e4e8ff');}}
  /* Onini the python, coiled round the branch on the right, its head hanging down; it draws back when Anansi looks its way */
  {const G=F.L.cast.G,cvx=F.L.cast;if(F.L.pyT==null||t<F.L.pyT||t-F.L.pyT>.066){F.L.pyT=t;S.clear(G);const[bi,bj]=IJ(x0+46*Q,rim-82*Q),pyb=cs.py,sw=Math.sin(t*.9)*2*(1-pyb);
   const body=[[bi-10,bj+1],[bi-4,bj-2],[bi+2,bj+2],[bi+6,bj+6],[bi+4+sw*.4,bj+12-pyb*5],[bi+sw,bj+18-pyb*10],[bi-2+sw,bj+22-pyb*13]];
   const Sx=S.samples(body);S.tube(G,Sx,{r0:2.4,r1:1.6,m:MM.SN,p:8,f:(q,v,i,j,sh)=>((q.L*.45)%3)<1&&Math.abs(v)<.7?[MM.SB,sh]:Math.abs(v)>.7&&v>0?[MM.SN,Math.max(0,sh-1)]:undefined});
   const hd=body[body.length-1];S.ell(G,hd[0],hd[1]+1.5,2.4,2,{m:MM.SN,p:16,top:1});S.put(G,Math.round(hd[0])-1,Math.round(hd[1])+1,MM.EY,3,16);S.put(G,Math.round(hd[0])+1,Math.round(hd[1])+1,MM.EY,3,16);
   if(cs.tg<.5&&pyb<.5){S.put(G,Math.round(hd[0]),Math.round(hd[1])+4,MM.RD,3,24);S.put(G,Math.round(hd[0])+(((t*12)|0)%2?1:-1),Math.round(hd[1])+5,MM.RD,2,24);}
   S.outline(G,null,24);const b=S.paint(G,cvx.img,{});const pb=G.pb;if(pb)cvx.x.clearRect(pb[0],pb[1],pb[2]-pb[0]+1,pb[3]-pb[1]+1);if(b)cvx.x.putImageData(cvx.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);F.L.pyB=S.box(G)||pb;}const bb=F.L.pyB;if(bb){c.drawImage(cvx.cv,bb[0],bb[1],bb[2]-bb[0]+1,bb[3]-bb[1]+1,yd.ox+bb[0]*Q,yd.oy+bb[1]*Q,(bb[2]-bb[0]+1)*Q,(bb[3]-bb[1]+1)*Q);}}
  /* Osebo's eyes in the ferns, low on the right */
  if(cs.ls>.05){const[li,lj]=IJ(g.R+11*Q,g.bot-22*Q);c.globalAlpha=s.p*Math.ceil(cs.ls*3)/3;const op=cs.lb>0?0:1,dx=Math.round((s.lx||0)*1);
   for(const e of[0,4]){cell(li+e+dx,lj,op?'#e8f060':'#1c4a2a');if(op)cell(li+e+dx+1,lj,'#a8b020');}c.globalAlpha=s.p;}
  c.restore();},
 /* the jar's floor: forest litter, dark earth, fallen leaves and a toadstool (painted once per size) */
 bed(g){const F=FXS.B_collect,Y=F.lay2(g);if(F.L.bed)return F.L.bed;const{Q}=Y,w=Math.ceil(g.R-g.L),h=14*Q,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),P=(x,y,col)=>{c.fillStyle=col;c.fillRect(x*Q,y*Q,Q,Q);},cw=Math.floor(w/Q);
  for(let i=0;i<cw;i++){const top=Math.round(8+1.4*Math.sin(i*.23)+hs(i,7));for(let j=top;j<14;j++)P(i,j,j===top?'#4a3424':S.by(i,j)<.3?'#1e140e':'#2c1e14');}
  const lc=[['#8a5a1e','#5a3a12'],['#3e6a2a','#264a1a'],['#a8441c','#6a2a10']];
  for(let k=0;k<9;k++){const i=Math.floor(hs(k,8)*(cw-5))+2,j=Math.round(8+1.4*Math.sin(i*.23))-1,cc=lc[k%3];P(i,j,cc[0]);P(i+1,j,cc[0]);P(i+2,j,cc[1]);P(i+1,j-1,cc[0]);}
  {const i=Math.floor(cw*.78),b=8;for(let j=0;j<3;j++)P(i,b-j,'#e8dcc4');for(let k=-2;k<=2;k++)P(i+k,b-3,'#b42a26');P(i-1,b-4,'#e25634');P(i,b-4,'#b42a26');P(i+1,b-4,'#e25634');P(i,b-3,'#f6f0dc');}
  {const i=Math.floor(cw*.15);for(let k=0;k<9;k++)P(i+k,8-(k>>2),'#3a281e');}
  F.L.bed={cv,w,h};return F.L.bed;},
 blit(c,Ly,Y){const b=S.box(Ly.G)||Ly.G.pb;if(!b)return;const Q=Y.Q,w=b[2]-b[0]+1,h=b[3]-b[1]+1;c.drawImage(Ly.cv,b[0],b[1],w,h,Y.ox+b[0]*Q,Y.oy+b[1]*Q,w*Q,h*Q);},
 back(c,g,s,t){if(!s.l)return;const F=FXS.B_collect;F.cur=s;const Y=F.lay2(g);if(F.L.rt==null)F.render(g,s,s.age);const{Q}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,a=dead?(dn<3.4?1:Math.max(0,1-(dn-3.4)/.6)):1;
  c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;if(!s.l.map){const bd=F.bed(g);c.globalAlpha*=sm(s.age/1.2);c.drawImage(bd.cv,g.L,g.bot-bd.h+2*Q);}c.globalAlpha=s.p*Math.ceil(a*3)/3;
  F.blit(c,F.L.b,Y);
  /* husk shards from the molt */
  for(const h of s.husk){c.fillStyle=['#6c3e26','#46261c','#d2d2e6','#b8781a'][h.c];c.globalAlpha=s.p*Math.ceil((1-h.t/1.4)*3)/3;c.fillRect(fq(h.x,Q),fq(h.y,Q),h.w*Q,Q);if(h.w>1)c.fillRect(fq(h.x,Q),fq(h.y+Q,Q),Q,Q);}
  c.restore();},
 front(c,g,s,t){if(!s.l)return;const F=FXS.B_collect;F.cur=s;const Y=F.lay2(g),{Q}=Y;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;F.blit(c,F.L.f,Y);c.restore();},
 top(c,g,s,t){if(!s.l)return;FXS.B_collect.cur=s;const Q=fxBP(g);if(!s.mote||!s.mote.length)return;c.save();
  /* the freed stories: little golden sparks drifting up to the sky */
  for(const m of s.mote){const u=m.t/m.T;c.globalAlpha=s.p*Math.ceil((1-u)*4)/4;c.fillStyle=m.c?'#ffdc82':'#fff6d0';c.fillRect(fq(m.x,Q),fq(m.y,Q),Q,Q);if(((m.t*8)|0)%3===0){c.fillStyle='#e4aa34';c.fillRect(fq(m.x,Q)-Q,fq(m.y,Q),Q,Q);c.fillRect(fq(m.x,Q)+Q,fq(m.y,Q),Q,Q);c.fillRect(fq(m.x,Q),fq(m.y,Q)-Q,Q,Q);c.fillRect(fq(m.x,Q),fq(m.y,Q)+Q,Q,Q);}}
  c.restore();},
 ev(s,n,o,A,g){}
};
})();
