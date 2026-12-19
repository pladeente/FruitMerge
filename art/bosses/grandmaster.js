/* The Grandmaster: sprite builder (art only, nothing here touches the game). Needs nb-kit.js.
   A porcelain chess automaton, two hundred years old, behind an inlaid walnut chess cabinet. Powdered wig with rolled curls, a white porcelain
   face with painted rosy cheeks and a hinged marionette jaw, one blue glass eye and one cracked; a green brocade coat with gold frogging and
   a lace jabot, a broken chest panel with brass gears turning inside, a big wind-up key in his back. His right arm is a brass lazy-tongs
   (a scissor arm) that reaches out over the jar to drop his own black lacquered fruit.
   Personality: courteous, cold, never in a hurry. He bows, says "Your move", taps the cabinet while you think, and says "Check" in phase 2.
   The secret: inside the cabinet a mouse in a tiny powdered wig runs on a wheel. You only see it when he is beaten.
   Every pose is drawn from its parameters on the boss grid (one cell = fxBP), never squashed, split or rotated at draw time.
   Coordinates: cells, the origin on the rim under the cabinet's middle.
   API (each returns a baked image {cv,w,h,ax,ay}, cached by its options):
     GM.body(o)  o: eyes 'open'|'closed'|'check'|'dead', look -1..1, jaw 0|1|2 (closed, talking, dropped), bow 0..3 (how far he bows),
                    gear 0..3, key 0..3 (the wind-up key turning), lh 'rest'|'gest'|'tap'|'tap2'|'limp', hot 0|1 (phase 2: his cracked eye burns red),
                    slump 0..2 (beaten), fade 0..1
     GM.cab(o)   o: door 0..3 (closed to open), mouse 0..3 (the mouse on its wheel: run frames; 4 = looks at you, 5 = shrugs), sp 0|1 (sparks)
     GM.hand(o)  the right hand at the end of the scissor arm: o.pose 'grip'|'open'
     GM.tongs(c,x0,y0,x1,y1,Q)  draws the brass scissor arm between two world points on the grid (drawn per frame from its links)
     GM.C        the palette */
