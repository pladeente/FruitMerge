/* The Lodestone: sprite builder.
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
const C={k:'#1a1420',b0:'#3a3448',b1:'#565068',b2:'#787190',b3:'#a29ab8',b4:'#cfc8e0',r1:'#7a3a1e',r2:'#a8532a',r3:'#d27a3a',
 w:'#fffaf0',w2:'#e6dccb',t:'#fff6e0',m:'#2a0e14',gum:'#b02a36',tg:'#ff6b8a',tg2:'#c9405e',bl:'#ff5a5a',
 hr0:'#4a4a58',hr1:'#7d7d8c',hr2:'#c9c9d6',red:'#e63946',red2:'#b02a36',red3:'#ff6b6b',sl:'#dcd6ea',sl2:'#8a8a9a',sl3:'#ffffff',
 cy:'#bff4ff',cy2:'#4cc9f0',ho:'#ff7b2a',ho2:'#ffd43b',ho3:'#fff6d8',cr:'#ff8a2a',bu:'#4c6ef5',bu2:'#2b3fb0',bu3:'#8fa8ff',pk:'#ffc2c2',pb:'#d6e0ff',boot:'#34303e',boot2:'#5e586e'};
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
const LEGS={ /* hip x, knee x,y, foot x,y (foot y in figure coords: 0 = rim, the board's deck is at -10) */
 ride:{dy:0,L:[[-3.8,-5.6,-11.4,-5,-9.8],[3.8,5.6,-11.4,5,-9.8]]},
 crouch:{dy:2.4,L:[[-3.8,-8,-11.2,-6,-9.8],[3.8,8,-11.2,6,-9.8]]},
 stomp:{dy:0,L:[[-3.8,-5.6,-11.4,-5,-9.8],[3.8,7.2,-15,6.4,-13.2]]},
 air:{dy:-1.2,L:[[-3.8,-5.4,-13.8,-4.6,-11],[3.8,5.4,-13.8,4.6,-11]]},
 tuck:{dy:-2.4,L:[[-3.8,-7,-15,-3.6,-13.6],[3.8,7,-15,3.6,-13.6]]}};
function imp(o0){const o=Object.assign({emo:'grin',look:[0,0],arms:'hips',legs:'ride',board:'ride',bang:0,lean:0,hair:[0,-1],hl:1,flat:0,glow:0,pol:0,bspin:0,hot:0,p2:0,rot:0,f:0},o0||{});
 const m=new Map(),lg=LEGS[o.legs]||LEGS.ride,ar=typeof o.arms==='string'?(ARMS[o.arms]||ARMS.hips):o.arms;
 const BY=-9.4-4.4-RY+1.2+lg.dy,BX=o.lean; /* body centre in figure coords */
 const rot=o.rot*Math.PI/180,cr=Math.cos(rot),sr=Math.sin(rot),pv=[0,BY]; /* turn about the body centre */
 const T=(x,y)=>{const dx=x-pv[0],dy=y-pv[1];return[pv[0]+dx*cr-dy*sr,pv[1]+dx*sr+dy*cr];},TI=(x,y)=>{const dx=x-pv[0],dy=y-pv[1];return[pv[0]+dx*cr+dy*sr,pv[1]-dx*sr+dy*cr];};
 const S=(i,j,c)=>{if(c)m.set(Math.round(i)+','+Math.round(j),c);};
 const SF=(x,y,c)=>{if(!c)return;if(!o.rot)return S(x,y,c);const[X,Y]=T(x,y);S(X,Y,c);};
 const D=(x,y,r,c)=>{const[X,Y]=T(x,y),ri=Math.ceil(r)+1;for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++){const ai=Math.round(X)+i,aj=Math.round(Y)+j,dx=ai-X,dy=aj-Y;if(dx*dx+dy*dy<=r*r+.25){const[lx,ly]=TI(ai,aj);S(ai,aj,typeof c==='function'?c(lx-x,ly-y,lx,ly):c);}}};
 const seg=(x0,y0,x1,y1,r,c)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)*2));for(let k=0;k<=n;k++)D(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,r,c);};
 const R=(x0,y0,x1,y1,fn)=>{const cs=[T(x0,y0),T(x1,y0),T(x0,y1),T(x1,y1)],i0=Math.floor(Math.min(...cs.map(c=>c[0])))-1,i1=Math.ceil(Math.max(...cs.map(c=>c[0])))+1,j0=Math.floor(Math.min(...cs.map(c=>c[1])))-1,j1=Math.ceil(Math.max(...cs.map(c=>c[1])))+1;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const[lx,ly]=TI(i,j);if(lx<x0||lx>x1||ly<y0||ly>y1)continue;const c=fn(lx,ly);if(c)S(i,j,c);}};
 /* ---- the magnet board ---- */
 const board=(cx,cy,ang,flip)=>{const a=ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),HL=14,HT=4.6,IN=1.6,heat=o.hot,gl=o.glow,c0=-HL+HT;
  const col=(t,v)=>{const vv=flip?-v:v;let w=Math.abs(v);if(t<c0){const d=Math.pow(Math.pow(Math.abs(t-c0),2.5)+Math.pow(Math.abs(v),2.5),.4);if(d>HT+.2||d<IN)return null;w=d;}else if(w<IN)return null; /* the U: open air between its arms */
   const q=(w-IN)/(HT-IN),top=t<c0?(Math.atan2(v,t-c0)<0?1:0):(vv<0?1:0),edgeL=top?q>.62:q<.3,edgeD=top?q<.3:q>.62; /* each arm lit on its upper edge */
   if(t>HL-3.4){if(heat>.7)return edgeL?C.sl3:C.ho3;return edgeL?C.sl3:edgeD?C.sl2:C.sl;} /* the silver poles */
   const rc=o.pol<0?[C.bu3,C.bu,C.bu2]:heat>.6?[C.ho2,C.ho,'#c8401a']:heat>.25?['#ff8a6a',C.red,'#c8401a']:[C.red3,C.red,C.red2];return edgeL?rc[0]:edgeD?rc[2]:rc[1];};
  const L=HL+4;R(cx-L,cy-L,cx+L,cy+L,(lx,ly)=>{const dx=lx-cx,dy=ly-cy,t=dx*ux+dy*uy,v=-dx*uy+dy*ux;if(Math.abs(t)>HL+.3||Math.abs(v)>HT+.3)return null;return col(t,v);});
  if(gl>0){for(const sv of[-2.4,2.4]){const tx=cx+ux*(HL+1.2)-uy*sv,ty=cy+uy*(HL+1.2)+ux*sv;if(hs(o.f*3+(sv>0),7)<.4+gl*.6)S(T(tx,ty)[0],T(tx,ty)[1],o.pol>0?(gl>.6?C.pk:C.red3):o.pol<0?(gl>.6?C.pb:C.bu3):gl>.6?C.cy:C.cy2);}} /* sparks crackling at the poles */
  return[cx+ux*(HL-1),cy+uy*(HL-1),cx-ux*(HL-1),cy-uy*(HL-1)];};
 /* ---- legs and boots ---- */
 const legs=()=>{for(const L of lg.L){const hx=BX*.35+L[0],hy=BY+RY-1.2;seg(hx,hy,L[1],L[2],1.35,C.b1);seg(L[1],L[2],L[3],L[4]-.6,1.25,C.b1);
   const fy=Math.round(L[4]),fx=Math.round(L[3]);for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){if(j===0&&Math.abs(i)===2)continue;const[X,Y]=T(fx+i,fy-2+j);S(X,Y,j===2?C.boot:j===0?C.b2:C.boot2);}}};
 /* ---- the body: a lumpy pebble ---- */
 const body=()=>{R(BX-RX-1,BY-RY-1,BX+RX+1,BY+RY+1,(x,y)=>{const dx=x-BX,dy=y-BY,a=Math.atan2(dy,dx),k=1+.06*Math.sin(3*a+1)+.045*Math.sin(5*a+2.2)+.03*Math.sin(7*a),e=(dx/(RX*k))**2+(dy/(RY*k))**2;if(e>1)return null;
   const l=-dx/RX*.62-dy/RY*.78,qx=Math.round(dx),qy=Math.round(dy),n=hs(qx+40,qy+40);
   const fc=Math.abs(dy+2.6)<4&&Math.abs(dx)<8;if(n>.93&&e<.8&&!fc)return l>0?C.b4:C.b0; /* speckles */
   const rust=!fc&&((dx<1.5&&dy<0&&hs(Math.floor(qx/2)+9,Math.floor(qy/2)+9)>.55&&e<.85)||(e>.55&&e<.9&&hs(qx+3,qy+7)>.78));
   if(rust)return l>.45?C.r3:l>0?C.r2:C.r1; /* the rust sheen */
   return l>.55?C.b3:l>.15?C.b2:l<-.5?C.b0:C.b1;});
  if(o.p2){const cks=[[[-1,-9.6],[.5,-7.6],[-.6,-5.4]],[[-10,-3.4],[-8.8,-1],[-9.8,1.6]],[[9.8,-3],[8.8,-.6],[9.8,2]],[[-8.5,4.5],[-6,6.6],[-6.6,8.8]],[[7.6,5],[5,7.4],[5.8,9]]];for(const ck of cks)for(let n=0;n<ck.length-1;n++){const[a,b]=ck[n],[c2,d]=ck[n+1];seg(BX+a,BY+b,BX+c2,BY+d,.5,(dx,dy)=>Math.abs(dx)+Math.abs(dy)<.6?C.ho2:C.cr);}} /* phase 2: glowing seams */
 };
 /* ---- the face ---- */
 const face=()=>{const ex=[BX-4.3,BX+4.1],ey=BY-2.8,[lx,ly]=o.look,e=o.emo;
  /* cheeks */
  if(e==='angry'||e==='strain')for(const x of[BX-7.4,BX+7.4])D(x,BY+1.8,2,(dx,dy)=>hs(Math.round(dx)+5,Math.round(dy)+5)>.25?C.bl:null);
  if(e==='excited'||e==='snicker')for(const x of[BX-7.6,BX+7.6])D(x,BY+1.6,1.4,C.r3);
  /* eyes */
  ex.forEach((x,n)=>{const sd=n?1:-1;
   if(o.blink&&e!=='excited'&&e!=='snicker'&&e!=='dizzy'){D(x,ey,2.9,(dx,dy)=>dy<-1.4?C.b4:C.b3);for(let i=-2;i<=2;i++)SF(x+i,ey+1,C.k);return;}
   if(e==='excited'||e==='snicker'||(e==='strain'&&n===0)){D(x,ey,2.9,(dx,dy)=>dy<-1.4?C.b4:C.b3);for(let i=-3;i<=3;i++){const y=ey-1+[0,0,1,2][Math.abs(i)];SF(x+i,y,C.k);if(Math.abs(i)<3)SF(x+i,y+1,C.k);}return;} /* squeezed shut, ^ ^ */
   if(e==='dizzy'){D(x,ey,3.1,C.w);for(const[i,j]of[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-2,0],[-2,-1]])SF(x+(n?i:-i),ey+j,C.k);return;}
   const rx=e==='shock'?3:2.7,ry=e==='shock'?3.6:3.1;R(x-rx-.5,ey-ry-.5,x+rx+.5,ey+ry+.5,(a,b)=>((a-x)/rx)**2+((b-ey)/ry)**2<=1?C.w:null);
   const pr=e==='shock'?1:1.5,px=x+lx*(rx-1.2),py=ey+ly*(ry-1.3)+(e==='shock'?0:.3);D(px,py,pr,(e==='angry'&&o.p2)||o.p2?'#3a0a00':C.k);if(o.p2)SF(px,py,C.ho2);SF(px-.6,py-.7,C.w);
   /* lids: smug is half shut, angry slants down to the nose */
   if(e==='smug'||e==='raspberry')R(x-rx-.5,ey-ry-.5,x+rx+.5,ey+ry*.15,(a,b)=>((a-x)/rx)**2+((b-ey)/ry)**2<=1.05?(b>ey-.4?C.k:C.b1):null);
   if(e==='angry')R(x-rx-.5,ey-ry-.5,x+rx+.5,ey,(a,b)=>((a-x)/rx)**2+((b-ey)/ry)**2<=1.05&&(b-ey+ry)<(-sd*(a-x)+rx)*.55?C.b1:null);
  });
  /* brows: two chunky bars */
  const bw={grin:[-.15,-.15,0],smug:[.35,-.25,-1],excited:[-.3,-.3,-1],angry:[.55,.55,.6],shock:[-.25,-.25,-1.8],raspberry:[.2,-.3,-.6],strain:[.5,.5,.4],dizzy:[-.2,.2,0],snicker:[.3,-.3,-.5]}[e]||[0,0,0];
  if(e!=='dizzy')ex.forEach((x,n)=>{const sd=n?1:-1,sl=n?bw[1]:bw[0],y0=BY-7.6+bw[2]+(n===1&&e==='smug'?1:0)+(n===0&&e==='smug'?-.8:0);for(let i=-3;i<=3;i++){const y=y0+i*sl*.75*-sd;SF(x+i,y,C.k);SF(x+i,y-1,Math.abs(i)<3?C.k:C.b0);}});
  /* mouth */
  const my=BY+3.4;
  if(e==='shock'){D(BX,my+1,2.3,(dx,dy)=>Math.hypot(dx,dy)>1.5?C.m:'#7a2430');return;}
  if(e==='dizzy'){D(BX,my+1.4,3.6,(dx,dy)=>Math.hypot(dx,dy)>2.7?C.k:dy>1?C.tg:dy<-1.6?C.t:C.m);return;}
  if(e==='raspberry'){for(let i=-3;i<=3;i++){SF(BX+1+i,my,C.m);SF(BX+1+i,my-1,C.b0);}R(BX-2,my,BX+4,my+5,(x,y)=>{const ex2=(x-BX-1)/2.4,ey2=(y-my-1.6)/2.8;if(ex2*ex2+ey2*ey2>1||y<my+.5)return null;return Math.abs(x-BX-1)<.5&&y>my+1.5?C.tg2:x<BX?C.tg2:C.tg;});return;} /* tongue out: pfft */
  const W2={grin:8,smug:6.4,excited:7.6,angry:7.2,strain:7.6,snicker:7}[e]||7.4,op={grin:3,smug:2,excited:5.6,angry:4.4,strain:4.4,snicker:3.4}[e]||3,up={grin:2.4,smug:1.4,excited:1.8,angry:-.8,strain:.2,snicker:2}[e]||1.8;
  for(let i=-Math.round(W2);i<=Math.round(W2);i++){const u=i/W2;if(Math.abs(u)>1.05)continue;const sk=e==='smug'?(u>0?-u*1.4:0):e==='snicker'?u*.5:0,yt=Math.round(my-u*u*up+sk),h=Math.max(1,Math.round(op*(1-u*u*.85)));
   for(let j=0;j<=h;j++){const y=yt+j;let c;
    if(e==='angry'||e==='strain'){c=(j===0||j===h)?C.k:(Math.abs(i)%2===0?C.t:C.w2);} /* gritted teeth */
    else if(j===0)c=Math.abs(i)%2===1&&Math.abs(u)<.85?C.k:C.t; /* top teeth with gaps */
    else if(j===h&&h>2)c=Math.abs(i)%2===0&&Math.abs(u)<.7?C.k:C.t; /* bottom teeth */
    else if(e==='excited'&&j>=h-2&&Math.abs(u)<.5)c=C.tg;else c=C.m;
    SF(BX+i,y,c);}
   SF(BX+i,yt-1,Math.abs(u)>.9?C.k:null);}
  for(const sd of[-1,1])if(e!=='angry'&&e!=='strain')SF(BX+sd*(W2+.6),my-up-.6+(e==='smug'&&sd>0?-1:0),C.k); /* dimples at the corners */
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
   const nm=typeof o.arms==='string'?o.arms:'',ho=Math.atan2(hy-ey,hx-ex),grip=/^up/.test(nm),fist=/fists|hips|cover/.test(nm)||grip||nm==='point'&&n===0,pt=nm==='point'&&n===1;D(hx,hy,fist?2.2:2.05,(dx,dy)=>dx+dy<-1?C.b4:dx+dy>1.6?C.b2:C.b3);
   if(!fist)for(const q of pt?[-.1]:[-.85,0,.85])for(let k=2;k<=(pt?5:3.6);k+=.5){const[X,Y]=T(hx+Math.cos(ho+q)*k,hy+Math.sin(ho+q)*k);S(X,Y,k>3?C.b4:C.b3);if(pt)S(X,Y+1,C.b2);} /* fingers */
   else if(!grip)for(const q of[-1,1]){const[X,Y]=T(hx+q,hy+1);S(X,Y,C.b1);} /* knuckles */});};
 /* draw order: board (when under him), back arm, legs, body, face, hair, front arm, board (when held) */
 if(o.solo){board(0,-5.5,o.solo===2?180:0,o.solo===2?1:0);return m;} /* the magnet on its own, lying on the rim after he is flung off */
 if(o.board==='ride'){const cx=BX*.2,cy=-5.5-(o.bang?Math.abs(o.bang)*.09:0)+(o.legs==='tuck'?-1:0);board(cx,cy,-o.bang,0);}
 if(o.board==='flip')board(0,-5.5,180,1);
 arms(false);legs();body();face();hair();
 if(o.board==='up'){const sa=Math.abs(Math.sin((o.bspin||0)*Math.PI/180));board(BX,BY-RY-9-sa*13,o.bspin||0,0);} /* spun on end, it rises so it never crosses his face */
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
for(let k=0;k<4;k++)F('tumble'+k,{emo:'dizzy',arms:k%2?'flail1':'flail0',legs:'air',board:null,hl:1.15,hair:[k%2?.5:-.5,-1],rot:k*90+30,f:17+k});
function flip(m){const o=new Map();for(const[k,v]of m){const p=k.indexOf(',');o.set((-k.slice(0,p))+','+k.slice(p+1),v);}return o;}
window.LDS={imp,flip,FRAMES,C,ARMS,LEGS};
})();
/* Overripe boss scene: The Lodestone. NOT wired into the game yet: see lodestone-notes.md for the engine and rogue.js parts.
   Load after fx.js and art/bosses/lodestone.js. It adds the arena (ARENA.B_lodes), the scene (FXS.B_lodes) and FXBD is not needed (the defeat is 2.6 s).
   Who he is: a bratty little show-off. He drops out of the sky onto your jar, gloats, blows raspberries after every trick, throws a stomping
   tantrum when you make a big merge in the middle of one, and squeals as he is flung off by his own flipped magnet.
   The scrapyard behind him has a character of its own: Old Rusty, a junk car with headlight eyes, watches him, winces at every flip and slam,
   smirks at his tantrums and sighs with relief when he is gone. The crane magnet glows with his move, a NO MAGNETS sign swings, and loose
   junk on the ground slides across with a clank.
   The rule (v2, 18 Dec): his own magnet game, three moves in turn. STICKY: he zaps some fruit with a + charge, never two of the same kind,
   and they drag together into a clump and cannot merge while charged. FLIP: he spins his magnet and the charge turns - and jumps to
   the kind of fruit there is most of in the jar, so those fruit shove every fruit near them away and the likely merges are split up. SLAM: he leaps and slams his magnet down on the rim and every
   fruit in the jar is pinned to the floor for a few seconds: nothing moves and nothing merges.
   Live state (engine fxLv): B_lodes:{p,ph,done,on,warn,pol,ch,pin,pf,hx,hy,hr}
     warn  0 | 'mag' | 'rep' | 'pin'   the move he is winding up (the 0.6 s telegraph)
     pol   0 | 1 | -1   the charge on the charged fruit: 1 attract (red +), -1 repel (blue -)
     ch    [[x,y,r],...] the charged fruit, in jar coordinates     pin 0|1 the jar is pinned     pf [[x,y,r],...] the pinned fruit
     hx,hy,hr the held fruit (his eyes follow it)
   Events: fx.ev('lwarn',{mv}) telegraph; fx.ev('lmag',{}) he charges the fruit in ch; fx.ev('lrep',{dur}) the flip; fx.ev('lrend',{}) the
     charge wears off; fx.ev('lpin',{dur}) the slam; fx.ev('lpend',{}) the pin lets go; fx.ev('lbig',{x,y}) a merge of size 6 or more
     lands while a move is on or just after (he throws a tantrum).
   Smooth like the Leech: his place, his hop and his fling are floats eased every frame and snapped to the boss grid only when drawn. He is blitted
   through a cached image and moved with a grid-snapped translate, so moving him costs one drawImage. Only his pose changes on a beat (8 fps). */
