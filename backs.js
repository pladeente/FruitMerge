/* Overripe: the pixel backgrounds redrawn from the Duet art (v1.198): the 12 opened by awards that were not pixel art yet. Loaded after draw.js (BGF, bgCel, bgSky, bgPx, bgSp, bgLay, bgClump). First the kit every scene shares, then one BGF.<id> each; Treehouse, Thunderhead and Babylon stay in draw.js. Notes: ART.md "Pixel backgrounds". */
/* Shared kit for the redrawn backgrounds (18 Dec 2026). Loads after draw.js, which holds bgCel, bgSky, bgPx, bgSp, bgLay, bgClump, BY4, hsh, RMO and BGF.
   Every scene is pixel art on the same grid as Treehouse, Thunderhead and Babylon: Q game px a cell, j counts cells down from the line (negative is up), ix(f) is the column at a share of the width.
   bnS stamps a drawn sprite into a cell map, bnDisc fills a disc, bnD is the ordered dither test, bnImg caches a cell map as an image at the current cell size, bnPut draws one on the grid. */
const bnS=(M,i,j,rows,pal,fl)=>{const w=rows[0].length;rows.forEach((r,y)=>{for(let x=0;x<w;x++){const ch=r[fl?w-1-x:x];if(ch!=='.'&&pal[ch])M.set((i+x)+','+(j+y),pal[ch]);}});},
 bnDisc=(M,cx,cy,r,f)=>{const R=Math.ceil(r);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.hypot(i,j);if(d<=r+.25){const col=f(i,j,d);if(col)M.set((cx+i)+','+(cy+j),col);}}},
 bnD=(i,j,f)=>BY4[(i&3)*4+(j&3)]/16<f,
 BNI={},
 bnImg=(id,Q,fn)=>{const k=id+'|'+Q;let e=BNI[k];if(!e){const M=new Map();fn(M);let a=1e9,b=-1e9,p=1e9,q=-1e9;for(const key of M.keys()){const s=key.indexOf(','),i=+key.slice(0,s),j=+key.slice(s+1);if(i<a)a=i;if(i>b)b=i;if(j<p)p=j;if(j>q)q=j;}
  const cv=document.createElement('canvas');cv.width=Math.max(1,(b-a+1)*Q);cv.height=Math.max(1,(q-p+1)*Q);const g=cv.getContext('2d');for(const[key,col]of M){const s=key.indexOf(',');g.fillStyle=col;g.fillRect((+key.slice(0,s)-a)*Q,(+key.slice(s+1)-p)*Q,Q,Q);}e=BNI[k]={cv,a,p};}return e;},
 bnPut=(c,G,e,i,j)=>c.drawImage(e.cv,G.X0+(i+e.a)*G.Q,G.L0+(j+e.p)*G.Q),
 /* a drifting thing: its column after t seconds at v cells a second, wrapping over a span wide enough that it leaves and enters off screen (a third of the width past each side) */
 bnDrift=(G,t,v,ph,w,lo=-.7,hi=1.7)=>{const a=G.ix(lo),sp=G.ix(hi)-a+w;return a+(((Math.floor(t*v+ph*sp))%sp)+sp)%sp-w;};
/* a pixel cumulus: bumps of radius r on a flat base w cells long, lit from lx (-1 left, 1 right) and from above; P = [rim, light, body, shade, base]. No outline: it sits in the sky */
const bnCloud=(M,w,sd,P,lx=-1)=>{const B=new Set(),n=Math.max(2,Math.round(w/7));for(let k=0;k<n;k++){const r=2.5+hsh(sd+k*3.1)*3.2*(1-Math.abs(k-(n-1)/2)/n*1.2),cx=Math.round((k+.5)*w/n+(hsh(sd+k)-.5)*2),cy=-Math.round(r*.55);
  for(let j=-Math.ceil(r);j<=Math.ceil(r);j++)for(let i=-Math.ceil(r)-1;i<=Math.ceil(r)+1;i++)if(Math.hypot(i/1.25,j)<=r&&cy+j<=0)B.add((cx+i)+','+(cy+j));}
 for(let i=1;i<w-1;i++)B.add(i+',0');
 for(const k of B){const s=k.indexOf(','),i=+k.slice(0,s),j=+k.slice(s+1),up=!B.has(i+','+(j-1)),up2=!B.has(i+','+(j-2)),dn=!B.has(i+','+(j+1)),side=lx<0?!B.has((i-1)+','+j):!B.has((i+1)+','+j),dside=lx<0?!B.has((i+1)+','+j):!B.has((i-1)+','+j);
  M.set(k,dn?P[4]:up?(side?P[0]:P[1]):(up2||side)?P[1]:j>=-1?P[3]:dside?P[3]:bnD(i,j,.5)&&!B.has(i+','+(j+2))?P[3]:P[2]);}};

/* a drawn sprite, cached as an image per id, cell size and facing: the live layers call this in place of bgSp so a frame costs one drawImage a sprite */
const bnSpr=(c,G,id,i,j,rows,pal,fl)=>bnPut(c,G,bnImg(id+(fl?'f':''),G.Q,M=>bnS(M,0,0,rows,pal,fl)),i,j);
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
/* Rainforest Canopy (Under Glass: win a Terrarium run at Ripeness 4 or more): looking up into the rainforest. Layered leaf clumps close the sky at the top, misty light shafts fall through the gaps, vines hang down with leaves,
   and big glossy leaves frame the jar at both sides, a red-eyed tree frog sitting on one.
   Live: the vines sway between two drawn poses; a blue morpho butterfly flutters along a looping path with two wing frames; the frog blinks and puffs its throat; drips fall from the leaf tips */
const CMO=[['KK.....KK','KbBK.KBbK','KBbBKBbBK','.KBBKBBK.','..KBKBK..','...K.K...'],['.........','..KK.KK..','.KbBKBbK.','..KBKBK..','...KKK...','...K.K...']],CMP={K:'#0e1a3a',B:'#3aa8ff',b:'#8ad8ff'},
 CFR=[['..KK.KK..','.KRrKRrK.','KGGKGKGGK','KGgGGGgGK','.KGyyyGK.','KO.KKK.OK'],['..KK.KK..','.KGGKGGK.','KGGKGKGGK','KGgGGGgGK','.KGyyyGK.','KO.KKK.OK'],['..KK.KK..','.KRrKRrK.','KGGKGKGGK','KGgGGGgGK','KGyyyyyGK','KO.KKK.OK']],CFP={K:'#0e2a0e',G:'#5ad83a',g:'#3aa82a',R:'#e8202a',r:'#1a0a0a',y:'#f4f0a0',O:'#ff8a2a'};
BGF.canopy=(c,W,H,t,ly,u)=>{const T=RMO?0:t,fr=RMO?0:Math.floor(T*1.1)%2,LV=['#7ad860','#4eb84a','#2e943e','#1e7034','#14542a'],LD=['#3e9a46','#2a7a3a','#1c5e30','#144a28','#0e3a22'];
 const G=bgCel(c,'canopy',W,H,ly,u,fr,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#0e3a26'],[-90,'#165a36'],[-50,'#1e6e40'],[-20,'#2a8048'],[0,'#3a8c4e'],[1,'#24502e'],[40,'#183c22'],[90,'#10281a']],
   (i,j)=>{const s=i+j*.4;return j<-6&&j>-86&&[[ix(.26),6],[ix(.55),4],[ix(.8),7]].some(([x0,w])=>s>=x0&&s<x0+w)&&bnD(i,j,.22)?[1,[200,240,190]]:0;}); /* three shafts through the gaps */
  /* the canopy: a back layer of dark clumps, then lit clumps, closing the top */
  const Bk=new Map(),Fr=new Map();for(let q=0;q<34;q++){const x=ix(-.45+q*.06)+Math.round(hsh(q*2.3)*4),y=-84-Math.round(hsh(q*5.1)*8);bgClump(Bk,x,y,7+Math.round(hsh(q)*3),LD,q);}for(let i=0;i<nx;i++)for(let j=-A;j<-88;j++)Bk.set(i+','+j,'#0e3a22');bgLay(g,A,Bk);
  for(let q=0;q<26;q++){const x=ix(-.42+q*.075)+Math.round(hsh(q*7.7)*5),y=-92-Math.round(hsh(q*3.9)*5);bgClump(Fr,x,y,6+Math.round(hsh(q*1.9)*3),LV,q+50);}bgLay(g,A,Fr,'#0a2a16');
  /* hanging vines with leaf pairs, two sway poses */
  const V=new Map();[[.08,50],[.2,34],[.37,58],[.62,40],[.74,62],[.93,38]].forEach(([f,len],n)=>{const x0=ix(f);for(let q=0;q<len;q++){const sw=Math.round(Math.sin(q*.09+n)*1.5*Math.min(1,q/18)*(fr?1:-1)*.6+Math.sin(q*.05+n*2)*1.2),x=x0+sw,y=-88+q;V.set(x+','+y,'#2e6a2a');if(q%6===3&&q>4){const s=(q/6|0)%2?1:-1;V.set((x+s)+','+y,'#5ab84a');V.set((x+2*s)+','+(y-1),'#5ab84a');V.set((x+s)+','+(y-1),'#7ad860');}}});bgLay(g,A,V,'#0a2a16');
  /* big leaves at the sides near the line */
  const Lf=new Map(),leaf=(x0,y0,len,dir,rise)=>{for(let q=0;q<len;q++){const x=x0+dir*q,st=q<6,b=st?0:(q-6)/(len-6),y=y0+Math.round(b*b*rise),w=st?0:Math.round(Math.sin(Math.pow(b,.7)*Math.PI)*5);for(let r=-w;r<=w;r++)Lf.set(x+','+(y+r),st?'#2e6a2a':r===0?'#a8e888':r<0?((q+r)%5===0?'#3e9a46':'#5ac84e'):((q-r)%5===0?'#1e6a30':'#2e8a3e'));}};
  leaf(ix(-.02),-12,34,1,6);leaf(ix(-.06),-30,30,1,8);leaf(ix(1.02),-14,32,-1,7);leaf(ix(1.06),-34,28,-1,9);bgLay(g,A,Lf,'#0a2a16');
  /* the forest floor under the line: ferns in silhouette */
  const F=new Map();for(let i=0;i<nx;i++){F.set(i+',1','#2e6a38');for(let j=3;j<B;j++)if((j+Math.round(Math.sin(i*.3)*1.5))%7===0&&hsh(i*1.1+j)<.5)F.set(i+','+j,'#1a4024');}bgLay(g,A,F);});
 const{ix}=G;
 /* the frog on the left leaf */
 const fb=RMO?0:(T%4<.2?1:(T%7)<.6?2:0);bnSpr(c,G,'cfr'+fb,ix(-.02)+15,-12-5-6+1,CFR[fb],CFP,0);
 /* the morpho: a loop over the jar, 14 s */
 if(!RMO||1){const p=(T%14)/14*Math.PI*2,x=ix(.5)+Math.round(Math.sin(p)*30),y=-58+Math.round(Math.sin(p*2)*10);{const mq=RMO?0:Math.floor(T*8)%2;bnSpr(c,G,'cmo'+mq,x,y,CMO[mq],CMP,Math.cos(p)<0);};}
 /* drips from the leaf tips */
 if(!RMO)[[ix(-.02)+33,-6],[ix(1.02)-31,-7]].forEach(([x,y],n)=>{const p=(T*.5+n*.5)%1;if(p<.6)return;const q=Math.floor((p-.6)*30);bgPx(c,G,x,y+1+q*q/3|0,'#c8f0ff');});};
