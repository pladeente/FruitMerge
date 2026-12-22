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
