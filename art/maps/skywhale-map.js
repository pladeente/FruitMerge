/* ---------- The Sky Whale's map (art/maps/skywhale-map.js, 19 Dec 2026): Above the Clouds at Dawn.
 A mountaintop meadow high above a sea of cloud, the sun just coming up out of it on the left, the last stars going out, two far snow peaks
 poking through on the right. The top terrace is the summit: prayer flags on a rope between two poles, a stone cairn, wind-bent pines,
 a kite on a long string. The middle terrace has an old stone windmill turning in the wind and a cluster of fruit balloons tied to posts.
 The floor has a brass telescope on a tripod pointed up at the sky, and a striped hot-air balloon moored to two stakes.
 The whale (skywhale.js parts, all composed and shrunk to half size as one sprite per pose) lies under the cloud sea on the walk:
 all you see is its little island, the moss, the shrine and the tree, sitting on the clouds out on the horizon.
 At the boss stop it surfaces: the island lifts, the clouds part round the whale's back, it blows, and then it idles on a whole 8 s loop
 (tail and fin on a slow stroke, a blow, a blink, a song that sends teal rings out from its mouth and lifts the fruit balloons on their strings).
 Requires map-kit.js, nb-kit.js, skywhale.js and nbmap.js. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,terraces,wall,lane,signs,clouds,rock,bush}=MK;
const S=SWH.C,C={
 sky:['#26193e','#33204e','#45285e','#5a3070','#72407e','#8e5088','#ac6490','#c87a96','#e0929a','#f0ac9c','#f8c8a4','#ffdcae'],
 star:['#f0e4ff','#b8a4e0'],sun:['#fffce0','#fff0a0','#ffd870','#f8b058','#e88a48'],
 cl:S.cl,pk:['#f8e4e8','#d8b4c8','#a88aac','#7a6290','#5a4874'],
 g1:['#b4cc7a','#98b868','#7ea258','#668a48','#50723a'],g2:['#a8c870','#8eb460','#769e50','#5e8642','#4a6e36'],g3:['#a0c468','#86b058','#6e9a4a','#58843e','#446c32'],
 st:['#e4d8d4','#bcb0b4','#958a96','#6e6474','#4c4454'],wd:['#d4a070','#ac7a4c','#845a36','#5e3e24','#3e2616'],
 path:['#ead4b4','#d4b898','#b89a80','#9a7e6a','#7a6252'],
 fl:{b:['#4a7ae0','#2e56b0'],w:['#f4f0f0','#c8c4cc'],r:['#e84848','#b02c34'],g:['#48b060','#2e8444'],y:['#f8d040','#c8a028']},
 brass:['#fff0a0','#f0c850','#c89430','#966a20','#644414'],
 env:['#f05a5a','#c83a48','#8e2638'],cream:['#fff4dc','#f0d8b0','#c8a882'],
 bal:[['#ff8a8a','#e85060','#b02c44'],['#ffbe78','#f89238','#c06420'],['#c8a0f0','#9a68d0','#6a3ea0'],['#fff090','#f0d040','#b8962a'],['#b8f088','#78c850','#4a8e34']],
 leaf:['#c8f08a','#8ad46a','#4aaa4a','#2a7a3a','#1a4a2a'],k:'#1a1428'};
const sp=sprs(),R=.5,WX=31,WY=22,MOUTH=[50,4],BH=[30,Math.round(SWH.TOPY(30))];
/* the top of the near cloud bank: the whale is cut away under it, so it rises out of the clouds */
const PUF=[];for(let x=-4,i=0;x<W+6;i++){const r=3+hs(i,41)*3.2;PUF.push([x+r*.7,r]);x+=Math.round(r*1.15+1);}
const CL=x=>{let t=99;for(const[cx,r]of PUF){const d=x+.5-cx;if(Math.abs(d)<r){const y=mT(x)-3.2-Math.sqrt(r*r-d*d)*.55;if(y<t)t=y;}}return Math.round(Math.min(t,mT(x)-2));};
/* -------- still world -------- */
/* a band of cloud: puffs along a crest, lit peach on top, violet underneath */
function band(G,top,y1,L,sd){for(let x=0;x<W;x++){const t=top(x);for(let y=t;y<=y1(x);y++){const j=y-t,f=hs(x>>1,y+sd);px(G,x,y,j===0?L[0]:j===1?(f>.4?L[0]:L[1]):j<4?(f>.7?L[1]:L[2]):f>.8?L[2]:L[3]);}}}
function sea(G){/* far bank, mid bank, then the near bank down to the meadow's edge */
 const ftop=x=>Math.round(19-Math.sin(x/7+1)*1.2-Math.sin(x/3.1)*.8-(x>78?2:0)),mtop=x=>Math.round(22.5-Math.sin(x/5+2)*1.4-Math.sin(x/2.3+1)*.6);
 band(G,ftop,x=>mT(x)+1,[C.cl[3],C.cl[2],C.cl[1],C.cl[1]],3);band(G,mtop,x=>mT(x)+1,[C.cl[4],C.cl[3],C.cl[2],C.cl[1]],5);
 band(G,CL,x=>mT(x)+1,[C.cl[5],C.cl[4],C.cl[3],C.cl[2]],7);
 /* the shadow under each near puff on the left side away from the sun is not needed; the light comes low from the left, so the near crests are white */}
