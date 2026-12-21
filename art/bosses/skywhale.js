/* THE SKY WHALE: sprites (19 Dec 2026). Not wired into the game.
   An ancient humpback that swims above a sea of clouds at dawn, so old that a little island has grown on its back: moss, rocks, a stone shrine,
   a gnarled tree and a trickle of water running off its flank. It is not cruel. It sings, and what it sings to floats.
   Everything is drawn on the boss grid (4 px cells at phone size) with NBK, every pose its own whole cell map, cached. The whale faces right.
     SWH.body(o)   o: eye open|closed|glow|sad, jaw 0|1|2 (singing), p2 0|1 (the scars glow teal). Anchor: middle of the body
     SWH.fin(p)    the long pectoral fin, p 0..3 (a slow stroke: back, down, forward, down again)
     SWH.tail(p)   the tail stock and flukes, p 0..3 (up, level, down, level)
     SWH.isle(o)   the island on its back: o.crumb 0..3 (it falls apart as the whale sinks), o.lf leaf frame 0..1, o.wf water frame 0..2
     SWH.spout(f)  the blow: f 0..5
     SWH.cloud(k)  a cloud puff, k 0..5 (sizes), drawn for the cloud sea
     SWH.C         the palette  */
(function(root){
const K=NBK,{grid,part,put,has,ell,disc,rect,poly,cap,chain,line,shade,lit,bake,memo}=K,hs=K.hs;
const C={
 sk:['#141a2e','#202c4a','#2e4066','#40587e','#587498','#7a94b4'],    /* the whale's back: slate blue */
 bl:['#6a7890','#98a6ba','#c2ccd8','#e4eaf0','#ffffff'],               /* belly, pleats, fin underside */
 tg:['#0a2a2a','#1a6a62','#3ac8b0','#a8fff0'],                         /* phase 2: the song glows in its scars */
 mo:['#1a3a1a','#2a5a24','#4a8a34','#78b848','#a8d868'],               /* moss */
 rk:['#2a2a34','#4a4a58','#6e6e7c','#9a9aa6','#c4c4cc'],               /* stone */
 wd:['#2a1a10','#4a3020','#6a4a30','#8a6a48'],                         /* the tree */
 lf:['#1a4a2a','#2a7a3a','#4aaa4a','#8ad46a','#c8f08a'],               /* leaves */
 wa:['#3a6a9a','#6aa4d0','#a8d8f4','#e8f8ff'],                         /* water */
 cl:['#6a5a8a','#a888a8','#e0a8b0','#f8d0c0','#fff0e0','#ffffff'],     /* dawn clouds: violet shadow to peach-lit tops */
 bar:['#4a4a40','#8a8a78','#c8c4b0','#ecead8'],                        /* barnacles */
 k:'#0a0e1a'};
const M=new Map();
/* the body outline: t runs 0 at the tail stock (x -40) to 1 at the snout (x 50) */
const X0=-26,X1=50,HH=x=>{const t=(x-X0)/(X1-X0);if(t<0)return 2.4;return 2.4+12.3*Math.sin(Math.PI*Math.pow(Math.min(1,t),1.45))+(t>.86?(1-t)*16:0);},
 YC=x=>{const t=(x-X0)/(X1-X0);return -1.2*Math.sin(Math.PI*t)+(t>.8?(t-.8)*6:0);},TOPY=x=>YC(x)-HH(x)*.85,BOTY=x=>YC(x)+HH(x)*1.15;
function body(o={}){const key='b'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(104,40,44,20),ey=o.eye||'open',jw=o.jaw||0,p2=o.p2?1:0,F=o.f===-1?-1:1;
 /* the body: slate back, mottled, a pale belly of pleats from the chin to the navel */
 part(G,G=>{for(let i=X0;i<=X1+1;i++){const tp=Math.round(TOPY(i)),bt=Math.round(BOTY(i))+(i>26&&i<48?Math.round(jw*(i-26)/22*1.2):0);for(let j=tp;j<=bt;j++){
    const v=(j-tp)/Math.max(1,bt-tp),x=i;let col;
    const belly=v>.62-(x>30?.08:0),pl=belly&&x>2&&x<48;
    if(pl){const ln=(Math.round(BOTY(i))-j)%2===1&&v<.97;col=ln?C.bl[1]:shade(C.bl,.78+v*.1,i,j,.2);}
    else if(belly)col=shade(C.bl,.6+v*.2,i,j,.3);
    else{const mot=hs(Math.floor(i/3),Math.floor(j/2))<.12?.14:0,rim=v<.12?.12:0;col=shade(C.sk,.42+rim+mot-v*.25+(x>30?.05:0)-(x<-16?.08:0),i,j,.4);}
    /* the old white scars across the flank (they glow in phase 2) */
    if(!belly&&((Math.abs((i+j*1.6)-4)<.8&&i>-4&&i<10)||(Math.abs((i-j*1.3)-18)<.7&&i>14&&i<22)||(Math.abs((i+j*2)+14)<.7&&i>-20&&i<-12)))col=p2?C.tg[2]:C.bl[2];
    put(G,i,j,col);}}
  /* the snout: round it off */ell(G,49,YC(49)+.5,3,3.4,(i,j,u,v,w)=>v>.3?C.bl[2]:shade(C.sk,lit(u*F,v,w,.35),i,j,.3));},{ol:C.k});
 /* open the rear end: the tail stock runs on from under it, so no outline closes it off */{const tp=Math.round(TOPY(X0)),bt=Math.round(BOTY(X0));for(let j=tp;j<=bt;j++){const x=X0-1+G.ox,y=j+G.oy;G.c[y*G.w+x]=0;}}
 /* the mouth line: from the snout back under the eye, curving down; open when it sings */
 part(G,G=>{const m=x=>Math.round(YC(x)+3.2-(x-29)*.06+(50-x)*(50-x)*.004);for(let x=29;x<=50;x++){put(G,x,m(x),C.k);if(x<50)put(G,x,m(x)-1,C.sk[3]);if(jw)for(let k=1;k<=Math.round(jw*(x-28)/22*1.6);k++)put(G,x,m(x)+k,k===1?'#3a1020':'#6a2030');}},{ol:null});
 /* the eye: small, low and far back, with a heavy lid; glows in phase 2 */
 part(G,G=>{const ex=27,eyy=Math.round(YC(27)+1);
  /* a pale ring of skin round the eye, a heavy brow above it */for(const[a,b]of[[-2,0],[-2,1],[2,0],[2,1],[-1,2],[0,2],[1,2]])put(G,ex+a,eyy+b,C.sk[4]);for(let a=-2;a<=2;a++)put(G,ex+a,eyy-1,C.sk[1]);
  if(ey==='closed'){for(let a=-1;a<=1;a++){put(G,ex+a,eyy,C.sk[2]);put(G,ex+a,eyy+1,C.k);}}
  else if(ey==='sad'){for(let a=-1;a<=1;a++)put(G,ex+a,eyy,C.sk[2]);put(G,ex-1,eyy+1,C.k);put(G,ex,eyy+1,C.k);put(G,ex+1,eyy+1,C.bl[2]);put(G,ex+1,eyy+2,C.bl[3]);}
  else{const g=ey==='glow',I=g?[C.tg[1],C.tg[2],C.tg[3]]:[C.k,'#2a2238','#ffffff'];put(G,ex-1,eyy,I[0]);put(G,ex,eyy,I[0]);put(G,ex+1,eyy,I[2]);put(G,ex-1,eyy+1,I[0]);put(G,ex,eyy+1,I[1]);put(G,ex+1,eyy+1,I[0]);}
  /* wrinkles round the eye */put(G,ex-4,eyy+1,C.sk[0]);put(G,ex+4,eyy+2,C.sk[0]);put(G,ex-3,eyy+3,C.sk[0]);},{ol:null});
 /* knobs (tubercles) along the top of the head and on the chin, a barnacle crust on the chin, the blowhole */
 part(G,G=>{for(let x=33;x<=48;x+=3){const y=Math.round(TOPY(x));put(G,x,y-1,C.sk[4]);put(G,x+1,y-1,C.sk[3]);}
  for(let x=38;x<=46;x+=4){const y=Math.round(BOTY(x))-1;put(G,x,y,C.sk[3]);}
  for(const[x,y]of[[44,0],[45,1],[46,0],[47,1],[43,1],[46,2],[42,2]]){const yy=Math.round(BOTY(x))-3+y;put(G,x,yy,C.bar[(x+y)%4]);}
  for(const[x,y]of[[-4,1],[-3,0],[-2,1]]){put(G,x,Math.round(TOPY(x))+2+y,C.bar[1+y]);}
  const bx=30,by=Math.round(TOPY(30));put(G,bx,by,C.k);put(G,bx+1,by,C.k);put(G,bx-1,by+1,C.sk[1]);},{ol:null});
 return bake(G,{flip:F<0});});}
