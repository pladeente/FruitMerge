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
