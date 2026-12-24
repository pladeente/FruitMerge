/* boss-melon.js (v1.215): The Melon Queen as Conquest, drawn by Duet (25 Dec 2026). Two parts: her pieces (MQN), then her scene (FXS.B_melon), her arena, her sky and the timings the engine shares (MLQ).
   Her rule is in engine.js (mlTick). Her map is MPF.melon in mapset.js. Loads after fx.js and boss-maestro.js (the kit NBK). */
/* The Melon Queen as Conquest: her drawing kit (MQN). Needs NBK (boss-maestro.js). One cell = one boss cell. Origin: the rim, under her middle, y down.
   Bold simple shapes, a few flat shades a material lit from the upper left, a thick dark outline, a big face. Every part is worked out from its numbers cell by cell, so a tilted head or a raised arm is drawn fresh, never turned as a picture. */
(function(root){
const K=NBK,{grid,part,put,has,ell,poly,cap,chain,line,by,hs,bake}=K,cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,u)=>a+(b-a)*u;
const C={ol:'#1c0a20',
 rind:['#2b7a34','#58b13a','#93dc4c','#ccf582'],str:['#0f3a26','#18552e','#217038','#2f8c40'],
 gown:['#0c2a22','#13412c','#1c5c36','#2f8043'],gst:['#2f8043','#4fa84a','#86cf56','#b8ec7c'],
 fl:['#8a1034','#c8204a','#ee4660','#ff8a94'],seed:'#1c0a20',
 gold:['#7a3c0c','#c07a10','#f4b81e','#ffe076','#fffbd2'],hot:['#7a0c14','#d42a10','#ff7a1e','#ffc84a','#fff6c0'],
 vel:['#3a0a2a','#5a1236','#861c44','#b23056'],wh:['#8f83b4','#c0b6dc','#ebe4f6','#ffffff'],
 lip:['#6a0a26','#b8143a','#e8304c','#ff96a6'],eye:['#5a0a3c','#c01c6c','#ff5a9c'],eyeH:['#c8200c','#ffd23a','#fff6a8'],shad:['#b0388c','#8a2474'],
 blush:'#ff8fa8',ruby:['#7a0a28','#d0183c','#ff4a5e','#ffb4b4'],thorn:['#143a22','#2f8c40','#ccf582']};
const P=(G,fn,o)=>part(G,fn,o||{ol:C.ol});
const G0=(w=160,h=236,ox=80,oy=106)=>{const G=grid(w,h,ox,oy);G.ol=C.ol;return G;};
/* a smooth curve through [y,x] points */
const crv=Q=>y=>{if(y<=Q[0][0])return Q[0][1];for(let k=0;k+1<Q.length;k++)if(y<=Q[k+1][0]){const a=Q[Math.max(0,k-1)],b=Q[k],c=Q[k+1],d=Q[Math.min(Q.length-1,k+2)],t=(y-b[0])/(c[0]-b[0]),h=c[0]-b[0],m0=(c[1]-a[1])/(c[0]-a[0]||1)*h,m1=(d[1]-b[1])/(d[0]-b[0]||1)*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b[1]+(t3-2*t2+t)*m0+(3*t2-2*t3)*c[1]+(t3-t2)*m1;}return Q[Q.length-1][1];};
const band=(R,v)=>R[cl(Math.floor(v*R.length),0,R.length-1)];

/* ---- the head: a watermelon. H = {x,y centre, s size, a tilt in radians} ---- */
const RX=23.5,RY=22;
const HD=o=>({x:o.x||0,y:o.y==null?-45:o.y,s:o.s||1,a:o.a||0});
/* the line she splits along, top to bottom */
const ZG=y=>{const q=((y+40)/7)%2;return(q<1?q:2-q)*5-2.5;};
/* run f over the cells of a box B [x0,y0,x1,y1] in head coordinates (cells at size 1, before the tilt), the whole head without one */
function onHead(G,o,f,B){const h=HD(o),c=Math.cos(h.a),s=Math.sin(h.a),b=B||[-25,-23.5,25,23.5],X0=[],Y0=[];for(const x of[b[0],b[2]])for(const y of[b[1],b[3]]){X0.push(h.x+(x*c-y*s)*h.s);Y0.push(h.y+(x*s+y*c)*h.s);}const i1=Math.max(...X0)+1,j1=Math.max(...Y0)+1;
 for(let j=Math.floor(Math.min(...Y0))-1;j<=j1;j++)for(let i=Math.floor(Math.min(...X0))-1;i<=i1;i++){const X=(i+.5-h.x)/h.s,Y=(j+.5-h.y)/h.s,hx=X*c+Y*s,hy=Y*c-X*s;if(hx<b[0]||hx>b[2]||hy<b[1]||hy>b[3]||o.half&&hx*o.half<ZG(hy)*o.half)continue;const q=f(hx,hy,i,j);if(q)put(G,i,j,q);}}
const inHead=(x,y)=>{const u=x/RX,v=y/RY;return Math.pow(Math.abs(u),2.15)+Math.pow(Math.abs(v),2.15)<=1;};
function rind(x,y,o={}){const u=x/RX,v=y/RY,r=Math.min(.999,u*u+v*v),w=Math.sqrt(1-r),L=cl(.16+.62*w-.36*u-.42*v,0,.999);
 const lon=Math.asin(cl(u/Math.sqrt(Math.max(.02,1-v*v)),-1,1)),q=lon*2.3+.5,n=Math.floor(q),f=q-n-.5,wd=.2+.085*(((v*3.4+n*.37)%1+1)%1<.5?1:-1);
 const face=Math.pow(Math.abs(x)/16.8,2.6)+Math.pow(Math.abs(y-1.5)/14.6,2.6)<1,st=Math.abs(f)<wd&&!face;const k=L>.8?3:L>.46?2:L>.24?1:0;return(st?C.str:C.rind)[k];}
function head(G,o={}){P(G,G=>onHead(G,o,(x,y)=>inHead(x,y)?rind(x,y,o):null));
 /* a shine on her brow, a curl of vine for a kiss curl */
 onHead(G,o,(x,y)=>{const a=(x+13.5)/3.6,b=(y+11.5)/1.7,q=a+b*.5;return a*a+(b+a*.55)*(b+a*.55)<1?C.rind[3]:null;},[-19,-15,-8,-7]);
 onHead(G,o,(x,y)=>{for(const s of[-1,1]){const a=(x-s*16)/3.7,b=(y-8.6)/2.3,d=a*a+b*b;if(d<1)return C.blush;}return null;},[-21,5,21,12]);
 if(!o.nonose)onHead(G,o,(x,y)=>{if(Math.abs(y-6.8)<.55&&Math.abs(Math.abs(x)-1.5)<.6)return C.rind[0];if(x>.6&&x<2.2&&y>2&&y<6.2)return C.rind[1];return null;},[-3,0,4,8]);
 onHead(G,o,(x,y)=>Math.hypot(x+12.6,y-12.8)<.95?C.seed:null,[-15,10,-10,15]);}

/* ---- her eyes. lid 0 wide .. .42 haughty .. 1 shut, lk [-1..1,-1..1], mad: phase 2, big: shock ---- */
function eyes(G,o={}){const lid=o.lid==null?.42:o.lid,[lx,ly]=o.lk||[0,0],mad=o.mad||0,big=o.big||0,W=big?7:7.2;
 const cx=10.2,cy=1.4,up=(e,L)=>{/* the upper lid line at e -1 inner .. 1 outer */const open=-(big?7.4:5.6)*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(e),2.4))),lo=(big?5:3.6)*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(e),2.2)));return lp(open,lo,L)+(mad?-e*2.6+(e<0?1.2:0):-e*1.25);},dn=e=>(big?5:3.6)*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(e),2.2)))-e*.7;
 for(const s of[-1,1]){const EB=[s>0?0:-25,-13,s>0?25:0,9],E=(x,y)=>[(x*s-cx)/W,y-cy];
  /* eyeshadow from the lid up to the crease */
  if(!big)onHead(G,o,(x,y)=>{const[e,v]=E(x,y);if(Math.abs(e)>1.02)return null;const a=up(e,lid),b=up(e*.96,0)-.7+(mad?.9:0);return v>=b&&v<=a?(mad?C.str[1]:v<b+1.5?C.shad[1]:C.shad[0]):null;},EB);
  P(G,G=>onHead(G,o,(x,y)=>{const[e,v]=E(x,y);if(Math.abs(e)>1)return null;const a=up(e,lid),b=dn(e);if(v<a||v>b)return null;return mad?(v<a+1.5?C.eyeH[0]:C.eyeH[1]):v<a+2.1?C.wh[1]:C.wh[3];},EB),{ol:null});
  /* the iris */
  if(lid<.9){const ix=lx*2.7*(1),iy=(big?-.8:.1)+ly*1.4,r=big?2.4:mad?3.1:3.5;onHead(G,o,(x,y)=>{const[e,v]=E(x,y);if(Math.abs(e)>.97||v<up(e,lid)||v>dn(e)-.1)return null;const a=x-s*cx-ix+(s*(mad?.6:.3)),b=y-cy-iy,d=Math.hypot(a,b);if(d>r)return null;
    if(mad)return Math.abs(a)<1.05-Math.abs(b)*.18?C.seed:d>r-1?C.eyeH[0]:C.eyeH[2];if(big)return C.seed;if(Math.hypot(a+1.2,b+1.2)<1.05)return'#ffffff';return d<1.9?C.seed:d>r-.9?C.eye[0]:b>.4?C.eye[2]:C.eye[1];},EB);}
  /* the lash line, a wing and two long lashes at the outer corner */
  onHead(G,o,(x,y)=>{const[e,v]=E(x,y);if(e>-1.06&&e<1.12){const a=up(cl(e,-1,1),lid)-Math.max(0,e-1)*9;if(v>a-1.7-(e>.2?.5:0)&&v<a+.35)return C.seed;}const X=x*s-cx-W,Y=v-up(1,lid);
   for(const[dx,dy,l]of big?[[1,-.7,3.4],[.75,-1,3]]:[[1,-.62,4.4],[1,-.12,3.4]]){const n=Math.hypot(dx,dy),t=(X*dx+Y*dy)/n,d=Math.abs(X*dy-Y*dx)/n;if(t>-1.5&&t<l&&d<.95-t*.14)return C.seed;}
   const b=dn(cl(e,-1,1));if(Math.abs(e)<.94&&v>b-.25&&v<b+.72)return mad||big?C.seed:C.str[1];return null;},EB);}}