function peaks(G){/* two far summits on the right, snow on top, violet in shadow on the left faces */
 for(const[cx,top,w]of[[86,8,11],[94,12,8]]){for(let x=cx-w;x<=cx+w;x++){if(x<0||x>=W)continue;const u=Math.abs(x-cx)/w,t=Math.round(top+u*u*0+u*12+(hs(x,7)-.5));for(let y=t;y<24;y++){const sn=y<top+4+hs(x,y)*2,rt=x>cx;px(G,x,y,sn?(rt?C.pk[0]:C.pk[1]):rt?C.pk[2]:y%3===0&&hs(x,y)>.6?C.pk[2]:C.pk[3]);}if(x===cx-w||x===cx+w)continue;}
  for(let x=cx-w;x<=cx+w;x++){if(x<0||x>=W)continue;const u=Math.abs(x-cx)/w,t=Math.round(top+u*12+(hs(x,7)-.5));px(G,x,t-1,C.pk[4]);}}}
function sun(G){/* the sun, half up out of the cloud sea: a disc of rings, its lower half hidden by the banks drawn after it */
 const X=9,Y=20;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i+.5,j+.5);if(d>6)continue;px(G,X+i,Y+j,d<2.5?C.sun[0]:d<4?C.sun[1]:d<5.2?C.sun[2]:C.sun[3]);}}
/* a wind-bent pine: a trunk leaning left and flat tiers of needles swept to the left */
function pine(G,x,y,h){/* the trunk: two cells wide at the foot, leaning away from the wind, then one cell to the top */
 const lx=j=>Math.round(-j*j/(h*3.4));ob(G);const id=G.n;for(let j=0;j<h;j++){px(G,x+lx(j),y-j,C.wd[3]);if(j<h*.45)px(G,x+lx(j)+1,y-j,C.wd[2]);}px(G,x-1,y,C.wd[3]);px(G,x+2,y,C.wd[3]);ol(G,id);
 /* three flat tiers of needles, all swept to the left, light on top and dark underneath, with the trunk showing between them */
 for(let k=0;k<3;k++){ob(G);const id2=G.n,j=Math.round(h*.42+k*h*.24),cx=x+lx(j),L=Math.round((3-k)*2.2+2),Rr=Math.round((3-k)*.9+1);
  for(let i=-L;i<=Rr;i++){const e=i===-L||i===Rr,yy=y-j+(i<-L+2?1:0);px(G,cx+i,yy,e?C.leaf[2]:C.leaf[1]);px(G,cx+i,yy+1,C.leaf[3]);if(!e&&i>-L+1&&i<Rr)px(G,cx+i,yy-1,i%3===0?C.leaf[0]:C.leaf[1]);}ol(G,id2);}}
