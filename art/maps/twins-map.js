/* ---------- The Twins' depth map (art/maps/twins-map.js, 18 Dec 2026, the user: the map looked cheap next to the jar). Load after maps.js and map-hooks.js.
 The Blood Orchard: a terraced cherry orchard at night under the Twins' crescent moon. Dry-stone terrace walls with green brambles draped over them (the vines from the Twins' jar glass),
 dark orchard trees heavy with cherries, a flagstone lane with stone steps, the old mother tree on the middle terrace with Evil Cherries hanging from it, and at the bottom the Twins themselves,
 drawn by their own jar scene (FXS.B_twins.front) at the map's cell scale, rising out of a root pit and gripping its lip, eyes on the player.
 Everything is drawn cell by cell on the map's 96x160 grid (one cell = one map pixel), three to five shades a material lit from the upper left, dark outlines, ordered dither only for gradients.
 Still art is built once (world, fore, signs); every moving sprite is cached per pose, the Twins per frame of a 10 s loop at 6 fps. ---------- */
(function(){
const W=MW,H=MH,K='#2a1a3a',hs=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);},by=(x,y)=>(FBY[((x+64)&3)*4+((y+64)&3)]+.5)/16;
/* smooth value noise for large calm tonal patches (never per-cell speckle) */
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hs(i,j),b=hs(i+1,j),c=hs(i,j+1),d=hs(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;};
/* a cell grid: colours, and which object owns each cell (for outlines) */
const cg=(w=W,h=H)=>({w,h,c:new Array(w*h).fill(null),o:new Int32Array(w*h).fill(-1),n:0});
const px=(G,x,y,col)=>{x=Math.round(x);y=Math.round(y);if(!col||x<0||y<0||x>=G.w||y>=G.h)return;const k=y*G.w+x;G.c[k]=col;G.o[k]=G.n;};
const gt=(G,x,y)=>x<0||y<0||x>=G.w||y>=G.h?null:G.c[y*G.w+x];
const own=(G,x,y,id=G.n)=>x>=0&&y>=0&&x<G.w&&y<G.h&&G.o[y*G.w+x]===id;
const ob=G=>++G.n; /* start a new object */
/* outline the object just drawn: every cell next to it that is empty or belongs to another object turns dark */
function ol(G,id=G.n,col=K){const A=[];for(let k=0;k<G.c.length;k++)if(G.o[k]===id)A.push(k);
 for(const k of A){const x=k%G.w,y=(k-x)/G.w;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=G.w||Y>=G.h)continue;const q=Y*G.w+X;if(G.o[q]!==id&&G.c[q]!==col){G.c[q]=col;G.o[q]=-2;}}}}
function cv(G){const c=document.createElement('canvas');c.width=G.w;c.height=G.h;const x=c.getContext('2d');for(let k=0;k<G.c.length;k++){const v=G.c[k];if(!v)continue;x.fillStyle=v[0]==='#'?v:FXP[v]||'#f0f';x.fillRect(k%G.w,(k-k%G.w)/G.w,1,1);}return c;}
/* a shaded ball lit from the upper left: s = [highlight, light, mid, dark, deep]; the bands meet in an ordered dither */
function ball(G,cx,cy,rx,ry,s,o={}){const lx=o.lx==null?-.45:o.lx,ly=o.ly==null?-.5:o.ly;for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry,d=u*u+v*v;if(d>1.02)continue;if(o.cut&&o.cut(x,y))continue;
 const l=(u*lx+v*ly)*.8+(1-d)*.35+.12,b=by(x,y)*.22-.11,L=l+b;let col=L>.74&&o.hl!==0?s[0]:L>.42?s[1]:L>.05?s[2]:L>-.35?s[3]:s[4]||s[3];px(G,x,y,col);}}
/* a thick stroke along points [[x,y,r],...] (branches, roots, canes), shaded across its width */
function rope(G,pts,s,o={}){for(let i=0;i<pts.length-1;i++){const[a,b,r0]=pts[i],[c,d,r1]=pts[i+1],n=Math.ceil(Math.hypot(c-a,d-b)*3)+1;for(let k=0;k<=n;k++){const t=k/n,x=a+(c-a)*t,y=b+(d-b)*t,r=r0+(r1-r0)*t;
 for(let j=Math.floor(y-r-1);j<=Math.ceil(y+r+1);j++)for(let ii=Math.floor(x-r-1);ii<=Math.ceil(x+r+1);ii++){const dx=ii+.5-x,dy=j+.5-y;if(Math.hypot(dx,dy)>r+.05)continue;const lit=(-dx*.6-dy*.8)/(r||1);
  let col=s.length>3?(lit>.35?s[0]:lit>-.25?s[1]:lit>-.7?s[2]:s[3]):(lit>.2?s[0]:lit>-.45?s[1]:s[2]);if(o.f)col=o.f(ii,j,col)||col;px(G,ii,j,col);}}}}
/* a curve through control points, sampled to one cell steps (for thin canes and stalks) */
const qd=(a,b,c,n)=>{const r=[];for(let k=0;k<=n;k++){const t=k/n,u=1-t;r.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]);}return r;};
const grid=(rows,L,G,x0,y0)=>rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch!=='.'&&L[ch]!=null)px(G,x0+i,y0+j,L[ch]);}});

