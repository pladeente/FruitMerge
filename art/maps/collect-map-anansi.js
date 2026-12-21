/* ---------- Anansi's map (art/maps/collect-map-anansi.js, 18 Dec 2026): the forest at night, the same wood as his jar. A giant kapok stands on the right, pale bark studded with thorns,
 its buttress roots on the floor; a web is strung between its two branches with story cocoons caught in it. On the left a dark odum tree holds the hornets' gourd,
 the gum doll waits by the top path with her bowl of yams (the trick that caught the fairy Mmoatia), Onini the python lies coiled on a fallen log, and Osebo the leopard's eyes watch from the ferns.
 Anansi hangs from the kapok's lower branch over the boss stop, drawn by his own jar scene (FXS.B_collect, map mode) at his true size, and drops down his thread when the cherry arrives.
 Fireflies turn on closed loops, the hornets circle on a whole cycle, the stars twinkle and the dew glints on fixed beats: nothing visibly restarts. ---------- */
(function(){const{W,H,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,boss,rock}=MK;
const C={sky:['#04050f','#05071a','#070a20','#0a0e28','#0e1430','#121a3a','#182244','#1e2a4e','#263458'],
 far:['#10122a','#0c0e22','#0a0b1c'],far2:['#0a0b1c','#08091a','#070816'],
 g1:['#3e6a52','#345c46','#2a4e3c','#224232','#1a3628'],g2:['#3a6450','#305644','#284a3a','#203e30','#183226'],g3:['#4a3e30','#3e3428','#342a20','#2a2218','#201a12'],
 stone:['#6e6e86','#585872','#46465e','#36364c','#26263a'],path:['#8a6e50','#765c42','#634c36','#503c2a','#3c2c1e'],pf:['#9a7e5e','#8a6e50','#765c42','#634c36','#503c2a'],
 bark:['#8a7c76','#6e625e','#564a48','#40363a','#2c2426','#1c1618'],odum:['#3a3436','#2e282a','#221e20','#181416'],
 fern:['#3e8a4a','#2e6a3a','#1c4a2a','#123620'],leaf:['#2e6a3a','#24563a','#1c4a2a','#143a20','#0e2c18'],
 silk:['#eeeefa','#d2d2e6','#bcbcd6','#a2a2c2','#6e6e90'],web:['#8a8aa8','#6a6a8a'],gourd:['#b8781a','#7a4a0e','#5a360a','#3e2006'],
 snake:['#c8a24a','#8e6e2a','#5e4a1c','#3a2e12'],snk2:['#4a3a18','#2e2410'],wood:['#6c4a30','#56381f','#422a16','#2e1c0e','#1e1208'],
 doll:['#4a2e1e','#3a2214','#2a180c'],yam:['#d8a86a','#b07a3a','#7a5226'],bowl:['#a8441c','#7a2e12'],cloth:['#e4aa34','#b8781a','#7a4a0e','#3e2006'],
 star:['#5a5c94','#a8b0e0','#fff6d8'],moon:['#fff6d8','#e8dcb4','#c8bc98','#9a9078'],fly:['#e4ff74','#8ee05a','#4a7a2a'],hornet:['#ffcc3a','#1a1408'],
 eye:['#e8f060','#a8b020'],toad:['#e8dcc4','#b42a26','#e25634','#f6f0dc']};
const sp=sprs();
/* where Anansi hangs: his thread meets the lower branch at TX, TY; the branch runs from the kapok to BX0 */
const TX=65,TY=78,BX0=63;
/* the kapok: a pale grey trunk on the right edge, thorns on its bark, buttress roots flaring on the floor, an upper branch and a lower one */
function kapok(G){ob(G);const id=G.n;
 for(let y=0;y<=158;y++){const root=y>136?Math.pow((y-136)/22,1.5)*9:0,l=Math.round(86-root-(y<40?(40-y)*.04:0)),r=W+2;
  for(let x=l;x<r;x++){const e=x-l;let v=e<2?0:e<4?1:e<7?2:3;if((x*5+(y>>3))%7===0&&e>1)v=Math.min(5,v+1);if(by(x,y)<.05&&e>1&&e<7)v=Math.max(0,v-1);px(G,x,y,C.bark[v]);}
  /* thorns: cones on the lit edge and pale studs on the face */
  if(y%7===3&&y<138){const tx=l-1;px(G,tx,y,C.bark[1]);px(G,tx,y+1,C.bark[2]);px(G,tx-1,y+1,C.bark[1]);}
  if(y%11===6&&y<138){const sx=l+3+((y*7)%5);px(G,sx,y,C.bark[0]);px(G,sx,y+1,C.bark[4]);}}
 /* buttress fins on the floor, catching the moon on their edges */
 for(const[x0,y0,ln]of[[84,141,9],[80,148,8]])for(let k=0;k<ln;k++){const x=x0-k,y=y0+Math.round(k*.9);for(let j=y;j<=158;j++)px(G,x,j,j===y?C.bark[0]:C.bark[3]);}
 /* the lower branch, thick at the trunk and thinning to the left */
 branch(G,0,0);
 /* the upper branch, thinner, reaching left above the web */
 for(let x=66;x<=86;x++){const u=(86-x)/20,th=Math.round(4-u*2),sag=Math.round(Math.sin(u*3)*1.5);for(let j=0;j<th;j++){const y=38+sag+j;px(G,x,y,j===0?C.bark[1]:j===th-1?C.bark[4]:C.bark[2]);}}
 ol(G,id);}
/* the lower branch, drawn into G at an offset (the world draws it, and a small front piece over Anansi's thread reuses it) */
function branch(G,ox,oy,x0=BX0,x1=86){for(let x=x0;x<=x1;x++){const u=(86-x)/(86-BX0),th=Math.round(6-u*3),sag=Math.round(Math.sin(u*2.6)*1.5);for(let j=0;j<th;j++){const y=TY-4+sag+j;
  px(G,x-ox,y-oy,j===0?C.bark[0]:j===th-1?C.bark[5]:j===th-2?C.bark[4]:(x*2+j*5)%13===0?C.bark[4]:C.bark[2]);}}}
/* the web strung in the frame of the kapok and its two branches: spokes from a hub out to the bark, and rings joining the spokes with straight threads */
const WX=77,WY=57,WEB=[];
function web(G){const free=(x,y)=>{const c=gt(G,x,y);return c!=null&&own(G,x,y,-3);},N=13,S=[];
 for(let k=0;k<N;k++){const a=k/N*Math.PI*2+.2,dx=Math.cos(a),dy=Math.sin(a)*1.7;let L=0;while(L<40){const x=Math.round(WX+dx*(L+1)),y=Math.round(WY+dy*(L+1));if(!free(x,y)||x<67)break;L++;}S.push([dx,dy,L]);
  for(let r=1;r<=L;r++)px(G,Math.round(WX+dx*r),Math.round(WY+dy*r),C.web[0]);}
 const seg=(x0,y0,x1,y1,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);if(free(x,y)&&gt(G,x,y)!==C.web[0])px(G,x,y,c);}};
 for(const f of[.24,.42,.6,.78,.94])for(let k=0;k<N;k++){const A=S[k],B=S[(k+1)%N],x0=WX+A[0]*A[2]*f,y0=WY+A[1]*A[2]*f,x1=WX+B[0]*B[2]*f,y1=WY+B[1]*B[2]*f;seg(x0,y0,x1,y1,C.web[1]);if(k%3===1&&f>.3)WEB.push([Math.round(x0),Math.round(y0)]);}
 px(G,WX,WY,C.silk[1]);}
