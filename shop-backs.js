/* Overripe: the backgrounds sold in the Daily shop (v1.245). Drawn in the art pack of 22 Dec 2026 (claude/overripe-art-pack, art/backgrounds). Loaded after backs.js, whose kit (bnS and the rest) they share: first the few helpers of their own, then one BGF.<id> each. Prices: DSP in rogue.js. */
/* Kit for the 12 new backgrounds (22 Dec 2026). Loads after bg-kit.js (bnS, bnDisc, bnD, bnImg, bnPut, bnSpr, bnDrift, bnCloud), which loads after draw.js.
   bxCry draws one crystal into a cell map: base (x,y), h cells long, w cells half wide, lean cells across per cell up, dir -1 to hang down; P = [tip, light face, mid face, dark face].
   bxRock fills a rock mass between two edge functions with dithered shades; bxHal is a bgSky fx for dithered glows; bxSpk stamps a four point sparkle. */
const bxCry=(M,x,y,h,w,lean,P,dir=1)=>{for(let r=0;r<h;r++){const tp=h-r,hw=Math.max(0,Math.min(w,tp-1)),cx=x+Math.round(r*lean),j=y-r*dir;
  for(let i=-hw;i<=hw;i++){let col=hw===0?P[0]:i<-hw/3?P[1]:i>hw/3?P[3]:P[2];if(hw>=2&&i===-hw+1&&r>h*.25&&r<h*.7)col=P[0];if(tp<=w+1&&hw>0&&i===-hw)col=P[0];M.set((cx+i)+','+j,col);}}},
 bxRock=(M,i0,i1,top,bot,P,sd=0)=>{for(let i=i0;i<=i1;i++){const a=top(i),b=bot(i);for(let j=a;j<=b;j++){const e=j-a,n=hsh(i*1.7+j*3.1+sd);let col=e===0?P[0]:e===1?P[1]:n<.08?P[1]:n>.9?P[3]:bnD(i,j,.35)?P[2]:P[3];if(e>2&&hsh(Math.floor(i/3)*7.3+Math.floor(j/2)*2.9+sd)<.06)col=P[4];M.set(i+','+j,col);}}},
 bxHal=(L)=>(i,j)=>{for(let k=0;k<L.length;k++){const h=L[k],x=h[0],y=h[1],r=h[2];if(j-y>r||y-j>r||i-x>r*1.2||x-i>r*1.2)continue;const d=Math.hypot((i-x)/1.2,j-y);if(d<r&&bnD(i,j,(1-d/r)*(h[4]||.55)))return[.35,h[3]];}return 0;},
 bxSpk=(M,x,y,c1,c2,n=2)=>{M.set(x+','+y,c1);for(let k=1;k<=n;k++){const c=k===n?c2:c1;M.set((x+k)+','+y,c);M.set((x-k)+','+y,c);M.set(x+','+(y+k),c);M.set(x+','+(y-k),c);}};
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
/* The Vault (Fort Knox, The Mint, Piggy Bank, Compound Interest): inside a bank vault. Riveted steel panels, a wall of deposit boxes up top, the round vault door behind the jar with its
   ring of bolts, machined rings, a spoked handle and a dial, gold bars stacked on steel shelves either side, money sacks, coin stacks and a heap of coins along the line with a piggy bank on it.
   Static: one cached frame, nothing live */
const VTG=['#fff6c0','#ffd84a','#f0b020','#c07810','#7a4808'],VTS=['#d8e2ec','#a8b6c6','#8090a4','#5e6c80','#3e4858'];
const vtBar=(M,x,y)=>bnS(M,x,y,['.abbbbbb.','abbbbbbbc','cccccccdd'],{a:VTG[0],b:VTG[1],c:VTG[2],d:VTG[3]}), /* a gold bar, 9x3 */
 vtCoin=(M,x,y,f)=>bnS(M,x,y,f?['.ab.','abbc','bccd','.dd.']:['abbc','cddd'],{a:VTG[0],b:VTG[1],c:VTG[2],d:VTG[3]});
BGF.vault=(c,W,H,t,ly,u)=>{bgCel(c,'vault',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-150,'#2a3040'],[-60,'#3a4254'],[0,'#3a4254'],[1,'#121418'],[2,'#121418']]);
  /* steel wall panels, 14 by 12 cells, bevelled, a rivet in each corner */
  const Pn=new Map();for(let i=0;i<nx;i++)for(let j=-150;j<0;j++){const a=((i%14)+14)%14,b=((j%12)+12)%12;let col=a===0||b===0?VTS[4]:a===1||b===1?VTS[1]:a===13||b===11?VTS[3]:bnD(i,j,.15+(b/12)*.3)?VTS[3]:VTS[2];
   if((a===3||a===11)&&(b===3||b===9))col=VTS[0];if((a===3||a===11)&&(b===4||b===10))col=VTS[4];Pn.set(i+','+j,col);}bgLay(g,A,Pn);
  /* deposit boxes across the top: small doors with a lit edge and a keyhole, two sizes */
  const Db=new Map();for(let i=0;i<nx;i++)for(let j=-82;j<-58;j++){const r=j<-70?0:1,w=r?8:6,h=r?6:6,a=((i+r*3)%w+w)%w,b=((j+82)%h);let col=a===0||b===0?'#2a2e38':a===1||b===1?'#c8a060':a===w-1||b===h-1?'#6a4a20':'#a07838';
   if(a===Math.floor(w/2)&&b===Math.floor(h/2))col='#2a1a08';if(a===Math.floor(w/2)&&b===Math.floor(h/2)+1)col='#2a1a08';Db.set(i+','+j,col);}
  for(let i=0;i<nx;i++){Db.set(i+',-58',VTS[0]);Db.set(i+',-57',VTS[3]);}bgLay(g,A,Db,'#1a1c22');
  /* the vault door: frame ring with bolts, a gold trim ring, machined rings, the spoked handle, the dial */
  const Dr=new Map(),cx=ix(.5),cy=-30,R=24;bnDisc(Dr,cx,cy,R,(i,j,d)=>{const an=Math.atan2(j,i),li=(-i-j)/(d||1);if(d>R-4){const bt=((an/(2*Math.PI)*16)%1+1)%1;return d>R-2.6&&d<R-1.4&&bt>.35&&bt<.65?(li>0?VTS[0]:VTS[1]):li>.3?VTS[1]:li>-.3?VTS[2]:VTS[3];}
   if(d>R-5.2)return li>0?VTG[1]:VTG[3];if(d>R-6.2)return VTG[4];const ring=Math.floor(d/2.6)%2;return d<4?(li>0?VTS[1]:VTS[3]):ring?(li>.2?VTS[0]:VTS[1]):(li>-.2?VTS[1]:VTS[2]);});
  const Hd=new Map();for(let k=0;k<6;k++){const an=k*Math.PI/3+.26;for(let r=3;r<=11;r++){const x=Math.round(cx+Math.cos(an)*r),y=Math.round(cy+Math.sin(an)*r);Hd.set(x+','+y,r>9?VTG[2]:VTG[1]);}const x=Math.round(cx+Math.cos(an)*12),y=Math.round(cy+Math.sin(an)*12);bnDisc(Hd,x,y,1.2,(a,b)=>a+b<0?VTG[0]:VTG[2]);}
  bnDisc(Hd,cx,cy,3,(a,b,d)=>d>2.2?VTG[3]:a+b<0?VTG[0]:VTG[1]);
  const dx=cx+11,dy=cy-11;bnDisc(Hd,dx,dy,3.5,(a,b,d)=>d>2.8?VTS[4]:(((Math.atan2(b,a)/(2*Math.PI)*12)%1+1)%1<.3&&d>1.6)?VTS[4]:a+b<0?VTS[0]:VTS[1]);Hd.set(dx+','+(dy-2),'#e63946');
  bgLay(g,A,Dr,'#1a1c22');bgLay(g,A,Hd,'#3a2408');
  /* hinges on the right of the frame */
  const Hn=new Map();for(const y of[cy-14,cy+10])for(let a=0;a<4;a++)for(let b=0;b<5;b++)Hn.set((cx+R+a-1)+','+(y+b),a===0||b===0?VTS[1]:a===3||b===4?VTS[4]:VTS[2]);bgLay(g,A,Hn,'#1a1c22');
  /* shelves either side with gold bar stacks and coin stacks; money sacks on the lower shelf */
  const Sh=new Map(),Gd=new Map(),shelf=(x0,x1,y)=>{for(let i=x0;i<=x1;i++){Sh.set(i+','+y,VTS[0]);Sh.set(i+','+(y+1),VTS[3]);}for(const x of[x0+1,x1-1])for(let j=y+2;j<y+4;j++)Sh.set(x+','+j,VTS[3]);};
  const sides=[[ix(.02),ix(.22)],[ix(.78),ix(.98)]];for(const[a,b]of sides){shelf(a,b,-44);shelf(a,b,-24);}
  const Br=[],pyr=(x,y,n)=>{for(let r=0;r<n;r++)for(let k=0;k<n-r;k++){const m=new Map();vtBar(m,x+k*10+r*5,y-4*(r+1)+1);Br.push(m);}};
  const cst=(x,y,n)=>{for(let k=0;k<n;k++)vtCoin(Gd,x,y-2*(k+1),0);vtCoin(Gd,x,y-2*n-2,1);};
  pyr(sides[0][0]+1,-44,2);cst(sides[0][0]+25,-44,5);cst(sides[0][0]+30,-44,3);
  pyr(sides[1][0]+2,-44,2);pyr(sides[1][0]+4,-24,2);cst(sides[1][0]+22,-44,6);cst(sides[1][0]+27,-44,4);
  cst(sides[0][0]+4,-24,3);cst(sides[0][0]+9,-24,5);
  bgLay(g,A,Sh,'#1a1c22');for(const m of Br)bgLay(g,A,m,'#4a2a04');bgLay(g,A,Gd,'#4a2a04');
  const Sk=new Map(),sack=(x,y)=>bnS(Sk,x,y,['...kk....','..kttk...','...kk....','..bbbbb..','.bBByBBb.','bBByyyBbb','bBBByBBbb','bByyyBbbb','bBByBBbbb','.bbbbbbb.'],{k:'#5a3a18',t:'#c8a060',b:'#8a6a3a',B:'#b08a50',y:'#ffd84a'});
  sack(sides[0][0]+16,-34);sack(sides[1][0]+14,-34);bgLay(g,A,Sk,'#2a1a08');
  /* the floor: dark steel plates, then the coin heap along the line */
  const Fl=new Map();for(let i=0;i<nx;i++)for(let j=-6;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/30));Fl.set(i+','+j,j===-6?VTS[1]:bnD(i,j,f)?'#121418':(i%16===0||j%8===0)?'#1e222a':'#2a3038');}bgLay(g,A,Fl);
  const Hp=new Map(),hp=i=>{const d=Math.min(Math.abs(i-ix(.08)),Math.abs(i-ix(.92)),Math.abs(i-ix(.5))*1.6);return Math.round(-3-Math.max(0,9-d*.55)+Math.sin(i*.9)*.6);};
  for(let i=0;i<nx;i++){const tp=hp(i);for(let j=tp;j<=2;j++){const e=j-tp,n=hsh(i*3.7+j*1.9);Hp.set(i+','+j,e===0?(n<.5?VTG[0]:VTG[1]):n<.15?VTG[0]:bnD(i,j,.45+e*.06)?VTG[3]:VTG[2]);}}
  for(let k=0;k<70;k++){const i=Math.floor(hsh(k*5.3)*nx),j=hp(i)+1+Math.floor(hsh(k*2.1)*5);if(j<2)bnS(Hp,i,j,['ab','cd'],{a:VTG[0],b:VTG[1],c:VTG[2],d:VTG[3]});}
  bgLay(g,A,Hp,'#4a2a04');
  const Cn=new Map();for(const[f,y]of[[.2,-2],[.34,-1],[.68,-2],[.83,-1],[.6,-1]])vtCoin(Cn,ix(f),y,1);bgLay(g,A,Cn,'#4a2a04');
  /* the piggy bank on the left heap: pink, a coin slot, a snout, a curly tail */
  const Pg=new Map();bnS(Pg,ix(.08)-7,hp(ix(.08))-11,['....kk...kk..','...kPPk.kPPk.','..kPPPPkPPPPk','.kPPPPPPPhhPPk','.kPePPPPPPPPPk','kSSSPPPPPPPPPkq','kSnSPPPPPPPPpk.','kSSSPPPPPPPppkq','.kpPPPPPPPpppk.','..kppppppppppk.','...kpk...kpk..','...kkk...kkk..'],{k:'#8a2a4a',p:'#e06a96',P:'#ffb0cc',h:'#6a1a36',e:'#2a1018',S:'#ff7aa6',n:'#8a2a4a',q:'#e06a96'});
  bgLay(g,A,Pg,'#5a1a30');
 });};
