/* The Lodestone: sprite builder (art only, nothing here touches the game).
   A cocky little lodestone imp: a chunky grey-black pebble with a rust sheen, a huge toothy grin, iron-filing hair
   standing on end, riding a red-and-silver horseshoe magnet like a hoverboard. Personality: a show-off brat. He
   gloats, blows raspberries, throws tantrums when you beat his pull, and squeals with joy when the pile slides.

   Built the way the Mirror's clown is: discs, limbs and shapes evaluated cell by cell on the boss grid (fxBP),
   every pose drawn from its parameters, never a squashed, split or rotated sprite. A whole-figure turn (the
   tumble when he is beaten) turns the geometry before it is drawn, so every frame is clean pixel art.

   Cells: Map "i,j" (j down) -> '#rrggbb'. Origin: the rim point under him (board hovering 2 cells above it).
   fxBlobI adds the dark outline.

   API: LDS.imp(o) the imp. o (all optional):
     emo   'grin'|'smug'|'excited'|'angry'|'shock'|'raspberry'|'strain'|'dizzy'|'snicker'
     look  [-1..1,-1..1] pupils (towards your held fruit)
     arms  preset name (see ARMS) or [[sx,sy,ex,ey,hx,hy],[...]] in body-centre coords
     legs  'ride'|'crouch'|'stand'|'air'|'stomp'|'tuck'
     board null|'ride'|'hold'|'up'|'flip'   where the magnet is: under his feet, held out at the wall, overhead, flipped
     bang  board tilt in degrees while riding (ollie)
     lean  cells the body leans (+ = forward)
     hair  [x,y] the way the filings point (normalised in here), hl: length scale, flat: 1 = lying flat
     glow  0..1 the magnet charging (cyan sparks at the poles)   hot 0..1 phase 2 heat   p2 1 = glowing cracks
     rot   whole-figure turn in degrees (tumble)   f frame (for the little jitters)
   LDS.FRAMES: every named frame, for the contact sheet. */
