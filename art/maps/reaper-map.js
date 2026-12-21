/* ---------- The Reaper's map (art/maps/reaper-map.js, 18 Dec 2026): a wheat field at harvest under a huge orange moon, a windmill on the hill, ripe wheat in rows on every terrace, sheaves stooked in the stubble, a scarecrow, pumpkins and a farmhouse with one lit window behind a split-rail fence.
 The Reaper stands at the boss stop with his scythe, drawn by his own jar scene (FXS.B_reaper) at his true size.
 The windmill turns, the wheat sways in waves, crows wheel and wrap off the map, fireflies loop: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,fence,drift,zz}=MK;
const C={sky:['#0e1024','#141630','#1c1c3a','#262242','#32284a','#40304e','#503850','#62404e','#74484c'],
 cloud:['#5a4a6a','#4a3c5a','#3a2e4a','#2a2238'],moon:['#c86a20','#ffd08a','#f0a850','#a85a1a'],far:['#1e1a2e','#181424','#12101c'],
 g1:['#8a7a3e','#7c6c36','#6e5e30','#60502a','#524424'],g2:['#7c6c36','#6e5e30','#60502a','#524424','#44381e'],g3:['#6e5e30','#60502a','#524424','#44381e','#382e18'],
 wheat:['#f0d070','#d8b450','#b89038','#8a6a28'],stone:['#8a8478','#726c62','#5a564e','#44403a','#2e2c28'],path:['#a08a62','#8c7652','#766244','#604e36','#4a3c2a'],
 wood:['#9a7a52','#7e6040','#624a30','#483622','#302416'],roof:['#6a3a3a','#542e2e','#3e2222'],win:['#ffd43b','#c8902a'],sail:['#e8dcc0','#b8a888','#8a7a60'],
 pump:['#f08a2a','#c86a1a','#8a4a10'],crow:'#0e0c12',fly:['#fff6a0','#d8c860'],straw:['#e8c860','#b89038'],cloth:['#5c3d2e','#4a3024','#38241a','#261810']};
const sp=sprs();
/* the windmill on the skyline: a tapered tower and cap; the sails turn in fx */
const MILL=[78,0];
function windmill(G,x){const base=Math.round(mT(x))+1;MILL[1]=base-17;ob(G);for(let j=0;j<15;j++){const w=Math.round(3+j*.25);for(let i=-w;i<=w;i++)px(G,x+i,base-15+j,i===-w?C.far[0]:i===w?C.far[2]:C.far[1]);}for(let j=0;j<3;j++)for(let i=-3+j;i<=3-j;i++)px(G,x+i,base-15-j,C.far[1]);px(G,x,base-5,C.win[1]);px(G,x,base-11,C.win[1]);ol(G);}
/* a scarecrow */
function scarecrow(G,x,y){ob(G);rect(G,x,y-12,1,13,C.wood[3]);rect(G,x-5,y-9,11,1,C.wood[2]);ol(G);ob(G);grid(['..hhh..','.hhhhh.','..sks..','..sss..','ccccccc','.ccccc.','..ccc..','..c.c..'],{h:C.wood[4],s:C.straw[0],k:'#2a1a10',c:'#6a4a8a'},G,x-3,y-15);px(G,x-6,y-9,C.straw[0]);px(G,x+6,y-9,C.straw[0]);ol(G);}
/* a stook: sheaves leaned together */
function stook(G,x,y){ob(G);for(let j=0;j<8;j++){const w=Math.round(1+j*.5);for(let i=-w;i<=w;i++)px(G,x+i,y-7+j,j===4?C.wood[2]:i===-w?C.wheat[1]:i===w?C.wheat[3]:C.wheat[(i+j)%2?1:2]);}ol(G);}
function pumpkin(G,x,y){ob(G);for(let i=-3;i<=3;i++)for(let j=-2;j<=1;j++){if(Math.abs(i)===3&&(j===-2||j===1))continue;px(G,x+i,y+j,i%2===0?C.pump[1]:j===-2?C.pump[0]:C.pump[0]);}px(G,x,y-3,C.wood[2]);ol(G);}
/* the farmhouse */
function farmhouse(G,x,y){ob(G);rect(G,x,y-8,16,9,(i,j)=>j===8?C.wood[4]:i===0?C.wood[1]:i===15?C.wood[3]:(j%2?C.wood[2]:C.wood[1]));ol(G);ob(G);for(let j=0;j<6;j++)for(let i=-1+j;i<=16-j;i++)px(G,x+i,y-9-j,j===0?C.roof[2]:i===-1+j?C.roof[0]:C.roof[1]);rect(G,x+11,y-17,2,4,C.stone[2]);ol(G);ob(G);rect(G,x+3,y-6,3,3,C.win[0]);rect(G,x+9,y-5,3,6,C.wood[4]);ol(G);}
/* a wheat patch: rows of stalks with heavy ears (the sway is drawn in fx over the same ground) */
const FIELDS=[[58,36,36,14],[0,32,18,14],[54,76,40,20],[0,102,14,10]];
function stubble(G,x0,y0,w,h){for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(zz(x,y)&&zz(x,y)%2&&mpd(x,y)>3.4&&(y%3===0)&&(x+y)%2===0)px(G,x,y,C.wheat[3]);}
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:24,ly:14,lr:30,la:2.4});stars(G,12,['#5a5a8a','#d8c8a8'],12,[24,14,12]);moon(G,24,14,10,C.moon,{full:1,cr:[[-3,-2],[3,2],[-1,4],[4,-3]]});
 ridge(G,x=>3+vn(x/10,4)*3,C.far,{lit:1});windmill(G,MILL[0]);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:3});
 wall(G,2,C.stone,{st:'stone',moss:['#7a8a3a','#5a6a2a']});wall(G,4,C.stone,{st:'stone',moss:['#7a8a3a','#5a6a2a']});
 FIELDS.forEach(f=>stubble(G,...f));
 lane(G,{p:C.path,f:C.stone,st:'none'});
 /* the top terrace: a scarecrow among the wheat, stooks */
 stook(G,44,52);stook(G,52,55);
 /* the middle terrace: the farmhouse behind its fence, pumpkins, stooks */
 farmhouse(G,4,96);fence(G,22,46,98,C.wood);pumpkin(G,30,86);pumpkin(G,40,84);pumpkin(G,24,80);stook(G,8,80);
 /* the floor */
 pumpkin(G,8,130);stook(G,16,146);fence(G,0,24,156,C.wood,{broken:1});
 return MK.cv(G);}