/* the long white pectoral fin, knobbed along its leading edge, from the shoulder (0,0) */
function fin(p,F=1){return memo(M,'f'+p+':'+F,()=>{const G=grid(56,48,22,8),a=[2.2,1.75,1.3,1.75][p],L=30,cx=Math.cos(a),cy=Math.sin(a),nx=-cy,ny=cx;
 const pts=[];for(let k=0;k<=6;k++){const t=k/6,bend=Math.sin(t*Math.PI)*3*(p===2?-1:1);pts.push([cx*L*t+nx*bend,cy*L*t+ny*bend,Math.max(1.2,4.2-t*2.6+(t<.15?.6:0))]);}
 part(G,G=>{chain(G,pts,(i,j,t,n)=>{const lead=n>.45;return lead?shade(C.sk,.55-t*.2,i,j,.2):shade(C.bl,.8-Math.abs(n)*.25-t*.15,i,j,.25);});
  /* the knobs: a bump every few cells on the leading edge */for(let k=1;k<6;k++){const t=k/6,[x,y]=pts[k];put(G,x+nx*(pts[k][2]+.6),y+ny*(pts[k][2]+.6),C.bl[2]);}},{ol:C.k});
 return bake(G,{flip:F<0});});}
/* the tail stock and the flukes: the stock bends from (0,0) back to the flukes; dy is how far the flukes sit up or down */
function tail(p,F=1){return memo(M,'t'+p+':'+F,()=>{const G=grid(44,50,26,42),sw=[0,-1,-1,0][p],tl=[-2,0,2,0][p],jx=-9+sw,jy=-21;
 /* the stock: it leaves the body low at the back and curls up, so the flukes stand above it (the whale is all but too long for the sky) */
 part(G,G=>{chain(G,[[4,1,3],[-1,-1,2.8],[-5,-5,2.3],[-8,-10,1.95],[-9+sw,-15,1.7],[jx,jy+1,1.5]],(i,j,t,n)=>shade(C.sk,.5-n*.28-t*.08,i,j,.3));},{ol:C.k});
 /* the flukes: two broad lobes out to each side, tips turned up, a notch in the middle, a scalloped trailing edge on top;
    the pale underside shows along the lower edge; the tips rise and fall as it strokes */
 part(G,G=>{for(const sd of[-1,1]){const t2=sd<0?tl:-tl,P=[[jx,jy+1],[jx+sd*4,jy+2],[jx+sd*8,jy+1+t2*.5],[jx+sd*12,jy-2+t2],[jx+sd*13,jy-4+t2],[jx+sd*11,jy-3+t2],[jx+sd*7,jy-3+t2*.4],[jx+sd*3,jy-3],[jx+sd*1,jy-1]];
   poly(G,P,(i,j)=>{const x=(i+.5-jx)*sd,ly=jy+1+(x>0?t2*Math.min(1,x/12):0),under=j>=Math.round(ly-.2),sc=((x>4.5&&x<5.5)||(x>8.5&&x<9.5))&&j<=Math.round(jy-3.2+t2*x/12*.8);
    if(sc)return null;return under?shade(C.bl,.75-x*.015,i,j,.25):shade(C.sk,.55-x*.012+(j<jy-1?.08:0),i,j,.3);});}},{ol:C.k});
 return bake(G,{flip:F<0});});}
