/* The Reaper, keeper of the cursed items: three forms. drawn the way the game's own bosses are. One cell = one boss cell (4 px), a dark violet outline, one main colour, three or four flat shades, a big face. */
(function(root){
const K=NBK,{grid,part,put,has,ell,poly,cap,chain,line,by}=K,cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,u)=>a+(b-a)*u;
const C={ol:'#170b26',
 robe:['#24123c','#3c2062','#5a3390','#8256c0'],dark:['#1a0c2c','#2c1748','#432468','#5f3a90'],
 bone:['#8d6a80','#cfa98f','#f0dbb2','#fff8e2'],gold:['#7a4410','#c77d00','#f4bb4a','#ffe99a'],
 steel:['#4d5878','#8794b4','#c4d0e4','#ffffff'],wood:['#4a2a24','#7a4a30','#a9713a'],
 eye:['#1c6a5c','#38c9a0','#a8ffe0','#ffffff'],eye2:['#8e1626','#ff3b1f','#ffb03a','#fff6c8'],fire:['#3a1070','#7a24d0','#c060ff','#f6d8ff'],
 void:'#0c0516'};
/* two strengths of dark: 1 a little darker, 2 near black with violet only on his lit edges */
const LV={1:{ol:'#10071c',robe:['#180b2c','#2a154a','#432472','#7448ae'],dark:['#10071e','#1f1036','#321b52','#4a2b74'],bone:['#6a4c68','#a48274','#d4bc94','#f6e8c6'],shd:['#35224a','#5a4060','#82657a','#a48890'],gold:['#4e2a0e','#8e5814','#c48e30','#ecc86e'],steel:['#333d5c','#66749a','#a8b6d2','#ffffff'],wood:['#33201e','#5a3626','#7e5230']},
 2:{ol:'#050209',robe:['#090511','#130a1f','#1f1136','#6d41b4'],dark:['#07040d','#0f0819','#1a0f2b','#352058'],bone:['#4c3652','#8a6c70','#bea488','#ecdcb6'],shd:['#1c1228','#33223e','#4c3650','#665064'],gold:['#2e1a0c','#5e3a14','#966c28','#d6aa54'],steel:['#1c2236','#3c4664','#8494b4','#f4f8ff'],wood:['#1e1214','#3a241e','#573a26']}};
const tone=l=>Object.assign(C,LV[l]);
const P=(G,fn,o)=>part(G,fn,o||{ol:C.ol});
/* smooth curve through [x,y] points */
const crv=Q=>x=>{if(x<=Q[0][0])return Q[0][1];for(let k=0;k+1<Q.length;k++)if(x<=Q[k+1][0])return lp(Q[k][1],Q[k+1][1],(x-Q[k][0])/(Q[k+1][0]-Q[k][0]));return Q[Q.length-1][1];};

/* ---- the robe: one big mound that falls down both sides of the jar, with a few wide folds ---- */
const TOP=crv([[0,-44],[16,-46],[24,-49],[31,-49],[37,-44],[44,-31],[50,-15],[54,-5],[58,8],[62,30],[65,60],[67,130]]);
const TPC=[...Array(68)].map((_,i)=>TOP(i+.5)),FO=[[20,.10,-26],[36,.20,-22],[47,.16,-2],[56,.06,24],[52,.03,62],[60,.02,84]];
function robe(G,o={}){const R=C.robe,w=o.sw||0;
 P(G,G=>{for(let j=-46;j<=130;j++){/* folds: long wedges that start under the shoulder and widen as they fall */const fd=[];for(const[fx,sl,y0]of FO)if(j>=y0)fd.push([fx+(j-y0)*sl+w*Math.sin(j*.04+fx),Math.min(2.6,(j-y0)*.09+.5),j>y0+3]);
  for(let a=0;a<68;a++){const t=TPC[a];if(j<t)continue;const x=a+.5,d=j-t;let c=1;for(const[c0,hw,l]of fd){const e=x-c0;if(e<hw&&e>-hw)c=0;else if(l&&e<=-hw&&e>-hw-1.6)c=2;}if(d<2.4)c=3;else if(d<4.5)c=2;put(G,a,j,R[c]);put(G,-1-a,j,R[c]);}}});}
/* the collar cape: two scalloped tiers over the shoulders */
function cape(G){const R=C.dark;for(const[W,y0,h,n]of[[40,-31,17,7],[29,-37,14,5]])P(G,G=>{for(let i=-W;i<W;i++){const x=Math.abs(i+.5),t=Math.max(TOP(x)-1,y0-9+x*.22),u=(x/W)*n%1,b=y0+h-3+x*.16+4.5*Math.sin(u*Math.PI);for(let j=Math.floor(t);j<b;j++){const e=b-j;put(G,i,j,R[j-t<2?3:e<2.2?1:u<.14||u>.93?0:u<.36?2:1]);}}});}

/* ---- the hood ---- */
function hood(G,o={}){const R=C.robe,lx=o.lx||0;P(G,G=>{for(let j=-71;j<-21;j++){const u=(j+71.5)/49,w=u<.4?21.5*Math.pow(u/.4,.6):21.5+5*((u-.4)/.6);const lo=-30+4*Math.sin((u)*3);for(let i=-28;i<28;i++){const x=i+.5-lx*.4*(1-u);if(Math.abs(x)>w)continue;const q=((Math.abs(x)+2)/8)%1,cut=-24+Math.min(q,1-q)*7-Math.abs(x)*.02;if(j>cut)continue;const e=w-Math.abs(x);let c=e<2?3:e<4.5&&x<0?2:1;if(x>0&&e<2)c=2;put(G,i,j,R[c]);}}});
 /* the opening: a thick rolled edge, the dark inside */
 P(G,G=>{for(let j=-68;j<-21;j++)for(let i=-22;i<22;i++){const x=(i+.5-lx)/16.6,y=(j+.5+44)/(j<-44?21:21.5),r=Math.hypot(x,y);if(r<=1.02)put(G,i,j,r>.90?(j<-44?R[i<0?2:1]:R[2]):C.void);}});}

/* ---- the skull: a big round head, angry sockets, a grin too wide for it ---- */
const HW=[6,9,11,12,13,14,14,14,14,14,14,14,14,14,13,12,12,13,14,14,13,11,10,9,9,9,9,9,9,8,8,7,6,4];
const SOCK={7:[11,13],8:[8,13],9:[5,13],10:[3,13],11:[2,13],12:[2,13],13:[2,12],14:[2,12],15:[3,11],16:[5,9]};
const SKY=-60;
function skull(G,o={}){const X=Math.round(o.lx||0),Y=SKY+(o.dy||0),jw=o.jaw||0,N=HW.length,sd=o.shade==null?9:o.shade,pt=(a,b,c)=>put(G,X+a,Y+b,c);
 /* the hood's shadow: a hard edge across his brow, lower at the temples. Below it the jar lights him */
 const B=(k,a,b)=>(b<sd+Math.pow(Math.abs(a+.5)/13,2)*5?C.shd:C.bone)[k],both=(a,b,k,k2)=>{pt(a,b,B(k2==null?k:k2,a,b));pt(-1-a,b,B(k,a,b));};
 const paint=(b0,b1,dy)=>{for(let b=b0;b<b1;b++)for(let a=0;a<HW[b];a++)for(const s of[0,1]){let c=2;if(!s&&b>16&&b<21&&a>3&&a<11)c=3;if(!s&&b<7&&a>2&&a<10&&b>1&&a+b*1.4>7)c=3;if(s&&a>HW[b]-5)c=1;if(a>HW[b]-3)c=s?0:1;if(b>20&&a>HW[b]-3)c=0;if(b>30)c=1;pt(s?a:-1-a,b+dy,B(c,a,b));}};
 if(jw)P(G,()=>paint(27,N,jw));P(G,()=>paint(0,jw?28:N,0));
 for(const r in SOCK){const[a0,a1]=SOCK[r],b=+r;for(let a=a0;a<=a1;a++)for(const s of[0,1])pt(s?a:-1-a,b,C.void);if(b<12){for(let a=a0-1;a>a0-4&&a>=1;a--)if(!SOCK[b-1]||a<SOCK[b-1][0])both(a,b,a>a0-3?3:2,2);both(a0-1,b,1);}}
 for(let a=4;a<11;a++)both(a,17,3,2);for(let a=10;a<13;a++)both(a,18,3,1);
 for(let b=21;b<27;b++)for(let a=9;a<HW[b];a++)both(a,b,0);
 for(const[a,b]of[[0,16],[0,17],[1,18],[0,18],[1,19],[0,19],[2,20],[1,20]])for(const s of[0,1])pt(s?a:-1-a,b,C.void);
 /* shut: one hard seam, turned down at the ends, long narrow teeth above and below */
 const cy=a=>27+(Math.abs(a+.5)>6?1:0)+(Math.abs(a+.5)>8?1:0);for(let a=-9;a<9;a++){const y=cy(a),e=Math.abs(a+.5);pt(a,y,C.void);for(let q=1;q<=jw;q++)pt(a,y+q,C.void);if(e<7.5){const g=((a%3)+3)%3===1;for(let v=1;v<5;v++)pt(a,y-v,C.bone[g?(v>3?1:0):v>3?2:3]);for(let v=1;v<3;v++)pt(a,y+v+jw,C.bone[g?0:v>1?1:2]);}}
 for(let a=-8;a<8;a++)pt(a,22,C.bone[1]);
 for(const[a,b]of[[6,0],[6,1],[5,2],[6,3],[7,4],[6,5],[7,6],[8,3],[9,2],[5,4]])pt(a,b,C.shd[0]);}
const dimx=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
function eyes(G,ex,ey,R,f=0){const S=['..00....','.01100..','0112210.','.0133210','..012210','...0110.'],D=dimx(R[0],.62);for(const s of[-1,1])S.forEach((r,b)=>{for(let a=0;a<8;a++)if(r[a]!=='.')put(G,(s<0?-12+a:11-a)+ex,SKY+10+b+ey,r[a]==='0'?((a+b+f)%3?D:R[0]):R[+r[a]]);});}

/* ---- the crown of keys ---- */
function key(G,x,y,a,L,R,sd){const dx=Math.sin(a),dy=-Math.cos(a),nx=-dy,ny=dx,q=(s,t)=>[x+dx*s+nx*t,y+dy*s+ny*t];P(G,G=>{cap(G,...q(0,0),1.1,...q(L,0),1.1,(i,j,s,n)=>R[n<0?3:2]);for(const l of[1.6,4.8])cap(G,...q(l,sd*.5),.9,...q(l,sd*3.4),.9,()=>R[2]);const c=q(L+3,0);ell(G,c[0],c[1],4.1,4.1,(i,j,u,v)=>Math.hypot(u,v)<.45?null:R[u+v<-.4?3:u+v<.6?2:1]);});}
function crown(G,o={}){const g=o.g==null?1:o.g,lx=Math.round((o.lx||0)*.7),R=C.gold;for(const[x,y,a,L,sd]of[[-16.5,-56,-.66,8,-1],[16.5,-56,.66,8,1],[-9,-62.5,-.32,9.5,-1],[9,-62.5,.32,9.5,1],[0,-65,0,10.5,1]])key(G,x+lx,y,a,L*g,R,sd);
 P(G,G=>{for(let i=-18;i<18;i++){const u=(i+.5)/18,y=Math.round(-66+u*u*12);for(let d=0;d<4;d++)put(G,i+lx,y+d,R[d===0?3:d===3?0:d===2?1:2]);}});for(const i of[-14,-7,0,6,13]){const u=(i+.5)/18,y=Math.round(-66+u*u*12);for(const[a,b]of[[0,1],[-1,1],[0,2],[-1,2]])put(G,i+lx+a,y+b,(o.hot?C.eye2:C.eye)[b>1?1:2]);}}

/* ---- the scythe, drawn fresh at any lean ---- */
function scythe(G,gx,gy,a,o={}){const kk=o.k||1,U=o.U||44*kk,hr=Math.max(1,1.9*kk),cs=Math.cos(a),sn=Math.sin(a),pt=(x,y)=>[gx+x*cs+y*sn,gy-x*sn+y*cs],S=o.hot?['#3a1070','#7a24d0','#c060ff','#fbe8ff']:C.steel,W=C.wood,D=o.dn||58*kk;
 P(G,G=>chain(G,[[...pt(0,-U-2),hr],[...pt(-kk,-20*kk),hr],[...pt(kk,10*kk),hr],[...pt(0,D),hr]],(i,j,t,n)=>W[n>.3?2:n>-.35?1:0]));
 if(kk>.6)for(const y of[-U+13*kk,-14*kk,14*kk,34*kk])P(G,G=>cap(G,...pt(-2,y),1.3,...pt(2,y),1.3,(i,j,s)=>C.gold[s<.35?3:s<.7?2:1]));
 const L=100*kk,tk=kk<.6?kk*1.15:kk,top=u=>-U-6*kk-9*kk*Math.sin(Math.min(1,u*1.15)*Math.PI*.55)+34*kk*Math.pow(u,2.3),th=u=>tk*(u<.06?lp(11,18,u/.06):18*Math.pow(Math.max(0,1-u),.62));
 const TT=[],HT=[];for(let q=0;q<=200;q++){TT[q]=top(q/200);HT[q]=th(q/200);}
 let b=[1e9,1e9,-1e9,-1e9];for(let u=0;u<=1;u+=.05)for(const y of[top(u)-2,top(u)+th(u)+2]){const p=pt(4-u*L,y);b=[Math.min(b[0],p[0]),Math.min(b[1],p[1]),Math.max(b[2],p[0]),Math.max(b[3],p[1])];}
 P(G,G=>{for(let J=Math.floor(b[1])-1;J<=b[3]+1;J++)for(let I=Math.floor(b[0])-1;I<=b[2]+1;I++){const X=I+.5-gx,Y=J+.5-gy,x=X*cs-Y*sn,y=X*sn+Y*cs,u=(4-x)/L;if(u<0||u>1)continue;const nk=kk<.6?0:Math.max(0,3.2*(1-Math.abs(u-.3)/.022)),q=Math.round(u*200),h=HT[q]-nk,v=y-TT[q];if(v<0||v>h)continue;put(G,I,J,S[h-v<(kk<.6?1.2:2)?3:h-v<(kk<.6?2.2:4)?2:kk>=.6&&v<1.4?2:v<h*.55?0:1]);}});
 P(G,G=>{const c=pt(0,-U-1);ell(G,c[0],c[1],Math.max(2.5,5*kk),Math.max(2.5,5*kk),(i,j,u,v)=>C.gold[u+v<-.5?3:u+v<.35?2:1]);});if(kk>.6){const c=pt(0,-U-1);for(const[q,r]of[[-1,-1],[0,-1],[-1,0],[0,0]])put(G,c[0]+q,c[1]+r,C.void);}}

/* ---- hands: fat finger bones ---- */
const fing=(G,Q)=>{for(let k=Q.length-2;k>=0;k--)P(G,G=>cap(G,Q[k][0],Q[k][1],Q[k][2],Q[k+1][0],Q[k+1][1],Q[k+1][2],(i,j,s,n)=>C.bone[n>.35?3:n>-.45?2:1]));};
function rimHand(G,x,y,up=-1){P(G,G=>poly(G,[[x-9,y-10],[x+7,y-10],[x+11,y-4],[x+8,y],[x-10,y],[x-13,y-4]],(i,j)=>C.bone[j<y-6?0:1]));
 [[-12,10],[-4.5,14],[3.5,14],[11,10]].forEach(([a,l],n)=>n===up?fing(G,[[x+a*.86,y-5,2.3],[x+a*1.04,y-6,2.2],[x+a*1.10,y-2,1.7],[x+a*1.02,y+l*.45,.3]]):fing(G,[[x+a*.86,y-5,2.3],[x+a*1.06,y+1,2.2],[x+a*1.10,y+l*.55,1.7],[x+a*.98,y+l,.3]]));
 fing(G,[[x+11,y-8,2],[x+17.5,y-3,2],[x+17,y+4,.3]]);}
function fist(G,x,y,a=0){const cs=Math.cos(a),sn=Math.sin(a),q=(u,t)=>[x+u*cs+t*sn,y-u*sn+t*cs];for(let k=0;k<4;k++)P(G,G=>cap(G,...q(-4.6,-5.4+k*4.2),1.2,...q(4,-6.2+k*4.2),2.1,(i,j,s,n)=>C.bone[s<.12?3:n<-.35?1:s>.8?1:n>.3?3:2]));}
/* a wide sleeve, its cuff a dark mouth */
function sleeve(G,Q,o={}){const R=C.robe,n=Q.length,c=Q[n-1],p=Q[n-2],a=Math.atan2(c[1]-p[1],c[0]-p[0]);P(G,G=>chain(G,Q,(i,j,t,m)=>{const s=m*(o.s||1);return R[s>.74?3:s>.48?2:s>-.5?1:0];}));
 P(G,G=>{const r=c[2];for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const u=(i*Math.cos(a)+j*Math.sin(a))/(r*.5),v=(-i*Math.sin(a)+j*Math.cos(a))/r,d=Math.hypot(u,v);if(d<=1)put(G,c[0]+i,c[1]+j,d>.66?R[(i+j)<0?3:2]:C.void);}});}

