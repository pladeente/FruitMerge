/* ---------- The Twins' depth map (art/maps/twins-map.js, 18 Dec 2026, the user: the map looked cheap next to the jar). Load after maps.js and map-hooks.js.
 The Blood Orchard: a terraced cherry orchard at night under the Twins' crescent moon. Dry-stone terrace walls with brambles draped over them, a cobbled lane with stone steps,
 orchard trees in rows, the old mother tree on the middle terrace with Evil Cherries hanging from it, and at the bottom the Twins themselves, drawn by their own jar scene (FXS.B_twins.front)
 at the map's cell scale, rising out of a root pit and gripping its lip, eyes on the player.
 Everything is drawn cell by cell on the map's 96x160 grid (one cell = one map pixel), four shades a material lit from the upper left, dark outlines, ordered dither only for gradients.
 Still art is built once (world, fore); moving sprites are cached per pose at 6 to 12 fps. ---------- */
(function(){
const W=MW,H=MH,K='#2a1a3a',hs=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);},by=(x,y)=>(FBY[((x+64)&3)*4+((y+64)&3)]+.5)/16;
/* a cell grid: colours, and which object owns each cell (for outlines) */
const cg=(w=W,h=H)=>({w,h,c:new Array(w*h).fill(null),o:new Int32Array(w*h).fill(-1),n:0});
const px=(G,x,y,col)=>{x=Math.round(x);y=Math.round(y);if(!col||x<0||y<0||x>=G.w||y>=G.h)return;const k=y*G.w+x;G.c[k]=col;G.o[k]=G.n;};
const gt=(G,x,y)=>x<0||y<0||x>=G.w||y>=G.h?null:G.c[y*G.w+x];
const ob=G=>++G.n; /* start a new object */
/* outline the object just drawn: every empty cell, or cell of an earlier object, next to it turns dark */
function ol(G,id=G.n,col=K,diag=0){const A=[];for(let k=0;k<G.c.length;k++)if(G.o[k]===id)A.push(k);const N=diag?[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1]];
 for(const k of A){const x=k%G.w,y=(k-x)/G.w;for(const[a,b]of N){const X=x+a,Y=y+b;if(X<0||Y<0||X>=G.w||Y>=G.h)continue;const q=Y*G.w+X;if(G.o[q]!==id&&G.c[q]!==col){G.c[q]=col;G.o[q]=id;}}}}
function cv(G){const c=document.createElement('canvas');c.width=G.w;c.height=G.h;const x=c.getContext('2d');for(let k=0;k<G.c.length;k++){const v=G.c[k];if(!v)continue;x.fillStyle=v[0]==='#'?v:FXP[v]||'#f0f';x.fillRect(k%G.w,(k-k%G.w)/G.w,1,1);}return c;}
/* a shaded ball lit from the upper left: s = [highlight, light, mid, dark, deep]; the shade bands meet in an ordered dither */
function ball(G,cx,cy,rx,ry,s,o={}){const lx=o.lx==null?-.45:o.lx,ly=o.ly==null?-.5:o.ly;for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry,d=u*u+v*v;if(d>1.02)continue;if(o.cut&&o.cut(x,y))continue;
 const l=(u*lx+v*ly)*.8+(1-d)*.35+.12,b=by(x,y)*.22-.11,L=l+b;let col=L>.74&&o.hl!==0?s[0]:L>.42?s[1]:L>.05?s[2]:L>-.35?s[3]:s[4]||s[3];px(G,x,y,col);}}
