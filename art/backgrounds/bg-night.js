/* Midnight (Cheat Death: beat the Reaper): a clear night. A crescent moon with craters, stars of three sizes, a quiet hilltop churchyard on the left (a chapel with a lit window, crooked headstones) and a bare twisted tree on the right.
   Live: the stars twinkle in drawn steps, each on its own beat; a shooting star crosses every 13 s; an owl in the tree blinks; the chapel window flickers between two warm shades */
const NOWL=[['.K.....K.','.KBK.KBK.','KBBBKBBBK','KFFFBFFFK','KFYKBKYFK','KFFFOFFFK','KBbBOBbBK','KBbbbbbBK','KBbBbBbBK','.KbbbbbK.','..OK.KO..'],
 ['.K.....K.','.KBK.KBK.','KBBBKBBBK','KFFFBFFFK','KFKKBKKFK','KFFFOFFFK','KBbBOBbBK','KBbbbbbBK','KBbBbBbBK','.KbbbbbK.','..OK.KO..']],NOP={K:'#0e0a18',B:'#5a4a6a',b:'#8a7a8e',F:'#a898a8',Y:'#ffd23a',O:'#d89a3a'};
BGF.night=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'night',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,mx=ix(.76),my=-86;
  bgSky(g,nx,A,B,[[-190,'#0c0a1e'],[-120,'#14102c'],[-70,'#1e1640'],[-36,'#2c1e54'],[-14,'#3e2866'],[-3,'#4e3274'],[1,'#1a1228'],[40,'#140e20'],[90,'#0e0a16']],
   (i,j)=>{const d=Math.hypot(i-mx,j-my);return d>8&&d<11&&bnD(i,j,.25)?[1,[60,50,110]]:0;});
  /* the crescent: a disc cut by an offset disc, craters on the lit part */
  const M=new Map();bnDisc(M,mx,my,8,(a,b,d)=>Math.hypot(a+4,b-2)<7.2?0:d>7.2?'#c8c0a0':a+b>3?'#d8d0b0':'#f4eed2');for(const[a,b]of[[5,-1],[3,4],[6,3]]){M.set((mx+a)+','+(my+b),'#c8c0a0');}bgLay(g,A,M,'#0e0a18');
  /* dim fixed stars */
  const S=new Map();for(let k=0;k<160;k++){const i=Math.floor(hsh(k*1.7)*nx),j=-Math.floor(8+hsh(k*3.1)*(A-8));if(Math.hypot(i-mx,j-my)<12)continue;S.set(i+','+j,hsh(k*7.3)<.5?'#5a5288':'#8a80b8');}bgLay(g,A,S);
  /* back hills, the churchyard hill on the left, a lower ridge on the right */
  const Hh=new Map(),top=(i)=>-5+Math.round(2*Math.sin(i*.07)+Math.sin(i*.19+1)),cx=ix(.16),hl=(i)=>Math.min(top(i),-Math.round(14-Math.abs(i-cx)*.38));
  for(let i=0;i<nx;i++){const t1=hl(i);for(let j=t1;j<=0;j++)Hh.set(i+','+j,j===t1?'#3a2c54':j<t1+3?'#2a2040':'#221a36');}
  /* the chapel: walls, a pitched roof, a bell tower with a cross, a door */
  const ch=new Map(),gx=cx-5,gt=hl(cx);for(let j=gt-9;j<gt+1;j++)for(let i=gx;i<gx+11;i++)ch.set(i+','+j,i<gx+2?'#3a3050':'#2e2644');
  for(let q=0;q<7;q++)for(let i=gx-1+q;i<gx+12-q;i++)ch.set(i+','+(gt-10-q),q<1?'#1e1830':'#2a2238');
  for(let j=gt-23;j<gt-10;j++)for(let i=gx+1;i<gx+4;i++)ch.set(i+','+j,'#2e2644');for(let j=gt-27;j<gt-23;j++)ch.set((gx+2)+','+j,'#4a4060');ch.set((gx+1)+','+(gt-26),'#4a4060');ch.set((gx+3)+','+(gt-26),'#4a4060');
  for(let j=gt-4;j<gt+1;j++)for(let i=gx+7;i<gx+9;i++)ch.set(i+','+j,'#140e20');
  bgLay(g,A,Hh);bgLay(g,A,ch,'#0e0a18');
  /* headstones and the tree */
  const st=new Map();[[-14,0],[-10,1],[7,0],[11,1],[15,0]].forEach(([dx,tilt])=>{const x=cx+dx,b=hl(x);for(let j=b-4;j<=b;j++)for(let i=0;i<3;i++)st.set((x+i+(tilt&&j<b-2?1:0))+','+j,i===0?'#6a6080':'#4e4666');st.set((x+1+(tilt?1:0))+','+(b-5),'#4e4666');});bgLay(g,A,st,'#0e0a18');
  const tr=new Map(),tx=ix(.9);for(let j=-30;j<=0;j++){const w=j>-4?3:j>-16?2:1,o=Math.round(Math.sin(j*.3)*1.2);for(let a=0;a<w;a++)tr.set((tx+o+a)+','+j,'#241a30');}
  {const o16=Math.round(Math.sin(-16*.3)*1.2);for(let q=1;q<=11;q++){tr.set((tx+o16-q)+',-16',q>8?'#2e2240':'#241a30');if(q<7)tr.set((tx+o16-q)+',-15','#1a1224');}tr.set((tx+o16-11)+',-17','#241a30');tr.set((tx+o16-12)+',-18','#241a30');} /* a level bough for the owl */
  [[-20,1,8],[-24,-1,5],[-26,1,6]].forEach(([y,s,n])=>{for(let q=1;q<=n;q++)tr.set((tx+Math.round(Math.sin(y*.3)*1.2)+s*q)+','+(y-Math.round(q*.6)-(q>n-2?1:0)),'#241a30');});
  bgLay(g,A,tr,'#0e0a18');
  /* below the line: a dark meadow with a few pale flowers */
  const Md=new Map();for(let i=0;i<nx;i++){Md.set(i+',1','#2e2244');for(let j=3;j<B;j++){if((j+Math.round(Math.sin(i*.29)*1.3))%7===0&&hsh(i*1.1+j)<.45)Md.set(i+','+j,'#261c38');}if(hsh(i*6.3)<.05)Md.set(i+',3','#8a80b8');}bgLay(g,A,Md);});
 const{ix}=G,mx=ix(.76),my=-86;
 /* twinkling stars: 22 bright ones; each steps dot, cross, big cross, cross, dot on its own beat */
 for(let k=0;k<22;k++){const i=Math.floor(hsh(k*9.1+2)*(ix(1.05)-ix(-.05)))+ix(-.05),j=-Math.floor(38+hsh(k*4.3)*72);if(Math.hypot(i-mx,j-my)<13)continue;
  const per=3+hsh(k*2.2)*3,q=RMO?0:Math.floor((((T+hsh(k)*per)%per)/per)*10),lv=[0,1,2,1,0,0,0,0,0,0][q],col=lv?'#fff8e0':'#c8c0f0';
  bgPx(c,G,i,j,col);if(lv>0){bgPx(c,G,i-1,j,'#a8a0e0');bgPx(c,G,i+1,j,'#a8a0e0');bgPx(c,G,i,j-1,'#a8a0e0');bgPx(c,G,i,j+1,'#a8a0e0');}if(lv>1){bgPx(c,G,i-2,j,'#5a5288');bgPx(c,G,i+2,j,'#5a5288');bgPx(c,G,i,j-2,'#5a5288');bgPx(c,G,i,j+2,'#5a5288');}}
 /* the shooting star: 0.8 s of 13, steps 3 cells a frame down-left, a fading trail */
 if(!RMO){const p=T%13;if(p<.8){const s=Math.floor(p*15),x0=ix(.62)-s*3,y0=-104+s*1;['#ffffff','#e8e0ff','#a8a0e0','#6a62a0','#4a4280'].forEach((col,n)=>{for(let q=0;q<3;q++)bgPx(c,G,x0+n*3+q,y0-n,col);});}}
 /* the owl in the tree blinks; the chapel window flickers */
 const tx=ix(.9),ob=RMO||(T%5)>.25?0:1;bnSpr(c,G,'nowl'+ob,tx+Math.round(Math.sin(-16*.3)*1.2)-9,-26,NOWL[ob],NOP,0);
 const cx=ix(.16),gx=cx-5,gt=-14,wf=RMO||Math.floor(T*3)%7?'#ffd06a':'#ffb84a';for(const[a,b]of[[2,-6],[3,-6],[2,-5],[3,-5]])bgPx(c,G,gx+a+2,gt+b,wf);bgPx(c,G,gx+2,gt-18,wf);};