/* the cairn: flat stones stacked, smaller to the top */
function cairn(G,x,y){/* rounded flat stones stacked by walkers, smaller to the top, each a little off true */for(const[dx,dy,rx,ry]of[[0,-1,5.2,1.6],[-1,-3.6,4.2,1.5],[1,-6,3.4,1.4],[0,-8.2,2.5,1.2],[0,-10,1.5,1]]){ob(G);ball(G,x+dx,y+dy,rx,ry,[C.st[0],C.st[1],C.st[2],C.st[3]]);ol(G);}}
/* the prayer flags' two poles; the flags themselves flutter in fx */
const FP=[[3,46],[23,44]],FL=k=>{const[a,b]=FP,u=k/9;return[Math.round(a[0]+(b[0]-a[0])*u),Math.round(a[1]-11+(b[1]-a[1])*u+Math.sin(u*Math.PI)*3)];};
function poles(G){for(const[x,y]of FP){ob(G);for(let j=0;j<12;j++)px(G,x,y-j,j===11?C.wd[0]:C.wd[2]);ol(G);}
 /* the rope sagging between them */for(let k=0;k<=20;k++){const u=k/20,x=Math.round(FP[0][0]+(FP[1][0]-FP[0][0])*u),y=Math.round(FP[0][1]-11+(FP[1][1]-FP[0][1])*u+Math.sin(u*Math.PI)*3);px(G,x,y,C.wd[3]);}}
/* the kite's stake and string: the kite itself flies in fx */
const KS=[86,41],KT=[90,13];
function kiteLine(G){ob(G);px(G,KS[0],KS[1],C.wd[3]);px(G,KS[0],KS[1]-1,C.wd[2]);px(G,KS[0],KS[1]-2,C.wd[1]);px(G,KS[0]+1,KS[1]-1,C.cream[1]);ol(G);
 for(let k=0;k<=34;k++){const u=k/34,x=Math.round(KS[0]+(KT[0]-KS[0])*u+Math.sin(u*Math.PI)*2.2),y=Math.round(KS[1]-2+(KT[1]-KS[1]+2)*u);if(y<mT(x)-1&&y>CL(x))continue;px(G,x,y,'#f4ece4');}}
/* the windmill: a stone tower tapering up, a wooden cap, a door and a window; the sails turn in fx */
const MX=81,MY=100;
function windmill(G){ob(G);for(let j=0;j<18;j++){const w=Math.round(5-j*.13);for(let i=-w;i<=w;i++){const x=MX+i,y=MY-j;px(G,x,y,i<=-w+1?C.st[1]:i>=w-1?C.st[3]:(j%3===0&&((i+j)&3)===0)?C.st[3]:C.st[2]);}}
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)px(G,MX+i,MY-j,j===2&&i!==0?C.st[3]:C.wd[3]);px(G,MX+2,MY-10,C.wd[4]);px(G,MX+2,MY-11,'#ffd870');ol(G);
 ob(G);for(let j=0;j<5;j++){const w=j<1?2:j<2?4:5;for(let i=-w;i<=w;i++)px(G,MX+i,MY-18-4+j,j===0?C.wd[0]:i<0?C.wd[1]:C.wd[2]);}ol(G);}
/* the balloon posts and the telescope */
const BP=[[6,98],[17,96]];
function posts(G){for(const[x,y]of BP){ob(G);for(let j=0;j<5;j++)px(G,x,y-j,j===4?C.wd[0]:C.wd[2]);px(G,x+1,y-3,C.wd[3]);ol(G);}}
function telescope(G){const X=13,Y=152;ob(G);/* three tripod legs */for(const[dx]of[[-4],[0],[4]])for(let j=0;j<8;j++)px(G,X+Math.round(dx*j/8),Y-8+j,dx===0?C.wd[3]:C.wd[2]);ol(G);
 ob(G);/* the tube, pointing up and to the right at the sky: a stepped barrel, wider at the eyepiece end... no, wider at the far end */
 for(let k=0;k<13;k++){const x=X-5+k,y=Y-9-Math.round(k*.62),r=k<3?0:k<9?1:1;for(let j=-r;j<=r+ (k>9?1:0);j++)px(G,x,y+j,j<0?C.brass[1]:j===0?C.brass[2]:C.brass[3]);if(k===8)for(let j=-1;j<=1;j++)px(G,x,y+j,C.brass[4]);}
 px(G,X-6,Y-8,C.k);px(G,X-6,Y-9,C.brass[3]);ol(G);ob(G);px(G,X+7,Y-17,'#bfe8ff');px(G,X+7,Y-16,'#6ab0e0');px(G,X+8,Y-17,'#6ab0e0');ol(G);}