/* Zen Garden (Zen Garden, Rock Garden, Still Water): a calm morning garden. A peach sky, misty blue mountains and a small pagoda on the far ridge, a bamboo grove and a tied bamboo fence,
   a Japanese maple leaning in from the left, a stone lantern on the right, raked gravel with rings round three mossy rocks, and a still pond with lily pads and a koi.
   Static: one cached frame, nothing live */
BGF.zen=(c,W,H,t,ly,u)=>{bgCel(c,'zen',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,sx=ix(.42),sy=-54;
  bgSky(g,nx,A,B,[[-160,'#8ab8e0'],[-100,'#b4d0ea'],[-64,'#e6dcec'],[-40,'#fcd8c4'],[-24,'#fde6cc'],[0,'#fde6cc'],[1,'#d8cfbe'],[30,'#b8ae9c'],[90,'#6e6656']],
   (i,j)=>{const d=Math.hypot(i-sx,j-sy);return d>6&&d<10&&bnD(i,j,.4)?[1,[255,240,220]]:0;});
  const Sn=new Map();bnDisc(Sn,sx,sy,5.5,(a,b,d)=>d>4.6?'#ffb08a':'#ffe0c8');bgLay(g,A,Sn);
  /* mountains in three misty layers, a snow cap on the tallest, mist bands between */
  const Mt=[[-50,14,.045,1.3,'#a8b8d8','#94a6cc','#ffffff'],[-40,9,.07,2.1,'#8ea2c4','#7a90b8',0],[-32,6,.11,4,'#7a8eb0','#66799e',0]];
  Mt.forEach(([b,a,f,p,c1,c2,sn],k)=>{const M=new Map();for(let i=0;i<nx;i++){const top=b-Math.round(a*Math.max(0,Math.sin(i*f+p))+a*.35*Math.sin(i*f*2.7+p));for(let j=top;j<=0;j++){let col=j-top<2?c1:bnD(i,j,.3)?c2:c1;if(sn&&j-top<3&&top<b-a*.7)col=j-top<2?sn:'#d8e2f2';if(j>top+6&&bnD(i,j,Math.min(.7,(j-top-6)/14)))col='#e8e4ee';M.set(i+','+j,col);}}bgLay(g,A,M);});
  /* a small pagoda on the middle ridge */
  const Pa=new Map();bnS(Pa,ix(.57)-5,(i=>-40-Math.round(9*Math.max(0,Math.sin(i*.07+2.1))+9*.35*Math.sin(i*.07*2.7+2.1)))(ix(.57))-11,['.....k.....','.....k.....','..kkkkkkk..','kkrrrrrrrkk','...wwdww...','..kkkkkkk..','kkrrrrrrrkk','...wwdww...','..kkkkkkk..','kkrrrrrrrkk','...wwdww...','...wwdww...'],{k:'#4a3a48',r:'#a04a4a',w:'#e8dcc8',d:'#6a4a3a'});bgLay(g,A,Pa);
  /* a bamboo grove behind the fence on the right, and on the far left */
  const Bm=new Map(),Lf=new Map();for(const[f0,f1]of[[.86,1.25],[-.35,.04]])for(let i=ix(f0);i<ix(f1);i+=3+Math.floor(hsh(i)*3)){const top=-62-Math.floor(hsh(i*1.7)*34),lean=(hsh(i*2.3)-.5)*.06;
   for(let j=top;j<-20;j++){const x=i+Math.round((j+20)*lean),nd=(j+Math.floor(hsh(i)*7))%9===0;Bm.set(x+','+j,nd?'#4a7a2a':'#8ab84a');Bm.set((x+1)+','+j,nd?'#3a6420':'#6a9a36');if(!nd&&hsh(x*3+j)<.04)for(let k=1;k<5;k++)Lf.set((x+1+k)+','+(j-Math.round(k*.5)),k<3?'#5a9a3a':'#3f7a2a');}}
  bgLay(g,A,Bm,'#2a4a1a');bgLay(g,A,Lf);
  /* the fence: posts, three tied rails, slats of split bamboo */
  const Fn=new Map();for(let i=0;i<nx;i++){for(let j=-30;j<-18;j++){const a=i%3,post=i%18===0||i%18===1;let col=post?(i%18===0?'#c8a868':'#8a6a3a'):a===0?'#d8c890':a===1?'#c0ac70':'#8a7a4a';if(j===-30&&!post&&a===2)continue;if(post&&j<-31)continue;Fn.set(i+','+j,col);}
   for(const r of[-27,-23])Fn.set(i+','+r,i%2?'#7a6a3a':'#a89060');if(i%18===0||i%18===1)Fn.set(i+',-31',i%18===0?'#c8a868':'#8a6a3a');}
  for(let i=0;i<nx;i+=18)for(const r of[-27,-23]){Fn.set((i-1)+','+r,'#3a2a14');Fn.set((i+2)+','+r,'#3a2a14');}bgLay(g,A,Fn,'#4a3a1a');
  /* the gravel: raked in straight lines, in rings round each rock */
  const Rk=[[ix(.36),-8,5,3],[ix(.6),-12,3,2],[ix(.84),-4,4,2.5]],Gv=new Map();for(let i=0;i<nx;i++)for(let j=-18;j<=2;j++){let col;const f=Math.min(1,Math.max(0,(j-2)/10));
   let rd=1e9,rr=0;for(const[x,y,rx]of Rk){const d=Math.hypot((i-x)/1.9,(j-y)/.8)-rx*.6;if(d<rd){rd=d;rr=rx;}}
   col=rd<9?(Math.floor(rd)%2?'#ece4d4':'#cfc4b0'):((j+18)%2?'#ece4d4':'#d4cab6');if(j===-18)col='#f6f0e2';if(j>0)col=j===2?'#b8ae9c':'#cfc4b0';Gv.set(i+','+j,col);}bgLay(g,A,Gv);
  const Rs=new Map();for(const[x,y,rx,ry]of Rk)bnDisc(Rs,0,0,0,()=>0),(()=>{for(let j=-Math.ceil(ry*2);j<=1;j++)for(let i=-rx-1;i<=rx+1;i++){const d=Math.hypot(i/(rx+.5),(j+.5)/(ry*1.6));if(d>1)continue;const li=(-i-j*1.5)/(rx);
   Rs.set((x+i)+','+(y+j),j<-ry*1.2&&hsh(i*3.1+x)<.7?(li>.3?'#8ab84a':'#5a9a3a'):j===1?'#4a4640':li>.4?'#a8a49c':li>-.2?'#86827a':'#625e58');}})();bgLay(g,A,Rs,'#2a2824');
  /* the pond on the left: stone rim, still water with the sky in it, lily pads, a koi */
  const Pd=new Map(),px=ix(.15),py=-5;for(let j=-4;j<=4;j++)for(let i=-14;i<=14;i++){const d=Math.hypot(i/14.5,j/4.5);if(d>1)continue;Pd.set((px+i)+','+(py+j),d>.86?((i+j)%3?'#8a867e':'#6a665e'):j<-1?(bnD(i,j,.4)?'#9ac8e8':'#b8dcf0'):bnD(i,j,.5)?'#4a8ab8':'#6aa6d0');}
  bnS(Pd,px-8,py-1,['.gG','gGGg','.gg'],{g:'#3f8a3a',G:'#6ab84a'});bnS(Pd,px+5,py,['.gGg.','gGGGg','.ggp.'],{g:'#3f8a3a',G:'#6ab84a',p:'#ff9cc0'});
  bnS(Pd,px-2,py+1,['.oo....','owoot.t','.oo..t.'],{o:'#ff8a2a',w:'#ffffff',t:'#ffb060'});bgLay(g,A,Pd,'#3a3a36');
  /* the stone lantern on the right */
  const Ln=new Map();bnS(Ln,ix(.72)-5,-30,['.....k.....','....kHk....','..kkkkkkk..','kHHHHHHHhhk','.kkkkkkkkk.','..kHhyhhk..','..kHyYyhk..','..kHhyhhk..','..kkkkkkk..','...kHHhk...','....kHk....','....kHh....','....kHh....','....kHh....','...kHHhk...','..kHHHHhk..'],{k:'#5a5650',H:'#b4b0a6',h:'#86827a',y:'#ffd080',Y:'#fff4c8'});bgLay(g,A,Ln,'#2a2824');
  /* the maple: a dark trunk leaning in from the left, red and orange leaf clumps */
  const Tr=new Map(),Lv=new Map(),P=['#ffb46a','#ff7a3a','#e04a2a','#a8282a','#6a1a22'];for(let j=-50;j<=-16;j++){const x=ix(.0)+Math.round((-16-j)*.3),w=j>-24?2:1;for(let a=-w;a<=w;a++)Tr.set((x+a)+','+j,a<0?'#7a4a3a':a>0?'#3a2018':'#5a3428');}
  for(const[a,b,L]of[[-38,1,12],[-44,-1,8],[-30,1,7]]){const x0=ix(.0)+Math.round((-16-a)*.3);for(let k=0;k<L;k++)Tr.set((x0+k*b)+','+(a-Math.round(k*.45)),'#4a2a20');}
  for(const[f,y,r,sd]of[[.08,-58,7,1],[.18,-55,6,2],[.0,-50,6,3],[.26,-50,4,4],[.13,-48,5,5],[.22,-62,5,6],[-.03,-62,6,7],[.3,-45,4,8],[.11,-66,5,9]])bgClump(Lv,ix(f),y,r,P,sd);
  bgLay(g,A,Tr,'#24120c');bgLay(g,A,Lv,'#4a1218');
  const Fa=new Map();for(const[f,y]of[[.46,-15],[.52,-6],[.3,-36],[.66,-2]])bnS(Fa,ix(f),y,['.a.','aba','.a.'],{a:'#e04a2a',b:'#ffb46a'});bgLay(g,A,Fa);
 });};