/* her brows: one raised, or both down in a V */
function brows(G,o={}){const mad=o.mad||0,big=o.big||0,r=o.br==null?1:o.br;for(const s of[-1,1])onHead(G,o,(x,y)=>{const e=(x*s-10.4)/7.6;if(Math.abs(e)>1)return null;const lift=s>0?r*2.4:0,t=mad?-6-e*3.8-(1-e*e)*.4:big?-12.6-(1-e*e)*2:-8.6-lift-(1-e*e)*2.2-e*(s>0?.9:.2),w=mad?1.9-e*.55:1.3-e*.45;return Math.abs(y-t)<w?C.str[0]:null;},[s>0?2:-19,-18,s>0?19:-2,2]);}

/* ---- her mouth: 'smirk', 'grin' (pleased), 'oh' (shock), 'pout' ---- */
const MO={smirk:[[-9,11.4],[-4,13],[1,13.1],[6,11.8],[10.6,8.2]],grin:[[-10.8,9.8],[-5,13],[1,13.6],[7,11.8],[12.4,6.6]],pout:[[-6.4,13.2],[-3,12.5],[0,12.8],[3,12.5],[6.4,13.2]]};
function mouth(G,o={}){const k=o.mo||'smirk';if(k==='oh'){P(G,G=>onHead(G,o,(x,y)=>{const a=x/5.4,b=(y-13.4)/5.6,d=a*a+b*b;return d<1?(d>.52?(y<12.4?C.lip[2]:C.lip[1]):y>15?C.fl[1]:C.seed):null;},[-7,6,7,20]));return;}
 const Q=MO[k],f=crv(Q),x0=Q[0][0],x1=Q[Q.length-1][0],op=o.op||0;
 P(G,G=>onHead(G,o,(x,y)=>{if(x<x0||x>x1)return null;const e=(x-x0)/(x1-x0)*2-1,m=f(x),th=Math.sqrt(Math.max(0,1-e*e)),bow=Math.exp(-Math.pow((x-.2)/1.3,2))*1,U=2.7*Math.pow(th,.8)-bow,D=3.5*Math.pow(th,.85)+op*th,v=y-m;if(v<-U||v>D)return null;
  if(Math.abs(v)<.62)return C.seed;if(op&&v>0&&v<op*th)return x>-6&&x<7?C.wh[3]:C.seed;if(v<0)return v<-U+.9&&x<2?C.lip[2]:C.lip[1];return Math.hypot((x+3)/2.6,(v-op*th-1.5)/.8)<1?C.lip[3]:v>D-.9?C.lip[1]:C.lip[2];},[-12,3,14,21]));
 /* the corner tucks up into her cheek */
 if(k!=='pout')onHead(G,o,(x,y)=>{const a=x-x1,b=y-Q[4][1];return Math.abs(Math.hypot(a+.4,b+.4)-2.9)<.55&&a>.2&&b<2.2&&b>-2.4?C.str[0]:null;},[8,2,18,14]);}

/* ---- phase 2: her rind has torn from ear to ear. op 0..1 how far it gapes ---- */
function maw(G,o={}){const op=o.op==null?.6:o.op,W=21,zig=x=>{const q=((x/2.6)%1+1)%1;return(q<.5?q:1-q)*2;},mid=x=>10.2-Math.pow(Math.abs(x)/W,2)*7.6,hh=x=>Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/W,2.6)),.6);
 const T=[[-16.4,3,3.6],[-11.4,3.6,5.6],[-5.7,3.4,4.8],[0,3.6,6],[5.7,3.4,4.8],[11.4,3.6,5.6],[16.4,3,3.6]],B=[[-13.6,3,3.4],[-8.4,3.4,4.8],[-2.8,3.2,4],[2.8,3.2,4],[8.4,3.4,4.8],[13.6,3,3.4]];
 P(G,G=>onHead(G,o,(x,y)=>{if(Math.abs(x)>W||!inHead(x*1.02,y*.98))return null;const m=mid(x),h=hh(x),t=m-(1.4+5.6*op)*h-zig(x)*1.1*h,b=m+(1.6+7.4*op)*h+zig(x+1.3)*1.1*h;if(y<t||y>b)return null;const dt=y-t,db=b-y,e=Math.min(dt,db);
  if(e<1.1)return C.wh[3];if(e<2)return'#ffc4b4';
  const k=.35+.75*op;for(const[X,w,L]of T){const v=dt-1.5,q=Math.abs(x-X)/(w*.62);if(v>0&&v<L*k&&q<1-v/(L*k)*.8)return x-X<-.6&&v<L*k*.6?'#7a4a78':C.seed;}for(const[X,w,L]of B){const v=db-1.5,q=Math.abs(x-X)/(w*.62);if(v>0&&v<L*k*.9&&q<1-v/(L*k*.9)*.8)return x-X<-.6&&v<L*k*.5?'#7a4a78':C.seed;}
  const d=Math.hypot(x/W,(y-m-1.4*op)/(1.4+7*op));return d<.3?'#64082c':d<.56?C.fl[0]:d<.8?C.fl[1]:C.fl[2];},[-22,-6,22,22]));}

/* ---- beaten: a crack runs down her face (u 0..1), then she opens like a cut melon: o.half -1 left, 1 right, w how much flesh shows ---- */
function crack(G,o={}){const u=o.u,y1=lp(-RY,RY,u);onHead(G,o,(x,y)=>{if(y>y1||!inHead(x,y))return null;const d=Math.abs(x-ZG(y)),w=.7+2.6*u*(1-Math.pow(Math.abs(y+4)/28,2));return d<w-1.5?C.fl[1]:d<w-.6?C.wh[3]:d<w+.4?C.seed:null;},[-8,-23,8,23]);
 for(const[a,b,l,s]of[[-12,-10,7,1],[-3,-4,8,-1],[5,4,7,1],[11,-2,6,-1]])if(u>.35)onHead(G,o,(x,y)=>{const t=(x-ZG(a))*s;return t>0&&t<l*u&&Math.abs(y-a-t*.6-((Math.floor(t)&1)?.8:0))<.6?C.seed:null;},[-13,a-2,13,a+9]);}
function cut(G,o={}){const w=o.w,h=o.half;P(G,G=>onHead(G,o,(x,y)=>{if(!inHead(x*1.02,y*1.02))return null;const e=Math.sqrt(Math.max(0,1-Math.pow(y/(RY*.99),2))),d=(x-ZG(y))*h,W=w*e;if(d>W)return null;const q=W-d;if(q<1.1)return C.str[2];if(q<2.6)return C.wh[3];if(q<3.6)return'#ffc4b4';const n=Math.floor((y+40)/6),fy=(y+40)/6-n;return Math.abs(d-(W*.5+(n%2?2.4:-1.6)))<1&&fy>.2&&fy<.62&&W>8?C.seed:d<W*.35?C.fl[3]:C.fl[2];}));}

/* ---- the crown: five tall points with pearls over a velvet cap, a jewelled band. hot: it glows ---- */
function crown(G,o={}){const R=o.hot?C.hot:C.gold,HB=-19,W=17.5,PT=[[-15.4,10],[-8,13.5],[0,17],[8,13.5],[15.4,10]],dip=x=>Math.pow(x/W,2)*-2.6,flare=y=>1+Math.max(0,HB-y)*.013;
 P(G,G=>onHead(G,o,(x,y)=>{const X=x,t=HB-3-11*Math.sqrt(Math.max(0,1-Math.pow(X/15.5,2)));return Math.abs(X)<15&&y<HB&&y>t?(X<-6&&y<HB-6?C.vel[3]:X>7?C.vel[1]:C.vel[2]):null;},[-16,-34,16,-18]));
 P(G,G=>onHead(G,o,(x,y)=>{const X=x/flare(y);if(Math.abs(X)>W)return null;let h=0;for(const[p,q]of PT)h=Math.max(h,q-Math.abs(X-p)*2.35);h=Math.max(h,3.4);const b=HB-dip(X),t=b-h-3;if(y>b+3.4||y<t)return null;const u=X/W;return y<t+1.3&&X<8?R[4]:u<-.55?R[3]:u<.35?(y<b-1&&((X+20)%8.2)<2.2?R[3]:R[2]):u<.8?R[2]:R[1];},[-24,-41,24,-14]));
 /* the band, jewels, pearls */
 P(G,G=>onHead(G,o,(x,y)=>{const b=HB-dip(x)-.2,v=y-b;if(Math.abs(x)>W+.6||v<-1.2||v>4.2)return null;return v<0?R[4]:v>3.1?R[1]:x>W*.55?R[1]:R[2];},[-19,-22,19,-11]));
 [[-12.6,'b'],[-6.4,'r'],[0,'g'],[6.4,'r'],[12.6,'b']].forEach(([X,k])=>{const J=k==='b'?['#1c5aa8','#4cc9f0','#d8fbff']:k==='g'?['#8a1034','#ff4a5e','#ffd0d0']:['#1f7a3c','#63d471','#e2ffd8'],r=k==='g'?2.5:1.7;P(G,G=>onHead(G,o,(x,y)=>{const a=(x-X)/r,b=(y-(HB-dip(X)+1.4))/(r*.9),d=Math.abs(a)+Math.abs(b)*.9;return d<1.15?(a+b<-.5?J[2]:a+b>.5?J[0]:J[1]):null;},[X-4,-22,X+4,-11]));});
 for(const[p,q]of PT){const Y=HB-dip(p)-q-4.2,X=p*flare(Y),r=p===0?2.7:2.1;P(G,G=>onHead(G,o,(x,y)=>{const a=(x-X)/r,b=(y-Y)/r,d=a*a+b*b;return d<=1?(p===0?(a+b<-.4?C.ruby[3]:a+b>.5?C.ruby[1]:C.ruby[2]):a+b<.1?C.wh[3]:C.wh[1]):null;},[X-4,Y-4,X+4,Y+4]));}}