/* ---- the lock on his chest, and the chains it holds ---- */
function chn(G,x0,y0,x1,y1,sag,R=C.steel){P(G,G=>{const n=Math.max(1,Math.round((Math.hypot(x1-x0,y1-y0)+sag)/4.4));for(let k=0;k<=n;k++){const u=k/n,x=Math.round(lp(x0,x1,u)),y=Math.round(lp(y0,y1,u)+4*sag*u*(1-u));if(k%2)for(const[a,b,c]of[[0,-1,2],[0,0,1],[0,1,1],[1,0,0],[1,-1,1],[1,1,0]])put(G,x+a-0,y+b,R[c]);else for(const[a,b,c]of[[-1,-1,3],[0,-2,3],[1,-2,2],[2,-1,2],[-1,0,2],[2,0,1],[-1,1,2],[2,1,1],[0,2,1],[1,2,0]])put(G,x+a,y+b,R[c]);}});}
function thin(G,h){P(G,G=>{for(let b=0;b<h;b++){const k=b%5;if(k<3){put(G,-1,b,C.steel[k?1:2]);put(G,0,b,C.steel[k?0:1]);}else put(G,b%10<5?-1:0,b,C.steel[0]);}});}
function lockBody(G,x,y,o){const R=C.gold;P(G,G=>{for(let q=0;q<=30;q++){const a=Math.PI+q/30*Math.PI;for(let d=0;d<3;d++)put(G,x+(6.5-d)*Math.cos(a)+(o.open?-5:0),y-7+(7-d)*Math.sin(a)-(o.open?3:0),C.steel[d===0?3:d===1?2:1]);}if(!o.open)for(let b=0;b<3;b++)for(const s of[-1,1])for(let d=0;d<3;d++)put(G,s<0?x-6.5+d:x+4+d,y-7+b,C.steel[s<0?3-d:d?0:1]);});
 P(G,G=>{for(let j=0;j<14;j++)for(let i=-9;i<9;i++){if((j<1||j>12)&&(i<-8||i>7))continue;put(G,x+i,y-5+j,R[j<2||i<-7?3:i>6||j>11?1:2]);}});
 for(const[b,w]of[[1,2],[2,3],[3,3],[4,3],[5,2],[6,1],[7,1],[8,2],[9,2]])for(let a=-w;a<w;a++)put(G,x+a,y-4+b,C.void);if(!o.open)for(const[b,w]of[[2,2],[3,2],[4,2],[5,1],[6,1],[7,1],[8,1]])for(let a=-w;a<w;a++)put(G,x+a,y-4+b,C.eye[b<4?2:1]);}
