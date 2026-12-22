/* Beehive (Beehive, Honeycomb, Busy Bee, Queen Bee, Honey Pot): inside the hive. A wall of honeycomb with wax walls lit from the upper left, cells full of honey with a shine,
   capped cells, a few open empty cells, darker toward the edges, and a ridge of honey along the line.
   Live: worker bees fly loops with two wing poses, the queen walks along her row, honey drips grow on four cells and fall as drops, and a shine runs over the honey */
const HVY=['#fff6c0','#ffd84a','#f0a820','#c07810','#7a4808'];
const HVD={'#fff6c0':'#f0c860','#ffd84a':'#e0a828','#f0a820':'#c07810','#c07810':'#8a5008','#fff8d0':'#e8c878','#e8c060':'#b88a30','#f8e08a':'#d8b058','#e08a10':'#a85a08','#f0a020':'#b86e10','#c06808':'#8a4808','#2a1404':'#1a0c02','#4a2a0c':'#2a1404','#5a340e':'#3a1c06','#fff0e0':'#d8b8a0'};
const hvCell=(i,j)=>{const sy=7,sx=8,r0=Math.floor(j/sy);let b1=1e9,b2=1e9,bc=null;for(let r=r0-1;r<=r0+1;r++){const ox=(r&1)?4:0;const c0=Math.floor((i-ox)/sx);for(let q=c0-1;q<=c0+1;q++){const x=q*sx+ox+3.5,y=r*sy+3,d=Math.hypot(i-x,(j-y)*1.15);if(d<b1){b2=b1;b1=d;bc=[q,r,x,y];}else if(d<b2)b2=d;}}return{d:b1,e:b2-b1,q:bc[0],r:bc[1],x:bc[2],y:bc[3]};};
BGF.hive=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'hive',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-170,'#2a1404'],[0,'#3a1c06'],[1,'#140802'],[2,'#140802']]);
  const Cm=new Map();for(let i=0;i<nx;i++)for(let j=-170;j<=0;j++){const h=hvCell(i,j),k=hsh(h.q*3.7+h.r*5.1),edge=Math.min(1,Math.max(Math.abs(i-nx/2)/(nx*.5)-.55,0)*1.6+Math.max(0,(-j-70)/90)),dx=i-h.x,dy=j-h.y;let col;
   if(h.e<1.3)col=dx+dy<-1?HVY[1]:dx+dy>1?HVY[3]:HVY[2];else if(h.e<2.2)col=dx+dy<0?HVY[0]:HVY[3];
   else if(k<.18){col=dy<-1?'#2a1404':bnD(i,j,.5)?'#4a2a0c':'#5a340e';}
   else if(k<.42)col=dx+dy<-2?'#fff8d0':dx+dy>2?'#e8c060':'#f8e08a';
   else{const sh=dx<-1&&dy<-1&&dx>-3;col=sh?'#fff6c0':dy>1.5?'#c06808':bnD(i,j,.3)?'#e08a10':'#f0a020';}
   if(j<-74)col=HVD[col]||col;Cm.set(i+','+j,col);}bgLay(g,A,Cm);
  /* a ridge of honey along the line, glossy, then dark wax below */
  const Hy=new Map();for(let i=0;i<nx;i++){const tp=-3+Math.round(Math.sin(i*.31)*1.1+Math.sin(i*.9)*.6);for(let j=tp;j<=34;j++){const e=j-tp,f=Math.min(1,Math.max(0,(j-2)/24));Hy.set(i+','+j,e===0?HVY[0]:e===1?HVY[1]:j<2?(bnD(i,j,.4)?HVY[3]:HVY[2]):bnD(i,j,f)?'#140802':'#3a1c06');}}
  bgLay(g,A,Hy,'#4a2604');
 });
 const{ix}=G;
 if(!RMO)for(let k=0;k<4;k++){ /* honey drips: a bead grows under a cell, stretches, lets go and falls */
 const x=ix([.14,.38,.66,.9][k]),y0=[-58,-44,-62,-36][k],per=5+k*.8,p=((T+k*1.7)%per)/per,col=HVY[2];
  if(p<.6){const L=Math.floor(p/.6*4);for(let a=0;a<=L;a++)bgPx(c,G,x,y0+a,a===L?HVY[1]:col);if(L>1)bgPx(c,G,x,y0+L,HVY[0]);}
  else{const q=(p-.6)/.4,y=y0+4+Math.floor(q*q*(-4-y0));if(y<-3){bgPx(c,G,x,y,HVY[1]);bgPx(c,G,x,y+1,HVY[2]);bgPx(c,G,x,y-1,HVY[0]);}bgPx(c,G,x,y0,col);}}
 /* a shine that crosses the honey ridge */
 if(!RMO){const x=Math.floor((T*9)%(G.nx+40))-20+Math.floor(-.45*W/G.Q);for(let a=0;a<3;a++)bgPx(c,G,x+a,-3+Math.round(Math.sin((x+a)*.31)*1.1+Math.sin((x+a)*.9)*.6),'#ffffff');}
 /* the queen: longer, a gold crown, walks along her row and turns */
 {const s=Math.sin(T*.16),x=ix(.5)+Math.round(s*22),y=-30,f=Math.cos(T*.16)<0,st=Math.floor(T*4)%2;
  bnSpr(c,G,'hvq'+st,x-5,y,[['....y.y.y..','....yyyyy..','..ww.ww....','.wwwwww....','ykykykykkK.','kykykykykKK','.kkkkkkkk..','..l.l.l....'],['....y.y.y..','....yyyyy..','..ww.ww....','.wwwwww....','ykykykykkK.','kykykykykKK','.kkkkkkkk..','.l.l.l.....']][st],{y:'#ffd84a',w:'#e0f4ff',k:'#2a1808',K:'#4a3018',l:'#2a1808'},f);}
 /* workers flying loops */
 for(let k=0;k<7;k++){const a=T*(.35+k*.05)+k*2.1,b=T*(.5+k*.07)+k,x=ix(.5)+Math.round(Math.sin(a)*(30+k*4)),y=-34+Math.round(Math.sin(b)*(14+k*2))-k*2,dx=Math.cos(a),wf=(Math.floor(T*14)+k)%2;
  bnSpr(c,G,'hvb'+wf,x-3,y,wf?['..ww...','..www..','.ykykK.','kykykKK','.kkkk..']:['.......','.wwww..','.ykykK.','kykykKK','.kkkk..'],{y:'#ffd84a',w:'#e0f4ff',k:'#2a1808',K:'#4a3018'},dx<0);}};