/* a story cocoon caught in the web or hung on a short thread: pale silk, a dark band, a tied tail */
function cocoon(G,x,y,th){ob(G);for(let j=0;j<th;j++)px(G,x,y+j,C.silk[4]);const W2=[0,1,1.5,2,2,2,1.5,1,0],y0=y+th;
 for(let j=0;j<W2.length;j++){const hw=Math.round(W2[j]);for(let i=-hw;i<=hw;i++)px(G,x+i,y0+j,i===-hw?C.silk[0]:(i-j+20)%3===0?C.silk[3]:i===hw?C.silk[3]:C.silk[2]);}px(G,x,y0+W2.length,C.silk[4]);ol(G);}
/* the odum: a dark tree on the middle ledge's left, one long arm reaching right with the hornets' gourd */
const GX=19,GY=78;
function odum(G){ob(G);const id=G.n;rope(G,[[6,103,2.6],[7,90,2.1],[6,76,1.7],[5,64,1.3]],C.odum);rope(G,[[6,82,1.3],[12,77,1],[GX,GY-6,.6]],C.odum);rope(G,[[6,72,1],[1,66,.6]],C.odum);
 for(const s of[-1,1])rope(G,[[6+s,101,1.2],[6+s*3.5,104,.6]],C.odum);ol(G,id);
 /* its crown, a dark mass of leaves at the top left */
 ob(G);for(const[x,y,rx,ry]of[[4,60,7,5],[12,62,5,4],[-1,66,5,4],[9,56,5,3.5]])ball(G,x,y,rx,ry,C.leaf);ol(G);
 /* the hornets' gourd on a cord */
 ob(G);for(let j=0;j<5;j++)px(G,GX,GY-6+j,C.silk[4]);for(let j=-4;j<=4;j++){const hw=Math.round(Math.sqrt(1-(j/4.4)**2)*(j<-1?1.6:3.2));for(let i=-hw;i<=hw;i++)px(G,GX+i,GY+2+j,i===-hw?C.gourd[0]:i<0?C.gourd[0]:i<2?C.gourd[1]:C.gourd[2]);}
 px(G,GX,GY+4,C.hornet[1]);px(G,GX-1,GY+4,C.hornet[1]);ol(G);}