/* The Pantry (Jam, Marmalade, Compote, Cider Press, Honey Pot): a farmhouse pantry. A cream plaster wall under a beam hung with herbs and a garlic braid, a window onto the orchard with
   gingham curtains, shelves of preserves either side (jam, plum, marmalade, honey, apricot, pickled pears, each with a cloth lid and a label), cider bottles,
   a wooden counter along the line with a basket of apples on the left and a cider press on the right. Static: one cached frame, nothing live */
const PNJ={jam:['#ff6a6a','#d8283a','#8a1428'],plum:['#b48ae8','#6a3aa8','#3a1a6a'],mar:['#ffc070','#f0801a','#a84a10'],hon:['#fff0a0','#f0b020','#a86a08'],apr:['#ffd098','#f0a050','#b06020'],pea:['#e8f0a0','#b8c860','#6a7a30']};
const pnJar=(M,x,y,k,cl)=>bnS(M,x,y,['.ccccc.','cCcCcCc','.sssss.','.gFFFg.','wFFFFFf','wLLLLLf','wLlLlLf','wFFFFFf','.fffff.'],{c:cl[0],C:cl[1],s:'#6a4a2a',g:'#d8eef0',w:PNJ[k][0],F:PNJ[k][1],f:PNJ[k][2],L:'#fff4d8',l:'#b89a6a'});
BGF.pantry=(c,W,H,t,ly,u)=>{bgCel(c,'pantry',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-160,'#d8c4a0'],[-70,'#f2e4c8'],[-10,'#f2e4c8'],[0,'#e6d2ae'],[1,'#2a1a0c'],[2,'#2a1a0c']],(i,j)=>j<0&&hsh(i*3.3+j*7.1)<.05?[1,[226,208,176]]:0);
  /* the window: a view of orchard rows and sky, a cross frame, a sill, gingham curtains tied back */
  const Wn=new Map(),w0=ix(.37),w1=ix(.63),wt=-56,wb=-34;for(let i=w0;i<=w1;i++)for(let j=wt;j<=wb;j++){const fr=i<=w0+1||i>=w1-1||j<=wt+1||j>=wb-1||Math.abs(i-(w0+w1)/2)<1||j===Math.round((wt+wb)/2);
   let col;if(fr)col=(i===w0||j===wt)?'#c89a5a':'#8a5a2a';else{const hz=-43+Math.round(Math.sin(i*.4)*1.2);col=j<hz?(bnD(i,j,(j-wt)/26)?'#cfeaff':'#9ad0f4'):j===hz?'#8ad06a':((i+j*2)%7===0&&j<hz+5)?'#2f7a2a':(bnD(i,j,(j-hz)/8)?'#5fae46':'#7ac85a');if(j>hz&&j<hz+4&&(i*3+j)%11===0)col='#e8382e';}Wn.set(i+','+j,col);}
  for(let i=w0-2;i<=w1+2;i++){Wn.set(i+','+(wb+1),'#d8aa6a');Wn.set(i+','+(wb+2),'#8a5a2a');}bgLay(g,A,Wn,'#4a2a14');
  const Cu=new Map();for(const s of[-1,1]){const x0=s<0?w0-4:w1-3;for(let j=wt-2;j<=wb-2;j++){const tie=j>=wb-12&&j<=wb-10,wd=tie?3:j>wb-10?4+Math.round((j-wb+10)*.4):j<wt+4?7:6-Math.round((j-wt)/12);
    for(let a=0;a<wd;a++){const x=s<0?x0+a:x0+7-a,chk=((Math.floor(x/2)+Math.floor(j/2))&1);Cu.set(x+','+j,tie?'#c8a060':chk?'#e84a4a':(a===wd-1?'#f0d8d8':'#ffffff'));}}}
  for(let i=w0-5;i<=w1+5;i++)Cu.set(i+','+(wt-3),'#6a4a2a');bgLay(g,A,Cu,'#6a1a1a');
  /* the beam with hanging herbs, a garlic braid and a copper pan */
  const Bm=new Map();for(let i=0;i<nx;i++)for(let j=-70;j<-64;j++)Bm.set(i+','+j,j===-70?'#b07a44':j===-65?'#5a3418':(i+j*3)%11===0?'#7a4a24':'#8a5a2a');
  for(let i=6;i<nx;i+=13){const x=i+Math.floor(hsh(i)*4),k=Math.floor(hsh(i*2.7)*3);for(let j=-64;j<-62;j++)Bm.set(x+','+j,'#c8a060');
   if(k===0){for(let j=-62;j<-52;j++){const w=Math.round((j+62)/4);for(let a=-w;a<=w;a++)Bm.set((x+a)+','+j,(a+j)%3===0?'#4a7a2a':'#6a9a3a');}}
   else if(k===1){for(let j=-62;j<-50;j+=3)bnS(Bm,x-1+(j%2),j,['.s.','wWw','wwp'],{s:'#a89a6a',w:'#e8dcc8',W:'#ffffff',p:'#c8a0b8'});}
   else{bnS(Bm,x-3,-62,['...k...','...k...','.ccccc.','cCCCCcc','cCCCCcc','.ccccc.'],{k:'#5a3418',c:'#a8502a',C:'#e08a4a'});}}
  bgLay(g,A,Bm,'#3a2010');
  /* shelves of preserves either side of the window, a long shelf below it */
  const Sh=new Map(),shelf=(a,b,y)=>{for(let i=a;i<=b;i++){Sh.set(i+','+y,'#c89a5a');Sh.set(i+','+(y+1),'#8a5a2a');}for(const x of[a+2,b-2])bnS(Sh,x-1,y+2,['kkk','.kk','..k'],{k:'#6a4220'});};
  const L=[ix(.01),ix(.33)],R=[ix(.67),ix(.99)];shelf(L[0],L[1],-47);shelf(L[0],L[1],-31);shelf(R[0],R[1],-47);shelf(R[0],R[1],-31);shelf(ix(.36),ix(.64),-19);shelf(ix(.08),ix(.92),-84);bgLay(g,A,Sh,'#3a2010');
  const CL=[['#e84a4a','#ffffff'],['#4a7ae8','#ffffff'],['#e8c84a','#ffffff'],['#6ab84a','#f0f0e0']],ks=Object.keys(PNJ);let n=0;
  const row=(a,b,y)=>{for(let x=a+1;x+7<=b;x+=8+(n%3===2&&b-a>30?2:0)){const m=new Map(),k=ks[(n*5+Math.floor(hsh(x+y)*3))%ks.length];if(hsh(x*1.3+y)<.2){bnS(m,x+1,y-12,['.kk.','.kk.','.aa.','aAaa','aAaa','aAaa','aAaa','aAaa','aAaa','aAaa','aaaa','.aa.'].map(r=>r),{k:'#a87a4a',a:'#8a4a10',A:'#d88a30'});}
   else pnJar(m,x,y-9,k,CL[n%4]);bgLay(g,A,m,'#3a1a0c');n++;}};
  row(L[0],L[1],-47);row(L[0],L[1],-31);row(R[0],R[1],-47);row(R[0],R[1],-31);row(ix(.36),ix(.64),-19);
  /* the counter along the line */
  const Ct=new Map();for(let i=0;i<nx;i++)for(let j=-6;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/24));Ct.set(i+','+j,j===-6?'#e0b070':j===-5?'#b07a44':j<0?((i+j*7)%19===0?'#7a4a24':'#9a6a38'):bnD(i,j,f)?'#2a1a0c':(i%16===0?'#4a2a14':'#6a4220'));}bgLay(g,A,Ct);
  /* crocks and a blue and white plate on the high shelf (seen at boss zoom) */
  const Hi=new Map();for(let k=0;k<7;k++){const x=ix(.1)+k*11;if(k===3)bnS(Hi,x-2,-97,['..bbbbb..','.bwwwwwb.','bwwbbbwwb','bwbwwwbwb','bwbwbwbwb','bwbwwwbwb','bwwbbbwwb','.bwwwwwb.','..bbbbb..','...kkk...','..kkkkk..','.........'.replace(/./g,'.')].slice(0,11),{b:'#3a5ab8',w:'#f4f4ff',k:'#6a4220'});
   else bnS(Hi,x,-92,['.kkkk.','kccccc','cCcccd','cCcccd','cccccd','.dddd.','......'].slice(0,6).map((r,i)=>i===0?'.kkkk.':r),{k:'#6a4a3a',c:['#c8a070','#a8b8a0','#d8c0a8'][k%3],C:'#f0e0c8',d:'#7a5a3a'});}
  bgLay(g,A,Hi,'#3a2010');
  /* a basket of apples on the left */
  const Bk=new Map(),bx=ix(.13),AP=['.gk.','RWRr','RRRr','.rr.'],APc={g:'#3f9a35',k:'#4a1418',R:'#e8382e',r:'#a8242a',W:'#ffd8c8'};
  bnS(Bk,bx-9,-23,['.....kkkkkkkkk.....','...kk.........kk...','..k.............k..'],{k:'#8a5a2a'});
  for(const a of[-7,-2,3])bnS(Bk,bx+a,-21,AP,APc);for(const a of[-9,-4,1,6])bnS(Bk,bx+a,-19,AP,APc);
  for(let j=-16;j<-6;j++)for(let i=-9;i<=9;i++){const w=9-Math.max(0,Math.floor((j+12)/2));if(Math.abs(i)>w)continue;Bk.set((bx+i)+','+j,j===-16?'#e0b070':j===-15?'#b07a44':((i+(j>>1))&1)?'#c08a50':'#8a5a2a');}
  bgLay(g,A,Bk,'#3a1a0c');
  /* the cider press on the right: a slatted tub with iron hoops between two posts, a beam, the screw, a cross handle; a jug under the spout */
  const Pr=new Map(),px=ix(.84);bnS(Pr,px-8,-27,['.......hh........','...HHHHhhHHHH....','.......ss........','.......ss........','bbbbbbbbbbbbbbbbb','BBBBBBBssBBBBBBBB','.pP....ss.....pP.','.pP....ss.....pP.','.pP..ffffff...pP.','.pP..FFFFFF...pP.','.pPooooooooooopP.','.pPtTtTtTtTtTtpP.','.pPkkkkkkkkkkkpP.','.pPtTtTtTtTtTtpP.','.pPtTtTtTtTtTtpP.','.pPkkkkkkkkkkkpP.','.pPtTtTtTtTtTtpP.','bbbbbbbbbbbbbbbbc','BBBBBBBBBBBBBBBBc','.pP...........pP.','.pP...........pP.'],
   {h:'#c8c8d0',H:'#8a8a98',s:'#a8a8b8',b:'#c89a5a',B:'#8a5a2a',p:'#a8703a',P:'#6a4220',f:'#d8d8e0',F:'#8a8a98',o:'#ffd86a',t:'#c89a5a',T:'#9a6a38',k:'#5a5a66',c:'#7a7a88'});
  bnS(Pr,px+10,-12,['.kk.','kffk','kFFk','kFFk','kFFk','.kk.'],{k:'#6a4220',f:'#ffe0a0',F:'#f0a030'});
  bgLay(g,A,Pr,'#2a1408');
 });};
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
/* Big Top (Circus, Carnival, Playground, Menagerie): a fairground at night. A red and white striped big top with a scalloped valance and a glowing entrance, strings of coloured bulbs
   running from its peak, a ferris wheel on the left, a balloon stall with a striped awning on the right, stars and a moon.
   Live: the bulbs blink in two cached frames, the wheel turns in whole steps (poses cached), its eight cars swing upright, the pennant on the peak flutters in three drawn poses,
   the balloons bob, one balloon slips its string every 14 s and floats away, and a few stars twinkle */