(function(){
if(typeof FXS==='undefined'||typeof LDS==='undefined')return;
/* dusk over a scrapyard: rust-orange sky, a low sun through smog, sparks in the air */
ARENA.B_lodes={sky:['#341c4a','#ffa04c'],gr:'#241722',sk:['#3a2430','#24161e'],sun:['#ffe08a',.36,.74,11],cl:{n:4,v:-8,c:['#d8654a','#8a3a50'],y:[.18,.5],s:1.2},wx:'dust',wn:.6,wc:['#ffd8a8','#c89a6a'],dk:.04,jar:['#a8532a',.06],vg:.5};
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),C=LDS.C;
const SAY={mag:['CLUMP!','STICK TOGETHER!','HUDDLE UP!'],rep:['FLIP!','BOING!','SCATTER!'],pin:['STAY DOWN!','SIT!','NO MOVING!'],wmag:['ZAPPY ZAP...','HEHE...'],wrep:['WATCH THIS...','FLIPPY...'],wpin:['UP I GO...','HUP!'],grin:['NYEH!','HEHE','NYEH NYEH'],psst:['PFFT!','PTHBBT'],pull:['HNNGH!','SLIDE!','WHEE!'],mad:['GRR!','NO FAIR!','HMPH!']};
FXS.B_lodes={
 M:{},Q:[],H:{},busy:0,
 /* a pose's cell map by key (and its mirror). A pose takes about half a millisecond to build, so a new one is built at once,
    but never more than one a frame: a second new pose in the same frame waits for idle time and the last one stands in */
 pose(o,dir){const F=FXS.B_lodes,k=JSON.stringify(o);let m=F.M[k];if(!m){if(!F.last||F.built!==F.frame){F.built=F.frame;m=F.M[k]=LDS.imp(o);}else{if(!F.Q.includes(k)){F.Q.push(k);F.idle();}return F.last;}}
  if(dir<0){const kf=k+'|f';m=F.M[kf]||(F.M[kf]=LDS.flip(m));}return F.last=m;},
 idle(){const F=FXS.B_lodes;if(F.busy||!F.Q.length)return;F.busy=1;const run=()=>{const k=F.Q.shift();if(k&&!F.M[k])F.M[k]=LDS.imp(JSON.parse(k));F.busy=0;if(F.Q.length)F.idle();};
  if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:300});else setTimeout(run,0);},
 holder(k){const H=FXS.B_lodes.H;return H[k]||(H[k]={keep:1});},
 /* draw a map at a grid-snapped spot: the image is cached at 0,0 and moved by translate, so a moving sprite costs one blit */
 blit(c,g,k,m,x,y){const P=fxBP(g);c.save();c.translate(fq(x,P),fq(y,P));fxBlobI(c,0,0,P,m,FXS.B_lodes.holder(k));c.restore();},
 say(s,txt,big,col){for(const q of s.tx)if(q.x==null)q.t=Math.max(q.t,.92);s.tx.push({s:txt,t:0,big:big||1,col:col||'#fff6e0',dx:(Math.random()-.5)*20});},
 puff(s,x,y,n,o){for(let i=0;i<n;i++){const a=(o.a0||0)+Math.random()*(o.a1||6.28),v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),t:0,T:(o.T||.6)*(.6+Math.random()*.6),c:o.c[i%o.c.length],z:o.z||1,gv:o.gv||0});}},
 tick(s,g,dt,A){bossT(s,dt);FXS.B_lodes.frame=(FXS.B_lodes.frame||0)+1;const l=s.l,P=fxBP(g),K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,sw=g.sw||((x,y)=>[x,y]),F=FXS.B_lodes;
  if(s.age<=dt*1.01||s.x==null){Object.assign(s,{x:(g.L+g.R)/2,h:0,vh:0,act:null,at:0,nx:2.4,dir:1,face:1,lk:0,tx:[],pt:[],bang:0,warnT:null,magT:null,zapT:null,repT:null,pinT:null,pol:0,rings:[],psT:null,madT:null,lean:0,land:0,blk:0,bk:2.5,
   car:{lk:0,blk:0,bk:3,sq:0,hz:0,smug:0,rel:0},crane:{a:0,v:0},sign:{a:0,v:0},junk:null,jd:0});s.tgx=s.x;}
  const t=s.age,rim=fxRim(g),spd=p2?1.5:1,cx=(g.L+g.R)/2;s.y=rim;
  /* ---- the intro: he falls out of the sky, lands on the rim with a clang, wobbles and strikes a pose ---- */
  if(!dead&&t<2.6){if(t<.9){const u=t/.9;s.h=(1-u*u)*g.H*.62;s.x=cx;if(s.wh==null){s.wh=1;F.say(s,'WHEEE!',1.1);}}
   else{s.h=0;if(!s.landed){s.landed=1;s.land=.25;if(!RMO)A.shakeJar(6*K,.7);F.puff(s,s.x,rim,22,{c:['#c8a27a','#8a6a4a','#e8d0b0'],v:150,a0:Math.PI,a1:Math.PI,T:.7,gv:200,z:1.5});F.puff(s,s.x+12*P,rim-2*P,6,{c:['#bff4ff','#ffffff'],v:120,T:.35});F.say(s,'CLANG!',1.4,'#ffd43b');s.car.sq=.6;}
    if(t>1.9&&!s.tada){s.tada=1;F.say(s,'TA-DA!',1.2,'#ff6b8a');F.puff(s,s.x,rim-36*P,10,{c:['#ffd43b','#ffffff'],v:90,T:.6});}}}
  /* ---- the rule's beats, as the engine sends them ---- */
  if(s.warnT!=null){s.warnT+=dt;if(s.warnT>.7)s.warnT=null;}
  if(s.magT!=null){s.magT+=dt;if(s.magT>.9)s.magT=null;}
  if(s.zapT!=null){s.zapT+=dt;if(s.zapT>.45)s.zapT=null;}
  if(s.repT!=null){s.repT+=dt;const k=Math.floor(Math.max(0,s.repT-.5)/.45);if(s.repT>.5&&k!==s.rk){s.rk=k;s.rings.push(0);if(!RMO)A.shakeJar(1.6*K,.15);}}
  for(let i=0;i<s.rings.length;i++)s.rings[i]+=dt;s.rings=s.rings.filter(u=>u<.7);
  if(s.pinT!=null){s.pinT+=dt;const u=s.pinT;s.h=u<.35?Math.sin(u/.35*Math.PI/2)*26*P:u<.45?(1-(u-.35)/.1)*26*P:0;
   if(u>=.45&&!s.slm){s.slm=1;s.land=.25;if(!RMO)A.shakeJar(8*K,.6);F.puff(s,s.x,rim,26,{c:['#c8a27a','#8a6a4a','#e8d0b0'],v:170,a0:Math.PI,a1:Math.PI,T:.7,gv:200,z:1.5});F.puff(s,s.x,rim-2*P,10,{c:['#ffffff','#ff6b6b'],v:140,T:.35});F.say(s,SAY.pin[Math.floor(Math.random()*3)],1.4,'#ffd43b');s.car.sq=.8;s.drop=0;}
   if(s.slm&&s.drop!=null)s.drop+=dt;}
  if(s.psT!=null){s.psT+=dt;if(s.psT>1.3)s.psT=null;}
  if(s.madT!=null){s.madT+=dt;const k=Math.floor(s.madT*6);if(k!==s.mk&&k%2===1&&s.madT<1.3){s.mk=k;if(!RMO)A.shakeJar(2*K,.18);F.puff(s,s.x+(k%4<2?-1:1)*5*P,rim-2*P,4,{c:['#c8a27a','#8a6a4a'],v:60,a0:Math.PI,a1:Math.PI,T:.4,gv:120});}
   if(Math.floor(s.madT*5)!==s.stm){s.stm=Math.floor(s.madT*5);F.puff(s,s.x+(s.stm%2?-6:6)*P,rim-40*P,2,{c:['#e6e6f0','#ffffff'],v:20,up:40,T:.8,z:2});}if(s.madT>1.4)s.madT=null;}
  /* ---- idle: he zips about the rim showing off (faster in phase 2) and never sits still ---- */
  const busy=s.warnT!=null||s.magT!=null||s.repT!=null||s.pinT!=null||s.madT!=null||t<2.6||dead||(p2&&s.p2t<1.3);
  if(!busy){s.at+=dt*spd;if(s.act&&s.at>s.act.d)s.act=null;
   if(!s.act&&s.at>s.nx){const r=Math.random(),pick=r<.34?'zip':r<.52?'ollie':r<.7?'raspberry':r<.86?'point':'snicker',w=g.R-g.L;
    s.act={k:pick,d:{zip:.55,ollie:.6,raspberry:1.1,point:1,snicker:1}[pick]/spd*(pick==='zip'?1:spd)};s.at=0;s.nx=(.9+Math.random()*1.6)/spd;
    if(pick==='zip'){let nx2=g.L+w*(.22+Math.random()*.56);if(Math.abs(nx2-s.tgx)<w*.18)nx2=s.tgx>cx?g.L+w*.28:g.R-w*.28;s.tgx=nx2;}
    if(pick==='raspberry')F.say(s,SAY.psst[Math.floor(Math.random()*2)],1);if(pick==='point')F.say(s,SAY.grin[Math.floor(Math.random()*3)],1);if(pick==='snicker')F.say(s,'hehehe',.9);}}
  /* where he wants to be: over the middle of the jar before a slam, otherwise his own spot */
  const side=d=>d>0?g.R-26*P:g.L+26*P;
  if(s.warnT!=null&&s.wmv==='pin')s.tgx=cx; /* he lines up over the middle of the jar for the slam */
  const kx=s.warnT!=null?14:s.act&&s.act.k==='zip'?9*spd:4;const ox=s.x;if(!(t<.9)&&!dead)s.x=ez(s.x,s.tgx,kx,dt);const vx=(s.x-ox)/Math.max(dt,1e-3);s.lean=ez(s.lean,cl(vx/(160*K),-1,1)*2.4,10,dt);
  if(Math.abs(vx)>40*K&&!dead){s.face=Math.sign(vx);if(Math.random()<dt*30)F.puff(s,s.x-Math.sign(vx)*10*P,rim-2*P,1,{c:['#c8a27a','#8a6a4a'],v:30,a0:Math.PI,a1:Math.PI,T:.35,gv:60});}
  else if(!dead){const hx=l.hx!=null?sw(l.hx,0)[0]:cx;if(Math.abs(hx-s.x)>30*K)s.face=Math.sign(hx-s.x);}
  /* the ollie: a little hop, board tipping up then down */
  if(s.act&&s.act.k==='ollie'){const u=s.at/s.act.d;s.h=Math.sin(Math.PI*u)*14*P;s.bang=u<.5?18:-10*(1-u)*2;if(u>.92&&!s.ol){s.ol=1;F.puff(s,s.x,rim,6,{c:['#c8a27a','#8a6a4a'],v:70,a0:Math.PI,a1:Math.PI,T:.35,gv:120});}}else if(t>=.9&&!dead){s.h=ez(s.h,0,18,dt);s.bang=0;s.ol=0;}
  /* his eyes follow your held fruit */
  {const hx=l.hx!=null?sw(l.hx,0)[0]:cx,hy=l.hy!=null?l.hy:rim;s.lk=ez(s.lk,cl((hx-s.x)/(g.W*.3),-1,1),6,dt);s.lky=cl((hy-(rim-26*P))/(g.H*.2),-1,1);}
  if(s.bk>0)s.bk-=dt;else{s.blk=.12;s.bk=1.8+Math.random()*2.4;}if(s.blk>0)s.blk-=dt;if(s.land>0)s.land-=dt;
  /* ---- phase 2: he heats up, the magnet glows white-hot, he gets smug ---- */
  if(p2&&!dead){if(s.p2t<dt*1.5){F.say(s,'!!',1.3,'#ff6b6b');}if(s.p2t>.6&&!s.p2s){s.p2s=1;if(!RMO)A.shakeJar(4*K,.5);F.puff(s,s.x,rim-20*P,24,{c:['#ffd43b','#ff7b2a','#fff6d8'],v:170,T:.7});F.say(s,'HEH HEH',1.2,'#ffd43b');}}
  /* ---- beaten: his magnet flips under him and flings him off, tumbling; it clatters down on the rim ---- */
  if(dead){const d=s.dnt;if(d<.5){s.h=Math.sin(d*40)*P*.5;if(!s.d0){s.d0=1;F.say(s,'UH OH',1,'#ffffff');}}
   else{if(!s.fl){s.fl=1;s.fx0=s.x;s.fdir=s.x>cx?1:-1;if(!RMO)A.shakeJar(5*K,.5);F.puff(s,s.x,rim-4*P,26,{c:['#bff4ff','#4cc9f0','#ffffff'],v:200,T:.6});F.say(s,'WAAAAH!',1.4,'#ffffff');}
    const u=d-.5;s.x=s.fx0+s.fdir*u*150*K;s.h=u*420*K-u*u*180*K;s.rot=u*720*s.fdir;}
   s.mag=d<.5?null:{x:s.fx0,y:rim,h:Math.max(0,(d<.9?(.9-d)*80*K:0)),bounce:d};}
  /* ---- the scrapyard reacts ---- */
  const car=s.car,pulling=s.repT!=null||(s.pinT!=null&&s.slm),wd=0;
  car.lk=ez(car.lk,cl((s.x-(g.W-30*P))/(g.W*.4),-1,1),3,dt);if(car.bk>0)car.bk-=dt;else{car.blk=.14;car.bk=2.2+Math.random()*3;}if(car.blk>0)car.blk-=dt;
  car.sq=Math.max(car.sq-dt,pulling?.1:0);car.smug=s.madT!=null?1:Math.max(0,car.smug-dt*2);car.rel=dead&&s.dnt>1.2?Math.min(1,car.rel+dt):car.rel;car.hz+=dt;
  for(const q of[s.crane,s.sign]){const tgt=wd*.55+(q===s.crane?Math.sin(t*.8)*.08:Math.sin(t*1.3)*.05);q.v+=((tgt-q.a)*30-q.v*3)*dt;q.a+=q.v*dt;}
  if(!s.junk){s.junk=[];const n=7;for(let i=0;i<n;i++)s.junk.push({x:.08+.84*i/(n-1)+(Math.random()-.5)*.05,v:0,k:i%4,clk:0});}
  for(const j of s.junk){if(s.pol>0)j.v+=(.5-j.x)*1.1*dt;else if(s.pol<0&&s.repT>.5)j.v+=Math.sign(j.x-.5||1)*1.2*dt;if(s.pinT!=null&&s.slm)j.v=0;j.v*=Math.pow(.2,dt);j.x+=j.v*dt;const lo=.04+j.k*.012,hi=.96-j.k*.012;if(j.x<lo||j.x>hi){if(Math.abs(j.v)>.08&&j.clk<=0){j.clk=2;s.tx.push({s:'CLANK',t:0,big:.7,col:'#e8d0b0',x:g.W*cl(j.x,.1,.9),y:rim-6*P});}j.x=cl(j.x,lo,hi);j.v*=-.3;}if(j.clk>0)j.clk-=dt;}
  /* text and puffs */
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<1.1);
  for(const q of s.pt){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.gv*dt;q.vx*=Math.pow(.3,dt);}s.pt=s.pt.filter(q=>q.t<q.T);},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null)return;const F=FXS.B_lodes;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  if(n==='lwarn'){s.wmv=o.mv;s.warnT=0;s.act=null;F.say(s,pick(SAY['w'+o.mv]),1,o.mv==='rep'?'#8fa8ff':o.mv==='mag'?'#ff6b6b':'#ffd43b');}
  if(n==='lmag'){s.magT=0;s.zapT=0;s.warnT=null;s.pol=1;F.say(s,pick(SAY.mag),1.2,'#ff6b6b');if(!RMO)A.shakeJar(2*(g.K||1),.2);}
  if(n==='lrep'){s.repT=0;s.rk=-1;s.warnT=null;s.pol=-1;s.zapT=0;s.car.sq=.7;F.say(s,pick(SAY.rep),1.3,'#8fa8ff');}
  if(n==='lrend'){s.pol=0;if(s.repT!=null){s.repT=null;if(s.madT==null){s.psT=0;F.say(s,'PFFT!',1.1);}}}
  if(n==='lpin'){s.pinT=0;s.slm=0;s.drop=null;s.warnT=null;}
  if(n==='lpend'){if(s.pinT!=null){s.pinT=null;s.slm=0;F.say(s,'FINE...',1,'#e8d0b0');F.puff(s,s.x,fxRim(g),8,{c:['#c9c9d6','#ffffff'],v:80,a0:Math.PI,a1:Math.PI,T:.4,gv:100});if(s.madT==null)s.psT=0;}}
  if(n==='lbig'){s.madT=0;s.psT=null;s.mk=-1;F.say(s,SAY.mad[Math.floor(Math.random()*3)],1.3,'#ff6b6b');}},
 /* his pose right now: the options for LDS.imp, and which way he faces */
 now(s){const p2=s.p2t!=null,dead=s.dnt!=null,t=s.age,b8=Math.floor(t*8),lk=[Math.round(s.lk*2)/2*s.face,Math.round((s.lky||0)*2)/2],hot=p2?1:0,P2=p2?1:0,f=b8%2,ln=Math.round(s.lean*s.face);
  const O=(o)=>Object.assign({hot,p2:P2,f,glow:s.pol?.4:0,pol:s.pol||0},o); /* while fruit are charged his magnet crackles that colour */
  if(dead){const d=s.dnt;if(d<.5)return{o:O({emo:'shock',arms:f?'flail1':'flail0',legs:'air',board:'flip',look:[0,-1]}),dir:s.face};return{o:{emo:'dizzy',arms:f?'flail1':'flail0',legs:'air',board:null,hl:1.15,hair:[f?.5:-.5,-1],rot:Math.round(((s.rot||0)%360+360)%360/45)*45,f:0},dir:s.fdir};}
  if(t<.9)return{o:O({emo:'excited',arms:f?'shock':'tada',legs:'tuck',hair:[0,-1],hl:1.35}),dir:1};
  if(t<1.15)return{o:O({emo:'shock',arms:'shock',legs:'crouch',look:[0,-1]}),dir:1};
  if(t<1.9){const w=Math.floor((t-1.15)*9)%2;return{o:O({emo:'grin',arms:w?'wind1':'wind0',lean:w?1.5:-1.5,look:[w?1:-1,0]}),dir:1};}
  if(t<2.6)return{o:O({emo:'smug',arms:'tada'}),dir:1};
  if(p2&&s.p2t<1.3){if(s.p2t<.6)return{o:{emo:'shock',arms:'shock',hot:Math.round(s.p2t/.6*4)/4,p2:0,f},dir:s.face};return{o:O({emo:'smug',arms:'tada',hl:1.2}),dir:s.face};}
  if(s.pinT!=null){const u=s.pinT;
   if(u<.35)return{o:O({emo:'angry',arms:'up2',board:'up',glow:1,legs:'tuck',hair:[0,1],hl:.9}),dir:s.face}; /* the leap, magnet overhead */
   if(u<.45)return{o:O({emo:'angry',arms:'up2',board:'up',glow:1,legs:'air',hair:[0,-1],hl:1.3}),dir:s.face}; /* coming down hard */
   if(u<.85)return{o:O({emo:'strain',arms:f?'fists1':'fists0',board:'flip',glow:1,legs:'crouch'}),dir:s.face}; /* the slam: poles jammed into the rim */
   if(s.madT!=null)return{o:O({emo:'angry',arms:f?'fists1':'fists0',board:'flip',glow:1,legs:f?'stomp':'crouch'}),dir:s.face};
   return{o:O({emo:Math.floor(t*2)%4===3?'snicker':'smug',arms:'hips',board:'flip',glow:.5,legs:f&&Math.floor(t*2)%3===0?'stomp':'crouch',look:lk}),dir:s.face};} /* he stands on it, pressing the jar down */
  if(s.repT!=null){const u=s.repT;
   if(u<.5){const k=Math.min(3,Math.floor(u/.125));return{o:O({emo:k<2?'excited':'grin',arms:k%2?'up2':'up',board:'up',bspin:k*60,glow:1,pol:k<2?1:-1,hair:[0,-1],hl:1.2}),dir:s.face};} /* the flip: he spins the magnet over his head and it turns blue */
   if(s.madT!=null)return{o:O({emo:'angry',arms:f?'up':'up2',board:'up',glow:1,pol:-1,legs:f?'stomp':'ride',hair:[.3,-1],hl:1.3}),dir:s.face};
   return{o:O({emo:Math.floor(t*4)%3===0?'strain':'excited',arms:f?'up':'up2',board:'up',glow:1,pol:-1,hair:[.3,-1],hl:1.3}),dir:s.face};}
  if(s.magT!=null){const u=s.magT;return{o:O({emo:u<.45?'snicker':'grin',arms:u<.45?'up':'point',board:u<.45?'up':'ride',glow:1,pol:1,look:lk}),dir:s.face};} /* the zap */
  if(s.madT!=null)return{o:O({emo:'angry',arms:f?'fists1':'fists0',legs:f?'stomp':'ride'}),dir:s.face};
  if(s.warnT!=null){const pl=s.wmv==='pin'?0:1;return{o:O({emo:'excited',arms:'up',board:'up',glow:.5,pol:pl,hair:[0,-1],hl:1.1}),dir:s.face};}
  if(s.psT!=null)return{o:O({emo:'raspberry',arms:'hips',lean:2,look:lk}),dir:s.face};
  const a=s.act&&s.act.k;
  if(a==='ollie')return{o:O({emo:'excited',arms:'tada',legs:'air',bang:s.bang>0?16:0}),dir:s.face};
  if(a==='raspberry')return{o:O({emo:'raspberry',arms:'hips',lean:2,look:lk}),dir:s.face};
  if(a==='point')return{o:O({emo:f?'snicker':'grin',arms:'point',look:lk}),dir:s.face};
  if(a==='snicker')return{o:O({emo:'snicker',arms:'cover'}),dir:s.face};
  if(a==='zip'&&Math.abs(ln)>=1)return{o:O({emo:'grin',arms:'shrug',lean:2,hair:[-1,-.6]}),dir:s.face};
  return{o:O({emo:p2?'smug':'grin',arms:'hips',look:lk,blink:s.blk>0?1:0}),dir:s.face};},
 /* ---- the scrapyard at dusk: one cached picture (wider than the jar, the zoom shows its sides), then the pieces with a life of their own ----
    Everything is laid out in boss cells from the rim up: k(i,j,col) i = cells from the jar's left edge, j = rows above the rim */
 CR:[['#6fa8c8','#3e7a9e','#28556f','#183648'],['#d0d468','#98a038','#686e26','#3e4218'],['#e88a4c','#b85a30','#80381f','#4c2014'],['#e8e0d0','#b4a898','#7c7068','#484040'],['#e05a5a','#a83038','#701e2a','#44121e'],['#7cc08a','#4a8c5e','#305e40','#1c3a28']],
 yard(g){const P=fxBP(g),pc=Math.ceil(fxPad(g,Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),g.H/(((typeof BSKYB!=='undefined'&&BSKYB.lodes)||.85)*g.W+g.H-(g.l0!=null?g.l0:g.top))))/P),key='ldY2|'+g.W+'|'+g.H+'|'+P+(pc?'|'+pc:'');if(FXSC[key])return FXSC[key];const F=FXS.B_lodes,WC=Math.ceil(g.W/P),XE=-Math.ceil(WC*.45),X0=XE-pc,X1=WC-X0,HT=96,cv=document.createElement('canvas');cv.width=(X1-X0)*P;cv.height=(HT+3)*P;const x=cv.getContext('2d');cv._x0=X0*P;cv._h=HT*P;
  const k=(i,j,col)=>{x.fillStyle=col;x.fillRect((Math.round(i)-X0)*P,(HT-1-Math.round(j))*P,P,P);},R=(i,j,w,h,col)=>{for(let b=0;b<h;b++)for(let a=0;a<w;a++){const c=typeof col==='function'?col(a,b):col;if(c)k(i+a,j+h-1-b,c);}},h1=(a,b)=>fhs(a+71,b+13),K0='#1f1428';
  /* the far skyline: a refinery and stacks in two flat hazy planes */
  for(let i=X0;i<X1;i++){const b=Math.floor(i/9),t=22+Math.floor(h1(b,1)*13)+(Math.abs(i-WC/2)>WC*.36?8:0),e=((i%9)+9)%9;for(let j=0;j<t;j++)k(i,j,j===t-1&&e?'#d8764e':'#c0624a');if(e===4&&h1(b,2)>.55)for(let j=t;j<t+7;j++)k(i,j,'#c0624a');}
  for(let i=X0;i<X1;i++){const b=Math.floor((i+4)/7),t=12+Math.floor(h1(b,5)*10)+(Math.abs(i-WC/2)>WC*.3?9:0),e=(((i+4)%7)+7)%7;for(let j=0;j<t;j++)k(i,j,j===t-1&&e?'#a84c48':(j<8&&FBY[(j&3)*4+(i&3)]/16>j/8)?'#b45a4a':'#8c3c46');}
  /* one crushed car: a flat bale of bodywork, a strip of smashed window, a wheel arch, crumpled ends */
  const bale=(i,j,w,n)=>{const C=F.CR[Math.floor(h1(n,3)*6)],d=h1(n,4)>.5?1:0;R(i,j,w,6,(a,b)=>{if((a===0||a===w-1)&&(b===0||b===5))return null;if(a===0||a===w-1||b===0||b===5)return K0;if(b===1)return a%7===3?C[1]:C[0];if(b===4)return C[3];
     const wa=d?a:w-1-a;if(wa>2&&wa<w*.45&&b===2)return a%3===0?'#c8d8e0':'#3c4a62';if(wa>w*.62&&wa<w*.62+3.5&&b>2)return b===3&&wa<w*.62+2.5?'#7a7488':'#241c2c';if(h1(a+n*9,b+n)>.86)return C[2];if(wa===Math.floor(w*.5))return C[3];return b===2?C[1]:C[2+(a+b&1?-1:0)];});};
  const stack=(i,j,w,n,sd)=>{for(let q=0;q<n;q++)bale(i+Math.round((h1(q,sd)-.5)*3),j+q*5,w,q+sd*7);};
  /* things in the heaps, as small grids */
  const T={tyre:['..kkkk..','.kaabbk.','kabkkbck','kbk..kck','kbk..kck','kbbkkcck','.kbccck.','..kkkk..'],fridge:['kkkkkkk','kwwwwsk','kwwwksk','kssssdk','kwwwwsk','kwwwksk','kwwwksk','kwwwwsk','kssssdk','kkkkkkk'],washer:['kkkkkkkk','kwkwwrsk','kssssssk','kwkkkksk','kkeffeks','kkfeegks','kwkkkksk','kssssddk','kkkkkkkk'],spring:['.kkkkk.','kmnnnok','.kkkkk.','kmnnnok','.kkkkk.','kmnnnok','.kkkkk.'],pipe:['kkkk......','kmnok.....','kkmnok....','..kmnok...','...kmnok..','....kmnok.','.....kmnok','......kkkk'],door:['..kkkkkk','.keeffuk','keefffuk','ktttttuk','ktuutkuk','kttttttk','kvvvvvvk','kkkkkkkk'],tv:['k....k..','.k..k...','kkkkkkkk','kykkkkyk','kkeffkrk','kkfffkyk','kykkkkvk','kkkkkkkk']},
   PL={k:K0,a:'#8a8298',b:'#544c62',c:'#342c40',w:'#f4ecdc',s:'#c4b8ac',d:'#8c8078',r:'#e63946',e:'#a8d0e0',f:'#4a7088',g:'#30506a',m:'#dcd8ec',n:'#9a94ac',o:'#5e586e',t:'#98a038',u:'#686e26',v:'#3e4218',y:'#c88a4c'};
  const put=(n,i,j)=>{const G=T[n];G.forEach((row,b)=>{for(let a=0;a<row.length;a++)if(row[a]!=='.')k(i+a,j+G.length-1-b,PL[row[a]]);});};
  /* a junk heap: a mound of plates with a lit rim, wide at the foot */
  const heap=(cx,w,h,n)=>{for(let j=h-1;j>=0;j--){const u=j/h,hw=Math.round(w*Math.sqrt(1-Math.pow(u,1.5))+(h1(j>>1,n)-.5)*3);for(let i=-hw;i<=hw;i++){const pl=Math.floor((i+j*2+n*3)/5),C=F.CR[Math.floor(h1(pl,(j>>2)+n)*6)],ed=Math.abs(i)===hw||j===h-1;k(cx+i,j,ed?K0:j%4===3?C[2]:((i+j*2+n*3)%5+5)%5===0?K0:i<-hw*.2?C[2]:C[3]);}}};
  /* the crane: a yellow lattice tower on the left, its jib over the yard */
  {const i0=Math.round(WC*.1),Y=['#ffd85a','#e8a024','#a8681a'];for(let j=0;j<58;j++){k(i0-1,j,K0);k(i0,j,Y[0]);k(i0+5,j,Y[2]);k(i0+6,j,K0);const q=j%8,a=q<4?q:7-q;k(i0+1+a,j,Y[1]);if(j%8===0)R(i0+1,j,4,1,Y[1]);}
   R(i0-7,58,Math.round(WC*.36)+7,1,K0);R(i0-7,59,Math.round(WC*.36)+7,1,Y[1]);for(let i=i0-7;i<i0+WC*.36;i++){const q=((i%6)+6)%6;k(i,60+(q<3?q:5-q),Y[2]);}R(i0-7,63,Math.round(WC*.36)+7,1,Y[0]);R(i0-7,64,Math.round(WC*.36)+7,1,K0);R(i0-10,55,6,6,(a,b)=>a===0||b===0||a===5||b===5?K0:b===1?'#9a94ac':'#5e586e');
   R(i0-2,50,10,8,(a,b)=>a===0||b===0||a===9||b===7?K0:b===1?Y[0]:a>1&&a<8&&b>1&&b<5?(a+b===6?'#e8f6fa':'#6fa8c8'):Y[1]);}
  /* the stacks: tall at the sides, the middle left open to the sky so he stands out */
  /* landscape: the yard goes on, rows of stacks of every height and heaps between them */for(let d=2,q=0;d<pc;d+=19,q++)for(const sd of[0,1]){const w=16+q%2*2,n=3+Math.floor(h1(q,sd+51)*6);stack(sd?WC-XE+d:XE-d-w,0,w,n,11+q*2+sd);if((q+sd)%3===1){heap(sd?WC-XE+d+12:XE-d-6,13+q%3*2,13,21+q+sd);put(['tyre','washer','spring','tv'][(q+sd)%4],(sd?WC-XE+d+9:XE-d-10),13+q%3*2-2);}}
  stack(XE+1,0,17,8,1);stack(XE+19,0,16,6,2);stack(-13,0,15,5,3);stack(WC+3,0,17,7,4);stack(WC+22,0,17,8,5);stack(WC-34,0,34,4,6);
  heap(Math.round(WC*.03),13,17,1);heap(Math.round(WC*.63),13,9,3);heap(WC+13,14,18,4);heap(XE+17,15,14,5);
  put('fridge',Math.round(WC*.03)-9,12);put('washer',Math.round(WC*.03)+3,10);put('tyre',Math.round(WC*.03)-4,17);put('tv',Math.round(WC*.63)-3,8);put('tyre',WC+14,16);put('door',WC+4,14);put('pipe',Math.round(WC*.63)+6,4);put('spring',XE+10,12);put('fridge',XE+20,11);
  /* the fence along the rim: posts, wire drawn as a clean diamond net, a barbed top */
  for(let i=X0;i<X1;i++){for(let j=1;j<12;j++){const a=((i+j)%6+6)%6,b=((i-j)%6+6)%6;if(a===0||b===0)k(i,j,'#6e5a70');}k(i,12,'#b8a0a8');if(((i%5)+5)%5===0){k(i,13,'#b8a0a8');k(i+1,14,'#6e5a70');k(i-1,14,'#6e5a70');}if(((i%22)+22)%22===0){for(let j=0;j<16;j++){k(i,j,'#d8c4c0');k(i+1,j,'#7a6474');k(i-1,j,K0);k(i+2,j,K0);}R(i-1,16,4,1,K0);}}
  /* the ground: packed dirt with a lit edge, oil and grit */
  for(let i=X0;i<X1;i++)for(let j=-3;j<3;j++)k(i,j,j===2?(h1(i>>1,9)>.3?'#a8684c':'#7a4840'):j===1?'#7a4840':h1(i>>1,j+20)>.85?'#7a4840':'#4c2c34');
  for(let n=0;n<(pc?30:9);n++){const i=X0+Math.floor(h1(n,31)*(X1-X0));R(i,0,9,1,'#241a30');R(i+2,0,4,1,'#5a4a80');}
  /* tyres half sunk along the fence */
  for(const i of[Math.round(WC*.2),Math.round(WC*.46),Math.round(WC*.78),-16,WC+10])put('tyre',i,1);
  return FXSC[key]=cv;},
 /* Old Rusty: the junk car on the right-hand stack, his front to us. Two headlights for eyes, the grille for a mouth. A whole new cell map for each face, cached */
 rust(o){const F=FXS.B_lodes,ky=JSON.stringify(o),M0=F.RM||(F.RM={});if(M0[ky])return M0[ky];const m=new Map(),S=(i,j,c)=>m.set(i+','+j,c),R=(i,j,w,h,c)=>{for(let b=0;b<h;b++)for(let a=0;a<w;a++){const q=typeof c==='function'?c(a,b):c;if(q)S(i+a,j+b,q);}},C=['#ffb070','#d8703a','#a04a26','#64301e'],K='#24161e';
  /* roof, windscreen with a crack, pillars */
  R(-8,-20,17,2,(a,b)=>b?C[1]:a>1&&a<15?C[0]:null);for(let j=0;j<5;j++){const w=8+Math.floor(j*.8);for(let i=-w;i<=w;i++)S(i,-18+j,Math.abs(i)>=w-1?C[i<0?0:2]:(i+j*2+30)%11<2?'#b8dcea':j<2?'#5c8aa4':'#3a5a74');}
  for(const[i,j]of[[3,-18],[4,-17],[3,-16],[5,-16],[2,-15],[6,-15],[4,-14]])S(i,j,'#e8f6fa');
  /* bonnet, wings, the face plate */
  R(-12,-13,25,3,(a,b)=>b===0?(a>0&&a<24?C[0]:null):a===8||a===16?C[2]:C[1]);R(-13,-10,27,8,(a,b)=>a===0||a===26?C[3]:b===7?C[2]:C[1]);
  for(const[i,j]of[[-12,-6],[-11,-5],[-12,-5],[11,-9],[12,-9],[12,-8],[4,-12],[5,-12],[5,-11],[-6,-11],[-1,-10],[0,-10]])S(i,j,C[3]);for(const[i,j]of[[-11,-4],[11,-8],[6,-12],[-5,-11]])S(i,j,'#c8a090');
  /* the headlights */
  for(const e of[-8,8]){for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=i*i+j*j;if(d<=17)S(e+i,-7+j,d>9.5?(i+j<0?'#f4eefa':'#8a8298'):'#fff2c0');}
   if(o.shut||o.happy){for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<=9.5)S(e+i,-7+j,j<0?C[1]:C[2]);for(let i=-3;i<=3;i++)S(e+i,-7+(o.happy?(Math.abs(i)<2?-1:Math.abs(i)<3?0:1):1),K);}
   else{const px=e+o.lk,py=-7+(o.dn||0);R(px-1,py-1,3,3,K);S(px-1,py-1,'#ffffff');if(o.sq)for(let i=-3;i<=3;i++){S(e+i,-10,C[2]);S(e+i,-9,Math.abs(i)<3?C[2]:C[2]);S(e+i,-8,K);}
    if(o.smug)for(let i=-3;i<=3;i++){S(e+i,-10,C[1]);S(e+i,-9,C[1]);S(e+i,-8,K);}}
   if(o.hz){for(const j of[-2,-1,0])S(e<0?-13:13,-7+j,'#ffd43b');S(e<0?-14:14,-7,'#fff2a8');}}
  /* the grille */
  R(-4,-5,9,1,'#e8e0f0');R(-4,-1,9,1,'#8a8298');R(-4,-4,9,3,(a,b)=>a%2?'#24161e':'#c4bcd4');S(-5,-3,'#8a8298');S(5,-3,'#8a8298');
  if(o.m==='grim'){R(-4,-4,9,3,(a,b)=>b===1?K:'#f4ecdc');for(let a=0;a<9;a+=2){S(-4+a,-4,'#c4bcd4');S(-4+a,-2,'#c4bcd4');}}
  if(o.m==='smile'){R(-4,-5,9,5,C[1]);for(let i=-5;i<=5;i++){const y=-2-(Math.abs(i)>3?2:Math.abs(i)>1?1:0);S(i,y,K);S(i,y-1,Math.abs(i)<5?'#f4ecdc':K);}}
  if(o.m==='smirk'){R(-4,-5,9,5,C[1]);for(let i=-4;i<=5;i++){const y=-2-(i>3?2:i>1?1:0);S(i,y,K);if(i>-3)S(i,y-1,'#f4ecdc');}}
  /* the bumper hangs at one end, a plate, a bald tyre each side */
  for(let i=-14;i<=14;i++){const d=i>8?1:0;S(i,0+d,'#f4eefa');S(i,1+d,'#a8a0b8');S(i,2+d,'#6e6680');}R(-3,0,7,3,(a,b)=>b===1&&a%2?'#64301e':'#ffe08a');
  for(const e of[-11,8])R(e,3,4,3,(a,b)=>b===2?'#241c2c':a%2?'#544c62':'#342c40');
  S(-10,-19,'#8a8298');S(-10,-20,'#8a8298');S(-11,-21,'#8a8298');S(-11,-22,'#8a8298');S(-12,-23,'#8a8298');S(-12,-24,'#e63946'); /* a bent aerial with a red ball */
  return M0[ky]=m;},
 car(c,g,s,t){const P=fxBP(g),q=s.car,dead=s.dnt!=null,sq=q.sq>0,o={lk:Math.round(q.lk*1.4),dn:q.smug?1:0,m:sq?'grim':q.smug?'smirk':q.rel>.3?'smile':'flat'};if(q.rel>.6)o.happy=1;else if(q.blk>0&&!sq)o.shut=1;else if(sq)o.sq=1;else if(q.smug)o.smug=1;if(s.p2t!=null&&!dead&&Math.floor(q.hz*3)%2===0)o.hz=1;
  const WC=Math.ceil(g.W/P),x=(WC-17)*P+(sq&&!RMO?(Math.floor(t*16)%2?P:0):0),y=fxRim(g)-26*P;FXS.B_lodes.blit(c,g,'car',FXS.B_lodes.rust(o),x,y);},
 /* the NO MAGNETS sign, swinging from one hook: five drawn angles on half cells, its lettering in the picture */
 SG:['.###...###..','.#..#.#...#.','.#..#.#...#.','.#..#.#...#.','.#..#..###..'],SM:['#...#..##...###.#..#.###.###..###','##.##.#..#.#....##.#.#....#..#...','#.#.#.####.#.##.#.##.##...#...##.','#...#.#..#.#..#.#..#.#....#.....#','#...#.#..#..###.#..#.###..#..###.'],
 sign(c,g,s){const P=fxBP(g),h=P/2,a=Math.max(-2,Math.min(2,Math.round(s.sign.a*7))),F=FXS.B_lodes,k='ldS'+a+'|'+P;let cv=FXSC[k];if(!cv){const W=39,H=19;cv=document.createElement('canvas');cv.width=(W+4)*h;cv.height=(H+14)*h;const x=cv.getContext('2d'),dt=(i,j,col)=>{x.fillStyle=col;x.fillRect(i*h,(j+Math.round(i*a*.12)+5)*h,h,h);};
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){const e=i===0||j===0||i===W-1||j===H-1;dt(i,j,e?'#24161e':i===1||j===1?'#fff6dc':i===W-2||j===H-2?'#a88e64':fhs(i>>1,j+3)>.94?'#c89a68':'#ecd8a4');}
   F.SG.forEach((r,b)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')dt(12+i,3+b,'#c4242c');});F.SM.forEach((r,b)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')dt(3+i,11+b,'#c4242c');});for(const i of[2,W-3])dt(i,2,'#6e6680');FXSC[k]=cv;}
  const x=fq(g.W*.02,P),y=fq(fxRim(g)-20*P,P);c.fillStyle='#24161e';c.fillRect(x+P,y-P,P,2*P);c.drawImage(cv,x,y-2*P);},
 bg(c,g,s,t){if(!s.l||!s.crane)return;const P=fxBP(g),rim=fq(fxRim(g),P),F=FXS.B_lodes,cv=F.yard(g),u=s.p*(s.dnt!=null?Math.max(0,Math.min(1,(2.6-s.dnt)/.9)):Math.min(1,s.age/.5));if(u<=0)return;c.save();c.globalAlpha=Math.ceil(u*4)/4;c.drawImage(cv,cv._x0,rim-cv._h);
  /* phase 2: the sky and the yard redden, in steps */
  if(s.p2t!=null){c.fillStyle='rgba(230,40,30,'+(Math.ceil(Math.min(1,s.p2t)*4)/4*.2)+')';c.fillRect(-4*g.W,-g.H,9*g.W,g.H+rim+3*P);}
  /* the crane's electromagnet on its chain: it takes the colour of his trick and swings */
  {const ax=fq(g.W*.1+27*P,P),ay=rim-58*P,L=14,a=s.crane.a,B=(i,j,w,h,col)=>{c.fillStyle=col;c.fillRect(ax+i*P,ay+j*P,w*P,h*P);};let ex=0;for(let j=0;j<L;j++){ex=Math.round(Math.sin(a)*j);B(ex,j,1,1,j%2?'#9a94ac':'#544c62');}
   const on=s.pol||(s.pinT!=null?2:0)||(s.warnT!=null?(s.wmv==='mag'?1:s.wmv==='rep'?-1:2):0),q=on===1?['#ffb0b0','#e63946','#a02030']:on===-1?['#d6e0ff','#4c6ef5','#2b3fb0']:on===2?['#fff6c0','#ffd43b','#d08a18']:['#a8a0b8','#6e6680','#4a4258'],fl=on&&Math.floor(t*10)%2;
   B(ex-3,L-1,7,1,'#1f1428');B(ex-2,L,5,1,'#9a94ac');B(ex-7,L+1,15,6,'#1f1428');B(ex-6,L+2,13,1,q[0]);B(ex-6,L+3,13,2,q[1]);B(ex-6,L+5,13,1,q[2]);const nl=on||s.dnt!=null?'#1f1428':['#ff5a5a','#6f8cff','#ffd43b'][s.l.nx||0];B(ex-4,L+3,3,2,'#1f1428');B(ex+2,L+3,3,2,'#1f1428');if(!on){B(ex-4,L+3,2,2,nl);B(ex+3,L+3,2,2,nl);} /* at rest its two lamps show the next trick: red Clump, blue Flip, yellow Slam */
   if(on)for(let i=-6;i<=6;i+=3){const d=fl?1:0;B(ex+i,L+8+d,1,2,q[0]);B(ex+i,L+11+d,1,1,q[1]);}}
  F.sign(c,g,s);F.car(c,g,s,t);
  /* loose junk on the ground: a can, a nut, a spanner, a spring. It slides with his tricks */
  const JG=[['.kkkk.','kwwwsk','krrrdk','krrrdk','kwwwsk','.kkkk.'],['.kkkk.','kmnnok','kn..ok','kmnook','.kkkk.'],['kk....kk','kmkkkkmk','.knnnnk.','kokkkkok','kk....kk'],['.kkkk.','kmnnok','.kkkk.','kmnnok','.kkkk.']],JP={k:'#1f1428',w:'#f4eefa',s:'#a8a0b8',r:'#e63946',d:'#a02030',m:'#f4eefa',n:'#b0a8c0',o:'#6e6680'};
  for(const j of s.junk||[]){const G=JG[j.k],x=fq(g.W*j.x,P)-(G[0].length>>1)*P,y=rim-(G.length+1)*P;G.forEach((r,b)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.'){c.fillStyle=JP[r[i]];c.fillRect(x+i*P,y+b*P,P,P);}});}
  c.restore();},
 /* a filled disc and a one-cell ring on the charm grid (two colours in turning arcs); the cells of each size are worked out once */
 DC:{},px(k,w,h,f){const M=FXS.B_lodes.DC;let cv=M[k];if(!cv){cv=document.createElement('canvas');cv.width=w;cv.height=h;f(cv.getContext('2d'));M[k]=cv;}return cv;}, /* one canvas pixel a cell, scaled up on the grid when drawn: a ring costs one call, not a hundred */
 cell(c,cv,X,Y,P){const s=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(cv,X,Y,cv.width*P,cv.height*P);c.imageSmoothingEnabled=s;},
 disc(c,P,x,y,r,col){const F=FXS.B_lodes,n=Math.round(r/P);if(n<1)return;F.cell(c,F.px('d'+n+col,2*n,2*n,z=>{z.fillStyle=col;for(let j=-n;j<n;j++){const w=Math.round(Math.sqrt(Math.max(0,n*n-(j+.5)*(j+.5))));z.fillRect(n-w,j+n,2*w,1);}}),fq(x,P)-n*P,fq(y,P)-n*P,P);},
 ring(c,P,x,y,r,a,b,ph,w){const F=FXS.B_lodes,n=Math.max(3,Math.round(r/P)),m=n+w,f=a===b?0:(ph%4+4)%4;F.cell(c,F.px('r'+n+'|'+w+a+b+f,2*m,2*m,z=>{for(let j=-m;j<m;j++)for(let i=-m;i<m;i++){const d=Math.hypot(i+.5,j+.5);if(d>n-1&&d<=n-1+w){z.fillStyle=(Math.floor((Math.atan2(j+.5,i+.5)/Math.PI+1)*8)+f)%4===3?b:a;z.fillRect(i+m,j+m,1,1);}}}),fq(x,P)-m*P,fq(y,P)-m*P,P);},
 lock(c,x,y,P){const F=FXS.B_lodes;F.cell(c,F.px('lk',10,13,z=>{const B=(i,j,w,h,k)=>{z.fillStyle=k;z.fillRect(i+5,j+6,w,h);};B(-3,-6,6,1,'#1f1428');B(-4,-5,8,4,'#1f1428');B(-2,-5,4,1,'#e8e0f4');B(-3,-4,1,3,'#e8e0f4');B(2,-4,1,3,'#9a92b0');B(-2,-4,4,3,'#1f1428');B(-5,-1,10,8,'#1f1428');B(-4,0,8,6,'#e8a024');B(-4,0,8,1,'#ffe89a');B(-4,5,8,1,'#a8681a');B(3,1,1,4,'#a8681a');B(-1,1,2,3,'#1f1428');}),x-5*P,y-6*P,P);},
 /* over the fruit: the field lines of his pull, his puffs, and him */
 front(c,g,s,t){if(!s.l)return;const P=fxBP(g),F=FXS.B_lodes,rim=fxRim(g),dead=s.dnt!=null;c.save();c.globalAlpha=s.p;
  /* ---- his magnet game, drawn over the fruit on the charm grid ---- */
  if(!dead){const l=s.l,ch=l.ch||[],pol=l.pol||0,hot=s.p2t!=null,q0=g.P,b8=Math.floor(t*8),col=pol<0?'#4c6ef5':'#e63946',lt=pol<0?'#d6e0ff':'#ffc2c2',dk=pol<0?'#22307a':'#7a1626',
    dot=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(fq(x,q0),fq(y,q0),w*q0,h*q0);};
   if(pol&&ch.length){let mx=0,my=0;for(const q of ch){mx+=q[0];my+=q[1];}mx/=ch.length;my/=ch.length;
    /* Clump: field lines from each charged fruit to the middle, their dashes running inward */
    if(pol>0&&ch.length>1)for(const q of ch){const dx=mx-q[0],dy=my-q[1],d=Math.hypot(dx,dy);if(d<q[2]*1.2)continue;const n=Math.floor(d/q0),bw=Math.min(9*q0,d*.16);for(let k=0;k<n;k++){if(((k-b8*2)%7+7)%7>2)continue;const u=k/n,b=Math.sin(u*Math.PI)*bw;dot(q[0]+dx*u-dy/d*b,q[1]+dy*u+dx/d*b,1,1,((k-b8*2)%7+7)%7?col:'#ffffff');}}
    /* Flip: a wave rolls out of every charged fruit */
    if(pol<0)for(const u of s.rings){const k=u/.7;c.globalAlpha=s.p*(k<.5?.9:k<.8?.6:.3);for(const q of ch)F.ring(c,q0,q[0],q[1],q[2]+(3+k*(hot?17:12))*q0,k<.4?'#ffffff':lt,col,0,k<.5?2:1);}
    c.globalAlpha=s.p;
    for(const q of ch){F.disc(c,q0,q[0],q[1],q[2],pol<0?'rgba(76,110,245,.2)':'rgba(230,57,70,.2)');F.ring(c,q0,q[0],q[1],q[2]+q0,dk,dk,0,1);F.ring(c,q0,q[0],q[1],q[2]+2*q0,col,lt,b8*(pol<0?-1:1),1);}
    for(const q of ch){const x=fq(q[0]+q[2]*.64,q0),y=fq(q[1]-q[2]*.64,q0),B=(i,j,w,h,k)=>{c.fillStyle=k;c.fillRect(x+i*q0,y+j*q0,w*q0,h*q0);};B(-3,-4,7,9,'#1f1428');B(-4,-3,9,7,'#1f1428');B(-2,-3,5,7,col);B(-3,-2,7,5,col);B(-2,-3,5,1,lt);B(-2,0,5,1,'#ffffff');if(pol>0)B(0,-2,1,5,'#ffffff');}}
   /* the bolts from his raised magnet to each fruit he charges: a white core in his colour, a new path every beat */
   if(s.zapT!=null&&s.zapT<.45&&ch.length){const u=s.zapT/.45,oy=fxRim(g)-s.h-43*P,bt=Math.floor(s.zapT*16);if(u<.75||bt%2)for(const q of ch){const ox=s.x+(q[0]<s.x?-1:1)*15*fxBP(g),dx=q[0]-ox,dy=q[1]-oy,d=Math.hypot(dx,dy)||1,n=Math.max(4,Math.floor(d/(11*q0))),pt=[[ox,oy]];for(let k=1;k<n;k++){const v=k/n,jt=(fhs(k*7+bt,Math.round(q[2])+k)-.5)*13*q0;pt.push([ox+dx*v-dy/d*jt,oy+dy*v+dx/d*jt]);}pt.push([q[0],q[1]-q[2]*.5]);
     for(const[w,k]of[[3,col],[1,'#ffffff']])for(let i=1;i<pt.length;i++){const[a,b]=pt[i-1],[e,f]=pt[i],m=Math.max(1,Math.ceil(Math.max(Math.abs(e-a),Math.abs(f-b))/q0));for(let z=0;z<m;z++)dot(a+(e-a)*z/m-(w>1?q0:0),b+(f-b)*z/m,w,1,k);}}}
   /* Slam: the floor turns to an iron plate with a lamp for each drop it still holds, field lines run down, every pinned fruit wears a padlock */
   if(s.pinT!=null&&s.slm){const pf=l.pf||[],u=Math.min(1,(s.drop||0)/.25),bot=fq(g.bot,q0),L=fq(g.L,q0),w=fq(g.R-g.L,q0),cn=Math.round(w/q0);
    c.globalAlpha=s.p*Math.ceil(u*3)/3*.8;for(let k=0;k<7;k++){const x=L+w*(k+.5)/7,sp=22*q0,o=(b8*3*q0+k*9*q0)%sp;for(let y=g.top+o;y<bot-12*q0;y+=sp){dot(x,y,1,5,'#8a82a8');dot(x-q0,y+4*q0,3,1,'#8a82a8');dot(x,y+5*q0,1,1,'#8a82a8');}}
    c.globalAlpha=s.p*Math.ceil(u*3)/3;for(const q of pf)F.disc(c,q0,q[0],q[1],q[2],'rgba(60,54,90,.38)');
    const h=Math.round(5*u);dot(L,bot-h*q0,cn,h,'#4a4458');dot(L,bot-h*q0,cn,1,'#b0a8c4');if(h>3){dot(L,bot-q0,cn,1,'#241c30');for(let i=3;i<cn-2;i+=12)dot(L+i*q0,bot-3*q0,1,1,'#e8e0f4');}
    if(u>=1){const jg=s.lw!=null&&s.lw<.3&&!RMO?(b8*2%2?1:-1):0;for(const q of pf){const x=fq(q[0],q0)+(Math.floor(t*20)%2?jg:0)*q0,y=Math.min(fq(q[1]+Math.min(q[2]*.25,6*q0),q0),bot-13*q0);F.lock(c,x,y,q0);}}
    if(h>3){const m=hot?3:2;for(let i=0;i<m;i++){const x=L+w/2+(i-(m-1)/2)*8*q0;dot(x-2*q0,bot-5*q0,5,5,'#1f1428');dot(x-q0,bot-4*q0,3,3,i<l.n?'#ffd43b':'#4a3a30');if(i<l.n)dot(x-q0,bot-4*q0,1,1,'#fff6d8');}} /* the lamps go on last, never under a lock */
    c.globalAlpha=s.p;}}
  for(const q of s.pt){c.globalAlpha=s.p*Math.max(0,1-q.t/q.T);c.fillStyle=q.c;const z=Math.max(1,Math.round(q.z*(1-q.t/q.T*.5)));c.fillRect(fq(q.x,P),fq(q.y,P),P*z,P*z);}c.globalAlpha=s.p;
  /* speed lines while he falls in or zips */
  if(s.age<.9&&!dead){for(let k=0;k<6;k++){const lx=s.x+(k-2.5)*6*P,ly=rim-s.h-50*P-((k*13+s.age*400)%60)*P;c.fillStyle='#ffffff60';c.fillRect(fq(lx,P),fq(ly,P),P,10*P);}}
  /* the magnet left lying on the rim after he is flung off, still crackling */
  if(s.mag){const m=F.pose({solo:2},1);F.blit(c,g,'mag',m,s.mag.x,s.mag.y-s.mag.h);if(Math.random()<.4){c.fillStyle='#bff4ff';c.fillRect(fq(s.mag.x+(Math.random()-.5)*28*P,P),fq(rim-(3+Math.random()*4)*P,P),P,P);}}
  /* him */
  if(!(dead&&s.dnt>2.6)){const pz=F.now(s),m=F.pose(pz.o,pz.dir);F.blit(c,g,'imp',m,s.x,s.y-s.h+(s.land>0?P:0));}
  c.restore();},
 /* his words float up over everything, HUD included */
 top(c,g,s,t){if(!s.l)return;const P=fxBP(g),rim=fxRim(g);for(const q of s.tx){const u=q.t/1.1,sz=Math.round((18+6*(q.big-1)*2)*(g.K||1)*(u<.12?.6+u/.12*.4:1)),up=s.warnT!=null||s.magT!=null||s.repT!=null||s.zapT!=null,y0=rim-s.h-(up?60:49)*P,yt=(g.sw?g.sw(0,86)[1]:86)+30,sd=y0<yt-6*P,wd=q.s.length*sz*.31,sl=s.x-22*P-2*wd>(g.sw?g.sw(0,0)[0]:0)?-1:1, /* no room over his head on a short screen: the words go beside him, on the left against the sky (Old Rusty has the right) unless he is too near the edge */
   x=q.x!=null?q.x:sd?s.x+sl*(22*P+wd):cl(s.x+q.dx,g.L+50,g.R-50),y=(q.y!=null?q.y:sd?Math.max(yt,rim-s.h-34*P):y0)-u*16;
   c.globalAlpha=s.p*Math.min(1,(1-u)*3);for(const[i,j]of[[-2,0],[2,0],[0,-2],[0,2],[2,2]])T(c,q.s,x+i,y+j,sz,'#1a1420','center',FD);T(c,q.s,x,y,sz,q.col,'center',FD);}c.globalAlpha=1;}
};
})();
/* ---------- The Lodestone's map (art/maps/lode-map.js, 18 Dec 2026): a scrapyard at dusk. A tangerine sky over a skyline of crushed-car stacks, chain-link fencing with barbed wire, junk heaps of tyres, fridges and pipes, a yard crane whose electromagnet swings on its cable, Old Rusty the junk car watching you with its headlight eyes, oil drums, a NO MAGNETS sign swinging on one nail, and a dog kennel.
 The Lodestone and his horseshoe magnet hover at the boss stop, drawn by his own jar scene (FXS.B_lodes) at his true size: a small boss.
 The crane swings, the sign swings and the headlights blink on whole cycles, sparks spit from a cutting torch on a whole 5 s cycle, crows drift and wrap: nothing visibly restarts. ---------- */