(function(root){
if(typeof NBK==='undefined')return;
const K=NBK,{grid,part,put,has,ell,disc,rect,poly,cap,chain,line,shade,lit,bake,memo}=K;
const C={
 pc:['#6a5a66','#a8989e','#d4cacc','#f2ecee','#ffffff'],               /* porcelain */
 wg:['#7a7a8c','#a4a4b4','#cacad6','#ececf4','#ffffff'],               /* the powdered wig */
 ct:['#0a2016','#143a24','#205a34','#2e7a44','#48a05e'],               /* green brocade coat */
 br:['#4a2a0c','#7a4a14','#b07a22','#dcae3e','#f6dc78','#fff6c8'],     /* gold and brass */
 wn:['#1e0e08','#3a1c10','#5a2e18','#7e4422','#a4602e'],               /* walnut */
 mp:['#8a6a40','#c8a46a','#ecd09a'],                                   /* maple inlay */
 iris:['#14285a','#2a4ea0','#4a7ae0','#9ac0ff'],red:['#3a0408','#a01010','#ff3a2a','#ffb08a'],
 ck:'#f0a0b0',lip:['#7a1a2a','#c0405a'],lace:['#b8b0c0','#eae6f0','#ffffff'],k:'#2a1a3a',
 ms:['#7a7080','#b8b0b8','#e8e2e8'],msP:'#ff9aa8'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v;
/* a gear: teeth drawn round its rim at the angle for frame f (each frame its own drawn gear, never a rotated picture) */
function gear(G,cx,cy,r,f,n,ramp){const a0=f/4*(Math.PI*2/n);disc(G,cx,cy,r,(i,j,u,v)=>{const a=Math.atan2(v,u),rr=Math.hypot(u,v),tooth=Math.cos((a-a0)*n)>.2;if(rr>.78&&!tooth)return null;if(rr<.28)return rr<.14?C.br[0]:C.br[2];
  if(rr>.42&&rr<.58&&Math.cos((a-a0)*3)>.6)return C.br[1];return shade(ramp||C.br,.72-v*.3-u*.2,i,j,0);});}
/* ---- the automaton above the cabinet: torso, head, left arm, the key ---- */
function body(o={}){const key='b'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(70,80,35,76),bow=o.bow||0,sl=o.slump||0,hd=bow*1.4+sl*2.2,hot=o.hot?1:0;
 /* the wind-up key in his back, sticking out on his left: the shaft, then the bow seen edge-on as it turns */
 part(G,G=>{rect(G,-21,-33,7,2,(i,j)=>shade(C.br,j?.4:.75,i,j,0));const kw=[3,2,1,2][o.key||0];ell(G,-23.5,-32,kw+.4,4.2,(i,j,u,v)=>Math.abs(u)<.45&&Math.abs(v)<.5&&kw>1?null:shade(C.br,.75-v*.35-u*.2,i,j,0));});
 /* the coat: shoulders, two fronts, gold frogging, the open chest panel with gears */
 part(G,G=>{poly(G,[[-15,-37],[15,-37],[17,-30],[16,-19],[-16,-19],[-17,-30]],(i,j,u,v)=>{const x=i+.5;let L=.55-(x/18)*.25-v*.25;const frog=Math.abs(x)>2.5&&Math.abs(x)<8&&(j+40)%4===0&&j<-22;if(frog)return shade(C.br,.75-Math.abs(x)*.02,i,j,0);
   const brc=(i*3+j*5)%7===0;return shade(C.ct,L+(brc?.14:0),i,j,.3);});
  /* the lapels' gold edge */for(let j=-37;j<-19;j++){put(G,-2-Math.max(0,(j+30)*.0),j,C.br[3]);put(G,1,j,C.br[2]);}});
 part(G,G=>{rect(G,5,-31,7,8,(i,j)=>C.br[0]);gear(G,7.5,-28,3,o.gear||0,8);gear(G,10.4,-25.4,2.2,(4-(o.gear||0))%4,6);if(o.sp)for(const[a,b]of[[12,-31],[4,-24]])put(G,a,b,'#fff6c8');},{ol:C.br[0]});
 /* the lace jabot spilling from his collar */
 part(G,G=>{for(let k=0;k<4;k++)ell(G,0,-36+k*2.3,3.2-k*.4,1.5,(i,j,u,v)=>shade(C.lace,.75-v*.4+(Math.abs(u)>.7?-.3:0),i,j,0));});
 /* the left arm: sleeve with a gold cuff, a porcelain hand */
 const lh=o.lh||'rest';
 part(G,G=>{const E=lh==='gest'?[-22,-30]:lh==='limp'?[-18,-24]:[-19,-27],H=lh==='gest'?[-25,-35]:lh==='limp'?[-18,-19.5]:lh==='tap2'?[-14,-22]:[-14,-21];
   chain(G,[[-14,-35,3],[E[0],E[1],2.6],[H[0]+(lh==='gest'?1:-.5),H[1]+(lh==='gest'?2:-1),2.2]],(i,j,t,n)=>t>.78?shade(C.br,.7-n*.3,i,j,0):shade(C.ct,.55-n*.3,i,j,.3));});
 part(G,G=>{const H=lh==='gest'?[-25,-37]:lh==='limp'?[-18,-19]:lh==='tap2'?[-14,-21.5]:[-14,-20.5];
   ell(G,H[0],H[1],2.4,1.6,(i,j,u,v)=>shade(C.pc,.75-v*.4-u*.15,i,j,0));
   if(lh==='gest')for(let k=0;k<4;k++)line(G,H[0]-2+k,H[1]-1,H[0]-3+k*1.2,H[1]-3.2,C.pc[3]);
   else if(lh==='tap'||lh==='tap2')line(G,H[0]+2,H[1],H[0]+3,H[1]+(lh==='tap2'?1:-1),C.pc[3]);});
 /* the right shoulder and upper arm, down to the elbow where the scissor arm is fixed */
 part(G,G=>{chain(G,[[14,-35,3],[18,-29,2.6]],(i,j,t,n)=>shade(C.ct,.6-n*.3,i,j,.3));disc(G,18.5,-28.5,2,(i,j,u,v)=>shade(C.br,.75-v*.3-u*.3,i,j,0));});
 /* his neck, a little brass collar */
 part(G,G=>{rect(G,-2,-41+hd,4,3,(i,j)=>shade(C.br,.6-i*.1,i,j,0));});
 /* the head: porcelain egg, a hinged jaw */
 const hy=-50+hd,jaw=o.jaw||0;
 part(G,G=>{ell(G,0,hy,7,8.4,(i,j,u,v,w)=>{const L=lit(u,v,w,.4)+.12;if(v>.38&&Math.abs(u)<.42&&jaw>0)return null;
   /* the marionette lines down from the corners of the mouth */if(Math.abs(Math.abs(u)-.42)<.07&&v>.3)return C.pc[1];
   if((u-(-.55))**2+(v-.22)**2<.03||(u-.55)**2+(v-.22)**2<.03)return C.ck;return shade(C.pc,L,i,j,.3);});
  /* the dropped jaw: the chin block moves down, a dark gap above it */
  if(jaw>0){const d=jaw===2?3:1.5;rect(G,-3,Math.round(hy+3.3),6,Math.round(d),C.k);ell(G,0,hy+5.6+d,3,2.2,(i,j,u,v)=>shade(C.pc,.7-v*.4,i,j,0));}});
 /* the face: painted brows, glass eyes (the right one cracked), a painted mouth */
 part(G,G=>{const ey=o.eyes||'open',lk=Math.round((o.look||0)*1.2),brT=ey==='check'||hot?1:0;
  for(const sd of[-1,1]){const ex=2.8*sd-.5,eyy=hy-1.2;
   for(let d=0;d<3;d++)put(G,ex+sd*(d-1)-.0,eyy-2.8+(brT?(sd*(d-1))*.5:0)-(ey==='closed'||bow?-.6:0),C.k);
   if(ey==='closed'||ey==='dead'&&sd<0||bow>1){for(let d=-1;d<2;d++)put(G,ex+d,eyy+.4,C.k);continue;}
   if(ey==='dead'){put(G,ex-1,eyy-1,C.k);put(G,ex+1,eyy+1,C.k);put(G,ex,eyy,C.k);put(G,ex+1,eyy-1,C.k);put(G,ex-1,eyy+1,C.k);continue;}
   const R=sd>0&&(hot||ey==='check')?C.red:C.iris;
   rect(G,ex-1,eyy-1,3,3,(i,j)=>{const x=i-1,y=j-1;if(x===lk&&y===0)return C.k;if(x===lk-1&&y===-1)return '#ffffff';return R[(y<0?2:1)];});
   put(G,ex-2,eyy,C.pc[0]);put(G,ex+2,eyy,C.pc[0]);}
  /* the crack across his right eye */for(const[a,b]of[[2,-55],[3,-54],[3,-53],[4,-52],[2,-48],[3,-49],[5,-51],[6,-50]])put(G,a,b+hd,hot?C.red[2]:C.pc[0]);
  /* the painted mouth, a small rosebud */if(!jaw){put(G,-1.5,hy+3,C.lip[1]);put(G,.5,hy+3,C.lip[1]);put(G,-.5,hy+3.6,C.lip[1]);put(G,-.5,hy+4.4,C.lip[0]);put(G,-2.5,hy+3.6,C.pc[1]);put(G,1.5,hy+3.6,C.pc[1]);}
  /* a beauty mark */put(G,-4.4,hy+2,C.k);},{ol:null});
 /* the wig: a tall powdered top, two rolled curls each side, a black ribbon at the back peeking out */
 /* under the wig: a bald porcelain crown with a brass winding screw (seen once the wig has flown off) */
 if(o.wig)part(G,G=>{ell(G,0,hy-5.2,6.8,4.4,(i,j,u,v,w)=>v>.35?null:shade(C.pc,lit(u,v,w,.4)+.1,i,j,0));disc(G,2,hy-8,1.4,(i,j,u,v)=>shade(C.br,.8-v*.3-u*.3,i,j,0));put(G,1.5,hy-8.5,C.br[0]);put(G,2.5,hy-7.5,C.br[0]);});
 else wigOn(G,hy);
 return bake(G,{fade:o.fade});});}
/* the powdered wig: a tall top, two rolled curls each side, a black ribbon at the back; drawn on G round head height hy */
function wigOn(G,hy){const wx=0,wy=0;
 part(G,G=>{ell(G,wx,hy-6.6+wy,8.2,5.6,(i,j,u,v,w)=>{if(v>.4&&Math.abs(u)<.62)return null;const L=lit(u,v,w,.35)+((i*7+j*3)%5===0?-.12:0)+(Math.abs(v+.1+Math.sin(u*6)*.15)<.08?-.2:0);return shade(C.wg,L,i,j,.4);});
  for(const sd of[-1,1])for(const[y,r]of[[hy-1.6,2.5],[hy+2.6,2.3]])ell(G,8.3*sd+wx,y+wy,r+.3,r,(i,j,u,v,w)=>{const sp=Math.abs(Math.hypot(u,v)-.5)<.14;return shade(C.wg,lit(u,v,w,.3)+(sp?-.25:0),i,j,0);});});
 part(G,G=>{for(const sd of[-1,1])ell(G,11*sd+wx,hy+5+wy,1.6,1.1,C.k);},{ol:null});}
/* the wig on its own, flying off and lying on the board */
function wig(){return memo(M,'w',()=>{const G=grid(30,22,15,14);wigOn(G,0);return bake(G);});}
/* ---- the cabinet: walnut, a chessboard top, maple inlay, a centre door with the secret inside ---- */
function cab(o={}){const key='c'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(66,34,33,29),dr=o.door||0;
 /* bun feet */for(const sd of[-1,1])part(G,G=>{ell(G,sd*24,-.6,2.6,1.4,(i,j,u,v)=>shade(C.wn,.6-v*.4,i,j,0));});
 /* the body */
 part(G,G=>{rect(G,-28,-17,56,15,(i,j,w,h)=>{const x=i-28+.5;if(j===0)return shade(C.br,.7,i,j,0);if(j===h-1)return C.wn[0];
   /* panels: a moulded frame round two side panels with a maple star inlay */for(const sd of[-1,1]){const px=sd*18.5,dx=x-px,dy=j-7.5;if(Math.abs(Math.abs(dx)-7)<.6&&Math.abs(dy)<5.5||Math.abs(Math.abs(dy)-5)<.6&&Math.abs(dx)<7)return C.wn[3];
     const st=Math.abs(dx)+Math.abs(dy)*1.4<3.2||Math.abs(dx)<.6&&Math.abs(dy)<4.2||Math.abs(dy)<.6&&Math.abs(dx)<4.2;if(st&&Math.abs(dx)<7&&Math.abs(dy)<5)return shade(C.mp,.8-dy*.05,i,j,0);}
   return shade(C.wn,.55-x/80-j*.02+((i*5+j)%9===0?-.12:0),i,j,.3);});
  /* the chessboard top in perspective: three ranks of squares, each rank two cells deep, narrowing away from you; a brass front edge */
  for(let r=0;r<3;r++)for(let d=0;d<2;d++){const y=-23+r*2+d,inset=(2-r)*1.5+(1-d)*.7,x0=-27+inset,x1=27-inset,n=10,sw=(x1-x0)/n;
   for(let i=Math.ceil(x0);i<Math.floor(x1);i++){const k=Math.floor((i+.5-x0)/sw),dk=(k+r)%2;put(G,i,y,dk?(d?C.wn[2]:C.wn[3]):(d?C.mp[1]:C.mp[2]));}
   put(G,Math.ceil(x0)-1,y,C.wn[1]);put(G,Math.floor(x1),y,C.wn[1]);}
  for(let i=-28;i<28;i++)put(G,i,-17,shade(C.br,.75,i,-17,0));});
 /* two pieces left on the board: a white pawn and a black king */
 part(G,G=>{disc(G,-21,-27,1.3,(i,j,u,v)=>shade(C.pc,.85-v*.3-u*.2,i,j,0));rect(G,-22,-26,3,2,(i,j)=>shade(C.pc,.7-i*.15,i,j,0));rect(G,-23,-24,5,1,(i,j)=>shade(C.pc,.6-i*.08,i,j,0));});
 part(G,G=>{const B=['#0a0a14','#241e32','#463e58'];rect(G,20,-28,3,4,(i,j)=>shade(B,.7-i*.25,i,j,0));rect(G,19,-24,5,1,(i,j)=>shade(B,.6-i*.1,i,j,0));put(G,21,-29,C.br[3]);put(G,21,-30,C.br[4]);put(G,20,-30,C.br[3]);put(G,22,-30,C.br[3]);put(G,21,-31,C.br[4]);});
 /* the door in the middle: closed, then swinging open on its left hinge (each stage drawn), the dark inside with its secret */
 part(G,G=>{const x0=-8,x1=8,y0=-15,y1=-4;
  if(dr>0){rect(G,x0,y0,x1-x0,y1-y0,(i,j)=>shade(['#06040a','#100a14','#1a1420'],.3+j*.05,i,j,0));
   /* the wheel and the mouse in its wig */const m=o.mouse||0;/* a brass running wheel: rim, axle, four spokes at the angle for this frame */disc(G,0,-9.5,5.4,(i,j,u,v)=>{const rr=Math.hypot(u,v),a=Math.atan2(v,u)-m*Math.PI/8;if(rr>.8)return shade(C.br,.6-v*.3,i,j,0);if(rr<.18)return C.br[3];if(Math.abs(Math.sin(2*a))<.22/Math.max(rr,.2))return C.br[1];return null;});
   const MS=(i,j,u,v)=>shade(C.ms,.78-v*.35-u*.15,i,j,0);
   if(m<4){/* running, side on, facing left: body, head, ear, tail, feet, the little wig on its head */const by=-6.8+(m%2?-.5:0);
    ell(G,.6,by,2.9,1.9,MS);ell(G,-2.6,by-.6,1.8,1.5,MS);disc(G,-1.8,by-2.2,1,(i,j)=>C.ms[1]);put(G,-1.8,by-2.2,C.msP);put(G,-4.4,by-.4,C.msP);put(G,-3.2,by-1,'#000');
    for(const[x,y]of[[3.5,by-.4],[4.5,by-1],[5.2,by-1.8]])put(G,x,y,C.msP);
    const ft=m%2?[[-1.5,by+1.8],[2.5,by+1.4]]:[[-.5,by+1.6],[1.5,by+1.8]];for(const[x,y]of ft)put(G,x,y,C.msP);
    ell(G,-2.2,by-2.6,1.4,.9,(i,j)=>C.wg[3]);put(G,-.8,by-2,C.wg[2]);put(G,-.8,by-1.4,C.wg[1]);}
   else{/* stopped: turned to face you, sat up on its back legs; 5 lifts its paws in a shrug */const by=-7.2;
    ell(G,0,by,2.3,2.5,MS);ell(G,0,by+.6,1.3,1.5,(i,j)=>C.ms[2]);ell(G,0,by-3.6,2,1.7,MS);
    for(const sd of[-1,1]){disc(G,2.2*sd,by-5,1.1,(i,j)=>C.ms[1]);put(G,2.2*sd,by-5,C.msP);put(G,.9*sd,by-3.8,'#000');}
    put(G,0,by-2.8,C.msP);ell(G,0,by-5.3,1.6,.8,(i,j)=>C.wg[3]);put(G,-1.8,by-4.4,C.wg[2]);put(G,1.8,by-4.4,C.wg[2]);
    if(m===5){put(G,-3,by-2,C.msP);put(G,3,by-2,C.msP);put(G,-2.4,by-1,C.ms[1]);put(G,2.4,by-1,C.ms[1]);}else{put(G,-1,by-.6,C.msP);put(G,1,by-.6,C.msP);}
    put(G,2.6,by+2.2,C.msP);put(G,3.4,by+1.6,C.msP);}}
  const ow=[16,11,6,2][dr];rect(G,x0,y0,ow,y1-y0,(i,j,w,h)=>{const ed=i===0||i===w-1||j===0||j===h-1;if(ed)return C.wn[4];return shade(C.wn,.5+(dr?-.15:0)-i*.01,i,j,.2);});
  if(dr<2){put(G,x0+ow-3,y0+5,C.br[4]);put(G,x0+ow-3,y0+6,C.br[2]);}
  /* keyholes on the drawer rail */put(G,-19,-15.5,C.br[4]);put(G,18,-15.5,C.br[4]);});
 return bake(G);});}