/* the island on its back: a mossy mound of rocks, a little stone shrine, a gnarled tree, a trickle of water over the edge */
function isle(o={}){const key='i'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(44,40,22,30),cr=o.crumb||0,lf=o.lf||0,wf=o.wf||0,F=o.f===-1?-1:1;
 /* the mound: rocks under a thick moss cap that hangs down in fringes */
 part(G,G=>{ell(G,0,0,15-cr*.6,6,(i,j,u,v,w)=>{if(v>.55)return null;const rock=v>-.1&&hs(i,j)<.6;return rock?shade(C.rk,lit(u*F,v,w,.25),i,j,.3):shade(C.mo,lit(u*F,v,w,.3),i,j,.3);});
  for(let i=-13;i<=13;i+=2){if(cr>=2&&i<-6)continue;const n=1+Math.floor(hs(i,4)*3);for(let k=0;k<n;k++)put(G,i,2+k,k===n-1?C.mo[2]:C.mo[1]);}},{ol:C.k});
 /* the shrine: two pillars, a lintel; the roof slab slips once the island starts to break */
 if(cr<3)part(G,G=>{const sx=-7;rect(G,sx-3,-9,2,6,(i,j)=>shade(C.rk,.7-i*.3,i,j,0));rect(G,sx+2,-9,2,6,(i,j)=>shade(C.rk,.7-i*.3,i,j,0));
  const rs=cr>=2?2:0;rect(G,sx-5+rs,-11+(cr>=2?1:0),11,2,(i,j)=>shade(C.rk,j?.45:.8,i,j,0));rect(G,sx-4+rs,-12+(cr>=2?1:0),9,1,()=>C.mo[3]);
  rect(G,sx-1,-7,2,3,(i,j)=>j===0?'#ffd860':'#2a1a10');},{ol:C.k});
 /* the tree: a gnarled trunk leaning out, a round canopy (leaves shiver: two frames; sparse once it breaks) */
 part(G,G=>{const tl=cr>=3?3:0;chain(G,[[6,-3,1.6],[7+tl,-9,1.2],[5+tl*2,-14,1],[8+tl*2,-17,.8]],(i,j,t,n)=>shade(C.wd,.55-n*.3*F,i,j,0));line(G,7+tl,-10,11+tl,-12,C.wd[2]);},{ol:C.k});
 if(cr<3)part(G,G=>{for(const[x,y,r]of[[6,-19,5],[11,-15,4],[1,-16,4],[8,-23,3.4]]){ell(G,x+(cr?1:0),y+(lf?0:.5),r-(cr>=2?1.2:0),r*.85-(cr>=2?1:0),(i,j,u,v,w)=>{if(cr>=1&&hs(i,j+lf)<.18*cr)return null;return shade(C.lf,lit(u*F,v,w,.25)+(hs(i+lf,j)<.1?.15:0),i,j,.3);});}},{ol:C.k});
 /* water: a trickle from a spring by the shrine, over the edge, stepped frames */
 part(G,G=>{for(let k=0;k<9;k++){const y=1+k;put(G,13+(k>3?1:0),y,C.wa[(k+wf)%3+1]);}put(G,12,0,C.wa[2]);put(G,11,0,C.wa[1]);},{ol:null});
 return bake(G,{flip:F<0});});}
