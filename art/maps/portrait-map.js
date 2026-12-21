/* ---------- The Portrait's map (art/maps/portrait-map.js, 19 Dec 2026): The Painted Field.
 The whole map is a landscape painting the Duchess has not finished. The painter works from the front to the back:
 the floor is finished, thick and bright; the middle terrace is painted in bold flat strokes; the top terrace is still bare canvas with the pencil
 drawing on it (a cottage, two trees, a fence, the perspective lines), its bottom edge just blocked in with green that drips down the wall.
 The sky is painted in horizontal daubs round a thick yellow sun, its top left corner left as bare canvas.
 Painter's things lie in the grass at giant size: tubes of paint oozing, a palette, a jar of brushes, an open paint box, a stool, a water jar.
 The Duchess (portrait.js parts) stands on a big wooden easel at 0.6 of her jar size. On the walk she is under her dust sheet.
 At the boss stop the sheet slides off and drops in a heap under the easel, she opens her eyes and smirks at you,
 then idles on a whole 8 s loop: her arm comes out through the canvas with her brush, paints a little red bird in the air, and the bird flies off.
 Requires map-kit.js, nb-kit.js, portrait.js and nbmap.js. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,terraces,wall,lane,signs,clouds}=MK;
const C={cv:['#f2ead8','#e6dcc4','#d4c6a8','#b8a888'],pen:['#8a8478','#6a645a','#4e4a42'],
 sky:['#5a8ad0','#6a9ad8','#7eaade','#94bce4','#aacce8','#c4dcec','#dceaec','#f0eedc'],sun:['#fff6b0','#ffe060','#f8c030','#e09a20'],
 hill:['#8aa8d8','#7894c8','#6880b0'],hill2:['#6aa860','#58944e','#467e40'],pop:['#3e7a3c','#2c602e','#1e4622'],
 g1:['#8cc860','#74b450','#5e9c44','#4a8438','#386c2e'],g2:['#86c45a','#6eb04a','#58983e','#468232','#346a28'],g3:['#80c056','#68aa46','#52943a','#40802e','#2e6824'],
 st:['#a8c858','#8cc048','#6aa83e','#4e8c34','#c0d860','#5a9c40'],um:['#a07850','#865e3c','#6a462a','#4e321e','#36220e'],
 path:['#e8c890','#d6b07a','#c09464','#a47a50','#86603c'],red:['#f05a4a','#d03a34','#a02428'],blu:['#5a8ae8','#3a64c8','#284aa0'],yel:['#ffe060','#f4c030','#c89020'],
 wd:['#d8a468','#b8844c','#946436','#6e4824','#4a2e16'],tin:['#e8e8ec','#b8bcc8','#8a8e9c','#5e6270'],gls:['#e4f4f8','#b4dce8','#84b8cc'],
 wh:['#ffffff','#e8e8f0'],rag:['#e8dcc8','#c8b898'],bird:['#f04848','#b82c34','#ffc040']};
const sp=sprs(),R=.6,OX=68,OY=134,SHO=[-17,-21];
/* the painted grass: short strokes of mixed greens, laid in rows */
function stroke(x,y,S,v){const k=Math.floor((x+(y%3)*2)/4),h=hs(k,y),i=h<.18?0:h<.4?1:h<.7?2:h<.88?3:5;return v<2&&h>.5?S[4]:v>2&&h<.5?S[3]:S[i];}
/* -------- still world -------- */
function skyPaint(G){/* horizontal daubs of blue graded to the horizon, a bare canvas corner top left, a thick impasto sun */
 for(let y=0;y<45;y++)for(let x=0;x<W;x++){const hz=mT(x);if(y>hz+1)continue;const v=Math.pow(y/(hz+1),1.1)*(C.sky.length-1),k=Math.floor((x+(y%2)*3)/5),j=Math.max(0,Math.min(C.sky.length-1,Math.round(v+(hs(k,y)-.5)*1.3)));
  const corner=x*1.1+y*1.6;if(corner<20){px(G,x,y,(x+y)%2?C.cv[0]:C.cv[1]);continue;}if(corner<23&&by(x,y)<(23-corner)/3){px(G,x,y,C.cv[1]);continue;}px(G,x,y,C.sky[j]);}
 /* pencil lines left in the bare corner: the horizon and a cloud, sketched */for(let x=0;x<9;x++)if(x*1.1+3*1.6<20)px(G,x,3,C.pen[0]);for(const[x,y]of[[2,7],[3,6],[4,6],[5,7],[6,7],[7,8]])px(G,x,y,C.pen[0]);
 /* the sun: a disc of thick swirled paint */ob(G);for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i,j);if(d>6)continue;const a=Math.atan2(j,i),sw=Math.floor((a+Math.PI)/(Math.PI*2)*8+d*.6)%3;px(G,76+i,13+j,d>5.2?C.sun[3]:sw===0?C.sun[0]:sw===1?C.sun[1]:C.sun[2]);}ol(G,G.n,C.sun[3]);}