/* a thick stroke along points [[x,y,r],...] (branches, roots, vines), shaded across its width */
function rope(G,pts,s,o={}){for(let i=0;i<pts.length-1;i++){const[a,b,r0]=pts[i],[c,d,r1]=pts[i+1],n=Math.ceil(Math.hypot(c-a,d-b)*3)+1;for(let k=0;k<=n;k++){const t=k/n,x=a+(c-a)*t,y=b+(d-b)*t,r=r0+(r1-r0)*t,nx=-(d-b),ny=c-a,nl=Math.hypot(nx,ny)||1;
 for(let j=Math.floor(y-r-1);j<=Math.ceil(y+r+1);j++)for(let ii=Math.floor(x-r-1);ii<=Math.ceil(x+r+1);ii++){const dx=ii+.5-x,dy=j+.5-y,dd=Math.hypot(dx,dy);if(dd>r+.05)continue;const side=(dx*nx+dy*ny)/nl/(r||1),lit=(-dx*.6-dy*.8)/(r||1);
  let col=s.length>3?(lit>.35?s[0]:lit>-.25?s[1]:lit>-.7?s[2]:s[3]):(lit>.2?s[0]:lit>-.45?s[1]:s[2]);if(o.f)col=o.f(ii,j,col,side)||col;px(G,ii,j,col);}}}}
const grid=(rows,L,G,x0,y0)=>rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch!=='.'&&L[ch]!=null)px(G,x0+i,y0+j,L[ch]);}});
const fl=rows=>rows.map(r=>[...r].reverse().join(''));

/* ---- the palette: the Twins' arena (ARENA.B_twins), extended by hand ---- */
const C={sky:['#160410','#22081a','#2b0a1e','#3e1129','#5a1d35','#7a2a43','#9a3650','#b8475a'],
 moon:['#ffe6dc','#ffc2b8','#ff8f8f','#d9606e','#a8405a'],
 farT:['#6e2a44','#5a1d35','#4c1830'],nearT:['#4a1a32','#3a1429','#2b0e20','#1e0816'],
 g1:['#8a4a5a','#6e3448','#5a283c','#4a1f33','#3a1729'],g2:['#6e3448','#58283c','#47203a','#391a2e','#2c1322'],g3:['#4e2236','#40192e','#331426','#280f1e','#1c0a16'],
 tuft:['#9a5a66','#7a4250','#5e3040'],moss:['#6a8a4a','#4a6a3a','#33502c'],
 st:['#b49aa2','#94787f','#735b64','#56424c','#3a2a34'],st2:['#9a7e88','#7a6070','#5e4858','#45343f','#2e222c'],
 path:['#c49270','#a87358','#8a5a46','#6c4438','#4e2f28'],flag:['#cdb0a8','#ad8e88','#8c6e6c','#6a5052'],
 bark:['#8a5a46','#6a3e30','#4e2a24','#36191a','#240f12'],wood:['#d8a070','#b07a4e','#8a5a36','#643e24'],
 leaf:['#5a8a4a','#3e6a36','#2c4e2c','#1e3622'],dleaf:['#4a2a3e','#3a1f32','#2b1626','#1e0e1a'],
 blos:['#ffe0ea','#ffb0c8','#ff8fab','#d8607e'],cher:['#ff9a9a','#ff6b6b','#e63946','#a3202c','#6d1424'],
 thorn:['#7bc950','#38862a','#1e4a16','#122e10'],pit:['#3a0e1e','#2a0816','#1c040e','#120208']};

