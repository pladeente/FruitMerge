/* The Chef: sprite builder (art only, nothing here touches the game). Needs nb-kit.js. Designed by Sarah (sketch: chef-sketch.pdf).
   A skinny, sweaty, clearly French chef who is always one ticket behind. A tall pleated toque, long dark ringlets, a gaunt face with big worried
   eyes and heavy bags, a red neckerchief on a double-breasted white jacket. One hand holds a smoking frying pan over a little gas burner on the
   rim, the other waves a wooden spoon. A rat lives in the hat and sometimes lifts it to peek out.
   Every pose is one whole cell map drawn from its parameters on the boss grid (one cell = fxBP): never squashed, split or rotated at draw time.
   Coordinates: cells, the origin on the rim under the chef's middle, y down.
   API (each returns a baked image {cv,w,h,ax,ay}, cached by its options):
     CHF.pose(o)  the chef. o: eyes 'open'|'wide'|'tired'|'shut'|'squeeze'|'x', look [-1..1,-1..1], brow 'worry'|'high'|'droop'|'knit',
                  mouth 'o'|'wail'|'grit'|'wobble'|'yawn'|'shut'|'smile'|'slack', sweat 0..2, flush 0|1, soot 0|1, frizz 0|1, slump 0..2,
                  hat {lift 0..7, lean -2..2, flop 0|1}, rat null|{pose 'peek'|'sniff'|'grin'|'chew', side -1|1, tw 0|1},
                  armL 'spoon'|'wave1'|'wave2'|'wipe'|'cover'|'clutch'|'pat'|'point'|'limp'|'thumb', armR 'hold'|'toss'|'down'|'limp',
                  pan {food 0|1, char 0|1}, fade 0..1
     CHF.panAt(o) where the pan's middle is for an armR pose and slump: [x,y] cells (smoke and flames start there)
     CHF.stove(o) the little gas burner on the rim. o: glow 0..1, fade
     CHF.rat(o)   the rat on its own (running off at the end). o: fr 0..3, carry 0|1, flip 0|1
     CHF.hat(o)   the toque on its own (knocked off): o: flop 0|1, soot 0|1, fade */