/* ---- the palette: the Twins' arena (ARENA.B_twins), extended by hand ---- */
const C={sky:['#160410','#1e0616','#27091b','#330d22','#43132c','#561b36','#6c2440','#84304b','#a03e57'],
 moon:['#ffe6dc','#ffc2b8','#ff8f8f','#d9606e','#a8405a'],
 cloud:['#9c4262','#72304c','#521f38','#3c152a','#2a0c1c'],
 hill:['#5e2038','#4c1830','#3e1328','#2e0c1e'],nearT:['#6a2240','#4e1830','#3a1024','#270918','#1a0510'],
 g1:['#7c3a50','#673046','#55273c','#451f32','#361828'],g2:['#62293e','#522236','#441c2e','#371726','#2a111e'],g3:['#4a1c2e','#3e1727','#331320','#280f19','#1c0a12'],
 tuft:['#8e4a5c','#70394a','#542a38'],
 st:['#caa6aa','#a8868e','#866872','#644c58','#3e2c3a'],st2:['#b08e98','#8e707c','#6e5464','#503e4c','#30222e'],
 path:['#b88468','#9a6a54','#7c5444','#5e3e34','#422a26'],flag:['#d0b2aa','#b09290','#8e7274','#6c5458','#4c3a40'],
 bark:['#8a5a46','#6a3e30','#4e2a24','#36191a','#240f12'],wood:['#dca474','#b47c50','#8c5a38','#643e26','#43281a'],
 dleaf:['#7c2a48','#5e1f38','#46162a','#30101e','#200a14'],vine:['#a6dc6a','#7bc950','#4e9a36','#2c6424','#183c16'],
 blos:['#ffe0ea','#ffb0c8','#ff8fab','#d8607e'],cher:['#ff9a9a','#ff6b6b','#e63946','#a3202c','#6d1424'],dch:['#c0303e','#8a1a2a','#5c0e1c','#3a0612'],
 pit:['#4a1222','#360c1a','#240611','#16030a'],cloth:['#ff8f8f','#e63946','#a3202c','#6d1424']};

/* the map's zones (mZ), looked up once a cell: mZ is slow and the world asks for every cell more than once */
let ZC=null;const zz=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return mZ(x,y);if(!ZC){ZC=new Int8Array(W*H).fill(-9);}const k=y*W+x;return ZC[k]===-9?(ZC[k]=mZ(x,y)):ZC[k];};

/* ---- the sky and skyline ---- */
const MX=79,MY=12;
function sky(G){
 /* a dithered fall from near black to the arena's rose at the horizon, with a halo round the moon */
 for(let y=0;y<40;y++)for(let x=0;x<W;x++){const hz=mT(x),v=Math.max(0,Math.pow(Math.max(0,y)/(hz+1),1.5))*(C.sky.length-1.2),hd=Math.hypot(x+.5-MX,(y+.5-MY)*1.1),hal=hd<20?Math.pow((20-hd)/20,1.6)*4.2:0,q=Math.min(C.sky.length-1,v+hal),i=Math.floor(q),f=q-i;px(G,x,y,C.sky[Math.min(C.sky.length-1,i+(f>by(x,y)?1:0))]);}
 /* stars, only in the dark band, a few twinkle (fx) */
 for(let i=0;i<16;i++){const x=Math.floor(hs(i,3)*94)+1,y=Math.floor(hs(i,4)*14)+1;if(Math.hypot(x-MX,y-MY)<12)continue;px(G,x,y,i%4?'#6e3a56':'#e8c0c8');}
 /* the crescent moon: an outer disc less an inner one, thin horns tidied, shaded from a pale outer rim to a deep inner edge, craters */
 {const R0=9,R1=8,ox=5.2,oy=-1.2,M=[];for(let y=-11;y<=11;y++)for(let x=-11;x<=11;x++){const d0=Math.hypot(x+.5,y+.5),d1=Math.hypot(x+.5-ox,y+.5-oy);if(d0<=R0&&d1>R1)M.push([x,y,R0-d0,d1-R1]);}
  const S=new Set(M.map(([x,y])=>x+','+y)),nb=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>S.has((x+a)+','+(y+b))).length;
  ob(G);const mid=G.n;for(const[x,y,e0,e1]of M){if(nb(x,y)<2||e0+e1<1.7)continue;const col=e0<.9?C.moon[0]:e1<.8?C.moon[3]:e1<1.8?C.moon[2]:C.moon[1];px(G,MX+x,MY+y,col);}
  for(const[cx,cy]of[[-6,1],[-4,5],[-6,-4],[-2,7]]){px(G,MX+cx,MY+cy,C.moon[3]);if(own(G,MX+cx+1,MY+cy,mid))px(G,MX+cx+1,MY+cy,C.moon[2]);}}
 /* far hills: a rolling ridge hazed into the sky, crowned with a ragged line of orchard crowns */
 for(let x=0;x<W;x++){const hz=mT(x),top=Math.round(hz-7+Math.sin(x*.09+1)*2.2+Math.sin(x*.23)*1.2);for(let y=top;y<hz+2;y++){const j=y-top;px(G,x,y,j===0?C.hill[0]:j<3?C.hill[1]:C.hill[2]);}}
 for(let i=-1;i<20;i++){const cx=i*5+2+hs(i,1)*3,bx=Math.max(0,Math.min(95,Math.round(cx))),top=Math.round(mT(bx)-7+Math.sin(bx*.09+1)*2.2+Math.sin(bx*.23)*1.2),r=2+hs(i,2)*1.6;ob(G);ball(G,cx,top-r*.4,r+.6,r,[C.hill[0],C.hill[0],C.hill[1],C.hill[2],C.hill[2]],{lx:.6,ly:-.6});}
 /* the near orchard on the horizon: a row of round, dark crowns, each its own outlined shape, rims lit by the moon, cherries in them */
 for(let i=-1;i<10;i++){const cx=i*11+5+hs(i,5)*4,r=4.2+hs(i,6)*2,bx=Math.max(0,Math.min(95,Math.round(cx))),base=mT(bx)+1,cy=base-3-r*.7-hs(i,7)*2;
  ob(G);rope(G,[[cx+.3,base+1,1],[cx+.3,cy+1,.8]],[C.bark[2],C.bark[3],C.bark[4]]);
  for(const[dx,dy,s]of[[-r*.45,r*.15,.7],[r*.45,r*.18,.66],[0,-r*.3,.78]])ball(G,cx+dx,cy+dy,r*s+1.2,r*s,C.nearT,{lx:.5,ly:-.7});const id=G.n;ol(G,id,'#1a0510');
  for(let k=0;k<3;k++){const x=Math.round(cx-r*.7+hs(i,30+k)*r*1.3),y=Math.round(cy+r*.15+hs(i,40+k)*r*.45);if(own(G,x,y,id)&&own(G,x+1,y+1,id)&&own(G,x,y+1,id)&&own(G,x+1,y,id)){px(G,x,y,C.cher[1]);px(G,x+1,y,C.cher[2]);px(G,x,y+1,C.cher[3]);px(G,x+1,y+1,C.cher[4]);}}}}