const CIW={cx:.03,cy:-38,R:19},CIB=['#e8384a','#ffd84a','#4ab8ff','#6ae86a','#ff8ad8'];
const ciWheel=(M,k)=>{const R=CIW.R,a0=k*(Math.PI/4)/12;for(let r=0;r<=R;r+=.5)for(let s=0;s<8;s++){const an=a0+s*Math.PI/4;M.set(Math.round(Math.cos(an)*r)+','+Math.round(Math.sin(an)*r),r>R-1?'#ffffff':'#c8c8e0');}
 for(let k2=0;k2<720;k2++){const an=k2/720*Math.PI*2;for(const[rr,col]of[[R,'#ffffff'],[R-1,'#9a9ab8'],[R-6,'#c8c8e0']])M.set(Math.round(Math.cos(an)*rr)+','+Math.round(Math.sin(an)*rr),col);}
 for(let s=0;s<16;s++){const an=a0+s*Math.PI/8;M.set(Math.round(Math.cos(an)*(R+1))+','+Math.round(Math.sin(an)*(R+1)),CIB[s%5]);}
 bnDisc(M,0,0,2.2,(a,b,d)=>d>1.4?'#e8384a':'#ffd84a');};
BGF.circus=(c,W,H,t,ly,u)=>{const T=RMO?0:t,fr=RMO?0:Math.floor(T*2)%2;
 const G=bgCel(c,'circus',W,H,ly,u,fr,(g,o)=>{const{nx,A,B,ix,fr}=o,cx=ix(.5);
  bgSky(g,nx,A,B,[[-170,'#05081e'],[-90,'#0c1440'],[-40,'#1c2460'],[-8,'#3a2a70'],[0,'#4a2a6a'],[1,'#123018'],[40,'#0a1c0e'],[90,'#040a06']]);
  const St=new Map();for(let k=0;k<90;k++){const i=Math.floor(hsh(k*7.7)*nx),j=-30-Math.floor(hsh(k*3.1)*140);St.set(i+','+j,hsh(k)<.3?'#ffffff':'#8a9ad8');}bnDisc(St,ix(.8),-74,4,(a,b,d)=>a>1.4&&Math.hypot(a-2,b+1)<3.5?null:d>3.2?'#c8c8a8':'#fff8d8');bgLay(g,A,St);
  /* the tent: roof stripes fanning from the peak, a scalloped valance, striped walls, an entrance with its flaps tied back and warm light inside */
  const Tn=new Map(),pk=-56,ev=-36,hw=ix(.27)-ix(0);for(let j=pk;j<=0;j++){const w=j<ev?Math.round(1+(hw-1)*Math.pow((j-pk)/(ev-pk),.85)):hw+2;for(let i=-w;i<=w;i++){const p=j<ev?i/w:i/w;
    const st=j<ev?Math.floor((p+1)*5.5):Math.floor((i+w+1)/5),red=st%2===0,sh=j<ev?(i>w*.4?1:0):(i>w*.55?1:i<-w*.7?2:0);
    Tn.set((cx+i)+','+j,red?(sh===1?'#a81c30':sh===2?'#f04a5a':'#d8283a'):(sh===1?'#c8c0d0':sh===2?'#ffffff':'#f0ecf4'));}}
  for(let i=-hw-2;i<=hw+2;i++){const p=((i%7)+7)%7,dep=Math.round(2*Math.sin(p/7*Math.PI));for(let j=ev;j<=ev+2+dep;j++)Tn.set((cx+i)+','+j,j===ev?'#ffd84a':j===ev+2+dep?'#ffd84a':'#2a5ad8');}
  const eh=18,ew=7;for(let j=-eh;j<=0;j++){const w=Math.round(ew*Math.min(1,(j+eh+2)/6));for(let i=-w;i<=w;i++)Tn.set((cx+i)+','+j,Math.abs(i)===w?'#3a1a2a':j>-3?'#ffe8a0':Math.abs(i)>w-2?'#ff9a3a':(j+eh)<4?'#ffb04a':'#ffd86a');}
  for(const s of[-1,1])for(let j=-eh+2;j<=0;j++){const w=j<-8?3:2;for(let a=0;a<w;a++)Tn.set((cx+s*(ew+1+a))+','+j,a===0?'#f0ecf4':'#d8283a');}
  for(const s of[-1,1])bnS(Tn,cx+s*(ew+2)-1,-9,['yy','yy'],{y:'#ffd84a'});
  bgLay(g,A,Tn,'#2a0a14');
  /* a pole and two guy ropes at the peak */
  const Po=new Map();for(let j=pk-9;j<pk;j++)Po.set(cx+','+j,'#c8a060');bgLay(g,A,Po,'#2a1a10');
  /* the balloon stall on the right: a striped awning, a counter, a sign board */
  const Sl=new Map(),sx=ix(.88);for(let i=-11;i<=11;i++){for(let j=-24;j<-19;j++){const p=(j===-20)?((i&1)?'#ff8ad8':'#ffffff'):(Math.floor((i+11)/3)%2?'#ff8ad8':'#ffffff');Sl.set((sx+i)+','+j,p);}
   for(let j=-9;j<0;j++)Sl.set((sx+i)+','+j,j===-9?'#ffd84a':Math.abs(i)%6===0?'#6a3a1a':'#a8603a');}for(let i=-9;i<=9;i++)for(let j=-19;j<-9;j++)Sl.set((sx+i)+','+j,j<-16?'#b85a3a':bnD(i,j,.3)?'#e89a5a':'#ffc070');for(const a of[-10,10])for(let j=-19;j<-9;j++)Sl.set((sx+a)+','+j,'#c8a060');for(const[a2,cc]of[[-6,'#ff9ad8'],[-2,'#8ad8ff'],[2,'#ff9ad8'],[6,'#c8a0ff']])bnS(Sl,sx+a2-1,-15,['.cc.','cCcc','cccc','.kk.','.k..'],{c:cc,C:'#ffffff',k:'#f0e0c0'});bgLay(g,A,Sl,'#2a0a1a');
  /* the strings of bulbs from the peak: catenaries out to both sides; on this frame every other bulb is lit */
  const Bu=new Map(),Wi=new Map(),str=(x0,y0,x1,y1,sag,ph)=>{const n=Math.abs(x1-x0);for(let k=0;k<=n;k++){const f=k/n,x=Math.round(x0+(x1-x0)*f),y=Math.round(y0+(y1-y0)*f+sag*4*f*(1-f));Wi.set(x+','+y,'#2a2a3a');
    if(k%4===0&&k>0){const b=(k/4+ph)|0,on=(b+fr)%2===0,col=CIB[b%5];if(on){Bu.set(x+','+(y+2),'#ffffff');for(const[a,c2]of[[-1,1],[1,1],[0,1],[0,3],[-1,2],[1,2]])Bu.set((x+a)+','+(y+c2),col);}else Bu.set(x+','+(y+1),'#4a4060');}}};
  str(cx,pk-1,ix(-.2),-30,10,0);str(cx,pk-1,ix(1.2),-30,10,1);str(cx,pk+6,ix(-.2),-14,6,2);str(cx,pk+6,ix(1.2),-14,6,3);
  bgLay(g,A,Wi);bgLay(g,A,Bu,'#1a1428');
  /* the wheel's A frame legs, under the turning wheel */
  const Lg=new Map(),wx=ix(CIW.cx),wy=CIW.cy;for(let j=wy;j<=0;j++){const d=Math.round((j-wy)*.45);for(const s of[-1,1]){Lg.set((wx+s*d)+','+j,'#9a9ab8');Lg.set((wx+s*d+s)+','+j,'#5a5a78');}}bgLay(g,A,Lg,'#141428');
  /* grass and a trodden path below the line */
  const Gr=new Map();for(let i=0;i<nx;i++)for(let j=-2;j<=4;j++)Gr.set(i+','+j,j===-2?(hsh(i)<.5?'#3f8a3a':'#2f6a2a'):bnD(i,j,.5)?'#1d4a20':'#2a5a2a');bgLay(g,A,Gr);
 });
 const{ix}=G,wx=ix(CIW.cx),wy=CIW.cy,R=CIW.R,k=Math.floor(T*2.4)%12,a0=k*(Math.PI/4)/12;
 bnPut(c,G,bnImg('ciw'+k,G.Q,M=>{ciWheel(M,k);const m2=new Map();for(const[key,col]of M)m2.set(key,col);}),wx,wy);
 for(let s=0;s<8;s++){const an=a0+s*Math.PI/4,x=wx+Math.round(Math.cos(an)*R),y=wy+Math.round(Math.sin(an)*R),sw=RMO?0:[0,1,0,-1][(Math.floor(T*3)+s)%4]*.5|0,col=CIB[s%5];
  bnSpr(c,G,'cic'+s,x-2+sw,y,['..k..','kkkkk','cwcwc','ccccc','.ccc.'],{k:'#c8c8e0',c:col,w:'#fff8d8'});}
 /* the pennant */
 const pf=RMO?0:Math.floor(T*6)%3,PF=[['rr....','rrrr..','rrrrrr','rrrr..','rr....'],['rr....','rrrrr.','rrrrrr','rrr...','r.....'],['r.....','rrr...','rrrrrr','rrrrr.','rr....']][pf];
 bnSpr(c,G,'cip'+pf,ix(.5)+1,-65,PF,{r:'#e8384a'});
 /* the balloons on the stall: tied strings, each bobbing on its own beat; one slips away every 14 s */
 const bl=[[-7,'#e8384a'],[-3,'#4ab8ff'],[1,'#ffd84a'],[5,'#6ae86a'],[8,'#ff8ad8']],sx=ix(.88),cyc=T%14,lost=Math.floor(T/14)%5;
 bl.forEach(([dx,col],n)=>{const by=-34+(n%2?-3:0)+(RMO?0:[0,0,-1,-1][(Math.floor(T*2)+n)%4]);let x=sx+dx,y=by;
  if(!RMO&&n===lost){if(cyc<6){y=by-Math.floor(cyc*cyc*2.2);x+=Math.round(Math.sin(cyc*2)*2);}else if(cyc<11)return;else{const p=(cyc-11)/3;if(bnD(x,y,p)&&p<1)return;}}
  else for(let j=y+5;j<-24;j++)bgPx(c,G,x+1+((j>>1)&1?0:0),j,'#d8d8e8');
  bnSpr(c,G,'cib'+n,x-1,y,['.bb.','bwbb','bbbb','bbbd','.bd.','..k.'],{b:col,w:'#ffffff',d:'#00000040',k:'#d8d8e8'});});
 if(RMO)return;for(let k2=0;k2<6;k2++)if((Math.floor(T*3)+k2*5)%9===0)bgPx(c,G,Math.floor(hsh(k2*7.7)*G.nx)+Math.floor(-.45*W/G.Q),-30-Math.floor(hsh(k2*3.1)*140),'#ffffff');};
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
  bgLay(g,A,Hy,'#4a2604');{const E=new Map();for(let i=0;i<nx;i++)E.set(i+',35','#140802');bgLay(g,A,E);} /* no outline under the wax */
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
/* Slot Machine (Slot Machine, Double or Nothing, All In, Lucky Clover, Snake Eyes): a casino floor. A red wall with gold art deco fans, a big slot machine behind the jar
   with a bulb-lit marquee, three reels of fruit, a pay line, a coin tray and a lever, a neon four-leaf clover on the left, neon dice on the right, chip stacks on the carpet.
   Live: every 7 s the lever is pulled and the reels spin and stop one by one in whole-cell steps on fruit chosen from the cycle number; every third pull lands three melons,
   the bulbs flash and coins spill out of the tray. Between pulls the bulbs chase round the marquee. The clover flickers off now and then */