/* ---- the lace collar that frames her face ---- */
const CO={x:0,y:-38,r:35};
function collar(G,o={}){const y0=CO.y+(o.dy||0),N=15;P(G,G=>{for(let j=-76;j<0;j++)for(let i=-40;i<40;i++){const x=i+.5,y=j+.5-y0,r=Math.hypot(x,y),a=Math.atan2(x,-y);if(Math.abs(a)>2.12)continue;const q=(a/2.12*N/2+N/2+.0),f=q-Math.floor(q),R=CO.r-1.8+2.9*Math.sqrt(Math.max(0,1-Math.pow(f*2-1,2)));if(r>R||r<4)continue;
  let k=f<.2?1:f>.86?0:2;if(R-r<1.3)k=3;else if(r>28&&r<29.4&&k)k=1;else if(Math.hypot((f-.52)*R*.28,r-25)<1.5)k=0;else if(k===2&&x<0&&f<.6)k=3;if(a>1.1&&k>0)k--;put(G,i,j+0,C.wh[k]);}});}

/* ---- the throne: a gold arch, wine velvet, and a fan of gold arrows behind it like a rising sun ---- */
const TH={y:-46,r:44};
function arrow(G,a,r0,r1,o={}){const dx=Math.sin(a),dy=-Math.cos(a),at=(r,n)=>[dx*r-dy*n,TH.y+dy*r+dx*n],R=C.gold;
 P(G,G=>cap(G,...at(r0,0),1.5,...at(r1-7,0),1.5,(i,j,s,n)=>n>.2?R[1]:R[2]));
 P(G,G=>{poly(G,[at(r1,0),at(r1-9,-4.6),at(r1-6.8,0)],R[3]);poly(G,[at(r1,0),at(r1-9,4.6),at(r1-6.8,0)],R[1]);});}
const FAN=[-5,-4,-3,-2,-1,0,1,2,3,4,5];
function arrows(G,up=()=>1){for(const k of FAN){const u=up(k);if(u>.02)arrow(G,k*.345,30,30+(k%2?20:26)*u);}}
function arch(G,o={}){const R=C.gold,r=TH.r;P(G,G=>{for(let j=-94;j<4;j++)for(let i=-46;i<46;i++){const x=i+.5,y=j+.5-TH.y,d=y<0?Math.hypot(x,y):Math.abs(x);if(d>r)continue;if(d>r-7){const e=r-d,ang=y<0?Math.atan2(x,-y)*r:1.57*r*Math.sign(x)+y*Math.sign(x),rp=((ang/9)%1+1)%1;const lft=x*.5+Math.min(0,y)*.7<0;let c=e<1.4?(lft?4:1):e<2.4?1:e<4.8?(rp<.12?1:e<3.6?3:2):e<5.8?1:lft?2:3;if(!lft&&c>1&&e<5)c--;put(G,i,j,R[c]);}
  else{const u=(x+y+400)/9,v=(x-y+400)/9,fu=u-Math.floor(u),fv=v-Math.floor(v);put(G,i,j,fu<.12&&fv<.12?R[3]:fu<.11||fv<.11?C.vel[0]:fu<.4&&fv<.45?C.vel[2]:C.vel[1]);}}});
 /* a round stud where each arrow meets the arch */
 for(const k of FAN){const a=k*.345,x=Math.sin(a)*(r-3.4),y=TH.y-Math.cos(a)*(r-3.4);if(Math.abs(k)>4||Math.abs(k)<2)continue;P(G,G=>ell(G,x,y,2.5,2.5,(i,j,u,v)=>u+v<-.4?C.ruby[3]:u+v>.6?C.ruby[0]:C.ruby[k?1:2]));}}

/* ---- her body: a cape of rind lined with melon flesh, an ermine edge, a green bodice under gold ---- */
const OUTX=crv([[-27,9],[-25,20],[-22,32],[-16,44],[-7,53],[6,60],[28,65],[70,69],[130,71]]),EDGE=crv([[-27,5],[-22,11],[-14,20],[-6,31],[2,42],[8,48],[14,49.5],[130,49.5]]);
function cape(G,o={}){const w=o.sw||0,op=o.open==null?1:o.open,y1=o.y1==null?130:o.y1;
 P(G,G=>{for(let j=-28;j<Math.min(y1,20);j++){const X=OUTX(j)-3;for(let i=-Math.floor(X);i<X;i++){const x=Math.abs(i+.5);if(x>EDGE(j)*op+3)continue;const n=Math.floor((j+40)/7),sx=(x+(n%2)*4.5)/9,q=sx-Math.floor(sx),v=(j+40)/7-n;put(G,i,j,Math.hypot((q-.5)*9*.9,(v-.5)*7*.62)<1.5?C.seed:x<16?C.fl[0]:i<0?C.fl[2]:C.fl[1]);}}});
 for(const s of[-1,1])P(G,G=>{for(let j=-28;j<y1;j++){const X=OUTX(j),e0=EDGE(j)*op+(j>14?.8*Math.sin(j*.07+w):0);for(let a=0;a<76;a++){const x=a+.5;if(x>X||x<e0)continue;const t=X-x,d=x-e0;let c;if(d<7.6){/* ermine */const n=Math.floor((j+60)/6.5),q=(j+60)/6.5-n,ox=(n%2?2.2:5),sp=Math.abs(d-ox)<.95&&q>.25&&q<.72||Math.abs(d-ox)<.5&&q>=.7&&q<.9;c=sp?C.seed:d<1.1?C.wh[s<0?3:1]:d>6.4?C.wh[0]:s<0&&d<4?C.wh[3]:C.wh[2];}
   else{const u=(x-e0-7.6)/Math.max(6,X-e0-7.6),z=u*2.6+.32*Math.sin(j*.21+s+w*.5)+.16*Math.sin(j*.47)+.2,f=z-Math.floor(z),st=f<.36,k=t<2?(s<0?3:1):t<5&&s<0?2:s>0&&t<6?0:1;c=(st?C.gst:C.gown)[k];}
   put(G,s<0?-1-a:a,j,c);}}});}
function bodice(G,o={}){const dy=o.dy||0;P(G,G=>{for(let j=-28;j<3;j++){const w=lp(11,16.5,cl((j+28)/30,0,1));for(let i=-Math.ceil(w);i<w;i++){const x=i+.5;if(Math.abs(x)>w)continue;const z=x*.23+.28*Math.sin(j*.55),f=z-Math.floor(z);put(G,i,j+dy,(f<.3?C.gst:C.gown)[x<-7?2:x>8?0:1]);}}});
 for(const s of[-1,1])P(G,G=>poly(G,[[s*3,3+dy],[s*7,3+dy],[s*12.5,-28+dy],[s*9,-28+dy]],s<0?C.gold[3]:C.gold[2]));
 /* a heavy gold chain with a ruby cut like a slice of melon */
 for(let k=-4;k<=4;k++){const x=k*2.9,y=-14.4-Math.abs(k)*Math.abs(k)*.62+dy;P(G,G=>ell(G,x,y,2,2,(i,j,u,v)=>u+v<-.3?C.gold[4]:u+v>.7?C.gold[1]:C.gold[3]));}
 P(G,G=>{for(let j=0;j<8;j++)for(let i=-7;i<7;i++){const x=i+.5,y=j+.5,d=Math.hypot(x,y);if(d>7)continue;put(G,i,j-12+dy,d>5.9?C.gst[1]:d>5.1?C.wh[3]:(Math.abs(Math.abs(x)-2.5)<.6&&y>1.2&&y<3||Math.abs(x)<.6&&y>3&&y<4.6)?C.seed:x<-1&&y<2.4?C.fl[3]:C.fl[2]);}});}

/* ---- arms: a full green sleeve to the elbow, a long white glove after it ---- */
function sleeve(G,a,b){P(G,G=>chain(G,[[a[0],a[1],7.4],[lp(a[0],b[0],.45),lp(a[1],b[1],.45)-1,8.4],[b[0],b[1],6.4]],(i,j,t,n,d)=>{const f=((t*3.1+n*.32)%1+1)%1;return(f<.3?C.gst:C.gown)[n*(b[0]<a[0]?-1:1)>.35?1:d>.75&&n<-.3?0:1+(Math.abs(n)<.4?1:0)];}));
 P(G,G=>cap(G,lp(a[0],b[0],.9),lp(a[1],b[1],.9),5.4,b[0],b[1],5.8,(i,j,s,n)=>C.gold[n<-.3?3:n<.4?2:1]));}
function glove(G,b,h,r=4.6){P(G,G=>chain(G,[[b[0],b[1],5],[lp(b[0],h[0],.6),lp(b[1],h[1],.6),4.4],[h[0],h[1],r-.6]],(i,j,t,n)=>{const v=n*(h[0]<b[0]?-1:1);return C.wh[v<-.35?1:v<-.05?2:v>.7?2:3];}));}
/* four fingers and a thumb laid over the rim. f: which finger is up (-1 none), s: which side the thumb is, claw 0/1 */
function handRim(G,x,y,s,f=-1,o={}){P(G,G=>ell(G,x,y-2.4,8,4.6,(i,j,u,v)=>C.wh[v<-.35?3:u*s>.6?1:2]));
 for(let k=3;k>=0;k--){const q=(k-1.5)*4.1,up=f===k?1:0,X=x+q*1.0,L=[7,8.6,8.2,6.4][s>0?k:3-k]-(up?4:0);P(G,G=>chain(G,[[X,y-3.4-up*1.6,2.35],[X+q*.06,y+1-up*2.6,2.3],[X+q*.1,y+L*.62-up,2]],(i,j,t,n)=>C.wh[n>.45?1:t<.12?2:3]));
  if(o.claw)P(G,G=>poly(G,[[X+q*.1-1.9,y+L*.62],[X+q*.1+1.9,y+L*.62],[X+q*.14,y+L*.62+7]],(i,j,u)=>C.thorn[u<.4?2:u<.75?1:0]));}
 if(!o.claw){const X=x+(s>0?-2.05:2.05)+0,Y=y-.4-(f===(s>0?1:2)?2.6:0);P(G,G=>{for(let a=-2;a<2;a++)for(let b=0;b<2;b++)put(G,X+a,Y+b,C.gold[a<0?3:1]);});P(G,G=>ell(G,X,Y+.8,1.6,1.6,(i,j,u,v)=>C.ruby[u+v<0?3:2]));}}
