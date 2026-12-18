/* Orchard Sky (Windfall: beat the Orchard Queen): a bright spring sky over orchard hills. Rows of small fruit trees stripe the far hills, two big apple trees frame the jar, a split-rail fence runs along the line.
   Live: white clouds drift and wrap off screen; every 10 s one apple drops from the left tree in whole-cell steps, bounces once, lies in the grass, then fades out in dither steps while a new one fades in on the branch (the loop has no restart) */
const ORA=['..g..','.KRK.','KWRrK','KRrrK','.KKK.'], /* an apple, 5x5, stalk leaf and a shine */
 ORP={K:'#4a1418',R:'#e8382e',r:'#b0242a',W:'#ffd8c8',g:'#3f9a35'};
BGF.orchard=(c,W,H,t,ly,u)=>{const T=RMO?0:t,LV=['#a8e86e','#6ec850','#46a83e','#2f8432','#1f6a30'];
 const G=bgCel(c,'orchard',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,sx=ix(.16),sy=-92;
  bgSky(g,nx,A,B,[[-190,'#3a96e8'],[-120,'#5cb4f4'],[-70,'#86ccfa'],[-34,'#b6e4fc'],[-12,'#daf2f4'],[0,'#eef8e2'],[1,'#94c862'],[24,'#76ac50'],[90,'#4e7e3c']],
   (i,j)=>{const d=Math.hypot(i-sx,j-sy);return d>7&&d<10&&bnD(i,j,.5)?[1,[255,250,214]]:d>=10&&d<13&&bnD(i,j,.2)?[1,[240,250,230]]:0;}); /* a dithered halo round the sun */
  const S=new Map();bnDisc(S,sx,sy,6.5,(a,b,d)=>d>5.6?'#ffd84a':a+b<-2?'#fffbe0':'#fff0a0');bgLay(g,A,S);
  /* far hills with orchard rows: little round trees in lines, red dots of fruit on the nearer rows */
  const H1=new Map(),H2=new Map(),top=(i,b,a1,f1,a2,f2,p)=>b+Math.round(a1*Math.sin(i*f1+p)+a2*Math.sin(i*f2+p*2));
  for(let i=0;i<nx;i++){const t1=top(i,-26,3,.06,1.5,.17,2);for(let j=t1;j<=0;j++)H1.set(i+','+j,j===t1?'#a8dc84':bnD(i,j,(j-t1)/14)?'#7ab866':'#8cc874');
   const t2=top(i,-12,2,.08,1,.21,5);for(let j=t2;j<=0;j++)H2.set(i+','+j,j===t2?'#9ade6a':j<t2+3?'#76c050':'#64ac46');}
  for(let i=1;i<nx;i+=4)for(const[dj,cl]of[[3,['#5a9a4e','#46843e']],[8,['#4e9244','#3a7a36']],[13,['#46883e','#347232']],[18,['#3e7e38','#2e6a2e']]]){const j=top(i,-26,3,.06,1.5,.17,2)+dj;if(j>-2)continue;H1.set(i+','+j,cl[0]);H1.set((i+1)+','+j,cl[0]);H1.set(i+','+(j+1),cl[1]);H1.set((i+1)+','+(j+1),cl[1]);}
  bgLay(g,A,H1);
  for(let i=0;i<nx;i+=5)for(const dj of[2,6,10]){const j=top(i,-12,2,.08,1,.21,5)+dj;if(j>-1)continue;const k=i+dj;H2.set(k+','+(j-1),'#4e9a3a');H2.set((k+1)+','+(j-1),'#4e9a3a');H2.set(k+','+j,'#2f7a2a');H2.set((k+1)+','+j,'#3a8632');H2.set(k+','+(j+1),'#5a3a22');if(hsh(i*1.3+dj)<.6)H2.set((k+1)+','+(j-1),'#e8382e');}
  bgLay(g,A,H2);
  /* the fence along the line */
  const F=new Map();for(let i=0;i<nx;i++){F.set(i+',-5','#c89a62');F.set(i+',-4','#8a5e36');F.set(i+',-2','#c89a62');F.set(i+',-1','#8a5e36');if(i%7===3)for(let j=-7;j<=0;j++){F.set(i+','+j,j===-7?'#e0b47a':'#b07e48');F.set((i+1)+','+j,'#7a4e2c');}}
  bgLay(g,A,F,'#3e2416');
  /* the grass under the line: tufts and clover, darker rows down */
  const Gr=new Map();for(let i=0;i<nx;i++){Gr.set(i+',1','#b6e080');if(hsh(i*1.9)<.5)Gr.set(i+',2','#a2d074');for(let j=4;j<B;j++){const r=j+Math.round(Math.sin(i*.27)*1.4);if(r%8===0&&hsh(i*1.3+j)<.55)Gr.set(i+','+j,j<30?'#86b85a':'#5e9046');}if(hsh(i*4.7)<.06)Gr.set(i+',3','#fff6f6');}bgLay(g,A,Gr);
  /* two apple trees frame the jar: trunks, clumped crowns, apples */
  const Tr=new Map();for(const[f,fl]of[[.02,0],[.98,1]]){const x=ix(f);for(let j=-40;j<=0;j++)for(let a=-2;a<=2;a++){const k=fl?-a:a;Tr.set((x+a)+','+j,k<-1?'#a8784a':k<1?'#8a5a36':'#6a4228');}
   for(const[dx,dy]of[[-6,-6],[6,-4],[0,-1]]){const bx=x+(fl?-dx:dx);for(let q=0;q<=Math.abs(dx);q++)Tr.set((x+(fl?-1:1)*Math.sign(dx)*q)+','+(-36+dy+Math.round(q*.5)),'#6a4228');}}
  bgLay(g,A,Tr,'#3a2216');
  const Cr=new Map();for(const[f,fl]of[[.02,0],[.98,1]]){const x=ix(f);[[0,-50,12],[-11,-44,9],[11,-42,9],[-4,-38,8],[7,-56,8],[-8,-56,7],[16,-50,7]].forEach(([dx,dy,r],q)=>bgClump(Cr,x+(fl?-dx:dx),dy,r,LV,q*7+fl*3));}
  bgLay(g,A,Cr,'#174a22');
  for(const[f,fl]of[[.02,0],[.98,1]]){const x=ix(f);[[-12,-45],[-5,-52],[4,-47],[12,-41],[2,-39],[-8,-38],[9,-56],[-2,-59],[15,-50],[-14,-54]].forEach(([dx,dy],q)=>{if(!fl&&q===4)return;const e=new Map();bnS(e,x+(fl?-dx:dx)-2,dy-2,ORA,ORP);bgLay(g,A,e);});}});
 /* live: clouds, then the falling apple */
 const CW=['#ffffff','#ffffff','#f2f8ff','#d8e8f8','#bcd4ee'];
 [[-104,30,.22,.1],[-80,20,.35,.55],[-62,14,.5,.8],[-96,12,.3,.35]].forEach(([y,w,v,ph],k)=>{const e=bnImg('orc'+k,G.Q,M=>bnCloud(M,w,k*17+5,CW,1));bnPut(c,G,e,bnDrift(G,T,v,ph,w),y);});
 const ax=G.ix(.02)+2-2,ay=-39-2,P=10,p=T%P,gy=-8; /* the apple's spot on the left tree, its period, where it lands (in front of the fence) */
 const ap=(dx,dy,f)=>{ORA.forEach((r,y)=>{[...r].forEach((ch,x)=>{if(ch==='.'||(f<1&&!bnD(ax+dx+x,ay+dy+y,f)))return;bgPx(c,G,ax+dx+x,ay+dy+y,ORP[ch]);});});};
 if(p<1)ap(0,0,1);else if(p<1.7){const q=Math.floor((p-1)*12),fy=[0,1,3,6,10,15,21,28,gy-ay];ap(Math.floor(q/4),Math.min(fy[Math.min(q,8)],gy-ay),1);}
 else if(p<2.1){const q=Math.floor((p-1.7)*10);ap(2+q,gy-ay-[0,2,1,0][q],1);}else if(p<8){ap(5,gy-ay,1);}else{const f=(p-8)/2;ap(5,gy-ay,1-f);ap(0,0,f);}};