/* Throne Room (Regicide: beat the Melon Queen): the empty throne. A green damask wall with a gold diamond lattice, heavy red curtains tied back with gold rope and tassels at both sides, a fringed valance along the top,
   two wall torches and the tall carved back of the throne rising behind the jar, a melon-green gem in its crest. Under the line a red carpet with a gold border over flagstones.
   Live: the torch flames flicker through three drawn frames (out of step with each other); the gem glints every 6 s; dust motes drift in the torchlight one cell at a time */
const TFL=[['...Y...','..YOY..','..YOY..','.YORoY.','.YOOOY.','..RRR..'],['..Y....','..YY...','.YOOY..','.YORoY.','.YOOOY.','..RRR..'],['....Y..','...YY..','..YOOY.','.YOoRY.','.YOOOY.','..RRR..']],TFP={Y:'#ffe46a',O:'#ffa82a',R:'#e8502a',o:'#fff4c0'};
BGF.throne=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'throne',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,cx=ix(.5);
  bgSky(g,nx,A,B,[[-190,'#123a26'],[-90,'#18462e'],[-30,'#1e5234'],[0,'#22583a'],[1,'#3a2a22'],[90,'#241812']],
   (i,j)=>{if(j>0)return 0;const a=((i+j)%10+10)%10,b=((i-j)%10+10)%10;if(a===0||b===0)return[1,(i+j+40)%20===0||(i-j+40)%20===0?[220,176,72]:[150,120,52]];if(a===5&&b===5)return[1,[46,110,70]];return (a+b)%4===0&&bnD(i,j,.25)?[1,[30,86,56]]:0;}); /* the lattice: gold lines on a damask ground, a rosette in each diamond */
  /* torchlight glows on the wall, dithered */
  const tx=[ix(.24),ix(.76)];for(const x of tx){const L=new Map();bnDisc(L,x,-50,11,(a,b,d)=>d>9&&bnD(x+a,b,.25)?'#3a6a3a':d<=9&&bnD(x+a,b,.5)?'#4a7a40':0);bgLay(g,A,L);}
  /* the throne back: tall, carved, gold frame on red velvet, a crest with a gem */
  const Th=new Map(),bw=12,top=-42;for(let j=top-8;j<=0;j++){const w=j<top?Math.round(Math.sqrt(Math.max(0,64-(j-top)*(j-top)))*bw/8):bw;for(let a=-w;a<=w;a++){const e=Math.abs(a),ed=w-e;Th.set((cx+a)+','+j,ed<1?(a<0?'#ffd860':'#c8962a'):ed<2?'#e8b840':ed<3?'#8a5a1a':((a+j)%4===0||(a-j)%4===0)?'#a8202e':'#c42a38');}}
  for(const a of[-bw-4,bw+4]){for(let j=top+4;j<=0;j++){Th.set((cx+a)+','+j,j%5===0?'#ffd860':'#c8962a');Th.set((cx+a+(a<0?-1:1))+','+j,'#8a5a1a');Th.set((cx+a+(a<0?1:-1))+','+j,'#e8b840');}bnDisc(Th,cx+a,top+2,2.2,(p,q,d)=>p+q<-1?'#fff0a0':d>1.6?'#c8962a':'#e8b840');}
  bnS(Th,cx-4,top-15,['...KYK...','..KYYYK..','.KYgGgYK.','KYYgGgYYK','.KYYgYYK.','..KYYYK..','...KYK...'],{K:'#6a4214',Y:'#e8b840',g:'#3ea85a',G:'#8af0a0'});
  bgLay(g,A,Th,'#2a1408');
  /* wall torches: an iron bracket and a cup */
  const Tb=new Map();for(const x of tx){bnS(Tb,x-3,-44,['KKKKKKK','.KMMMK.','..KMK..','..KMK..','...K...','...K...','..KKK..'],{K:'#2a2228',M:'#6a6070'});}bgLay(g,A,Tb,'#140c10');
  /* curtains: folds in three reds, gathered at a gold tie-back, a tassel */
  const Cu=new Map(),cur=(x0,dir)=>{for(let j=-A;j<=0;j++){const tie=-40,pinch=j>tie-12&&j<tie+12?Math.round(7*(1-Math.abs(j-tie)/12)):0,w=Math.max(6,18-pinch-(j>tie?Math.round((j-tie)*.15):0));for(let q=0;q<w;q++){const x=x0+dir*q,f=(q+Math.round(Math.sin(j*.08)*1.2))%5;Cu.set(x+','+j,f===0?'#5a0e1a':f<2?'#8a1626':f<4?'#b8243a':'#d84a5a');}}
   for(let q=-1;q<=16;q++){Cu.set((x0+dir*q)+','+(-41),'#ffd860');Cu.set((x0+dir*q)+','+(-40),'#c8962a');}bnS(Cu,x0+dir*13-2,-39,['.KYK.','.KYK.','KYYYK','KYYYK','KyYyK','KyKyK'],{K:'#6a4214',Y:'#e8b840',y:'#c8962a'});};
  cur(ix(-.3),1);cur(ix(-.3)+Math.round(.3*W/o.Q)+2,1);cur(ix(1.3),-1);cur(ix(1.3)-Math.round(.3*W/o.Q)-2,-1);
  bgLay(g,A,Cu,'#2a0610');
  /* the valance: scalloped, gold fringe */
  const Va=new Map();for(let i=0;i<nx;i++){const s=Math.round(3*Math.abs(Math.sin(i*Math.PI/16)));for(let j=-A;j<=-100+s;j++)Va.set(i+','+j,j>-103+s?'#8a1626':'#b8243a');for(let q=1;q<=2;q++)if(i%2===0||q===1)Va.set(i+','+(-100+s+q),q===1?'#ffd860':'#c8962a');}bgLay(g,A,Va,'#2a0610');
  /* below the line: flagstones and the carpet */
  const Fl=new Map();for(let i=0;i<nx;i++)for(let j=1;j<B;j++){const cw=Math.abs(i-cx);if(cw<34){Fl.set(i+','+j,cw>31?'#e8b840':cw>30?'#8a5a1a':(i+j)%6===0?'#7a1420':'#8e1a28');}else if(j%8===0||((i+(Math.floor(j/8)%2)*6)%12===0))Fl.set(i+','+j,'#1a1008');}Fl.forEach((v,k)=>{});bgLay(g,A,Fl);});
 const{ix}=G,tx=[ix(.24),ix(.76)];
 tx.forEach((x,n)=>{const f=RMO?0:(Math.floor(T*8)+n*2)%3;bnSpr(c,G,'tfl'+f,x-3,-50,TFL[f],TFP,0);});
 if(!RMO){const p=T%6;if(p<.5){const cx=ix(.5),q=Math.floor(p*8)%4;if(q<3){bgPx(c,G,cx,-54,'#ffffff');if(q===1){bgPx(c,G,cx-1,-54,'#d8ffe0');bgPx(c,G,cx+1,-54,'#d8ffe0');bgPx(c,G,cx,-55,'#d8ffe0');bgPx(c,G,cx,-53,'#d8ffe0');}}}
  for(let k=0;k<8;k++){const x0=tx[k%2],p=(T*.12+k/8)%1,y=-48-Math.floor(p*40),x=x0-8+Math.floor(hsh(k*3.3)*16)+(Math.floor(p*40/5)%2);if(p<.85||bnD(x,y,1-(p-.85)/.15))bgPx(c,G,x,y,'#ffe8a0');}}};
/* Orchard Sky (Windfall: beat the Orchard Queen): a bright spring sky over orchard hills. Rows of small fruit trees stripe the far hills, two big apple trees frame the jar, a split-rail fence runs along the line.
   Live: white clouds drift and wrap off screen; every 10 s one apple drops from the left tree in whole-cell steps, bounces once, lies in the grass, then fades out in dither steps while a new one fades in on the branch (the loop has no restart) */
