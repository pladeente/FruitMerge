/* Overripe boss art: Slime Mould (the Creeping Blob). NOT wired into the game yet.
   Drawn in the boss style: every pose is a cell map built in code (Map "i,j" -> palette letter, i right, j down,
   origin = the stump's base centre on the rim), outlined and blitted by fxBlobI(c,x,y,fxBP(g),map,holder).
   Before use: Object.assign(FXP, SMM.pal) (two new shades: Q darkest bark, S deep slime shadow).
   Materials (lit from the upper left, four shades each, dithered bands):
     bark E n N Q   heartwood f F e   slime h y Y S   tubes A   lime mould l g G H
     Lycogala beads w p m R   Stemonitis tufts E n N Q   teeth c s   throat z   eyes k + l/h (phase 2: o/y)
   API:
     SMM.stump(o)   the stump. o: th view 0 front..1 side (facing right), w walk phase 0..1 or null, br breath 0..1,
                    blink, mo mouth open 0..1, arms 'hang'|'walk'|'steal'|'roar'|'shock', look -1..1, stage 0..3
                    (mould growth: 25/50/75% of the target), p2, dry 0..1 (beaten: the mould dries to a pale crust),
                    slump cells (+ = the body above the hips bends right by that much at the top, feet stay planted: a drawn pose, not a rotation),
                    sink cells (beaten: it sinks behind the rim), f time in beats (drips, pulses; any float), brow 'angry'|'worried'
     SMM.blob(R,f,o)      the creeping blob, radius R cells, f 0..3 pulse frame, o.dry
     SMM.tendril(x0,y0,x1,y1,f,u)  the slime rope from the fist to the score bar (cells relative to x0,y0; y up given, j down out), glob at u 0..1 or null
     SMM.crust(lv,f)      the mouldy crust on the score bar's fill end, lv 0..3, anchor = bar end, bottom centre
     SMM.FRAMES           every frame of every animation, by name, for the preview sheet and the scene
*/
(function(root){
const pal={Q:'#4a2c18',S:'#9a6a0c'};
const hs=(a,b)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const dth=(i,j)=>([0,.5,.75,.25][((i&1)<<1)|(j&1)]-.375)*.22; /* 2x2 ordered dither on shade boundaries */
const sh4=(u,i,j,c)=>{const v=u+dth(i,j);return v<-.42?c[0]:v<.12?c[1]:v<.58?c[2]:c[3];};
const BARK=['E','n','N','Q'],SL=['h','y','Y','S'];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const TB=5,TT0=31;
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}

/* the mould network, in surface coords (phi = angle round the trunk, y up); grown in stages, each stage keeps the last */
const VEINS=[];(function(){const R=rng(7);
 const add=(st,n,l0,l1,wide)=>{for(let k=0;k<n;k++){let ph=-1.4+R()*2.8,y=TT0-1,L=l0+Math.floor(R()*(l1-l0)),dr=(R()-.5)*.04;const pts=[];
   for(let s=0;s<L&&y>TB-1;s++){pts.push([ph,y]);y-=1;ph+=dr+(R()-.5)*.09;if(R()<.12&&s>2){const sub=[];let p2=ph,y2=y,d2=(R()<.5?-1:1)*.07;for(let q=0;q<3+R()*5&&y2>TB;q++){sub.push([p2,y2]);y2-=1;p2+=d2+(R()-.5)*.05;}VEINS.push({st,pts:sub,w:1,tip:1});}}
   VEINS.push({st,pts,w:wide?2:1,tip:1});}};
 add(0,3,4,7,0);add(1,4,7,12,0);add(2,4,11,18,1);add(3,5,15,24,1);
 for(const ph of[-.56,-.38])VEINS.push({st:3,over:1,tip:1,w:1,pts:Array.from({length:9},(_,k)=>[ph+Math.sin(k*.9)*.03,TT0-1-k])});
 const X=rng(11);for(let k=0;k<11;k++){const st=k<5?2:3,y=TB+3+Math.floor(X()*(TT0-TB-6)),p0=-1.3+X()*2.4,len=.16+X()*.26,pts=[];for(let p=p0;p<p0+len;p+=.06)pts.push([p,y+Math.round(Math.sin(p*9)*.6)]);VEINS.push({st,pts,w:1,tip:0});}})();
/* fruiting bodies: Lycogala beads (surface phi,y,r), Stemonitis tufts on the top face (a,b,heights), Fuligo foam on top */
const BEADS=[{st:1,s:[-.95,27.6,1.7]},{st:1,s:[-.66,28.5,1.2]},{st:1,s:[-1.15,25.8,1.2]},{st:1,s:[1.15,17,1.4]},{st:2,s:[1.0,24.6,1.3]},{st:2,s:[-1.05,9,1.3]},{st:3,s:[.95,7.4,1.5]},{st:3,s:[-.95,14.2,1.2]},{st:3,arm:1}];
const TUFTS=[{st:2,a:.32,b:.18,h:[4,5,3,4]},{st:2,a:.6,b:-.3,h:[3,4]},{st:3,a:-.2,b:.42,h:[5,6,4]},{st:3,a:.05,b:-.48,h:[3,4,3]}];
const FOAM=[[-.55,-.15,2.4],[-.3,-.5,2.1],[-.78,.25,1.8],[-.05,-.25,1.7],[-.45,.4,1.6]];
const FZ=(ph,y)=>Math.abs(ph)<.74&&y>6.4&&y<24.6; /* the face: veins and beads keep off it */
const SEP={armN:['trunk','top','face','vein','legF','armF'],trunk:['legF','legB','armF'],legF:['legB'],face:[],vein:['legF']};

function stump(o){o=Object.assign({th:0,w:null,br:0,blink:0,mo:0,arms:'hang',look:0,stage:0,p2:0,dry:0,slump:0,sink:0,f:0,brow:'angry'},o);
 const th=o.th*.7,st=o.stage,f=o.f,tq=o.th>=.3;
 const wp=o.w==null?null:o.w*Math.PI*2,bob=wp==null?0:-.45+.9*Math.abs(Math.cos(wp));
 const dy=bob,TT=TT0+o.br*.8+dy,RY=4.4,sc=1-o.br*.02;
 const hw=y=>{const yy=y-dy,t=(yy-TB)/(TT-dy-TB);return(11.6-1.3*t+(yy<9.5?3.4*Math.pow(Math.max(0,9.5-yy)/4.5,1.8):0))*sc;};
 const rx=hw(TT);
 const sgn=v=>v<0?-1:1,litU=(nx,ny)=>-(nx*-.72+ny*.69);
 const segD=(px,py,ax,ay,bx,by)=>{const vx=bx-ax,vy=by-ay,L2=vx*vx+vy*vy||1,t=clamp(((px-ax)*vx+(py-ay)*vy)/L2,0,1),qx=ax+vx*t,qy=ay+vy*t;return[Math.hypot(px-qx,py-qy),px-qx,py-qy,t];};
 /* legs */
 const legs=[];{const s=wp==null?0:Math.sin(wp),l1=wp==null?0:Math.max(0,Math.cos(wp))*1.6,l2=wp==null?0:Math.max(0,-Math.cos(wp))*1.6;
  if(!tq)legs.push({x:-6.2,ox:-s*1.2,lift:l2,part:'legF'},{x:6.2,ox:s*1.2,lift:l1,part:'legF'});
  else legs.push({x:3.4,ox:s*3,lift:l1,part:'legF',fw:1},{x:-3.8,ox:-s*3,lift:l2,part:'legB',fw:1});}
 /* arms: [shoulder, elbow, hand, hand kind, near/far] */
 const AR={hang:[[[-11.6,17.5],[-15.8,13.6],[-16.6,9.6],'twig'],[[11.6,17.5],[15.8,13.6],[16.6,9.6],'twig']],
  steal:[[[-11.6,17.6],[-16.6,15.4],[-19.8,17.8],'claw'],[[11.6,18.4],[16.2,23.2],[16.8,28.4],'fist']],
  roar:[[[-11.6,18.2],[-17.4,22],[-21,26.2],'claw'],[[11.6,18.2],[17.4,22],[21,26.2],'claw']],
  shock:[[[-11.6,17.4],[-15.6,21.2],[-13.4,24.8],'twig'],[[11.6,17.4],[15.6,21.2],[13.4,24.8],'twig']]};
 let arms;
 if(o.arms==='walk'){const s=wp==null?0:Math.sin(wp);arms=[[[-8.4,17.5],[-11.4-2.2*s,13.6],[-11.8-3.6*s,9.8],'twig','armF'],[[-3.5,13.5],[-3.5+2*s,10],[-3.5+3.2*s,6.6],'twig','armN']];}
 else{arms=AR[o.arms].map(a=>a.slice());if(th>0){const c=Math.cos(th),s2=Math.sin(th);arms=arms.map(([S,E,H,k],n)=>{const m=p=>n?[p[0]*c+s2*5.5,p[1]]:[p[0]*c+s2*1.2-(p===S?0:s2*1.6),p[1]]; /* far arm stays out past the trunk's left side while he turns */return[m(S),m(E),m(H),k,n?'armN':'armF'];});}else arms=arms.map(a=>{a[4]='armN';return a;});}
 arms=arms.map(a=>[[a[0][0],a[0][1]+dy],[a[1][0],a[1][1]+dy],[a[2][0],a[2][1]+dy],a[3],a[4]]);
 function armAt(x,y,a){const[S,E,H,kind]=a;
  for(const[P0,P1,r0,r1]of[[S,E,2.4,2],[E,H,2,1.6]]){const[d,nx,ny,t]=segD(x,y,P0[0],P0[1],P1[0],P1[1]),r=r0+(r1-r0)*t;if(d<=r){let c=sh4(litU(nx/r,ny/r)*.85+.15,x,y,BARK);if(c==='n'&&((Math.round(t*7)+x+y)%4===0))c='N';return c;}}
  const al=Math.atan2(H[1]-E[1],H[0]-E[0]);
  if(kind==='fist'){const d=Math.hypot(x-H[0],y-H[1]);if(d<=2.2){const u=litU((x-H[0])/2.2,(y-H[1])/2.2);return Math.abs(y-H[1]-.3)<.5&&x>H[0]-1.5?'N':sh4(u*.9,x,y,BARK);}return null;}
  const sp=kind==='claw'?[-.85,-.15,.55]:[-.62,0,.62],ln=kind==='claw'?3.3:2.7;
  for(const s of sp){const a2=al+s,ex=H[0]+Math.cos(a2)*ln,ey=H[1]+Math.sin(a2)*ln;const[d]=segD(x,y,H[0],H[1],ex,ey);if(d<=.62)return Math.hypot(x-ex,y-ey)<.9?'N':'n';
   if(kind==='claw'){const b=a2+.7*sgn(s||1),tx=ex+Math.cos(b)*1.2,ty=ey+Math.sin(b)*1.2,[d2]=segD(x,y,ex,ey,tx,ty);if(d2<=.55)return'Q';}}
  if(Math.hypot(x-H[0],y-H[1])<=1.5)return'n';return null;}
 function legAt(x,y,L){const lx=L.x+L.ox,ly=L.lift-3,hipx=L.x*.9;const[d,nx]=segD(x,y,lx,ly+1.3,hipx,8+dy);if(d<=2.8){let c=sh4(litU(nx/2.8,0)*.9+(L.part==='legB'?.5:.1),x,y,BARK);return c;}
  const toes=L.fw?[[3.4,-.1],[-1.6,.3]]:[[-2.8,-.1],[2.8,-.1],[.3,-.5]];
  for(const[tx,ty]of toes){const[d2]=segD(x,y,lx,ly+1,lx+tx,ly+ty+.4);if(d2<=1)return L.part==='legB'?'Q':y<=ly+.3?'N':'n';}return null;}
 /* surface features projected to view cells for this frame */
 const proj=(ph,y)=>{const yy=y+dy,c=Math.cos(ph+th);return c>.1?[hw(yy)*Math.sin(ph+th),yy,c]:null;};
 const V=new Map(),VO=new Map(),put=(M,x,y,c)=>{const k=Math.round(x)+','+Math.round(y);if(!M.has(k))M.set(k,c);};
 for(const v of VEINS){if(v.st>st)continue;const n=v.pts.length,M=v.over?VO:V;v.pts.forEach(([ph,y],k)=>{if(!v.over&&FZ(ph,y))return;const p=proj(ph,y);if(!p)return;const[x,yy]=p,wide=v.w>1&&k<n*.55;
   const c=o.p2&&((Math.round(yy)+Math.floor(f*3))%7===0)?'h':'y';put(M,x,yy,c);if(wide)put(M,x+1,yy,'Y');
   if(v.tip&&k===n-1){put(M,x-1,yy-1,'Y');put(M,x,yy-1,'y');put(M,x+1,yy-1,'Y');}});}
 const DR=[];VEINS.forEach((v,n)=>{if(v.st>st||!v.tip||n%3===1)return;const q=v.pts[v.pts.length-1];if(!q||(!v.over&&FZ(q[0],q[1])))return;const p=proj(q[0],q[1]);if(p)DR.push([p[0],p[1]-2,n]);});
 if(st>=1&&o.mo<.3)for(const s of[-.7,.7]){const p=proj(s,10.6);if(p)DR.push([p[0],p[1]-1,s>0?3:5]);}
 const drip=new Map();if(!o.dry)for(const[x,y,n]of DR){const ph=Math.floor(f+n)%4,len=[1,2,3,1][ph];for(let k=0;k<len;k++)drip.set(Math.round(x)+','+Math.round(y-k),k===len-1?'Y':'y');if(ph===3)drip.set(Math.round(x)+','+Math.round(y-3),'y');}
 const BD=[];for(const b of BEADS){if(b.st>st)continue;if(b.arm){const a=arms[arms.length-1],E=a[1],H=a[2];BD.push([(E[0]+H[0])/2+1.6,(E[1]+H[1])/2+1.8,1.2],[(E[0]+H[0])/2+2.6,(E[1]+H[1])/2+.2,1]);continue;}const p=proj(b.s[0],b.s[1]);if(p&&p[2]>.18)BD.push([p[0],p[1],b.s[2]]);}
 const topAB=(x,y)=>{const a=x/rx,b=(y-TT)/RY;if(a*a+b*b>1)return null;const ang=Math.atan2(b,a)-th,d=Math.hypot(a,b);return[d*Math.cos(ang),d*Math.sin(ang),d,ang,b];};
 const fromAB=(a,b)=>{const d=Math.hypot(a,b),ang=Math.atan2(b,a)+th;return[d*Math.cos(ang)*rx,TT+d*Math.sin(ang)*RY];};
 const tuft=new Map();for(const T of TUFTS){if(T.st>st)continue;const[cx,cy]=fromAB(T.a,T.b);T.h.forEach((h,k)=>{const x=Math.round(cx)+k-Math.floor(T.h.length/2),y0=Math.round(cy),sw=Math.floor(f+k)%4===1?1:0;
   for(let s=0;s<=h;s++){const xx=x+(s>h-2?sw:0),c=s<=1?'Q':s===h?'E':(k%2?'N':'n');tuft.set(xx+','+(y0+s),c);}});}
 const foam=st>=3?FOAM.map(([a,b,r])=>{const[x,y]=fromAB(a,b);return[x,y+1.4,r];}):[];
 const eyeG=o.p2?['o','y']:['l','h'];
 function faceAt(x,y){const yy=y-dy,w=hw(y),ph=Math.asin(clamp(x/w,-1,1))-th;
  for(const pe of[-.47,.47]){const c=Math.cos(pe+th);if(c<.18)continue;const sq=Math.max(.55,c),ey=19.5,ex=clamp(hw(ey+dy)*Math.sin(pe+th),-w+2.4,w-2.4),sin=-Math.sign(pe);
   const t=clamp((x-ex)/(3.4*sq+1.2),-1,1),yb=o.brow==='worried'?ey+3.8+.9*(t*sin):ey+3.1-(o.p2?1.7:1.3)*(t*sin);
   if(Math.abs(x-ex)<=3.4*sq+1.5&&yy>yb-1.5&&yy<=yb+.7)return Math.abs(x-ex)>3.4*sq+.8?'N':yy>yb-.4?'E':'n';
   const e=((x-ex)/(3.4*sq))**2+((yy-ey)/2.6)**2;
   if(e<=1){if(o.blink)return Math.abs(yy-ey+.4)<.55?'k':yy<ey-.4&&yy>ey-1.6?'N':'n';
    if(o.brow==='worried'){const ix=ex+o.look*.8*sq;return Math.hypot(x-ix,yy-ey+.2)<.6?(o.dry?'w':eyeG[1]):'k';}
    const ix=ex+(sin*.9+o.look*1.1)*sq,iy=ey-.6,ie=((x-ix)/(1.7*sq))**2+((yy-iy)/1.05)**2;if(ie<=1)return Math.abs(x-ix)<.8*sq+.2&&Math.abs(yy-iy)<.5?eyeG[1]:eyeG[0];return'k';}
   if(e<=1.6)return'Q';
   if(Math.abs(x-ex)<=3.4*sq&&yy>yb-2.5&&yy<=yb-1.5)return'Q';}
  if(o.brow!=='worried'){const cx=hw(21+dy)*Math.sin(th);if(Math.abs(x-cx)<.5&&yy>=20&&yy<=22)return'N';}
  {const nx=hw(15+dy)*Math.sin(th)*1.04,d=Math.hypot(x-nx,yy-15);if(d<=1.9){const u2=litU((x-nx)/1.9,(yy-15)/1.9);return d>1.35&&u2>.15?'Q':sh4(u2*.9-.2,x,y,BARK);}}
  const s=ph/.8;if(Math.abs(s)<=1&&Math.cos(ph+th)>.12){const ym=9.2+1.7*s*s,jag=(hs(Math.round(s*7),3)-.5)*.6,yt=ym+.8+jag,yb=ym-.8-o.mo*3.8*Math.sqrt(1-s*s);
   if(yy<=yt&&yy>=yb){const sl=Math.round(s*7),tk=Math.abs(sl)%2===1&&Math.abs(s*7-sl)<.5,tl=1+(Math.abs(sl)===3?1:0)+(o.mo>.4?1:0);
    if(tk&&yy>yt-tl)return yy>yt-tl+1?'c':'s';
    if(o.mo>.2&&Math.abs(sl)%2===0&&sl!==0&&Math.abs(s*7-sl)<.5&&yy<yb+1.1)return'c';
    if(o.mo>.45&&(sl===-2||sl===4)&&Math.abs(s*7-sl-.5)<.5)return yy<yb+1.5?'Y':'y';
    return o.mo>.3&&yy<yb+(yt-yb)*.45?'z':'k';}
   if(yy>yt&&yy<=yt+1&&Math.abs(s)<.9)return'N';}
  return null;}
 function topAt(x,y){const ab=topAB(x,y);if(!ab)return null;const[a,b,d,ang,vb]=ab;
  if(d>.93)return vb>0?'n':'N';if(d>.85)return'E';if(d>.8)return'e';
  const cov=[.22,.38,.52,.7][st],nz=.5+.25*Math.sin(a*4.1+1.3)*Math.cos(b*3.2-.4)+.25*Math.sin((a+b)*6.3);
  if(nz<cov){if(o.dry)return cov-nz<.05?'F':'f';return cov-nz<.05?'Y':((a*7+b*3)%1+1)%1<.14?'Y':hs(Math.round(x),Math.round(y))>.88?'h':'y';}
  if(d>.2&&d<.78&&(Math.abs(Math.sin(ang-.7))<.06||Math.abs(Math.sin(ang-2.6))<.06))return'N';
  if(d<.12)return'e';const r=d*5.5;return Math.abs(r-Math.round(r))<.17?'e':Math.floor(r)%2?'F':'f';}
 function trunkAt(x,y){const yy=y-dy,w=hw(y);if(Math.abs(x)>w||yy>TT-dy+RY)return null;
  const fe=TT-RY*Math.sqrt(Math.max(0,1-(x/rx)**2)),bot=TB-RY*.45*Math.sqrt(Math.max(0,1-(x/w)**2));if(y>fe||yy<bot)return null;
  const u0=x/w,ph=Math.asin(clamp(u0,-1,1))-th;
  let L=-u0*.85+.12-(yy<9?.2:0);if(y>fe-1.3)L+=.6;
  const gs=ph*2.6+.12*Math.sin(yy*.11+ph*2.3),pl=Math.floor(gs),q=gs-pl;
  let i=L>.48?0:L>-.05?1:L>-.62?2:3;
  const cw=1/(2.6*Math.max(.35,Math.sqrt(Math.max(0,1-u0*u0)))*w);
  if(q<cw*1.05)i=Math.min(3,i+2);
  else if(q<cw*2.1&&i>0)i--;
  else if(y<fe-1.3&&(((Math.round(yy)+pl*5)%8+8)%8===0)&&q>.3&&q<.8)i=Math.min(3,i+1);
  if(y>fe-1.3)i=Math.min(i,1);
  for(const[kp,ky]of[[-1,12],[.95,25],[-1.15,20]]){const p=proj(kp,ky);if(p){const d=Math.hypot(x-p[0],y-p[1]);if(d<1.7)return d<.8?'Q':'N';}}
  return BARK[i];}
 const DRY={h:'c',y:'f',Y:'F',S:'e',A:'F',l:'f',g:'F',G:'e',H:'e',p:'f',m:'F',R:'e',w:'c'};
 const dryC=(c,X,Y)=>{if(!o.dry||!DRY[c])return c;return hs(Math.floor(X/3),Math.floor(Y/3))<o.dry*1.15?DRY[c]:c;};
 function at(x,y){const k=x+','+y;
  if(drip.has(k))return[drip.get(k),'drip'];
  for(const[bx,by,r]of BD){const d=Math.hypot(x-bx,y-by);if(d<=r+.25){const u=litU((x-bx)/(r+.2),(y-by)/(r+.2));return[u<-.55&&d<r*.75?'w':u<-.1?'p':u<.45?'m':'R','bead'];}}
  if(tuft.has(k))return[tuft.get(k),'tuft'];
  for(const[fx,fy,r]of foam){const d=Math.hypot(x-fx,y-fy);if(d<=r){const u=litU((x-fx)/r,(y-fy)/r);return[hs(x,y)>.84?'Y':u<-.3?'h':u<.4?'c':'y','foam'];}}
  for(const a of arms)if(a[4]==='armN'){const c=armAt(x,y,a);if(c)return[c,'armN'];}
  if(VO.has(k)&&trunkAt(x,y))return[VO.get(k),'vein'];
  const tp=topAt(x,y);if(tp)return[tp,'top'];
  const tc=trunkAt(x,y);if(tc){const fc=faceAt(x,y);if(fc)return[fc,'face'];if(V.has(k))return[V.get(k),'vein'];return[tc,'trunk'];}
  for(const L of legs)if(L.part==='legF'){const c=legAt(x,y,L);if(c)return[c,'legF'];}
  for(const a of arms)if(a[4]==='armF'){const c=armAt(x,y,a);if(c)return[c==='E'?'n':c==='n'?'N':'Q','armF'];}
  for(const L of legs)if(L.part==='legB'){const c=legAt(x,y,L);if(c)return[c,'legB'];}
  return null;}
 const C=new Map();
 /* where anything can be: boxes round every part, so each row only samples its own span (about 3 times faster) */
 const tw=Math.max(rx,hw(dy),hw(TB+dy))+2,BX=[[-tw,tw,TB-RY-1,TT+RY+2]];for(const a of arms){const xs=[a[0][0],a[1][0],a[2][0]],ys=[a[0][1],a[1][1],a[2][1]];BX.push([Math.min(...xs)-5,Math.max(...xs)+5,Math.min(...ys)-5,Math.max(...ys)+5]);}
 for(const L of legs){const lx=L.x+L.ox;BX.push([Math.min(lx,L.x*.9)-5,Math.max(lx,L.x*.9)+5,L.lift-5,9+dy+3]);}
 for(const[bx,by,r]of BD)BX.push([bx-r-1,bx+r+1,by-r-1,by+r+1]);for(const[fx,fy,r]of foam)BX.push([fx-r-1,fx+r+1,fy-r-1,fy+r+1]);
 for(const k of tuft.keys()){const[x,y]=k.split(',').map(Number);BX.push([x,x,y,y]);}for(const k of drip.keys()){const[x,y]=k.split(',').map(Number);BX.push([x,x,y,y]);}
 /* slump: each row above the hips is drawn further over, growing toward the top (a bend in the build, the feet stay put) */
 for(let Y=-3;Y<=46;Y++){const yb=Y+o.sink,sx=o.slump&&yb>8?Math.round(o.slump*Math.pow(Math.min(1.2,(yb-8)/33),1.5)):0;let x0=1e9,x1=-1e9;for(const q of BX)if(yb>=q[2]&&yb<=q[3]){if(q[0]<x0)x0=q[0];if(q[1]>x1)x1=q[1];}
  if(x0>x1)continue;for(let x=Math.floor(x0);x<=Math.ceil(x1);x++){const r=at(x,yb);if(r)C.set((x+sx)+','+Y,r);}}
 /* internal outline where a part overlaps the one behind it */
 const m=new Map();for(const[k,[c,p]]of C){const[X,Y]=k.split(',').map(Number);let line=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=C.get((X+a)+','+(Y+b));if(q&&q[1]!==p&&SEP[q[1]]&&SEP[q[1]].includes(p)){line=1;break;}}m.set(X+','+(-Y),line?'k':dryC(c,X,Y));}
 return m;}