/* ---- clouds: long, flat bottomed, lit on top by the moon (drawn as sprites so they drift) ---- */
const CLG=[['..........aaaa..............','.....aaaabbbbbaa....aaa.....','...aabbbbbcccbbbaaaabbbaa...','.aabbbcccccccccbbbbbbcccbba.','abbcccccccccccccccccccccccba','.cccdddddddddddddddddddddcc.','...ddddd...dddddddd...ddd...'],
 ['.......aaaa.........','...aaabbbbbaa.......','.aabbbcccccbbaaaa...','abbccccccccccbbbbaa.','bcccccccccccccccccba','.dddddddddddddddddd.'],
 ['.............aaaaa................','.....aaaa..aabbbbbaa..............','...aabbbbaabbcccccbbaaaa....aaa...','.aabbccccbbccccccccccbbbbaaabbbaa.','abbcccccccccccccccccccccccbbbcccba','.ccddddddddddddddddddddddddddddcc.','....dddd...ddddddd....ddddd.......']];
function cloud(G,v){grid(CLG[v],{a:C.cloud[0],b:C.cloud[1],c:C.cloud[2],d:C.cloud[3]},G,0,0);}

/* ---- the terraces ---- */
function terraces(G){
 for(let y=20;y<H;y++)for(let x=0;x<W;x++){const z=zz(x,y);if(!z)continue;let col;
  if(z===1||z===3||z===5){const S=z===1?C.g1:z===3?C.g2:C.g3,top=z===1?mT(x):z===3?mEA(x)+MFH:mEB(x)+MFH,bot=z===1?mEA(x):z===3?mEB(x):H,j=y-top,e=bot-1-y;
   /* calm tonal patches: big soft blotches of lighter and darker turf, edges dithered */
   const n=vn(x/13+z*7,y/9),d=by(x,y);let v=n>.66?(n-.66)*12>d?1:2:n<.3?(.3-n)*12>d?3:2:2;
   /* the shadow cast by the wall above, a lit lip at the front edge */
   if(z!==1&&j<3)v=Math.max(v,j===0?4:j===1?3:d>.5?3:v);if(z===1&&j<2)v=3;if(z!==5&&e===0)v=0;else if(z!==5&&e===1)v=1;
   /* the floor darkens toward the bottom, and reddens near the pit */
   if(z===5){const fd=Math.max(0,(y-150)/10);if(fd*1.5>d)v=Math.max(v,3);}
   col=S[v];
   if(z===5){const pd=Math.hypot((x+.5-PX)/(PR+9),(y+.5-PY)/(PRY+9));if(pd<1&&(1-pd)*2.2>d+.3)col=v<2?'#5a2030':v===2?'#4a1828':'#3a1220';}}
  else col=null;px(G,x,y,col);}
 /* the walls */
 wall(G,2);wall(G,4);}