function hills(G){for(let x=0;x<W;x++){const hz=mT(x),t1=Math.round(hz-6-Math.sin(x/14)*3-Math.sin(x/5.3)*1.2),t2=Math.round(hz-2-Math.sin(x/9+1)*2);
  for(let y=t1;y<hz+2;y++){const k=Math.floor((x+(y%2)*2)/4);px(G,x,y,y===t1?C.hill[0]:hs(k,y)>.6?C.hill[1]:C.hill[2]);}
  for(let y=t2;y<hz+2;y++){const k=Math.floor((x+(y%2)*2)/3);px(G,x,y,y===t2?C.hill2[0]:hs(k,y+5)>.55?C.hill2[1]:C.hill2[2]);}}
 /* poplars: each one tall brushstroke */for(const[x,h]of[[26,11],[29,8],[88,10],[92,13]]){ob(G);const b=mT(x)+1;for(let j=0;j<h;j++){const w=j<2||j>h-3?0:1;for(let i=-w;i<=w;i++)px(G,x+i,b-h+j,i<0?C.pop[0]:i===0?C.pop[1]:C.pop[2]);}ol(G,G.n,C.pop[2]);}}
/* the pencil drawing on the bare top terrace: a cottage, two round trees, a fence, the perspective lines */
const VP=[48,30];
function pencil(G){const L=(a,b,c)=>{const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])));for(let k=0;k<=n;k++){const x=Math.round(a[0]+(b[0]-a[0])*k/n),y=Math.round(a[1]+(b[1]-a[1])*k/n);if(mpd(x,y)>3)px(G,x,y,c||C.pen[1]);}};
 /* the cottage: walls, roof, door, two windows, a chimney; one wall already washed in ochre */
 for(let x=67;x<=77;x++)for(let y=44;y<=52;y++)if(hs(x,y)>.25)px(G,x,y,x<72?'#e8c890':'#ecd8b0');
 L([66,52],[86,52]);L([66,43],[66,52]);L([78,43],[78,52]);L([86,45],[86,52]);L([66,43],[72,37]);L([72,37],[78,43]);L([72,37],[82,36]);L([82,36],[86,45]);L([78,43],[86,45],C.pen[0]);
 L([70,52],[70,48]);L([73,52],[73,48]);L([70,48],[73,48]);for(const[x0,y0]of[[80,46],[67,45]])for(const[a,b]of[[[x0,y0],[x0+3,y0]],[[x0,y0],[x0,y0+3]],[[x0+3,y0],[x0+3,y0+3]],[[x0,y0+3],[x0+3,y0+3]],[[x0+1,y0],[x0+1,y0+3]]])L(a,b,C.pen[0]);
 L([80,36],[80,33]);L([82,36],[82,33]);L([80,33],[82,33]);
 /* two trees: scribbled crowns on single trunk lines */for(const[x,y,r]of[[8,48,5],[18,44,4]]){L([x,y],[x,y-r-2]);for(let a=0;a<44;a++){const t=a/44*Math.PI*2,rr=r+Math.sin(t*5)*.8,xx=Math.round(x+Math.cos(t)*rr),yy=Math.round(y-r-2+Math.sin(t)*rr*.85);px(G,xx,yy,C.pen[1]);}
  for(let k=0;k<6;k++){const a=hs(k,x)*Math.PI*2;px(G,Math.round(x+Math.cos(a)*r*.5)-1,Math.round(y-r-2+Math.sin(a)*r*.4),C.pen[0]);}}
 /* the fence */for(let x=2;x<16;x+=3){L([x,57],[x,53]);}L([2,54],[15,54],C.pen[0]);L([2,56],[15,56],C.pen[0]);
 /* the perspective lines from the vanishing point, faint */for(const e of[[0,46],[30,60],[96,48]])L(VP,e,C.cv[3]);}