/* the gum doll by the top path: a little carved figure with a bowl of yams on her lap (Anansi's trick for the fairy Mmoatia) */
function doll(G,x,y){ob(G);grid(['..hh..','.hhhh.','.hfhf.','..hh..','.bbbb.','bbbbbb','.bbbb.','.b..b.'],{h:C.doll[0],f:C.doll[2],b:C.doll[1]},G,x-3,y-8);ol(G);
 ob(G);grid(['.yy.y.','yyyyyy','rrrrrr','.rrrr.'],{y:C.yam[0],r:C.bowl[0]},G,x-3,y-7+2);for(let i=0;i<6;i++)if(own(G,x-3+i,y-4))px(G,x-3+i,y-3,C.bowl[1]);ol(G);
 /* a sticky sheen of gum on her */px(G,x-1,y-7,'#9a7a5a');px(G,x+1,y-3,'#7a5a3a');}
/* a fallen log on the floor, with Onini the python coiled on it, head raised */
const LX=34,LY=120;
function log(G){ob(G);rect(G,LX,LY-4,17,5,(i,j)=>j===0?C.wood[0]:j===4?C.wood[4]:i===0?C.wood[1]:(i*3+j*7)%11===0?C.wood[3]:C.wood[2]);for(let j=0;j<5;j++){px(G,LX+16,LY-4+j,j===2?C.wood[4]:C.wood[1]);}ol(G);
 /* Onini lies along the log in slow curves, his tail hanging off one end and his head lowered off the other, towards the path */
 ob(G);const id=G.n;rope(G,[[LX+17.5,LY-1,1],[LX+17,LY-4,1.4],[LX+14,LY-6.4,1.8],[LX+10,LY-5.6,2],[LX+6,LY-6.8,2],[LX+2.5,LY-5.8,1.8],[LX,LY-3.5,1.5]],C.snake);
 for(let i=1;i<17;i++){if(i%4>1)continue;for(let yy=LY-9;yy<=LY-3;yy++)if(own(G,LX+i,yy,id)&&!own(G,LX+i,yy-1,id)){px(G,LX+i,yy+1,C.snk2[0]);px(G,LX+i,yy+2,C.snk2[1]);if(i%4===0)px(G,LX+i,yy+3,C.snk2[0]);break;}}
 ball(G,LX-2,LY-2.4,2.4,1.6,C.snake,{lx:-.2,ly:-.8});px(G,LX-2,LY-3,'#e4ff74');px(G,LX-2,LY-4,C.snk2[1]);px(G,LX-4,LY-2,C.snk2[1]);ol(G,id);}
