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
