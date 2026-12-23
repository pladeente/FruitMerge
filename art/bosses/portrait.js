/* THE PORTRAIT: sprites (19 Dec 2026). Not wired into the game.
   A haunted oil portrait of a Duchess in a huge gilt frame, in an artist's attic. She was painted three hundred years ago and has been
   repainting everything since. Pale face, a black lace cap of pearls, a millstone ruff, a crimson velvet gown. Her eyes follow you.
   Her right arm comes out through the canvas with a long brush and paints your fruit.
   Everything is drawn on the boss grid (4 px cells at phone size) with NBK (nb-kit.js), every pose its own whole cell map, cached.
     DUC.frame(o)  o: crack 0..2 (phase 2 cracks in the gilt), drop 0|1 (the frame slipped on its nail when she loses)
     DUC.lady(o)   o: eyes open|closed|half|wide|blank, look -1..1, mouth smile|smirk|open|shout|flat, arm 1|0 (her right arm in the picture or gone
                  out through the canvas), cry 0..3 (phase 2: paint runs from her eyes), crk 0|1 (craquelure on her face), melt 0..5 (the paint
                  slides down the canvas when she loses; 5 = bare canvas and a pencil sketch), hot 0|1
     DUC.cloth(f)  the dust sheet over the frame for the entrance: f 0 (covering) .. 4 (fallen in a heap)
     DUC.arm(dx,dy,b,col)  her painted arm out of the canvas, shoulder to hand (dx,dy cells), brush b: up|flick|side|drip, col the paint on it
     DUC.C         the palette  */
