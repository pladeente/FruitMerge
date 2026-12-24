/* The Reaper (rule reaper), a final boss, redrawn by Duet (24 Dec 2026): his parts (RPR), his jar scene in three forms (FXS.B_reaper), arena, sky and defeat length, and the marked fruit (F.mark). The rule is in engine.js (B.reaper), his map in mapset.js (MPF.reaper).
   Loads after fx.js, boss-maestro.js (the kit, NBK) and rogue-ui.js (the wraiths, CRGH) in the game, without the wraiths in fxlab. From art/bosses/reaper on claude/overripe-art-pack: this is the copy the game uses, change him here. */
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
function wraith(G,f,x,y,m){if(typeof CRGH==='undefined')return;const g=CRGH[f];g.forEach((r,b)=>{for(let a=0;a<11;a++){const q=r[m?10-a:a];if(q&&q!=='.')put(G,x-5+a,y+b,CRGP[q]);}});}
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
/* The Reaper's jar scene: three forms. Sets FXS.B_reaper, ARENA.B_reaper and BSKYB.reaper.
   form 1, the small one: stands on the right end of the rim, a pale moon behind him.
   form 2, the giant: he grows when the rule changes (phase 2), the moon goes black.
   form 3: at AT.last of the target left his hood burns off and the lock bursts; the Mark of Death (mark()) starts.
   Reads l: p, ph, done, hx, hy, hr (as today), hp = 1 - jar score / target, qn = the Orchard Queen's jar (he stays small), map = his run map, mk = {x,y,r,n,of} the marked fruit and the drops it has left. */
