/* Glasshouse (Greenhouse, Hothouse, Glasshouse Graft, Monstera, Watering Can): inside a Victorian glasshouse. White iron bays of glass with the sky and passing light in them,
   a curved roof of ribs, hanging fern baskets, a monstera with split leaves on the left, a potted lemon tree on the right, a staging bench of terracotta pots (cactus, succulent,
   geranium, seedlings) with a watering can, and terracotta tiles. Static: one cached frame, nothing live */
const GLI=['#ffffff','#e0eae4','#b8c8c0','#7a8e84'];
BGF.glass=(c,W,H,t,ly,u)=>{bgCel(c,'glass',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,cx=ix(.5);
  bgSky(g,nx,A,B,[[-170,'#9ad4f0'],[-90,'#b4e2f4'],[-40,'#d4f0f4'],[0,'#e4f6ee'],[1,'#3a1c12'],[2,'#3a1c12']]);
  /* the glass bays: iron mullions every 10 cells, transoms every 12, the panes tinted green with diagonal glints, round arches at the top of each bay */
  const Gl=new Map(),rf=-74;for(let i=0;i<nx;i++)for(let j=rf;j<-14;j++){const a=((i-cx)%10+10)%10,b=((j+2)%12+12)%12;let col=null;
   if(a===0)col=GLI[1];else if(a===1)col=GLI[3];else if(b===0)col=GLI[1];else if(b===1)col=GLI[2];else{const dg=((i+j*.6)%19+19)%19;col=dg<1.5?'#f4fffa':dg<3?(bnD(i,j,.5)?'#e0f6ee':'#c8ece4'):bnD(i,j,.2)?'#b8e2dc':null;}
   if(j<rf+6){const ar=Math.hypot(a-5,(j-rf-6)*1.1);if(ar>5&&ar<6.2)col=GLI[1];else if(ar>=6.2&&a!==0)col=GLI[2];}if(col)Gl.set(i+','+j,col);}bgLay(g,A,Gl);
  /* the curved roof: ribs fanning from the crown, a ridge, finials */
  const Rf=new Map();for(let i=0;i<nx;i++)for(let j=-170;j<rf;j++){const a=((i-cx)%10+10)%10,b=((j-rf)%9+9)%9;let col=a===0?GLI[1]:a===1?GLI[3]:b===0?GLI[1]:b===1?GLI[2]:((i*2-j)%23+23)%23<2?'#f0fff8':bnD(i,j,.35)?'#a8dcf0':'#c4e8f4';Rf.set(i+','+j,col);}
  for(const y of[-110,-146])for(let i=0;i<nx;i++){Rf.set(i+','+y,GLI[0]);Rf.set(i+','+(y+1),GLI[3]);if(i%6===0)bnS(Rf,i-1,y-3,['.k.','kkk','.k.'],{k:GLI[1]});}
  for(let i=0;i<nx;i++){Rf.set(i+','+rf,GLI[0]);Rf.set(i+','+(rf+1),GLI[3]);if(((i-cx)%10+10)%10===0)bnS(Rf,i-1,rf-2,['.k.','kkk'],{k:GLI[1]});}bgLay(g,A,Rf);
  /* the floor: terracotta tiles from the bench down, darker below the line */
  const Fl=new Map();for(let i=0;i<nx;i++)for(let j=-14;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/30)),a=((i+(Math.floor(j/4)&1)*4)%8+8)%8,b=((j%4)+4)%4;Fl.set(i+','+j,j===-14?'#e8a070':bnD(i,j,f)?'#3a1c12':a===0||b===0?'#8a4428':j<0?(bnD(i,j,.3)?'#c06a44':'#d07a50'):'#a8583a');}bgLay(g,A,Fl);
  /* the staging bench: slatted top, legs, a shelf below */
  const Bn=new Map(),b0=ix(.06),b1=ix(.94);for(let i=b0;i<=b1;i++){Bn.set(i+',-20','#e8c898');Bn.set(i+',-19','#a8784a');Bn.set(i+',-10','#c8a070');Bn.set(i+',-9','#8a5a30');}
  for(let i=b0+2;i<b1;i+=16)for(let j=-18;j<0;j++){Bn.set(i+','+j,'#a8784a');Bn.set((i+1)+','+j,'#6a4220');}bgLay(g,A,Bn,'#3a2010');
  /* terracotta pots with plants on the bench */
  const Po=[],pot=(x,y,w,pl)=>{const m=new Map();for(let r=0;r<5;r++){const hw=w-(r>1?Math.floor((r-1)/2):0);for(let a=-hw;a<=hw;a++)m.set((x+a)+','+(y-r),r===4?(a<0?'#f0a070':'#c86a40'):r===3?'#8a4428':a<-hw+2?'#e08a5a':a>hw-2?'#9a4a2a':'#c06a44');}
   for(const[dx,dy,col]of pl)m.set((x+dx)+','+(y-5+dy),col);Po.push(m);};
  const cac=[];for(let j=0;j>-8;j--){cac.push([0,j,'#4a9a4a'],[1,j,'#2f7a3a']);if(j===-3){cac.push([-2,j,'#4a9a4a'],[-1,j,'#4a9a4a'],[-2,j-1,'#4a9a4a'],[-2,j-2,'#4a9a4a']);}if(j===-5){cac.push([2,j,'#2f7a3a'],[3,j,'#2f7a3a'],[3,j-1,'#2f7a3a']);}}cac.push([0,-8,'#ff6aa0']);
  const suc=[[-2,0,'#7ac8a0'],[-1,-1,'#a8e8c0'],[0,-2,'#c8f8e0'],[1,-1,'#a8e8c0'],[2,0,'#7ac8a0'],[0,-1,'#7ac8a0'],[-1,0,'#5aa880'],[1,0,'#5aa880'],[0,0,'#4a9a70'],[-3,0,'#5aa880'],[3,0,'#5aa880']];
  const ger=[];for(const[a,b]of[[-2,-4],[1,-5],[3,-3],[-1,-6]]){ger.push([a,b,'#e8384a'],[a+1,b,'#ff6a7a'],[a,b+1,'#b8243a']);}for(let k=-3;k<=3;k++)ger.push([k,-1,'#3f9a35'],[k,0,'#2f7a2a']);ger.push([0,-2,'#3f9a35'],[-1,-3,'#3f9a35'],[2,-2,'#3f9a35']);
  const sed=[];for(const a of[-3,-1,1,3])sed.push([a,0,'#3f9a35'],[a,-1,'#6ac84a'],[a-1,-2,'#8ad86a'],[a+1,-2,'#8ad86a']);
  pot(ix(.37),-20,3,cac);pot(ix(.44),-20,3,suc);pot(ix(.56),-20,3,ger);pot(ix(.63),-20,3,sed);pot(ix(.37),-10,2,sed);pot(ix(.63),-10,2,suc);
  for(const m of Po)bgLay(g,A,m,'#3a1a0c');
  /* a watering can on the bench */
  const Wc=new Map();bnS(Wc,ix(.48)-3,-26,['....kkk.....','...k...k....','..ssssss...s','.sSSSSSss.s.','.sSSSSSsss..','.sSSSSSss...','.sssssss....'],{k:'#4a7a8a',s:'#4a8a9a',S:'#8acad8'});bgLay(g,A,Wc,'#1a3a44');
  /* the monstera on the left: split leaves on long stems from a big pot */
  const Mp=new Map(),Mls=[],mx=ix(.11),leaf=(x,y,r,fl)=>{const Ms=new Map();for(let j=-r;j<=r;j++)for(let i=-r-2;i<=r+2;i++){const d=Math.hypot(i/1.3,(j+(j>0?j*.25:0)))/r;if(d>1)continue;const ii=i*(fl?-1:1),an=Math.atan2(j,ii);
     const sl=d>.4&&Math.abs(((an/Math.PI*4.5)%1+1)%1-.5)<.04+.1*d,hole=d>.25&&d<.42&&Math.abs(((an/Math.PI*3+.2)%1+1)%1-.5)<.08;if(sl||hole)continue;const mid=Math.abs(j)<.6&&ii>-r*.2;
     Ms.set((x+i)+','+(y+j),mid?'#8ad06a':d>.85?'#1d5c2e':ii*.4-j>1?'#5ab04a':ii*.4-j>-2?'#3f8a3a':'#2f7a3a');}Mls.push(Ms);};
  for(const[dx,y,r,fl]of[[-9,-56,9,0],[8,-58,7,1],[11,-38,7,1],[-12,-36,8,0],[0,-46,7,1]]){const x=mx+dx;for(let j=y;j<-20;j++){const sx=Math.round(mx+(x-mx)*(-20-j)/(-20-y));Mp.set(sx+','+j,'#3f8a3a');}leaf(x,y,r,fl);}
  bgLay(g,A,Mp,'#1d4a20');for(const m of Mls)bgLay(g,A,m,'#103a1a');pot(mx,-20,6,[]);bgLay(g,A,Po.pop(),'#3a1a0c');
  /* the lemon tree on the right */
  const Lt=new Map(),Lv=new Map(),lx=ix(.86);for(let j=-40;j<-20;j++){Lt.set(lx+','+j,'#6a4220');Lt.set((lx+1)+','+j,'#4a2a14');}
  for(const[dx,dy,r,sd]of[[0,-48,8,1],[-6,-44,6,2],[6,-43,6,3],[-3,-54,6,4],[4,-53,5,5]])bgClump(Lv,lx+dx,dy,r,['#8ad86a','#5aae4a','#3f8a3a','#2f6a2a','#1d4a20'],sd);
  for(const[dx,dy]of[[-5,-46],[4,-41],[0,-52],[7,-49],[-8,-42],[2,-45],[-2,-56]])bnS(Lv,lx+dx,dy,['YY','yY','.y'],{Y:'#fff070',y:'#f0c820'});
  bgLay(g,A,Lt,'#2a1408');bgLay(g,A,Lv,'#123a14');pot(lx,-20,6,[]);bgLay(g,A,Po.pop(),'#3a1a0c');
  /* fern baskets hanging from the roof */
  const Hb=new Map();for(const f of[.3,.7]){const x=ix(f);for(let j=rf+2;j<-48;j++)if(j%2)Hb.set(x+','+j,'#6a6a6a');for(let a=-4;a<=4;a++)for(let b=0;b<3;b++)if(Math.abs(a)<=4-b)Hb.set((x+a)+','+(-48+b),b===0?'#c8a070':(a+b)%2?'#8a5a30':'#a8784a');
   for(let k=0;k<9;k++){const a=k-4,L=3+Math.floor(hsh(k*3.1+f)*6);for(let r=0;r<L;r++)Hb.set((x+a+Math.round(a*r*.15))+','+(-49+r+(r>0?1:0)),r%2?'#5aae4a':'#3f8a3a');}}
  bgLay(g,A,Hb,'#1d3a1a');
 });};