(function(root){
const K=NBK,{grid,part,put,has,ell,disc,rect,poly,cap,chain,line,shade,lit,bake,memo}=K,hs=K.hs;
const C={
 gd:['#3a2008','#6a4210','#a07018','#d0a030','#f0d060','#fff4b0'],     /* gilt */
 um:['#140c08','#24160c','#362412','#4a321a','#5e4222'],               /* umber ground of the painting */
 dr:['#0c1a14','#14281e','#1e3a2a','#2c5038'],                         /* the green drape behind her */
 sk:['#5a3a38','#9a7266','#c89c88','#e2bea8','#f2d6c2'],               /* her skin, oil-painted */
 hr:['#0a0608','#1a1014','#2e1e22','#463036'],                         /* black lace and hair */
 rf:['#8a8478','#c8c2b4','#ece6d8','#ffffff'],                         /* the ruff */
 gw:['#2a040a','#4a0a14','#741424','#a02434','#c84a54'],               /* crimson velvet */
 pe:'#f4f0f8',ck:'#e89a9a',lip:['#6a1018','#b02a34','#e05a5a'],
 cv:['#b8ae98','#d8d0b8','#ece6d0'],                                   /* bare canvas */
 sh:['#7a7468','#a8a294','#cec8b8','#e8e2d2'],                         /* the dust sheet */
 P:{r:['#5a0a10','#b01a24','#e83a3a','#ff8a7a'],b:['#0a1a5a','#1a3ab0','#3a6ae8','#8ab0ff'],y:['#7a5a00','#d0a000','#ffd820','#fff08a'],
    o:['#6a2a00','#c85a10','#ff8a2a','#ffc07a'],g:['#0a3a14','#1a7a2a','#3ab84a','#9ae88a'],p:['#2a0a4a','#5a1a9a','#8a3ae0','#c89aff']},
 k:'#1a0e08'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v;
/* an oil stroke texture: short diagonal strokes break up a flat shade */
const oil=(ramp,L,i,j,z)=>{const st=((i*2+j*3)>>2)%5===0?.08:((i+j*2)>>1)%7===0?-.07:0;return shade(ramp,L+st,i,j,z==null?.25:z);};
/* ---- the frame: a deep gilt moulding, acanthus scrolls at the corners, a cartouche at the top with her name plate ---- */
function frame(o={}){const key='f'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(86,74,43,70),ck=o.crack||0;
 const X0=-37,X1=37,Y0=-66,Y1=-5,B=6;
 part(G,G=>{rect(G,X0,Y0,X1-X0,Y1-Y0,(i,j,w,h)=>{const x=i+X0,y=j+Y0,dx=Math.min(i,w-1-i),dy=Math.min(j,h-1-j),d=Math.min(dx,dy);if(d>=B)return null;
   /* the moulding: a bead, a cove, a bright roll and an inner bead, lit from the top left */
   const lt=(dx===d?(i<w/2?.12:-.14):(j<h/2?.14:-.16));const band=[.45,.7,.85,.55,.4,.75][d];
   const bead=d===0||d===5?(((dx===d?j:i)>>1)%2?.12:-.05):0;let L=band+lt+bead;if(d===2&&((dx===d?j:i)%6===0))L-=.25;return shade(C.gd,L,i,j,.2);});
  /* corner scrolls: a curl of acanthus spilling out at each corner */
  for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const cx=sx<0?X0+2:X1-3,cy=sy<0?Y0+2:Y1-3;ell(G,cx,cy,4.6,4,(i,j,u,v)=>{const r=Math.hypot(u,v),a=Math.atan2(v,u);if(r>.9)return null;const sp=Math.abs(r-(.3+((a+3.2)/6.4)*.6))<.12;return shade(C.gd,sp?.3:.8-v*.3*sy-u*.2*sx,i,j,0);});}
  /* the cartouche on top: a shell with a plate */
  ell(G,0,Y0-1,9,4.5,(i,j,u,v)=>{if(v>.5)return null;const a=Math.atan2(v,u),rib=Math.cos(a*9)>.5;return shade(C.gd,(rib?.85:.55)-v*.2,i,j,0);});
  rect(G,-6,Y1-2,12,3,(i,j)=>j===1&&i>1&&i<10&&i%2?C.gd[1]:shade(C.gd,.8-j*.2,i,j,0));
  /* cracks in the gilt (phase 2): dark zigzags through the moulding, the gesso showing white */
  if(ck)for(const[x,y,dx,dy]of[[X0,Y0+16,1,0],[X1-1,Y0+34,-1,0],[-15,Y0,0,1],[X0,Y1-15,1,0],[18,Y1-1,0,-1]].slice(0,ck*2+1)){
   /* each crack runs across the whole moulding band, zigzagging, with chipped gesso (white) on its lit side */
   for(let k=0;k<B;k++){const w=[0,1,1,0,-1,0][k],cx=x+dx*k+(dy?w:0),cy=y+dy*k+(dx?w:0);put(G,cx,cy,C.gd[0]);put(G,cx+(dy?1:0),cy+(dx?1:0),k%2?'#f0e8d8':C.gd[1]);}}},{ol:'#1a0c02'});
 /* the wall nail and its wire, seen above the shell (lost when the frame drops) */
 if(!o.drop)part(G,G=>{line(G,-8,Y0-3,0,Y0-8,C.gd[1]);line(G,8,Y0-3,0,Y0-8,C.gd[1]);disc(G,0,Y0-8,1,(i,j)=>'#8a8a98');});
 return bake(G);});}