if(typeof MPF!=='undefined')MPF.lodes=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,signs,clouds,boss,rock,crate,fence,drift,tufts}=MK;
const C={sky:['#2a1a3a','#3a1e40','#4e2444','#682c44','#843842','#a24a3e','#c0603a','#dc7a3a','#f09a44'],cloud:['#a84a4a','#86384a','#642c46','#4a2440'],
 g1:['#7e6c5c','#6c5c4e','#5a4c42','#4a3e36','#3a302a'],g2:['#74645a','#62544a','#52463e','#423832','#342c28'],g3:['#6a5c52','#584c44','#483e38','#3a322e','#2c2624'],
 oil:['#2a2430','#3a3444','#5a5070'],stone:['#8a8a90','#707078','#585860','#424248','#2c2c32'],path:['#d8c8a4','#c0ae8a','#a49270','#86765a','#665a46'],grav:['#a09080','#7a6c5e','#5a5048'],
 rust:['#d07040','#a8542e','#7e3c22','#562814','#341a0e'],iron:['#9aa0a8','#7a808a','#5a6068','#3e424a','#26282e'],car1:['#5a8aa8','#3e6e8e','#2a5270','#1c3a52'],car2:['#a8b048','#868c34','#626626','#40441a'],
 tyre:['#4a4a52','#34343c','#222228'],fridge:['#e8e4d8','#c8c2b4','#9a9488'],yel:['#ffd43b','#f0a820','#a87010'],red:['#e03c3c','#a82828'],lamp:['#fff6c0','#ffe066','#f0b030'],
 spark:['#fff8c0','#ffc040','#ff7a20'],crow:['#1a1420','#3a3040'],chain:['#8a8e96','#5e626a'],wood:['#8a6a48','#6e543a','#54402e','#3c2e22','#261c16'],cloth:['#e8590c','#c04a0a','#8a3608','#5a2406']};