function lock(G){chn(G,-31,-34,-9,-11,3);chn(G,30,-34,8,-11,3);lockBody(G,0,-10,{});}
/* phase 2: the chest open, four fat pairs of ribs over the fire */
function chest(G,f=0){P(G,G=>{for(let j=-31;j<2;j++)for(let i=-18;i<18;i++){const r=Math.hypot((i+.5)/16,(j+15)/16.5);if(r>1)continue;const q=r+.10*Math.sin(i*.8+f*1.57)+.08*Math.sin(j*.9-f*1.57);put(G,i,j,C.fire[q<.34?3:q<.58?2:q<.82?1:0]);}});
 for(let k=0;k<3;k++)for(const s of[-1,1]){const y=-22+k*8,w=[13,13.5,10][k];P(G,G=>chain(G,[[s*2,y,1.7],[s*w*.62,y-1,1.7],[s*w,y+1.6,1.7],[s*(w-1),y+4.4,1.1]],(i,j,t,m)=>C.bone[m*s<-.2?(s<0?3:2):m*s<.5?2:1]));}
 for(let k=0;k<4;k++)P(G,G=>ell(G,0,-22+k*8,3.2,3,(i,j,u,v)=>C.bone[v<-.2?3:v<.5?2:1]));
 chn(G,31,-33,27,-19,0);lockBody(G,27,-8,{open:1});}
