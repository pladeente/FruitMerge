/* ---------- The Reaper's map (art/bosses/reaper/reaper-map.js, 25 Dec 2026, Dee: his map has to match his new look; takes the place of the wheat field): the Keeper's graveyard at night, in his jar's colours.
 A pale moon, a ruined chapel, the vault he keeps shut with chains and a great gold lock, leaning headstones, a dead tree hung with padlocks, teal grave lights and low mist.
 On the walk he is small, standing on the wall over the last stop, his eyes on the player. At the boss stop the moon goes black and he grows in his three surges into the giant behind the wall, his hand coming down over the steps:
 the wall is the jar's rim, so this is his own jar scene (FXS.B_reaper, boss-reaper.js) at its true size, drawn cell for cell. When Start jar is pressed he swings: the blade comes down, the player's soul goes up into his lock and the dark closes (go:{dur}).
 Needs boss-reaper.js before the map runs. Without it the map still draws, with no Reaper. ---------- */
MPF.reaper=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,rock,drift,zz}=MK;
const C={sky:['#040a12','#06101a','#081722','#0a1e2a','#0d2632','#102e3a','#133642','#173f4a','#1c4852'],
 cloud:['#1f4a54','#183c47','#122f3a','#0d242e'],moon:['#4d9e8f','#e2fff2','#b9ead6','#7dbfae'],far:['#0c2029','#091820','#061118'],
 g1:['#2f5a52','#294f49','#23453f','#1d3a36','#172f2c'],g2:['#2a5049','#244640','#1f3c38','#19322f','#142826'],g3:['#254641','#203d39','#1a3431','#152a29','#102120'],
 stone:['#8ea6a4','#6f8988','#546c6e','#3c5054','#28383e'],moss:['#4f9a78','#357058'],path:['#7a8f88','#657a74','#51645f','#3f504d','#2e3c3b'],
 gr:['#b4c8c2','#8aa3a0','#647c7e','#465a60','#2c3a42'],iron:['#4a5f6a','#2c3c46','#1a262e'],gold:['#ecc86e','#c48e30','#8e5814','#4e2a0e'],steel:['#c4d0e4','#8494b4','#4c5a7a'],
 bark:['#4c4a56','#383642','#282632','#1a1924'],lit:['#e8fff6','#a8ffe0','#38c9a0','#1c6a5c'],void:'#070410',vio:['#6d41b4','#43246e'],wood:['#7a5c46','#5e4434','#463226','#30221b','#1e1512'],
 cloth:['#5a3390','#452570','#301852','#1e0d38'],crow:'#101820',eye:'#ff5a4a'};
const sp=sprs();
/* ---- the still world ---- */
/* a headstone, foot at y: k 0 round, 1 cross, 2 square, 3 broken; m leans it a cell */
function grave(G,x,y,k,m=0){const S=C.gr;ob(G);
 if(k===1){for(let j=0;j<10;j++)for(let i=0;i<3;i++)px(G,x-1+i+(j<5?m:0),y-9+j,S[i===0?1:i===1?2:3]);for(let i=-3;i<=3;i++){px(G,x+i+m,y-7,S[i<-1?0:1]);px(G,x+i+m,y-6,S[3]);}}
 else for(let j=0;j<9;j++){const w=k===0&&j===0?2:k===0&&j===1?3:3;for(let i=-w;i<=w;i++){if(k===3&&j<3&&i>j-2+(i&1))continue;px(G,x+i+(j<4?m:0),y-8+j,i===-w?S[0]:i===w?S[3]:j===0?S[0]:hs(x+i,y+j)>.86?S[3]:S[i<0?1:2]);}}
 if(k!==1){const o=m;for(const[a,b]of[[0,-6],[0,-5],[0,-4],[0,-3]])px(G,x+a+o*(b<-4?1:0),y+b,S[4]);if(k!==3){px(G,x-1+o,y-5,S[4]);px(G,x+1+o,y-5,S[4]);}}
 ol(G);px(G,x-3,y,C.moss[1]);px(G,x-2,y,C.moss[0]);px(G,x+2,y,C.moss[1]);}