/* ---- the ground: three terraces, each a step lower and darker ---- */
function ground(G){
 /* the sky: a dithered fall from near black to the arena's rose at the horizon, a halo round the moon */
 const MX=79,MY=11;
 for(let y=0;y<36;y++)for(let x=0;x<W;x++){const v=Math.pow(y/34,1.25)*(C.sky.length-1),hd=Math.hypot(x+.5-MX,(y+.5-MY)*1.15),hal=hd<16?(16-hd)/16*1.7:0,q=Math.min(C.sky.length-1,v+hal),i=Math.floor(q),f=q-i;px(G,x,y,C.sky[Math.min(C.sky.length-1,i+(f>by(x,y)?1:0))]);}
 /* a few stars in the dark band */
 for(let i=0;i<14;i++){const x=Math.floor(hs(i,3)*94)+1,y=Math.floor(hs(i,4)*12)+1;if(Math.hypot(x-MX,y-MY)<14)continue;px(G,x,y,i%3?'#7a4a62':'#e8c0c8');}
 /* the crescent moon, lit on its left, three craters */
 ob(G);ball(G,MX,MY,7.5,7.5,C.moon,{lx:-.7,ly:-.25,cut:(x,y)=>Math.hypot(x+.5-(MX+3.6),y+.5-(MY-2.2))<6.4});
 for(const[cx,cy,r]of[[MX-4,MY-1,1.3],[MX-3,MY+3,1],[MX-6,MY+2,.8]])for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++)if(Math.hypot(x+.5-cx,y+.5-cy)<=r&&gt(G,x,y)&&G.o[y*W+x]===G.n)px(G,x,y,(x<cx?C.moon[3]:C.moon[2]));
 /* far orchard: round crowns on the horizon, hazed into the sky */
 for(let i=-1;i<13;i++){const cx=i*8+3+hs(i,1)*3,r=4+hs(i,2)*2,top=mT(Math.max(0,Math.min(95,Math.round(cx))))-6-hs(i,3)*3;ob(G);ball(G,cx,top+r,r+1,r,[C.farT[0],C.farT[0],C.farT[1],C.farT[2],C.farT[2]],{lx:.5,ly:-.6});
  for(let y=Math.round(top+r);y<mT(Math.max(0,Math.min(95,Math.round(cx))))+2;y++)px(G,Math.round(cx),y,C.farT[2]);}
 /* near orchard: darker crowns with leaf clumps lit by the moon (upper right) and cherries */
 for(let i=-1;i<9;i++){const cx=i*12+7+hs(i,5)*4,r=5+hs(i,6)*2.5,bx=Math.max(0,Math.min(95,Math.round(cx))),top=mT(bx)-4-hs(i,7)*3;
  for(let y=Math.round(top+r);y<mT(bx)+2;y++){px(G,bx,y,C.nearT[3]);px(G,bx+1,y,C.nearT[2]);}
  ob(G);const cy=top+r*.8;ball(G,cx,cy,r+1.5,r,[C.nearT[0],C.nearT[0],C.nearT[1],C.nearT[2],C.nearT[3]],{lx:.55,ly:-.7});
  for(let k=0;k<5;k++){const a=hs(i,10+k)*6.28,d=hs(i,20+k)*r*.7,lx=Math.round(cx+Math.cos(a)*d),ly=Math.round(cy+Math.sin(a)*d*.7);if(gt(G,lx,ly)){px(G,lx,ly,C.nearT[0]);px(G,lx+1,ly,C.nearT[1]);px(G,lx,ly+1,C.nearT[2]);}}
  for(let k=0;k<3;k++){const x=Math.round(cx-r*.6+hs(i,30+k)*r*1.2),y=Math.round(cy+hs(i,40+k)*r*.6);if(gt(G,x,y)&&gt(G,x+1,y)){px(G,x,y,C.cher[3]);px(G,x+1,y,C.cher[2]);}}}
 /* the terraces */
 for(let y=20;y<H;y++)for(let x=0;x<W;x++){const z=mZ(x,y);if(!z)continue;let col;
  if(z===1||z===3||z===5){const S=z===1?C.g1:z===3?C.g2:C.g3,top=z===1?mT(x):z===3?mEA(x)+MFH:mEB(x)+MFH,bot=z===1?mEA(x):z===3?mEB(x):H,j=y-top,e=bot-1-y;
   /* shade: dark under the wall above, a lit lip at the front edge */
   let v=1.6;if(j<3)v=3-j*.5+(by(x,y)>.5?.4:0);if(z===1&&j<4)v=2.6-j*.35;if(z!==5&&e<2)v=e===0?0:.9;if(z===5)v=Math.min(4,1.3+Math.max(0,j-26)/14*2+(by(x,y)-.5)*.6);
   col=S[Math.max(0,Math.min(4,Math.round(v)))];}
  else{const e=z===2?mEA(x):mEB(x),j=y-e,S=z===2?C.st:C.st2,o=z===2?0:3;
   /* dry-stone wall: a mossy coping row, two courses of stones, a dark foot */
   if(j===0)col=S[3];else if(j===MFH-1)col=S[4];else{const row=j<4?0:1,yy=row?j-4:j-1,off=row?3:0,w=6,c0=Math.floor((x+off+o*2+Math.floor(hs(Math.floor((x+off+o)/w),row+z)*2))/w),cx0=c0*w-off-o*2,i=x-cx0,ww=w;
    if(i<=0||yy<0||yy>2)col=S[4];else if(yy===0||i===1)col=S[0+(hs(c0,row+z)>.6?1:0)];else if(yy===2||i===ww-1)col=S[3];else col=S[1+(hs(c0*3+i,row)>.85?1:0)];}}
  px(G,x,y,col);}
 /* grass tufts, fallen petals and the odd fallen cherry on the terraces, kept off the lane */
 for(let gy=30;gy<H;gy+=4)for(let gx=0;gx<W;gx+=5){const x=gx+Math.floor(hs(gx,gy)*4),y=gy+Math.floor(hs(gy,gx)*3),z=mZ(x,y);if(z!==1&&z!==3&&z!==5)continue;if(mpd(x,y)<3.5||mZ(x,y+1)!==z||mZ(x,y-2)!==z)continue;const S=z===1?C.g1:z===3?C.g2:C.g3,r=hs(x,y*3);
  if(r<.55){px(G,x,y,S[1]);px(G,x-1,y,S[2]);px(G,x+1,y,S[2]);px(G,x,y-1,S[0]);if(r<.25){px(G,x+2,y,S[2]);px(G,x+2,y-1,S[1]);}}
  else if(r<.75)px(G,x,y,C.blos[z===5?3:2]);else if(r<.82&&z!==1){px(G,x,y,C.cher[3]);px(G,x+1,y,C.cher[2]);px(G,x+1,y-1,'#38862a');}}
 /* moss on the walls */
 for(let x=0;x<W;x++)for(const e of[mEA(x),mEB(x)]){if(hs(x,e)>.62)px(G,x,e,C.moss[1]);if(hs(x,e+1)>.8)px(G,x,e+1,C.moss[2]);}}