/* ---- the Duchess, painted: drape, ground, gown, ruff, face, cap; everything inside the canvas (x -31..31, y -60..-11) ---- */
const X0=-31,X1=31,Y0=-60,Y1=-11,FY=-40,W2=j=>Math.max(1,Math.round(8-j*.25)-2);
function paintLady(G,o){const ey=o.eyes||'open',lk=Math.round(o.look||0),hot=o.hot?1:0,fy=FY;
 part(G,G=>{rect(G,X0,Y0,X1-X0,Y1-Y0,(i,j)=>{const x=i+X0,y=j+Y0;
   const vg=Math.hypot(x/34,(y+36)/30);const dp=x>-2&&y<-44+(x+2)*.3;if(dp)return oil(C.dr,.62-Math.abs(Math.sin(x*.32+y*.08))*.4,i,j);
   return oil(C.um,.6-vg*.35+(hot?.06:0),i,j);});},{ol:null});
 /* the gown: crimson velvet with deep folds, a gold stomacher with ribbon bows, slashed sleeves */
 part(G,G=>{poly(G,[[-20,-27],[20,-27],[27,-18],[30,-11],[-30,-11],[-27,-18]],(i,j,u,v)=>{const x=i-30,fold=Math.sin(x*.42+Math.abs(x)*.05)*.16;return oil(C.gw,.42-x*.01-v*.12+fold,i,j);});
  for(const sd of[-1,1]){line(G,sd*6-(sd<0?1:0),-27,sd*4-(sd<0?1:0),-11,C.gd[2]);for(let y=-25;y<-12;y+=3)put(G,sd*(16+(y+25)*.4)-(sd<0?1:0),y,C.gd[3]);}
  poly(G,[[-5,-27],[5,-27],[3,-11],[-3,-11]],(i,j)=>{const y=j;return (y%3===1&&(i===1||i===W2(j)))?C.gw[1]:shade(C.gd,.45+(i<2?.12:0)-y*.01,i,j,.15);});},{ol:null});
 /* her hands at the waist: the left over the right, a small brush held in the right (only while her arm is in the picture) */
 part(G,G=>{ell(G,4,-13.4,4.4,2.1,(i,j,u,v)=>oil(C.sk,.78-v*.3-u*.15,i,j,.1));if(o.arm!==0){ell(G,-3,-12.6,4.2,1.9,(i,j,u,v)=>oil(C.sk,.7-v*.3,i,j,.1));line(G,-13,-16,-5,-12,'#7a4a20');line(G,-14,-17,-13,-16,'#c8c8d0');disc(G,-15.5,-18,1.2,(i,j)=>C.P.r[2]);}
   for(let k=0;k<4;k++)put(G,2+k,-14,C.sk[1]);},{ol:C.um[0]});
 /* the millstone ruff */
 part(G,G=>{ell(G,0,-28.5,14.5,4.4,(i,j,u,v)=>{const a=Math.atan2(v,u),pl=Math.cos(a*16)>.25;return shade(C.rf,(pl?.88:.55)-v*.22,i,j,0);});},{ol:'#5a5448'});
 /* the face */
 part(G,G=>{rect(G,-2.5,-34,5,4,(i,j)=>oil(C.sk,.48-i*.06,i,j,.1));
  ell(G,0,fy,7.2,9,(i,j,u,v,w)=>{const L=lit(u,v,w,.32)+.02-(u>.35?.1:0);return oil(C.sk,L,i,j,.12);});},{ol:'#3a2418'});
 part(G,G=>{const ey0=fy-2;/* lid row; eye rows below *//* eye cells: left -5..-2, right 1..4 (mirror of i is -1-i) */
  const lid=hot?C.hr[0]:C.hr[0];
  for(const sd of[-1,1]){const cx=sd<0?-5:1,mx=i=>sd<0?i:i;
   /* brows: arched, inner end lower and pulled down in when she is angry */
   const bw=[0,-1,-1,0];for(let d=0;d<4;d++){const inner=sd<0?d===3:d===0,y=ey0-2+bw[d]+(hot&&inner?1:0)-(ey==='wide'&&!hot?1:0);put(G,cx+d,y,C.hr[1]);}
   if(ey==='closed'){put(G,cx,ey0,C.hr[1]);for(let d=1;d<3;d++)put(G,cx+d,ey0+1,C.hr[1]);put(G,cx+3,ey0,C.hr[1]);continue;}
   if(ey==='blank'){for(let d=0;d<4;d++)put(G,cx+d,ey0+1,C.sk[1]);continue;}
   /* upper lid line (with a flick at the outer corner), then two eye rows: whites and a 2x2 iris that moves with the look */
   const half=ey==='half',wide=ey==='wide',wh='#fbf6ee';
   for(let d=0;d<4;d++)put(G,cx+d,ey0,lid);put(G,sd<0?cx-1:cx+4,ey0-1,lid);
   const ix=cx+1+Math.max(-1,Math.min(1,lk)),ir=hot?C.P.r:['#1a0c06','#3a2010','#6a4020'];
   const rows=wide?[1,2,3]:half?[2]:[1,2];
   for(const r of rows){for(let d=0;d<4;d++)put(G,cx+d,ey0+r,d===0||d===3?(r===rows[rows.length-1]&&!wide?C.sk[2]:wh):wh);put(G,ix,ey0+r,ir[r===rows[0]?0:1]);put(G,ix+1,ey0+r,ir[r===rows[0]?0:1]);}
   if(half)for(let d=0;d<4;d++)put(G,cx+d,ey0+1,C.sk[1]);
   put(G,ix+(sd<0?1:0),ey0+rows[0],'#ffffff');
   /* lower lid shadow */for(let d=1;d<3;d++)put(G,cx+d,ey0+(wide?4:3),C.sk[2]);
   /* blush: a small soft patch under the outer eye */put(G,sd<0?-6:4,fy+3,C.ck);put(G,sd<0?-5:3,fy+3,C.ck);put(G,sd<0?-6:5,fy+4,C.ck);}
  /* the nose: shadow down the right side, nostrils, a lit tip */put(G,0,fy+1,C.sk[2]);put(G,0,fy+2,C.sk[2]);put(G,0,fy+3,C.sk[1]);put(G,-1,fy+4,C.sk[1]);put(G,1,fy+4,C.sk[1]);put(G,0,fy+4,C.sk[2]);put(G,-1,fy+3,C.sk[4]);
  const my=fy+6,mo=o.mouth||'smile';
  if(mo==='smile'){put(G,-3,my-1,C.lip[0]);put(G,-2,my,C.lip[1]);put(G,-1,my,C.lip[2]);put(G,0,my,C.lip[1]);put(G,1,my,C.lip[1]);put(G,2,my-1,C.lip[0]);put(G,-1,my+1,C.lip[0]);put(G,0,my+1,C.lip[0]);}
  else if(mo==='smirk'){put(G,-3,my,C.lip[0]);put(G,-2,my,C.lip[1]);put(G,-1,my,C.lip[2]);put(G,0,my,C.lip[1]);put(G,1,my-1,C.lip[1]);put(G,2,my-1,C.lip[0]);put(G,3,my-2,C.sk[1]);put(G,-1,my+1,C.lip[0]);}
  else if(mo==='open'||mo==='shout'){const w=mo==='shout'?6:4,h=mo==='shout'?4:3,x0=-w/2;rect(G,x0,my-1,w,h,(i,j,W,H)=>j===0||j===H-1?C.lip[1]:i===0||i===W-1?C.lip[0]:'#2a0608');if(mo==='shout')rect(G,x0+1,my,w-2,1,()=>'#e8e0d8');}
  else{for(let d=-2;d<=1;d++)put(G,d,my,C.lip[0]);}
  for(let k=0;k<(o.cry||0)*2;k++){put(G,-4,fy+2+k,C.P.r[k%2?1:2]);put(G,3,fy+2+k,C.P.b[k%2?1:2]);}
  if(o.crk)for(const[a,b,c2,d]of[[-2,fy-6,-1,fy-4],[-1,fy-4,1,fy-3],[5,fy+1,6,fy+4],[-6,fy+4,-4,fy+6],[-4,fy+6,-3,fy+8]])line(G,a,b,c2,d,'#5a3a2a');},{ol:null});
 /* her black lace cap with pearls, dark curls at the temples, pearl drops */
 part(G,G=>{ell(G,0,fy-8.4,8.4,5.2,(i,j,u,v,w)=>{if(v>.45)return null;const lace=(i+j)%3===0&&v>-.25;return lace?C.hr[3]:shade(C.hr,lit(u,v,w,.3),i,j,.3);});
  for(let k=-4;k<=4;k++)put(G,k*1.6,fy-6.4+(Math.abs(k)>3?.8:0),C.pe);put(G,0,fy-12,C.pe);put(G,0,fy-11,C.gd[3]);
  for(const sd of[-1,1])ell(G,sd<0?-8.6:8.6,fy-3,1.6,2.6,(i,j,u,v)=>shade(C.hr,.55-v*.3,i,j,0));
  for(const sd of[-1,1]){put(G,7.6*sd-.5,fy+3,C.gd[3]);put(G,7.6*sd-.5,fy+4,C.pe);}},{ol:C.hr[0]});
 part(G,G=>{for(let k=-5;k<=5;k++)put(G,k*1.5,-25.2+Math.abs(k)*.12,C.pe);},{ol:null});}