const ORA=['..g..','.KRK.','KWRrK','KRrrK','.KKK.'], /* an apple, 5x5, stalk leaf and a shine */
 ORAP={K:'#4a1418',R:'#e8382e',r:'#b0242a',W:'#ffd8c8',g:'#3f9a35'};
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
  for(const[f,fl]of[[.02,0],[.98,1]]){const x=ix(f);[[-12,-45],[-5,-52],[4,-47],[12,-41],[2,-39],[-8,-38],[9,-56],[-2,-59],[15,-50],[-14,-54]].forEach(([dx,dy],q)=>{if(!fl&&q===4)return;const e=new Map();bnS(e,x+(fl?-dx:dx)-2,dy-2,ORA,ORAP);bgLay(g,A,e);});}});
 /* live: clouds, then the falling apple */
 const CW=['#ffffff','#ffffff','#f2f8ff','#d8e8f8','#bcd4ee'];
 [[-104,30,.22,.1],[-80,20,.35,.55],[-62,14,.5,.8],[-96,12,.3,.35]].forEach(([y,w,v,ph],k)=>{const e=bnImg('orc'+k,G.Q,M=>bnCloud(M,w,k*17+5,CW,1));bnPut(c,G,e,bnDrift(G,T,v,ph,w),y);});
 const ax=G.ix(.02)+2-2,ay=-39-2,P=10,p=T%P,gy=-8; /* the apple's spot on the left tree, its period, where it lands (in front of the fence) */
 const ap=(dx,dy,f)=>{ORA.forEach((r,y)=>{[...r].forEach((ch,x)=>{if(ch==='.'||(f<1&&!bnD(ax+dx+x,ay+dy+y,f)))return;bgPx(c,G,ax+dx+x,ay+dy+y,ORAP[ch]);});});};
 if(p<1)ap(0,0,1);else if(p<1.7){const q=Math.floor((p-1)*12),fy=[0,1,3,6,10,15,21,28,gy-ay];ap(Math.floor(q/4),Math.min(fy[Math.min(q,8)],gy-ay),1);}
 else if(p<2.1){const q=Math.floor((p-1.7)*10);ap(2+q,gy-ay-[0,2,1,0][q],1);}else if(p<8){ap(5,gy-ay,1);}else{const f=(p-8)/2;ap(5,gy-ay,1-f);ap(0,0,f);}};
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
/* The Deep (Pressure: beat the depth 12 boss): far under the sea. Light shafts from the surface fade into dark blue water; on the sea floor along the line sit rocks, pink and orange coral, an open clam and kelp on both sides.
   Live: the kelp sways between two drawn poses; bubbles rise from the clam and a vent, wobbling a cell side to side and breaking up in dither near the top; a school of five fish swims across and wraps off screen; a jellyfish pulses through four drawn frames as it bobs */
const DFI=[['..KK.K','.KYYKK','KYeYYK','.KyyKK','..KK.K'],['..KK..','.KYYKK','KYeYYK','.KyyKK','..KK..']],DFP={K:'#1a2a3a',Y:'#ffb83a',y:'#e8802a',e:'#1a2a3a'},
 DJE=[['..KKKK..','.KPPPPK.','KPpPPPPK','KppppppK','.K.K.K..','.P.P.P..','..P.P.P.','.P.P.P..'],['..KKKK..','.KPPPPK.','KPpPPPPK','KKKKKKKK','.P.P.P..','..P.P.P.','.P.P.P..','.P.P.P..'],
  ['.KKKKKK.','KPPPPPPK','KPpPPPPK','.KKKKKK.','..P.P.P.','..P.P.P.','.P.P.P..','..P.P.P.'],['..KKKK..','.KPPPPK.','KPpPPPPK','KppppppK','.K.K.K..','..P.P.P.','.P.P.P..','..P.P.P.']],DJP={K:'#6a3a8a',P:'#e8a8f0',p:'#c47ade'};
BGF.deep=(c,W,H,t,ly,u)=>{const T=RMO?0:t,fr=RMO?0:Math.floor(T*1.25)%2;
 const G=bgCel(c,'deep',W,H,ly,u,fr,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#2a86b0'],[-140,'#1e6a96'],[-90,'#155478'],[-50,'#0f4062'],[-18,'#0c3252'],[0,'#0a2a46'],[1,'#13405a'],[30,'#0e3248'],[90,'#0a2436']],
   (i,j)=>{if(j>-4)return 0;const s=i-j*.3;return [[ix(.12),7],[ix(.43),5],[ix(.7),8],[ix(.95),4]].some(([x0,w])=>s>=x0&&s<x0+w)&&bnD(i,j,.12+.25*Math.min(1,-j/120))?[.35,[160,220,240]]:0;}); /* four shafts from the surface, stronger higher up */
  /* the sea floor: a sandy ridge with rocks */
  const F=new Map(),top=i=>-3+Math.round(1.5*Math.sin(i*.11)+Math.sin(i*.27+2));
  for(let i=0;i<nx;i++){const t1=top(i);for(let j=t1;j<=0;j++)F.set(i+','+j,j===t1?'#c8b088':bnD(i,j,.4)?'#a08a6a':'#b49a76');}
  [[.06,5,4],[.22,4,3],[.58,6,4],[.86,5,3],[.99,4,3]].forEach(([f,r,h])=>{const x=ix(f);bnDisc(F,x,-1,r,(a,b,d)=>b>0||b<-h?0:a+b<-2?'#6a7a8a':d>r-1?'#3a4656':'#4e5c6e');});
  bgLay(g,A,F,'#0a1a2a');
  /* coral: branching pink and orange, a brain coral, an open clam with a pearl */
  const C=new Map(),br=(x,j0,h,col,c2,sd)=>{for(let j=0;j<h;j++){C.set(x+','+(j0-j),col);if(j>1&&j%3===sd%3){const s=j%2?1:-1;for(let q=1;q<=2;q++)C.set((x+s*q)+','+(j0-j-q+1),q===2?c2:col);}}C.set(x+','+(j0-h),c2);};
  br(ix(.15),-2,12,'#f06a9a','#ffb0cc',1);br(ix(.15)+4,-2,8,'#f06a9a','#ffb0cc',2);br(ix(.33),-2,9,'#ff8a3a','#ffc070',0);br(ix(.33)+3,-1,6,'#ff8a3a','#ffc070',1);
  br(ix(.68),-2,10,'#f06a9a','#ffb0cc',0);br(ix(.79),-2,7,'#ff8a3a','#ffc070',2);br(ix(.79)+3,-2,11,'#ff8a3a','#ffc070',1);
  bnDisc(C,ix(.5),-3,3.5,(a,b,d)=>b>1?0:(a+b)%2?'#8ac86a':'#a8e08a');
  bgLay(g,A,C,'#2a1a2a');
  const Cl=new Map(),cx=ix(.43);for(let a=-4;a<=4;a++){Cl.set((cx+a)+',-1',a%2?'#9a8ab8':'#b8a8d0');Cl.set((cx+a)+',0','#7a6a98');}for(let a=-4;a<=4;a++){const h=Math.round(3-Math.abs(a)*.6);Cl.set((cx+a)+','+(-2-h),a%2?'#9a8ab8':'#b8a8d0');}Cl.set(cx+',-2','#ffffff');Cl.set((cx+1)+',-2','#d8e0f0');
  bgLay(g,A,Cl,'#1a1430');
  /* kelp on both sides, two poses */
  const K=new Map();[[.0,46],[.04,38],[.96,42],[.92,32]].forEach(([f,h],n)=>{const x0=ix(f);for(let j=0;j<h;j++){const sw=Math.round(Math.sin(j*.18+n+(fr?.9:0))*2*Math.min(1,j/12)),x=x0+sw;K.set(x+','+(-j),'#3a8a3a');K.set((x+1)+','+(-j),'#2a6a2e');if(j%5===2&&j>3){const s=(j+n)%2?1:-1;for(let q=1;q<=3;q++)K.set((x+(s>0?1:0)+s*q)+','+(-j-q+(fr?0:1)),q<3?'#4ea84a':'#6ac05e');}}});
  bgLay(g,A,K,'#0e2a1a');
  /* below the line: sand ripples in the dark */
  const S=new Map();for(let i=0;i<nx;i++){S.set(i+',1','#2a5a6e');for(let j=3;j<B;j++)if((j+Math.round(Math.sin(i*.2)*1.5))%6===0&&hsh(i+j*1.7)<.5)S.set(i+','+j,'#1a4a5e');}bgLay(g,A,S);});
 const{ix}=G;
 /* bubbles: two columns, each a train of bubbles of three sizes that wobble one cell side to side */
 if(!RMO)[[ix(.43),-6,0],[ix(.62),-4,.5]].forEach(([x,y0,ph])=>{for(let k=0;k<6;k++){const p=((T*.9+k/6+ph)%1),j=y0-Math.floor(p*110),i=x+((Math.floor(p*110/4)+k)%2),s=k%3,f=p<.85?1:1-(p-.85)/.15;
  const dot=(a,b,col)=>{if(f>=1||bnD(i+a,j+b,f))bgPx(c,G,i+a,j+b,col);};if(s===0)dot(0,0,'#c8f0ff');else if(s===1){dot(0,0,'#e8fbff');dot(1,0,'#8ad0e8');dot(0,1,'#8ad0e8');dot(1,1,'#5ab0d0');}else{dot(1,0,'#8ad0e8');dot(0,1,'#8ad0e8');dot(2,1,'#5ab0d0');dot(1,2,'#5ab0d0');dot(1,1,'#e8fbff');}}});
 /* the fish school */
 const fx=bnDrift(G,T,2.2,.3,30),tf=RMO?0:Math.floor(T*6)%2;[[0,0],[7,-3],[8,3],[15,-1],[14,5]].forEach(([dx,dy],n)=>bnSpr(c,G,'dfi'+((tf+n)%2),fx+dx,-62+dy,DFI[(tf+n)%2],DFP,1));
 /* the jellyfish, pulsing as it bobs */
 const jq=RMO?0:Math.floor(T*4)%4,jy=-78+[0,-1,-2,-1][jq]+(RMO?0:Math.round(2*Math.sin(T*2*Math.PI/8)));bnSpr(c,G,'dje'+jq,ix(.27),jy,DJE[jq],DJP,0);};
