/* ---------- The Melon King's map (art/maps/melon-map.js, 18 Dec 2026): the royal melon patch on a gold summer evening, a castle with flying pennants on the skyline, rows of fat striped melons on curling vines, hay bales, a striped pavilion, a well-kept hedge and a carved royal crest at each wall.
 The Melon King sits on his throne at the boss stop between his banners, drawn by his own jar scene (FXS.B_melon) at his true size.
 Pennants ripple, bees and butterflies fly closed loops, swallows cross and wrap off the map: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,drift,zt}=MK;
const C={sky:['#5a8ac8','#6a98cc','#7aa6ce','#8ab2d0','#a0bcc8','#b8c4b8','#d0c8a0','#e4c888','#f0c070'],
 cloud:['#fff4dc','#f4dcb8','#e0bc98','#c49a7c'],castle:['#a8a0b8','#8a82a0','#6e6888','#524c6a'],far:['#6a8a6a','#5a7a5a','#4a6a4a'],
 g1:['#7ab04a','#6ea042','#62903a','#568032','#4a702a'],g2:['#6ea042','#62903a','#568032','#4a702a','#3e6022'],g3:['#62903a','#568032','#4a702a','#3e6022','#32501c'],
 soil:['#8a6a46','#745838','#5e462c'],stone:['#d8d0b8','#bcb49a','#a09880','#827a66','#625c4c'],path:['#e8d8a8','#d8c494','#c2ac7c','#a89466','#8a7850'],
 mel:['#8ad85a','#5aa83a','#3a7a28','#245a1a'],melS:'#c8e890',vine:['#4a8a2a','#366a1e'],leaf:['#6ab040','#4e8a30','#386a22'],
 hay:['#f0d070','#d8b450','#b89038','#8a6a28'],tent:['#e03c3c','#fff4dc','#b02a2a'],gold:['#ffd43b','#c89a1a','#8a6a10'],pen:['#e03c3c','#ffd43b','#2f9e44'],
 bee:['#ffd43b','#1a1a1a'],fly:['#ff8ab0','#fff','#8ac8ff'],swal:['#1a1a2a','#fff4dc'],cloth:['#2f9e44','#2b8a3e','#237032','#1a5626']};
const sp=sprs();
/* the castle on the skyline, towers and pennant poles (pennants drawn in fx) */
const PENS=[];
function castle(G,x){const base=Math.round(mT(x+16))+1;ob(G);rect(G,x,base-8,32,9,(i,j)=>j===0&&i%3===1?null:i%8===3?C.castle[2]:C.castle[1]);
 for(const[tx,h]of[[0,16],[12,20],[26,15]]){rect(G,x+tx,base-h,6,h,(i,j)=>j===0&&i%2?null:i===0?C.castle[0]:i===5?C.castle[3]:C.castle[1]);px(G,x+tx+2,base-h+5,C.castle[3]);px(G,x+tx+3,base-h+5,C.castle[3]);rect(G,x+tx+2,base-h-5,1,5,C.castle[3]);PENS.push([x+tx+3,base-h-5]);}
 rect(G,x+18,base-5,4,6,'#3a2e40');ol(G);}
/* a fat striped melon */
function melon(G,x,y,r){ob(G);for(let j=-r;j<=r;j++)for(let i=-r-2;i<=r+2;i++){const d=(i*i)/((r+2)*(r+2))+(j*j)/(r*r);if(d>1)continue;const st=Math.floor((i+r*3)*1.3/2)%2;px(G,x+i,y+j,d>.75&&j>0?C.mel[3]:j<-r*.4&&i<0?C.mel[0]:st?C.mel[2]:C.mel[1]);}px(G,x-2,y-r+1,C.melS);ol(G);ob(G);px(G,x,y-r-1,C.vine[1]);px(G,x+1,y-r-2,C.vine[0]);ol(G);}
/* a curling vine along the ground with leaves */
function vine(G,x,y,len){for(let i=0;i<len;i++){const Y=Math.round(y+Math.sin(i*.6)*1.2);if(mpd(x+i,Y)<2.6)continue;px(G,x+i,Y,C.vine[i%2]);if(i%4===1){px(G,x+i,Y-1,C.leaf[0]);px(G,x+i+1,Y-1,C.leaf[1]);px(G,x+i,Y-2,C.leaf[0]);}}}
/* a hay bale */
function hay(G,x,y){ob(G);rect(G,x,y-5,9,6,(i,j)=>j===0?C.hay[0]:j===5?C.hay[3]:i===0?C.hay[1]:i===8?C.hay[3]:(i+j*3)%5===0?C.hay[2]:C.hay[1]);rect(G,x+2,y-5,1,6,C.hay[3]);rect(G,x+6,y-5,1,6,C.hay[3]);ol(G);}
/* a striped pavilion with a gold finial */
function pavilion(G,x,y){ob(G);rect(G,x,y-8,14,9,(i,j)=>Math.floor(i/2)%2?C.tent[0]:C.tent[1]);rect(G,x+5,y-6,4,7,'#3a2018');ol(G);ob(G);for(let j=0;j<6;j++)for(let i=j;i<14-j;i++)px(G,x+i,y-9-j,Math.floor(i/2)%2?C.tent[2]:C.tent[0]);px(G,x+7,y-15,C.gold[0]);px(G,x+6,y-15,C.gold[0]);px(G,x+7,y-16,C.gold[1]);ol(G);
 for(let i=0;i<14;i+=2)px(G,x+i,y-8,C.gold[0]);}