const sp=sprs();
/* a stack of crushed cars on the skyline */
function stack(G,x,w,n){for(let k=0;k<n;k++){const S=[C.car1,C.car2,C.rust,C.iron][Math.floor(hs(x,k)*4)],y=mT(x+(w>>1))-1-k*3,o=Math.round((hs(k,x)-.5)*3);ob(G);rect(G,x+o,y-2,w,3,(i,j)=>j===0?S[0]:i===0||j===2?S[3]:hs(i+x,k*j)>.85?C.rust[2]:S[1]);ol(G);}}
/* a junk heap: tyres, a fridge, pipe ends and scrap */
function heap(G,x,y,r){const ry=Math.round(r*.9);ob(G);
 /* a mound built from rows of scrap pieces, wide at the base and narrowing to the top */
 for(let row=0;row<ry;row+=2){const hw=Math.round(r*Math.sqrt(1-Math.pow(row/ry,1.6))),Y=y-row;let X=x-hw,k=0;
  while(X<x+hw){const S=[C.rust,C.iron,C.car1,C.rust,C.car2,C.iron][Math.floor(hs(X,row*7+x)*6)],w=Math.min(x+hw-X,2+Math.floor(hs(k,row+y)*4));
   rect(G,X,Y-2,w,3,(q,b2)=>b2===0?S[0]:q===0?S[1]:b2===2?S[3]:S[2]);X+=w;k++;}}
 ol(G);
 /* pipes and a bent rail sticking out at angles */
 ob(G);rope(G,[[x-r*.3,y-ry+1,.6],[x-r*.7,y-ry-4,.5]],C.iron);rope(G,[[x+r*.2,y-ry+1,.6],[x+r*.45,y-ry-4,.5],[x+r*.8,y-ry-5,.5]],C.rust);ol(G);
 /* a tyre on top */
 ob(G);rect(G,x-2,y-ry-1,5,2,(i,j)=>i===0||i===4?C.tyre[2]:j===0?C.tyre[0]:C.tyre[1]);px(G,x,y-ry-1,C.tyre[2]);ol(G);}
