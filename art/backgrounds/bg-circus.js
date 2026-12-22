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