/* ---- the pencil underdrawing the painter laid down three hundred years ago, found when the paint slides off: a real study of her, not
   a blank egg. Light construction lines (a centre line and the eye line), then the drawing in a darker lead: the cap with its pearls
   and lace edge, the curls at her temples, arched brows, almond eyes with irises and lids, the nose and nostrils, her lips with the bow
   of the upper lip, the earrings, the neck, the pleated ruff, the gown, the stomacher with its bows, her folded hands, a few strokes for
   the drape, and hatching on the shadow side. ---- */
function sketch(){return memo(M,'sk',()=>{const G=grid(64,52,32,60),D='#5e584c',L='#9a9282',fy=FY;
 const pt=(x,y,c)=>put(G,x,y,c),ln=(a,b,c2,d,c,gap)=>line(G,a,b,c2,d,(i,j,k)=>gap&&hs(i*7+j,k+3)<gap?null:c);
 const ring=(cx,cy,rx,ry,c,a0=0,a1=6.283,gap)=>{const n=Math.ceil((rx+ry)*4);let px=null,py=null;for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n,x=Math.round(cx+Math.cos(a)*rx-.5),y=Math.round(cy+Math.sin(a)*ry-.5);if(x===px&&y===py)continue;px=x;py=y;if(!(gap&&hs(x*5+y,k)<gap))pt(x,y,c);}};
 /* construction: just the line of the eyes, very light, running past the face */
 ln(-11,fy-1,-8,fy-1,L,.3);ln(8,fy-1,11,fy-1,L,.3);
 /* the drape: a few long strokes behind her shoulder */
 for(const k of[0,1,2,3])ln(1+k*7,-60,6+k*7,-47+k*1.5,L,.3);ln(-1,-47,29,-38,L,.35);
 /* the face */
 ring(0,fy+.5,7.2,9,D);
 /* the cap: its crown hatched so it reads as a dark mass, the lace edge as a row of small loops, the pearls and the jewel */
 ring(0,fy-8.4,8.4,5.2,D,3.3,6.15);
 for(let k=-9;k<=9;k+=2){for(let y=fy-13;y<=fy-7;y++){const x=k+(y-(fy-13))*.6;if(((x/8.2)**2+((y+.5-(fy-8.4))/5)**2)<1&&!(Math.abs(x)<7&&y>fy-8))pt(x,y,L);}}
 for(let k=-4;k<=4;k++)pt(k*1.7,fy-6.6+(Math.abs(k)>3?.8:0),D);
 pt(0,fy-12,D);pt(-1,fy-12,L);pt(1,fy-12,L);
 /* curls at the temples: a loop each side */
 for(const sd of[-1,1])ring(sd*8.6,fy-3,1.4,2.4,D);
 /* brows: light arcs */for(const[x,y]of[[-6,fy-4],[-5,fy-5],[-4,fy-5],[3,fy-5],[4,fy-5],[5,fy-4]])pt(x,y,L);
 /* eyes: the upper lid with a flick at the outer corner, the iris under it */
 for(const cx of[-5,1]){for(let d=0;d<4;d++)pt(cx+d,fy-2,D);pt(cx===-5?cx-1:cx+4,fy-3,D);pt(cx+1+(cx<0?1:0),fy-1,D);pt(cx+1+(cx<0?0:1),fy-1,L);}
 /* the nose: two light cells down its side, one nostril */
 pt(1,fy+1,L);pt(1,fy+2,L);pt(0,fy+3,D);
 /* the mouth: the line between the lips, turned up at the corners in her smile */
 const my=fy+6;pt(-3,my-1,D);for(let x=-2;x<=1;x++)pt(x,my,D);pt(2,my-1,D);
 /* a little hatching on the shadow side of the cheek */
 for(let k=0;k<3;k++)ln(4+k,fy+2+k,5+k,fy+1+k,L);
 /* earrings */for(const sd of[-1,1]){pt(sd*7.6-.5,fy+3,D);pt(sd*7.6-.5,fy+5,D);}
 /* the neck */ln(-2,fy+8,-2,-31,D);ln(2,fy+8,2,-31,D);ln(1,-33,1,-31,L);
 /* the ruff: its scalloped outline, the neck opening, short pleat marks round the edge */
 for(let k=0;k<48;k++){const a=k/48*6.283,w=1+.07*Math.cos(k*2*Math.PI/3);pt(Math.round(Math.cos(a)*14.5*w-.5),Math.round(-28.5+Math.sin(a)*4.4*w-.5),D);}
 ring(0,-28.7,4.6,1.8,D);for(let k=0;k<16;k++){const a=k/16*6.283;pt(Math.round(Math.cos(a)*11.5-.5),Math.round(-28.5+Math.sin(a)*3.4-.5),L);}
 /* the gown: shoulders and sleeves, the stomacher with its bows, folds hatched */
 ln(-14,-26,-22,-25,D);ln(-22,-25,-27,-19,D);ln(-27,-19,-30,-12,D);ln(14,-26,22,-25,D);ln(22,-25,27,-19,D);ln(27,-19,30,-12,D);
 ln(-5,-25,-3,-12,D);ln(5,-25,3,-12,D);for(const y of[-22,-17]){pt(-1,y,D);pt(0,y,D);pt(-2,y-1,D);pt(1,y-1,D);pt(-2,y+1,D);pt(1,y+1,D);}
 for(const sd of[-1,1])for(let k=0;k<4;k++)ln(sd*(10+k*4),-23+k,sd*(12+k*4),-13,L,.3);
 /* the hands folded at the waist: the left over the right, fingers marked */
 ring(4,-13.4,4.2,2,D);ring(-3,-12.6,3.8,1.8,D,1.2,5.4);for(const x of[2,4,6])pt(x,-13,L);
 return G;});}