function tyres(G,x,y,n){for(let k=0;k<n;k++){ob(G);rect(G,x,y-2-k*2,7,2,(i,j)=>i===0||i===6?C.tyre[2]:j===0?C.tyre[0]:C.tyre[1]);px(G,x+3,y-2-k*2,C.tyre[2]);ol(G);}}
function fridge(G,x,y){ob(G);rect(G,x,y-10,6,11,(i,j)=>i===0?C.fridge[0]:i===5||j===10?C.fridge[2]:j===4?C.fridge[2]:C.fridge[1]);px(G,x+4,y-8,C.iron[3]);px(G,x+4,y-2,C.iron[3]);px(G,x+2,y-1,C.rust[2]);px(G,x+3,y-7,C.rust[1]);ol(G);}
function drum(G,x,y,S){ob(G);rect(G,x,y-6,5,7,(i,j)=>j===0?S[0]:j===2||j===5?S[3]:i===0?S[0]:i===4?S[2]:S[1]);ol(G);}
/* Old Rusty: a junk car on blocks, bonnet to you, headlights are its eyes (drawn live) */
function rusty(G,x,y){ob(G);rect(G,x,y-9,18,4,(i,j)=>j===0?C.rust[0]:i===0||i===17?C.rust[3]:C.rust[1]);rect(G,x+3,y-13,12,4,(i,j)=>j===0?C.rust[0]:i<2||i>9?C.rust[2]:C.iron[3]);
 rect(G,x+5,y-12,8,2,(i,j)=>(i+j)%3===0?C.iron[1]:C.iron[2]);rect(G,x,y-5,18,2,C.iron[2]);rect(G,x+6,y-4,6,1,C.iron[3]);for(let i=0;i<5;i++)px(G,x+6+i,y-5,C.iron[i%2]);
 for(let i=0;i<18;i+=3)if(hs(i,x)>.5)px(G,x+i,y-8,C.rust[3]);ol(G);
 ob(G);rect(G,x+1,y-3,4,3,C.stone[3]);rect(G,x+13,y-3,4,3,C.stone[3]);ol(G);}