/* ---- the lane: packed earth with flagstones, stone steps where it crosses a wall ---- */
function lane(G){for(let y=26;y<H;y++)for(let x=0;x<W;x++){const d=mpd(x,y);if(d>2.4)continue;const z=mZ(x,y);
 if(z===2||z===4){const e=z===2?mEA(x):mEB(x),j=y-e;if(d>2.05)continue;/* steps: lit tread, dark riser, cheek stones at the sides */const tread=(j%2)===0;px(G,x,y,d>1.55?C.st[4]:tread?(d<.9?C.flag[0]:C.flag[1]):C.flag[3]);continue;}
 if(d>2.05){if(hs(x,y)>.55)px(G,x,y,C.path[4]);continue;}
 /* earth, lighter down the middle; flagstones set in it on a loose grid */
 let col=d>1.6?C.path[3]:d>.8?C.path[2]:C.path[1];const fx2=Math.floor((x+Math.floor(y/3)*2)/4),fy=Math.floor(y/3),fi=(x+Math.floor(y/3)*2)%4,fj=y%3;
 if(d<1.7&&hs(fx2,fy)>.45&&fi>0&&fj<2)col=fj===0&&fi===1?C.flag[0]:fj===0?C.flag[1]:fi===3?C.flag[3]:C.flag[2];
 if(d<1.2&&hs(x*7,y)>.93)col=C.blos[3];px(G,x,y,col);}}