function lady(o={}){const key='l'+JSON.stringify(o);return memo(M,key,()=>{const mt=o.melt||0;
 if(!mt){const G=grid(64,52,32,60);paintLady(G,o);return bake(G,{fade:o.fade});}
 /* melting (beaten): the whole painting slides down the canvas. Above it the bare canvas and a pencil sketch of her; streaks of colour left behind */
 const SKG=sketch(),P0=grid(64,52,32,60);paintLady(P0,Object.assign({},o,{melt:0}));const G=grid(64,52,32,60),SH=i=>Math.round(mt*8.4*(1+.22*Math.sin(i*.33+1)+.1*Math.sin(i*.8))+mt*2.6*[-22,-9,4,17,26].reduce((a,c)=>a+Math.exp(-(((i-c)/1.7)**2)),0)),top=i=>Y0+SH(i);
 part(G,G=>{for(let i=X0;i<X1;i++){const t=top(i),sh=SH(i);for(let j=Y0;j<Y1;j++){if(j>=t){const c=K.get(P0,i,j-sh+(j>=Y1-2&&mt>=4?Math.floor((j-Y1+3)*2):0));if(c)put(G,i,j,c);continue;}
    const fy=FY,sk=((j===fy-1||j===fy-2)&&(i===-4||i===-3||i===2||i===3)||j===fy+5&&i>=-2&&i<=1||j===fy+4&&(i===-3||i===2)||Math.abs(Math.hypot(i/7.2,(j-fy)/9)-1)<.09||Math.abs(Math.hypot(i/14.5,(j+28.5)/4.4)-1)<.08||(j>-27&&Math.abs(Math.abs(i)-20-(j+27)*.6)<.45))&&mt>=2;
    /* streaks: the paint dragged down leaves thin runs of its colour above where it now sits */
    const st=hs(i,5)<.1&&j>t-2-Math.floor(3+hs(i,9)*sh*.45);
    const pc=mt>=2?K.get(SKG,i,j):0;put(G,i,j,st?K.get(P0,i,Math.min(Y1-1,j-sh+4)):pc?pc:shade(C.cv,.72-(j-Y0)*.004+(hs(i,j)<.1?-.12:0),i,j,.3));}}},{ol:null});
 return bake(G,{fade:o.fade});});}
