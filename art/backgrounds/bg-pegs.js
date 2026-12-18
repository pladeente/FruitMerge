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
