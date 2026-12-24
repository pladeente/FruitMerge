/* ---------- The Melon Queen's run map as Conquest (MPF.melon). It replaces the summer melon farm: the night of her jar scene, the city she has taken under a huge pale moon, melon rows on two terraces, her standards on the walls,
 captured crowns by her tent and melon guards on the lane. She sits whole on her throne on the dais: crown, collar, gown, slippers, cushion, legs with ball feet.
 On the way there she rests with her eyes shut and the arrows folded behind the throne. At the stop her eyes open, the arrows fan out, she raps the sceptre and the guards jump to attention.
 Loads after mapset.js (MK, MPF) and boss-maestro.js (NBK). Her head is the Conquest profile picture's, written out here, so nothing else is needed. ---------- */
MPF.melon=()=>{const{W,H,K,hs,by,vn,cg,px,ob,ol,grid,rect,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,zt}=MK,N=NBK;
const C={sky:['#150b2e','#1f1244','#2c1c5e','#3e2a78','#563c90','#7454a4','#9a74b4','#c49cc4','#ecc8d4'],moon:['#d8cdf0','#ffffff','#ece4f8','#cbbce4'],
 cloud:['#a894cc','#8470b0','#5e4a92','#423074'],city:['#5a4688','#41306c','#2e2054','#20153e'],win:'#ffd86a',far:['#4a3a78','#382a62','#281c4c'],
 g1:['#5a7a5c','#4c6a54','#3e5a4c','#324a44','#283c3c'],g2:['#4c6a54','#3e5a4c','#324a44','#283c3c','#1f2f34'],g3:['#40584e','#344a46','#2a3c3e','#213034','#18242a'],soil:['#4e4058','#40344c','#322840'],
 stone:['#c4bce0','#a298c4','#8076a4','#60578a','#443c6c'],moss:['#5a8a5a','#3c6a4a'],path:['#d8cce4','#beb0d0','#a294b8','#84769c','#665a80'],
 mel:['#9ade5a','#5aa840','#2f7a38','#1a4c30'],melS:'#d0f490',vine:['#4a8a42','#30663a'],leaf:['#6ab050','#468a42','#2c6038'],
 wh:['#ffffff','#e4dcf2','#b8acd4','#8a7eb0'],gold:['#ffe076','#f4b81e','#c07a10','#7a3c0c'],vel:['#b23056','#861c44','#5a1236','#3a0a2a'],fl:['#ff8a94','#ee4660','#c8204a','#8a1034'],
 ruby:['#ffb4b4','#ff4a5e','#d0183c','#7a0a28'],gr:['#4fa84a','#2f8043','#1c5c36','#13412c'],cap:['#8a84a8','#6a648c','#4c4670']};
const sp=sprs();

/* ---- the place ---- */
const PENS=[];
function city(G,x){const hz=i=>Math.round(mT(i));
 ob(G);for(const[a,w,h]of[[-14,6,5],[-8,5,8],[-3,5,6],[34,5,7],[39,6,5]])rect(G,x+a,hz(x+a)-h,w,h+3,(i,j)=>j===0?C.city[1]:C.city[2]);
 const b=hz(x+16)+1;ob(G);rect(G,x,b-9,34,10,(i,j)=>j===0&&i%3===1?null:j===1?C.city[0]:i%9===4?C.city[2]:C.city[1]);
 for(const[tx,h,w]of[[0,14,6],[11,19,8],[27,16,6]]){rect(G,x+tx,b-h,w,h,(i,j)=>j===0&&i%2?null:i===0||j===1?C.city[0]:i>=w-2?C.city[2]:C.city[1]);
  for(let j=0;j<4;j++){const k=w/2-j*w/8;for(let i=Math.round(w/2-k);i<w/2+k;i++)px(G,x+tx+i,b-h-1-j,i<w/2?C.vel[1]:C.vel[2]);}
  rect(G,x+tx+w/2,b-h-9,1,6,C.city[0]);PENS.push([x+tx+w/2+1,b-h-9]);}
 for(let i=0;i<6;i++){px(G,x+15+i-1,b-6+Math.abs(i-2.5)*0,C.city[3]);}rect(G,x+14,b-6,6,7,(i,j)=>j===0&&(i===0||i===5)?null:C.city[3]);ol(G);
 for(const[a,c]of[[2,10],[14,16],[15,16],[29,12],[-12,2],[-6,5],[36,4],[41,2],[7,4],[24,4]])rect(G,x+a,b-c,1,2,C.win);
 /* her white banner hangs from the middle tower */
 rect(G,x+13,b-13,4,7,(i,j)=>j===6&&(i===1||i===2)?null:i===3?C.wh[2]:C.wh[1]);px(G,x+14,b-10,C.fl[1]);px(G,x+15,b-10,C.fl[1]);px(G,x+14,b-11,C.gold[1]);px(G,x+15,b-11,C.gold[1]);}
/* a fat striped melon with a curl of vine */
function melon(G,x,y,r){ob(G);for(let j=-r;j<=r;j++)for(let i=-r-2;i<=r+2;i++){const d=(i*i)/((r+2)*(r+2))+(j*j)/(r*r);if(d>1)continue;const st=Math.floor((i+r*3)*1.3/2)%2;px(G,x+i,y+j,d>.75&&j>0?C.mel[3]:j<-r*.4&&i<0?C.mel[0]:st?C.mel[2]:C.mel[1]);}px(G,x-2,y-r+1,C.melS);ol(G);ob(G);px(G,x,y-r-1,C.vine[1]);px(G,x+1,y-r-2,C.vine[0]);ol(G);}
function vine(G,x,y,len){for(let i=0;i<len;i++){const Y=Math.round(y+Math.sin(i*.6)*1.2);if(mpd(x+i,Y)<2.6)continue;px(G,x+i,Y,C.vine[i%2]);if(i%4===1){px(G,x+i,Y-1,C.leaf[0]);px(G,x+i+1,Y-1,C.leaf[1]);px(G,x+i,Y-2,C.leaf[0]);}}}
/* her war tent: white and wine, a gold ball on top */
function tent(G,x,y){ob(G);rect(G,x,y-9,16,10,(i,j)=>j===0?C.gold[1]:Math.floor(i/2)%2?C.vel[1]:C.wh[i>10?2:1]);rect(G,x+6,y-6,4,7,C.vel[3]);px(G,x+6,y-6,C.vel[1]);px(G,x+9,y-6,C.wh[1]);ol(G);
 ob(G);for(let j=0;j<7;j++)for(let i=j;i<16-j;i++)px(G,x+i,y-10-j,Math.floor(i/2)%2?C.vel[2]:C.wh[i>9?2:0]);rect(G,x+7,y-20,2,3,C.gold[1]);px(G,x+7,y-20,C.gold[0]);px(G,x+8,y-18,C.gold[2]);ol(G);}
/* the crowns of everyone she has beaten, in a heap */
const CRW=['y...y...y','yy.yyy.yy','yyyyyyyyy','oroobooro'];
function crowns(G,x,y){[[0,0,1],[1,-5,0]].forEach(([a,b,k])=>{ob(G);grid(CRW,{y:C.gold[k?0:1],o:C.gold[2],r:C.ruby[1],b:'#4cc9f0'},G,x+a,y+b-4);ol(G);});}
/* her standard on a wall: white cloth, a gold crown, a slice of melon */
function flagOn(G,x,y){ob(G);rect(G,x-1,y,9,1,C.gold[1]);rect(G,x,y+1,7,8,(i,j)=>j===7&&i>1&&i<5||j===6&&i===3?null:i===6?C.wh[2]:C.wh[0]);grid(['g.g.g','ggggg'],{g:C.gold[2]},G,x+1,y+2);grid(['rrrrr','.rrr.'],{r:C.fl[1]},G,x+1,y+4);ol(G);}
function brazier(G,x,y){ob(G);rect(G,x+2,y-7,2,8,(i)=>C.gold[i?3:2]);rect(G,x+1,y,4,1,C.gold[2]);rect(G,x,y-10,6,3,(i,j)=>j===2&&(i===0||i===5)?null:j===0?C.gold[0]:i>3?C.gold[2]:C.gold[1]);ol(G);}
const BR=[[15,137]];
function world(){const G=cg();sky(G,C.sky,{pw:1.25,lx:72,ly:15,lr:34,la:2.6});stars(G,30,['#cbbce4','#ffffff'],20,[72,15,20]);
 moon(G,72,15,15,C.moon,{full:1,cr:[[-8,-3],[-6,4],[7,-6],[9,2],[-2,-9]]});
 ridge(G,x=>2+vn(x/8,1)*4,C.far,{lit:1});city(G,56);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v)=>(y-zt(z,x))%5===2&&mpd(x,y)>3.5&&z!==5?C.soil[v>2?2:1]:null});
 wall(G,2,C.stone,{st:'block',moss:C.moss});wall(G,4,C.stone,{st:'block',moss:C.moss});
 for(const x of[8,34])flagOn(G,x,Math.round(mEA(x+3))-1);for(const x of[6,86])flagOn(G,x,Math.round(mEB(x+3))-1);
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 for(const y of[37,42,47,52])vine(G,58,y,38);for(const y of[37,42,47])vine(G,0,y,18);
 [[71,43,3],[80,48,4],[91,42,3],[72,53,3],[88,54,2],[8,42,3],[14,48,2]].forEach(a=>melon(G,...a));
 for(const y of[80,86,92,98])vine(G,62,y,34);melon(G,92,78,3);
 tent(G,2,99);crowns(G,20,101);
 for(const[x,y]of BR)brazier(G,x,y);
 for(const[x,y]of[[8,146],[40,118],[90,150],[24,156]])tufts(G,x,y,C.leaf);
 return MK.cv(G);}
