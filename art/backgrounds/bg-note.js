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