/* ---- props ---- */
/* an orchard cherry tree: trunk, crown of leaf clumps lit from the left, blossom and cherries */
function tree(G,cx,by0,r,o={}){const tr=C.bark;ob(G);rope(G,[[cx+.5,by0,1.6],[cx+.3,by0-4,1.3],[cx+.8,by0-r*.9,1.1]],tr);rope(G,[[cx+.5,by0-3,1],[cx-2.5,by0-r*.9,.7]],tr);rope(G,[[cx+.7,by0-4,.9],[cx+3.5,by0-r,.6]],tr);
 px(G,cx-1,by0,tr[2]);px(G,cx+2,by0,tr[3]);ol(G);
 const cy=by0-r-3;ob(G);const L=o.dk?C.dleaf:C.leaf;for(const[dx,dy,s]of[[-r*.55,r*.15,.62],[r*.55,r*.2,.6],[0,-r*.35,.68],[-r*.2,r*.35,.55],[r*.25,-r*.05,.6]])ball(G,cx+dx+.5,cy+dy,r*s+1,r*s,[L[0],L[0],L[1],L[2],L[3]]);
 ol(G);for(let k=0;k<7;k++){const a=hs(cx,k)*6.28,d=hs(k,cx)*r*.75,x=Math.round(cx+Math.cos(a)*d),y=Math.round(cy+Math.sin(a)*d*.8);if(G.o[y*W+x]!==G.n)continue;if(k<4){px(G,x,y,C.blos[1]);px(G,x+1,y,C.blos[2]);px(G,x,y-1,C.blos[0]);}else{px(G,x,y,C.cher[2]);px(G,x+1,y,C.cher[3]);px(G,x,y-1,C.cher[0]);}}}
/* a crate of cherries */
function crate(G,x,y,n=1){ob(G);for(let j=0;j<6;j++)for(let i=0;i<10;i++)px(G,x+i,y+j,j===0||j===3?C.wood[1]:i===0||i===9?C.wood[2]:j%3===2?C.wood[3]:C.wood[2]);px(G,x+1,y+1,C.wood[0]);px(G,x+1,y+4,C.wood[0]);ol(G);
 if(n){ob(G);for(let i=0;i<4;i++){const cx=x+1.5+i*2.3,cy=y-.5-(i%2);ball(G,cx,cy,1.4,1.3,C.cher);}ol(G);px(G,x+3,y-3,'#38862a');px(G,x+6,y-3,'#38862a');px(G,x+4,y-4,'#38862a');}}
/* a ladder leaning on a tree */
function ladder(G,x0,y0,x1,y1){ob(G);for(const o of[0,3])rope(G,[[x0+o,y0,.5],[x1+o,y1,.5]],[C.wood[1],C.wood[2],C.wood[3]]);const n=Math.floor((y0-y1)/2.5);for(let k=1;k<n;k++){const t=k/n,y=Math.round(y0+(y1-y0)*t),x=Math.round(x0+(x1-x0)*t);for(let i=1;i<3;i++)px(G,x+i,y,C.wood[0]);}ol(G);}
/* a bramble: thorny canes with leaves, red berries; w the spread */
function bramble(G,x,y,w,h,sd=1){ob(G);for(let k=0;k<4;k++){const a=x+(k-1.5)*w/4,ph=hs(x,k);const pts=[[a,y,1],[a+sd*w*.18*(ph-.3),y-h*.45,.8],[a+sd*w*.38,y-h*(.75+ph*.25),.6],[a+sd*w*.55,y-h*.55,.5]];rope(G,pts,C.thorn,{f:(i,j,c)=>hs(i,j)>.86?C.thorn[3]:null});}
 ol(G);for(let k=0;k<9;k++){const tx=Math.round(x-w*.4+hs(k,x)*w),ty=Math.round(y-hs(x,k)*h*.9);if(G.o[ty*W+tx]!==G.n)continue;if(k%3===0){px(G,tx,ty,C.cher[3]);px(G,tx+1,ty,C.cher[2]);}else{px(G,tx-1,ty,C.leaf[1]);px(G,tx-1,ty-1,C.leaf[0]);}}}

/* the old mother tree on the middle terrace: a split, knotted trunk, roots that run down the wall into the pit, a wide crown of dark leaves and blossom */
function motherTrunk(G){const B=C.bark;ob(G);
 rope(G,[[84,104,4.2],[83,96,3.6],[81,88,3.2],[79,80,2.8],[78,74,2.4]],B,{f:(i,j,c)=>((i*3+j)%7===0&&c!==B[0])?B[3]:null});
 rope(G,[[80,82,2],[72,74,1.6],[66,70,1.1],[62,68,.7]],B);rope(G,[[79,77,1.8],[86,70,1.3],[92,66,.9]],B);rope(G,[[78,75,1.6],[76,66,1.1],[73,62,.7]],B);
 /* the knot: a hollow eye in the bark */
 for(const[i,j,c]of[[80,90,B[4]],[81,90,B[4]],[80,91,B[4]],[81,91,B[3]],[79,90,B[3]],[82,91,B[2]],[80,89,B[3]]])px(G,i,j,c);
 /* roots over the terrace edge and down the wall */
 rope(G,[[86,102,1.6],[90,105,1.2],[93,110,.9],[94,116,.6]],B);rope(G,[[82,103,1.5],[78,107,1.1],[76,112,.8],[74,118,.6]],B);rope(G,[[87,104,1.2],[88,110,.9],[86,116,.7]],B);ol(G);}