/* the fire where the hood was: fat stepped tongues, 6 frames */
function mane(G,f,mh=1){const F=C.fire,TN=[[0,38,9],[-12,33,9],[12,34,9],[-22,25,8],[22,26,8],[-30,15,7],[30,16,7]];for(let L=0;L<3;L++)P(G,G=>{const s=[1,.72,.44][L];TN.forEach(([x,h,w],k)=>{const p=f*1.047+k*2.3,H=h*mh*s*(1+.13*Math.sin(p)),W=w*(L?.86-.2*L:1);for(let j=0;j<=H+14;j++){const u=j/(H+14),wd=W*Math.pow(1-u,.75)*(1+.12*Math.sin(j*.35-p)),c=x*(1+u*.12)+3.2*u*Math.sin(p+u*3.4);for(let i=Math.round(c-wd);i<c+wd;i++)put(G,i,Math.round(-34-j),F[L]);}});},{ol:L?null:C.ol});}
function collar(G){const R=C.robe;P(G,G=>{for(let i=-28;i<28;i++){const x=Math.abs(i+.5),u=(x/7)%1,q=((x+2)/8)%1,t=-34-Math.max(0,x-9)*.5+(u<.5?u:1-u)*7,b=-30+Math.min(q,1-q)*7+x*.12;for(let j=Math.round(t);j<b;j++)put(G,i,j,R[j-t<1.5?(i<0?3:2):1]);}});for(let k=0;k<2;k++)P(G,G=>ell(G,0,-33+k*4,5,2.6,(i,j,u,v)=>C.bone[v<-.2?2:1]));}
/* an item off the shop shelf, its own 12 x 12 icon, one icon cell to one boss cell */
function item(G,id,x,y,hot){const g=PXD[id].trim().split('\n'),W=g[0].length,rim=[];const at=(a,b)=>g[b]&&g[b][a]&&g[b][a]!=='.';for(let b=-1;b<=g.length;b++)for(let a=-1;a<=W;a++){if(at(a,b))put(G,x-6+a,y+b,FXP[g[b][a]]||'#ffffff');else if(hot&&(at(a-1,b)||at(a+1,b)||at(a,b-1)||at(a,b+1)))put(G,x-6+a,y+b,C.fire[(a+b)&1?2:1]);}}
/* the Cursed Crate's own wraiths (CRGH), one of its cells to one boss cell */
function wraith(G,f,x,y,m){const g=CRGH[f];g.forEach((r,b)=>{for(let a=0;a<11;a++){const q=r[m?10-a:a];if(q&&q!=='.')put(G,x-5+a,y+b,CRGP[q]);}});}
/* ---- the small first form: about 34 cells tall, big hood, the same skull in shadow, the keys still on a ring at his hip ---- */
const SK=['ddddd.','dddddd','ddddvd','ddvvvd','dvvvvd','bvvvvb','bvvvbb','vbbbbm','vbbbm.','bbbmm.','kkkkk.','bmbmk.','mbm...'];
function sRobe(G,f,o={}){const R=C.robe,br=o.br||0;P(G,G=>{for(let j=-20-br;j<=0;j++){const u=(j+20)/20,w=6.5+5.5*Math.max(0,u)+(u>.8?1:0);for(let i=-14;i<14;i++){const x=Math.abs(i+.5);if(x>w)continue;const nt=((i+40+f)%5);if(j>-4&&nt<2&&j+4>(nt?2:1)+((i>>2)&1))continue;let c=1;if(w-x<1.2)c=3;else if(w-x<2.4&&i<0)c=2;for(const[a,s]of[[3,.12],[7,.2]])if(j>-13&&Math.abs(x-a-(j+13)*s)<.8)c=0;put(G,i,j,R[c]);}}});
 /* the mantle */
 P(G,G=>{for(let j=-22-br;j<-12;j++)for(let i=-10;i<10;i++){const x=Math.abs(i+.5),t=-21-br+Math.max(0,x-4)*.7,q=((x+1)/4)%1,b=-15+Math.sin(q*Math.PI)*2.4-x*.05;if(j<t||j>b||x>9.5)continue;put(G,i,j,C.dark[j-t<1.3?3:b-j<1.2?1:2]);}});
 /* the lock that holds it shut */
 P(G,G=>{for(let b=0;b<6;b++)for(let a=-3;a<3;a++)put(G,a,-15+b,C.gold[b===0||a===-3?3:b===5||a===2?1:2]);});for(const[a,b]of[[-1,2],[0,2],[-1,3],[0,3],[-1,4]])put(G,a,-15+b,b===2?C.eye[2]:C.void);}