/* a padlock hanging from (x,y), 5 wide */
function hangLock(G,x,y,l){ob(G);for(let j=0;j<l;j++)px(G,x,y+j,C.steel[j%2?2:1]);for(const[a,b]of[[-1,0],[1,0],[-1,1],[1,1],[0,-1]])px(G,x+a,y+l+1+b,C.steel[a<0?0:1]);for(let j=0;j<4;j++)for(let i=-2;i<=2;i++)px(G,x+i,y+l+3+j,i===-2||j===0?C.gold[0]:i===2||j===3?C.gold[2]:C.gold[1]);px(G,x,y+l+4,C.void);px(G,x,y+l+5,C.void);ol(G);}
/* the dead tree, hung with locks nobody has the key to */
function deadTree(G,x,y){const B=C.bark;ob(G);rope(G,[[x,y,2.6],[x-1,y-8,1.9],[x+1,y-16,1.6],[x-1,y-23,1.1],[x-3,y-29,.6]],B);rope(G,[[x+1,y-15,1.2],[x+7,y-20,.9],[x+12,y-21,.6]],B);rope(G,[[x,y-12,1.1],[x-7,y-16,.9],[x-12,y-15,.6],[x-14,y-17,.4]],B);rope(G,[[x-1,y-22,.8],[x+4,y-27,.5],[x+5,y-30,.4]],B);rope(G,[[x-7,y-16,.6],[x-9,y-20,.4]],B);rope(G,[[x-1,y,1.3],[x-5,y+1,.5]],B);rope(G,[[x+1,y,1.3],[x+5,y+1,.5]],B);ol(G);}
/* the ruined chapel on the skyline: a broken tower, a gable with a round window */
function chapel(G,x){const b=mT(x)+2,F=C.far;ob(G);for(let j=0;j<21;j++)for(let i=0;i<8;i++){if(j<4&&hs(i,3)*5>j+1)continue;px(G,x+i,b-21+j,i===0?C.sky[7]:i===7?F[2]:F[1]);}
 for(let j=0;j<14;j++){const w=Math.min(9,j+1);for(let i=-w;i<=w;i++)if(!(i>4&&j<7&&hs(i,j>>1)>.55))px(G,x+17+i,b-14+j,i===-w?C.sky[7]:F[1]);}ol(G);
 for(const[a,c]of[[0,-1],[-1,0],[1,0],[0,1]])px(G,x+17+a,b-7+c,C.lit[3]);px(G,x+17,b-7,C.lit[2]);for(let j=0;j<3;j++)px(G,x+4,b-13+j,C.lit[3]);}
/* the iron gate the path comes in by, its key on the arch */
function gate(G){const I=C.iron;ob(G);for(const X of[46,61]){for(let y=22;y<36;y++){px(G,X,y,C.stone[1]);px(G,X+1,y,C.stone[2]);px(G,X+2,y,C.stone[3]);}for(let i=-1;i<4;i++)px(G,X+i,21,C.stone[i<1?0:2]);}ol(G);
 ob(G);for(let i=0;i<=16;i++){const y=Math.round(20-Math.sin(i/16*Math.PI)*5);px(G,47+i,y,I[0]);px(G,47+i,y+1,I[1]);}ol(G);ob(G);for(const[a,b,c]of[[0,-2,0],[1,-2,0],[-1,-1,0],[2,-1,1],[-1,0,0],[2,0,1],[0,1,1],[1,1,1],[0,2,1],[0,3,1],[0,4,2],[0,5,1],[0,6,2],[1,4,1],[1,6,1]])px(G,55+a,13+b,C.gold[c]);ol(G);}