/* Melon Patch (Melon Farmer: make 10 watermelons): a melon field on a summer afternoon. A low farmhouse and a windmill on the far hill, a picket fence, then striped watermelons on curling vines along the line, big leaves and yellow flowers.
   Live: white clouds drift and wrap off screen; the windmill turns through two drawn blade poses (+ and x, 3 a second); a bee loops between the flowers on a figure-eight path in whole cells with two wing frames; heat shimmer is not used (it crawls) */
const PBE=[['.ww.','KYKY','YKYK','.KK.'],['ww..','KYKY','YKYK','.KK.']],PBP={K:'#2a2018',Y:'#ffd23a',w:'#e8f4ff'};
BGF.patch=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'patch',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#4ab0f0'],[-110,'#70c4f6'],[-60,'#9cd8f8'],[-26,'#c8ecf4'],[-14,'#e8f6dc'],[0,'#d8ee9a'],[1,'#86c24e'],[24,'#6aa640'],[90,'#457a2e']]);
  const H1=new Map(),top=i=>-34+Math.round(2.5*Math.sin(i*.05+1)+Math.sin(i*.17));for(let i=0;i<nx;i++){const t1=top(i);for(let j=t1;j<=0;j++)H1.set(i+','+j,j===t1?'#b8e07a':j<t1+3?'#9ccc62':j<-29?'#8ec258':bnD(i,j,.3)?'#bcc470':'#c8cc7e');}
  /* the field climbs to the hill in rows: each row a darker furrow */
  for(let i=0;i<nx;i++)for(const r of[-24,-16,-7])H1.set(i+','+(r+Math.round(Math.sin(i*.25+r))),'#a8a862');bgLay(g,A,H1);
  /* the farmhouse and the windmill tower on the hill */
  const Fm=new Map(),hx=ix(.3),ht=top(hx);for(let j=ht-5;j<=ht;j++)for(let i=hx;i<hx+10;i++)Fm.set(i+','+j,i<hx+2?'#f4eadc':'#e0d0bc');for(let q=0;q<4;q++)for(let i=hx-1+q;i<hx+11-q;i++)Fm.set(i+','+(ht-6-q),q?'#c8423a':'#e05a4a');Fm.set((hx+3)+','+(ht-3),'#6a8ab8');Fm.set((hx+6)+','+(ht-2),'#8a5a3a');Fm.set((hx+6)+','+(ht-1),'#8a5a3a');
  const wx=ix(.72),wt=top(wx);for(let j=wt-16;j<=wt;j++){const w=Math.round((j-(wt-16))/6);for(let a=-w;a<=w;a++)Fm.set((wx+a)+','+j,(a+j)%3?'#c8ccd6':'#9aa0ae');}
  bgLay(g,A,Fm,'#3a2a22');
  /* rows of melons on vines: small and far up the field, big along the line */
  const V=new Map(),Ml=new Map(),mel=(x,y,r)=>bnDisc(Ml,x,y,r,(a,b,d)=>{const st=Math.floor((a+r*2)/(r>3?2:1.5))%2;return d>r-.8?'#1e5a1e':a+b<-r*.6&&d<r*.6?'#9ae06a':st?'#2e7a26':'#5ab83a';});
  [[-27,1.6,13,0],[-20,2.3,15,6],[-11,3.2,18,3],[-3,4.6,23,11]].forEach(([r,mr,sp,of],n)=>{for(let i=0;i<nx;i++){const y=r+Math.round(Math.sin(i*.25+n));if(n>1||i%3)V.set(i+','+y,n<2?'#6ab048':'#4e9a36');}
   for(let i=of;i<nx;i+=sp){const y=r+Math.round(Math.sin(i*.25+n));if(n>1){bnS(V,i+4,y-5,['..GG..','.GLLG.','GLlLLG','GLLlLG','.GLLG.','..Gg..'],{G:'#2e7a26',L:'#5cb83e',l:'#3e9a30',g:'#2e7a26'});bnS(V,i+9,y-2,['.Y.','YoY','.Y.'],{Y:'#ffe04a',o:'#f0901a'});}else if(hsh(i+n)<.5)V.set((i+3)+','+(y-1),'#ffe04a');
    mel(i,y-Math.ceil(mr)+1,mr+hsh(i*1.3+n)*.6);}});
  bgLay(g,A,V,'#143a14');bgLay(g,A,Ml,'#0e2a0e');
  /* the soil and leaves under the line */
  const S=new Map();for(let i=0;i<nx;i++){S.set(i+',1','#a8d070');for(let j=3;j<B;j++)if((j+Math.round(Math.sin(i*.23)*1.5))%7===0&&hsh(i*.7+j)<.5)S.set(i+','+j,j<30?'#78b04a':'#5a923c');}bgLay(g,A,S);});
 const{ix}=G,wx=ix(.72),wt=-34+Math.round(2.5*Math.sin(wx*.05+1)+Math.sin(wx*.17))-16,q=RMO?0:Math.floor(T*3)%2;
 /* the windmill blades: four lattice sails, a + pose and an x pose */
 for(const[dx,dy]of q?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1]])for(let k=1;k<=6;k++){const x=wx+dx*k,y=wt+dy*k;bgPx(c,G,x,y,'#5a4a3e');if(k>1){const sx=x+dy,sy=q?y:y-dx;bgPx(c,G,sx,sy,k%2?'#f4f0e6':'#d8d0c4');}} /* the sail sits on the turning side of each spar */
 bgPx(c,G,wx,wt,'#e05a4a');
 [[-100,26,.25,.2],[-78,16,.4,.6],[-90,11,.32,.85]].forEach(([y,w,v,ph],k)=>{const e=bnImg('pac'+k,G.Q,M=>bnCloud(M,w,k*11+3,['#ffffff','#ffffff','#f2f8ff','#d8e8f8','#bcd4ee'],1));bnPut(c,G,e,bnDrift(G,T,v,ph,w),y);});
 /* the bee: a figure eight over the field, 12 s a loop, one cell at a time */
 const p=RMO?0:(T%12)/12*Math.PI*2,bx=ix(.5)+Math.round(Math.sin(p)*28),by=-40+Math.round(Math.sin(p*2)*6);{const bq=RMO?0:Math.floor(T*10)%2;bnSpr(c,G,'pbe'+bq,bx,by,PBE[bq],PBP,Math.cos(p)<0);};};
/* Notebook (Bookworm: read half the Almanac): an open exercise book. Ruled blue lines on cream paper, a red margin, three punched holes down the left, a coffee ring, and blue-pen doodles in the sky band: a fruit, stars, a smiley, a spiral and a little rocket.
   Live: the bookworm, a green caterpillar with glasses, inches along the top ruled line in two drawn poses, wraps off screen; a pencil at the right edge taps the page (two poses) */
const NWO=[['..........KK.','.........KggK','.KK.KK.KKgwgK','KggKggKggggK.','.KKKKKKKKKK..'],['..........KK.','...KKK...KggK','.KKgggKKKgwgK','KgK...KggggK.','.K.....KKKK..']],NWP={K:'#1e4a1a',g:'#7ac850',w:'#ffffff'};
BGF.note=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'note',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,L=ix(.11);
  bgSky(g,nx,A,B,[[-190,'#f4efdc'],[0,'#faf6e8'],[90,'#f0ead4']],(i,j)=>(i*7+j*3)%23===0&&hsh(i+j)<.5?[1,[236,228,206]]:0); /* paper grain */
  const R=new Map();for(let i=0;i<nx;i++)for(let j=-A;j<B;j++)if(((j%6)+6)%6===0)R.set(i+','+j,'#a8c8e8');for(let j=-A;j<B;j++){R.set(L+','+j,'#f08a8a');R.set((L+2)+','+j,'#f4b0b0');}
  for(const y of[-110,-58,-6,46]){bnDisc(R,ix(.045),y,3.4,(a,b,d)=>d>2.7?(a+b<0?'#a8a090':'#d0c8b0'):a+b>1?'#ece6d2':'#dcd4bc');}
  bgLay(g,A,R);
  /* a coffee ring, dithered so it looks dried in */
  const Cf=new Map();bnDisc(Cf,ix(.82),-30,9,(a,b,d)=>d>7.6&&bnD(a,b,.75)?'#d8b890':d>6.8&&d<=7.6&&bnD(a,b,.35)?'#e4c8a4':0);bgLay(g,A,Cf);
  /* doodles in blue pen: a strawberry, stars, a smiley, a spiral, a rocket, an arrow */
  const D=new Map(),pen='#3a5ab8',dot=(x,y)=>D.set(x+','+y,pen),line=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let q=0;q<=n;q++)dot(Math.round(x0+(x1-x0)*q/n),Math.round(y0+(y1-y0)*q/n));};
  const P={P:pen};
  bnS(D,ix(.22),-100,['.........PPPP...','........P....P..','.......P.....P..','......P......P..','.....P......P...','....P.......P...','...P.......P....','..PPPP...PPPP...','.P....P.P....P..','P..P...PP..P..P.','P.P....PP.P...P.','P......PP.....P.','.P....P..P...P..','..PPPP....PPPP..'],P); /* cherries */
  bnS(D,ix(.5),-62,['PPPPPPPPPPPPPPPPPPPP','P..................P','.PPPPPPPPPPPPPPPPPP.','.P..P...P...P...P.P.','..P...............P.','..P..P....P....P.P..','...P............P...','....P...P...P..P....','.....P........P.....','......PP....PP......','........PPPP........'],P); /* a melon slice */
  const star=(x,y,r)=>{for(let q=-r;q<=r;q++){dot(x+q,y);dot(x,y+q);}for(let q=1;q<=r-2;q++){dot(x+q,y+q);dot(x-q,y+q);dot(x+q,y-q);dot(x-q,y-q);}};star(ix(.62),-100,5);star(ix(.76),-86,3);star(ix(.33),-74,3);
  {const cx=ix(.82),cy=-58;bnDisc(D,cx,cy,7,(a,b,d)=>d>6.2?pen:0);for(const a of[-3,3]){dot(cx+a,cy-3);dot(cx+a,cy-2);}for(let a=-4;a<=4;a++)dot(cx+a,cy+3+(Math.abs(a)<3?1:0));}
  {const cx=ix(.3),cy=-42;for(let q=0;q<160;q++){const th=q*.12,r=th*.75;if(r>8)break;dot(cx+Math.round(Math.cos(th)*r),cy+Math.round(Math.sin(th)*r));}}
  bnS(D,ix(.92),-110,['....P....','...P.P...','..P...P..','..P.P.P..','..P...P..','..P.P.P..','..P...P..','.PP...PP.','P.P...P.P','P.PPPPP.P','...P.P...','..P.P.P..'],P); /* a rocket */
  bgLay(g,A,D);});
 const{ix}=G,wx=bnDrift(G,T,1.5,.2,13,-.2,1.2),fr=RMO?0:Math.floor(T*2.2)%2;bnSpr(c,G,'nwo'+fr,wx+(fr?1:0),-6-5+1,NWO[fr],NWP,0);
 /* the pencil leaning in at the right edge, tapping its tip on the page: three cells wide, a lead tip, a ferrule and an eraser */
 const px=ix(.9),py=-27+(RMO?0:Math.floor(T*2.6)%3===0?-1:0);for(let k=0;k<26;k++){const cl=k<2?['#2a2a2a','#2a2a2a','#2a2a2a']:k<5?['#f4d8b0','#e0b888','#c89a68']:k<20?['#ffd04a','#f0b830','#c88a20']:k<22?['#d8d8e0','#a8a8b8','#80808e']:['#f8a0b0','#f08aa0','#d06a80'];if(k<2&&k===0){bgPx(c,G,px,py,'#2a2a2a');continue;}for(let w=0;w<3;w++)bgPx(c,G,px+k+w-1,py-k,cl[w]);bgPx(c,G,px+k-2,py-k,'#3a2a1a');bgPx(c,G,px+k+2,py-k,'#3a2a1a');}};