const SLS={ch:['....gg.','...g...','..g.g..','.g...g.','rRr.rRr','rrr.rrr','.r...r.'],me:['ggggggg','GGGGGGG','wwwwwww','rrbrrbr','.rrrrr.','..rbr..','...r...'],le:['...g...','.yyyy..','yYyyyy.','yYyyyyy','.yyyyyy','..yyyy.','.......'],
 be:['...y...','..yYy..','.yYyyy.','.yYyyy.','.yYyyy.','yyyyyyy','...k...'],se:['RRRRRRR','RrrrrRR','....RR.','...RR..','..RR...','..RR...','..RR...'],pl:['....g..','..pkp..','.pPppp.','pPppppp','ppppppp','.ppppp.','..ppp..']},
 SLP={g:'#3f9a35',G:'#6ac84a',r:'#e8283a',R:'#ff8a8a',w:'#f8f4e0',b:'#2a1a1a',y:'#ffd84a',Y:'#fff6c0',k:'#8a5a10',p:'#8a3ab8',P:'#c890f0'},
 SLR=[['ch','me','le','be','se','pl','le','ch','me'],['le','pl','me','ch','be','se','me','le','pl'],['be','ch','se','me','pl','le','ch','me','be']];
BGF.slots=(c,W,H,t,ly,u)=>{const T=RMO?3:t;
 const G=bgCel(c,'slots',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,cx=ix(.5);
  bgSky(g,nx,A,B,[[-170,'#2a0610'],[-60,'#4a0c1a'],[0,'#5a1020'],[1,'#0a0208'],[2,'#0a0208']]);
  /* the wallpaper: gold pinstripes in pairs, a gold diamond between them on every other row, a dado rail near the floor */
  const Fn=new Map();for(let i=0;i<nx;i++)for(let j=-170;j<0;j++){const a=((i%14)+14)%14,b=((j%10)+10)%10,od=(Math.floor(j/10)+Math.floor(i/14))&1;let col=null;
   if(a===0)col='#c8963a';else if(a===1)col='#7a3a18';else if(od&&Math.abs(a-7)+Math.abs(b-5)<=2)col=Math.abs(a-7)+Math.abs(b-5)===2?'#c8963a':a<7||b<5?'#ffd84a':'#e0a828';else if(bnD(i,j,.12))col='#3a0812';
   if(j>=-8&&j<=-6)col=j===-8?'#ffd84a':j===-7?'#c8963a':'#7a3a18';if(col)Fn.set(i+','+j,col);}bgLay(g,A,Fn);
  /* the cabinet: a rounded marquee, a red body with chrome trim, the reel window, a coin tray, a base */
  const Cb=new Map(),w=20,top=-60;for(let j=top-8;j<=0;j++)for(let i=-w;i<=w;i++){let col=null;if(j<top){const d=Math.hypot(i/w,(j-top)/8);if(d>1)continue;col=d>.86?'#e8e8f0':d>.78?'#8a8a98':bnD(i,j,.4)?'#3a0a6a':'#5a1a8a';}
   else{const e=w-Math.abs(i);col=e===0?'#8a8a98':e===1?'#e8e8f0':j>-4?(j===-3?'#e8e8f0':'#3a3a48'):i<0?(bnD(i,j,.3)?'#c81a2a':'#e8283a'):(bnD(i,j,.5)?'#a8141f':'#c81a2a');if(j===top||j===-52||j===-24)col='#e8e8f0';if(j===top+1||j===-51||j===-23)col='#8a8a98';}
   Cb.set((cx+i)+','+j,col);}
  for(let r=0;r<3;r++){const x0=cx-16+r*11;for(let i=0;i<10;i++)for(let j=-48;j<-29;j++)Cb.set((x0+i)+','+j,i===0||i===9||j===-48||j===-30?'#2a2a38':'#fbf8ec');}
  for(let i=-17;i<=17;i++)Cb.set((cx+i)+',-39','#ff2a4a');for(const s of[-1,1])bnS(Cb,cx+s*18-(s<0?1:0),-40,s<0?['.r','rr','.r']:['r.','rr','r.'],{r:'#ff2a4a'});
  for(let i=-12;i<=12;i++)for(let j=-16;j<-9;j++)Cb.set((cx+i)+','+j,j===-16?'#e8e8f0':Math.abs(i)===12?'#8a8a98':j===-10?'#6a6a78':'#1a1a24');
  bnS(Cb,cx-4,-60-6,['...gg...','.wwwwww.','wrrbrrbw','.rrrrrr.','..rrrr..'],{g:'#3f9a35',w:'#6ac84a',r:'#e8283a',b:'#2a1a1a'});
  bgLay(g,A,Cb,'#14040a');
  /* the lever pivot */
  const Lv=new Map();bnS(Lv,cx+w,-42,['kk.','kKk','kKk','kk.'],{k:'#5a5a68',K:'#c8c8d8'});bgLay(g,A,Lv,'#14040a');
  /* neon signs: a four-leaf clover, a pair of dice */
  const Ne=new Map(),cl=ix(.14),cy=-46;for(const[a,b]of[[-3,-3],[3,-3],[-3,3],[3,3]])bnDisc(Ne,cl+a,cy+b,3.2,(x,y,d)=>d>2.2?'#6aff8a':null);for(let k=0;k<6;k++)Ne.set((cl+1+Math.round(k*.5))+','+(cy+5+k),'#6aff8a');
  const dx=ix(.86);for(const[a,b,pips]of[[-6,-2,[[0,0]]],[3,1,[[-2,-2],[2,2],[0,0]]]]){for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(Math.max(Math.abs(i),Math.abs(j))===4&&!(Math.abs(i)===4&&Math.abs(j)===4))Ne.set((dx+a+i)+','+(cy+b+j),'#ff6ad8');for(const[p,q]of pips)Ne.set((dx+a+p)+','+(cy+b+q),'#ffffff');}
  bgLay(g,A,Ne);
  /* carpet and chip stacks */
  const Cp=new Map();for(let i=0;i<nx;i++)for(let j=-2;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/26)),d=((i+j)%8+8)%8,e=((i-j)%8+8)%8;Cp.set(i+','+j,j===-2?'#ffd84a':bnD(i,j,f)?'#0a0208':d===0||e===0?'#5a1a6a':(d===4&&e===4)?'#ffd84a':'#2a0a3a');}bgLay(g,A,Cp);
  const Ch=new Map(),stk=(x,n,cc,cd)=>{for(let k=0;k<n;k++)bnS(Ch,x,-3-k*2,['cwcccwc','ddddddd'],{c:cc,w:'#ffffff',d:cd});bnS(Ch,x,-4-n*2,['.ccwcc.'],{c:cc,w:'#ffffff'});};
  stk(ix(.04),6,'#e8283a','#8a1420');stk(ix(.1),4,'#2a6ae8','#1a3a8a');stk(ix(.16),7,'#3a3a44','#1a1a20');stk(ix(.82),5,'#3f9a35','#1f5a1f');stk(ix(.88),8,'#e8283a','#8a1420');stk(ix(.94),3,'#2a6ae8','#1a3a8a');bgLay(g,A,Ch,'#0a0208');
 });
 const{ix}=G,cx=ix(.5),n=Math.floor(T/7),tc=T%7,jack=n%3===2,L=9,stp=[1.6,2.2,2.8],me=r=>SLR[r].indexOf('me');
 const tgt=(m,r)=>m%3===2?me(r):Math.floor(hsh(m*3.7+r*1.3)*L);
 /* reels, clipped to their windows */
 for(let r=0;r<3;r++){const x0=cx-16+r*11,t1=tgt(n,r),t0=tgt(n-1,r);let off=t1*9;if(!RMO&&tc>=.4&&tc<stp[r]){const D=(((t0-t1)*9)%(L*9)+L*9)%(L*9)+3*L*9,e=Math.pow((stp[r]-tc)/(stp[r]-.4),1.6);off=t1*9+Math.floor(D*e);}else if(!RMO&&tc<.4)off=t0*9;
  c.save();c.beginPath();c.rect(G.X0+(x0+1)*G.Q,G.L0+(-47)*G.Q,8*G.Q,17*G.Q);c.clip();
  for(let k=-2;k<=2;k++){const s=Math.floor(off/9)+k,fy=-42+k*9-(off%9);const nm=SLR[r][((s%L)+L)%L];bnSpr(c,G,'sl'+nm,x0+1+1,fy,SLS[nm],SLP);}c.restore();}
 /* the lever: up, half, down */
 const lp=RMO?0:tc<.12?1:tc<.32?2:tc<.45?1:0,LV=[['..kk.','.kKKk','.kKKk','..kk.','...m.','...m.','...m.','...m.','...m.','...m.','...m.','...m.'],['.....','.....','.....','.....','..kk.','.kKKk','.kKKk','..kk.','...m.','...m.','...m.','...m.'],['.....','.....','.....','.....','.....','.....','.....','.....','..m..','..m..','.kKk.','.kKk.']][lp];
 bnSpr(c,G,'sll'+lp,cx+20,-54,LV,{k:'#a8141f',K:'#ff6a7a',m:'#c8c8d8'});
 /* bulbs round the marquee and down the sides */
 const BL=[];for(let k=0;k<=16;k++){const an=Math.PI+k/16*Math.PI;BL.push([cx+Math.round(Math.cos(an)*19.5),-60+Math.round(Math.sin(an)*7.5)]);}for(let j=-56;j<=-6;j+=4){BL.push([cx-21,j]);BL.push([cx+21,j]);}
 const win=jack&&tc>=stp[2],ph=Math.floor(T*8);BL.forEach(([x,y],k)=>{const on=RMO?k%2===0:win?(ph%2===0):(k+ph)%3===0;bgPx(c,G,x,y,on?'#fff6c0':'#a87a30');if(on&&!RMO&&win)bgPx(c,G,x,y-1,'#ffd84a');});
 /* coins spilling on a win */
 if(win&&!RMO){const p=tc-stp[2];for(let k=0;k<14;k++){const q=p*1.4-k*.12;if(q<0||q>2.6)continue;const x=cx-8+Math.round(hsh(k*3.3)*16+(hsh(k)-.5)*q*22),y=-15-Math.round(12*q-9*q*q);if(y>-2)continue;const sf=Math.floor(T*8+k)%3;bnSpr(c,G,'slc'+sf,x,y,[['.yy.','yYyy','yyyd','.dd.'],['.y.','yYd','yyd','.d.'],['y','Y','d']][sf],{y:'#f0b020',Y:'#fff6c0',d:'#a86a08'});}}
 /* the clover flickers off for a moment every 7.7 s */
 if(!RMO&&(T%7.7)>7.4){const cl=ix(.14),cy=-46;for(const[a,b]of[[-3,-3],[3,-3],[-3,3],[3,3]])for(let k=0;k<20;k++){const an=k/20*Math.PI*2;bgPx(c,G,cl+a+Math.round(Math.cos(an)*2.7),cy+b+Math.round(Math.sin(an)*2.7),'#2a4a34');}}};