/* the hot-air balloon's two stakes (the balloon bobs in fx) */
const HB=[80,122],HS=[[67,152],[93,150]];
function stakes(G){for(const[x,y]of HS){ob(G);for(let j=0;j<3;j++)px(G,x,y-j,C.wd[j===2?1:2]);ol(G);}}
const world=function(){const G=cg();sky(G,C.sky,{pw:1.15,lr:22,lx:9,ly:20,la:3});
 /* the last stars, high up and faint */for(const[x,y,k]of[[30,3,0],[44,7,1],[62,2,0],[73,9,1],[55,12,1],[37,14,1],[84,4,0],[20,6,1],[6,3,1]])px(G,x,y,C.star[k]);
 sun(G);peaks(G);sea(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:7,tint:(x,y,z,col,v,d)=>{
  /* alpine flowers: blue gentians on the summit and white edelweiss on the floor */
  if(z===1&&hs(x>>1,(y>>1)+9)>.94&&(x<20||x>60))return(x+y)%2?'#4a6ae0':'#7a9af0';
  if(z===3&&hs(x>>1,(y>>1)+23)>.95&&x>30&&x<70)return(x+y)%2?'#f8d040':'#ffffff';
  if(z===5&&hs(x>>1,(y>>1)+50)>.95&&(x<22||x>58))return(x+y)%3?'#ffffff':'#f8e8a0';return null;}});
 wall(G,2,C.st,{st:'stone',moss:[C.g1[2],C.g1[3]]});wall(G,4,C.st,{st:'stone',moss:[C.g2[2],C.g2[3]]});
 lane(G,{p:C.path,f:C.st,st:'cobble'});
 /* the summit */poles(G);cairn(G,75,54);pine(G,89,57,13);pine(G,70,44,10);rock(G,12,56,3,2,C.st);rock(G,60,52,2,1,C.st);kiteLine(G);
 /* the middle terrace */windmill(G);posts(G);rock(G,50,100,3,2,C.st);
 /* the floor */telescope(G);stakes(G);rock(G,6,136,4,3,C.st);rock(G,90,158,3,2,C.st);
 return MK.cv(G);};
const fore=function(){const G=cg();const tuft=(cx,w,h,sd)=>{ob(G);for(let i=-w;i<=w;i++){const x=cx+i,u=Math.abs(i)/(w+1),hh=Math.max(1,Math.round(h*(1-u*u)*(.75+hs(x,sd)*.4)));
   for(let j=0;j<hh;j++)px(G,x,159-j,j>=hh-1?C.g3[0]:j>hh*.55?C.g3[1]:j>hh*.25?C.g3[2]:C.g3[3]);if(hh>3&&hs(x,sd+3)>.55)px(G,x+(i<0?-1:1),160-hh,C.g3[0]);}ol(G,G.n,C.g3[4]);};
 tuft(2,4,7,1);tuft(9,2,4,2);tuft(93,4,6,3);
 /* an edelweiss in the left clump */ob(G);for(let y=149;y<154;y++)px(G,4,y,C.g3[2]);for(const[i,j]of[[0,-1],[-1,0],[1,0],[0,1]])px(G,4+i,147+j,'#ffffff');px(G,4,147,'#f8e080');ol(G,G.n,'#8a8478');
 return MK.cv(G);};
const sign=signs({post:C.wd,board:C.wd,cloth:[C.cl[5],C.cl[4],C.cl[3],C.cl[2]],orn:G=>{px(G,1,1,C.fl.b[0]);px(G,2,1,C.fl.w[0]);px(G,1,2,C.fl.r[0]);px(G,2,2,C.fl.g[0]);},born:G=>{for(let k=0;k<4;k++)px(G,14,3+k,k<3?C.wd[2]:C.fl.y[0]);}});
/* -------- live parts -------- */
/* the whale: tail, body, fin and island composed at the jar's own offsets, then shrunk to half size as one sprite, once per pose */
/* tl: the tail hangs that many cells lower while the whale is still under the clouds, so its flukes stay hidden till it surfaces */
const whale=(cyc,eye,jaw,lf,wf,tl=0)=>NBM.mem('sw|'+cyc+eye+jaw+lf+wf+'|'+tl,()=>{const fp=[0,1,2,1][cyc],tp=[1,2,1,0][cyc];
 return NBM.shrink(NBM.comp([[SWH.tail(tp),-28,1+tl],[SWH.body({eye,jaw}),0,0],[SWH.fin(fp),16,7],[SWH.isle({crumb:0,lf,wf}),4,-13]]),R,{dw:1.2});});
