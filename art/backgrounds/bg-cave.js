/* Crystal Cave (Crystal Cave, Geode, Pebble Polish): a cavern lit by its own crystals. A violet rock ceiling hung with stalactites and rose crystals that point down, jagged walls on both sides,
   a big amethyst cluster on the left and an aquamarine cluster on the right, small crystals in the back wall, and a split geode on the ledge behind the jar with a miner's pick leaning on it.
   Each cluster throws a dithered glow on the rock. Static: one cached frame, nothing live */
BGF.cave=(c,W,H,t,ly,u)=>{bgCel(c,'cave',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,AM=['#f6e6ff','#c78cf2','#9a4fd8','#5e2a9a'],AQ=['#e6fffb','#7ef0dc','#2fc4b0','#147a78'],RO=['#fff0f4','#ff9cc0','#e05a8e','#9a2a5a'],
  RK=['#6a5890','#4e4072','#3a2e58','#281e40','#7a5aa0'],FL=['#5a4a7e','#443664','#33284e','#221a36','#6e5694'];
  const cl=[[ix(.13),-12,16,[199,140,242]],[ix(.87),-10,15,[126,240,220]],[ix(.5),-6,9,[199,140,242]],[ix(.3),-52,6,[255,156,192]],[ix(.72),-54,6,[255,156,192]]];
  bgSky(g,nx,A,B,[[-120,'#0a0612'],[-70,'#140c22'],[-40,'#1e1430'],[-12,'#2a1c40'],[0,'#2a1c40'],[1,'#120a1e'],[2,'#120a1e']],bxHal(cl.map(([x,y,r,c])=>[x,y,r,c,y<-40?.35:.6])));
  /* the rock: one mask for the ceiling, its stalactites and both walls, lit on the edge that faces the cave, banded strata further in */
  const CB=[],WL=[],WR=[],cB=i=>CB[i]!==undefined?CB[i]:(CB[i]=-64+Math.round(3*Math.sin(i*.13)+1.5*Math.sin(i*.37+1))),wl=j=>WL[-j]!==undefined?WL[-j]:(WL[-j]=ix(.04)+Math.round(2*Math.sin(j*.37)+1.5*Math.sin(j*.11+2)+(j<-44?(-44-j)*.35:0))),wr=j=>WR[-j]!==undefined?WR[-j]:(WR[-j]=ix(.96)-Math.round(2*Math.sin(j*.29+1)+1.5*Math.sin(j*.13)+(j<-44?(-44-j)*.35:0))),
   St=new Set();for(let i=3;i<nx;i+=8+Math.floor(hsh(i)*7)){const L=5+Math.floor(hsh(i*3.3)*10),w=2+(L>10?1:0),b=cB(i)-1;for(let r=0;r<=L;r++){const hw=Math.max(0,Math.floor(w*Math.pow(1-r/L,.8)+.45));for(let a=-hw;a<=hw;a++)St.add((i+a)+','+(b+r));}}
  const op=(i,j)=>j<0&&j>-80&&j>cB(i)&&i>wl(j)&&i<wr(j)&&!St.has(i+','+j),Rk=new Map(),E=new Map();
  const J0=-150,NJ=150,Dm=new Uint8Array(nx*NJ).fill(9),q=[];for(let i=0;i<nx;i++)for(let j=J0;j<0;j++)if(op(i,j)){Dm[i*NJ+j-J0]=0;q.push(i*NJ+j-J0);} /* distance from the open cave, in cells, by breadth first search */
  for(let h=0;h<q.length;h++){const p=q[h],i=(p/NJ)|0,r=p%NJ,d=Dm[p];if(d>=7)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const x=i+a,y=r+b;if(x<0||x>=nx||y<0||y>=NJ)continue;const k=x*NJ+y;if(Dm[k]>d+1){Dm[k]=d+1;q.push(k);}}}
  for(let i=0;i<nx;i++)for(let j=J0;j<0;j++)if(!op(i,j)){const e=Math.min(9,Dm[i*NJ+j-J0]-1);
   const sb=Math.floor((j+Math.round(2*Math.sin(i*.12)))/3),n=hsh(i*1.7+j*3.1),far=Math.min(1,(-60-j)/50);let col=e===0?RK[0]:e===1?RK[1]:e<4?(bnD(i,j,.5)?RK[2]:RK[1]):sb%3===0?(bnD(i,j,.5)?RK[3]:RK[2]):RK[2];
   if(e>3&&n<.025)col=RK[4];if(e>5&&bnD(i,j,far))col=sb%3===0?'#1a1230':RK[3];Rk.set(i+','+j,col);}
  /* the back wall: dim rock speckle, and small crystals on little ledges of rock */
  const BW=new Map();for(let i=0;i<nx;i++)for(let j=-70;j<0;j++){if(!op(i,j))continue;if(hsh(i*2.3+j*5.7)<.03)BW.set(i+','+j,'#33264a');}bgLay(g,A,BW);
  const Lg=new Map(),SC=new Map();for(const[sd,y,h,P]of[[-1,-22,6,AM],[1,-28,5,AQ],[-1,-38,4,RO],[1,-44,4,AM],[-1,-50,4,AQ],[1,-16,4,RO]]){const e=sd<0?wl(y+1):wr(y+1),x=e-sd*4;
   for(let a=0;a<=6;a++){const i=e-sd*a;Lg.set(i+','+(y+1),a>4?RK[0]:RK[1]);Lg.set(i+','+(y+2),a>5?RK[2]:RK[3]);if(a<4)Lg.set(i+','+(y+3),RK[3]);}bxCry(SC,x,y,h,1,-sd*.25,P);bxCry(SC,x-sd*3,y,h-2,1,-sd*.5,P);}
  bgLay(g,A,Lg,'#140c20');bgLay(g,A,SC,'#1a1028');
  bgLay(g,A,Rk,'#140c20');
  const Hc=new Map();for(const[f,h,ln]of[[.3,9,-.12],[.33,6,.2],[.27,5,-.35],[.72,10,.1],[.69,6,-.25],[.75,5,.3],[.52,5,0]])bxCry(Hc,ix(f),cB(ix(f))+1,h,1,ln,RO,-1);bgLay(g,A,Hc,'#3a0e26');
  /* the floor ledge along the line, and the rock below it */
  const Fl=new Map();bxRock(Fl,0,nx-1,i=>-4+Math.round(1.5*Math.sin(i*.31)+Math.sin(i*.83+2)),i=>34,FL,3);
  for(let i=0;i<nx;i++)for(let j=6;j<=34;j++)if(Fl.has(i+','+j)){const f=Math.min(1,(j-6)/40);Fl.set(i+','+j,bnD(i,j,f)?'#120a1e':Fl.get(i+','+j));}
  for(let k=0;k<40;k++){const i=Math.floor(hsh(k*9.1)*nx),j=4+Math.floor(hsh(k*4.7)*30);Fl.set(i+','+j,[AM[1],AQ[1],RO[1]][k%3]);}
  bgLay(g,A,Fl,'#140c20');
  /* the two big clusters: back crystals, then front crystals, each layer outlined */
  const clu=(x,y,L,P,ol)=>{for(const lay of L){const m=new Map();for(const[dx,h,w,ln]of lay)bxCry(m,x+dx,y,h,w,ln,P);bgLay(g,A,m,ol);}};
  const yl=-3+Math.round(1.5*Math.sin(ix(.13)*.31));
  clu(ix(.13),yl,[[[-6,12,1,-.3],[5,15,1,.32],[-1,20,2,-.08]],[[-9,7,1,-.6],[2,26,3,.06],[8,9,1,.55],[-4,13,2,-.22]]],AM,'#2a0e4a');
  clu(ix(.87),-3,[[[-5,14,1,-.28],[4,11,1,.4]],[[-1,23,3,-.05],[-7,9,1,-.55],[6,15,2,.24]]],AQ,'#0a3a3a');
  const Sm=new Map();for(const[f,h,P,ln]of[[.24,6,RO,-.3],[.26,4,AM,.2],[.77,5,RO,.3],[.74,4,AM,-.3],[.04,5,AQ,.2],[.96,5,AM,-.2]])bxCry(Sm,ix(f),-3,h,1,ln,P);bgLay(g,A,Sm,'#2a0e30');
  /* the geode behind the jar: a split half, a rind lit from the left, a white agate band, a lavender band, then a ring of crystal points round a dark hollow */
  const Ge=new Map(),gx=ix(.5),gy=-9,rx=15,ry=10;for(let j=-ry;j<=ry;j++)for(let i=-rx-1;i<=rx+1;i++){const d=Math.hypot(i/(rx+.5),j/(ry+.5));if(d>1||j>4)continue;
   const an=Math.atan2(j/(ry+.5),i/(rx+.5)),f=((an/(2*Math.PI)*22)%1+1)%1,tip=.66-.3*(1-Math.abs(2*f-1));
   const col=d>.87?(i<-2&&j<1?'#b0a090':j>1?'#6e5e50':'#8a7a6a'):d>.8?(i<0&&j<0?'#ffffff':'#e0d8ee'):d>.72?(i<0?'#c8b0f0':'#a88ad8'):d>tip?(f<.5?(d>.68?AM[1]:'#d6a8ff'):AM[2]):d>tip-.08?AM[3]:'#2a1048';Ge.set((gx+i)+','+(gy+j),col);}
  for(let i=-rx;i<=rx;i++)for(let j=5;j<=8;j++){if(Math.hypot(i/(rx+.5),(j-1)/(ry+.5))>1)continue;Ge.set((gx+i)+','+(gy+j),j===5?'#8a7a6a':j===6?'#6e5e50':'#574a3e');}
  bgLay(g,A,Ge,'#1c1226');
  const Gs=new Map();bxSpk(Gs,gx-6,gy-3,'#ffffff','#f6e6ff',1);bxSpk(Gs,gx+7,gy+1,'#ffffff','#e6c8ff',1);bxSpk(Gs,gx-1,gy+3,'#ffffff','#e6c8ff',1);bgLay(g,A,Gs);
  /* a miner's pick leaning on the geode: a curved iron head, an ash handle */
  const Pk=new Map(),PR=['...hhhhh...','.hhHHHHHhh.','hH..kbk..Hh','h...kbk...h','....kbk....','....kbk....','....kbk....','....kbk....','....kbk....','....kbk....','....kbk....','....kkk....'];
  PR.forEach((r,y)=>{const sx=Math.floor((PR.length-y)/3);for(let x=0;x<11;x++)if(r[x]!=='.')Pk.set((gx+rx-3+x+sx)+','+(gy-7+y),{h:'#7a7a90',H:'#c8c8dc',k:'#5a3418',b:'#b07a44'}[r[x]]);});bgLay(g,A,Pk,'#1c1226');
  /* sparkles at the tips */
  const Sp=new Map();for(const[x,y]of[[ix(.13)+2,yl-26],[ix(.13)-1,yl-20],[ix(.87)-1,-26],[ix(.3),-30],[ix(.7),-46],[ix(.66),-36]])bxSpk(Sp,x,y,'#ffffff','#c8b0ff',2);bgLay(g,A,Sp);
 });};