/* the ring of keys, three swings */
function sKeys(G,w){const R=C.gold;P(G,G=>{for(const[a,b,c]of[[-1,0,3],[0,0,3],[1,0,2],[-2,1,3],[2,1,1],[-2,2,2],[2,2,1],[-1,3,2],[0,3,1],[1,3,1]])put(G,-9+a,-12+b,R[c]);});for(const[a,l,d]of[[-3,6,-1],[1,7,1]])P(G,G=>{const x=-9+a;for(let b=0;b<l;b++)for(let q=0;q<2;q++)put(G,x+q+(b>2?w:0),-8+b,R[b<1?3:q?1:2]);for(const b of[l-1,l-3])put(G,x+(d>0?2:-1)+w,-8+b,R[2]);});}
function sHood(G,lx,br=0){const R=C.robe,y0=-30-br;P(G,G=>{for(let j=y0-11;j<y0+10;j++)for(let i=-14;i<14;i++){const v=(j+.5-y0),x=i+.5-(v<0?lx*.5:0),w=v<0?11*Math.sqrt(Math.max(0,1-v*v/121)):11+v*.06;if(Math.abs(x)>w||v>9.6-Math.abs(x)*.2)continue;const e=w-Math.abs(x);let c=e<1.5||v<-9?3:e<3&&x<0?2:1;if(x>0&&e<1.5&&v>2)c=2;put(G,i,j,R[c]);}});
 P(G,G=>{for(let j=y0-8;j<y0+9;j++)for(let i=-10;i<10;i++){const x=(i+.5-lx)/8.2,y=(j+.5-y0)/8.6,v0=y,r=Math.hypot(x,y);if(r<=1)put(G,i,j,r>.86?(v0>.62?R[1]:R[i<0?3:2]):C.void);}},{ol:null});
 const X=lx,Y=y0-6;SK.forEach((r,b)=>{for(let a=0;a<6;a++)for(const s of[-1,1]){const q=r[a];if(q==='.')continue;put(G,s<0?X-1-a:X+a,Y+b,q==='d'?C.shd[b<1?0:a>3?1:s<0?2:1]:q==='b'?C.bone[s<0?3:2]:q==='m'?C.bone[1]:C.void);}});}