(function(){
RPR.tone(2); /* look B, Dee's pick */const {C,cl,lp}=RPR,K=NBK,{put,part,ell,cap,chain,by,hs,bake}=K,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);},st=(v,f)=>Math.floor(v*f+.001)/f;
BSKYB.reaper=1.1;FXBD.reaper=4.4;
const A1={sky:['#04080f','#17393e'],sk:['#0e2a32','#07161d'],cl:['#0e2832','#091b24']},A2={sky:['#0c0209','#5e1620'],sk:['#360a1a','#180510'],cl:['#380c1c','#210714']};
ARENA.B_reaper={sky:A1.sky,gr:'#060b12',sc:'grave',sk:A1.sk,cl:{n:6,v:-30,c:A1.cl,y:[0,.5],s:1.4},wx:'ash',wn:.8,wc:['#bff4e4','#6ab8a8'],dk:0,jar:['#1c4450',.10],vg:.5};
const TEAL=['#0f2c35','#1f5557','#4d9e8f','#d2fae6'],RED=['#3a0c1a','#7a1c24','#c8472c','#ffcf8a'],EMB=['#1f5557','#38c9a0','#a8ffe0','#ffffff'],EMR=['#7a1c24','#ff3b1f','#ffb03a','#fff6c8'];
const CRT=[[-6,-4,4],[5,3,5],[-3,8,3],[8,-7,2.5]];
const mk=(fn,d)=>{const G=K.grid(...(d||[160,240,80,96]));G.ol=C.ol;fn(G);return bake(G);},SG=[96,84,56,68],Z={ey:[56,26,28,66],hd:[80,76,40,94],lo:[78,54,39,40],rh:[54,38,58,14],arm:[112,96,26,66],la:[46,52,64,50],sc:[160,180,80,96],mane:[108,82,54,98],ch:[90,48,45,38],cape:[104,52,52,58],sun:[130,106,64,98]}; /* a grid no bigger than the part: a bake costs by its area */
const F=FXS.B_reaper={L:null,AT:{last:.25},
 /* seconds: the entrance, the growth, the change to form 3, a reap (small, giant) */
 IN:1.9,GT:3.3,BT:2.5,RS:.8,RT:1.25,
 X1:31, /* where the small one stands, cells right of the jar's middle */
 lay2(g){const W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||ZBS,H/(BSKYB.reaper*W+H-l0)),hb=H+(60-H)/z,rim=fxRim(g),Q=Math.min(fxBP(g),Math.floor((rim-hb)/84*20)/20),x0=Math.round((g.L+g.R)/2/Q)*Q,Y={Q,x0,rim:Math.round(rim/Q)*Q,k:W+'x'+H+':'+Q};if(!F.L||F.L.k!==Y.k)F.L={k:Y.k,m:new Map()};return Y;},
 p(k,fn,d){let v=F.L.m.get(k);if(v===undefined){v=mk(fn,d);F.L.m.set(k,v);if(F.L.m.size>900){const o=F.L.m.keys().next().value;F.L.m.delete(o);}}return v;},
 blit(c,b,Y,dx=0,dy=0){if(b)c.drawImage(b.cv,Y.x0+(b.ax+dx)*Y.Q,Y.rim+(b.ay+dy)*Y.Q,b.w*Y.Q,b.h*Y.Q);},

 /* ---- the sky: u 0 a pale moon .. 8 the black sun, its rings of light flat like the banded skies ---- */
 sun(u,red){return F.p('sun'+u+red,G=>{const e=u/8,R=red?RED:TEAL,rm=lp(15,34,sm(.45,1,e)),cy=lp(-41,-50,e),cx=lp(-22,0,sm(.1,1,e)),bx=cx+lp(-2.3,0,sm(0,.55,e))*rm,ring=sm(.5,1,e);for(let j=-96;j<6;j++)for(let i=-62;i<62;i++){const x=i+.5,y=j+.5,r=Math.sqrt((x-cx)**2+(y-cy)**2);if(r>rm+20)continue;const rb=r<rm?Math.sqrt((x-bx)**2+(y-cy)**2):0;let c=null;if(r<rm){c=rb<rm*1.02&&e>0?(rb>rm*.96&&e<.6?R[1]:'#07040f'):(Math.hypot(x-cx+5,y-cy+4)<rm*.62?R[3]:r>rm-2?'#8fd0bc':'#b9ead6');if(c!=='#07040f'&&c!==R[1]&&CRT.some(q=>Math.hypot(x-cx-q[0],y-cy-q[1])<q[2]))c='#7dbfae';}
   else{const o=r-rm,b=[2,6,12,19].map(q=>q*ring);if(ring>0){c=o<b[0]?R[3]:o<b[1]?R[2]:o<b[2]?R[1]:o<b[3]?R[0]:null;const q=b.find(v=>o>=v-1.4&&o<v);if(q===b[3]&&(i+j)&1)c=null;}else if(o<2.5&&(i+j)&1)c=R[1];else if(o<1.4)c=R[2];}
   if(c)put(G,i,j,c);}},Z.sun);},

 /* ---- the small one ---- */
 sIDLE:[13,-16,.0],
 sSwing(k){const I=F.sIDLE,B=[14,-20,-.62],E=[9,-15,1.32],m=(p,q,u)=>p.map((v,i)=>lp(v,q[i],u));if(k<.22)return m(I,B,1-Math.pow(1-cl(st(k,30)/.2,0,1),2));if(k<.27)return B;if(k<.37)return m(B,E,Math.pow(cl(st(k-.27,60)/.09,0,1),1.6));if(k<.52)return E;return m(E,I,sm(0,1,st(k-.52,20)/.26));},
 sBody(f,br,w){return F.p('sb'+f+br+w,G=>{RPR.sRobe(G,f,{br});RPR.sKeys(G,w);},SG);},
 sHead(lx,br){return F.p('sh'+lx+br,G=>RPR.sHood(G,lx,br),SG);},
 sEye(lx,br,f,big){return F.p('se'+[lx,br,f,big],G=>RPR.sEyes(G,lx,br,C.eye,f,big),SG);},
 sScy(q){return F.p('ss'+q.map(v=>v.toFixed(2)),G=>RPR.scythe(G,q[0],q[1],q[2],{k:.42,U:28,dn:16}),SG);},
 sArm(q){return F.p('sa'+q.map(v=>v.toFixed(2)),G=>RPR.sArm(G,...q),SG);},
 sAll(G){RPR.scythe(G,...F.sIDLE,{k:.42,U:28,dn:16});RPR.sRobe(G,0);RPR.sKeys(G,0);RPR.sHood(G,0);RPR.sArm(G,...F.sIDLE);},
 /* whole, crumbling: n of 12 steps gone */
 sAsh(n){return F.p('sx'+n,G=>{F.sAll(G);RPR.eat(G,n/12,EMB,-38,2,.45);},SG);},
 small(c,Y,s,t){const X=F.X1,a=s.age,D=(b,dx=0,dy=0)=>F.blit(c,b,Y,X+dx,dy);
  if(s.dnt!=null){const d=s.dnt,n=cl(Math.floor((d-.55)/1.25*12),0,12);if(n<12){const sh=d<.5?(fst(t,18)%2):0;D(F.sAsh(n),sh);if(d<.9&&fst(t,16)%3)D(F.sEye(0,0,0,d<.12),sh);}return;}
  if(a<F.IN){const n=12-cl(Math.floor((a-.25)/1.05*12),0,12);if(n>=12)return;if(n>0){D(F.sAsh(n));return;}}
  const gk=s.fm===2?s.ct:null,k=s.rp>0?F.RS-s.rp:9;let q=k<F.RS?F.sSwing(k):F.sIDLE,dy=0;const br=RMO?0:fst(t,2.2)%4===1||fst(t,2.2)%4===2?1:0,hx=s.l.hx!=null?s.l.hx:0,lx=gk!=null?0:cl(Math.round((hx-Y.x0-X*Y.Q)/(34*Y.Q)),-1,1),h=RMO?0:fst(t,5)%5,w=[0,1,0,-1][RMO?0:fst(t,2.6)%4];
  if(gk!=null){const u=st(gk,20);q=[13,-16-(u<.34?5*sm(0,.3,u):u<.44?5*(1-(u-.34)/.1):0),0].map((v,i)=>i===1?Math.round(v):v);}
  const fr=k>.24&&k<.6;if(!fr)D(F.sScy(q),0,dy);D(F.sBody(h,br,w),0,dy);D(F.sHead(lx,br),0,dy);const hot=k<.55||gk>.3||s.fl>0;if(a>F.IN-.45&&(hot||s.bk<=0))D(F.sEye(lx,br,fst(t,8)%2,hot?1:0),0,dy);
  if(fr){if(k>.28&&k<.46){const p=F.sSwing(Math.max(.27,k-.07));if(q[2]-p[2]>.05)D(F.smear(p,q,.42,0,SG,28));}D(F.sScy(q),0,dy);}D(F.sArm(q),0,dy);},

 /* ---- the smear of a sweep between two grips: three flat tones, solid at the blade ---- */
 smear(q0,q1,k,hot,d,u0){return F.p('sm'+[...q0,...q1].map(v=>v.toFixed(2))+k+hot,G=>{const R=hot?['#3a1070','#7a24d0','#e6a8ff']:['#2e5a68','#7fb8bc','#eafff8'],n=Math.round(90*Math.max(.6,k)),L=100*k,U=u0||44*k,tk=(k<.6?1.15:1)*k;const XE=[],YE=[];for(let e=6;e<=100;e++){const v=e/100;XE[e]=4*k-v*L;YE[e]=-U-6*k-9*k*Math.sin(Math.min(1,v*1.15)*Math.PI*.55)+34*k*Math.pow(v,2.3)+18*tk*Math.pow(1-v,.62);}for(let a=0;a<n;a++){const u=a/n;if(u<.22)continue;const gx=lp(q0[0],q1[0],u),gy=lp(q0[1],q1[1],u),an=lp(q0[2],q1[2],u),cs=Math.cos(an),sn=Math.sin(an);for(let e=6;e<=100;e+=k<.6?2:1.0){const v=e/100,x=XE[e],y=YE[e],X=Math.floor(gx+x*cs+y*sn),Z=Math.floor(gy-x*sn+y*cs),f=u*(.4+.6*v);if(f<.22)continue;if(f<.45&&(X+Z)&1)continue;const c=R[f<.5?0:f<.8?1:2];put(G,X,Z,c);put(G,X+1,Z,c);}}},d);},

 /* ---- the giant ---- */
 IDLE:[52,-30,.02],BACK:[59,-37,-.34],CUT:[5,-29,1.12],
 swing(k,again){const I=again?F.MID:F.IDLE,B=F.BACK,E=F.CUT,m=(p,q,u)=>p.map((v,i)=>lp(v,q[i],u));if(k<.34)return m(I,B,1-Math.pow(1-cl(st(k,30)/.34,0,1),2.2));if(k<.38)return B;if(k<.54)return m(B,E,Math.pow(cl(st(k-.38,60)/.15,0,1),1.7));if(k<.74){const u=st(k-.54,20)/.2;return[E[0]-2*Math.sin(u*Math.PI),E[1],E[2]+.08*Math.sin(cl(u,0,1)*Math.PI*.9)];}if(k<1.25)return m(E,F.IDLE,sm(0,1,st(k-.74,30)/.51));return F.IDLE;},
 now(s,t){const k=s.rp>0?F.RT-s.rp:9,ag=s.ag&&k<.34;return{k,q:k<F.RT?F.swing(k,ag):F.IDLE,front:!!(ag||k>=.34&&k<1.12)};},
 robe(f){return F.p('robe'+f,G=>RPR.robe(G,{sw:[0,1,1.7,1,0,-1,-1.7,-1][f]}));},
 scy(q,h){return F.p('sc'+q.map(v=>v.toFixed(2))+h,G=>RPR.scythe(G,q[0],q[1],q[2],{hot:h}),Z.sc);},
 arm(q,open){return F.p('ar'+q.map(v=>v.toFixed(2))+(open||0),G=>{RPR.sleeve(G,[[32,-36,8],[lp(32,q[0],.5)+8,lp(-36,q[1],.5)+12,9],[q[0]+6,q[1]+3,8]],{s:1});if(!open)RPR.fist(G,q[0]+1,q[1],q[2]);},Z.arm);},
 larm(){return F.p('la',G=>RPR.sleeve(G,[[-32,-36,8],[-42,-24,9],[-33,-11,9]],{s:1}),Z.la);},
 head(lx,h,jw,cg){return F.p('hd'+[lx,h,jw,cg],G=>{if(h)RPR.collar(G);else RPR.hood(G,{lx});RPR.skull(G,{lx,shade:h?6:10,jaw:jw});if(cg>0)RPR.crown(G,{lx,hot:h,g:cg});},Z.hd);},
 /* the hood on its own, burning: n of 8 */
 burn(n){return F.p('bu'+n,G=>{RPR.hood(G,{lx:0});RPR.eat(G,n/8,EMR,-72,-20,.35);},Z.hd);},
 bones(jw){return F.p('bo'+jw,G=>{RPR.collar(G);RPR.skull(G,{shade:8,jaw:jw});RPR.crown(G,{hot:1});},Z.hd);},
 eye(lx,h,f){return F.p('ey'+[lx,h,f],G=>RPR.eyes(G,lx,0,h?C.eye2:C.eye,f),Z.ey);},
 eyeB(lx,h){return F.p('eb'+[lx,h],G=>{const R=h?C.eye2:C.eye;RPR.eyes(G,lx,0,R,0);for(const s of[-1,1])for(const[a,b,k]of[[13,-3,0],[14,-4,1],[15,-5,1],[16,-6,0],[12,-3,0],[14,-2,0],[13,-1,1],[15,-3,0]])put(G,s<0?-a-1+lx:a+lx,-50+b,R[k]);},Z.ey);},
 lock(n){return F.p('lo'+n,G=>{RPR.lock(G);if(n)for(const[a,b,k]of[[-1,-15,1],[-2,-14,1],[0,-13,1],[-1,-12,1],[2,-11,2],[1,-10,2],[3,-9,2],[-3,-8,2],[-4,-7,2],[-5,-6,3],[4,-6,3],[5,-5,3],[0,-6,3],[-1,-5,3],[-6,-3,3],[6,-13,3],[-7,-12,3]])if(k<=n)put(G,a,b,k===1?EMR[3]:EMR[2]);},Z.lo);},
 rh(up,h){return F.p('rh'+up,G=>RPR.rimHand(G,-31,1,up),Z.rh);},
 grow(e,f){return F.p('gr'+e.toFixed(2)+f,G=>RPR.grow(G,e,f,EMB),[160,100+Math.round(134*Math.pow(cl((e-.35)/.65,0,1),1.4)),80,96]);},
 /* how grown he is, k seconds in: three surges, each overshoots */
 ge(k){const q=st(k,24),up=(a,b,k0,d)=>{const u=cl((q-k0)/d,0,1);return a+(b-a)*(1+.16*Math.sin(u*Math.PI)*u)*sm(0,1,u);};return q<.95?up(0,.24,.62,.2):q<1.45?up(.24,.54,1.0,.24):Math.min(1.04,up(.54,1,1.5,.42));},
 /* the giant whole, crumbling: n of 14 */
 /* its base is painted a part at a time (abs), so it can be got ready quietly beforehand */
 abs:[(G,h)=>RPR.robe(G),(G,h)=>RPR.cape(G),(G,h)=>{if(h)RPR.chest(G,0);},(G,h)=>{if(h)RPR.collar(G);else RPR.hood(G,{});},(G,h)=>RPR.skull(G,{shade:h?6:10,jaw:5}),(G,h)=>{if(!h)RPR.lock(G);},(G,h)=>RPR.sleeve(G,[[-32,-36,8],[-42,-24,9],[-33,-11,9]],{s:1}),(G,h)=>RPR.sleeve(G,[[32,-36,8],[46,-21,9],[58,-27,8]],{s:1})],
 base(h,all){const k='abase'+h;let G=F.L.m.get(k);if(!G){G=K.grid(160,240,80,96);G.ol=C.ol;G.st=0;F.L.m.set(k,G);}do{if(G.st<F.abs.length)F.abs[G.st++](G,h);}while(all&&G.st<F.abs.length);return G;},
 ash(n,h){const k='ash'+n+h;if(!F.L.m.has(k)){const b=F.base(h,1),G={...b,c:b.c.slice()};if(n)RPR.eat(G,n/14,h?EMR:EMB,-76,120,.6);F.L.m.set(k,bake(G));}return F.L.m.get(k);},
 /* getting ready: every pose he will need is drawn once ahead of time, one every third frame while he is only standing there, so a swing, the growth or the defeat never bakes in the middle. Each job draws one coming moment on a canvas that draws nothing */
 NUL:(()=>{const n=()=>{};return new Proxy({},{get:(o,k)=>k in o?o[k]:n,set:(o,k,v)=>{o[k]=v;return true;}});})(),
 jobs(fm,s,g){const J=[],T=F.RT,at=(o,f)=>J.push(()=>{const q={...s,rp:0,ag:0,fl:0,ct:null,dnt:null,di:-1,bk:0,l:{...s.l,mk:null},...o};f(q);}),bd=q=>{F.body(F.NUL,g,q,0,F.lay2(g));if(!q.l.map&&F.fr0)F.fr0(F.NUL,g,q,0);};
  const sw=(m,R0)=>{for(let k=0;k<R0;k+=k>.26&&k<.57?1/60:1/30)at({fm:m,rp:R0-k-.0005},bd);if(m>1)for(let k=0;k<.34;k+=1/30)at({fm:m,rp:R0-k-.0005,ag:1},bd);};
  if(fm===1){sw(1,F.RS);for(let k=.02;k<F.GT;k+=1/24)at({fm:2,ct:k},bd);for(let u=0;u<=8;u++)J.push(()=>F.sun(u,0));for(let i=0;i<8;i++)J.push(()=>F.robe(i));for(let n=0;n<12;n++)J.push(()=>F.sAsh(n));}
  else if(fm===2){sw(2,T);for(let lx=-2;lx<3;lx++)J.push(()=>{F.head(lx,0,0,1);F.eye(lx,0,0);F.eye(lx,0,1);F.eye(lx,0,2);F.eyeB(lx,0);});for(let i=0;i<4;i++)J.push(()=>F.rh(i,0));for(let i=0;i<8;i++)J.push(()=>F.base(0));for(let k=.02;k<F.BT;k+=1/24)at({fm:3,ct:k},bd);J.push(()=>F.sun(8,1));for(let n=0;n<14;n++)J.push(()=>F.ash(n,0));}
  else{sw(3,T);for(let lx=-2;lx<3;lx++)J.push(()=>{F.head(lx,1,0,1);F.eye(lx,1,0);F.eye(lx,1,1);F.eye(lx,1,2);F.eyeB(lx,1);});for(let i=0;i<8;i++)J.push(()=>F.base(1));for(let n=0;n<14;n++)J.push(()=>F.ash(n,1));}
  if(fm>1)for(let u=0;u<1.3;u+=1/24)J.push(()=>F.scy([52+st(u,24)*10,-30+st(u,24)**2*120,.02-st(u,24)*1.1],fm===3?1:0));return J;},

 tick(s,g,dt,A){bossT(s,dt);const l=s.l,dead=s.dnt!=null,Y=F.lay2(g),{Q,x0,rim}=Y,R=(a,b)=>a+Math.random()*(b-a),shake=(a,d)=>{if(!RMO&&!l.map)A.shakeJar(a*(g.K||1),d);};F.cur=s;
  if(!l.map&&!dead&&s.fm!=null){if(s.wfm!==s.fm||s.wk!==Y.k){s.wfm=s.fm;s.wk=Y.k;s.job=F.jobs(s.fm,s,g);s.wn0=0;}if(s.job.length&&s.ct==null&&++s.wn0%3===0)s.job.shift()();}
  if(s.age<=dt*1.01||s.fm==null)Object.assign(s,{fm:1,ct:null,rp:0,nx:0,ag:0,fl:0,bk:0,bt:3,dr:4,di:-1,q:{},wT:null,dgo:null,arp:null});
  /* which form the score calls for */
  const hp=l.hp!=null?l.hp:1,want=l.qn||l.map?1:l.ph>=2?(hp<=F.AT.last?3:2):1;
  if(!dead){if(s.ct==null&&want>s.fm){s.fm++;s.ct=s.fm===2&&s.age<.3?1.45:0;s.q={};s.rp=0;s.nx=0;if(RMO)s.ct=9;} /* a jar that starts in phase 2 (Ripeness 8): he comes up already growing */
   if(s.ct!=null){s.ct+=dt;const k=s.ct,at=(n,T,fn)=>{if(k>=T&&!s.q[n]){s.q[n]=1;if(k<T+.3)fn();}};
    if(s.fm===2){at('butt',.44,()=>{shake(4,.3);A.burst(x0+(F.X1+13)*Q,rim,EMB,10,{v:150,vy:-60,s:2});s.fl=.4;});at('g1',.64,()=>shake(4,.25));at('g2',1.02,()=>shake(6,.3));at('g3',1.55,()=>{shake(9,.55);A.burst(x0,rim-30*Q,EMB,26,{v:300,vy:-40,g:60,s:2,T:1,w:60*Q});});at('hand',2.22,()=>{shake(7,.35);A.burst(x0-31*Q,rim+2*Q,['#ecdcb6','#8a6c70','#4d9e8f'],10,{v:140,vy:-70,s:2});});if(k>=F.GT)s.ct=null;}
    else{if(k>.15&&k<.95&&!RMO&&Math.random()<dt*26)A.add({k:'sq',x:x0+R(-22,22)*Q,y:rim-R(40,68)*Q,vx:R(-20,20),vy:-R(50,120),T:R(.4,.8),col:EMR[1+(Math.random()*3|0)],s:2,fa:.3});at('blow',.95,()=>{shake(9,.6);for(let i=0;i<14;i++){const a=R(-2.9,-.2),v=R(160,340);A.add({k:'sq',x:x0,y:rim-10*Q,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:520,T:R(.7,1.1),col:['#d6aa54','#966c28','#8494b4','#f4f8ff'][i%4],s:i%3?2:3});}A.burst(x0,rim-14*Q,C.fire,24,{v:260,vy:-90,g:-60,s:2,T:.9});});if(k>=F.BT)s.ct=null;}}}
  /* a reap */
  const T0=s.fm===1?F.RS:F.RT;if(s.rp>0)s.rp-=dt;if(s.fl>0)s.fl-=dt;if(s.nx>0&&s.ct==null&&!(s.rp>(s.fm===1?.1:.253))){s.ag=s.rp>0&&s.fm>1?1:0;s.nx=0;s.rp=T0;s.hit=0;}
  if(s.rp>0){const k=T0-s.rp;if(k>=(s.fm===1?.34:.5)&&!s.hit){s.hit=1;shake(s.fm===1?2.5:5,.3);}}
  /* idle life: he blinks (small), drums one finger after another on the rim (giant) */
  if(s.bk>0)s.bk-=dt;else if((s.bt-=dt)<0){s.bk=.12;s.bt=R(2.5,5);}
  if(s.di>=0){s.dp+=dt;if(s.dp>.11){s.dp=0;s.di++;if(s.di>7)s.di=-1;}}else if((s.dr-=dt)<0){s.di=0;s.dp=0;s.dr=R(5,9);}
  if(dead){const d=s.dnt;if(s.dgo==null){s.dgo=s.fm===1||s.fm===2&&s.ct!=null&&s.ct<1.5?1:2;s.dh=s.fm===3&&!(s.ct!=null&&s.ct<.95)?1:0;s.rp=0;s.nx=0;s.dq={};if(s.dgo===1)s.fm=1;shake(6,.4);}
   const at=(n,T,fn)=>{if(d>=T&&!s.dq[n]){s.dq[n]=1;fn();}};
   if(s.dgo===1){if(!RMO&&d>.55&&d<1.9&&Math.random()<dt*40)A.add({k:'sq',x:x0+(F.X1+R(-9,12))*Q,y:rim-R(2,34)*Q,vx:R(20,70),vy:-R(20,60),T:R(.5,1),col:['#38c9a0','#4c3650','#1f1136'][Math.random()*3|0],s:2,fa:.4});at('sl',1,()=>F.free(A,x0+F.X1*Q,rim-18*Q,3,Q,0));}
   else{at('crown',.7,()=>{shake(4,.3);if(!RMO)for(let k=0;k<5;k++){const vx=(k-2)*46+R(-12,12),vy=-R(150,230),a0=k*2,x=x0+(k-2)*8*Q,y=rim-70*Q;A.add({k:'fn',x,y,T:1.5,fa:.2,d:(c,q)=>{const b=F.L&&F.key(((a0+Math.floor(q.t*11))%8+8)%8),X=x+vx*q.t,Z=y+vy*q.t+330*q.t*q.t;if(b)c.drawImage(b.cv,fq(X,Q)+b.ax*Q,fq(Z,Q)+b.ay*Q,b.w*Q,b.h*Q);}});}});
    at('scy',1.25,()=>shake(5,.3));if(!RMO&&d>1&&d<3.3&&Math.random()<dt*70){const v=(d-1)/2.3;A.add({k:'sq',x:x0+R(-50,50)*Q*(.4+.6*v),y:rim+lp(-72,20,v)*Q+R(-8,8)*Q,vx:R(30,110),vy:-R(20,80),T:R(.6,1.3),col:(s.dh?['#ff3b1f','#4c1420','#1f1136']:['#38c9a0','#4c3650','#1f1136'])[Math.random()*3|0],s:Math.random()<.4?3:2,fa:.4});}
    at('sl',1.7,()=>F.free(A,x0,rim-24*Q,9,Q,s.dh));}}
 },
 /* the souls he kept go free */
 free(A,x,y,n,Q,h){if(RMO)n=Math.min(n,3);for(let k=0;k<n;k++){const a=-Math.PI/2+(k-(n-1)/2)*.27,v=70+hs(k,3)*70,dl=k%3*.12;A.add({k:'fn',x,y,T:2.2+dl,dl,fa:.75,d:(c,q)=>{const t=q.t-dl,b=F.L&&F.soul(0,(Math.floor(t*9)+k)%4,0),X=x+Math.cos(a)*v*t*1.3+Math.sin(t*4+k)*6,Z=y+Math.sin(a)*v*t*(1+t*.5);if(b)c.drawImage(b.cv,fq(X,Q)+b.ax*Q,fq(Z,Q)+b.ay*Q,b.w*Q,b.h*Q);}});}},
 key(a){return F.p('key'+a,G=>RPR.looseKey(G,a*Math.PI/4),[36,36,18,18]);},
 /* a freed soul, 8 cells wide: f a wave of its tail, dn diving back to your drops */
 soul(h,f,dn){return F.p('so'+[h,f,dn],G=>{const R=h?['#7a24d0','#c060ff','#f0d0ff','#ffffff']:['#1f8a72','#5fe0ba','#c8fff0','#ffffff'],s=dn?-1:1;part(G,G=>{for(let q=0;q<10;q++){const w=q<5?4:4-(q-4)*.75,ox=Math.round(Math.sin(q*.9+f*1.571)*(q>3?1+(q-3)*.2:0));for(let i=-Math.round(w);i<Math.round(w);i++){if(q===0&&Math.abs(i+.5)>2.6)continue;put(G,i+ox,s*(q-2),R[q<2?3:q<6?(i>1?1:2):q<8?1:0]);}}},{ol:'#0a1420'});for(const[a,b]of[[-3,0],[-2,0],[1,0],[2,0],[-3,1],[-2,1],[1,1],[2,1],[-1,3],[0,3]])put(G,a,b*s,'#0a1420');},[30,30,15,12]);},

 bg0(c,g,s,t){if(!s.l||s.l.map)return;const Y=F.lay2(g),a=fxArU(s),dead=s.dnt!=null,red=s.fm===3&&!(s.ct!=null&&s.ct<.95)?1:0,big=s.fm>1,AR=ARENA.B_reaper,P=red?A2:A1;AR.sky=P.sky;AR.sk=P.sk;AR.cl.c=P.cl;AR.wc=red?['#ffb03a','#c8472c']:['#bff4e4','#6ab8a8'];if(s.arp!==red){s.arp=red;for(const k in FXSC)if(k.startsWith('B_reaper|'))delete FXSC[k];}
  const u=!big?0:s.fm===2&&s.ct!=null?cl(Math.floor((s.ct-.25)/1.75*8),0,8):8;c.save();c.globalAlpha=a;c.imageSmoothingEnabled=false;F.blit(c,F.sun(u,red),Y);
  if(big&&!(s.fm===2&&s.ct!=null&&s.ct<2.05)&&!(dead&&s.dgo===1)){c.globalAlpha=dead?1:s.p;if(dead){const n=F.dn(s);if(n<14)F.blit(c,F.ash(n,s.dh),Y,F.dsh(s,t));}else{F.blit(c,F.robe(RMO?0:fst(t,3)%8),Y);const o=F.now(s,t);if(!o.front)F.blit(c,F.scy(o.q,s.fm===3?red:0),Y);}}c.restore();},
 dn(s){return cl(Math.floor((s.dnt-.8)/1.8*14),0,14);},dsh(s,t){return s.dnt<.8?(fst(t,20)%2?1:-1):0;},
 bg(c,g,s,t){if(!s.l||s.l.map)return;const Y=F.lay2(g);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;F.body(c,g,s,t,Y);c.restore();},
 body(c,g,s,t,Y){const D=(b,dx,dy)=>F.blit(c,b,Y,dx,dy),k=s.ct;if(s.dnt!=null&&s.dgo===1||s.fm===1||s.fm===2&&k!=null&&k<.6){F.small(c,Y,s,t);return;}
  if(s.dnt!=null){F.dying(c,Y,s,t);return;}
  if(s.fm===2&&k!=null&&k<2.05){const e=F.ge(k),x=Math.round(lp(F.X1,0,sm(0,1,e))),f=fst(k,12)%4;D(F.p('gs'+e.toFixed(2),G=>RPR.scythe(G,lp(13,52,e),lp(-16,-30,e),.02,{k:lp(.42,1,e),U:lp(28,44,e),dn:lp(16,58,e)}),Z.sc),x);D(F.grow(e,f),x);return;}
  const lv=s.fm===2&&k!=null,ch=s.fm===3&&k!=null,burst=s.fm===3&&!(ch&&k<.95),hx=s.l.hx!=null?s.l.hx:g.W/2,lx=lv||ch?0:cl(Math.round((hx-Y.x0)/(40*Y.Q)),-2,2),o=F.now(s,t),h=burst?1:0;
  const br=RMO||lv?0:fst(t,1.6)%4===1||fst(t,1.6)%4===2?1:0,sk=o.k<.34?-1:o.k<.62?2:0,hd=br+sk;
  if(burst){if(!RMO){const wu=ch?cl((k-.95)/.9,0,1):1;for(const[x,y,m,n]of[[-50,-66,0,0],[63,-74,1,1],[-60,-42,0,2]]){const f=[0,1,2,1][(fst(t,8)+n)%4];D(F.p('wr'+f+m,G=>RPR.wraith(G,f,0,0,m),[24,40,12,8]),Math.round(lp(0,x,sm(0,1,wu))),Math.round(lp(-18,y,Math.sqrt(wu))+Math.sin(t*1.3+n*2)*2));}}
   const mh=ch&&k<1.45?[.35,.7,1.12,1.2,1.05][cl(Math.floor((k-.95)*10),0,4)]:1;D(F.p('mane'+fst(t,8)%6+mh,G=>RPR.mane(G,RMO?0:fst(t,8)%6,mh),Z.mane),0,br);}
  else if(ch&&k>.35)D(F.p('mane'+fst(t,8)%6+(k>.65?.35:.18),G=>RPR.mane(G,fst(t,8)%6,k>.65?.35:.18),Z.mane),0,br);
  if(!o.front)D(F.scy(o.q,h));D(F.p('cape',G=>RPR.cape(G),Z.cape),0,br);if(burst)D(F.p('chest'+fst(t,6)%4,G=>RPR.chest(G,RMO?0:fst(t,6)%4),Z.ch),0,br);
  if(ch&&!burst){D(F.bones(0),0,0);D(F.burn(cl(Math.floor(k/.95*8),0,7)),0,0);D(F.p('sk0',G=>{RPR.skull(G,{shade:10});RPR.crown(G,{hot:0});},Z.hd),0,0);}
  else{const cg=lv?(k<2.35?0:[.3,.75,1.2,1][cl(Math.floor((k-2.35)*14),0,3)]):1;D(F.head(lx,h,0,cg),0,hd);}
  const flare=o.k<.9||lv&&k>2.6||ch&&k<1.6||s.fl>0;if(lv&&k<2.6){}else if(ch&&k>.72&&k<.95){}else D(flare?F.eyeB(lx,h):F.eye(lx,h,RMO?0:fst(t,7)%3),0,hd);
  if(!burst)D(F.lock(ch?cl(1+Math.floor(k/.3),1,3):0),ch&&!RMO?(fst(k,22)%2?1:-1):0,br);
  D(F.larm(),0,br);if(!o.front)D(F.arm(o.q));
  /* the flash as he is whole: one frame of light round his edge */
  },
 dying(c,Y,s,t){const d=s.dnt,h=s.dh,n=F.dn(s),D=(b,dx,dy)=>F.blit(c,b,Y,dx,dy),sx=F.dsh(s,t);if(h&&d<.7)D(F.p('mane'+fst(t,8)%6+[1,.7,.35][cl(Math.floor(d/.23),0,2)],G=>RPR.mane(G,fst(t,8)%6,[1,.7,.35][cl(Math.floor(d/.23),0,2)]),Z.mane),sx);
  /* the scythe slips out of his hand and falls away behind the jar */
  const u=Math.max(0,st(d-.45,24));if(u<1.3){const q=[52+u*10,-30+u*u*120,.02-u*1.1];D(F.scy(q,h));}
  if(n<14)D(F.ash(n,h),sx);if(d<.7)D(F.p('dc'+h,G=>RPR.crown(G,{hot:h}),Z.hd),sx,d>.35?1:0);
  /* his eyes go last */
  if(d<2.1){const f=d<1.2?fst(t,14)%4:fst(t,18)%2;if(f)D(d<.3?F.eyeB(0,h):F.eye(0,h,f%3),sx);}},
 front(c,g,s,t){if(!s.l)return;const Y=F.lay2(g);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  if(s.l.map){F.small(c,Y,s,t);c.restore();return;}
  const big=s.fm>1&&!(s.dnt!=null&&s.dgo===1),k=s.fm===2?s.ct:null;
  if(big&&!(k!=null&&k<2.08)){const up=s.di>=0&&s.di%2===0?s.di>>1:-1;let dy=k!=null?[-16,-9,-3,1][cl(Math.floor((k-2.08)*24),0,4)]||0:0;if(s.dnt!=null)dy=s.dnt<2.5?0:Math.round(Math.pow(s.dnt-2.5,2)*150);if(dy<160){F.blit(c,F.rh(s.dnt!=null?(s.dnt>2.1?3:s.dnt>1.7?2:-1):up),Y,0,dy);}}
  if(big&&s.dnt==null&&s.ct==null)F.fr0(c,g,s,t);
  c.restore();if(s.l.mk&&F.mark)F.mark(c,g,s,t);},
 fr0(c,g,s,t){if(s.fm<2)return;const Y=F.lay2(g);{const o=F.now(s,t),h=s.fm===3?1:0;if(o.front){if(o.k>.40&&o.k<.62){const a=F.swing(Math.max(.38,o.k-.07)),b=o.q;if(b[2]-a[2]>.05)F.blit(c,F.smear(a,b,1,h,Z.sc),Y);}F.blit(c,F.scy(o.q,h),Y);F.blit(c,F.arm(o.q),Y);}}},
 /* a reap: the blade comes down, a pale cut opens over the merge, and the soul it frees drops back to you. The engine writes "+1 drop" itself */
 ev(s,n,o,A,g){if(!s.l.p||s.dnt!=null)return;if(F.markEv&&F.markEv(s,n,o,A,g))return;if(n!=='reap')return;const T0=s.fm===1?F.RS:F.RT,busy=s.ct!=null,late=s.rp>0||busy;if(busy){}else if(late)s.nx=1;else{s.ag=0;s.rp=T0;s.hit=0;}s.fl=.7;const D=late?.2:s.fm===1?.34:.5;F.cut(A,o.x,o.y,o.r||20,D,s.fm===3?1:0,g);
  const h=s.fm===3?1:0,x0=o.x,y0=o.y,T1=1.7,Q=g.P;A.add({k:'fn',x:x0,y:y0,T:T1+D,dl:D,fa:.86,d:(c,q,g)=>{const tt=q.t-D,u=tt/T1,f=fst(tt,9)%4,yy=u<.28?y0-34*Math.sin(u/.28*Math.PI/2):y0-34+(g.H+50-y0+34)*Math.pow((u-.28)/.72,1.8),xx=x0+Math.sin(tt*5)*7,b=F.L&&F.soul(h,f,u>=.30?1:0);if(b)c.drawImage(b.cv,fq(xx,Q)+b.ax*Q,fq(yy,Q)+b.ay*Q,b.w*Q,b.h*Q);}});},
 cut(A,x0,y0,r0,D,h,g){const Q=g.P,col=h?C.fire[2]:C.eye[1];A.add({k:'fn',x:x0,y:y0,T:.36+D,dl:D,fa:1,d:(c,q,g)=>{const e=(q.t-D)/.36,v=Math.min(1,e*3.4);for(let k=-14;k<=14;k++){const f=(k+14)/28;if(1-f>v)continue;const th=Math.max(0,Math.round((3.4-e*4)*(1-Math.pow(k/14,2))+.6));for(let d=0;d<th;d++)fxR(c,x0+k*r0*.11,y0-k*r0*.075+Math.pow(k/14,2)*r0*.35+(d-th/2)*Q,Q,d===Math.floor(th/2)?'#ffffff':col);}}});}
};
F.MID=F.swing(.98);
FXFR.add('B_reaper');delete FXBZ.B_reaper;
})();
/* The Mark of Death (form 3): the marked fruit sickens a stage for each drop it has left. Loads after reaper-scene.js.
   State l.mk = null or {x,y,r,l,a,n,of,gold}: the fruit's place, size, turn, drops left and drops it began with.
   Events: 'mark' {x,y,r,l} he marks it; 'marksave' {x,y,r,l} it merged in time; 'marktake' {x,y,r,l} time ran out. */