/* Sunset (Old Hand: win 10 runs): the sun going down over the sea. A banded purple to orange sky, a big striped sun sinking into the horizon at the line, still rays fanning out in dither, a headland with a lighthouse on the right.
   Live: the sea's light path breaks into short dashes that step through three drawn frames; three gulls cross in a loose line with two wing poses and wrap off screen; a sailboat drifts along the horizon; the lighthouse lamp blinks every 4 s */
const SGU=[['K...K','.K.K.','..K..'],['.....','KK.KK','..K..']],SGP={K:'#3a1a3a'},
 SBO=['....K.....','....KW....','....KWW...','....KWWW..','....KWWWW.','KKKKKKKKKK','.KBBBBBBK.','..KKKKKK..'],SBP={K:'#2a1430',W:'#fff0dc',B:'#7a3a5a'};
BGF.sunset=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'sunset',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,sx=ix(.5),sy=-1;
  bgSky(g,nx,A,B,[[-190,'#2a1450'],[-130,'#4a1e6e'],[-90,'#7a2a7e'],[-62,'#b8406e'],[-40,'#e8606a'],[-22,'#ff8a5a'],[-10,'#ffb45a'],[-2,'#ffd47a'],[0,'#ffe09a'],[1,'#3a2a6a'],[12,'#2e2458'],[50,'#221a44'],[100,'#160f30']],
   (i,j)=>{if(j>0)return 0;const a=Math.atan2(sy-j,i-sx),k=Math.floor((a/Math.PI)*16);return k%2===0&&j<-12&&bnD(i,j,.12)?[.4,[255,236,180]]:0;}); /* eight rays fan out from the sun */
  /* the sun: retro bands that thin towards the bottom, cut by the horizon */
  const S=new Map(),R=18;bnDisc(S,sx,sy-6,R,(a,b,d)=>{const y=sy-6+b;if(y>0)return 0;const band=b>-6&&((b+6)%4<(b+6)/6);return band?0:b<-10?'#fff2b0':b<-2?'#ffd060':b<6?'#ffa040':'#ff7a3a';});bgLay(g,A,S);
  /* clouds: long flat bands lit underneath */
  const Cl=new Map();[[-74,.05,30],[-66,.62,40],[-52,.2,22],[-96,.4,26]].forEach(([y,f,w])=>{const x=ix(f);for(let q=0;q<w;q++){const h=q<2||q>w-3?1:q<5||q>w-6?2:3;for(let r=0;r<h;r++)Cl.set((x+q)+','+(y-r),r===h-1?'#d0708e':'#a04a7e');Cl.set((x+q)+','+(y+1),'#ffa07a');}});bgLay(g,A,Cl);
  /* the headland and lighthouse */
  const Hd=new Map(),hx=ix(.88);for(let i=hx-14;i<nx;i++){const h=Math.min(10,Math.round((i-hx+14)*.8));for(let j=-h;j<=0;j++)Hd.set(i+','+j,j===-h?'#5a2a5a':'#3a1a44');}
  for(let j=-26;j<-9;j++){const w=j<-22?1:2;for(let a=-w;a<=w;a++)Hd.set((hx+a)+','+j,((j+26)>>2)%2?'#f4e8e0':'#d84a5a');}for(let a=-3;a<=3;a++)Hd.set((hx+a)+',-27','#2a1430');for(let a=-2;a<=2;a++){Hd.set((hx+a)+',-31','#2a1430');}for(let j=-30;j<-27;j++){Hd.set((hx-2)+','+j,'#2a1430');Hd.set((hx+2)+','+j,'#2a1430');}
  bgLay(g,A,Hd,'#160a20');
  /* the sea under the line: wave dashes, darker down */
  const Se=new Map();for(let i=0;i<nx;i++)for(let j=2;j<B;j++){const r=(j*7+Math.floor(i/(3+j%4)))%11;if(r===0&&hsh(i*.9+j*1.3)<.6)Se.set(i+','+j,j<20?'#5a3e8a':'#3e2e6e');}bgLay(g,A,Se);});
 const{ix}=G,sx=ix(.5),f=RMO?0:Math.floor(T*3)%3;
 /* the light path: dashes in a narrowing column under the sun, three frames */
 bnPut(c,G,bnImg('slp'+f,G.Q,M=>{for(let j=1;j<40;j+=1+(j>12)){const w=Math.round(13-j*.25);if(w<1)break;for(let k=0;k<2;k++){const o=Math.floor(hsh(j*3.1+k+f*7.7)*w*2)-w,l=2+Math.floor(hsh(j+k*5+f)*3);for(let q=0;q<l;q++)M.set((o+q)+','+j,j<10?'#ffd47a':j<22?'#ff9a5a':'#c8607a');}}}),sx,0);
 /* gulls, a sailboat, the lamp */
 const gx=bnDrift(G,T,3,.1,20,-.3,1.3),wf=RMO?0:Math.floor(T*4);[[0,-80],[8,-84],[15,-78]].forEach(([dx,dy],n)=>bnSpr(c,G,'sgu'+((wf+n)%2),gx+dx,dy+(n===1&&wf%4<2?-1:0),SGU[(wf+n)%2],SGP,0));
 bnSpr(c,G,'sbo',bnDrift(G,T,.6,.4,10,-.2,1.2),-8+1,SBO,SBP,0);
 if(RMO||T%4<2.6){const hx=ix(.88);for(let a=-1;a<=1;a++){bgPx(c,G,hx+a,-29,'#fff4a0');bgPx(c,G,hx+a,-28,'#ffd040');}}};
/* Great Wave (Teppanyaki): after Hokusai's print. A cream paper sky with a red sun, Mount Fuji small and far off on the right, and the great wave on the left: its back rises from the left, the crest curls over to the right and its clawed lip reaches down over the boats. Rows of swells with white caps run along the line.
   Live: the wave crashes on an 8 s loop, drawn as 48 poses at 6 a second (no smooth motion): a low swell builds, rears up, curls, holds, breaks (the lip falls, the claws scatter into foam drops), washes out as whitewater and sinks back into the swell it started as, so the last pose leads into the first. Each pose is a cell map cached once at one pixel a cell. The swells roll sideways one cell at a time (24-cell tiles, no seam); two boats of rowers ride the swells */
const WBT=['...W.W.W.W.W.W..','K..K.K.K.K.K.K..','KKKKKKKKKKKKKKKK','.KBBBBBBBBBBBBK.','..KKKKKKKKKKKK..'],WBP={K:'#1a2440',W:'#f4ecd8',B:'#e0c07a'},
 /* keyframes: [time s, spine from the root up to the lip tip as [x,j,radius] cells (x to the right of the root, j up from the water), claws 0..1] */
 WVK=[[0,[[-44,0,10],[-28,-3,9],[-12,-6,7],[0,-7,5],[8,-5,4],[14,-2,3]],0],
  [2.2,[[-44,0,10],[-28,-8,9],[-14,-18,7],[-4,-24,5],[4,-25,4],[10,-22,3]],.1],
  [3.5,[[-44,0,10],[-30,-12,9],[-18,-26,7],[-8,-36,6],[4,-40,5],[14,-37,4],[19,-30,3],[20,-24,2]],.6],
  [4.3,[[-44,0,10],[-30,-14,9],[-19,-30,7],[-8,-41,6],[5,-45,5],[17,-42,4],[24,-34,3],[25,-26,2.5],[22,-21,2]],1],
  [5.2,[[-44,0,10],[-30,-14,9],[-19,-30,7],[-8,-41,6],[5,-45,5],[17,-42,4],[24,-34,3],[25,-26,2.5],[22,-21,2]],1],
  [5.8,[[-44,0,10],[-30,-12,9],[-18,-25,7],[-6,-31,6],[7,-30,5.5],[16,-22,5],[21,-12,4.5],[22,-3,4]],.5],
  [6.6,[[-44,0,10],[-28,-6,9],[-12,-11,8],[4,-11,7],[18,-7,6],[30,-2,5]],0],
  [8,[[-44,0,10],[-28,-3,9],[-12,-6,7],[0,-7,5],[8,-5,4],[14,-2,3]],0]],
 WVL=8,WVF=6,WVC={},WVR={},
 WVP={o:'#0f1d36',f:'#fffdf6',p:'#a9c3df',l:'#5b86c0',m:'#2f5b9a',s:'#4a78b8',d:'#1b3a6b'};
