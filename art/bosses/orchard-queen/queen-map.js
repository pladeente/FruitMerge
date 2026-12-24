/* ---------- The Orchard Queen's map with her new head as War (25 Dec 2026). The world, trunk, branches, lanterns, leaves and robin are the game's own (mapset.js, MPF.queen, v1.212.1), unchanged but for one lantern moved off the jar 2 sign (LANT, 18,72 to 36,75): only her face is new.
 Her head is drawn from her jar parts (OQN, orchard-queen.js) at 7/10 of its jar size with NBM.shrink, the way the game puts its other giants on their maps. Needs orchard-queen.js and NBM. ---------- */
MPF.queen=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,shroom,bush,drift}=MK;
const C={sky:['#2a1e34','#3a2438','#4c2c3a','#62343a','#7a3e38','#924a36','#a85a34','#bc6c34','#cc8038'],
 cloud:['#e0905a','#c0704a','#9a5640','#744236'],far:['#4a2e30','#3c2428','#2e1c20'],
 g1:['#8a7a3a','#7e6e34','#72622e','#665628','#5a4a22'],g2:['#7e6e34','#72622e','#665628','#5a4a22','#4e3e1c'],g3:['#72622e','#665628','#5a4a22','#4e3e1c','#423418'],
 stone:['#9a9480','#827c6a','#6a6456','#524e42','#3c3830'],moss:['#7a9a3a','#5a7a2a'],path:['#c8a878','#b49466','#9c7e56','#846a48','#6a543a'],
 bark:['#7a5a3e','#644830','#4e3824','#382818','#24180e'],leaf:['#c86a2a','#e0942e','#a84a20','#f0c040'],crown:['#6a8a3a','#567430','#425e26','#30461c'],
 apple:['#e03c3c','#a02424','#ffb0a0'],lant:['#fff0b0','#ffc84a','#c8802a'],glow:['#5a3a1e','#4a3018'],cap:['#c83a2a','#a02a1e','#fff0e0'],stem:['#e8e0d0'],
 fly:['#fff6a0','#d8c860'],robin:['#5a3a2a','#e0602a','#2a1a12'],cloth:['#c2410c','#a3360a','#842b08','#642006']};
const sp=sprs();
/* a gnarled orchard tree: a twisting trunk, a round crown with apples */
function tree(G,x,y,h,r){ob(G);rope(G,[[x,y,1.6],[x-1,y-h*.4,1.2],[x+1,y-h*.75,1],[x,y-h,.8]],C.bark);rope(G,[[x,y-h*.6,.6],[x+r*.7,y-h-1,.4]],C.bark);rope(G,[[x,y-h*.7,.6],[x-r*.7,y-h,.4]],C.bark);ol(G);
 ob(G);for(let k=0;k<5;k++)ball(G,x+(k-2)*r*.45,y-h-r*.5-(k%2)*r*.35,r*.55,r*.45,[C.crown[0],C.crown[1],C.crown[2],C.crown[3]]);ol(G);
 for(let k=0;k<6;k++){const X=Math.round(x+(hs(x,k)-.5)*r*1.8),Y=Math.round(y-h-r*.4+(hs(k,x)-.5)*r*.8);px(G,X,Y,C.apple[0]);px(G,X+1,Y,C.apple[1]);px(G,X,Y-1,C.apple[2]);}}
/* a drift of fallen leaves */
function leaves(G,x,y,w){for(let i=0;i<w;i++)for(let j=0;j<2;j++)if(hs(x+i,y+j)>.45&&mpd(x+i,y+j)>2.6)px(G,x+i,y+j,C.leaf[(i+j*2)%4]);}
/* the Queen's trunk and roots under her face, and her branch arms reaching out along the floor */
/* her trunk stands on the ground behind the boss stop (18 Dec, the user's second review: it used to run on to the map's foot, so it hid the player standing on it); its roots flare out on the floor */
function queenTree(G){ob(G);for(let y=122;y<=143;y++){const u=(y-122)/21,w=Math.round(6+u*u*u*11);for(let i=-w;i<=w;i++){const X=48+i;const e=Math.abs(i)/w;px(G,X,y,e>.9?C.bark[3]:(i+Math.floor(y/3))%7===0?C.bark[3]:i<-w*.3?C.bark[1]:i>w*.4?C.bark[3]:C.bark[2]);}}
 for(const[x0,d]of[[38,-1],[58,1],[44,-1],[52,1]])rope(G,[[x0,142,1.1],[x0+d*5,144,.7],[x0+d*9,145,.4]],C.bark);ol(G);
 ob(G);rope(G,[[42,130,2.2],[28,126,1.7],[14,118,1.2],[5,108,.8],[2,102,.5]],C.bark);rope(G,[[54,130,2.2],[68,126,1.7],[82,118,1.2],[91,108,.8],[94,102,.5]],C.bark);ol(G);
 ob(G);[[3,100],[93,100],[15,114],[81,114]].forEach(([x,y])=>ball(G,x,y,4,3,[C.crown[0],C.crown[1],C.crown[2],C.crown[3]]));ol(G);
 for(const[x,y]of[[5,102],[91,102],[15,116],[79,115]]){px(G,x,y,C.apple[0]);px(G,x+1,y,C.apple[1]);px(G,x,y-1,C.apple[2]);}}