/* the creeping blob: a pulsing Physarum plasmodium, tubes streaming out to fan-shaped edges */
function blob(R,f,o){o=o||{};const m=new Map(),ph=f*Math.PI/2,ri=Math.ceil(R*1.25)+1;
 const edge=a=>R*(.86+.07*Math.sin(3*a+ph)+.05*Math.sin(5*a-ph+1))+R*.07*Math.abs(Math.sin(a*8+.6+ph*.25));
 const tubes=[];for(let k=0;k<7;k++)tubes.push(k*Math.PI*2/7+.3+.25*Math.sin(k*3));
 for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++){const x=i/1.1,y=-j,a=Math.atan2(y,x),d=Math.hypot(x,y),r=edge(a);if(d>r)continue;
  const nx=x/(d||1),ny=y/(d||1),l=nx*-.72+ny*.69,rim=r-d;let c='y';
  if(rim<1.25)c=l>.35?'h':l<-.55?'S':l<-.15?'Y':'y';else if(rim<2.3&&l<-.45)c='Y';
  else{let tub=0;for(let k=0;k<7;k++){const ta=tubes[k]+.15*Math.sin(d*.5+k),da=Math.abs(((a-ta+Math.PI*3)%(Math.PI*2))-Math.PI)*d;if(da<(d<R*.5?1.1:.7))tub=2;else if(d>R*.45){for(const s of[-.38,.38]){const tb=ta+s*(d-R*.45)/(R*.55),db=Math.abs(((a-tb+Math.PI*3)%(Math.PI*2))-Math.PI)*d;if(db<.6)tub=1;}}}
   if(rim<3.2&&!tub){const fl=a*R*1.5;if(fl-Math.floor(fl)<.22)tub=1;}
   if(tub){const s2=(d-f*R/4)%6;c=tub===2&&s2>=0&&s2<1.3?'h':tub===2?'A':'Y';}
   else if(hs(i,j)>.93)c='h';}
  if(Math.hypot(x+R*.42,y-R*.42)<1.3)c='w';else if(Math.hypot(x+R*.42,y-R*.42)<2.1&&c==='y')c='h';
  if(o.dry){const mm={h:'c',y:'f',Y:'F',S:'e',A:'F',w:'c'};c=mm[c]||c;}
  m.set(i+','+j,c);}
 return m;}