/* one pose: the spine resampled by length, blended between two keyframes, swept with discs; bands by depth from the edge; foam on the lip's top; claws off the lip; falling drops and whitewater after the break */
function wvPose(n){let e=WVC[n];if(e)return e;const tau=n/WVF,N=56,ss=a=>a*a*(3-2*a),
 rs=P=>{const L=[0];for(let k=1;k<P.length;k++)L.push(L[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));const o=[];for(let q=0;q<N;q++){const d=L[L.length-1]*q/(N-1);let k=1;while(k<P.length-1&&L[k]<d)k++;const f=(d-L[k-1])/((L[k]-L[k-1])||1);o.push([0,1,2].map(z=>P[k-1][z]+(P[k][z]-P[k-1][z])*f));}return o;};
 let k=0;while(k<WVK.length-2&&WVK[k+1][0]<=tau)k++;const A=WVK[k],B=WVK[k+1],f=ss(Math.min(1,(tau-A[0])/(B[0]-A[0]))),sa=rs(A[1]),sb=rs(B[1]),sp=sa.map((p,q)=>p.map((v,z)=>v+(sb[q][z]-v)*f)),cl=A[2]+(B[2]-A[2])*f;
 const S=new Map(),key=(i,j)=>(j+128)*512+i+256,cx=sp.reduce((m,p)=>p[1]<sp[m][1]?sp.indexOf(p):m,0); /* cx: the crest sample */
 sp.forEach(([x,y,r],q)=>{for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(j<=2&&(i-x)*(i-x)+(j-y)*(j-y)<=r*r)S.set(key(i,j),q);});
 /* the body under the back, down to the sea; its front face is concave, from under the crest out to the right at the water */
 const cX=sp[cx][0],cY=sp[cx][1],face=j=>cX+Math.pow(Math.max(0,(j-cY)/Math.max(1,-cY)),1.6)*Math.max(4,-cY*.3),top={};
 for(const[k2,q]of S)if(q<=cx){const i=(k2&511)-256,j=(k2>>9)-128;if(top[i]==null||j<top[i])top[i]=j;}
 const i0=Math.min(...Object.keys(top).map(Number));for(let i=i0;i<=Math.ceil(face(2));i++)for(let j=top[i]!=null?top[i]:Math.ceil(cY);j<=2;j++)if(i<=face(j)&&!S.has(key(i,j)))S.set(key(i,j),cx);
 /* depth from the edge */
 const D=new Map(),nb=[1,-1,512,-512];let fr=[];for(const k2 of S.keys()){const j=(k2>>9)-128;for(const o of nb)if(!S.has(k2+o)&&(o!==512||j<=1)){D.set(k2,1);fr.push(k2);break;}}
 for(let d=2;d<18&&fr.length;d++){const nf=[];for(const k2 of fr)for(const o of nb){const k3=k2+o;if(S.has(k3)&&!D.has(k3)){D.set(k3,d);nf.push(k3);}}fr=nf;}
 const M=new Map(),F=new Map(),lip=q=>q>=cx-6,lc0=sp.slice(cx).reduce((m,p)=>[m[0]+p[0],m[1]+p[1]],[0,0]).map(v=>v/(N-cx)),lcx=lc0[0],lcy=lc0[1]+2;
 /* outer: the side of the spine away from the curl's hollow (for the back, the top) */
 const outer=(i,j,q)=>{const[x,y]=sp[q];return q<cx?j<y:(i-x)*(x-lcx)+(j-y)*(y-lcy)>0;};
 for(const[k2,q0]of S){const i=(k2&511)-256,j=(k2>>9)-128,d=D.get(k2)||9;let q=cx>8?0:N-1,bd=1e9;if(d<=3)for(let z=0;z<N;z++){const x=sp[z][0]-i,y=sp[z][1]-j,dd=x*x+y*y;if(dd<bd){bd=dd;q=z;}}
  const o=outer(i,j,q);let col;
  if(lip(q)&&o&&d<=2)col=WVP.f;else if(lip(q)&&o&&d===3)col=WVP.p;else if(!lip(q)&&o&&d===1)col=q>cx-14?WVP.f:WVP.p;else if(!lip(q)&&o&&d===2&&q>cx-14)col=WVP.p;
  else if(d===1)col=WVP.l;else if(d===2)col=lip(q)?WVP.l:WVP.m;else col=d%4===0?WVP.s:d%4===3?WVP.d:d>12?WVP.d:WVP.m;M.set(k2,col);}
 /* claws: hooked fingers of foam off the outer edge of the lip, each curling the way the lip runs */
 const nC=Math.round(cl*9),C=new Map();
 for(let c3=0;c3<nC;c3++){const q=Math.min(N-2,cx-6+Math.round(c3*(N-2-cx+6)/Math.max(1,nC-1)));const[x,y,r]=sp[q],tx=sp[q+1][0]-sp[q-1][0],ty=sp[q+1][1]-sp[q-1][1],tl=Math.hypot(tx,ty)||1;let nxv=-ty/tl,nyv=tx/tl;if(!outer(Math.round(x+nxv*r*2),Math.round(y+nyv*r*2),q)){nxv=-nxv;nyv=-nyv;}
  const len=3+(c3%3===1?2:c3%3===2?1:0)+(cl>.8?1:0);for(let s2=0;s2<=len;s2++){const h=s2*s2*.34,bk=Math.max(0,s2-2)**2*.3,fx=x+nxv*(r+s2*.95-bk)+tx/tl*h,fy=y+nyv*(r+s2*.95-bk)+ty/tl*h;for(const w of s2<len?[0,1]:[0]){const ci=Math.round(fx+tx/tl*w),cj=Math.round(fy+ty/tl*w);if(cj<=1&&!S.has(key(ci,cj)))C.set(key(ci,cj),WVP.f);}}}
 /* after the break (drawn in front of the swells): foam drops fall from the lip, a splash bursts up where it lands, whitewater spreads and sinks */
 const tip=sp[N-1],fb=(tau-5.2)/.9;if(fb>0&&fb<1)for(let q=0;q<12;q++){const x=Math.round(tip[0]-2+hsh(q*1.7)*12+(hsh(q*3.3)-.2)*6*fb),y=Math.round(tip[1]-6+hsh(q*2.9)*10+fb*fb*(26+hsh(q*4.1)*10));if(y<=0&&!S.has(key(x,y)))F.set(key(x,y),hsh(q*5.3)<.65?WVP.f:WVP.p);}
 const g2=(tau-5.6)/1.2;if(g2>0&&g2<1)for(let q=0;q<26;q++){const v=12+hsh(q*2.3)*16,x=Math.round(12+hsh(q*1.1)*16+(hsh(q*3.7)-.45)*26*g2),y=Math.round(-v*2*g2*(1-g2)-1),big=q%3===0;if(y<=0){F.set(key(x,y),WVP.f);if(big){F.set(key(x+1,y),WVP.f);F.set(key(x,y+1),WVP.p);F.set(key(x+1,y+1),WVP.p);}}}
 /* whitewater: a heap of foam where the lip landed, solid on top with pale scallops under it, spreading out then sinking into the swells */
 const ww=tau<5.75?0:tau<6.3?(tau-5.75)/.55:tau<7.8?1-(tau-6.3)/1.5:0;if(ww>0){const sp2=Math.round(ww*10);for(let i=-6;i<=48;i++){const e2=Math.max(0,1-Math.abs(i-20)/(22+sp2)),h=Math.round(ww*e2*(6+2*Math.sin(i*.7)+((i*7)%5)*.5));if(h<1)continue;for(let y=-h-1;y<=-1;y++){const top=y===-h-1,cap=y>=-h&&y<=-h+1||y===-h+2&&i%3===0;F.set(key(i,y),top?WVP.l:cap?WVP.f:WVP.p);}}}
 /* draw at one pixel a cell: the wave with its outline, and the foam in front on a canvas of its own */
 const img=(ms)=>{let a=1e9,b=-1e9,p=1e9,qq=-1e9;for(const m of ms)for(const k2 of m.keys()){const i=(k2&511)-256,j=(k2>>9)-128;a=Math.min(a,i-1);b=Math.max(b,i+1);p=Math.min(p,j-1);qq=Math.max(qq,j+1);}
  if(a>b)return null;const w=b-a+1,h=qq-p+1;return{w,h,d:new Uint8ClampedArray(w*h*4),a,p};},
  W1=img([M,C]),W2=img([F]),rgb=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)],
  put=(o,k2,col)=>{z=(((k2>>9)-128-o.p)*o.w+((k2&511)-256-o.a))*4,v=WVR[col]||(WVR[col]=rgb(col));o.d[z]=v[0];o.d[z+1]=v[1];o.d[z+2]=v[2];o.d[z+3]=255;},
  fin=o=>{if(!o)return null;const cv=document.createElement('canvas');cv.width=o.w;cv.height=o.h;const g=cv.getContext('2d'),id=g.createImageData(o.w,o.h);id.data.set(o.d);g.putImageData(id,0,0);return{cv,a:o.a,p:o.p};};
 for(const k2 of C.keys())for(const o of nb){const n2=k2+o;if(!C.has(n2)&&!M.has(n2))put(W1,n2,WVP.m);}
 for(const k2 of M.keys()){const j=(k2>>9)-128;for(const o of nb){const n2=k2+o;if(!M.has(n2)&&(o===-512||j<=(o===512?0:1)))put(W1,n2,WVP.o);}}
 for(const[k2,col]of C)put(W1,k2,col);for(const[k2,col]of M)put(W1,k2,col);if(W2)for(const[k2,col]of F)put(W2,k2,col);
 const e1=fin(W1);return WVC[n]={cv:e1.cv,a:e1.a,p:e1.p,f:fin(W2)};}
