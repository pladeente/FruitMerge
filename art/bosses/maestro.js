/* The Maestro: sprite builder (art only, nothing here touches the game). Needs nb-kit.js.
   A haunted gramophone that conducts. His head is the horn: a great morning-glory bell of burgundy enamel and brass panels, a rolled brass lip,
   and in the middle the throat, ringed with piano keys for teeth, where two amber eyes glow in the dark. The bell's neck runs down to the tone arm
   on a mahogany cabinet: a record spins on top, four beat lamps glow along the front (1 2 3 4), a crank turns on its side. Two white gloves float
   beside him: the right holds the baton and beats time, the left shushes, points and fusses.
   Personality: a vain, exacting old conductor. Every beat matters to him. He beams when you land a merge on the beat, winces at a sloppy one,
   taps his baton for silence, and in phase 2 he loses his temper and the tempo with it.
   Every pose is drawn from its parameters on the boss grid (one cell = fxBP), never squashed, split or rotated at draw time.
   Coordinates: cells, the origin on the rim under the cabinet's middle. The bell's centre rests at (0,-48).
   API (each returns a baked image {cv,w,h,ax,ay}, cached by its options):
     MAE.bell(o)  o: mouth 'shut'|'hum'|'open'|'wide'|'grin'|'o'|'grimace'|'slack', eyes 'open'|'half'|'angry'|'shock'|'closed'|'wince'|'x'|'happy',
                  look [-1..1,-1..1], turn -1..1 (the throat swings toward the side he looks at), hot 0..1 (phase 2: the enamel glows ember red),
                  dent 0..1 (beaten: the lip buckles, keys missing), fade 0..1
     MAE.neck(dy) the brass neck from the tone arm up into the bell, dy = the bell's bob in cells
     MAE.cab(o)   o: lamp 0..3 (the lit lamp) or -1, flash 0..1, rec 0..7 (record spin frame), crank 0..7, arm 'play'|'lift'|'scratch', hot 0..1, dead 0..1
     MAE.hand(o)  o: side -1 left | 1 right, pose 'baton'|'tap'|'open'|'hush'|'point'|'fist'|'clap'|'limp'|'bow', bat [dx,dy] baton tip direction,
                  fade 0..1 */
