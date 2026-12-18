/* The Deep (Pressure: beat the depth 12 boss): far under the sea. Light shafts from the surface fade into dark blue water; on the sea floor along the line sit rocks, pink and orange coral, an open clam and kelp on both sides.
   Live: the kelp sways between two drawn poses; bubbles rise from the clam and a vent, wobbling a cell side to side and breaking up in dither near the top; a school of five fish swims across and wraps off screen; a jellyfish pulses through four drawn frames as it bobs */
const DFI=[['..KK.K','.KYYKK','KYeYYK','.KyyKK','..KK.K'],['..KK..','.KYYKK','KYeYYK','.KyyKK','..KK..']],DFP={K:'#1a2a3a',Y:'#ffb83a',y:'#e8802a',e:'#1a2a3a'},
 DJE=[['..KKKK..','.KPPPPK.','KPpPPPPK','KppppppK','.K.K.K..','.P.P.P..','..P.P.P.','.P.P.P..'],['..KKKK..','.KPPPPK.','KPpPPPPK','KKKKKKKK','.P.P.P..','..P.P.P.','.P.P.P..','.P.P.P..'],
  ['.KKKKKK.','KPPPPPPK','KPpPPPPK','.KKKKKK.','..P.P.P.','..P.P.P.','.P.P.P..','..P.P.P.'],['..KKKK..','.KPPPPK.','KPpPPPPK','KppppppK','.K.K.K..','..P.P.P.','.P.P.P..','..P.P.P.']],DJP={K:'#6a3a8a',P:'#e8a8f0',p:'#c47ade'};