BGF.wave=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'wave',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#e8dcbc'],[-80,'#f0e4c4'],[-20,'#f4ead0'],[0,'#f2e6c8'],[1,'#2a4a8a'],[30,'#1e3a72'],[90,'#142a58']],(i,j)=>j<0&&(i*5+j*11)%29===0?[1,[224,210,176]]:0); /* paper fibres */
  const S=new Map();bnDisc(S,ix(.84),-90,7,(a,b,d)=>d>6.2?'#b82a2a':'#d8402e');bgLay(g,A,S);
  /* Fuji: small and far, a blue cone with a jagged snow cap, a lighter flank */
  const F=new Map(),fx=ix(.7);for(let j=-16;j<=0;j++){const w=Math.round(2+(j+16)*1.35);for(let a=-w;a<=w;a++){const sn=j<-11+((a*7+40)%3)-(Math.abs(a)%4===1?2:0);F.set((fx+a)+','+j,sn?(a<0?'#ffffff':'#d8e0ec'):a<-w/3?'#5a7ab8':'#3e5e9e');}}const O=new Map();for(const k2 of F.keys()){const[i,j]=k2.split(',').map(Number);for(const[x,y]of[[1,0],[-1,0],[0,-1]]){const n2=(i+x)+','+(j+y);if(!F.has(n2))O.set(n2,'#1a2440');}}for(const[k2,v]of O)F.set(k2,v);bgLay(g,A,F);}); /* outlined on the top and sides only: its foot sits in the sea behind the swells */
 const{ix}=G,Q=G.Q,e=wvPose(RMO||W<150?Math.round(4.3*WVF):Math.floor(T*WVF)%(WVL*WVF)),sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;
 const dI=o=>{c.imageSmoothingEnabled=false;c.drawImage(o.cv,G.X0+(ix(.2)+o.a)*Q,G.L0+(-4+o.p)*Q,o.cv.width*Q,o.cv.height*Q);c.imageSmoothingEnabled=sm;};dI(e);
 /* each swell row is one strip image (a 24-cell tile repeated past both edges), slid a whole cell at a time */
 const sw=(j,v,ph,cols,n)=>{const o=RMO?0:Math.floor(T*v+ph)%24,i0=ix(-.45)-24,e=bnImg('wsw'+n+'|'+G.nx,G.Q,M=>{for(let i=i0;i<ix(1.45)+48;i++){const p=(((i-i0)%24)+24)%24,h=Math.round(3*Math.sin(p/24*Math.PI*2))+3;for(let y=0;y<=h;y++)M.set(i+','+(-y),y===h?cols[0]:y===h-1?cols[1]:cols[2]);if(p===6||p===7)M.set(i+','+(-h-1),'#f4ecd8');}});bnPut(c,G,e,-o-((i0%24)+24)%24,j);};
 sw(-6,2,0,['#f4ecd8','#4a7ac0','#2a58a8'],0);sw(-3,3,9,['#f4ecd8','#3e6eb8','#22489a'],1);sw(0,4,17,['#f4ecd8','#2a58a8','#1e3e88'],2);
 /* the boat rides the middle swell */
 const bx=ix(.55),o=RMO?0:Math.floor(T*3+9)%24,p=(((bx+o)%24)+24)%24,bh=Math.round(3*Math.sin(p/24*Math.PI*2))+3;bnSpr(c,G,'wbt',bx-8,-3-bh-4,WBT,WBP,0);
 if(e.f)dI(e.f);};
/* Rock Concert (Rock and/or Roll!): the stage before the show. A lighting truss across the top with four can lights, speaker stacks on both sides, a stage floor along the line, and the crowd's hands under it.
   Live: each light's beam swings between three drawn angles, out of step with the others; a boulder rolls across the stage through four drawn turns; music notes rise and break up in dither; the crowd's hands go up and down in two poses */
const RKN=[['..KK','..KY','..K.','KKK.','KKK.'],['..KKK','..K.K','..K.K','KKK.K','KKK..']],RKC=['#ff5a8a','#ffd23a','#5ad8ff','#9a7aff'],
 RBO=[['..KKKK..','.KGGgGK.','KGgGGGsK','KGGGgGsK','KgGGGGsK','KGGGgssK','.KsGssK.','..KKKK..'],['..KKKK..','.KGGGGK.','KgGGGgsK','KGGGGGsK','KGGgGGsK','KGgGGssK','.KssGsK.','..KKKK..'],
  ['..KKKK..','.KGgGGK.','KGGGgGsK','KGgGGGsK','KGGGGgsK','KgGGGssK','.KsgssK.','..KKKK..'],['..KKKK..','.KGGGgK.','KGGgGGsK','KgGGGGsK','KGGGgGsK','KGGGgssK','.KssgsK.','..KKKK..']],RBP={K:'#1a1420',G:'#9a8e9e',g:'#6e6474',s:'#5a5060'};
BGF.rock=(c,W,H,t,ly,u)=>{const T=RMO?0:t,hf=RMO?0:Math.floor(T*2)%2;
 const G=bgCel(c,'rock',W,H,ly,u,hf,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#0c0818'],[-60,'#140c24'],[-14,'#201238'],[0,'#2a1644'],[1,'#0e0a16'],[90,'#08060e']]);
  /* the truss: a lattice bar with cross bracing */
  const Tr=new Map();for(let i=0;i<nx;i++){Tr.set(i+',-104','#8a8a9a');Tr.set(i+',-99','#6a6a7a');const k=i%5;Tr.set(i+','+(-103+k),'#5a5a6a');}bgLay(g,A,Tr,'#04020a');
  /* speaker stacks */
  /* the stage floor: planks and a lip of footlights */
  const St=new Map();for(let i=0;i<nx;i++){for(let j=-3;j<=0;j++)St.set(i+','+j,j===-3?'#8a5a3a':(i+j*5)%13===0?'#3a2418':'#5a3a26');if(i%9===4)St.set(i+',0','#ffe08a');}bgLay(g,A,St,'#04020a');
  /* the crowd under the line: heads and hands, two poses */
  const Cr=new Map();for(let i=0;i<nx;i++)for(let j=5;j<B;j++)Cr.set(i+','+j,'#120c1c');for(let k=0;k*5<nx;k++){const x=k*5+(k%2),y=6+(k%3);bnDisc(Cr,x,y,2.2,(a,b)=>b<0?'#3a2a50':'#2a1e3a');const up=(k+hf)%2;if(k%2===0||up){const hx=x+(k%4<2?-2:2);for(let q=0;q<(up?6:3);q++)Cr.set(hx+','+(y-2-q),'#2e2242');Cr.set(hx+','+(y-2-(up?6:3)),'#4a3860');}}bgLay(g,A,Cr);});
 const{ix}=G;
 /* beams: four lights, each with three cached beam shapes */
 [.12,.38,.62,.88].forEach((f,n)=>{const x=ix(f),col=['#a8406e','#a8882e','#3a88a8','#7a62b0'][n],hot=['#ff7aa8','#ffe07a','#8ae8ff','#c8b0ff'][n],seq=[0,1,2,1],a=RMO?1:seq[(Math.floor(T*.75)+n)%4];
  const e=bnImg('rkb'+n+a,G.Q,M=>{const ang=(a-1)*.32+(n<2?.12:-.12);for(let j=0;j<96;j++){const w=Math.floor(1+j*.22),cx=Math.round(Math.sin(ang)*j);for(let q=-w;q<=w;q++){const e2=Math.abs(q)/w;if(bnD(cx+q,j,j<10?.5:e2>.75?.06:.14))M.set((cx+q)+','+j,j<10&&e2<.5?hot:col);}}});bnPut(c,G,e,x,-97);
  bgSp(c,G,x-2,-99,['KKKKK','KMMMK','.KYK.'],{K:'#04020a',M:'#4a4a5a',Y:col},0);});
 /* the speaker stacks stand in front of the beams (an outlined cell map, cached) */
 const sk=bnImg('rksp'+G.nx,G.Q,M=>{for(const[f,s]of[[.0,1],[1,-1]]){const x0=G.ix(f)-(s>0?3:-3);for(const[y0,h]of[[-12,12],[-26,14]])for(let j=y0-h+1;j<=y0;j++)for(let a=0;a<16;a++)M.set((x0+s*a)+','+j,a===0||a===15||j===y0-h+1||j===y0?'#3a3444':'#221e2a');
   for(const[cy,r]of[[-6,3.5],[-19,4.5]])bnDisc(M,x0+s*8,cy,r,(a,b,d)=>d>r-.8?'#4a4454':d>r-2?'#16121c':a+b<0&&d<1.2?'#6a6474':'#2e2838');}const O=new Map();M.forEach((v,k)=>{const[i,j]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!M.has((i+a)+','+(j+b)))O.set((i+a)+','+(j+b),'#04020a');});O.forEach((v,k)=>M.set(k,v));});bnPut(c,G,sk,0,0);
 /* notes rise from the speakers */
 if(!RMO)for(let k=0;k<6;k++){const p=(T*.25+k/6)%1,x=(k%2?ix(.9):ix(.1))+(k%3)*3+(Math.floor(p*12)%2),y=-30-Math.floor(p*60),f=p<.8?1:1-(p-.8)/.2;RKN[k%2].forEach((r,yy)=>[...r].forEach((ch,xx)=>{if(ch!=='.'&&(f>=1||bnD(x+xx,y+yy,f)))bgPx(c,G,x+xx,y+yy,RKC[k%4]);}));}
 /* the boulder rolls along the stage */
 const bx=bnDrift(G,T,3,.5,8,-.25,1.25);{const rq=RMO?0:((bx%4)+4)%4;bnSpr(c,G,'rbo'+rq,bx,-11,RBO[rq],RBP,0);};};