/* the blow: a column of spray from the blowhole that bursts into a plume and drifts */
function spout(f){return memo(M,'s'+f,()=>{const G=grid(34,36,17,34);
 part(G,G=>{const H=[4,12,20,24,25,24][f];/* the column */if(f<4)for(let k=0;k<Math.min(H,f<2?H:H-8);k++){const w=f<1?1:1+k*.08;ell(G,0,-k,w,1,(i,j,u)=>shade(C.bl,.9-Math.abs(u)*.3,i,j,.2));}
  /* the plume: two lobes opening into a V */if(f===2||f===3){const n=f===2?5:9;for(let k=0;k<n;k++){const t=k/(n-1);for(const sd of[-1,1]){const x=sd*(1+t*7),y=-H+8-t*7,r=1.5+t*2.4;
    ell(G,x,y,r,r*.8,(i,j,u,v)=>shade(C.bl,.9-v*.25,i,j,.3));}}}
  /* breaking up: the lobes come apart into round puffs that drift out and thin away */if(f>=4){const P=f===4?[[3,-20,2.6],[7,-23,3],[10,-21,2.2],[5,-16,1.6]]:[[5,-23,2],[10,-26,2.2],[13,-23,1.4]];
   for(const sd of[-1,1])for(const[x,y,r]of P)disc(G,sd*x,y,r,(i,j,u,v)=>shade(C.bl,(f===4?.72:.55)-v*.2,i,j,.3));}
  /* droplets falling back */if(f>=3)for(let k=0;k<8;k++){const x=Math.round((hs(k,1)-.5)*18),y=-H+10+(f-3)*3+Math.round(hs(k,2)*6);if(hs(k,f)<.7)put(G,x,y,C.bl[3]);}},{ol:'#3a4a6a',soft:1});
 return bake(G);});}