/* the slime rope from the stump's fist up to the score bar; sagging bezier, a glob travelling along it */
function tendril(x0,y0,x1,y1,f,u,sway){const m=new Map(),sw=sway==null?1.5:sway,a=f*Math.PI/2,mx=(x0+x1)/2+Math.sin(a)*sw,my=(y0+y1)/2-2-Math.hypot(x1-x0,y1-y0)*.14+Math.cos(a*.7)*sw*.6,B=t=>[(1-t)*(1-t)*x0+2*(1-t)*t*mx+t*t*x1,(1-t)*(1-t)*y0+2*(1-t)*t*my+t*t*y1];
 const N=Math.ceil(Math.hypot(x1-x0,y1-y0)*3);for(let n=0;n<=N;n++){const t=n/N,[x,y]=B(t),[x2,y2]=B(Math.min(1,t+.01)),tx=x2-x,ty=y2-y,L=Math.hypot(tx,ty)||1,nx=-ty/L,ny=tx/L;
  for(let s=-.3;s<=.31;s+=.3){const px=Math.round(x+nx*s),py=Math.round(y+ny*s),k=px+','+(-py),l=(nx*s)*-.72+(ny*s)*.69;m.set(k,l>.35?'h':l<-.35?'Y':'y');}}
 const G=u==null?[]:Array.isArray(u)?u:[u];for(const gu of G){if(gu<0||gu>1)continue;const[gx,gy]=B(gu),gr=1.7;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const d=Math.hypot(i,j);if(d<=gr){const l=(i*-.72+j*.69)/gr;m.set(Math.round(gx+i)+','+(-Math.round(gy+j)),d<1&&l>.1?'w':l>.3?'h':l<-.45?'Y':'l');}}}
 const[sx,sy]=B(.5),len=[1,2,3,2][Math.floor(f)%4];for(let k=1;k<=len;k++)m.set(Math.round(sx)+','+(-(Math.round(sy)-1-k)),k===len?'Y':'y');
 return m;}