/* a fist: round a rod (rod=1) or under her cheek */
function fist(G,x,y,s,o={}){P(G,G=>ell(G,x,y,6.4,5.8,(i,j,u,v)=>C.wh[u+v<-.2?3:u+v>.9?1:2]));for(let k=0;k<4;k++){const Y=y-4.4+k*3,X=x-s*2.6;P(G,G=>cap(G,X-s*2.4,Y,1.7,X+s*3,Y,1.8,(i,j,t,n)=>C.wh[n*s>.3?1:3]));}P(G,G=>cap(G,x+s*1,y-5.2,2,x-s*4.6,y-6.2,1.9,(i,j,t,n)=>C.wh[3]));}

/* a hand cupped round something big: fingers come over its front, the thumb on top */
function palm(G,x,y,s,o={}){P(G,G=>ell(G,x+s*3,y,5.4,7.4,(i,j,u,v)=>C.wh[u+v<-.3?3:u*s>.4?1:2]));for(let k=0;k<4;k++){const Y=y-5+k*3.7+(o.f===k?-1:0),L=[8,9.6,9,7][k]-(o.f===k?2.4:0);P(G,G=>cap(G,x+s*3,Y,2.1,x-s*(L-3),Y+(k-1.5)*.7,1.8,(i,j,t,n)=>C.wh[n*s>.35?1:t>.8&&s<0?2:3]));}P(G,G=>cap(G,x+s*3,y-7,2.3,x-s*2.4,y-10.6,1.9,(i,j,t,n)=>C.wh[n*s>.4?1:3]));}
/* a hand flung open. a: which way it points */
function open(G,x,y,s,a=0,o={}){const q=[[-1.05,8.4,2],[-.42,10.4,2.2],[0,11.2,2.2],[.4,10.4,2.1],[.86,8.6,1.9]];q.forEach(([d,L,r])=>{const A=a+d*s,X=x+Math.sin(A)*L,Y=y-Math.cos(A)*L;P(G,G=>cap(G,x+Math.sin(A)*3,y-Math.cos(A)*3,r+.3,X,Y,r,(i,j,t,n)=>C.wh[n>.4?1:3]));if(o.claw)P(G,G=>poly(G,[[X-Math.cos(A)*1.8,Y-Math.sin(A)*1.8],[X+Math.cos(A)*1.8,Y+Math.sin(A)*1.8],[X+Math.sin(A)*6,Y-Math.cos(A)*6]],(i,j,u)=>C.thorn[u<.4?2:1]));});P(G,G=>ell(G,x,y,5.6,5.6,(i,j,u,v)=>C.wh[u+v<-.1?3:u+v>.9?1:2]));}

/* ---- the sceptre: a gold rod, a crowned ball of rind over a ruby ---- */
function sceptre(G,x0,y0,x1,y1,o={}){const R=o.hot?C.hot:C.gold,L=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/L,dy=(y1-y0)/L,at=(r,n)=>[x0+dx*r-dy*n,y0+dy*r+dx*n];
 P(G,G=>cap(G,x0,y0,1.9,x1,y1,1.9,(i,j,s,n)=>R[n>.35?1:n>-.4?2:3]));for(const r of[1,L*.3,L*.62,L-3])P(G,G=>cap(G,...at(r,-2.4),1.4,...at(r,2.4),1.4,(i,j,s)=>R[s<.35?1:s<.75?2:4]));
 const c=at(L+6,0);for(const s of[-1,1])P(G,G=>chain(G,[[...at(L-1,s*1.5),1.5],[...at(L+3,s*7),1.7],[...at(L+9,s*8.2),1.4],[...at(L+12,s*5.6),1]],(i,j,t)=>R[s>0?3:1]));
 P(G,G=>ell(G,c[0],c[1],6.2,6.2,(i,j,u,v)=>{const d=u*.7+v;return Math.hypot(u+.4,v+.42)<.24?'#ffffff':d<-.55?C.ruby[3]:d<.25?C.ruby[2]:C.ruby[1];}));
 const t=at(L+13.6,0);P(G,G=>poly(G,[at(L+11.4,-2.6),at(L+18.5,0),at(L+11.4,2.6)],R[3]));}
/* a white flag on a stick, in a glove that comes up from behind the jar. a: its lean, f 0..3 the ripple */
function flag(G,a,f){const L=34,dx=Math.sin(a),dy=-Math.cos(a),at=(r,n)=>[dx*r-dy*n,-16+dy*r+dx*n];P(G,G=>cap(G,...at(-6,0),1.3,...at(L,0),1.3,(i,j,s,n)=>C.gold[n>.2?1:2]));P(G,G=>{for(let j=0;j<16;j+=.5)for(let i=0;i<24;i+=.5){const q=Math.sin(i*.34-f*1.571),p=at(L-1-j-q*(i/24)*2.6,i+1),e=Math.sin(i*.34-f*1.571+1);put(G,p[0],p[1],C.wh[e>.5?1:e>-.2?3:2]);}});
 P(G,G=>cap(G,0,22,5,...at(-2,0),4.4,(i,j,s,n)=>C.wh[n>.4?1:n<-.5?2:3]));fist(G,...at(0,0),-1);}
root.MQN={flag,C,P,G0,HD,RX,RY,onHead,inHead,rind,head,eyes,brows,mouth,maw,crack,cut,ZG,crown,collar,arrows,arrow,arch,FAN,TH,CO,cape,bodice,sleeve,glove,handRim,fist,palm,open,sceptre,crv,cl,lp,OUTX,EDGE};
})(typeof window!=='undefined'?window:globalThis);

/* The Melon Queen as Conquest: her jar scene. Sets FXS.B_melon, ARENA.B_melon, BSKYB.melon and FXBD.melon.
   Reads l: p, ph, done, hx, hy, hr, q = her Watermelon in the jar {x,y,r}, mh = seconds until she lets go of it (null once it has dropped, or on a jar that was loaded), map = 1 on the run map.
   Event: mrock {x,y,r}: the rock is hers to throw. It lands MLQ.rock seconds later. */