/* a dry-stone wall: a capping course of flat stones, then two courses of rounded stones of uneven widths, dark mortar, a dark foot */
function wall(G,z){const S=z===2?C.st:C.st2,E=x=>z===2?mEA(x):mEB(x);
 const rows=[[1,3,z*11],[4,3,z*11+5]];for(let x=0;x<W;x++){const e=E(x);px(G,x,e,S[2]);px(G,x,e+MFH-1,S[4]);}
 for(const[r0,rh,sd]of rows){let x=-Math.floor(hs(sd,1)*5),k=0;while(x<W){const w=4+Math.floor(hs(sd,k)*4),tone=hs(k,sd)>.72?1:0;
   for(let i=0;i<w;i++){const X=x+i;if(X<0||X>=W)continue;const e=E(X);for(let yy=0;yy<rh;yy++){const Y=e+r0+yy;let col;
     if(i===0)col=S[4];else{const cn=(i===1||i===w-1)&&(yy===0||yy===rh-1);if(cn)col=S[4];else if(yy===0)col=S[0+tone];else if(i===1)col=S[1+tone];else if(yy===rh-1||i===w-1)col=S[3];else col=S[1+tone];}
     px(G,X,Y,col);}}
   x+=w;k++;}}
 /* the capping stones: a lit top edge, broken in places, and moss */
 for(let x=0;x<W;x++){const e=E(x);if(hs(x,e*3)>.25)px(G,x,e,S[1]);if(hs(Math.floor(x/5),z)>.6&&hs(x,z)>.3)px(G,x,e,C.vine[3]);if(hs(x,e)>.92)px(G,x,e+1,C.vine[4]);}}

/* ---- the lane: packed earth with flagstones set in it, stone steps where it drops down a wall ---- */
function lane(G){for(let y=26;y<H;y++)for(let x=0;x<W;x++){const d=mpd(x,y);if(d>2.6)continue;const z=zz(x,y);if(!z)continue;
 if(z===2||z===4){const e=z===2?mEA(x):mEB(x),j=y-e;if(d>2.2)continue;/* steps: a lit tread, a dark riser, cheek stones each side */const tread=(j%2)===0;px(G,x,y,d>1.7?C.st[4]:tread?(d<1?C.flag[0]:C.flag[1]):j===MFH-1?C.flag[4]:C.flag[3]);continue;}
 if(d>2.15){if(by(x,y)>.5)px(G,x,y,C.path[4]);continue;}
 let col=d>1.65?C.path[3]:d>.7?C.path[2]:C.path[1];
 /* flagstones: rounded slabs on a staggered grid, lit top-left, dark bottom-right */
 const fy=Math.floor(y/4),fx=Math.floor((x+(fy%2)*2)/4),fi=(x+(fy%2)*2)%4,fj=y%4;
 if(d<1.75&&hs(fx,fy)>.35&&fi<3&&fj<3&&!((fi===0||fi===2)&&(fj===0||fj===2)&&hs(fx*3,fy)>.5))col=fj===0||fi===0?C.flag[1]:fj===2||fi===2?C.flag[3]:C.flag[2];
 px(G,x,y,col);}}

/* ---- props ---- */
/* an orchard tree: a forked trunk, a crown of dark leaf clumps (each outlined, so the clumps read), cherries hanging in pairs, a little blossom */
function tree(G,cx,by0,r,o={}){const B=C.bark;ob(G);rope(G,[[cx+.5,by0,1.5],[cx+.3,by0-4,1.2],[cx+.6,by0-r*.9,1]],B);rope(G,[[cx+.4,by0-3,.9],[cx-2.5,by0-r*.95,.6]],B);rope(G,[[cx+.6,by0-4,.8],[cx+3.5,by0-r,.6]],B);px(G,cx-1,by0,B[2]);px(G,cx+2,by0,B[3]);ol(G);
 const cy=by0-r-2.5,cl=[[-r*.55,r*.2,.6],[r*.6,r*.25,.56],[0,-r*.35,.66],[-r*.2,r*.3,.52],[r*.3,-r*.05,.56]];const ids=[];
 for(const[dx,dy,s]of cl){ob(G);ball(G,cx+dx+.5,cy+dy,r*s+1.1,r*s,C.dleaf);ids.push(G.n);}
 for(const id of ids)ol(G,id,K);
 /* cherries in pairs on short stalks, under the clumps */
 for(let k=0;k<(o.n||5);k++){const x=Math.round(cx-r*.75+hs(cx,k)*r*1.5),y=Math.round(cy+hs(k,cx)*r*.55);if(!ids.includes(G.o[y*W+x]))continue;
  px(G,x,y,C.vine[3]);px(G,x,y+1,C.vine[3]);px(G,x+1,y+1,C.vine[3]);for(const[ax,ay]of[[x-1,y+2],[x+1,y+2]]){px(G,ax,ay,C.cher[1]);px(G,ax+1,ay,C.cher[2]);px(G,ax,ay+1,C.cher[2]);px(G,ax+1,ay+1,C.cher[3]);px(G,ax,ay+2,K);px(G,ax+1,ay+2,K);}}
 for(let k=0;k<4;k++){const x=Math.round(cx-r*.6+hs(k+9,cx)*r*1.2),y=Math.round(cy-r*.5+hs(cx,k+9)*r*.5);if(!ids.includes(G.o[y*W+x]))continue;px(G,x,y,C.blos[1]);px(G,x+1,y,C.blos[2]);px(G,x,y-1,C.blos[0]);}
 /* windfall under the tree: a few cherries and petals on the turf */
 for(let k=0;k<5;k++){const x=Math.round(cx-r+hs(k,by0)*r*2),y=Math.round(by0+1+hs(by0,k)*3);if(G.o[y*W+x]!==0||G.o[y*W+x+1]!==0||mpd(x,y)<3)continue;if(k<2){px(G,x,y,C.cher[2]);px(G,x+1,y,C.cher[3]);px(G,x,y+1,K);px(G,x+1,y+1,K);}else px(G,x,y,C.blos[2]);}}