/* ---- the dust sheet over the frame (entrance): 0 hangs over it all, 1..3 slides off to the left, 4 a heap on the floor ---- */
function cloth(f){return memo(M,'c'+f,()=>{const G=grid(96,80,48,74);
 const shapes=[[[-40,-70],[40,-70],[42,-50],[41,-4],[-41,-4],[-42,-50]],[[-46,-64],[28,-72],[38,-52],[34,-4],[-44,-4],[-48,-40]],
  [[-56,-50],[2,-60],[14,-40],[8,-4],[-50,-4],[-58,-26]],[[-62,-26],[-34,-34],[-24,-18],[-28,-4],[-58,-4],[-66,-12]],[[-62,-12],[-36,-16],[-28,-8],[-30,-2],[-60,-2],[-66,-6]]];
 part(G,G=>{poly(G,shapes[f],(i,j,u,v)=>{const fold=Math.sin(i*.45+j*.02*(f+1)+f)*.2+Math.sin(i*.17+f)*.1;return shade(C.sh,.66+fold-v*.12,i,j,.25);});
  /* old paint smears on the sheet: a few, each a few cells */for(const[x,y,c2]of[[-20,-40,'r'],[14,-55,'b'],[-6,-20,'y'],[24,-30,'r'],[-30,-60,'b']]){const X=x-f*9,Y=y+f*f*2.2;if(has(G,X,Y)&&has(G,X+2,Y+1)){put(G,X,Y,C.P[c2][2]);put(G,X+1,Y,C.P[c2][2]);put(G,X+1,Y+1,C.P[c2][1]);put(G,X+2,Y+1,C.P[c2][2]);}}},{ol:'#3a3630'});
 return bake(G);});}