(function(root){
if(typeof NBK==='undefined')return;
const K=NBK,{grid,part,put,has,ell,disc,rect,poly,cap,chain,line,shade,lit,by,bake,memo,mix,ramp}=K;
const C={
 wh:['#4a4462','#7c7696','#aeaac2','#dcd8e6','#f6f4fa','#ffffff'],                /* jacket and toque, cool white */
 sk:['#5a3438','#8e5a54','#bc8670','#dcae92','#f2d0b4'],                           /* pale, a little sickly */
 bag:['#6a4458','#8a6070','#a87e86'],                                             /* the bags under the eyes */
 hr:['#120a0e','#24141a','#3a2226','#583428','#7a4a34'],                           /* dark brown ringlets */
 nk:['#4a0a12','#7a141e','#b4262e','#e04a4a','#ff8a7a'],                           /* the red neckerchief */
 bt:['#2a2434','#4a4458','#8a849c'],                                              /* buttons */
 ir:['#0c0a10','#1a1620','#2c2634','#463e50','#6a6078'],                           /* iron (burner legs) */
 cu:['#3a1408','#6a2a10','#a44a1c','#d8743a','#f6a868','#ffe0b8'],                 /* the copper pan */
 tn:['#2a2a36','#4a4a5c','#76768a','#a6a6b8'],                                    /* its tinned inside */
 wd:['#3e220e','#6a3c18','#9a6228','#c88c44','#ecc078'],                           /* wooden spoon */
 rt:['#241a18','#4a3830','#76604c','#a08a6e','#cab696'],                           /* rat fur */
 pk:['#7a2a3a','#b45466','#e08896','#ffbcc4'],                                    /* rat ears, nose, tail, paws */
 br:['#3a1e0c','#6a3a14','#a46424','#d8983c','#f6d070'],                           /* the burner's brass */
 sw:['#4a7ac8','#8ab8f0','#d8f0ff','#ffffff'],                                    /* sweat */
 so:['#1a1418','#2e2428','#463a3a'],                                              /* soot */
 food:[['#7a0e1e','#c8283a','#ff6a6a'],['#8a3a06','#e87a10','#ffb84a'],['#2a5a14','#5aa02a','#a8e060']],
 k:'#2a1a3a'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v,R=Math.round;
/* soot: smudges in clumps of a few cells (a scattered dither reads as a mesh) */
const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,a=K.hs(xi,yi),b=K.hs(xi+1,yi),c=K.hs(xi,yi+1),d=K.hs(xi+1,yi+1),u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;},smu=(i,j,k=.3)=>vn((i+40.5)/3.2,(j+100.5)/2.6)<k*.9;
/* the arms: elbow and wrist (cells) for each pose, before the slump. The shoulders are at (-9,-20) and (9,-20) */
const AL={spoon:[[-14,-9],[-14,-18]],wave1:[[-18,-23],[-21,-33]],wave2:[[-17,-27],[-14,-38]],wipe:[[-18,-35],[-4,-46]],cover:[[-14,-16],[-2,-31]],
 clutch:[[-19,-36],[-12,-49]],pat:[[-19,-44],[-12,-61]],point:[[-17,-12],[-23,-4]],limp:[[-12,-9],[-12,-1]],thumb:[[-16,-12],[-18,-22]]};
/* the pan arm: elbow, wrist, the pan's middle, its tilt */
const AR={hold:[[15,-11],[20,-15],[31,-15],0],toss:[[15,-16],[20,-21],[30,-25],-.3],down:[[14,-8],[19,-10],[30,-9],.1],limp:[[12,-7],[16,-1],[27,2],.45]};
const slumpY=(o,y)=>y+(o.slump||0);
function panAt(o={}){const a=AR[o.armR||'hold']||AR.hold;return[a[2][0],a[2][1]+(o.slump||0)];}
/* ---- pieces ---- */
/* one ringlet: a disc lit from the upper left with a dark coil crescent on its lower right and a highlight; outlined on its own in dark hair so a lock reads as coils */
function curl(G,x,y,r,hi){part(G,G=>disc(G,x,y,r,(i,j,u,v,w)=>{const d=Math.hypot(u,v),cr=u*.6+v*.8;let L=lit(u,v,w,.12)*.9+.05;if(cr>.25&&d>.45)L-=.32;if(hi&&u<-.1&&v<-.1&&d>.3&&d<.8)L+=.25;return shade(C.hr,L,i,j,.3);}),{ol:C.hr[0]});}
/* a lock of ringlets hanging from (x,y), drifting to the side s, n coils */
function lock(G,x,y,s,n,r,ph,fz){for(let k=0;k<n;k++){const t=k/(n-1||1),xx=x+s*(t*2.2+Math.sin(k*1.9+ph)*1.1+(fz?Math.sin(k*2.7+ph)*1.3:0)),yy=y+k*r*1.45;curl(G,xx,yy,r*(1-.12*t)+(fz?.35:0),k%2===0);}}
function hand(G,x,y,r,o={}){part(G,G=>{disc(G,x,y,r,(i,j,u,v,w)=>shade(C.sk,lit(u,v,w,.2)+(o.soot?-.2:0),i,j,.4));if(o.fing){const[dx,dy]=o.fing;for(let k=-1;k<=1;k++)put(G,R(x+dx*(r+.5)+(dy?k:0)-.5),R(y+dy*(r+.5)+(dx?k:0)-.5),k?C.sk[2]:C.sk[3]);}});}
function sleeve(G,P,o={}){part(G,G=>{chain(G,P,(i,j,t,n)=>{let L=.6-n*.35;if(t>.84)L+=.1;if(t>.8&&t<.86)L=.3;/* the cuff seam */if(o.soot&&smu(i,j,.14))return L>.6?'#8a8490':'#5a5260';return shade(C.wh,L,i,j,.4);});});}
/* the copper pan: its middle (cx,cy), tilt a (radians, the far side up when negative), food, char; and the handle back to the wrist */
function pan(G,cx,cy,a,wx,wy,o={}){const ca=Math.cos(a),sa=Math.sin(a),RX=8.5,RY=2.8,D=2.6,ch=o.char?.22:0;
 part(G,G=>{const hx=cx-RX*ca,hy=cy-RX*sa;cap(G,wx,wy,.95,hx,hy,.95,(i,j,s,n)=>shade(C.br,.55-n*.35-ch,i,j,.4));});
 part(G,G=>{const i0=Math.floor(cx-RX-2),i1=Math.ceil(cx+RX+2),e=RX*Math.abs(sa),j0=Math.floor(cy-e-RY-1),j1=Math.ceil(cy+e+RY+D+1);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const px=i+.5-cx,py=j+.5-cy,lx=px*ca+py*sa,ly=-px*sa+py*ca,top=(lx/RX)**2+(ly/RY)**2<=1,side=!top&&ly>0&&(lx/RX)**2+((ly-D)/RY)**2<=1;
   if(top){const inn=(lx/(RX-1.3))**2+(ly/(RY-.85))**2<=1;
    if(inn){if(o.food&&ly>-1.4&&Math.abs(lx)<RX-2.4){const q=((Math.floor((lx+RX)/2.4)%3)+3)%3,f=C.food[q],cc=((lx+RX)%2.4)/2.4;put(G,i,j,cc>.15&&cc<.85?f[ly<-.3?2:1]:C.tn[0]);}
     else put(G,i,j,shade(C.tn,.32+(ly<-.4?.22:0)+(lx<-2&&ly<0?.15:0)-ch*1.5,i,j,.5));}
    else put(G,i,j,shade(C.cu,.62+(ly<0?.25:-.08)-(lx>RX*.45?.18:0)-ch,i,j,.4));}
   else if(side)put(G,i,j,shade(C.cu,.45-lx/RX*.25+(ly>D?-.12:0)-ch*1.4,i,j,.5));}});}
/* ---- the chef ---- */
function pose(o={}){const k='p'+JSON.stringify(o);return memo(M,k,()=>{
 const G=grid(112,100,56,90),s=o.slump||0,lk=o.look||[0,0],hy=-39+s+(s>1?1:0),fz=o.frizz?1:0,soot=o.soot?1:0,ht=o.hat||{},lift=ht.lift||0,lean=ht.lean||0;
 const RXH=8.2,RYH=10.5,bandY=hy-RYH+.5; /* the top of the head; the hat band sits on it */
 /* -- the hair behind: long ringlets down both sides to the shoulders, wilder when frizzed -- */
 for(const sd of[-1,1]){lock(G,sd*10.5,hy-6,sd,6,2.4,sd>0?1:0,fz);lock(G,sd*8.6,hy-8.5,sd*.6,5,2.1,sd>0?2.4:.9,fz);if(fz)lock(G,sd*13,hy-3,sd*1.4,4,2.1,1.7,1);}
 /* -- the jacket: narrow, sloped shoulders (skinny) -- */
 part(G,G=>{const sy=-22+s;poly(G,[[-4,sy-1.5],[-7.5,sy-.5],[-10,sy+2.5],[-9.5,sy+9],[-8.8,sy+14],[-9.2,1],[9.2,1],[8.8,sy+14],[9.5,sy+9],[10,sy+2.5],[7.5,sy-.5],[4,sy-1.5]],(i,j)=>{
   const u=(i+.5)/10,w=Math.sqrt(Math.max(0,1-u*u));let L=lit(u,-.25,w,.25)*.95+.05;
   /* the overlap of the double front: a shaded edge at x -2 */if(i===-2&&j>sy-1)L=.38;if(i===-3&&j>sy-1)L+=.06;
   /* loose folds round the skinny waist */if((i===-6&&j>-9&&j<-3)||(i===6&&j>-8&&j<-2)||(i===-5&&j>-4&&j<0)||(i===7&&j>-4&&j<0))L-=.2;
   if(soot&&smu(i,j,.16+(i>3&&j>-12?.12:0)))return L>.6?'#8a8490':'#5a5260';return shade(C.wh,L,i,j,.4);});
  /* two rows of buttons, right of the middle (as drawn) */for(const bx of[1,5])for(const byy of[-17,-12,-7,-2]){const yy=byy+(byy<-10?s:0);put(G,bx,yy,C.bt[1]);put(G,bx,yy-1,C.bt[2]);}});
 /* -- the neck, thin -- */
 part(G,G=>cap(G,0,-21+s,2,0,hy+8,1.9,(i,j,t,n)=>shade(C.sk,.35-n*.25+(t>.65?-.12:0),i,j,.4)));
 /* -- the collar and the red neckerchief knotted at the front -- */
 part(G,G=>{rect(G,-5,-25+s,11,3,(i,j)=>shade(C.wh,.75-(i>7?.2:0)-(j===2?.15:0),i,j,.3));});
 part(G,G=>{poly(G,[[-2,-23+s],[3,-23+s],[1,-19+s]],(i,j)=>shade(C.nk,.5+(i<1?.15:0),i,j,.4));disc(G,.5,-24.3+s,1.8,(i,j,u,v,w)=>shade(C.nk,lit(u,v,w,.25)+.1,i,j,.4));});
 /* -- the head: a long gaunt face, hollow cheeks, a narrow chin -- */
 const fx=lk[0]*.6;
 part(G,G=>{for(let j=Math.floor(hy-RYH-1);j<=Math.ceil(hy+RYH+1);j++){const v=(j+.5-hy)/RYH;if(v<-1||v>1)continue;const rx=RXH*(v>0?1-.36*v*v:1-.06*v*v),uu=Math.sqrt(1-v*v)*rx;
   for(let i=Math.floor(-uu-1);i<=Math.ceil(uu+1);i++){const u=(i+.5)/rx;if(u*u+v*v>1)continue;const w=Math.sqrt(Math.max(0,1-u*u-v*v));let L=lit(u,v*.8,w,.24);
    /* hollow cheeks under the cheekbones */if(Math.abs(u)>.5&&v>.1&&v<.6)L-=.16;if(Math.abs(u)>.32&&Math.abs(u)<.62&&v>-.02&&v<.1)L+=.06;
    let col=shade(C.sk,L,i,j,.4);if(o.flush&&Math.abs(Math.abs(i+.5-fx)-4.6)<1.6&&j===R(hy+3))col=L>.5?'#f0a090':'#d07a70';
    if(soot&&smu(i,j,.34))col=L>.5?'#5a4440':'#3a2a2a';put(G,i,j,col);}}});
 /* the face's features (no outline: they are lines on the face) */
 part(G,G=>{const ey=hy,ex=3.6,lx=R(lk[0]),ly=R(lk[1]),e=o.eyes||'open',m=o.mouth||'shut',bw=o.brow||'worry',dk=C.hr[1];
  /* the bags: two curved lines under each eye, three when tired */
  for(const sd of[-1,1]){const cx=R(sd*ex+fx-.5);for(let q=0;q<(e==='tired'?3:2);q++){const yy=R(ey+3+q+(e==='wide'?.6:0));for(let a=-1;a<=1;a++)put(G,cx+a+(q?sd*-0:0),yy+(a===0&&q===0?0:0)-(a!==0&&q===0?1:0)*0,q===0?C.bag[1]:C.bag[2]);}}
  /* the brows: inner ends up for worry, higher when scared, flat and low when tired, knit when cross */
  for(const sd of[-1,1]){const b0=bw==='high'?-5.3:bw==='droop'?-3.4:bw==='knit'?-3.6:-4.4,inn=bw==='knit'?1.1:bw==='droop'?-.3:-1.4;
   for(let a=0;a<4;a++){const x=sd*(1.3+a)+fx,y=ey+b0+inn*(1-a/3)+(bw!=='droop'&&a===3?.4:0)+(bw==='droop'&&a===3?.9:0);put(G,R(x-.5),R(y),dk);}}
  /* the eyes */
  for(const sd of[-1,1]){const cx=sd*ex+fx,cxi=R(cx-.5),cy=R(ey);
   if(e==='shut'){for(let a=-1;a<=1;a++)put(G,cxi+a,cy+(a===0?1:0),dk);put(G,cxi+sd*2,cy-1+1,dk);continue;}
   if(e==='squeeze'){put(G,cxi-sd,cy-1,dk);put(G,cxi,cy,dk);put(G,cxi+sd,cy,dk);put(G,cxi-sd,cy+1,dk);continue;}
   if(e==='x'){for(let a=-1;a<=1;a++){put(G,cxi+a,cy+a,dk);put(G,cxi+a,cy-a,dk);}continue;}
   const wr=e==='wide'?2.7:2.3,hr=e==='wide'?2.8:2.3;ell(G,cx,ey,wr,hr,(i,j,u,v)=>v>.7&&Math.abs(u)<.6?'#ddd4de':'#fbf8f4');
   const px=cxi+lx,py=cy+ly+(e==='tired'?1:0);
   if(e==='wide'){put(G,px,py,'#1a1020');}else{put(G,px,py,'#1a1020');put(G,px+1,py,'#2e2236');put(G,px,py+1,'#2e2236');put(G,px+1,py+1,'#1a1020');put(G,px,py,'#ffffff');}
   /* heavy lids when tired: skin over the top half, the lash line under it */
   if(e==='tired'){for(let a=-2;a<=2;a++){put(G,cxi+a,cy-2,C.sk[3]);put(G,cxi+a,cy-1,C.sk[2]);put(G,cxi+a,cy,dk);}}
   else{for(let a=-1;a<=1;a++)put(G,cxi+a,R(ey-hr),dk);put(G,cxi+sd*2,R(ey-hr)+(e==='wide'?0:1),dk);}}
  /* the nose: long and thin, its tip to the side he looks */
  {const nx=R(fx+lk[0]*.6-.5);for(let q=1;q<6;q++)put(G,nx+(q>3?1:0),R(ey+q),C.sk[1]);put(G,nx+2,R(ey+5),C.sk[1]);put(G,nx-1,R(ey+5),C.sk[1]);put(G,nx+1,R(ey+6),C.sk[0]);}
  /* the mouth: an open frown (wider at the bottom, so the corners pull down), as in the sketch */
  {const mx=R(fx-.5),my=R(hy+7.4);const frown=(tw,bw2,h,teeth)=>{for(let r=0;r<h;r++){const w=R(tw+(bw2-tw)*r/(h-1||1));for(let a=-w;a<=w;a++){const edge=Math.abs(a)===w;put(G,mx+a,my+r,edge?dk:r===0&&teeth&&Math.abs(a)<w-0?'#fbf6ee':r===h-1&&Math.abs(a)<w-1?'#c05a66':'#3a0e18');}}for(let a=-tw;a<=tw;a++)put(G,mx+a,my-1,dk);};
   if(m==='o')frown(1,3,3,1);
   else if(m==='wail')frown(2,4,5,1);
   else if(m==='yawn'){frown(1,2,5,0);}
   else if(m==='slack')frown(1,2,2,0);
   else if(m==='grit'){for(let a=-3;a<=3;a++){put(G,mx+a,my-1,dk);put(G,mx+a,my+2,dk);put(G,mx+a,my,Math.abs(a)===3?dk:a%2?'#e8e0e4':'#fbf6ee');put(G,mx+a,my+1,Math.abs(a)===3?dk:a%2?'#fbf6ee':'#e8e0e4');}}
   else if(m==='wobble'){for(let a=-3;a<=3;a++)put(G,mx+a,my+(((a+4)%2)),dk);}
   else if(m==='smile'){for(let a=-1;a<=1;a++)put(G,mx+a,my+1,dk);put(G,mx-2,my,dk);put(G,mx+2,my,dk);}
   else{/* shut: a thin worried line, the corners down */for(let a=-1;a<=1;a++)put(G,mx+a,my,dk);put(G,mx-2,my+1,dk);put(G,mx+2,my+1,dk);}}
  /* the sweat drop on the forehead from the sketch (and more when it gets worse) */
  const drops=o.sweat?[[R(fx)+1,R(hy-9)]]:[];
  for(const[x,y]of drops){put(G,x,y,C.sw[2]);put(G,x-1,y+1,C.sw[2]);put(G,x,y+1,C.sw[3]);put(G,x+1,y+1,C.sw[1]);put(G,x-1,y+2,C.sw[1]);put(G,x,y+2,C.sw[1]);put(G,x+1,y+2,C.sw[0]);put(G,x,y+3,C.sw[0]);}
 },{ol:null});
 /* -- the hair in front: ringlets at the temples, over the edge of the face -- */
 for(const sd of[-1,1]){curl(G,sd*8.4,hy-6,2,1);curl(G,sd*9,hy-2.6,1.9,0);if(fz)curl(G,sd*9.6,hy+.8,1.8,1);}
 /* -- the crown of curls under the hat (only seen when the hat lifts) -- */
 if(lift>2&&!ht.flop)for(let k=-3;k<=3;k++)curl(G,k*2.5,bandY+1-(Math.abs(k)<2?.7:0),2.1,k%2===0);
 /* -- the rat: it pushes the hat up on one side and pokes its head out under the band, over the curls; its tail hangs out the other side -- */
 const rL=o.rat&&!ht.flop?(o.rat.side||1):0;
 if(rL){const rp=o.rat.pose||'peek',sd=rL,up=rp==='peek'?2:0,cx=sd*12.4,cy=bandY+2.4+up,tw=o.rat.tw?1:0,sn=rp==='sniff'?tw:0;
  /* the head, round at the back, a long snout pointing out, a paler muzzle */
  part(G,G=>{ell(G,cx,cy,4.6,3.6,(i,j,u,v,w)=>shade(C.rt,lit(u,v,w,.25)+(v>.5?.12:0),i,j,.4));cap(G,cx+sd*2.8,cy+.6,2.7,cx+sd*(7.4+sn),cy+1.6,1.1,(i,j,t,n)=>shade(C.rt,.72-n*.22+(n*sd>.2?.0:.08)-t*.05,i,j,.4));});
  /* the ear: big, round, pink inside */
  part(G,G=>{disc(G,cx-sd*1.2,cy-3.8,2.5,(i,j,u,v,w)=>Math.hypot(u,v)<.58?(v>.1?C.pk[1]:C.pk[2]):shade(C.rt,lit(u,v,w,.3),i,j,.4));});
  if(rp!=='peek')part(G,G=>{/* two front paws on the curls */for(const px of[2,4.6])disc(G,cx+sd*px,cy+3.6,1.1,C.pk[2]);});
  part(G,G=>{const ex=R(cx+sd*2-.5),ey=R(cy-1);for(const[a,b]of[[0,0],[-sd,0],[0,1],[-sd,1]])put(G,ex+a,ey+b,'#0c0608');put(G,ex-sd,ey,'#ffffff');
   const nx=R(cx+sd*(8.2+sn)-.5),ny=R(cy+1.4);put(G,nx,ny,C.pk[2]);put(G,nx,ny-1,C.pk[3]);
   /* whiskers, two each way, twitching */for(const dy of[-1,1])for(let a=1;a<=3;a++)put(G,nx-sd*2+sd*a,ny+dy+(a===3?dy:0)+(tw&&a===3?dy:0),'#f2e8e0');
   if(rp==='grin'){put(G,nx-sd*2,ny+2,'#ffffff');put(G,nx-sd*3,ny+2,'#ffffff');put(G,nx-sd*1,ny+1,'#3a0e18');}
   if(rp==='chew')disc(G,cx+sd*7.2,cy+3.6,2,(i,j,u,v)=>v<-.5?'#a8e060':u<-.2?'#ff7a7a':'#c8283a');},{ol:null});}
 /* -- the toque: a tall pleated cylinder that widens to a puffed top. It leans, lifts off the head for the rat, and flops when it is over -- */
 const hb=bandY-lift;
 if(ht.flop){part(G,G=>{poly(G,[[-9.5,hb+.5],[9.5,hb+.5],[10,hb-5],[4,hb-7],[-8,hb-6]],(i,j)=>shade(C.wh,.7-(i>3?.2:0)-(((i%3)+3)%3===0?.15:0)-(soot&&smu(i,j,.3)?.35:0),i,j,.4));
   ell(G,12.5,hb-1.5,5.5,4.5,(i,j,u,v,w)=>shade(C.wh,lit(u,v,w,.25)-(soot&&smu(i,j,.3)?.35:0),i,j,.4));});}
 else{part(G,G=>{const H0=hb-3,H1=hb-16;for(let j=Math.floor(H1);j<=Math.floor(H0);j++){const t=(H0-j)/(H0-H1),c=lean*t*t,w=9.4+2*t;
    for(let i=Math.floor(c-w);i<=Math.ceil(c+w);i++){const u=(i+.5-c)/w;if(Math.abs(u)>1)continue;const pl=((i-Math.round(c))%3+3)%3;let L=lit(u,-.2,Math.sqrt(1-u*u),.25)+(pl===0?-.18:pl===1?.06:0);if(soot&&smu(i,j,.25))L-=.35;put(G,i,j,shade(C.wh,L,i,j,.35));}}
   const px=lean,py=H1-1.5;ell(G,px,py,13,5.8,(i,j,u,v,w)=>{const a=Math.atan2(v,u),sc=v<0?1-.1*Math.pow(Math.abs(Math.sin(a*3.5)),1.5):1;if(Math.hypot(u,v)>sc)return null;let L=lit(u,v,w,.25)+(Math.abs(Math.sin(a*3.5))<.2&&v<-.3?-.15:0);if(soot&&smu(i,j,.3))L-=.35;return shade(C.wh,L,i,j,.4);});});
  part(G,G=>rect(G,-10,hb-3,21,3,(i,j)=>shade(C.wh,.66-(i>15?.22:i<3?-.05:0)-(j===2?.12:0)-(soot&&smu(i,j,.25)?.35:0),i,j,.3)));}
 /* -- the arms -- */
 const aL=AL[o.armL||'spoon']||AL.spoon,aR=AR[o.armR||'hold']||AR.hold,sh=-20+s;
 /* the pan in his left hand (our right) */
 {const E=[aR[0][0],slumpY(o,aR[0][1])],W=[aR[1][0],slumpY(o,aR[1][1])],P=[aR[2][0],slumpY(o,aR[2][1])];
  pan(G,P[0],P[1],aR[3],W[0],W[1],{food:o.pan&&o.pan.food,char:o.pan&&o.pan.char});
  sleeve(G,[[8.5,sh,2.6],[E[0],E[1],2.3],[W[0]-1.6,W[1]+.7,2]],{soot});hand(G,W[0],W[1],1.9,{soot,fing:[1,0]});}
 /* his right hand (our left): the wooden spoon and everything else */
 {const E=[aL[0][0],slumpY(o,aL[0][1])],W=[aL[1][0],slumpY(o,aL[1][1])],a=o.armL||'spoon',spoon=a==='spoon'||a==='wave1'||a==='wave2'||a==='point';
  const dx=W[0]-E[0],dy=W[1]-E[1],dl=Math.hypot(dx,dy)||1;
  sleeve(G,[[-8.5,sh,2.6],[E[0],E[1],2.3],[W[0]-dx/dl*1.6,W[1]-dy/dl*1.6,2]],{soot});
  if(spoon){const dir=a==='spoon'?[.12,-1]:a==='wave1'?[-.45,-1]:a==='wave2'?[.4,-1]:[-.55,1],L=8.5;
   part(G,G=>{cap(G,W[0]+dir[0]*1.4,W[1]+dir[1]*1.4,.8,W[0]+dir[0]*L,W[1]+dir[1]*L,.8,(i,j,t,n)=>shade(C.wd,.6-n*.3,i,j,.4));ell(G,W[0]+dir[0]*(L+2),W[1]+dir[1]*(L+2),1.9,2.5,(i,j,u,v,w)=>shade(C.wd,lit(u,v,w,.25),i,j,.4));});}
  const fing={wipe:[1,0],cover:[1,0],clutch:[0,-1],pat:[1,-1],point:[-1,1],limp:[0,1],thumb:[0,-1]}[a];hand(G,W[0],W[1],1.9,{soot,fing});
  if(a==='thumb')part(G,G=>{put(G,R(W[0]-.5),R(W[1])-3,C.sk[3]);put(G,R(W[0]-.5),R(W[1])-4,C.sk[3]);});}
 return bake(G,{fade:o.fade});});}
/* ---- the gas burner on the rim, a little brass réchaud on three legs ---- */
function stove(o={}){const k='s'+JSON.stringify(o);return memo(M,k,()=>{const G=grid(30,16,15,12),gl=o.glow||0;
 part(G,G=>{for(const lx of[-6,0,6])cap(G,lx,-4,.8,lx*1.2,0,.8,(i,j,t,n)=>shade(C.ir,.4-n*.2,i,j,.4));});
 part(G,G=>{rect(G,-7,-8,15,4,(i,j,w,h)=>{const u=(i-7)/7.5;return shade(C.br,.62-u*.35-(j===3?.2:0)+(j===0?.15:0),i,j,.4);});});
 part(G,G=>{ell(G,.5,-9,6.5,1.6,(i,j,u,v)=>{const d=Math.hypot(u,v);if(d<.55)return gl>.3?'#1e3a7a':C.ir[1];return Math.abs(u)>.4&&((i+40)%2===0)?(gl>.3?'#6ab0ff':C.ir[3]):shade(C.ir,.45-v*.2,i,j,.4);});});
 part(G,G=>{disc(G,9.2,-6,1.4,(i,j,u,v,w)=>shade(['#5a0c14','#a01e26','#e04a4a','#ff8a7a'],lit(u,v,w,.3),i,j,.4));});
 return bake(G,{fade:o.fade});});}
/* ---- the rat on its own, running along the rim (side view, facing right; flip for left) ---- */
function rat(o={}){const k='r'+JSON.stringify(o);return memo(M,k,()=>{const G=grid(30,14,14,10),f=o.fr||0,st=[[0,0],[1,-1],[0,0],[-1,-1]][f%4];
 part(G,G=>chain(G,[[-5,-2,.8],[-9,-3+st[1],.7],[-12,-5,.55],[-13,-8+st[0],.5]],(i,j,t,n)=>shade(C.pk,.5-n*.25,i,j,.4)));
 part(G,G=>{for(const[lx,ph]of[[-3,0],[3,2]]){const q=(f+ph)%4,dx=[-1,0,1,0][q],up=q===1||q===3?1:0;cap(G,lx,-2,.8,lx+dx,-up,.7,C.pk[2]);}});
 part(G,G=>ell(G,0,-3.5+st[1]*.5,5.5,2.8,(i,j,u,v,w)=>shade(C.rt,lit(u,v,w,.22),i,j,.4)));
 part(G,G=>{cap(G,4,-4+st[1]*.5,2,8,-3.4+st[1]*.5,1,(i,j,t,n)=>shade(C.rt,.6-n*.2,i,j,.4));disc(G,3,-6.6+st[1]*.5,1.5,(i,j,u,v,w)=>Math.hypot(u,v)<.5?C.pk[2]:shade(C.rt,lit(u,v,w,.3),i,j,.4));});
 part(G,G=>{const y=R(-4.6+st[1]*.5);put(G,5,y,'#0c0608');put(G,5,y-1,'#ffffff');put(G,8,R(-3.6+st[1]*.5),C.pk[2]);for(let a=0;a<3;a++){put(G,8+a,R(-4.6+st[1]*.5)-(a>1?1:0),'#d8ccc4');put(G,8+a,R(-2.6+st[1]*.5)+(a>1?1:0),'#d8ccc4');}
  if(o.carry)disc(G,9.6,-1.6+st[1]*.5,1.7,(i,j,u,v)=>v<-.45?'#a8e060':u<-.2?'#ff6a6a':'#c8283a');},{ol:null});
 return bake(G,{flip:o.flip,fade:o.fade});});}
/* ---- the toque on its own, knocked off and tumbling: drawn upright or on its side ---- */
function hat(o={}){const k='h'+JSON.stringify(o);return memo(M,k,()=>{const G=grid(40,40,20,20),sd=o.side?1:0;
 part(G,G=>{if(!sd){rect(G,-8,-1,17,3,(i,j)=>shade(C.wh,.6-(i>12?.2:0),i,j,.3));for(let j=-15;j<-1;j++){const t=(-1-j)/14,w=8.4+2*t;for(let i=Math.floor(-w);i<=Math.ceil(w);i++){if(Math.abs((i+.5)/w)>1)continue;const pl=((i%3)+3)%3;put(G,i,j,shade(C.wh,.62+(pl===0?-.18:0)-(i>4?.15:0),i,j,.35));}}ell(G,0,-16,11.5,5,(i,j,u,v,w)=>shade(C.wh,lit(u,v,w,.25),i,j,.4));}
  else{rect(G,-1,-8,3,17,(i,j)=>shade(C.wh,.6-(j>12?.2:0),i,j,.3));for(let i=2;i<16;i++){const t=(i-2)/14,w=8.4+2*t;for(let j=Math.floor(-w);j<=Math.ceil(w);j++){if(Math.abs((j+.5)/w)>1)continue;const pl=((j%3)+3)%3;put(G,i,j,shade(C.wh,.62+(pl===0?-.18:0)-(j>4?.15:0),i,j,.35));}}ell(G,17,0,5,11.5,(i,j,u,v,w)=>shade(C.wh,lit(u,v,w,.25),i,j,.4));}});
 return bake(G,{fade:o.fade});});}
root.CHF={pose,panAt,stove,rat,hat,C,AR,AL};
})(typeof window!=='undefined'?window:globalThis);
