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