/* a crate of cherries */
function crate(G,x,y,n=1){ob(G);for(let j=0;j<6;j++)for(let i=0;i<10;i++)px(G,x+i,y+j,j===0?C.wood[0]:j===3?C.wood[1]:i===0||i===9?C.wood[2]:j===2||j===5?C.wood[3]:C.wood[2]);px(G,x+1,y+1,C.wood[1]);px(G,x+8,y+4,C.wood[4]);ol(G);
 if(n){ob(G);for(let i=0;i<4;i++){const cx=x+1.8+i*2.2,cy=y-.6-(i%2)*.8;ball(G,cx,cy,1.4,1.3,C.cher);}ol(G);px(G,x+3,y-3,C.vine[2]);px(G,x+4,y-4,C.vine[2]);px(G,x+7,y-3,C.vine[2]);}}
/* a basket of cherries */
function basket(G,x,y){ob(G);for(let j=0;j<4;j++)for(let i=j===3?1:0;i<(j===3?6:7);i++)px(G,x+i,y+j,j===0?C.wood[0]:(i+j)%2?C.wood[2]:C.wood[1]);ol(G);ob(G);for(let i=0;i<3;i++)ball(G,x+1.5+i*2,y-.4,1.3,1.2,C.cher);ol(G);
 ob(G);for(let i=0;i<7;i++){const t=i/6,yy=y-1-Math.round(Math.sin(t*Math.PI)*4);px(G,x+i,yy,C.wood[1]);}ol(G);}
/* a ladder leaning on a tree */
function ladder(G,x0,y0,x1,y1){ob(G);for(const o of[0,3])rope(G,[[x0+o,y0,.5],[x1+o,y1,.5]],[C.wood[1],C.wood[2],C.wood[3]]);const n=Math.floor((y0-y1)/2.5);for(let k=1;k<n;k++){const t=k/n,y=Math.round(y0+(y1-y0)*t),x=Math.round(x0+(x1-x0)*t);for(let i=1;i<3;i++)px(G,x+i,y,C.wood[0]);}ol(G);}
/* a bramble cane draped over a wall: it climbs from the terrace lip, arches over the capping stones and hangs down the face; one cell thick with a dark underside, thorns on its back, leaves, a dark cherry at its tip */
function cane(G,a,b,c,s=1){const P=qd(a,b,c,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])*2.2)+8),seen=new Set();ob(G);
 for(const[x,y]of P){const X=Math.round(x),Y=Math.round(y);seen.add(X+','+Y);}
 for(const k of seen){const[X,Y]=k.split(',').map(Number);px(G,X,Y,seen.has(X+','+(Y-1))?C.vine[2]:C.vine[1]);if(!seen.has(X+','+(Y+1)))px(G,X,Y+1,C.vine[4]);}
 const pts=[...seen].map(k=>k.split(',').map(Number));
 pts.forEach(([X,Y],i)=>{if(i%6===3&&i<pts.length-3)px(G,X,Y-1,C.vine[4]);/* thorn */
  if(i%11===6&&i<pts.length-2){const d=(i/9)%2?1:-1;px(G,X+d,Y-1,C.vine[1]);px(G,X+2*d,Y-1,C.vine[2]);px(G,X+2*d,Y-2,C.vine[1]);px(G,X+2*d,Y,C.vine[3]);}});/* leaf */
 const[ex,ey]=pts[pts.length-1];return[ex,ey];}
function bramble(G,x,e,w,n=3,dir=1){/* x the root, e the wall top it drapes over, w how far it reaches */const tips=[];
 for(let k=0;k<n;k++){const r=x+(k-(n-1)/2)*3,top=e-1-hs(x,k)*2,far=r+dir*w*(.55+.45*hs(k,x)),drop=e+3+Math.round(hs(k,x+1)*3);tips.push(cane(G,[r,e-1],[r+dir*w*.35,top-2],[far,drop],dir));}
 /* dark cherries at the tips, juice running down the stones */
 for(const[tx,ty]of tips){ob(G);px(G,tx,ty+1,C.vine[3]);ball(G,tx+.5,ty+3,1.4,1.3,C.dch);ol(G);const dl=1+Math.floor(hs(tx,ty)*2);for(let j=0;j<dl;j++)px(G,tx,ty+5+j,j<dl-1?C.cher[3]:C.cher[4]);}}
/* clumps of turf at a wall's foot and round props, never in the open */
function tufts(G,x,y,S,n=3){for(let k=0;k<n;k++){const X=Math.round(x+(k-(n-1)/2)*2.5+hs(x,k)),Y=y;if(mpd(X,Y)<3.2||gt(G,X,Y)==null)continue;px(G,X,Y,S[1]);px(G,X-1,Y,S[2]);px(G,X+1,Y,S[2]);px(G,X,Y-1,S[0]);if(hs(k,x)>.5){px(G,X+1,Y-1,S[1]);px(G,X+1,Y-2,S[0]);}}}