/* the crane: a lattice jib on a tower */
function crane(G,x,y){ob(G);for(let j=0;j<30;j++){px(G,x,y-j,C.yel[1]);px(G,x+3,y-j,C.yel[2]);if(j%3===0){px(G,x+1,y-j,C.yel[1]);px(G,x+2,y-j,C.yel[1]);}else px(G,x+1+(j%3===1?0:1),y-j,C.yel[2]);}
 rect(G,x-2,y-34,8,4,(i,j)=>j===0?C.yel[0]:i===0||i===7?C.yel[2]:C.yel[1]);rect(G,x,y-33,3,2,C.iron[3]);
 for(let i=-20;i<6;i++){px(G,x+i,y-35,C.yel[1]);px(G,x+i,y-37,C.yel[i%2?1:2]);if(i%3===0)px(G,x+i,y-36,C.yel[2]);else px(G,x+i,y-36,(i%3===1)?C.yel[1]:null);}
 rect(G,x+3,y-39,4,4,(i,j)=>C.iron[j===0?1:3]);ol(G);}
/* the kennel */
function kennel(G,x,y){ob(G);rect(G,x,y-6,9,7,(i,j)=>i===0?C.wood[1]:i===8?C.wood[3]:j%2?C.wood[2]:C.wood[1]);for(let i=0;i<6;i++){px(G,x+4-i,y-7-Math.min(i,4)+4,null);}
 for(let i=0;i<5;i++){px(G,x+4-i,y-11+i,C.rust[1]);px(G,x+4+i,y-11+i,C.rust[2]);}rect(G,x+3,y-4,3,5,C.wood[4]);ol(G);}
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:70,ly:20,lr:30,la:1.8});stars(G,6,['#6a4a6a','#9a7a9a'],8);
 /* the setting sun behind the stacks */
 ob(G);ball(G,70,24,7,7,[C.lamp[0],C.lamp[1],C.lamp[1],C.lamp[2],C.lamp[2]]);ol(G);
 ridge(G,x=>4+Math.sin(x/7)*.8,[C.rust[3],C.rust[3],C.rust[4],C.rust[4],C.rust[4]],{lit:1,dn:1});
 for(const[x,w,n]of[[2,9,3],[14,8,2],[46,9,4],[58,8,2],[84,10,3]])stack(G,x,w,n);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:5,tint:(x,y,z,col,v,d)=>{const n=hs(Math.floor(x/3),Math.floor(y/2)*7);if(n>.93&&mpd(x,y)>3)return C.grav[1];if(n<.03&&mpd(x,y)>3)return C.grav[2];return null;}});
 wall(G,2,C.stone,{st:'block',moss:[C.rust[2],C.rust[3]]});wall(G,4,C.iron,{st:'plank',moss:[C.rust[1],C.rust[3]]});
 lane(G,{p:C.path,f:['#c8b494','#a89676','#8a7a60','#6c604c','#4e4638'],st:'cobble'});
 /* oil slicks on the ground */
 for(const[x,y,w]of[[38,46,5],[72,92,6],[12,128,5],[70,140,4]]){for(let i=-w;i<=w;i++)for(let j=-1;j<=1;j++){if(Math.abs(i)/w+Math.abs(j)/1.6>1||mpd(x+i,y+j)<3)continue;px(G,x+i,y+j,j<0&&i>-2&&i<2?C.oil[2]:C.oil[(i+j*3)%5===0?1:0]);}}
 /* the top terrace: chain-link fence with barbed wire, the crane, heaps */
 fence(G,0,26,40,C.chain,{skip:x=>x%2===1});fence(G,70,95,42,C.chain,{skip:x=>x%2===1});
 for(let x=0;x<27;x++)if(x%3!==1)px(G,x,36,C.iron[2]);for(let x=70;x<96;x++)if(x%3!==1)px(G,x,38,C.iron[2]);
 crane(G,82,54);heap(G,12,52,9);heap(G,62,50,6);tyres(G,44,44,3);fridge(G,30,50);drum(G,72,54,C.car1);
 /* the middle terrace: Old Rusty, kennel, heaps, drums */
 rusty(G,66,96);kennel(G,8,90);heap(G,30,98,7);tyres(G,88,98,2);drum(G,48,94,C.red.concat(C.rust));drum(G,54,96,C.car2);crate(G,20,98,C.wood,'c');
 /* the floor: scrap */
 heap(G,10,138,9);heap(G,86,128,7);tyres(G,80,152,3);fridge(G,14,154);
 return MK.cv(G);}