(function(){
const C={k:'#1a1420',b0:'#332e3e',b1:'#4c4758',b2:'#6a6478',b3:'#918aa3',b4:'#b6afc6',r1:'#7a3a1e',r2:'#a8532a',r3:'#d27a3a',
 w:'#fffaf0',w2:'#e6dccb',t:'#fff6e0',m:'#2a0e14',gum:'#b02a36',tg:'#ff6b8a',tg2:'#c9405e',bl:'#ff5a5a',
 hr0:'#4a4a58',hr1:'#7d7d8c',hr2:'#c9c9d6',red:'#e63946',red2:'#b02a36',red3:'#ff6b6b',sl:'#dcd6ea',sl2:'#8a8a9a',sl3:'#ffffff',
 cy:'#bff4ff',cy2:'#4cc9f0',ho:'#ff7b2a',ho2:'#ffd43b',ho3:'#fff6d8',cr:'#ff8a2a',bu:'#4c6ef5',bu2:'#2b3fb0',bu3:'#8fa8ff',pk:'#ffc2c2',pb:'#d6e0ff',boot:'#2a2730',boot2:'#4a4656'};
const hs=(a,b)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
const RX=11.4,RY=10.2;
/* arms: [shoulder x,y, elbow x,y, hand x,y] relative to the body centre, left arm first (he faces right) */
const A0={
 hips:[[-8,1,-11.5,4,-9.2,6.8],[8,1,11.5,4,9.2,6.8]],
 tada:[[-8,0,-12.5,-4,-15,-8.5],[8,0,12.5,-4,15,-8.5]],
 point:[[-8,1,-11.5,4,-9.2,6.8],[8,0.5,12.5,-0.5,16.5,-2.5]],
 wind0:[[-8,0,-12,-4.5,-13,-9.5],[8,1.5,12.5,4.5,15.5,8]],
 wind1:[[-8,1.5,-12.5,4.5,-15.5,8],[8,0,12,-4.5,13,-9.5]],
 air:[[-7.5,-1,-10,-6,-10.5,-11.5],[7.5,-1,10,-6,10.5,-11.5]],
 up:[[-9.4,-2,-15.4,-8.4,-9.6,-15.4],[9.4,-2,15.4,-8.4,9.6,-15.4]],
 up2:[[-9.4,-1,-15.8,-7,-10.4,-15],[9.4,-3,14.6,-9.6,8.8,-15.8]],
 fists0:[[-8,1,-10.5,4.5,-9.5,8],[8,1,11,-1,10,-5]],
 fists1:[[-8,1,-11,-1,-10,-5],[8,1,10.5,4.5,9.5,8]],
 shock:[[-8,0,-13,-3,-16,-6],[8,0,13,-3,16,-6]],
 flail0:[[-8,0,-13,-5,-12,-10],[8,1,13,2,17,0]],
 flail1:[[-8,1,-13,2,-17,0],[8,0,13,-5,12,-10]],
 shrug:[[-8,1,-12,0.5,-14,-3],[8,1,12,0.5,14,-3]],
 cover:[[-8,1,-11.5,4,-9.2,6.8],[8,1,8.6,6,2,3.6]]};
const ARMS={};for(const k in A0)ARMS[k]=A0[k].map(a=>k==='up'||k==='up2'?a:a.map(v=>v*1.2));
const LEGS={ /* hip x, knee x,y, foot x,y (foot y in figure coords: 0 = rim, the board's deck is at -7.4) */
 ride:{dy:0,L:[[-3.8,-5.6,-9.4,-5,-7.6],[3.8,5.6,-9.4,5,-7.6]]},
 crouch:{dy:2.4,L:[[-3.8,-8,-9.2,-6,-7.6],[3.8,8,-9.2,6,-7.6]]},
 stomp:{dy:0,L:[[-3.8,-5.6,-9.4,-5,-7.6],[3.8,7.2,-13,6.4,-11.2]]},
 air:{dy:-1.2,L:[[-3.8,-5.4,-11.8,-4.6,-9]],concat:1},
 tuck:{dy:-2.4,L:[[-3.8,-7,-13,-3.6,-11.6],[3.8,7,-13,3.6,-11.6]]}};
LEGS.air.L=[[-3.8,-5.4,-11.8,-4.6,-9],[3.8,5.4,-11.8,4.6,-9]];
function imp(o0){const o=Object.assign({emo:'grin',look:[0,0],arms:'hips',legs:'ride',board:'ride',bang:0,lean:0,hair:[0,-1],hl:1,flat:0,glow:0,pol:0,bspin:0,hot:0,p2:0,rot:0,f:0},o0||{});
 const m=new Map(),lg=LEGS[o.legs]||LEGS.ride,ar=typeof o.arms==='string'?(ARMS[o.arms]||ARMS.hips):o.arms;
 const BY=-7.4-4.4-RY+1.2+lg.dy,BX=o.lean; /* body centre in figure coords */
 const rot=o.rot*Math.PI/180,cr=Math.cos(rot),sr=Math.sin(rot),pv=[0,BY]; /* turn about the body centre */
 const T=(x,y)=>{const dx=x-pv[0],dy=y-pv[1];return[pv[0]+dx*cr-dy*sr,pv[1]+dx*sr+dy*cr];},TI=(x,y)=>{const dx=x-pv[0],dy=y-pv[1];return[pv[0]+dx*cr+dy*sr,pv[1]-dx*sr+dy*cr];};
 const S=(i,j,c)=>{if(c)m.set(Math.round(i)+','+Math.round(j),c);};
 const D=(x,y,r,c)=>{const[X,Y]=T(x,y),ri=Math.ceil(r)+1;for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++){const ai=Math.round(X)+i,aj=Math.round(Y)+j,dx=ai-X,dy=aj-Y;if(dx*dx+dy*dy<=r*r+.25){const[lx,ly]=TI(ai,aj);S(ai,aj,typeof c==='function'?c(lx-x,ly-y,lx,ly):c);}}};
 const seg=(x0,y0,x1,y1,r,c)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)*2));for(let k=0;k<=n;k++)D(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,r,c);};
 const R=(x0,y0,x1,y1,fn)=>{const cs=[T(x0,y0),T(x1,y0),T(x0,y1),T(x1,y1)],i0=Math.floor(Math.min(...cs.map(c=>c[0])))-1,i1=Math.ceil(Math.max(...cs.map(c=>c[0])))+1,j0=Math.floor(Math.min(...cs.map(c=>c[1])))-1,j1=Math.ceil(Math.max(...cs.map(c=>c[1])))+1;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const[lx,ly]=TI(i,j);if(lx<x0||lx>x1||ly<y0||ly>y1)continue;const c=fn(lx,ly);if(c)S(i,j,c);}};
 /* ---- the magnet board ---- */
 const board=(cx,cy,ang,flip)=>{const a=ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),HL=14,HT=3.5,IN=1.05,heat=o.hot,gl=o.glow,c0=-HL+HT;
  const col=(t,v)=>{const vv=flip?-v:v;let w=Math.abs(v);if(t<c0){const d=Math.hypot(t-c0,v);if(d>HT+.2||d<IN)return null;w=d;}else if(w<IN)return null; /* the U: open air between its arms */
   const q=(w-IN)/(HT-IN),top=t<c0?(Math.atan2(v,t-c0)<0?1:0):(vv<0?1:0),edgeL=top?q>.62:q<.3,edgeD=top?q<.3:q>.62; /* each arm lit on its upper edge */
   if(t>HL-3.4){if(heat>.7)return edgeL?C.sl3:C.ho3;return edgeL?C.sl3:edgeD?C.sl2:C.sl;} /* the silver poles */
   const rc=o.pol<0?[C.bu3,C.bu,C.bu2]:heat>.6?[C.ho2,C.ho,'#c8401a']:heat>.25?['#ff8a6a',C.red,'#c8401a']:[C.red3,C.red,C.red2];return edgeL?rc[0]:edgeD?rc[2]:rc[1];};
  const L=HL+4;R(cx-L,cy-L,cx+L,cy+L,(lx,ly)=>{const dx=lx-cx,dy=ly-cy,t=dx*ux+dy*uy,v=-dx*uy+dy*ux;if(Math.abs(t)>HL+.3||Math.abs(v)>HT+.3)return null;return col(t,v);});
  if(gl>0){for(const sv of[-1.2,1.2]){const tx=cx+ux*(HL+1.2)-uy*sv,ty=cy+uy*(HL+1.2)+ux*sv;if(hs(o.f*3+(sv>0),7)<.4+gl*.6)S(T(tx,ty)[0],T(tx,ty)[1],o.pol>0?(gl>.6?C.pk:C.red3):o.pol<0?(gl>.6?C.pb:C.bu3):gl>.6?C.cy:C.cy2);}} /* sparks crackling at the poles */
  return[cx+ux*(HL-1),cy+uy*(HL-1),cx-ux*(HL-1),cy-uy*(HL-1)];};
 /* ---- legs and boots ---- */
 const legs=()=>{for(const L of lg.L){const hx=BX*.35+L[0],hy=BY+RY-1.2;seg(hx,hy,L[1],L[2],1.35,C.b1);seg(L[1],L[2],L[3],L[4]-.6,1.25,C.b1);
   R(L[3]-2.6,L[4]-1.8,L[3]+2.8,L[4]+.4,(x,y)=>{const ex=(x-L[3]-.3)/2.6,ey=(y-L[4]+.7)/1.25;if(ex*ex+ey*ey>1)return null;return ey<-.3?C.boot2:C.boot;});}};
 /* ---- the body: a lumpy pebble ---- */
 const body=()=>{R(BX-RX-1,BY-RY-1,BX+RX+1,BY+RY+1,(x,y)=>{const dx=x-BX,dy=y-BY,a=Math.atan2(dy,dx),k=1+.06*Math.sin(3*a+1)+.045*Math.sin(5*a+2.2)+.03*Math.sin(7*a),e=(dx/(RX*k))**2+(dy/(RY*k))**2;if(e>1)return null;
   const l=-dx/RX*.62-dy/RY*.78,qx=Math.round(dx),qy=Math.round(dy),n=hs(qx+40,qy+40);
   if(n>.9&&e<.8)return l>0?C.b4:C.b0; /* speckles */
   const rust=(dx<1.5&&dy<0&&hs(Math.floor(qx/2)+9,Math.floor(qy/2)+9)>.55&&e<.85)||(e>.55&&e<.9&&hs(qx+3,qy+7)>.78);
   if(rust)return l>.45?C.r3:l>0?C.r2:C.r1; /* the rust sheen */
   return l>.55?C.b3:l>.15?C.b2:l<-.5?C.b0:C.b1;});
  if(o.p2){const cks=[[[-6,-7],[-4,-4],[-5,0],[-2.5,2.5]],[[7,-6],[5,-2.5],[7,1]],[[-8.5,3.5],[-6,6],[-7,8.5]],[[3.5,6.5],[6,8.5]]];for(const ck of cks)for(let n=0;n<ck.length-1;n++){const[a,b]=ck[n],[c2,d]=ck[n+1];seg(BX+a,BY+b,BX+c2,BY+d,.5,(dx,dy)=>Math.abs(dx)+Math.abs(dy)<.6?C.ho2:C.cr);}} /* phase 2: glowing seams */
 };
 /* ---- the face ---- */
 const face=()=>{const ex=[BX-4.3,BX+4.1],ey=BY-2.8,[lx,ly]=o.look,e=o.emo;
  /* cheeks */
  if(e==='angry'||e==='strain')for(const x of[BX-7.4,BX+7.4])D(x,BY+1.8,2,(dx,dy)=>hs(Math.round(dx)+5,Math.round(dy)+5)>.25?C.bl:null);
  if(e==='excited'||e==='snicker')for(const x of[BX-7.6,BX+7.6])D(x,BY+1.6,1.4,C.r3);
  /* eyes */
  ex.forEach((x,n)=>{const sd=n?1:-1;
   if(o.blink&&e!=='excited'&&e!=='snicker'&&e!=='dizzy'){for(let i=-2;i<=2;i++)S(x+i,ey+1,C.k);return;}
   if(e==='excited'||e==='snicker'||(e==='strain'&&n===0)){for(let i=-2;i<=2;i++)S(x+i,ey-(Math.abs(i)<2?1:0)+(Math.abs(i)===2?1:0),C.k);return;} /* squeezed shut, ^ ^ */
   if(e==='dizzy'){D(x,ey,2.4,C.w);for(let k=0;k<10;k++){const a=k*.9,r=.4+k*.2;S(x+Math.cos(a)*r,ey+Math.sin(a)*r,C.k);}return;}
   const rx=e==='shock'?3:2.7,ry=e==='shock'?3.6:3.1;R(x-rx-.5,ey-ry-.5,x+rx+.5,ey+ry+.5,(a,b)=>((a-x)/rx)**2+((b-ey)/ry)**2<=1?C.w:null);
   const pr=e==='shock'?1:1.5,px=x+lx*(rx-1.2),py=ey+ly*(ry-1.3)+(e==='shock'?0:.3);D(px,py,pr,(e==='angry'&&o.p2)||o.p2?'#3a0a00':C.k);if(o.p2)S(px,py,C.ho2);S(px-.6,py-.7,C.w);
   /* lids: smug is half shut, angry slants down to the nose */
   if(e==='smug'||e==='raspberry')R(x-rx-.5,ey-ry-.5,x+rx+.5,ey+ry*.15,(a,b)=>((a-x)/rx)**2+((b-ey)/ry)**2<=1.05?(b>ey-.4?C.k:C.b1):null);
   if(e==='angry')R(x-rx-.5,ey-ry-.5,x+rx+.5,ey,(a,b)=>((a-x)/rx)**2+((b-ey)/ry)**2<=1.05&&(b-ey+ry)<(-sd*(a-x)+rx)*.55?C.b1:null);
  });
  /* brows: two chunky bars */
  const bw={grin:[-.15,-.15,0],smug:[.35,-.25,-1],excited:[-.3,-.3,-1],angry:[.55,.55,.6],shock:[-.25,-.25,-1.8],raspberry:[.2,-.3,-.6],strain:[.5,.5,.4],dizzy:[-.2,.2,0],snicker:[.3,-.3,-.5]}[e]||[0,0,0];
  ex.forEach((x,n)=>{const sd=n?1:-1,sl=n?bw[1]:bw[0],y0=BY-7.6+bw[2]+(n===1&&e==='smug'?1:0)+(n===0&&e==='smug'?-.8:0);for(let i=-3;i<=3;i++){const y=y0+i*sl*.75*-sd;S(x+i,y,C.k);S(x+i,y-1,Math.abs(i)<3?C.k:C.b0);}});
  /* mouth */
  const my=BY+3.4;
  if(e==='shock'){D(BX,my+1,1.7,(dx,dy)=>Math.hypot(dx,dy)>1.1?C.m:'#5a1a24');return;}
  if(e==='dizzy'){for(let i=-4;i<=4;i++)S(BX+i,my+1+Math.round(Math.sin(i*1.2)),C.m);return;}
  if(e==='raspberry'){for(let i=-3;i<=3;i++){S(BX+1+i,my,C.m);S(BX+1+i,my-1,C.b0);}R(BX-2,my,BX+4,my+5,(x,y)=>{const ex2=(x-BX-1)/2.4,ey2=(y-my-1.6)/2.8;if(ex2*ex2+ey2*ey2>1||y<my+.5)return null;return Math.abs(x-BX-1)<.5&&y>my+1.5?C.tg2:x<BX?C.tg2:C.tg;});return;} /* tongue out: pfft */
  const W2={grin:8,smug:6.4,excited:7.6,angry:7.2,strain:7.6,snicker:7}[e]||7.4,op={grin:3,smug:2,excited:5.6,angry:2.6,strain:2.6,snicker:3.4}[e]||3,up={grin:2.4,smug:1.4,excited:1.8,angry:-.8,strain:.2,snicker:2}[e]||1.8;
  for(let i=-Math.round(W2);i<=Math.round(W2);i++){const u=i/W2;if(Math.abs(u)>1.05)continue;const sk=e==='smug'?(u>0?-u*1.4:0):e==='snicker'?u*.5:0,yt=Math.round(my-u*u*up+sk),h=Math.max(1,Math.round(op*(1-u*u*.85)));
   for(let j=0;j<=h;j++){const y=yt+j;let c;
    if(e==='angry'||e==='strain'){c=(j===0||j===h)?C.k:(Math.abs(i)%2===0?C.t:C.w2);} /* gritted teeth */
    else if(j===0)c=Math.abs(i)%2===1&&Math.abs(u)<.85?C.k:C.t; /* top teeth with gaps */
    else if(j===h&&h>2)c=Math.abs(i)%2===0&&Math.abs(u)<.7?C.k:C.t; /* bottom teeth */
    else if(e==='excited'&&j>=h-2&&Math.abs(u)<.5)c=C.tg;else c=C.m;
    S(BX+i,y,c);}
   S(BX+i,yt-1,Math.abs(u)>.9?C.k:null);}
  for(const sd of[-1,1])if(e!=='angry'&&e!=='strain')S(BX+sd*(W2+.6),my-up-.6+(e==='smug'&&sd>0?-1:0),C.k); /* dimples at the corners */
 };
 /* ---- the iron-filing hair ---- */
 const hair=()=>{const hv=o.hair,hn=Math.hypot(hv[0],hv[1])||1,dx0=hv[0]/hn,dy0=hv[1]/hn,N=15;
  for(let n=0;n<N;n++){const a=Math.PI*(1.12+.76*n/(N-1)),bx=BX+Math.cos(a)*RX*.92,by=BY+Math.sin(a)*RY*.95,rx=Math.cos(a),ry=Math.sin(a);
   let ddx,ddy,len;if(o.flat){ddx=-ry*(n<N/2?-1:1)*-1;ddy=rx*(n<N/2?-1:1)*-1;const q=Math.hypot(ddx,ddy)||1;ddx/=q;ddy/=q;if(ddy<0){ddx=-ddx;ddy=-ddy;}len=2+hs(n,3);}
   else{const k=.62;ddx=rx*(1-k)+dx0*k;ddy=ry*(1-k)+dy0*k;const q=Math.hypot(ddx,ddy)||1;ddx/=q;ddy/=q;len=(5.4+hs(n,1)*3)*o.hl;const jit=(hs(n,o.f+11)-.5)*.5;ddx+=-ddy*jit*.3;ddy+=ddx*jit*.3;}
   const st=Math.max(2,Math.ceil(len*2));for(let k=0;k<=st;k++){const u=k/st,x=bx+ddx*len*u,y=by+ddy*len*u;const[X,Y]=T(x,y);S(X,Y,u<.35?C.hr0:u<.8?C.hr1:C.hr2);}
   if(o.p2&&!o.flat&&hs(n,o.f+5)>.72){const[X,Y]=T(bx+ddx*(len+1),by+ddy*(len+1));S(X,Y,C.ho2);}}};
 /* ---- arms and mitten hands ---- */
 const arms=(front)=>{ar.forEach((a,n)=>{if((n===1)!==front)return;const sx=BX+a[0],sy=BY+a[1],ex=BX+a[2],ey=BY+a[3],hx=BX+a[4],hy=BY+a[5];
   if(front){seg(sx,sy,ex,ey,2.05,C.k);seg(ex,ey,hx,hy,1.95,C.k);D(hx,hy,2.6,C.k);}seg(sx,sy,ex,ey,1.45,C.b2);seg(ex,ey,hx,hy,1.35,C.b2);seg(sx,sy-.5,ex,ey-.5,.6,C.b3);
   const fist=/fists|strain|hold/.test(typeof o.arms==='string'?o.arms:'');D(hx,hy,fist?1.7:2,(dx,dy)=>dx+dy<-1?C.b3:C.b2);if(!fist){const tx=hx+(hx-ex)*.35,ty=hy+(hy-ey)*.35;S(tx,ty,C.b2);}});};
 /* draw order: board (when under him), back arm, legs, body, face, hair, front arm, board (when held) */
 if(o.solo){board(0,-4.5,o.solo===2?180:0,o.solo===2?1:0);return m;} /* the magnet on its own, lying on the rim after he is flung off */
 if(o.board==='ride'){const cx=BX*.2,cy=-4.5-(o.bang?Math.abs(o.bang)*.09:0)+(o.legs==='tuck'?-1:0);board(cx,cy,-o.bang,0);}
 if(o.board==='flip')board(0,-4.5,180,1);
 arms(false);legs();body();face();hair();
 if(o.board==='up'){const sa=Math.abs(Math.sin((o.bspin||0)*Math.PI/180));board(BX,BY-RY-8.4-sa*12.5,o.bspin||0,0);} /* spun on end, it rises so it never crosses his face */
 arms(true);
 return m;}