/* the old mother tree on the middle terrace: a split, knotted trunk, roots running down the wall toward the pit, a wide crown */
function motherTrunk(G){const B=C.bark;ob(G);
 rope(G,[[84,104,4.2],[83,96,3.6],[81,88,3.2],[79,80,2.8],[78,74,2.4]],B,{f:(i,j,c)=>((i*3+j)%7===0&&c!==B[0])?B[3]:null});
 rope(G,[[80,82,2],[72,74,1.6],[66,70,1.1],[62,68,.7]],B);rope(G,[[79,77,1.8],[86,70,1.3],[92,66,.9]],B);rope(G,[[78,75,1.6],[76,66,1.1],[73,62,.7]],B);
 /* the knot: a hollow eye in the bark */
 for(const[i,j,c]of[[80,90,B[4]],[81,90,B[4]],[80,91,B[4]],[81,91,B[3]],[79,90,B[3]],[82,91,B[2]],[80,89,B[3]]])px(G,i,j,c);
 rope(G,[[86,102,1.6],[90,105,1.2],[93,110,.9],[94,116,.6]],B);rope(G,[[82,103,1.5],[79,107,1.1],[78,112,.7]],B);rope(G,[[87,104,1.2],[88,110,.9],[87,115,.6]],B);ol(G);}
function motherCrown(G){const L=C.dleaf,ids=[];for(const[x,y,r]of[[66,67,4],[72,61,5],[80,58,5.5],[88,61,5],[93,67,4],[75,67,4.2],[85,67,4.5],[61,70,2.6],[78,64,4]]){ob(G);ball(G,x,y,r+1,r,L);ids.push(G.n);}for(const id of ids)ol(G,id,K);
 /* blossom sprays catching the moonlight, and cherries */
 for(let k=0;k<22;k++){const x=Math.round(60+hs(k,1)*36),y=Math.round(54+hs(k,2)*15);if(G.o[y*W+x]<0)continue;if(k%3){px(G,x,y,C.blos[2]);px(G,x+1,y,C.blos[1]);if(k%2)px(G,x,y-1,C.blos[0]);}else{px(G,x,y,C.cher[2]);px(G,x+1,y,C.cher[3]);px(G,x,y-1,C.cher[1]);}}}

/* the pit the Twins rise from: a ragged earth hole ringed with roots, red and darker deep down; their claws hook over its front lip */
const PX=65,PY=121,PR=31,PRY=8;
function pitBack(G){ob(G);for(let y=PY-PRY-1;y<=PY+PRY;y++)for(let x=PX-PR-1;x<=PX+PR+1;x++){const u=(x+.5-PX)/PR,v=(y+.5-PY)/PRY,d=u*u+v*v+(hs(x,3)-.5)*.08;if(d>1)continue;const q=Math.sqrt(Math.max(0,d));px(G,x,y,q>.9&&v<0?C.bark[2]:q>.9?C.bark[3]:C.pit[Math.min(3,Math.max(0,Math.floor((1-q)*3.4+(by(x,y)-.5)*.7)))]);}ol(G);
}
function pitFront(G){const B=C.bark;ob(G);for(let x=PX-PR-2;x<=PX+PR+2;x++){const u=(x+.5-PX)/(PR+1.5);if(Math.abs(u)>1)continue;const y0=Math.round(PY+PRY*Math.sqrt(1-u*u)),th=3+(hs(x,5)>.6?1:0);for(let j=0;j<th;j++)px(G,x,y0-1+j,j===0?C.path[2]:j===1?C.path[3]:j===th-1?C.path[4]:C.path[3]);if(hs(x,7)>.8)px(G,x,y0-2,C.path[3]);}
 for(const[x,s]of[[37,1],[48,-1],[86,-1],[93,-1]]){const u=(x+.5-PX)/(PR+1.5),y=Math.round(PY+PRY*Math.sqrt(1-u*u));rope(G,[[x,y-2,.9],[x+s*2,y,1],[x+s*3,y+3,.7],[x+s*2,y+5,.5]],B);}ol(G);
 for(const x of[42,58,72,82]){const u=(x+.5-PX)/(PR+1.5),y=Math.round(PY+PRY*Math.sqrt(1-u*u));px(G,x,y,C.cher[3]);px(G,x,y+1,C.cher[4]);}}

/* ---- the still world (behind every sprite) ---- */
function world(){const G=cg();sky(G);terraces(G);lane(G);
 /* top terrace: an orchard row, a ladder, crates and a basket */
 tree(G,71,51,6.5,{n:3});tree(G,88,48,5.5,{n:2});tree(G,8,53,6.5,{n:3});ladder(G,12,52,16,40);crate(G,60,52);
 tufts(G,30,58,C.g1,3);tufts(G,82,58,C.g1,2);
 /* brambles over the top wall, and over the middle wall left of the steps */
 bramble(G,6,mEA(6),10,3,1);bramble(G,44,mEA(44),9,3,-1);bramble(G,10,mEB(10),9,3,1);bramble(G,47,mEB(47),7,2,-1);
 /* middle terrace: a basket and a crate by the steps, tufts in the wall's shadow */
 crate(G,42,97);tufts(G,20,72,C.g2,3);tufts(G,44,73,C.g2,2);tufts(G,6,101,C.g2,2);
 tree(G,9,99,5.5,{n:2});
 motherTrunk(G);
 /* the floor: stones and tufts, the pit */
 for(const[x,y,rx,ry]of[[7,146,4,2.4],[89,153,3.6,2.2],[15,154,2,1.4]]){ob(G);ball(G,x,y,rx,ry,C.st2);const id=G.n;for(let i=-2;i<=2;i++)if(own(G,Math.round(x+i),Math.round(y-ry+.5),id)&&hs(i,x)>.3)px(G,x+i,y-ry+.5,C.vine[3]);ol(G,id);}tufts(G,14,118,C.g3,3);tufts(G,40,152,C.g3,2);tufts(G,76,154,C.g3,3);
 pitBack(G);pitFront(G);return cv(G);}