/* a tube of paint lying in the grass, squeezed, its paint oozing out of the nozzle in a puddle; dir -1 nozzle left */
function tube(G,x,y,P,dir){ob(G);for(let i=0;i<10;i++){const w=i<2?1:i>7?2:1;for(let j=-w;j<=w;j++)px(G,x+dir*i,y+j,i>7?C.tin[3]:j<0?C.tin[0]:j===0?C.tin[1]:C.tin[2]);}for(let j=-1;j<=1;j++)px(G,x+dir*3+dir*0,y+j,P[1]);for(let j=-1;j<=1;j++)px(G,x+dir*4,y+j,P[1]);
 px(G,x-dir,y,C.tin[3]);px(G,x-dir*2,y,C.tin[2]);ol(G);
 ob(G);for(let i=0;i<5;i++)for(let j=0;j<2;j++){if(i===4&&j===0)continue;px(G,x-dir*(3+i),y+1+j,j===0?P[0]:P[1]);}px(G,x-dir*2,y+1,P[0]);ol(G,G.n,P[2]);}
/* the palette: a kidney of pale wood with a thumb hole and blobs of colour */
function palette(G,x,y){ob(G);for(let j=-4;j<=4;j++)for(let i=-10;i<=10;i++){const u=i/10,v=j/4.2,d=u*u+v*v;if(d>1)continue;if(Math.hypot(i-6,(j-1)*1.3)<1.6)continue;px(G,x+i,y+j,v<-.5?C.wd[0]:v>.5?C.wd[2]:C.wd[1]);}ol(G);
 for(const[i,j,P]of[[-7,-1,C.red],[-4,-2,C.yel],[-1,-2,C.blu],[2,-2,C.wh],[-6,2,C.st],[-2,1,C.red]]){px(G,x+i,y+j,P[0]);px(G,x+i+1,y+j,P[1]);px(G,x+i,y+j+1,P[1]);}}
/* a jar of brushes */
function brushes(G,x,y){for(const[dx,h,P]of[[-2,11,C.red],[0,13,C.yel],[2,10,C.blu]]){ob(G);for(let k=0;k<h;k++)px(G,x+dx+Math.round(k*dx*.08),y-5-k,k>h-3?P[1]:k>h-5?C.tin[1]:C.wd[k%2?1:2]);ol(G);}
 ob(G);rect(G,x-3,y-6,7,6,(i,j)=>j===0?C.gls[0]:i===0?C.gls[0]:i>4?C.gls[2]:j>3?'#8ab0a0':C.gls[1]);ol(G);}
/* the open paint box with tubes in it */
function box(G,x,y){ob(G);rect(G,x-6,y-4,13,5,(i,j)=>j===0?C.wd[0]:j===4?C.wd[3]:C.wd[1]);ol(G);ob(G);rect(G,x-6,y-11,13,7,(i,j)=>i===0||i===12||j===0?C.wd[2]:C.wd[3]);ol(G);
 for(let k=0;k<4;k++){const P=[C.red,C.yel,C.blu,C.st][k];px(G,x-4+k*3,y-3,P[0]);px(G,x-3+k*3,y-3,C.tin[1]);px(G,x-4+k*3,y-2,P[1]);px(G,x-3+k*3,y-2,C.tin[2]);}}