/* ---- his right hand, seen from the back: a gold cuff, the porcelain palm, four fingers curled down round the fruit (grip) or spread open (open) ---- */
function hand(o={}){const ps=o.pose||'grip';return memo(M,'h'+ps,()=>{const G=grid(20,18,10,5);
 part(G,G=>{rect(G,-3,-5,6,2,(i,j)=>shade(C.br,.8-i*.1-j*.2,i,j,0));rect(G,-2,-3,4,1,C.lace[1]);});
 part(G,G=>{ell(G,0,0,3.2,2.2,(i,j,u,v)=>shade(C.pc,.8-v*.3-u*.2,i,j,0));
  if(ps==='grip'){for(let k=0;k<4;k++){const x=-3+k*2;rect(G,x,1,1,k===0||k===3?3:4,(i,j)=>shade(C.pc,.75-j*.12-(k-1.5)*.05,i,j,0));}
   rect(G,3,-1,2,2,(i,j)=>shade(C.pc,.7-i*.2,i,j,0));}
  else{for(const[a,b,c2,d]of[[-2.5,1,-5.5,4],[-1,1.5,-2,5.5],[1,1.5,2,5.5],[2.5,1,5.5,4]])line(G,a,b,c2,d,C.pc[3]);rect(G,3,-2,2,1,C.pc[3]);put(G,5,-3,C.pc[3]);}});
 /* the knuckle lines between the fingers */
 if(ps==='grip')part(G,G=>{for(let k=0;k<3;k++)put(G,-2+k*2,1,C.pc[1]);},{ol:null});
 return bake(G);});}