BGF.deep=(c,W,H,t,ly,u)=>{const T=RMO?0:t,fr=RMO?0:Math.floor(T*1.25)%2;
 const G=bgCel(c,'deep',W,H,ly,u,fr,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#2a86b0'],[-140,'#1e6a96'],[-90,'#155478'],[-50,'#0f4062'],[-18,'#0c3252'],[0,'#0a2a46'],[1,'#13405a'],[30,'#0e3248'],[90,'#0a2436']],
   (i,j)=>{if(j>-4)return 0;const s=i-j*.3;return [[ix(.12),7],[ix(.43),5],[ix(.7),8],[ix(.95),4]].some(([x0,w])=>s>=x0&&s<x0+w)&&bnD(i,j,.12+.25*Math.min(1,-j/120))?[.35,[160,220,240]]:0;}); /* four shafts from the surface, stronger higher up */
  /* the sea floor: a sandy ridge with rocks */
  const F=new Map(),top=i=>-3+Math.round(1.5*Math.sin(i*.11)+Math.sin(i*.27+2));
  for(let i=0;i<nx;i++){const t1=top(i);for(let j=t1;j<=0;j++)F.set(i+','+j,j===t1?'#c8b088':bnD(i,j,.4)?'#a08a6a':'#b49a76');}
  [[.06,5,4],[.22,4,3],[.58,6,4],[.86,5,3],[.99,4,3]].forEach(([f,r,h])=>{const x=ix(f);bnDisc(F,x,-1,r,(a,b,d)=>b>0||b<-h?0:a+b<-2?'#6a7a8a':d>r-1?'#3a4656':'#4e5c6e');});
  bgLay(g,A,F,'#0a1a2a');
  /* coral: branching pink and orange, a brain coral, an open clam with a pearl */
  const C=new Map(),br=(x,j0,h,col,c2,sd)=>{for(let j=0;j<h;j++){C.set(x+','+(j0-j),col);if(j>1&&j%3===sd%3){const s=j%2?1:-1;for(let q=1;q<=2;q++)C.set((x+s*q)+','+(j0-j-q+1),q===2?c2:col);}}C.set(x+','+(j0-h),c2);};
  br(ix(.15),-2,12,'#f06a9a','#ffb0cc',1);br(ix(.15)+4,-2,8,'#f06a9a','#ffb0cc',2);br(ix(.33),-2,9,'#ff8a3a','#ffc070',0);br(ix(.33)+3,-1,6,'#ff8a3a','#ffc070',1);
  br(ix(.68),-2,10,'#f06a9a','#ffb0cc',0);br(ix(.79),-2,7,'#ff8a3a','#ffc070',2);br(ix(.79)+3,-2,11,'#ff8a3a','#ffc070',1);
  bnDisc(C,ix(.5),-3,3.5,(a,b,d)=>b>1?0:(a+b)%2?'#8ac86a':'#a8e08a');
  bgLay(g,A,C,'#2a1a2a');
  const Cl=new Map(),cx=ix(.43);for(let a=-4;a<=4;a++){Cl.set((cx+a)+',-1',a%2?'#9a8ab8':'#b8a8d0');Cl.set((cx+a)+',0','#7a6a98');}for(let a=-4;a<=4;a++){const h=Math.round(3-Math.abs(a)*.6);Cl.set((cx+a)+','+(-2-h),a%2?'#9a8ab8':'#b8a8d0');}Cl.set(cx+',-2','#ffffff');Cl.set((cx+1)+',-2','#d8e0f0');
  bgLay(g,A,Cl,'#1a1430');
  /* kelp on both sides, two poses */
  const K=new Map();[[.0,46],[.04,38],[.96,42],[.92,32]].forEach(([f,h],n)=>{const x0=ix(f);for(let j=0;j<h;j++){const sw=Math.round(Math.sin(j*.18+n+(fr?.9:0))*2*Math.min(1,j/12)),x=x0+sw;K.set(x+','+(-j),'#3a8a3a');K.set((x+1)+','+(-j),'#2a6a2e');if(j%5===2&&j>3){const s=(j+n)%2?1:-1;for(let q=1;q<=3;q++)K.set((x+(s>0?1:0)+s*q)+','+(-j-q+(fr?0:1)),q<3?'#4ea84a':'#6ac05e');}}});
  bgLay(g,A,K,'#0e2a1a');
  /* below the line: sand ripples in the dark */
  const S=new Map();for(let i=0;i<nx;i++){S.set(i+',1','#2a5a6e');for(let j=3;j<B;j++)if((j+Math.round(Math.sin(i*.2)*1.5))%6===0&&hsh(i+j*1.7)<.5)S.set(i+','+j,'#1a4a5e');}bgLay(g,A,S);});
 const{ix}=G;
 /* bubbles: two columns, each a train of bubbles of three sizes that wobble one cell side to side */
 if(!RMO)[[ix(.43),-6,0],[ix(.62),-4,.5]].forEach(([x,y0,ph])=>{for(let k=0;k<6;k++){const p=((T*.9+k/6+ph)%1),j=y0-Math.floor(p*110),i=x+((Math.floor(p*110/4)+k)%2),s=k%3,f=p<.85?1:1-(p-.85)/.15;
  const dot=(a,b,col)=>{if(f>=1||bnD(i+a,j+b,f))bgPx(c,G,i+a,j+b,col);};if(s===0)dot(0,0,'#c8f0ff');else if(s===1){dot(0,0,'#e8fbff');dot(1,0,'#8ad0e8');dot(0,1,'#8ad0e8');dot(1,1,'#5ab0d0');}else{dot(1,0,'#8ad0e8');dot(0,1,'#8ad0e8');dot(2,1,'#5ab0d0');dot(1,2,'#5ab0d0');dot(1,1,'#e8fbff');}}});
 /* the fish school */
 const fx=bnDrift(G,T,2.2,.3,30),tf=RMO?0:Math.floor(T*6)%2;[[0,0],[7,-3],[8,3],[15,-1],[14,5]].forEach(([dx,dy],n)=>bnSpr(c,G,'dfi'+((tf+n)%2),fx+dx,-62+dy,DFI[(tf+n)%2],DFP,1));
 /* the jellyfish, pulsing as it bobs */
 const jq=RMO?0:Math.floor(T*4)%4,jy=-78+[0,-1,-2,-1][jq]+(RMO?0:Math.round(2*Math.sin(T*2*Math.PI/8)));bnSpr(c,G,'dje'+jq,ix(.27),jy,DJE[jq],DJP,0);};