/* Mushroom Ring (Mushroom Ring, Spectral Orchard, Firefly Glade): a forest clearing at night. Layers of dark pines, a full moon through the canopy, two great oak trunks with roots framing the clearing,
   a mossy floor with a fairy ring of red spotted toadstools, a fallen log on the left covered in glowing blue mushrooms, a big toadstool and ferns on the right.
   Live: the blue mushrooms' glow breathes in three cached frames, spores drift up off them, fireflies wander and blink, and a snail creeps along the log and back */
const MRB=['#e0ffff','#7af0ff','#2ac4e8','#1a7aa8'];
BGF.shroom=(c,W,H,t,ly,u)=>{const T=RMO?0:t,fr=RMO?1:[0,1,2,1][Math.floor(T*1.5)%4];
 const G=bgCel(c,'shroom',W,H,ly,u,fr,(g,o)=>{const{nx,A,B,ix,fr}=o,cx=ix(.5),lx=ix(.16),ly2=-14;
  const gl=[[lx,ly2-8,12+fr*3,[120,240,255],.55+fr*.15]];
  bgSky(g,nx,A,B,[[-170,'#040a14'],[-80,'#0a1a2a'],[-40,'#12283a'],[0,'#163040'],[1,'#030804'],[2,'#030804']],bxHal([[ix(.62),-56,14,[200,230,255],.5],...gl]));
  const Mn=new Map();bnDisc(Mn,ix(.62),-56,6,(a,b,d)=>d>5.2?'#c8d8e0':(a+2)*(a+2)+(b+1)*(b+1)<3?'#b8c8d0':a>2&&b>1?'#d8e4ea':'#f4f8f8');bgLay(g,A,Mn);
  /* far pines in two layers */
  for(const[base,col,sd,sp]of[[-22,'#0e2230',1,7],[-14,'#0a1a20',2,9]]){const M=new Map();for(let x=-6;x<nx+6;x+=sp+Math.floor(hsh(x*sd)*4)){const h=18+Math.floor(hsh(x*3.1+sd)*16);for(let r=0;r<h;r++){const w=Math.floor((r/h)*6*(r%4<2?1:.8));for(let a=-w;a<=w;a++)M.set((x+a)+','+(base-h+r),col);}}
   for(let i=0;i<nx;i++)for(let j=base;j<=0;j++)M.set(i+','+j,col);bgLay(g,A,M);}
  /* the mossy floor of the clearing */
  const Fl=new Map();for(let i=0;i<nx;i++){const tp=-10+Math.round(Math.sin(i*.12)*1.5+Math.sin(i*.41)*.7);for(let j=tp;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/22)),e=j-tp;Fl.set(i+','+j,e===0?'#4a8a3a':e===1?'#3a7a32':bnD(i,j,f)?'#030804':hsh(i*3.1+j*1.7)<.08?'#4a8a3a':bnD(i,j,.4)?'#1e4a22':'#2a5a2a');}}bgLay(g,A,Fl);
  /* the fairy ring: red toadstools with white spots round an ellipse, the back ones smaller */
  const Rg=[];for(let k=0;k<16;k++){const an=k/16*Math.PI*2+.2,x=cx+Math.round(Math.cos(an)*30),y=-6+Math.round(Math.sin(an)*4),back=Math.sin(an)<0,s=back?0:1;Rg.push([y,x,s]);}
  Rg.sort((a,b)=>a[0]-b[0]);for(const[y,x,s]of Rg){const m=new Map();bnS(m,x-(s?3:2),y-(s?7:5),s?['..rrr..','.rWrrr.','rrrrWrr','rWrrrrr','RRRRRRR','..sSs..','..sSs..','..sSs..']:['.rrr.','rWrWr','RRRRR','.sSs.','.sSs.'],{r:'#e8283a',W:'#ffffff',R:'#a81424',s:'#e8dcc8',S:'#c8b8a0'});bgLay(g,A,m,'#1a0a0a');}
  /* the two great trunks with roots and bark */
  const Tk=new Map();for(const[x0,s]of[[ix(.02),1],[ix(.98),-1]])for(let j=-170;j<=0;j++){const w=7+(j>-8?Math.round((j+8)*1.2):0);for(let a=-w;a<=w;a++){const p=(a+w)/(2*w),grain=hsh(Math.round(a*.7)*4.3+Math.floor(j/5)*1.1)<.18;
   Tk.set((x0+a)+','+j,p*s<-.55||p*s>.8&&s>0||(s<0&&p<.2)?'#0a1208':grain?'#1a2418':(s>0?p>.6:p<.4)?'#3a4a34':'#2a3624');}}bgLay(g,A,Tk,'#050805');
  /* the canopy along the top */
  const Cn=new Map();for(let i=0;i<nx;i++)for(let j=-170;j<-80+Math.round(Math.sin(i*.3)*4);j++)Cn.set(i+','+j,bnD(i,j,.3)?'#0a2416':hsh(i*2.3+j*1.1)<.1?'#1e4a30':'#143a24');for(let x=-4;x<nx+4;x+=5)bgClump(Cn,x,-78+Math.round(Math.sin(x*.3)*4),6+Math.floor(hsh(x)*4),['#3a6a4a','#2a5a3a','#1e4a30','#143a24','#0a2416'],x);bgLay(g,A,Cn);
  /* the fallen log with glowing mushrooms, ferns, the big toadstool on the right */
  const Lg=new Map();for(let i=-14;i<=14;i++)for(let j=-4;j<=3;j++){const d=Math.abs(j+.5)/4;Lg.set((lx+i)+','+(ly2+j),j===-4?'#6a5a3a':j===3?'#1a120a':((i*3+j)%7===0)?'#2a1e12':d<.4?'#5a4a2e':'#3e3220');}
  bnDisc(Lg,lx+14,ly2,4,(a,b,d)=>a<0?null:d>3.2?'#3e3220':d>2?'#a8885a':d>1?'#c8a878':'#8a6a44');for(let i=-12;i<12;i+=3)Lg.set((lx+i)+','+(ly2-5),'#4a8a3a');bgLay(g,A,Lg,'#0a0804');
  const Bl=new Map(),bc=[MRB[1],MRB[0],'#ffffff'][fr],bm=[MRB[2],MRB[1],MRB[0]][fr];for(const[dx,sz]of[[-11,1],[-7,2],[-2,1],[2,2],[7,0],[10,1],[-4,0]]){const y=ly2-4;
   if(sz===2)bnS(Bl,lx+dx-3,y-6,['..ccc..','.cCCcc.','cCcbcCc','ddddddd','...s...','...s...'],{c:bm,C:bc,b:MRB[2],d:MRB[3],s:'#c8f0ff'});else if(sz===1)bnS(Bl,lx+dx-2,y-5,['.ccc.','cCcbc','ddddd','..s..','..s..'],{c:bm,C:bc,b:MRB[2],d:MRB[3],s:'#c8f0ff'});else bnS(Bl,lx+dx-1,y-3,['cC.','dd.','.s.'],{c:bm,C:bc,d:MRB[3],s:'#c8f0ff'});}
  bgLay(g,A,Bl,'#0a3048');
  const Fe=new Map();for(const[x,s,L]of[[ix(.06),1,12],[ix(.1),-1,9],[ix(.92),-1,12],[ix(.88),1,10],[ix(.32),1,7]]){for(let k=0;k<L;k++){const y=-10-Math.round(k*.9-k*k*.04),xx=x+s*Math.round(k*.7);Fe.set(xx+','+y,'#3a7a3a');if(k%2&&k<L-1){Fe.set((xx+s)+','+(y+1),'#4a9a4a');Fe.set((xx-s)+','+(y-1),'#2a6a2a');}}}bgLay(g,A,Fe,'#0a1a0a');
  const Bt=new Map();bnS(Bt,ix(.84)-7,-27,['....rrrrrr....','..rrWrrrrWrr..','.rrrrrrWrrrrr.','rWrrrrrrrrrWrr','rrrrWrrrrrrrrr','RRRRRRRRRRRRRR','.RgggggggggggR.'.slice(1),'.....ssSs.....','.....ssSs.....','.....ssSs.....','....sssSss....','.....ssSs.....','.....ssSs.....','.....ssSs.....','....sssSSss...','...ssssSSsss..'],{r:'#e8283a',W:'#ffffff',R:'#a81424',g:'#e8dcc8',s:'#e8dcc8',S:'#b8a890'});bgLay(g,A,Bt,'#1a0a0a');
 });
 if(RMO)return;const{ix}=G,lx=ix(.16),ly2=-14;
 /* spores off the glowing caps */
 for(let k=0;k<12;k++){const p=((T*.12+k/12)%1),x=lx-9+Math.floor(hsh(k*3.1)*20)+Math.round(Math.sin(T*1.3+k)*1.5),y=ly2-8-Math.floor(p*34);if(p>.7&&!bnD(x,y,(1-p)*3))continue;bgPx(c,G,x,y,p<.4?MRB[0]:MRB[1]);}
 /* fireflies */
 for(let k=0;k<9;k++){const a=T*(.2+k*.03)+k*2.3,x=ix(.2+hsh(k*5.7)*.6)+Math.round(Math.sin(a)*10),y=-22-Math.round(hsh(k*2.2)*28)+Math.round(Math.sin(a*1.7)*5),on=((T*1.1+hsh(k)*5)%3)<1.6;
  if(on){bgPx(c,G,x,y,'#f8ff9a');bgPx(c,G,x+1,y,'#c8e84a80');bgPx(c,G,x-1,y,'#c8e84a80');bgPx(c,G,x,y-1,'#c8e84a80');bgPx(c,G,x,y+1,'#c8e84a80');}else bgPx(c,G,x,y,'#3a4a2a');}
 /* the snail on the log: creeps right then turns back */
 {const per=60,p=(T%per)/per,f=p>.5,q=f?1-p:p,x=lx-12+Math.floor(q*2*22),st=Math.floor(T*2)%2;
  bnSpr(c,G,'mrs'+st,x-3,ly2-9,[['k..k...','.k.k...','..ssss.','.sShhs.','bsShhsb','bbbbbbb'],['.k..k..','.k.k...','..ssss.','.sShhs.','bsShhsb','bbbbbbb']][st],{k:'#c8b8a0',s:'#a86a3a',S:'#e8a868',h:'#6a3a1a',b:'#c8b8a0'},!f);}};