function stool(G,x,y){ob(G);for(let i=-4;i<=4;i++){px(G,x+i,y-6,C.wd[0]);px(G,x+i,y-5,C.wd[2]);}for(let j=0;j<5;j++){px(G,x-3-(j>2?1:0),y-4+j,C.wd[2]);px(G,x+3+(j>2?1:0),y-4+j,C.wd[3]);}ol(G);
 ob(G);for(const[i,j,P]of[[-2,-7,C.rag],[-1,-7,C.rag],[0,-8,C.rag],[1,-7,C.rag]])px(G,x+i,y+j,P[0]);px(G,x,y-7,C.red[1]);ol(G);}
function waterJar(G,x,y){ob(G);rect(G,x-2,y-6,5,6,(i,j)=>j===0?C.gls[0]:j<2?C.gls[1]:i>3?'#6a9a8a':'#8ab8a0');ol(G);px(G,x-1,y-3,C.gls[0]);}
/* the easel: two front legs splayed down to the grass, a mast up behind the frame, a ledge the frame stands on */
const EL=[[45,133],[41,152]],ER=[[89,133],[93,152]],EB=[[68,84],[68,132]];
function easel(G){const leg=(a,b,s)=>{ob(G);const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));for(let k=0;k<=n;k++){const x=Math.round(a[0]+(b[0]-a[0])*k/n),y=Math.round(a[1]+(b[1]-a[1])*k/n);px(G,x,y,C.wd[s]);px(G,x+1,y,C.wd[s+1]);}ol(G);};
 leg(EB[0],EB[1],1);leg(EL[0],EL[1],0);leg(ER[0],ER[1],1);ob(G);for(let x=42;x<=93;x++){px(G,x,133,C.wd[0]);px(G,x,134,C.wd[2]);px(G,x,135,C.wd[3]);}ol(G);
 ob(G);for(let i=-2;i<=2;i++){px(G,68+i,84,C.wd[1]);px(G,68+i,85,C.wd[2]);}ol(G);}
const world=function(){const G=cg();skyPaint(G);hills(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:7,tint:(x,y,z,col,v,d)=>{
  if(z===1){const e=mEA(x)-1-y;if(e<3+by(x,y)*4+Math.sin(x*.7)*1.5)return stroke(x,y,C.st,v);return(x+y)%2?C.cv[0]:(x*3+y)%7===0?C.cv[2]:C.cv[1];}
  if(z===3){/* poppies dabbed in */if(hs(x>>1,y>>1)>.93&&x<26)return(x+y)%2?C.red[0]:C.red[1];return stroke(x,y,C.st,v);}
  if(z===5){if(hs(x>>1,(y>>1)+50)>.95&&(x<22||x>94))return(x+y)%3?C.wh[0]:C.yel[0];return stroke(x,y+7,C.g3,v);}
  return null;}});
 wall(G,2,C.um,{st:'stone',moss:[C.st[2],C.st[3]]});wall(G,4,C.um,{st:'stone',moss:[C.st[2],C.st[3]]});
 lane(G,{p:C.path,f:C.um,st:'sand'});pencil(G);
 /* the middle terrace */tube(G,11,90,C.red,-1);tube(G,16,99,C.blu,-1);tube(G,41,74,C.yel,1);palette(G,80,79);brushes(G,91,90);
 /* the floor */box(G,12,128);stool(G,6,146);waterJar(G,18,152);
 easel(G);return MK.cv(G);};
const fore=function(){const G=cg();const tuft=(cx,w,h,sd)=>{ob(G);for(let i=-w;i<=w;i++){const x=cx+i,u=Math.abs(i)/(w+1),hh=Math.max(1,Math.round(h*(1-u*u)*(.7+hs(x,sd)*.5)));for(let j=0;j<hh;j++)px(G,x,159-j,j>=hh-1?C.st[4]:j>hh*.5?C.st[1]:C.st[3]);}ol(G,G.n,C.st[3]);};
 tuft(2,4,7,1);tuft(9,2,4,2);ob(G);for(const[i,j]of[[3,151],[4,151],[3,152],[4,152]])px(G,i,j,C.red[0]);px(G,4,152,C.red[1]);ol(G);return MK.cv(G);};