const LANT=[[30,30],[72,38],[36,75],[90,74]];
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:48,ly:30,lr:44,la:1.4});
 ridge(G,x=>4+vn(x/5,2)*5+(hs(Math.floor(x/4),1)>.7?2:0),C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:4,tint:(x,y,z,col,v,d)=>hs(x,y)>.975&&mpd(x,y)>3?C.leaf[(x+y)%3]:null});
 wall(G,2,C.stone,{st:'stone',moss:C.moss});wall(G,4,C.stone,{st:'stone',moss:C.moss});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace: orchard trees with lanterns strung between them */
 tree(G,23,41,10,8);tree(G,74,50,12,9);tree(G,90,54,8,6);leaves(G,60,54,16);leaves(G,4,50,10);
 ob(G);for(let x=31;x<72;x++){const u=(x-31)/41,Y=Math.round(30+u*8+Math.sin(u*Math.PI)*4);px(G,x,Y,C.bark[3]);}ol(G);
 /* the middle terrace: a tree, the fairy ring, leaves */
 tree(G,12,94,10,8);tree(G,86,96,12,8);[[56,94],[60,90],[66,89],[71,92],[68,97],[60,98]].forEach(([x,y])=>shroom(G,x,y,C.cap,C.stem,3));leaves(G,40,98,18);leaves(G,24,80,12);
 ob(G);for(let x=19;x<90;x++){const u=(x-19)/71,Y=Math.round(72+u*2+Math.sin(u*Math.PI)*5);if(x<84)px(G,x,Y,C.bark[3]);}ol(G);
 /* the floor: the Queen's own tree */
 queenTree(G);
 return MK.cv(G);}
function fore(){const G=cg();leaves(G,0,158,20);leaves(G,76,158,20);return MK.cv(G);}
const sign=signs({post:C.bark,board:['#a07a52','#866440','#6a4e30','#503a22','#36261a'],cloth:C.cloth,
 orn:G=>{px(G,14,1,C.apple[0]);px(G,15,1,C.apple[1]);px(G,14,0,C.apple[2]);px(G,15,0,C.crown[0]);},
 born:G=>{px(G,16,3,C.leaf[1]);px(G,17,4,C.leaf[0]);px(G,16,5,C.leaf[3]);}});
/* one loop is 8 s: she breathes, her mane stirs, her eyes sweep the path, one blink, one snarl. Every beat is a whole number of cycles, so nothing restarts */
const HR=.7,HX=48,HY=87,ORD=OQN.ORD,lay=(k,o)=>NBM.mem('oq'+k+JSON.stringify(o),()=>OQN.layer(k,o));
/* at this size the shrink loses her fangs and pupils, so both are drawn by hand over it, half a face each and mirrored */
const FNG=['llllll.....','ttvtttvtl..','tvvtttvttvl','vvvvtvvvtvl','ttvvvvtvvvl','ttvttvttvvl','LLLLLLLLLLL'];
function hand(h,open,look){const cv=NBM.mk(h.w,h.h),x=cv.getContext('2d'),S=OQN.SK.g,p=(s,i,j,c)=>{x.fillStyle=c;x.fillRect(h.ox+(s>0?i:-1-i),h.oy+j,1,1);};x.drawImage(h.cv,0,0);
 for(const s of[-1,1]){FNG.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')p(s,i,21+j,r[i]==='v'?S.v:r[i]==='t'?S.t[s<0?2:1]:S.lp[r[i]==='l'?(s<0?2:1):(s<0?1:0)]);});
  if(!open)continue;const px=9+look*2*s;for(let i=4;i<16;i++){const m=Math.round(12.4-(i-4)*.4),e=i<5||i>14;for(let d=-1;d<2;d++){if(e&&d)continue;p(s,i,m+d,S.E[d<0?1:d?(i<8?0:1):2]);}}
  for(const[a,c]of[[-1,S.E[3]],[0,S.v],[1,S.E[3]]]){const i=px+a,m=Math.round(12.4-(i-4)*.4);p(s,i,m,c);p(s,i,m-1,c);}}
 return{...h,cv};}