(function(root){
if(typeof NBK==='undefined')return;
const K=NBK,{grid,part,put,has,ell,disc,rect,poly,cap,chain,line,shade,lit,by,bake,memo,mix,ramp}=K;
const C={
 br:['#4a2a0c','#7a4a14','#b07a22','#dcae3e','#f6dc78','#fff6c8'],          /* brass, dark to light */
 en:['#2a0a14','#4a1020','#701a2c','#9a2a3a','#c4485a'],                    /* burgundy enamel */
 hot:['#3a0a08','#7a1a10','#c0361a','#ff6a2a','#ffc04a'],                   /* enamel when it glows (phase 2) */
 mh:['#26100c','#3e1a12','#5c2818','#7e3a20','#a4542c'],                    /* mahogany */
 iv:['#7a6a58','#b8a890','#e6dccb','#fff6e0','#ffffff'],                    /* ivory keys */
 eb:['#120c16','#241a2a','#3a3044'],                                        /* ebony keys */
 th:['#08040a','#160a14','#2a0e1c','#4a1424'],                              /* the throat */
 ey:['#ff9a1a','#ffc83a','#fff0a0','#ffffff'],                              /* the eyes */
 gl:['#8a8aa8','#c4c4d8','#eeeef6','#ffffff'],                              /* gloves */
 rec:['#0c0a10','#1e1a26','#34303e','#56506a'],lab:['#8a1a20','#d03a3a','#ff7a5a'],
 lampOff:['#3a2a1a','#5a4228','#7a6040'],lampOn:['#ff9a1a','#ffd43b','#fff6c8','#ffffff'],k:'#2a1a3a'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v;
/* ---- the bell ---- */
const BR=23,BRY=21; /* radii in cells */
/* the throat's hole: a top edge and a bottom edge across its width (q = -1..1). The eyes live in its upper part, the keys ring it */
const JAW={shut:[8,s=>-6.5*s,s=>1.2*s],hum:[8,s=>-7*s,s=>3*s],open:[8.5,s=>-7*s,s=>6.5*s],wide:[10,s=>-8.2*s,s=>10*s],o:[6,s=>-7.5*s,s=>7.5*s],
 grin:[11,s=>-4.6-1.4*s,s=>7.2*s],grimace:[11,s=>-3.6-1.4*s,s=>2.2*s],slack:[8.5,s=>-6*s,(s,q)=>8*s-q*1.5]};
function jaw(m){return JAW[m]||JAW.hum;}
function hole(m,x,y){const[rx,T,B]=jaw(m),q=x/rx;if(q<=-1||q>=1)return false;const s=Math.sqrt(1-q*q);return y>=T(s,q)&&y<=B(s,q);}
function bell(o={}){const k='b'+JSON.stringify(o);return memo(M,k,()=>{
 const G=grid(66,62,33,31),m=o.mouth||'hum',lk=o.look||[0,0],tu=cl(o.turn||0,-1,1),hot=o.hot||0,dent=o.dent||0,P=hot>.5?C.hot:C.en;
 const tx=tu*3.5+lk[0]*.8,ty=lk[1]*.8+dent*3; /* where the throat sits: it swings toward where he looks */
 const rx=BR-Math.abs(tu)*1.2,NP=12;
 /* the bell: twelve petals, each scalloped at the edge, a rolled brass lip, enamel and brass panels that darken into the throat */
 part(G,G=>{ell(G,0,0,rx+1,BRY+1,(i,j,u0,v0)=>{const u=(i+.5)/rx,v=(j+.5)/BRY,a=Math.atan2(v,u),d0=Math.hypot(u,v);
   const ap=((a+Math.PI)/(Math.PI*2)*NP+.5)%1,edge=1-.07*Math.pow(Math.abs(ap-.5)*2,2.2)-(dent?(Math.sin(a*5+1.3)*.05+(v>.3?.05:0))*dent:0);if(d0>edge)return null;const d=d0/edge;
   if(d>.87){/* the rolled lip: its outer curve lit on the upper left, its inner curve in shade */const out=(d-.87)/.13,L=out>.45?.62-.42*Math.cos(a+2.25):.3+.32*Math.cos(a+2.25)-.1;return shade(C.br,L+(out>.55&&out<.8?.12:0),i,j,.3);}
   /* the bowl, drawn toward the throat (which may swing off centre) */
   const px=i+.5-tx*(1-d),py=j+.5-ty*(1-d),b=Math.atan2(py/BRY,px/rx),pf=(b+Math.PI)/(Math.PI*2)*NP+.5,pn=Math.floor(pf),pa=pf-pn,rc=Math.hypot(px,py);
   const arc=Math.min(pa,1-pa)*Math.PI*2*rc/NP;if(arc<.55&&rc>6)return shade(C.br,.62+.25*Math.cos(b+2.4)*-1,i,j,0); /* gold seams */
   /* concave: the upper left is in the lip's shadow, the lower right catches the light; darker the deeper it goes */
   let L=.3+.32*Math.cos(b-.85)*(.4+d*.6)+(d-.55)*.55;if(Math.abs(pa-.5)<.12&&d>.45&&d<.8&&Math.cos(b-.85)>.2)L+=.22; /* a gloss streak down each lit panel */
   return pn%2?shade(P,L,i,j,.35):shade(C.br.slice(0,5),L*.92,i,j,.35);});});
 const ox=tx,oy=ty+1,[jrx]=jaw(m);
 /* the throat's ring of keys: white keys with dark gaps, black keys on the outer half, set in the pattern of a piano (2s and 3s) */
 const RW=4.2,ring=(x,y)=>{for(const[a,b]of[[RW,0],[-RW,0],[0,RW],[0,-RW],[RW*.72,RW*.72],[-RW*.72,RW*.72],[RW*.72,-RW*.72],[-RW*.72,-RW*.72],[RW*.4,RW*.9],[-RW*.4,RW*.9],[RW*.4,-RW*.9],[-RW*.4,-RW*.9]])if(hole(m,x+a,y+b))return 1;return 0;};
 const depth=(x,y)=>{for(let r=.6;r<=RW;r+=.6)for(let a=0;a<8;a++){const c=Math.cos(a*Math.PI/4),s=Math.sin(a*Math.PI/4);if(hole(m,x+c*r,y+s*r))return r;}return 9;};
 part(G,G=>{for(let j=-16;j<=18;j++)for(let i=-18;i<=18;i++){const x=i+.5-ox,y=j+.5-oy;if(hole(m,x,y)||!ring(x,y))continue;
   if(dent>.3&&K.hs(Math.floor((Math.atan2(y,x)+4)*4),9)<dent*.4)continue; /* keys knocked out */
   const a=Math.atan2(y,x),rc=Math.max(4,Math.hypot(x,y)),N=24,kf=(a+Math.PI)/(Math.PI*2)*N,ki=Math.floor(kf),fr=kf-ki,gap=Math.min(fr,1-fr)*Math.PI*2*rc/N<.5,dp=depth(x,y);
   const bk=[1,1,0,1,1,1,0][(ki%7+7)%7],blk=bk&&(fr>.7||fr<.08)&&dp>2.3,blkE=bk&&(fr>.62||fr<.14)&&dp>2.1;
   if(blkE&&!blk){put(G,i,j,C.eb[0]);continue;}
   if(blk){put(G,i,j,shade(C.eb,dp>3.4?.7:.35,i,j,0));continue;}
   if(gap){put(G,i,j,dp<1.3?C.th[1]:'#5a4a3a');continue;}
   put(G,i,j,shade(C.iv,(dp<1.3?.38:dp>3.2?.62:.8)-(y<0?.1:0)+.12*Math.cos(a-.9),i,j,.2));}});
 part(G,G=>{for(let j=-16;j<=18;j++)for(let i=-18;i<=18;i++){const x=i+.5-ox,y=j+.5-oy;if(!hole(m,x,y))continue;
   const d=Math.hypot(x/jrx,y/8);put(G,i,j,shade(C.th,.62-d*.55+(hot*.3),i,j));}},{ol:null});
 /* the eyes, in the dark of the throat's upper part */
 const ey=o.eyes||'open',eY=m==='grin'||m==='grimace'?-1.2:-3.4;
 if(ey!=='none')for(const sx of[-1,1]){const ex=ox+sx*(m==='o'?2.8:3.8)+lk[0]*.8,eyy=oy+eY+lk[1]*.6;
  part(G,G=>{if(ey==='closed'||ey==='happy'){for(let i=-2;i<=1;i++){const jj=ey==='happy'?(i===-2||i===1?.5:-.5):(i===-2||i===1?-.5:.5);put(G,ex+i,eyy+jj,C.ey[1]);}put(G,ex+(ey==='happy'?-2:-2),eyy+(ey==='happy'?1.5:-1.5),C.ey[0]);put(G,ex+1,eyy+(ey==='happy'?1.5:-1.5),C.ey[0]);return;}
   if(ey==='x'){for(const q of[-1,0,1]){put(G,ex+q-.5,eyy+q,C.ey[0]);put(G,ex-q-.5,eyy+q,C.ey[0]);}return;}
   const rw=ey==='shock'?2.6:2.2,rh=ey==='half'?1.4:ey==='wince'?1:ey==='shock'?3:2.6;
   ell(G,ex,eyy,rw,rh,(i,j,u,v)=>{if(ey==='angry'&&v<-.25+u*sx*.85)return null;if(ey==='half'&&v<-.15)return null;
    const pu=(u-lk[0]*.45)**2+(v-lk[1]*.35-.15)**2<(ey==='shock'?.08:.16);if(pu&&ey!=='wince')return '#3a0a10';return shade(C.ey,.95-v*.3-Math.hypot(u,v)*.45,i,j,.2);});},{ol:null});}
 return bake(G,{fade:o.fade});},500);}
/* ---- the neck: from the tone arm's knuckle (17,-25) up behind the bell into its throat ---- */
function neck(dy=0){return memo(M,'n'+dy,()=>{const G=grid(36,80,12,76);
 part(G,G=>chain(G,[[17,-25.5,1.7],[18.6,-29.5,2.1],[16.5,-33+dy*.6,2.7],[10,-36.5+dy,3.6],[2,-39+dy,4.8]],(i,j,t,n)=>shade(C.br,.6-n*.38+(t>.85?-.15:0)+(Math.abs(n)<.2&&t>.2&&t<.8?.15:0),i,j,.3)));
 /* two brass bands round it */part(G,G=>{for(const[x,y,r]of[[18.4,-29.4,2.3],[13.4,-35+dy*.8,3.3]])disc(G,x,y,r,(i,j,u,v)=>Math.abs(u)<.3?shade(C.br,.85-v*.3,i,j,0):null);},{ol:null});
 return bake(G);});}
/* ---- the cabinet: mahogany, a gold-trimmed front with four beat lamps over a lyre grille, a crank on the right, the record on top ---- */
function cab(o={}){const k='c'+JSON.stringify(o);return memo(M,k,()=>{const G=grid(66,40,33,33),hot=o.hot||0;
 for(const sx of[-1,1])part(G,G=>{chain(G,[[sx*21,-4.5,1.9],[sx*23,-2.2,1.4],[sx*22,-.6,1.1]],(i,j,t,n)=>shade(C.mh,.55-n*.3*sx,i,j,0));rect(G,sx*22-1+(sx>0?1:-1),-1,2,1,C.br[3]);});
 part(G,G=>{rect(G,-25,-23,50,19,(i,j,w,h)=>{const x=i-25+.5,y=j-23+.5;let L=.6-x/50*.3-j/h*.12;if(j===h-1)L-=.25;
   /* gold trim: a frame round the front, a rail under the lamps */if((j===2||j===h-3)&&Math.abs(x)<22.5||Math.abs(Math.abs(x)-22)<.6&&j>=2&&j<=h-3||j===9&&Math.abs(x)<22)return shade(C.br,.62-x/60,i,j,0);
   /* the lyre grille under the rail: two curved gold arms and dark slots between */const gy=y+9.5;if(j>9&&j<h-3){const ly=Math.abs(Math.abs(x)-4.2+gy*.25-gy*gy*.06)<.6&&gy>-4&&gy<4.5;if(ly)return shade(C.br,.75-gy*.06,i,j,0);if(Math.abs(x)<3&&gy>-4&&gy<4&&j%2)return C.mh[0];
     if(Math.abs(Math.abs(x)-13)<4.5&&gy>-3.5&&gy<3.5)return shade(C.mh,.32+(Math.abs(x)>13?.05:0),i,j,0); /* two carved panels */}
   return shade(C.mh,L+(NBK.hs(i,j*3)<.06?-.12:0),i,j,.3);});
  rect(G,-26,-24,52,2,(i,j)=>shade(C.mh,j?.55:.9-i/52*.35,i,j,0));rect(G,-24,-4,48,1,(i)=>C.mh[1]);});
 /* four beat lamps on the front band: brass rings, glass that lights up on its beat */
 for(let b=0;b<4;b++){const lx=-15+b*10,ly=-17.5,on=o.lamp===b,fl=on?(o.flash||0):0;
  part(G,G=>{disc(G,lx,ly,2.8,(i,j,u,v)=>{const d=Math.hypot(u,v);if(d>.66)return shade(C.br,.7-v*.35-u*.2,i,j,0);return on?shade(C.lampOn,.55+fl*.45-v*.35-u*.15,i,j,0):shade(C.lampOff,.65-v*.4-u*.2,i,j,0);});});
  if(on)part(G,G=>{for(const[a,c2]of[[0,-4],[-4,0],[4,0],[-3,-3],[3,-3]])if(fl>.4||Math.abs(a)+Math.abs(c2)===4)put(G,lx+a-.5,ly+c2-.5,fl>.4?C.lampOn[2]:C.lampOn[1]);},{ol:null});}
 /* the crank */
 part(G,G=>{const a=(o.crank||0)/8*Math.PI*2,cx=26.5,cy=-12,hx=cx+Math.cos(a)*4,hy=cy+Math.sin(a)*4*.55;rect(G,25,-13,2,2,C.br[2]);line(G,cx,cy,hx,hy,C.br[3]);disc(G,hx+.5,hy+.5,1.3,(i,j,u,v)=>shade(C.mh,.75-v*.3,i,j,0));});
 /* the record: a black platter in clean groove bands, a fixed sheen, a red label whose white mark turns (8 frames) */
 part(G,G=>{ell(G,-5,-26.5,17,4.6,(i,j,u,v)=>{const d=Math.hypot(u,v),a=Math.atan2(v,u);
   if(d<.28){const mk=(o.rec||0)/8*Math.PI*2,da=Math.abs(((a-mk+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<.09)return '#fff6e0';if(da<.55&&d>.14)return '#fff6e0';return shade(C.lab,.65-v*.4,i,j,0);}
   if(d>.93)return C.rec[2];if((a>-2.6&&a<-1.9||a>.5&&a<1.1)&&d>.4&&d<.85)return C.rec[3];return Math.floor(d*7)%2?C.rec[1]:C.rec[0];});});
 /* the tone arm: a gold knuckle at the back right, the arm reaching over the record, the needle head */
 const arm=o.arm||'play',lift=arm==='lift'?2.5:0,nx=arm==='scratch'?-14:-8;
 part(G,G=>{disc(G,17,-25.5,2.6,(i,j,u,v)=>shade(C.br,.78-v*.4-u*.3,i,j,0));chain(G,[[16,-27,1],[8,-29.5-lift,.9],[nx+3,-28.5-lift,.9]],(i,j,t,n)=>shade(C.br,.8-n*.45,i,j,0));
  rect(G,nx,-29.5-lift,4,2,(i,j)=>shade(C.br,j?.45:.85,i,j,0));put(G,nx+1,-27.5-lift,C.k);});
 if(hot)part(G,G=>{for(let q=0;q<16;q++){const x=-24+Math.floor(NBK.hs(q,5)*48),y=-21+Math.floor(NBK.hs(q,6)*15);if(NBK.hs(q,7)<hot)put(G,x,y,q%3?C.hot[3]:C.hot[4]);}},{ol:null});
 return bake(G,{fade:o.fade});});}
/* ---- the gloves: big cartoon gloves, three stitches on the back, a rolled cuff. One cell = one boss cell, a hand about 14 cells across ---- */
function glove(G,o,sx){const ps=o.pose||'baton',W2=C.gl,S=2,sh=(i,j,u,v)=>shade(W2,.74-v*.32-u*.28*sx,i,j,.3),fing=(x0,y0,x1,y1,r)=>cap(G,x0*S,y0*S,r*S,x1*S,y1*S,r*S*.92,(i,j,s,n)=>shade(W2,.8-n*.3*sx-s*.1,i,j,.3));
 const cuff=(cy=5,cx=0)=>{part(G,G=>{ell(G,cx*S,cy*S,3.6*S,1.7*S,(i,j,u,v)=>shade(W2,.66-v*.25-u*.22,i,j,.3));});part(G,G=>{ell(G,cx*S,(cy+1.5)*S,2.9*S,1*S,(i,j,u,v)=>shade(W2,.42-u*.2,i,j,.3));});};
 const stitch=(y0=-.6)=>part(G,G=>{for(const f of[-1.2,0,1.2])line(G,f*S,y0*S,f*S,(y0+2)*S,W2[0]);},{ol:null});
 if(ps==='limp'){/* hanging from the wrist, fingers drooping */part(G,G=>{ell(G,0,0,3.6*S,3.2*S,sh);for(let f=0;f<4;f++)fing(-2.4+f*1.6,2,-2.2+f*1.45,6.2+(f===1||f===2?.7:0),1);fing(-3.2*sx,0,-4.6*sx,3.4,1);});cuff(-3.6);stitch(-1.6);return;}
 if(ps==='open'||ps==='bow'||ps==='clap'){/* palm to us, fingers up and spread, thumb out to the side */const sp=ps==='clap'?.3:1,lean=ps==='bow'?1.4*sx:0;
  cuff();part(G,G=>{ell(G,0,0,3.8*S,3.4*S,sh);for(let f=0;f<4;f++){const fx=(-2.4+f*1.6);fing(fx,-2,fx*(1+.42*sp)+lean,-6.6+Math.abs(f-1.5)*.9,1.05);}fing(-3.1*sx,.8,-5.8*sx,-1.6,1.05);});
  part(G,G=>{for(const f of[-1,1])line(G,f*1.2*S,0,f*1.2*S,2.6*S,W2[1]);line(G,-2*S,3*S,2*S,3*S,W2[1]);},{ol:null});return;}
 if(ps==='hush'){/* flat and level, palm down, fingers together pointing in */cuff(3.6,-1.2*sx);part(G,G=>{ell(G,-.4*sx*S,0,3.8*S,2.6*S,sh);for(let f=0;f<4;f++)fing(1*sx,-1.6+f*1.05,6.2*sx-Math.abs(f-1.4)*.5*sx,-1.4+f*1.05,.62);fing(-1*sx,-2.2,1.2*sx,-3.6,.9);});stitch(-1.2);return;}
 if(ps==='point'){cuff();part(G,G=>{disc(G,0,0,3.5*S,sh);for(let f=0;f<3;f++)disc(G,(-1.8+f*1.4)*sx*S,-2.2*S,1.1*S,sh);fing(1.6*sx,-1.6,5.8*sx,-4.6,1);fing(-2.6*sx,-.4,-3.8*sx,-3.2,1);});stitch(0);return;}
 /* a fist (baton, tap, fist): knuckles toward us, the thumb over the top */
 cuff();part(G,G=>{ell(G,0,0,3.8*S,3.4*S,sh);for(let f=0;f<4;f++)disc(G,(-2.3+f*1.55)*S,-2.4*S,1.1*S,sh);});
 part(G,G=>{fing(-2.8*sx,-.2,1.4*sx,-2.8,1.05);});stitch(-.2);}
function hand(o={}){const k='h'+JSON.stringify(o);return memo(M,k,()=>{const sx=o.side||1,G=grid(50,50,25,25),ps=o.pose||'baton';
 if(ps==='baton'||ps==='tap'){/* the baton first, so the fist closes over it: a cork grip, a white shaft */const[bx,by_]=o.bat||[1,-1],L=Math.hypot(bx,by_)||1,ux=bx/L,uy=by_/L,len=ps==='tap'?16:21,y0=-4;
  part(G,G=>{for(const q of[0,1]){const px=-uy*q*.6,py=ux*q*.6;line(G,px+ux*3,y0+py+uy*3,px+ux*len,y0+py+uy*len,q?'#e6dccb':'#fff6e0');}});
  part(G,G=>{cap(G,-ux*4.2,y0-uy*4.2,1.9,ux*2.4,y0+uy*2.4,1.5,(i,j,s,n)=>shade(['#5c2818','#7e3a20','#a4542c','#c87a44'],.6-n*.4,i,j,.3));});}
 glove(G,o,sx);return bake(G,{fade:o.fade});});}
/* a quaver: the notes that float out of the horn (3 sizes, plain or beamed pair) */
function note(o={}){const k='q'+JSON.stringify(o);return memo(M,k,()=>{const G=grid(14,16,4,12),col=o.c||'#ffd43b',sz=o.s||1,pair=o.pair;
 part(G,G=>{ell(G,0,0,1.6*sz,1.2*sz,(i,j,u,v)=>v<-.2&&u<0?'#fff6c8':col);const sx=Math.round(1.3*sz);rect(G,sx,-7*sz,1,7*sz,col);
  if(pair){ell(G,5*sz,-1*sz,1.6*sz,1.2*sz,col);rect(G,sx+Math.round(5*sz),-8*sz,1,7*sz,col);rect(G,sx,-7*sz,Math.round(5*sz)+1,Math.max(1,Math.round(sz)),col);rect(G,sx,-8*sz,Math.round(5*sz)+1,1,col);}
  else{put(G,sx+1,-7*sz+1,col);put(G,sx+2,-7*sz+2,col);put(G,sx+2,-7*sz+3,col);}});return bake(G,{fade:o.fade});});}
/* a ghost couple waltzing: two pale figures turning round each other, drawn from where each stands on the turn (8 frames a turn), never a spun image.
   fr 0..7 the turn, p2 1 = they glow red, bow 0..1 = the bow at the end, fade 0..1 */
function ghost(o={}){const k='g'+JSON.stringify(o);return memo(M,k,()=>{const S=1.5,G=grid(36,34,18,32),th=(o.fr||0)/8*Math.PI*2,bw=o.bow||0,
  R=o.p2?['#4a1a2a','#8a2a3a','#d0606a','#ffb0a0','#ffe4dc']:['#1e2c58','#3e5a96','#7aa0d8','#b8d8f6','#eef8ff'],D=o.p2?['#2a0a14','#4a1424','#7a2a3a']:['#141c3a','#26365e','#3e5486'];
 G.ol=o.p2?'#2a0612':'#0e1630';
 const figs=[{t:'L',a:th},{t:'M',a:th+Math.PI}].map(f=>({...f,x:Math.cos(f.a)*(1.8+bw*1.4),z:Math.sin(f.a)})).sort((a,b)=>a.z-b.z);
 for(const f of figs){const X=f.x,back=f.z<0,sd=X<0?-1:1,lean=bw*sd*1.2,ox=figs.find(q=>q!==f).x,s=v=>v*S;
  if(f.t==='L')part(G,G=>{ /* a ball gown: a wide bell of a skirt with flounces, a bodice, an arm on his shoulder, hair up in a bun */
   poly(G,[[s(X-1.2),s(-7.6)],[s(X+1.2),s(-7.6)],[s(X+3.9),s(-1.4)],[s(X+3.4),0],[s(X-3.4),0],[s(X-3.9),s(-1.4)]],(i,j,u,v)=>shade(R,.82-u*.42-(v>.82?.15:0)+(Math.floor(v*4)%2&&v>.4?.06:0),i,j,.3));
   cap(G,s(X),s(-7.4),s(1.05),s(X+lean*.4),s(-10),s(1),(i,j,q,n)=>shade(R,.72-n*.3,i,j));
   disc(G,s(X+lean*.7),s(-11.7+bw*1.6),s(1.45),(i,j,u,v)=>shade(R,.95-v*.3-u*.25,i,j));
   disc(G,s(X+lean*.7)+(back?0:-1),s(-13.2+bw*1.6),s(.85),D[2]);
   if(!bw)cap(G,s(X),s(-9.4),.7,s((X+ox)/2),s(-10),.7,R[2]);else cap(G,s(X),s(-8.8),.7,s(X+sd*2.6),s(-6.4),.7,R[2]);});
  else part(G,G=>{ /* tails: dark coat, pale shirt front, trousers, slicked hair */
   for(const lx of[-.6,.6])cap(G,s(X+lx),s(-6.6),s(.62),s(X+lx*1.4),s(-.4),s(.58),(i,j,q,n)=>shade(D,.55-n*.3,i,j));
   cap(G,s(X),s(-6.4),s(1.45),s(X+lean*.5),s(-10.2),s(1.3),(i,j,q,n)=>Math.abs(n)<.3&&!back?shade(R,.8,i,j):shade(D,.75-n*.3,i,j));
   cap(G,s(X-.8*sd),s(-7.2),s(.75),s(X-2*sd),s(-4.2),s(.45),D[1]);
   disc(G,s(X+lean*.7),s(-11.5+bw*1.8),s(1.4),(i,j,u,v)=>v<-.3?D[1]:shade(R,.9-v*.3-u*.25,i,j));
   if(!bw)cap(G,s(X),s(-9.4),.8,s((X+ox)/2),s(-8.4),.7,D[2]);else cap(G,s(X),s(-9),.8,s(X+sd*1.6),s(-6),.7,D[2]);});
  if(back&&!bw){const hy=s(f.t==='L'?-11.8:-11.6),hx=s(X+lean*.7);put(G,hx-1.4,hy,D[0]);put(G,hx+.6,hy,D[0]);}}
 return bake(G,{fade:o.fade});},400);}
root.MAE={C,bell,neck,cab,hand,note,ghost,BR,BRY,BY:-50};

})(typeof window!=='undefined'?window:globalThis);