const sign=signs({post:C.wd,board:C.wd,cloth:[C.cv[0],C.cv[1],C.cv[2],C.cv[3]],orn:G=>{px(G,1,1,C.red[0]);px(G,2,1,C.yel[0]);px(G,1,2,C.blu[0]);px(G,2,2,C.st[1]);},born:G=>{for(let k=0;k<4;k++)px(G,14,3+k,k<3?C.wd[2]:C.red[0]);}});
/* -------- live parts -------- */
const sh=(b,k)=>NBM.mem('pt'+k,()=>NBM.shrink(NBM.comp([[b(),0,0]]),R,{dw:1.2}));
const frame=()=>sh(()=>DUC.frame({}),'f');
const lady=o=>sh(()=>DUC.lady(o),'l'+JSON.stringify(o));
const cloth=f=>sh(()=>DUC.cloth(f),'c'+f);
const armS=(dx,dy,b)=>sh(()=>DUC.arm(dx,dy,b,'#f04848'),'a'+dx+','+dy+b);
const BN=['...hh......','..hrrr.....','.ykrrrrrr..','..rrrRRRrrr','...rrRRRr.r','....rrr....'],BU=['......RR...','.....RRR...','..hh.RR....','.hrrrrr....','ykrrrrrrrr.','..rrrrr..rr'],BD=['...hh......','..hrrr.....','.ykrrrrrrr.','..rrrRRRr.r','.....RRR...','......RR...'];
const bird=(P,cut)=>{const k='pb'+P.join('')+cut;return sp(k,13,8,G=>{ob(G);grid(P.map(r=>r.slice(0,cut).padEnd(r.length,'.')),{r:C.bird[0],R:C.bird[1],y:C.bird[2],h:'#ff9a88',k:'#2a1a1a'},G,1,1);ol(G);});};
/* her idle on a whole 8 s loop at 6 frames a second: the arm out, a bird painted in the air, the bird away */
function idle(q){const s=q/6;let arm=null,eyes='open',mouth='smile';
 if(s>=1.83&&s<2)eyes='closed';
 if(s>=2.5&&s<2.84)arm=[-6,-8,'up'];else if(s>=2.84&&s<3.17)arm=[-14,-18,'up'];else if(s>=3.17&&s<3.5)arm=[-24,-30,'up'];else if(s>=3.5&&s<4.5)arm=[-24+(q%2)*2,-30,q%2?'flick':'side'];else if(s>=4.5&&s<4.84)arm=[-14,-18,'up'];else if(s>=4.84&&s<5)arm=[-6,-8,'up'];
 if(s>=4.5&&s<6.5)mouth='smirk';return{o:{eyes,look:-1,mouth,arm:arm?0:1},arm};}
function wake(ea){/* sheet 0..4 then off, eyes, a look */const sht=ea<.3?0:ea<.45?1:ea<.6?2:ea<.75?3:ea<.9?4:5;
 const o={eyes:ea<1.5?'closed':ea<1.6?'half':'open',look:ea<1.8?0:-1,mouth:ea<1.9?'smile':'smirk',arm:1};return{o,sht};}
