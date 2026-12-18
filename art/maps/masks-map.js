/* ---------- The Masks' map (art/maps/masks-map.js, 18 Dec 2026): the inside of an old theatre at showtime, in the jar's reds, golds and deep house purple.
 Up top, the back of the house: a gilt cornice, a row of boxes with red drapes where the audience's eyes glint in the dark, and a great chandelier.
 The upper circle is red carpet with a ticket booth, a costume rail and velvet ropes along the way. A gilt balcony front drops to the stalls, rows of red seats either side of the aisle, with the ghost light left on.
 The stage at the bottom: bare boards between the proscenium curtains, two spot pools, roses from the last curtain call, footlights along the front.
 Comedy and Tragedy stand in the spots hand in hand, their phase 3 duet, drawn cell by cell from their own jar sprites (TMK) at the jar's boss grid, so they keep their true size. Their eyes follow you down the map.
 Everything that moves loops with no restart: the duet steps at 3 fps, each player flourishes on a whole 10 s cycle, candles and footlights flicker on whole cycles, the audience blinks, rose petals fall from above the map and leave below it. ---------- */
(function(){const{W,H,hs,by,cg,px,gt,ob,ol,ball,rope,rect,grid,sprs,sky,terraces,wall,lane,signs,zz,zt,zb}=MK;
const C={house:['#0b0414','#120620','#160826','#1c0b30','#250f39','#2c1242','#34194c'],
 velvet:['#f06070','#e63946','#c42a3a','#a3202c','#951d2e','#6a1022','#420818'],
 gold:['#fff6b8','#ffd43b','#e09600','#a86a1a','#6a3e0e'],wood:['#c08a56','#b07a48','#8a5a34','#6e4426','#4a2a16'],
 carpet:['#5a1428','#4e1022','#420c1c','#360a18','#2a0812'],stall:['#34194c','#2c1242','#250f39','#1e0b2e','#160826'],
 board:['#8a5a34','#7a4e2c','#6e4426','#5a3820','#4a2a16'],spot:['#d8b878','#b8925a','#a07a48'],
 cream:['#fff1c8','#ffe39a','#e8c070'],blue:['#7cc4ff','#3a86ff','#1a3576'],red:['#ff6b6b','#e63946','#6d1424'],
 glint:'#ffffff',leaf:['#51cf66','#2f9e44','#1d6a2c'],iron:['#7a6a8a','#54476a','#3a2f4c']};
const sp=sprs();
/* ---- the back of the house: cornice, boxes with drapes and a dark audience, the chandelier ---- */
const BOX=[4,20,36,60,76,92],SP=[[47,142],[77,142]];
function boxes(G){for(let x=0;x<W;x++){const hz=mT(x);
  /* the cornice: gold mouldings with dentils, then a frieze of velvet */
  px(G,x,0,C.gold[3]);px(G,x,1,C.gold[1]);px(G,x,2,x%3===0?C.gold[4]:C.gold[2]);px(G,x,3,C.gold[3]);for(let y=4;y<6;y++)px(G,x,y,(x+y)%4===0?C.velvet[5]:C.velvet[6]);px(G,x,6,C.gold[2]);px(G,x,7,C.gold[4]);
  /* the box tier's gilt front just above the horizon, a velvet top rail */
  const f=hz-5;px(G,x,f,C.velvet[2]);px(G,x,f+1,C.velvet[4]);px(G,x,f+2,C.gold[1]);for(let y=f+3;y<hz;y++)px(G,x,y,(x%6===0)?C.gold[3]:y===hz-1?C.gold[4]:C.gold[2]);if(x%6===3)px(G,x,f+4,C.gold[0]);}
 /* each box: an arched opening into the dark with drapes tied back either side */
 for(const bx of BOX){const top=10,w=12;for(let y=top;y<mT(bx)-5;y++)for(let i=-w/2;i<w/2;i++){const X=bx+i,r=Math.abs(i+.5)/(w/2),arch=y-top<3&&r>Math.sqrt(Math.max(0,(y-top)/3))*1;if(arch)continue;
   const dr=Math.abs(i+.5)>w/2-3.5,lit=i<0;px(G,X,y,dr?((X+y)%3===0?C.velvet[4]:lit?C.velvet[2]:C.velvet[3]):y-top<2?C.house[2]:C.house[0]);}
  /* arch trim and a gold tassel tie at each side */
  for(let i=-w/2;i<w/2;i++){const yy=top-1+(Math.abs(i+.5)>w/2-2?1:0);px(G,bx+i,yy,C.gold[i<0?1:2]);}px(G,bx-w/2+1,top+7,C.gold[1]);px(G,bx+w/2-2,top+7,C.gold[2]);
  /* the audience: a few dark heads against the dark, one shade up */
  for(let k=0;k<2;k++){const hx=bx-2+k*4,hy=mT(bx)-7;ball(G,hx,hy,1.4,1.5,[C.house[3],C.house[2],C.house[2],C.house[1]]);}}
 /* columns between boxes */
 for(let k=0;k<BOX.length-1;k++){const cx=(BOX[k]+BOX[k+1])>>1;for(let y=8;y<mT(cx)-5;y++){px(G,cx-1,y,C.gold[2]);px(G,cx,y,y%5===0?C.gold[4]:C.gold[3]);}px(G,cx-1,8,C.gold[1]);px(G,cx,8,C.gold[1]);}}
function chandelier(G,x){ob(G);rect(G,x,0,1,6,(i,j)=>j%2?C.gold[3]:C.gold[2]);
 /* three tiers of gilt arms and hanging crystal drops */
 const T=[[6,4],[9,8],[12,6]];for(const[y,r]of T){for(let i=-r;i<=r;i++){px(G,x+i,y+(Math.abs(i)>r-2?-1:0),i<0?C.gold[1]:C.gold[2]);if(i%2===0)px(G,x+i,y+1,C.cream[1]);if(i%2===0&&Math.abs(i)<r-1)px(G,x+i,y+2,i%4===0?C.glint:C.cream[2]);}
  for(const s of[-1,1]){px(G,x+s*r,y-2,C.cream[0]);px(G,x+s*r,y-3,C.gold[1]);}}
 ball(G,x+.5,15,2,2,[C.gold[0],C.gold[1],C.gold[2],C.gold[3],C.gold[4]]);px(G,x,18,C.cream[1]);px(G,x,19,C.glint);ol(G);}
/* ---- props ---- */
function stanchion(G,x,y){ob(G);px(G,x,y-6,C.gold[0]);rect(G,x,y-5,1,5,(i,j)=>j===4?C.gold[3]:j===0?C.gold[1]:C.gold[2]);rect(G,x-1,y,3,1,(i)=>i?C.gold[3]:C.gold[2]);ol(G);}
/* velvet ropes: brass posts with a red rope sagging between their tops (the rope drawn first, the posts over it) */
function ropes(G,pts){for(let k=1;k<pts.length;k++){const[a,b]=pts[k-1],[x,y]=pts[k];if(pts[k-1][2]===0)continue;const n=Math.abs(x-a);for(let i=0;i<=n;i++){const u=i/n,X=Math.round(a+(x-a)*u),Y=Math.round(b-5+(y-b)*u+Math.sin(u*Math.PI)*2.2);px(G,X,Y,C.velvet[1]);px(G,X,Y+1,C.velvet[5]);}}
 for(const[x,y]of pts)stanchion(G,x,y);}
function booth(G,x,y){ob(G);rect(G,x,y-16,16,17,(i,j)=>i===0||j===16?C.wood[4]:j<3?(i%2?C.velvet[3]:C.velvet[1]):j>9?((i+j)%4===0?C.wood[3]:C.wood[2]):i<2||i>13?C.wood[1]:null);
 /* the lit window with its grille, and a gold sign plate */
 rect(G,x+2,y-12,12,6,(i,j)=>j===0||i===0||i===11?C.gold[2]:i%3===0?C.gold[3]:C.cream[j<2?0:j<4?1:2]);rect(G,x+4,y-15,8,2,(i,j)=>j===0?C.gold[1]:C.gold[2]);px(G,x+6,y-14,C.velvet[5]);px(G,x+8,y-14,C.velvet[5]);px(G,x+9,y-14,C.velvet[5]);
 rect(G,x+1,y-6,14,1,C.gold[2]);ol(G);}
function rail(G,x,y){ob(G);rect(G,x,y-15,14,1,C.iron[0]);rect(G,x,y-15,1,16,C.iron[1]);rect(G,x+13,y-15,1,16,C.iron[2]);rect(G,x,y-3,14,1,C.iron[2]);rect(G,x-1,y,3,1,C.iron[2]);rect(G,x+12,y,3,1,C.iron[2]);ol(G);
 /* gowns on hangers: Comedy's red, Tragedy's blue, a gold one */
 const W2=[0,2,2,1,1,1,2,2,3,3,3],gown=(gx,S,st)=>{ob(G);px(G,gx,y-15,C.iron[0]);for(let j=0;j<W2.length;j++){const w=W2[j];for(let i=-w;i<=w;i++)px(G,gx+i,y-14+j,j===0?C.iron[0]:st&&j>5&&(i+j)%3===0?st:j===3?st||S[2]:i<0?S[0]:i>0?S[2]:S[1]);}ol(G);};
 gown(x+3,C.red,C.gold[1]);gown(x+10,C.blue,'#d4f0ff');}
function trunk(G,x,y){ob(G);rect(G,x,y-5,10,6,(i,j)=>j===0?C.wood[1]:i===0||i===9?C.gold[2]:j===2?C.gold[3]:C.wood[2+(j>3?1:0)]);ol(G);
 px(G,x+4,y-3,C.gold[1]);px(G,x+5,y-3,C.gold[1]);}
/* tonight's bill on an easel: Comedy's grin and Tragedy's frown in a gilt frame */
function poster(G,x,y){ob(G);rect(G,x+1,y-3,1,4,C.wood[3]);rect(G,x+9,y-3,1,4,C.wood[3]);rect(G,x,y-13,11,11,(i,j)=>i===0||j===0?C.gold[1]:i===10||j===10?C.gold[3]:j>7?C.velvet[3]:C.house[3]);
 grid(['.rr...bb.','rkrr.bkbb','rrrr.bbbb','rkkr.bbbb','.rr...bb.','.........','.kbkbbkb.'],{r:C.red[1],b:C.blue[1],k:C.house[0]},G,x+1,y-12);ol(G);}
function seat(G,x,y){ob(G);grid(['abbc','dddd','e..e'],{a:C.velvet[1],b:C.velvet[2],c:C.velvet[4],d:C.velvet[3],e:C.wood[4]},G,x,y-2);ol(G);}
function ghost(G,x,y){ob(G);rect(G,x,y-11,1,11,C.iron[1]);rect(G,x-2,y,5,1,C.iron[2]);px(G,x-1,y-1,C.iron[1]);px(G,x+1,y-1,C.iron[1]);ol(G);}
function rose(G,x,y,f){ob(G);rope(G,[[x,y,.4],[x+(f?3:-3),y-1,.4]],[C.leaf[1],C.leaf[1],C.leaf[2]]);px(G,x+(f?4:-4),y-1,C.velvet[1]);px(G,x+(f?4:-4),y-2,C.velvet[0]);px(G,x+(f?5:-5),y-1,C.velvet[3]);ol(G);}
function curtain(G,x0,w,y0,y1,side){ob(G);for(let y=y0;y<y1;y++)for(let i=0;i<w;i++){const X=x0+i,fold=(i+(side>0?0:1))%4,pull=y>y0+20&&y<y0+26;
  /* folds of velvet gathered at the tie-back, falling to the boards */
  if(pull&&(side<0?i>w-3:i<2))continue;px(G,X,y,fold===0?C.velvet[1]:fold===1?C.velvet[2]:fold===2?C.velvet[3]:C.velvet[5]);}
 for(let i=0;i<w;i++){px(G,x0+i,y0,C.gold[2]);px(G,x0+i,y0+1,C.gold[3]);}const tx=side<0?x0+w-3:x0;rect(G,tx,y0+22,3,2,(i,j)=>j?C.gold[2]:C.gold[1]);px(G,tx+1,y0+24,C.gold[1]);px(G,tx+1,y0+25,C.gold[3]);ol(G);}
/* ---- the still world ---- */
function world(){const G=cg();
 sky(G,C.house,{pw:1.2});boxes(G);chandelier(G,48);
 /* the floors: carpet in the circle, the dark of the stalls, the stage's boards (a board every 3 rows, joints staggered) */
 terraces(G,{g1:C.carpet,g2:C.stall,g3:C.board,nx:9,ny:5,tint:(x,y,z,col,v,d)=>{
  if(z===1&&v>=1&&v<=3){const a=(x+y*2)%8,b=(x-y*2+64)%8;if((a===0||b===0)&&(x+y)%2===0)return C.gold[4];}
  if(z===5){const j=y-zt(5,x);if(j>=3){const r=Math.floor(j/4);if(j%4===0)return C.board[4];if(((x+r*11)%23)===0)return C.board[3];if(j%4===1&&v>=2)return C.board[1];}}
  return null;}});
 wall(G,2,[C.gold[1],C.gold[2],C.gold[3],C.gold[4],'#3a220a'],{st:'block',moss:[C.velvet[2],C.velvet[4]]});
 wall(G,4,C.wood,{st:'plank',moss:[C.gold[2],C.gold[3]]});
 /* the spot pools on the stage: lighter boards in a dithered ellipse under each player */
 for(const[cx,cy]of SP){const y0=zt(5,cx)+1;for(let y=y0;y<=cy+5;y++){const pool=y>cy-4,hw=pool?18:4+(y-y0)/(cy-4-y0)*12;for(let x=Math.floor(cx-hw);x<=cx+hw;x++){if(zz(x,y)!==5)continue;const g=gt(G,x,y),line=g===C.board[4];
   if(pool){const u=(x+.5-cx)/18,v=(y+.5-cy)/(y<cy?4:5.5),d=u*u+v*v;if(d>1)continue;const q=1-d;if(q*1.5>by(x,y))px(G,x,y,line?C.board[1]:q>.6?C.spot[0]:q>.3?C.spot[1]:C.spot[2]);}
   else{const e=1-Math.abs(x+.5-cx)/hw;if(e*.7>by(x,y))px(G,x,y,line?C.board[2]:C.spot[2]);}}}}
 /* the aisle runner: red carpet with gold edges */
 lane(G,{p:[C.velvet[1],C.velvet[2],C.velvet[3],C.velvet[5],C.velvet[6]],f:C.velvet,st:'none',stp:[C.velvet[1],C.velvet[2],C.velvet[3],C.velvet[4],C.velvet[6]]});
 for(let y=26;y<H;y++)for(let x=0;x<W;x++){const z=zz(x,y);if(z!==1&&z!==3&&z!==5)continue;const d=mpd(x,y);if(d>1.75&&d<=2.15)px(G,x,y,(x+y)%3===0?C.gold[1]:C.gold[2]);}
 /* the circle: ticket booth, costume rail, prop trunk, velvet ropes along the aisle */
 booth(G,78,49);rail(G,58,47);trunk(G,84,57);poster(G,35,53);
 /* the stalls: rows of red seats either side of the aisle, kept off the runner and the signs' strip */
 for(let y=70;y<102;y+=6)for(let x=2;x<W-4;x+=5){let ok=1;for(let j=-3;j<=1&&ok;j++)for(let i=-1;i<=5;i++){const X=x+i,Y=y+j;if(zz(X,Y)!==3||mpd(X,Y)<3.6)ok=0;}if(ok)seat(G,x,y);}
 ghost(G,90,100);
 /* the stage: curtains at either side, roses on the apron */
 curtain(G,0,8,zt(5,4)-1,H,-1);curtain(G,88,8,zt(5,92)-1,H,1);
 rose(G,40,152,1);rose(G,70,154,0);rose(G,82,150,1);rose(G,20,154,0);
 return MK.cv(G);}
/* the footlights along the front of the stage, over everything (lamps lit by fx) */
const FL=[12,22,32,42,52,62,72,82];
function fore(){const G=cg();for(let x=0;x<W;x++){px(G,x,157,C.gold[3]);px(G,x,158,C.wood[3]);px(G,x,159,C.wood[4]);}
 for(const x of FL){ob(G);rect(G,x-2,155,5,2,(i,j)=>j===0?C.gold[1]:C.gold[3]);ol(G);}return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.velvet,
 orn:G=>{px(G,13,1,C.gold[1]);px(G,14,1,C.gold[0]);px(G,15,2,C.gold[2]);},
 born:G=>{px(G,15,2,C.red[1]);px(G,16,2,C.red[0]);px(G,17,3,C.blue[1]);px(G,16,3,C.blue[0]);}});
/* ---- Comedy and Tragedy, drawn from their jar sprites: one cached image a pose and gaze ---- */
const PC={},CX=73,FY=142,ST={c:12,t:-12},PW=44,PH=54,OX=22,OY=51;
function pose(k,pn,g){const q=k+pn+g;if(PC[q])return PC[q];const m=TMK.body(k,pn,null),c=document.createElement('canvas');c.width=PW;c.height=PH;const x=c.getContext('2d');
 fxBlobI(x,OX,OY,1,m,{});x.fillStyle=C.glint;for(const[i,j]of TMK.eyes(k,pn,g,null))x.fillRect(OX+i,OY+j,1,1);return PC[q]={cv:c,hx:m.hx,hy:m.hy,mk:m.mk};}
const SPK=['.a.','aba','.a.'],PET=['ab','b.'];
MAPS.masks={world,fore,sign,
 fx(b,t,P,st){const f6=Math.floor(t*6);
  /* the chandelier's candles and the footlights flicker, each on its own whole cycle */
  [[-12,3],[-9,7],[-6,5],[6,5],[9,7],[12,3],[-4,3],[4,3]].forEach(([dx,dy],i)=>{const on=(f6+i*5)%(11+i)<1?0:1,kk='mcf'+on;b.push({k:kk,x:48+dx,y:dy-(on?1:0),w:1,h:2,bk:1,cv:sp(kk,1,2,G=>{px(G,0,0,on?C.cream[0]:C.cream[1]);px(G,0,1,on?C.gold[1]:null);})});});
  FL.forEach((x,i)=>{const on=(f6+i*7)%(19+i)<1?0:1,kk='mfl'+on;b.push({k:kk,x:x-1,y:153,w:3,h:2,cv:sp(kk,3,2,G=>{px(G,1,0,on?C.cream[0]:C.cream[1]);px(G,0,1,on?C.cream[1]:C.cream[2]);px(G,1,1,C.glint);px(G,2,1,on?C.cream[1]:C.cream[2]);})});});
  /* the audience in the boxes: pairs of eyes that open now and then, each on a whole cycle */
  BOX.forEach((bx,i)=>{for(let k=0;k<2;k++){const P2=7+((i*3+k*5)%6),ph=hs(i,k)*P2,u=((t+ph)%P2);if(u>P2*.55)continue;const blink=u<.15,kk='mey'+(blink?1:0);b.push({k:kk,x:bx-3+k*4,y:mT(bx)-8,w:3,h:1,bk:1,cv:sp(kk,3,1,G=>{if(!blink){px(G,0,0,C.cream[1]);px(G,2,0,C.cream[1]);}})});}});
  /* the ghost light's bulb, a slow warm breath in four steps */
  {const s=Math.floor(((t%4)/4)*8),lv=s<4?s:7-s,kk='mgl'+lv;b.push({k:kk,x:88,y:86,w:5,h:5,bk:1,cv:sp(kk,5,5,G=>{for(let j=0;j<5;j++)for(let i=0;i<5;i++){const d=Math.hypot(i-2,j-2);if(d<1)px(G,i,j,C.glint);else if(d<2.3&&(lv+1)/4>by(i+88,j+86))px(G,i,j,C.cream[lv>1?1:2]);}})});}
  /* rose petals fall from above the map and leave below it, swaying with their height, so none ever resets in view */
  for(let i=0;i<7;i++){const P2=18+i*3,y=Math.round(((t/P2+i/7)%1)*176)-8,x=Math.round(8+i*13+hs(i,3)*6+Math.sin(y/9+i)*2),fl=Math.floor(y/3)%2,kk='mpt'+fl;b.push({k:kk,x,y,w:2,h:2,bk:0,cv:sp(kk,2,2,G=>grid(fl?['ab','b.']:['.a','ba'],{a:C.velvet[0],b:C.velvet[2]},G,0,0))});}
  /* Comedy and Tragedy: the duet at 3 fps, a flourish each on a whole 10 s cycle, eyes on you */
  if(typeof TMK==='undefined')return;const pp=MPP[st&&st.idx!=null?st.idx:0]||[48,48],u=t%10,d3=Math.floor(t*3)%2;
  for(const k of['t','c']){const bx=CX+ST[k],dx=pp[0]-bx,g=dx>5?1:dx<-5?-1:0,fl=k==='c'?(u>=2&&u<3.4):(u>=7&&u<8.4),pn=fl?(k==='c'?'laugh':'weep')+d3:'duet'+d3,S=pose(k,pn,g);
   b.push({k:'mp'+k+pn+g,x:bx-OX,y:FY-OY,w:PW,h:PH,bk:1,z:FY,cv:S.cv});
   /* Tragedy's tears: one drop at a time, each eye in turn, a cell a step */
   if(k==='t'&&(S.mk==='sob'||S.mk==='wail'||S.mk==='hush')){const T2=t*1.25,side=Math.floor(T2)%2?1:-1,s=Math.floor((T2%1)*10);if(s<7)b.push({k:'mtr',x:bx+S.hx+side*4,y:FY+S.hy+1+s,w:1,h:2,bk:1,cv:sp('mtr',1,2,G=>{px(G,0,0,C.blue[0]);px(G,0,1,C.blue[1]);})});}
   /* Comedy's sparkles while she laughs */
   if(k==='c'&&fl)[[-9,-44],[8,-46],[12,-30]].forEach(([sx,sy],i)=>{if((f6+i)%3===0)return;b.push({k:'msk',x:bx+sx,y:FY+sy,w:3,h:3,bk:1,cv:sp('msk',3,3,G=>grid(SPK,{a:C.gold[1],b:C.glint},G,0,0))});});}}};
})();
