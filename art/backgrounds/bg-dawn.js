/* Daybreak (Birding: hold every kind of bird): a dawn over rolling hills, the sun just up behind them. Two power lines sag across the sky between wooden poles, and all eight of the game's birds sit on them:
   Magpie, Cockatoo, Rainbow Lorikeet and Peregrine Falcon on the top wire, Currawong, Whipbird, Bell Miner and the Early Bird robin on the lower one. Pink-lit clouds drift past.
   Live: each bird has its own idle (a head turn, a call, a crest raise, a wing stretch) on its own beat; the clouds drift and wrap off screen; a dew glint steps along the grass */
const DBRD= /* small perched birds, 13x12, facing right: feet on row 9, the wire on row 10, tails hanging past it. Frame 2 is each bird's idle: a call, a raised crest, a head turn */
{
mag:[[
'.......KKK...',
'......KBBBK..',
'.....KWBBrBK.',
'.....KWBBBKSs',
'....KWWBBBK..',
'...KBWWBBBK..',
'..KBBWWWBBK..',
'.KBBBBBBBBK..',
'KWWBBBBBBK...',
'KBWK.g.g.....',
'KBK..........',
'.K...........'],[
'.......KKK...',
'......KBBBKSs',
'.....KWBBrBK.',
'.....KWBBBK..',
'....KWWBBBK..',
'...KBWWBBBK..',
'..KBBWWWBBK..',
'.KBBBBBBBBK..',
'KWWBBBBBBK...',
'KBWK.g.g.....',
'KBK..........',
'.K...........']],
ckt:[[
'..YY.........',
'..KYY........',
'...KYYKKK....',
'....KWWWWK...',
'...KWWWeWKK..',
'...KWWWWWss..',
'..KWWWWWWK...',
'.KWwWWWWWK...',
'KWwwWWWWK....',
'KWwK.g.g.....',
'KwK..........',
'.K...........'],[
'.YY..........',
'.KYY.........',
'..KYYYKKK....',
'...KYYWWWK...',
'...KWWWeWKK..',
'...KWWWWWss..',
'..KWWWWWWK...',
'.KWwWWWWWK...',
'KWwwWWWWK....',
'KWwK.g.g.....',
'KwK..........',
'.K...........']],
lor:[[
'.......KKK...',
'......KbbbK..',
'.....KbbbeRo.',
'.....KbbbbKK.',
'....KYYYYK...',
'...KGRRRRK...',
'..KGGROROK...',
'.KGGGRRRK....',
'KGgGGBBK.....',
'KGgK.g.g.....',
'KgK..........',
'.K...........'],[
'.......KKK...',
'......KbbbK..',
'.....KbbeRo..',
'.....KbbbbK..',
'....KYYYYK...',
'...KGRRRRK...',
'..KGGROROK...',
'.KGGGRRRK....',
'KGgGGBBK.....',
'KGgK.g.g.....',
'KgK..........',
'.K...........']],
fal:[[
'......KKKK...',
'.....KSSSSK..',
'....KSSwyYk..',
'....KSmwwSK..',
'...KSSwwwK...',
'..KSSbcbcK...',
'.KSSSbbcbK...',
'KSsSSbcbK....',
'KSsSSbbK.....',
'KSsK.y.y.....',
'KSK..........',
'.K...........'],[
'......KKKK...',
'.....KSSSSK..',
'....KSSwyYk..',
'....KSmwwSK..',
'...KSSwwwK...',
'..KSSbcbcK...',
'.KSSSbbcbK...',
'KSsSSbcbK....',
'KSsSSbbK.....',
'KSsK.y.y.....',
'KSK..........',
'.K...........']],
cur:[[
'.......KKK...',
'......KBBBK..',
'.....KBByBKk.',
'.....KBBBBkkk',
'....KBBBBK...',
'...KBBBBBK...',
'..KBBBBBBK...',
'.KBBWBBBBK...',
'KBBBBBBK.....',
'KWBK.g.g.....',
'KWK..........',
'.K...........'],[
'.......KKK...',
'......KBBBK.k',
'.....KBByBkk.',
'.....KBBBBkkk',
'....KBBBBK...',
'...KBBBBBK...',
'..KBBBBBBK...',
'.KBBWBBBBK...',
'KBBBBBBK.....',
'KWBK.g.g.....',
'KWK..........',
'.K...........']],
whp:[[
'......KKK....',
'.....KBBBK...',
'.....KBBBBK..',
'....KwwBeBkk.',
'....KwwBBK...',
'...KOOBBK....',
'..KOOOOOK....',
'.KOOOooOK....',
'KOOOooK......',
'KOOK.g.g.....',
'KOK..........',
'KK...........'],[
'.....KKK.....',
'....KBBBK....',
'....KBBBBK...',
'....KwwBeBkk.',
'....KwwBBK...',
'...KOOBBK....',
'..KOOOOOK....',
'.KOOOooOK....',
'KOOOooK......',
'KOOK.g.g.....',
'KOK..........',
'KK...........']],
bel:[[
'.............',
'.......KKK...',
'......KGGGK..',
'.....KGkGYY..',
'.....KGGGK...',
'....KGGGGK...',
'...KGGgGGK...',
'..KGGggGK....',
'.KGGgGGK.....',
'KGgK.y.y.....',
'KgK..........',
'.K...........'],[
'.............',
'.......KKK...',
'......KGGGK..',
'.....KGkGYYK.',
'.....KGGGK.K.',
'....KGGGGK...',
'...KGGgGGK...',
'..KGGggGK....',
'.KGGgGGK.....',
'KGgK.y.y.....',
'KgK..........',
'.K...........']],
rob:[[
'.............',
'.......KKK...',
'......KBWBK..',
'.....KBBeBk..',
'.....KRRRK...',
'....KBRRRK...',
'...KBBRRRK...',
'..KBWBRRK....',
'.KBBBBBK.....',
'KBBK.g.g.....',
'KBK..........',
'.K...........'],[
'.............',
'.......KKK...',
'......KBWBK..',
'.....KBBeBkp.',
'.....KRRRK.p.',
'....KBRRRK...',
'...KBBRRRK...',
'..KBWBRRK....',
'.KBBBBBK.....',
'KBBK.g.g.....',
'KBK..........',
'.K...........']]};
const DBP= /* their palettes */
{
 mag:{K:'#140f1a',B:'#2a2430',W:'#f4f0ea',r:'#a8402a',S:'#c8ccd6',s:'#2a2430',g:'#4a4252'},
 ckt:{K:'#4a3a4e',W:'#fbf8f2',w:'#cfc8d6',Y:'#ffd23a',e:'#1a1420',s:'#4a4050',g:'#6a5e6e'},
 lor:{K:'#1d1a30',b:'#3a5ff0',e:'#c8102e',R:'#ff4a1a',O:'#ffb02a',o:'#ff8a2a',Y:'#ffd23a',G:'#2fb84a',g:'#1f8a35',B:'#2a3fb0'},
 fal:{K:'#1a1824',S:'#4e5a6e',s:'#6e7a8e',m:'#2a2f3a',w:'#f4f0e6',y:'#ffd23a',Y:'#ffd23a',k:'#2a2430',b:'#efe6d6',c:'#5e5a6a'},
 cur:{K:'#141018',B:'#2a2630',y:'#ffd23a',W:'#f4f0ea',k:'#3a3440',g:'#4a4450'},
 whp:{K:'#141810',B:'#262a22',w:'#f4f0ea',e:'#f4f0ea',O:'#5e6e2e',o:'#7e8e3e',k:'#3a3a2a',g:'#4a4a3a'},
 bel:{K:'#1e2a14',G:'#8ab84a',g:'#5e8e2e',k:'#1e2a14',Y:'#f0c020',y:'#e08a2a'},
 rob:{K:'#16121a',B:'#2c2832',W:'#f4f0ea',e:'#e8e0d0',k:'#5a5260',R:'#ec4a2a',g:'#4a4252',p:'#ffffff'}};