MAPS.portrait={world,fore,sign,
 fx(b,t,P,st){const q=Math.floor(t*6);
  clouds(b,t,[[0,4,.4,30],[2,11,-.3,0],[1,18,.35,70]],[C.wh[0],C.cv[0],C.cv[1],C.sky[4]],sp,'pcl');
  /* green paint drips down the top wall from the freshly painted grass, each on its own whole 5 s cycle (grows, lets a drop go, dries away) */
  for(const[x,ph,P]of[[6,0,C.st],[20,.35,C.red],[78,.6,C.st],[90,.15,C.st]]){const u=(t/5+ph)%1,y0=mEA(x),len=u<.5?Math.round(u/.5*6):u<.7?6:0,dry=u>=.7&&u<.85;const k='pdr'+x;
   if(len||dry){const n=dry?6:len;b.push({k,x,y:y0,w:1,h:n+1,cv:sp(k+n+(dry?'d':''),1,n+1,G=>{for(let j=0;j<=n;j++){if(dry&&by(0,j)<(u-.7)/.15)continue;px(G,0,j,j===n?P[0]:P[1]);}})});}
   if(u>=.5&&u<.7){const fy=y0+7+Math.round((u-.5)/.2*6);b.push({k:k+'f',x,y:fy,w:1,h:1,cv:sp('pdf'+P[0],1,1,G=>px(G,0,0,P[0]))});}}
  const ea=MK.ST.ea,on=ea>=0,fr=frame(),z=OY+.5;let sht=0,lo,arm=null,bq=-1;
  if(!on){lo={eyes:'closed',look:0,mouth:'smile',arm:1};if(st&&st.cur>=1){const n=MAPS.portrait.wn=(MAPS.portrait.wn||0)+1;if(n<=48){const I=idle(n-1);lady(I.o);if(I.arm)armS(...I.arm);}else if(n<=60)lady(wake((n-49)/6).o);}}
  else if(ea<2.4){const w=wake(ea);lo=w.o;sht=w.sht;}else{bq=Math.floor((ea-2.4)*6)%48;const I=idle(bq);lo=I.o;arm=I.arm;sht=5;}
  b.push({k:'pfr',x:OX-fr.ox,y:OY-fr.oy,w:fr.w,h:fr.h,cv:fr.cv,z});const ld=lady(lo);b.push({k:'pld',x:OX-ld.ox,y:OY-ld.oy,w:ld.w,h:ld.h,cv:ld.cv,z:z+.01});
  /* the dust sheet: over the frame on the walk, sliding off at the stop, then a heap on the grass under the easel */
  if(sht<4){const c=cloth(sht);b.push({k:'pcl'+sht,x:OX-c.ox,y:OY-c.oy,w:c.w,h:c.h,cv:c.cv,z:z+.02});}
  else{const c=cloth(4),fu=sht===4?0:Math.min(1,(ea-.9)/.45),hx=Math.round(OX-c.ox+fu*16),hy=Math.round(OY-c.oy+fu*fu*16);b.push({k:'pcl4',x:hx,y:hy,w:c.w,h:c.h,cv:c.cv,z:fu>=1?hy+c.h:z+.02});}
  /* her arm out through the canvas, a ring of torn paint at the shoulder */
  if(arm){const a=armS(...arm),sx=Math.round(OX+SHO[0]*R),sy=Math.round(OY+SHO[1]*R);b.push({k:'parm',x:sx-a.ox,y:sy-a.oy,w:a.w,h:a.h,cv:a.cv,z:z+.03});
   b.push({k:'prg',x:sx-3,y:sy-2,w:7,h:5,z:z+.025,cv:sp('prg',7,5,G=>{for(let k=0;k<12;k++){const t2=k/12*Math.PI*2;px(G,Math.round(3+Math.cos(t2)*3),Math.round(2+Math.sin(t2)*2),k%2?'#140c08':'#c84a54');}})});}
  /* the little red bird she paints: brushed in from the beak back, then it flaps and flies away up over the garden */
  if(bq>=0){const s=bq/6,tx=Math.round(OX+(SHO[0]-24)*R)-9,ty=Math.round(OY+(SHO[1]-30)*R)-6;
   if(s>=3.67&&s<4.67){const cut=s<4?4:s<4.33?8:11;b.push({k:'pbd',x:tx,y:ty,w:13,h:8,cv:bird(BN,cut)});}
   else if(s>=4.67&&s<6.6){const u=(s-4.67)/1.93,x=Math.round(tx-u*58),y=Math.round(ty-u*44-Math.sin(u*Math.PI)*6);b.push({k:'pbd',x,y,w:13,h:8,cv:bird(bq%2?BU:BD,11)});}}}};
})();