/* f: flicker frame, big: flaring */
function sEyes(G,lx,br,R,f,big){const Y=-32-br;for(const s of[-1,1]){const q=(a,b,c)=>put(G,s<0?lx-1-a:lx+a,Y+b,c);if(big)for(const[a,b]of[[4,-2],[5,-2],[5,-1],[1,2],[5,1],[4,2],[2,3],[3,3]])q(a,b,R[(a+f)%2?0:1]);for(const[a,b,c]of[[4,0,1],[3,0,1],[2,1,2],[3,1,3],[4,1,2],[2,2,1],[3,2,2],[1,2,0]])q(a,b,R[c]);}}
function sArm(G,gx,gy,a){const R=C.robe;P(G,G=>chain(G,[[6,-18,3],[lp(7,gx,.55)+1.5,lp(-17,gy,.5)+3,3.6],[gx+1.5,gy+1.5,3.4]],(i,j,t,m)=>R[m>.6?3:m>-.2?2:1]));const cs=Math.cos(a),sn=Math.sin(a);for(let k=0;k<3;k++){const t=-2.4+k*2.2;P(G,G=>cap(G,gx-1.8*cs+t*sn,gy+1.8*sn+t*cs,.8,gx+1.4*cs+t*sn,gy-1.4*sn+t*cs,1.1,(i,j,s)=>C.bone[s<.5?3:2]));}}
/* ---- growing: the shape between the small one and the giant, black with a burning edge. e 0 small .. 1 giant ---- */
const GW=crv([[-50,30],[-46,36],[-44,38],[-31,44],[-15,50],[-5,54],[8,58],[30,62],[60,65],[130,67]]);
function grow(G,e,f,R){const sy=lp(-20,-46,e),cy=lp(-30,-46,e),rx=lp(11,23,e),ry=lp(11,25,e),dep=Math.round(130*Math.pow(cl((e-.35)/.65,0,1),1.4)),W=160,OF=(j,i)=>(j+100)*W+i+80,M=new Uint8Array(W*240);
 const tear=(i,j)=>(hs2(i>>1,f)*6)*(1-e*.4);
 for(let j=-90;j<=dep;j++){const y=j+.5;let w=0;if(y>=sy){const u=cl((y-sy)/Math.max(1,-sy),0,1.3);w=lp(6.5+6*u,GW(j),e*e*(3-2*e));if(dep<4&&j>dep-5)w-=0;}const v=(y-cy)/ry;let h=Math.abs(v)<=1?rx*Math.sqrt(1-v*v):0;if(y>cy&&y<sy+6)h=Math.max(h,rx*.96);w=Math.max(w,h);if(w<=0)continue;const ww=[0,1].map(q=>w+1.6*Math.sin(j*.45+f*2.1+q)*(e>.02&&e<.99?1:0));for(let i=-70;i<70;i++){const x=Math.abs(i+.5);if(x<=ww[i<0?1:0]&&j<=dep-(dep<100?tear(i,j)*.6:0))M[OF(j,i)]=1;}}
 for(let j=-92;j<=dep;j++)for(let i=-74;i<74;i++){const q=OF(j,i);if(!M[q])continue;let d=9;for(let r=1;r<=3&&d===9;r++)if(!M[q+r]||!M[q-r]||!M[q-r*W]||!M[q+r*W]&&j<dep-2)d=r;put(G,i,j,d===1?R[3]:d===2?R[2]:d===3?((i+j+f)&1?R[1]:R[0]):C.robe[0]);}
 /* the eyes in the dark */
 const er=lp(3,6.5,e),ex=lp(3.2,7.6,e);for(const s of[-1,1])for(let b=-er;b<=er;b++)for(let a=-er*1.2;a<=er*1.2;a++){const u=a*s,q=(b+u*.55),d=Math.hypot(a/(er*1.15),q/(er*.55));if(d>1)continue;put(G,Math.round(s*ex+a-.5),Math.round(cy+2+b),R[d<.45?3:d<.75?2:1]);}}