function fore(){const G=cg();heap(G,92,162,7);tyres(G,0,160,2);return MK.cv(G);}
const sign=signs({post:C.iron,board:C.rust,cloth:C.cloth,
 orn:G=>{px(G,12,1,C.yel[0]);px(G,13,1,C.iron[1]);px(G,14,1,C.yel[0]);px(G,15,1,C.iron[1]);},
 born:G=>{px(G,16,3,C.iron[0]);px(G,17,4,C.iron[1]);px(G,16,5,C.iron[0]);}});
const lod=boss({id:'B_lodes',box:[12,24,64,58],keep:[[30,42,62,78]],at:[26,85],enc:{k:'drop',dur:1.1,shake:1},lay:['front','top'],n:61,hx:48});
const CROW=[['c...c','.c.c.','..d..'],['.....','ccdcc','.....']];
/* the NO MAGNETS sign: 5 angles */
function nomag(a){return sp('nm'+a,11,9,G=>{ob(G);const o=a-2;for(let i=0;i<9;i++){const dy=Math.round(o*(i-4)*.2);for(let j=0;j<6;j++)px(G,1+i,2+j+dy,j===0||j===5||i===0||i===8?C.red[1]:(j===2||j===3)&&i>1&&i<7&&(i+j)%2===0?C.red[0]:C.fridge[0]);}px(G,5,0,C.iron[1]);px(G,5,1,C.iron[2]);ol(G);});}
MAPS.lodes={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,1.2,0],[1,12,.9,50],[2,18,1.5,20]],C.cloud,sp,'ldc');
  /* the crane's magnet swings on its cable over the top yard, a whole 6 s cycle */
  {const a=Math.sin(t/6*Math.PI*2),mx=Math.round(66+a*5),my=26,kk='lmg';for(let j=17;j<my;j++){const X=Math.round(66+a*5*(j-17)/(my-17));b.push({k:'lcb',x:X,y:j,w:1,h:1,cv:sp('lcb',1,1,G=>px(G,0,0,C.iron[3]))});}
   b.push({k:kk,x:mx-5,y:my,w:11,h:5,cv:sp(kk,11,5,G=>{ob(G);rect(G,4,0,3,1,C.iron[2]);rect(G,0,1,11,3,(i,j)=>j===0?C.iron[0]:i===0||i===10?C.iron[3]:j===2?C.iron[3]:C.iron[1]);rect(G,1,4,9,1,C.rust[2]);px(G,3,2,C.yel[0]);px(G,7,2,C.yel[0]);ol(G);})});}
  /* Old Rusty's headlight eyes look at the path and blink every 5 s */
  {const bl=(t%5)>4.75,lk=Math.round(Math.sin(t/8*Math.PI*2)),kk='rye'+(bl?'b':lk);b.push({k:kk,x:67,y:89,w:16,h:3,bk:1,cv:sp(kk,16,3,G=>{for(const ex of[0,13]){if(bl){px(G,ex,1,C.lamp[2]);px(G,ex+1,1,C.lamp[2]);px(G,ex+2,1,C.lamp[2]);}else{rect(G,ex,0,3,3,C.lamp[0]);px(G,ex+1+lk,1,C.iron[4]);}}})});}
  /* the NO MAGNETS sign swings on its nail */
  {const a=Math.round(2+Math.sin(t/3*Math.PI*2)*2);b.push({k:'nm'+a,x:36,y:84,w:11,h:9,bk:1,cv:nomag(a)});}
  /* sparks from a cutting torch at the heap, bursts on a whole 5 s cycle */
  {const u=t%5;if(u<1.4)for(let i=0;i<7;i++){const q=(u*1.6+i/7)%1,x=Math.round(36+Math.cos(i*1.7)*q*7),y=Math.round(92-q*6+q*q*9),c=q<.4?0:q<.7?1:2,kk='lsp'+c;b.push({k:kk,x,y,w:1,h:1,cv:sp(kk,1,1,G=>px(G,0,0,C.spark[c]))});}}
  /* crows drift and wrap */
  [[3,14,0],[4,30,60]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*3+i)%2,Y=Math.round(y+Math.sin(t*.7+i)*2),kk='lcr'+fr;b.push({k:kk,x,y:Y,w:5,h:3,cv:sp(kk,5,3,G=>grid(CROW[fr],{c:C.crow[0],d:C.crow[1]},G,0,0))});});
  b.push(lod.frame(t));}};
};
/* his sounds: a rising hum before a trick, a crackle for the charge, a falling wobble for the Flip, a whistle down and an iron clang for the Slam, locks clicking open */
Object.assign(SFX,{ldwind(){tone(70,.6,{type:'sawtooth',vol:.07,slide:2.6,attack:.15});tone(140,.55,{type:'triangle',vol:.06,slide:2.2,at:.05});},
 ldzap(){for(let i=0;i<5;i++){noise(.05,{vol:.12-.015*i,type:'bandpass',f:1800+i*500,q:3,at:i*.055});tone(900+(i%2)*500,.05,{type:'square',vol:.04,at:i*.055,slide:.6});}tone(110,.4,{type:'sawtooth',vol:.08,slide:.8});},
 ldflip(){tone(620,.16,{type:'triangle',vol:.12,slide:.4});tone(180,.3,{type:'square',vol:.05,at:.1,slide:2.4});tone(90,.5,{vol:.2,at:.12,slide:.5});noise(.35,{vol:.1,f:2400,f2:300,at:.12});},
 ldleap(){tone(320,.42,{type:'triangle',vol:.1,slide:2.8});},
 ldslam(){noise(.3,{vol:.28,f:700,f2:90});tone(65,.5,{vol:.32,slide:.5});[523,831,1244].forEach((f,i)=>tone(f,.6-.12*i,{type:'square',vol:.035,slide:.985}));},
 ldfree(){[0,.05,.1].forEach((a,i)=>{tone(1100+i*260,.06,{type:'square',vol:.05,at:a});noise(.03,{vol:.07,type:'highpass',f:3500,at:a});});}});
Object.assign(HAP,{ldzap:[12,40,12],ldflip:[20,30,40],ldslam:[70,30,30],ldfree:12});
