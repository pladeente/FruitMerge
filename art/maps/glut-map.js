/* ---------- The Glutton's map (art/maps/glut-map.js, 18 Dec 2026): a forest floor at sunset seen at bug size, giant leaves gnawed to lace, half-eaten fruit and burrow holes.
 The Glutton arches over the last stop, both ends dug into the soil, drawn by its own jar scene (FXS.B_glut) at its true size: it spans the jar, so it spans the map.
 Leaves blow across and wrap only while off the map, fireflies pulse on whole cycles, so nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,bush,drift}=MK;
const C={sky:['#1e1028','#2a1636','#3d1c40','#552446','#712e48','#8e3c44','#a84e3e','#c0623c','#d8803e'],sun:['#ffe0a0','#ffb860','#ff8a3c','#e0602e'],
 cloud:['#a04a52','#7a3a4a','#5a2a3e','#40203a'],far:['#3a5a2a','#2e4a22','#243c1c'],
 g1:['#4f6a2e','#425a26','#364c20','#2b3e1a','#203014'],g2:['#3f5426','#344620','#2a3a1a','#213016','#182410'],g3:['#33421e','#2a3818','#222e14','#1a2410','#12190a'],
 tuft:['#8cbf4a','#62952e','#41701f'],leaf:['#a6d65a','#7bb83e','#55922a','#3a6a1e','#25481a'],dleaf:['#d0a040','#b07a2a','#8a5a1e','#603c16','#40260e'],
 soil:['#8a5a36','#6e4428','#54321e','#3c2216','#28160e'],root:['#a27850','#7c5634','#5a3c22','#3a2614'],
 path:['#9a7a4e','#7e623c','#644c2e','#4c3a24','#36281a'],peb:['#c2ac86','#a08a66','#7e6a4c','#5c4c36','#3e3224'],
 apple:['#ffb0a0','#f06050','#c03a30','#8a2420','#5a1414'],core:['#fff0c8','#f0d898','#d0b070'],
 wood:['#c4945a','#a0743e','#7c5630','#5a3e22','#3c2816'],cloth:['#b6e36a','#7bc950','#4e9a36','#2c6424'],fly:['#fff8b0','#ffe066','#b0a040']};
const sp=sprs();
/* a giant leaf lying at angle a: shaded blade, midrib and veins, bites taken out of its edge (bt: [[along 0..1, side ±1, radius]]) */
function leaf(G,cx,cy,len,wd,a,L,bt=[],holes=[]){ob(G);const id=G.n,ca=Math.cos(a),sa=Math.sin(a);
 for(let y=Math.floor(cy-len-wd);y<=cy+len+wd;y++)for(let x=Math.floor(cx-len-wd);x<=cx+len+wd;x++){const dx=x+.5-cx,dy=y+.5-cy,u=(dx*ca+dy*sa)/len,v=(-dx*sa+dy*ca)/wd;if(Math.abs(u)>1)continue;const half=Math.sqrt(1-u*u)*(1-u*.25)*(u<-.85?(1+u)/.15:1);if(Math.abs(v)>half)continue;
  let cut=false;for(const[p,s,r]of bt){const bx=(p*2-1)*len,by_=s*half*wd;if(Math.hypot(dx*ca+dy*sa-bx,(-dx*sa+dy*ca)-by_)<r)cut=true;}for(const[p,q,r]of holes)if(Math.hypot(dx*ca+dy*sa-(p*2-1)*len,(-dx*sa+dy*ca)-q*wd)<r)cut=true;if(cut)continue;
  const rib=Math.abs(v)<.12,vein=Math.abs(((u*len)-Math.abs(v)*wd*.9)%5)<.45&&Math.abs(v)>.2&&Math.abs(v)<.8,lit=v<0;px(G,x,y,rib?L[0]:vein?(lit?L[1]:L[3]):Math.abs(v)>.8?(lit?L[1]:L[4]):lit?(by(x,y)>.75?L[1]:L[2]):L[3]);}ol(G,id);return id;}