(function(){
const F=FXS.B_reaper,K=NBK,{hs,by}=K,{C}=RPR,cl=(v,a,b)=>v<a?a:v>b?b:v,hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const ASH=['#1c1626','#3f384c','#6d667a','#9a94a4','#c6c2c8'].map(hx),VEIN=hx('#2a0a3a'),VE2=hx('#6a1fa8'),BAG=hx('#4a2a5c'),HOT=C.fire.map(hx);
const SKB=['.xxxxx.','xxxxxxx','x..x..x','x..x..x','xxx.xxx','.xxxxx.','.x.x.x.'],SKS=['.xxx.','xxxxx','x.x.x','xxxxx','.x.x.'];
const WM=new WeakMap();
/* a fruit at stage s (1 just marked .. 5 last drop), built from its own sprite on its own cells, so every size and every fruit skin works. Grey spreads out from the brand, black veins run ahead of it, its shine goes, its eyes and mouth sink. Its outline and shape stay */
F.sick=(l,s,gold)=>{const src=gold&&typeof goldSpr==='function'&&goldSpr(l)||(typeof FSK!=='undefined'&&FSK&&FSK[l])||SPR[l];if(!src)return null;let m=WM.get(src);if(!m)WM.set(src,m={});if(m[s])return m[s];const w=ARW[l],cv=document.createElement('canvas');cv.width=cv.height=w;const x=cv.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;x.drawImage(src,0,0,w,w);const im=x.getImageData(0,0,w,w),d=im.data,o=new Uint8ClampedArray(d),lum=(i,j)=>{if(i<0||j<0||i>=w||j>=w)return-1;const q=(j*w+i)*4;return o[q+3]<128?-1:(o[q]*.3+o[q+1]*.59+o[q+2]*.11);},R=w/2,big=w>=20,bx=R,byy=R-R*(big?.38:.2);
 let mx=0;for(let j=0;j<w;j++)for(let i=0;i<w;i++)mx=Math.max(mx,lum(i,j));const reach=[.5,.85,1.2,1.6,3][s-1]*R,set=(q,c,k=1)=>{for(let e=0;e<3;e++)d[q+e]=d[q+e]+(c[e]-d[q+e])*k;};
 const vein=(i,j)=>{const dx=i+.5-bx,dy=j+.5-byy,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);for(let k=0;k<7;k++){const a0=k*.898+.35+Math.sin(r*.45/(w/24)+k*2.1)*.24+(r>R*.75?(k%2?.16:-.16):0),e=Math.abs(Math.atan2(Math.sin(a-a0),Math.cos(a-a0)))*r;if(e<(big?.62:.5)&&r<reach*(.86+.34*hs(k,l))+R*.16)return 1;}return 0;};
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){const v=lum(i,j);if(v<0)continue;const q=(j*w+i)*4,edge=lum(i-1,j)<0||lum(i+1,j)<0||lum(i,j-1)<0||lum(i,j+1)<0,r=Math.hypot(i+.5-bx,j+.5-byy),u=(reach-r)/(R*.3),dark=v<mx*.42;
  const inn=u>1||u>by(i,j);if(inn&&!edge){let n=cl(Math.floor(v/mx*5.2),0,4);if(s>=3&&n===4)n=3;if(s===5&&n>1&&!dark)n--;set(q,ASH[n],[.92,.9,.86,.8,.74][s-1]);}else if(!inn&&!edge)set(q,ASH[3],[.12,.24,.36,.44,.5][s-1]);
  if(!dark&&!edge&&s>=3){const up=lum(i,j-1),u2=lum(i,j-2);if(up>=0&&up<mx*.42||s>=4&&u2>=0&&u2<mx*.42&&big)set(q,BAG,.85);}
  if(!dark&&!edge&&vein(i,j))set(q,r>reach*.8?VE2:VEIN,.92);
  if(edge&&s>=4)set(q,VEIN,.6);}
 x.putImageData(im,0,0);
 /* the brand: a skull burnt into it, hotter each stage */
 const S=big?SKB:SKS,sw=S[0].length,X=Math.round(bx-sw/2),Y=Math.round(byy-S.length/2),col=s<3?C.fire[2]:s<5?'#e6a8ff':'#ffffff';x.fillStyle=C.ol;for(let j=-1;j<=S.length;j++)for(let i=-1;i<=sw;i++)if([[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>S[j+b]&&S[j+b][i+a]&&S[j+b][i+a]!==undefined))if(!((i<0||i>=sw)&&(j<0||j>=S.length)))x.fillRect(X+i,Y+j,1,1);x.fillStyle=col;S.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='x')x.fillRect(X+i,Y+j,1,1);}));return m[s]=cv;};
