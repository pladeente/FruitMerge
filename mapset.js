/* The hand-drawn boss maps (v1.188), one MPF.<id> each, run by mpM(id) (maps.js) the first time that boss's map opens. From art/maps/<id>-map.js; the tools they draw with are in mapkit.js */
/* ---------- The Twins' depth map (art/maps/twins-map.js, 18 Dec 2026, the user: the map looked cheap next to the jar). Load after maps.js and map-hooks.js.
 The Blood Orchard: a terraced cherry orchard at night under the Twins' crescent moon. Dry-stone terrace walls with green brambles draped over them (the vines from the Twins' jar glass),
 dark orchard trees heavy with cherries, a flagstone lane with stone steps, the old mother tree on the middle terrace with Evil Cherries hanging from it, and at the bottom the Twins themselves,
 drawn by their own jar scene (FXS.B_twins.front) at the map's cell scale, rising out of a root pit and gripping its lip, eyes on the player.
 Everything is drawn cell by cell on the map's 96x160 grid (one cell = one map pixel), three to five shades a material lit from the upper left, dark outlines, ordered dither only for gradients.
 Still art is built once (world, fore, signs); every moving sprite is cached per pose, the Twins per frame of a 10 s loop at 6 fps. ---------- */
MPF.twins=()=>{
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
};

/* ---------- The Fog's map (art/maps/fog-map.js, 18 Dec 2026): a drowned moor graveyard at dusk, grey-blue under a pale moon.
 The Fog's wraith rises out of a fog pool at the boss stop, lantern in hand, drawn by its own jar scene (FXS.B_fog) at its true size.
 Mist banks drift across the terraces and wrap only while off the map; will-o'-wisps bob on whole sine cycles, so nothing ever visibly restarts. ---------- */
MPF.fog=()=>{const{W,H,K,hs,by,vn,cg,px,gt,ob,ol,ball,rope,rect,grid,zz,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,deadTree,grave,fence,lamp,bush,mist,drift}=MK;
const C={sky:['#262c33','#2e353d','#383f48','#434b54','#4f5860','#5f6b73','#727e85','#87939a','#a7b2b6'],
 moon:['#f4f8f6','#dbe3e2','#b8c3c4','#93a0a4'],cloud:['#8a959b','#717c83','#5d676e','#4b545b'],
 far:['#7c878d','#6f7a80','#636d73'],near:['#58626a','#4c555b','#40484e'],
 g1:['#7f8c89','#6e7b79','#5e6a69','#4f5a5a','#404a4b'],g2:['#6f7b7a','#5f6b6b','#515c5d','#444e50','#373f42'],g3:['#5c6768','#4e595b','#424c4f','#373f43','#2b3236'],
 tuft:['#93a08f','#788574','#5d685c'],st:['#c4c9c4','#a1a8a5','#7f8786','#5f6767','#3f4647'],lich:['#9fb38a','#748a63'],
 path:['#8b8273','#756c5f','#5f574c','#4a443b','#36312b'],flag:['#adaea6','#90928b','#75786f','#5a5d58','#3e413e'],
 bark:['#8f8b81','#6e6b63','#504e49','#353430'],wood:['#a59a86','#857a68','#685f51','#4c453b','#332e28'],
 iron:['#7d8790','#59626b','#3c434b'],glow:['#e8ffff','#7ff0ff','#3fc6d8','#227f99'],mist:['#c8d1d3','#aab5b8','#8f9a9e'],
 cloth:['#b9c3c6','#8f9a9e','#6a7478','#474f53'],pool:['#9fb1b6','#7f9298','#617479','#47585d']};
const sp=sprs(),MI={},FX=68,FY=139; /* the fog pool the wraith stands in */

function world(){const G=cg();sky(G,C.sky,{lx:80,ly:9,lr:26,la:3.2});stars(G,10,['#c9d2d6','#eef3f2'],16,[80,9,9]);
 moon(G,80,9,6,C.moon,{full:1,cr:[[-2,-1],[1,2],[2,-2]]});
 /* the far moor: a ragged line of dead trees along the horizon, the near rise darker */
 ridge(G,x=>2+vn(x/9,1)*3,C.far,{lit:1});for(let x=3;x<W;x+=7+Math.floor(hs(x,2)*5)){const h=4+Math.floor(hs(x,3)*5),b=MK.zt(1,x)-1;for(let j=0;j<h;j++)px(G,x,b-j,C.far[2]);px(G,x-1,b-h+2,C.far[2]);px(G,x+1,b-h+1,C.far[2]);if(h>6){px(G,x+2,b-h,C.far[2]);px(G,x-2,b-h+1,C.far[2]);}}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:11,ny:7,tint:(x,y,z,col,v,d)=>z===5&&Math.hypot((x-FX)/26,(y-FY)/7)<1?(Math.hypot((x-FX)/26,(y-FY)/7)>.86?C.pool[3]:C.pool[(x+y)%5===0?1:2]):null});
 wall(G,2,C.st,{st:'stone',moss:C.lich});wall(G,4,C.st,{st:'stone',moss:C.lich});
 lane(G,{p:C.path,f:C.flag,st:'flag'});
 /* the top terrace: the old churchyard, headstones leaning in rows, a broken iron fence, a dead tree with a crow's perch */
 deadTree(G,90,55,26,C.bark,{lean:-.15,hollow:1});
 for(const[x,y,k]of[[62,49,0],[69,51,1],[76,48,2],[83,52,0],[41,45,2],[13,40,0],[5,44,1]])grave(G,x,y,C.st,k,C.lich[1]);
 fence(G,58,84,57,C.iron,{broken:1,skip:x=>x>71&&x<75});
 tufts(G,32,52,C.tuft,3);tufts(G,50,44,C.tuft,2);
 /* the middle terrace: a lamp post by the stop, a dead tree, an open grave and its spoil */
 lamp(G,6,95,C.iron,[C.glow[0],C.glow[2]]);deadTree(G,84,96,24,C.bark,{lean:-.2});
 MK.hollow(G,14,79,5,2,['#2b3236','#22282c','#1a1f22','#121518'],[C.path[2],C.path[3]]);for(let i=0;i<6;i++)px(G,20+i,78-(i<3?i>>1:(5-i)>>1),C.path[2-(i%2)]);grave(G,9,76,C.st,2,C.lich[1]);
 grave(G,70,72,C.st,0,C.lich[1]);grave(G,78,74,C.st,1);tufts(G,44,99,C.tuft,3);tufts(G,14,97,C.tuft,2);
 /* the floor: more stones and the fog pool, a broken gate post and a sunk headstone */
 for(const[x,y,k]of[[10,121,0],[6,138,1],[16,152,2],[38,128,0],[88,150,1]])grave(G,x,y,C.st,k,C.lich[1]);
 rock(G,72,152,3.5,2.2,C.st,C.lich[1]);rock(G,40,113,2.4,1.6,C.st);tufts(G,14,132,C.tuft,3);tufts(G,62,156,C.tuft,3);
 return MK.cv(G);}
/* in front of everything: a low bank of fog hugging the pool, so the wraith rises out of it */
function fore(){const G=cg();for(let y=FY-6;y<H;y++)for(let x=46;x<W;x++){const e=Math.hypot((x-FX)/30,(y-FY-3)/7),top=FY-3-Math.sin((x-46)*.31)*1.5-Math.sin(x*.12)*2;if(y<top||e>1.15)continue;const a=1.15-e;if(a<by(x,y)*.6)continue;px(G,x,y,y-top<1.2?C.mist[0]:a>.55?C.mist[1]:C.mist[2]);}return MK.cv(G);}
const sign=signs({post:C.bark,board:C.wood,cloth:C.cloth,
 orn:G=>{rect(G,13,0,1,2,C.iron[1]);rect(G,12,2,3,3,(i,j)=>i===1&&j===1?C.glow[1]:C.iron[1]);},
 born:G=>{px(G,16,3,C.iron[2]);rect(G,15,4,3,3,(i,j)=>i===1&&j===1?C.glow[0]:C.iron[1]);}});
/* the Wraith stands in its own fog (18 Dec): the jar stops its robe on the jar's floor, and a bank of fog rolls in front of that line */
const FB=MK.bank(50,11,C.mist,3),wraith=boss({id:'B_fog',box:[42,38,48,46],at:[44,FY-41],z:139,keep:[[50,45,85,82]],enc:{k:'fade',dur:1.8},lay:['bg','front'],n:71,hx:48,bk:1});
const CROW=[['.kk..','kkkk.','.kkkk','..kk.','..k.k'],['.kk..','kkkk.','.kkkk','..kk.','.k.k.'],['kk...','.kkk.','.kkkk','..kk.','..k.k']];
const WISP=[['..a..','.aba.','.bcb.','.bcb.','..b..'],['.a...','.aba.','.bcb.','.bcb.','..b..'],['...a.','.aba.','.bcb.','.bcb.','..b..']];

MAPS.fog={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.5,0],[2,14,-.35,60],[1,21,.7,30]],C.cloud,sp,'fcl');
  /* the moon's two stars twinkle on whole cycles */
  for(let i=0;i<2;i++)if(Math.floor(t*3+i*5)%11===0){const x=[23,58][i],y=[5,11][i];b.push({k:'tw',x:x-1,y:y-1,w:3,h:3,cv:sp('tw',3,3,G=>grid(['.a.','aba','.a.'],{a:'#8d9aa0',b:'#f4f8f6'},G,0,0))});}
  /* mist banks drift along each terrace behind the signs */
  [[54,40,8,.9,0],[48,96,7,-.7,50],[60,148,9,.5,20],[44,62,6,-.45,80]].forEach(([w,y,h,v,ph],i)=>b.push({k:'mi'+i,x:drift(t,v,w,ph),y,w,h,bk:1,cv:MI[i]||(MI[i]=mist(w,h,C.mist,i+1))}));
  /* the crow on the dead tree: preens, and caws now and then */
  {const f=Math.floor(t*2)%14,fr=f===5||f===6?2:f===11?1:0;b.push({k:'cr'+fr,x:81,y:29,w:5,h:5,cv:sp('cr'+fr,5,5,G=>grid(CROW[fr],{k:'#15191d'},G,0,0))});}
  /* the lamp's lantern flickers */
  {const f=(Math.floor(t*8)*7)%5;if(f<2)b.push({k:'lg'+f,x:6,y:82,w:5,h:6,cv:sp('lg'+f,5,6,G=>{px(G,2,2,C.glow[0]);px(G,2,3,C.glow[f?1:0]);px(G,1,3,C.glow[2]);px(G,3,3,C.glow[2]);})});}
  /* will-o'-wisps bobbing over the graves and the open grave */
  [[24,36,0],[90,62,1.3],[22,72,2.6],[6,112,3.9],[30,138,5.2]].forEach(([x,y,ph],i)=>{const X=Math.round(x+Math.sin(t*.7+ph)*3),Y=Math.round(y+Math.sin(t*1.3+ph*2)*2),fr=Math.floor(t*5+i)%3;b.push({k:'ws'+fr,x:X,y:Y,w:5,h:5,cv:sp('ws'+fr,5,5,G=>grid(WISP[fr],{a:C.glow[3],b:C.glow[1],c:C.glow[0]},G,0,0))});});
  /* the wraith, eyes on the boss stop */
  {const f=wraith.frame(t);if(f){b.push(f);b.push({k:'fbk',x:43,y:FY-6,w:50,h:11,cv:FB,z:141.5,bk:1});}}}};
};

/* ---------- The Glutton's map (art/maps/glut-map.js, 18 Dec 2026): a forest floor at sunset seen at bug size, giant leaves gnawed to lace, half-eaten fruit and burrow holes.
 The Glutton arches over the last stop, both ends dug into the soil, drawn by its own jar scene (FXS.B_glut) at its true size: it spans the jar, so it spans the map.
 Leaves blow across and wrap only while off the map, fireflies pulse on whole cycles, so nothing visibly restarts. ---------- */
MPF.glut=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,bush,drift}=MK;
const C={sky:['#1e1028','#2a1636','#3d1c40','#552446','#712e48','#8e3c44','#a84e3e','#c0623c','#d8803e'],sun:['#ffe0a0','#ffb860','#ff8a3c','#e0602e'],
 cloud:['#a04a52','#7a3a4a','#5a2a3e','#40203a'],far:['#3a5a2a','#2e4a22','#243c1c'],
 g1:['#4f6a2e','#425a26','#364c20','#2b3e1a','#203014'],g2:['#3f5426','#344620','#2a3a1a','#213016','#182410'],g3:['#33421e','#2a3818','#222e14','#1a2410','#12190a'],
 tuft:['#8cbf4a','#62952e','#41701f'],leaf:['#a6d65a','#7bb83e','#55922a','#3a6a1e','#25481a'],dleaf:['#d0a040','#b07a2a','#8a5a1e','#603c16','#40260e'],
 soil:['#8a5a36','#6e4428','#54321e','#3c2216','#28160e'],root:['#a27850','#7c5634','#5a3c22','#3a2614'],
 path:['#9a7a4e','#7e623c','#644c2e','#4c3a24','#36281a'],peb:['#c2ac86','#a08a66','#7e6a4c','#5c4c36','#3e3224'],
 apple:['#ffb0a0','#f06050','#c03a30','#8a2420','#5a1414'],core:['#fff0c8','#f0d898','#d0b070'],
 wood:['#c4945a','#a0743e','#7c5630','#5a3e22','#3c2816'],cloth:['#b6e36a','#7bc950','#4e9a36','#2c6424'],fly:['#fff8b0','#ffe066','#b0a040']};
const sp=sprs();
/* a giant leaf lying at angle a: shaded blade, midrib and veins, bites taken out of its edge (bt: [[along 0..1, side ±1, radius]]) */
function leaf(G,cx,cy,len,wd,a,L,bt=[],holes=[]){ob(G);const id=G.n,ca=Math.cos(a),sa=Math.sin(a);
 for(let y=Math.floor(cy-len-wd);y<=cy+len+wd;y++)for(let x=Math.floor(cx-len-wd);x<=cx+len+wd;x++){const dx=x+.5-cx,dy=y+.5-cy,u=(dx*ca+dy*sa)/len,v=(-dx*sa+dy*ca)/wd;if(Math.abs(u)>1)continue;const half=Math.sqrt(1-u*u)*(1-u*.25)*(u<-.85?(1+u)/.15:1);if(Math.abs(v)>half)continue;
  let cut=false;for(const[p,s,r]of bt){const bx=(p*2-1)*len,by_=s*half*wd;if(Math.hypot(dx*ca+dy*sa-bx,(-dx*sa+dy*ca)-by_)<r)cut=true;}for(const[p,q,r]of holes)if(Math.hypot(dx*ca+dy*sa-(p*2-1)*len,(-dx*sa+dy*ca)-q*wd)<r)cut=true;if(cut)continue;
  const rib=Math.abs(v)<.12,vein=Math.abs(((u*len)-Math.abs(v)*wd*.9)%5)<.45&&Math.abs(v)>.2&&Math.abs(v)<.8,lit=v<0;px(G,x,y,rib?L[0]:vein?(lit?L[1]:L[3]):Math.abs(v)>.8?(lit?L[1]:L[4]):lit?(by(x,y)>.75?L[1]:L[2]):L[3]);}ol(G,id);return id;}
/* an apple gnawed to its core: two red caps, the bitten white middle, a stalk */
function core(G,x,y){ob(G);ball(G,x,y-9,4,2.4,C.apple);ball(G,x,y-1,4,2.4,C.apple);for(let j=-7;j<=-3;j++){const w=Math.round(1.5+Math.abs(j+5)*.6);for(let i=-w;i<=w;i++)px(G,x+i,y+j,i<0?C.core[0]:i>w-2?C.core[2]:C.core[1]);}px(G,x-1,y-5,C.root[3]);px(G,x+1,y-6,C.root[3]);ol(G);ob(G);rope(G,[[x,y-11,.5],[x+1,y-14,.5]],C.root);ol(G);}
/* a burrow: a ring of thrown-up soil round a dark hole */
function burrow(G,x,y,r){MK.hollow(G,x,y,r,r*.45,['#1a0e08','#120a06','#0c0604','#060302'],[C.soil[1],C.soil[2]]);ob(G);for(let i=-r-2;i<=r+2;i++){const h=Math.round((1-Math.abs(i)/(r+2))*2.4+hs(i,x)*.8);for(let j=0;j<h;j++)px(G,x+i,y+r*.45+1-j,j===h-1?C.soil[0]:C.soil[2]);}ol(G);}

function world(){const G=cg();sky(G,C.sky,{lx:18,ly:20,lr:22,la:3.5,pw:1.2});stars(G,8,['#b07a9a','#ffe6ee'],10);
 ob(G);ball(G,18,21,6,6,[C.sun[0],C.sun[1],C.sun[1],C.sun[2],C.sun[3]],{lx:0,ly:0});
 /* the far undergrowth: huge leaf blades standing against the sunset */
 for(const[x,h,a]of[[6,16,-.2],[30,12,.25],[50,18,-.1],[70,14,.3],[90,17,-.25]]){for(let j=0;j<h+6;j++){const H2=h+6,w=Math.round(Math.pow(Math.sin(Math.min(1,j/H2*1.25)*Math.PI*.5+.15),.6)*2.2*(1-j/H2)),cx=x+Math.round(a*j*j/H2);if(w<0)continue;for(let i=-w;i<=w;i++)px(G,cx+i,MK.zt(1,x)-1-j,i===0?C.far[0]:i<0?C.far[1]:C.far[2]);}}
 ridge(G,x=>2+vn(x/7,3)*2,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:6});
 wall(G,2,C.soil,{st:'stone',moss:[C.tuft[1],C.tuft[2]]});wall(G,4,C.soil,{st:'stone',moss:[C.tuft[1],C.tuft[2]]});
 /* roots hanging out of both walls */
 for(const[x,z]of[[12,2],[40,2],[80,2],[8,4],[46,4],[66,4]]){const e=z===2?mEA(x):mEB(x);rope(G,[[x,e+2,1],[x+1,e+5,.8],[x,e+9,.5]],C.root);}
 lane(G,{p:C.path,f:C.peb,st:'cobble'});
 /* top terrace: a lace leaf and a dead leaf, a gnawed apple core, an acorn cap */
 leaf(G,72,46,16,6,-.25,C.leaf,[[.3,-1,3],[.6,-1,2.5],[.8,1,3]],[[.45,.2,1.6]]);leaf(G,12,42,11,4,.45,C.dleaf,[[.7,1,2]],[[.4,.1,1]]);core(G,87,57);
 ob(G);ball(G,6,56,3,2,C.root);rect(G,4,53,5,1,C.root[3]);ol(G);
 tufts(G,26,55,C.tuft,3);tufts(G,58,57,C.tuft,2);
 /* middle terrace: a big leaf chewed half away, a burrow, a mushroom ring */
 leaf(G,76,76,18,7,.15,C.leaf,[[.2,1,4],[.45,1,3.5],[.7,-1,3],[.9,1,2.5]],[[.55,-.1,2],[.3,-.3,1.4]]);burrow(G,14,80,4);
 for(const[x,y]of[[50,98],[55,99],[8,96]])MK.shroom(G,x,y,['#e0c090','#b08a5a','#fff2d8'],['#d8c8a8'],3);tufts(G,42,72,C.tuft,3);
 /* the floor: the Glutton's two burrows, a dead leaf, bitten berries */
 burrow(G,9,152,6);burrow(G,86,154,6);leaf(G,64,132,10,4,-.4,C.dleaf,[[.5,-1,2.5]]);
 for(const[x,y]of[[16,128],[40,118]]){ob(G);ball(G,x,y,2.4,2.2,['#c0a0ff','#8a6ad8','#5a40a8','#3a2870','#22184a']);ol(G);px(G,x+1,y-1,C.core[0]);}
 tufts(G,30,156,C.tuft,3);tufts(G,70,152,C.tuft,2);return MK.cv(G);}
/* soil heaped round where the Glutton's ends go into the ground */
function fore(){const G=cg();for(const[x,y,r]of[[10,156,8],[86,157,8]]){ob(G);for(let i=-r;i<=r;i++){const h=Math.round(Math.sqrt(1-(i/r)**2)*5+hs(i,x)*1.2);for(let j=0;j<h;j++)px(G,x+i,y-j,j===h-1?C.soil[0]:j===h-2?C.soil[1]:C.soil[2]);}ol(G);for(let i=-r+2;i<r-1;i+=3)px(G,x+i,y-Math.round(Math.sqrt(1-(i/r)**2)*5)+1,C.peb[1]);}return MK.cv(G);}
const sign=signs({post:C.root,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)px(G,12+i+j,j,j===0?C.leaf[1]:C.leaf[2]);px(G,13,1,C.leaf[0]);},
 born:G=>{ball(G,16,6,1.6,1.4,C.apple);px(G,16,4,C.root[2]);}});
/* the Glutton arches out of the ground (18 Dec): its tail end is whole in the jar, its front end runs into the jar's floor, so on the map that end dives into a heap of earth */
const GH=MK.mound(22,9,[C.soil[0],C.soil[1],C.soil[2],C.soil[3],C.soil[4]],C.peb.slice(1,4),3,{fl:.5}),glut=boss({id:'B_glut',box:[-1,26,99,70],at:[-2,90],z:140,keep:[[10,30,90,70]],mask:(x,y)=>x>=76&&y>137+GH.top[Math.min(21,x-76)],enc:{k:'rise',dur:1.6,clip:x=>x>=76?137+GH.top[Math.min(21,x-76)]:146,shake:1},n:36,hx:48,bk:1});
const LF=[['.aa.','abbc','.bcc','..c.'],['..a.','.abb','abcc','.cc.'],['.a..','abb.','bbcc','.cc.']];

MAPS.glut={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,6,-.6,0],[1,13,-.4,70],[2,3,-.9,40]],C.cloud,sp,'gcl');
  /* leaves blowing across the map, tumbling */
  [[30,-1.2,0,0],[64,-.9,40,1],[110,-1.4,80,2],[140,-1,20,0]].forEach(([y,v,ph,c],i)=>{const x=drift(t,v*6,4,ph),yy=Math.round(y+Math.sin(t*.9+i)*3),fr=Math.floor(t*4+i)%3,L=c===2?C.dleaf:C.leaf;b.push({k:'lf'+c+fr,x,y:yy,w:4,h:4,cv:sp('lf'+c+fr,4,4,G=>grid(LF[fr],{a:L[0],b:L[2],c:L[3]},G,0,0))});});
  /* fireflies pulsing over the burrows and the leaves */
  [[20,70,0],[60,64,1.1],[30,112,2.2],[78,92,3.3],[52,140,4.4],[6,104,5.5]].forEach(([x,y,ph],i)=>{const p=Math.sin(t*2+ph*1.7),X=Math.round(x+Math.sin(t*.5+ph)*4),Y=Math.round(y+Math.cos(t*.7+ph)*2);if(p>-.3){const f=p>.5?0:1;b.push({k:'ff'+f,x:X-1,y:Y-1,w:3,h:3,cv:sp('ff'+f,3,3,G=>{if(!f){px(G,0,1,C.fly[2]);px(G,2,1,C.fly[2]);px(G,1,0,C.fly[2]);px(G,1,2,C.fly[2]);}px(G,1,1,f?C.fly[1]:C.fly[0]);})});}});
  /* the Glutton */
  {const f=glut.frame(t);if(f){b.push(f);b.push({k:'ghm',x:76,y:137,w:22,h:9,cv:GH,z:146});}}}};
};

/* ---------- The Syrup's map (art/maps/sticky-map.js, 18 Dec 2026): a maple wood in late autumn, the trees tapped with spouts and buckets, a sugar shack steaming, syrup oozing over the walls.
 The Syrup's imp leers out of its bottle on a sawn stump at the boss stop, drawn by its own jar scene (FXS.B_syrup) at its true size.
 Leaves blow across and wrap off the map, drops form, fall and vanish into the buckets, steam puffs fade as they rise: every cycle ends out of sight. ---------- */
MPF.sticky=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,drift,leafTree,crate,bush}=MK;
const C={sky:['#4a1e08','#5c2a0c','#6e3410','#84400f','#9a4e14','#b2611e','#c6732a','#d98538','#e89a4c'],
 cloud:['#f0b070','#e8a060','#c07838','#9a5a28'],far:['#a85a26','#8a4618','#6a3010'],
 g1:['#8a5a24','#76491c','#623a16','#4e2e12','#3c220c'],g2:['#74461a','#623a16','#523012','#42260e','#321c0a'],g3:['#5e3814','#4e2e10','#40240c','#331c0a','#261406'],
 tuft:['#d89a3c','#b0782a','#8a5a1e'],maple:['#ffb060','#f07a2a','#d0521c','#a03414','#6e200c'],maple2:['#ffd070','#f0a030','#c87818','#94520e','#643408'],
 bark:['#8a6a52','#6a4e3c','#4c3628','#32221a'],st:['#d6b48a','#b4926a','#92724e','#705438','#4e3826'],
 syr:['#ffd890','#f0a828','#d48410','#a85e08','#744004'],
 path:['#a07042','#865a34','#6c4628','#52341e','#3a2414'],plank:['#e0b47a','#c4955a','#a07444','#7a5430','#54381e'],
 wood:['#d8a868','#b4844c','#8e6234','#6a4624','#462c16'],tin:['#e6ecf0','#b8c2ca','#8a96a2','#5e6a76'],cloth:['#ffc060','#f0a030','#c47818','#8a500c'],
 roof:['#b04a2a','#8a361e','#662414','#44160c']};
const sp=sprs();
/* a sap bucket hung on a trunk with its spout */
function bucket(G,x,y){ob(G);rect(G,x-1,y-2,3,1,C.tin[1]);px(G,x+2,y-2,C.tin[2]);ol(G);ob(G);for(let j=0;j<4;j++)for(let i=0;i<5-(j===3?1:0);i++)px(G,x-2+i+(j===3?.5:0),y+j,j===0?C.tin[0]:i===0?C.tin[1]:i>=3?C.tin[3]:C.tin[2]);px(G,x-1,y,C.syr[1]);px(G,x,y,C.syr[2]);ol(G);}
/* a maple: a stout trunk and a crown of blazing clumps */
function maple(G,x,y,r,L,o={}){leafTree(G,x,y,r,L,C.bark,{n:o.n||6,sd:o.sd||x});if(o.tap)bucket(G,x+2,y-Math.round(r*.55));}
/* the sugar shack: a plank hut, a steep shingle roof, a stone chimney, one lit window */
function shack(G,x,y){ob(G);rect(G,x,y-9,14,10,(i,j)=>i===0?C.plank[1]:i===13?C.plank[4]:j===9?C.plank[4]:i%3===0?C.plank[3]:C.plank[2]);rect(G,x+3,y-6,3,3,(i,j)=>i===1&&j===1?C.syr[0]:C.syr[1]);rect(G,x+8,y-6,3,7,(i,j)=>i===0?C.plank[3]:C.plank[4]);ol(G);
 ob(G);for(let j=0;j<7;j++)for(let i=-j-1;i<15+j-(6-j)*0;i++){const X=x+i,Y=y-16+j;if(i<-j-1||i>14+j)continue;px(G,X,Y,j===0?C.roof[0]:(i+j)%3===0?C.roof[3]:j<3?C.roof[1]:C.roof[2]);}ol(G);
 ob(G);rect(G,x+10,y-20,3,5,(i,j)=>j===0?C.st[0]:i===0?C.st[1]:i===2?C.st[3]:(j%2?C.st[2]:C.st[1]));ol(G);}
/* a flat pool of spilled syrup */
function pool(G,x,y,rx,ry){ob(G);for(let j=Math.floor(-ry);j<=ry;j++)for(let i=Math.floor(-rx);i<=rx;i++){const d=(i/rx)**2+(j/ry)**2+(hs(i,j+x)-.5)*.12;if(d>1)continue;px(G,x+i,y+j,d>.75?C.syr[3]:j<0&&d<.35?C.syr[1]:C.syr[2]);}px(G,x-Math.round(rx*.4),y-1,C.syr[0]);ol(G);}

function world(){const G=cg();sky(G,C.sky,{lx:70,ly:14,lr:30,la:2.5,pw:1.3});
 /* the far wood: a line of maple crowns on the horizon */
 for(let x=-4;x<W+6;x+=7){const r=3+hs(x,1)*2.5,b=MK.zt(1,Math.max(0,Math.min(W-1,x)))-1;for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){if(i*i+j*j*1.3>r*r)continue;px(G,x+i,b-r+j,(i+j<-r*.6)?C.far[0]:j>r*.3?C.far[2]:C.far[1]);}px(G,x,b,C.bark[3]);}
 ridge(G,x=>1+vn(x/8,5)*2,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:7,tint:(x,y,z,col,v,d)=>vn(x/5,y/4)>.7&&d>.6?C.maple[3]:null});
 wall(G,2,C.st,{st:'stone'});wall(G,4,C.st,{st:'stone'});
 /* syrup oozing over the wall lips in long runs */
 for(const[x,z,w]of[[4,2,9],[68,2,12],[86,2,6],[36,4,8],[56,4,11],[14,4,5]]){ob(G);for(let i=0;i<w;i++){const X=x+i,e=z===2?mEA(X):mEB(X),hh=hs(X,z),l=i===0||i===w-1?0:hh>.8?4+Math.floor(hh*5):hh>.45?1+Math.floor(hh*3):1;px(G,X,e,C.syr[1]);for(let j=1;j<=l;j++)px(G,X,e+j,i%3===0?C.syr[1]:C.syr[2]);if(l>3){px(G,X,e+l+1,C.syr[3]);px(G,X,e+l,C.syr[0]);}}ol(G);}
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 /* top terrace: the sugar shack, tapped maples, a woodpile */
 shack(G,64,52);maple(G,52,52,6,C.maple,{tap:1});maple(G,89,55,7,C.maple2,{tap:1});
 for(let k=0;k<3;k++)for(let i=0;i<3-k;i++){ob(G);ball(G,80+i*2.4+k*1.2,56-k*2.2,1.3,1.1,[C.plank[0],C.plank[1],C.plank[2],C.plank[3],C.plank[4]]);ol(G);px(G,80+i*2.4+k*1.2,56-k*2.2,C.plank[3]);}
 tufts(G,28,56,C.tuft,3);
 /* middle terrace: maples with buckets, a barrel, a syrup spill */
 maple(G,88,82,7,C.maple,{tap:1,sd:2});maple(G,8,97,7,C.maple2,{tap:1});crate(G,44,99,C.wood,'b',C.tin[3]);pool(G,20,82,6,3);tufts(G,44,74,C.tuft,3);
 /* the floor: the stump the bottle stands on, a spilled pool round it, a fallen branch */
 pool(G,70,148,17,4);
 ob(G);for(let j=0;j<9;j++){const w=8+(j>6?j-6:0);for(let i=-w;i<=w;i++)px(G,70+i,141+j,j===0?(Math.hypot(i,0)%3<1?C.plank[1]:C.plank[0]):i<-w+2?C.bark[1]:i>w-3?C.bark[3]:C.bark[2]);}for(const s of[-1,1])rope(G,[[70+s*8,148,1.2],[70+s*12,151,.7]],C.bark);ol(G);
 for(let i=-6;i<=6;i+=3)px(G,70+i,142,C.plank[2]);
 rope(G,[[6,124,1],[16,128,.8],[22,127,.5]],C.bark);maple(G,9,152,7,C.maple,{sd:4});tufts(G,40,156,C.tuft,3);tufts(G,92,140,C.tuft,2);
 return MK.cv(G);}
/* nothing stands in front on this map but the stump's rim of syrup, so the bottle sits in it */
function fore(){const G=cg();ob(G);for(let i=-7;i<=7;i++){px(G,70+i,141,C.syr[i%3===0?1:2]);if(Math.abs(i)<6&&hs(i,1)>.6)px(G,70+i,142,C.syr[3]);}ol(G);return MK.cv(G);}
const sign=signs({post:C.bark,board:C.wood,cloth:C.cloth,
 orn:G=>{for(const[i,j]of[[13,0],[12,1],[13,1],[14,1],[11,2],[13,2],[15,2],[13,3]])px(G,i,j,j===1&&i===13?C.maple[1]:C.maple[2]);},
 born:G=>{rect(G,15,4,3,4,(i,j)=>j===0?C.tin[1]:C.syr[i===0?1:2]);}});
const imp=boss({id:'B_sticky',box:[5,24,46,60],keep:[[18,35,40,75]],at:[42,85],lay:['bg','front','top'],n:111,hx:48,bk:1});
const LF=[['a.a.','bab.','.bb.','..c.'],['.a..','abab','.bb.','.c..'],['..a.','.bab','abb.','c...']];

MAPS.sticky={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[1,5,-.5,0],[0,12,-.3,50],[2,19,-.7,90]],C.cloud,sp,'scl');
  /* maple leaves blowing across, tumbling */
  [[26,-1,0,0],[70,-.8,30,1],[112,-1.2,70,0],[138,-.9,10,1],[46,-1.1,55,1]].forEach(([y,v,ph,c],i)=>{const x=drift(t,v*6,4,ph),yy=Math.round(y+Math.sin(t*.8+i*2)*3),fr=Math.floor(t*4+i)%3,L=c?C.maple2:C.maple;b.push({k:'ml'+c+fr,x,y:yy,w:4,h:4,cv:sp('ml'+c+fr,4,4,G=>grid(LF[fr],{a:L[1],b:L[2],c:C.bark[2]},G,0,0))});});
  /* steam from the shack chimney: puffs rise, swell and thin out */
  for(let i=0;i<3;i++){const u=((t/3+i/3)%1),f=Math.min(3,Math.floor(u*4)),x=Math.round(75+u*5+Math.sin(u*6+i)),y=Math.round(31-u*14);b.push({k:'st'+f,x,y,w:5,h:4,cv:sp('st'+f,5,4,G=>grid([['.aa..','abba.','.aa..','....'],['.aaa.','abbba','.aba.','.....'],['.a.a.','a.b.a','.a.a.','.....'],['..a..','a...a','..a..','.....']][f],{a:'#f0d8b8',b:'#fff2e0'},G,0,0))});}
  /* drops falling from each tap into its bucket */
  [[56,47,0],[93,49,.7],[92,76,1.4],[12,91,2.1]].forEach(([x,y,ph])=>{const u=((t+ph*2)%2.8)/2.8;if(u<.5){const s=u<.3?0:1;b.push({k:'dp'+s,x,y:y+(s?1:0),w:1,h:2,cv:sp('dp'+s,1,2,G=>{px(G,0,0,C.syr[1]);if(s)px(G,0,1,C.syr[2]);})});}else if(u<.62){b.push({k:'dp2',x,y:y+Math.round((u-.5)/.12*3)+1,w:1,h:1,cv:sp('dp2',1,1,G=>px(G,0,0,C.syr[1]))});}});
  /* glints moving over the syrup pools */
  [[66,147],[74,149],[22,81]].forEach(([x,y],i)=>{if(Math.floor(t*2+i*3)%7<2)b.push({k:'gl',x,y,w:1,h:1,cv:sp('gl',1,1,G=>px(G,0,0,C.syr[0]))});});
  /* the Syrup */
  b.push(imp.frame(t));}};
};

/* ---------- The Padlock's map (art/maps/lock-map.js, 18 Dec 2026): a prison keep by night, cut-block walls with barred windows, a cage on a gibbet, torches on posts.
 The boss stop is the vault gate: chains crossed over its door in an X, as they cross the tool bar in the jar, and the Padlock itself hanging where they meet, at its jar size (the game's own lock sprite).
 The Padlock's gremlin sits on the arch twirling its brass key, drawn by its own scene (FXS.M_lock) at true size.
 Torches flicker on frame cycles, bats and dust drift across and wrap off the map: nothing visibly restarts. ---------- */
MPF.lock=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,drift,crate}=MK;
const C={sky:['#15161c','#1b1d24','#22242c','#292b35','#31343f','#3a3d49','#444754','#4f525f','#5a5d68'],
 moon:['#e8e6f0','#c9c3d4','#a8a2b8','#8a8499'],cloud:['#6a6d7a','#565966','#454753','#363842'],far:['#2c2e36','#24262d','#1c1e24'],
 g1:['#6a6d78','#5c5f6a','#4f525c','#43464f','#373a42'],g2:['#5c5f6a','#4f525c','#43464f','#383b43','#2d3037'],g3:['#4f525c','#43464f','#383b43','#2e3138','#24262c'],
 blk:['#9a9eaa','#7e828e','#646874','#4c4f5a','#34363f'],iron:['#7a7e8a','#4c4f5a','#2c2e36','#1a1b21'],
 path:['#6e6a64','#5c5852','#4a4742','#3a3834','#2a2826'],cob:['#a8a49c','#8c887f','#706c64','#56534d','#3c3a36'],
 wood:['#8a6440','#6e4e30','#543a24','#3c2818','#28180e'],brass:['#fff2a8','#ffd43b','#e09a20','#a86a10','#6a400a'],
 fire:['#fff6c8','#ffd43b','#ff9a2a','#e0501c'],moss:['#6a7a4a','#4e5c36'],cloth:['#8f8a99','#6e6878','#4e4a58','#34303c']};
const sp=sprs(),AX=73,AB=142,AR=19; /* the vault arch: centre x, base y, half width */
/* a barred window cut into a wall face */
function bars(G,x,y){ob(G);rect(G,x,y,5,4,(i,j)=>i%2===1?C.iron[2]:'#0c0c10');ol(G);for(let i=0;i<5;i+=2)for(let j=0;j<4;j++)px(G,x+i,y+j,j===0?C.iron[0]:C.iron[1]);}
/* a torch on a post: the flame is a sprite */
function torch(G,x,y){ob(G);rect(G,x,y-9,2,10,(i,j)=>i===0?C.wood[1]:C.wood[3]);rect(G,x-1,y-10,4,2,(i,j)=>j===0?C.iron[0]:C.iron[1]);ol(G);}
/* a hanging cage on a gibbet arm */
function gibbet(G,x,y){ob(G);rect(G,x,y-22,2,23,(i,j)=>i===0?C.wood[1]:C.wood[3]);rect(G,x,y-22,12,2,(i,j)=>j===0?C.wood[1]:C.wood[3]);rope(G,[[x+2,y-18,.6],[x+5,y-21,.6]],C.wood);ol(G);
 ob(G);for(let j=0;j<4;j++)px(G,x+10,y-20+j,C.iron[1]);for(let j=0;j<9;j++)for(let i=0;i<7;i++){if(j>0&&j<8&&i>0&&i<6&&i%2)continue;if((j===0||j===8)&&(i===0||i===6))continue;px(G,x+7+i,y-16+j,j===0?C.iron[0]:i===0?C.iron[0]:C.iron[1]);}ol(G);
 ob(G);for(const[i,j]of[[2,4],[3,4],[2,5],[3,6],[4,6],[2,7]])px(G,x+7+i,y-16+j,'#c9c3b4');ol(G);}
/* the vault arch: cut voussoirs round a dark doorway, an iron-banded door, crossed chains, the lock at the crossing */
function vault(G){ob(G);for(let y=AB-34;y<=AB;y++)for(let x=AX-AR-4;x<=AX+AR+4;x++){const dx=x+.5-AX,inner=y>AB-24?Math.abs(dx)<AR-5:Math.hypot(dx,(y-(AB-24))*1.3)<AR-5,outer=y>AB-24?Math.abs(dx)<AR+3:Math.hypot(dx,(y-(AB-24))*1.3)<AR+3;if(!outer||inner)continue;
  const a=Math.atan2(y-(AB-24),dx),k=y>AB-24?Math.floor((AB-y)/4):Math.floor((a+Math.PI)/.28),edge=y>AB-24?(AB-y)%4===0:Math.abs(((a+Math.PI)/.28)%1)<.18,lit=dx<0;px(G,x,y,edge?C.blk[4]:y===AB-24-Math.round(Math.sqrt(Math.max(0,(AR+3)**2-dx*dx))/1.3)?C.blk[0]:lit?C.blk[1]:C.blk[2]);}
 /* keystone */ rect(G,AX-2,AB-42,5,6,(i,j)=>i===0||j===0?C.blk[0]:i===4?C.blk[3]:C.blk[1]);ol(G);
 ob(G);for(let y=AB-40;y<=AB;y++)for(let x=AX-AR+5;x<AX+AR-4;x++){const dx=x+.5-AX,inner=y>AB-24?true:Math.hypot(dx,(y-(AB-24))*1.3)<AR-5;if(!inner)continue;const band=(AB-y)%9===2||(AB-y)%9===3,plank=((x-AX+30)%4===0);px(G,x,y,band?((AB-y)%9===2?C.iron[0]:C.iron[2]):plank?C.wood[3]:dx<-6?C.wood[1]:C.wood[2]);if(band&&(x-AX+30)%5===0)px(G,x,y,C.brass[2]);}ol(G);
 /* the chains: links alternate across and along, an X from the arch's shoulders to its feet */
 for(const[x0,y0,x1,y1]of[[AX-AR+3,AB-30,AX+AR-3,AB-1],[AX+AR-3,AB-30,AX-AR+3,AB-1]]){ob(G);const n=Math.round(Math.hypot(x1-x0,y1-y0)/2);for(let k=0;k<=n;k++){const x=Math.round(x0+(x1-x0)*k/n),y=Math.round(y0+(y1-y0)*k/n);if(k%2){px(G,x,y,C.blk[0]);px(G,x+1,y,C.blk[2]);}else{px(G,x,y,C.blk[1]);px(G,x,y+1,C.blk[3]);}}ol(G);}}

function world(){const G=cg();sky(G,C.sky,{lx:16,ly:10,lr:16,la:2.5});stars(G,18,['#8a8499','#e8e6f0'],18,[16,10,9]);moon(G,16,10,5,C.moon,{ox:3,oy:-1.5});
 /* the far keep: battlements and two towers on the horizon */
 ridge(G,x=>{const tw=(x>58&&x<66)?11:(x>80&&x<87)?8:0;return 3+tw+((x>>1)%2?1:0);},C.far,{lit:1});for(const[x,y]of[[61,MK.zt(1,61)-10],[83,MK.zt(1,83)-7]])px(G,x,y,'#ffd43b');
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:6,ny:4,tint:(x,y,z,col,v,d)=>((x+(Math.floor(y/4)%2)*3)%6===0||y%4===0)&&v>=1&&v<=3&&mpd(x,y)>3?C.g1[Math.min(4,v+1)]&&(z===1?C.g1:z===3?C.g2:C.g3)[Math.min(4,v+1)]:null});
 wall(G,2,C.blk,{st:'block',moss:C.moss});wall(G,4,C.blk,{st:'block',moss:C.moss});
 for(const x of[8,36,78])bars(G,x,mEA(x)+2);for(const x of[50,64,88])bars(G,x,mEB(x)+2);
 lane(G,{p:C.path,f:C.cob,st:'cobble'});
 /* top terrace: the gibbet cage, a torch, barrels and a stack of crates */
 gibbet(G,76,56);torch(G,38,48);crate(G,6,56,C.wood,'b',C.iron[1]);crate(G,13,56,C.wood,'b',C.iron[1]);crate(G,64,56,C.wood,'c');
 /* middle terrace: torches flanking the stop, a well, chains in a heap */
 torch(G,58,96);torch(G,88,82);
 ob(G);ball(G,16,96,6,2.6,C.blk);for(let i=-4;i<=4;i++)px(G,16+i,95,'#0c0c10');ol(G);ob(G);rect(G,10,85,1,10,C.wood[2]);rect(G,21,85,1,10,C.wood[2]);rect(G,10,85,12,1,C.wood[1]);rope(G,[[16,86,.5],[16,91,.5]],C.iron);ol(G);
 for(let k=0;k<6;k++){px(G,44+k,99-(k%2),C.iron[k%2]);px(G,45+k,100,C.iron[1]);}
 /* the floor: the vault, torches by it, skulls and a dropped key ring */
 vault(G);torch(G,30,152);
 for(const[x,y]of[[14,146],[40,156]]){ob(G);ball(G,x,y,2,1.7,['#f0eadc','#d8d0c0','#b0a898','#888070','#605848']);ol(G);px(G,x-1,y,'#1a1a1a');px(G,x+1,y,'#1a1a1a');}
 ob(G);for(let a=0;a<6.28;a+=.4)px(G,30+Math.round(Math.cos(a)*2),126+Math.round(Math.sin(a)*1.5),C.brass[2]);ol(G);for(const[dx,dy]of[[3,0],[4,0],[5,0],[5,1]])px(G,30+dx,126+dy,C.brass[1]);
 tufts(G,8,128,C.moss.concat(C.moss[1]),2);tufts(G,30,150,C.moss.concat(C.moss[1]),2);
 const c=MK.cv(G),x=c.getContext('2d');fxS(x,'lock',AX,AB-12,1);return c;}
function fore(){return MK.cv(cg(1,1));}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let a=0;a<6.28;a+=.6)px(G,13+Math.round(Math.cos(a)*1.6),2+Math.round(Math.sin(a)*1.6),C.brass[2]);},
 born:G=>{rect(G,14,4,4,3,(i,j)=>i===2&&j===1?C.iron[3]:C.brass[1]);px(G,15,3,C.iron[0]);px(G,16,3,C.iron[0]);}});
const grem=boss({id:'M_lock',box:[40,56,24,26],at:[AX-12,AB-42-25],lay:['bg','back','front'],n:42,hx:48,bk:0});
const BAT=[['k...k','kk.kk','.kkk.'],['.....','kkkkk','.k.k.'],['.....','.kkk.','kk.kk']];
const FL=[['.a.','aba','bcb','.c.'],['a..','aba','bcb','.c.'],['..a','aba','bcb','.c.']];

MAPS.lock={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[2,6,.35,0],[0,16,-.25,60]],C.cloud,sp,'lcl');
  /* the far keep's windows go dark and light */
  /* torch flames */
  [[38,48],[58,96],[88,82],[30,152]].forEach(([x,y],i)=>{const f=(Math.floor(t*8)+i*2)%3;b.push({k:'fl'+f,x:x-1,y:y-14,w:3,h:4,cv:sp('fl'+f,3,4,G=>grid(FL[f],{a:C.fire[1],b:C.fire[2],c:C.fire[3]},G,0,0))});});
  /* bats flitting across */
  [[24,.9,0],[40,-1.2,50],[70,1.4,90]].forEach(([y,v,ph],i)=>{const x=drift(t,v*6,5,ph),yy=Math.round(y+Math.sin(t*3+i)*2),fr=Math.floor(t*8+i)%3;b.push({k:'bt'+fr,x,y:yy,w:5,h:3,cv:sp('bt'+fr,5,3,G=>grid(BAT[fr],{k:'#0c0c12'},G,0,0))});});
  /* the cage swings a little on whole cycles */
  /* dust drifting down past the vault */
  for(let i=0;i<5;i++){const T=5+i,u=((t+i*1.3)%T)/T,x=Math.round(AX-16+hs(i,2)*32+Math.sin(u*6+i)*2),y=Math.round(AB-44+u*42);if(u<.9)b.push({k:'du',x,y,w:1,h:1,cv:sp('du',1,1,G=>px(G,0,0,'#a8a2b8'))});}
  /* the lock's glint */
  if((t%3.3)<.25){const f=Math.min(2,Math.floor((t%3.3)/.08));b.push({k:'gt'+f,x:AX-6,y:AB-26,w:3,h:3,cv:sp('gt'+f,3,3,G=>grid([['...','.a.','...'],['.a.','aba','.a.'],['...','.a.','...']][f],{a:C.brass[1],b:'#fff'},G,0,0))});}
  /* the gremlin on the arch */
  b.push(grem.frame(t));}};
};

/* ---------- The Mirror's map (art/maps/mirror-map.js, 18 Dec 2026): a carnival after dark, striped tents, a ferris wheel on the skyline, strings of bulbs, balloons rising.
 The boss stop is the funhouse itself: a striped awning over a gilt frame, and in it the Mirror's own hall of mirrors from its jar scene (FXS.B_mirror bg) at true size, its clown slipping from glass to glass.
 The Mirror's barker clown (FXS.M_mirror) stands by the path with its hand mirror. Bulbs chase on whole cycles; balloons rise off the top and come back up from under the bottom edge, so nothing visibly restarts. ---------- */
MPF.mirror=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,crate}=MK;
const C={sky:['#0e0716','#140a1e','#1a0d26','#221230','#2a1638','#321a40','#3a1d4a','#452356','#522a62'],
 far:['#2a1438','#22102e','#1a0c24'],g1:['#4a2a5a','#3f244e','#352042','#2b1a37','#22142c'],g2:['#3f244e','#352042','#2b1a37','#22142c','#1a0f22'],g3:['#352042','#2b1a37','#22142c','#1a0f22','#12091a'],
 brick:['#a07ab8','#83609c','#684a80','#4e3664','#352446'],path:['#9a7ab0','#86689a','#705684','#58446a','#3e3050'],tile:['#e8d8f0','#c9b3ff','#9a86c8','#6e5c98','#463a66'],
 red:['#ffb0b8','#ff5a6a','#d0324a','#9a1e34','#601020'],wht:['#fff8f0','#eee2e8','#c8b8c8','#9a8a9e'],gold:['#fff2a8','#ffd43b','#e0a020','#a86a10','#6a400a'],
 pur:['#d8b8ff','#b388eb','#8a60c8','#603e98','#3e2668'],bulb:['#fffbe0','#ffe066','#ff8fab','#7fd8ff'],wood:['#b08060','#8a6044','#684630','#483020','#2e1e14'],
 cloth:['#ff8fab','#e05a80','#a8385a','#6e2040'],tuft:['#7a5a8a','#5a4068','#3e2a4a']};
const sp=sprs(),MX=47,MY=100,MW2=48,MH2=44; /* the hall of mirrors: top left, size */
/* a striped circus tent: cone roof in stripes, a drum below, a pennant */
function tent(G,x,y,r,h,A,B){ob(G);for(let j=0;j<h;j++){const w=Math.round(r*(j+1)/h);for(let i=-w;i<=w;i++){const st=Math.floor((i/Math.max(1,w)+1)*3)%2;px(G,x+i,y-h-6+j,st?(i<0?A[1]:A[2]):(i<0?B[0]:B[1]));}}
 for(let j=0;j<6;j++)for(let i=-r;i<=r;i++){const st=Math.floor((i+r)/3)%2;px(G,x+i,y-6+j,j===0?A[3]:Math.abs(i)<2&&j>1?'#140a1e':st?(i<0?A[1]:A[2]):(i<0?B[0]:B[2]));}
 for(let i=-r;i<=r;i+=2)px(G,x+i,y-6,A[0]);ol(G);ob(G);rect(G,x,y-h-11,1,5,C.wood[2]);for(let k=0;k<3;k++)px(G,x+1+k,y-h-11+Math.floor(k/2),C.gold[1]);ol(G);}
/* the ferris wheel's silhouette on the skyline, its bulbs are sprites */
function wheel(G,cx,cy,R){for(let a=0;a<6.283;a+=.02){px(G,cx+Math.round(Math.cos(a)*R),cy+Math.round(Math.sin(a)*R),C.far[0]);}for(let k=0;k<8;k++){const a=k/8*6.283;for(let r=0;r<R;r++)px(G,cx+Math.round(Math.cos(a)*r),cy+Math.round(Math.sin(a)*r),C.far[1]);}
 for(let j=0;j<R+6;j++){px(G,cx-Math.round(j*.45),cy+j,C.far[0]);px(G,cx+Math.round(j*.45),cy+j,C.far[0]);}}
/* a popcorn cart */
function cart(G,x,y){ob(G);rect(G,x,y-6,10,6,(i,j)=>j===0?C.red[1]:i%3===0?C.wht[1]:C.red[2]);rect(G,x+1,y-12,8,5,(i,j)=>j===4?C.gold[2]:(i+j)%3?C.wht[0]:C.gold[1]);rect(G,x,y-13,10,1,C.red[1]);ol(G);for(const i of[2,7]){ob(G);ball(G,x+i,y+1,1.4,1.4,[C.wood[0],C.wood[1],C.wood[2],C.wood[3]]);ol(G);}}

function world(){const G=cg();sky(G,C.sky,{lx:30,ly:16,lr:20,la:1.8});stars(G,24,['#8a6ab0','#fff8f0'],22);
 wheel(G,22,24,10);ridge(G,x=>1+((x>50&&x<90)?Math.max(0,4-Math.abs(((x-50)%10)-5)):0),C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:6});
 wall(G,2,C.brick,{st:'brick'});wall(G,4,C.brick,{st:'brick'});
 lane(G,{p:C.path,f:C.tile,st:'flag'});
 /* top terrace: two tents, a balloon cart */
 tent(G,72,54,9,9,C.red,C.wht);tent(G,88,50,6,7,C.pur,C.wht);tent(G,8,53,6,7,C.pur,C.gold);cart(G,38,56);
 /* middle terrace: a strength tester, a tent, a ring-toss stall */
 ob(G);rect(G,8,76,3,22,(i,j)=>j%4===0?C.red[1]:i===0?C.wht[0]:C.wht[2]);ball(G,9.5,74,2.5,2.2,C.gold);rect(G,5,97,9,2,C.wood[2]);ol(G);
 tent(G,80,86,8,8,C.red,C.wht);
 /* the floor: the funhouse awning and its posts (the hall of mirrors is a sprite), a cart */
 ob(G);for(let j=0;j<8;j++)for(let i=-2-j;i<MW2+2+j;i++){const X=MX+i,st=Math.floor((i+30)/4)%2;px(G,X,MY-9+j,j===7?(st?C.red[3]:C.wht[3]):st?C.red[j<3?1:2]:C.wht[j<3?0:1]);}for(let i=-9;i<MW2+9;i+=4)ball(G,MX+i+2,MY-1,2,1.3,Math.floor((i+30)/4)%2?C.red:C.wht.concat(C.wht[3]));ol(G);
 ob(G);rect(G,MX+MW2/2-8,MY-17,16,8,(i,j)=>j===0||j===7||i===0||i===15?C.gold[2]:C.pur[3]);ol(G);
 cart(G,6,156);tufts(G,40,156,C.tuft,2);tufts(G,14,128,C.tuft,3);
 return MK.cv(G);}
/* in front: the hall's gilt frame, its pillars and its step, so the glass sits inside it */
function fore(){const G=cg();ob(G);for(let j=0;j<MH2+2;j++)for(const s of[0,1]){const x0=s?MX+MW2:MX-3;for(let i=0;i<3;i++)px(G,x0+i,MY-1+j,i===0?C.gold[1]:i===1?C.gold[2]:C.gold[3]);}rect(G,MX-3,MY-2,MW2+6,2,(i,j)=>j===0?C.gold[0]:C.gold[2]);rect(G,MX-4,MY+MH2,MW2+8,3,(i,j)=>j===0?C.gold[1]:j===1?C.gold[2]:C.gold[3]);ol(G);
 for(let i=0;i<MW2+6;i+=5){px(G,MX-3+i,MY-1,C.wht[0]);}return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{ball(G,13,2,2,2.2,C.red);px(G,13,5,C.wht[2]);px(G,13,6,C.wht[2]);},
 born:G=>{ball(G,16,5,1.6,2,C.pur);px(G,16,7,C.wht[2]);}});
const hall=boss({id:'B_mirror',box:[26,38,MW2,MH2],at:[MX,MY],lay:['bg'],n:55,bk:1});
const clown=boss({id:'M_mirror',box:[54,55,22,26],at:[2,116],lay:['bg','back','front'],n:24,hx:48,bk:1});
const BAL=[C.red,C.pur,['#bff0ff','#7fd8ff','#3aa0d0','#1e6a98','#0e3a58'],C.gold];

MAPS.mirror={world,fore,sign,
 fx(b,t,P,st){
  /* the ferris wheel's bulbs chase round */
  for(let k=0;k<8;k++){const a=k/8*6.283+t*.25,on=(k+Math.floor(t*3))%3===0;b.push({k:'wb'+on,x:22+Math.round(Math.cos(a)*10),y:24+Math.round(Math.sin(a)*10),w:1,h:1,cv:sp('wb'+on,1,1,G=>px(G,0,0,on?C.bulb[0]:C.bulb[2]))});}
  /* strings of bulbs along the wall tops, chasing */
  for(const[z,x0,x1]of[[2,0,95],[4,0,95]])for(let x=x0+2;x<x1;x+=4){const e=z===2?mEA(x):mEB(x),sag=Math.round(Math.sin((x%16)/16*Math.PI)*2),c=(x/4+Math.floor(t*4))%4|0;b.push({k:'bl'+c,x,y:e-3+sag,w:1,h:1,bk:1,cv:sp('bl'+c,1,1,G=>px(G,0,0,C.bulb[c]))});}
  /* balloons rising past, swaying; each leaves at the top and comes up again from under the map */
  [[14,.9,0],[52,1.2,60],[86,.7,120],[34,1,30]].forEach(([x,v,ph],i)=>{const span=H+20,y=Math.round(H+6-(((t*v*6+ph)%span)+span)%span),X=Math.round(x+Math.sin(t*.8+i)*2),S=BAL[i];b.push({k:'ba'+i,x:X-2,y,w:5,h:9,cv:sp('ba'+i,5,9,G=>{ob(G);ball(G,2.5,2.5,2.3,2.6,S);ol(G);px(G,2,6,C.wht[2]);px(G,3,7,C.wht[2]);px(G,2,8,C.wht[2]);})});});
  /* the funhouse sign's lights */
  for(let i=0;i<5;i++){const on=(i+Math.floor(t*3))%2;b.push({k:'fs'+on,x:MX+MW2/2-6+i*3,y:MY-14,w:1,h:2,cv:sp('fs'+on,1,2,G=>{px(G,0,0,on?C.bulb[0]:C.bulb[2]);px(G,0,1,on?C.bulb[1]:C.bulb[2]);})});}
  /* the hall of mirrors and the barker */
  b.push(hall.frame(t));b.push(clown.frame(t));}};
};

/* ---------- The Hourglass's map (art/maps/hour-map.js, 18 Dec 2026): a desert of buried time, dunes under a white sun, sandstone terraces, a toppled column, a sundial, half-sunk clock faces and bones.
 The Hourglass stands in its own sandstorm at the boss stop, slit eyes burning in the dust, drawn by its own jar scene (FXS.B_hour) at its true size: it is huge in the jar, so it is huge here.
 Sand streams across and wraps off the map, a tumbleweed rolls through and wraps, vultures circle on whole orbits, grains trickle from the wall lips: nothing visibly restarts. ---------- */
MPF.hour=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,drift}=MK;
const C={sky:['#e07a34','#e8863a','#f0a24c','#f4b25c','#f8c26e','#fad084','#fcdb98','#fde2ae','#fde8c0'],sun:['#ffffff','#fff6c8','#ffe890','#ffd060'],
 cloud:['#fff0d0','#fbe0b0','#f0c890','#e0b070'],far:['#e2a45a','#d0944c','#c3863d'],
 g1:['#f0c47a','#e6b267','#d8a058','#c68e4a','#b07a3c'],g2:['#e6b267','#d8a058','#c68e4a','#b07a3c','#966630'],g3:['#d8a058','#c68e4a','#b07a3c','#966630','#7c5226'],
 ss:['#f4d4a0','#e0b880','#c89a62','#a87c48','#845e34'],path:['#c08a4a','#a8763c','#906432','#765028','#5c3e1e'],flag:['#f0dcb0','#d8c08e','#bca070','#9a8054','#76603c'],
 bone:['#fff8ea','#ece0c8','#cfc0a2','#a8987a'],brass:['#fff2a8','#ffd43b','#e09a20','#a86a10','#6a400a'],
 cact:['#9ac86a','#6ea64a','#4a8236','#2e5a24'],wood:['#b07a44','#8a5a30','#684220','#482c14','#2e1a0a'],cloth:['#ffe08a','#f5b840','#c88a20','#8a5a10'],tw:['#c0904c','#9a6e36','#744e22']};
const sp=sprs();
/* a toppled column: drums lying in a row, fluted, one standing stump with a capital */
function column(G,x,y,n){for(let k=0;k<n;k++){ob(G);ball(G,x+k*7,y,3.4,2.6,C.ss);for(let j=-1;j<=1;j++)px(G,x+k*7+j*2,y,C.ss[3]);ol(G);}}
function stump(G,x,y,h){ob(G);rect(G,x-3,y-h,7,h,(i,j)=>i===0?C.ss[0]:i===6?C.ss[4]:i%2?C.ss[1]:C.ss[2]);rect(G,x-5,y-h-2,11,2,(i,j)=>j===0?C.ss[0]:C.ss[2]);ol(G);}
/* a sundial: a round stone face, a bronze gnomon, hour marks */
function sundial(G,x,y){ob(G);ball(G,x,y,6,2.6,C.ss);for(let k=0;k<8;k++){const a=k/8*6.283;px(G,x+Math.round(Math.cos(a)*4.5),y+Math.round(Math.sin(a)*1.8),C.ss[4]);}ol(G);ob(G);for(let j=0;j<4;j++)px(G,x+1-Math.floor(j/2),y-1-j,j?C.brass[2]:C.brass[3]);ol(G);}
/* a clock face half sunk in the sand */
function clockFace(G,x,y,r){ob(G);for(let j=-r;j<=0;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d>r)continue;px(G,x+i,y+j,d>r-1?C.brass[2]:d>r-2?C.brass[3]:C.bone[i<0?0:1]);}for(let k=0;k<6;k++){const a=Math.PI+k/5*Math.PI;px(G,x+Math.round(Math.cos(a)*(r-2.5)),y+Math.round(Math.sin(a)*(r-2.5)),C.wood[3]);}px(G,x,y-1,C.wood[4]);px(G,x-1,y-2,C.wood[4]);px(G,x+1,y-3,C.wood[4]);px(G,x+2,y-4,C.wood[4]);ol(G);}
/* a saguaro */
function cactus(G,x,y,h){ob(G);rope(G,[[x,y,1.4],[x,y-h,1.3]],C.cact);rope(G,[[x,y-h*.45,1],[x-3,y-h*.5,1],[x-3,y-h*.8,1]],C.cact);rope(G,[[x,y-h*.6,1],[x+3,y-h*.62,1],[x+3,y-h*.9,.9]],C.cact);for(let j=2;j<h;j+=3)px(G,x,y-j,C.cact[0]);ol(G);}
/* bleached bones: a ribcage arching out of the sand, a skull */
function ribs(G,x,y){for(let k=0;k<5;k++){ob(G);const X=x+k*3;rope(G,[[X,y,.6],[X-1,y-4+Math.abs(k-2),.6],[X+1,y-7+Math.abs(k-2)*1.5,.5]],C.bone);ol(G);}ob(G);rope(G,[[x-1,y-1,.7],[x+13,y-1,.7]],C.bone);ol(G);}
function skull(G,x,y){ob(G);ball(G,x,y,2.4,2,C.bone);rect(G,x-1,y+1,3,1,C.bone[2]);ol(G);px(G,x-1,y,C.wood[4]);px(G,x+1,y,C.wood[4]);}

function world(){const G=cg();sky(G,C.sky,{lx:30,ly:12,lr:24,la:3.2,pw:1.1});
 ob(G);ball(G,30,12,5,5,[C.sun[0],C.sun[0],C.sun[1],C.sun[2],C.sun[3]],{lx:0,ly:0});
 /* far dunes in two bands and a lone pyramid */
 ridge(G,x=>4+Math.sin(x/11+1)*2.5+Math.sin(x/5)*1,C.far,{lit:2});for(let j=0;j<8;j++)for(let i=-j;i<=j;i++)px(G,74+i,MK.zt(1,74)-12+j,i<0?C.far[0]:C.far[2]);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:3,tint:(x,y,z,col,v,d)=>{const r=Math.sin(x*.35+y*.9+Math.sin(x*.1)*3);return r>.92&&d>.3?(z===1?C.g1:z===3?C.g2:C.g3)[Math.min(4,v+1)]:r<-.95?(z===1?C.g1:z===3?C.g2:C.g3)[Math.max(0,v-1)]:null;}});
 wall(G,2,C.ss,{st:'block'});wall(G,4,C.ss,{st:'block'});
 /* glyph-cut stones in the walls */
 for(const[x,z]of[[14,2],[78,2],[40,4],[86,4]]){const e=z===2?mEA(x):mEB(x);for(const[i,j]of[[0,2],[1,2],[2,2],[1,3],[1,4],[0,5],[2,5]])px(G,x+i,e+j,C.ss[4]);}
 lane(G,{p:C.path,f:C.flag,st:'flag'});
 /* top terrace: a toppled column, a standing stump, a sundial, a saguaro */
 column(G,64,52,3);stump(G,88,56,9);sundial(G,10,52);cactus(G,55,50,9);
 /* middle terrace: a half-sunk clock face, ribs, a buried small hourglass */
 clockFace(G,76,84,7);ribs(G,6,98);skull(G,48,98);
 ob(G);rect(G,88,92,7,1,C.wood[1]);for(let j=0;j<5;j++){const w=j<2?2-j:j-2;rect(G,91-w,93+j,w*2+1,1,j<2?C.brass[1]:C.bone[1]);}rect(G,88,98,7,1,C.wood[2]);ol(G);
 cactus(G,58,99,7);
 /* the floor: dunes round the Hourglass's foot, a skull, a clock face */
 clockFace(G,10,150,5);skull(G,18,122);cactus(G,6,135,8);
 return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let j=0;j<5;j++){const w=j<2?2-j:j-2;for(let i=-w;i<=w;i++)px(G,13+i,j,j===0||j===4?C.wood[2]:C.brass[1]);}},
 born:G=>{for(let j=0;j<5;j++){const w=j<2?2-j:j-2;for(let i=-w;i<=w;i++)px(G,16+i,4+j,j===0||j===4?C.wood[2]:C.brass[1]);}}});
const hg=boss({id:'B_hour',box:[2,2,96,86],keep:[[30,20,70,75]],at:[16,92],z:146,enc:{k:'drop',dur:1.1,shake:1},q:6,lay:['bg'],n:71,hx:48,bk:1});
const VUL=[['k.....k','kk...kk','.kkkkk.','...k...'],['.......','kkk.kkk','..kkk..','...k...']];
const TW=[['.aba.','abcba','bcacb','abcba','.aba.'],['.bab.','bacab','acbca','bacab','.bab.']];

MAPS.hour={world,sign,
 fx(b,t,P,st){
  clouds(b,t,[[1,6,.4,0],[2,15,.25,80]],C.cloud,sp,'hcl');
  /* two vultures circling high */
  for(let i=0;i<2;i++){const a=t*.4+i*3.1,x=Math.round(60+Math.cos(a)*(14+i*6)),y=Math.round(10+Math.sin(a)*4+i*3),fr=Math.floor(t*3+i)%2;b.push({k:'vu'+fr,x,y,w:7,h:4,cv:sp('vu'+fr,7,4,G=>grid(VUL[fr],{k:'#4a2a14'},G,0,0))});}
  /* streams of sand blowing across each terrace */
  [[36,1.6,0],[44,2.1,40],[78,1.8,20],[92,2.4,70],[120,1.5,50],[140,2,10]].forEach(([y,v,ph],i)=>{const x=drift(t,v*6,9,ph),yy=y+Math.round(Math.sin(t*.7+i)*1.5);b.push({k:'sd'+(i%2),x,y:yy,w:9,h:2,bk:1,cv:sp('sd'+(i%2),9,2,G=>{for(let k=0;k<9;k++)if((k+i)%3!==1)px(G,k,(k>>2)%2,k<3?C.g1[0]:C.sky[8]);})});});
  /* a tumbleweed bouncing across the middle terrace */
  {const x=drift(t,9,5,0),y=88-Math.round(Math.abs(Math.sin(t*2.6))*3),fr=Math.floor(t*6)%2;b.push({k:'tw'+fr,x,y,w:5,h:5,cv:sp('tw'+fr,5,5,G=>grid(TW[fr],{a:C.tw[0],b:C.tw[1],c:C.tw[2]},G,0,0))});}
  /* grains trickling over the wall lips */
  [[30,2],[60,2],[20,4],[70,4]].forEach(([x,z],i)=>{const e=z===2?mEA(x):mEB(x);for(let k=0;k<3;k++){const u=((t*1.5+k/3+i*.17)%1);b.push({k:'gr',x,y:e+1+Math.round(u*7),w:1,h:1,cv:sp('gr',1,1,G=>px(G,0,0,C.g1[0]))});}});
  /* the Hourglass */
  b.push(hg.frame(t));}};
};

/* ---------- The Swarm's map (art/maps/swarm-map.js, 18 Dec 2026): a stagnant swamp, black water and lily pads, cattails, dead trees hung with moss, a rotten boardwalk.
 The Swarm has no body in the jar, just a roaming cloud of gnats with big bugs flying through. Here its cloud boils round a paper wasp nest hung from a dead tree at the boss stop,
 at the jar's size (about a fifth of the jar wide at its core), drawn gnat by gnat. Every gnat runs on its own orbit and the cloud's centre swings on sine waves; the big bugs wrap off the map: nothing visibly restarts. ---------- */
MPF.swarm=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,drift,deadTree}=MK;
const C={sky:['#232c1c','#2b3622','#344028','#3d4a2e','#475535','#53623c','#5f7046','#6e8052','#8a9a68'],
 cloud:['#7a8a5a','#62724a','#4e5c3c','#3c4830'],far:['#55663f','#43522f','#2e3a22'],
 g1:['#5a6a3a','#4c5c32','#404e2a','#344022','#28321a'],g2:['#4c5c32','#404e2a','#344022','#28321a','#1e2614'],g3:['#404e2a','#344022','#28321a','#1e2614','#141a0c'],
 mud:['#7a6a4a','#5e5038','#463c2a','#30281c','#201a12'],water:['#3e5048','#30403a','#24322c','#1a2420'],lily:['#8ac04a','#62952e','#41701f','#2a4a14'],
 reed:['#a8b060','#7a8440','#4e5828'],cat:['#8a5a30','#603c1c'],moss:['#9aa870','#6e7c4c','#4a5634'],bark:['#7a7060','#5a5244','#3e382e','#28241e'],
 plank:['#9a8460','#7c6848','#604e34','#463826','#2e2418'],nest:['#d8c8a0','#bba882','#9a8866','#76684c','#504632'],
 gnat:['#101208','#8a9878'],wasp:['#ffd43b','#2a2418','#e8f0ff'],cloth:['#a8b060','#7a8440','#4e5828','#2e3418']};
const SWM={},SWI=(k,m)=>{const A=fxI('sw'+k);if(!m||!A)return A;if(SWM[k])return SWM[k];const c=document.createElement('canvas');c.width=A.width;c.height=A.height;const x=c.getContext('2d');x.translate(A.width,0);x.scale(-1,1);x.drawImage(A,0,0);return SWM[k]=c;},sp=sprs(),NX=74,NY=112; /* the nest */
function pond(G,x,y,rx,ry,pads){ob(G);for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/ry)**2+(hs(i,j+x)-.5)*.15;if(d>1)continue;px(G,x+i,y+j,d>.8?C.water[3]:j<-ry*.3&&(i+j*2)%7===0?C.water[0]:d>.5?C.water[2]:C.water[1]);}ol(G,G.n,C.mud[3]);
 for(const[dx,dy]of pads){ob(G);ball(G,x+dx,y+dy,2.2,1.2,C.lily);px(G,x+dx+1,y+dy,C.water[2]);ol(G);}}
function reeds(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*3-n,h=5+Math.floor(hs(X,y)*6),lean=hs(k,X)>.5?1:-1;for(let j=0;j<h;j++){const xx=X+(j>h*.6?lean:0);px(G,xx,y-j,j>h-3?C.reed[0]:C.reed[1]);px(G,xx+1,y-j,C.reed[2]);}if(k%2===0){const xx=X+lean;for(let j=0;j<3;j++){px(G,xx,y-h-j,C.cat[j===2?1:0]);px(G,xx+1,y-h-j,C.cat[1]);}px(G,xx,y-h-3,C.reed[0]);}else{px(G,X+lean*2,y-h,C.reed[0]);}}}
/* hanging moss under a bough */
function drape(G,x,y,l){for(let j=0;j<l;j++){px(G,x+(j%3===2?1:0),y+j,j===l-1?C.moss[2]:C.moss[j%2]);}}
/* the paper nest: a fat teardrop in wavy grey-tan bands, a dark entrance near the bottom */
function nest(G){ob(G);for(let y=NY-14;y<=NY+12;y++)for(let x=NX-12;x<=NX+12;x++){const v=(y-NY)/(y<NY?14:12),w=Math.sqrt(Math.max(0,1-v*v))*(y<NY?9.5:11)*(1-Math.max(0,v)*.25);const dx=x+.5-NX;if(Math.abs(dx)>w)continue;
  const band=Math.floor((y+Math.sin(x*.7)*1.2)/2.5)%2,lit=dx<-w*.35;px(G,x,y,Math.abs(dx)>w-1?C.nest[4]:band?(lit?C.nest[0]:C.nest[2]):(lit?C.nest[1]:C.nest[3]));}
 ball(G,NX+1,NY+7,2.6,2,['#120e08','#120e08','#1a140c','#0c0804','#060402']);ol(G);ob(G);rope(G,[[NX,NY-14,1],[NX+1,NY-19,.8]],C.bark);ol(G);}

function world(){const G=cg();sky(G,C.sky,{lx:60,ly:12,lr:24,la:1.6,pw:1.2});
 ridge(G,x=>2+vn(x/6,2)*3,C.far,{lit:1});for(let x=5;x<W;x+=11+Math.floor(hs(x,1)*6)){const b=MK.zt(1,x)-2,h=8+Math.floor(hs(x,2)*6);for(let j=0;j<h;j++)px(G,x,b-j,C.far[2]);px(G,x-1,b-h+3,C.far[2]);px(G,x+1,b-h+2,C.far[2]);px(G,x-2,b-h+2,C.far[2]);px(G,x+2,b-h+1,C.far[2]);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:5});
 wall(G,2,C.mud,{st:'stone',moss:[C.moss[1],C.moss[2]]});wall(G,4,C.mud,{st:'stone',moss:[C.moss[1],C.moss[2]]});
 lane(G,{p:C.mud,f:C.plank,st:'plank'});
 /* top terrace: a pond with pads, reeds, a dead tree with moss */
 pond(G,74,50,13,4,[[-6,0],[3,-1],[8,1]]);reeds(G,62,52,4);reeds(G,90,48,3);
 deadTree(G,8,56,22,C.bark,{lean:.1});for(const[x,y,l]of[[4,40,5],[13,37,4],[16,42,6]])drape(G,x,y,l);tufts(G,40,55,C.mud,2);
 /* middle terrace: black water, a rotten log, reeds */
 pond(G,16,88,10,3,[[-3,0],[5,1]]);ob(G);rope(G,[[66,82,2],[86,84,1.8]],C.bark);ol(G);for(let x=68;x<86;x+=4)px(G,x,81,C.moss[0]);reeds(G,56,98,3);reeds(G,90,98,4);
 /* the floor: the nest's tree, a pool under it, cattails */
 deadTree(G,92,156,40,C.bark,{lean:-.35});ob(G);rope(G,[[88,128,1.3],[80,96,1],[74,93,.7]],C.bark);ol(G);for(const[x,y,l]of[[82,100,7],[86,110,5],[78,96,4]])drape(G,x,y,l);
 pond(G,68,146,18,5,[[-12,0],[-2,2],[9,-1]]);reeds(G,46,130,3);reeds(G,12,150,5);tufts(G,6,122,C.reed,3);
 nest(G);return MK.cv(G);}
function fore(){return MK.cv(cg(1,1));}
const sign=signs({post:C.bark,board:C.plank,cloth:C.cloth,
 orn:G=>{px(G,13,1,C.gnat[0]);px(G,14,0,C.gnat[1]);px(G,11,3,C.gnat[0]);px(G,15,3,C.gnat[0]);px(G,15,2,C.gnat[1]);},
 born:G=>{ball(G,16,6,1.8,2.4,C.nest);px(G,16,8,'#120e08');}});
/* each gnat: its radius, angle, speed, height squash */
const GN=Array.from({length:150},(_,i)=>{const r=(.2+.8*Math.pow(hs(i,1),.7))*(i<100?14:26);return[r,hs(i,2)*6.283,(.6+hs(i,3)*1.2)*(hs(i,4)>.5?1:-1),.5+hs(i,5)*.35,hs(i,6)*6.283];});
const WASP=[['..c.c..','.c.c...','aaKaaK.','aKaaKaa','.KK.K..'],['.......','..cc...','aaKaaK.','aKaaKaa','.KK.K..']],FLY=[['.cc.','KKKr','.KK.'],['c..c','KKKr','.KK.']];

MAPS.swarm={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,5,-.3,0],[2,13,-.2,60],[1,20,-.45,20]],C.cloud,sp,'wcl');
  /* the cloud: its centre swings round the nest; each gnat circles it and flickers its wings */
  const cx=NX-4+Math.sin(t*.37)*10+Math.sin(t*.91)*3,cy=NY-2+Math.sin(t*.53)*5;
  GN.forEach(([r,a0,w,sq,ph],i)=>{const a=a0+t*w,rr=r*(1+Math.sin(t*.7+ph)*.25),x=Math.round(cx+Math.cos(a)*rr+Math.sin(t*3+ph)*1.2),y=Math.round(cy+Math.sin(a)*rr*sq+Math.cos(t*2.6+ph)),f=(Math.floor(t*12)+i)%2;
   b.push({k:'gn'+f,x,y,w:2,h:2,cv:sp('gn'+f,2,2,G=>{px(G,0,1,C.gnat[0]);px(G,1,1,C.gnat[0]);if(f)px(G,0,0,C.gnat[1]);})});});
  /* a few gnats over the ponds above */
  for(let i=0;i<10;i++){const p=i<5?[74,44]:[16,82],a=t*(1.5+i*.2)+i,x=Math.round(p[0]+Math.cos(a)*(4+i%3*2)),y=Math.round(p[1]+Math.sin(a*1.3)*2);b.push({k:'gn0',x,y,w:2,h:2,cv:sp('gn0',2,2,G=>{px(G,0,1,C.gnat[0]);px(G,1,1,C.gnat[0]);})});}
  /* the Swarm's own big bugs (its jar sprites) fly past on lanes, wings beating, and wrap only off the map */
  [['ws',44,9,0],['fl',30,-6,40],['mo',96,4,90],['dr',118,-14,10],['ws',138,11,70],['lc',62,-5,120]].forEach(([k,y,v,ph],i)=>{const A=fxI('sw'+k+'A');if(!A)return;const w=A.width,h=A.height,x=drift(t,v,w,ph),f=Math.floor(t*12+i)%2?'B':'A',yy=Math.round(y+Math.sin(t*(1.1+i*.3)+i)*(k==='mo'?4:2));
   b.push({k:'sw'+k+f+(v<0?'m':''),x,y:yy,w,h,cv:SWI(k+f,v<0)});});
  /* beetles and crickets crawl along the floor and the middle terrace */
  [['bt',150,2.2,0],['bt',97,-1.6,50],['ck',156,-3,20]].forEach(([k,y,v,ph],i)=>{const A=fxI('sw'+k+'A');if(!A)return;const w=A.width,h=A.height,x=drift(t,v,w,ph),f=Math.floor(t*(k==='ck'?3:6)+i)%2?'B':'A',hop=k==='ck'&&Math.floor(t*3)%4===1?2:0;
   b.push({k:'sw'+k+f+(v<0?'m':''),x,y:y-h-hop,w,h,cv:SWI(k+f,v<0)});});
  /* a spider lowers on its thread from the dead tree and climbs back, a whole cycle every eight seconds */
  {const A=fxI('swspA');if(A){const u=(1-Math.cos(t*Math.PI/4))/2,len=Math.round(4+u*18),f=Math.floor(t*4)%2?'B':'A',w=A.width,h=A.height,x=14-Math.floor(w/2),y0=42;
   b.push({k:'th'+len,x:14,y:y0,w:1,h:len,cv:sp('th'+len,1,len,G=>{for(let j=0;j<len;j++)if(j%2===0)px(G,0,j,'#a8b098');})});b.push({k:'swsp'+f,x,y:y0+len,w,h,cv:SWI('sp'+f,false)});}}
  /* ripples spreading on the ponds */
  [[70,50],[16,88],[60,146],[76,148]].forEach(([x,y],i)=>{const u=((t*.5+i*.27)%1),r=Math.floor(u*3);b.push({k:'rp'+r,x:x-r-1,y,w:2*r+3,h:1,cv:sp('rp'+r,2*r+3,1,G=>{px(G,0,0,C.water[0]);px(G,2*r+2,0,C.water[0]);})});});}};
};

/* ---------- The Rot's map (art/maps/rot-map.js, 18 Dec 2026): a fetid toadstool bog, giant red and violet caps, rotten logs crusted with shelf fungus, bubbling pools, spores in the air.
 The Rot squats at the boss stop under its crown of toadstools, drawn by its own jar scene (FXS.B_rot) at its true size; on the map it keeps to its spot (its leap is a jar move), breathing and blinking.
 Spores drift up and wrap off the top and bottom edges, bubbles swell and burst on whole cycles: nothing visibly restarts. ---------- */
MPF.rot=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,deadTree,shroom}=MK;
const C={sky:['#141a0e','#192012','#1e2616','#242e1a','#2b361e','#334022','#3c4a28','#47552e','#556536'],
 cloud:['#4a5834','#3e4a2c','#323c24','#2a3420'],far:['#36422a','#2a3420','#1c2412'],
 g1:['#46562c','#3c4a26','#334020','#2a341a','#202814'],g2:['#3c4a26','#334020','#2a341a','#202814','#181e0e'],g3:['#334020','#2a341a','#202814','#181e0e','#10140a'],
 mud:['#6a6040','#524a30','#3e3824','#2c2818','#1c1a10'],rwood:['#8a7a5a','#6a5c42','#4e4430','#342e20'],stone:['#8a9070','#6e7458','#555a44','#3e4232','#2a2c22'],
 cap:['#ff9a9a','#e63946','#a3202c','#6d1424'],vcap:['#d8b8ff','#b388eb','#7a58c0','#4e3488'],stem:['#f0ecd8','#c8c4a8','#9a967e'],
 bog:['#7a9a3a','#5a7a2a','#3e5a1e','#283c12'],spore:['#b6e36a','#b388eb','#7bc950'],shelf:['#d8b070','#b08a50','#806238'],cloth:['#b388eb','#8a60c8','#603e98','#3e2668']};
const sp=sprs(),RX=50,RY=116;
/* a giant toadstool: a thick stem with a ring, a domed cap lit from the left, white warts in a loose ring, a dark gill line under the rim */
function toad(G,x,y,r,h,S){ob(G);rope(G,[[x,y,r*.3],[x+.4,y-h,r*.22]],C.stem);for(let i=-Math.ceil(r*.3);i<=Math.ceil(r*.3);i++)px(G,x+i,y-Math.round(h*.6),C.stem[2]);ol(G);ob(G);const ch=Math.max(3,Math.round(r*.8));
 for(let j=-ch;j<=1;j++)for(let i=-r;i<=r;i++){const v=(j-.5)/(ch+.5),d=(i/r)**2+(j<=0?v*v:0);if(d>1.05)continue;const L=(-i/r)*.55+(-v)*.45+(1-d)*.4+(by(i+x,j)-.5)*.15;
  px(G,x+i,y-h+j,j===1?C.stem[2]:j===0?(Math.abs(i)>r-2?S[3]:S[2]):L>.75?S[0]:L>.25?S[1]:L>-.15?S[2]:S[3]);}
 const sp=[[-.55,-.45,1],[.1,-.75,1],[.55,-.4,1],[-.15,-.25,0],[.35,-.15,0],[-.75,-.1,0],[.78,-.05,0]];
 for(const[u,v,big]of sp){const X=Math.round(x+u*r),Y=Math.round(y-h+v*ch);if(!own(G,X,Y))continue;px(G,X,Y,'#fff6ee');if(big&&r>4){if(own(G,X+1,Y))px(G,X+1,Y,'#e6dcd2');if(own(G,X,Y+1))px(G,X,Y+1,'#e6dcd2');}}ol(G);}
/* a rotten log: a fat barky trunk with a broken end, moss on its back and a stack of shelf fungus */
function log(G,x0,y,x1){ob(G);rope(G,[[x0,y,2.6],[x1,y-1,2.2]],C.rwood,{f:(i,j,c)=>(i*3+j*5)%7===0&&c!==C.rwood[0]?C.rwood[3]:null});ol(G);
 for(let x=x0+1;x<x1;x++)if(hs(x,y)>.35)px(G,x,Math.round(y-2.6-(x-x0)/(x1-x0)),C.bog[1+(x%2)]);
 ob(G);ball(G,x0-.3,y,1.6,2.4,[C.rwood[0],C.rwood[1],C.rwood[2],C.rwood[3]]);px(G,x0-.3,y,C.rwood[3]);ol(G);
 for(let k=0;k<2;k++){const fx=Math.round(x0+(x1-x0)*(.35+k*.3)),fy=y+(k?-1:0);ob(G);for(let i=-2;i<=2;i++){px(G,fx+i,fy-1,i<0?C.shelf[0]:C.shelf[1]);if(Math.abs(i)<2)px(G,fx+i,fy-2,C.shelf[0]);}for(let i=-1;i<=1;i++)px(G,fx+i,fy,C.shelf[2]);ol(G);}}
/* a bog pool: black water, a sheen, a ring of green scum and a few bubbles of it on the water */
function bogPool(G,x,y,rx,ry){ob(G);for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/ry)**2+(hs(i,j*3+x)-.5)*.2;if(d>1)continue;
  px(G,x+i,y+j,d>.78?(hs(i,j)>.45?C.bog[1]:C.bog[2]):j===-ry+1&&i<0&&i>-rx*.6?'#5a6a48':(hs(i+x,j)>.93?C.bog[1]:j<0?'#1a2416':'#121a10'));}ol(G);}

function world(){const G=cg();sky(G,C.sky,{lx:70,ly:10,lr:18,la:1.4});MK.stars(G,8,['#6a7a4a','#b6e36a'],12);
 MK.moon(G,70,10,5,['#e8f0c0','#c8d898','#a0b070','#7a8a50'],{ox:-3,oy:-1});
 ridge(G,x=>2+vn(x/5,4)*3,C.far,{lit:1});for(let x=4;x<W;x+=9+Math.floor(hs(x,3)*6)){const b=MK.zt(1,x)-2,r=2+Math.floor(hs(x,4)*2);for(let i=-r;i<=r;i++)px(G,x+i,b-4,C.far[2]);for(let i=1-r;i<r;i++)px(G,x+i,b-5,C.far[2]);for(let j=0;j<4;j++)px(G,x,b-j,C.far[2]);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:6,tint:(x,y,z,col,v,d)=>vn(x/4+9,y/3)>.84&&d>.72?(hs(x,y)>.7?'#4e3a6a':'#4e5e26'):null});
 wall(G,2,C.mud,{st:'stone',moss:[C.bog[1],C.bog[2]]});wall(G,4,C.mud,{st:'stone',moss:[C.bog[1],C.bog[2]]});
 /* slime running down the walls */
 for(const[x,z]of[[12,2],[48,2],[86,2],[6,4],[44,4],[66,4]]){const e=z===2?mEA(x):mEB(x),l=3+Math.floor(hs(x,z)*4);for(let j=0;j<l;j++)px(G,x,e+j,j===l-1?C.bog[0]:C.bog[1]);}
 lane(G,{p:C.mud,f:C.stone,st:'cobble'});
 /* top terrace: toadstools, a rotten log, a bog pool */
 toad(G,72,54,7,9,C.cap);toad(G,84,52,5,7,C.vcap);toad(G,8,52,5,6,C.cap);log(G,34,52,48);bogPool(G,62,42,8,3);
 for(const[x,y]of[[92,56],[18,56],[57,50]])shroom(G,x,y,[C.cap[1],C.cap[2],'#fff6ee'],C.stem,2);
 /* middle terrace: a big violet toadstool, a dead tree, a bog pool */
 toad(G,82,92,8,11,C.vcap);deadTree(G,10,98,20,C.rwood,{lean:.2});bogPool(G,22,82,7,2);log(G,52,98,66);
 for(const[x,y]of[[70,98],[46,74],[6,74]])shroom(G,x,y,[C.vcap[1],C.vcap[2],'#fff6ee'],C.stem,2);
 /* the floor: toadstools ringing the Rot, a bog pool, bones of something it ate */
 toad(G,8,140,6,9,C.cap);toad(G,92,118,5,8,C.cap);bogPool(G,16,152,9,3);
 for(const[x,y,c]of[[44,124,0],[40,130,1],[90,154,0],[36,156,1]])shroom(G,x,y,c?[C.vcap[1],C.vcap[2],'#fff6ee']:[C.cap[1],C.cap[2],'#fff6ee'],C.stem,3);
 return MK.cv(G);}
/* two small caps in front of the Rot's feet */
function fore(){const G=cg();for(const[x,y,c]of[[54,160,0],[92,160,1]])shroom(G,x,y,c?[C.vcap[1],C.vcap[2],'#fff6ee']:[C.cap[1],C.cap[2],'#fff6ee'],C.stem,3);return MK.cv(G);}
const sign=signs({post:C.rwood,board:C.rwood.concat(C.mud[4]),cloth:C.cloth,
 orn:G=>{for(let i=-2;i<=2;i++)px(G,13+i,1,i<0?C.cap[0]:C.cap[1]);for(let i=-1;i<=1;i++)px(G,13+i,0,C.cap[1]);px(G,13,0,'#fff6ee');px(G,13,2,C.stem[0]);px(G,13,3,C.stem[1]);},
 born:G=>{for(let i=-2;i<=2;i++)px(G,16+i,5,i<0?C.vcap[0]:C.vcap[1]);px(G,16,4,C.vcap[1]);px(G,16,6,C.stem[0]);px(G,16,7,C.stem[1]);}});
const rot=boss({id:'B_rot',box:[-2,38,50,48],keep:[[10,50,36,78]],at:[42,98],lay:['bg','front'],n:41,hx:48,bk:1,fix:S=>{if(S.st!=='idle'||S.tm>3){S.st='idle';S.tm=0;S.hy=0;}}});
const BUB=[['.a.','a.a','.a.'],['.aa.','a..a','a..a','.aa.'],['a..a','....','....','a..a']];

MAPS.rot={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[2,4,-.4,0],[0,12,-.25,40],[1,19,-.55,70]],C.cloud,sp,'rcl');
  /* spores rising: each climbs, sways, leaves at the top and comes back from under the map */
  for(let i=0;i<16;i++){const span=H+10,v=1.2+hs(i,1)*1.6,y=Math.round(H+4-(((t*v+hs(i,2)*span)%span)+span)%span),x=Math.round(hs(i,3)*94+Math.sin(t*.8+i)*3),c=i%3;b.push({k:'sp'+c,x,y,w:1,h:1,cv:sp('sp'+c,1,1,G=>px(G,0,0,C.spore[c]))});}
  /* bubbles swelling and bursting in the bog pools */
  [[62,41],[24,82],[14,151],[19,152]].forEach(([x,y],i)=>{const u=((t*.45+i*.31)%1),f=u<.5?0:u<.8?1:u<.9?2:-1;if(f>=0){const w=f?4:3;b.push({k:'bb'+f,x:x-1,y:y-(f?3:2),w,h:w,cv:sp('bb'+f,w,w,G=>grid(BUB[f],{a:C.bog[0]},G,0,0))});}});
  /* the Rot */
  b.push(rot.frame(t));}};
};

/* ---------- The Taxman's map (art/maps/tax-map.js, 18 Dec 2026): a wet city street at night in the rain, office towers lit up on the skyline, filing cabinets, a post box, parking meters and puddles.
 The ATO tower glares from the boss stop and the Taxman waits beside it with his ledger, both drawn by their own jar scene (FXS.B_tax) at their true size and spacing.
 Rain falls on a steady stream, tax forms blow across and wrap only off the map, windows and lightning run on whole cycles: nothing visibly restarts. ---------- */
MPF.tax=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,lamp,crate}=MK;
const C={sky:['#1c1f2c','#222636','#292e40','#30364a','#383f55','#424960','#4f566e','#6a6f86','#8a8aa0'],
 cloud:['#6d7287','#5d6276','#4e5266','#404457'],tw:['#3a3f52','#30344a','#262a3c','#1c1f2e'],win:['#ffd43b','#fff2a8','#b08a20','#4a4e62'],
 g1:['#6a6e80','#5e6274','#535668','#474a5c','#3c3f50'],g2:['#5e6274','#535668','#474a5c','#3c3f50','#313443'],g3:['#535668','#474a5c','#3c3f50','#313443','#262836'],
 brick:['#9a6a5a','#7e5548','#644438','#4c342c','#33231e'],pave:['#c8cad6','#b0b2c0','#9698aa','#7a7c8e','#5a5c6c'],path:['#aeb0be','#9698a8','#7e8092','#666878','#4c4e5c'],
 iron:['#8a90a0','#5d6276','#3c4050','#262a36'],red:['#ff6b6b','#e03131','#a51d24','#6b1418'],steel:['#c8ccd8','#a2a8b8','#7c8294','#5a6072','#3c4050'],
 paper:['#f8f4e8','#ddd6c4','#b8b0a0'],coin:['#fff2a8','#ffd43b','#c99a1a','#7a5a10'],wood:['#8a6a4a','#6e5238','#523c28','#3a2a1c','#261a12'],
 cloth:['#4c6ef5','#3b5bdb','#2c46a8','#1e3070'],rain:['#a8b4d0','#7c88a8'],puddle:['#262a3a','#3a4058','#6a7494','#9aa4c4']};
const sp=sprs(),DX=0,DY=75; /* the jar scene's offset onto the map: tower and Taxman keep their jar spacing */

/* a skyline tower: a block with a stepped top and rows of windows, some lit */
function tower(G,x,w,h,b,sd){for(let j=0;j<h;j++)for(let i=0;i<w;i++){const y=b-j,top=j>=h-1&&(i===0||i===w-1);if(top)continue;const wi=i%3===1&&j%3===1&&j<h-2&&i<w-1;
 px(G,x+i,y,wi?(hs(i+sd,j)>.55?(hs(j,i+sd)>.8?C.win[1]:C.win[0]):C.win[3]):i===0?C.tw[1]:i===w-1?C.tw[3]:C.tw[2]);}
 if(hs(sd,5)>.5){px(G,x+Math.floor(w/2),b-h,C.tw[1]);px(G,x+Math.floor(w/2),b-h-1,C.tw[1]);px(G,x+Math.floor(w/2),b-h-2,C.red[1]);}}
/* a red post box with a domed top and a slot */
function postBox(G,x,y){ob(G);for(let j=0;j<9;j++){const w=j===0?3:j===1?5:5;for(let i=0;i<w;i++)px(G,x+i-(w===3?-1:0),y-8+j,j===8?C.red[3]:j===3?C.iron[3]:i===0?C.red[0]:i===w-1?C.red[2]:C.red[1]);}px(G,x+1,y-5,C.coin[1]);px(G,x+3,y-5,C.coin[1]);ol(G);}
/* a grey filing cabinet, drawers with handles, one drawer hanging open with forms in it */
function cabinet(G,x,y,open){ob(G);rect(G,x,y-11,7,12,(i,j)=>j===11?C.steel[4]:i===0?C.steel[1]:i===6?C.steel[3]:j%4===0?C.steel[3]:(i===3&&j%4===2)?C.steel[0]:C.steel[2]);ol(G);
 if(open){ob(G);rect(G,x+1,y-6,7,3,(i,j)=>j===0?C.paper[i%2]:i===6?C.steel[3]:C.steel[2]);ol(G);}}
/* a parking meter */
function meter(G,x,y){ob(G);rect(G,x,y-5,1,6,C.iron[1]);ol(G);ob(G);rect(G,x-1,y-9,3,4,(i,j)=>j===1&&i===1?C.coin[0]:j===0?C.steel[1]:i===2?C.steel[3]:C.steel[2]);ol(G);}
/* a wheelie bin stuffed with paper */
function bin(G,x,y){ob(G);rect(G,x,y-7,6,8,(i,j)=>j===0?C.iron[0]:i===0?'#3e6b4a':i===5?'#1e3a28':'#2c5238');ol(G);ob(G);for(const[a,b]of[[1,-9],[2,-10],[3,-9],[4,-9],[2,-8],[3,-8]])px(G,x+a,y+b,C.paper[(a+b)&1]);ol(G);}
/* a puddle on the pavement with a streak of lamplight in it */
function puddle(G,x,y,rx,ry){for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/ry)**2;if(d>1.05)continue;px(G,x+i,y+j,d>.72?C.puddle[2]:(i===-1||i===0)&&j<=0?C.puddle[3]:i===2&&j===0?C.win[2]:C.puddle[0]);}}
/* a bench under a little bus-stop roof */
function shelter(G,x,y){ob(G);rect(G,x,y-12,1,13,C.iron[1]);rect(G,x+13,y-12,1,13,C.iron[1]);ol(G);ob(G);rect(G,x-1,y-14,16,2,(i,j)=>j===0?C.cloth[0]:C.cloth[2]);ol(G);ob(G);rect(G,x+1,y-11,12,8,(i,j)=>j===0||i===0?'#7a8aa8':(i+j)%9===0?'#6a7a98':'#56627e');ol(G);ob(G);rect(G,x+2,y-3,10,1,C.wood[1]);rect(G,x+3,y-2,1,2,C.iron[2]);rect(G,x+10,y-2,1,2,C.iron[2]);ol(G);}

function world(){const G=cg();sky(G,C.sky,{pw:1.3});
 /* the skyline: towers of every height along the horizon, windows lit */
 for(let x=-2,k=0;x<W;k++){const w=5+Math.floor(hs(k,1)*5),h=8+Math.floor(hs(k,2)*14)+(k%4===2?8:0);tower(G,x,w,h,mT(x+2)+1,k*7);x+=w+(hs(k,3)>.6?1:0);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:6,tint:(x,y,z,col,v,d)=>{if(v<2)return null;const r=Math.floor(y/5),gx=(x+(r%2)*4)%8;return y%5===0||gx===0?C.g3[3]:(gx===1&&y%5===1&&d>.4)?C.g1[1]:null;}});
 wall(G,2,C.brick,{st:'brick',moss:['#556270','#46505c']});wall(G,4,C.brick,{st:'brick',moss:['#556270','#46505c']});
 lane(G,{p:C.path,f:C.pave,st:'flag'});
 /* the top terrace: a bus stop bench, a post box, parking meters and a lamp */
 postBox(G,66,53);meter(G,74,55);meter(G,80,56);lamp(G,88,55,C.iron,[C.win[1],C.win[0]]);cabinet(G,8,52,1);bin(G,16,53);puddle(G,46,50,5,1);puddle(G,84,44,4,1);
 crate(G,30,50,C.wood,'c');for(const[x,y]of[[33,43],[36,51],[60,47]])px(G,x,y,C.paper[0]);
 /* the middle terrace: a bank of filing cabinets, a lamp, a puddle and a fallen in-tray of forms */
 for(let i=0;i<3;i++)cabinet(G,70+i*8,96,i===1);lamp(G,12,98,C.iron,[C.win[1],C.win[0]]);bin(G,58,96);puddle(G,40,92,6,2);shelter(G,18,82);puddle(G,90,74,4,1);
 ob(G);rect(G,44,72,6,2,(i,j)=>j===0?C.wood[1]:C.wood[3]);ol(G);for(const[x,y]of[[43,74],[48,75],[51,73],[46,76]]){px(G,x,y,C.paper[0]);px(G,x+1,y,C.paper[1]);}
 /* the floor: coins dropped on the wet flags, a meter, a lamp and big puddles */
 meter(G,40,126);lamp(G,6,124,C.iron,[C.win[1],C.win[0]]);puddle(G,16,151,8,2);puddle(G,38,156,5,1);puddle(G,64,116,5,1);
 for(const[x,y]of[[30,154],[43,133],[20,140],[58,150]]){px(G,x,y,C.coin[1]);px(G,x+1,y,C.coin[2]);}
 return MK.cv(G);}
/* a kerb of wet flagstones across the front, a puddle in it catching the tower's light */
function fore(){const G=cg();for(let x=0;x<W;x++)for(let y=158;y<H;y++)px(G,x,y,y===158?C.pave[2]:C.pave[4]);for(let i=-6;i<=6;i++)px(G,74+i,159,Math.abs(i)<3?C.win[2]:C.puddle[1]);return MK.cv(G);}
const sign=signs({post:C.iron,board:C.wood,cloth:C.cloth,
 orn:G=>{rect(G,12,0,3,3,(i,j)=>i===1&&j===1?C.coin[0]:C.coin[1]);px(G,13,0,C.coin[0]);},
 born:G=>{rect(G,15,3,3,3,(i,j)=>i===1&&j===1?C.coin[0]:C.coin[1]);}});
/* the office's front steps (18 Dec, the user's second review): the jar cut the tower off at its floor, so three granite steps run across its foot */
const TST=(()=>{const G=cg(36,7);ob(G);for(let k=0;k<3;k++){const x0=4-k*2,x1=31+k*2,y0=k*2+1;for(let y=y0;y<y0+2;y++)for(let x=x0;x<=x1;x++)px(G,x,y,y===y0?C.pave[1]:(x+k)%6===0?C.pave[4]:C.pave[3]);}ol(G);return MK.cv(G);})();
const ato=boss({id:'B_tax',box:[46,24,56,62],at:[45,94],keep:[[56,40,92,80]],q:5,lay:['bg'],n:35,hx:48,bk:1}),
 man=boss({id:'B_tax',box:[6,57,24,24],at:[76,122],q:5,z:143,lay:['front'],n:26,hx:48,bk:1,key:'tx2'});
const FORM=[['aaaa','abba','aaaa','abba'],['.aaa','abba','aaaa','bba.'],['aaaa','abb.','aaaa','.bba']];

MAPS.tax={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,-.5,0],[2,10,-.3,50],[1,17,-.7,20]],C.cloud,sp,'tcl');
  /* lightning: one flash, then a second, every eleven seconds, on a whole cycle */
  {const u=t%11;if(u<.08||(u>.18&&u<.24))b.push({k:'lt',x:0,y:0,w:W,h:30,cv:sp('lt',W,30,G=>{for(let y=0;y<30;y++)for(let x=0;x<W;x++)if((x+y)%2===0&&y<mT(x))px(G,x,y,'#b8bcd8');})});}
  /* far windows switch on and off on whole cycles */
  for(let i=0;i<6;i++)if(Math.floor(t*.5+i*1.7)%4===0){const x=4+Math.floor(hs(i,8)*88),y=mT(x)-3-Math.floor(hs(i,9)*6);b.push({k:'wn',x,y,w:1,h:1,cv:sp('wn',1,1,G=>px(G,0,0,C.win[1]))});}
  /* rain: forty streaks falling and slanting, each wraps at the bottom edge */
  for(let i=0;i<40;i++){const v=55+hs(i,1)*25,span=H+12,y=Math.round(((t*v+hs(i,2)*span)%span))-8,x=Math.round(((hs(i,3)*(W+20)+y*.35)%(W+20))-10);b.push({k:'rn'+(i%2),x,y,w:2,h:4,cv:sp('rn'+(i%2),2,4,G=>{px(G,1,0,C.rain[1]);px(G,1,1,C.rain[i%2]);px(G,0,2,C.rain[i%2]);px(G,0,3,C.rain[0]);})});}
  /* ripples rings in the puddles on whole cycles */
  [[46,50],[40,92],[16,151],[64,116],[38,156],[84,44]].forEach(([x,y],i)=>{const f=Math.floor(t*4+i*3)%6;if(f<2)b.push({k:'rp'+f,x:x-2+((i*3)%3),y:y-1,w:5,h:3,cv:sp('rp'+f,5,3,G=>{if(f===0)px(G,2,1,C.puddle[3]);else{px(G,1,0,C.puddle[2]);px(G,3,0,C.puddle[2]);px(G,0,1,C.puddle[2]);px(G,4,1,C.puddle[2]);px(G,1,2,C.puddle[2]);px(G,3,2,C.puddle[2]);}})});});
  /* tax forms blowing along each terrace, wrapping only while off the map */
  [[48,.0,9],[70,1.1,-7],[118,2.2,6],[140,3.3,-11]].forEach(([y,ph,v],i)=>{const x=drift(t,v,4,ph*40),fr=Math.floor(t*6+i)%3,Y=Math.round(y+Math.sin(t*2.3+ph)*2);b.push({k:'fm'+fr,x,y:Y,w:4,h:4,cv:sp('fm'+fr,4,4,G=>grid(FORM[fr],{a:C.paper[0],b:C.paper[2]},G,0,0))});});
  /* the lamps flicker now and then */
  for(const[x,y,i]of[[89,43,0],[13,86,1],[7,112,2]]){const f=(Math.floor(t*9)+i*4)%23;if(f===0||f===2)b.push({k:'lf',x,y,w:3,h:4,cv:sp('lf',3,4,G=>rect(G,0,0,3,4,(a,c)=>a===1&&c>0&&c<3?C.win[3]:null))});}
  /* the ATO tower and the Taxman */
  b.push(ato.frame(t));b.push({k:'tst',x:50,y:136,w:36,h:7,cv:TST,z:142});b.push(man.frame(t));}};
};

/* ---------- The Clock's map (art/maps/clock-map.js, 18 Dec 2026): a clockmaker's town at midnight under a violet sky, a clock tower on the skyline, brass gears set into the terrace walls, cuckoo clocks and pocket watches.
 The Clock's owl hangs on a carved cuckoo-clock case at the boss stop, pendulum swinging, drawn by its own jar scene (FXS.B_clock) at its true size.
 The tower's hands sweep one full turn a minute, the gears turn by one tooth per cycle, the cuckoo pops out on a whole cycle: nothing visibly restarts. ---------- */
MPF.clock=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,lamp,leafTree}=MK;
const C={sky:['#17142c','#1c1834','#221d3e','#2a2448','#2f2b52','#3c355e','#4c426c','#62527e','#7d6494'],
 cloud:['#5c4e7a','#4c406a','#3e345a','#30284a'],far:['#2a2444','#221d38','#1a162c'],win:['#ffd43b','#fff2a8','#b08a20'],
 g1:['#4a5a6a','#41505e','#384654','#2f3c48','#26323c'],g2:['#41505e','#384654','#2f3c48','#26323c','#1e2830'],g3:['#384654','#2f3c48','#26323c','#1e2830','#161e26'],
 stone:['#a89cb8','#8a7ea0','#6e6486','#544c6a','#3a344c'],path:['#c8b48a','#a89470','#887658','#6a5a42','#4a3e2e'],flag:['#b8a88a','#9a8a70','#7c6e58','#5e5242','#40382c'],
 brass:['#fff2a8','#ffd43b','#d4a020','#9a7012','#5e420a'],wood:['#a8703a','#8a5a2c','#6a4420','#4c3016','#30200e'],face:['#fffaf0','#ece0c8','#c8b89a'],
 cloth:['#7d6494','#62527e','#4c426c','#3a3256'],leaf:['#6a8a5a','#4e6e44','#3a5434','#283c26'],red:['#ff6b6b','#e03131','#a51d24']};
const sp=sprs(),OX=60,OY=100,TX=48,TY=10,TR=7; /* the owl's spot; the clock tower's face */

/* a gear: a toothed brass wheel with spokes and a hub, turned by ph (0..1 of one tooth) */
function gear(G,cx,cy,r,n,ph,S){const a0=ph*2*Math.PI/n;for(let y=Math.floor(-r-2);y<=r+2;y++)for(let x=Math.floor(-r-2);x<=r+2;x++){const X=x+.5,Y=y+.5,d=Math.hypot(X,Y),a=Math.atan2(Y,X)-a0,tooth=Math.cos(a*n)>.2;
 if(d>r+(tooth?1.5:0))continue;const ring=d>r*.66,hub=d<Math.max(1.3,r*.3),spoke=d>0&&Math.abs(Math.sin(2*(a+a0*n/4)))*d<.75;if(!ring&&!hub&&!spoke)continue;
 const L=(-X*.6-Y*.8)/(d||1);px(G,cx+x,cy+y,hub&&d<.8?S[4]:ring?(d>r?(L>0?S[1]:S[2]):L>.35?S[0]:L>-.3?S[1]:S[2]):L>0?S[1]:S[2]);}}
/* a cuckoo-clock case: a carved wooden house with a steep roof, a leaf crest and a little door */
function caseHouse(G,x,y,w,h){ob(G);const id=G.n;for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(G,x+i,y-j,i===0?C.wood[1]:i===w-1?C.wood[3]:(j%6===0)?C.wood[3]:(i+j*3)%13===0?C.wood[3]:C.wood[2]);
 const rh=Math.round(w*.45);for(let j=0;j<rh;j++){const half=Math.round(w/2+2-j*(w/2+2)/rh);for(let i=-half;i<=half;i++)px(G,x+w/2+i-.5,y-h-j,j===0||Math.abs(i)>=half-1?C.wood[4]:Math.abs(i)>=half-3?C.wood[0]:C.wood[1]);}ol(G);
 ob(G);for(const s of[-1,1])for(let k=0;k<4;k++){px(G,x+w/2-.5+s*(2+k),y-h-rh-1+k,C.leaf[k%2]);px(G,x+w/2-.5+s*(2+k),y-h-rh+k,C.leaf[2]);}px(G,x+w/2-.5,y-h-rh-2,C.leaf[0]);ol(G);
 ob(G);rect(G,Math.round(x+w/2-2),y-h-rh+4,4,4,(i,j)=>i===0||j===0?C.wood[0]:C.wood[4]);ol(G);return id;}
/* a small cuckoo clock on a post: a peaked case, a round face, two pine-cone weights on chains */
function cuckoo(G,x,y){ob(G);rect(G,x+3,y-16,1,17,C.wood[3]);ol(G);ob(G);for(let j=0;j<8;j++)for(let i=0;i<7;i++)px(G,x+i,y-16-j,i===0?C.wood[1]:i===6?C.wood[3]:C.wood[2]);for(let j=0;j<4;j++)for(let i=-4+j;i<=4-j;i++)px(G,x+3+i,y-24-j,j===0?C.wood[4]:C.wood[1]);ol(G);
 ob(G);ball(G,x+3.5,y-19.5,2.2,2.2,[C.face[0],C.face[0],C.face[1],C.face[2]]);px(G,x+3,y-20,K);px(G,x+3,y-19,K);ol(G);ob(G);rect(G,x+2,y-26,3,2,K);ol(G);
 for(const i of[1,5]){for(let j=0;j<3;j++)px(G,x+i,y-15+j,C.brass[3]);ob(G);rect(G,x+i,y-12,1,2,C.brass[2]);ol(G);}}
/* a grandfather clock: a tall carved case, a face up top and a glass window for the pendulum */
function grandfather(G,x,y){ob(G);rect(G,x,y-21,7,22,(i,j)=>j===21||i===6?C.wood[4]:i===0?C.wood[1]:(j===8||j===18)?C.wood[3]:C.wood[2]);for(let i=-1;i<=7;i++)px(G,x+i,y-22,C.wood[3]);for(let i=1;i<=5;i++)px(G,x+i,y-23,C.wood[1]);px(G,x+3,y-24,C.brass[1]);ol(G);
 ob(G);ball(G,x+3.5,y-17.5,2.4,2.4,[C.face[0],C.face[0],C.face[1],C.face[2]]);px(G,x+3,y-18,K);px(G,x+4,y-17,K);ol(G);ob(G);rect(G,x+2,y-12,3,9,'#1e1830');ol(G);}
/* a pocket watch lying open on the ground, chain curled */
function watch(G,x,y){ob(G);ball(G,x,y,2.4,1.6,[C.brass[0],C.brass[1],C.brass[2],C.brass[3]]);ol(G);ob(G);px(G,x,y,C.face[0]);px(G,x-1,y,C.face[1]);px(G,x+1,y,C.face[1]);ol(G);for(let i=0;i<4;i++)px(G,x+3+i,y+(i%2),C.brass[2]);}

function world(){const G=cg();sky(G,C.sky,{lx:TX,ly:TY,lr:20,la:1.6});stars(G,26,['#9a8ab8','#fff2a8'],20,[TX,TY,11]);
 /* the skyline: gabled roofs with lit windows, and the clock tower rising in the middle */
 ridge(G,x=>2+vn(x/6,7)*2,C.far,{lit:1});
 for(let x=0,k=0;x<W;k++){const w=7+Math.floor(hs(k,1)*5),h=6+Math.floor(hs(k,2)*7),b=mT(x+3)+1;if(Math.abs(x+w/2-TX)<10){x+=w;continue;}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const wi=(i%3===1)&&(j===2||j===5)&&i<w-1;px(G,x+i,b-j,wi?(hs(k+i,j)>.45?C.win[0]:C.far[0]):i===0?C.far[0]:C.far[1]);}
  for(let j=0;j<Math.ceil(w/2);j++)for(let i=j;i<w-j;i++)px(G,x+i,b-h-j,C.far[2]);x+=w+(hs(k,3)>.5?1:0);}
 ob(G);for(let y=TY-TR-6;y<mT(TX)+2;y++)for(let i=-TR-2;i<=TR+2;i++){if(y<TY-TR-2&&Math.abs(i)>(y-(TY-TR-6))*2+0)continue;px(G,TX+i,y,Math.abs(i)===TR+2?C.stone[4]:i<-TR+1?C.stone[2]:i>TR-1?C.stone[4]:y<TY-TR-2?C.wood[3]:(y-TY)%5===0?C.stone[4]:C.stone[3]);}ol(G);
 ob(G);for(let y=-TR;y<=TR;y++)for(let x=-TR;x<=TR;x++){const d=Math.hypot(x,y);if(d>TR+.3)continue;px(G,TX+x,TY+y,d>TR-1?C.brass[2]:d>TR-1.8?C.brass[3]:C.face[d<TR*.5?0:1]);}
 for(let k=0;k<12;k++){const a=k*Math.PI/6,r=TR-2;px(G,TX+Math.round(Math.cos(a)*r),TY+Math.round(Math.sin(a)*r),k%3?C.face[2]:K);}ol(G);
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)px(G,TX+i*4,mT(TX)-3-j,j===0?C.win[1]:C.win[0]);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:6,tint:(x,y,z,col,v,d)=>vn(x/5+3,y/4)>.8&&d>.55?'#4c426c':null});
 wall(G,2,C.stone,{st:'block',moss:[C.brass[3],C.brass[4]]});wall(G,4,C.stone,{st:'block',moss:[C.brass[3],C.brass[4]]});
 lane(G,{p:C.path,f:C.flag,st:'cobble'});
 /* top terrace: a cuckoo clock on a post, a lamp, a tree, pocket watches */
 cuckoo(G,66,54);lamp(G,84,54,C.stone,[C.win[1],C.win[0]]);leafTree(G,12,52,9,C.leaf,[C.wood[1],C.wood[2],C.wood[3],C.wood[4]]);watch(G,40,50);watch(G,76,44);
 /* middle terrace: another cuckoo clock, a stack of clock faces, spare cogs */
 cuckoo(G,78,96);lamp(G,8,96,C.stone,[C.win[1],C.win[0]]);watch(G,52,74);watch(G,20,92);
 for(const[x,y,r]of[[90,70,3.5],[62,94,3],[34,80,3]]){ob(G);gear(G,x,y,r,7,0,C.brass);ol(G);}
 grandfather(G,24,96);
 /* the floor: the cuckoo case the owl hangs on, a fallen pendulum weight, more cogs */
 caseHouse(G,OX-3,OY+52,38,46);watch(G,22,150);watch(G,44,128);ob(G);gear(G,12,132,3.5,7,0,C.brass);ol(G);
 return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)if(x||y)px(G,13+x,2+y,C.brass[1]);px(G,13,2,C.face[0]);px(G,13,0,C.brass[0]);},
 born:G=>{for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)if(x||y)px(G,16+x,5+y,C.brass[1]);px(G,16,5,C.face[0]);}});
const owl=boss({id:'B_clock',box:[57,32,37,62],keep:[[66,40,86,80]],at:[OX-3,OY-2],lay:['front'],n:24,hx:48});
/* the gears set into the terrace walls: [x, y, radius, teeth, turn speed in teeth a second] */
const GEARS=[[30,62,5,8,1.5],[38,58,3,6,-2],[46,105,6,10,1],[55,102,3.5,6,-1.7],[16,107,4,7,1.2]];
const CUCK=[['..bb.','.bab.','bbbbc','.bb..'],['.bb..','bab..','bbbb.','.bb..']];

MAPS.clock={world,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,5,.4,10],[2,16,-.3,60],[1,22,.55,30]],C.cloud,sp,'ccl');
  /* stars twinkle on whole cycles */
  for(let i=0;i<4;i++)if(Math.floor(t*2+i*7)%9===0){const x=Math.floor(hs(i,3)*94)+1,y=Math.floor(hs(i,4)*20)+1;b.push({k:'tw',x:x-1,y:y-1,w:3,h:3,cv:sp('tw',3,3,G=>grid(['.a.','aba','.a.'],{a:'#9a8ab8',b:'#fff2a8'},G,0,0))});}
  /* the tower's hands: the minute hand sweeps once a minute, the hour hand once an hour, in sixty steps */
  {const m=Math.floor(t)%60,h=Math.floor(t/60)%60;b.push({k:'th'+m+'_'+h,x:TX-TR,y:TY-TR,w:TR*2+1,h:TR*2+1,cv:sp('th'+m+'_'+h,TR*2+1,TR*2+1,G=>{
   for(const[s,L,c]of[[h,TR-3.5,K],[m,TR-1.8,C.red[2]]]){const a=s*Math.PI/30-Math.PI/2;for(let k=0;k<=L*2;k++){const r=k/2;px(G,TR+Math.round(Math.cos(a)*r),TR+Math.round(Math.sin(a)*r),c);}}px(G,TR,TR,K);})});}
  /* the wall gears turn: one tooth per cycle, so the loop has no seam */
  GEARS.forEach(([x,y,r,n,v],i)=>{const f=((Math.floor(t*6*Math.abs(v)/2)%4)+4)%4,ph=(v>0?f:4-f)%4/4,s=Math.ceil(r+2);b.push({k:'gr'+i+'_'+ph,x:x-s,y:y-s,w:s*2+1,h:s*2+1,cv:sp('gr'+i+'_'+ph,s*2+1,s*2+1,G=>{G.n=1;gear(G,s,s,r,n,ph,C.brass);ol(G,1);})});});
  /* the cuckoo on the top terrace clock pops out every twelve seconds and calls twice */
  {const u=t%12;if(u<1.6){const fr=Math.floor(u*5)%2;b.push({k:'ck'+fr,x:66,y:25,w:5,h:4,cv:sp('ck'+fr,5,4,G=>grid(CUCK[fr],{a:K,b:'#e8d8b0',c:C.brass[1]},G,0,0))});}}
  /* fireflies over the town, wrapping only off the map */
  for(let i=0;i<6;i++){const x=drift(t,(i%2?1:-1)*(1.5+i*.3),1,i*31),y=Math.round(40+hs(i,5)*110+Math.sin(t*.9+i)*3);if(Math.floor(t*3+i)%5)b.push({k:'ff',x,y,w:1,h:1,cv:sp('ff',1,1,G=>px(G,0,0,C.win[1]))});}
  /* the grandfather clock's pendulum swings once every two seconds */
  {const sw=Math.round(Math.sin(t*Math.PI)*1);b.push({k:'gp'+sw,x:25+sw,y:84,w:3,h:9,cv:sp('gp'+sw,3,9,G=>{for(let j=0;j<6;j++)px(G,1,j,C.brass[3]);ball(G,1.5,7,1.4,1.4,[C.brass[0],C.brass[1],C.brass[2],C.brass[3]]);})});}
  /* the owl clock */
  b.push(owl.frame(t));}};
};

/* ---------- The Gambler's map (art/maps/gamble-map.js, 18 Dec 2026): a casino strip at night, a red carpet through green felt terraces, casino fronts with bulb-lit marquees, giant dice, chip stacks, cards and a roulette wheel.
 The Gambler, the slot machine with arms, glares from the boss stop, drawn by its own jar scene (FXS.B_gamble) at its true size.
 Marquee bulbs chase on whole cycles, searchlights sweep and swing back, the roulette wheel turns a whole number of pockets a loop, clouds wrap only off the map: nothing visibly restarts. ---------- */
MPF.gamble=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,lamp}=MK;
const C={sky:['#0e0820','#140a2a','#1c0e34','#26123e','#321648','#401a50','#521e58','#6a265e','#883462'],
 cloud:['#5a2a6a','#4a225a','#3a1a4a','#2c143a'],city:['#2a1640','#221236','#1a0e2c'],
 g1:['#2f7a52','#286a46','#215a3c','#1a4a30','#123a24'],g2:['#286a46','#215a3c','#1a4a30','#123a24','#0c2c1a'],g3:['#215a3c','#1a4a30','#123a24','#0c2c1a','#081e12'],
 wood:['#c47a48','#a05e36','#7c4628','#5a321c','#3a1e10'],gold:['#fff2a8','#ffd43b','#e0a820','#a87412','#6a4808'],
 carpet:['#e8505e','#c83848','#a02a3a','#781e2c','#4e121c'],red:['#ff6b6b','#e03131','#a51d24','#6b1418'],ink:['#3a3448','#26202e','#16121c'],
 card:['#fffaf0','#e8e0d0','#c0b8a8'],chip:{r:['#ff8a8a','#e03131','#8a1a1a'],b:['#7aa2ff','#3b5bdb','#1e3070'],k:['#6a6478','#3a3448','#1a1620'],w:['#ffffff','#d8d8e0','#9a9aa8']},
 bulb:['#fff8d0','#ffe066','#7a5a20'],neon:['#ff8ad8','#ff3fb4','#a01a74'],neon2:['#8af0ff','#3fd0ff','#1a7aa0'],cloth:['#e03131','#b02028','#801820','#501018']};
const sp=sprs();
/* a casino front: a facade of w by h on its baseline y, pillars, a gold door, lit windows, a marquee board over the door (its bulbs are drawn by fx) */
function casino(G,x,y,w,h,wall2){ob(G);rect(G,x,y-h+1,w,h,(i,j)=>i===0?wall2[0]:i===w-1?wall2[3]:j===0?wall2[0]:j===h-1?wall2[3]:(i%6===1&&j>3)?wall2[3]:wall2[1]);
 for(let i=2;i<w-2;i+=6)for(let j=5;j<h-8;j+=5){const lit=hs(i+x,j)>.35;rect(G,x+i+1,y-h+1+j,3,3,(a,b)=>lit?(b===0?C.gold[1]:C.gold[2]):C.ink[1]);}ol(G);
 ob(G);const dx=x+(w>>1)-3;rect(G,dx,y-7,7,8,(i,j)=>j===0?C.gold[1]:i===0||i===6?C.gold[2]:i===3?C.gold[3]:j<3?'#3a1a10':'#2a120a');ol(G);
 ob(G);rect(G,x-1,y-h-2,w+2,3,(i,j)=>j===0?C.wood[0]:j===2?C.wood[3]:C.wood[1]);ol(G);}
/* a die lying on the ground, s cells across, its top face lit; face n pips */
function die(G,x,y,s,n){ob(G);const tp=Math.max(2,s>>1);
 for(let r=1;r<=tp;r++)for(let i=0;i<s;i++)px(G,x+r+i,y-s+1-r,r===tp?C.card[0]:C.card[1]);
 for(let c=0;c<tp;c++)for(let Y=y-s+1-c-1;Y<=y-c-1;Y++)px(G,x+s+c,Y,C.card[2]);
 rect(G,x,y-s+1,s,s,(i,j)=>i===0||j===0?C.card[0]:C.card[1]);
 const P={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.2],[.75,.2],[.25,.5],[.75,.5],[.25,.8],[.75,.8]]}[n];
 for(const[u,v]of P)px(G,x+Math.round(u*(s-1)),y-s+1+Math.round(v*(s-1)),n===1?C.red[1]:C.ink[1]);ol(G);}
/* a stack of n chips of colour c */
function chips(G,x,y,n,c){ob(G);for(let k=0;k<n;k++){const Y=y-k*2;for(let i=0;i<5;i++){px(G,x+i,Y,i===0?c[1]:c[2]);px(G,x+i,Y-1,(i+k)%2?c[0]:C.chip.w[0]);}}for(let i=1;i<4;i++)px(G,x+i,y-n*2,c[0]);ol(G);}
/* a playing card lying flat, a suit pip in the corner and the centre */
function card(G,x,y,red,flip){ob(G);rect(G,x,y,flip?7:5,flip?5:7,(i,j)=>i===0||j===0?C.card[0]:C.card[1]);const cx=x+(flip?3:2),cy=y+(flip?2:3),c=red?C.red[1]:C.ink[1];px(G,cx,cy,c);px(G,cx-1,cy,c);px(G,cx+1,cy,c);px(G,cx,cy+1,c);px(G,x+1,y+1,c);ol(G);}
/* the roulette table: a felt oval on legs, the wheel's bowl (the turning ring is a sprite) */
function roulette(G,x,y){ob(G);ball(G,x,y,11,5,['#3a8a5a','#2f7a4e','#256a42','#1a5232','#103a22']);ol(G);ob(G);for(let i=-11;i<=11;i++)px(G,x+i,y+5,C.wood[2]);rect(G,x-9,y+5,1,4,C.wood[3]);rect(G,x+9,y+5,1,4,C.wood[3]);ol(G);
 ob(G);ball(G,x-4,y-1,5,2.6,[C.wood[0],C.wood[1],C.wood[2],C.wood[3],C.wood[4]]);ol(G);for(let i=1;i<8;i++){px(G,x+1+i,y-1,i%2?C.gold[1]:C.card[1]);}rect(G,x+2,y+1,7,1,C.gold[2]);}
/* a neon suit sign on a pole: k 0 heart 1 spade */
const SUIT=[['.aa.aa.','aaaaaaa','aaaaaaa','.aaaaa.','..aaa..','...a...'],['...a...','..aaa..','.aaaaa.','aaaaaaa','.aa.aa.','...a...','..aaa..']];
function world(){const G=cg();sky(G,C.sky,{pw:1.2,lx:48,ly:44,lr:40,la:1.3});MK.stars(G,14,['#8a6aa8','#fff2a8'],14);
 /* a far skyline of casino towers, some windows lit */
 for(let x=-1,k=0;x<W;k++){const w=4+Math.floor(hs(k,1)*5),h=6+Math.floor(hs(k,2)*11)+(k%5===3?7:0),b=mT(x+2)+1;for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(G,x+i,b-j,(i%2===1&&j%2===1&&j<h-1&&hs(i+k*9,j)>.55)?(hs(j,k)>.5?'#ffd43b':'#ff8ad8'):i===0?C.city[0]:C.city[1]);x+=w+(hs(k,3)>.5?1:0);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:7,tint:(x,y,z,col,v,d)=>v>=1&&v<=3&&(x*3+y*5)%23===0?C.gold[3]:null});
 wall(G,2,C.wood,{st:'plank',moss:[C.gold[2],C.gold[3]]});wall(G,4,C.wood,{st:'plank',moss:[C.gold[2],C.gold[3]]});
 /* gold studs along the wall tops */
 for(let x=1;x<W;x+=4){px(G,x,mEA(x)+1,C.gold[1]);px(G,x,mEB(x)+1,C.gold[1]);}
 lane(G,{p:C.carpet,f:C.gold,st:'sand',stp:C.carpet});
 /* the top terrace: two casino fronts, a neon heart, chip stacks */
 casino(G,66,52,22,17,['#7a2a52','#601e42','#4a1632','#341022']);casino(G,4,46,14,12,['#2a4a7a','#1e3a62','#162c4c','#0e1e36']);
 ob(G);rect(G,90,53-14,1,14,C.ink[0]);ol(G);
 chips(G,58,50,3,C.chip.r);chips(G,92,58,2,C.chip.b);card(G,40,46,1,1);card(G,20,52,0,0);die(G,30,56,5,5);
 /* the middle terrace: the roulette table, a giant die, chip stacks, cards */
 roulette(G,80,86);die(G,12,82,8,3);die(G,24,80,5,6);lamp(G,44,78,C.ink,[C.gold[0],C.gold[1]]);lamp(G,62,99,C.ink,[C.gold[0],C.gold[1]]);chips(G,66,98,4,C.chip.k);chips(G,72,98,2,C.chip.r);card(G,46,94,1,0);card(G,6,96,0,1);
 /* the floor, left of the Gambler: a spilled stack, cards */
 chips(G,6,130,5,C.chip.b);chips(G,12,134,3,C.chip.r);card(G,4,144,1,1);die(G,8,156,6,1);
 return MK.cv(G);}
function fore(){const G=cg();card(G,40,154,0,1);chips(G,52,158,2,C.chip.w);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood.concat(C.gold[4]),cloth:C.cloth,
 orn:G=>{px(G,13,0,C.red[1]);px(G,12,1,C.red[1]);px(G,13,1,C.red[0]);px(G,14,1,C.red[1]);px(G,13,2,C.red[2]);},
 born:G=>{for(let i=-1;i<=1;i++)px(G,16+i,4,C.gold[1]);px(G,16,3,C.gold[0]);px(G,16,5,C.gold[2]);}});
/* the Gambler breaks up through the felt (18 Dec, the user's review: a slot machine has no business falling from the sky). The jar stands it on the jar's floor, so its foot is a straight line:
   on the map that line stays sunk in the heap of earth it has broken out of. Its left arm is drawn whole (the jar reaches 16 cells left of the jar) */
const GY=146,GM=MK.mound(84,14,[C.g1[0],C.wood[1],C.wood[2],C.wood[3],C.wood[4]],['#b8b0a0','#7e786e','#4e4a44'],5,{fl:.3}),gam=boss({id:'B_gamble',box:[-17,13,114,72],at:[2,95],z:140,mask:(x,y)=>x>=7&&x<91&&y>GY-12+GM.top[x-7]+1,enc:{k:'rise',dur:1.5,shake:1,clip:x=>x>=7&&x<91?GY-12+GM.top[x-7]+1:GY+6},keep:[[10,30,80,80]],q:5,lay:['bg','front'],n:24,hx:48,bk:1});
/* bulb rows: [x, y, length, vertical] */
const BULB=[[65,33,24,0],[65,33,20,1],[88,33,20,1],[3,32,16,0]];
MAPS.gamble={world,fore,sign,
 fx(b,t,P,st){
  /* searchlights: two beams swinging slowly from behind the skyline (a sine, so they swing back with no jump) */
  for(const[sx,ph,c]of[[22,0,0],[76,2.1,1]]){const a=Math.round((Math.sin(t*.35+ph)*.5)*8)/8,k='sl'+c+'_'+a;
   b.push({k,x:sx-14,y:0,w:28,h:31,bk:1,cv:sp(k,28,31,G=>{for(let j=0;j<31;j++){const cx=14+a*(31-j)*.9,hw=.6+(31-j)*.12;for(let i=Math.floor(cx-hw);i<=Math.ceil(cx+hw);i++){if(by(i,j)>.12+.5*(j/31))continue;px(G,i,j,Math.abs(i-cx)<hw*.4?'#8a7ab8':'#5e4e8e');}}})});}
  clouds(b,t,[[2,5,.35,10],[1,13,.22,60],[0,20,.5,30]],C.cloud,sp,'gcl');
  /* marquee bulbs: every third lit, the lit set steps along three times a second (a 3-step cycle) */
  const ph=Math.floor(t*3)%3;b.push({k:'mq'+ph,x:0,y:0,w:W,h:60,cv:sp('mq'+ph,W,60,G=>{for(const[x,y,n,v]of BULB)for(let i=0;i<n;i+=2){const X=v?x:x+i,Y=v?y+i:y;px(G,X,Y,((i>>1)+ph)%3===0?C.bulb[0]:C.bulb[2]);}})});
  /* the neon heart buzzes: off for a beat every 5 s */
  const on=(t%5)>.25&&!((t%5)>.5&&(t%5)<.62);b.push({k:'nh'+on,x:87,y:32,w:7,h:6,cv:sp('nh'+on,7,6,G=>grid(SUIT[0],{a:on?C.neon[1]:C.neon[2]},G,0,0))});
  b.push({k:'ns',x:6,y:22,w:7,h:7,cv:sp('ns',7,7,G=>grid(SUIT[1],{a:C.neon2[1]},G,0,0))});
  /* the roulette ring turns a pocket every 1/6 s; 8 pockets, so a whole turn every 4/3 s */
  const rp=Math.floor(t*6)%8;b.push({k:'rr'+rp,x:71,y:83,w:10,h:5,cv:sp('rr'+rp,10,5,G=>{for(let a=0;a<16;a++){const u=a/16*Math.PI*2+rp/8*Math.PI*2/2,X=Math.round(5+Math.cos(u)*4.4),Y=Math.round(2+Math.sin(u)*2);px(G,X,Y,a%2?C.red[1]:C.ink[1]);}px(G,5,2,C.gold[1]);})});
  /* glints hop across the chip stacks and dice */
  [[59,44],[93,54],[67,90],[13,120],[7,120],[30,47],[24,73]].forEach(([x,y],i)=>{const u=(t*.7+i*.37)%1;if(u<.12)b.push({k:'gl'+(u<.06?0:1),x:x-1,y:y-1,w:3,h:3,cv:sp('gl'+(u<.06?0:1),3,3,G=>{px(G,1,1,'#ffffff');if(u<.06){px(G,0,1,C.gold[0]);px(G,2,1,C.gold[0]);px(G,1,0,C.gold[0]);px(G,1,2,C.gold[0]);}})});});
  {const f=gam.frame(t);if(f){b.push(f);b.push({k:'gmd',x:7,y:GY-12,w:84,h:14,cv:GM,z:146});}MK.burst(b,MK.ST.ea,10,GY-6,76,[C.wood[2],C.wood[3],C.g1[1],'#a8a090'],146.2,{n:26});}}};
};

/* ---------- The Miser's map (art/maps/miser-map.js, 18 Dec 2026): the goblin hoard deep underground, a cave roof of dripping stalactites, gold veins in the rock, heaps of coins, open chests, money sacks and torches.
 The goblin king and his hoarders sit on their pile at the boss stop, drawn by their own jar scene (FXS.B_miser) at their true size.
 Torches flicker on 3-frame cycles, drips fall on whole periods, glints hop on fixed timings: nothing visibly restarts. ---------- */
MPF.miser=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,boss,rock}=MK;
const C={sky:['#0a0608','#100a0c','#160e10','#1c1214','#221618','#2a1a1a','#32201c','#3c261e','#4a2e20'],
 roof:['#4a3a30','#3a2c24','#2a1e18','#1c1410'],vein:['#ffe066','#d8a828'],
 g1:['#7a5e40','#6a5036','#5a442e','#4a3826','#3a2c1e'],g2:['#6a5036','#5a442e','#4a3826','#3a2c1e','#2c2016'],g3:['#5a442e','#4a3826','#3a2c1e','#2c2016','#1e160e'],
 stone:['#9a8a78','#7e705e','#645848','#4a4034','#302a22'],gold:['#fff2a8','#ffd43b','#e0a820','#a87412','#6a4808'],wood:['#a0703e','#7e562e','#5e4020','#402a14','#281a0c'],
 sack:['#d8c08a','#b89a64','#8e7448','#62502e'],gem:['#8aff8a','#3fd04a','#1a7a24'],ruby:['#ff8a8a','#e03131','#7a1418'],iron:['#8a8a98','#5e5e6c','#3a3a46'],
 fire:['#fff6c0','#ffd43b','#ff8a20','#d84a10'],glow:['#5a3a1e','#4a2e18'],cloth:['#3fa04a','#2f803a','#20602a','#14401c'],drip:['#7aa0c0','#a8c8e0']};
const sp=sprs();
/* a heap of coins: a dome of gold, coin rims dithered in, a few coins standing on edge */
function heap(G,x,y,rx,ry){ob(G);ball(G,x,y,rx,ry,C.gold);const id=G.n;for(let j=-ry;j<=0;j++)for(let i=-rx;i<=rx;i++)if(own(G,x+i,y+j,id)&&hs(i+x,j)>.8)px(G,x+i,y+j,hs(j,i+x)>.5?C.gold[3]:C.gold[0]);
 for(let k=0;k<3;k++){const X=Math.round(x+(hs(x,k)-.5)*rx*1.6);px(G,X,y+1,C.gold[1]);px(G,X+1,y+1,C.gold[2]);}ol(G,id);}
/* an open chest brimming with gold, a gem on top */
function chest(G,x,y){ob(G);rect(G,x,y-6,11,7,(i,j)=>j===0?C.wood[0]:i===0||i===10?C.iron[1]:j===3?C.iron[1]:j===6?C.wood[3]:C.wood[1+(i+j)%2]);px(G,x+5,y-3,C.gold[1]);px(G,x+5,y-2,C.gold[3]);ol(G);
 ob(G);ball(G,x+5.5,y-7,5,2.4,C.gold);ol(G);ob(G);rect(G,x,y-13,11,5,(i,j)=>j===0?C.wood[0]:i===0||i===10?C.iron[1]:j===4?C.wood[3]:C.wood[2]);ol(G);px(G,x+4,y-9,C.ruby[1]);px(G,x+7,y-8,C.gem[1]);}
/* a money sack tied at the neck, a coin sign stitched on */
function sack(G,x,y,r){ob(G);ball(G,x,y-r,r,r*1.05,C.sack);const id=G.n;rect(G,x-1,y-2*r-1,3,2,C.sack[1]);px(G,x-1,y-2*r-2,C.sack[0]);px(G,x+1,y-2*r-2,C.sack[0]);rect(G,x-1,y-2*r+1,3,1,C.wood[2]);
 px(G,x,y-r,C.gold[2]);px(G,x,y-r-1,C.gold[2]);px(G,x,y-r+1,C.gold[2]);px(G,x-1,y-r-1,C.gold[2]);px(G,x+1,y-r+1,C.gold[2]);ol(G,id);}
/* a torch on a post, a bowl for the flame (the flame is a sprite) */
function torch(G,x,y){ob(G);rect(G,x,y-9,1,10,(i,j)=>j===9?C.wood[3]:C.wood[1]);rect(G,x-1,y-11,3,2,(i,j)=>j===0?C.iron[0]:C.iron[2]);ol(G);}
/* a goblet and a little crown lying in the gold */
function goblet(G,x,y){ob(G);rect(G,x-1,y-5,3,2,(i,j)=>i===0?C.gold[0]:C.gold[2]);px(G,x,y-3,C.gold[2]);px(G,x,y-2,C.gold[3]);rect(G,x-1,y-1,3,1,C.gold[2]);px(G,x,y-5,C.ruby[1]);ol(G);}
function crown(G,x,y){ob(G);rect(G,x,y-2,6,3,(i,j)=>j===2?C.gold[3]:C.gold[1]);for(const i of[0,2,5])px(G,x+i,y-3,C.gold[0]);px(G,x+2,y-1,C.ruby[1]);ol(G);}
const FLM=[['..a..','.aba.','.bcb.','abcba','.bdb.'],['.a...','.ab..','abcb.','.bcba','.bdb.'],['...a.','..ba.','.bcba','abcb.','.bdb.']];
function world(){const G=cg();sky(G,C.sky,{pw:1,lx:48,ly:40,lr:46,la:1.2});
 /* the cave roof: a ragged band of rock and hanging stalactites, gold veins glinting */
 const RD=x=>3+Math.round(vn(x/6,1)*4);for(let x=0;x<W;x++){const d=RD(x);for(let y=0;y<d;y++)px(G,x,y,y===d-1?C.roof[0]:C.roof[2-(y>d-3?1:0)]);if(hs(x,3)>.88)px(G,x,1+Math.floor(hs(x,4)*2),C.vein[hs(x,5)>.5?0:1]);}
 for(let k=0;k<11;k++){const x=4+Math.floor(k*8.6+hs(k,7)*5),d=RD(x),st=4+Math.floor(hs(k,8)*8),w0=1+Math.floor(hs(k,9)*2);ob(G);for(let j=0;j<st;j++){const w=Math.round(w0*(1-j/st));for(let i=-w;i<=w;i++)px(G,x+i,d+j,i<0?C.roof[0]:i>0?C.roof[2]:C.roof[1]);}ol(G);}
 /* the back wall of the cavern: a rock ridge with gold seams */
 ridge(G,x=>4+vn(x/7,3)*6,[C.roof[0],C.roof[1],C.roof[2]],{lit:2,dn:2});
 for(let x=2;x<W;x+=3){const y=mT(x)-2-Math.floor(hs(x,9)*5);if(hs(x,10)>.6){px(G,x,y,C.vein[1]);if(hs(x,11)>.5)px(G,x+1,y-1,C.vein[0]);}}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:6,tint:(x,y,z,col,v,d)=>(hs(x,y)>.993)?C.gold[1]:(hs(x+1,y)>.985&&v>=2)?C.gold[3]:null});
 wall(G,2,C.stone,{st:'block',moss:[C.gold[2],C.gold[3]]});wall(G,4,C.stone,{st:'block',moss:[C.gold[2],C.gold[3]]});
 lane(G,{p:C.g1.map((c,i)=>C.g1[Math.min(4,i)]),f:C.stone,st:'cobble'});
 /* the top terrace: a coin heap, chests, sacks, torches */
 heap(G,80,51,10,6);chest(G,66,54);sack(G,92,57,3);sack(G,58,50,2);torch(G,72,44);torch(G,10,44);heap(G,14,52,6,3);crown(G,36,49);goblet(G,44,46);
 rock(G,4,57,3,2,C.stone);rock(G,90,44,3,2,C.stone);
 /* the middle terrace: a big heap, a chest, sacks, a torch, scattered coins */
 heap(G,78,93,13,8);chest(G,8,80);sack(G,22,82,3);sack(G,28,84,2);torch(G,40,78);torch(G,86,80);goblet(G,66,98);crown(G,10,96);
 for(let k=0;k<24;k++){const x=Math.floor(hs(k,21)*94)+1,y=72+Math.floor(hs(k,22)*28);if(mpd(x,y)>3.5&&zz(x,y)===3)px(G,x,y,C.gold[k%3?2:1]);}
 /* the floor round the hoard */
 heap(G,12,124,9,4);sack(G,6,140,3);for(let k=0;k<20;k++){const x=Math.floor(hs(k,31)*94)+1,y=114+Math.floor(hs(k,32)*44);if(mpd(x,y)>3.5)px(G,x,y,C.gold[k%3?2:1]);}
 return MK.cv(G);}
const zz=MK.zz;
function fore(){const G=cg();heap(G,46,160,8,3);goblet(G,58,159);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,1,C.gold[1]);px(G,12,1,C.gold[2]);px(G,14,1,C.gold[2]);px(G,13,0,C.gold[0]);px(G,13,2,C.gold[3]);},
 born:G=>{for(const i of[-2,0,2])px(G,16+i,3,C.gold[0]);for(let i=-2;i<=2;i++)px(G,16+i,4,C.gold[1]);}});
/* The Miser does not sit on the open floor any more (18 Dec, second pass): his hoard is in a cave behind the boss stop. While you walk, only his eyes glint in its dark mouth.
   At the stop he looms out of the dark (crown to chest; below that the cave's black swallows him in a dither, so nothing is cut), and four of his goblins
   run out, hoist you over their heads and carry you inside. The fight starts in his cave. */
const CVX=68,CVW=58,CVH=42,CMW=46,CMH=30,CVY=147-CVH+1,CV=MK.cave(CVW,CVH,CMW,CMH,C.stone,['#060404','#120c0a'],7);
const inMouth=(x,y)=>{const u=(x-CVX)/(CMW/2),v=(y-147)/CMH;return u*u+v*v<=1;};
const mis=boss({id:'B_miser',box:[22,31,54,32],q:5,at:[CVX-22,CVY+CVH-CMH+1],lay:['bg','front'],n:46,hx:48,z:146.05,
 mask:(x,y)=>!inMouth(x,y)||by(x,y)<Math.max(0,Math.min(1,(y-139)/8)),enc:{k:'fade',dur:.9}});
/* a goblin of his: 9 wide, two running frames and one with its arms up under a load */
const GOB=[['.a.....a.','.aGGGGGa.','aGGGGGGGa','..GyGyG..','..GGGGG..','..GwwwG..','.PPPPPPP.','..PPPPP..','..f...f..'],
 ['.a.....a.','.aGGGGGa.','aGGGGGGGa','..GyGyG..','..GGGGG..','..GwwwG..','.PPPPPPP.','..PPPPP..','...f.f...'],
 ['Ga.....aG','GaGGGGGaG','GGGGGGGGG','..GyGyG..','..GGGGG..','..GwwwG..','.PPPPPPP.','..PPPPP..','..f...f..']];
const gob=(f,d)=>sp('gob'+f+d,9,9,G=>{ob(G);grid(GOB[f].map(r=>d<0?r.split('').reverse().join(''):r),{a:'#4e8a26',G:'#78b83c',y:'#ffe066',w:'#f0e8d0',P:'#5a3a7a',f:'#3a2a20'},G,0,0);ol(G);});
const PSX=46,GT=[[-8,1],[-4,-1],[3,-1],[7,1]],lerp=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u));
/* the goblins' run (0.9 to 1.6 s), the lift (to 2 s), the carry into the mouth (to 3.1 s); the player is hidden after */
function plMiser(ea){if(ea<1.6)return null;if(ea>=3.1)return{hide:1};const up=Math.round(lerp(0,-5,(ea-1.6)/.4)),c=(ea-2)/1.1;return{dx:Math.round(lerp(0,CVX-PSX,c)),dy:up+Math.round(lerp(0,-7,c))};}
function goblins(b,ea){if(ea<.9||ea>=3.1)return;const c=(ea-2)/1.1;
 GT.forEach(([ox,oy],i)=>{const run=(ea-.9-i*.06)/.7;if(run<0)return;const x0=CVX-4+i*2,y0=144,x1=PSX+ox,y1=147+oy;
  let x=Math.round(lerp(x0,x1,run)+lerp(0,CVX-PSX,c)),y=Math.round(lerp(y0,y1,run)+lerp(0,-7,c)),f=run<1?(Math.floor(ea*10)%2):ea<1.6?0:2;if(f===2)y+=Math.round(lerp(0,-1,(ea-1.6)/.4));
  const d=run<1?(x1<x0?-1:1):1,o={k:'gob'+f+d,x:x-4,y:y-8,w:9,h:9,cv:gob(f,d),z:oy>0?147.7:146.3};
  if(c>.55){const v=Math.min(1,(c-.55)/.45),kk='gobf'+f+d+'|'+Math.round(v*8);o.k=kk;o.cv=sp(kk,9,9,G=>{const src=gob(f,d).getContext('2d').getImageData(0,0,9,9).data;for(let j=0;j<9;j++)for(let a=0;a<9;a++){const q=(j*9+a)*4;if(!src[q+3]||by(a+3,j+5)<v)continue;px(G,a,j,'#'+[0,1,2].map(n=>src[q+n].toString(16).padStart(2,'0')).join(''));}});}
  b.push(o);});}
const TOR=[[72,44],[10,44],[40,78],[86,80]],DRIP=[[4+Math.floor(2*8.6+hs(2,7)*5),12],[4+Math.floor(6*8.6+hs(6,7)*5),12],[4+Math.floor(9*8.6+hs(9,7)*5),12]];
MAPS.miser={world,fore,sign,pl:plMiser,
 fx(b,t,P,st){const ea=MK.ST.ea;
  b.push({k:'mcave',x:CVX-(CVW-1)/2,y:CVY,w:CVW,h:CVH,cv:CV,z:146});
  /* before the stop: two eyes in the dark that blink every 5 s */
  if(!(ea>=0)&&(t%5)>.25)for(const ex of[-7,5])b.push({k:'meye',x:CVX+ex,y:CVY+21,w:3,h:2,cv:sp('meye',3,2,G=>{px(G,0,0,'#d8a828');px(G,1,0,'#ffe066');px(G,2,0,'#ffe066');px(G,1,1,'#a87412');px(G,2,1,'#d8a828');}),z:146.1});
  if(ea>=0)goblins(b,ea);
  /* torch glow and flames, each on its own 3-frame cycle */
  TOR.forEach(([x,y],i)=>{const f=(Math.floor(t*8)+i)%3;b.push({k:'tg',x:x-5,y:y-17,w:11,h:11,bk:1,cv:sp('tg',11,11,G=>{for(let j=0;j<11;j++)for(let a=0;a<11;a++){const d=Math.hypot(a-5,j-5);if(d<5.5&&by(a,j)<(5.5-d)/5.5*.55)px(G,a,j,C.glow[0]);}})});
   b.push({k:'fl'+f,x:x-2,y:y-16,w:5,h:5,cv:sp('fl'+f,5,5,G=>grid(FLM[f],{a:C.fire[3],b:C.fire[2],c:C.fire[1],d:C.fire[0]},G,0,0))});});
  /* drips fall from stalactite tips, each every 2.5 s */
  DRIP.forEach(([x,y0],i)=>{const u=(t/2.5+i*.37)%1,y=Math.round(y0+u*u*40);if(u<.8&&y<mT(x)-1)b.push({k:'dr',x,y,w:1,h:2,cv:sp('dr',1,2,G=>{px(G,0,0,C.drip[1]);px(G,0,1,C.drip[0]);})});});
  /* glints hop across the gold */
  [[78,48],[84,50],[66,47],[74,89],[86,90],[12,121],[16,49],[46,157],[70,92]].forEach(([x,y],i)=>{const u=(t*.6+i*.29)%1;if(u<.14){const f=u<.07?0:1;b.push({k:'gx'+f,x:x-1,y:y-1,w:3,h:3,cv:sp('gx'+f,3,3,G=>{px(G,1,1,'#ffffff');if(!f){px(G,0,1,C.gold[0]);px(G,2,1,C.gold[0]);px(G,1,0,C.gold[0]);px(G,1,2,C.gold[0]);}})});}});
  if(ea>=0)b.push(mis.frame(t));}};
};

/* ---------- Cold Snap's map (art/maps/ice-map.js, 18 Dec 2026): a frozen tundra under the aurora, snow-laden pines, a frozen pond, icicles hanging off the terrace walls and a path trodden through the snow.
 The ice mountain with its glaring face fills the boss stop, drawn by its own jar scene (FXS.B_ice) at its true size.
 Snow falls and wraps off the bottom, the aurora ripples on a whole cycle, glints and breath puffs run on fixed timings: nothing visibly restarts. ---------- */
MPF.ice=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,boss,rock}=MK;
const C={sky:['#060c1e','#0a1228','#0e1832','#12203c','#182a48','#203654','#2a4460','#38546c','#4a6678'],
 au:['#3affb0','#2ad09a','#5a9aff','#9a6aff'],far:['#c8dcec','#9ab4cc','#6a86a2'],
 g1:['#f4faff','#dceaf6','#c2d6ea','#a6bed8','#8aa4c4'],g2:['#e8f2fc','#cfe0f0','#b4cae2','#98b2d0','#7c98ba'],g3:['#dceaf6','#c2d6ea','#a6bed8','#8aa4c4','#6e88aa'],
 ice:['#e8f8ff','#b8e4f8','#86c6e8','#5aa0cc','#3a78a8'],rock:['#8a96a8','#6e7a8e','#545e72','#3c4458','#282e3e'],
 pine:['#3a7a6a','#2a6458','#1e4e46','#143a34'],bark:['#6a5040','#4e3a2e','#36281e'],snow:['#ffffff','#e4eef8','#c4d4e6'],
 path:['#b4c6da','#9ab0c8','#8298b4','#6a82a0','#526a8a'],wood:['#9a7a5a','#7a5e44','#5a4430','#3e2e20','#281e14'],cloth:['#5ab0ff','#3a8ae0','#2a64b0','#1a4280'],
 scarf:['#ff6b6b','#e03131','#a51d24'],coal:['#2a2a36'],carrot:['#ff9a3a']};
const sp=sprs();
/* a snow-laden pine: three tiers of boughs, snow along each tier's top, a short trunk */
function pine(G,x,y,h,o={}){ob(G);rect(G,x,y-2,1,3,C.bark[1]);ol(G);ob(G);const id=G.n,tiers=3;for(let k=0;k<tiers;k++){const top=Math.round(y-h+k*h*.27),bot=Math.round(top+h*.45),w0=(k+1)*h*.16+1;
  for(let j=top;j<=bot;j++){const w=Math.round((j-top)/(bot-top)*w0);for(let i=-w;i<=w;i++){const e=j-top<=1||(Math.abs(i)>=w-1&&hs(i+x,j)>.4&&(j-top)%3===0);px(G,x+i,j,e?(i<0?C.snow[0]:C.snow[1]):i<-w*.3?C.pine[0]:i>w*.4?C.pine[2]:C.pine[1]);}}}
 for(let j=0;j<h*.3;j++)if(own(G,x+1,y-h+j+1,id)&&hs(x,j)>.6)px(G,x+1,y-h+j+1,C.snow[2]);ol(G,id);}
/* a frozen pond: pale ice with cracks and a rim of snow */
function pond(G,x,y,rx,ry){ob(G);for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/ry)**2+(hs(i,j+x)-.5)*.1;if(d>1)continue;px(G,x+i,y+j,d>.8?C.snow[1]:j===-ry+1&&i<0?C.ice[0]:(i-j*2)%9===0&&d<.6?C.ice[3]:hs(i,j)>.85?C.ice[1]:C.ice[2]);}ol(G);}
/* a snowman: two snowballs, coal eyes, a carrot nose and a red scarf */
function snowman(G,x,y){ob(G);ball(G,x,y-3,3.4,3,[C.snow[0],C.snow[1],C.snow[2],C.ice[3]]);ball(G,x,y-8,2.4,2.2,[C.snow[0],C.snow[1],C.snow[2],C.ice[3]]);ol(G);
 px(G,x-1,y-9,C.coal[0]);px(G,x+1,y-9,C.coal[0]);px(G,x+1,y-8,C.carrot[0]);px(G,x+2,y-8,C.carrot[0]);rect(G,x-2,y-6,5,1,C.scarf[1]);px(G,x+2,y-5,C.scarf[2]);px(G,x,y-3,C.coal[0]);px(G,x,y-1,C.coal[0]);
 ob(G);rect(G,x-2,y-11,5,1,C.coal[0]);rect(G,x-1,y-13,3,2,C.coal[0]);ol(G);}
/* icicles hanging under a wall's top edge */
function icicles(G,z){for(let x=1;x<W;x+=2){if(hs(x,z)<.35||mpd(x,(z===2?mEA(x):mEB(x))+4)<3.2)continue;const e=(z===2?mEA(x):mEB(x))+MFH,l=1+Math.floor(hs(x,z+1)*4);for(let j=0;j<l;j++)px(G,x,e+j,j===l-1?C.ice[0]:C.ice[1+(j%2)]);}}
/* a snowdrift mound */
function drift(G,x,y,rx,ry){ob(G);ball(G,x,y,rx,ry,[C.snow[0],C.snow[0],C.snow[1],C.snow[2],C.g1[3]]);ol(G);}
function world(){const G=cg();sky(G,C.sky,{pw:1.1});MK.stars(G,26,['#a8c0e8','#ffffff'],22);
 /* far snowy peaks on the horizon */
 ridge(G,x=>4+Math.abs(((x*.13)%2)-1)*7+vn(x/5,2)*2,C.far,{lit:2});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:5,tint:(x,y,z,col,v,d)=>hs(x,y)>.992?'#ffffff':null});
 wall(G,2,C.rock,{st:'block',moss:[C.snow[0],C.snow[1]]});wall(G,4,C.rock,{st:'block',moss:[C.snow[0],C.snow[1]]});
 for(let x=0;x<W;x++){px(G,x,mEA(x),C.snow[0]);px(G,x,mEB(x),C.snow[0]);}icicles(G,2);icicles(G,4);
 lane(G,{p:C.path,f:C.path,st:'none',stp:C.ice});
 /* footprints along the path */
 for(let y=34;y<H;y+=3)for(let x=0;x<W;x++){const d=mpd(x,y);if(d<.6&&hs(x,y)>.55&&MK.zz(x,y)%2===1)px(G,x+(y%6?0:1),y,C.path[3]);}
 /* the top terrace: pines, a snowman, a frozen pond, drifts */
 for(const[x,y,h]of[[70,52,16],[80,48,13],[90,54,17],[8,44,12],[14,50,14]])pine(G,x,y,h);snowman(G,60,50);pond(G,40,44,8,2);drift(G,30,57,4,2);rock(G,90,58,3,2,C.rock,C.snow[0]);
 /* the middle terrace: a bigger pond, pines, a sled */
 pond(G,78,90,12,4);for(const[x,y,h]of[[8,84,15],[18,80,12],[92,80,14],[64,98,11]])pine(G,x,y,h);drift(G,40,98,5,2);
 ob(G);rect(G,24,95,8,1,C.wood[1]);rect(G,24,96,9,1,C.scarf[2]);px(G,33,95,C.scarf[2]);px(G,23,95,C.wood[2]);ol(G);
 /* the floor, left of the mountain */
 pine(G,6,130,13);drift(G,12,150,5,2);
 return MK.cv(G);}
function fore(){const G=cg();drift(G,50,160,7,2);drift(G,90,160,5,2);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let i=-2;i<=2;i++)px(G,13+i,1,C.snow[0]);px(G,13,0,C.snow[0]);px(G,11,2,C.ice[1]);px(G,15,2,C.ice[1]);},
 born:G=>{px(G,16,4,C.ice[0]);px(G,15,3,C.ice[1]);px(G,17,3,C.ice[1]);px(G,15,5,C.ice[1]);px(G,17,5,C.ice[1]);}});
const mtn=boss({id:'B_ice',box:[-40,10,176,72],at:[-2,-6],q:7,mask:(x,y)=>y>=mT(x),enc:{k:'rise',dur:2.4,clip:x=>mT(x)},lay:['bg','front'],n:47,hx:48,bk:1});
/* snowflakes: [x0, speed, sway] */
const FL=Array.from({length:40},(_,i)=>[hs(i,1)*96,5+hs(i,2)*6,hs(i,3)*6]);
MAPS.ice={world,fore,sign,
 fx(b,t,P,st){
  /* the aurora: two ribbons rippling on a 4 s whole cycle (24 frames) */
  const af=Math.floor(t*6)%24;b.push({k:'au'+af,x:0,y:2,w:W,h:20,bk:1,cv:sp('au'+af,W,20,G=>{for(let r=0;r<2;r++)for(let x=0;x<W;x++){const u=af/24*Math.PI*2,yc=6+r*6+Math.sin(x*.09+u+r*2)*3+Math.sin(x*.21-u*2)*1.2,hh=3+Math.sin(x*.05+u+r)*1.5;
   for(let j=0;j<hh+4;j++){const y=Math.round(yc-j);const a=(1-j/(hh+4))*.55;if(by(x,y)>a)continue;px(G,x,y,j<1?C.au[r?2:0]:j<3?C.au[r?3:1]:C.au[r?2:1]);}}})});
  /* snow falls, wrapping from below the map to above it */
  FL.forEach(([x0,v,s],i)=>{const span=H+8,y=Math.round(((t*v+hs(i,5)*span)%span)-4),x=Math.round((x0+Math.sin(t*.7+i)*s/3+W)%W),k=i%3?'sf0':'sf1';b.push({k,x,y,w:i%3?1:2,h:i%3?1:2,cv:sp(k,i%3?1:2,i%3?1:2,G=>{px(G,0,0,'#ffffff');if(!(i%3)){px(G,1,1,'#e4eef8');}})});});
  /* glints on the ponds */
  [[36,43],[44,45],[72,89],[84,91]].forEach(([x,y],i)=>{const u=(t*.5+i*.3)%1;if(u<.1)b.push({k:'ig',x:x-1,y:y-1,w:3,h:3,cv:sp('ig',3,3,G=>{px(G,1,1,'#ffffff');px(G,0,1,C.ice[0]);px(G,2,1,C.ice[0]);px(G,1,0,C.ice[0]);px(G,1,2,C.ice[0]);})});});
  b.push(mtn.frame(t));}};
};

/* ---------- The Quarry's map (art/maps/stone-map.js, 18 Dec 2026): an open-cut quarry at a dusty sunset, terraces of banded rock cut in big blocks, rail tracks with an ore cart, a timber derrick with a swinging stone, rubble, dynamite and lanterns.
 The miner and his hill of strata stand at the boss stop, drawn by their own jar scene (FXS.B_stone) at their true size.
 The cart rolls out and back, the derrick's stone swings on a sine, dust puffs and pebbles run on fixed periods: nothing visibly restarts. ---------- */
MPF.stone=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,crate,lamp}=MK;
const C={sky:['#3a2a3a','#4a2e3a','#5e343a','#74403a','#8c4e3a','#a6603c','#c0743e','#d88c44','#eaa650'],
 cloud:['#e8a060','#c47e4e','#9a6044','#704838'],sun:['#fff2c0','#ffd88a','#ffb860'],far:['#9a6a52','#7e5444','#623e34'],
 g1:['#b89a78','#a6886a','#94785c','#80664e','#6a5440'],g2:['#a6886a','#94785c','#80664e','#6a5440','#564434'],g3:['#94785c','#80664e','#6a5440','#564434','#443428'],
 strata:['#c8a882','#a07a5a','#7c5a42'],block:['#c4b4a0','#a89884','#8c7c6a','#6e6052','#504438'],path:['#d0b894','#bca482','#a69070','#8e7a5e','#74624a'],
 wood:['#a0784e','#7e5a38','#5e4028','#402a1a','#2a1a10'],iron:['#9aa0ac','#6e7480','#4a4e58','#2e3038'],red:['#ff6b6b','#e03131','#a51d24','#6b1418'],
 lamp:['#fff2a8','#ffd43b'],dust:['#e8d4b4','#c8b090'],cloth:['#ffd43b','#e0a820','#a87412','#6a4808'],ore:['#5a5a6a','#3a3a46','#7ab0c8']};
const sp=sprs();
/* a heap of rubble */
function rubble(G,x,y,n){for(let k=0;k<n;k++){const rx=1.5+hs(x,k)*2,X=x+(k-(n-1)/2)*2.6+(hs(k,x)-.5)*2,Y=y-(k%2)*1.5;rock(G,X,Y,rx,rx*.75,C.block);}}
/* a timber derrick: two legs, a beam out to the side and a pulley (the rope and stone swing in fx) */
function derrick(G,x,y){ob(G);rope(G,[[x-5,y,.8],[x,y-22,.7]],C.wood);rope(G,[[x+5,y,.8],[x,y-22,.7]],C.wood);rope(G,[[x-3,y-8,.5],[x+3,y-8,.5]],C.wood);rope(G,[[x,y-22,.7],[x-16,y-20,.6]],C.wood);ol(G);
 ob(G);ball(G,x-16,y-19,1.3,1.3,C.iron);ol(G);}
/* a crate of dynamite: red sticks over the lid, a fuse */
function dynamite(G,x,y){crate(G,x,y,C.wood,'c');ob(G);for(let i=0;i<3;i++){rect(G,x+1+i*2,y-10,1,4,(a,j)=>j===0?C.red[0]:C.red[1]);}px(G,x+3,y-11,C.wood[3]);px(G,x+4,y-12,C.wood[3]);ol(G);}
/* a pick stuck in a rock */
function pick(G,x,y){rock(G,x,y,3,2,C.block);ob(G);rope(G,[[x,y-2,.5],[x+3,y-8,.5]],C.wood);rope(G,[[x+1,y-9,.45],[x+6,y-7,.45]],C.iron);ol(G);}
function rails(G,x0,x1,y){for(let x=x0;x<=x1;x++){px(G,x,y,C.iron[1]);px(G,x,y+2,C.iron[1]);if(x%3===0){px(G,x,y+1,C.wood[2]);px(G,x,y+3,C.wood[3]);}}}
const CART=['.aaaaaaa.','abbbbbbba','acccccccb','acccccccb','.bbbbbbb.','..d...d..'];
function world(){const G=cg();sky(G,C.sky,{pw:1.6,lx:24,ly:22,lr:20,la:1.6});
 ob(G);ball(G,24,22,5,5,C.sun);ol(G,G.n,C.sky[6]);
 /* far quarry benches cut in steps on the horizon */
 ridge(G,x=>{const s=Math.floor(x/12);return 3+(s%3)*2+(x%12<2?-1:0)+vn(x/4,1);},C.far,{lit:2});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:4,tint:(x,y,z,col,v,d)=>{const s=Math.floor((y+vn(x/9,z)*3)/3)%5;return s===0&&v>=1&&v<=3?C.strata[2]:s===2&&v>=2&&hs(x,y)>.5?C.strata[0]:null;}});
 wall(G,2,C.block,{st:'block',moss:[C.strata[0],C.strata[1]]});wall(G,4,C.block,{st:'block',moss:[C.strata[0],C.strata[1]]});
 lane(G,{p:C.path,f:C.block,st:'none'});
 /* drill marks on the walls: lines of round holes in the blocks */
 for(let x=3;x<W;x+=11){for(const z of[2,4]){const e=z===2?mEA(x):mEB(x);px(G,x,e+3,C.block[4]);px(G,x,e+5,C.block[4]);}}
 /* the top terrace: rails with buffers, a derrick, rubble, dynamite, a lantern */
 rails(G,62,95,40);ob(G);rect(G,62,38,2,5,C.red[2]);ol(G);derrick(G,80,57);rubble(G,92,57,3);dynamite(G,64,56);lamp(G,8,52,C.iron,[C.lamp[0],C.lamp[1]]);rubble(G,16,46,2);pick(G,38,50);
 /* the middle terrace: a big cut block on rollers, rubble, a pick, a lamp */
 ob(G);rect(G,70,84,16,9,(i,j)=>j===0?C.block[0]:i===0?C.block[1]:i===15?C.block[3]:j===8?C.block[3]:j%3===0?C.strata[1]:C.block[2]);ol(G);for(const i of[1,7,13]){ob(G);ball(G,71+i,94,1.2,1.2,C.wood);ol(G);}
 rubble(G,12,84,3);pick(G,24,80);dynamite(G,4,98);lamp(G,88,100,C.iron,[C.lamp[0],C.lamp[1]]);rubble(G,62,100,2);
 return MK.cv(G);}
function fore(){const G=cg();rubble(G,90,160,3);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,12,1,C.iron[0]);px(G,13,0,C.iron[0]);px(G,14,1,C.iron[1]);px(G,13,1,C.iron[1]);px(G,13,2,C.wood[1]);px(G,13,3,C.wood[2]);},
 born:G=>{for(let i=-1;i<=1;i++)px(G,16+i,4,C.block[1]);px(G,16,3,C.block[0]);}});
/* the miner stands on a heap of his own rubble (18 Dec, the user's second review): his jar hill is cut away along his boots, and the heap hides where the jar's floor ran */
const SMX=54,SMY=133,SM=MK.mound(30,9,C.g1,C.block.slice(1,4),4,{fl:.35}),miner=boss({id:'B_stone',box:[60,24,40,54],at:[45,84],cut:(X,Y)=>Y>75.5||(X<70.5&&Y>70),keep:[[64,28,98,77]],mask:(x,y)=>x>=SMX&&x<SMX+30&&y>SMY+SM.top[x-SMX]+1,lay:['bg'],n:29,hx:48,bk:1});
MAPS.stone={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[2,6,.3,20],[1,14,.2,70]],C.cloud,sp,'scl');
  /* the ore cart rolls out along the rails and back (a sine, so it never jumps) */
  const cx=Math.round(78+Math.sin(t*.4)*12);b.push({k:'cart',x:cx-4,y:34,w:9,h:6,cv:sp('cart',9,6,G=>{grid(CART,{a:C.ore[0],b:C.iron[2],c:C.iron[1],d:C.iron[3]},G,0,0);px(G,3,0,C.ore[2]);px(G,6,0,C.ore[1]);})});
  /* the derrick's stone swings on its rope */
  const a=Math.sin(t*1.1)*.25,rx=64+Math.round(Math.sin(a)*12),ry=38+Math.round(Math.cos(a)*12);b.push({k:'drs'+rx+'_'+ry,x:Math.min(64,rx)-2,y:37,w:Math.abs(rx-64)+5,h:ry-37+5,cv:sp('drs'+rx+'_'+ry,Math.abs(rx-64)+5,ry-37+5,G=>{const ox=Math.min(64,rx)-2;
   for(let k=0;k<=12;k++){const u=k/12;px(G,Math.round(64+(rx-64)*u)-ox,Math.round(38+(ry-38)*u)-37,C.wood[3]);}rect(G,rx-ox-2,ry-37,5,4,(i,j)=>j===0?C.block[0]:i===4||j===3?C.block[3]:C.block[1]);})});
  /* dust puffs rise off the rubble on fixed periods */
  [[92,52],[14,80],[62,96],[16,43]].forEach(([x,y],i)=>{const u=(t/3+i*.27)%1;if(u<.5){const f=Math.floor(u*8),r=1+f*.5;b.push({k:'dp'+f,x:x-3,y:y-3-f,w:7,h:5,cv:sp('dp'+f,7,5,G=>{for(let j=0;j<5;j++)for(let i2=0;i2<7;i2++){const d=Math.hypot(i2-3,(j-2)*1.3);if(d<r&&by(i2,j)>f/5)px(G,i2,j,C.dust[f>2?1:0]);}})});}});
  /* the lanterns glow */
  for(const[x,y]of[[8,52],[88,100]]){const f=Math.floor(t*4+x)%2;b.push({k:'lg'+f,x:x+1,y:y-11,w:3,h:4,cv:sp('lg'+f,3,4,G=>{px(G,1,1,f?C.lamp[0]:C.lamp[1]);px(G,1,2,C.lamp[0]);})});}
  b.push(miner.frame(t));b.push({k:'smd',x:SMX,y:SMY,w:30,h:9,cv:SM,z:140});}};
};

/* ---------- The Pruner's map (art/maps/prune-map.js, 18 Dec 2026): a clipped formal garden at a soft spring dusk, the terraces walled with trimmed hedges, topiary balls, cones and a spiral, tulip beds, a stone birdbath, a wheelbarrow of clippings and a gnome.
 The garden shed and the snapping shears wait at the boss stop, drawn by their own jar scene (FXS.B_prune) at their true size.
 Clippings drift across and wrap only off the map, butterflies flit on loops, the sprinkler sweeps and swings back: nothing visibly restarts. ---------- */
MPF.prune=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,leafTree}=MK;
const C={sky:['#3a3a6a','#46407a','#564888','#6a5294','#82609c','#9c70a0','#b884a2','#d09aa4','#e4b4a8'],
 cloud:['#f0c0b8','#d8a0a8','#b884a0','#90688c'],far:['#4a6a5a','#3e5a4c','#324a3e'],
 g1:['#7ac25a','#68ae4c','#589840','#488234','#386a28'],g2:['#68ae4c','#589840','#488234','#386a28','#2a5420'],g3:['#589840','#488234','#386a28','#2a5420','#1e4018'],
 hedge:['#5ab04a','#46963c','#347a30','#265e24','#1a4418'],top:['#6ac85a','#52ac48','#3e8e3a','#2c702c','#1e5220'],
 gravel:['#e8dcc4','#d4c6aa','#bcae92','#a0927a','#827462'],stone:['#d8d4c8','#bcb6a8','#9c968a','#7a746a','#58544c'],
 tulip:[['#ff8a8a','#e03131'],['#ffe066','#f0a020'],['#d8a0ff','#9a5ad8'],['#ffffff','#d8d8e8']],stem:['#4a9a3a'],
 wood:['#b08058','#8e6240','#6c482e','#4c321e','#301e12'],iron:['#9aa0ac','#6e7480','#4a4e58'],gnome:['#e03131','#4c6ef5','#ffd8b0','#ffffff'],
 water:['#a8e0ff','#6ab8e8','#3a88c0'],cloth:['#e03131','#b02028','#801820','#501018'],bfly:[['#ffd43b','#f08c00'],['#a8d8ff','#4c6ef5'],['#ffffff','#d8c8f0']]};
const sp=sprs();
/* a hedge wall: the terrace face as a clipped hedge, leaf texture, a lit top edge */
function hedge(G,z){for(let x=0;x<W;x++){const e=z===2?mEA(x):mEB(x);for(let j=0;j<MFH;j++){const n=vn(x/2.2+z*5,j/1.8),d=by(x,e+j);px(G,x,e+j,j===0?C.hedge[0]:j===MFH-1?C.hedge[4]:n>.62&&d<.7?C.hedge[1]:n<.3?C.hedge[3]:C.hedge[2]);}}}
/* topiary: kind 0 a ball on a stem, 1 a cone, 2 a spiral cone, in a terracotta pot */
function topiary(G,x,y,kind,s=1){ob(G);rect(G,x-2,y-3,5,4,(i,j)=>j===0?'#e08a5a':i===0?'#d07a4a':i===4?'#8a4a2a':'#b0623a');ol(G);
 ob(G);const id=G.n;if(kind===0){rect(G,x,y-6,1,3,C.wood[2]);ball(G,x+.5,y-10*s,4.5*s,4.5*s,C.top);}
 else{const h=Math.round(16*s);for(let j=0;j<h;j++){const w=Math.round((j+1)/h*5*s);for(let i=-w;i<=w;i++){const sp2=kind===2&&((j+Math.round(i*.5))%5===0);px(G,x+i,y-4-h+j,sp2?C.top[3]:i<-w*.3?C.top[0]:i>w*.4?C.top[2]:C.top[1]);}}}
 ol(G,id);}
/* a tulip bed: a raised soil strip with rows of tulips */
function tulips(G,x,y,n,c){ob(G);rect(G,x-1,y,n*2+1,2,(i,j)=>j===0?'#7a5a3e':'#5a402a');ol(G);for(let i=0;i<n;i++){const X=x+i*2,col=C.tulip[(c+i)%4];px(G,X,y-1,C.stem[0]);px(G,X,y-2,C.stem[0]);px(G,X,y-3,col[1]);px(G,X,y-4,col[0]);if(i%2)px(G,X+1,y-1,C.stem[0]);}}
/* a stone birdbath (its water glints in fx) */
function birdbath(G,x,y){ob(G);rect(G,x-1,y-5,3,6,(i,j)=>i===0?C.stone[0]:i===2?C.stone[3]:C.stone[1]);rect(G,x-3,y,7,1,C.stone[2]);ol(G);ob(G);ball(G,x,y-7,5,2,C.stone);ol(G);rect(G,x-3,y-8,7,1,C.water[1]);px(G,x-2,y-8,C.water[0]);}
/* a wheelbarrow full of clippings */
function barrow(G,x,y){ob(G);for(let j=0;j<4;j++)for(let i=j;i<12-j*.5;i++)px(G,x+i,y-5+j,j===0?C.iron[0]:C.iron[1+(j>2?1:0)]);rope(G,[[x+11,y-4,.4],[x+15,y-1,.4]],C.wood);ol(G);ob(G);ball(G,x+4,y,1.6,1.6,[C.iron[2],'#2a2a32','#2a2a32','#1a1a22']);ol(G);
 ob(G);ball(G,x+5,y-6,5,2,C.top);ol(G);rect(G,x+1,y,1,0,C.wood[2]);}
/* a garden gnome */
function gnome(G,x,y){ob(G);rect(G,x-1,y-3,3,3,C.gnome[1]);rect(G,x-1,y-5,3,2,C.gnome[2]);px(G,x,y-4,C.gnome[3]);for(let j=0;j<4;j++)for(let i=-Math.floor((4-j)/2);i<=Math.floor((4-j)/2);i++)px(G,x+i,y-9+j,C.gnome[0]);rect(G,x-1,y-3,3,1,C.gnome[3]);ol(G);}
const BF=['a.a','.b.'],BF2=['.a.','.b.'];
function world(){const G=cg();sky(G,C.sky,{pw:1.4,lx:70,ly:28,lr:24,la:1.2});
 /* a far row of poplars and a wood on the horizon */
 ridge(G,x=>3+vn(x/4,7)*3,C.far,{lit:2});for(let x=3;x<W;x+=7+Math.floor(hs(x,2)*5)){const b=mT(x)-2,h=6+Math.floor(hs(x,3)*6);for(let j=0;j<h;j++){const w=j<2||j>h-2?0:1;for(let i=-w;i<=w;i++)px(G,x+i,b-j,i<0?C.far[0]:C.far[1]);}}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:6,tint:(x,y,z,col,v,d)=>(Math.floor(x/6)+Math.floor(y/6))%2===0&&v>=1&&v<=3?C.g1[Math.min(4,v-1+(z>1?1:0))]:null});
 hedge(G,2);hedge(G,4);
 lane(G,{p:C.gravel,f:C.gravel,st:'sand',stp:C.stone});
 /* the top terrace: topiary in pots, tulip beds, the birdbath */
 topiary(G,70,52,1);topiary(G,82,54,0);topiary(G,92,52,2,.8);tulips(G,62,58,6,0);birdbath(G,40,48);topiary(G,8,48,0,.8);tulips(G,4,56,5,1);gnome(G,18,52);
 /* the middle terrace: a long tulip bed, a spiral topiary, the barrow, a pear tree */
 tulips(G,66,98,11,2);topiary(G,88,92,2);barrow(G,64,86);leafTree(G,14,86,8,C.top,C.wood);tulips(G,4,98,6,3);topiary(G,30,82,0,.8);gnome(G,46,96);
 /* the floor, left of the shed */
 tulips(G,2,152,4,1);bush(G,8,136,3,C.hedge,2);
 return MK.cv(G);}
function fore(){const G=cg();tulips(G,40,159,5,2);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,0,C.tulip[0][0]);px(G,13,1,C.tulip[0][1]);px(G,13,2,C.stem[0]);px(G,12,2,C.stem[0]);px(G,13,3,C.stem[0]);},
 born:G=>{px(G,15,3,C.top[0]);px(G,16,3,C.top[1]);px(G,17,4,C.top[1]);px(G,16,4,C.top[2]);px(G,15,4,C.top[1]);}});
const pr=boss({id:'B_prune',box:[40,28,68,60],keep:[[60,40,90,70]],at:[36,90],z:146,enc:{k:'side',from:1,dur:1.3},lay:['bg','front'],n:47,hx:48,bk:1});
const CLIP=Array.from({length:7},(_,i)=>[8+i*21,.9+hs(i,1)*.8,hs(i,2)*30]);
MAPS.prune={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[1,6,.25,30],[2,14,.18,80]],C.cloud,sp,'pcl');
  /* clippings tumble across on the breeze, wrapping off the map */
  CLIP.forEach(([y0,v,ph],i)=>{const x=MK.drift(t,3*v,3,ph+i*17),y=Math.round(y0+Math.sin(t*1.3+i)*3),f=Math.floor(t*4+i)%2;b.push({k:'cp'+f,x,y,w:3,h:3,cv:sp('cp'+f,3,3,G=>{if(f){px(G,0,1,C.top[1]);px(G,1,1,C.top[0]);px(G,2,1,C.top[2]);}else{px(G,1,0,C.top[0]);px(G,1,1,C.top[1]);px(G,1,2,C.top[2]);}})});});
  /* butterflies flit on loops around flower beds */
  [[66,52,0],[10,92,1],[80,94,2],[30,140,0]].forEach(([x,y,c],i)=>{const u=t*.8+i*2,X=Math.round(x+Math.sin(u)*7),Y=Math.round(y+Math.sin(u*2)*3-4),f=Math.floor(t*8+i)%2;b.push({k:'bf'+c+f,x:X-1,y:Y,w:3,h:2,cv:sp('bf'+c+f,3,2,G=>grid(f?BF:BF2,{a:C.bfly[c][0],b:C.bfly[c][1]},G,0,0))});});
  /* the birdbath water glints */
  if((t%2.4)<.25)b.push({k:'bbg',x:37,y:40,w:1,h:1,cv:sp('bbg',1,1,G=>px(G,0,0,'#ffffff'))});
  b.push(pr.frame(t));}};
};

/* ---------- The Storm's map (art/maps/storm-map.js, 18 Dec 2026): a wind-lashed moor in a thunderstorm, low racing clouds, standing stones, trees bent flat by the gale, heather, puddles and a lonely crofter's hut.
 The storm crow spreads its wings over the boss stop, drawn by its own jar scene (FXS.B_storm) at its true size.
 Rain falls in a steady stream, clouds race and wrap off the map, lightning strikes on a whole 7 s cycle, leaves blow across and wrap: nothing visibly restarts. ---------- */
MPF.storm=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,deadTree}=MK;
const C={sky:['#141824','#1a1e2c','#202636','#262e40','#2e384a','#364254','#404c5e','#4c5868','#5a6672'],
 cloud:['#5a6478','#4a5466','#3c4456','#2e3646'],cloud2:['#3a4254','#30384a','#262c3c','#1e2432'],far:['#2e3a40','#263036','#1e262c'],
 g1:['#5e7a4e','#526c44','#465e3a','#3a5030','#2e4226'],g2:['#526c44','#465e3a','#3a5030','#2e4226','#22341c'],g3:['#465e3a','#3a5030','#2e4226','#22341c','#182814'],
 stone:['#8a909a','#6e747e','#545a64','#3c424a','#282c34'],path:['#8a8270','#766e5e','#625a4c','#4e483c','#3a362c'],
 bark:['#5a4a3e','#463a30','#342a22','#221a14'],heather:['#b07ac8','#8a5aa8','#64408a'],leaf:['#7a9a4a','#5a7a3a'],
 water:['#30384c','#4a5670','#7a88a8'],rain:['#8a9ab8','#6a7a98'],bolt:['#ffffff','#e8f0ff','#a8c0ff'],
 wall:['#7a7468','#625c52','#4c4840','#38342e','#24221e'],thatch:['#a89058','#8a7444','#6a5832','#4a3e22'],win:['#ffd43b','#b08a20'],cloth:['#4c6ef5','#3b5bdb','#2c46a8','#1e3070']};
const sp=sprs();
/* a standing stone, tall and weathered, lichen on its crown */
function menhir(G,x,y,h,w){ob(G);for(let j=0;j<h;j++){const ww=Math.round(w*(1-Math.pow(j/h,3)*.6)),lean=Math.round(j*.08);for(let i=0;i<ww;i++)px(G,x+i+lean-(ww>>1),y-j,i===0?C.stone[1]:i===ww-1?C.stone[3]:(hs(i+x,j)>.8?C.stone[3]:C.stone[2]));}
 for(let i=-1;i<=1;i++)if(hs(x,i)>.3)px(G,x+i+Math.round(h*.08),y-h+1,'#8aa060');ol(G);}
/* a tree flattened by the wind: trunk leaning right, a crown swept to one side */
function bent(G,x,y,h){ob(G);rope(G,[[x,y,1.2],[x+h*.2,y-h*.55,.9],[x+h*.45,y-h*.8,.6]],C.bark);ol(G);ob(G);for(let k=0;k<5;k++)ball(G,x+h*(.12+k*.13),y-h*(.82-k*.06),h*(.26-k*.035),h*(.2-k*.025),['#6a8a4a','#56763e','#446032','#344a26']);ol(G);}
/* heather clumps */
function heath(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*3,Y=y-(k%2);if(mpd(X,Y)<3)continue;px(G,X,Y,C.heather[1]);px(G,X-1,Y,C.heather[2]);px(G,X+1,Y,C.heather[2]);px(G,X,Y-1,C.heather[0]);}}
/* a stone hut with a thatched roof and one lit window */
function hut(G,x,y){ob(G);rect(G,x,y-7,14,8,(i,j)=>j===7?C.wall[4]:i===0?C.wall[1]:i===13?C.wall[3]:(hs(i,j)>.7?C.wall[3]:C.wall[2]));ol(G);
 ob(G);for(let j=0;j<7;j++){const l=Math.round(x+6-j*1.4),r=Math.round(x+7+j*1.4);for(let i=l;i<=r;i++)px(G,i,y-14+j,j===6?C.thatch[3]:i===l?C.thatch[0]:(i+j*2)%4===0?C.thatch[2]:C.thatch[1]);}ol(G);
 ob(G);rect(G,x+3,y-5,3,3,(i,j)=>C.win[i===1&&j===1?0:1]);ol(G);ob(G);rect(G,x+9,y-5,3,6,C.bark[2]);ol(G);}
function puddle(G,x,y,rx){for(let i=-rx;i<=rx;i++){px(G,x+i,y,Math.abs(i)===rx?C.water[1]:i===-1?C.water[2]:C.water[0]);if(Math.abs(i)<rx-1)px(G,x+i,y+1,C.water[0]);}}
function world(){const G=cg();sky(G,C.sky,{pw:1.1});
 ridge(G,x=>3+vn(x/6,4)*4,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:6,ny:4,tint:(x,y,z,col,v,d)=>vn(x/3,y/2+z)>.7&&d>.5?C.g1[0]:null});
 wall(G,2,C.stone,{st:'stone',moss:['#5e7a4e','#465e3a']});wall(G,4,C.stone,{st:'stone',moss:['#5e7a4e','#465e3a']});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace: a ring of standing stones, a bent tree, heather, puddles */
 menhir(G,70,52,11,4);menhir(G,78,50,14,5);menhir(G,86,52,10,4);menhir(G,92,57,7,3);bent(G,8,50,16);heath(G,14,56,4);heath(G,60,52,3);puddle(G,44,48,4);puddle(G,24,56,3);
 /* the middle terrace: the crofter's hut, bent trees, heather, a fallen stone */
 hut(G,72,94);bent(G,6,92,18);bent(G,88,84,12);heath(G,20,98,5);heath(G,60,100,3);puddle(G,40,96,4);puddle(G,26,80,3);rock(G,52,98,4,2,C.stone,'#8aa060');
 /* the floor */
 heath(G,4,146,3);puddle(G,12,128,3);
 return MK.cv(G);}
function fore(){const G=cg();heath(G,60,159,3);heath(G,82,159,3);return MK.cv(G);}
const sign=signs({post:C.bark,board:['#8a7458','#6e5a44','#544432','#3c3024','#262016'],cloth:C.cloth,
 orn:G=>{px(G,14,0,C.bolt[0]);px(G,13,1,C.bolt[0]);px(G,14,1,C.bolt[1]);px(G,13,2,C.bolt[0]);px(G,12,3,C.bolt[1]);},
 born:G=>{px(G,17,3,'#ffd43b');px(G,16,4,'#ffd43b');px(G,17,4,'#ffd43b');px(G,16,5,'#ffd43b');px(G,15,6,'#f0a020');}});
const crow=boss({id:'B_storm',box:[-19,24,138,56],keep:[[30,40,66,70]],at:[3,84],enc:{k:'drop',dur:1.2},q:6,lay:['front'],n:112,hx:48,bk:1});
const RN=Array.from({length:60},(_,i)=>[hs(i,1)*(W+30),55+hs(i,2)*25,hs(i,3)]);
const BOLT=[[0,0],[1,1],[1,2],[0,3],[-1,4],[0,5],[1,6],[2,7],[1,8],[1,9],[0,10],[-1,11],[-1,12],[0,13],[1,14]];
MAPS.storm={world,fore,sign,
 fx(b,t,P,st){
  const L=t%7,fl=L<.12||(L>.25&&L<.33);
  /* the lightning: a white sheet over the sky and a jagged bolt on the horizon, twice in a flicker, every 7 s */
  if(fl){b.push({k:'fl',x:0,y:0,w:W,h:34,bk:1,cv:sp('fl',W,34,G=>{for(let y=0;y<34;y++)for(let x=0;x<W;x++)if(y<=mT(x)&&by(x,y)<.2-y/200)px(G,x,y,'#7a8aa8');})});
   b.push({k:'bo',x:62,y:12,w:5,h:17,bk:1,cv:sp('bo',5,17,G=>{for(const[i,j]of BOLT){px(G,2+i,j,C.bolt[0]);px(G,3+i,j,C.bolt[2]);}})});}
  clouds(b,t,[[0,0,3.2,0],[2,8,2.4,60],[1,4,4,30],[0,16,2.8,90]],C.cloud,sp,'stc');
  clouds(b,t,[[2,22,5,20],[1,26,6,70]],C.cloud2,sp,'std');
  /* rain: streaks slanting with the wind, each falling and wrapping */
  RN.forEach(([x0,v,s],i)=>{const span=H+12,u=(t*v+s*span)%span,y=Math.round(u-8),x=Math.round(((x0-u*.35)%(W+30)+W+30)%(W+30))-15,k='rn'+(i%2);b.push({k,x,y,w:2,h:4,cv:sp(k,2,4,G=>{px(G,1,0,C.rain[i%2]);px(G,1,1,C.rain[i%2]);px(G,0,2,C.rain[i%2]);px(G,0,3,C.rain[1]);})});});
  /* leaves torn off in the gale, blown across and wrapping */
  for(let i=0;i<6;i++){const x=MK.drift(t,18+i*3,2,i*41),y=Math.round(30+i*20+Math.sin(t*3+i)*4);b.push({k:'lf'+(i%2),x,y,w:2,h:1,cv:sp('lf'+(i%2),2,1,G=>{px(G,0,0,C.leaf[i%2]);px(G,1,0,C.leaf[1]);})});}
  /* the hut window flickers */
  if(Math.floor(t*5)%7===0)b.push({k:'hw',x:76,y:90,w:1,h:1,cv:sp('hw',1,1,G=>px(G,0,0,C.win[1]))});
  b.push(crow.frame(t));}};
};

/* ---------- The Thief's map (art/maps/thief-map.js, 18 Dec 2026): the old quarter at midnight, rooftops and chimneys against a crescent moon, brick walls with torn posters, a cobbled lane lit by gas lamps, a shuttered tenement, a market stall, bins and crates.
 The pawn shop itself waits at the boss stop, drawn by its own jar scene (FXS.B_thief) at its true size, its little burglar beside it.
 Windows go dark and light on their own whole cycles, a cat swishes its tail on the wall, a cutpurse runs the rooftops and rats run the gutter, both wrapping off the map, steam curls from a drain: nothing visibly restarts. ---------- */
MPF.thief=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,boss,crate,lamp,drift}=MK;
const C={sky:['#0c0e1c','#10132a','#141834','#181e3c','#1e2444','#242c4c','#2c3454','#343e5c','#3e4864'],
 cloud:['#3a4262','#2e3654','#242a46','#1c2038'],moon:['#c8c8b0','#fffbe0','#e8e4c0','#a8a48c'],star:['#8890b8','#fff6c8'],
 roof:['#1a1c2c','#141624','#0e101c'],g1:['#3e4256','#383c4e','#323646','#2c303e','#242834'],g2:['#383c4e','#323646','#2c303e','#242834','#1e222c'],g3:['#323646','#2c303e','#242834','#1e222c','#181b24'],
 brick:['#8a4a3a','#74402e','#5e3426','#48281e','#321c14'],path:['#b4a88c','#9c9076','#847a62','#6a624e','#52493a'],
 win:['#ffe08a','#ffc84a','#d8902a'],dark:['#1a2034','#242c44'],iron:['#5a6070','#3e4452','#2a2e38','#1a1c24'],glow:['#3a3420','#2e2a1a'],
 wood:['#8a6440','#6e4e32','#543a24','#3c2818','#281a10'],aw:['#c0392b','#e8e0d0'],bin:['#6a7480','#525a66','#3c424c','#282c34'],
 paper:['#e8dcc0','#c8b890','#a89870'],ink:'#2a2018',cat:'#0a0a12',rat:['#5a5060','#3c3442'],steam:['#6a7090','#525874'],gold:['#ffd43b','#c89a1a'],
 cloth:['#6a3fa0','#5a3088','#46246e','#341a54']};
const sp=sprs();
/* the skyline: pitched roofs and chimney stacks along the horizon, a few lit garret windows */
function skyline(G){for(let x=0;x<W;x++){const b=Math.floor(x/9),seg=x%9,h=6+Math.floor(hs(b,7)*7),pk=Math.min(seg,8-seg)*(hs(b,8)>.5?.7:0),top=Math.round(mT(x)-h-pk);
  for(let y=top;y<=mT(x);y++)px(G,x,y,y===top?C.roof[0]:C.roof[1]);
  if(hs(b,9)>.45&&seg===3){const ch=top-3;for(let y=ch;y<top;y++){px(G,x,y,C.roof[1]);px(G,x+1,y,C.roof[2]);}px(G,x,ch-1,C.roof[0]);px(G,x+1,ch-1,C.roof[0]);}}
 for(let b=0;b<11;b++)if(hs(b,10)>.55){const x=b*9+4,y=Math.round(mT(x)-3);px(G,x,y,C.win[2]);}}
/* a tenement front: bricks, a grid of shuttered or lit windows, a fire escape */
function tenement(G,x,y,w,h){ob(G);rect(G,x,y-h,w,h+1,(i,j)=>j===0?C.brick[0]:i===0?C.brick[1]:i===w-1?C.brick[3]:j%3===0||(i+(Math.floor(j/3)%2)*2)%5===0?C.brick[3]:C.brick[2]);ol(G);
 ob(G);rect(G,x-1,y-h-2,w+2,2,(i,j)=>j===0?C.roof[0]:C.iron[2]);ol(G);
 for(let r=0;r<3;r++)for(let c=0;c<3;c++){const X=x+2+c*5,Y=y-h+3+r*6;ob(G);rect(G,X,Y,3,4,(i,j)=>j===0?C.wood[2]:hs(c,r)>.55?(i===1&&j===1?C.win[0]:C.win[1]):(i===1?C.dark[1]:C.dark[0]));ol(G);}
 ob(G);for(let j=0;j<h-4;j+=6){rect(G,x+w,y-h+8+j,4,1,C.iron[1]);for(let k=0;k<4;k++)px(G,x+w+k,y-h+7+j,k%2?C.iron[2]:C.iron[0]);}for(let j=4;j<h;j++)if(j%2===0)px(G,x+w+3,y-h+j,C.iron[1]);ol(G);
 ob(G);rect(G,x+w-5,y-6,4,7,(i,j)=>j===0?C.wood[1]:i===3?C.wood[4]:C.wood[3]);ol(G);}
/* a torn wanted poster on a wall */
function poster(G,x,y){ob(G);rect(G,x,y,5,6,(i,j)=>(i===4&&j===5)||(i===0&&j===0)?null:j===0?C.paper[0]:i===4?C.paper[2]:C.paper[1]);ol(G);px(G,x+2,y+2,C.ink);px(G,x+1,y+3,C.ink);px(G,x+3,y+3,C.ink);px(G,x+2,y+4,C.ink);px(G,x+1,y+1,C.ink);px(G,x+3,y+1,C.ink);}
/* a dented dustbin with its lid askew */
function bin(G,x,y){ob(G);rect(G,x,y-5,5,6,(i,j)=>j===5?C.bin[3]:j%2===0?C.bin[2]:i===0?C.bin[0]:i===4?C.bin[3]:C.bin[1]);ol(G);ob(G);rect(G,x-1,y-7,6,1,C.bin[0]);rect(G,x+1,y-8,2,1,C.bin[1]);ol(G);}
/* a market stall with a striped awning and a few goods on the counter */
function stall(G,x,y){ob(G);rect(G,x,y-12,1,13,C.wood[2]);rect(G,x+13,y-12,1,13,C.wood[3]);rect(G,x,y-5,14,5,(i,j)=>j===0?C.wood[0]:i%4===0?C.wood[3]:C.wood[2]);ol(G);
 ob(G);for(let j=0;j<4;j++)for(let i=-1-j%2;i<15+j%2;i++)px(G,x+i,y-15+j,j===3&&i%2?null:Math.floor((i+20)/3)%2?C.aw[0]:C.aw[1]);ol(G);
 ob(G);[[2,'#e03131'],[4,'#f08c00'],[7,'#2f9e44'],[10,'#e03131']].forEach(([i,c])=>{px(G,x+i,y-6,c);px(G,x+i+1,y-6,c);px(G,x+i,y-7,c);});ol(G);}
/* a cast-iron drain cover in the cobbles */
function drain(G,x,y){ob(G);rect(G,x,y,6,3,(i,j)=>j===0?C.iron[0]:j===2?C.iron[3]:i%2?C.iron[3]:C.iron[1]);ol(G);}
const TEN=[66,50,16,15];
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:20,ly:8,lr:18,la:2.4});stars(G,16,C.star,14,[20,8,8]);moon(G,20,8,5,C.moon,{});
 skyline(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:4,ny:3,tint:(x,y,z,col,v,d)=>((x+(y%2)*2)%4===0&&d>.3)?C.g1[4]:null});
 wall(G,2,C.brick,{st:'brick'});wall(G,4,C.brick,{st:'brick'});
 lane(G,{p:C.path,f:['#b8ae98','#a49a84','#8e8470','#766e5c','#4a4438'],st:'cobble'});
 /* the top terrace: a tenement with a fire escape, posters, bins and a lamp */
 tenement(G,...TEN);lamp(G,60,48,C.iron,[C.win[0],C.win[2]]);bin(G,88,50);bin(G,8,46);crate(G,12,47,C.wood);drain(G,34,44);
 /* the middle terrace: the market stall, crates, barrels, a lamp */
 stall(G,72,98);crate(G,88,98,C.wood);crate(G,90,91,C.wood);crate(G,4,82,C.wood,'b',C.iron[2]);crate(G,10,83,C.wood);lamp(G,52,96,C.iron,[C.win[0],C.win[2]]);bin(G,20,98);drain(G,44,98);
 /* posters on the walls */
 poster(G,14,61);poster(G,70,61);poster(G,30,104);poster(G,86,103);
 /* the floor */
 bin(G,4,136);crate(G,10,150,C.wood,'b',C.iron[2]);drain(G,20,124);
 return MK.cv(G);}
function fore(){const G=cg();crate(G,0,159,C.wood);bin(G,90,159);return MK.cv(G);}
const sign=signs({post:C.iron,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,1,C.gold[0]);px(G,14,1,C.gold[0]);px(G,15,1,C.gold[1]);px(G,13,2,C.gold[1]);px(G,14,2,C.gold[0]);px(G,15,2,C.gold[1]);},
 born:G=>{px(G,16,3,C.gold[0]);px(G,17,4,C.gold[1]);px(G,16,5,C.gold[0]);}});
/* the Den's doorstep (18 Dec, the user's second review): the jar cut the tenement off at its floor, so a kerb of cobbles with bin bags,
   a dented bin and loose newspapers sits along its foot; the thief is kept whole beside it and the jar's stars drop away */
const DS=(()=>{const G=cg(58,10);ob(G);for(let x=0;x<58;x++){const t=6+Math.round(Math.sin(x*.9)*.6+(hs(x,3)>.6?-1:0));for(let y=t;y<10;y++)px(G,x,y,(x+(y>>1)*2)%5===0?C.g1[4]:y===t?C.g1[0]:C.g1[1+((x>>2)+y)%2]);}
 const BG=['#4a5068','#363c52','#262a3c','#1a1d2a','#10121a'];[[22,6,3.5,3],[41,5,4.5,3.5],[48,6,3,2.6],[54,6,3,2.6],[27,7,2.5,2]].forEach(([x,y,rx,ry])=>ball(G,x,y,rx,ry,BG));
 for(let y=1;y<9;y++)for(let x=31;x<37;x++)px(G,x,y,x===31?C.bin[0]:x===36?C.bin[3]:(y%3===0?C.bin[2]:C.bin[1]));for(let x=30;x<38;x++)px(G,x,0,C.bin[0]);
 [[8,8],[15,9],[45,8],[3,9]].forEach(([x,y])=>{px(G,x,y,C.paper[0]);px(G,x+1,y,C.paper[1]);});ol(G);return MK.cv(G);})();
const thief=boss({id:'B_thief',box:[14,8,84,76],at:[10,72],keep:[[40,20,98,82],[14,48,32,82]],z:146,enc:{k:'fade',dur:1.6},lay:['bg','front'],n:108,hx:48,bk:1});
/* the cat on the wall top: sitting, tail swishing on a whole cycle */
const CAT=[['..k.k..','..kkk..','..kak..','...k...','..kkk..','.kkkkk.'],['k.k.k..','k.kkk..','k.kak..','.k.k...','..kkk..','.kkkkk.'],['..k.k.k','..kkk.k','..kak.k','...k.k.','..kkk..','.kkkkk.']];
const RUN=[['.h.','ckc','.k.','k.k'],['.h.','ckc','.k.','.k.']];
const RAT=[['.rr...','rrrrrt','r.r...'],['.rr...','rrrrrt','.r.r..']];
const WIN=[[0,1],[1,2],[2,0],[0,0],[2,2]];
MAPS.thief={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.8,0],[2,12,.6,50],[1,20,1,80]],C.cloud,sp,'thc');
  /* the lamps: a warm pool of light with a gentle flicker */
  [[61,36],[53,84]].forEach(([x,y],i)=>{const f=(Math.floor(t*6)*3+i)%7?0:1;b.push({k:'lg'+f,x:x-6,y:y-1,w:15,h:15,bk:1,cv:sp('lg'+f,15,15,G=>{for(let j=0;j<15;j++)for(let a=0;a<15;a++){const d=Math.hypot(a-7,j-7);if(d<7.5&&by(a,j)<(7.5-d)/7.5*(f?.4:.55))px(G,a,j,C.glow[0]);}})});});
  /* tenement windows light and go dark, each on its own whole cycle */
  WIN.forEach(([c,r],i)=>{const P=11+i*4,on=((t+i*3.7)%P)<P*.55,X=TEN[0]+2+c*5,Y=TEN[1]-TEN[3]+3+r*6,k='tw'+(on?1:0);b.push({k,x:X,y:Y,w:3,h:4,bk:1,cv:sp(k,3,4,G=>rect(G,0,0,3,4,(a,j)=>j===0?C.wood[2]:on?(a===1&&j===1?C.win[0]:C.win[1]):(a===1?C.dark[1]:C.dark[0])))});});
  /* a cutpurse with a sack runs the rooftops, wrapping off the map */
  {const x=drift(t,7,3,30),fr=Math.floor(t*8)%2;b.push({k:'ru'+fr,x,y:Math.round(mT(Math.max(0,Math.min(W-1,x+1)))-12-(fr?1:0)),w:3,h:4,bk:1,cv:sp('ru'+fr,3,4,G=>grid(RUN[fr],{h:'#1a1c2c',k:C.cat,c:'#2a2a3a'},G,0,0))});}
  /* the cat on the wall top */
  {const f=Math.floor(t*3)%8,fr=f===2?1:f===5?2:0;b.push({k:'ca'+fr,x:88,y:53,w:7,h:6,cv:sp('ca'+fr,7,6,G=>grid(CAT[fr],{k:C.cat,a:'#ffd43b'},G,0,0))});}
  /* rats scurry along the gutters and wrap */
  [[12,108,0],[-9,141,60],[15,66,25]].forEach(([v,y,ph],i)=>{const x=drift(t,Math.abs(v),6,ph),X=v<0?W-6-x:x,fr=Math.floor(t*10+i)%2,k='ra'+fr+(v<0?'l':'r');b.push({k,x:X,y,w:6,h:3,cv:sp(k,6,3,G=>{RAT[fr].forEach((row,j)=>[...row].forEach((ch,a)=>{if(ch!=='.')px(G,v<0?5-a:a,j,ch==='t'?C.rat[1]:C.rat[0]);}));})});});
  /* steam curls up from the drains, three puffs each on a whole cycle */
  [[36,44],[46,98],[22,124]].forEach(([x,y],i)=>{for(let k=0;k<2;k++){const u=((t*.6+k/2+i*.21)%1),X=Math.round(x+1+Math.sin(u*5+i)*1.5),Y=Math.round(y-2-u*8),f=u<.45?0:1;if(u>.85)continue;b.push({k:'st'+f,x:X,y:Y,w:4,h:3,bk:1,cv:sp('st'+f,4,3,G=>{for(let j=0;j<3;j++)for(let a=0;a<4;a++)if((a+j)%2===f&&!(j!==1&&(a===0||a===3)))px(G,a,j,C.steam[f]);})});}});
  /* a coin glints in the gutter now and then */
  {const f=Math.floor(t*4)%11;if(f<2)b.push({k:'gl'+f,x:31,y:129,w:3,h:3,cv:sp('gl'+f,3,3,G=>{px(G,1,1,C.gold[0]);if(!f){px(G,0,1,'#fff');px(G,2,1,'#fff');px(G,1,0,'#fff');px(G,1,2,'#fff');}})});}
  b.push({k:'dstp',x:38,y:139,w:58,h:10,cv:DS,z:146.02});b.push(thief.frame(t));}};
};

/* ---------- The Tide's map (art/maps/tide-map.js, 18 Dec 2026): a storm coast at night, rain over a black sea, a striped lighthouse sweeping its beam, sand dunes held by marram grass behind old sea walls, nets drying on posts, an upturned boat, lobster pots and a jetty running into the surf.
 The sea serpent rises out of the shallows at the boss stop, drawn by its own jar scene (FXS.B_tide) at its true size.
 The tide rolls in and out on a whole 8 s cycle, the beam turns on a whole 6 s turn, rain falls and gulls wheel and wrap off the map: nothing visibly restarts. ---------- */
MPF.tide=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,crate,drift,zz}=MK;
const C={sky:['#0a1428','#0c1a32','#10203a','#142842','#1a304c','#203854','#28425e','#304c68','#3a5672'],
 cloud:['#2e4060','#24344e','#1c2a40','#141e30'],sea:['#1c3a5e','#163050','#102642','#0c1c34'],foam:['#d8ecf4','#9ac4dc','#5e90b4'],
 g1:['#9a9484','#888274','#767064','#645e54','#524c44'],g2:['#888274','#767064','#645e54','#524c44','#423e38'],g3:['#7e786a','#6c665a','#5a564c','#4a463e','#3a3732'],
 wet:['#4e4c48','#44423e','#3a3834'],stone:['#7e8a94','#66727c','#505a64','#3c444e','#282e36'],path:['#8a7a5e','#76684e','#625640','#4e4434','#3a3228'],
 plank:['#9a7a54','#806446','#664e36','#4c3a28','#32261a'],grass:['#6a8a4a','#56763a','#42602e'],red:['#e03c3c','#b02a2a','#7a1c1c'],white:['#e8eef0','#c0cad0','#8e9aa4'],
 lamp:['#fff6c0','#ffd43b'],beam:['#a8a890','#6e7470'],net:['#4a5a5a','#3a4646'],rope:['#c8a870','#9a7e50'],rain:['#7a9ac0','#5a7aa0'],gull:['#e8eef0','#5a6470'],
 cloth:['#1c7ed6','#1864ab','#104a80','#0a3058']};
const sp=sprs();
/* the striped lighthouse with its lamp room and gallery */
function lighthouse(G,x,y,h){ob(G);for(let j=0;j<h;j++){const w=Math.round(5+(j/h)*3),band=Math.floor(j/4)%2;for(let i=0;i<w;i++){const X=x+i-(w>>1),sh=i===0?0:i>=w-2?2:1;px(G,X,y-j,band?C.red[sh]:C.white[sh]);}}ol(G);
 ob(G);rect(G,x-4,y-h,9,1,C.stone[3]);rect(G,x-2,y-h-4,5,4,(i,j)=>i===0||i===4?C.stone[2]:j===0?C.stone[1]:C.lamp[i===2?0:1]);rect(G,x-3,y-h-5,7,1,C.red[1]);rect(G,x-1,y-h-6,3,1,C.red[2]);px(G,x,y-h-7,C.stone[2]);ol(G);
 ob(G);rect(G,x-1,y-3,2,3,C.plank[3]);ol(G);}
/* an upturned rowboat on the sand */
function boat(G,x,y){ob(G);for(let j=0;j<5;j++){const l=x+Math.round(j*.4)+(j===0?2:0),r=x+15-Math.round(j*.4)-(j===0?2:0);for(let i=l;i<=r;i++)px(G,i,y-4+j,j===0?C.plank[0]:j===4?C.plank[4]:i===l?C.plank[1]:(j%2?C.plank[2]:C.plank[1]));}ol(G);ob(G);rect(G,x+3,y+1,10,1,C.plank[4]);ol(G);}
/* nets strung between two posts, sagging */
function nets(G,x,y,w){ob(G);rect(G,x,y-9,1,10,C.plank[2]);rect(G,x+w,y-9,1,10,C.plank[3]);ol(G);ob(G);for(let i=1;i<w;i++){const s=Math.round(Math.sin(i/w*Math.PI)*2);for(let j=0;j<6;j++)if((i+j)%2===0)px(G,x+i,y-8+s+j,j===0?C.rope[1]:C.net[j%2]);}ol(G);}
/* a lobster pot: a little slatted dome */
function pot(G,x,y){ob(G);for(let j=0;j<4;j++){const w=j===0?3:5;for(let i=0;i<w;i++)px(G,x+i+(w===3?1:0),y-3+j,i%2?C.plank[3]:C.plank[1]);}ol(G);}
/* a rope coil */
function coil(G,x,y){ob(G);for(let i=-3;i<=3;i++){px(G,x+i,y,C.rope[Math.abs(i)%2]);if(Math.abs(i)<3)px(G,x+i,y-1,C.rope[(Math.abs(i)+1)%2]);}ol(G);}
/* the jetty: planks on piles running out over the floor */
function jetty(G,x0,x1,y){ob(G);for(let x=x0;x<=x1;x++){px(G,x,y,C.plank[0]);px(G,x,y+1,x%4===0?C.plank[4]:C.plank[2]);px(G,x,y+2,C.plank[3]);}for(let x=x0+1;x<=x1;x+=5)for(let j=3;j<9;j++)px(G,x,y+j,j<5?C.plank[3]:C.plank[4]);ol(G);}
/* marram grass tufts on the dunes */
function marram(G,x,y){if(mpd(x,y)<3)return;px(G,x,y,C.grass[1]);px(G,x-1,y-1,C.grass[0]);px(G,x+1,y-1,C.grass[2]);px(G,x,y-2,C.grass[0]);px(G,x-2,y-2,C.grass[1]);}
/* the shoreline on the floor: sea where the tide reaches, L in -1..1 */
const shore=(x,y,L)=>{const w=Math.sin(x/6)*1.2+Math.sin(y/5+x/9)*1.1,dx=(x-106)/(45+L*1.5),dy=(y-136)/28;return y>152-L*2+w||dx*dx+dy*dy<1+w*.04;};
function world(){const G=cg();sky(G,C.sky,{pw:1.15,lx:30,ly:16,lr:24,la:1.6});stars(G,8,['#4a6080','#8aa0c0'],10);
 /* the open sea below the horizon */
 ridge(G,x=>5+Math.sin(x/9)*.6,C.sea,{lit:2,dn:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:4,tint:(x,y,z,col,v,d)=>z===5&&shore(x,y,1.4)?C.wet[v>2?2:v>1?1:0]:null});
 wall(G,2,C.stone,{st:'stone',moss:['#4a7a5a','#2e5a44']});wall(G,4,C.stone,{st:'block',moss:['#4a7a5a','#2e5a44']});
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 /* the top terrace: the lighthouse, nets and the boat */
 lighthouse(G,84,53,20);nets(G,64,50,10);boat(G,44,52);coil(G,30,47);for(const[x,y]of[[18,40],[40,42],[70,40],[94,48],[60,52],[12,54]])marram(G,x,y);
 /* the middle terrace: lobster pots, rope, a mooring post, dune grass */
 pot(G,74,96);pot(G,80,97);pot(G,77,92);coil(G,88,98);nets(G,6,82,12);ob(G);rect(G,60,92,2,6,C.plank[2]);ol(G);for(const[x,y]of[[24,76],[44,82],[70,84],[90,80],[54,100],[16,98]])marram(G,x,y);
 /* the floor: the jetty, rocks at the tide line */
 jetty(G,46,66,146);rock(G,8,140,4,3,C.stone,'#3e6a4a');rock(G,16,150,3,2,C.stone,'#3e6a4a');for(const[x,y]of[[6,118],[16,126],[4,154]])marram(G,x,y);
 return MK.cv(G);}
function fore(){const G=cg();rock(G,4,159,5,3,C.stone,'#3e6a4a');return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,
 orn:G=>{for(let i=0;i<4;i++)px(G,12+i,1+(i%2),C.foam[i%2]);},
 born:G=>{px(G,16,3,C.foam[0]);px(G,17,4,C.foam[1]);px(G,16,5,C.foam[0]);}});
/* the serpent rises out of a swell of its own sea (18 Dec): keep only its coils (the jar's moon and water line drop away), and the swell hides where the jar cut it */
const WL=139,ser=boss({id:'B_tide',box:[16,34,82,48],at:[36,108],q:5,keep:[[30,58,98,81]],cut:(X,Y)=>Y>78,mask:(x,y)=>x<65||y>WL,enc:{k:'rise',dur:1.8,clip:()=>WL+1},lay:['back','front'],n:83,hx:48,bk:1});
/* the foam where its neck leaves the sea, 4 frames */
const FM=[];function foamF(k,x0,x1){const key=k+':'+x0+':'+x1;if(FM[key])return FM[key];const G=cg(x1-x0+8,4);for(let x=0;x<x1-x0+8;x++){const e=Math.abs(x-(x1-x0+8)/2)/((x1-x0+8)/2),h=hs(x,k)<.5?1:0;px(G,x,2,C.foam[e>.8?2:e>.5?1:0]);if(e<.85)px(G,x,3,C.foam[(x+k)%3===0?0:1]);if(e<.6&&(x+k)%3!==1||h&&e<.75)px(G,x,1,C.foam[e<.3?0:1]);if(e<.35&&(x*3+k)%5===0)px(G,x,0,C.foam[0]);}return FM[key]=MK.cv(G);}
/* the sea on the floor, 16 cached frames: the tide line swells and falls and the surf rolls in */
const SEA=[],WY=112;
function seaF(k){if(SEA[k])return SEA[k];const L=Math.sin(k/16*Math.PI*2),G=cg(W,H-WY);
 for(let y=WY;y<H;y++)for(let x=0;x<W;x++){if(zz(x,y)!==5||!shore(x,y,L))continue;const e=shore(x,y-1,L)&&shore(x-1,y,L)&&shore(x+1,y,L)?shore(x,y-2,L)&&shore(x-2,y,L)?2:1:0,u=(x*.7+y*2.3+k*1.5)%9;
  px(G,x,y-WY,e===0?C.foam[0]:e===1?C.foam[(x+k)%3===0?0:1]:u<1?C.foam[2]:(y+Math.floor((x+k)/3))%5===0?C.sea[0]:C.sea[1+((y>>2)&1)]);}
 return SEA[k]=MK.cv(G);}
/* the lighthouse beam: 12 cached angles turning once every 6 s */
const BM=[];
function beamF(k){if(BM[k])return BM[k];const G=cg(W,34),a=k/12*Math.PI*2,cx=84,cy=28,lx=Math.cos(a),ly=Math.sin(a);if(ly<.35){for(let r=3;r<90;r++){const hw=1+r*.09*Math.max(.25,Math.abs(ly)+.15);for(let w=-hw;w<=hw;w+=.5){const X=Math.round(cx+lx*r),Y=Math.round(cy-r*.08+w*.5+ly*r*.1);if(Y<0||Y>=34||X<0||X>=W||Y>mT(X)-1)continue;if(by(X,Y)<.6-r/150)px(G,X,Y,r<25?C.beam[0]:C.beam[1]);}}}return BM[k]=MK.cv(G);}
const RN=Array.from({length:40},(_,i)=>[hs(i,1)*(W+20),60+hs(i,2)*20,hs(i,3)]);
const GULL=[['g...g','.g.g.','..d..'],['.....','ggdgg','.....'],['.....','.gdg.','g...g']];
MAPS.tide={world,fore,sign,
 fx(b,t,P,st){
  {const k=Math.floor(t*2)%12;b.push({k:'bm'+k,x:0,y:0,w:W,h:34,bk:1,cv:beamF(k)});}
  clouds(b,t,[[0,2,1.6,0],[1,10,1.2,40],[2,18,2,70]],C.cloud,sp,'tdc');
  /* the tide on the floor */
  {const k=Math.floor(t*2)%16;b.push({k:'sea'+k,x:0,y:WY,w:W,h:H-WY,bk:1,cv:seaF(k)});}
  /* the lamp blinks bright as the beam faces you */
  if(Math.floor(t*2)%12<2)b.push({k:'lb',x:83,y:29,w:3,h:3,bk:1,cv:sp('lb',3,3,G=>{px(G,1,0,'#fff');px(G,0,1,'#fff');px(G,1,1,'#fff');px(G,2,1,'#fff');px(G,1,2,'#fff');})});
  /* rain */
  RN.forEach(([x0,v,s],i)=>{const span=H+10,u=(t*v+s*span)%span,y=Math.round(u-6),x=Math.round(((x0-u*.25)%(W+20)+W+20)%(W+20))-10,k='tr'+(i%2);b.push({k,x,y,w:1,h:3,cv:sp(k,1,3,G=>{px(G,0,0,C.rain[i%2]);px(G,0,1,C.rain[i%2]);px(G,0,2,C.rain[1]);})});});
  /* gulls wheel across and wrap */
  [[5,20,0],[4,38,50],[6,70,25]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*4+i)%3,Y=Math.round(y+Math.sin(t*.8+i*2)*3);b.push({k:'gu'+fr,x,y:Y,w:5,h:3,cv:sp('gu'+fr,5,3,G=>grid(GULL[fr],{g:C.gull[0],d:C.gull[1]},G,0,0))});});
  {const f=ser.frame(t);if(f){b.push(f);const e=MK.ST.ea;if(e>=0){const n=ser.span?ser.span(f):null;const x0=67,x1=80,k=Math.floor(t*6)%4;b.push({k:"tfm"+k,x:x0-4,y:WL-1,w:x1-x0+8,h:4,cv:foamF(k,x0,x1),z:146});}}}}};
};

/* ---------- The Wilt's map (art/maps/wilt-map.js, 18 Dec 2026): a parched badland at noon, a white-hot sky over flat-topped mesas, cracked clay terraces between sandstone walls, a dry well, a bleached skull, dead cactus and a row of sunflowers bowed and burnt.
 The Wilt itself, a vast angry sun, hangs low over the boss stop, drawn by its own jar scene (FXS.B_wilt) at its true size.
 Heat haze shimmers on a whole cycle, tumbleweeds roll and dust devils drift and wrap off the map, vultures circle on closed loops: nothing visibly restarts. ---------- */
MPF.wilt=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,deadTree,drift}=MK;
const C={sky:['#f8e8b0','#f6dc9c','#f2cc84','#eebc70','#e8aa5e','#e09850','#d88848','#cc7a40','#c06c3a'],
 mesa:['#e09060','#b4603a','#8a4428'],mesa2:['#e8aa78','#c88058'],
 g1:['#cc8c5c','#bc7c50','#aa6e46','#94603c','#7c5032'],g2:['#bc7c50','#aa6e46','#94603c','#7c5032','#66422a'],g3:['#b47650','#a26844','#8e5a3a','#784c30','#623e28'],
 crack:'#6a3e24',stone:['#e0b07a','#c8945e','#ac7a4a','#8e6038','#6e4628'],path:['#f6e6c4','#ead6ac','#d8c092','#bea478','#9e865e'],
 bone:['#f4ecd8','#d8ccb0','#a89c80'],cac:['#8a8a5a','#6e6e44','#545432'],bark:['#7a5a3e','#5e442e','#44301e'],
 sun:['#3a2a12','#ffd43b','#e8a020'],petal:['#f2c234','#d8961e','#a86a12'],tw:['#a88a5a','#8a6e44','#6a5232'],vul:['#2a201c','#4a3a32','#c84a3a'],haze:['#fff0c0','#f6e0a8'],
 cloth:['#e8590c','#c44a08','#a03a06','#7a2c04'],wood:['#a07a52','#866440','#6a4e30','#503a22','#36261a']};
const sp=sprs();
/* a flat-topped mesa on the horizon */
function mesa(G,x,w,h,s){for(let i=0;i<w;i++){const X=x+i;if(X<0||X>=W)continue;const e=Math.min(i,w-1-i),top=Math.round(mT(X)-h+Math.max(0,3-e)*1.4);for(let y=top;y<=mT(X);y++)px(G,X,y,y===top?s[0]:(i<w*.3?s[0]:s[1])===s[0]&&(y-top)%4===0?s[2]:i>w*.7?s[2]:s[1]);}}
/* cracked clay: a tint that draws a crack network over the terraces */
const crack=(x,y)=>{const a=vn(x/5,y/3.5),b=vn(x/4+9,y/5+3);return Math.abs(a-.5)<.012||Math.abs(b-.5)<.01;};
/* a dead saguaro, dry and grey */
function cactus(G,x,y,h){ob(G);rect(G,x,y-h,3,h+1,(i,j)=>j===0&&i!==1?null:i===0?C.cac[0]:i===2?C.cac[2]:C.cac[1]);rect(G,x-3,y-h+4,3,2,C.cac[1]);rect(G,x-3,y-h+1,2,3,(i,j)=>i?C.cac[1]:C.cac[0]);rect(G,x+3,y-h+6,2,2,C.cac[2]);rect(G,x+4,y-h+3,2,3,(i,j)=>i?C.cac[2]:C.cac[1]);ol(G);}
/* a bleached steer skull with horns */
function skull(G,x,y){ob(G);grid(['b......b','.b....b.','..bbbb..','.bbbbbb.','.bkbbkb.','..bbbb..','..bccb..','...bb...'],{b:C.bone[0],k:'#3a2a1e',c:C.bone[2]},G,x,y-7);ol(G);}
/* a dry stone well with a broken windlass */
function well(G,x,y){ob(G);rect(G,x,y-5,10,6,(i,j)=>j===0?C.stone[0]:i===0?C.stone[1]:i===9?C.stone[3]:(i+j*2)%4===0?C.stone[3]:C.stone[2]);ol(G);ob(G);rect(G,x+1,y-12,1,7,C.wood[2]);rect(G,x+8,y-12,1,7,C.wood[3]);rect(G,x+1,y-12,8,1,C.wood[1]);px(G,x+5,y-11,C.wood[3]);px(G,x+5,y-10,C.wood[3]);ol(G);ob(G);rect(G,x+1,y-6,8,1,'#2a1a10');ol(G);}
/* a sunflower bowed and burnt by the heat */
function sunflower(G,x,y,h,bow){ob(G);rope(G,[[x,y,.6],[x,y-h*.7,.5],[x+bow,y-h,.5]],['#6a6a3a','#525228','#3a3a1c']);ol(G);ob(G);const hx=x+bow+(bow>0?1:-1),hy=y-h+1;for(let i=-3;i<=3;i++)for(let j=-2;j<=3;j++){const r=Math.hypot(i,j-.5);if(r<3.4)px(G,hx+i,hy+j,r<1.7?(j>0?'#3a2412':'#5a3a1a'):C.petal[r>2.8?2:(i+j+9)%2]);}px(G,x-1,y-Math.round(h*.4),C.cac[1]);px(G,x+1,y-Math.round(h*.5),C.cac[2]);ol(G);}
/* a cow-skull warning post: a plank on a stake */
function post(G,x,y){ob(G);rect(G,x,y-8,1,9,C.wood[3]);rect(G,x-3,y-7,7,3,(i,j)=>j===0?C.wood[0]:C.wood[2]);ol(G);}
function world(){const G=cg();sky(G,C.sky,{pw:.8,lx:48,ly:30,lr:60,la:1});
 mesa(G,-4,22,10,C.mesa);mesa(G,30,16,6,C.mesa2);mesa(G,58,26,12,C.mesa);mesa(G,84,14,5,C.mesa2);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:5,tint:(x,y,z,col,v,d)=>crack(x,y)&&mpd(x,y)>3?C.crack:null});
 wall(G,2,C.stone,{st:'block'});wall(G,4,C.stone,{st:'block'});
 lane(G,{p:C.path,f:C.stone,st:'sand'});
 /* the top terrace: dead cactus, the skull, a stake */
 cactus(G,72,52,12);cactus(G,90,48,8);skull(G,8,48);rock(G,60,50,4,2,C.stone);post(G,26,38);
 /* the middle terrace: the dry well, a row of burnt sunflowers, a dead tree */
 well(G,74,96);[[62,98,10,2],[66,99,12,3],[86,96,11,-2],[90,98,9,3]].forEach(a=>sunflower(G,...a));deadTree(G,10,94,20,C.bark,{lean:.15});skull(G,40,100);rock(G,52,80,3,2,C.stone);
 /* the floor */
 cactus(G,8,140,10);rock(G,18,126,3,2,C.stone);
 return MK.cv(G);}
function fore(){const G=cg();rock(G,6,159,5,3,C.stone);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,14,0,C.sun[1]);px(G,13,1,C.sun[1]);px(G,14,1,C.sun[2]);px(G,15,1,C.sun[1]);px(G,14,2,C.sun[1]);},
 born:G=>{px(G,16,3,C.petal[0]);px(G,17,4,C.petal[1]);px(G,16,5,C.petal[0]);}});
const sun=boss({id:'B_wilt',box:[-6,10,112,72],keep:[[20,30,80,78]],at:[17,-2],q:7,mask:(x,y)=>y>=mT(x),enc:{k:'rise',dur:2.4,clip:x=>mT(x)},lay:['bg'],n:56,hx:48,bk:1});
/* heat haze: 8 cached frames of wavering bright lines low over the horizon and each terrace */
const HZ=[];
function hazeF(k){if(HZ[k])return HZ[k];const G=cg(W,12);for(let r=0;r<3;r++)for(let x=0;x<W;x++){const y=Math.round(2+r*4+Math.sin(x/5+k/8*Math.PI*2+r*2)*1.2);if(by(x,y)<.2&&(x+r*3)%4===0)px(G,x,y,C.haze[r%2]);}return HZ[k]=MK.cv(G);}
const TW=[['.tt.','tbbt','tbbt','.tt.'],['.tt.','tbtt','ttbt','.tt.'],['.tt.','ttbt','tbbt','.tt.'],['.tt.','tbbt','tbtt','.tt.']];
const VUL=[['v.....v','vv...vv','.vvhvv.','...r...'],['.......','vvvhvvv','.v...v.','...r...']];
MAPS.wilt={world,fore,sign,
 fx(b,t,P,st){
  {const k=Math.floor(t*4)%8;[[0,22],[0,62],[0,104]].forEach(([x,y],i)=>b.push({k:'hz'+k,x,y,w:W,h:12,bk:1,cv:hazeF((k+i*3)%8)}));}
  /* vultures circling on closed loops high over the stop */
  [[30,16,10,0],[66,10,8,2.1],[50,26,12,4]].forEach(([cx,cy,r,ph],i)=>{const a=t*.5+ph,x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r*.35),fr=Math.floor(t*3+i)%2;b.push({k:'vu'+fr,x,y,w:7,h:4,cv:sp('vu'+fr,7,4,G=>grid(VUL[fr],{v:C.vul[0],h:C.vul[1],r:C.vul[2]},G,0,0))});});
  /* tumbleweeds roll and bounce across each terrace, wrapping off the map */
  [[9,48,0],[7,92,40],[11,134,70]].forEach(([v,y,ph],i)=>{const x=drift(t,v,4,ph),fr=Math.floor(t*v/2)%4,Y=y-Math.abs(Math.round(Math.sin(t*5+i)*2));b.push({k:'tw'+fr,x,y:Y,w:4,h:4,cv:sp('tw'+fr,4,4,G=>grid(TW[fr],{t:C.tw[0],b:C.tw[2]},G,0,0))});});
  /* a dust devil wanders the top terrace and wraps */
  {const x=drift(t,4,5,20),f=Math.floor(t*8)%3;b.push({k:'dd'+f,x,y:36,w:5,h:10,bk:1,cv:sp('dd'+f,5,10,G=>{for(let j=0;j<10;j++){const w=1+Math.floor(j/4),o=Math.round(Math.sin(j*.9+f*2)*1);for(let i=-w;i<=w;i++)if((i+j+f)%2===0)px(G,2+i+o,j,C.path[j%2?1:2]);}})});}
  b.push(sun.frame(t));}};
};

/* ---------- The Blackout's map (art/maps/dark-map.js, 18 Dec 2026): a suburb in a power cut, a moonless overcast night, terraced houses with dead windows, power poles and sagging lines, a burnt-out transformer, dead street lamps, a phone box, hedges and wheelie bins, one candle in one window.
 The thing in the dark rises behind the boss stop, drawn by its own jar scene (FXS.B_dark) at its true size, its violet rim the brightest light on the map.
 The power surges back for a breath on a whole 9 s cycle (lamps and windows flash on, then die), the transformer spits sparks, moths circle the last lamp, fireflies drift on closed loops: nothing visibly restarts. ---------- */
MPF.dark=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,lamp,drift}=MK;
const C={sky:['#08080e','#0a0a12','#0c0c16','#0e0e1a','#12121e','#141422','#181826','#1c1c2a','#20202e'],
 cloud:['#1e1e2c','#181824','#12121c','#0e0e16'],roof:['#24222e','#1c1a24','#14121a'],
 g1:['#262a30','#22262c','#1e2228','#1a1e22','#16181c'],g2:['#22262c','#1e2228','#1a1e22','#16181c','#121418'],g3:['#1e2228','#1a1e22','#16181c','#121418','#0e1014'],
 brick:['#4a3a3a','#3c2e2e','#302424','#241a1a','#181010'],path:['#3e4048','#34363e','#2a2c34','#22242a','#1a1c20'],flag:['#4a4c54','#40424a','#36383e','#2c2e34','#1e2024'],
 win:['#ffe08a','#ffc84a','#c8902a'],dark:['#14161e','#1c1e28'],iron:['#4a4e58','#363a44','#262a32','#16181e'],wire:'#0a0a0e',glow:['#3a3418','#2a2612'],cand:['#ffb84a','#c86a1a'],
 hedge:['#2a3a2a','#22301e','#1a2618','#121c10'],bin:['#2e4a34','#243c2a','#1a2c1e'],red:['#7a2424','#5a1a1a','#3c1010'],spark:['#ffffff','#a8e0ff','#5aa0ff'],moth:['#a8a090','#6a6458'],fly:['#d8ff7a','#7aa03a'],
 violet:['#6a3aa0','#4a2a78'],cloth:['#5f3dc4','#4c2fa0','#3a2380','#28185c']};
const sp=sprs();
/* a row of terraced houses: brick fronts, gabled roofs, dark windows; LW lists the windows that light when the power surges */
const LW=[];
function houses(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*10;ob(G);rect(G,X,y-10,10,11,(i,j)=>j===10?C.brick[4]:i===0?C.brick[1]:i===9?C.brick[3]:j%3===0||(i+(Math.floor(j/3)%2)*2)%5===0?C.brick[3]:C.brick[2]);ol(G);
  ob(G);for(let j=0;j<5;j++)for(let i=-1+j;i<=10-j;i++)px(G,X+i,y-11-j,j===0?C.roof[2]:i===-1+j?C.roof[0]:C.roof[1]);rect(G,X+7,y-17,2,3,C.roof[1]);ol(G);
  [[2,y-8],[6,y-8],[2,y-4]].forEach(([i,Y],w)=>{ob(G);rect(G,X+i,Y,2,3,(a,j)=>a===0?C.dark[1]:C.dark[0]);ol(G);LW.push([X+i,Y]);});
  ob(G);rect(G,X+6,y-4,2,5,C.red[k%2?2:1]);ol(G);}}
/* a power pole with a crossarm and insulators */
function pole(G,x,y,h){ob(G);rect(G,x,y-h,1,h+1,C.iron[2]);rect(G,x-3,y-h+1,7,1,C.iron[1]);px(G,x-3,y-h,C.iron[0]);px(G,x+3,y-h,C.iron[0]);ol(G);}
/* a sagging wire between two points */
function wire(G,x0,y0,x1,y1,s){for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0),y=Math.round(y0+(y1-y0)*u+Math.sin(u*Math.PI)*s);px(G,x,y,C.wire);}}
/* the transformer box on a plinth, scorched */
function trans(G,x,y){ob(G);rect(G,x,y-7,8,8,(i,j)=>j===7?C.iron[3]:j===0?C.iron[0]:i===0?C.iron[1]:i===7?C.iron[3]:j%3===1?C.iron[3]:C.iron[2]);ol(G);px(G,x+3,y-4,'#c8a020');px(G,x+4,y-4,'#c8a020');px(G,x+3,y-3,'#2a2a2a');px(G,x+5,y-7,'#0a0a0a');px(G,x+6,y-6,'#0a0a0a');}
/* a red phone box, its light out */
function phone(G,x,y){ob(G);rect(G,x,y-12,6,13,(i,j)=>j===0||j===12?C.red[2]:i===0?C.red[0]:i===5?C.red[2]:(j>2&&j<9&&i>0&&i<5)?(j%2?C.dark[1]:C.dark[0]):C.red[1]);rect(G,x+1,y-13,4,1,C.red[1]);ol(G);}
/* a wheelie bin */
function wbin(G,x,y){ob(G);rect(G,x,y-6,5,7,(i,j)=>j===0?C.bin[0]:i===4?C.bin[2]:C.bin[1]);px(G,x,y+1,'#0a0a0a');px(G,x+4,y+1,'#0a0a0a');ol(G);}
const LAMPS=[[56,46],[86,96],[40,82],[16,140]],CAND=[73,40];
function world(){const G=cg();sky(G,C.sky,{pw:.9,lx:48,ly:120,lr:40,la:.6});
 ridge(G,x=>4+Math.floor(hs(Math.floor(x/7),2)*4)+(x%7<2?2:0),C.roof,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5});
 wall(G,2,C.brick,{st:'brick'});wall(G,4,C.brick,{st:'brick'});
 lane(G,{p:C.path,f:C.flag,st:'flag'});
 /* the top terrace: a row of houses, a power pole and its wires, a lamp */
 houses(G,64,51,3);pole(G,6,46,14);pole(G,34,40,14);wire(G,6,33,34,27,2);wire(G,6,34,34,28,3);wire(G,34,27,64,30,3);wire(G,34,28,64,31,4);
 LAMPS.forEach(([x,y])=>lamp(G,x,y,C.iron,[C.dark[1],C.dark[0]]));bush(G,16,52,3,C.hedge,3);wbin(G,92,56);
 /* the middle terrace: the transformer, the phone box, hedges and bins */
 trans(G,62,98);phone(G,74,98);bush(G,8,96,4,C.hedge,4);bush(G,92,84,3,C.hedge,2);wbin(G,44,98);wbin(G,50,98);pole(G,58,82,12);
 /* the floor */
 bush(G,6,124,3,C.hedge,2);
 return MK.cv(G);}
function fore(){const G=cg();bush(G,4,159,4,C.hedge,3);bush(G,92,159,4,C.hedge,2);return MK.cv(G);}
const sign=signs({post:C.iron,board:['#4a4048','#3a3238','#2c262a','#201a1e','#140f12'],cloth:C.cloth,
 orn:G=>{px(G,14,1,C.win[2]);px(G,14,2,C.win[2]);px(G,13,0,C.iron[0]);px(G,15,0,C.iron[0]);},
 born:G=>{px(G,16,3,C.violet[0]);px(G,17,4,C.violet[1]);px(G,16,5,C.violet[0]);}});
/* the Dark rises out of a pool of its own dark (18 Dec): the jar stops it on the jar's floor, and the pool hides that line */
const DP=MK.pool(84,11,['#050508','#0a0a10','#3a2a5a'],[C.violet[0],C.violet[1],'#1a1226'],4),beast=boss({id:'B_dark',box:[0,36,98,48],at:[0,100],z:140,keep:[[20,45,80,82]],enc:{k:'fade',dur:1.8},lay:['bg','front'],n:108,hx:48,bk:1,lv:()=>({dk:0})});
const MOTH=[['m.m','.b.'],['.m.','mbm']];
MAPS.dark={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.5,0],[2,12,.4,40],[1,20,.6,70]],C.cloud,sp,'dkc');
  /* the surge: for half a second every 9 s every lamp and window flashes on, flickers, then dies */
  const L=t%9,on=L<.18||(L>.3&&L<.55);
  if(on){LAMPS.forEach(([x,y])=>{b.push({k:'sg',x:x-6,y:y-17,w:15,h:15,bk:1,cv:sp('sg',15,15,G=>{for(let j=0;j<15;j++)for(let a=0;a<15;a++){const d=Math.hypot(a-7,j-7);if(d<7.5&&by(a,j)<(7.5-d)/7.5*.6)px(G,a,j,C.glow[0]);}})});b.push({k:'sl',x:x+1,y:y-11,w:3,h:4,cv:sp('sl',3,4,G=>rect(G,0,0,3,4,(i,j)=>j===0?C.iron[0]:i===1&&j<3?C.win[0]:C.win[1]))});});
   LW.forEach(([x,y],i)=>{if(hs(i,5)>.35)b.push({k:'wl',x,y,w:2,h:3,bk:1,cv:sp('wl',2,3,G=>rect(G,0,0,2,3,(a,j)=>a===0&&j===0?C.win[0]:C.win[1]))});});}
  /* one candle burns in one window the whole time */
  {const f=Math.floor(t*6)%3;b.push({k:'cd'+f,x:LW[4][0],y:LW[4][1],w:2,h:3,bk:1,cv:sp('cd'+f,2,3,G=>{px(G,0,f===1?0:1,C.cand[0]);px(G,1,1,C.cand[1]);px(G,0,2,C.cand[1]);px(G,1,2,C.dark[0]);})});}
  /* the transformer spits sparks: a burst on a whole 3 s cycle */
  {const u=t%3;if(u<.5){const f=Math.floor(u*12)%3;b.push({k:'sp'+f,x:64,y:85,w:7,h:6,cv:sp('sp'+f,7,6,G=>{for(let k=0;k<5;k++){const a=k*1.25+f,r=1+f;px(G,3+Math.round(Math.cos(a)*r*1.3),3+Math.round(Math.sin(a)*r),C.spark[k%3]);}px(G,3,3,'#fff');})});}}
  /* moths circle the dead lamp in the middle terrace, on closed loops */
  for(let i=0;i<3;i++){const a=t*(2+i*.4)+i*2.1,x=Math.round(88+Math.cos(a)*(3+i)),y=Math.round(87+Math.sin(a*1.3)*2.5),fr=Math.floor(t*10+i)%2;b.push({k:'mo'+fr,x,y,w:3,h:2,cv:sp('mo'+fr,3,2,G=>grid(MOTH[fr],{m:C.moth[0],b:C.moth[1]},G,0,0))});}
  /* fireflies drift on closed loops over the hedges and the floor */
  [[14,46,0],[90,78,1.3],[10,90,2.6],[30,118,3.9],[20,150,5.2],[70,40,.7]].forEach(([x,y,ph],i)=>{const X=Math.round(x+Math.sin(t*.6+ph)*4),Y=Math.round(y+Math.sin(t*.9+ph*2)*2),lit=Math.sin(t*1.7+ph*3)>.2;if(lit)b.push({k:'ff'+(i%2),x:X,y:Y,w:1,h:1,cv:sp('ff'+(i%2),1,1,G=>px(G,0,0,C.fly[i%2]))});});
  {const f=beast.frame(t);if(f){b.push(f);b.push({k:'dpl',x:6,y:138,w:84,h:11,cv:DP,z:146});}}}};
};

/* ---------- The Slick's map (art/maps/slick-map.js, 18 Dec 2026): an oil field at night under a smoky sky, a flare stack burning on the skyline, a pumpjack nodding, rusted pipelines and valves, drums leaking into black pools with a rainbow sheen, chain-link fence and a hazard sign.
 The Slick heaves itself out of its own pool at the boss stop, drawn by its own jar scene (FXS.B_slick) at its true size.
 The pumpjack nods, the flare flickers and its smoke drifts, drips fall from a pipe and rings spread on the pools, each on a whole cycle: nothing visibly restarts. ---------- */
MPF.slick=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,fence,crate,drift}=MK;
const C={sky:['#100c14','#16101a','#1c1420','#241826','#2c1c2a','#38222e','#462830','#562e30','#663630'],
 smoke:['#3a3036','#2e262c','#241e24','#1a161a'],far:['#1c1a20','#141218','#0e0c10'],
 g1:['#4a4a3e','#424236','#3a3a30','#32322a','#2a2a22'],g2:['#424236','#3a3a30','#32322a','#2a2a22','#22221c'],g3:['#3a3a30','#32322a','#2a2a22','#22221c','#1a1a16'],
 conc:['#8a8a84','#74746e','#5e5e5a','#4a4a46','#343432'],path:['#a09a86','#8c8672','#78725e','#625c4c','#4c463a'],
 rust:['#c06a3a','#9a4e2a','#743820','#4e2414'],steel:['#8a9098','#6a707a','#4e545c','#363a40','#22262a'],oil:['#0a0a0e','#14141a','#1e1e26'],sheen:['#6a3aa0','#2a8a8a','#a0a03a','#a04a6a'],
 flame:['#fff6c0','#ffd43b','#ff8a20','#c83a10'],glow:['#3a1e12','#2a160e'],haz:['#ffd43b','#1a1a1a'],weed:['#4a5a2a','#3a4a20'],cloth:['#2b8a3e','#237032','#1a5626','#103a18']};
const sp=sprs();
/* the refinery skyline: tanks, towers and the flare stack */
function refinery(G){for(let x=0;x<W;x++){const h=x>8&&x<20?9:x>22&&x<26?16:x>40&&x<54?6+(Math.abs(x-47)<6?2:0):x>70&&x<74?13:3;const top=Math.round(mT(x)-h);for(let y=top;y<=mT(x);y++)px(G,x,y,y===top?C.far[0]:C.far[1]);}
 for(let x=10;x<20;x+=3)px(G,x,Math.round(mT(x)-5),'#e8a040');px(G,24,Math.round(mT(24)-12),'#e04030');
 for(let y=0;y<14;y++){px(G,72,Math.round(mT(72))-14-y+1,C.far[0]);}}
/* the pumpjack: a frame, the walking beam is animated in fx */
function pjFrame(G,x,y){ob(G);rect(G,x-1,y,22,2,(i,j)=>j?C.conc[3]:C.conc[1]);ol(G);ob(G);rope(G,[[x+6,y,.5],[x+9,y-11,.5]],C.steel);rope(G,[[x+12,y,.5],[x+9,y-11,.5]],C.steel);ol(G);ob(G);rect(G,x+15,y-4,4,4,C.rust[2]);ball(G,x+17,y-5,2,2,C.steel);ol(G);ob(G);rect(G,x+1,y-6,1,6,C.steel[2]);ol(G);}
/* rusted pipeline on stilts with a valve wheel */
function pipe(G,x0,x1,y){ob(G);for(let x=x0;x<=x1;x++){px(G,x,y,C.rust[0]);px(G,x,y+1,C.rust[1]);px(G,x,y+2,C.rust[2]);if((x-x0)%10===0){px(G,x,y,C.rust[3]);px(G,x,y+1,C.rust[3]);px(G,x,y+2,C.rust[3]);}if((x-x0)%12===5)for(let j=3;j<7;j++)px(G,x,y+j,C.steel[3]);}ol(G);}
function valve(G,x,y){ob(G);for(let i=-2;i<=2;i++){px(G,x+i,y-2,C.haz[0]);px(G,x+i,y+2,C.haz[0]);px(G,x-2,y+i,C.haz[0]);px(G,x+2,y+i,C.haz[0]);}px(G,x,y,C.steel[1]);ol(G);}
/* an oil drum, dented, leaking */
function drum(G,x,y,col){ob(G);rect(G,x,y-7,6,8,(i,j)=>j===0?col[0]:j===3||j===6?col[3]:i===0?col[0]:i>=4?col[2]:col[1]);ol(G);}
/* a black pool with a rainbow sheen */
function pool(G,x,y,rx,ry){for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(d>1)continue;px(G,x+i,y+j,d>.72?(j<0?C.g1[4]:C.oil[2]):C.oil[j<0?1:0]);}px(G,x-2,y,C.sheen[0]);px(G,x-1,y,C.sheen[1]);}
/* a hazard sign on a post */
function hazard(G,x,y){ob(G);rect(G,x,y-9,1,10,C.steel[2]);ol(G);ob(G);grid(['...y...','..yky..','..yky..','.yykyy.','.yyyyy.','yyykyyy','yyyyyyy'],{y:C.haz[0],k:C.haz[1]},G,x-3,y-15);ol(G);}
const PJ=[66,98],POOLS=[[58,47,6,2],[84,57,6,2],[12,99,6,3],[38,134,5,2]];
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:72,ly:14,lr:30,la:2});
 refinery(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:6,ny:4,tint:(x,y,z,col,v,d)=>vn(x/4+z,y/3)>.74&&mpd(x,y)>3?C.oil[2]:null});
 wall(G,2,C.conc,{st:'block'});wall(G,4,C.conc,{st:'block'});
 lane(G,{p:C.path,f:C.conc,st:'flag'});
 POOLS.forEach(a=>pool(G,...a));
 /* the top terrace: the pipeline, drums, the hazard sign */
 pipe(G,62,95,40);valve(G,74,38);drum(G,66,54,C.rust);drum(G,73,55,C.steel);drum(G,90,52,C.rust);hazard(G,14,48);fence(G,0,20,40,C.steel,{broken:1});
 /* the middle terrace: the pumpjack, drums, a valve */
 pjFrame(G,...PJ);drum(G,8,94,C.steel);drum(G,20,96,C.rust);pipe(G,0,24,78);valve(G,46,78);
 /* the floor */
 drum(G,4,132,C.rust);fence(G,0,18,150,C.steel,{broken:1});
 return MK.cv(G);}
function fore(){const G=cg();drum(G,0,159,C.rust);return MK.cv(G);}
const sign=signs({post:C.steel,board:['#6a6a5e','#56564c','#42423a','#30302a','#1e1e1a'],cloth:C.cloth,
 orn:G=>{px(G,14,0,C.oil[2]);px(G,13,1,C.oil[1]);px(G,14,1,C.oil[0]);px(G,15,1,C.oil[1]);px(G,14,2,C.oil[0]);px(G,13,1,C.sheen[1]);},
 born:G=>{px(G,16,3,C.haz[0]);px(G,17,4,C.haz[0]);px(G,16,5,C.haz[0]);}});
/* the Slick wells up out of a pool of oil (18 Dec): the jar runs it on below the jar's floor, and the pool hides where it stops */
const SP=MK.pool(46,9,[C.oil[0],C.oil[1],C.sheen[1]],[C.sheen[0],C.oil[2],C.oil[1]],2),blob=boss({id:'B_slick',box:[34,26,56,80],at:[41,84],q:5,z:140,keep:[[44,30,84,90]],mask:(x,y)=>x>=41&&x<87&&y>143,lay:['bg','back'],n:144,hx:48,bk:1});
MAPS.slick={world,fore,sign,
 fx(b,t,P,st){
  /* the flare: a glow and a 4-frame flame at the top of the stack */
  {const f=Math.floor(t*8)%4,x=72,y=Math.round(mT(72))-14;b.push({k:'fg',x:x-8,y:y-12,w:17,h:17,bk:1,cv:sp('fg',17,17,G=>{for(let j=0;j<17;j++)for(let a=0;a<17;a++){const d=Math.hypot(a-8,j-8);if(d<8.5&&by(a,j)<(8.5-d)/8.5*.6)px(G,a,j,C.glow[0]);}})});
   b.push({k:'fl'+f,x:x-2,y:y-7,w:5,h:7,cv:sp('fl'+f,5,7,G=>{for(let j=0;j<7;j++){const w=j<2?0:j<4?1:2,o=j<4?((f+j)%3)-1:0;for(let i=-w;i<=w;i++)px(G,2+i+o,j,C.flame[Math.min(3,Math.abs(i)+(j<3?1:0)+(j>5?1:0))]);}})});}
  /* smoke from the flare drifts left, each puff on a whole cycle */
  for(let k=0;k<4;k++){const u=(t*.12+k/4)%1,x=Math.round(70-u*40),y=Math.round(mT(72)-22-u*10),f=u>.5?1:0;if(u>.9)continue;b.push({k:'sm'+f,x,y,w:7,h:4,bk:1,cv:sp('sm'+f,7,4,G=>{for(let j=0;j<4;j++)for(let a=0;a<7;a++){const d=Math.hypot(a-3,(j-1.5)*1.6);if(d<3.4&&by(a,j)<(f?.35:.6))px(G,a,j,C.smoke[f]);}})});}
  /* the pumpjack's walking beam nods on a whole 2 s stroke, its horsehead dipping */
  {const a=Math.sin(t*Math.PI)*.3,f=Math.round(a*20);b.push({k:'pj'+f,x:PJ[0]-2,y:PJ[1]-20,w:26,h:16,cv:sp('pj'+f,26,16,G=>{ob(G);const cx=11,cy=9;for(let i=-10;i<=10;i++){const X=Math.round(cx+i*Math.cos(a)),Y=Math.round(cy+i*Math.sin(a));px(G,X,Y,C.steel[1]);px(G,X,Y+1,C.steel[2]);}const hx=Math.round(cx-10*Math.cos(a)),hy=Math.round(cy-10*Math.sin(a));rect(G,hx-2,hy-1,3,5,C.steel[0]);const rx=Math.round(cx+10*Math.cos(a)),ry=Math.round(cy+10*Math.sin(a));rect(G,rx-1,ry-1,3,3,C.rust[1]);ol(G);ob(G);for(let j=hy+4;j<15;j++)px(G,hx-1,j,C.steel[3]);ol(G);})});}
  /* drips from the pipeline and rings on the pools */
  [[70,43,30,46],[14,81,12,98]].forEach(([x,y,px2,py],i)=>{const u=(t*.5+i*.37)%1,yy=Math.round(y+u*u*10);if(u<.75)b.push({k:'dr',x,y:yy,w:1,h:2,cv:sp('dr',1,2,G=>{px(G,0,0,C.oil[2]);px(G,0,1,C.oil[0]);})});});
  POOLS.forEach(([x,y,rx],i)=>{const u=(t*.4+i*.29)%1,r=Math.round(1+u*(rx-1)),k='rg'+r;if(u<.85)b.push({k,x:x-r,y:y-1,w:2*r+1,h:3,cv:sp(k,2*r+1,3,G=>{for(let a=0;a<=2*r;a+=2){const e=a===0||a===2*r;px(G,a,e?1:0,C.sheen[(a>>1)%2]);if(!e)px(G,a,2,C.sheen[1-(a>>1)%2]);}})});});
  {const f=blob.frame(t);if(f){b.push(f);b.push({k:'spl',x:41,y:138,w:46,h:9,cv:SP,z:146});}}}};
};

/* ---------- The Lid's map (art/maps/lid-map.js, 18 Dec 2026): a lost temple in the jungle at dusk, a stepped pyramid on the skyline, mossy carved walls, a lane of cracked temple flags, toppled idols, broken pillars wrapped in vines, ferns, and a waterfall spilling off the top terrace into a pool.
 The stone giant's arm reaches down over the boss stop, drawn by its own jar scene (FXS.B_lid) at its true size.
 The waterfall runs on a whole cycle, mist drifts and wraps, fireflies and a parrot fly closed loops, vines sway: nothing visibly restarts. ---------- */
MPF.lid=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,leafTree,mist,drift}=MK;
const C={sky:['#1e3a3a','#244440','#2c4e46','#36584c','#426252','#506e58','#5e7a5e','#6e8662','#7e9266'],
 cloud:['#7e9a7a','#6a866a','#56725a','#425e4a'],jung:['#2a4a2e','#1e3a22','#142c18'],pyr:['#5a6a5a','#4a5a4a','#3a4a3c'],
 g1:['#4e7a3a','#466e34','#3e622e','#365628','#2e4a22'],g2:['#466e34','#3e622e','#365628','#2e4a22','#263e1c'],g3:['#3e622e','#365628','#2e4a22','#263e1c','#1e3216'],
 stone:['#a8a890','#8e8e78','#747462','#5a5a4c','#424238'],path:['#b0a88c','#9a9278','#847c64','#6c6652','#545040'],moss:['#6a9a3a','#4a7a2a'],
 leaf:['#5aa03a','#46862e','#346a22','#245018'],vine:['#3e7a2a','#2a5a1e'],water:['#a8e0e8','#6ab8cc','#3a88a8','#226080'],foam:['#e8fafc','#c0ecf4'],
 gold:['#ffd43b','#c89a1a'],fly:['#e8ff8a','#a8d040'],par:['#e03c3c','#ffd43b','#1c7ed6','#2a2a2a'],mist:['#a8c0b0','#8aa894','#6e8e7a'],
 cloth:['#2f9e44','#2b8a3e','#237032','#1a5626']};
const sp=sprs();
/* the stepped pyramid on the skyline */
function pyramid(G,x,w){const base=Math.round(mT(x+w/2))+1;for(let s=0;s<6;s++){const y=base-s*3,l=x+s*3,r=x+w-1-s*3;for(let j=0;j<3;j++)for(let X=l;X<=r;X++)px(G,X,y-j,j===2?C.pyr[0]:X<l+2?C.pyr[0]:X>r-2?C.pyr[2]:C.pyr[1]);}const tx=x+w/2-3;rect(G,Math.round(tx),base-22,6,4,(i,j)=>i===2||i===3?(j>1?'#1a2418':C.pyr[1]):C.pyr[0]);}
/* the jungle canopy line along the horizon */
const canopy=x=>4+vn(x/5,1)*5+Math.sin(x/3)*1.2;
/* a toppled idol head, half sunk, mossy */
function idol(G,x,y){ob(G);grid(['.ssssss.','ssssssss','sekssske','ssssssss','sbnnnnbs','ssmmmmss','.ssssss.'],{s:C.stone[2],e:C.stone[0],k:'#1e221c',b:C.stone[3],n:C.stone[4],m:C.moss[1]},G,x,y-7);px(G,x+1,y-7,C.moss[0]);px(G,x+2,y-7,C.moss[0]);px(G,x+6,y-6,C.moss[0]);ol(G);}
/* a broken pillar wrapped in a vine */
function pillar(G,x,y,h){ob(G);rect(G,x,y-h,4,h+1,(i,j)=>i===0?C.stone[1]:i===3?C.stone[3]:j%5===0?C.stone[3]:C.stone[2]);px(G,x+1,y-h-1,C.stone[1]);px(G,x+3,y-h-1,C.stone[2]);ol(G);for(let j=1;j<h;j++){const i=Math.round(1.5+Math.sin(j*.8)*2.2);if(i>=0&&i<4)px(G,x+i,y-j,C.vine[j%2]);}}
/* a fern: fronds fanning from the ground */
function fern(G,x,y){if(mpd(x,y)<3)return;ob(G);for(let k=-2;k<=2;k++){for(let r=1;r<5;r++){const X=Math.round(x+k*r*.6),Y=Math.round(y-r+Math.abs(k)*r*.2);px(G,X,Y,C.leaf[(r+Math.abs(k))%3]);}}ol(G);}
/* the waterfall's lip and the pool it falls into */
const WF=[8,58],WP=[8,74];
function pool(G,x,y){for(let j=-2;j<=2;j++)for(let i=-8;i<=8;i++){if(i*i/64+j*j/4>1)continue;px(G,x+i,y+j,j<0?C.water[2]:C.water[3]);}for(let i=-8;i<=8;i++)if(i*i<56)px(G,x+i,y-3,C.stone[2]);}
function world(){const G=cg();sky(G,C.sky,{pw:1,lx:48,ly:20,lr:40,la:1.2});
 pyramid(G,56,34);ridge(G,canopy,C.jung,{lit:2});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:6,ny:4,tint:(x,y,z,col,v,d)=>vn(x/3+z*3,y/2)>.72&&mpd(x,y)>3?C.leaf[2]:null});
 wall(G,2,C.stone,{st:'block',moss:C.moss});wall(G,4,C.stone,{st:'block',moss:C.moss});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace: pillars, an idol head, ferns, a palm */
 pillar(G,68,50,14);pillar(G,80,52,9);idol(G,86,54);leafTree(G,24,38,6,C.leaf,['#6a5a3e','#4e4230','#362e22']);for(const[x,y]of[[60,52],[14,46],[40,48],[92,44],[74,40]])fern(G,x,y);
 /* the middle terrace: the pool under the waterfall, a pillar, ferns */
 pool(G,...WP);pillar(G,90,96,10);idol(G,64,98);bush(G,80,92,4,C.leaf,3);for(const[x,y]of[[22,82],[46,96],[72,86],[16,98],[56,84]])fern(G,x,y);
 /* the floor */
 for(const[x,y]of[[6,130],[14,150],[4,118]])fern(G,x,y);rock(G,10,140,3,2,C.stone,C.moss[0]);
 return MK.cv(G);}
function fore(){const G=cg();fern(G,4,159);fern(G,92,159);return MK.cv(G);}
const sign=signs({post:['#7a5a3a','#5e442c','#44301e','#2e1e12'],board:C.stone,cloth:C.cloth,
 orn:G=>{px(G,14,0,C.gold[0]);px(G,13,1,C.gold[0]);px(G,14,1,C.gold[1]);px(G,15,1,C.gold[0]);px(G,14,2,C.gold[1]);},
 born:G=>{px(G,16,3,C.leaf[0]);px(G,17,4,C.leaf[1]);px(G,16,5,C.leaf[0]);}});
const arm=boss({id:'B_lid',box:[24,-90,80,172],at:[32,7],enc:{k:'drop',dur:1.3,shake:1},q:5,lay:['back'],n:28,hx:48,bk:1});
/* the waterfall: 6 cached frames, streaks sliding down a whole cycle, foam at the foot */
const WFC=[];
function wfF(k){if(WFC[k])return WFC[k];const h=WP[1]-WF[1]-2,G=cg(7,h+3);for(let j=0;j<h;j++)for(let i=0;i<7;i++){const e=i===0||i===6,u=(j+k*2+i*3)%6;px(G,i,j,e?C.water[2]:u<1?C.foam[0]:u<3?C.water[0]:C.water[1]);}for(let i=-1;i<8;i++)if((i+k)%2===0)px(G,i,h+1,C.foam[(i+k)%3?1:0]);for(let i=0;i<7;i++)if((i+k)%3===0)px(G,i,h,C.foam[0]);return WFC[k]=MK.cv(G);}
const MI=[];
const PAR=[['.rr..','rrrr.','.yyb.','..bb.'],['.....','rrrr.','yyyb.','.bb..']];
MAPS.lid={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,1,0],[1,12,.8,50],[2,20,1.2,25]],C.cloud,sp,'ldc');
  {const k=Math.floor(t*6)%6;b.push({k:'wf'+k,x:WF[0]-3,y:WF[1]+2,w:7,h:WP[1]-WF[1]+1,cv:wfF(k)});}
  /* mist rises off the pool and drifts along the terraces, wrapping */
  [[40,66,6,.5,0],[48,104,7,-.4,40],[54,124,8,.35,70]].forEach(([w,y,h,v,ph],i)=>b.push({k:'mi'+i,x:drift(t,Math.abs(v),w,ph)*(v<0?-1:1)+(v<0?W-w:0),y,w,h,bk:1,cv:MI[i]||(MI[i]=mist(w,h,C.mist,i+2))}));
  /* vines hang from the wall lip and sway on a whole cycle */
  [[30,58,6],[54,60,5],[76,102,7],[16,104,5]].forEach(([x,y,n],i)=>{const s=Math.round(Math.sin(t*1.2+i*1.7)*1),k='vn'+n+s;b.push({k,x:x-1,y,w:3,h:n,cv:sp(k,3,n,G=>{for(let j=0;j<n;j++){const o=Math.round(s*j/n);px(G,1+o,j,C.vine[j%2]);if(j%3===1)px(G,1+o+(j%2?1:-1),j,C.leaf[1]);}})});});
  /* fireflies over the ferns on closed loops */
  for(let i=0;i<8;i++){const cx=8+hs(i,4)*80,cy=[44,90,128][i%3]+hs(i,5)*8,a=t*(.5+hs(i,6)*.4)+i*.8,x=Math.round(cx+Math.cos(a)*5),y=Math.round(cy+Math.sin(a*1.4)*3);if(Math.sin(t*1.6+i*2)>0)b.push({k:'ff'+(i%2),x,y,w:1,h:1,cv:sp('ff'+(i%2),1,1,G=>px(G,0,0,C.fly[i%2]))});}
  /* a parrot loops between the pillars and the palm */
  {const a=t*.8,x=Math.round(48+Math.cos(a)*30),y=Math.round(26+Math.sin(a*2)*4),fr=Math.floor(t*6)%2,d=-Math.sin(a)<0?1:0,k='pr'+fr+d;b.push({k,x,y,w:5,h:4,cv:sp(k,5,4,G=>PAR[fr].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')px(G,d?4-i:i,j,{r:C.par[0],y:C.par[1],b:C.par[2]}[c]);})))});}
  b.push(arm.frame(t));}};
};

/* ---------- The Audit's map (art/maps/audit-map.js, 18 Dec 2026): a business district on a grey morning, glass towers on the skyline, a paved plaza on two levels between granite walls, box hedges in planters, filing cabinets, stacks of forms, a water cooler, a bench and a big red APPROVED stamp left on a crate.
 The auditor waits at the boss stop with her clipboard, drawn by her own jar scene (FXS.B_audit) at her true size.
 Loose forms blow across and wrap off the map, pigeons peck on a whole cycle, tower windows blink and the cooler bubbles: nothing visibly restarts. ---------- */
MPF.audit=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,crate,lamp,drift,zt}=MK;
const C={sky:['#c8d0d8','#bcc6d0','#b0bac6','#a4aebc','#98a2b2','#8c96a8','#808a9e','#747e94','#68728a'],
 cloud:['#e0e6ec','#ccd4dc','#b4bec8','#9ca6b2'],tow:['#5a6a7e','#4a5a6e','#3c4a5c','#2e3a4a'],glass:['#8ab0d0','#6a90b4','#4a7098'],
 g1:['#9a9a94','#8e8e88','#82827c','#767670','#6a6a64'],g2:['#8e8e88','#82827c','#767670','#6a6a64','#5e5e58'],g3:['#848480','#787874','#6c6c68','#60605c','#545450'],
 gran:['#b8b4ae','#9e9a94','#84807a','#6a6662','#4e4c48'],path:['#d8d4cc','#c8c4ba','#b4b0a6','#9e9a90','#86827a'],
 hedge:['#4e8a3e','#3e7232','#305a26','#22441a'],plant:['#7a6a5a','#5e5044','#443a30'],cab:['#8a929c','#6e7680','#545c66','#3c424a'],
 paper:['#ffffff','#e8e8e0','#c0c0b8'],ink:'#3a4a6a',red:['#e03131','#a51d1d'],wood:['#a07a52','#866440','#6a4e30','#503a22','#36261a'],
 water:['#a8d8f0','#6ab0e0'],pig:['#8a8e9a','#6a6e7a','#4a4e5a'],cloth:['#1971c2','#1864ab','#145591','#0d3d6e']};
const sp=sprs();
/* glass towers along the horizon, a grid of windows */
const TW=[[2,10,22],[14,8,14],[24,12,26],[40,9,16],[52,7,12],[61,11,24],[74,9,18],[85,10,20]];
function towers(G){for(const[x,w,h]of TW){const base=Math.round(mT(x+w/2))+1;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x+i,Y=base-j;const win=i%3!==0&&j%3!==0;px(G,X,Y,j===h-1?C.tow[0]:win?(hs(X,Y)>.8?C.glass[0]:i>w*.6?C.glass[2]:C.glass[1]):i===w-1?C.tow[3]:C.tow[1]);}}}
/* a planter box with a clipped hedge */
function planter(G,x,y,w){ob(G);rect(G,x,y-4,w,5,(i,j)=>j===0?C.gran[0]:i===0?C.gran[1]:i===w-1?C.gran[3]:C.gran[2]);ol(G);ob(G);rect(G,x+1,y-8,w-2,4,(i,j)=>j===0?C.hedge[0]:(i+j)%3===0?C.hedge[2]:C.hedge[1]);ol(G);}
/* a filing cabinet with three drawers, one ajar */
function cabinet(G,x,y,open){ob(G);rect(G,x,y-10,6,11,(i,j)=>j===10?C.cab[3]:i===0?C.cab[0]:i===5?C.cab[3]:j%4===3?C.cab[3]:(i===2||i===3)&&j%4===1?C.cab[0]:C.cab[1]);ol(G);if(open){ob(G);rect(G,x+1,y-7,5,2,(i,j)=>j?C.cab[2]:C.paper[1]);ol(G);}}
/* a stack of forms tied with string */
function forms(G,x,y,n){ob(G);for(let j=0;j<n;j++)rect(G,x+(j%2),y-j,6,1,j%2?C.paper[1]:C.paper[0]);ol(G);px(G,x+3,y-n+1,C.red[1]);}
/* the water cooler: a bottle on a stand */
function cooler(G,x,y){ob(G);rect(G,x,y-7,5,8,(i,j)=>j===7?C.cab[3]:i===0?C.paper[0]:i===4?C.paper[2]:C.paper[1]);px(G,x+1,y-4,C.water[1]);ol(G);ob(G);rect(G,x+1,y-13,3,6,(i,j)=>j===0?C.water[1]:i===0?C.water[0]:C.water[1]);ol(G);}
/* a park bench */
function bench(G,x,y){ob(G);rect(G,x,y-3,10,1,C.wood[1]);rect(G,x,y-6,10,1,C.wood[0]);rect(G,x,y-5,10,1,C.wood[2]);px(G,x+1,y-2,C.cab[3]);px(G,x+1,y-1,C.cab[3]);px(G,x+8,y-2,C.cab[3]);px(G,x+8,y-1,C.cab[3]);ol(G);}
/* the approval stamp on a crate */
function stamp(G,x,y){crate(G,x,y,C.wood);ob(G);rect(G,x+2,y-12,4,3,(i,j)=>j===2?C.red[1]:C.red[0]);rect(G,x+3,y-15,2,3,C.wood[2]);rect(G,x+2,y-16,4,1,C.wood[1]);ol(G);}
const COOL=[88,52];
function world(){const G=cg();sky(G,C.sky,{pw:.9,lx:48,ly:10,lr:40,la:.8});
 towers(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v,d)=>(x%6===0||(y-zt(z,x))%6===0)&&mpd(x,y)>2.8?C.g1[3]:null});
 wall(G,2,C.gran,{st:'block'});wall(G,4,C.gran,{st:'block'});
 lane(G,{p:C.path,f:C.gran,st:'flag'});
 /* the top terrace: planters, the cooler, cabinets */
 planter(G,62,52,12);cooler(G,...COOL);cabinet(G,8,48,1);cabinet(G,15,48);forms(G,24,40,4);lamp(G,58,46,C.cab,[C.paper[0],C.paper[2]]);
 /* the middle terrace: the bench, the stamp, forms, a planter */
 bench(G,68,98);stamp(G,84,98);forms(G,56,98,6);forms(G,62,99,3);planter(G,4,96,14);cabinet(G,22,84,1);
 /* the floor */
 planter(G,2,140,10);forms(G,16,128,3);
 return MK.cv(G);}
function fore(){const G=cg();planter(G,0,160,10);return MK.cv(G);}
const sign=signs({post:C.cab,board:C.wood,cloth:C.cloth,
 orn:G=>{rect(G,12,0,5,3,(i,j)=>j===2?C.red[1]:C.red[0]);},
 born:G=>{px(G,16,3,C.paper[0]);px(G,17,4,C.paper[1]);px(G,16,5,C.paper[0]);}});
/* the Auditor sits behind her desk (18 Dec): the jar stops her at the waist on the jar's floor, so the desk hides that line */
const DK=MK.desk(42,C.wood,C.paper,{ink:C.ink,red:C.red[1]}),aud=boss({id:'B_audit',box:[20,32,50,52],at:[43,92],z:140,keep:[[30,36,64,82]],lay:['bg','front'],n:27,hx:48,bk:1});
const PG=[['..h.','.bbh','bbb.','.l..'],['....','.bbh','bbbh','.l..']];
/* 19 Dec, Dee: the player stands alone with the Auditor, and when Start jar is pressed her hand shoots over the desk, grabs the fruit,
   hauls it back and tosses it over her shoulder off the map, and the jar starts. MK.ST.go is seconds since the press (map-hooks.js); the game starts the jar at go.dur.
   Her pen arm stretches like a cartoon: navy sleeve, white cuff, her own skin tones, all drawn per frame from a few cached pieces */
const AC={o:'#2a1a3a',sl:'#4b5670',sl2:'#333b4f',sl0:'#6f7c99',cf:'#fbf8ee',cf2:'#c9c4b8',sk:'#ebba96',sk2:'#c78c69',nl:'#d23a4a'};
const SH=[84,127],G0=[48,139],PEN=[80,137],ez=v=>v<0?0:v>1?1:v*v*(3-2*v),lerp=(a,b,v)=>a+(b-a)*v;
const HAND={open:['..ooooo.','.osssssn','osSsssso','osssSso.','.oosoo..'],fist:['.oooo.','osssso','oSsSso','ossssn','.oooo.']};

/* where her hand is at g seconds after the press, whether it is shut, and where the fruit is (null: in its spot; 'gone': off the map) */
function yank(g){if(g<.06)return null;
 if(g<.28){const v=ez((g-.06)/.22);return{h:[lerp(PEN[0],G0[0],v),lerp(PEN[1],G0[1],v)-Math.sin(v*Math.PI)*12],shut:0,f:null};}
 if(g<.38)return{h:G0.slice(),shut:g>.32,f:[0,0]};
 if(g<.5){const v=Math.pow((g-.38)/.12,2),h=[lerp(G0[0],G0[0]-8,v),lerp(G0[1],176,v)];return{h,shut:1,f:h[1]>168?'gone':[h[0]-G0[0],h[1]-G0[1]]};}
 if(g<.56)return{h:[G0[0]-8,176],shut:1,f:'gone'};
 const r=ez((g-.56)/.36);return g>.94?null:{h:[lerp(G0[0]-8,PEN[0],r),lerp(176,PEN[1],r)],shut:r>.15?0:1,f:'gone'};}
function plAudit(){const g=MK.ST.go;if(g==null||g<0)return null;const y=yank(g);if(g>=.5)return{hide:1};if(!y||!y.f)return null;if(y.f==='gone')return{hide:1};return{dx:Math.round(y.f[0]),dy:Math.round(y.f[1])};}
function arm(b,g){const y=yank(g);if(!y)return;const[hx,hy]=y.h.map(Math.round),cx=(SH[0]+hx)/2,cy=Math.min(SH[1],hy)-4-Math.min(10,Math.abs(SH[0]-hx)*.15),
 x0=Math.floor(Math.min(SH[0],hx,cx))-5,y0=Math.floor(Math.min(SH[1],hy,cy))-5,w=Math.ceil(Math.max(SH[0],hx,cx))-x0+6,h=Math.ceil(Math.max(SH[1],hy,cy))-y0+6,key='aa'+hx+','+hy+','+(y.shut?1:0);
 b.push({k:key,x:x0,y:y0,w,h,z:148,cv:sp(key,w,h,G=>{const pts=[];for(let i=0;i<=40;i++){const v=i/40,x=(1-v)*(1-v)*SH[0]+2*(1-v)*v*cx+v*v*hx,yy=(1-v)*(1-v)*SH[1]+2*(1-v)*v*cy+v*v*hy;pts.push([x-x0,yy-y0]);}
  for(const[x,yy]of pts)for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<=5)px(G,Math.round(x+i),Math.round(yy+j),AC.o);
  for(const[x,yy]of pts)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(i*i+j*j<=1)px(G,Math.round(x+i),Math.round(yy+j),j>0?AC.sl2:j<0?AC.sl0:AC.sl);
  const[ex,ey]=pts[36];for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)px(G,Math.round(ex+i),Math.round(ey+j),j>0?AC.cf2:AC.cf);
  const k=y.shut?'fist':'open',H=HAND[k],hw=H[0].length,flip=hx>SH[0];for(let j=0;j<5;j++)for(let i=0;i<hw;i++){const ch=H[j][flip?i:hw-1-i];if(ch==='.')continue;px(G,hx-x0-(hw>>1)+i,hy-y0-2+j,{o:AC.o,s:AC.sk,S:AC.sk2,n:AC.nl}[ch]);}})});}
MAPS.audit={world,fore,sign,pl:plAudit,go:{dur:.95},
 fx(b,t,P,st){
  clouds(b,t,[[0,4,1.4,0],[1,12,1,45],[2,20,1.8,80],[0,26,1.2,20]],C.cloud,sp,'auc');
  /* tower windows blink on and off on their own whole cycles */
  for(let i=0;i<8;i++){const[x,w,h]=TW[i],P=7+i*2,on=((t+i*2.3)%P)<P*.4;if(!on)continue;const X=x+1+(i*2)%Math.max(1,w-2),Y=Math.round(mT(x+w/2))+1-1-((i*4)%Math.max(1,h-2));if(X%3===0||Y%3===0)continue;b.push({k:'tw',x:X,y:Y,w:1,h:1,bk:1,cv:sp('tw',1,1,G=>px(G,0,0,'#fff6c0'))});}
  /* loose forms blow across each terrace, fluttering, wrapping off the map */
  [[10,40,0],[8,84,40],[12,122,70],[9,60,20],[7,140,55]].forEach(([v,y,ph],i)=>{const x=drift(t,v,3,ph),f=Math.floor(t*6+i)%3,Y=Math.round(y+Math.sin(t*2+i*2)*3);b.push({k:'pp'+f,x,y:Y,w:3,h:3,cv:sp('pp'+f,3,3,G=>{if(f===0)rect(G,0,1,3,1,C.paper[0]);else if(f===1){px(G,0,0,C.paper[0]);px(G,1,1,C.paper[1]);px(G,2,2,C.paper[0]);}else{px(G,1,0,C.paper[0]);px(G,1,1,C.paper[0]);px(G,1,2,C.paper[1]);}})});});
  /* pigeons peck by the bench on a whole cycle */
  [[78,96,0],[30,54,1.1],[90,138,2.2]].forEach(([x,y,ph],i)=>{const fr=Math.floor(t*3+ph*3)%5===0?1:0,k='pg'+fr;b.push({k,x,y,w:4,h:4,cv:sp(k,4,4,G=>grid(PG[fr],{h:C.pig[0],b:C.pig[1],l:'#c86a4a'},G,0,0))});});
  /* the cooler bubbles */
  {const u=(t*.7)%1;if(u<.6){const Y=Math.round(COOL[1]-8-u*4);b.push({k:'bb',x:COOL[0]+2,y:Y,w:1,h:1,cv:sp('bb',1,1,G=>px(G,0,0,C.paper[0]))});}}
  {const f=aud.frame(t);if(f)b.push(f);b.push({k:'adk',x:51,y:134,w:42,h:12,cv:DK,z:145});}
  if(MK.ST.go>=0)arm(b,MK.ST.go);}};
};

/* ---------- The Vise's map (art/maps/vise-map.js, 18 Dec 2026): a red-rock canyon at dusk, banded cliffs and hoodoos against a violet and orange sky, a rope bridge over a dry gorge, cliff dwellings with lit doorways cut into the walls, sagebrush and fallen boulders.
 The canyon's two stone faces close in on the boss stop from both sides, drawn by their own jar scene (FXS.B_vise) at their true size.
 Dust streams blow through and wrap, pebbles trickle from the walls, a condor circles, the bridge sways and the doorways flicker, each on a whole cycle: nothing visibly restarts. ---------- */
MPF.vise=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,drift}=MK;
const C={sky:['#3a1a3a','#4a1e40','#5c2444','#702a46','#863446','#9c4044','#b45042','#c86240','#e0743a'],
 cloud:['#c0604a','#9a4a3a','#74382e','#502822'],far:['#6a2e3a','#5a2434','#4a1c2c'],sun:['#ffd08a','#ffb060'],
 g1:['#b4664a','#a45a40','#924e38','#7e4230','#6a3628'],g2:['#a45a40','#924e38','#7e4230','#6a3628','#562c22'],g3:['#924e38','#7e4230','#6a3628','#562c22','#44221a'],
 band:['#c8784e','#7a3a2a'],stone:['#d08a5e','#b8704a','#9a5a3a','#7a442c','#5a301e'],path:['#e0b48a','#ccA078','#b48a66','#9a7454','#7e5e44'],
 adobe:['#d8a070','#c08a5c','#a07048','#7a5436'],door:['#2a1410','#ffb84a','#c86a1a'],rope:['#c8a870','#9a7e50','#6e5636'],plank:['#a07a52','#7e5e3e','#5e442c'],
 sage:['#9aa87a','#7a8a5e','#5e6e46'],condor:['#1e1418','#3a2a2e','#e8e0d0'],dust:['#e0a070','#c07848'],cloth:['#c92a2a','#a51d1d','#7e1616','#5a0f0f']};
const sp=sprs();
/* far buttes along the horizon */
function buttes(G){for(let x=0;x<W;x++){const b=Math.floor((x+4)/13),seg=(x+4)%13,h=b%2?11:5,e=Math.min(seg,12-seg),top=Math.round(mT(x)-h+(e<2?(2-e)*3:0));for(let y=top;y<=mT(x);y++)px(G,x,y,y===top?C.far[0]:(y-top)%4===1?C.far[2]:C.far[1]);}}
/* a hoodoo: a tall rock spire with a cap stone */
function hoodoo(G,x,y,h){ob(G);for(let j=0;j<h;j++){const w=Math.round(3+Math.sin(j*.7)*1+(j<3?1:0));for(let i=0;i<w;i++)px(G,x+i-(w>>1),y-j,(j>>1)%3===0?C.band[1]:i===0?C.stone[1]:i===w-1?C.stone[4]:C.stone[2]);}ol(G);ob(G);ball(G,x,y-h-1,3,1.6,[C.stone[0],C.stone[1],C.stone[2],C.stone[3]]);ol(G);}
/* a cliff dwelling: two adobe rooms with dark doorways and a ladder */
const DOORS=[];
function dwelling(G,x,y){ob(G);rect(G,x,y-7,9,8,(i,j)=>j===0?C.adobe[0]:i===0?C.adobe[1]:i===8?C.adobe[3]:C.adobe[(i+j)%5===0?2:1]);rect(G,x+9,y-11,7,12,(i,j)=>j===0?C.adobe[0]:i===6?C.adobe[3]:C.adobe[(i*2+j)%7===0?2:1]);ol(G);
 for(const[i,j,w,h]of[[2,-5,3,5],[11,-8,2,3],[11,-3,2,4]]){ob(G);rect(G,x+i,y+j,w,h,C.door[0]);ol(G);DOORS.push([x+i,y+j,w,h]);}
 ob(G);for(let j=0;j<9;j++){px(G,x+17,y-j,C.plank[1]);px(G,x+19,y-j,C.plank[2]);if(j%2===0)px(G,x+18,y-j,C.plank[0]);}ol(G);
 for(let i=0;i<16;i+=3)px(G,x+i,y-8+(i>8?-4:0),C.plank[2]);}
/* sagebrush */
function sage(G,x,y){if(mpd(x,y)<3)return;ob(G);ball(G,x,y-2,3,2,[C.sage[0],C.sage[1],C.sage[2],C.sage[2]]);ol(G);}
/* the rope bridge's two anchor posts; the deck is drawn in fx so it can sway */
const BR=[66,44,92,44];
function world(){const G=cg();sky(G,C.sky,{pw:1,lx:48,ly:28,lr:44,la:1.4});
 buttes(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:3,tint:(x,y,z,col,v,d)=>(y+Math.round(Math.sin(x/9)*2))%7===0&&mpd(x,y)>3?C.band[1]:null});
 wall(G,2,C.stone,{st:'block'});wall(G,4,C.stone,{st:'block'});
 lane(G,{p:C.path,f:C.stone,st:'sand'});
 /* the top terrace: a dry gorge spanned by a rope bridge, hoodoos, sage */
 for(let x=BR[0]+2;x<BR[2]-1;x++)for(let y=BR[1]+2;y<BR[1]+10;y++){const e=Math.min(x-BR[0]-2,BR[2]-2-x);if(y-BR[1]-2<e*2)px(G,x,y,y>BR[1]+7?'#2a1418':C.g1[4]);}
 ob(G);rect(G,BR[0],BR[1]-5,1,6,C.plank[1]);rect(G,BR[2],BR[3]-5,1,6,C.plank[2]);ol(G);
 hoodoo(G,10,50,12);hoodoo(G,18,46,8);for(const[x,y]of[[40,48],[60,54],[26,40],[90,52]])sage(G,x,y);rock(G,74,56,4,2,C.stone);
 /* the middle terrace: the cliff dwellings against the wall, sage, boulders */
 dwelling(G,64,98);hoodoo(G,8,96,9);for(const[x,y]of[[20,80],[50,98],[90,82],[44,84]])sage(G,x,y);rock(G,86,98,3,2,C.stone);
 /* the floor */
 sage(G,10,130);rock(G,18,146,3,2,C.stone);
 return MK.cv(G);}
function fore(){const G=cg();rock(G,46,160,6,3,C.stone);return MK.cv(G);}
const sign=signs({post:C.plank,board:['#a07a52','#866440','#6a4e30','#503a22','#36261a'],cloth:C.cloth,
 orn:G=>{rect(G,12,1,2,2,C.stone[1]);rect(G,15,1,2,2,C.stone[3]);px(G,14,1,C.door[1]);},
 born:G=>{px(G,16,3,C.sun[0]);px(G,17,4,C.sun[1]);px(G,16,5,C.sun[0]);}});
/* the two colossi rise out of the canyon floor on either side of the stop (18 Dec, the user's second review): whole heads, their cliffs running on off the bottom of the map */
const jaws=boss({id:'B_vise',box:[-40,0,180,110],at:[-3,102],q:7,enc:{k:'rise',dur:1.8,shake:1,clip:()=>160},lay:['bg'],n:24,hx:48,bk:1});
const CON=[['c.....c','cc...cc','.ccwcc.','...c...'],['.......','ccccccc','.c.w.c.','...c...']];
MAPS.vise={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,6,1.2,0],[1,14,1,50],[2,22,1.5,25]],C.cloud,sp,'vic');
  /* the bridge deck sags and sways on a whole 3 s cycle */
  {const s=Math.round(Math.sin(t*Math.PI*2/3)*1),k='br'+s,w=BR[2]-BR[0]+1;b.push({k,x:BR[0],y:BR[1]-5,w,h:10,bk:1,cv:sp(k,w,10,G=>{for(let i=0;i<w;i++){const u=i/(w-1),sg=Math.round(Math.sin(u*Math.PI)*(3+s));px(G,i,2+sg,C.rope[1]);px(G,i,5+sg,i%2?C.plank[0]:C.plank[1]);px(G,i,6+sg,C.plank[2]);if(i%4===0)for(let j=3+sg;j<5+sg;j++)px(G,i,j,C.rope[2]);}})});}
  /* the dwelling doorways glow and flicker with firelight */
  DOORS.forEach(([x,y,w,h],i)=>{const f=(Math.floor(t*6)+i*2)%5;if(i===2)return;const k='dg'+w+h+(f?0:1);b.push({k,x,y,w,h,bk:1,cv:sp(k,w,h,G=>rect(G,0,0,w,h,(a,j)=>j>=h-2?(f?C.door[1]:C.door[2]):(a+j)%2&&f?C.door[2]:C.door[0]))});});
  /* a condor circles high over the canyon on a closed loop */
  {const a=t*.4,x=Math.round(48+Math.cos(a)*26),y=Math.round(14+Math.sin(a)*5),fr=Math.floor(t*2)%4===0?1:0;b.push({k:'cn'+fr,x,y,w:7,h:4,cv:sp('cn'+fr,7,4,G=>grid(CON[fr],{c:C.condor[0],w:C.condor[2]},G,0,0))});}
  /* dust streams blow down the canyon and wrap */
  [[16,36,0],[12,74,30],[20,116,60],[14,136,15]].forEach(([v,y,ph],i)=>{const x=drift(t,v,10,ph),k='ds'+(i%2);b.push({k,x,y:Math.round(y+Math.sin(t+i)*2),w:10,h:3,bk:1,cv:sp(k,10,3,G=>{for(let a=0;a<10;a++)for(let j=0;j<3;j++)if(by(a,j)<(1-Math.abs(a-5)/5)*.5*(j===1?1:.5))px(G,a,j,C.dust[i%2]);})});});
  /* pebbles trickle off the wall lips, each on its own whole cycle */
  [[30,58],[78,62],[56,104],[14,102]].forEach(([x,y],i)=>{const u=(t*.45+i*.31)%1;if(u<.5){const Y=Math.round(y+u*u*36);b.push({k:'pb',x,y:Y,w:1,h:1,cv:sp('pb',1,1,G=>px(G,0,0,C.stone[3]))});}});
  b.push(jaws.frame(t));}};
};

/* ---------- The Leech's map (art/maps/vamp-map.js, 18 Dec 2026): a bayou under a blood moon, bald cypresses hung with moss, black water channels with lily pads and cattails, a shack on stilts with one red lamp, a rotting jetty and fog on the water.
 The leech rises out of a black pool beside the boss stop like a cobra, drawn in code with its jar palette (olive body, rings, orange and plum spots, five pairs of red eyespots, the pink lamprey mouth).
 It watches the player the whole way down the map, swaying on a whole 4 s cycle, and opens its mouth when the player reaches the stop.
 Bats flit on closed loops, fog drifts and wraps, frogs puff their throats and ripples spread, each on a whole cycle: nothing visibly restarts. ---------- */
MPF.vamp=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,mist,drift}=MK;
const C={sky:['#100810','#180a14','#220c18','#2e0e1c','#3a1220','#481824','#561e28','#64242a','#70282c'],
 cloud:['#5a2030','#481a28','#381420','#280e18'],moon:['#a01a1a','#ff6a5a','#e03a3a','#7a1414'],far:['#1a1018','#140c12','#0e080c'],
 g1:['#3a4a2e','#344228','#2e3a24','#28321e','#222a1a'],g2:['#344228','#2e3a24','#28321e','#222a1a','#1c2216'],g3:['#2e3a24','#28321e','#222a1a','#1c2216','#161a12'],
 mud:['#4a4030','#3c3428','#2e2820'],water:['#2e2228','#281c22','#5a3a42','#7a4a52'],stone:['#6a6a5a','#585848','#464638','#343428','#22221a'],
 path:['#7a6a4e','#685a42','#564a36','#463c2c','#362e22'],plank:['#6a5a44','#544636','#40342a','#2e241c','#1e1810'],
 bark:['#4a3e34','#3a3028','#2a221c','#1a1410'],moss:['#6a7a5a','#56664a','#42523a'],lily:['#4a8a3a','#366e2a'],flower:['#f0c0d0','#d88aa8'],cat:['#6a5a3a','#4a3e28'],
 lamp:['#ff4a3a','#c82a1a'],glow:['#3a1418','#2a0e12'],bat:'#0a0608',frog:['#5a8a3a','#3e6a28','#e8d870'],mist:['#5a3a44','#4a3038','#3a262e'],
 cloth:['#a51d1d','#8a1616','#6e1010','#520a0a']};
const sp=sprs();
/* a bald cypress: a flared buttressed trunk, a flat crown and veils of hanging moss */
function cypress(G,x,y,h){ob(G);for(let j=0;j<h;j++){const w=Math.round(2+Math.max(0,4-j)*.9);for(let i=-w;i<=w;i++)px(G,x+i,y-j,i===-w?C.bark[1]:i===w?C.bark[3]:C.bark[2]);}ol(G);
 ob(G);for(let k=0;k<4;k++)ball(G,x-6+k*4,y-h-1-(k%2),4,2,['#3e4a2e','#323c24','#262e1c','#1c2214']);ol(G);
 for(let k=0;k<7;k++){const X=x-7+k*2+(k%2),len=3+Math.floor(hs(x,k)*5);for(let j=0;j<len;j++)if(j<len-1||k%2)px(G,X,y-h+1+j,C.moss[j%3===2?2:k%2]);}}
/* black water: a channel of still water with a muddy bank */
function water(G,x,y,rx,ry){for(let j=-ry-1;j<=ry;j++)for(let i=-rx-1;i<=rx+1;i++){const d=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(d>1.25)continue;px(G,x+i,y+j,d>1?C.mud[j<0?0:1]:j===-ry?C.water[2]:C.water[(i+j)&1]);}}
function lily(G,x,y,fl){px(G,x,y,C.lily[0]);px(G,x+1,y,C.lily[1]);px(G,x-1,y,C.lily[0]);if(fl){px(G,x,y-1,C.flower[0]);px(G,x+1,y-1,C.flower[1]);}}
function cattail(G,x,y){for(let j=0;j<6;j++)px(G,x,y-j,j>3?C.cat[0]:C.lily[1]);px(G,x,y-5,C.cat[1]);px(G,x+1,y-1,C.lily[0]);px(G,x-1,y-2,C.lily[0]);}
/* the shack on stilts with a tin roof and a red lamp */
function shack(G,x,y){ob(G);for(let k=0;k<4;k++)rect(G,x+1+k*4,y-3,1,4,C.plank[3]);ol(G);ob(G);rect(G,x,y-11,16,8,(i,j)=>j===7?C.plank[4]:i%3===0?C.plank[3]:C.plank[1+(hs(i,j)>.8?1:0)]);ol(G);
 ob(G);for(let j=0;j<4;j++)for(let i=-1-j;i<17+j;i++)px(G,x+i,y-15+j,j===3?C.stone[3]:(i+j)%3?C.stone[1]:C.stone[2]);ol(G);ob(G);rect(G,x+3,y-9,3,3,'#1a1010');rect(G,x+10,y-9,4,6,C.plank[4]);ol(G);}
const SH=[68,98],LAMP=[71,87];
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:76,ly:10,lr:28,la:2.6});stars(G,8,['#6a3a4a','#c08a8a'],12,[76,10,10]);moon(G,76,10,7,C.moon,{full:1,cr:[[-2,-2],[2,1],[-1,3]]});
 ridge(G,x=>3+vn(x/4,3)*5,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:4,tint:(x,y,z,col,v,d)=>vn(x/4+z*5,y/3)>.7&&mpd(x,y)>3?C.mud[1]:null});
 wall(G,2,C.stone,{st:'stone',moss:C.moss});wall(G,4,C.plank,{st:'plank'});
 /* black water channels before the lane, so the lane crosses on its own planks */
 water(G,74,49,12,4);water(G,14,79,10,3);water(G,80,132,12,4);water(G,10,140,7,3);
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 [[68,50,1],[78,51,0],[84,49,0],[10,79,1],[18,80,0],[10,140,0]].forEach(a=>lily(G,...a));
 [[62,52],[86,52],[26,81],[4,80],[95,132],[4,141]].forEach(a=>cattail(G,...a));
 /* the top terrace: cypresses */
 cypress(G,10,50,14);cypress(G,92,44,10);
 /* the middle terrace: the shack on stilts, a cypress */
 shack(G,...SH);cypress(G,90,86,12);
 return MK.cv(G);}
function fore(){const G=cg();cattail(G,2,160);cattail(G,6,160);cattail(G,92,160);return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,
 orn:G=>{px(G,14,0,C.moon[1]);px(G,13,1,C.moon[2]);px(G,14,1,C.moon[1]);px(G,15,1,C.moon[2]);px(G,14,2,C.moon[3]);},
 born:G=>{px(G,16,3,C.lamp[0]);px(G,17,4,C.lamp[1]);px(G,16,5,C.lamp[0]);}});
/* the leech, a cobra over the pool: a bezier body sampled into shaded discs like the jar's (FXS.B_vamp.disc), base hidden in the water */
const C2=['#7a4a52','#5a3a42'],LP=[['#1c1a10','#2f2d1a','#4a4826','#77733c']],LB=[81,135],LH=[74,101],LX=54,LY=84,LW=46,LHT=56,LWL=133,LC={};
function leechG(hx,hy,sw,mo,vx0,vy0){const G=cg(LW,LHT),C=LP[0],L=(x,y)=>[x-LX,y-LY];
 const B=[L(...LB),L(92,121),L(hx-vx0*9+sw,hy-vy0*9+5),L(hx,hy)],bz=q=>{const a=1-q;return[0,1].map(k=>a*a*a*B[0][k]+3*a*a*q*B[1][k]+3*a*q*q*B[2][k]+q*q*q*B[3][k]);};
 const sm=[];let Ln=0,pv=null;for(let i=0;i<=80;i++){const p=bz(1-i/80);if(pv)Ln+=Math.hypot(p[0]-pv[0],p[1]-pv[1]);sm.push([p[0],p[1],Ln]);pv=p;}
 const pts=[];let j=0;for(let d=0;d<=Ln;d+=1.3){while(j<sm.length-2&&sm[j+1][2]<d)j++;const a=sm[j],b=sm[j+1],f=(d-a[2])/Math.max(1e-6,b[2]-a[2]),x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,u=d/Ln,dx=b[0]-a[0],dy=b[1]-a[1],dl=Math.hypot(dx,dy)||1;
  pts.push({x,y,u,nx:-dy/dl,ny:dx/dl,r:u<.04?4+u/.04:u<.16?5.6:u<.3?5.6-.9*(u-.16)/.14:4.7+.8*Math.min(1,(u-.3)/.3)});}
 const wl=LWL-LY,P=(x,y,c)=>{if(y<=wl)px(G,x,y,c);};
 for(const pass of[0,1])for(let i=pts.length-1;i>=0;i--){const p=pts[i],r=Math.round(p.r),cx=Math.round(p.x),cy=Math.round(p.y);
  for(let jj=-r-1;jj<=r+1;jj++)for(let ii=-r-1;ii<=r+1;ii++){const d=ii*ii+jj*jj;if(!pass){if(d<=(r+1.2)*(r+1.2))P(cx+ii,cy+jj,K);continue;}if(d>(r+.3)*(r+.3))continue;
   const l=-(ii+jj)/(r*1.42),hh=(ii+r*.42)**2+(jj+r*.42)**2;P(cx+ii,cy+jj,hh<(r*.22)**2+.6?C[3]:l>.3?C[2]:l>-.45?C[1]:C[0]);}}
 /* its rings, and the orange and plum spots down each side */
 for(let i=4;i<pts.length;i+=3){const p=pts[i];for(let q=-Math.round(p.r)+1;q<=Math.round(p.r)-2;q++)if(q>-p.r*.55)P(Math.round(p.x+p.nx*q),Math.round(p.y+p.ny*q),C[0]);}
 for(let i=9;i<pts.length;i+=3){const p=pts[i];for(const sd of[.5,-.62])P(Math.round(p.x+p.nx*p.r*sd),Math.round(p.y+p.ny*p.r*sd),sd>0?'#e07020':'#8e2e47');}
 /* the water closing round its base */
 {let x0=99,x1=-1;for(let x=0;x<LW;x++)if(gt(G,x,wl)){x0=Math.min(x0,x);x1=Math.max(x1,x);}if(x1>=0){for(const x of[x0-1,x0-2,x0-4,x1+1,x1+2,x1+4])px(G,x,wl+1,C2[(x&1)]);px(G,x0-3,wl,C2[1]);px(G,x1+3,wl,C2[1]);}}
 /* five pairs of red eyespots behind the head */
 for(let e=0;e<5;e++){const p=pts[2+e*2];if(!p)break;for(const sd of[-.45,.45])P(Math.round(p.x+p.nx*p.r*sd),Math.round(p.y+p.ny*p.r*sd),'#ff3b3b');}
 /* the mouth at the tip, turned to the player: a pink lip, and when it opens, hooked teeth round a dark throat */
 const h=pts[0],q=pts[3],vx=h.x-q.x,vy=h.y-q.y,vl=Math.hypot(vx,vy)||1,mx=Math.round(h.x+vx/vl*1.2),my=Math.round(h.y+vy/vl*1.2),rr=2+Math.round(mo);
 for(let jj=-rr-1;jj<=rr+1;jj++)for(let ii=-rr-1;ii<=rr+1;ii++){const d=Math.sqrt(ii*ii+jj*jj);if(d>rr+.5)continue;let c;
  if(d>rr-.6)c=K;else if(d>rr-1.6)c=ii+jj<0?'#ff8fab':'#c2405a';else if(mo>=1&&d>rr-2.6)c=(Math.round(Math.atan2(jj,ii)*3)%2)?'#ffffff':'#8e2e47';else c=mo>=1?(d<1.2?'#6d1424':'#1a0408'):'#c2405a';P(mx+ii,my+jj,c);}
 return MK.cv(G);}
/* the pool's lip over its base: a ring of ripples that spreads on a whole 2 s cycle */
function leechF(t,st,ea){const pp=st&&typeof MPP!=='undefined'&&MPP[st.idx]?MPP[st.idx]:[48,147],dx=pp[0]-LH[0],dy=pp[1]-LH[1],dl=Math.hypot(dx,dy)||1;
 const ph=Math.floor(t*6)/6,sw=Math.round(Math.sin(ph/4*Math.PI*2)*2),mo=ea>=0?Math.min(2,Math.floor(ea/.2)):0,up=ea>=0?Math.min(3,Math.floor(ea/.15)):0;
 const vx=Math.round(dx/dl*4)/4,vy=Math.round(dy/dl*4)/4,hx=Math.round(LH[0]+vx*6+sw*.5),hy=Math.round(LH[1]+vy*4-up),key='lch'+hx+','+hy+','+sw+','+mo+','+vx+','+vy;
 const cv=LC[key]||(LC[key]=leechG(hx,hy,sw,mo,vx,vy));return{k:key,x:LX,y:LY,w:LW,h:LHT,cv,z:146};}
const BAT=[['b...b','bbkbb','..b..'],['.....','bbkbb','b.b.b'],['.....','.bkb.','bb.bb']];
const FROG=[['.ee.','gggg','g..g'],['.ee.','gyyg','g..g']];
const MI=[];
MAPS.vamp={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.8,0],[2,14,.6,50],[1,20,1,25]],C.cloud,sp,'vpc');
  /* the shack's red lamp glows and gutters */
  {const f=Math.floor(t*6)%7?0:1;b.push({k:'vg'+f,x:LAMP[0]-6,y:LAMP[1]-6,w:13,h:13,bk:1,cv:sp('vg'+f,13,13,G=>{for(let j=0;j<13;j++)for(let a=0;a<13;a++){const d=Math.hypot(a-6,j-6);if(d<6.5&&by(a,j)<(6.5-d)/6.5*(f?.35:.6))px(G,a,j,C.glow[0]);}})});b.push({k:'vl',x:LAMP[0],y:LAMP[1],w:2,h:2,cv:sp('vl',2,2,G=>{px(G,0,0,C.lamp[0]);px(G,1,0,C.lamp[1]);px(G,0,1,C.lamp[1]);px(G,1,1,C.lamp[0]);})});}
  /* fog drifts over the water and wraps */
  [[44,46,6,.5,0],[50,88,7,-.4,30],[56,126,8,.35,60]].forEach(([w,y,h,v,ph],i)=>{const d=drift(t,Math.abs(v),w,ph);b.push({k:'fg'+i,x:v<0?W-w-d:d,y,w,h,bk:1,cv:MI[i]||(MI[i]=mist(w,h,C.mist,i+3))});});
  /* bats flit across the moon on closed loops */
  for(let i=0;i<4;i++){const a=t*(.9+i*.15)+i*1.6,x=Math.round(60+Math.cos(a)*(14+i*3)),y=Math.round(14+Math.sin(a*2)*(4+i)),fr=Math.floor(t*8+i)%3;b.push({k:'bt'+fr,x,y,w:5,h:3,cv:sp('bt'+fr,5,3,G=>grid(BAT[fr],{b:C.bat,k:C.bat},G,0,0))});}
  /* frogs puff their throats */
  [[70,45],[12,75],[6,136]].forEach(([x,y],i)=>{const fr=(Math.floor(t*2)+i)%3===0?1:0;b.push({k:'fr'+fr,x,y,w:4,h:3,cv:sp('fr'+fr,4,3,G=>grid(FROG[fr],{e:C.frog[2],g:C.frog[1],y:C.frog[2]},G,0,0))});});
  /* ripples spread on the water */
  [[78,51,8],[14,79,7],[80,133,8]].forEach(([x,y,R],i)=>{const u=(t*.5+i*.33)%1,r=Math.round(1+u*R),k='rp'+r;if(u<.8)b.push({k,x:x-r,y,w:2*r+1,h:1,cv:sp(k,2*r+1,1,G=>{for(let a=0;a<=2*r;a+=2)px(G,a,0,C.water[3]);})});});
  b.push(leechF(t,st,MK.ST.ea));}};
};

/* ---------- The Melon Queen's run map as Conquest (MPF.melon). The night of her jar scene, the city she has taken under a huge pale moon, melon rows on two terraces, her standards on the walls,
 captured crowns by her tent and melon guards on the lane. She sits whole on her throne on the dais: crown, collar, gown, slippers, cushion, legs with ball feet.
 On the way there she rests with her eyes shut and the arrows folded behind the throne. At the stop her eyes open, the arrows fan out, she raps the sceptre and the guards jump to attention.
 Needs boss-maestro.js (NBK) before the map runs. Her head is the Conquest profile picture's, written out here, so nothing else is needed. ---------- */
MPF.melon=()=>{const{W,H,K,hs,by,vn,cg,px,ob,ol,grid,rect,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,zt}=MK,N=NBK;
const C={sky:['#150b2e','#1f1244','#2c1c5e','#3e2a78','#563c90','#7454a4','#9a74b4','#c49cc4','#ecc8d4'],moon:['#d8cdf0','#ffffff','#ece4f8','#cbbce4'],
 cloud:['#a894cc','#8470b0','#5e4a92','#423074'],city:['#5a4688','#41306c','#2e2054','#20153e'],win:'#ffd86a',far:['#4a3a78','#382a62','#281c4c'],
 g1:['#5a7a5c','#4c6a54','#3e5a4c','#324a44','#283c3c'],g2:['#4c6a54','#3e5a4c','#324a44','#283c3c','#1f2f34'],g3:['#40584e','#344a46','#2a3c3e','#213034','#18242a'],soil:['#4e4058','#40344c','#322840'],
 stone:['#c4bce0','#a298c4','#8076a4','#60578a','#443c6c'],moss:['#5a8a5a','#3c6a4a'],path:['#d8cce4','#beb0d0','#a294b8','#84769c','#665a80'],
 mel:['#9ade5a','#5aa840','#2f7a38','#1a4c30'],melS:'#d0f490',vine:['#4a8a42','#30663a'],leaf:['#6ab050','#468a42','#2c6038'],
 wh:['#ffffff','#e4dcf2','#b8acd4','#8a7eb0'],gold:['#ffe076','#f4b81e','#c07a10','#7a3c0c'],vel:['#b23056','#861c44','#5a1236','#3a0a2a'],fl:['#ff8a94','#ee4660','#c8204a','#8a1034'],
 ruby:['#ffb4b4','#ff4a5e','#d0183c','#7a0a28'],gr:['#4fa84a','#2f8043','#1c5c36','#13412c'],cap:['#8a84a8','#6a648c','#4c4670']};
const sp=sprs();

/* ---- the place ---- */
const PENS=[];
function city(G,x){const hz=i=>Math.round(mT(i));
 ob(G);for(const[a,w,h]of[[-14,6,5],[-8,5,8],[-3,5,6],[34,5,7],[39,6,5]])rect(G,x+a,hz(x+a)-h,w,h+3,(i,j)=>j===0?C.city[1]:C.city[2]);
 const b=hz(x+16)+1;ob(G);rect(G,x,b-9,34,10,(i,j)=>j===0&&i%3===1?null:j===1?C.city[0]:i%9===4?C.city[2]:C.city[1]);
 for(const[tx,h,w]of[[0,14,6],[11,19,8],[27,16,6]]){rect(G,x+tx,b-h,w,h,(i,j)=>j===0&&i%2?null:i===0||j===1?C.city[0]:i>=w-2?C.city[2]:C.city[1]);
  for(let j=0;j<4;j++){const k=w/2-j*w/8;for(let i=Math.round(w/2-k);i<w/2+k;i++)px(G,x+tx+i,b-h-1-j,i<w/2?C.vel[1]:C.vel[2]);}
  rect(G,x+tx+w/2,b-h-9,1,6,C.city[0]);PENS.push([x+tx+w/2+1,b-h-9]);}
 for(let i=0;i<6;i++){px(G,x+15+i-1,b-6+Math.abs(i-2.5)*0,C.city[3]);}rect(G,x+14,b-6,6,7,(i,j)=>j===0&&(i===0||i===5)?null:C.city[3]);ol(G);
 for(const[a,c]of[[2,10],[14,16],[15,16],[29,12],[-12,2],[-6,5],[36,4],[41,2],[7,4],[24,4]])rect(G,x+a,b-c,1,2,C.win);
 /* her white banner hangs from the middle tower */
 rect(G,x+13,b-13,4,7,(i,j)=>j===6&&(i===1||i===2)?null:i===3?C.wh[2]:C.wh[1]);px(G,x+14,b-10,C.fl[1]);px(G,x+15,b-10,C.fl[1]);px(G,x+14,b-11,C.gold[1]);px(G,x+15,b-11,C.gold[1]);}
/* a fat striped melon with a curl of vine */
function melon(G,x,y,r){ob(G);for(let j=-r;j<=r;j++)for(let i=-r-2;i<=r+2;i++){const d=(i*i)/((r+2)*(r+2))+(j*j)/(r*r);if(d>1)continue;const st=Math.floor((i+r*3)*1.3/2)%2;px(G,x+i,y+j,d>.75&&j>0?C.mel[3]:j<-r*.4&&i<0?C.mel[0]:st?C.mel[2]:C.mel[1]);}px(G,x-2,y-r+1,C.melS);ol(G);ob(G);px(G,x,y-r-1,C.vine[1]);px(G,x+1,y-r-2,C.vine[0]);ol(G);}
function vine(G,x,y,len){for(let i=0;i<len;i++){const Y=Math.round(y+Math.sin(i*.6)*1.2);if(mpd(x+i,Y)<2.6)continue;px(G,x+i,Y,C.vine[i%2]);if(i%4===1){px(G,x+i,Y-1,C.leaf[0]);px(G,x+i+1,Y-1,C.leaf[1]);px(G,x+i,Y-2,C.leaf[0]);}}}
/* her war tent: white and wine, a gold ball on top */
function tent(G,x,y){ob(G);rect(G,x,y-9,16,10,(i,j)=>j===0?C.gold[1]:Math.floor(i/2)%2?C.vel[1]:C.wh[i>10?2:1]);rect(G,x+6,y-6,4,7,C.vel[3]);px(G,x+6,y-6,C.vel[1]);px(G,x+9,y-6,C.wh[1]);ol(G);
 ob(G);for(let j=0;j<7;j++)for(let i=j;i<16-j;i++)px(G,x+i,y-10-j,Math.floor(i/2)%2?C.vel[2]:C.wh[i>9?2:0]);rect(G,x+7,y-20,2,3,C.gold[1]);px(G,x+7,y-20,C.gold[0]);px(G,x+8,y-18,C.gold[2]);ol(G);}
/* the crowns of everyone she has beaten, in a heap */
const CRW=['y...y...y','yy.yyy.yy','yyyyyyyyy','oroobooro'];
function crowns(G,x,y){[[0,0,1],[1,-5,0]].forEach(([a,b,k])=>{ob(G);grid(CRW,{y:C.gold[k?0:1],o:C.gold[2],r:C.ruby[1],b:'#4cc9f0'},G,x+a,y+b-4);ol(G);});}
/* her standard on a wall: white cloth, a gold crown, a slice of melon */
function flagOn(G,x,y){ob(G);rect(G,x-1,y,9,1,C.gold[1]);rect(G,x,y+1,7,8,(i,j)=>j===7&&i>1&&i<5||j===6&&i===3?null:i===6?C.wh[2]:C.wh[0]);grid(['g.g.g','ggggg'],{g:C.gold[2]},G,x+1,y+2);grid(['rrrrr','.rrr.'],{r:C.fl[1]},G,x+1,y+4);ol(G);}
function brazier(G,x,y){ob(G);rect(G,x+2,y-7,2,8,(i)=>C.gold[i?3:2]);rect(G,x+1,y,4,1,C.gold[2]);rect(G,x,y-10,6,3,(i,j)=>j===2&&(i===0||i===5)?null:j===0?C.gold[0]:i>3?C.gold[2]:C.gold[1]);ol(G);}
const BR=[[15,137]];
function world(){const G=cg();sky(G,C.sky,{pw:1.25,lx:72,ly:15,lr:34,la:2.6});stars(G,30,['#cbbce4','#ffffff'],20,[72,15,20]);
 moon(G,72,15,15,C.moon,{full:1,cr:[[-8,-3],[-6,4],[7,-6],[9,2],[-2,-9]]});
 ridge(G,x=>2+vn(x/8,1)*4,C.far,{lit:1});city(G,56);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v)=>(y-zt(z,x))%5===2&&mpd(x,y)>3.5&&z!==5?C.soil[v>2?2:1]:null});
 wall(G,2,C.stone,{st:'block',moss:C.moss});wall(G,4,C.stone,{st:'block',moss:C.moss});
 for(const x of[8,34])flagOn(G,x,Math.round(mEA(x+3))-1);for(const x of[6,86])flagOn(G,x,Math.round(mEB(x+3))-1);
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 for(const y of[37,42,47,52])vine(G,58,y,38);for(const y of[37,42,47])vine(G,0,y,18);
 [[71,43,3],[80,48,4],[91,42,3],[72,53,3],[88,54,2],[8,42,3],[14,48,2]].forEach(a=>melon(G,...a));
 for(const y of[80,86,92,98])vine(G,62,y,34);melon(G,92,78,3);
 tent(G,2,99);crowns(G,20,101);
 for(const[x,y]of BR)brazier(G,x,y);
 for(const[x,y]of[[8,146],[40,118],[90,150],[24,156]])tufts(G,x,y,C.leaf);
 return MK.cv(G);}
function fore(){const G=cg();melon(G,5,158,4);melon(G,91,158,3);return MK.cv(G);}
const sign=signs({post:['#8a7aa8','#6c5e8c','#4e4270','#342a54'],board:['#a48ecb','#7e68aa','#604c8a','#46366c','#2c2048'],cloth:['#5a2a6a','#4c2060','#3c1850','#2a103c'],
 orn:G=>{grid(['c.c.c','ccccc','cyyyc'],{c:C.gold[0],y:C.gold[2]},G,12,0);},born:G=>{grid(['c.c.c','ccccc'],{c:C.gold[0]},G,14,3);}});

/* ---- the queen. Origin: the middle of the dais's top step, y up is minus ---- */
const HL={A:'#2a1a3a',B:'#2f8a3f',C:'#1f6b33',D:'#9ade5a',E:'#1a0f24',F:'#ffffff',G:'#74c44a',H:'#f4ecf6',I:'#d8c8e0',J:'#ff8fab',K:'#3f8c3a',L:'#2f7a34',M:'#ff6f98',N:'#e63946',O:'#ff9aa0',P:'#a3202c',Q:'#e09600',R:'#ffc61a',S:'#ff5a64',T:'#1f7fb0',U:'#4cc9f0',V:'#c4f07a',W:'#c8f08a',X:'#7ccc50',Y:'#ffe066',Z:'#fff8d0',a:'#f0dff0',b:'#c8b4d8'};
const HEAD=`..............AFaA..............
.........AFaA.AabA.AFaA.........
...AFaA..AabAAARRAAAabA..AFaA...
...AabA..AYRANARRAPARQA..AabA...
....AYYA.AYRRARRRRARRQA.AQQA....
....AYYYAYYRRARRRRARRQQAQQQA....
....AYZZZZZZZZZZZZZZYYYYYYQA....
.....AYYYYYRRRRRRRRRRQQQQQA.....
.....AYYYFURRRRFSRRRRFUQQQA.....
.....AQQQUTQQQQSPQQQQUTQQQA.....
......AAAAAAAAAAAAAAAAAAAA......
........AVBBAAAAAAAACCDA........
.......ABVBBVVVBCDDDCCDCA.......
......ABBVBAAADDDDAAACDCCA......
.....ABBVBAVVDDDDDDDDACDCCA.....
.....ABVAVWWWWDDDDWWWWDADCA.....
....AVBVVAXXXXXDDXXXXXADDCDA....
....AVBVVAAAAAADDAAAAAADDCDA....
..AAABBVDDFEEFFDDEEFFFDDDCCAAA..
.AFFABDDDDDEEFDDDEEFFDDDDGCAFHA.
AFFFABBDDDDDDDDDDDDDDDDGGCCAFHIA
AFFHABBDJJDDDDDKLDDDDDJJGCCAHIIA
AHHIABBDMMDDDDDLLDDDDGAMGCCAIIIA
AHHHABBDDDDDDDDDDDDGGAGGGCCAHIIA
AHFFHABDDDDDDNNDNNGGANGGGCAFHIIA
AHHIIADBDDADNONNNNNNNGGGCGAIIIIA
.AIIIFABDDDAAAAAAAAAGGGGCAHIIIA.
..AIHHADDDDDNNNNNNGGGGGGGAIIIA..
...AIIIADBDBBPPPPGGCCGCGAIIIA...
....AIIIAABGBBGGGGCCGCAAIIIA....
.....AAAIIABGBGBCGCGCAIIAAA.....
........AIIAAAAAAAAAAIIA........`.split('\n');
const EYE={shut:['..AAABBVDDXXXXXDDXXXXXDDDCCAAA..','.AFFABDDDDDAAADDDDAAADDDDGCAFHA.'],right:['..AAABBVDDFFEEFDDFFFEEDDDCCAAA..','.AFFABDDDDDFEEDDDDFFEEDDDGCAFHA.']};
const GL=[[11,3],[10,4],[11,4],[9,5],[10,5],[8,6],[9,6],[7,7],[8,7],[6,8],[7,8],[6,9]];
const G0=()=>{const G=N.grid(96,100,48,90);G.ol=K;return G;},P=N.part,AY=-50,AR=22;
/* an arrow of the fan: r1 how far it reaches from the middle of the arch */
function arrow(G,a,r1){const dx=Math.sin(a),dy=-Math.cos(a),at=(r,n)=>[dx*r-dy*n,AY+dy*r+dx*n];P(G,G=>N.cap(G,...at(16,0),.8,...at(r1-4,0),.8,(i,j,s,n)=>C.gold[n>.1?2:1]));P(G,G=>{N.poly(G,[at(r1+1,0),at(r1-5,-2.9),at(r1-4,0)],C.gold[0]);N.poly(G,[at(r1+1,0),at(r1-5,2.9),at(r1-4,0)],C.gold[2]);});}
const FAN=[-4,-3,-2,-1,1,2,3,4,0];
function fan(u){const G=G0();for(const k of FAN){const q=Math.max(0,Math.min(1,u*1.8-Math.abs(k)*.2));if(q>0)arrow(G,k*.36,20+q*(k?(k%2?8:10):12));}return N.bake(G);}
function throne(){const G=G0();
 /* the arch and the velvet behind her */
 P(G,G=>{for(let j=-73;j<-9;j++)for(let i=-AR;i<AR;i++){const x=i+.5,y=j+.5-AY,d=y<0?Math.hypot(x,y):Math.abs(x);if(d>AR)continue;const e=AR-d;if(e<4){const l=x*.5+Math.min(0,y)*.7<0,ang=y<0?Math.atan2(x,-y)*AR:0,a=y<0?((ang+60)/6)%1:((y+60)/6)%1;N.put(G,i,j,C.gold[e<1?(l?0:2):e<3?(a<.17?2:l?1:e<2?2:1):l?2:3]);}
   else{const u=((x+y+400)/6)%1,v=((x-y+400)/6)%1;N.put(G,i,j,u<.17&&v<.17?C.gold[1]:u<.17||v<.17?C.vel[3]:e<6&&x<0?C.vel[2]:u<.5&&v<.5?C.vel[1]:C.vel[2]);}}});
 for(const k of[-3,-2,2,3]){const a=k*.36,x=Math.sin(a)*(AR-2),y=AY-Math.cos(a)*(AR-2);P(G,G=>N.ell(G,x,y,1.6,1.6,(i,j,u,v)=>C.ruby[u+v<-.2?0:1]));}
 /* the shade under the seat, the cushion, the gold rail */
 P(G,G=>N.rect(G,-18,-11,36,10,(i,j)=>j<2?'#24122e':'#321c40'),{ol:null});
 P(G,G=>N.rect(G,-19,-17,38,4,(i,j)=>(j===0||j===3)&&(i===0||i===37)?null:j===0?C.vel[0]:j===3?C.vel[2]:C.vel[1]));
 P(G,G=>N.rect(G,-22,-13,44,4,(i,j)=>j===0?C.gold[0]:j===3?C.gold[3]:i%6===2?C.gold[2]:C.gold[1]));
 /* the legs: turned gold with ball feet */
 for(const s of[-1,1])P(G,G=>{const x=s<0?-22:17;N.rect(G,x,-9,5,7,(i,j)=>{const w=[5,5,3,3,5,3,3][j];return i<(5-w)/2||i>=5-(5-w)/2?null:C.gold[i<2?(j===4?0:1):i>3?3:2];});N.rect(G,x,-3,5,4,(i,j)=>(j===3||j===0)&&(i===0||i===4)?null:C.gold[i<2&&j<2?0:i>3||j===3?2:1]);});
 return N.bake(G);}
/* lap, gown and slippers: they never move */
function gown(){const G=G0();
 for(const s of[-1,1])P(G,G=>N.ell(G,s*4,-.3,2.6,1.6,(i,j,u,v)=>v<0?C.vel[0]:C.vel[1]));
 P(G,G=>{for(let j=-20;j<0;j++){const q=(j+20)/20,w=8+9*Math.pow(q,.62);for(let i=-Math.round(w);i<Math.round(w);i++){const x=i+.5,pw=2.6+q*4,y=j;
   if(y>-3){N.put(G,i,j,y===-3+1?C.gold[1]:y===-1?null:(i+40)%3===0?C.fl[1]:C.wh[x<4?0:2]);continue;}
   if(Math.abs(x)<pw){const e=pw-Math.abs(x);N.put(G,i,j,e<1.1?C.gold[x<0?0:2]:((j+30)%6===2&&(i+20)%4===((j+30)%12<6?1:3))?C.fl[3]:x<-pw*.2?C.fl[0]:x>pw*.45?C.fl[2]:C.fl[1]);}
   else{const u=(Math.abs(x)-pw)/(w-pw),f=(u*2.4)%1,st=f<.36;N.put(G,i,j,C.gr[(st?0:1)+(x>0?1:0)+(u>.86?1:0)]);}}}});
 return N.bake(G);}
/* her body above the lap. o: b breath 0/1, r the sceptre's lift, d which finger is up, e eyes, g glint, slp head down */
function body(o){const G=G0(),b=-o.b,r=-o.r;
 /* cape: the flesh lining behind her, rind over the shoulders */
 P(G,G=>N.poly(G,[[-9,-35+b],[9,-35+b],[17,-27+b],[17,-17],[-17,-17],[-17,-27+b]],(i,j)=>(i*3+j*5+900)%13===0?C.vel[3]:i<0?C.fl[2]:C.fl[3]));
 P(G,G=>{for(let j=-36;j<-18;j++){const q=(j+36)/18,w=6.5+q*.6;for(let i=-Math.round(w);i<Math.round(w);i++)N.put(G,i,j+(j<-22?b:0),C.gr[((i+30)%4<1?0:1)+(i>2?1:0)]);}});
 P(G,G=>N.rect(G,-8,-20,16,2,(i,j)=>C.gold[j?2:i%4===1?0:1]));
 for(const s of[-1,1])P(G,G=>N.poly(G,[[s*2,-20],[s*4,-20],[s*7,-34+b],[s*5,-34+b]],C.gold[s<0?0:2]),{ol:null});
 P(G,G=>{for(let j=0;j<4;j++)for(let i=-4+j;i<4-j;i++)N.put(G,i,-28+j+b,j===0?C.fl[0]:(i+j)%3===0&&j<3?'#1c0a20':C.fl[1]);for(let i=-4;i<4;i++)N.put(G,i,-29+b,C.wh[0]);});
 /* the armrests */
 for(const s of[-1,1])P(G,G=>{N.rect(G,s<0?-22:17,-20,5,8,(i,j)=>C.gold[j===0?0:i<2?1:i>3?3:2]);});
 for(const s of[-1,1])P(G,G=>N.ell(G,s*19.5,-20,3.2,2.6,(i,j,u,v)=>Math.hypot(u,v)<.35?C.ruby[1]:C.gold[u+v<-.3?0:u+v>.7?2:1]));
 /* the sceptre stands on the step */
 {const X=25;P(G,G=>N.rect(G,X-1,-47+r,2,47,i=>C.gold[i?2:1]));for(const y of[-4,-15,-35])P(G,G=>N.rect(G,X-2,y+r,4,2,(i,j)=>C.gold[j?2:0]));
  for(const s of[-1,1])P(G,G=>N.chain(G,[[X,-47+r,1],[X+s*4.6,-50+r,1.2],[X+s*4.8,-55+r,.9],[X+s*3,-57+r,.6]],C.gold[s<0?0:2]));
  P(G,G=>N.ell(G,X,-52.5+r,3.8,3.8,(i,j,u,v)=>Math.hypot(u+.35,v+.4)<.3?'#ffffff':C.ruby[u+v<-.4?0:u+v<.5?1:2]));P(G,G=>N.poly(G,[[X-1.6,-57+r],[X,-61+r],[X+1.6,-57+r]],C.gold[0]));}
 /* arms: puffed rind sleeves, gold cuffs, white gloves */
 const arm=(s,ex,ey,hx,hy)=>{P(G,G=>N.cap(G,(ex+s*13)/2,ey-2,3,ex,ey,2.8,(i,j,t,n)=>C.gr[(i+j+40)%4<1?0:s<0?1:2]));P(G,G=>N.cap(G,ex,ey,2.4,hx,hy,2,(i,j,t,n)=>C.wh[j>ey+.8?2:s<0?0:1]));
  P(G,G=>N.ell(G,s*13.5,-30+b,5.6,5.2,(i,j,u,v)=>{const f=((Math.atan2(u*s,-v)*1.7+4)%1);return C.gr[(f<.36?0:1)+(u+v>.5?1:0)];}));
  P(G,G=>N.ell(G,s*9.5,-34+b,5.4,2.6,(i,j,u,v)=>(i*2+j*3+600)%7===0?'#1c0a20':C.wh[v>.3?2:0]));};
 arm(-1,-20,-24,-19.5,-23.5);arm(1,20,-23,23.5,-25+r);
 P(G,G=>{N.ell(G,-20,-24,4.4,2.6,(i,j,u,v)=>C.wh[u>.6?1:0]);for(let k=0;k<4;k++){const y=k===o.d?-1:0;for(let j=0;j<4;j++){N.put(G,-24+k*2,-23+j+y,C.wh[j>2?1:0]);N.put(G,-23+k*2,-23+j+y,j<1?C.wh[1]:C.wh[2]);}}});
 P(G,G=>N.ell(G,24.6,-25+r,3,2.8,(i,j,u,v)=>C.wh[((j+40)%2&&u<.2)?2:u>.6?1:0]));
 /* the head */
 const hy=-65+b+(o.slp?1:0),E=EYE[o.e];HEAD.forEach((R,j)=>{const row=E&&(j===18||j===19)?E[j-18]:R;for(let i=0;i<32;i++)if(row[i]!=='.')N.put(G,i-16,j+hy,HL[row[i]]);});
 if(o.g)for(const[x,y]of GL)N.put(G,x-16,y+hy,'#ffffff');
 return N.bake(G);}
/* the guards: small melons in tin caps with spears. f 0/1 breath, up spear upright, hop */
function guard(at){return G=>{const s=at?0:1;ob(G);for(let j=0;j<15;j++)px(G,9+(at?0:Math.round((7-j)*.18)),j+3,C.path[j%2?3:2]);px(G,9+(at?0:1),1,C.wh[0]);px(G,9+(at?0:1),2,C.wh[1]);px(G,8+(at?0:1),2,C.wh[1]);px(G,10+(at?0:1),2,C.wh[2]);ol(G);
 ob(G);px(G,3,17,C.vel[2]);px(G,5,17,C.vel[2]);ol(G);ob(G);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const d=Math.hypot(i-3.5,j-3.5);if(d<4.1)px(G,i+1,j+8+s*0,C.mel[(i%3===1?2:1)+(i>5?1:0)]);}ol(G);
 ob(G);grid(['...w...','..www..','.wwwgg.','ooooooo'],{w:C.wh[1],g:C.wh[2],o:C.gold[1]},G,1,6);ol(G);
 for(const x of[3,5])px(G,x,11,at?'#ffffff':C.mel[3]);px(G,3,11,'#1a0f24');px(G,5,11,'#1a0f24');rect(G,3,13,3,1,'#1a0f24');ob(G);px(G,8,12,C.wh[0]);px(G,9,12,C.wh[1]);ol(G);};}
const GD=[[4,133],[54,47],[17,158],[78,158]];

const TH=[],BD={},FN={};let thr=null,gwn=null;const X0=66,Y0=137;
const put=(b,k,o,z,dy=0)=>b.push({k,x:X0+o.ax,y:Y0+o.ay+dy,w:o.w,h:o.h,cv:o.cv,z});
const DS=MK.dais(60,C.stone,[C.vel[0],C.vel[1],C.vel[2]],C.gold[1]);
MAPS.melon={world,fore,sign,
 fx(b,t,PL,st){const ea=MK.ST.ea,on=ea>=0,f12=Math.floor(t*12);
  clouds(b,t,[[0,3,.8,10],[1,12,-.6,60],[2,18,.9,85]],C.cloud,sp,'mqc');
  PENS.forEach(([x,y],i)=>{const f=(Math.floor(t*6)+i)%4,k='mqp'+f;b.push({k,x,y,w:7,h:4,bk:1,cv:sp(k,7,4,G=>{for(let a=0;a<6;a++){const o=Math.round(Math.sin(a*1.1+f*1.57)*.7),h=a<2?3:a<4?2:1;for(let j=0;j<h;j++)px(G,a,j+o,C.wh[a<3?0:1]);}})});});
  /* flames in the braziers */
  BR.forEach(([x,y],i)=>{const f=(Math.floor(t*8)+i*2)%4,k='mqf'+f;b.push({k,x:x,y:y-17,w:6,h:8,z:y,cv:sp(k,6,8,G=>{const h=[6,7,5,7][f],l=[0,.6,0,-.6][f];for(let j=0;j<h;j++){const w=2.7*Math.pow(1-j/h,.7);for(let a=0;a<6;a++){const d=Math.abs(a-2.5-l*j*.4);if(d<w)px(G,a,7-j,d<w*.4&&j<h*.5?'#fff6c0':d<w*.75?'#ffc84a':'#ff7a1e');}}})});});
  /* pale petals drift down and wrap off the map */
  for(let i=0;i<9;i++){const T=t*(4+hs(i,1)*3)+hs(i,2)*180,y=Math.round(T%180)-10,x=Math.round(hs(i,3+Math.floor(T/180))*96+Math.sin(t*.9+i)*5),f=(Math.floor(t*4)+i)%2;b.push({k:'mqt'+f,x,y,w:2,h:2,bk:1,cv:sp('mqt'+f,2,2,G=>{px(G,0,f,'#ffc4dc');px(G,1,f?0:0,'#f4a0c4');})});}
  /* the guards slouch until she raps the sceptre */
  const hop=on&&ea>1.2&&ea<1.5?-Math.round(Math.sin((ea-1.2)/.3*Math.PI)*3):0,at=ea>1.2?1:0;
  GD.forEach(([x,y],i)=>{const br=at?0:(Math.floor(t*1.5)+i)%2,k='mqg'+at;b.push({k,x,y:y-18+hop+br*0,w:12,h:19,z:y,cv:sp(k,12,19,guard(at))});});
  /* the queen */
  const cy=f12%96,sl=!on||ea<.25,rap=on&&ea>.75&&ea<1.2?(ea<1?Math.round((ea-.75)*16):ea<1.12?4:1):0;
  const o={b:Math.floor(t*1.1)%2,r:rap,d:sl||ea<2?-1:cy>=40&&cy<56?3-(Math.floor((cy-40)/2)%4):-1,e:sl||ea>1.8&&(cy<2||cy===62||cy===63)?'shut':ea>1.8&&cy>=64&&cy<88?'right':'',g:on&&(ea>1.25&&ea<1.45)?1:0,slp:sl?1:0};
  const key=[o.b,o.r,o.d,o.e,o.g,o.slp].join(),u=on?Math.round(Math.min(1,Math.max(0,(ea-.3)/.6))*8)/8:0;
  thr=thr||throne();gwn=gwn||gown();BD[key]=BD[key]||body(o);
  b.push({k:'mqds',x:36,y:136,w:60,h:10,cv:DS,z:145});
  if(u>0){FN[u]=FN[u]||fan(u);put(b,'mqfn'+u,FN[u],145.4);}
  put(b,'mqth',thr,145.5);put(b,'mqgw',gwn,145.6);put(b,'mqb'+key,BD[key],145.7);
 }};};

/* ---------- The Orchard Queen's map with her new head as War (25 Dec 2026). The world, trunk, branches, lanterns, leaves and robin are as they were in v1.212.1, but for one lantern moved off the jar 2 sign (LANT).
 Her head is drawn from her jar parts (OQN, boss-queen.js) at 7/10 of its jar size with NBM.shrink, the way the game puts its other giants on their maps. Needs boss-queen.js and NBM. ---------- */
MPF.queen=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,shroom,bush,drift}=MK;
const C={sky:['#2a1e34','#3a2438','#4c2c3a','#62343a','#7a3e38','#924a36','#a85a34','#bc6c34','#cc8038'],
 cloud:['#e0905a','#c0704a','#9a5640','#744236'],far:['#4a2e30','#3c2428','#2e1c20'],
 g1:['#8a7a3a','#7e6e34','#72622e','#665628','#5a4a22'],g2:['#7e6e34','#72622e','#665628','#5a4a22','#4e3e1c'],g3:['#72622e','#665628','#5a4a22','#4e3e1c','#423418'],
 stone:['#9a9480','#827c6a','#6a6456','#524e42','#3c3830'],moss:['#7a9a3a','#5a7a2a'],path:['#c8a878','#b49466','#9c7e56','#846a48','#6a543a'],
 bark:['#7a5a3e','#644830','#4e3824','#382818','#24180e'],leaf:['#c86a2a','#e0942e','#a84a20','#f0c040'],crown:['#6a8a3a','#567430','#425e26','#30461c'],
 apple:['#e03c3c','#a02424','#ffb0a0'],lant:['#fff0b0','#ffc84a','#c8802a'],glow:['#5a3a1e','#4a3018'],cap:['#c83a2a','#a02a1e','#fff0e0'],stem:['#e8e0d0'],
 fly:['#fff6a0','#d8c860'],robin:['#5a3a2a','#e0602a','#2a1a12'],cloth:['#c2410c','#a3360a','#842b08','#642006']};
const sp=sprs();
/* a gnarled orchard tree: a twisting trunk, a round crown with apples */
function tree(G,x,y,h,r){ob(G);rope(G,[[x,y,1.6],[x-1,y-h*.4,1.2],[x+1,y-h*.75,1],[x,y-h,.8]],C.bark);rope(G,[[x,y-h*.6,.6],[x+r*.7,y-h-1,.4]],C.bark);rope(G,[[x,y-h*.7,.6],[x-r*.7,y-h,.4]],C.bark);ol(G);
 ob(G);for(let k=0;k<5;k++)ball(G,x+(k-2)*r*.45,y-h-r*.5-(k%2)*r*.35,r*.55,r*.45,[C.crown[0],C.crown[1],C.crown[2],C.crown[3]]);ol(G);
 for(let k=0;k<6;k++){const X=Math.round(x+(hs(x,k)-.5)*r*1.8),Y=Math.round(y-h-r*.4+(hs(k,x)-.5)*r*.8);px(G,X,Y,C.apple[0]);px(G,X+1,Y,C.apple[1]);px(G,X,Y-1,C.apple[2]);}}
/* a drift of fallen leaves */
function leaves(G,x,y,w){for(let i=0;i<w;i++)for(let j=0;j<2;j++)if(hs(x+i,y+j)>.45&&mpd(x+i,y+j)>2.6)px(G,x+i,y+j,C.leaf[(i+j*2)%4]);}
/* the Queen's trunk and roots under her face, and her branch arms reaching out along the floor */
/* her trunk stands on the ground behind the boss stop (18 Dec, the user's second review: it used to run on to the map's foot, so it hid the player standing on it); its roots flare out on the floor */
function queenTree(G){ob(G);for(let y=122;y<=143;y++){const u=(y-122)/21,w=Math.round(6+u*u*u*11);for(let i=-w;i<=w;i++){const X=48+i;const e=Math.abs(i)/w;px(G,X,y,e>.9?C.bark[3]:(i+Math.floor(y/3))%7===0?C.bark[3]:i<-w*.3?C.bark[1]:i>w*.4?C.bark[3]:C.bark[2]);}}
 for(const[x0,d]of[[38,-1],[58,1],[44,-1],[52,1]])rope(G,[[x0,142,1.1],[x0+d*5,144,.7],[x0+d*9,145,.4]],C.bark);ol(G);
 ob(G);rope(G,[[42,130,2.2],[28,126,1.7],[14,118,1.2],[5,108,.8],[2,102,.5]],C.bark);rope(G,[[54,130,2.2],[68,126,1.7],[82,118,1.2],[91,108,.8],[94,102,.5]],C.bark);ol(G);
 ob(G);[[3,100],[93,100],[15,114],[81,114]].forEach(([x,y])=>ball(G,x,y,4,3,[C.crown[0],C.crown[1],C.crown[2],C.crown[3]]));ol(G);
 for(const[x,y]of[[5,102],[91,102],[15,116],[79,115]]){px(G,x,y,C.apple[0]);px(G,x+1,y,C.apple[1]);px(G,x,y-1,C.apple[2]);}}
const LANT=[[30,30],[72,38],[36,75],[90,74]];
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:48,ly:30,lr:44,la:1.4});
 ridge(G,x=>4+vn(x/5,2)*5+(hs(Math.floor(x/4),1)>.7?2:0),C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:4,tint:(x,y,z,col,v,d)=>hs(x,y)>.975&&mpd(x,y)>3?C.leaf[(x+y)%3]:null});
 wall(G,2,C.stone,{st:'stone',moss:C.moss});wall(G,4,C.stone,{st:'stone',moss:C.moss});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace: orchard trees with lanterns strung between them */
 tree(G,23,41,10,8);tree(G,74,50,12,9);tree(G,90,54,8,6);leaves(G,60,54,16);leaves(G,4,50,10);
 ob(G);for(let x=31;x<72;x++){const u=(x-31)/41,Y=Math.round(30+u*8+Math.sin(u*Math.PI)*4);px(G,x,Y,C.bark[3]);}ol(G);
 /* the middle terrace: a tree, the fairy ring, leaves */
 tree(G,12,94,10,8);tree(G,86,96,12,8);[[56,94],[60,90],[66,89],[71,92],[68,97],[60,98]].forEach(([x,y])=>shroom(G,x,y,C.cap,C.stem,3));leaves(G,40,98,18);leaves(G,24,80,12);
 ob(G);for(let x=19;x<90;x++){const u=(x-19)/71,Y=Math.round(72+u*2+Math.sin(u*Math.PI)*5);if(x<84)px(G,x,Y,C.bark[3]);}ol(G);
 /* the floor: the Queen's own tree */
 queenTree(G);
 return MK.cv(G);}
function fore(){const G=cg();leaves(G,0,158,20);leaves(G,76,158,20);return MK.cv(G);}
const sign=signs({post:C.bark,board:['#a07a52','#866440','#6a4e30','#503a22','#36261a'],cloth:C.cloth,
 orn:G=>{px(G,14,1,C.apple[0]);px(G,15,1,C.apple[1]);px(G,14,0,C.apple[2]);px(G,15,0,C.crown[0]);},
 born:G=>{px(G,16,3,C.leaf[1]);px(G,17,4,C.leaf[0]);px(G,16,5,C.leaf[3]);}});
/* one loop is 8 s: she breathes, her mane stirs, her eyes sweep the path, one blink, one snarl. Every beat is a whole number of cycles, so nothing restarts */
const HR=.7,HX=48,HY=87,ORD=OQN.ORD,lay=(k,o)=>NBM.mem('oq'+k+JSON.stringify(o),()=>OQN.layer(k,o));
/* at this size the shrink loses her fangs and pupils, so both are drawn by hand over it, half a face each and mirrored */
const FNG=['llllll.....','ttvtttvtl..','tvvtttvttvl','vvvvtvvvtvl','ttvvvvtvvvl','ttvttvttvvl','LLLLLLLLLLL'];
function hand(h,open,look){const cv=NBM.mk(h.w,h.h),x=cv.getContext('2d'),S=OQN.SK.g,p=(s,i,j,c)=>{x.fillStyle=c;x.fillRect(h.ox+(s>0?i:-1-i),h.oy+j,1,1);};x.drawImage(h.cv,0,0);
 for(const s of[-1,1]){FNG.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')p(s,i,21+j,r[i]==='v'?S.v:r[i]==='t'?S.t[s<0?2:1]:S.lp[r[i]==='l'?(s<0?2:1):(s<0?1:0)]);});
  if(!open)continue;const px=9+look*2*s;for(let i=4;i<16;i++){const m=Math.round(12.4-(i-4)*.4),e=i<5||i>14;for(let d=-1;d<2;d++){if(e&&d)continue;p(s,i,m+d,S.E[d<0?1:d?(i<8?0:1):2]);}}
  for(const[a,c]of[[-1,S.E[3]],[0,S.v],[1,S.E[3]]]){const i=px+a,m=Math.round(12.4-(i-4)*.4);p(s,i,m,c);p(s,i,m-1,c);}}
 return{...h,cv};}
const head=(sw,fl,m,nf,open,look,up,dy)=>NBM.mem('oqh'+[sw,fl,m,nf,open,look,up],()=>{const O={mane:{sw,fl},horns:{},face:{m,nf},eyes:{open,look},brows:{up},crown:{}};return hand(NBM.shrink(NBM.comp(ORD.map(k=>[lay(k,O[k]),0,0])),HR,{dw:1.2}),open,look);});
function queenHead(t){const u=((t%8)+8)%8,f=RMO?0:Math.floor(u*6),q=f/6,sw=RMO?0:[0,1,2,1][Math.floor(u*2)%4],sn=q>=5&&q<6.2,open=q>=2.5&&q<2.67?0:1,look=q<1.5?0:q<2.6?-1:q<3.8?0:q<4.8?1:0;
 const c=head(sw,sn&&q<5.8?1:0,sn&&q>=5.15?1:0,sn?1:0,open,RMO?0:look,sn?-1:0);return MK.enc({k:'drop',dur:1.4},{k:'queen',x:HX-c.ox,y:HY-c.oy+(RMO?0:Math.floor(u)%2),w:c.w,h:c.h,cv:c.cv,bk:1,z:HY-c.oy+c.h-1},t);}
/* every pose of the loop, painted a slice at a time while the shop is open (mpWarm asks for ms at a time; true once done) */
let wq=0;MK.ST.L.push(ms=>{const a=performance.now();do{queenHead(wq++/6+.01);}while(wq<48&&performance.now()-a<ms);return wq>=48;});
const ROB=[['.bb.','brrb','.rr.','..k.'],['.bb.','brr.','.rrb','..k.']];
MAPS.queen={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.9,0],[1,12,.7,45],[2,20,1.1,20]],C.cloud,sp,'qnc');
  /* the strung lanterns glow, each on its own flicker */
  LANT.forEach(([x,y],i)=>{const f=(Math.floor(t*5)+i*3)%9?0:1;b.push({k:'lg'+f,x:x-5,y:y-4,w:11,h:11,bk:1,cv:sp('lg'+f,11,11,G=>{for(let j=0;j<11;j++)for(let a=0;a<11;a++){const d=Math.hypot(a-5,j-5);if(d<5.5&&by(a,j)<(5.5-d)/5.5*(f?.35:.55))px(G,a,j,C.glow[0]);}})});b.push({k:'ln',x:x-1,y:y,w:3,h:4,cv:sp('ln',3,4,G=>{px(G,1,0,C.bark[3]);rect(G,0,1,3,2,(a,j)=>a===1&&j===0?C.lant[0]:C.lant[1]);px(G,1,3,C.lant[2]);})});});
  /* leaves fall and drift, each on its own whole cycle, wrapping */
  for(let i=0;i<14;i++){const span=H+10,u=(t*(6+hs(i,7)*5)+hs(i,8)*span)%span,y=Math.round(u-5),x=Math.round(((hs(i,9)*W+Math.sin(u/9+i)*6+u*.15)%W+W)%W),f=Math.floor(t*4+i)%2,c=i%4,k='lf'+c+f;b.push({k,x,y,w:2,h:2,cv:sp(k,2,2,G=>{if(f){px(G,0,0,C.leaf[c]);px(G,1,1,C.leaf[c]);}else{px(G,0,1,C.leaf[c]);px(G,1,1,C.leaf[(c+2)%4]);}})});}
  /* fireflies over the fairy ring on closed loops */
  for(let i=0;i<6;i++){const a=t*(.7+i*.1)+i,x=Math.round(63+Math.cos(a)*(6+i%3)),y=Math.round(88+Math.sin(a*1.3)*4),lit=Math.sin(t*2+i*2)>0;if(lit)b.push({k:'ff'+(i%2),x,y,w:1,h:1,cv:sp('ff'+(i%2),1,1,G=>px(G,0,0,C.fly[i%2]))});}
  /* a robin hops between the top terrace trees on a closed loop */
  {const a=t*.6,x=Math.round(48+Math.cos(a)*20),y=Math.round(46+Math.abs(Math.sin(t*4))*-2),fr=Math.sin(a)>0?0:1;b.push({k:'rb'+fr,x,y,w:4,h:4,cv:sp('rb'+fr,4,4,G=>grid(ROB[fr],{b:C.robin[0],r:C.robin[1],k:C.robin[2]},G,0,0))});}
  b.push(queenHead(t));}};
};

/* ---------- The Reaper's map (25 Dec 2026, the user: his map has to match his new look; takes the place of the wheat field): the Keeper's graveyard at night, in his jar's colours.
 A pale moon, a ruined chapel, the vault he keeps shut with chains and a great gold lock, leaning headstones, a dead tree hung with padlocks, teal grave lights and low mist.
 On the walk he is small, standing on the wall over the last stop, his eyes on the player. At the boss stop the moon goes black and he grows in his three surges into the giant behind the wall, his hand coming down over the steps:
 the wall is the jar's rim, so this is his own jar scene (FXS.B_reaper, boss-reaper.js) at its true size, drawn cell for cell. When Start jar is pressed he swings: the blade comes down, the player's soul goes up into his lock and the dark closes (go:{dur}).
 Needs boss-reaper.js before the map runs. Without it the map still draws, with no Reaper. ---------- */
MPF.reaper=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,rock,drift,zz}=MK;
const C={sky:['#040a12','#06101a','#081722','#0a1e2a','#0d2632','#102e3a','#133642','#173f4a','#1c4852'],
 cloud:['#1f4a54','#183c47','#122f3a','#0d242e'],moon:['#4d9e8f','#e2fff2','#b9ead6','#7dbfae'],far:['#0c2029','#091820','#061118'],
 g1:['#2f5a52','#294f49','#23453f','#1d3a36','#172f2c'],g2:['#2a5049','#244640','#1f3c38','#19322f','#142826'],g3:['#254641','#203d39','#1a3431','#152a29','#102120'],
 stone:['#8ea6a4','#6f8988','#546c6e','#3c5054','#28383e'],moss:['#4f9a78','#357058'],path:['#7a8f88','#657a74','#51645f','#3f504d','#2e3c3b'],
 gr:['#b4c8c2','#8aa3a0','#647c7e','#465a60','#2c3a42'],iron:['#4a5f6a','#2c3c46','#1a262e'],gold:['#ecc86e','#c48e30','#8e5814','#4e2a0e'],steel:['#c4d0e4','#8494b4','#4c5a7a'],
 bark:['#4c4a56','#383642','#282632','#1a1924'],lit:['#e8fff6','#a8ffe0','#38c9a0','#1c6a5c'],void:'#070410',vio:['#6d41b4','#43246e'],wood:['#7a5c46','#5e4434','#463226','#30221b','#1e1512'],
 cloth:['#5a3390','#452570','#301852','#1e0d38'],crow:'#101820',eye:'#ff5a4a'};
const sp=sprs();
/* ---- the still world ---- */
/* a headstone, foot at y: k 0 round, 1 cross, 2 square, 3 broken; m leans it a cell */
function grave(G,x,y,k,m=0){const S=C.gr;ob(G);
 if(k===1){for(let j=0;j<10;j++)for(let i=0;i<3;i++)px(G,x-1+i+(j<5?m:0),y-9+j,S[i===0?1:i===1?2:3]);for(let i=-3;i<=3;i++){px(G,x+i+m,y-7,S[i<-1?0:1]);px(G,x+i+m,y-6,S[3]);}}
 else for(let j=0;j<9;j++){const w=k===0&&j===0?2:k===0&&j===1?3:3;for(let i=-w;i<=w;i++){if(k===3&&j<3&&i>j-2+(i&1))continue;px(G,x+i+(j<4?m:0),y-8+j,i===-w?S[0]:i===w?S[3]:j===0?S[0]:hs(x+i,y+j)>.86?S[3]:S[i<0?1:2]);}}
 if(k!==1){const o=m;for(const[a,b]of[[0,-6],[0,-5],[0,-4],[0,-3]])px(G,x+a+o*(b<-4?1:0),y+b,S[4]);if(k!==3){px(G,x-1+o,y-5,S[4]);px(G,x+1+o,y-5,S[4]);}}
 ol(G);px(G,x-3,y,C.moss[1]);px(G,x-2,y,C.moss[0]);px(G,x+2,y,C.moss[1]);}
/* a padlock hanging from (x,y), 5 wide */
function hangLock(G,x,y,l){ob(G);for(let j=0;j<l;j++)px(G,x,y+j,C.steel[j%2?2:1]);for(const[a,b]of[[-1,0],[1,0],[-1,1],[1,1],[0,-1]])px(G,x+a,y+l+1+b,C.steel[a<0?0:1]);for(let j=0;j<4;j++)for(let i=-2;i<=2;i++)px(G,x+i,y+l+3+j,i===-2||j===0?C.gold[0]:i===2||j===3?C.gold[2]:C.gold[1]);px(G,x,y+l+4,C.void);px(G,x,y+l+5,C.void);ol(G);}
/* the dead tree, hung with locks nobody has the key to */
function deadTree(G,x,y){const B=C.bark;ob(G);rope(G,[[x,y,2.6],[x-1,y-8,1.9],[x+1,y-16,1.6],[x-1,y-23,1.1],[x-3,y-29,.6]],B);rope(G,[[x+1,y-15,1.2],[x+7,y-20,.9],[x+12,y-21,.6]],B);rope(G,[[x,y-12,1.1],[x-7,y-16,.9],[x-12,y-15,.6],[x-14,y-17,.4]],B);rope(G,[[x-1,y-22,.8],[x+4,y-27,.5],[x+5,y-30,.4]],B);rope(G,[[x-7,y-16,.6],[x-9,y-20,.4]],B);rope(G,[[x-1,y,1.3],[x-5,y+1,.5]],B);rope(G,[[x+1,y,1.3],[x+5,y+1,.5]],B);ol(G);}
/* the ruined chapel on the skyline: a broken tower, a gable with a round window */
function chapel(G,x){const b=mT(x)+2,F=C.far;ob(G);for(let j=0;j<21;j++)for(let i=0;i<8;i++){if(j<4&&hs(i,3)*5>j+1)continue;px(G,x+i,b-21+j,i===0?C.sky[7]:i===7?F[2]:F[1]);}
 for(let j=0;j<14;j++){const w=Math.min(9,j+1);for(let i=-w;i<=w;i++)if(!(i>4&&j<7&&hs(i,j>>1)>.55))px(G,x+17+i,b-14+j,i===-w?C.sky[7]:F[1]);}ol(G);
 for(const[a,c]of[[0,-1],[-1,0],[1,0],[0,1]])px(G,x+17+a,b-7+c,C.lit[3]);px(G,x+17,b-7,C.lit[2]);for(let j=0;j<3;j++)px(G,x+4,b-13+j,C.lit[3]);}
/* the iron gate the path comes in by, its key on the arch */
function gate(G){const I=C.iron;ob(G);for(const X of[46,61]){for(let y=22;y<36;y++){px(G,X,y,C.stone[1]);px(G,X+1,y,C.stone[2]);px(G,X+2,y,C.stone[3]);}for(let i=-1;i<4;i++)px(G,X+i,21,C.stone[i<1?0:2]);}ol(G);
 ob(G);for(let i=0;i<=16;i++){const y=Math.round(20-Math.sin(i/16*Math.PI)*5);px(G,47+i,y,I[0]);px(G,47+i,y+1,I[1]);}ol(G);ob(G);for(const[a,b,c]of[[0,-2,0],[1,-2,0],[-1,-1,0],[2,-1,1],[-1,0,0],[2,0,1],[0,1,1],[1,1,1],[0,2,1],[0,3,1],[0,4,2],[0,5,1],[0,6,2],[1,4,1],[1,6,1]])px(G,55+a,13+b,C.gold[c]);ol(G);}
/* railings, spear-topped */
function rails(G,x0,x1,y){ob(G);const I=C.iron;for(let x=x0;x<=x1;x++){px(G,x,y-5,I[1]);px(G,x,y-1,I[1]);if((x-x0)%3===0)for(let j=0;j<8;j++)px(G,x,y-7+j,j===0?C.steel[1]:I[0]);}ol(G);}
/* the vault: pillars, a pediment with a skull, iron doors, chains across and the great lock (its keyhole glows in fx) */
const VX=80,VY=59;
function vault(G){const S=C.gr,x=VX,y=VY;ob(G);for(let j=0;j<6;j++)for(let i=-3-j*2;i<=3+j*2;i++)px(G,x+i,y-29+j,j===0||i===-3-j*2?S[0]:i>j*1.4?S[3]:S[2]);for(let i=-15;i<=15;i++){px(G,x+i,y-23,S[0]);px(G,x+i,y-22,S[3]);}
 for(let j=0;j<20;j++)for(let i=-13;i<=13;i++){const a=Math.abs(i);let c=a>=9?(i===-13||i===9?S[0]:i===13||i===-9?S[3]:S[(j%6===5)?3:i<0?1:2]):a===8?C.void:C.iron[(i===0||j<1)?2:(a%3===0?0:1)];if(j<2&&a<9&&a>5-j)c=C.void;px(G,x+i,y-21+j,c);}
 for(let i=-15;i<=15;i++){px(G,x+i,y-1,S[1]);px(G,x+i,y,S[3]);}ol(G);
 grid(['.xxx.','xxxxx','x.x.x','.xxx.'],{x:S[0]},G,x-2,y-28);px(G,x-1,y-26,C.void);px(G,x+1,y-26,C.void);
 for(let i=-8;i<=8;i++)for(const d of[-1,1]){const Y=Math.round(y-11+d*i*.8);if(Y>y-21&&Y<y-1)px(G,x+i,Y,C.steel[(i+20)%2?2:0]);}
 ob(G);for(const[a,b]of[[-2,-4],[-2,-5],[2,-4],[2,-5],[-1,-6],[0,-6],[1,-6]])px(G,x+a,y-9+b,C.steel[a<0?0:1]);for(let j=0;j<7;j++)for(let i=-4;i<=4;i++)px(G,x+i,y-12+j,i===-4||j===0?C.gold[0]:i===4||j===6?C.gold[2]:C.gold[1]);ol(G);for(const[a,b]of[[0,0],[-1,0],[1,0],[0,1],[0,2],[0,3]])px(G,x+a,y-11+b,C.void);}
/* a grave light: an iron stand and a glass, the flame is in fx */
const LAMPS=[[41,56],[6,121],[66,131]];
function lamp(G,x,y){ob(G);for(let j=0;j<7;j++)px(G,x,y-j,C.iron[j%3?1:0]);px(G,x-1,y,C.iron[1]);px(G,x+1,y,C.iron[1]);for(let i=-2;i<=2;i++){px(G,x+i,y-7,C.iron[0]);px(G,x+i,y-12,C.iron[0]);}for(let j=8;j<12;j++){px(G,x-2,y-j,C.iron[1]);px(G,x+2,y-j,C.iron[1]);for(let i=-1;i<2;i++)px(G,x+i,y-j,C.lit[3]);}px(G,x,y-13,C.iron[0]);ol(G);}
/* an open grave, flat in the ground, its earth beside it */
function pit(G,x,y){for(let j=0;j<7;j++)for(let i=0;i<15;i++){const X=x+i-Math.round(j*.5);px(G,X,y+j,j===6||i===0?C.stone[2]:i===14||j===0?C.g2[4]:j<3?C.wood[4]:C.void);}for(let i=0;i<11;i++){const h=Math.round(Math.sin((i+.5)/11*Math.PI)*2.4);for(let j=0;j<=h;j++)px(G,x+1+i,y-2-j,j===h?C.wood[1]:hs(i,j)>.6?C.wood[2]:C.wood[3]);}}
/* a stone chest tomb, chained shut */
function tomb(G,x,y){const S=C.gr;ob(G);for(let i=-12;i<=12;i++){px(G,x+i,y-11,S[0]);px(G,x+i,y-10,S[1]);px(G,x+i,y-9,S[3]);}for(let j=0;j<9;j++)for(let i=-10;i<=10;i++)px(G,x+i,y-8+j,i===-10?S[0]:i===10||j===8?S[4]:(i+10)%7===0?S[3]:j===0?S[4]:S[2]);ol(G);
 for(const c of[-5,5])for(let j=0;j<11;j++)px(G,x+c,y-11+j,C.steel[j%2?2:0]);ob(G);for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)px(G,x+i,y-6+j,i===-2||j===0?C.gold[0]:i===2||j===4?C.gold[2]:C.gold[1]);px(G,x-1,y-7,C.steel[0]);px(G,x+1,y-7,C.steel[1]);px(G,x,y-8,C.steel[0]);ol(G);px(G,x,y-5,C.void);px(G,x,y-4,C.void);}
const MX=25,MY=14;
function world(){const G=cg();sky(G,C.sky,{pw:1.15,lx:MX,ly:MY,lr:30,la:2.2});stars(G,16,['#3a6a72','#bfe8dc'],16,[MX,MY,13]);
 ridge(G,x=>4+vn(x/7,4)*3+(Math.floor(x)%9===4?2:0),C.far,{lit:1});for(const[x,h]of[[6,9],[14,6],[36,7],[92,10]]){const b=mT(x)-3;for(let j=0;j<h;j++)px(G,x+(j>h*.6?1:0),b-j,C.far[1]);for(const[a,j]of[[-1,.4],[-2,.6],[2,.5],[3,.75]])px(G,x+a,b-Math.round(h*j)-1,C.far[1]);}chapel(G,66);gate(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:3,tint:(x,y,z,col)=>hs(x,y)>.988?C.moss[1]:null});
 wall(G,2,C.stone,{st:'stone',moss:C.moss});wall(G,4,C.stone,{st:'block',moss:C.moss});lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace */
 vault(G);grave(G,62,46,2);grave(G,46,54,0,-1);for(const[x,y]of[[34,58],[70,63],[4,56]])tufts(G,x,y,C.moss.concat(C.g1[3]),2);
 /* the middle terrace */
 rails(G,68,95,76);pit(G,50,88);grave(G,66,86,1,1);grave(G,9,72,0,1);grave(G,46,76,2,-1);grave(G,6,100,1);
 /* the floor */
 for(const[x,y,k,m]of[[13,136,0,-1],[8,150,2,0],[74,121,3,0],[44,125,2,1]])grave(G,x,y,k,m);deadTree(G,87,133);tomb(G,78,150);
 for(const[x,y]of[[18,128],[38,134],[64,150],[60,122],[22,154]])tufts(G,x,y,C.moss.concat(C.g3[3]),3);
 LAMPS.forEach(l=>lamp(G,...l));
 /* keys dropped in the grass */
 for(const[x,y]of[[20,146],[52,131],[73,134]])if(mpd(x,y)>3){for(const[a,b,c]of[[0,0,0],[1,-1,0],[1,1,1],[2,0,1],[3,0,1],[4,0,2],[5,0,1],[5,1,1]])px(G,x+a,y+b,C.gold[c]);}
 return MK.cv(G);}
function fore(){const G=cg();for(const[x,k]of[[3,0],[92,2]]){grave(G,x,166,k);}return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(const[a,b,c]of[[13,0,0],[14,0,0],[12,1,0],[15,1,1],[13,2,1],[14,2,1],[13,3,1],[13,4,2],[14,4,1]])px(G,a,b,C.gold[c]);},
 born:G=>{px(G,16,3,C.gold[0]);px(G,17,4,C.gold[1]);px(G,16,5,C.gold[2]);}});
/* ---- him: his jar scene drawn on the map, one jar cell to one map cell, the wall for the rim ---- */
const RX=54,RW=105,SX=27,HAS=()=>typeof RPR!=='undefined'&&FXS.B_reaper&&FXS.B_reaper.grow;
const YR={Q:1,x0:RX,rim:RW,k:'map'},GP={W,H,P:1,K:1,L:0,R:W,top:RW};
const IDLE=[36,-30,.02],BACK=[43,-37,-.34],CUT=[5,-29,1.12];
const cvs=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c;};let BK0=null,FR0=null;
/* runs f with his scene set up for the map: the wall for the rim, his scythe held in closer so his fist stays on the map */
function as(f){const F=FXS.B_reaper,o={lay2:F.lay2,X1:F.X1,IDLE:F.IDLE,BACK:F.BACK,CUT:F.CUT,MID:F.MID},L=F.L;F.lay2=()=>YR;F.X1=SX;F.IDLE=IDLE;F.BACK=BACK;F.CUT=CUT;if(!F.L)F.L={k:'map',m:new Map()};try{f(F);}finally{Object.assign(F,o);}}
/* the steps of standing behind the wall: what he draws below its top is cut away along the wall's own edge */
const below=c=>{for(let x=0;x<W;x++){const y=mEB(x);c.clearRect(x,y,1,H-y);}};
const GO=1.7,WT=.55; /* the gag's length; how long the player stands there before he moves */
function him(b,t,st){const F0=FXS.B_reaper,ea=MK.ST.ea,go=MK.ST.go,probe=!st||st.cur==null,q=Math.floor(t*12)/12;if(!BK0){BK0=cvs();FR0=cvs();}
 const k=ea>=0?ea-WT:-1,big=k>=0,ct=big&&k<F0.GT?k:null,pp=typeof MPP!=='undefined'&&st&&MPP[st.idx]?MPP[st.idx]:[48,147],gq=Math.floor(go*12+.001)/12,rp=go>=0&&gq<F0.RT?F0.RT-gq:0;
 const s={fm:big?2:1,ct,age:9,p:1,rp,ag:0,fl:go>=0||ea>=0&&k<0?1:0,bk:((q%4.7)+4.7)%4.7<.12?1:-1,di:big&&ct==null&&!rp&&(q%6)<.9?Math.floor((q%6)/.11):-1,dnt:null,p2t:big?9:null,l:{p:1,ph:big?2:1,hx:pp[0],hy:pp[1]}};
 const c=BK0.getContext('2d'),f=FR0.getContext('2d');c.clearRect(0,0,W,H);f.clearRect(0,0,W,H);c.imageSmoothingEnabled=f.imageSmoothingEnabled=false;
 as(F=>{const whole=big&&!(ct!=null&&ct<2.05);if(whole){F.blit(c,F.robe(Math.floor(q*3)%8),YR);if(!F.now(s,q).front)F.blit(c,F.scy(F.now(s,q).q,0),YR);}
  F.body(c,GP,s,q,YR);if(big)below(c);
  if(whole&&!(ct!=null&&ct<2.08)){const up=s.di>=0&&s.di%2===0?s.di>>1:-1,dy=ct!=null?[-16,-9,-3,1][Math.min(4,Math.max(0,Math.floor((ct-2.08)*24)))]||0:0;F.blit(f,F.rh(up,0),YR,0,dy);if(ct==null)F.fr0(f,GP,s,q);}});
 /* the small one stands on the wall; the giant stands behind it, over the terrace and what is on it, his hand and his swing in front */
 b.push({k:'rpb',x:0,y:0,w:W,h:H,cv:BK0,z:big?102:104});if(big)b.push({k:'rpf',x:0,y:0,w:W,h:H,cv:FR0,z:rp?146:113});
 return{k,big,ct,go,probe};}
/* the moon: 0 pale .. 8 black in a ring of light */
const moonF=u=>sp('mn'+u,41,41,G=>{const R=9.5,bx=20.5-(1-Math.min(1,u/6))*20;for(let j=0;j<41;j++)for(let i=0;i<41;i++){const x=i+.5-20.5,y=j+.5-20.5,r=Math.hypot(x,y);if(r<R){if(u>0&&Math.hypot(i+.5-bx,y)<R+.2){px(G,i,j,C.void);continue;}px(G,i,j,r>R-1.2?C.moon[0]:[[-3,-2,2],[3,2,2.4],[-1,5,1.6],[5,-4,1.4]].some(q=>Math.hypot(x-q[0],y-q[1])<q[2])?C.moon[3]:x+y<-3?C.moon[1]:C.moon[2]);}
  else if(u>=6){const o=r-R,g=(u-5)/3,c=o<1.2?'#d2fae6':o<1.2+2.4*g?'#4d9e8f':o<1.2+5*g?'#1f5557':o<1.2+7.5*g&&(i+j)%2?'#123a40':null;if(c)px(G,i,j,c);}else if(r<R+1.6&&(i+j)%2)px(G,i,j,'#1f5557');}});
const FLM=[['.x.','xyx','xyx'],['..x','xyx','xyx'],['x..','xyx','xyx']],CR=[['c...c','.ccc.','..c..'],['.....','ccccc','.c.c.']],CS=['.cc.','ecc.','.ccc','.c..'];
/* ready ahead: his growth and the swing, drawn on nothing a few poses at a time while the shop is open (mpWarm) */
{const J=[];for(let k=0;k<3.4;k+=1/24)J.push([k,-1]);for(let g=0;g<1.25;g+=1/12)J.push([9,g]);MK.ST.L.push(ms=>{if(!HAS())return true;const a=performance.now(),e0=MK.ST.ea,g0=MK.ST.go;while(J.length&&performance.now()-a<ms){const[k,g]=J.shift();MK.ST.ea=WT+k;MK.ST.go=g;him([],k+Math.max(0,g),null);}MK.ST.ea=e0;MK.ST.go=g0;return!J.length;});}
MAPS.reaper={world,fore,sign,go:{dur:GO},
 /* the blade reaps the player: it is gone as the blade passes, its soul goes up */
 pl:()=>MK.ST.go>=.5?{hide:1}:null,
 fx(b,t,P,st){const ea=MK.ST.ea,go=MK.ST.go,k0=ea>=0?ea-WT:-1;
  {const u=k0<0?0:Math.min(8,Math.floor(k0/1.75*8));b.push({k:'mn'+u,x:MX-20,y:MY-20,w:41,h:41,bk:1,cv:moonF(u)});}
  if(!(go>1.05))clouds(b,t,[[0,0,.6,20],[2,3,.8,75]],C.cloud,sp,'rgc');
  /* the vault's keyhole and the lamps breathe on whole cycles */
  {const f=[0,1,2,1][Math.floor(t*2)%4];b.push({k:'kh'+f,x:VX-2,y:VY-12,w:5,h:6,bk:1,cv:sp('kh'+f,5,6,G=>{for(const[a,c]of[[2,1],[2,2],[2,3],[2,4]])px(G,a,c,C.lit[c<3?f?1:2:2+(f?0:1)]);if(f){px(G,1,1,C.lit[2]);px(G,3,1,C.lit[2]);}})});}
  LAMPS.forEach(([x,y],i)=>{const f=(Math.floor(t*7)+i*2)%3,w=(Math.floor(t*3)+i)%3;b.push({k:'gw'+w,x:x-8,y:y-18,w:17,h:17,bk:1,cv:sp('gw'+w,17,17,G=>{for(let j=0;j<17;j++)for(let a=0;a<17;a++){const d=Math.hypot(a-8,j-8);if(d<8.4&&by(a,j)<(8.4-d)/8.4*(.42+w*.06))px(G,a,j,C.lit[3]);}})});b.push({k:'lf'+f,x:x-1,y:y-11,w:3,h:3,z:y+.4,cv:sp('lf'+f,3,3,G=>grid(FLM[f],{x:C.lit[2],y:C.lit[0]},G,0,0))});});
  /* the locks in the dead tree swing, each on its own whole cycle */
  [[74,119,3],[80,117,4],[93,114,5]].forEach(([x,y,l],i)=>{const w=Math.round(Math.sin(t*1.2+i*2)*1);b.push({k:'hl'+l+w,x:x-4,y:y-1,w:9,h:l+9,z:133.2,cv:sp('hl'+l+w,9,l+9,G=>hangLock(G,4+(w||0),1,l))});});
  /* mist along the ground, a cell at a time, wrapping */
  [[60,97,7,.5,0],[70,134,8,.35,40],[50,52,6,.6,70],[56,150,7,.45,15]].forEach(([w,y,h,v,ph],i)=>{const x=drift(t,v,w,ph);b.push({k:'ms'+i,x,y,w,h,bk:1,cv:sp('ms'+i,w,h,G=>{for(let j=0;j<h;j++)for(let a=0;a<w;a++){const e=Math.min(1,Math.min(a,w-1-a)/9),q=e*(1-Math.abs(j-h/2)/(h/2))*(.55+.45*Math.sin(a/w*12+i));if(by(a,j)<q*.3)px(G,a,j,j<h/2?'#6fa8a0':'#4a7f7c');}})});});
  /* grave lights rise from the ground, waver and go out, each on its own cycle, and all go to him as he grows */
  for(let i=0;i<9;i++){const per=4+i%4,u=((t+hs(i,3)*per)%per)/per,x0=[12,46,70,90,30,62,84,20,54][i],y0=[132,120,118,140,64,98,120,100,152][i],x=Math.round(x0+Math.sin(u*9+i)*2.4),y=Math.round(y0-u*17);if(u>.92||mpd(x,y0)<2.4||k0>.6&&y0<106||go>1)continue;const f=u<.12||u>.75?1:0;b.push({k:'wl'+f,x:x-1,y:y-1,w:3,h:4,z:y0,cv:sp('wl'+f,3,4,G=>{if(f){px(G,1,1,C.lit[2]);px(G,1,2,C.lit[3]);}else{px(G,1,0,C.lit[2]);px(G,0,1,C.lit[2]);px(G,2,1,C.lit[2]);px(G,1,1,C.lit[0]);px(G,1,2,C.lit[1]);px(G,1,3,C.lit[3]);}})});}
  /* crows cross the sky and wrap; one sits on a stone until he grows, then goes */
  [[7,20,0],[9,34,60]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),f=Math.floor(t*5+i)%2;b.push({k:'cr'+f,x,y:Math.round(y+Math.sin(t*1.2+i*2)*3),w:5,h:3,bk:1,cv:sp('cr'+f,5,3,G=>grid(CR[f],{c:C.crow},G,0,0))});});
  if(k0<.45)b.push({k:'cs',x:70,y:109,w:4,h:4,z:121.5,cv:sp('cs',4,4,G=>grid(CS,{c:C.crow,e:Math.floor(t)%5?C.eye:C.crow},G,0,0))});else if(k0<2.2){const u=k0-.45,f=Math.floor(t*10)%2;b.push({k:'cr'+f,x:Math.round(70-u*52),y:Math.round(109-u*48),w:5,h:3,cv:sp('cr'+f,5,3,G=>grid(CR[f],{c:C.crow},G,0,0)),z:150});}
  if(!HAS())return;const o=him(b,t,st);
  /* the ground jumps where his staff and his hand land: dust along the wall */
  if(o.ct!=null)for(const[T0,x,n]of[[.44,95,5],[2.2,23,9]]){const u=(o.ct-T0)/.5;if(u>0&&u<1)for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2;b.push({k:'du',x:Math.round(x+a*(4+u*12)),y:Math.round(RW-1-Math.sin(u*Math.PI)*(3+3*hs(i,1))),w:2,h:1,z:200,cv:sp('du',2,1,G=>{px(G,0,0,C.path[0]);px(G,1,0,C.path[2]);})});}}
  if(!(go>=0))return;
  /* Start jar: the pale cut where the player stood, its soul up into his lock, then the dark closes in from the edges */
  if(go>=.48&&go<.78){const u=(go-.48)/.3;b.push({k:'ct'+Math.floor(u*6),x:22,y:116,w:52,h:44,z:300,cv:sp('ct'+Math.floor(u*6),52,44,G=>{for(let i=0;i<52;i++){const v=i/51,th=Math.round((3.6-Math.floor(u*6)*.6)*(1-Math.pow(v*2-1,2))),y=8+v*30-Math.sin(v*Math.PI)*5;for(let d=0;d<th;d++)px(G,i,y+d-th/2,d===Math.floor(th/2)?'#ffffff':C.lit[1]);}})});}
  if(go>=.55&&go<1.4){const u=(go-.55)/.8,e=u*u*(3-2*u),x=Math.round(48+(RX-48)*e+Math.sin(u*9)*3*(1-u)),y=Math.round(140+(RW-9-140)*e);as(F=>{const q=F.soul(0,Math.floor(go*10)%4,0);if(q)b.push({k:'so',x:x+q.ax,y:y+q.ay,w:q.w,h:q.h,z:301,cv:q.cv});});}
  if(go>=1.1){const n=Math.min(8,Math.floor((go-1.1)/.48*9));b.push({k:'dk'+n,x:0,y:0,w:W,h:H,z:400,cv:sp('dk'+n,W,H,G=>{const R=115-n*14.5;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x-RX,(y-RW+48)*.92)-R;if(d>10||d>-6&&by(x,y)<(d+6)/16)px(G,x,y,C.void);}})});}}};
};