/* an apple gnawed to its core: two red caps, the bitten white middle, a stalk */
function core(G,x,y){ob(G);ball(G,x,y-9,4,2.4,C.apple);ball(G,x,y-1,4,2.4,C.apple);for(let j=-7;j<=-3;j++){const w=Math.round(1.5+Math.abs(j+5)*.6);for(let i=-w;i<=w;i++)px(G,x+i,y+j,i<0?C.core[0]:i>w-2?C.core[2]:C.core[1]);}px(G,x-1,y-5,C.root[3]);px(G,x+1,y-6,C.root[3]);ol(G);ob(G);rope(G,[[x,y-11,.5],[x+1,y-14,.5]],C.root);ol(G);}
/* a burrow: a ring of thrown-up soil round a dark hole */
function burrow(G,x,y,r){MK.hollow(G,x,y,r,r*.45,['#1a0e08','#120a06','#0c0604','#060302'],[C.soil[1],C.soil[2]]);ob(G);for(let i=-r-2;i<=r+2;i++){const h=Math.round((1-Math.abs(i)/(r+2))*2.4+hs(i,x)*.8);for(let j=0;j<h;j++)px(G,x+i,y+r*.45+1-j,j===h-1?C.soil[0]:C.soil[2]);}ol(G);}

function world(){const G=cg();sky(G,C.sky,{lx:18,ly:20,lr:22,la:3.5,pw:1.2});stars(G,8,['#b07a9a','#ffe6ee'],10);
 ob(G);ball(G,18,21,6,6,[C.sun[0],C.sun[1],C.sun[1],C.sun[2],C.sun[3]],{lx:0,ly:0});
 /* the far undergrowth: huge leaf blades standing against the sunset */
 for(const[x,h,a]of[[6,16,-.2],[30,12,.25],[50,18,-.1],[70,14,.3],[90,17,-.25]]){for(let j=0;j<h+6;j++){const H2=h+6,w=Math.round(Math.pow(Math.sin(Math.min(1,j/H2*1.25)*Math.PI*.5+.15),.6)*2.2*(1-j/H2)),cx=x+Math.round(a*j*j/H2);if(w<0)continue;for(let i=-w;i<=w;i++)px(G,cx+i,MK.zt(1,x)-1-j,i===0?C.far[0]:i<0?C.far[1]:C.far[2]);}}
 ridge(G,x=>2+vn(x/7,3)*2,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:6});
 wall(G,2,C.soil,{st:'stone',moss:[C.tuft[1],C.tuft[2]]});wall(G,4,C.soil,{st:'stone',moss:[C.tuft[1],C.tuft[2]]});
 /* roots hanging out of both walls */
 for(const[x,z]of[[12,2],[40,2],[80,2],[8,4],[46,4],[66,4]]){const e=z===2?mEA(x):mEB(x);rope(G,[[x,e+2,1],[x+1,e+5,.8],[x,e+9,.5]],C.root);}
 lane(G,{p:C.path,f:C.peb,st:'cobble'});
 /* top terrace: a lace leaf and a dead leaf, a gnawed apple core, an acorn cap */
 leaf(G,72,46,16,6,-.25,C.leaf,[[.3,-1,3],[.6,-1,2.5],[.8,1,3]],[[.45,.2,1.6]]);leaf(G,12,42,11,4,.45,C.dleaf,[[.7,1,2]],[[.4,.1,1]]);core(G,87,57);
 ob(G);ball(G,6,56,3,2,C.root);rect(G,4,53,5,1,C.root[3]);ol(G);
 tufts(G,26,55,C.tuft,3);tufts(G,58,57,C.tuft,2);
 /* middle terrace: a big leaf chewed half away, a burrow, a mushroom ring */
 leaf(G,76,76,18,7,.15,C.leaf,[[.2,1,4],[.45,1,3.5],[.7,-1,3],[.9,1,2.5]],[[.55,-.1,2],[.3,-.3,1.4]]);burrow(G,14,80,4);
 for(const[x,y]of[[50,98],[55,99],[8,96]])MK.shroom(G,x,y,['#e0c090','#b08a5a','#fff2d8'],['#d8c8a8'],3);tufts(G,42,72,C.tuft,3);
 /* the floor: the Glutton's two burrows, a dead leaf, bitten berries */
 burrow(G,9,152,6);burrow(G,86,154,6);leaf(G,64,132,10,4,-.4,C.dleaf,[[.5,-1,2.5]]);
 for(const[x,y]of[[16,128],[40,118]]){ob(G);ball(G,x,y,2.4,2.2,['#c0a0ff','#8a6ad8','#5a40a8','#3a2870','#22184a']);ol(G);px(G,x+1,y-1,C.core[0]);}
 tufts(G,30,156,C.tuft,3);tufts(G,70,152,C.tuft,2);return MK.cv(G);}