function fore(){const G=cg();melon(G,5,158,4);melon(G,91,158,3);return MK.cv(G);}
const sign=signs({post:['#8a7aa8','#6c5e8c','#4e4270','#342a54'],board:['#a48ecb','#7e68aa','#604c8a','#46366c','#2c2048'],cloth:['#5a2a6a','#4c2060','#3c1850','#2a103c'],
 orn:G=>{grid(['c.c.c','ccccc','cyyyc'],{c:C.gold[0],y:C.gold[2]},G,12,0);},born:G=>{grid(['c.c.c','ccccc'],{c:C.gold[0]},G,14,3);}});

/* ---- the queen. Origin: the middle of the dais's top step, y up is minus ---- */
const HL={A:'#2a1a3a',B:'#2f8a3f',C:'#1f6b33',D:'#9ade5a',E:'#1a0f24',F:'#ffffff',G:'#74c44a',H:'#f4ecf6',I:'#d8c8e0',J:'#ff8fab',K:'#3f8c3a',L:'#2f7a34',M:'#ff6f98',N:'#e63946',O:'#ff9aa0',P:'#a3202c',Q:'#e09600',R:'#ffc61a',S:'#ff5a64',T:'#1f7fb0',U:'#4cc9f0',V:'#c4f07a',W:'#c8f08a',X:'#7ccc50',Y:'#ffe066',Z:'#fff8d0',a:'#f0dff0',b:'#c8b4d8'};
const HEAD=`..............AFaA..............
.........AFaA.AabA.AFaA.........
...AFaA..AabAAARRAAAabA..AFaA...
...AabA..AYRANARRAPARQA..AabA...
....AYYA.AYRRARRRRARRQA.AQQA....
....AYYYAYYRRARRRRARRQQAQQQA....
....AYZZZZZZZZZZZZZZYYYYYYQA....
.....AYYYYYRRRRRRRRRRQQQQQA.....
.....AYYYFURRRRFSRRRRFUQQQA.....
.....AQQQUTQQQQSPQQQQUTQQQA.....
......AAAAAAAAAAAAAAAAAAAA......
........AVBBAAAAAAAACCDA........
.......ABVBBVVVBCDDDCCDCA.......
......ABBVBAAADDDDAAACDCCA......
.....ABBVBAVVDDDDDDDDACDCCA.....
.....ABVAVWWWWDDDDWWWWDADCA.....
....AVBVVAXXXXXDDXXXXXADDCDA....
....AVBVVAAAAAADDAAAAAADDCDA....
..AAABBVDDFEEFFDDEEFFFDDDCCAAA..
.AFFABDDDDDEEFDDDEEFFDDDDGCAFHA.
AFFFABBDDDDDDDDDDDDDDDDGGCCAFHIA
AFFHABBDJJDDDDDKLDDDDDJJGCCAHIIA
AHHIABBDMMDDDDDLLDDDDGAMGCCAIIIA
AHHHABBDDDDDDDDDDDDGGAGGGCCAHIIA
AHFFHABDDDDDDNNDNNGGANGGGCAFHIIA
AHHIIADBDDADNONNNNNNNGGGCGAIIIIA
.AIIIFABDDDAAAAAAAAAGGGGCAHIIIA.
..AIHHADDDDDNNNNNNGGGGGGGAIIIA..
...AIIIADBDBBPPPPGGCCGCGAIIIA...
....AIIIAABGBBGGGGCCGCAAIIIA....
.....AAAIIABGBGBCGCGCAIIAAA.....
........AIIAAAAAAAAAAIIA........`.split('\n');
const EYE={shut:['..AAABBVDDXXXXXDDXXXXXDDDCCAAA..','.AFFABDDDDDAAADDDDAAADDDDGCAFHA.'],right:['..AAABBVDDFFEEFDDFFFEEDDDCCAAA..','.AFFABDDDDDFEEDDDDFFEEDDDGCAFHA.']};
const GL=[[11,3],[10,4],[11,4],[9,5],[10,5],[8,6],[9,6],[7,7],[8,7],[6,8],[7,8],[6,9]];
const G0=()=>{const G=N.grid(96,100,48,90);G.ol=K;return G;},P=N.part,AY=-50,AR=22;
/* an arrow of the fan: r1 how far it reaches from the middle of the arch */
function arrow(G,a,r1){const dx=Math.sin(a),dy=-Math.cos(a),at=(r,n)=>[dx*r-dy*n,AY+dy*r+dx*n];P(G,G=>N.cap(G,...at(16,0),.8,...at(r1-4,0),.8,(i,j,s,n)=>C.gold[n>.1?2:1]));P(G,G=>{N.poly(G,[at(r1+1,0),at(r1-5,-2.9),at(r1-4,0)],C.gold[0]);N.poly(G,[at(r1+1,0),at(r1-5,2.9),at(r1-4,0)],C.gold[2]);});}
const FAN=[-4,-3,-2,-1,1,2,3,4,0];
function fan(u){const G=G0();for(const k of FAN){const q=Math.max(0,Math.min(1,u*1.8-Math.abs(k)*.2));if(q>0)arrow(G,k*.36,20+q*(k?(k%2?8:10):12));}return N.bake(G);}
function throne(){const G=G0();
 /* the arch and the velvet behind her */
 P(G,G=>{for(let j=-73;j<-9;j++)for(let i=-AR;i<AR;i++){const x=i+.5,y=j+.5-AY,d=y<0?Math.hypot(x,y):Math.abs(x);if(d>AR)continue;const e=AR-d;if(e<4){const l=x*.5+Math.min(0,y)*.7<0,ang=y<0?Math.atan2(x,-y)*AR:0,a=y<0?((ang+60)/6)%1:((y+60)/6)%1;N.put(G,i,j,C.gold[e<1?(l?0:2):e<3?(a<.17?2:l?1:e<2?2:1):l?2:3]);}
   else{const u=((x+y+400)/6)%1,v=((x-y+400)/6)%1;N.put(G,i,j,u<.17&&v<.17?C.gold[1]:u<.17||v<.17?C.vel[3]:e<6&&x<0?C.vel[2]:u<.5&&v<.5?C.vel[1]:C.vel[2]);}}});
 for(const k of[-3,-2,2,3]){const a=k*.36,x=Math.sin(a)*(AR-2),y=AY-Math.cos(a)*(AR-2);P(G,G=>N.ell(G,x,y,1.6,1.6,(i,j,u,v)=>C.ruby[u+v<-.2?0:1]));}
 /* the shade under the seat, the cushion, the gold rail */
 P(G,G=>N.rect(G,-18,-11,36,10,(i,j)=>j<2?'#24122e':'#321c40'),{ol:null});
 P(G,G=>N.rect(G,-19,-17,38,4,(i,j)=>(j===0||j===3)&&(i===0||i===37)?null:j===0?C.vel[0]:j===3?C.vel[2]:C.vel[1]));
 P(G,G=>N.rect(G,-22,-13,44,4,(i,j)=>j===0?C.gold[0]:j===3?C.gold[3]:i%6===2?C.gold[2]:C.gold[1]));
 /* the legs: turned gold with ball feet */
 for(const s of[-1,1])P(G,G=>{const x=s<0?-22:17;N.rect(G,x,-9,5,7,(i,j)=>{const w=[5,5,3,3,5,3,3][j];return i<(5-w)/2||i>=5-(5-w)/2?null:C.gold[i<2?(j===4?0:1):i>3?3:2];});N.rect(G,x,-3,5,4,(i,j)=>(j===3||j===0)&&(i===0||i===4)?null:C.gold[i<2&&j<2?0:i>3||j===3?2:1]);});
 return N.bake(G);}