/* one flame of the count, 5 wide: four frames lit, 'o' a dead wick */
const FL=[['..2..','.12..','.121.','12321','.131.'],['..2..','..21.','.121.','12321','.131.'],['.2...','.12..','.1221','12321','.131.'],['...2.','..21.','1221.','12321','.131.']],WK=['.....','.....','.....','..k..','.kkk.'];
F.flame=(c,x,y,P,f)=>{const G=f<0?WK:FL[f],R={1:C.fire[1],2:C.fire[2],3:'#ffffff',k:'#3f384c'};for(const o of[1,0])G.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='.')return;if(o)fxR(c,x+(i-3)*P,y+(j-3)*P,P,C.ol,3,3);else fxR(c,x+(i-2)*P,y+(j-2)*P,P,R[q]);}));};
/* the count sits on an arc over the fruit, one flame for each drop left; it stays upright and on the screen */
F.count=(c,x,y,r,n,of,t,P,K1)=>{if(r>44)P*=1.5;const R=r+4.5*P,st=Math.min(.62,7.2*P/R),a0=-Math.PI/2-(of-1)/2*st;for(let k=0;k<of;k++){const a=a0+k*st;F.flame(c,fq(x+Math.cos(a)*R,P/2),fq(y+Math.sin(a)*R,P/2),P,k<n?(RMO?0:(Math.floor(t*9)+k*2)%4):-1);}};
F.mark=(c,g,s,t)=>{const m=s.l.mk,P=Math.max(2,g.P/2);if(!m||s.dnt!=null)return;if(s.mkT!=null&&s.mkT<.62)return;const st=cl(5-Math.ceil(m.n/m.of*5)+1,1,5),im=F.sick(m.l,st,m.gold),q=m.r*(ARS[m.l]||1),hb=RMO?0:Math.pow(Math.max(0,Math.sin(t*(3+st*1.4))),6),jx=st===5&&!RMO&&fst(t,16)%2?P/2:0;c.save();c.imageSmoothingEnabled=false;
 /* a pulse round it, quicker as its time runs out */
 c.globalAlpha=.35+.5*hb;c.strokeStyle=st>=4?C.fire[2]:C.fire[1];c.lineWidth=P*(1+Math.round(hb*1.4));c.beginPath();c.arc(m.x,m.y,m.r+P,0,7);c.stroke();c.globalAlpha=1;
 c.save();c.translate(m.x+jx,m.y);c.rotate(m.a||0);if(im)c.drawImage(im,-q,-q,q*2,q*2);c.restore();F.count(c,m.x,m.y,m.r,m.n,m.of,t,P);c.restore();};