/* a cloud puff for the cloud sea: lumpy tops lit peach from the rising sun, violet in the shade underneath */
function cloud(k){return memo(M,'c'+k,()=>{const R=[6,9,12,15,8,11][k],G=grid(R*4+8,R*2+8,R*2+4,R+4);
 part(G,G=>{const lumps=[[0,0,R],[-R*.9,R*.3,R*.7],[R*.9,R*.25,R*.75],[-R*.4,-R*.4,R*.6],[R*.5,-R*.3,R*.55]];for(const[x,y,r]of lumps)disc(G,x,y,r,(i,j,u,v,w)=>j>R*.55?null:shade(C.cl,lit(u,v,w,.3)+.1-(j>R*.2?.2:0),i,j,.5));
},{ol:null});
 return bake(G);});}

/* ---- the spyhop: the head straight up out of the cloud, its throat (pale, grooved) toward the jar on the left, the slate rostrum on the right,
   the mouth line running down from the snout tip and hooking up at the corner, the eye just behind the corner looking at your fruit.
   Base (0,0) on the cloud line. o: eye open|down|closed|glow|sad, lean -1..1 (the head sways: the axis curves and every cell is drawn again),
   jaw 0|1 (singing), p2, fa 0..2 the fin's wave */
const SPH=46;
/* the head's edges at height h: the throat bulges low on the left, the rostrum is a long straight wedge on the right, the snout is round */
const spL=h=>h>40?-6*Math.sqrt(Math.max(0,1-Math.pow((h-40)/6.2,2))):h>14?-6-(40-h)*.19:-11-(14-h)*.07+Math.sin(h/14*Math.PI)*-1.6,
 spR=h=>h>40?4.5*Math.sqrt(Math.max(0,1-Math.pow((h-40)/6.2,2)))+1.5*(h<44?1:0):4.5+(40-h)*.2+(h<10?(10-h)*.05:0);