/* the crust on the score bar's fill end: lumps of lime mould with slime veins, beads from level 2, drips under the bar */
function crust(lv,f){const m=new Map(),L=[[0,0,2.2],[-2.5,-.3,1.7],[2.4,-.2,1.6],[-4.6,-.6,1.3],[4.4,-.5,1.2],[-1,1.8,1.6],[1.6,1.6,1.4],[-6.4,-.8,1],[6.2,-.8,1],[0,3.2,1.2]].slice(0,[3,5,8,10][lv]);
 for(const[cx,cy,r]of L)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const d=Math.hypot(i,j);if(d>r)continue;const x=Math.round(cx+i),y=Math.round(cy+j),l=(i*-.72+j*.69)/r,k=x+','+(-y);m.set(k,l>.4?'l':l<-.4?'G':hs(x,y)>.8?'H':'g');}
 for(const[cx,cy]of L.slice(0,lv+2)){m.set(Math.round(cx)+','+(-Math.round(cy)),'y');m.set(Math.round(cx+1)+','+(-Math.round(cy)),'Y');}
 if(lv>=2)for(const[cx,cy]of[[-2,1.4],[2.2,2.4],[5,0]].slice(0,lv-1)){m.set(Math.round(cx)+','+(-Math.round(cy+1)),'p');m.set(Math.round(cx+1)+','+(-Math.round(cy+1)),'m');}
 for(const[dx,n]of[[-3,0],[1,1],[4,2]].slice(0,lv+1)){const len=[1,2,3,1][Math.floor(f+n)%4];for(let k=1;k<=len;k++)m.set(dx+','+(k+1),k===len?'Y':'y');}
 return m;}