/* ---- the scissor arm: brass links crossing in diamonds from (x0,y0) to (x1,y1), drawn on the grid every frame.
   Fixed links: folded up it is a stack of tall diamonds, run out it flattens, as real lazy tongs do. A one-cell line, outlined, bright pivots ---- */
function tongs(c,x0,y0,x1,y1,Q){const n=8,link=8*Q,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,px=-uy,py=ux,seg=L/n,w=Math.sqrt(Math.max(Q*Q*.6,link*link/4-seg*seg/4));
 const P=(t,s)=>[x0+dx*t+px*w*s,y0+dy*t+py*w*s],cells=new Map(),add=(x,y,col,z)=>{const k=Math.round(x/Q)+','+Math.round(y/Q),o=cells.get(k);if(!o||o.z<=z)cells.set(k,{col,z});};
 const seg2=(a,b,col,z)=>{const m=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(Q*.5)));for(let k=0;k<=m;k++)add(a[0]+(b[0]-a[0])*k/m,a[1]+(b[1]-a[1])*k/m,col,z);};
 for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,a=k===0?[x0,y0]:P(t0,1),b=k===0?[x0,y0]:P(t0,-1),e=k===n-1?[x1,y1]:P(t1,-1),f=k===n-1?[x1,y1]:P(t1,1);seg2(a,e,C.br[3],1);seg2(b,f,C.br[2],2);}
 for(let k=1;k<n;k++){for(const s of[1,-1]){const[x,y]=P(k/n,s);add(x,y,C.br[5],3);}const[x,y]=P((k-.5)/n,0);add(x,y,C.br[1],4);}
 c.fillStyle=C.k;for(const k of cells.keys()){const[i,j]=k.split(',').map(Number);c.fillRect((i-1)*Q,j*Q,Q*3,Q);c.fillRect(i*Q,(j-1)*Q,Q,Q*3);}
 for(const[k,o]of cells){const[i,j]=k.split(',').map(Number);c.fillStyle=o.col;c.fillRect(i*Q,j*Q,Q,Q);}}
root.GM={C,body,cab,hand,tongs,gear,wig};
})(typeof window!=='undefined'?window:globalThis);