function motherCrown(G){ob(G);const L=C.dleaf;for(const[x,y,r]of[[66,66,4.2],[72,61,5],[80,59,5.5],[88,62,5],[93,68,4],[75,68,4.2],[85,68,4.5],[62,70,2.8]])ball(G,x,y,r+1,r,[L[0],L[0],L[1],L[2],L[3]]);ol(G);
 /* blossom sprays lit by the moon */
 const id=G.n;for(let k=0;k<26;k++){const x=Math.round(60+hs(k,1)*36),y=Math.round(55+hs(k,2)*16);if(G.o[y*W+x]!==id)continue;px(G,x,y,C.blos[2]);px(G,x+1,y,C.blos[1]);if(k%2)px(G,x,y-1,C.blos[0]);}}

/* the pit the Twins rise from: a ragged earth hole ringed with roots, darker and redder deep down; the Twins stand in it, their hands and roots over its front lip */
const PX=63,PY=134,PR=32,PRY=7;
function pitBack(G){ob(G);for(let y=PY-PRY-1;y<=PY+PRY;y++)for(let x=PX-PR-1;x<=PX+PR+1;x++){const u=(x+.5-PX)/PR,v=(y+.5-PY)/PRY,d=u*u+v*v;if(d>1)continue;const q=Math.sqrt(d);px(G,x,y,q>.92?C.bark[3]:q>.8&&v<0?C.bark[2]:C.pit[Math.min(3,Math.floor((1-q)*3.2+(by(x,y)-.5)*.6))]);}ol(G);
 /* roots across the back wall of the hole */
 for(const[a,b,c,d]of[[34,131,44,128],[78,128,88,131],[52,127,57,129]]){rope(G,[[a,b,.8],[(a+c)/2,(b+d)/2-1,.9],[c,d,.6]],C.bark);}}
function pitFront(G){const B=C.bark;ob(G);for(let x=PX-PR-2;x<=PX+PR+2;x++){const u=(x+.5-PX)/(PR+1.5);if(Math.abs(u)>1)continue;const y0=Math.round(PY+PRY*Math.sqrt(1-u*u)),th=2+(hs(x,5)>.7?1:0);for(let j=0;j<th;j++)px(G,x,y0-1+j,j===0?B[1]:j===1?B[2]:B[3]);}
 /* knotted roots looping over the lip */
 for(const[x,s]of[[38,1],[49,-1],[71,1],[83,-1],[60,1]]){const u=(x+.5-PX)/(PR+1.5),y=Math.round(PY+PRY*Math.sqrt(1-u*u));rope(G,[[x,y-2,.9],[x+s*2,y,1],[x+s*3,y+3,.7],[x+s*2,y+5,.5]],B);}ol(G);
 /* juice stains on the lip */
 for(const x of[44,57,66,77]){const u=(x+.5-PX)/(PR+1.5),y=Math.round(PY+PRY*Math.sqrt(1-u*u));px(G,x,y,C.cher[3]);px(G,x,y+1,C.cher[4]);}}