/* railings, spear-topped */
function rails(G,x0,x1,y){ob(G);const I=C.iron;for(let x=x0;x<=x1;x++){px(G,x,y-5,I[1]);px(G,x,y-1,I[1]);if((x-x0)%3===0)for(let j=0;j<8;j++)px(G,x,y-7+j,j===0?C.steel[1]:I[0]);}ol(G);}
/* the vault: pillars, a pediment with a skull, iron doors, chains across and the great lock (its keyhole glows in fx) */
const VX=80,VY=59;
function vault(G){const S=C.gr,x=VX,y=VY;ob(G);for(let j=0;j<6;j++)for(let i=-3-j*2;i<=3+j*2;i++)px(G,x+i,y-29+j,j===0||i===-3-j*2?S[0]:i>j*1.4?S[3]:S[2]);for(let i=-15;i<=15;i++){px(G,x+i,y-23,S[0]);px(G,x+i,y-22,S[3]);}
 for(let j=0;j<20;j++)for(let i=-13;i<=13;i++){const a=Math.abs(i);let c=a>=9?(i===-13||i===9?S[0]:i===13||i===-9?S[3]:S[(j%6===5)?3:i<0?1:2]):a===8?C.void:C.iron[(i===0||j<1)?2:(a%3===0?0:1)];if(j<2&&a<9&&a>5-j)c=C.void;px(G,x+i,y-21+j,c);}
 for(let i=-15;i<=15;i++){px(G,x+i,y-1,S[1]);px(G,x+i,y,S[3]);}ol(G);
 grid(['.xxx.','xxxxx','x.x.x','.xxx.'],{x:S[0]},G,x-2,y-28);px(G,x-1,y-26,C.void);px(G,x+1,y-26,C.void);
 for(let i=-8;i<=8;i++)for(const d of[-1,1]){const Y=Math.round(y-11+d*i*.8);if(Y>y-21&&Y<y-1)px(G,x+i,Y,C.steel[(i+20)%2?2:0]);}
 ob(G);for(const[a,b]of[[-2,-4],[-2,-5],[2,-4],[2,-5],[-1,-6],[0,-6],[1,-6]])px(G,x+a,y-9+b,C.steel[a<0?0:1]);for(let j=0;j<7;j++)for(let i=-4;i<=4;i++)px(G,x+i,y-12+j,i===-4||j===0?C.gold[0]:i===4||j===6?C.gold[2]:C.gold[1]);ol(G);for(const[a,b]of[[0,0],[-1,0],[1,0],[0,1],[0,2],[0,3]])px(G,x+a,y-11+b,C.void);}
/* a grave light: an iron stand and a glass, the flame is in fx */
const LAMPS=[[41,56],[6,121],[66,131]];
function lamp(G,x,y){ob(G);for(let j=0;j<7;j++)px(G,x,y-j,C.iron[j%3?1:0]);px(G,x-1,y,C.iron[1]);px(G,x+1,y,C.iron[1]);for(let i=-2;i<=2;i++){px(G,x+i,y-7,C.iron[0]);px(G,x+i,y-12,C.iron[0]);}for(let j=8;j<12;j++){px(G,x-2,y-j,C.iron[1]);px(G,x+2,y-j,C.iron[1]);for(let i=-1;i<2;i++)px(G,x+i,y-j,C.lit[3]);}px(G,x,y-13,C.iron[0]);ol(G);}
/* an open grave, flat in the ground, its earth beside it */
function pit(G,x,y){for(let j=0;j<7;j++)for(let i=0;i<15;i++){const X=x+i-Math.round(j*.5);px(G,X,y+j,j===6||i===0?C.stone[2]:i===14||j===0?C.g2[4]:j<3?C.wood[4]:C.void);}for(let i=0;i<11;i++){const h=Math.round(Math.sin((i+.5)/11*Math.PI)*2.4);for(let j=0;j<=h;j++)px(G,x+1+i,y-2-j,j===h?C.wood[1]:hs(i,j)>.6?C.wood[2]:C.wood[3]);}}
/* a stone chest tomb, chained shut */
function tomb(G,x,y){const S=C.gr;ob(G);for(let i=-12;i<=12;i++){px(G,x+i,y-11,S[0]);px(G,x+i,y-10,S[1]);px(G,x+i,y-9,S[3]);}for(let j=0;j<9;j++)for(let i=-10;i<=10;i++)px(G,x+i,y-8+j,i===-10?S[0]:i===10||j===8?S[4]:(i+10)%7===0?S[3]:j===0?S[4]:S[2]);ol(G);
 for(const c of[-5,5])for(let j=0;j<11;j++)px(G,x+c,y-11+j,C.steel[j%2?2:0]);ob(G);for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)px(G,x+i,y-6+j,i===-2||j===0?C.gold[0]:i===2||j===4?C.gold[2]:C.gold[1]);px(G,x-1,y-7,C.steel[0]);px(G,x+1,y-7,C.steel[1]);px(G,x,y-8,C.steel[0]);ol(G);px(G,x,y-5,C.void);px(G,x,y-4,C.void);}