const hs2=(a,b)=>K.hs(a,b);
/* ---- burning away and turning to ash: u 0 whole .. 1 gone, from the top down. R: ember colours */
function eat(G,u,R,j0,j1,vk=.55){const W=G.w,hex=K.ci?K.ci:null;for(let y=0;y<G.h;y++)for(let x=0;x<W;x++){const q=y*W+x;if(!G.c[q])continue;const i=x-G.ox,j=y-G.oy,v=cl((j-j0)/(j1-j0),0,1),n=(K.hs(i>>1,j>>1)*.5+K.hs(i>>3,(j>>3)+7)*.5)*(1-vk)+v*vk,d=n-u*1.12+.06;if(d<0)G.c[q]=0;else if(d<.03)put(G,i,j,R[3]);else if(d<.055)put(G,i,j,R[2]);else if(d<.085)put(G,i,j,R[0]);}return G;}
/* one loose key for the crown coming apart, at one of eight angles */
function looseKey(G,a){key(G,-Math.sin(a)*6,Math.cos(a)*6,a,8,C.gold,1);}
root.RPR={sRobe,sKeys,sHood,sEyes,sArm,grow,eat,looseKey,lockBody,crv,tone,wraith,C,cl,lp,robe,cape,hood,skull,eyes,crown,scythe,rimHand,fist,sleeve,chn,thin,lock,chest,mane,collar,item};
})(typeof window!=='undefined'?window:globalThis);