/* ---- the still world (behind every sprite) and the still art that stands over the signs of stops 1 and 2 ---- */
function world(){const G=cg();ground(G);lane(G);
 /* top terrace: an orchard row */
 tree(G,70,49,6);tree(G,86,47,5.5);tree(G,9,52,6);ladder(G,13,52,17,40);crate(G,62,51);crate(G,1,54,1);
 /* middle terrace, left: a bramble thicket by the wall */
 bramble(G,8,100,14,14,1);bramble(G,18,101,8,9,-1);
 /* the mother tree's trunk and roots */
 motherTrunk(G);
 /* the floor: brambles each side of the pit, pale stones */
 bramble(G,6,128,14,16,1);bramble(G,92,130,10,14,-1);
 for(const[x,y]of[[13,140],[86,146],[18,151],[74,150]]){ob(G);ball(G,x,y,2.2,1.5,C.st);ol(G);}
 pitBack(G);pitFront(G);return cv(G);}
function fore(){const G=cg();motherCrown(G);return cv(G);}

/* ---- moving sprites: each pose drawn once into a small canvas and cached ---- */
const SC={};const spr=(k,w,h,fn)=>SC[k]||(SC[k]=(()=>{const G=cg(w,h);fn(G);return cv(G);})());
/* clouds: long low bands drifting left, lit on their top edge by the moon */
const CLD=[[26,5,1],[34,4,0],[20,3,2]];
function cloud(G,w,h,v){const L=['#6e2a44','#4a1a32','#3a1429','#2e0d1f'];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=(x+.5)/w,b=Math.sin(u*Math.PI),top=h-1-Math.floor(b*h*(.7+.3*Math.sin(u*9+v))),bot=h-1;if(y<top||y>bot)continue;px(G,x,y,y===top?L[0]:y===top+1?L[1]:y===bot?L[3]:L[2]);}}
/* an Evil Cherry hanging by its stalk: three of them, each its own pose (a grinner, a sleeper who wakes, one that swings) */
function evil(G,x,y,f,kind){ball(G,x+3,y+3,3.2,3,C.cher.slice(1).concat(C.cher[4]),{lx:-.5,ly:-.6});const id=G.n;
 if(kind===1&&f<6){for(const ex of[x+1,x+4])px(G,ex,y+3,K);}else{const eyc=kind===2?'#ffd43b':'#ff3a4a';px(G,x+1,y+2,eyc);px(G,x+4,y+2,eyc);px(G,x+1,y+1,K);px(G,x+4,y+1,K);if(kind===0)for(let i=1;i<5;i++)px(G,x+i,y+4,i%2?K:'#fff2d8');}}
const pose=(t,f)=>Math.floor(t*f);
/* a crow crossing the sky, two wing frames */
const CROW=[['..k....k..','.kkk..kkk.','kk.kkkk.kk','....kk....'],['..........','....kk....','.kkkkkkkk.','kk..kk..kk']];

/* the Twins: their own jar scene drawn at one cell a pixel. The jar scene finds its centre with FXS.B_twins.x(g), so it is swapped for the map's spot while it draws */
const TWW=72,TWH=46,TX=36,TRIM=36;
let TWK='',TWC=null;
function twins(t,lp,sn,ch){const tq=Math.floor(t*12)/12,k=tq+'|'+lp+'|'+sn+'|'+ch;if(k===TWK)return TWC; /* the jar scene's own timers run off t, so the pose is drawn once a map frame (12 fps) */
 const c=TWC&&TWC.width===TWW?TWC:document.createElement('canvas');c.width=TWW;c.height=TWH;const x=c.getContext('2d'),B=FXS.B_twins,ox=B.x;x.clearRect(0,0,TWW,TWH);
 const s={h:[{st:ch===0?'chew':'idle',tm:0},{st:ch===1?'chew':'idle',tm:0}],l:{p:1,hx:TX+lp*9},p:1,age:9,snt:sn>=0?.4:null},g={_bp:1,P:1,top:TRIM+10,K:.3,W:TWW,bot:TWH};
 B.x=()=>TX;try{B.front(x,g,s,tq);}catch(e){console.error(e);}finally{B.x=ox;}TWK=k;return TWC=c;}

