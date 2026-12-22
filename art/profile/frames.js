/* Overripe profile frames, batch 3 (22 Dec 2026). FMD3 entries in the FMD format of app.js (v1.175.3): W x H cells, the picture's 18x18 box at X0..X0+17, Y0..Y0+17,
   F frames played at 8 fps (fmE: 125 ms a frame), d(px,f) draws frame f with px(x,y,'#rrggbb'). n is the display name for COS.fm. Needs PFA (kit.js). NOTES.md says how to wire them in.
   Every band is the usual 3 cells round the picture with a dark outline both sides; the inner outline sits on the picture's 1-cell margin, like Fusion II. */
const FMP=(W,H,X0,Y0,F,n,fn)=>({W,H,X0,Y0,F,n,d(px,f){const s=PFA.S(W,H),cx=X0+9,cy=Y0+9,{box,D}=PFA,
  G={cx,cy,X0,Y0,X1:X0+17,Y1:Y0+17,
   band:(R=2,w=3)=>D(box(cx,cy,9+w,9+w,R+w),box(cx,cy,9,9,R)),
   /* a point on the square path d cells out from the picture's edge, u 0 to 1 clockwise from the top centre */
   P:(u,d)=>{const h=9+d,L=8*h;let q=((u%1)+1)%1*L;if(q<h)return[cx+q,cy-h];q-=h;if(q<2*h)return[cx+h,cy-h+q];q-=2*h;if(q<2*h)return[cx+h-q,cy+h];q-=2*h;if(q<2*h)return[cx-h,cy+h-q];q-=2*h;return[cx-h+q,cy-h];},
   /* 0 to 1 clockwise from the top centre, for a cell */
   ang:(x,y)=>(Math.atan2(y-cy,x-cx)/PFA.TAU+1.25)%1};
  fn(s,f,f/F,G);for(let y=Y0+1;y<Y0+17;y++)for(let x=X0+1;x<X0+17;x++)s.e(x,y); /* nothing covers the picture inside its 1-cell margin */
  s.out(px);}});
