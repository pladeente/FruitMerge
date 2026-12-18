/* Rock Concert (Rock and/or Roll!): the stage before the show. A lighting truss across the top with four can lights, speaker stacks on both sides, a stage floor along the line, and the crowd's hands under it.
   Live: each light's beam swings between three drawn angles, out of step with the others; a boulder rolls across the stage through four drawn turns; music notes rise and break up in dither; the crowd's hands go up and down in two poses */
const RKN=[['..KK','..KY','..K.','KKK.','KKK.'],['..KKK','..K.K','..K.K','KKK.K','KKK..']],RKC=['#ff5a8a','#ffd23a','#5ad8ff','#9a7aff'],
 RBO=[['..KKKK..','.KGGgGK.','KGgGGGsK','KGGGgGsK','KgGGGGsK','KGGGgssK','.KsGssK.','..KKKK..'],['..KKKK..','.KGGGGK.','KgGGGgsK','KGGGGGsK','KGGgGGsK','KGgGGssK','.KssGsK.','..KKKK..'],
  ['..KKKK..','.KGgGGK.','KGGGgGsK','KGgGGGsK','KGGGGgsK','KgGGGssK','.KsgssK.','..KKKK..'],['..KKKK..','.KGGGgK.','KGGgGGsK','KgGGGGsK','KGGGgGsK','KGGGgssK','.KssgsK.','..KKKK..']],RBP={K:'#1a1420',G:'#9a8e9e',g:'#6e6474',s:'#5a5060'};
BGF.rock=(c,W,H,t,ly,u)=>{const T=RMO?0:t,hf=RMO?0:Math.floor(T*2)%2;
 const G=bgCel(c,'rock',W,H,ly,u,hf,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#0c0818'],[-60,'#140c24'],[-14,'#201238'],[0,'#2a1644'],[1,'#0e0a16'],[90,'#08060e']]);
  /* the truss: a lattice bar with cross bracing */
  const Tr=new Map();for(let i=0;i<nx;i++){Tr.set(i+',-104','#8a8a9a');Tr.set(i+',-99','#6a6a7a');const k=i%5;Tr.set(i+','+(-103+k),'#5a5a6a');}bgLay(g,A,Tr,'#04020a');
  /* speaker stacks */
  /* the stage floor: planks and a lip of footlights */
  const St=new Map();for(let i=0;i<nx;i++){for(let j=-3;j<=0;j++)St.set(i+','+j,j===-3?'#8a5a3a':(i+j*5)%13===0?'#3a2418':'#5a3a26');if(i%9===4)St.set(i+',0','#ffe08a');}bgLay(g,A,St,'#04020a');
  /* the crowd under the line: heads and hands, two poses */
  const Cr=new Map();for(let i=0;i<nx;i++)for(let j=5;j<B;j++)Cr.set(i+','+j,'#120c1c');for(let k=0;k*5<nx;k++){const x=k*5+(k%2),y=6+(k%3);bnDisc(Cr,x,y,2.2,(a,b)=>b<0?'#3a2a50':'#2a1e3a');const up=(k+hf)%2;if(k%2===0||up){const hx=x+(k%4<2?-2:2);for(let q=0;q<(up?6:3);q++)Cr.set(hx+','+(y-2-q),'#2e2242');Cr.set(hx+','+(y-2-(up?6:3)),'#4a3860');}}bgLay(g,A,Cr);});
 const{ix}=G;
 /* beams: four lights, each with three cached beam shapes */
 [.12,.38,.62,.88].forEach((f,n)=>{const x=ix(f),col=['#a8406e','#a8882e','#3a88a8','#7a62b0'][n],hot=['#ff7aa8','#ffe07a','#8ae8ff','#c8b0ff'][n],seq=[0,1,2,1],a=RMO?1:seq[(Math.floor(T*.75)+n)%4];
  const e=bnImg('rkb'+n+a,G.Q,M=>{const ang=(a-1)*.32+(n<2?.12:-.12);for(let j=0;j<96;j++){const w=Math.floor(1+j*.22),cx=Math.round(Math.sin(ang)*j);for(let q=-w;q<=w;q++){const e2=Math.abs(q)/w;if(bnD(cx+q,j,j<10?.5:e2>.75?.06:.14))M.set((cx+q)+','+j,j<10&&e2<.5?hot:col);}}});bnPut(c,G,e,x,-97);
  bgSp(c,G,x-2,-99,['KKKKK','KMMMK','.KYK.'],{K:'#04020a',M:'#4a4a5a',Y:col},0);});
 /* the speaker stacks stand in front of the beams (an outlined cell map, cached) */
 const sk=bnImg('rksp'+G.nx,G.Q,M=>{for(const[f,s]of[[.0,1],[1,-1]]){const x0=G.ix(f)-(s>0?3:-3);for(const[y0,h]of[[-12,12],[-26,14]])for(let j=y0-h+1;j<=y0;j++)for(let a=0;a<16;a++)M.set((x0+s*a)+','+j,a===0||a===15||j===y0-h+1||j===y0?'#3a3444':'#221e2a');
   for(const[cy,r]of[[-6,3.5],[-19,4.5]])bnDisc(M,x0+s*8,cy,r,(a,b,d)=>d>r-.8?'#4a4454':d>r-2?'#16121c':a+b<0&&d<1.2?'#6a6474':'#2e2838');}const O=new Map();M.forEach((v,k)=>{const[i,j]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!M.has((i+a)+','+(j+b)))O.set((i+a)+','+(j+b),'#04020a');});O.forEach((v,k)=>M.set(k,v));});bnPut(c,G,sk,0,0);
 /* notes rise from the speakers */
 if(!RMO)for(let k=0;k<6;k++){const p=(T*.25+k/6)%1,x=(k%2?ix(.9):ix(.1))+(k%3)*3+(Math.floor(p*12)%2),y=-30-Math.floor(p*60),f=p<.8?1:1-(p-.8)/.2;RKN[k%2].forEach((r,yy)=>[...r].forEach((ch,xx)=>{if(ch!=='.'&&(f>=1||bnD(x+xx,y+yy,f)))bgPx(c,G,x+xx,y+yy,RKC[k%4]);}));}
 /* the boulder rolls along the stage */
 const bx=bnDrift(G,T,3,.5,8,-.25,1.25);{const rq=RMO?0:((bx%4)+4)%4;bnSpr(c,G,'rbo'+rq,bx,-11,RBO[rq],RBP,0);};};