function fore(){const G=cg();motherCrown(G);return cv(G);}

/* ---- the stop signs: the same sizes and anchors as the game's (16x18 a jar, 18x25 a mini boss), so taps land where they did ---- */
function sign(k){const[ty,id,dn]=k.split(':'),B=C.bark,Wd=C.wood;let w=16,h=18;const G=cg(w,h);
 if(ty==='j'){/* an orchard signboard: two nailed planks on a post, a sprig of cherries over its corner */
  ob(G);for(let y=9;y<17;y++){px(G,7,y,B[1]);px(G,8,y,B[2]);}px(G,7,12,B[3]);ol(G);
  ob(G);for(let y=2;y<9;y++)for(let x=2;x<14;x++)px(G,x,y,y===2||y===6?Wd[0]:y===5||y===8?Wd[3]:x===13?Wd[2]:Wd[1]);for(const[x,y]of[[3,3],[12,3],[3,7],[12,7]])px(G,x,y,Wd[4]);ol(G);
  ob(G);px(G,1,0,C.vine[2]);px(G,2,0,C.vine[1]);px(G,3,1,C.vine[3]);ball(G,1.4,2.2,1.2,1.1,C.cher);ol(G);}
 else{w=18;h=25;/* a mini boss: a cloth banner hung from a crossbar on a post, folds shaded, hem notched */
  const G2=cg(w,h);ob(G2);for(let y=2;y<24;y++){px(G2,2,y,B[1]);px(G2,3,y,B[2]);}for(let x=1;x<17;x++)px(G2,x,2,x===1?B[1]:B[2]);px(G2,16,1,B[2]);ol(G2);
  const S=dn?['#a6dc6a','#7bc950','#38862a','#1e4a16']:C.cloth;ob(G2);for(let y=3;y<20;y++)for(let x=3;x<17;x++){const nt=y>=17&&Math.abs(x-9.5)<(y-16)*1.5;if(nt)continue;const f=(x-3)%5;px(G2,x,y,y===3?S[3]:f===0?S[2]:f===1?S[0]:f===4?S[2]:S[1]);}ol(G2);
  ob(G2);px(G2,16,4,K);ball(G2,16,6,1.2,1.2,C.cher);ol(G2);
  const c=cv(G2),I=dn?{g:MDG.ck,L:{a:['h','c','s']},x:7,y:8,ol:1}:mIcon(id,4,4);if(I)c.getContext('2d').drawImage(pkRen([I],w,h),0,0);return{cv:c,w,h};}
 const c=cv(G),I=dn?{g:MDG.ck,L:{a:['l','g','G']},x:5,y:3,ol:1}:{g:MDG[id],L:{a:'c'},x:6,y:3,no:1};if(I&&I.g)c.getContext('2d').drawImage(pkRen([I],w,h),0,0);return{cv:c,w,h};}

/* ---- moving sprites: each pose drawn once into a small canvas and cached ---- */
const SC={};const spr=(k,w,h,fn)=>SC[k]||(SC[k]=(()=>{const G=cg(w,h);fn(G);return cv(G);})());
const CLD=[[0,2],[1,9],[2,14]];
function evil(G,x,y,f,kind){ball(G,x+3,y+3,3.2,3,C.cher.slice(1).concat(C.cher[4]),{lx:-.5,ly:-.6});
 if(kind===1&&f<6){for(const ex of[x+1,x+4])px(G,ex,y+3,K);}else{const eyc=kind===2?'#ffd43b':'#ff3a4a';px(G,x+1,y+2,eyc);px(G,x+4,y+2,eyc);px(G,x+1,y+1,K);px(G,x+4,y+1,K);if(kind===0)for(let i=1;i<5;i++)px(G,x+i,y+4,i%2?K:'#fff2d8');}}
const pose=(t,f)=>Math.floor(t*f);
const CROW=[['..k....k..','.kkk..kkk.','kk.kkkk.kk','....kk....'],['..........','....kk....','.kkkkkkkk.','kk..kk..kk']];

/* the Twins: their own jar scene drawn at one cell a pixel. It finds its centre with FXS.B_twins.x(g), so that is swapped for the map's spot while it draws.
 On the map they run a 10 s loop at 6 fps (breathing, a snarl, each chews once), every frame drawn once and cached by frame and by where the player is across the map (their eyes follow it) */
const TWW=64,TWH=42,TX=32,TRIM=38,TRY=PY+PRY-1,TL=60,TC={};
function twins(fi,lp){const k=fi+'|'+lp;if(TC[k])return TC[k];const u=fi/6,c=document.createElement('canvas');c.width=TWW;c.height=TWH;const x=c.getContext('2d'),B=FXS.B_twins,ox=B.x;
 const ch=u>=2&&u<2.75?0:u>=7.5&&u<8.25?1:-1,sn=u>=4.3&&u<5.25;
 const s={h:[{st:ch===0?'chew':'idle',tm:0},{st:ch===1?'chew':'idle',tm:0}],l:{p:1,hx:lp},p:1,age:9,snt:sn?u-4.3:null},g={_bp:1,P:1,top:TRIM+10,K:.3,W:TWW,bot:TWH};
 B.x=()=>TX;try{B.front(x,g,s,u);}catch(e){console.error(e);}finally{B.x=ox;}return TC[k]=c;}

