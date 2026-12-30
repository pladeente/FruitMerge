/* splash9.js (v1.283): the scenes of batch 7, the last four of the user's 64 ideas (DESIGN.md "Batch 7 of the 64 ideas"). All on the jar rim, solid: Breathing Room, Cuttings, Egg Timer, Still Life. `stcor` = Still Life's gold corners on the fruit that count.
   SP9 = their poses, made with the kit of splash2.js. Loads after splash8.js. */
const SP9=(()=>{const{Z,S,L,F,T,C}=SP2,K=NBK,I=(G,i,j,c)=>K.put(G,i,j,c),gold=SP6.C6.gold,
 wht=['#8f86b0','#c4bcd8','#e6e0f0','#f8f5ff','#ffffff'],glas=['#7fb4d0','#a8d8ec','#d2f0fa','#ffffff'],wat=['#1f7fb0','#4cb4dc','#86d8f0','#c8f4ff'],shl=['#b0702c','#e0a860','#f6d49a','#ffeccc','#ffffff'],lin=['#c8b898','#e8dcc4','#f8f2e4','#ffffff'];
 /* one curtain, hung from (x0,y0): d = the way it blows, b = how hard (0 to 6), f = the wave's frame (0 to 3) */
 const drape=(G,x0,y0,d,b,f)=>{const len=39,ph=f*Math.PI/2,N=90;K.part(G,()=>{for(let a=0;a<=N;a++){const s=a/N,e=Math.pow(s,1.5),sw=d*(b*2.5*e+(b?Math.sin(s*5.2-ph)*(.5+b*.34)*s:0)),y=y0+len*s-b*1.9*s*s*s-(b?Math.cos(s*5.2-ph)*b*.16*s:0),w=9.4+s*(1.6+b*.5);
   for(let q=0;q<=44;q++){const u=q/44,x=x0+sw+d*(u*w),fo=Math.sin(u*Math.PI*3.1+.5+b*.12*s*3),yy=y+(s>.96?fo*.8:0)+d*0;I(G,x,yy,s>.93?C.cream[3]:s>.885?C.cream[1]:s>.86?C.red[1]:K.shade(C.red,.62+.26*fo-(d>0?.14:0)-.05*s-.1*u,Math.floor(x),Math.floor(yy),.2));}}},{ol:'#4a1024'});};
 return{
 /* the window: o = how far the sash is up (0 shut to 4), b = how hard the wind blows the curtains, f = their wave */
 win:(o,b,f)=>Z('wn'+o+','+b+','+f,120,120,G=>{
  /* the view: sky in bands, a cloud, two hills */
  K.rect(G,-14,-42,28,37,(i,j)=>{const x=i-14,y=j-42;const h1=-13+Math.round(Math.sin((x+3)*.16)*3),h2=-9+Math.round(Math.sin((x-8)*.2)*2);if(y>=h2)return y===h2?'#b8ec6e':'#7bc950';if(y>=h1)return y===h1?'#7bc950':'#38862a';return K.shade(['#c8f4ff','#8fe0f8','#4cc9f0','#2fa4dc'],1-(j/30),x,y,.4);});
  for(const[x,y,w]of[[-10,-32,8],[-9,-34,5],[-7,-35,3],[-11,-31,10],[3,-27,9],[5,-29,4]])K.rect(G,x,y,w,w>8?1:2,(i,j)=>j?'#d8f0fc':'#ffffff');
  /* the upper sash, then the lower one slid up behind it */
  const bar=(x,y,w,h)=>K.part(G,()=>K.rect(G,x,y,w,h,(i,j)=>K.shade(wht,(h>w?1-.35*i/w:1-.3*j/h)-.03,i,j,.1)),{ol:'#5a5080'}),y=-24-o*4;
  bar(-14,-25,28,2);bar(-1,-42,2,17);if(o<4){const yb=-9-o*4;bar(-1,-23,2,Math.max(1,yb+23));bar(-14,yb,28,3);K.part(G,()=>K.rect(G,-3,yb+1,6,1,C.brass[3]),{ol:C.brass[0]});}else bar(-14,-27,28,2);
  /* a glint on the glass that is still there */
  for(let k=0;k<5;k++){I(G,4+k,-33-k,'#ffffff');if(k<4)I(G,7+k,-33-k,'#ffffff');}if(o<3)for(let k=0;k<4;k++)I(G,5+k,-13-o*3-k,'#ffffff');
  /* the frame and its sill */
  K.part(G,()=>{K.rect(G,-18,-46,36,4,(i,j,w)=>K.shade(wht,1.05-.4*i/w-.12*j,i,j,.12));for(const x of[-18,14])K.rect(G,x,-42,4,38,(i,j)=>K.shade(wht,(x<0?.98:.74)-.1*i,i,j,.12));});
  K.part(G,()=>K.rect(G,-22,-5,44,3,(i,j,w)=>K.shade(wht,1.06-.4*i/w-.16*j,i,j,.12)));K.part(G,()=>K.rect(G,-19,-2,38,2,(i,j,w)=>K.shade(wht,.7-.35*i/w,i,j,.1)));
  /* the brass rod, the curtains on their rings */
  drape(G,-12.6,-47,-1,b,f);drape(G,12.6,-47,1,b,(f+1)&3);
  K.part(G,()=>K.rect(G,-26,-49,52,2,(i,j,w)=>K.shade(C.brass,1.05-.45*i/w-.3*j,i,j,.15)));for(const x of[-27.5,27.5])K.part(G,()=>K.ell(G,x,-48,2.2,2.2,S(C.brass)));}),
 /* the glass of water with the cutting in it: h = how far the stem has grown (0 to 3), b = its bubbles (0 to 2), n = 1 the two leaves are lifted */
 glass:(h,b,n)=>Z('cg'+h+b+n,70,90,G=>{
  K.part(G,()=>K.rect(G,-12,-2,24,2,(i,j,w)=>K.shade(C.wood,1.05-.5*i/w-.3*j,i,j,.2)));
  /* the back of the glass and the water */
  K.part(G,()=>K.poly(G,[[-10.4,-23],[10.4,-23],[8.6,-3],[-8.6,-3]],(i,j,u,v)=>j<-17?(u<.16?'#ffffff':K.shade(glas,.7-.4*u,i,j,.1)):j===-17?'#ffffff':j===-16?wat[3]:K.shade(['#175f8c','#1f7fb0','#3a9fd0','#5cbce4'],1-.5*u-.3*v,i,j,.15)),{ol:'#1c3460'});
  /* roots, hanging free in the water */
  for(const P of[[[-1,-13],[-4,-11],[-5,-8],[-5,-5]],[[-1,-12],[-2,-9],[-2,-5]],[[1,-12],[1,-9],[2,-6],[2,-4]],[[2,-13],[5,-11],[5,-8],[6,-6]]])for(let q=0;q+1<P.length;q++)K.line(G,P[q][0],P[q][1],P[q+1][0],P[q+1][1],'#fff2d8');
  for(const[x,y]of[[-7,-9],[4,-14],[-4,-14],[7,-11]].slice(0,b*2))I(G,x,y+(b>1?-1:0),'#ffffff');
  /* the stem, leaning a little, its cut end in the water */
  const H=[-24,-26,-28,-29][h];K.part(G,()=>K.chain(G,[[.4,-12,1.5],[-.8,-19,1.5],[0,-25,1.5],[1,H,1.4]].slice(0,h?4:3),(i,j,s,q)=>K.shade(C.grn,.86-.42*q-(j>-17?.18:0),i,j,.15)),{ol:'#0e2c2c'});
  /* two heart-shaped leaves */
  const lf=(x,y,d,z)=>{const O=[[0,0],[2,-4],[6,-6.4],[10,-6],[14,-2.6],[16,1.6],[11.6,3.4],[6.4,4.2],[2.4,3]].map(([a,q])=>[x+d*a*z,y+q*z-n*(a*.16)]);K.part(G,()=>K.poly(G,O,(i,j,u,v)=>K.shade(C.grn,1.06-.34*(d>0?u:1-u)*(d>0?1:.4)-.52*v,i,j,.22)),{ol:'#0e2c2c'});for(let a=2;a<13*z;a++)I(G,x+d*a,y-.6-n*a*.16+(a>8?.8:0),C.grn[1]);};
  if(h>0)lf(0,-24.6,-1,.84);if(h>1)lf(1,-25.6,1,.8);
  /* the rim of the glass and its shine, in front of the stem */
  K.rect(G,-10,-24,21,1,(i)=>i<8?'#ffffff':'#c8e8f6');for(let j=-21;j<=-18;j++){I(G,-8,j,'#ffffff');I(G,-6,j,'#ffffff');}for(let j=-21;j<=-18;j++)I(G,8,j,'#ffffff');}),
 /* no charm picked: a tight bud on the stem */
 bud:()=>Z('cbud',30,30,G=>{K.part(G,()=>K.poly(G,[[-3.6,0],[-5,-4],[-3.6,-8.6],[0,-13],[3.6,-8.6],[5,-4],[3.6,0]],(i,j,u,v)=>K.shade(v>.52?C.grn:C.pink,1.04-.62*u-.12*v,i,j,.2)),{ol:'#0e2c2c'});for(let j=-11;j<=-7;j++)I(G,-1,j,C.pink[4]);}),
 /* the leaf behind the charm: a big round one the charm lies on, k = 0 to 2 as it opens */
 pad:k=>Z('cpad'+k,60,50,G=>{const w=[5,9.6,13.4][k],h=[5.6,8.8,11][k];K.part(G,()=>K.poly(G,[[0,2],[-w*.55,1],[-w*.95,-h*.5],[-w,-h*1.05],[-w*.62,-h*1.7],[-w*.2,-h*1.86],[0,-h*1.72],[w*.2,-h*1.86],[w*.62,-h*1.7],[w,-h*1.05],[w*.95,-h*.5],[w*.55,1]],(i,j,u,v)=>K.shade(C.grn,1.12-.5*u-.42*v,i,j,.22)),{ol:'#0e2c2c'});for(let j=0;j<h*1.6;j++)I(G,0,-j,C.grn[1]);for(const y of[.35,.75,1.15])for(let a=1;a<w*.8;a++)for(const d of[-1,1])I(G,d*a,-h*y-a*.45,d<0?'#a2dc58':C.grn[1]);}),
 /* the egg cup, ten lamps round its foot: n lit, k = 0 gold (charge), 1 red (merges) */
 cup:(n,k)=>Z('ec'+n+k,60,40,G=>{K.part(G,()=>K.poly(G,[[-17,0],[-17,-4],[-15,-5],[15,-5],[17,-4],[17,0]],(i,j,u,v)=>j===-5?'#c8f4ff':K.shade(C.blue.slice(0,4),1-.6*u-.2*v,i,j,.1)),{ol:'#141c40'});
  for(let q=0;q<10;q++){const x=-15+q*3;for(let a=0;a<2;a++)for(let e=0;e<2;e++)I(G,x+a,-3+e,q<n?k?a+e?'#ff4d4d':'#ffd0c0':a+e?'#ffd43b':'#fff6b8':'#14204a');}
  K.part(G,()=>K.poly(G,[[-4,-5],[4,-5],[5,-7],[-5,-7]],(i,j,u)=>K.shade(wht,.9-.6*u,i,j,.15)),{ol:'#3a3a6a'});}),
 /* the cup's bowl, over the egg's foot */
 bowl:()=>Z('eb',60,40,G=>{K.part(G,()=>K.poly(G,[[-5,-7],[-10,-9],[-13,-13],[-14,-18],[14,-18],[13,-13],[10,-9],[5,-7]],(i,j,u,v)=>j<=-17?wht[u<.6?4:2]:j===-13||j===-14?K.shade(C.blue,1.05-.6*u,i,j,.15):K.shade(wht,1.06-.62*u-.12*v,i,j,.18)),{ol:'#3a3a6a'});for(let j=-16;j<=-11;j++)I(G,-11+(j>-13?1:0),j,'#ffffff');}),
 /* the egg: lower half with the dial round it, a = the dial's turn in cells. m = heat, 0 to 2 (red the more it holds) */
 egg:a=>Z('eg'+a,60,60,G=>{K.part(G,()=>K.ell(G,0,-23,13.6,14,(i,j,u,v)=>j<-21?null:K.shade(C.red,1.02-.56*(u+1)/2-.3*Math.max(0,v),i,j,.22)));
  /* the dial's band: a tick every 3 cells, a long one every third */
  K.part(G,()=>{for(let j=-29;j<=-22;j++)for(let i=-14;i<=13;i++){const u=(i+.5)/13.8;if(Math.abs(u)>=1)continue;const an=Math.asin(u)*13+a+300,q=Math.floor(an)%9,t=Math.abs(u)<.95&&(q===0?j>-28&&j<-23:(q===3||q===6)&&j>-26&&j<-23);I(G,i,j,t?'#a3202c':K.shade(wht,1.06-.55*(u+1)/2,i,j,.12));}},{ol:'#6a1236'});}),
 /* the egg's cap: o = how far it is open (0 to 3), on a hinge at its right. f = its glint */
 cap:(f,o)=>Z('ep'+f+o,80,70,G=>{const t=o*.2,q=P=>T(P.map(([x,y])=>[x-13.4,y]),t,13.4,0),pt=(x,y)=>{const[[a,b]]=q([[x+.5,y+.5]]);return[Math.floor(a),Math.floor(b)];};K.part(G,()=>K.poly(G,q((()=>{const p=[];for(let k=0;k<=24;k++){const a=Math.PI*k/24;p.push([-Math.cos(a)*13.8*(1-.08*Math.sin(a)),-Math.sin(a)*15]);}return p;})()),(i,j,u,v)=>K.shade(C.red,1.12-.6*u-.22*v,i,j,.25)));for(const[i,j]of[[-9,-5],[-9,-6],[-9,-7],[-8,-8],[-8,-9],[-7,-10],[-8,-6],[-8,-7],[-7,-8],...(f?[[-5,-11],[-4,-12],[-3,-12]]:[])]){const[a,b]=pt(i,j);I(G,a,b,'#ffffff');}
  K.part(G,()=>K.poly(G,q([[-2,-1],[2,-1],[0,-6]]),'#ffd43b'),{ol:'#6a1236'});}),
 /* what is inside: a yolk that shines */
 yolk:()=>Z('ey',60,40,G=>{K.part(G,()=>K.ell(G,0,-1,12,7,(i,j,u,v)=>K.shade(shl,1-.3*u-.2*v,i,j,.15)),{ol:'#6a1236'});K.part(G,()=>K.ell(G,0,-2.4,8,5.4,(i,j,u,v,w)=>K.shade(gold.slice(1),K.lit(u,v,w,.35),i,j,.2)),{ol:gold[0]});for(const[i,j]of[[-4,-5],[-3,-5],[-4,-4],[-2,-6]])I(G,i,j,'#ffffff');}),
 /* the easel, its canvas bare but for a pencil sketch: the table's edge and a bowl */
 easel:()=>Z('es',90,110,G=>{K.part(G,()=>L(G,0,-40,1.3,4,-1,1.3,['#2c1420','#40242c','#6e4420','#8a5630']));for(const d of[-1,1])K.part(G,()=>L(G,d*2,-42,1.5,d*17,-1,1.7,C.wood));
  K.part(G,()=>K.rect(G,-2,-52,4,12,(i,j)=>K.shade(C.wood,1-.2*i,i,j,.2)));
  K.part(G,()=>K.rect(G,-19,-43,38,30,(i,j,w,h)=>i<1||j<1?lin[3]:i>w-2||j>h-2?lin[0]:j>19?K.shade(['#e0b888','#f0d4a8','#f8e6c4'],.9-.5*i/w,i,j,.5):K.shade(['#c8dcd8','#dcebe4','#eef6ee'],1.02-.5*i/w-.012*j,i,j,.6)),{ol:'#5a3a2a'});
  for(let i=-17;i<17;i++)if(i%7!==3)I(G,i,-23,'#b08a68');
  K.part(G,()=>K.rect(G,-22,-13,44,3,(i,j,w)=>K.shade(C.wood,1.08-.5*i/w-.18*j,i,j,.2)));K.part(G,()=>K.rect(G,-3,-44,6,3,(i,j,w)=>K.shade(C.wood,1.05-.4*i/w-.15*j,i,j,.2)));
  /* the palette hung on the right leg */
  K.part(G,()=>K.poly(G,[[11,-9],[14,-11.4],[21,-11],[24.6,-8],[24,-4],[20,-2],[17.4,-3.6],[14,-2.4],[11,-4.6]],(i,j,u,v)=>K.shade(C.wood,1.18-.4*u-.3*v,i,j,.2)));for(const[x,y,c,e]of[[13,-10,'#e63946','#ff8a70'],[17,-11,'#ffd43b','#fff3a0'],[21,-10,'#38862a','#7bc950'],[22,-7,'#1f7fb0','#4cc9f0']]){K.rect(G,x,y,3,2,(i,j)=>i||j?c:e);}K.rect(G,17,-6,3,2,'#2a1a3a');}),
 leaf:f=>Z('lf9'+f,12,12,G=>{K.part(G,()=>{for(const[i,j,k]of f?[[-2,1,2],[-1,0,3],[0,0,3],[1,-1,2],[-1,1,1],[0,-1,3]]:[[-2,-1,3],[-1,-1,3],[0,0,3],[1,0,2],[2,1,1],[0,-1,3],[-1,0,2]])I(G,i,j,C.grn[k]);},{ol:'#0e2c2c'});}),
 /* the brush, its tip at 0,0 */
 brush:c=>Z('br'+c,60,60,G=>{const R=[C.red,C.org,C.grn,C.plum,C.blue][c];K.part(G,()=>L(G,5,-6,1,17,-20,.8,C.wood));K.part(G,()=>L(G,3.4,-4.2,1.5,5.4,-6.6,1.2,C.steel));K.part(G,()=>K.poly(G,[[-.6,.8],[.4,-3.2],[2.6,-5],[4.6,-3],[2.6,-.8]],(i,j,u,v)=>K.shade(R,1.05-.5*u-.3*v,i,j,.1)));})};})();