MAPS.twins={
 world,fore,
 /* the moving parts; st is the map's state (the player's spot on the path) */
 fx(b,t,P,st){const f12=pose(t,12),q=Math.floor(t*6)/6;
  CLD.forEach(([w,h,v],i)=>{const sp=1+i*.6,x=Math.round(((q*sp+i*37)%(W+w+10))-w-4),y=4+i*6+(i===2?2:0);b.push({k:'cl'+i,x,y,w,h,cv:spr('cl'+i,w,h,G=>cloud(G,w,h,v))});});
  /* a crow every 9 s */
  {const u=(t%9)/9;if(u<.55){const x=Math.round(100-u/.55*120),y=Math.round(17+Math.sin(u*9)*2),fr=pose(t,6)%2;b.push({k:'crow'+fr,x,y,w:10,h:4,cv:spr('crow'+fr,10,4,G=>grid(CROW[fr],{k:'#1a0612'},G,0,0))});}}
  /* petals: four big ones tumbling down across the terraces */
  for(let i=0;i<4;i++){const T=7+i*1.3,u=((t+i*2.1)%T)/T,x=Math.round((hs(i,9)*80+8+u*14+Math.sin(u*12+i)*3)),y=Math.round(28+u*112),fr=pose(t+i,4)%3;b.push({k:'pt'+fr,x,y,w:3,h:3,cv:spr('pt'+fr,3,3,G=>grid([['.a.','ab.','...'],['aa.','.b.','...'],['a..','ba.','...']][fr],{a:C.blos[1],b:C.blos[3]},G,0,0))});}
  /* the Evil Cherries hanging from the mother tree: each sways on its stalk; the sleeper opens its eyes now and then, the grinner's eyes glow */
  [[66,72,0,0],[73,73,1,1.7],[90,72,2,3.1]].forEach(([x,y,kind,ph],i)=>{const sw=Math.round(Math.sin((t+ph)*1.6)),fb=kind===1?pose(t+ph,4)%24:9,blk=kind!==1&&pose(t+ph,12)%40>37;
   b.push({k:'ec'+kind+sw+(fb<6?0:1)+blk,x:x-4,y:y-6,w:9,h:14,cv:spr('ec'+kind+sw+(fb<6?0:1)+blk,9,14,G=>{ob(G);rope(G,[[4,0,.5],[4+sw*.5,4,.5],[4+sw,6,.5]],['#7bc950','#38862a','#1e4a16']);ol(G);ob(G);evil(G,1+sw,6,blk?0:fb,blk?1:kind);ol(G);})});});
  /* one more peeks from behind the crate on the top terrace and ducks */
  {const u=(t%7)/7,up=u<.1?u/.1:u<.45?1:u<.55?(0.55-u)/.1:0,h=Math.round(up*4);if(h>0){const look=u>.25&&u<.4?1:0;b.push({k:'pk'+h+look,x:60,y:47-h,w:9,h:h+1,cv:spr('pk'+h+look,9,h+1,G=>{ob(G);ball(G,4,3,3.2,3,C.cher.slice(1).concat(C.cher[4]));if(h>=3){px(G,2+look,2,'#ff3a4a');px(G,5+look,2,'#ff3a4a');}ol(G);})});}}
  /* glints of juice down in the pit, and red motes rising out of it */
  for(let i=0;i<5;i++){const T=2.4+i*.4,u=((t+i*.9)%T)/T,x=Math.round(40+hs(i,4)*42),y=Math.round(134-u*22);if(u<.8)b.push({k:'mt'+(u<.5?0:1),x,y,w:1,h:1,cv:spr('mt'+(u<.5?0:1),1,1,G=>px(G,0,0,u<.5?'#ff6b6b':'#a3202c'))});}
  /* the Twins: idle breathing out of step, eyes on the player; every 6 s they snarl together, now and then one chews */
  const pp=st&&MPP?MPP[st.idx]:[56,147],lp=Math.max(-1,Math.min(1,Math.round((pp[0]-PX)/12))),cy=t%6,sn=cy>4.3&&cy<5.25?1:-1,cw=t%11,ch=cw>2&&cw<2.75?0:cw>7.5&&cw<8.25?1:-1;
  b.push({k:'tw',x:PX-TX,y:PY+PRY-TRIM,w:TWW,h:TWH,cv:twins(t,lp,sn,ch)});}};
})();