/* every frame, for the contact sheet */
const FRAMES={};
const F=(n,o)=>FRAMES[n]=()=>imp(o);
F('fall0',{emo:'excited',arms:'tada',legs:'tuck',hair:[0,-1],hl:1.35,f:0});F('fall1',{emo:'excited',arms:'shock',legs:'air',hair:[.2,-1],hl:1.35,f:1});
F('land',{emo:'shock',arms:'shock',legs:'crouch',f:2});F('wobble0',{emo:'grin',arms:'wind0',lean:-1.5,look:[-1,0],f:3});F('wobble1',{emo:'grin',arms:'wind1',lean:1.5,look:[1,0],f:4});
F('tada',{emo:'smug',arms:'tada',f:5});
F('idle0',{emo:'grin',arms:'hips',f:0});F('idle1',{emo:'grin',arms:'hips',look:[1,.4],f:1});F('ride',{emo:'grin',arms:'shrug',lean:2,hair:[-1,-.6],f:2});
F('ollie',{emo:'excited',arms:'tada',legs:'air',bang:16,f:3});F('point',{emo:'snicker',arms:'point',look:[1,.6],f:4});
F('raspberry',{emo:'raspberry',arms:'hips',lean:2,look:[1,.5],f:5});F('snicker',{emo:'snicker',arms:'cover',f:6});
F('charge',{emo:'excited',arms:'up',board:'up',glow:.5,hair:[0,-1],hl:1.1,f:7});F('pull0',{emo:'strain',arms:'up2',board:'up',glow:1,hair:[0,-1],hl:1.25,f:8});F('pull1',{emo:'excited',arms:'up',board:'up',glow:1,hair:[.3,-1],hl:1.3,f:9});
F('angry0',{emo:'angry',arms:'fists0',f:10});F('angry1',{emo:'angry',arms:'fists1',legs:'stomp',f:11});
F('p2a',{emo:'shock',arms:'shock',hot:.4,f:12});F('p2b',{emo:'smug',arms:'tada',hot:1,p2:1,hl:1.2,f:13});F('p2idle',{emo:'smug',arms:'hips',hot:1,p2:1,f:14});F('p2pull',{emo:'excited',arms:'up',board:'up',glow:1,hot:1,p2:1,hair:[0,-1],hl:1.3,f:15});
F('zap',{emo:'snicker',arms:'up',board:'up',glow:1,pol:1,hair:[0,-1],hl:1.2,f:21});F('flip0',{emo:'excited',arms:'up2',board:'up',bspin:90,glow:1,pol:1,f:22});F('flip1',{emo:'grin',arms:'up',board:'up',bspin:180,glow:1,pol:-1,f:23});F('repel',{emo:'excited',arms:'up',board:'up',glow:1,pol:-1,hair:[.3,-1],hl:1.3,f:24});F('slamU',{emo:'angry',arms:'up2',board:'up',glow:1,legs:'tuck',hair:[0,1],hl:.9,f:25});F('slamD',{emo:'strain',arms:'fists1',board:'flip',glow:1,legs:'crouch',f:26});F('pin',{emo:'smug',arms:'hips',board:'flip',glow:.5,legs:'stomp',f:27});
F('beat0',{emo:'shock',arms:'flail0',legs:'air',board:'flip',f:16});
for(let k=0;k<4;k++)F('tumble'+k,{emo:'dizzy',arms:k%2?'flail1':'flail0',legs:'air',board:null,flat:1,rot:k*90+30,f:17+k});
function flip(m){const o=new Map();for(const[k,v]of m){const p=k.indexOf(',');o.set((-k.slice(0,p))+','+k.slice(p+1),v);}return o;}
window.LDS={imp,flip,FRAMES,C,ARMS,LEGS};
if(typeof module!=='undefined')module.exports=window.LDS;
})();