const FMD3={
 /* Jackpot (Slot Machine, Scratch Card, High Roller): a gold band ringed with marquee bulbs chasing round it; on top a slot machine spins its three reels,
    they stop one by one on 7-7-7 and the cabinet flashes; the lever is pulled as each spin starts; a little heap of coins below glints */
 jack:FMP(32,42,7,16,12,'Jackpot',(s,f0,t,G)=>{const{box,circ,seg,U,R}=PFA,K=PFA.K,{cx,cy}=G,f=(f0+8)%12,win=f>=8;
  s.fill(G.band(2),R.gold,{r:2});
  for(let i=0;i<24;i++){const[x,y]=G.P(i/24,1.5),on=(i+f0)%3===0;s.p(x,y,on?'#ffffff':'#c25400');if(on&&win)s.p(x,y,'#fff8d0');}
  /* the cabinet */
  s.fill(box(cx,8.2,10.5,6.6,2),win&&f%2?['#ffb3b8','#ff5a64','#e63946','#a3202c','#5e0f1a']:R.red,{r:2});
  s.fill(box(cx,1.6,6,1.3,.6),R.gold,{r:1});for(let i=0;i<5;i++)s.p(cx-4+i*2,1.6,(i+f0)%2?'#fff8d0':'#e09600');
  const SY={7:['#####','...#.','..#..','.#...','.#...'],c:['...g.','..g.g','.g..g','rr.rr','rr.rr'],b:['..y..','.yyy.','.yyy.','yyyyy','..Y..']},
   PAL={'#':'#e63946',g:'#38862a',r:'#e63946',y:'#ffc61a',Y:'#9a5c00'},ORD=['7','c','b'],stop=[4,6,8];
  for(let k=0;k<3;k++){const wx=cx-7+k*6,wy=4.5;s.fill(box(wx+2.5,wy+3.5,2.6,3.6,.3),['#ffffff','#fff8ea','#fff2d8'],{ol:K,r:2});
   if(f>=stop[k])s.grid(SY[7],wx+.5,wy+1.5,PAL);
   else{const off=(f*3+k*2)%7;for(const[j,sym]of[[0,ORD[(f+k)%3]],[1,ORD[(f+k+1)%3]]]){const g=SY[sym],y0=wy+off-7*j;g.forEach((r,ri)=>{const yy=Math.round(y0+ri);if(yy>=wy+.5&&yy<=wy+6.5)for(let i=0;i<5;i++)if(r[i]!=='.')s.p(wx+.5+i,yy,'#c9c3d4');});}}}
  if(win&&f%2===0)for(const[x,y]of[[2,6],[28,13],[3,13]])s.twk(x,y,2);
  /* the lever: pulled down when a spin starts */
  const pull=f===0||f===1;/* f counts from the spin's start: frame 0 of the loop is the win */s.fill(seg(cx+11.5,11,cx+13,pull?9:4,.7),R.silver,{r:1});s.fill(circ(cx+13,pull?8.5:3.5,1.5),R.red,{r:1});
  /* coins below */
  for(const[x,y]of[[cx-3,39],[cx+3,39.4],[cx,38]])s.fill(PFA.ell(x,y,1.8,1.4),R.gold,{r:1});if(f0%4===1)s.p(cx-1,37,'#ffffff');
 }),

 /* Clockwork (Clockwork Jar, Metronome, Overdrive): a riveted brass band; a big gear on the top left corner turns and drives a small one on the top right,
    and a pendulum swings under the bottom edge */
 gear:FMP(34,44,8,12,12,'Clockwork',(s,f,t,G)=>{const{box,circ,seg,rot,U,D,R}=PFA,K=PFA.K,{cx,cy,X0,Y0}=G,BR=['#ffe9b0','#f0c060','#c8902a','#8a5a14','#4e3008'];
  const gearS=(gx,gy,r,n,a)=>{const T=[];for(let i=0;i<n;i++){const b=a+i*PFA.TAU/n;T.push(rot(box(gx+Math.cos(b)*r,gy+Math.sin(b)*r,1.3,1.2,.3),gx+Math.cos(b)*r,gy+Math.sin(b)*r,b));}return D(U(circ(gx,gy,r-.4),...T),circ(gx,gy,r*.3));};
  /* pendulum, behind the band */
  const pa=Math.sin(t*PFA.TAU)*.42,px0=cx,py0=Y0+20,bx=px0+Math.sin(pa)*9,by=py0+Math.cos(pa)*9;
  s.fill(seg(px0,py0,bx,by,.6),BR,{r:1});s.fill(circ(bx,by,2.4),BR,{sph:[bx,by,2.4]});s.p(bx-1,by-1,'#ffffff');
  s.fill(G.band(1.5),BR,{r:2});
  for(const u of[.125,.375,.625,.875,0,.25,.5,.75]){const[x,y]=G.P(u,1.5);s.p(x,y,'#4e3008');s.p(x-1,y-1,'#ffe9b0');}
  s.fill(gearS(X0-.5,Y0-.5,7,10,t*PFA.TAU/10),['#d8dde6','#b0b8c6','#8a93a6','#5f6678','#3a4050'],{r:2});
  s.fill(gearS(G.X1+2.5,Y0-2,4.6,7,-t*PFA.TAU/7*10/7+.2),BR,{r:2});
  s.fill(circ(X0-.5,Y0-.5,1.2),R.gold,{r:1});s.fill(circ(G.X1+2.5,Y0-2,.9),['#4e3008'],{ol:0,flat:0});
 }),

 /* Honeycomb (Busy Bee, Honey Pot, Pollen Count): a band of honeycomb cells with a straw skep on top; honey runs off the bottom edge in drips that swell and fall,
    and a bee flies a lap round the frame */
 hive:FMP(32,42,7,14,12,'Honeycomb',(s,f,t,G)=>{const{box,circ,ell,seg,I,U,R}=PFA,K=PFA.K,{cx,cy,Y1}=G,HN=['#fff4b0','#ffd84a','#f4b400','#c27c00','#7a4800'];
  /* drips under the band */
  for(const[x,ph]of[[cx-5,0],[cx+1,5],[cx+6,9]]){const k=(f+ph)%12,len=k<8?k*.55:4.4,y0=Y1+3;s.fill(U(seg(x,y0,x,y0+len,.9),circ(x,y0+len,k<8?1.2+k*.08:1.8)),HN,{r:1});
   if(k>=8){const dy=(k-8)*2.4;s.fill(circ(x,y0+6+dy,1.1),HN,{r:1});}}
  const B=s.fill(G.band(2),HN,{r:2});
  for(const[x,y]of B){const row=Math.floor(y/3),ox=(row%2)*2,edge=y%3===0||(x+ox)%4===0;if(edge)s.p(x,y,'#c27c00');else if((x+ox)%4===1&&y%3===1)s.p(x,y,'#fff4b0');}
  /* skep */
  for(let i=0;i<5;i++)s.fill(ell(cx,G.Y0-2.4-i*2.3,[8.6,8,6.8,5,2.8][i],1.7),['#f6d7a6','#e0a868','#c48a52','#8a5a2e'],{r:1});
  s.fill(PFA.I(ell(cx,G.Y0-2,2,2.4),box(cx,G.Y0-3,3,2.2)),['#2a1a10'],{ol:0,flat:0});
  /* the bee */
  const[bx0,by0]=G.P(t,5),bx=Math.round(bx0),by=Math.round(by0+Math.sin(t*PFA.TAU*6));
  const wu=f%2===0;s.fill(ell(bx-.5,by-2-(wu?1:0),1.4,1.6),['#ffffff','#e4f4ff','#bfe2ff'],{r:1,ol:'#5a6a8a'});
  s.fill(ell(bx,by,2.8,1.9),['#fff4b0','#ffd84a','#f4b400'],{r:1});for(const yy of[-1,0,1]){s.p(bx-1,by+yy,K);s.p(bx+1,by+yy,K);}s.fill(circ(bx+3,by,1.3),['#4a3a2a','#2a1a10'],{r:1});s.p(bx+3,by-1,'#ffffff');
 }),

 /* Event Horizon (Singularity, Black Hole): a black band with a violet glow on its inner edge; a black hole sits on top in its bright ring,
    sparks orbit the frame and stars spiral in from the corners */
 void:FMP(34,40,8,12,12,'Event Horizon',(s,f,t,G)=>{const{box,circ,ell,rot,D,I,R}=PFA,K=PFA.K,{cx,cy,Y0}=G,VI=['#ffffff','#e8d0ff','#b388eb','#6b3fb0','#3a1f66'];
  for(let k=0;k<4;k++){const u=((t+k/4)%1),a=k*PFA.TAU/4+PFA.TAU/8+u*2.2,r=21-u*13;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(u<.85)s.p(x,y,u<.5?'#ffffff':'#b388eb');}
  const B=s.fill(G.band(2.5),['#3a2a50','#241838','#160e24','#0c0816'],{r:2});
  for(const[x,y]of B){const d=PFA.box(cx,cy,9,9,2.5)(x+.5,y+.5);if(d<1)s.p(x,y,(x+y+f)%2?'#6b3fb0':'#4a2a7a');}
  for(let k=0;k<14;k++){const u=(t*(k%2?1:-1)*.5+k/14+1)%1,[x,y]=G.P(u,1.5);s.p(x,y,k%3===0?'#ffffff':k%3===1?'#d2b4ff':'#8a5ae0');}
  /* the black hole on top */
  const hy=Y0-5;s.fill(rot(ell(cx,hy,8.5,2.2),cx,hy,-.15),VI,{r:1.5,ix:(x,y)=>{const a=(Math.atan2(y-hy,x-cx)/PFA.TAU+1+t)%1;return a<.12?0:a<.3?1:a<.6?2:3;}});
  s.fill(circ(cx,hy,3.6),['#000000'],{ol:'#d2b4ff',flat:0});
  s.fill(I(rot(ell(cx,hy,8.5,2.2),cx,hy,-.15),PFA.box(cx,hy+1.6,9,1.6)),VI,{ol:0,r:1.5,ix:(x,y)=>{const a=(Math.atan2(y-hy,x-cx)/PFA.TAU+1+t)%1;return a<.12?0:a<.3?1:a<.6?2:3;}});
 }),

 /* Victory Laurel (winning runs, Juiced, Immortal): a thin gold band in a laurel wreath, a shine climbing its leaves; a red ribbon bow under it with fluttering tails,
    a star on top that turns and twinkles */
 laurel:FMP(34,44,8,12,12,'Victory Laurel',(s,f,t,G)=>{const{box,circ,ell,rot,seg,poly,U,R}=PFA,K=PFA.K,{cx,cy,Y0,Y1}=G,LF=['#fff8d0','#ffe066','#ffc61a','#e09600','#9a5c00'];
  s.fill(G.band(2,2),R.gold,{r:2});
  /* leaves: two branches from the bow round both sides to the top */
  for(const sd of[-1,1])for(let i=0;i<9;i++){const u=i/8,a=Math.PI/2+sd*(.35+u*2.45),r=12.6,x=cx+Math.cos(a)*r*1.05,y=cy+Math.sin(a)*r*1.12,la=a+sd*1.9,sh=Math.abs(u-((t*1.25)%1.25))<.1;
   s.fill(rot(ell(x,y,2.6,1.2),x,y,la),sh?['#ffffff','#fff8d0','#ffe066','#ffc61a']:LF,{r:1});}
  /* the bow */
  const fl=Math.sin(t*PFA.TAU*2)*1;
  for(const sd of[-1,1]){s.fill(poly([[cx,Y1+4],[cx+sd*3,Y1+10+fl*sd],[cx+sd*5.5,Y1+9-fl*sd],[cx+sd*1.5,Y1+4]]),R.red,{r:1.5});s.fill(rot(ell(cx+sd*3.2,Y1+3.5,3,1.8),cx+sd*3.2,Y1+3.5,sd*.3),R.red,{r:1.5});}
  s.fill(circ(cx,Y1+3.6,1.6),R.red,{r:1});
  /* the star */
  const sa=t*PFA.TAU/5,P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*PFA.TAU/10+sa,r=i%2?2:4.4;P.push([cx+Math.cos(a)*r,Y0-6+Math.sin(a)*r*.95]);}
  s.fill(poly(P),LF,{r:1.5});if(f%6===0)s.twk(cx+5,Y0-9,2);
 }),

 /* Anansi's Web (the Collector): the band is a spider's web, three rings of silk crossed by twelve threads, anchored out to the corners, swaying a little;
    dew glints on it, a silk-wrapped catch hangs on the bottom right and a striped spider drops from the top on its thread and climbs back */
 web:FMP(34,44,8,16,12,"Anansi's Web",(s,f,t,G)=>{const{box,circ,ell,seg,U,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,SL='#ffffff',SD='#b8c0d4',SH='#3a2a50',bsd=PFA.box(cx,cy,9,9,2.5);
  const silk=(x,y,c)=>{if(!s.g(x,y+1))s.p(x,y+1,SH);s.p(x,y,c);};
  for(let y=0;y<44;y++)for(let x=0;x<34;x++){const d=bsd(x+.5,y+.5);if(d>-1&&d<=0)s.p(x,y,K);}
  for(const[a,b,c,d2]of[[X0-3,Y0-3,1,1],[X1+3,Y0-3,32,1],[X0-3,Y1+3,1,42],[X1+3,Y1+3,32,42]])s.line(a,b,c,d2,SD);
  for(let k=0;k<12;k++){const u=k/12+1/24,[a,b]=G.P(u,0),[c,d2]=G.P(u,4.2);s.line(a,b,c,d2,SD);}
  for(const r of[.8,2,3.3])for(let y=0;y<44;y++)for(let x=0;x<34;x++){const u=G.ang(x+.5,y+.5),d=bsd(x+.5,y+.5)-Math.sin(u*PFA.TAU*6+t*PFA.TAU)*.25;if(Math.abs(d-r)<.5)silk(x,y,r===2?SL:SD);}
  for(const[u,ph]of[[.08,0],[.3,4],[.55,8],[.8,2]]){const[x,y]=G.P(u,2);if((f+ph)%12<2)s.twk(x,y,2,'#ffffff','#9fe0ff');else s.p(x,y,'#bfe8ff');}
  /* the catch */
  const[wx,wy]=G.P(.45,3.6);s.fill(ell(wx,wy+1.5,1.6,2.4),['#ffffff','#e4e8f0','#c0c6d4','#8a92a8'],{r:1});s.line(wx-1,wy+.5,wx+1,wy+1.5,'#a8b0c4');s.line(wx-1,wy+2,wx+1,wy+3,'#a8b0c4');
  /* the spider */
  const dy=Math.round(4-Math.cos(t*PFA.TAU)*4),sy=2+dy;s.line(cx,0,cx,sy-1,SL);
  const kick=f%2;for(const sd of[-1,1])for(let l=0;l<4;l++){const lx=cx+sd*2,ly=sy+l*1.4,kx=lx+sd*3,ky=ly+(l-1.5)*1.6-1+(l%2?kick:-kick)*.6;s.line(lx,ly,kx,ky,'#c25400');s.line(kx,ky,kx+sd,ky+2,'#c25400');}
  s.fill(ell(cx,sy+3.4,2.6,3.2),['#ffd08a','#fb8500','#c25400','#7a3000'],{r:1.5});for(const yy of[2,4,6])s.line(cx-1,sy+yy,cx+1,sy+yy,'#2a1a3a');
  s.fill(circ(cx,sy,1.9),['#8a6a9a','#5a3f6e','#3e2a52'],{r:1});s.p(cx-1,sy,'#ff5a64');s.p(cx+1,sy,'#ff5a64');s.p(cx,sy-1,'#ffe066');
 }),
 /* Overripe (Compost, Rotten Egg, the Rot): a squashy band of fruit gone soft, brown and speckled, with mould on it; juice runs down both sides and drips,
    and a fruit fly loops round the top */
 rot:FMP(32,42,7,12,12,'Overripe',(s,f,t,G)=>{const{box,circ,ell,seg,U,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,RT=['#f8f2a8','#e0d470','#b8a840','#807224','#4a4410'],
   wob=(x,y)=>Math.sin(x*1.3+y*.7)*.7+Math.sin(x*.4-y*1.1)*.6;
  const bd=(x,y)=>G.band(2,3)(x,y)-wob(x,y)*(PFA.box(cx,cy,9,9,2)(x,y)>1.5?1:0);
  /* juice drips down the sides */
  for(const[x,ph]of[[X0-2,0],[X1+3,6],[cx+4,3]]){const k=(f+ph)%12,len=k<7?k*.7:5,y0=x===cx+4?Y1+3:cy+2;s.fill(U(seg(x,y0,x,y0+len,.8),circ(x,y0+len,1.1)),['#e8f0a0','#c8d860','#98b030','#607a18'],{r:1});
   if(k>=7){const dy=(k-7)*2.6;s.fill(circ(x,y0+7+dy,.9),['#e8f0a0','#c8d860','#98b030'],{r:1});}}
  const B=s.fill(bd,RT,{r:2,lift:.12});
  for(const[x,y]of B){const h=PFA.h(x,y),h2=PFA.h(Math.floor(x/2),Math.floor(y/2)+40);if(h2<.42)s.p(x,y,h<.45?'#5a3610':'#8a5a1c');else if(h<.07)s.p(x,y,'#5a3610');}
  for(const[x,y]of[[X0-2,Y0+3],[X1+2,Y0+12],[cx-6,Y1+2]]){for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1],[1,1]])s.p(x+a,y+b,(a+b+f)%2?'#d8f0c8':'#a8c898');}
  /* the fruit fly: a little loop round the top right */
  const a=t*PFA.TAU,fx=Math.round(X1-1+Math.cos(a)*6),fy=Math.round(Y0-5+Math.sin(a*2)*2.2);
  const wu=f%2;s.fill(ell(fx+.5,fy-1.5-wu*.5,1.6,1.2),['#ffffff','#e4f4ff','#bfe2ff'],{r:1,ol:'#6a7a9a'});
  s.fill(ell(fx+1,fy+.5,1.8,1.2),['#c87a3a','#8a4a1a','#5a2a10'],{r:1});s.p(fx-1,fy,'#ff3a3a');s.p(fx-1,fy+1,'#c01a1a');
 }),

 /* Thunderhead (Stormcaller, Spark Plug, the Storm): a storm cloud crowns a slate band; lightning forks from it down the side, an electric spark races round the band,
    and rain slants past behind */
 storm:FMP(34,44,8,16,12,'Thunderhead',(s,f,t,G)=>{const{box,circ,U,poly,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,fl=f===3||f===4||f===9,CL=fl?['#ffffff','#e4ecf8','#c0cce0','#8f9ab4','#5f6880']:['#c0cce0','#8f9ab4','#5f6880','#3e4560','#262a40'];
  for(let k=0;k<12;k++){const u=(t*2+k/12)%1,x=1+((k*7)%33)-u*4,y=u*44;s.line(x,y,x-1,y+2,'#7a9ac8');}
  s.fill(G.band(2),['#9aa8c0','#6a7894','#4a5670','#303a50','#1c2234'],{r:2});
  const L=s.cells(G.band(2));for(const[x,y]of L){const u=G.ang(x+.5,y+.5),d=Math.abs(((u-t)%1+1)%1);if(d<.04||d>.98)s.p(x,y,'#ffffff');else if(d<.08)s.p(x,y,'#9fe0ff');}
  if(fl){const B=[[cx+6,Y0-3],[cx+9,Y0+2],[cx+7,Y0+3],[X1+4,Y0+9],[X1+2,Y0+10],[X1+5,Y0+16]];for(let i=0;i<B.length-1;i++)s.line(B[i][0],B[i][1],B[i+1][0],B[i+1][1],f===4?'#9fe0ff':'#ffffff');for(const[x,y]of B)s.p(x+1,y,'#ffe066');}
  s.fill(U(circ(cx-6,Y0-5,4),circ(cx,Y0-8,5.6),circ(cx+6,Y0-6,4.6),circ(cx+10,Y0-3.5,3),circ(cx-10,Y0-3.5,3),PFA.box(cx,Y0-3,11,2.4,2)),CL,{r:3});
  if(f===9)s.twk(cx-8,Y0+1,2,'#ffffff','#9fe0ff');
 }),

 /* ---------- the Hardcore set ---------- */

 /* Bare Bones (the Hardcore set: win on Ripeness 8 with the Hardcore Jar): a black iron band with gold rivets and gold corner caps; a skull on crossed bones crowns it,
    its eyes burning brighter and dimmer, two chains swing from the bottom corners and embers drift up */
 bones:FMP(34,46,8,17,12,'Bare Bones',(s,f,t,G)=>{const{box,circ,ell,seg,U,poly,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,BN=['#ffffff','#f4ecd8','#e0d2b0','#b8a47c','#7a6a4a'],gl=[0,1,2,3,3,2,1,0,1,2,3,2][f];
  for(let k=0;k<6;k++){const u=(t+k/6)%1,x=2+k*6+Math.sin(u*5+k*2)*1.6,y=45-u*44;if(u<.85)s.p(x,y,u<.3?'#ff5a3a':u<.6?'#c0302a':'#6a1a22');}
  /* chains from the bottom corners */
  for(const sd of[-1,1]){const ax=sd<0?X0-1:X1+1,ay=Y1+2,sw=Math.sin(t*PFA.TAU+(sd>0?1:0))*.25;for(let i=0;i<5;i++){const x=ax+Math.sin(sw)*i*2,y=ay+i*2;
    if(i%2===0)s.fill(ell(x,y+1,1.1,1.6),R.silver,{r:1});else s.fill(ell(x,y+1,.6,1.6),R.silver,{r:1});}}
  s.fill(G.band(2),R.iron,{r:2,lift:.08});
  for(let i=0;i<16;i++){const[x,y]=G.P(i/16+1/32,1.5);s.p(x,y,'#ffc61a');s.p(x+1,y+1,'#9a5c00');}
  for(const[x,y]of[[X0-2,Y0-2],[X1+2,Y0-2],[X0-2,Y1+2],[X1+2,Y1+2]])s.fill(box(x+.5,y+.5,2.2,2.2,.8),R.gold,{r:1.5});
  /* crossed bones and the skull on top */
  const sy=Y0-8;for(const sd of[-1,1])s.fill(U(seg(cx-sd*8,sy+6,cx+sd*8,sy-3,1),circ(cx-sd*8.6,sy+6.6,1.2),circ(cx-sd*7.6,sy+7.4,1.1),circ(cx+sd*8.6,sy-3.6,1.2),circ(cx+sd*7.6,sy-4.4,1.1)),BN,{r:1});
  s.fill(U(circ(cx,sy-.5,6),box(cx,sy+3.5,4,2.6,1.4)),BN,{r:3});s.fill(box(cx,sy+6.2,3.2,1.3,.6),BN,{r:1,lift:.25});
  for(const ex of[cx-2.5,cx+2.5]){s.fill(ell(ex,sy+.6,1.7,2),['#140a10'],{ol:K,flat:0});const C=['#a3202c','#e63946','#ff5a64','#ffb3b8'][gl];s.p(ex,sy+1,C);if(gl>1){s.p(ex-1,sy+1,'#a3202c');s.p(ex,sy,C);}}
  s.p(cx,sy+3.5,'#140a10');for(let x=-2;x<=2;x+=2)s.p(cx+x,sy+6.5,'#7a6a4a');s.p(cx+1,sy+6.5,'#ffc61a');
  s.line(cx-3,sy-5,cx-4,sy-3,K);s.p(cx-3,sy-2,K);
 }),
};