const head=(sw,fl,m,nf,open,look,up,dy)=>NBM.mem('oqh'+[sw,fl,m,nf,open,look,up],()=>{const O={mane:{sw,fl},horns:{},face:{m,nf},eyes:{open,look},brows:{up},crown:{}};return hand(NBM.shrink(NBM.comp(ORD.map(k=>[lay(k,O[k]),0,0])),HR,{dw:1.2}),open,look);});
function queenHead(t){const u=((t%8)+8)%8,f=RMO?0:Math.floor(u*6),q=f/6,sw=RMO?0:[0,1,2,1][Math.floor(u*2)%4],sn=q>=5&&q<6.2,open=q>=2.5&&q<2.67?0:1,look=q<1.5?0:q<2.6?-1:q<3.8?0:q<4.8?1:0;
 const c=head(sw,sn&&q<5.8?1:0,sn&&q>=5.15?1:0,sn?1:0,open,RMO?0:look,sn?-1:0);return MK.enc({k:'drop',dur:1.4},{k:'queen',x:HX-c.ox,y:HY-c.oy+(RMO?0:Math.floor(u)%2),w:c.w,h:c.h,cv:c.cv,bk:1,z:HY-c.oy+c.h-1},t);}
/* every pose of the loop, painted a slice at a time while the shop is open (mpWarm asks for ms at a time; true once done) */
let wq=0;MK.ST.L.push(ms=>{const a=performance.now();do{queenHead(wq++/6+.01);}while(wq<48&&performance.now()-a<ms);return wq>=48;});
const ROB=[['.bb.','brrb','.rr.','..k.'],['.bb.','brr.','.rrb','..k.']];
MAPS.queen={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.9,0],[1,12,.7,45],[2,20,1.1,20]],C.cloud,sp,'qnc');
  /* the strung lanterns glow, each on its own flicker */
  LANT.forEach(([x,y],i)=>{const f=(Math.floor(t*5)+i*3)%9?0:1;b.push({k:'lg'+f,x:x-5,y:y-4,w:11,h:11,bk:1,cv:sp('lg'+f,11,11,G=>{for(let j=0;j<11;j++)for(let a=0;a<11;a++){const d=Math.hypot(a-5,j-5);if(d<5.5&&by(a,j)<(5.5-d)/5.5*(f?.35:.55))px(G,a,j,C.glow[0]);}})});b.push({k:'ln',x:x-1,y:y,w:3,h:4,cv:sp('ln',3,4,G=>{px(G,1,0,C.bark[3]);rect(G,0,1,3,2,(a,j)=>a===1&&j===0?C.lant[0]:C.lant[1]);px(G,1,3,C.lant[2]);})});});
  /* leaves fall and drift, each on its own whole cycle, wrapping */
  for(let i=0;i<14;i++){const span=H+10,u=(t*(6+hs(i,7)*5)+hs(i,8)*span)%span,y=Math.round(u-5),x=Math.round(((hs(i,9)*W+Math.sin(u/9+i)*6+u*.15)%W+W)%W),f=Math.floor(t*4+i)%2,c=i%4,k='lf'+c+f;b.push({k,x,y,w:2,h:2,cv:sp(k,2,2,G=>{if(f){px(G,0,0,C.leaf[c]);px(G,1,1,C.leaf[c]);}else{px(G,0,1,C.leaf[c]);px(G,1,1,C.leaf[(c+2)%4]);}})});}
  /* fireflies over the fairy ring on closed loops */
  for(let i=0;i<6;i++){const a=t*(.7+i*.1)+i,x=Math.round(63+Math.cos(a)*(6+i%3)),y=Math.round(88+Math.sin(a*1.3)*4),lit=Math.sin(t*2+i*2)>0;if(lit)b.push({k:'ff'+(i%2),x,y,w:1,h:1,cv:sp('ff'+(i%2),1,1,G=>px(G,0,0,C.fly[i%2]))});}
  /* a robin hops between the top terrace trees on a closed loop */
  {const a=t*.6,x=Math.round(48+Math.cos(a)*20),y=Math.round(46+Math.abs(Math.sin(t*4))*-2),fr=Math.sin(a)>0?0:1;b.push({k:'rb'+fr,x,y,w:4,h:4,cv:sp('rb'+fr,4,4,G=>grid(ROB[fr],{b:C.robin[0],r:C.robin[1],k:C.robin[2]},G,0,0))});}
  b.push(queenHead(t));}};
};