/* a fern: fronds fanning out of a clump */
function fern(G,x,y,n=5,s=1){ob(G);for(let k=0;k<n;k++){const a=Math.PI*(1.12+.76*k/(n-1)),ln=(5+hs(x,k)*3)*s;for(let r=0;r<ln;r++){const X=Math.round(x+Math.cos(a)*r),Y=Math.round(y+Math.sin(a)*r*.8+r*r*.03);px(G,X,Y,r<2?C.fern[2]:C.fern[1]);if(r%2===1){px(G,X,Y-1,C.fern[0]);}}}ol(G);}
/* a toadstool, the same as the jar floor's */
function toad(G,x,y){ob(G);for(let j=0;j<3;j++)px(G,x,y-j,C.toad[0]);for(let k=-2;k<=2;k++)px(G,x+k,y-3,C.toad[1]);px(G,x-1,y-4,C.toad[2]);px(G,x,y-4,C.toad[1]);px(G,x+1,y-4,C.toad[2]);px(G,x,y-3,C.toad[3]);ol(G);}
function world(){const G=cg();sky(G,C.sky,{pw:1.1});
 /* the river of stars, faint and dithered, across the sky */
 for(let y=0;y<30;y++)for(let x=0;x<W;x++){const d=Math.abs((x-6)-(y*1.6))-7;if(d<0&&by(x,y)<.12*(1+d/7))px(G,x,y,'#2c2a5c');}
 stars(G,26,[C.star[0],C.star[1],C.star[0],C.star[2]],26,[16,12,8]);moon(G,16,12,6,C.moon);
 ridge(G,x=>8+Math.round(4*Math.abs(Math.sin(x*.19))+2*Math.sin(x*.05)),C.far,{lit:1});ridge(G,x=>3+Math.round(4*Math.abs(Math.sin(x*.26+2))+Math.sin(x*.09)),C.far2,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v,d)=>z===5&&v===2&&hs(x,y)>.93?C.leaf[2]:null});
 wall(G,2,C.stone,{st:'stone',moss:[C.fern[1],C.fern[2]]});wall(G,4,C.stone,{st:'stone',moss:[C.fern[1],C.fern[2]]});
 lane(G,{p:C.path,f:C.pf,st:'sand'});
 /* the right: the kapok and its web with the story cocoons */
 kapok(G);web(G);cocoon(G,70,41,3);cocoon(G,81,59,0);
 /* the top ledge: the gum doll, ferns, a toadstool */
 doll(G,12,48);fern(G,4,58,5);fern(G,18,54,4,.8);toad(G,44,48);fern(G,62,52,4,.8);
 /* the middle ledge: the odum with the hornets' gourd, ferns */
 odum(G);fern(G,14,102,5);fern(G,48,100,4,.8);toad(G,58,96);
 /* the floor: the python's log, ferns where Osebo hides */
 log(G);fern(G,6,136,6,1.2);fern(G,14,128,5);fern(G,6,150,5);toad(G,20,152);tufts(G,40,140,C.fern,3);
 return MK.cv(G);}
function fore(){const G=cg();fern(G,2,159,6,1.3);fern(G,46,159,4);return MK.cv(G);}
const sign=signs({post:C.bark.slice(1,4),board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,14,1,'#1a1012');px(G,13,0,'#1a1012');px(G,15,0,'#1a1012');px(G,13,2,'#1a1012');px(G,15,2,'#1a1012');px(G,14,0,'#e4aa34');},
 born:G=>{px(G,16,3,C.silk[1]);px(G,16,4,C.silk[1]);px(G,16,5,C.silk[0]);}});
/* Anansi: the thread cut at jar row 8 sits under the lower branch (TY), his thread at TX */
/* his thread, whole in every frame: a one-cell silk line in the jar falls between two map cells one column in five and the capture drops it.
   Its column is the top thread cell's; every empty cell under it is filled, past his hand, down to his cap (the first long run of body) */
const THC=[[0xd2,0xd2,0xe6],[0xf8,0xf8,0xff]],isTh=(D,q)=>D[q+3]&&THC.some(c=>D[q]===c[0]&&D[q+1]===c[1]&&D[q+2]===c[2]);
function thread(D,ow,oh){let c=-1;for(let j=0;j<oh&&c<0;j++)for(let i=0;i<ow;i++)if(isTh(D,(j*ow+i)*4)){c=i;break;}if(c<0)return;
 let j=0;while(j<oh){const q=(j*ow+c)*4;if(!D[q+3]){D[q]=0xd2;D[q+1]=0xd2;D[q+2]=0xe6;D[q+3]=255;j++;continue;}if(isTh(D,q)){j++;continue;}
  let r=0;while(j+r<oh&&D[((j+r)*ow+c)*4+3]&&!isTh(D,((j+r)*ow+c)*4))r++;if(r>=4)break;j+=r;}
 /* above his cap the thread is one cell wide: a second thread cell beside it (the line landing across two map cells) goes */
 for(let y=0;y<j;y++)for(const i of[c-1,c+1]){if(i<0||i>=ow)continue;const q=(y*ow+i)*4;if(isTh(D,q))D[q+3]=0;}}
