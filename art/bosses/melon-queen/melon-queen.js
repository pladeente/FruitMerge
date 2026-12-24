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