(function(){
const M=MQN,K=NBK,{C,cl,lp,HD}=M,{grid,part,put,ell,poly,cap,chain,by,hs,bake}=K,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);},st=(v,f)=>Math.floor(v*f+.001)/f,P2=M.P;
/* timings the engine shares: hold = when her Watermelon drops, up = how high above the line she lets go (jar widths), rock = from the phase 2 roar to the rock landing, z = the closest the camera may stand, so her cape and sceptre are in view on a tall phone too */
if(typeof window!=='undefined'&&!window.MLQ)window.MLQ={hold:2.3,up:.22,rock:1.5,z:.76};
BSKYB.melon=1.2;FXBD.melon=5.2;
ARENA.B_melon={sky:['#150b2e','#c49cc4'],gr:'#22143e',wx:'petals',wn:.55,wc:['#ffffff','#e8c8ec','#ff8a94'],dk:0,jar:['#b8a4e0',.06],vg:.35};
const SKY=[['#150b2e','#1f1244','#2c1c5e','#3e2a78','#563c90','#7454a4','#9a74b4','#c49cc4','#ecc8d4'],['#1c0414','#30081e','#4a0c28','#680f30','#8a1636','#ac223a','#d03c3c','#ec6640','#fa9a50']];
const MOON=[['#8e78bc','#b4a2d8','#d8ccee','#f6f0ff','#e4daf6'],['#7a1430','#a81e34','#d8383a','#ff7a48','#f25a40']],CITY=[['#4a3680','#36265f','#24163f','#ffd98a'],['#5a1030','#400a26','#2a0618','#ffb04a']];
const F=FXS.B_melon={L:null,HY:-45,
 lay(g){const W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||ZBS,MLQ.z,(H+(typeof G!=='undefined'&&G.wd?G.ovY||0:0))/(BSKYB.melon*W+H-l0)),wd=typeof G!=='undefined'&&G.wd?1:0,ov=typeof G!=='undefined'&&G.ovY||0,sl=W/2-(W/2-(wd?G.wx[0]:0))/z,sr=W/2+((wd?G.wx[1]:W)-W/2)/z,so=H-(H+ov)/z,hb=H+(60-H)/z,Q=Math.min(fxBP(g),Math.floor((fxRim(g)-hb)/96*20)/20),x0=Math.round((g.L+g.R)/2/Q)*Q,rim=Math.round(fxRim(g)/Q)*Q,Y={Q,sl,sr,st:so,x0,rim,k:[W,H,Q,Math.round(sl),Math.round(so)].join()};if(!F.L||F.L.k!==Y.k)F.L={k:Y.k,m:new Map()};return Y;},
 p(k,fn,d){let v=F.L.m.get(k);if(v===undefined){if(d){const G=grid(...d);G.ol=C.ol;fn(G);v=bake(G);}else v=fn();F.L.m.set(k,v);if(F.L.m.size>700){const o=F.L.m.keys().next().value;F.L.m.delete(o);}}return v;},
 blit(c,b,Y,dx=0,dy=0){if(!b)return;c.imageSmoothingEnabled=false;c.drawImage(b.cv,Y.x0+(b.ax+dx)*Y.Q,Y.rim+(b.ay+dy)*Y.Q,b.w*Y.Q,b.h*Y.Q);},
 /* ---- the place: night over a city she has just taken. A pale moon the size of the throne room, her colours on every tower ---- */
 field(g,r){const Y=F.lay(g),{Q}=Y,i0=Math.floor((Y.sl-Y.x0)/Q)-2,i1=Math.ceil((Y.sr-Y.x0)/Q)+2,j0=Math.floor((Y.st-Y.rim)/Q)-2,j1=Math.ceil((g.H-Y.rim)/Q)+2,G=grid(i1-i0,j1-j0,-i0,-j0);G.ol=null;const S=SKY[r],H=-6,N=MOON[r],T=CITY[r];
  for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const u=cl((j+104)/(H+104),0,.999)*S.length,b=Math.floor(u),f=u-b;put(G,i,j,S[f>.82&&(i+j)&1?Math.min(8,b+1):b]);}
  /* stars */
  for(let k=0;k<70;k++){const x=i0+hs(k,3)*(i1-i0),y=j0+hs(k,5)*50;put(G,x,y,N[k%3===0?3:1]);if(k%9===0){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])put(G,x+a,y+b,N[0]);}}
  /* the moon, with flat seas and a soft ring */
  const mx=0,my=-52,mr=62;for(let j=j0;j<H;j++)for(let i=-90;i<90;i++){const x=i+.5-mx,y=j+.5-my,d=Math.hypot(x,y);if(d>mr+7)continue;if(d>mr+3){if((i+j)&1)put(G,i,j,N[0]);continue;}if(d>mr){put(G,i,j,N[0]);continue;}put(G,i,j,d>mr-2.5?N[1]:Math.hypot(x+7,y+7)<mr-9?N[3]:N[2]);}
  for(const[x,y,a]of[[-52,-60,5],[-46,-78,3.4],[51,-70,4.6],[54,-50,6],[-55,-38,4.4],[44,-88,3.4],[-34,-98,4.4],[58,-34,3]])ell(G,x,y,a,a*.86,(i,j,u,v)=>u+v<-.5?N[1]:N[4]);
  /* long flat clouds drawn across it */
  for(const[x,y,l]of[[-66,-30,22],[64,-42,20],[-70,-74,14],[70,-82,16]])for(let a=0;a<3;a++){const n=l-a*5;for(let i=-n;i<n;i++)if(i>-n+2&&i<n-2||(i+a)&1)put(G,x+i+a*3,y-a,a===2?S[6]:S[4+(a&1)]);}
  /* the city: a broken wall, towers with lit windows, pennants (they move in bg) */
  for(let i=i0;i<i1;i++){const h=Math.round(9+3*Math.sin(i*.11+2)+2*hs(Math.floor(i/5),2));for(let j=H-h;j<H+6;j++)put(G,i,j,T[0]);}
  const tower=(x,w,h,k)=>{for(let j=H-h;j<H+8;j++)for(let a=0;a<w;a++){if(j===H-h&&a%3===2)continue;put(G,x+a,j,a<2?T[k-1]:T[k]);}for(let q=0;q<h/9-1;q++)if(hs(x+q,7)<.75)for(const b of[0,1])put(G,x+(w>>1),H-h+5+q*8+b,T[3]);};
  for(let n=-3;n<4;n++){if(!n&&0)continue;const X=n*96;[[-70,9,26,1],[-58,7,18,1],[52,8,22,1],[64,10,30,1]].forEach(([x,w,h,k])=>tower(X+x,w,h,k));[[-64,8,14,2],[58,7,12,2]].forEach(([x,w,h,k])=>tower(X+x,w,h,k));}
  for(let j=H+2;j<j1;j++)for(let i=i0;i<i1;i++){const q=(j-H+Math.round(Math.sin(i*.09)*1.3)+90)%11;put(G,i,j,j<H+4?T[1]:q===0?T[1]:T[2]);}
  return bake(G);},
 /* one of her guards: a melon in a helmet, holding her standard. f 0..3 a small march on the spot, run: he has thrown it down and is off */
 guard(f,run,sd=1){return F.p('gd'+f+(run?1:0)+sd,G=>{const b=run?[0,-1,0,-1][f]:[0,0,-1,-1][f],leg=run?[[-5,3],[-1,-1],[4,-3],[1,1]][f]:[0,0];
   for(const s of[-1,1])P2(G,G=>cap(G,s*3,-6+b,2.2,s*3+(run?leg[s<0?0:1]:0),-1,2,()=>C.gown[1]));for(const s of[-1,1])P2(G,G=>cap(G,s*3+(run?leg[s<0?0:1]:0),-1,1.9,s*3+(run?leg[s<0?0:1]:0)+2,-1,1.7,()=>C.vel[1]));
   P2(G,G=>poly(G,[[-6,-6+b],[6,-6+b],[4.4,-17+b],[-4.4,-17+b]],(i,j)=>Math.abs(i+.5)<1.2?C.gold[2]:i<-2?C.vel[3]:i>2?C.vel[1]:C.vel[2]));
   P2(G,G=>ell(G,0,-22+b,8,7.4,(i,j,u,v)=>{const q=Math.sin(u*6.6+Math.sin(v*6)*.5);return(q>.35&&Math.abs(u)>.42?C.str:C.rind)[u+v<-.5?3:u+v>.7?0:u+v>.1?1:2];}));
   P2(G,G=>poly(G,[[-9,-24+b],[9,-24+b],[7,-31+b],[0,-34+b],[-7,-31+b]],(i,j,u)=>C.wh[u<.3?3:u<.65?2:0]));P2(G,G=>poly(G,[[-1.6,-33+b],[1.6,-33+b],[4.5,-40+b],[-1,-39+b]],C.fl[2]));
   if(run){for(const s of[-1,1]){P2(G,G=>ell(G,s*3,-21+b,2.3,2.6,C.wh[3]));put(G,s*3,-21+b,C.seed);put(G,s*3,-22+b,C.seed);}P2(G,G=>ell(G,0,-16.6+b,2.2,1.6,C.seed));}else{for(const s of[-1,1])for(let a=0;a<4;a++)put(G,s<0?-5+a:1+a,-21+b,C.seed);for(const s of[-1,1])for(let a=0;a<3;a++)put(G,s<0?-5+a+1:1+a,-20+b,a===1?C.seed:C.wh[3]);for(let a=-2;a<2;a++)put(G,a,-17+b,C.seed);}
   if(run)for(const s of[-1,1])P2(G,G=>cap(G,s*6,-14+b,1.9,s*11,-22+b-(f%2)*2,1.8,()=>C.rind[1]));else P2(G,G=>cap(G,5*sd,-13+b,1.9,8*sd,-15+b,2.1,()=>C.rind[2]));},[70,60,35,50]);},
 /* her standard: a gold pole, a white swallowtail with a slice of melon under a crown. f 0..7 the wind */
 std(f,fall=0){return F.p('sd'+f+','+fall,G=>{const a=fall*1.45,cs=Math.cos(a),sn=Math.sin(a),at=(x,y)=>[x*cs-y*sn,x*sn+y*cs],h=f/8*6.283;
   P2(G,G=>cap(G,...at(0,0),1.3,...at(0,-74),1.3,(i,j,s,n)=>C.gold[n>.2?1:2]));P2(G,G=>poly(G,[at(-3,-74),at(3,-74),at(0,-82)],C.gold[3]));P2(G,G=>cap(G,...at(-10,-70),1.2,...at(10,-70),1.2,(i,j,s)=>C.gold[s<.5?3:1]));
   P2(G,G=>{for(let j=0;j<34;j++)for(let i=-9;i<9;i++){const sw=Math.sin(j*.22-h)*(j/34)*2.2,cut=j>26?(9-Math.abs(i+.5))<0?0:(j-26)-Math.abs(i+.5)*.9:0;if(cut>0)continue;const p=at(i+.5+sw,-69+j),q=Math.sin(i*.5+j*.12-h);let k=q>.55?1:q<-.7?3:2;const x=i+.5,y=j-15;let col=C.wh[k];if(Math.abs(x)>7.6)col=C.gold[k>1?2:1];const d=Math.hypot(x,y);if(y>=0&&d<6)col=d>5?C.gst[1]:d>4.2?C.wh[3]:(Math.abs(Math.abs(x)-1.6)<.6&&y>1&&y<2.4)?C.seed:C.fl[2];if(y<-1&&y>-7&&Math.abs(x)<5&&(y>-4||Math.abs(Math.abs(x)-2.5)>1.4&&(Math.abs(x)<1.2||Math.abs(x)>3.8)))col=C.gold[k>1?2:1];put(G,p[0],p[1],col);if(fall)put(G,p[0]+1,p[1],col);}});},[200,120,100,96]);},

 /* ---- the throne. u 0..1 how far the arrows are out, h hot ---- */
 throne(u){return F.p('th'+u,G=>{M.arrows(G,k=>cl(u*2.2-Math.abs(k)*.24,0,1)*(1+.12*Math.sin(cl(u*2.2-Math.abs(k)*.24,0,1)*Math.PI)));M.arch(G);},[150,120,75,108]);},
 body(f,y1=130){return F.p('bd'+f+','+y1,G=>{M.collar(G);M.cape(G,{sw:f*Math.PI/2,y1});M.bodice(G);},[160,236,80,80]);},
 HB:[90,90,45,92],
 head(o){const k='hd'+[o.x||0,o.a||0,o.s||1,o.mw==null?'':o.mw,o.mo||'',o.op||0,o.bg||0].join();return F.p(k,G=>{const q={...o,y:F.HY};M.head(G,q);if(o.mw!=null)M.maw(G,{...q,op:o.mw});else M.mouth(G,q);},[90,80,45,85]);},
 face(o){const k='fc'+[o.x||0,o.a||0,o.s||1,o.lid,o.lk,o.mad||0,o.big||0,o.br==null?1:o.br].join();return F.p(k,G=>{const q={...o,y:F.HY};M.eyes(G,q);M.brows(G,q);},[90,80,45,85]);},
 crown(o){return F.p('cr'+[o.x||0,o.a||0,o.s||1,o.hot||0].join(),G=>M.crown(G,{...o,y:F.HY}),[90,90,45,108]);},
 /* an arm: shoulder, elbow by reach, long glove, hand. s -1 left, 1 right. kind: rim, fist, palm, open */
 SH:[30,-15],
 arm(s,hx,hy,kind,o={}){hx=Math.round(hx);hy=Math.round(hy);const k='ar'+[s,hx,hy,kind,o.f==null?-1:o.f,o.claw||0,o.a||0,o.dy||0].join();return F.p(k,G=>{const S=[s*F.SH[0],F.SH[1]+(o.dy||0)],wr=kind==='rim'?[hx+s*3,hy-3]:kind==='palm'?[hx+s*6,hy+1]:[hx,hy+(kind==='open'?2:1)],dx=wr[0]-S[0],dy=wr[1]-S[1],d=Math.hypot(dx,dy)||1,L=Math.max(19,d/2+.5),h=Math.sqrt(Math.max(0,L*L-d*d/4)),mx=S[0]+dx/2,my=S[1]+dy/2,px=s*50-mx,py=-4-my,pl=Math.hypot(px,py)||1,E=kind==='fist'&&s>0?[40,-3]:[mx+px/pl*h,my+py/pl*h] /* the elbow always bends toward the same spot beside her, so it never flips */;
   M.sleeve(G,S,E);M.glove(G,E,wr);if(kind==='rim')M.handRim(G,hx,hy,-s,o.f==null?-1:o.f,o);else if(kind==='fist')M.fist(G,hx,hy,-s,o);else if(kind==='palm')M.palm(G,hx,hy,s,o);else M.open(G,hx,hy,s,o.a||0,o);},[100,150,s<0?80:20,108]);},
 scep(x,y,h){return F.p('sc'+[x,y,h||0],G=>M.sceptre(G,x+4.6,y+17,x-6.4,y-39,{hot:h}),[60,110,85,100]);},

 half(h,n){return F.p('hf'+h+n,G=>{const u=n/14,o={y:0,x:0,a:h*u*1.15,half:h,mo:'oh',big:1,lid:0,lk:[0,.4]};M.head(G,o);M.mouth(G,o);M.eyes(G,o);if(u>.05)M.cut(G,{...o,w:2+17*Math.min(1,u*2)});},[90,90,45,45]);},
 crackd(n,j){return F.p('ck'+n+j,G=>{const o={y:F.HY,mo:'oh',big:1,lid:0,lk:[j?.5:-.5,.3]};M.head(G,o);M.mouth(G,o);M.eyes(G,o);M.brows(G,o);if(n)M.crack(G,{...o,u:n/6});},[90,80,45,85]);},
 loose(n){return F.p('lc'+n,G=>{const a=n/12*6.283;M.crown(G,{x:-27*Math.sin(a),y:27*Math.cos(a),a});},[60,60,30,30]);},
 glint(n){return F.p('gl'+n,G=>{const l=[2,5,7,4][n];for(let k=-l;k<=l;k++){const w=Math.abs(k)<l*.4?1:0;for(let q=-w;q<=w;q++){put(G,k,q,'#ffffff');put(G,q,k,'#ffffff');}}for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])for(let q=1;q<l*.45;q++)put(G,a*q,b*q,'#fff6c0');},[20,20,10,10]);},
 hem(){return F.p('hem',G=>{for(const s of[-1,1])P2(G,G=>{for(let a=0;a<19;a++)for(let j=0;j<4;j++)put(G,s<0?-50-a:49+a,j,C.gold[j===0?3:j===3?1:2]);});},[150,12,75,4]);},

 /* ---- time. Every mode is a function of its own clock, so a coming moment can be drawn ahead of time ---- */
 IN:3.5,P2T:2.05,LEAN:4.8,TAP:1.05,ROAR:1.25,
 REST:{R:[27,0],L:[-50,-14]},
 mode(s,m){s.mo=m;s.mt=0;s.q={};s.r0=s.R?[s.R[0],s.R[1]]:null;s.l0=s.Lh?[s.Lh[0],s.Lh[1]]:null;},
 /* where everything is, s.mt seconds into the mode. dy the throne's rise, br breath, h the head, R and L the hands [x,y,kind,extra], u the arrows, y1 how far the cape has unrolled, gd the guards, mel her Watermelon, gl a glint */
 pose(s,g,t){const l=s.l,m=s.mo||'idle',k=st(s.mt||0,24),T=RMO?0:t,p2=s.p2on?1:0,by2=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
  const w=RMO?0:Math.floor(T*(p2?3.4:2.2))%4,br=w>1?-1:0,lx=s.lx||0,o={u:1,dy:0,br,hy:br,f:RMO?0:Math.floor(T*2)%4,fg:-1,y1:1,gd:0,sy:0,gl:0,sc:1,mel:null,R:[...F.REST.R,'rim'],L:[...F.REST.L,'fist'],h:null};
  const H=q=>({x:0,a:0,s:p2?1.1:1,lid:p2?.2:.42,lk:[Math.round(lx*2)/2,0],mo:'smirk',mad:p2,hot:p2,...q}),nod=Math.round(lx*2)*.03,bl=s.bl>0?(s.bl>.24||s.bl<.08?.7:1):null;
  o.h=H({a:nod,...(p2?{mw:[.55,.65,.72,.62][w]}:{})});if(bl!=null)o.h.lid=bl;
  if(s.dr>=0&&m==='idle'){const n=Math.floor(s.dr/.085)%6;o.fg=n<4?3-n:-1;}
  if(m==='in'){const hold=s.hold,r=cl((k-.08)/.62,0,1);o.dy=Math.round(r<1?118*Math.pow(1-r,2)-5*Math.sin(r*Math.PI)*r:k<.8?-4:k<.88?2:0);o.br=0;o.hy=0;o.u=cl((k-.86)/.5,0,1);o.y1=cl((k-1)/.42,0,1);o.gd=Math.round(44*(1-sm(.15,.5,k)));o.sc=0;
   const y=hold?lp(-45,-20,sm(1.4,1.66,k)):0;
   if(hold&&k<MLQ.hold){o.mel=y;const f=k>1.05&&k<1.4?Math.floor((k-1.05)/.085)%4:-1;o.R=[28,y+2,'palm',f];o.L=[-28,y+2,'palm',f];const e=k<1.7?0:k<1.9?-1:k<2.1?1:0;o.h=H({lid:k<1.62?.42:k<2.14?.1:.42,lk:[e,k>2.1?.6:0],a:e*.03});}
   else{const a=hold?MLQ.hold:1.1,u=sm(a,a+.32,k),fr=hold?[28,-18]:[36,-8],v=sm(a+.25,a+.6,k),d=[-54,16],z=k-a;o.R=[...by2(fr,F.REST.R,u),u<.8?'open':'rim'];o.R[1]-=Math.sin(u*Math.PI)*8;o.L=v<=0?[...by2([-fr[0],fr[1]],d,u),'open']:[...by2(d,F.REST.L,v),'fist'];o.sc=v>0?1:0;o.sy=v>0?Math.round(30*(1-v)):0;
    o.h=H({mo:z>.45&&z<1.05?'grin':'smirk',lk:[z<.5?0:Math.round(lx*2)/2,z<.5?.8:0],lid:z<.5?.5:.42});if(z>.5&&z<.86)o.gl=1+Math.floor((z-.5)/.09);}}
  else if(m==='lean'){const E=F.LEAN,u=sm(0,.5,k)*(1-sm(E-.5,E,k)),z=k>.5&&k<E-.5;o.R=[...by2(F.REST.R,[24,-24],u),u<.12?'rim':'fist'];o.h=H({a:Math.round(u*4)*.035+(u<.3?nod*(1-u):0),x:Math.round(u),lid:z?(k>2.6&&k<3.1?.95:.56):.46,lk:z?[k<1.6?-1:k<2.6?0:-1,-.2]:[0,0],mo:z?'pout':'smirk'});if(z)o.R[1]+=br;}
  else if(m==='tap'){o.L[1]+=Math.round(k<.3?-7*sm(0,.3,k):k<.4?-7:k<.46?0:k<.56?-1:0);if(k>=.46&&k<.82)o.gl=-1-Math.floor((k-.46)/.09);if(k>.46&&k<.72)o.gd=-Math.round(5*Math.sin((k-.46)/.26*Math.PI));if(k>.42&&k<.9&&!p2){o.h.mo='grin';o.h.lid=.6;}}
  else if(m==='p2'){const R0=s.r0||F.REST.R,L0=s.l0||F.REST.L,tk=s.rock?1:0,tear=k<.32?0:k<.5?(k-.32)/.18:k<1?1:k<1.3?.8:.62,sh=k<.62&&!RMO?(Math.floor(k*24)%2?1:-1):0;o.br=0;o.hy=k>.42&&k<.95?-3:0;
   o.h=k<.3?{x:sh,a:0,s:1,lid:k<.12?.1:.24,lk:[0,0],mo:'pout',mad:k>.12?1:0,hot:k>.2?1:0}:{x:sh,a:k<1?0:k<1.12?.07:k<1.4?-.07:0,s:k<.38?1.04:1.1,lid:k<1?.05:.2,lk:[0,k>1.1?.6:0],mad:1,hot:1,mw:Math.round((.1+.9*tear)*20)/20};
   const A=[56,8],B=[41,-56],W1=[46,-62],Z=[24,-36];
   if(!tk){const u=sm(.2,.4,k)*(1-sm(.9,1.1,k));o.R=[...by2(F.REST.R,[40,-34],u),u<.1?'rim':'open'];}
   else o.R=k<.5?[...by2(R0,A,sm(.12,.5,k)),'open',0]:k<.95?[...by2(A,B,sm(.5,.92,k)),'open',.12]:k<1.1?[...by2(B,W1,sm(.95,1.08,k)),'open',.3]:k<1.26?[...by2(W1,Z,sm(1.1,1.24,k)),'open',-1]:k<1.66?[...by2(Z,F.REST.R,sm(1.32,1.62,k)),k<1.56?'open':'rim',-1]:[...F.REST.R,'rim'];
   const v=sm(0,.35,k);o.L=[...by2(L0,F.REST.L,v),'fist'];if(L0[0]>-40)o.sc=v>.6?1:0;if(tk&&k>=.5&&k<1.2)o.rk=1;}
  else if(m==='roar'){const u=k<.2?sm(0,.2,k):k<.85?1:1-sm(.85,1.2,k),j=k>.2&&k<.85&&!RMO?Math.floor(k*24)%2:0;o.hy=-Math.round(3*u);o.h=H({a:0,x:j,mw:Math.round((.62+.38*u)*20)/20,lid:Math.round((.2-.15*u)*20)/20,lk:[0,0]});}
  return o;},

 /* ---- drawing ---- */
 low(c,g,s,o,Y,t){const wd=typeof G!=='undefined'&&G.wd?2:1,run=s.gr>0,fl=s.fall?Math.round(cl(s.fall,0,1)*6)/6:0;
  for(const sd of[-1,1]){if(fl<1)F.blit(c,F.std(fl||RMO?0:Math.floor(t*7+(sd>0?4:0))%8,fl*sd),Y,sd*68,16+Math.max(0,o.gd));const X=sd*(60+(s.gr||0)*30*(1+.1*sd));if(Math.abs(X)<120*wd)F.blit(c,F.guard(RMO?0:Math.floor(t*(run?12:3)+(sd>0?2:0))%4,run,sd),Y,Math.round(X),14+o.gd);}},
 /* under the rim: the place, her guards, her cape down both sides of the jar. Over the rim: bg */
 bg0(c,g,s,t){if(s.l&&s.l.map)return;const Y=F.lay(g),u=s.red||0,o=F.now(s,g,t);F.blit(c,F.p('f0',()=>F.field(g,0)),Y);if(u>0){const a=c.globalAlpha;c.globalAlpha=a*u;F.blit(c,F.p('f1',()=>F.field(g,1)),Y);c.globalAlpha=a;}
  c.save();c.beginPath();c.rect(Y.sl-40,Y.rim,Y.sr-Y.sl+80,g.H-Y.rim+40);c.clip();F.low(c,g,s,o,Y,t);if(o.y1>0&&!o.gone){const n=Math.round(o.y1*124);c.save();if(o.y1<1){c.beginPath();c.rect(Y.sl-40,Y.rim,Y.sr-Y.sl+80,n*Y.Q);c.clip();}F.blit(c,F.body(o.f),Y,0,o.dy);c.restore();if(o.y1<1)F.blit(c,F.hem(),Y,0,n);}c.restore();},
 bg(c,g,s,t){const Y=F.lay(g),o=F.now(s,g,t);if(!s.l.map)F.low(c,g,s,o,Y,t);if(o.gone)return;
  F.blit(c,F.throne(Math.round(o.u*16)/16),Y,0,o.dy);F.blit(c,F.body(o.f),Y,0,o.dy+o.br);if(o.hv){F.blit(c,F.p('nk',G=>{P2(G,G=>cap(G,0,-20,6,0,-26,6,(i,j,s,n)=>C.rind[n>.3?0:n<-.4?2:1]));P2(G,G=>ell(G,0,-28,7,3.4,(i,j,u,v)=>{const d=Math.hypot(u,v);return d>.8?C.wh[3]:u<-.1&&v<0?C.fl[3]:C.fl[2];}));},[40,40,20,38]),Y,0,o.dy);return;}const h=o.h,y=o.dy+o.hy;
  if(o.ck!=null){F.blit(c,F.crackd(o.ck,o.cj),Y,o.cx||0,y);if(!o.nc)F.blit(c,F.crown({}),Y,o.cx||0,y);return;}
  F.blit(c,F.head(h),Y,0,y);F.blit(c,F.face(h),Y,0,y);if(!o.nc)F.blit(c,F.crown(h),Y,0,y);},
 now(s,g,t){return s.dnt!=null&&s.mo==='dead'?F.dying(s,g,t):F.pose(s,g,t);},
 hand(c,Y,o,s,sd){const a=sd<0?o.L:o.R;if(!a)return;const[x,y,k,v]=a,p2=s.p2on||s.mo==='p2'&&s.mt>.34?1:0,cw=k==='rim'||k==='open'?p2:0;F.blit(c,F.arm(sd,x,y,k,k==='rim'?{f:o.fg,claw:cw,dy:o.br}:k==='palm'?{f:v,dy:o.br}:k==='open'?{a:Math.round((v||0)*5)/5*sd,claw:cw,dy:o.br}:{dy:o.br}),Y,0,o.dy);},
 front(c,g,s,t){const Y=F.lay(g),{Q}=Y,o=F.now(s,g,t),X=i=>Y.x0+i*Q,Z=j=>Y.rim+j*Q,over=d=>{c.beginPath();c.rect(Y.sl-40,Y.st-40,Y.sr-Y.sl+80,Y.rim+d*Q-Y.st+40);c.clip();};
  if(o.hv>0){const u=o.hv,n=Math.min(14,Math.round(u*14));for(const h of[-1,1])F.blit(c,F.half(h,n),Y,Math.round(h*(2+u*34)),Math.round(F.HY-14*Math.sin(Math.min(1,u*1.6)*Math.PI*.6)+u*u*120));}
  if(!o.gone){const hot=s.p2on||s.mo==='p2'&&s.mt>.3?1:0;
   if(o.sc){const f=o.sf||0;if(f)F.blit(c,F.p('sx'+f+hot,G=>{const a=f*.16,L=56;M.sceptre(G,-46,3,-46-Math.sin(.2+a)*L,3-Math.cos(.2+a)*L,{hot});},[150,130,140,80]),Y,0,Math.round(f*f*1.6));else F.blit(c,F.scep(Math.round(o.L[0]),Math.round(o.L[1]),hot),Y,0,o.sy);}
   if(o.mel!=null){c.save();if(o.dy>0)over(0);drawFruit(c,(g.L+g.R)/2,Z(o.mel+o.dy),FRUIT[10][1]*g.W,10,'');c.restore();}
   if(o.rk&&s.rock){const r=s.rock.r;drawStone(c,X(o.R[0]+Math.sin(o.R[3]||0)*8),Z(o.R[1]-7)-r*.92,r);}
   c.save();if(o.dy>0)over(0);F.hand(c,Y,o,s,-1);F.hand(c,Y,o,s,1);c.restore();
   if(o.gl>0)F.blit(c,F.glint(Math.min(3,o.gl-1)),Y,-12,-76);if(o.gl<0)F.blit(c,F.glint(Math.min(3,-o.gl-1)),Y,-57,-58);}
  /* her crown once it is off */
  if(s.lc){const q=s.lc,b=F.loose(((Math.round(q.a)%12)+12)%12);if(b){c.imageSmoothingEnabled=false;c.drawImage(b.cv,fq(q.x,Q)+b.ax*Q,fq(q.y,Q)+b.ay*Q,b.w*Q,b.h*Q);}}
  if(o.fl){c.save();over(0);F.blit(c,F.p('fg'+o.fl[1]+','+o.fl[2],G=>M.flag(G,o.fl[1]*.12,o.fl[2]),[100,100,50,66]),Y,8,o.fl[0]);c.restore();}},
 /* ---- beaten: she stares, the crown leaves, a crack runs down her, she falls open like a cut melon. The guards drop her colours and run, the throne goes down, a glove comes up with a white flag ---- */
 dying(s,g,t){const d=st(s.dnt,24),o={u:1,dy:0,br:0,hy:0,f:0,fg:-1,y1:1,gd:0,sy:0,gl:0,sc:1,sf:0,mel:null,nc:1,h:null},j=RMO?0:Math.floor(d*24)%2,up=sm(0,.18,d);
  o.R=[lp(27,37,up),lp(0,-38,up),'open',.25];o.L=[lp(-50,-39,up),lp(-14,-38,up),'open',.25];o.sf=Math.min(8,Math.max(d>.05?1:0,Math.floor((d-.05)/.05)));if(o.sf>=8)o.sc=0;if(d<.1)o.nc=0;
  if(d<1.45){o.ck=d<.5?0:Math.min(6,1+Math.floor((d-.5)/.14));o.cj=Math.floor(d*9)%2;o.cx=(d<.2||d>.5)&&!RMO?(j?1:-1):0;}
  else{const u=(d-1.45)/.95,v=sm(1.5,1.85,d);o.hv=u>=1?-1:cl(u,.001,1);o.R=[lp(37,40,v),lp(-38,-11,v),'open',lp(.25,2.3,v)];o.L=[lp(-39,-40,v),lp(-38,-11,v),'open',lp(.25,2.3,v)];}
  o.u=1-cl((d-1.7)/.4,0,1);o.dy=d<2?0:Math.round(125*Math.pow(cl((d-2)/1.05,0,1),1.7));if(d>=3.05)o.gone=1;
  if(d>3.2){const r=1-Math.pow(1-cl((d-3.2)/.25,0,1),2);o.fl=[Math.round(52*(1-r)),d>3.45&&!RMO?Math.round(Math.sin((d-3.45)*7)*3):0,RMO?0:Math.floor(d*9)%4];}
  return o;},

 /* pictures she will need, one at a time while she only sits there, so a move never has to stop to be drawn */
 NUL:(()=>{const n=()=>{};return new Proxy({},{get:(o,k)=>k in o?o[k]:n,set:(o,k,v)=>{o[k]=v;return true;}});})(),
 jobs(s,g,p2){const J=[],at=o=>J.push(()=>{const q={...s,dnt:null,bl:0,dr:-1,lc:null,...o};F.bg(F.NUL,g,q,0);F.front(F.NUL,g,q,0);}),run=(m,E,o={})=>{for(let k=0;k<E;k+=1/24)at({mo:m,mt:k+.001,...o});};
  for(let f=0;f<4;f++)J.push(()=>F.body(f));for(const x of[-1,-.5,0,.5,1])for(const b of[0,.2,.3])at({mo:'idle',lx:x,bl:b});for(let k=0;k<8;k++)J.push(()=>F.std(k,0));for(const b of[0,-1])for(let k=0;k<4;k++)J.push(()=>F.arm(1,27,0,'rim',{f:k,claw:p2,dy:b}));
  if(!p2){run('tap',F.TAP);run('lean',F.LEAN);J.push(()=>F.p('f1',()=>F.field(g,1)));run('p2',F.P2T,{r0:F.REST.R,l0:F.REST.L,rock:{x:0,y:0,r:20}});}
  else{run('roar',F.ROAR);for(let k=0;k<12;k++)J.push(()=>F.loose(k));for(let n=0;n<7;n++)for(const j of[0,1])J.push(()=>F.crackd(n,j));for(let n=0;n<=14;n++)for(const h of[-1,1])J.push(()=>F.half(h,n));for(let d=0;d<4.6;d+=1/12)J.push(()=>{const q={...s,mo:'dead',dnt:d,lc:null};F.bg(F.NUL,g,q,0);F.front(F.NUL,g,q,0);});}
  return J;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,Y=F.lay(g),{Q,x0,rim}=Y,dead=s.dnt!=null,R=(a,b)=>a+Math.random()*(b-a),shake=(a,d)=>{if(!RMO&&!l.map)A.shakeJar(a*(g.K||1),d);},W=(i,j)=>[x0+i*Q,rim+j*Q];
  if(s.age<=dt*1.01||!s.mo){Object.assign(s,{hold:l.mh!=null,p2on:0,red:0,rock:null,lc:null,gr:0,fall:0,lx:0,bl:0,bk:2,dr:-1,dn:3,nl:R(6,9),nt:R(9,13),nr:R(5,8),ld:0,R:null,Lh:null,job:null});F.mode(s,l.map?'idle':'in');if(l.map)s.age=9;}
  s.mt+=dt;const m=s.mo,k=s.mt,at=(n,T,fn)=>{if(k>=T&&!s.q[n]){s.q[n]=1;if(k<T+.4)fn();}};
  if(!l.map&&!dead){if(!s.job||s.jp!==s.p2on){s.jp=s.p2on;s.job=F.jobs(s,g,s.p2on);}if(m!=='p2'&&m!=='in'&&s.job.length&&(s.jt=(s.jt||0)+1)%3===0){const n=F.L.m.size;for(let q=0;q<8&&s.job.length&&F.L.m.size===n;q++)s.job.shift()();}}
  s.lx+=(cl(((l.hx!=null?l.hx:x0)-x0)/(g.W*.36),-1,1)-s.lx)*Math.min(1,dt*5);
  if(s.bl>0)s.bl-=dt;else if((s.bk-=dt)<=0){s.bl=.32;s.bk=R(2.4,5.5);}
  /* her Watermelon lands */
  if(l.q&&!s.ld&&l.q.y+l.q.r>g.bot-8){s.ld=1;if(s.hold||s.age<3){shake(7,.4);for(const q of[-.6,.6])A.burst(l.q.x+l.q.r*q,g.bot-4,['#93dc4c','#ffffff','#e8c8ec'],8,{v:120,vy:-60,s:2});}}
  if(dead){if(m!=='dead')F.mode(s,'dead');const d=s.dnt,D=(n,T,fn)=>{if(d>=T&&!s.q[n]){s.q[n]=1;fn();}};if(d>1.5)s.red=Math.max(0,s.red-dt*.9);
   D('hit',.02,()=>shake(6,.35));D('cr',.1,()=>{const p=W(0,F.HY-28);s.lc={x:p[0],y:p[1],vx:135,vy:-330,a:0,va:9};A.burst(p[0],p[1],[C.gold[3],C.gold[2],'#ffffff'],14,{v:220,T:.6,s:2});});
   D('c1',.5,()=>shake(3,.9));if(d>.5&&d<1.45&&!RMO&&Math.random()<dt*26){const p=W(R(-6,6),F.HY+R(-18,16));A.add({k:'sq',x:p[0],y:p[1],vx:R(-90,90),vy:-R(20,140),g:520,T:R(.4,.7),col:[C.fl[2],C.fl[3],C.seed][Math.random()*3|0],s:2});}
   D('open',1.45,()=>{shake(10,.6);const p=W(0,F.HY);A.burst(p[0],p[1],[C.fl[2],C.fl[1],C.fl[3],C.seed,C.wh[3]],46,{v:380,vy:-90,T:1,s:3,w:20*Q});A.burst(p[0],p[1],[C.seed],22,{v:300,vy:-140,T:1.1,s:2});});
   if(d>1.3)s.fall=Math.min(1,(d-1.3)/.5);if(d>1.55)s.gr=d-1.55;D('arr',1.7,()=>shake(3,.3));D('dn',2.05,()=>shake(5,1));
   if(d>2.05&&d<3.05&&!RMO&&Math.random()<dt*40)A.add({k:'sq',x:x0+R(-44,44)*Q,y:rim-R(0,4)*Q,vx:R(-60,60),vy:-R(30,110),g:420,T:R(.4,.7),col:[C.gold[2],C.gold[3],C.vel[2],C.wh[2]][Math.random()*4|0],s:2});
   if(s.lc){const q=s.lc,fl=g.bot-15*Q;q.vy+=640*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;if(q.y>fl){q.y=fl;if(q.vy>60)shake(2,.12);q.vy=-q.vy*.38;q.vx*=.6;q.va*=.45;if(Math.abs(q.vy)<50){q.vy=0;q.va=0;q.a+=(Math.round(q.a/12)*12-q.a)*Math.min(1,dt*14);}}if(q.x>g.R-21*Q){q.x=g.R-21*Q;q.vx=-q.vx*.6;}}
   return;}
  /* phase 2 waits until she has let go of her Watermelon */
  if(l.ph>1&&!s.p2on&&m!=='p2'&&!(m==='in'&&s.age<(s.hold?MLQ.hold+.05:.9))){F.mode(s,'p2');s.dr=-1;}
  if(s.mo==='in'){at('slam',.8,()=>{shake(8,.45);for(const q of[-44,44])A.burst(x0+q*Q,rim,[C.gold[2],C.gold[3],'#ffffff'],10,{v:180,vy:-90,s:2});});at('ar',.95,()=>shake(2,.4));if(k>=F.IN)F.mode(s,'idle');}
  else if(s.mo==='p2'){const z=s.mt,a2=(n,T,fn)=>{if(z>=T&&!s.q[n]){s.q[n]=1;fn();}};if(z>.3)s.red=Math.min(1,s.red+dt*3);
   a2('tear',.34,()=>{shake(10,.6);const p=W(0,F.HY+10);A.burst(p[0],p[1],[C.seed,C.fl[1],C.fl[2],C.wh[3]],34,{v:320,T:.8,s:2,w:30*Q});});
   if(s.rock)a2('th',1.2,()=>{const o=F.pose(s,g,0),h=s.rock,x=x0+(o.R[0]-6)*Q,y=rim+(o.R[1]-8)*Q-h.r*.92,T=Math.max(.1,MLQ.rock-1.2);A.add({k:'fn',x,y,vx:(h.x-x)/T,vy:(h.y-y-.5*900*T*T)/T,g:900,T,fa:1,d:(c,q)=>drawStone(c,q.x,q.y,h.r),end:B=>{B.burst(h.x,h.y,['#c9c4d8','#8a8398','#5f586e'],16,{v:190,T:.6,s:2});shake(6,.3);}});});
   a2('grip',1.6,()=>{shake(4,.25);A.burst(x0+27*Q,rim,['#ffffff',C.gold[3]],8,{v:110,vy:-70,s:2});});if(z>=F.P2T){s.p2on=1;s.red=1;s.rock=null;F.mode(s,'idle');}}
  else if(s.mo==='roar'){at('r',.2,()=>{shake(4,.6);const p=W(0,F.HY+12);A.burst(p[0],p[1],[C.seed,C.fl[2]],16,{v:300,vy:40,T:.7,s:2,w:22*Q});});if(k>=F.ROAR)F.mode(s,'idle');}
  else if(s.mo==='tap'){at('t',.46,()=>{shake(2.5,.18);A.burst(x0-46*Q,rim,[C.gold[3],'#ffffff'],7,{v:120,vy:-60,s:2});});if(k>=F.TAP)F.mode(s,'idle');}
  else if(s.mo==='lean'){if(k>=F.LEAN)F.mode(s,'idle');}
  else if(!l.map){/* idle: she drums her fingers, leans on her fist when you take too long, raps the sceptre. Torn open, she roars */
   if(s.dr>=0){s.dr+=dt;if(s.dr>1.02)s.dr=-1;}else if((s.dn-=dt)<=0){s.dr=0;s.dn=R(3.5,6.5);}
   s.nl-=dt;s.nt-=dt;s.nr-=dt;if(s.dr<0){if(s.p2on&&s.nr<=0){F.mode(s,'roar');s.nr=R(6,10);}else if(s.nt<=0){F.mode(s,'tap');s.nt=R(9,14);}else if(!s.p2on&&s.nl<=0){F.mode(s,'lean');s.nl=R(13,19);}}
   if(s.p2on&&!RMO&&Math.random()<dt*2.2){const p=W(R(-14,14),F.HY+20);A.add({k:'sq',x:p[0],y:p[1],vx:0,vy:20,g:500,T:.7,col:C.fl[1+(Math.random()*2|0)],s:2});}}
  {const o=F.pose(s,g,0);s.R=o.R;s.Lh=o.L;}},
 ev(s,n,o={},A,g){if(n!=='mrock'||!s.l.p||s.dnt!=null||s.p2on||s.mo==='p2'&&s.mt>.1)return;s.rock={x:o.x,y:o.y,r:o.r};}};