/* every frame of every animation */
const FRAMES={};
for(let k=0;k<4;k++)FRAMES['walk'+k]=()=>stump({th:1,w:k/4,arms:'walk',look:1,f:k});
FRAMES.turn0=()=>stump({th:.6,f:0});FRAMES.turn1=()=>stump({th:.28,f:1});
for(let k=0;k<4;k++)FRAMES['idle'+k]=()=>stump({br:[0,.5,1,.5][k],f:k});
FRAMES.blink=()=>stump({br:.5,blink:1,f:1});FRAMES.lookL=()=>stump({look:-1,f:2});FRAMES.lookR=()=>stump({look:1,f:3});
for(let s=1;s<=3;s++)FRAMES['grow'+s]=()=>stump({stage:s,f:s});
FRAMES.steal0=()=>stump({stage:2,arms:'steal',f:0});FRAMES.steal1=()=>stump({stage:2,arms:'steal',mo:.55,slump:-1.5,f:1});
FRAMES.steal2=()=>stump({stage:2,arms:'steal',mo:1,br:.4,f:2});FRAMES.steal3=()=>stump({stage:2,arms:'steal',mo:.15,br:1,f:3});
FRAMES.p2a=()=>stump({stage:3,p2:1,arms:'roar',mo:.7,f:0});FRAMES.p2b=()=>stump({stage:3,p2:1,arms:'roar',mo:1,slump:-2,br:1,f:1});
FRAMES.p2idle=()=>stump({stage:3,p2:1,f:2});
FRAMES.beat0=()=>stump({stage:3,arms:'shock',brow:'worried',mo:.6,f:0});FRAMES.beat1=()=>stump({stage:3,arms:'shock',brow:'worried',mo:.6,slump:2,dry:.4,f:1});
FRAMES.beat2=()=>stump({stage:3,arms:'shock',blink:1,mo:.3,slump:4,dry:.8,sink:7,f:2});FRAMES.beat3=()=>stump({stage:3,arms:'hang',blink:1,mo:.2,slump:6,dry:1,sink:15,f:3});
for(let k=0;k<4;k++){FRAMES['blobS'+k]=()=>blob(11,k);FRAMES['blobL'+k]=()=>blob(18,k);}
FRAMES.blobDry=()=>blob(14,0,{dry:1});
for(let k=0;k<4;k++)FRAMES['crust'+k]=()=>crust(k,k);
FRAMES.tendril=()=>tendril(0,0,22,30,1,.45);

const SMM={pal,stump,blob,tendril,crust,FRAMES};
if(typeof module!=='undefined'&&module.exports)module.exports=SMM;else root.SMM=SMM;
})(typeof window!=='undefined'?window:globalThis);