/* a royal crest set into a wall: a gold crown on a green shield */
function crest(G,x,y){ob(G);grid(['ggggggg','ggcgcgg','gcccccg','gcyyycg','.gcccg.','..ggg..'],{g:C.cloth[1],c:C.gold[0],y:C.gold[2]},G,x,y);ol(G);}
const BEES=[[66,90],[24,46],[80,130]];
function world(){const G=cg();sky(G,C.sky,{pw:1,lx:80,ly:26,lr:40,la:1.2});
 ridge(G,x=>3+vn(x/9,1)*3,C.far,{lit:2});castle(G,58);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v,d)=>(y-zt(z,x))%5===2&&mpd(x,y)>3.5&&z!==5?C.soil[v>2?2:1]:null});
 wall(G,2,C.stone,{st:'block',moss:C.leaf});wall(G,4,C.stone,{st:'block',moss:C.leaf});crest(G,48,Math.round(mEA(48))+1);crest(G,72,Math.round(mEB(72))+1);
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the melon rows on both terraces */
 for(const y of[37,42,47,52])vine(G,58,y,38);for(const y of[37,42,47])vine(G,0,y,18);
 [[64,42,3],[76,47,4],[88,42,3],[70,52,3],[84,53,2],[8,42,3],[14,48,2]].forEach(a=>melon(G,...a));
 for(const y of[80,86,92,98])vine(G,54,y,42);[[62,86,4],[78,92,3],[90,86,3],[68,97,3],[86,98,4]].forEach(a=>melon(G,...a));
 /* the pavilion, hay, a hedge */
 pavilion(G,4,98);hay(G,22,98);hay(G,30,76);bush(G,92,76,3,C.leaf,2);
 /* the floor */
 hay(G,2,132);melon(G,14,148,3);
 return MK.cv(G);}
function fore(){const G=cg();melon(G,6,158,4);melon(G,90,158,3);return MK.cv(G);}
const sign=signs({post:['#a07a52','#7e5e3e','#5e442c','#3e2c1c'],board:['#b08a5a','#967048','#7a5a38','#5e442a','#42301c'],cloth:C.cloth,
 orn:G=>{grid(['c.c.c','ccccc','cyyyc'],{c:C.gold[0],y:C.gold[1]},G,12,0);},
 born:G=>{px(G,16,3,C.mel[1]);px(G,17,4,C.mel[2]);px(G,16,5,C.mel[1]);}});
/* the Melon King's throne stands on a dais (18 Dec): the jar stops the throne on the jar's floor, and the dais's top step hides that line. His flags stay in the jar */
/* 19 Dec, Dee: draw the rest of her so she sits on a throne, not sunk in the ground. The jar stops at her waist (its floor line, frame row 54),
   so the rest is drawn here in the jar's own colours: her waist and gold belt, a gown spilling over the seat to her slippers, the red cushion,
   the gold seat rail, the pillars ending in carved legs with ball feet, and the shade under the seat. The throne stands on the dais's top step */