/* Pegboard (That's Illegal!: hold 4 of the same tool): a workshop wall. Brown hardboard punched with a grid of holes, tools hung on steel hooks with drop shadows: a row of wrenches by size, a claw hammer, three screwdrivers,
   pliers, a hand saw, a tape measure and a mallet. A workbench top runs along the line with a green vise on the right, a lamp hangs at the top right.
   Live: one wrench swings on its hook (drawn at five angles, stepped, settling) every 9 s; a moth circles the lamp */
const PGC={K:'#24160e',s1:'#e2e6ee',s2:'#a8b0bc',s3:'#6a7280',w1:'#d8a868',w2:'#b07e48',w3:'#7a4e2a',r1:'#ff6a5a',r2:'#d8382e',r3:'#9a1e22',y1:'#ffe46a',y2:'#ffc82a',y3:'#c8901a'},
 pgSt=(M,i,j,sh)=>M.set(i+','+j,sh<-.3?PGC.s1:sh<.3?PGC.s2:PGC.s3), /* steel lit from the left */
 pgWr=(M,x,y,len,ang)=>{const dx=Math.sin(ang),dy=Math.cos(ang),px=dy,py=-dx; /* a combination wrench hanging from its ring: ring end on top, a shaft, the open jaw at the bottom */
  const ring=(cx,cy,r,hole)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d<=r+.3&&d>hole)pgSt(M,Math.round(cx+i),Math.round(cy+j),(i)/r);}};
  ring(x,y+3,3.2,1.3);for(let q=5;q<len-4;q++)for(let w=-1;w<=1;w++)pgSt(M,Math.round(x+dx*q+px*w),Math.round(y+dy*q+py*w),w);
  const ex=x+dx*(len-2),ey=y+dy*(len-2);for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const d=Math.hypot(i,j),al=i*dx+j*dy,pp=i*px+j*py;if(d<=3.6&&!(al>.2&&Math.abs(pp)<1.3))pgSt(M,Math.round(ex+i),Math.round(ey+j),pp/3);}},
 pgTool=(M,k,x,y)=>{const R=(x0,y0,w,h,f)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const c=f(i,j,w,h);if(c)M.set((x0+i)+','+(y0+j),c);}};
  if(k==='hm'){R(x-7,y,15,5,(i,j,w)=>i<3&&j>2?0:i===0&&j>1?0:j===0?PGC.s1:j<3?PGC.s2:PGC.s3);R(x-1,y+5,3,17,(i,j)=>j>11?(i===0?PGC.r1:i===1?PGC.r2:PGC.r3):(i===0?PGC.w1:i===1?PGC.w2:PGC.w3));}
  else if(k==='sd'){R(x-2,y,5,9,(i,j)=>j===0||j===8?PGC.r3:i===0?PGC.r1:i===4?PGC.r3:(j%3===1&&i===2)?PGC.r3:PGC.r2);R(x-1,y+9,3,2,(i)=>i?PGC.s3:PGC.s1);R(x,y+11,1,11,(i,j)=>j===10?PGC.s3:PGC.s2);M.set((x+1)+','+(y+12),PGC.s3);}
  else if(k==='pl'){for(let q=0;q<12;q++){const o=Math.round(q*.35);for(const s of[-1,1]){M.set((x+s*(1+o))+','+(y+q),q<1?PGC.r1:PGC.r2);M.set((x+s*(2+o))+','+(y+q),PGC.r3);}}R(x-2,y+12,5,3,(i,j)=>i===2&&j===1?PGC.s3:PGC.s2);for(let q=0;q<7;q++)for(const s of[-1,1])M.set((x+s*(q<3?1:0))+','+(y+15+q),s<0?PGC.s1:PGC.s3);}
  else if(k==='sw'){R(x,y,7,9,(i,j)=>(i>1&&i<5&&j>2&&j<6)?0:i===0||j===0?PGC.w1:i===6||j===8?PGC.w3:PGC.w2);R(x+7,y+1,24,7,(i,j,w)=>j>6-Math.floor(i/8)?0:j===6-Math.floor(i/8)&&i%2?0:j===0?PGC.s1:j<3?PGC.s2:PGC.s3);}
  else if(k==='tp'){bnDisc(M,x,y+5,5.2,(i,j,d)=>d<1.6?PGC.K:d>4.4?PGC.y3:i+j<-2?PGC.y1:PGC.y2);R(x+5,y+9,4,2,(i,j)=>j?PGC.s3:PGC.y1);}
  else if(k==='lv'){R(x-16,y,33,5,(i,j,w,h)=>(i>14&&i<18&&j>0&&j<4)?(j===2&&i===16?'#e8fff0':'#8ae8a8'):j===0?PGC.y1:j===4?PGC.y3:PGC.y2);for(const a of[-16,16])R(x+a-(a>0?1:0),y,2,5,(i,j)=>j===0?PGC.s1:PGC.s3);}
  else if(k==='ml'){R(x-5,y,11,6,(i,j)=>j===0||i===0?PGC.w1:j===5||i===10?PGC.w3:PGC.w2);R(x-1,y+6,3,15,(i)=>i===0?PGC.w1:i===1?PGC.w2:PGC.w3);}};
BGF.pegs=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'pegs',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#a8703e'],[-60,'#b47c48'],[-10,'#bc8650'],[0,'#c08a52'],[1,'#6a4228'],[60,'#4a2e1a'],[100,'#3a2214']],(i,j)=>j<-4&&(i*3+j*7)%17===0?[1,[176,118,66]]:0); /* hardboard grain */
  const Ho=new Map();for(let i=0;i<nx;i++)for(let j=-A;j<-5;j++)if(i%6===3&&(((j%6)+6)%6)===3){Ho.set(i+','+j,'#4a2c16');Ho.set((i+1)+','+j,'#6a4224');Ho.set(i+','+(j+1),'#d6a470');Ho.set((i+1)+','+(j+1),'#cc985e');}bgLay(g,A,Ho);
  /* tools: hook, a dithered shadow two cells down-right, then the tool, outlined */
  const hang=[['w',.05,-90,16],['w',.12,-90,20],['w',.2,-90,24],['hm',.32,-90],['sd',.44,-90],['sd',.51,-90],['sd',.58,-90],['pl',.7,-90],['tp',.85,-90],['sw',.03,-52],['ml',.42,-54],['pl',.56,-54],['sd',.86,-52],['lv',.3,-24]];
  hang.forEach(([k,f,y,len])=>{const x=ix(f),M=new Map();if(k==='w')pgWr(M,x,y,len,0);else pgTool(M,k,x,y);const S=new Map();M.forEach((v,key)=>{const[i,j]=key.split(',').map(Number);if(bnD(i+2,j+2,.5))S.set((i+2)+','+(j+2),'#8a5a32');});bgLay(g,A,S);
   const Hk=new Map([[x+','+(y-1),'#c8ccd6'],[x+','+(y-2),'#c8ccd6'],[(x-1)+','+(y-2),'#8a8e9a']]);bgLay(g,A,Hk);bgLay(g,A,M,PGC.K);});
  const hx=ix(.7);bgLay(g,A,new Map([[hx+','+(-55),'#c8ccd6'],[hx+','+(-56),'#c8ccd6'],[(hx-1)+','+(-56),'#8a8e9a']]));
  /* the bench and the vise */
  const Bn=new Map();for(let i=0;i<nx;i++)for(let j=-4;j<=0;j++)Bn.set(i+','+j,j===-4?'#d8a868':j<-1?((i+j*3)%11===0?'#8a5a30':'#b07e48'):'#7a4e2a');
  bnS(Bn,ix(.86)-6,-12,['KKKKKKKKKKKK','KMMMMMMMMMmK','KMmMMMMmMMmK','KKKKMMMMKKKK','...KMMMMK...','...KMmmMK...','KKKKKKKKKKKK'],{K:'#1a1a22',M:'#4a7a5a',m:'#2e5a3e'});
  bgLay(g,A,Bn,'#2a1a12');});
 const{ix}=G,hx=ix(.7),p=RMO?9:T%9,sq=[2,-2,1,-1,0],q=p<2.5?sq[Math.floor(p*2)]:0;
 const e=bnImg('pgw'+q,G.Q,M=>{pgWr(M,0,0,22,q*.16);const S=new Map();M.forEach((v,key)=>{const[i,j]=key.split(',').map(Number);if(!M.has((i+2)+','+(j+2))&&bnD(i+2,j+2,.5))S.set((i+2)+','+(j+2),'#8a5a32');});const O=new Map();M.forEach((v,k)=>{const[i,j]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!M.has((i+a)+','+(j+b)))O.set((i+a)+','+(j+b),PGC.K);});S.forEach((v,k)=>{if(!O.has(k))M.set(k,v);});O.forEach((v,k)=>M.set(k,v));});
 bnPut(c,G,e,hx,-54);
 /* the lamp and the moth */
 bgSp(c,G,ix(.94)-4,-104,['...K....','...K....','..KKK...','.KYYYK..','KYYYYYK.','KKKKKKK.'],{K:'#2a2a32',Y:'#fff0a0'},0);
 if(!RMO){const a=T*2.2,mx=ix(.94)+Math.round(Math.cos(a)*6),my=-94+Math.round(Math.sin(a)*3);bgPx(c,G,mx,my,'#e8dcc8');bgPx(c,G,mx+(Math.floor(T*10)%2?1:-1),my,'#c8b8a0');}};