/* lap, gown and slippers: they never move */
function gown(){const G=G0();
 for(const s of[-1,1])P(G,G=>N.ell(G,s*4,-.3,2.6,1.6,(i,j,u,v)=>v<0?C.vel[0]:C.vel[1]));
 P(G,G=>{for(let j=-20;j<0;j++){const q=(j+20)/20,w=8+9*Math.pow(q,.62);for(let i=-Math.round(w);i<Math.round(w);i++){const x=i+.5,pw=2.6+q*4,y=j;
   if(y>-3){N.put(G,i,j,y===-3+1?C.gold[1]:y===-1?null:(i+40)%3===0?C.fl[1]:C.wh[x<4?0:2]);continue;}
   if(Math.abs(x)<pw){const e=pw-Math.abs(x);N.put(G,i,j,e<1.1?C.gold[x<0?0:2]:((j+30)%6===2&&(i+20)%4===((j+30)%12<6?1:3))?C.fl[3]:x<-pw*.2?C.fl[0]:x>pw*.45?C.fl[2]:C.fl[1]);}
   else{const u=(Math.abs(x)-pw)/(w-pw),f=(u*2.4)%1,st=f<.36;N.put(G,i,j,C.gr[(st?0:1)+(x>0?1:0)+(u>.86?1:0)]);}}}});
 return N.bake(G);}