const MX=25,MY=14;
function world(){const G=cg();sky(G,C.sky,{pw:1.15,lx:MX,ly:MY,lr:30,la:2.2});stars(G,16,['#3a6a72','#bfe8dc'],16,[MX,MY,13]);
 ridge(G,x=>4+vn(x/7,4)*3+(Math.floor(x)%9===4?2:0),C.far,{lit:1});for(const[x,h]of[[6,9],[14,6],[36,7],[92,10]]){const b=mT(x)-3;for(let j=0;j<h;j++)px(G,x+(j>h*.6?1:0),b-j,C.far[1]);for(const[a,j]of[[-1,.4],[-2,.6],[2,.5],[3,.75]])px(G,x+a,b-Math.round(h*j)-1,C.far[1]);}chapel(G,66);gate(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:3,tint:(x,y,z,col)=>hs(x,y)>.988?C.moss[1]:null});
 wall(G,2,C.stone,{st:'stone',moss:C.moss});wall(G,4,C.stone,{st:'block',moss:C.moss});lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace */
 vault(G);grave(G,62,46,2);grave(G,46,54,0,-1);for(const[x,y]of[[34,58],[70,63],[4,56]])tufts(G,x,y,C.moss.concat(C.g1[3]),2);
 /* the middle terrace */
 rails(G,68,95,76);pit(G,50,88);grave(G,66,86,1,1);grave(G,9,72,0,1);grave(G,46,76,2,-1);grave(G,6,100,1);
 /* the floor */
 for(const[x,y,k,m]of[[13,136,0,-1],[8,150,2,0],[74,121,3,0],[44,125,2,1]])grave(G,x,y,k,m);deadTree(G,87,133);tomb(G,78,150);
 for(const[x,y]of[[18,128],[38,134],[64,150],[60,122],[22,154]])tufts(G,x,y,C.moss.concat(C.g3[3]),3);
 LAMPS.forEach(l=>lamp(G,...l));
 /* keys dropped in the grass */
 for(const[x,y]of[[20,146],[52,131],[73,134]])if(mpd(x,y)>3){for(const[a,b,c]of[[0,0,0],[1,-1,0],[1,1,1],[2,0,1],[3,0,1],[4,0,2],[5,0,1],[5,1,1]])px(G,x+a,y+b,C.gold[c]);}
 return MK.cv(G);}
function fore(){const G=cg();for(const[x,k]of[[3,0],[92,2]]){grave(G,x,166,k);}return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(const[a,b,c]of[[13,0,0],[14,0,0],[12,1,0],[15,1,1],[13,2,1],[14,2,1],[13,3,1],[13,4,2],[14,4,1]])px(G,a,b,C.gold[c]);},
 born:G=>{px(G,16,3,C.gold[0]);px(G,17,4,C.gold[1]);px(G,16,5,C.gold[2]);}});