/* the icon of a charm as it is on its slot, s cells wide */
const spIc=(c,id,x,y,s,P)=>{const k='sp9_'+id;let v=FXI[k];if(v===undefined){const q=icn(id),d=PXD24[q];v=FXI[k]=d||PXD[q]?fxGrid(d||PXD[q],d?PXP24:PXP):null;}if(!v)return;const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(v,Math.round(x-s*P/2),Math.round(y-s*P/2),Math.round(s*P),Math.round(s*P));c.imageSmoothingEnabled=sm;};
Object.assign(FXS,{
 /* the window goes up a notch and the curtains blow harder for each empty slot. Shut when there is none. Every merge it counts in is a gust */
 room:{...spRim('room',.55,60,.6,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,N=Math.min(5,s.l.n||0);if(s.cn==null)s.cn=N;if(s.cn!==N&&!(s.ct>t-.14)){s.cn+=s.cn<N?1:-1;s.ct=t;}const o=Math.min(4,s.cn),on=f>=0&&f<8&&s.cn>0;spD(c,SP9.win(o,s.cn?Math.min(6,s.cn+(on&&!RMO?[1,1,2,2,2,1,1,0][f]:0)):0,RMO?1:SPX.stp(t,s.cn>2?8:5)&3),x,y,g);
  if(!RMO)for(let k=0;k<Math.min(3,s.cn);k++){const u=(SPX.stp(t,12)/12*(.34+s.cn*.05)+k*.37)%1,d=k&1?-1:1;if(u>.86)continue;NBK.draw(c,SP9.leaf(Math.floor(u*14+k)&1),fq(x+d*(4+u*30)*P,P),fq(y-(15+u*22+Math.sin(u*9+k)*3)*P,P),P);}}),hit(s,o,A){if(s.p>0&&!(s.fq>A.t-.5))s.fq=A.t;},ev(){}},
 /* the cutting: a bud until a charm is picked, then the stem shoots up and its big leaf opens with that charm on it. It nods when the charm counts again */
 cutting:{...spRim('cutting',.4,36,.7,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,id=s.l.id||'';if(s.ci!==id){if(s.ci!=null)s.gt=t;s.ci=id;}const k=s.gt!=null&&!RMO?Math.floor((t-s.gt)*10):99,b=RMO?1:[0,1,2,1][SPX.stp(t,3)&3];if(!id){spD(c,SP9.glass(0,b,0),x,y,g);spD(c,SP9.bud(),x+P,y-24*P,g);return;}
  const h=Math.min(3,k),on=f>=0&&f<9&&k>12,j=on&&!RMO?[0,-1,2,3,2,1,0,1,0][f]:0;spD(c,SP9.glass(h,on?2:b,on&&j>1?1:0),x,y,g);const H=[24,26,28,28][h]+j;if(k<2)spD(c,SP9.bud(),x+P,y-H*P,g);else{spD(c,SP9.pad(k<4?0:k<6?1:2),x+P,y-H*P,g);const z=k<6?0:k<7?.6:k<8?1.2:k<9?1.1:1;if(z)spIc(c,id,x+P,y-(H+9.6)*P,16*z,P);if(k>6&&k<12||on&&f>1)for(const d of[-1,1])fxStar(c,fq(x+(1+d*(15+(f&1)))*P,P),fq(y-(H+16-(f&1)*2)*P,P),P,(on?f:k)&1?2:1,'y');}}),hit(s,o,A){if(s.p>0&&!(s.fq>A.t-.6))s.fq=A.t;},ev(){}},
 /* the egg timer. Lamps: gold = its charge, red = the merges it has counted. It ticks while it runs, rings, then stands open until a dropped fruit takes what is in it */
 timer:{...spRim('timer',.66,38,1.3,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,l=s.l,run=l.t>0,op=l.x>1,rk=s.rt!=null?Math.floor((t-s.rt)*14):99,pk=s.pt!=null?Math.floor((t-s.pt)*14):99,rg=rk<15,a=run?Math.floor((10-l.t)*3):0,rdy=!run&&!op&&l.c>=10,w=RMO?0:rg?rk&1?1:-1:run?SPX.stp(t,4)&1:0,hop=!RMO&&rdy&&SPX.stp(t,6)%16<3?[1,2,1][SPX.stp(t,6)%16]:0;
  const o=RMO?op?3:0:op?rk<12?rk&2?1:0:Math.min(3,rk-11):pk<4?3-pk:0;spD(c,SP9.cup(run||op||rg?l.n:Math.min(10,l.c||0),run||op||rg?1:0),x,y,g);const X=x+w*P,Y=y-hop*P;if(o)spD(c,SP9.yolk(),X,Y-29*P,g);spD(c,SP9.egg(a),X,Y,g);spD(c,SP9.bowl(),x,y,g);spD(c,SP9.cap(rdy&&SPX.stp(t,6)%16<5||run&&w?1:0,o),X,Y-29*P,g);
  if(rg)for(const d of[-1,1])spD(c,SP2.arc(1+(rk>>1)%2,d<0),x+d*15*P,y-34*P,g);if(op&&!rg&&o===3&&!RMO){const q=SPX.stp(t,5)%6;if(q<3)fxStar(c,fq(x+[-9,-4,-12][q]*P,P),fq(y-[36,41,33][q]*P,P),P,q===1?2:1,'y');}}),
  ev(s,n,o,A){if(n==='jar'){s.rt=s.pt=null;return;}if(n!=='timer'||!(s.p>0))return;if(o.ring)s.rt=A.t;if(o.pay){s.pt=A.t;spBits(A,o.x,o.y,6+Math.round(o.pay),{v:210,sp:5,G:360,T:1.3},(c,x,y,P,t,k)=>NBK.draw(c,SP8.fleck(RMO?0:(Math.floor(t*8)+k)%3),x,y,P));}}},
 /* the easel paints every fruit that has stayed put, six at most. The brush goes to the canvas and back to the palette; a fruit that moved is wiped off */
 still2:{...spRim('still2',.45,62,.8,[],(c,x0,y,g,f,t,n,s)=>{const P=g.P,x=x0-8*P,Q=s.pq||(s.pq=[]),L=(s.l.f||[]).map(q=>q.f),SL=[[-7,-22],[6,-22],[0,-18],[-12.6,-19],[12.6,-19],[0,-29]];for(const q of Q)if(q.w==null&&(!L.includes(q.f)||q.f.l!==q.l))q.w=t;s.pq=Q.filter(q=>q.w==null||t-q.w<.35);const bs=s.pq.some(q=>t-q.t<.9&&q.w==null);
  if(!bs)for(const q of L)if(s.pq.length<6&&!s.pq.some(e=>e.f===q)){const k=SL.findIndex((_,i)=>!s.pq.some(e=>e.k===i));if(k<0)break;s.pq.push({f:q,l:q.l,k,t:s.on9?t:t-9});if(s.on9)break;}s.on9=1;
  spD(c,SP9.easel(),x,y,g);const hp=f>=0&&f<4&&!RMO?[1,2,1,0][f]:0;let br=null;for(const q of[...s.pq].sort((a,b)=>SL[a.k][1]-SL[b.k][1])){const[a,b]=SL[q.k],r=4.5+Math.min(4,q.l-5)*.45,u=Math.floor((t-q.t)*12)/12,cx=x+a*P,cy=y+(b-hp)*P;if(q.w==null&&u<.9&&!RMO){br={q,u,a,b,r};const v=Math.min(1,Math.max(0,(u-.25)/.5));if(v<=0)continue;c.save();c.beginPath();c.rect(fq(cx-(r+2)*P,P),fq(cy-(r+2)*P,P),(2*r+4)*P,fq((2*r+4)*v*P,P));c.clip();spF(c,q.l,cx,cy,r*P);c.restore();}else{c.save();if(q.w!=null)c.globalAlpha*=t-q.w<.17?.6:.3;spF(c,q.l,cx,cy,r*P);c.restore();}}
  let bx=19,by=-9,bc=0;if(br){const u=br.u,k=u<.2?u/.2:u>.76?(.9-u)/.14:1,v=Math.max(0,Math.min(1,(u-.2)/.55)),X=br.a+(Math.floor(u*12)&1?1:-1)*br.r*.8,Y=br.b-br.r+2*br.r*v;bx=19+(X-19)*k;by=-9+(Y+9)*k-Math.sin(Math.max(0,Math.min(1,k))*Math.PI)*3;bc=[0,1,1,3,1,2][Math.min(5,br.q.l-5)];s.bc=bc;}spD(c,SP9.brush(s.bc||0),x+Math.round(bx)*P,y+Math.round(by)*P,g);
  if(f>=0&&f<8&&s.pq.length)for(const d of[-1,1])fxStar(c,fq(x+d*(21+(f&1))*P,P),fq(y-(38-(f>>1))*P,P),P,f&1?2:1,'y');}),hit(s,o,A){if(s.p>0&&!(s.fq>A.t-.6)){s.fq=A.t;const q=A.S.stcor;if(q)q.ht=A.t;}},ev(s,n){if(n==='jar'){s.pq=[];s.on9=0;}}},
 /* small gold corners on the fruit that count. They close in as a fruit joins and shine as it scores */
 stcor:{front(c,g,s,t,A){if(!(s.p>0))return;const P=g.P,M=s.m||(s.m=new Map()),L=s.l.f||[];for(const k of[...M.keys()])if(!L.some(q=>q.f===k))M.delete(k);c.save();c.globalAlpha=s.p;for(const q of L){if(!M.has(q.f))M.set(q.f,t);const u=t-M.get(q.f),e=u<.1&&!RMO?3:u<.2&&!RMO?1:0,R=Math.max(3,Math.round(q.r*.8/P))+e,cx=fq(q.x,P),cy=fq(q.y,P),hi=s.ht!=null&&t-s.ht<.3;for(const a of[-1,1])for(const b of[-1,1]){const X=cx+a*R*P,Y=cy+b*R*P;for(const[i,j]of[[0,0],[1,0],[2,0],[0,1],[0,2]])fxR(c,X-(a*i+1)*P,Y-(b*j+1)*P,P,'#4a1c10',3,3);}
   for(const a of[-1,1])for(const b of[-1,1]){const X=cx+a*R*P,Y=cy+b*R*P;for(const[i,j]of[[0,0],[1,0],[2,0],[0,1],[0,2]])fxR(c,X-a*i*P,Y-b*j*P,P,hi?'#fff6b8':a+b<0?'#fff3a0':b<0||a<0?'#ffd43b':'#e09600');}}c.restore();},ev(s,n,o,A){if(n==='jar')s.m=null;},hit(){}}
});