/* her body above the lap. o: b breath 0/1, r the sceptre's lift, d which finger is up, e eyes, g glint, slp head down */
function body(o){const G=G0(),b=-o.b,r=-o.r;
 /* cape: the flesh lining behind her, rind over the shoulders */
 P(G,G=>N.poly(G,[[-9,-35+b],[9,-35+b],[17,-27+b],[17,-17],[-17,-17],[-17,-27+b]],(i,j)=>(i*3+j*5+900)%13===0?C.vel[3]:i<0?C.fl[2]:C.fl[3]));
 P(G,G=>{for(let j=-36;j<-18;j++){const q=(j+36)/18,w=6.5+q*.6;for(let i=-Math.round(w);i<Math.round(w);i++)N.put(G,i,j+(j<-22?b:0),C.gr[((i+30)%4<1?0:1)+(i>2?1:0)]);}});
 P(G,G=>N.rect(G,-8,-20,16,2,(i,j)=>C.gold[j?2:i%4===1?0:1]));
 for(const s of[-1,1])P(G,G=>N.poly(G,[[s*2,-20],[s*4,-20],[s*7,-34+b],[s*5,-34+b]],C.gold[s<0?0:2]),{ol:null});
 P(G,G=>{for(let j=0;j<4;j++)for(let i=-4+j;i<4-j;i++)N.put(G,i,-28+j+b,j===0?C.fl[0]:(i+j)%3===0&&j<3?'#1c0a20':C.fl[1]);for(let i=-4;i<4;i++)N.put(G,i,-29+b,C.wh[0]);});
 /* the armrests */
 for(const s of[-1,1])P(G,G=>{N.rect(G,s<0?-22:17,-20,5,8,(i,j)=>C.gold[j===0?0:i<2?1:i>3?3:2]);});
 for(const s of[-1,1])P(G,G=>N.ell(G,s*19.5,-20,3.2,2.6,(i,j,u,v)=>Math.hypot(u,v)<.35?C.ruby[1]:C.gold[u+v<-.3?0:u+v>.7?2:1]));
 /* the sceptre stands on the step */
 {const X=25;P(G,G=>N.rect(G,X-1,-47+r,2,47,i=>C.gold[i?2:1]));for(const y of[-4,-15,-35])P(G,G=>N.rect(G,X-2,y+r,4,2,(i,j)=>C.gold[j?2:0]));
  for(const s of[-1,1])P(G,G=>N.chain(G,[[X,-47+r,1],[X+s*4.6,-50+r,1.2],[X+s*4.8,-55+r,.9],[X+s*3,-57+r,.6]],C.gold[s<0?0:2]));
  P(G,G=>N.ell(G,X,-52.5+r,3.8,3.8,(i,j,u,v)=>Math.hypot(u+.35,v+.4)<.3?'#ffffff':C.ruby[u+v<-.4?0:u+v<.5?1:2]));P(G,G=>N.poly(G,[[X-1.6,-57+r],[X,-61+r],[X+1.6,-57+r]],C.gold[0]));}
 /* arms: puffed rind sleeves, gold cuffs, white gloves */
 const arm=(s,ex,ey,hx,hy)=>{P(G,G=>N.cap(G,(ex+s*13)/2,ey-2,3,ex,ey,2.8,(i,j,t,n)=>C.gr[(i+j+40)%4<1?0:s<0?1:2]));P(G,G=>N.cap(G,ex,ey,2.4,hx,hy,2,(i,j,t,n)=>C.wh[j>ey+.8?2:s<0?0:1]));
  P(G,G=>N.ell(G,s*13.5,-30+b,5.6,5.2,(i,j,u,v)=>{const f=((Math.atan2(u*s,-v)*1.7+4)%1);return C.gr[(f<.36?0:1)+(u+v>.5?1:0)];}));
  P(G,G=>N.ell(G,s*9.5,-34+b,5.4,2.6,(i,j,u,v)=>(i*2+j*3+600)%7===0?'#1c0a20':C.wh[v>.3?2:0]));};
 arm(-1,-20,-24,-19.5,-23.5);arm(1,20,-23,23.5,-25+r);
 P(G,G=>{N.ell(G,-20,-24,4.4,2.6,(i,j,u,v)=>C.wh[u>.6?1:0]);for(let k=0;k<4;k++){const y=k===o.d?-1:0;for(let j=0;j<4;j++){N.put(G,-24+k*2,-23+j+y,C.wh[j>2?1:0]);N.put(G,-23+k*2,-23+j+y,j<1?C.wh[1]:C.wh[2]);}}});
 P(G,G=>N.ell(G,24.6,-25+r,3,2.8,(i,j,u,v)=>C.wh[((j+40)%2&&u<.2)?2:u>.6?1:0]));
 /* the head */
 const hy=-65+b+(o.slp?1:0),E=EYE[o.e];HEAD.forEach((R,j)=>{const row=E&&(j===18||j===19)?E[j-18]:R;for(let i=0;i<32;i++)if(row[i]!=='.')N.put(G,i-16,j+hy,HL[row[i]]);});
 if(o.g)for(const[x,y]of GL)N.put(G,x-16,y+hy,'#ffffff');
 return N.bake(G);}