/* the sigil he throws: the brand in the air, then burnt on */
F.sigil=(k)=>F.p('sig'+k,G=>{NBK.part(G,G=>SKB.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='x')for(const[a,b]of[[0,0]])NBK.put(G,i-3+a,j-3+b,k?'#ffffff':C.fire[2]);})),{ol:C.fire[0]});},[20,20,10,10]);
F.half=(k)=>F.p('shf'+k,G=>{NBK.part(G,G=>SKB.forEach((r,j)=>[...r].forEach((q,i)=>{const cut=3+(j%2);if(q==='x'&&(k?i>cut:i<cut))NBK.put(G,i-3,j-3,'#e6a8ff');})),{ol:C.fire[0]});},[20,20,10,10]);
const T0=FXS.B_reaper.tick;F.tick=(s,g,dt,A)=>{T0(s,g,dt,A);if(s.mkT!=null)s.mkT=s.l.mk?s.mkT+dt:null;if(s.wn>0)s.wn-=dt;};
F.markEv=(s,n,o,A,g)=>{if(n!=='mark'&&n!=='marksave'&&n!=='marktake')return 0;const Y=F.lay2(g),Q=g.P,x=o.x,y=o.y,r=o.r||24,x1=Y.x0,y1=Y.rim-15*Y.Q,im=(c,b,X,Z,P)=>{if(b)c.drawImage(b.cv,fq(X,P)+b.ax*P,fq(Z,P)+b.ay*P,b.w*P,b.h*P);};
 if(n==='mark'){s.mkT=0;s.fl=1.1;const l=s.l;A.add({k:'fn',x:x1,y:y1,T:.62,fa:1,d:(c,q,g)=>{const m=l.mk||o,u=q.t/.62,e=u*u,X=x1+(m.x-x1)*e,Z=y1+(m.y-y1)*e-Math.sin(u*Math.PI)*26;for(let k=3;k>0;k--){const v=Math.max(0,u-k*.05),f=v*v;c.globalAlpha=.25*(4-k)*.9;fxR(c,x1+(m.x-x1)*f-Q,y1+(m.y-y1)*f-Math.sin(v*Math.PI)*26-Q,Q,C.fire[1],3,3);}c.globalAlpha=1;im(c,F.sigil(fst(q.t,14)%2),X,Z,Q);}});
  A.add({k:'fn',x,y,T:.42+.6,dl:.6,fa:1,d:(c,q,g)=>{const m=l.mk||o,u=(q.t-.6)/.42,R=m.r*(1+.9*u);c.save();c.globalAlpha=1-u;c.strokeStyle=u<.3?'#ffffff':C.fire[2];c.lineWidth=Q*(u<.3?2:1);c.beginPath();c.arc(m.x,m.y,R,0,7);c.stroke();c.restore();}});s.bz=.6;return 1;}
 if(n==='marksave'){s.wn=.7;for(const k of[0,1])A.add({k:'fn',x,y,T:.8,fa:.3,d:(c,q,g)=>im(c,F.half(k),x+(k?1:-1)*(3+q.t*70),y-70*q.t+190*q.t*q.t,Q)});A.burst(x,y,['#c8fff0','#5fe0ba','#ffffff','#c060ff'],20,{v:210,vy:-60,g:120,s:2,T:.8});A.add({k:'fn',x,y,T:1.7,fa:.8,d:(c,q,g)=>im(c,F.soul(0,fst(q.t,9)%4,0),x+Math.sin(q.t*5)*7,y-10-q.t*q.t*90-q.t*30,Q)});return 1;}
 /* taken: a full swing, the cut, and two souls go up into his ribs: the two drops */
 s.ag=0;s.rp=F.RT;s.hit=0;s.fl=1.2;s.mkT=null;F.cut(A,x,y,r*1.25,.5,1,g);A.burst(x,y,ASH0,4,{v:10,T:.1});for(const k of[0,1])A.add({k:'fn',x,y,T:1.9+k*.22,dl:.55+k*.22,fa:.95,d:(c,q,g)=>{const D=.55+k*.22,u=(q.t-D)/(1.35),e=u*u*(3-2*u),X=x+(x1-x)*e+Math.sin(q.t*6+k*3)*9*(1-u),Z=y+(y1-y)*e;im(c,F.soul(1,fst(q.t,9)%4,0),X,Z,Q);}});
 A.add({k:'fn',x,y,T:.8,d:(c,q,g)=>{const l0=o.l;if(l0==null)return;const u=cl((q.t-.5)/.3,0,1),m=F.sick(l0,5,0),w=r*(ARS[l0]||1);if(!m)return;c.save();c.globalAlpha=1-u;c.imageSmoothingEnabled=false;c.translate(x,y);c.rotate(o.a||0);c.drawImage(m,-w,-w,w*2,w*2);c.restore();}});return 1;};
const ASH0=['#6d667a','#c6c2c8'];
})();