/* inside the jar: her throne room, pale, with her two banners and the carpet, as before but in the colours of the night */
F.back=function(c,g,s,t){const u=fxArU(s);if(u<=0||s.l.map)return;F.lay(g);const P=g.P,w=Math.ceil((g.R-g.L)/P),h=Math.ceil((g.bot-g.top)/P),cv=F.p('tr'+w+','+h,()=>{const G=grid(w,h,0,0);G.ol=null;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const r=Math.floor(j/9),e=j%9===0||(i+(r%2)*8)%16===0;put(G,i,j,e?'#b4a4d8':j%9===1?'#f2ecfc':'#e0d6f2');}
  const bw=Math.floor(w*.17),bh=Math.floor(h*.4);for(const q of[0,1]){const b0=q?w-7-bw:7;for(let i=-2;i<bw+2;i++){put(G,b0+i,3,C.gold[2]);put(G,b0+i,4,C.gold[1]);}for(let j=5;j<5+bh;j++)for(let i=0;i<bw;i++){const cu=j-(5+bh-bw/2);if(cu>0&&Math.abs(i-(bw-1)/2)<cu)continue;put(G,b0+i,j,i<2||i>bw-3?C.gold[2]:i===2||i===bw-3?C.vel[1]:C.vel[3]);}ell(G,b0+bw/2,5+bh*.4,bw*.3,bw*.3,(i,j,a,b)=>{if(b<0)return null;const d=Math.hypot(a,b);return d>.86?C.str[3]:d>.7?C.wh[3]:(i*3+j*5)%7===0?C.seed:C.fl[2];});}
  const ch=Math.floor(h*.2);for(let j=0;j<ch;j++){const hw=Math.round(w*(.15+.12*j/ch));for(let i=-hw;i<hw;i++)put(G,(w>>1)+i,h-ch+j,Math.abs(i)>hw-3?C.gold[2]:C.vel[3]);}return bake(G);});
 c.save();c.globalAlpha=Math.ceil(u*3)/3*.28;c.imageSmoothingEnabled=false;c.drawImage(cv.cv,g.L,g.top,w*P,h*P);c.restore();};
FXFR.add('B_melon');
})();