/* the guards: small melons in tin caps with spears. f 0/1 breath, up spear upright, hop */
function guard(at){return G=>{const s=at?0:1;ob(G);for(let j=0;j<15;j++)px(G,9+(at?0:Math.round((7-j)*.18)),j+3,C.path[j%2?3:2]);px(G,9+(at?0:1),1,C.wh[0]);px(G,9+(at?0:1),2,C.wh[1]);px(G,8+(at?0:1),2,C.wh[1]);px(G,10+(at?0:1),2,C.wh[2]);ol(G);
 ob(G);px(G,3,17,C.vel[2]);px(G,5,17,C.vel[2]);ol(G);ob(G);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const d=Math.hypot(i-3.5,j-3.5);if(d<4.1)px(G,i+1,j+8+s*0,C.mel[(i%3===1?2:1)+(i>5?1:0)]);}ol(G);
 ob(G);grid(['...w...','..www..','.wwwgg.','ooooooo'],{w:C.wh[1],g:C.wh[2],o:C.gold[1]},G,1,6);ol(G);
 for(const x of[3,5])px(G,x,11,at?'#ffffff':C.mel[3]);px(G,3,11,'#1a0f24');px(G,5,11,'#1a0f24');rect(G,3,13,3,1,'#1a0f24');ob(G);px(G,8,12,C.wh[0]);px(G,9,12,C.wh[1]);ol(G);};}