const spout=f=>NBM.mem('ss|'+f,()=>NBM.shrink(NBM.comp([[SWH.spout(f),0,0]]),R,{dw:1.2}));
/* the whale's pose for a moment: idle(q) on a whole 8 s loop at 6 frames a second */
function idle(q){const s=q/6;const sing=s>=3.5&&s<5.5;return{cyc:Math.floor(s)%4,eye:s>=7&&s<7.17?'closed':sing?'glow':'open',jaw:sing?(s<3.67||s>=5.33?1:2):0,lf:Math.floor(s*2)%2,wf:q%3,bob:Math.round(Math.sin(s/8*Math.PI*2)),sp:s<1?Math.floor(q%6):-1,sing:sing?s-3.5:-1};}
/* the walk: only the island shows, the whale lies 9 rows down under the cloud tops; the surfacing at the boss stop takes it up over 2 s */
const DEEP=12;
function wake(ea){const u=Math.max(0,Math.min(1,(ea-.6)/2)),e=1-Math.pow(1-u,2.2);return{cyc:ea<.6?1:Math.floor(ea+1)%4,eye:ea<2?'closed':'open',jaw:0,lf:Math.floor(ea*2)%2,wf:Math.floor(ea*6)%3,dy:Math.round(DEEP*(1-e)),tl:0,sp:ea>=2.6&&ea<3.6?Math.floor((ea-2.6)*6):-1};}
/* a puff of cloud the whale pushes up as it breaks the surface: 5x3, three frames, lit on top */
const PF=[['.aab.','abbcb','.ccc.'],['.ab..','abbc.','.cc..'],['..a..','.bb..','.....']];
const puff=f=>sp('swpf'+f,5,3,G=>grid(PF[f],{a:C.cl[5],b:C.cl[4],c:C.cl[3]},G,0,0));
/* the prayer flags: nine on the rope, five colours in order, two flutter frames each */
const flag=(k,f)=>sp('swfl'+k+f,3,4,G=>{const P=C.fl['bwrgy'[k%5]];ob(G);const rows=f?['aa.','aab','ab.','b..']:['aaa','aab','abb','.b.'];grid(rows,{a:P[0],b:P[1]},G,0,0);ol(G);});
/* the kite: a diamond with a cross spar and a ribbon tail that waves */
const kite=f=>sp('swkt'+f,9,14,G=>{ob(G);grid(['....a....','...aab...','..aaabb..','.aaacbbb.','aaacccbbb','.dddcfff.','..ddcff..','...dcf...','....c....'],{a:'#f05a5a',b:'#c83a48',c:'#5e3e24',d:'#f8d040',f:'#c8a028'},G,0,0);ol(G);
 const T=f?[[4,9],[5,10],[5,11],[4,12],[3,13]]:[[4,9],[3,10],[3,11],[4,12],[5,13]];T.forEach(([x,y],i)=>px(G,x,y,i%2?'#4a7ae0':'#f4f0f0'));});
/* the windmill's sails: four lattice sails drawn at 0, 30 and 60 degrees (a quarter turn repeats), turning a step every 1/3 s */
const SR=10;
const sails=f=>sp('swsl'+f,SR*2+5,SR*2+5,G=>{const c=SR+2,a0=f*Math.PI/6;
 for(let k=0;k<4;k++){const a=a0+k*Math.PI/2,ca=Math.cos(a),sa=Math.sin(a),nx=-sa,ny=ca;ob(G);
  for(let r=2;r<=SR;r++){const x=c+ca*r,y=c+sa*r;px(G,Math.round(x),Math.round(y),C.wd[2]);for(let w=1;w<=3;w++){const X=Math.round(x+nx*w),Y=Math.round(y+ny*w);px(G,X,Y,(r%3===0||w===3)?C.wd[1]:C.cream[r%2?0:1]);}}ol(G);}
 ob(G);px(G,c,c,C.wd[3]);px(G,c+1,c,C.wd[4]);px(G,c,c+1,C.wd[4]);px(G,c+1,c+1,C.wd[3]);ol(G);});
/* a fruit balloon: the fruit's colour washed pale, a shine, a leaf on top, a knot under it */
const fball=k=>sp('swbl'+k,7,9,G=>{const P=C.bal[k];ob(G);ball(G,3,4,3,3.3,[P[0],P[0],P[1],P[2]]);ol(G);px(G,1,2,'#ffffff');px(G,2,1,'#ffffff');
 ob(G);px(G,3,8,P[2]);px(G,2,8,P[2]);px(G,4,8,P[2]);ol(G);ob(G);px(G,4,0,C.leaf[1]);px(G,5,0,C.leaf[2]);ol(G);});