function fore(){const G=cg();pumpkin(G,4,158);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,0,C.stone[0]);px(G,14,0,C.stone[0]);px(G,15,1,C.stone[0]);px(G,15,2,C.stone[1]);px(G,13,1,C.wood[2]);px(G,12,2,C.wood[2]);},
 born:G=>{px(G,16,3,C.wheat[0]);px(G,17,4,C.wheat[1]);px(G,16,5,C.wheat[0]);}});
const rp=boss({id:'B_reaper',box:[50,24,46,62],keep:[[62,35,85,75]],at:[45,85],lay:['front'],n:69,hx:48,bk:1});
/* the wheat: 8 cached frames per field, the ears nodding in a wave that travels across */
const WH={};
function wheatF(f,k){const key=f+'_'+k;if(WH[key])return WH[key];const[x0,y0,w,h]=FIELDS[f],G=cg(w,h+4);
 for(let y=y0;y<y0+h;y+=3)for(let x=x0+(Math.floor(y/3)%2);x<x0+w;x+=2){const z=zz(x,y);if(!z||z%2===0||mpd(x,y)<3.4||(z===1&&y>mEA(x)-2)||(z===3&&y>mEB(x)-2))continue;{const e=Math.min(x-x0,x0+w-1-x,y-y0,y0+h-1-y);if(e<3&&hs(x,y)<.75-e*.2)continue;}const s=Math.round(Math.sin(x*.35-k/8*Math.PI*2)*1),X=x-x0,Y=y-y0+4;
  px(G,X,Y,C.wheat[3]);px(G,X,Y-1,C.wheat[2]);px(G,X+s,Y-2,C.wheat[1]);px(G,X+s,Y-3,C.wheat[0]);px(G,X+s+(s>0?1:s<0?-1:0),Y-3,C.wheat[s?1:0]);}
 return WH[key]=MK.cv(G);}
const CR=[['c...c','.ccc.','..c..'],['.....','ccccc','.c.c.']];
const SAIL=[];
function sailF(k){if(SAIL[k])return SAIL[k];const G=cg(19,19);ob(G);for(let s=0;s<4;s++){const a=k/16*Math.PI/2+s*Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);for(let r=1;r<9;r++){px(G,9+Math.round(ca*r),9+Math.round(sa*r),C.wood[3]);if(r>2)for(let w=1;w<3;w++)px(G,9+Math.round(ca*r-sa*w),9+Math.round(sa*r+ca*w),(r+w)%2?C.sail[0]:C.sail[1]);}}px(G,9,9,C.wood[4]);ol(G);return SAIL[k]=MK.cv(G);}
MAPS.reaper={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,6,.7,0],[1,14,.5,50],[2,22,.9,25]],C.cloud,sp,'rpc');
  /* the windmill sails: 16 cached angles, one quarter-turn per 4 s, so the cross repeats seamlessly */
  {const k=Math.floor(t*4)%16;b.push({k:'sl'+k,x:MILL[0]-9,y:MILL[1]-9,w:19,h:19,bk:1,cv:sailF(k)});}
  /* the wheat sways in a wave on a whole 2 s cycle */
  {const k=Math.floor(t*4)%8;FIELDS.forEach(([x0,y0,w,h],f)=>b.push({k:'wh'+f+'_'+k,x:x0,y:y0-4,w,h:h+4,bk:1,cv:wheatF(f,k)}));}
  /* the scarecrow stands in the top field (drawn over the wheat) */
  b.push({k:'sc',x:66,y:35,w:13,h:17,bk:1,cv:sp('sc',13,17,G=>scarecrow(G,6,16))});
  /* the farmhouse window flickers with lamplight */
  if(Math.floor(t*5)%9===0)b.push({k:'fw',x:8,y:91,w:2,h:2,cv:sp('fw',2,2,G=>{px(G,0,0,C.win[1]);px(G,1,1,C.win[1]);})});
  /* crows wheel over the field and wrap */
  [[7,22,0],[9,40,40],[6,30,70],[8,64,20]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*5+i)%2;b.push({k:'cr'+fr,x,y:Math.round(y+Math.sin(t*1.2+i*2)*3),w:5,h:3,cv:sp('cr'+fr,5,3,G=>grid(CR[fr],{c:C.crow},G,0,0))});});
  /* fireflies over the stubble on closed loops */
  for(let i=0;i<6;i++){const cx=10+hs(i,4)*80,cy=[44,86,128][i%3],a=t*(.6+i*.08)+i*1.3,x=Math.round(cx+Math.cos(a)*5),y=Math.round(cy+Math.sin(a*1.4)*3);if(Math.sin(t*1.8+i*2)>0)b.push({k:'ff'+(i%2),x,y,w:1,h:1,cv:sp('ff'+(i%2),1,1,G=>px(G,0,0,C.fly[i%2]))});}
  b.push(rp.frame(t));}};
})();