/* ---- him: his jar scene drawn on the map, one jar cell to one map cell, the wall for the rim ---- */
const RX=54,RW=105,SX=27,HAS=()=>typeof RPR!=='undefined'&&FXS.B_reaper&&FXS.B_reaper.grow;
const YR={Q:1,x0:RX,rim:RW,k:'map'},GP={W,H,P:1,K:1,L:0,R:W,top:RW};
const IDLE=[36,-30,.02],BACK=[43,-37,-.34],CUT=[5,-29,1.12];
const cvs=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c;};let BK0=null,FR0=null;
/* runs f with his scene set up for the map: the wall for the rim, his scythe held in closer so his fist stays on the map */
function as(f){const F=FXS.B_reaper,o={lay2:F.lay2,X1:F.X1,IDLE:F.IDLE,BACK:F.BACK,CUT:F.CUT,MID:F.MID},L=F.L;F.lay2=()=>YR;F.X1=SX;F.IDLE=IDLE;F.BACK=BACK;F.CUT=CUT;if(!F.L)F.L={k:'map',m:new Map()};try{f(F);}finally{Object.assign(F,o);}}
/* the steps of standing behind the wall: what he draws below its top is cut away along the wall's own edge */
const below=c=>{for(let x=0;x<W;x++){const y=mEB(x);c.clearRect(x,y,1,H-y);}};
const GO=1.7,WT=.55; /* the gag's length; how long the player stands there before he moves */
function him(b,t,st){const F0=FXS.B_reaper,ea=MK.ST.ea,go=MK.ST.go,probe=!st||st.cur==null,q=Math.floor(t*12)/12;if(!BK0){BK0=cvs();FR0=cvs();}
 const k=ea>=0?ea-WT:-1,big=k>=0,ct=big&&k<F0.GT?k:null,pp=typeof MPP!=='undefined'&&st&&MPP[st.idx]?MPP[st.idx]:[48,147],gq=Math.floor(go*12+.001)/12,rp=go>=0&&gq<F0.RT?F0.RT-gq:0;
 const s={fm:big?2:1,ct,age:9,p:1,rp,ag:0,fl:go>=0||ea>=0&&k<0?1:0,bk:((q%4.7)+4.7)%4.7<.12?1:-1,di:big&&ct==null&&!rp&&(q%6)<.9?Math.floor((q%6)/.11):-1,dnt:null,p2t:big?9:null,l:{p:1,ph:big?2:1,hx:pp[0],hy:pp[1]}};
 const c=BK0.getContext('2d'),f=FR0.getContext('2d');c.clearRect(0,0,W,H);f.clearRect(0,0,W,H);c.imageSmoothingEnabled=f.imageSmoothingEnabled=false;
 as(F=>{const whole=big&&!(ct!=null&&ct<2.05);if(whole){F.blit(c,F.robe(Math.floor(q*3)%8),YR);if(!F.now(s,q).front)F.blit(c,F.scy(F.now(s,q).q,0),YR);}
  F.body(c,GP,s,q,YR);if(big)below(c);
  if(whole&&!(ct!=null&&ct<2.08)){const up=s.di>=0&&s.di%2===0?s.di>>1:-1,dy=ct!=null?[-16,-9,-3,1][Math.min(4,Math.max(0,Math.floor((ct-2.08)*24)))]||0:0;F.blit(f,F.rh(up,0),YR,0,dy);if(ct==null)F.fr0(f,GP,s,q);}});
 /* the small one stands on the wall; the giant stands behind it, over the terrace and what is on it, his hand and his swing in front */
 b.push({k:'rpb',x:0,y:0,w:W,h:H,cv:BK0,z:big?102:104});if(big)b.push({k:'rpf',x:0,y:0,w:W,h:H,cv:FR0,z:rp?146:113});
 return{k,big,ct,go,probe};}
/* the moon: 0 pale .. 8 black in a ring of light */
const moonF=u=>sp('mn'+u,41,41,G=>{const R=9.5,bx=20.5-(1-Math.min(1,u/6))*20;for(let j=0;j<41;j++)for(let i=0;i<41;i++){const x=i+.5-20.5,y=j+.5-20.5,r=Math.hypot(x,y);if(r<R){if(u>0&&Math.hypot(i+.5-bx,y)<R+.2){px(G,i,j,C.void);continue;}px(G,i,j,r>R-1.2?C.moon[0]:[[-3,-2,2],[3,2,2.4],[-1,5,1.6],[5,-4,1.4]].some(q=>Math.hypot(x-q[0],y-q[1])<q[2])?C.moon[3]:x+y<-3?C.moon[1]:C.moon[2]);}
  else if(u>=6){const o=r-R,g=(u-5)/3,c=o<1.2?'#d2fae6':o<1.2+2.4*g?'#4d9e8f':o<1.2+5*g?'#1f5557':o<1.2+7.5*g&&(i+j)%2?'#123a40':null;if(c)px(G,i,j,c);}else if(r<R+1.6&&(i+j)%2)px(G,i,j,'#1f5557');}});