/* where each balloon floats (its post, its height, its sway phase) */
const BL=[[0,0,-12,0],[0,1,-17,.3],[1,2,-14,.6],[1,3,-19,.15],[0,4,-22,.45]];
/* the hot-air balloon: a striped envelope, a skirt, ropes down to a wicker basket */
const hab=()=>sp('swhab',23,30,G=>{const cx=11;ob(G);for(let j=0;j<21;j++){const yy=j-10,w=j<14?Math.sqrt(Math.max(0,1-Math.pow((j-10)/10.5,2)))*11:Math.max(3,11*(1-(j-13)/10)+.5);for(let i=-Math.round(w);i<=Math.round(w);i++){const g=Math.floor((i/(w+.01)+1)*3.5),st=g%2,lit=i<-w*.35?0:i>w*.45?2:1;px(G,cx+i,j+1,st?C.cream[lit]:C.env[lit]);}}ol(G);
 ob(G);for(let i=-3;i<=3;i++){px(G,cx+i,22,C.env[2]);}ol(G);
 for(const i of[-3,3])for(let j=23;j<25;j++)px(G,cx+(i<0?-2:2),j,C.wd[3]);
 ob(G);rect(G,cx-3,25,7,4,(i,j)=>j===0?C.wd[0]:(i+j)%2?C.wd[1]:C.wd[2]);ol(G);});