function spy(o={}){const key='y'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(64,64,40,58),ey=o.eye||'open',ln=o.lean||0,jw=o.jaw||0,p2=o.p2?1:0,fa=o.fa||0;
 const xc=h=>ln*Math.pow(h/SPH,2)*3.2,
  /* the mouth line: from the tip down the head, bowing toward the throat, hooking up at the corner (h 15) */
  xm=h=>xc(h)+.2-Math.sin(Math.PI*Math.min(1,(h-15)/30))*1.3+(h<18?(18-h)*.9:0)+(h>40?(h-40)*.5:0),
  /* below the corner the pale throat runs down the left side */
  xb=h=>xc(h)-4.2+(15-h)*.12;
 /* the long white fin, spread out on the surface toward the jar */
 part(G,G=>{const a=[2.6,2.78,2.95][fa],L=27,cx=Math.cos(a),cy=-Math.abs(Math.sin(a)),pts=[];for(let k=0;k<=6;k++){const t=k/6;pts.push([-9+cx*L*t,-2+cy*L*t-Math.sin(t*Math.PI)*2,Math.max(1.2,4-t*2.5)]);}
  chain(G,pts,(i,j,t,n)=>n<-.4?shade(C.sk,.5-t*.2,i,j,.2):shade(C.bl,.82-Math.abs(n)*.25-t*.15,i,j,.25));for(let k=1;k<6;k++){const[x,y,r]=pts[k];put(G,x,y-r-.4,C.bl[2]);}},{ol:C.k});
 /* the head */
 part(G,G=>{for(let j=-SPH;j<=1;j++){const h=Math.max(0,-j),c0=xc(h),xl=Math.round(c0+spL(h)),xr=Math.round(c0+spR(h));if(xr<xl)continue;
   for(let i=xl;i<=xr;i++){const u=(i+.5-c0-(spL(h)+spR(h))/2)/Math.max(1,(spR(h)-spL(h))/2);let col;const mot=hs(Math.floor(i/3),Math.floor(j/2))<.12?.12:0;
    if(h>=15){const m=xm(h);if(i+.5<m-.7){/* the lower jaw: pale, lit from the left */col=shade(C.bl,.72-u*.18+(h>38?.1:0),i,j,.3);if(h>30&&h<41&&i===xl+1&&(h%3===0))col=C.bar[2];}
     else if(i+.5<m+.7)col=jw&&h<40&&h>17?(i+.5<m?'#3a1020':'#6a2030'):C.k;
     else col=i+.5<m+1.7?C.sk[3]:shade(C.sk,.66-u*.3+mot+(h>38?.06:0),i,j,.35);}
    else{const b=xb(h);if(i+.5<b){/* the throat grooves: dark lines up the throat, closer together toward the chin */const g=(i-xl+Math.floor(h/9))%3===0&&i+.5<b-1;col=g?C.bl[0]:shade(C.bl,.78-u*.15,i,j,.25);}
     else col=shade(C.sk,.58-u*.3+mot,i,j,.35);}
    /* the old scars (they glow teal in phase 2) */
    if(((Math.abs(i-xc(h)-1-(h-6)*.35)<.6&&h>3&&h<11)||(Math.abs(i-xc(h)-2+(h-24)*.4)<.6&&h>21&&h<29)))col=p2?C.tg[2]:C.bl[2];
    put(G,i,j,col);}}},{ol:C.k});
 /* knobs (tubercles) in a row up the rostrum, barnacles crusting the chin, the eye behind the corner of the mouth */
 part(G,G=>{for(let h=19;h<=42;h+=3){const x=Math.round(xm(h)+2.4);put(G,x,-h,C.sk[4]);put(G,x,-h+1,C.sk[1]);}
  for(let h=24;h<=40;h+=4){const x=Math.round(xc(h)+spR(h))-1;put(G,x,-h,C.sk[4]);}
  for(const[a,b]of[[0,0],[1,1],[0,2],[1,3],[2,1],[0,4],[2,3],[1,5],[3,2]]){const h=33+b,x=Math.round(xc(h)+spL(h))+1+a;put(G,x,-h,C.bar[(a+b)%4]);}
  const ex=Math.round(xc(15)+1),eyy=-16;
  /* a pale ring of skin, a heavy brow on the rostrum side */for(const[a,b]of[[-2,0],[-2,1],[2,0],[2,1],[-1,2],[0,2],[1,2],[-1,-1],[0,-1],[1,-1]])put(G,ex+a,eyy+b,C.sk[4]);for(let b=-2;b<=2;b++)put(G,ex+3,eyy+b,C.sk[1]);put(G,ex+2,eyy-2,C.sk[1]);
  if(ey==='closed'){for(let a=-1;a<=1;a++){put(G,ex+a,eyy,C.sk[2]);put(G,ex+a,eyy+1,C.k);}}
  else if(ey==='sad'){for(let a=-1;a<=1;a++)put(G,ex+a,eyy,C.sk[2]);put(G,ex-1,eyy+1,C.k);put(G,ex,eyy+1,C.k);put(G,ex+1,eyy+1,C.bl[2]);put(G,ex-1,eyy+2,C.bl[3]);put(G,ex-1,eyy+3,C.bl[2]);}
  else{const g=ey==='glow',I=g?[C.tg[1],C.tg[2],C.tg[3]]:[C.k,'#2a2238','#ffffff'],dn=ey==='down'?1:0;
   /* the pupil looks left (at your fruit) or down at the pile */put(G,ex-1,eyy,dn?I[1]:I[0]);put(G,ex,eyy,I[0]);put(G,ex+1,eyy,I[2]);put(G,ex-1,eyy+1,I[0]);put(G,ex,eyy+1,dn?I[0]:I[1]);put(G,ex+1,eyy+1,I[1]);}
  put(G,ex-4,eyy-2,C.sk[0]);put(G,ex+4,eyy+3,C.sk[0]);put(G,ex-3,eyy+4,C.sk[0]);},{ol:null});
 return bake(G);});}