const FLM=[['.x.','xyx','xyx'],['..x','xyx','xyx'],['x..','xyx','xyx']],CR=[['c...c','.ccc.','..c..'],['.....','ccccc','.c.c.']],CS=['.cc.','ecc.','.ccc','.c..'];
/* ready ahead: his growth and the swing, drawn on nothing a few poses at a time while the shop is open (mpWarm) */
{const J=[];for(let k=0;k<3.4;k+=1/24)J.push([k,-1]);for(let g=0;g<1.25;g+=1/12)J.push([9,g]);MK.ST.L.push(ms=>{if(!HAS())return true;const a=performance.now(),e0=MK.ST.ea,g0=MK.ST.go;while(J.length&&performance.now()-a<ms){const[k,g]=J.shift();MK.ST.ea=WT+k;MK.ST.go=g;him([],k+Math.max(0,g),null);}MK.ST.ea=e0;MK.ST.go=g0;return!J.length;});}
MAPS.reaper={world,fore,sign,go:{dur:GO},
 /* the blade reaps the player: it is gone as the blade passes, its soul goes up */
 pl:()=>MK.ST.go>=.5?{hide:1}:null,
 fx(b,t,P,st){const ea=MK.ST.ea,go=MK.ST.go,k0=ea>=0?ea-WT:-1;
  {const u=k0<0?0:Math.min(8,Math.floor(k0/1.75*8));b.push({k:'mn'+u,x:MX-20,y:MY-20,w:41,h:41,bk:1,cv:moonF(u)});}
  if(!(go>1.05))clouds(b,t,[[0,0,.6,20],[2,3,.8,75]],C.cloud,sp,'rgc');
  /* the vault's keyhole and the lamps breathe on whole cycles */
  {const f=[0,1,2,1][Math.floor(t*2)%4];b.push({k:'kh'+f,x:VX-2,y:VY-12,w:5,h:6,bk:1,cv:sp('kh'+f,5,6,G=>{for(const[a,c]of[[2,1],[2,2],[2,3],[2,4]])px(G,a,c,C.lit[c<3?f?1:2:2+(f?0:1)]);if(f){px(G,1,1,C.lit[2]);px(G,3,1,C.lit[2]);}})});}
  LAMPS.forEach(([x,y],i)=>{const f=(Math.floor(t*7)+i*2)%3,w=(Math.floor(t*3)+i)%3;b.push({k:'gw'+w,x:x-8,y:y-18,w:17,h:17,bk:1,cv:sp('gw'+w,17,17,G=>{for(let j=0;j<17;j++)for(let a=0;a<17;a++){const d=Math.hypot(a-8,j-8);if(d<8.4&&by(a,j)<(8.4-d)/8.4*(.42+w*.06))px(G,a,j,C.lit[3]);}})});b.push({k:'lf'+f,x:x-1,y:y-11,w:3,h:3,z:y+.4,cv:sp('lf'+f,3,3,G=>grid(FLM[f],{x:C.lit[2],y:C.lit[0]},G,0,0))});});
  /* the locks in the dead tree swing, each on its own whole cycle */
  [[74,119,3],[80,117,4],[93,114,5]].forEach(([x,y,l],i)=>{const w=Math.round(Math.sin(t*1.2+i*2)*1);b.push({k:'hl'+l+w,x:x-4,y:y-1,w:9,h:l+9,z:133.2,cv:sp('hl'+l+w,9,l+9,G=>hangLock(G,4+(w||0),1,l))});});
  /* mist along the ground, a cell at a time, wrapping */
  [[60,97,7,.5,0],[70,134,8,.35,40],[50,52,6,.6,70],[56,150,7,.45,15]].forEach(([w,y,h,v,ph],i)=>{const x=drift(t,v,w,ph);b.push({k:'ms'+i,x,y,w,h,bk:1,cv:sp('ms'+i,w,h,G=>{for(let j=0;j<h;j++)for(let a=0;a<w;a++){const e=Math.min(1,Math.min(a,w-1-a)/9),q=e*(1-Math.abs(j-h/2)/(h/2))*(.55+.45*Math.sin(a/w*12+i));if(by(a,j)<q*.3)px(G,a,j,j<h/2?'#6fa8a0':'#4a7f7c');}})});});
  /* grave lights rise from the ground, waver and go out, each on its own cycle, and all go to him as he grows */
  for(let i=0;i<9;i++){const per=4+i%4,u=((t+hs(i,3)*per)%per)/per,x0=[12,46,70,90,30,62,84,20,54][i],y0=[132,120,118,140,64,98,120,100,152][i],x=Math.round(x0+Math.sin(u*9+i)*2.4),y=Math.round(y0-u*17);if(u>.92||mpd(x,y0)<2.4||k0>.6&&y0<106||go>1)continue;const f=u<.12||u>.75?1:0;b.push({k:'wl'+f,x:x-1,y:y-1,w:3,h:4,z:y0,cv:sp('wl'+f,3,4,G=>{if(f){px(G,1,1,C.lit[2]);px(G,1,2,C.lit[3]);}else{px(G,1,0,C.lit[2]);px(G,0,1,C.lit[2]);px(G,2,1,C.lit[2]);px(G,1,1,C.lit[0]);px(G,1,2,C.lit[1]);px(G,1,3,C.lit[3]);}})});}
  /* crows cross the sky and wrap; one sits on a stone until he grows, then goes */
  [[7,20,0],[9,34,60]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),f=Math.floor(t*5+i)%2;b.push({k:'cr'+f,x,y:Math.round(y+Math.sin(t*1.2+i*2)*3),w:5,h:3,bk:1,cv:sp('cr'+f,5,3,G=>grid(CR[f],{c:C.crow},G,0,0))});});
  if(k0<.45)b.push({k:'cs',x:70,y:109,w:4,h:4,z:121.5,cv:sp('cs',4,4,G=>grid(CS,{c:C.crow,e:Math.floor(t)%5?C.eye:C.crow},G,0,0))});else if(k0<2.2){const u=k0-.45,f=Math.floor(t*10)%2;b.push({k:'cr'+f,x:Math.round(70-u*52),y:Math.round(109-u*48),w:5,h:3,cv:sp('cr'+f,5,3,G=>grid(CR[f],{c:C.crow},G,0,0)),z:150});}
  if(!HAS())return;const o=him(b,t,st);
  /* the ground jumps where his staff and his hand land: dust along the wall */
  if(o.ct!=null)for(const[T0,x,n]of[[.44,95,5],[2.2,23,9]]){const u=(o.ct-T0)/.5;if(u>0&&u<1)for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2;b.push({k:'du',x:Math.round(x+a*(4+u*12)),y:Math.round(RW-1-Math.sin(u*Math.PI)*(3+3*hs(i,1))),w:2,h:1,z:200,cv:sp('du',2,1,G=>{px(G,0,0,C.path[0]);px(G,1,0,C.path[2]);})});}}
  if(!(go>=0))return;
  /* Start jar: the pale cut where the player stood, its soul up into his lock, then the dark closes in from the edges */
  if(go>=.48&&go<.78){const u=(go-.48)/.3;b.push({k:'ct'+Math.floor(u*6),x:22,y:116,w:52,h:44,z:300,cv:sp('ct'+Math.floor(u*6),52,44,G=>{for(let i=0;i<52;i++){const v=i/51,th=Math.round((3.6-Math.floor(u*6)*.6)*(1-Math.pow(v*2-1,2))),y=8+v*30-Math.sin(v*Math.PI)*5;for(let d=0;d<th;d++)px(G,i,y+d-th/2,d===Math.floor(th/2)?'#ffffff':C.lit[1]);}})});}
  if(go>=.55&&go<1.4){const u=(go-.55)/.8,e=u*u*(3-2*u),x=Math.round(48+(RX-48)*e+Math.sin(u*9)*3*(1-u)),y=Math.round(140+(RW-9-140)*e);as(F=>{const q=F.soul(0,Math.floor(go*10)%4,0);if(q)b.push({k:'so',x:x+q.ax,y:y+q.ay,w:q.w,h:q.h,z:301,cv:q.cv});});}
  if(go>=1.1){const n=Math.min(8,Math.floor((go-1.1)/.48*9));b.push({k:'dk'+n,x:0,y:0,w:W,h:H,z:400,cv:sp('dk'+n,W,H,G=>{const R=115-n*14.5;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x-RX,(y-RW+48)*.92)-R;if(d>10||d>-6&&by(x,y)<(d+6)/16)px(G,x,y,C.void);}})});}}};
};
