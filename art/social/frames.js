/* Overripe profile frames, batch 2 (18 Dec 2026). Five frames in the FMD format of app.js (v1.175.3): W x H cells, the picture's 18x18 box at X0..X0+17, Y0..Y0+17,
   F frames played at 8 fps, d(px,f) draws frame f with px(x,y,colour). Wiring: paste FMK above FMD and the five entries into FMD (NOTES.md). */
const FMK={
 K:'#2a1a3a',TAU:Math.PI*2,
 h:(a,b)=>{const v=Math.sin(a*91.3+b*217.9)*43758.5453;return v-Math.floor(v);},
 /* signed distance from the picture's 18x18 box with corner radius R: 0 on the picture's edge, the band is 0 to 3 */
 rr:(X0,Y0,R)=>{const CX=X0+9,CY=Y0+9;return(x,y)=>{const qx=Math.abs(x+.5-CX)-9+R,qy=Math.abs(y+.5-CY)-9+R;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-R;};},
 /* where on the loop a cell is, 0 to 1 clockwise from the top centre */
 ang:(X0,Y0)=>{const CX=X0+9,CY=Y0+9;return(x,y)=>(Math.atan2(y+.5-CY,x+.5-CX)/(Math.PI*2)+1.25)%1;},
 /* light from the upper left: 1 lit, -1 shade */
 lit:(X0,Y0)=>{const CX=X0+9,CY=Y0+9;return(x,y)=>-Math.cos(Math.atan2(y+.5-CY,x+.5-CX)-Math.PI/4);},
 /* a set of cells with its own outline */
 set(){const S=new Map();return{S,add(x,y,c){S.set(Math.round(x)+','+Math.round(y),c);},has(x,y){return S.has(x+','+y);},
   draw(px,ol){if(ol)for(const k of S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has((x+a)+','+(y+b)))px(x+a,y+b,ol);}
    for(const[k,c]of S){const[x,y]=k.split(',').map(Number);px(x,y,c);}}};},
 /* a letter sprite: rows of letters, L maps letter to colour, '.' empty */
 spr(px,x0,y0,rows,L,fl){rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[fl?r.length-1-x:x];if(ch!=='.'&&L[ch])px(x0+x,y0+y,L[ch]);}});}
};
const FMD2={
 /* Overgrowth: a wooden frame lit from the upper left (mitred corners, grain, a knot), a vine wrapped round it in a spiral with leaves that sway in turn,
    a sprout on top whose bud opens into a pink blossom and closes again, a cherry pair on the bottom right corner that bobs, a monarch fluttering over the top. 12 frames */
 vine:{W:34,H:43,X0:8,Y0:12,F:12,d(px,f){const{K,TAU,h}=FMK,X0=8,Y0=12,CX=X0+9,CY=Y0+9,t=f/12,sd=FMK.rr(X0,Y0,1.5),an=FMK.ang(X0,Y0),li=FMK.lit(X0,Y0),
   WD=['#f4d4a0','#d9a466','#b07a3e','#80522a','#55331a'],GR=['#d4f59a','#8fd45a','#4a9a32','#24622a'],PK=['#fff0f5','#ffb0c8','#ff6f9c','#c02a5c'],
   P=b=>b*80; /* the loop's length in cells, near enough */
  /* the band: two rows of plank, mitred at the corners, a dark line of grain broken in places, a knot on the left side; the inner bevel shaded the other way */
  for(let y=0;y<43;y++)for(let x=0;x<34;x++){const d=sd(x,y);if(d<=-1||d>3)continue;const b=an(x,y),l=li(x,y),ax=Math.abs(x+.5-CX),ay=Math.abs(y+.5-CY);
   if(d>2){px(x,y,K);continue;}
   let s=d>1?(l>.3?1:l<-.3?3:2):d>0?(l>.3?2:l<-.3?3:2):(l>.3?3:l<-.3?1:2);
   if(d>0&&d<=1&&h(Math.floor(P(b)/3),7)>.55)s=Math.min(4,s+1); /* grain on the inner plank */
   if(d>0&&Math.abs(ax-ay)<.6)s=4; /* the mitre joint */
   if(Math.abs(b-.78)<.018&&d>.2&&d<1.9)s=4; if(Math.abs(b-.78)<.008&&d>.8&&d<1.3)s=3; /* the knot */
   px(x,y,WD[s]);
   /* the vine: a strip two cells wide wrapped round the band every 10 cells, lit on its leading edge, a dark cell of shadow after it */
   const v=((P(b)+d*1.1)%10+10)%10;if(d>-.6){if(v<1)px(x,y,GR[1]);else if(v<2)px(x,y,GR[2]);else if(v<2.8)px(x,y,WD[4]);}}
  /* ivy leaves growing out of the band's edge, two a side, turned for each side, two sway poses in turn (the base cell sits on the band's outline) */
  const LA=['..k..','.kak.','kaabk','.kbk.','..k..'],LB=['...k.','..kak','.kabk','.kbk.','..k..'],
   rot=r=>{const H=r.length,W=r[0].length,o=[];for(let x=0;x<W;x++){let s='';for(let y=H-1;y>=0;y--)s+=r[y][x];o.push(s);}return o;},fl=r=>r.map(s=>s.split('').reverse().join(''));
  const leaf=(ax,ay,side,m,sw)=>{let g=sw?LB:LA;if(m)g=fl(g);for(let i=0;i<side;i++)g=rot(g);const o=[[-2,-4],[0,-2],[-2,0],[-4,-2]][side];FMK.spr(px,ax+o[0],ay+o[1],g,{k:K,a:GR[0],b:GR[2]});};
  [[X0+15,Y0-3,0,1],[X0+20,Y0+3,1,0],[X0+20,Y0+12,1,1],[X0+16,Y0+20,2,0],[X0+1,Y0+20,2,1],[X0-3,Y0+14,3,0],[X0-3,Y0+5,3,1]]
   .forEach(([x,y,sd2,m],k)=>leaf(x,y,sd2,m,(Math.floor(f/3)+k)%2));
  /* the sprout on top: a stem out of the band, a leaf either side, a bud that opens into a blossom and closes again */
  const op=[0,0,1,2,3,3,3,3,3,2,1,0][f],sx=CX-1,sw2=Math.floor(f/3)%2;
  for(let y=Y0-6;y<=Y0-3;y++){px(sx-1,y,K);px(sx,y,GR[1]);px(sx+1,y,K);}
  leaf(sx-1,Y0-5,3,1,sw2);leaf(sx+1,Y0-4,1,0,1-sw2);
  const Bd=[['.k.','kpk','kgk'],['.kk.','kpPk','kPpk','.kg.'],['.kkk.','kpypk','kPpPk','.kgk.'],['.k.k.','kpkpk','.kyk.','kpkpk','.k.k.']][op],
   by=op===3?Y0-10:op===0?Y0-9:Y0-10,bx=op>=2?sx-2:op===1?sx-1:sx-1;
  FMK.spr(px,bx,by,Bd,{k:K,p:PK[1],P:PK[2],y:'#ffd43b',g:GR[1]});
  /* the cherry pair on the bottom right corner, bobbing */
  {const bo=[0,0,0,1,1,1,0,0,0,1,1,1][f];FMK.spr(px,CX-7,Y0+18+bo,['.......kkk....','......kgak....','.....kk.k.....','....k....k....','..kkk....kkk..','.kwrrk..kwrrk.','kwrrrRkkwrrrRk','krrrRRkkrrrRRk','kRrRRZkkRrRRZk','.kRRZk..kRRZk.','..kkk....kkk..'],{k:K,g:GR[0],a:GR[2],w:'#ffb3b3',r:'#e63946',R:'#a3202c',Z:'#6d1424'});}
  /* a monarch flutters in a little loop round the top left corner, wings open and shut */
  {const a=t*TAU,bx=Math.round(X0+2+Math.cos(a)*3)-5,by=Math.round(Y0-10+Math.sin(a)*1.5),L={k:K,o:'#ffa940',O:'#c25400',w:'#ffffff'};
   FMK.spr(px,bx,by,f%2===0?['...k...k...','....k.k....','.kkk.k.kkk.','kwook.koowk','koOOkkkOOok','.kOkk.kkOk.','..kk...kk..']:['....k.k....','.....k.....','....kkk....','....kok....','....kOk....','....kOk....','.....k.....'],L);}
 }},
 /* Rind Royale: the band is a watermelon rind (red flesh with black seeds over the picture's margin, a pale rind, then two rows of striped green skin lit from the upper left),
    a glint runs round the skin; a gold crown sits on top with a ruby either side and an emerald in the middle, a shine sweeps across it and its orb twinkles;
    a drop of juice swells under the band and falls. 12 frames */
 rind:{W:30,H:46,X0:6,Y0:16,F:12,d(px,f){const{K,TAU,h}=FMK,X0=6,Y0=16,CX=X0+9,CY=Y0+9,t=f/12,sd=FMK.rr(X0,Y0,3),an=FMK.ang(X0,Y0),li=FMK.lit(X0,Y0),
   SK=['#9ff07a','#4fbf3a','#2a8a2a','#175a22'],RD=['#ff8a9a','#ff4d6a','#d42a4a','#8f1630'],RN=['#f6ffe0','#d6f0a8','#a8d080'];
  for(let y=0;y<46;y++)for(let x=0;x<30;x++){const d=sd(x,y);if(d<=-1||d>4)continue;const b=an(x,y),l=li(x,y),p=b*92;
   if(d>3){px(x,y,K);continue;}
   if(d>1){const st=((p%5)+5)%5<2,gl=Math.abs(((b-t)%1+1)%1-.5)>.486; /* wavy stripes, the glint */
    px(x,y,gl&&d>2?'#ffffff':st?(l>.3?SK[2]:SK[3]):(l>.3?SK[0]:l<-.3?SK[2]:SK[1]));continue;}
   if(d>0){px(x,y,l>.2?RN[0]:l<-.4?RN[2]:RN[1]);continue;}
   /* the flesh, shaded the other way, a seed every 7 cells with a lit cell beside it */
   const sp=((p%7)+7)%7;px(x,y,sp<1?K:l>.3?RD[3]:l<-.3?RD[1]:RD[2]);}
  /* the crown: three spikes with gold orbs, a band with a ruby either side and an emerald in the middle, a shine sweeping left to right */
  const CR=['.......k.......','......kwk......','..k...kyk...k..','.kwk..kyk..kwk.','.kyk.kyyyk.kyk.','.kyykkyyykkyGk.','.kyyyyyyyyyyGk.','kYYYyyyyyyyyGGk','kyrRyyfeEyyrRGk','kyRZyyEEEyyRZGk','kGGGGGGGGGGGGDk','.kkkkkkkkkkkkk.'],
   sh=f*1.5-2,G={k:K,w:'#ffffff',Y:'#fff4c2',y:'#ffd43b',G:'#e09600',D:'#8a5a00',r:'#ffb3b3',R:'#e63946',Z:'#8f1630',f:'#d4ffe0',e:'#5ee08a',E:'#1f8a4a'};
  CR.forEach((r,y)=>{for(let x=0;x<15;x++){const c=r[x];if(c==='.')continue;let col=G[c];if((c==='y'||c==='G'||c==='Y')&&Math.abs(x+y*.35-sh)<.9)col=G.Y;px(CX-8+x,Y0-15+y,col);}});
  if(f>=4&&f<=7){const s2=f===5||f===6?2:1,ox=CX+4,oy=Y0-13;px(ox,oy,'#ffffff');for(let i=1;i<=s2;i++){const c=i===2?'#ffd43b':'#fff4c2';px(ox-i,oy,c);px(ox+i,oy,c);px(ox,oy-i,c);px(ox,oy+i,c);}}
  /* the juice drop: swells under the bottom band, falls, splashes */
  const jx=CX+3,jy=Y0+21,J=RD;
  if(f<5)FMK.spr(px,jx-1,jy,[['.k.','kak','.k.'],['.k.','kak','.k.'],['.k.','kak','kbk','.k.'],['.k.','kak','kak','kbk','.k.'],['.k.','kak','kab','kbk','.k.']][f],{k:K,a:J[1],b:J[2]});
  else if(f<7)FMK.spr(px,jx-1,jy+(f-4)*2,['.k.','kak','kab','.k.'],{k:K,a:J[0],b:J[2]});
  else if(f===7)px(jx,jy+6,J[2]);
 }},
 /* Hellfire: a charred iron frame with cracks of cursed fire that pulse in turn round the loop, a crown of purple hellfire on top (five tongues that rise and fall
    on their own beats, bits of flame breaking off and rising), two curled ivory horns on the top corners and a skull on the bottom whose eyes burn. 12 frames */
 hell:{W:32,H:44,X0:7,Y0:16,F:12,d(px,f){const{K,TAU,h}=FMK,X0=7,Y0=16,CX=X0+9,t=f/12,sd=FMK.rr(X0,Y0,2),an=FMK.ang(X0,Y0),li=FMK.lit(X0,Y0),
   IR=['#6e6088','#4a3c62','#2e2342','#1a1229'],FI=['#fff0ff','#e4b8ff','#b070ff','#7a2fd0','#4a1490','#2a0a3d'];
  /* the band: charred iron lit from the upper left, flecks of soot, six cracks that glow in turn */
  const CRK=[.07,.22,.39,.56,.72,.89];
  for(let y=0;y<44;y++)for(let x=0;x<32;x++){const d=sd(x,y);if(d<=-1||d>3)continue;const b=an(x,y),l=li(x,y);
   if(d>2){px(x,y,K);continue;}
   let s=d>1?(l>.3?0:l<-.3?2:1):d>0?(l>.3?1:l<-.3?3:2):(l>.3?3:l<-.3?1:2);if(d>0&&h(Math.floor(b*80),Math.floor(d))>.85)s=Math.min(3,s+1);px(x,y,IR[s]);
   CRK.forEach((c,i)=>{const o=(b-c)*80,z=d>1?1:d>0?0:-1;if(Math.abs(o-z)<.5){const g=.5+.5*Math.sin(TAU*(t-i/6));px(x,y,g>.7?FI[1]:g>.35?FI[2]:FI[3]);}});}
  /* the fire: one shape made of five tongues on a bed of flame, shaded from the edge in (dark purple rim, violet, lilac, a white heart low down), with its own dark outline */
  const base=Y0-4,T=[[X0+1,5,.0],[X0+5,7,.35],[X0+9,9,.7],[X0+13,7,.15],[X0+17,5,.55]],tip=[];
  const fire=(x,y)=>{const u=base-y;if(u<0)return y<=base+1;if(u<=1&&x>=X0-1&&x<=X0+18)return 1;
   for(let k=0;k<5;k++){const[c,m,p]=T[k],H=m+1.6*Math.sin(TAU*(t*2+p))+.8*Math.sin(TAU*(t+p*1.7)),q=u/H;if(q>1)continue;
    const w=1.9*Math.pow(1-q,.8)+.3,cx=c+Math.sin(TAU*(t+k*.2))*q*q*1.6;if(Math.abs(x+.5-cx)<=w)return 1;}return 0;};
  const S=FMK.set();for(let y=2;y<=base;y++)for(let x=X0-2;x<=X0+19;x++)if(fire(x,y))S.add(x,y,0);
  /* bits that break off the tips and rise for three frames */
  for(let k=0;k<5;k++){const a=(f+k*5)%6;if(a>2)continue;const[c,m]=T[k],y=base-Math.round(m+2+a*1.5),x=Math.round(c+(k-2)*.3*a);if(y<2)continue;S.add(x,y,0);if(a<2)S.add(x,y+1,0);}
  const isF=(x,y)=>S.has(x,y)||y>base&&x>=X0-1&&x<=X0+18;
  for(const k of S.S.keys()){const[x,y]=k.split(',').map(Number);let e=3;
   for(let r=2;r>=1;r--)for(const[a,c]of[[r,0],[-r,0],[0,r],[0,-r]])if(!isF(x+a,y+c))e=Math.min(e,r);
   const u=base-y;S.S.set(k,e===1?FI[3]:e===2?FI[2]:u>=1&&u<=3&&Math.abs(x+.5-CX)<2.5?FI[0]:FI[1]);}
  for(const k of S.S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,c]of[[1,0],[-1,0],[0,-1]])if(!S.has(x+a,y+c)&&(y+c<=base))px(x+a,y+c,FI[5]);}
  for(const[k,c]of S.S){const[x,y]=k.split(',').map(Number);px(x,y,c);}
  /* two embers drifting up */
  for(let k=0;k<3;k++){const u=(t*2+k/3)%1,x=Math.round(X0+3+k*6+Math.sin(TAU*(u+k*.3))*1.5),y=Math.round(base-11-u*3);if(y>=1)px(x,y,u<.5?FI[1]:FI[3]);}
  /* curled horns on the top corners: ivory, lit on the outside, darker at the root */
  const HN=['.kk....','kwak...','kwak...','.kwak..','.kwaak.','..kwaak','..kaabk','...kbbk','....kk.'],HL={k:K,w:'#fffaf0',a:'#e8dcc8',b:'#a89a86'};
  FMK.spr(px,X0-4,Y0-11,HN,HL);FMK.spr(px,X0+15,Y0-11,HN,HL,1);
  /* the skull on the bottom, eyes burning */
  const e=[FI[0],FI[1],FI[2],FI[1]][f%4],SK={k:K,w:'#efe6d6',W:'#c4b8a6',E:e,e:FI[3],T:'#ffffff'};
  FMK.spr(px,CX-5,Y0+18,['..kkkkk..','.kwwwwwk.','kwwwwwwWk','kwEekEewk','kweekeeWk','.kwWkWwk.','..kwwwk..','..kTkTk..','...kkk...'],SK);
 }},
 /* Cold Snap: a frame cut from ice (lit from the upper left, facets, a glint that sweeps across it), a cap of snow on top that droops over the corners with
    two sparkles that twinkle in turn, icicles hanging off the bottom with a drop that forms on the longest and falls, snowflakes drifting down both sides. 12 frames */
 frost:{W:32,H:44,X0:7,Y0:10,F:12,d(px,f){const{K,TAU,h}=FMK,X0=7,Y0=10,CX=X0+9,t=f/12,sd=FMK.rr(X0,Y0,2.5),an=FMK.ang(X0,Y0),li=FMK.lit(X0,Y0),
   IC=['#ffffff','#d8f3ff','#a6dcf5','#6db7e0','#3a7fb4','#24507e'],SN=['#ffffff','#eef8ff','#c8e6f8','#93c6e6'];
  /* the band: ice lit from the upper left, darker on the inner bevel, faint diagonal facets, a glint sweeping across in frames 0 to 6 */
  const gl=f<7?f*7-6:-99;
  for(let y=0;y<44;y++)for(let x=0;x<32;x++){const d=sd(x,y);if(d<=-1||d>3)continue;const l=li(x,y);
   if(d>2){px(x,y,K);continue;}
   let s=d>1?(l>.3?1:l<-.3?3:2):d>0?(l>.3?2:l<-.3?4:3):(l>.3?4:l<-.3?2:3);
   if(d>0&&((x+y)%9===0||(x+y)%9===1&&l>.2))s=Math.max(0,s-1);
   const g=x-X0+(y-Y0)-gl;if(d>-.2&&g>=0&&g<2)s=g<1?0:Math.max(0,s-2);
   px(x,y,IC[s]);}
  /* the snow cap: a lumpy slab sitting on the top edge, overhanging both corners and rounded down over them, three drips hanging over the band's top face,
     white on top, shading to blue underneath */
  const L0=X0-4,HG=[1,2,3,3,3,2,2,3,4,4,4,3,3,2,2,3,3,4,4,4,3,3,3,2,2,1],DR=[2,1,0,0,0,0,1,2,1,0,0,0,0,0,0,0,0,0,0,1,2,2,1,0,1,2],S=FMK.set();
  HG.forEach((g,i)=>{const x=L0+i,t0=Y0-4-g,b0=Y0-3+DR[i];for(let y=t0;y<=b0;y++){const e=y-t0,r=b0-y,dip=i>0&&i<25&&g<HG[i-1]&&g<HG[i+1];
   S.add(x,y,r===0?SN[3]:r===1&&DR[i]>1?SN[2]:e===0?(dip?SN[1]:SN[0]):e===1?SN[0]:SN[1]);}});
  for(const k of S.S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has(x+a,y+c)&&(sd(x+a,y+c)>3||c===1&&DR[x-L0]>0))px(x+a,y+c,K);}
  for(const[k,c]of S.S){const[x,y]=k.split(',').map(Number);px(x,y,c);}
  /* two sparkles on the snow, twinkling in turn */
  const sp=(x,y,a)=>{if(a===1){px(x,y,'#fff');return;}px(x,y,'#fff');px(x-1,y,IC[1]);px(x+1,y,IC[1]);px(x,y-1,IC[1]);px(x,y+1,IC[1]);if(a===2){px(x-2,y,IC[2]);px(x+2,y,IC[2]);px(x,y-2,IC[2]);}};
  const a1=[1,2,3,2,1,0,0,0,0,0,0,0][f],a2=[0,0,0,0,0,0,1,2,3,2,1,0][f];
  if(a1)sp(X0+2,Y0-7,a1===3?2:a1===2?3:1);if(a2)sp(X0+14,Y0-7,a2===3?2:a2===2?3:1);
  /* icicles off the bottom: wide at the root, a white streak down the lit side */
  const ICL=[[X0+2,4],[X0+6,6],[X0+11,3],[X0+15,5]],bot=Y0+20,I=FMK.set();
  for(const[x,L]of ICL)for(let u=0;u<L;u++){if(u<Math.ceil(L*.45)){I.add(x-1,bot+u,IC[u?1:2]);I.add(x,bot+u,IC[2]);I.add(x+1,bot+u,IC[4]);}else I.add(x,bot+u,u===L-1?IC[3]:IC[1]);}
  for(const k of I.S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,c]of[[1,0],[-1,0],[0,1]])if(!I.has(x+a,y+c)&&sd(x+a,y+c)>2.5)px(x+a,y+c,K);}
  for(const[k,c]of I.S){const[x,y]=k.split(',').map(Number);px(x,y,c);}
  /* the drop on the longest icicle: swells at the tip, falls, gone */
  const dx=X0+6,dt=bot+6;
  if(f>=3&&f<=6){px(dx,dt,IC[f<5?2:1]);if(f>=5){px(dx,dt+1,IC[1]);px(dx-1,dt+1,K);px(dx+1,dt+1,K);px(dx,dt+2,K);}else px(dx,dt+1,K);}
  else if(f>=7&&f<=8){const y=dt+(f-6)*2;px(dx,y,IC[0]);px(dx,y+1,IC[2]);px(dx,y-1,K);px(dx-1,y,K);px(dx+1,y,K);px(dx-1,y+1,K);px(dx+1,y+1,K);px(dx,y+2,K);}
  /* snowflakes drifting down both sides, each a twelve-cell fall that loops, a dot at each end and a cross in the middle */
  const FL=[[2,Y0-1,0],[2,Y0+15,.5],[29,Y0+4,.3],[29,Y0+19,.8]];
  FL.forEach(([x0,y0,p],k)=>{const u=(t+p)%1,y=y0+Math.floor(u*12),x=x0;if(y<1||y>42)return;
   if(u<.17||u>.83)px(x,y,u<.17?IC[2]:IC[1]);else{px(x,y,'#fff');px(x-1,y,IC[1]);px(x+1,y,IC[1]);px(x,y-1,IC[1]);px(x,y+1,IC[1]);}});
 }},
 /* Kraken's Grip: a brass porthole frame with rivets, a purple tentacle that comes up from behind the bottom left corner, wraps along the bottom and up the right side
    with a ripple running down it, and curls its tip over the top right corner; a smaller tip peeks over the top left and waves; bubbles rise up the left side. 12 frames */
 krak:{W:36,H:42,X0:8,Y0:12,F:12,d(px,f){const{K,TAU,h}=FMK,X0=8,Y0=12,CX=X0+9,CY=Y0+9,t=f/12,R=5,sd=FMK.rr(X0,Y0,R),li=FMK.lit(X0,Y0),
   BR=['#fff1b0','#f2c94c','#c8952a','#8a5a1a','#5a3510'],TE=['#efc6ff','#c88ae8','#9a52cc','#64289a'],SU=['#ffe0f0','#e8a0c8'];
  /* a point on the loop at fraction u (0 the top centre, clockwise), d cells out from the picture's edge */
  const pt=(u,d)=>{const a=9+d,r=R+d,sl=9-R,A=Math.PI/2*r,L=8*sl+4*A;let q=((u%1)+1)%1*L;const seg=[[sl,0],[A,1],[2*sl,2],[A,3],[2*sl,4],[A,5],[2*sl,6],[A,7],[sl,8]];
   for(const[l,i]of seg){if(q<=l||i===8){const f=l?q/l:0;let x,y;
    if(i===0){x=f*sl;y=-a;}else if(i===8){x=-sl+f*sl;y=-a;}else if(i%2===0){const k=i/2;const v=-sl+f*2*sl;[x,y]=[[a,v],[-v,a],[-a,-v]][k-1];}
    else{const c=[[sl,-sl],[sl,sl],[-sl,sl],[-sl,-sl]][(i-1)/2],th=-Math.PI/2+(i-1)/2*Math.PI/2+f*Math.PI/2;x=c[0]+r*Math.cos(th);y=c[1]+r*Math.sin(th);}
    return[CX+x,CY+y];}q-=l;}};
  /* the small tip over the top left, drawn first so the band hides its root: rises, hooks, sinks back */
  const TP=[null,["..kk..",".kbbk.",".kbck.",".kbck."],["..kk..",".kbbk.",".kbcbk","..kkbk","..kbck","..kbck"],[".kkk..","kbbbk.","kbkcbk",".k.kbk","...kbk","...kbk","..kbck","..kbck"]][[0,1,2,3,3,3,3,2,1,0,0,0][f]];
  if(TP)FMK.spr(px,X0+1,Y0-TP.length,TP,{k:K,a:TE[0],b:TE[1],c:TE[2]});
  /* the band: brass lit from the upper left, a dark inner bevel, a rivet every twelfth of the loop */
  for(let y=0;y<42;y++)for(let x=0;x<36;x++){const d=sd(x,y);if(d<=-1||d>3)continue;const l=li(x,y);
   if(d>2){px(x,y,K);continue;}
   px(x,y,BR[d>1?(l>.3?1:l<-.3?3:2):d>0?(l>.3?2:l<-.3?3:2):(l>.3?4:l<-.3?2:3)]);}
  for(let k=0;k<12;k++){const[x,y]=pt(k/12+1/24,1.3).map(Math.floor);px(x,y,BR[0]);px(x+1,y+1,BR[4]);}
  /* the arm: samples along a path lying on the band (the bottom and the right side), fat at the root where it comes up out of the deep past the bottom left corner,
     a bulge running along it; each cell takes the nearest sample in reach, shaded across the arm (light on the outer side, dark on the inner) */
  const SM=[];
  for(let i=0;i<=110;i++){const s=i/110,u=.655-s*.455,d=1.5+(s<.12?Math.pow((.12-s)/.12,1.4)*1.3:0)+(s>.82?(s-.82)/.18*1.2:0),w=(2.1*(1-s)+1.55)*(1+.22*Math.sin(TAU*(s*2.5-t)));
   const[x,y]=pt(u,d);SM.push([x,y,w,s]);}
  const S=FMK.set();
  for(let y=0;y<42;y++)for(let x=0;x<36;x++){if(sd(x,y)<-.5)continue;let best=null,bd=9;for(const sm of SM){const dd=Math.hypot(x+.5-sm[0],y+.5-sm[1]);if(dd<sm[2]&&dd<bd){bd=dd;best=sm;}}
   if(!best)continue;const ox=x+.5-CX,oy=y+.5-CY,sv=((x+.5-best[0])*ox+(y+.5-best[1])*oy)/(Math.hypot(ox,oy)||1)/best[2];
   S.add(x,y,best[3]<.06?(sv>.3?TE[2]:TE[3]):sv>.74?TE[0]:sv<-.5?TE[3]:sv<-.05?TE[2]:TE[1]);}
  /* suckers: a row of pale dots along the inner half, bigger near the root */
  for(let i=12;i<104;i+=9){const sm=SM[i],ox=sm[0]-CX,oy=sm[1]-CY,n=Math.hypot(ox,oy),r=sm[2]*.42,x=Math.floor(sm[0]-ox/n*r),y=Math.floor(sm[1]-oy/n*r);
   if(S.has(x,y)){S.add(x,y,SU[0]);if(i<50){const nx=Math.abs(ox)>Math.abs(oy)?0:1;if(S.has(x+nx,y+1-nx))S.add(x+nx,y+1-nx,SU[1]);}}}
  /* the tip leaves the band above the right side and curls over the top right corner: tight, easing open, tight again */
  const CU=[["..kkkk..",".kbbbbk.","kbckkcbk","kbk..kbk","kck.kbk.","kbck.kk.",".kbck...",".kbbck..","..kbbck."],
   ["...kkk..","..kbbbk.",".kbckcbk",".kbk.kbk",".kck..kk","kbck....","kbck....",".kbck...","..kbbck."],
   ["........","..kkkk..",".kbbbbk.","kbckkcbk","kbk.kbk.","kcbk.k..",".kbck...",".kbbck..","..kbbck."]][[0,0,0,2,2,1,1,1,2,2,0,0][f]];
  const CL={k:K,a:TE[0],b:TE[1],c:TE[2],d:TE[3]},[ex,ey]=pt(.2,2.7);
  for(const k of S.S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has(x+a,y+c)&&sd(x+a,y+c)>-.5)px(x+a,y+c,K);}
  for(const[k,c]of S.S){const[x,y]=k.split(',').map(Number);px(x,y,c);}
  CU.forEach((r,y)=>{for(let x=0;x<8;x++){const c=r[7-x],X=Math.floor(ex)-2+x,Y=Math.floor(ey)-8+y;if(c!=='.'&&sd(X,Y)>-.5)px(X,Y,CL[c]);}});
  /* bubbles rising up the left side, wobbling, each popping at the top */
  for(let k=0;k<3;k++){const u=(t+k/3)%1,y=Math.round(Y0+16-u*15),x=X0-6+(Math.sin(TAU*(u*1.5+k*.4))>0?1:0),big=k!==1;
   if(u>.92){px(x,y,'#bff0ff');px(x-1,y-1,'#bff0ff');px(x+1,y-1,'#bff0ff');continue;}
   if(big){px(x,y-1,K);px(x+1,y-1,K);px(x-1,y,K);px(x+2,y,K);px(x-1,y+1,K);px(x+2,y+1,K);px(x,y+2,K);px(x+1,y+2,K);px(x,y,'#ffffff');px(x+1,y,'#7fd8ff');px(x,y+1,'#7fd8ff');px(x+1,y+1,'#4aa8e0');}
   else{px(x,y,'#bff0ff');px(x,y-1,K);px(x-1,y,K);px(x+1,y,K);px(x,y+1,K);}}
 }}
};
if(typeof module!=='undefined')module.exports={FMK,FMD2};