BGF.dawn=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'dawn',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,sx=ix(.62),sy=-3;
  bgSky(g,nx,A,B,[[-190,'#4a3e7a'],[-120,'#7a5f9e'],[-78,'#c27a9e'],[-50,'#f2928e'],[-28,'#ffb08a'],[-14,'#ffcf9e'],[-5,'#ffe6b4'],[0,'#fff0c2'],[1,'#6f7f58'],[30,'#56644a'],[90,'#3a4634']],
   (i,j)=>{if(j>0)return 0;const d=Math.hypot(i-sx,(j-sy)*1.15);return d<14?0:d<17&&bnD(i,j,.75)?[1,[255,236,190]]:d<22&&bnD(i,j,.4)?[1,[255,226,180]]:d<28&&bnD(i,j,.15)?[1,[255,214,172]]:0;}); /* a dithered glow round the sun */
  const S=new Map();bnDisc(S,sx,sy,13,(a,b,d)=>sy+b>0?0:d>12?'#ffd27a':d>10?'#ffe7a0':'#fff6d4');bgLay(g,A,S);
  /* far hills (backlit, a warm rim), near hills with a few gum trees, all cut by the line */
  const Hf=new Map(),Hn=new Map(),top=(i,b,a1,f1,a2,f2,p)=>b+Math.round(a1*Math.sin(i*f1+p)+a2*Math.sin(i*f2+p*2));
  for(let i=0;i<nx;i++){const t1=top(i,-9,2.5,.09,1.3,.23,1);for(let j=t1;j<=0;j++)Hf.set(i+','+j,j===t1?'#ffc6a8':j===t1+1?'#eaa6a2':bnD(i,j,(j-t1)/10)?'#c98a98':'#d998a0');
   const t2=top(i,-3,1.6,.07,1,.19,3);for(let j=t2;j<=0;j++)Hn.set(i+','+j,j===t2?'#c49aa8':'#9c7290');}
  bgLay(g,A,Hf);
  for(const f of[.08,.27,.31,.55,.83,.93]){const x=ix(f),b=top(x,-3,1.6,.07,1,.19,3),h=3+Math.round(hsh(f*9)*2);for(let j=b-h;j<b;j++)Hn.set(x+','+j,'#6e4a6e');bnDisc(Hn,x,b-h-1,2.2+hsh(f*5),(a,b2,d)=>d>1.7&&a+b2<-1?'#a87896':'#7e5478');}
  bgLay(g,A,Hn);
  /* the meadow under the line: rows that darken down, tufts and dew */
  const Md=new Map();for(let i=0;i<nx;i++){Md.set(i+',1','#a8b878');if(hsh(i*2.1)<.5)Md.set(i+',2','#8a9a64');for(let j=1;j<B;j++){const r=j+Math.round(Math.sin(i*.31)*1.2);if(r%7===0&&hsh(i*1.7+j)<.5)Md.set(i+','+j,j<30?'#7a8a5a':'#5a6a48');}if(hsh(i*3.3)<.08)Md.set(i+',3','#fff0c2');if(hsh(i*5.1)<.12)Md.set(i+',0','#6e7e4e');}bgLay(g,A,Md);
  /* poles, crossarms with glass insulators, two sagging wires (and their spans on past the poles) */
  const P=new Map(),pl=ix(.01),pr=ix(.99),wires=[[-50,5],[-34,4]];
  for(const x of[pl,pr]){for(let j=-60;j<B;j++){P.set(x+','+j,'#7a4e44');P.set((x+1)+','+j,j%9===4?'#3e2630':'#523442');}
   for(const[wy]of wires){for(let a=-4;a<=5;a++){P.set((x+a)+','+(wy+1),'#523442');P.set((x+a)+','+(wy+2),'#3e2630');}for(const a of[-4,5]){P.set((x+a)+','+wy,'#9ad0d8');P.set((x+a)+','+(wy-1),'#d8f4f4');}}}
  bgLay(g,A,P,'#2a1a24');
  const Wr=new Map();for(const[wy,sg]of wires){const seg=(x0,x1,y0,y1,s)=>{const n=x1-x0;for(let q=0;q<=n;q++){const f=q/n;Wr.set((x0+q)+','+Math.round(y0+(y1-y0)*f+s*4*f*(1-f)),'#2a1a24');}};
   seg(pl+5,pr-4,wy-1,wy-1,sg);seg(pl-4-(pr-pl-9),pl-4,wy+3,wy-1,sg);seg(pr+5,pr+5+(pr-pl-9),wy-1,wy+3,sg);}
  bgLay(g,A,Wr);});
 /* live: the clouds (drawn once each at this cell size), then the birds on their own beats, a dew glint */
 const CP=[['#fff6e6','#ffe2d2','#ffc8bc','#eea6ae','#d88a9e'],['#ffe8dc','#ffd2c8','#f4b2b6','#d8919e','#c07a92']];
 [[-98,34,.18,.1],[-76,22,.3,.45],[-62,16,.45,.75],[-118,26,.12,.3],[-86,12,.38,.9]].forEach(([y,w,v,ph],k)=>{const e=bnImg('dwc'+k,G.Q,M=>bnCloud(M,w,k*13+2,CP[k%2],1));bnPut(c,G,e,bnDrift(G,T,v,ph,w),y);});
 const{ix}=G,pl=ix(.01),pr=ix(.99),yw=(wy,sg,x)=>{const f=(x-pl-5)/(pr-4-pl-5);return Math.round(wy-1+sg*4*f*(1-f));};
 [['mag',.12,0],['ckt',.36,1],['lor',.6,0],['fal',.79,1],['cur',.2,1],['whp',.44,0],['bel',.67,1],['rob',.83,0]].forEach(([id,f,fl],k)=>{const[wy,sg]=k<4?[-50,5]:[-34,4],x=ix(f),y=yw(wy,sg,x+6)-10,per=4.2+k*.7,fr=!RMO&&((T+k*1.3)%per)<.7?1:0;bnSpr(c,G,'db'+id+fr,x,y,DBRD[id][fr],DBP[id],!!fl);});
 if(!RMO){const k=Math.floor(T*1.5)%23;bgPx(c,G,ix(.05+k*.04),3,'#fffbe8');}};