const TQ={A:'#2a1a3a',B:'#b8860b',C:'#f2c230',D:'#fff0a0',E:'#3c9a4e',F:'#24713a',G:'#ff4d6a',H:'#164a26',I:'#b3203a',J:'#7a1028',K:'#a8182e',S:'#3e2436',T:'#2e1a2c'};
const THL=(function(){const w=56,h=19,G=cg(w,h),P=(x,y,c)=>{if(x>=0&&y>=0&&x<w&&y<h)px(G,x,y,TQ[c]);};
 /* the shade under the seat, between the legs */
 for(let y=6;y<16;y++)for(let x=11;x<45;x++)P(x,y,y<8?'T':'S');
 /* the pillars run down to the seat, then turn into carved legs with gold ball feet */
 const LP='ABCDBDACBA',RP='CBBCBA';
 for(let y=0;y<6;y++){for(let i=0;i<LP.length;i++)P(5+i,y,LP[i]);for(let i=0;i<RP.length;i++)P(46+i,y,RP[i]);}
 for(const lx of[7,45]){for(let y=6;y<15;y++){const n=y===9||y===12?1:0;P(lx-1,y,'A');P(lx,y,n?'D':'C');P(lx+1,y,n?'C':'B');P(lx+2,y,'B');P(lx+3,y,'A');}
  for(const[dy,row]of[[15,'ACCBBA'],[16,'ACDCBA'],[17,'.ABBA.'],[18,'..AA..']])for(let i=0;i<6;i++)if(row[i]!=='.')P(lx-2+i,dy,row[i]);}
 for(let y=6;y<8;y++){P(4,y,'A');P(52,y,'A');}
 /* the seat: a red cushion between the pillars, a gold rail under it */
 for(let x=12;x<46;x++){P(x,0,x<15||x>40?'I':'F');P(x,1,x<15||x>40?'I':'F');P(x,2,x<16||x>39?'J':'H');}
 for(let x=4;x<53;x++){P(x,3,'A');P(x,4,x%5===0?'D':'C');P(x,5,'B');P(x,6,'A');}
 /* her waist and gold belt, then the gown over the seat edge to the floor */
 for(let x=15;x<41;x++){const v=x>=26&&x<=30;P(x,0,v?(x===26||x===30?'C':x===27||x===29?'K':'G'):x===15||x===40?'A':(x<20||x>36?'F':'E'));}
 for(let x=15;x<41;x++)P(x,1,x===15||x===40?'A':x===28?'D':'C');
 for(let y=2;y<15;y++){const k=(y-2)/12,l=Math.round(15-k*4),r=Math.round(40+k*4),pl=Math.round(26-k*3),pr=Math.round(30+k*3);
  for(let x=l;x<=r;x++){let c;if(x===l||x===r)c='A';else if(x>=pl&&x<=pr)c=x===pl||x===pr?'K':((x+y)%5===0?'K':'G');else{const f=(x-l)%6;c=x<pl?(f===0?'H':f<3?'E':'F'):(f===3?'H':f<2?'F':'E');}P(x,y,c);}}
 for(let x=11;x<=44;x++){P(x,15,x===11||x===44?'A':x%4===0?'D':'C');P(x,16,'A');}
 /* her slippers peep out under the hem */
 for(const sx of[24,31]){P(sx,16,'J');P(sx+1,16,'I');P(sx+2,16,'J');P(sx,17,'A');P(sx+1,17,'A');P(sx+2,17,'A');}
 return MK.cv(G);})();
const DS=MK.dais(56,C.stone,['#e03c3c','#b02a2a','#7a1c1c'],C.gold[0]),king=boss({id:'B_melon',box:[22,28,56,56],at:[39,66],z:145.5,keep:[[34,34,66,82]],lay:['bg','front'],n:34,hx:48,bk:1});
const SW=[['s...s','.sws.','..s..'],['.....','sswss','.....']],BF=[['a.a','.b.'],['.a.','aba']];
MAPS.melon={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,1,0],[1,12,.8,40],[2,20,1.2,75]],C.cloud,sp,'mlc');
  /* pennants ripple on the castle poles, 4 frames on a whole cycle */
  PENS.forEach(([x,y],i)=>{const f=(Math.floor(t*6)+i)%4,k='pn'+i+f;b.push({k,x,y,w:6,h:3,bk:1,cv:sp(k,6,3,G=>{for(let a=0;a<6;a++){const o=Math.round(Math.sin(a*1.1+f*1.57)*.7),h=a<3?2:1;for(let j=0;j<h;j++)px(G,a,j+o+(a<3?0:.5),C.pen[i%3]);}})});});
  /* bees buzz on small closed loops over the melons */
  BEES.forEach(([x,y],i)=>{for(let k=0;k<2;k++){const a=t*(3+k)+i*2+k*3,X=Math.round(x+Math.cos(a)*4),Y=Math.round(y+Math.sin(a*1.7)*2);b.push({k:'be',x:X,y:Y,w:2,h:1,cv:sp('be',2,1,G=>{px(G,0,0,C.bee[0]);px(G,1,0,C.bee[1]);})});}});
  /* butterflies on wider loops */
  [[40,72,0],[86,64,2],[20,120,4]].forEach(([x,y,ph],i)=>{const a=t*.7+ph,X=Math.round(x+Math.cos(a)*10),Y=Math.round(y+Math.sin(a*2)*4),fr=Math.floor(t*8+i)%2;b.push({k:'bf'+i+fr,x:X,y:Y,w:3,h:2,cv:sp('bf'+i+fr,3,2,G=>grid(BF[fr],{a:C.fly[i],b:'#3a2a1a'},G,0,0))});});
  /* swallows over the castle, wrapping */
  [[10,10,0],[12,18,50]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*6+i)%2;b.push({k:'sw'+fr,x,y:Math.round(y+Math.sin(t*1.3+i)*2),w:5,h:3,cv:sp('sw'+fr,5,3,G=>grid(SW[fr],{s:C.swal[0],w:C.swal[1]},G,0,0))});});
  {const f=king.frame(t);if(f){b.push(f);b.push({k:'mthl',x:39,y:120,w:56,h:19,cv:THL,z:145.6});}b.push({k:'mds',x:38,y:136,w:56,h:10,cv:DS,z:145});}}};
})();