MAPS.twins={
 world,fore,sign,
 /* the moving parts; st is the map's state (st.idx the player's spot on the path) */
 fx(b,t,P,st){const q=Math.floor(t*6)/6;
  CLD.forEach(([v,y],i)=>{const w=CLG[v][0].length,h=CLG[v].length,sp=.6+i*.35,x=Math.round(((q*sp+i*41)%(W+w+12))-w-6);b.push({k:'cl'+i,x,y,w,h,cv:spr('cl'+i,w,h,G=>cloud(G,v))});});
  /* two stars twinkle */
  for(let i=0;i<2;i++){const on=pose(t+i*1.7,3)%9===0;if(on){const x=[14,47][i],y=[6,3][i];b.push({k:'tw'+i,x:x-1,y:y-1,w:3,h:3,cv:spr('twk',3,3,G=>grid(['.a.','aba','.a.'],{a:'#a8607e',b:'#ffe6ee'},G,0,0))});}}
  /* a crow every 9 s */
  {const u=(t%9)/9;if(u<.55){const x=Math.round(100-u/.55*120),y=Math.round(19+Math.sin(u*9)*2),fr=pose(t,6)%2;b.push({k:'crow'+fr,x,y,w:10,h:4,cv:spr('crow'+fr,10,4,G=>grid(CROW[fr],{k:'#1a0612'},G,0,0))});}}
  /* petals: three tumbling down from the trees, each on its own whole-second cycle */
  for(let i=0;i<3;i++){const T=[6,7.5,10][i],u=((t+i*2.1)%T)/T;if(u>.9)continue;const f=Math.min(1,u/.6),x0=[68,86,6][i],gy=[53,50,55][i],x=Math.round(x0+f*6+Math.sin(f*9+i)*2),y=Math.round([44,42,46][i]+f*(gy-[44,42,46][i])),fr=f<1?pose(t+i,4)%3:1;b.push({k:'pt'+fr,x,y,w:3,h:3,cv:spr('pt'+fr,3,3,G=>grid([['.a.','ab.','...'],['aa.','.b.','...'],['a..','ba.','...']][fr],{a:C.blos[1],b:C.blos[3]},G,0,0))});}
  /* (a petal falls from a crown, lies on the turf a moment and is gone: it never jumps back up in sight) */
  /* the Evil Cherries hanging from the mother tree: each sways on its stalk; the sleeper opens its eyes now and then, the others blink */
  [[67,72,0,0],[74,73,1,1.7],[91,72,2,3.1]].forEach(([x,y,kind,ph])=>{const sw=Math.round(Math.sin((t+ph)*1.6)),fb=kind===1?pose(t+ph,4)%24:9,blk=kind!==1&&pose(t+ph,12)%40>37,kk='ec'+kind+sw+(fb<6?0:1)+blk;
   b.push({k:kk,x:x-4,y:y-6,w:9,h:14,cv:spr(kk,9,14,G=>{ob(G);rope(G,[[4,0,.5],[4+sw*.5,4,.5],[4+sw,6,.5]],[C.vine[1],C.vine[2],C.vine[3]]);ol(G);ob(G);evil(G,1+sw,6,blk?0:fb,blk?1:kind);ol(G);})});});
  /* one more peeks from behind the crate on the top terrace and ducks */
  {const u=(t%7)/7,up=u<.1?u/.1:u<.45?1:u<.55?(.55-u)/.1:0,h=Math.round(up*4);if(h>0){const look=u>.25&&u<.4?1:0,kk='pk'+h+look;b.push({k:kk,x:58,y:47-h,w:9,h:h+1,cv:spr(kk,9,h+1,G=>{ob(G);ball(G,4,3,3.2,3,C.cher.slice(1).concat(C.cher[4]));if(h>=3){px(G,2+look,2,'#ff3a4a');px(G,5+look,2,'#ff3a4a');}ol(G);})});}}
  /* a drip of juice runs off a bramble cherry on the top wall now and then */
  {const u=(t%5)/5;if(u<.4){const y=Math.round(mEA(44)+6+u*10);b.push({k:'dr',x:41,y,w:1,h:2,cv:spr('dr',1,2,G=>{px(G,0,0,C.cher[2]);px(G,0,1,C.cher[3]);})});}}
  /* red motes rising out of the pit */
  for(let i=0;i<4;i++){const T=2.6+i*.5,u=((t+i*.9)%T)/T,x=Math.round(40+hs(i,4)*48),y=Math.round(PY+2-u*18);if(u<.8){const m=u<.5?0:1;b.push({k:'mt'+m,x,y,w:1,h:1,cv:spr('mt'+m,1,1,G=>px(G,0,0,m?'#a3202c':'#ff6b6b'))});}}
  /* the Twins, eyes on the player */
  const pp=st&&typeof MPP!=='undefined'&&MPP[st.idx]?MPP[st.idx]:[48,147],lp=Math.round((pp[0]-(PX-TX))/4.5)*4.5,fi=Math.floor(t*6)%TL;
  b.push({k:'tws',x:PX-TX,y:TRY-TRIM,w:TWW,h:TWH,cv:twins(fi,lp)});}};
})();