/* soil heaped round where the Glutton's ends go into the ground */
function fore(){const G=cg();for(const[x,y,r]of[[10,156,8],[86,157,8]]){ob(G);for(let i=-r;i<=r;i++){const h=Math.round(Math.sqrt(1-(i/r)**2)*5+hs(i,x)*1.2);for(let j=0;j<h;j++)px(G,x+i,y-j,j===h-1?C.soil[0]:j===h-2?C.soil[1]:C.soil[2]);}ol(G);for(let i=-r+2;i<r-1;i+=3)px(G,x+i,y-Math.round(Math.sqrt(1-(i/r)**2)*5)+1,C.peb[1]);}return MK.cv(G);}
const sign=signs({post:C.root,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)px(G,12+i+j,j,j===0?C.leaf[1]:C.leaf[2]);px(G,13,1,C.leaf[0]);},
 born:G=>{ball(G,16,6,1.6,1.4,C.apple);px(G,16,4,C.root[2]);}});
/* the Glutton arches out of the ground (18 Dec): its tail end is whole in the jar, its front end runs into the jar's floor, so on the map that end dives into a heap of earth */
const GH=MK.mound(22,9,[C.soil[0],C.soil[1],C.soil[2],C.soil[3],C.soil[4]],C.peb.slice(1,4),3,{fl:.5}),glut=boss({id:'B_glut',box:[-1,26,99,70],at:[-2,90],z:140,keep:[[10,30,90,70]],mask:(x,y)=>x>=76&&y>137+GH.top[Math.min(21,x-76)],enc:{k:'rise',dur:1.6,clip:x=>x>=76?137+GH.top[Math.min(21,x-76)]:146,shake:1},n:36,hx:48,bk:1});
const LF=[['.aa.','abbc','.bcc','..c.'],['..a.','.abb','abcc','.cc.'],['.a..','abb.','bbcc','.cc.']];

MAPS.glut={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,6,-.6,0],[1,13,-.4,70],[2,3,-.9,40]],C.cloud,sp,'gcl');
  /* leaves blowing across the map, tumbling */
  [[30,-1.2,0,0],[64,-.9,40,1],[110,-1.4,80,2],[140,-1,20,0]].forEach(([y,v,ph,c],i)=>{const x=drift(t,v*6,4,ph),yy=Math.round(y+Math.sin(t*.9+i)*3),fr=Math.floor(t*4+i)%3,L=c===2?C.dleaf:C.leaf;b.push({k:'lf'+c+fr,x,y:yy,w:4,h:4,cv:sp('lf'+c+fr,4,4,G=>grid(LF[fr],{a:L[0],b:L[2],c:L[3]},G,0,0))});});
  /* fireflies pulsing over the burrows and the leaves */
  [[20,70,0],[60,64,1.1],[30,112,2.2],[78,92,3.3],[52,140,4.4],[6,104,5.5]].forEach(([x,y,ph],i)=>{const p=Math.sin(t*2+ph*1.7),X=Math.round(x+Math.sin(t*.5+ph)*4),Y=Math.round(y+Math.cos(t*.7+ph)*2);if(p>-.3){const f=p>.5?0:1;b.push({k:'ff'+f,x:X-1,y:Y-1,w:3,h:3,cv:sp('ff'+f,3,3,G=>{if(!f){px(G,0,1,C.fly[2]);px(G,2,1,C.fly[2]);px(G,1,0,C.fly[2]);px(G,1,2,C.fly[2]);}px(G,1,1,f?C.fly[1]:C.fly[0]);})});}});
  /* the Glutton */
  {const f=glut.frame(t);if(f){b.push(f);b.push({k:'ghm',x:76,y:137,w:22,h:9,cv:GH,z:146});}}}};
})();