const GD=[[4,133],[54,47],[17,158],[78,158]];

const TH=[],BD={},FN={};let thr=null,gwn=null;const X0=66,Y0=137;
const put=(b,k,o,z,dy=0)=>b.push({k,x:X0+o.ax,y:Y0+o.ay+dy,w:o.w,h:o.h,cv:o.cv,z});
const DS=MK.dais(60,C.stone,[C.vel[0],C.vel[1],C.vel[2]],C.gold[1]);
MAPS.melon={world,fore,sign,
 fx(b,t,PL,st){const ea=MK.ST.ea,on=ea>=0,f12=Math.floor(t*12);
  clouds(b,t,[[0,3,.8,10],[1,12,-.6,60],[2,18,.9,85]],C.cloud,sp,'mqc');
  PENS.forEach(([x,y],i)=>{const f=(Math.floor(t*6)+i)%4,k='mqp'+f;b.push({k,x,y,w:7,h:4,bk:1,cv:sp(k,7,4,G=>{for(let a=0;a<6;a++){const o=Math.round(Math.sin(a*1.1+f*1.57)*.7),h=a<2?3:a<4?2:1;for(let j=0;j<h;j++)px(G,a,j+o,C.wh[a<3?0:1]);}})});});
  /* flames in the braziers */
  BR.forEach(([x,y],i)=>{const f=(Math.floor(t*8)+i*2)%4,k='mqf'+f;b.push({k,x:x,y:y-17,w:6,h:8,z:y,cv:sp(k,6,8,G=>{const h=[6,7,5,7][f],l=[0,.6,0,-.6][f];for(let j=0;j<h;j++){const w=2.7*Math.pow(1-j/h,.7);for(let a=0;a<6;a++){const d=Math.abs(a-2.5-l*j*.4);if(d<w)px(G,a,7-j,d<w*.4&&j<h*.5?'#fff6c0':d<w*.75?'#ffc84a':'#ff7a1e');}}})});});
  /* pale petals drift down and wrap off the map */
  for(let i=0;i<9;i++){const T=t*(4+hs(i,1)*3)+hs(i,2)*180,y=Math.round(T%180)-10,x=Math.round(hs(i,3+Math.floor(T/180))*96+Math.sin(t*.9+i)*5),f=(Math.floor(t*4)+i)%2;b.push({k:'mqt'+f,x,y,w:2,h:2,bk:1,cv:sp('mqt'+f,2,2,G=>{px(G,0,f,'#ffc4dc');px(G,1,f?0:0,'#f4a0c4');})});}
  /* the guards slouch until she raps the sceptre */
  const hop=on&&ea>1.2&&ea<1.5?-Math.round(Math.sin((ea-1.2)/.3*Math.PI)*3):0,at=ea>1.2?1:0;
  GD.forEach(([x,y],i)=>{const br=at?0:(Math.floor(t*1.5)+i)%2,k='mqg'+at;b.push({k,x,y:y-18+hop+br*0,w:12,h:19,z:y,cv:sp(k,12,19,guard(at))});});
  /* the queen */
  const cy=f12%96,sl=!on||ea<.25,rap=on&&ea>.75&&ea<1.2?(ea<1?Math.round((ea-.75)*16):ea<1.12?4:1):0;
  const o={b:Math.floor(t*1.1)%2,r:rap,d:sl||ea<2?-1:cy>=40&&cy<56?3-(Math.floor((cy-40)/2)%4):-1,e:sl||ea>1.8&&(cy<2||cy===62||cy===63)?'shut':ea>1.8&&cy>=64&&cy<88?'right':'',g:on&&(ea>1.25&&ea<1.45)?1:0,slp:sl?1:0};
  const key=[o.b,o.r,o.d,o.e,o.g,o.slp].join(),u=on?Math.round(Math.min(1,Math.max(0,(ea-.3)/.6))*8)/8:0;
  thr=thr||throne();gwn=gwn||gown();BD[key]=BD[key]||body(o);
  b.push({k:'mqds',x:36,y:136,w:60,h:10,cv:DS,z:145});
  if(u>0){FN[u]=FN[u]||fan(u);put(b,'mqfn'+u,FN[u],145.4);}
  put(b,'mqth',thr,145.5);put(b,'mqgw',gwn,145.6);put(b,'mqb'+key,BD[key],145.7);
 }};};