const AN=boss({id:'B_collect',box:[10,8,76,80],at:[35,TY],q:5,z:159.5,lay:['back','front'],lv:()=>({map:1,hp:.95}),n:36,hx:48,bk:1,post:thread});
const BR=sp('anbr',14,8,G=>{branch(G,TX-7,TY-5,TX-3,TX+3);for(let y=0;y<8;y++)if(gt(G,7,y)){px(G,7,y,C.silk[y%2?1:3]);if(y%2)px(G,6,y,C.silk[3]);else px(G,8,y,C.silk[3]);}});
const DROP=1.3;
MAPS.collect={world,fore,sign,
 fx(b,t,P,st){
  /* the hornets circle their gourd on a whole 3 s loop */
  for(let i=0;i<4;i++){const a=t*Math.PI*2/3*(i%2?1:-1)+i*1.6,x=Math.round(GX+Math.cos(a)*(5+i%2*2)),y=Math.round(GY+2+Math.sin(a*2)*3),f=Math.floor(t*12+i)%2;
   b.push({k:'hn'+f,x,y:y-1,w:2,h:2,cv:sp('hn'+f,2,2,G=>{px(G,0,1,C.hornet[0]);px(G,1,1,C.hornet[1]);if(f)px(G,0,0,'#e4e8ff');})});}
  /* fireflies on closed loops, each blinking on its own beat */
  for(let i=0;i<9;i++){const cx=4+hs(i,1)*56,cy=[66,96,118,140][i%4]+hs(i,2)*8,a=t*(.5+hs(i,3)*.4)+i*2,x=Math.round(cx+Math.cos(a)*4),y=Math.round(cy+Math.sin(a*2)*2);
   const on=Math.sin(t*1.3+i*1.7)>0;if(!on)continue;const br=Math.sin(t*1.3+i*1.7)>.6;b.push({k:'ff'+(br?1:0),x,y,w:1,h:1,cv:sp('ff'+(br?1:0),1,1,G=>px(G,0,0,br?C.fly[0]:C.fly[1]))});}
  /* the stars twinkle */
  for(let i=0;i<6;i++){const x=Math.floor(hs(i,21)*90)+3,y=Math.floor(hs(i,22)*22)+1;if(Math.hypot(x-16,y-12)<9)continue;if(((t*1.5+hs(i,23)*9)|0)%5===0)b.push({k:'st',x,y,w:1,h:1,cv:sp('st',1,1,G=>px(G,0,0,'#ffffff'))});}
  /* dew on the web catches the moon */
  for(let k=0;k<WEB.length;k++){if(((t*1.1+k*.7)|0)%5!==0)continue;b.push({k:'dw',x:WEB[k][0],y:WEB[k][1],w:1,h:1,cv:sp('dw',1,1,G=>px(G,0,0,'#e8f4ff'))});}
  /* the python's tongue flicks */
  {const f=Math.floor(t*6)%12;if(f<3)b.push({k:'tg'+(f%2),x:LX-7,y:LY-2,w:3,h:2,cv:sp('tg'+(f%2),3,2,G=>{px(G,2,0,'#b42a26');if(f%2){px(G,1,0,'#b42a26');px(G,0,1,'#b42a26');px(G,0,0,'#b42a26');}})});}
  /* Osebo's eyes in the ferns: open, a slow blink, open, then gone for a while */
  {const u=t%8;if(u<5){const op=!(u>2.2&&u<2.45);b.push({k:'os'+(op?1:0),x:8,y:131,w:6,h:1,cv:sp('os'+(op?1:0),6,1,G=>{for(const e of[0,4]){px(G,e,0,op?C.eye[0]:C.fern[2]);if(op)px(G,e+1,0,C.eye[1]);}})});}}
  /* Anansi hangs over the boss stop; when the cherry arrives he drops down his thread from under the branch */
  {const ea=MK.ST.ea;if(ea>=0){const f=AN.frame(t);if(f){if(ea<DROP){const u=ea/DROP,v=1-Math.pow(1-u,3),dy=Math.round(16*(1-v)),key='anE',c=MK.__an||(MK.__an=document.createElement('canvas'));c.width=f.w;c.height=f.h;const x=c.getContext('2d');x.clearRect(0,0,f.w,f.h);x.drawImage(f.cv,0,-dy);
     /* he lowers himself from the branch and comes clear of the dark on the jar's own dither */{const im=x.getImageData(0,0,f.w,f.h),D=im.data;for(let j=0;j<f.h;j++)for(let i=0;i<f.w;i++)if(by(i+f.x,j+f.y)>=Math.min(1,u*1.4))D[(j*f.w+i)*4+3]=0;x.putImageData(im,0,0);}
          b.push(Object.assign({},f,{cv:c,k:key}));}else b.push(f);}}
   /* the branch over his thread's end, with a wrap of silk */
   b.push({k:'anbr',x:TX-7,y:TY-5,w:14,h:8,cv:BR,z:200});}}};
})();