MAPS.skywhale={world,fore,sign,
 fx(b,t,P,st){const q6=Math.floor(t*6);
  /* the far clouds drift behind the whale */const n0=b.length;clouds(b,t,[[0,5,.3,20],[2,10,-.25,60],[1,15,.2,5]],[C.cl[5],C.cl[4],C.cl[3],C.cl[2]],sp,'swc');for(let i=n0;i<b.length;i++)b[i].bk=1;
  /* two birds far off over the cloud sea */for(const[ph,y]of[[0,8],[.4,12]]){const u=((t/30+ph)%1),x=Math.round(-4+u*104),up=Math.floor(t*3+ph*7)%2;b.push({k:'swbd'+y,x,y:y+(up?0:1),w:3,h:2,bk:1,cv:sp('swbd'+up,3,2,G=>{if(up){px(G,0,0,'#3a2448');px(G,2,0,'#3a2448');px(G,1,1,'#3a2448');}else{px(G,0,1,'#3a2448');px(G,1,0,'#3a2448');px(G,2,1,'#3a2448');}})});}
  /* the whale */
  const ea=MK.ST.ea,on=ea>=0;let w;
  if(!on){w=wake(0);if(st&&st.cur>=1){const n=MAPS.skywhale.wn=(MAPS.skywhale.wn||0)+1;if(n<=48){const I=idle(n-1);whale(I.cyc,I.eye,I.jaw,I.lf,I.wf);if(I.sp>=0)spout(I.sp);}else if(n<=72){const K=wake(.6+(n-49)/12*2);whale(K.cyc,K.eye,K.jaw,K.lf,K.wf,K.dy*2);}}}
  else if(ea<3.6)w=wake(ea);else{const I=idle(Math.floor((ea-3.6)*6)%48);w=Object.assign(I,{dy:I.bob});}
  if(!on)w.wf=q6%3;
  w.tl=Math.max(0,w.dy)*2;const wc=whale(w.cyc,w.eye,w.jaw,w.lf,w.wf,w.tl),ws=NBM.spr('swh',wc,WX,WY+w.dy,{z:1});b.push(NBM.clipS(ws,CL,'swh'));
  /* its blow, straight up from the blowhole */
  if(w.sp>=0){const s=spout(w.sp),o=NBM.spr('sws',s,Math.round(WX+BH[0]*R),Math.round(WY+w.dy+BH[1]*R),{z:1.1});b.push(o);}
  /* the clouds part as it surfaces: puffs thrown up along its back, falling away */
  if(on&&ea>=.6&&ea<3.2){for(let k=0;k<6;k++){const u=(ea-.6-k*.25);if(u<0||u>=.9)continue;const x=WX-18+k*7+Math.round(hs(k,5)*3),f=Math.min(2,Math.floor(u/.3));b.push({k:'swpf'+k,x,y:CL(x+2)-2-Math.round(u*3),w:5,h:3,z:1.2,cv:puff(f)});}}
  /* the song: three teal rings go out from its mouth, each a right-facing arc, dithered thin as it grows */
  if(on&&w.sing>=0){const mx=Math.round(WX+MOUTH[0]*R),my=Math.round(WY+w.dy+MOUTH[1]*R);for(let k=0;k<3;k++){const u=w.sing-k*.5;if(u<0||u>=1.2)continue;const r=2+Math.floor(u*6)*2,ky='swrg'+r;
    b.push({k:'swrg'+k,x:mx,y:my-r,w:r+1,h:r*2+1,z:1.3,cv:sp(ky,r+1,r*2+1,G=>{for(let a=-50;a<=50;a+=4){const A=a*Math.PI/180,x=Math.round(Math.cos(A)*r),y=Math.round(r+Math.sin(A)*r);if(y>=r+3)continue;px(G,x,y,r<8?'#a8fff0':'#3ac8b0');if(r<8)px(G,Math.max(0,x-1),y,'#3ac8b0');}})});}}
  /* the prayer flags flutter, each on its own beat */
  for(let k=1;k<=8;k++){const[x,y]=FL(k),f=(Math.floor(t*4)+k)%3===0?1:0;b.push({k:'swfl'+k,x:x-1,y:y+1,w:3,h:4,z:47,cv:flag(k,f)});}
  /* the kite bobs on the wind */{const f=Math.floor(t*3)%2,dy=Math.round(Math.sin(t*1.3));b.push({k:'swkt',x:KT[0]-4,y:KT[1]-8+dy,w:9,h:14,bk:1,cv:kite(f)});}
  /* the windmill's sails */{const f=Math.floor(t*3)%3,s=sails(f);b.push({k:'swsl',x:MX-SR-2,y:MY-20-SR-2,w:s.width||SR*2+5,h:SR*2+5,z:MY+.5,cv:s});}
  /* the fruit balloons on their strings: each sways on its own 4 s cycle; when the whale sings they pull up two rows */
  const lift=on&&w.sing>=0?(w.sing<.3||w.sing>1.7?1:2):0;
  for(const[pi,k,h,ph]of BL){const[px0,py0]=BP[pi],sw=Math.round(Math.sin((t/4+ph)*Math.PI*2)*1.3),bx=px0+sw+(k%2?2:-2),by0=py0+h-lift;
   b.push({k:'swbl'+k,x:bx-3,y:by0-9,w:7,h:9,z:py0+.2,cv:fball(k)});
   const L=py0-4-by0,kk='swst'+k+'|'+(bx-px0)+'|'+L;b.push({k:'swst'+k,x:Math.min(px0,bx),y:by0,w:Math.abs(bx-px0)+1,h:L+1,z:py0+.1,cv:sp(kk,Math.abs(bx-px0)+1,L+1,G=>{for(let j=0;j<=L;j++){const u=j/L,x=Math.round((bx-Math.min(px0,bx))*(1-u)+(px0-Math.min(px0,bx))*u+Math.sin(u*Math.PI)*(k%2?1:-1)*.6);px(G,Math.max(0,Math.min(Math.abs(bx-px0),x)),j,'#f4ece4');}})});}
  /* the hot-air balloon bobs a row on an 8 s cycle; its two tether ropes go taut down to the stakes */
  {const dy=Math.floor(t/2)%4===1?-1:Math.floor(t/2)%4===3?1:0,hx=HB[0]-11,hy=HB[1]-15+dy;b.push({k:'swhab',x:hx,y:hy,w:23,h:30,z:HB[1]+14,cv:hab()});
   for(const[i,[sx,sy]]of HS.entries()){const ax=hx+11+(i?3:-3),ay=hy+28,kk='swtr'+i+dy;const x0=Math.min(ax,sx),y0=Math.min(ay,sy-2),ww=Math.abs(ax-sx)+1,hh=Math.abs(ay-(sy-2))+1;
    b.push({k:'swtr'+i,x:x0,y:y0,w:ww,h:hh,z:sy+.1,cv:sp(kk,ww,hh,G=>{const n=Math.max(ww,hh);for(let k=0;k<=n;k++){const u=k/n;px(G,Math.round(ax-x0+(sx-ax)*u),Math.round(ay-y0+(sy-2-ay)*u),'#d8c8a8');}})});}}
 }};
})();