/* ---- the flukes going down: the tail stock straight up out of the cloud, the two broad lobes spread on top with their pale undersides to you,
   each marked with its own black patches (a humpback's flukes are as unique as a fingerprint), the trailing edge ragged. Base (0,0) on the cloud.
   f 0 rising (the lobes droop, their dark tops show), 1 up (spread flat), 2 sliding down (the tips curl up, the lobes narrow) */
function fluke(f){return memo(M,'k'+f,()=>{const G=grid(84,54,42,48),sp=[23,29,25][f],ty=[-15,-29,-35][f],ny=[-22,-27,-27][f],dark=f===0;
 part(G,G=>{chain(G,[[0,3,4.4],[0,-6,3.8],[0,-13,3.2],[0,-19,3],[0,ny+3,3.4]],(i,j,t,n)=>shade(C.sk,.55-n*.25-t*.08,i,j,.3));
  /* the knuckles up the back of the stock */for(let k=0;k<4;k++)put(G,-4+(k>1?1:0),-4-k*4,C.sk[1]);},{ol:C.k});
 part(G,G=>{for(const sd of[-1,1])for(let x=1;x<=sp;x++){const q=x/sp,tip=ty+(sd>0?0:1),le=Math.round(ny+4+(tip+3-(ny+4))*Math.pow(q,1.5)+Math.sin(q*Math.PI)*3.2),
    te=Math.round(ny-3-Math.sin(q*Math.PI*.9)*(f===2?2:4)+(tip-(ny-3))*Math.pow(q,1.25)),y0=Math.min(te,le-1),y1=Math.max(le,te+1);
   for(let j=y0;j<=y1;j++){const i=sd*x-(sd<0?1:0),fromT=j-y0,fromL=y1-j;
    /* the ragged trailing edge: notches cut out of the top */if(fromT===0&&(x%5===2||x%7===4))continue;
    let col;if(dark)col=shade(C.sk,.62-q*.15+(fromT<1?.12:0)-(fromL<1?.1:0),i,j,.3);
    else if(fromL<=1)col=shade(C.sk,.45-fromL*.1,i,j,.3);
    else if(fromT===0)col=C.k;
    else{/* the black patches, each lobe its own */const P=sd<0?[[-6,ny-1,3,2],[-15,ny-4+(ty-ny)*.4,2.4,1.6],[-21,ty+1,2,1.2],[-10,ny+1,1.4,1]]:[[4,ny-2,2.2,1.6],[12,ny-3+(ty-ny)*.35,3,1.8],[22,ty+2,1.6,1.2]];
     let bl=false;for(const[px,py,rx,ry]of P){if(Math.pow((i+.5-px)/rx,2)+Math.pow((j+.5-py)/ry,2)<1)bl=true;}col=bl?C.sk[1]:shade(C.bl,.9-q*.12-(fromL<3?.15:0),i,j,.25);}
    put(G,i,j,col);}}},{ol:C.k});
 return bake(G);});}
root.SWH={C,body,fin,tail,isle,spout,cloud,spy,fluke,TOPY,BOTY,YC,SPH};
})(typeof window!=='undefined'?window:globalThis);