/* ---- her arm out of the canvas: shoulder at 0,0 to the hand at dx,dy (cells). It is drawn as a real arm, never a cone: a puffed velvet
   upper sleeve slashed with gold, a bent elbow (always bent, pushed out and down), a fitted forearm, a gold band and a fall of lace at
   the wrist, and a full-size hand (as long as her face is wide) gripping a long brush: four fingers curled round the handle, the
   thumb pressed along it, the end of the handle showing behind the fist. Brush poses: up|flick|side|drip ---- */
function arm(dx,dy,b,col){dx=Math.round(dx/2)*2;dy=Math.round(dy/2)*2;const key='a'+dx+','+dy+b+col;return memo(M,key,()=>{
 const L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,G=grid(Math.abs(dx)+60,Math.abs(dy)+60,30-Math.min(0,dx),30-Math.min(0,dy));
 /* the elbow: off the shoulder-hand line, to the side that points down (or out to the viewer's left when she reaches straight down) */
 let px=-uy,py=ux;if(py<-.2||(Math.abs(py)<=.2&&px>0)){px=-px;py=-py;}
 const bend=Math.min(10,Math.max(5,L*.3)),ex=dx*.47+px*bend,ey=dy*.47+py*bend;
 const fl=Math.hypot(dx-ex,dy-ey)||1,fx=(dx-ex)/fl,fy=(dy-ey)/fl,wx=dx-fx*4.2,wy=dy-fy*4.2;
 const vel=(i,j,s,n,L0)=>oil(C.gw,L0-n*.34+(n<-.55?.14:0),i,j);
 /* the upper arm: a puffed sleeve, widest at the shoulder, gathered toward the elbow, with two gold slashes showing the lining */
 part(G,G=>{chain(G,[[0,0,3.7],[ex*.5,ey*.5,3.4],[ex,ey,2.8]],(i,j,s,n)=>vel(i,j,s,n,.56));
  const el=Math.hypot(ex,ey)||1,qx=-ey/el,qy=ex/el;for(const o of[-1.5,1.3]){line(G,ex*.1+qx*o,ey*.1+qy*o,ex*.42+qx*o*.85,ey*.42+qy*o*.85,C.gd[3]);line(G,ex*.1+qx*(o+.9),ey*.1+qy*(o+.9),ex*.42+qx*(o+.8)*.85,ey*.42+qy*(o+.8)*.85,C.gw[0]);}},{ol:C.gw[0]});
 /* the forearm: a fitted sleeve, narrower, its own part so the elbow joint shows as a fold over it */
 part(G,G=>{chain(G,[[ex,ey,2.5],[wx,wy,2]],(i,j,s,n)=>vel(i,j,s,n,.5+(s<.15?-.1:0)));},{ol:C.gw[0]});
 /* the elbow: the upper sleeve laps over the forearm, a crease on the inside of the bend */
 part(G,G=>{disc(G,ex,ey,2.4,(i,j,u,v)=>oil(C.gw,.6-v*.25-u*.15,i,j));},{ol:C.gw[0]});
 {const ix=ex-px*1.6,iy=ey-py*1.6;put(G,ix,iy,C.gw[0]);put(G,ix+fx,iy+fy,C.gw[1]);}
 /* the cuff: a gold band, then a fall of lace flaring over the wrist */
 part(G,G=>{cap(G,wx-fx*1.4,wy-fy*1.4,2.5,wx,wy,2.6,(i,j,s,n)=>shade(C.gd,.78-n*.3,i,j,0));},{ol:C.gd[0]});
 part(G,G=>{cap(G,wx,wy,2.7,wx+fx*1.8,wy+fy*1.8,3.4,(i,j,s,n,d)=>{const sc=(Math.round((n+1)*3)+Math.round(s*2))%2;return shade(C.rf,(sc?.85:.55)-s*.15-n*.12,i,j,0);});},{ol:'#6a645a'});
 /* the brush: the handle runs right through the fist; the butt shows behind, the ferrule and the loaded tip in front */
 const T={up:[5,-15],flick:[13,8],side:[16,-2],drip:[2,14]}[b]||[5,-15],tl=Math.hypot(T[0],T[1]),tx=T[0]/tl,ty=T[1]/tl,hx=dx+fx*1.2,hy=dy+fy*1.2;
 const BR=C.P[col]||null,tip=BR?BR:[C.um[1],C.um[2],C.um[3],C.um[4]];
 part(G,G=>{const bx=hx-tx*5.5,by=hy-ty*5.5,fx2=hx+tx*(tl-3.5),fy2=hy+ty*(tl-3.5);
  cap(G,bx,by,1.1,fx2,fy2,.9,(i,j,s,n)=>n<0?'#b07a40':'#7a4a20');
  cap(G,fx2,fy2,1.1,fx2+tx*2,fy2+ty*2,1.2,(i,j,s,n)=>n<0?'#e8e8f0':'#9a9aa8');
  cap(G,fx2+tx*2,fy2+ty*2,1.4,fx2+tx*4.4,fy2+ty*4.4,.6,(i,j,s,n)=>shade(tip,.7-n*.3,i,j,0));},{ol:'#2a1608'});
 /* the hand: a fist round the handle, drawn cell by cell for each way the brush can point (never turned or flipped): the back of the
    hand toward you, a band per finger with its knuckle lit, the creases between them, the thumb pressed along the handle */
 const FI={h:{o:[5,4],m:[".kkkkkkkk.","k33333333k","k43434343k","k32323232k","k32323232k","k3232kkkkk","k22k34444k",".kkkkkkkk."]},
  u:{o:[4,5],m:[".kkkkkkk.","k4333kk4k","k3222k34k","k4333k34k","k3222k34k","k4333k33k","k3222kkkk","k4333332k","k3222222k",".kkkkkkk."]},
  d:{o:[4,5],m:[".kkkkkkk.","k4444443k","k3222222k","k4333kkkk","k3222k43k","k4333k43k","k3222k33k","k4333k33k","k3222kk3k",".kkkkkkk."]}};
 const fi=FI[{up:'u',drip:'d'}[b]||'h'],SK={k:'#1a0c06','1':C.sk[1],'2':C.sk[2],'3':C.sk[3],'4':C.sk[4]};
 part(G,G=>{fi.m.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch!=='.')put(G,Math.round(hx)-fi.o[0]+i,Math.round(hy)-fi.o[1]+j,SK[ch]);}});},{ol:null});
 return bake(G);},40);}
root.DUC={C,frame,lady,cloth,arm};
})(typeof window!=='undefined'?window:globalThis);
