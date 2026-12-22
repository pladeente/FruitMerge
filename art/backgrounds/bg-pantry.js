/* The Pantry (Jam, Marmalade, Compote, Cider Press, Honey Pot): a farmhouse pantry. A cream plaster wall under a beam hung with herbs and a garlic braid, a window onto the orchard with
   gingham curtains, shelves of preserves either side (jam, plum, marmalade, honey, apricot, pickled pears, each with a cloth lid and a label), cider bottles,
   a wooden counter along the line with a basket of apples on the left and a cider press on the right. Static: one cached frame, nothing live */
const PNJ={jam:['#ff6a6a','#d8283a','#8a1428'],plum:['#b48ae8','#6a3aa8','#3a1a6a'],mar:['#ffc070','#f0801a','#a84a10'],hon:['#fff0a0','#f0b020','#a86a08'],apr:['#ffd098','#f0a050','#b06020'],pea:['#e8f0a0','#b8c860','#6a7a30']};
const pnJar=(M,x,y,k,cl)=>bnS(M,x,y,['.ccccc.','cCcCcCc','.sssss.','.gFFFg.','wFFFFFf','wLLLLLf','wLlLlLf','wFFFFFf','.fffff.'],{c:cl[0],C:cl[1],s:'#6a4a2a',g:'#d8eef0',w:PNJ[k][0],F:PNJ[k][1],f:PNJ[k][2],L:'#fff4d8',l:'#b89a6a'});
BGF.pantry=(c,W,H,t,ly,u)=>{bgCel(c,'pantry',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-160,'#d8c4a0'],[-70,'#f2e4c8'],[-10,'#f2e4c8'],[0,'#e6d2ae'],[1,'#2a1a0c'],[2,'#2a1a0c']],(i,j)=>j<0&&hsh(i*3.3+j*7.1)<.05?[1,[226,208,176]]:0);
  /* the window: a view of orchard rows and sky, a cross frame, a sill, gingham curtains tied back */
  const Wn=new Map(),w0=ix(.37),w1=ix(.63),wt=-56,wb=-34;for(let i=w0;i<=w1;i++)for(let j=wt;j<=wb;j++){const fr=i<=w0+1||i>=w1-1||j<=wt+1||j>=wb-1||Math.abs(i-(w0+w1)/2)<1||j===Math.round((wt+wb)/2);
   let col;if(fr)col=(i===w0||j===wt)?'#c89a5a':'#8a5a2a';else{const hz=-43+Math.round(Math.sin(i*.4)*1.2);col=j<hz?(bnD(i,j,(j-wt)/26)?'#cfeaff':'#9ad0f4'):j===hz?'#8ad06a':((i+j*2)%7===0&&j<hz+5)?'#2f7a2a':(bnD(i,j,(j-hz)/8)?'#5fae46':'#7ac85a');if(j>hz&&j<hz+4&&(i*3+j)%11===0)col='#e8382e';}Wn.set(i+','+j,col);}
  for(let i=w0-2;i<=w1+2;i++){Wn.set(i+','+(wb+1),'#d8aa6a');Wn.set(i+','+(wb+2),'#8a5a2a');}bgLay(g,A,Wn,'#4a2a14');
  const Cu=new Map();for(const s of[-1,1]){const x0=s<0?w0-4:w1-3;for(let j=wt-2;j<=wb-2;j++){const tie=j>=wb-12&&j<=wb-10,wd=tie?3:j>wb-10?4+Math.round((j-wb+10)*.4):j<wt+4?7:6-Math.round((j-wt)/12);
    for(let a=0;a<wd;a++){const x=s<0?x0+a:x0+7-a,chk=((Math.floor(x/2)+Math.floor(j/2))&1);Cu.set(x+','+j,tie?'#c8a060':chk?'#e84a4a':(a===wd-1?'#f0d8d8':'#ffffff'));}}}
  for(let i=w0-5;i<=w1+5;i++)Cu.set(i+','+(wt-3),'#6a4a2a');bgLay(g,A,Cu,'#6a1a1a');
  /* the beam with hanging herbs, a garlic braid and a copper pan */
  const Bm=new Map();for(let i=0;i<nx;i++)for(let j=-70;j<-64;j++)Bm.set(i+','+j,j===-70?'#b07a44':j===-65?'#5a3418':(i+j*3)%11===0?'#7a4a24':'#8a5a2a');
  for(let i=6;i<nx;i+=13){const x=i+Math.floor(hsh(i)*4),k=Math.floor(hsh(i*2.7)*3);for(let j=-64;j<-62;j++)Bm.set(x+','+j,'#c8a060');
   if(k===0){for(let j=-62;j<-52;j++){const w=Math.round((j+62)/4);for(let a=-w;a<=w;a++)Bm.set((x+a)+','+j,(a+j)%3===0?'#4a7a2a':'#6a9a3a');}}
   else if(k===1){for(let j=-62;j<-50;j+=3)bnS(Bm,x-1+(j%2),j,['.s.','wWw','wwp'],{s:'#a89a6a',w:'#e8dcc8',W:'#ffffff',p:'#c8a0b8'});}
   else{bnS(Bm,x-3,-62,['...k...','...k...','.ccccc.','cCCCCcc','cCCCCcc','.ccccc.'],{k:'#5a3418',c:'#a8502a',C:'#e08a4a'});}}
  bgLay(g,A,Bm,'#3a2010');
  /* shelves of preserves either side of the window, a long shelf below it */
  const Sh=new Map(),shelf=(a,b,y)=>{for(let i=a;i<=b;i++){Sh.set(i+','+y,'#c89a5a');Sh.set(i+','+(y+1),'#8a5a2a');}for(const x of[a+2,b-2])bnS(Sh,x-1,y+2,['kkk','.kk','..k'],{k:'#6a4220'});};
  const L=[ix(.01),ix(.33)],R=[ix(.67),ix(.99)];shelf(L[0],L[1],-47);shelf(L[0],L[1],-31);shelf(R[0],R[1],-47);shelf(R[0],R[1],-31);shelf(ix(.36),ix(.64),-19);shelf(ix(.08),ix(.92),-84);bgLay(g,A,Sh,'#3a2010');
  const CL=[['#e84a4a','#ffffff'],['#4a7ae8','#ffffff'],['#e8c84a','#ffffff'],['#6ab84a','#f0f0e0']],ks=Object.keys(PNJ);let n=0;
  const row=(a,b,y)=>{for(let x=a+1;x+7<=b;x+=8+(n%3===2&&b-a>30?2:0)){const m=new Map(),k=ks[(n*5+Math.floor(hsh(x+y)*3))%ks.length];if(hsh(x*1.3+y)<.2){bnS(m,x+1,y-12,['.kk.','.kk.','.aa.','aAaa','aAaa','aAaa','aAaa','aAaa','aAaa','aAaa','aaaa','.aa.'].map(r=>r),{k:'#a87a4a',a:'#8a4a10',A:'#d88a30'});}
   else pnJar(m,x,y-9,k,CL[n%4]);bgLay(g,A,m,'#3a1a0c');n++;}};
  row(L[0],L[1],-47);row(L[0],L[1],-31);row(R[0],R[1],-47);row(R[0],R[1],-31);row(ix(.36),ix(.64),-19);
  /* the counter along the line */
  const Ct=new Map();for(let i=0;i<nx;i++)for(let j=-6;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/24));Ct.set(i+','+j,j===-6?'#e0b070':j===-5?'#b07a44':j<0?((i+j*7)%19===0?'#7a4a24':'#9a6a38'):bnD(i,j,f)?'#2a1a0c':(i%16===0?'#4a2a14':'#6a4220'));}bgLay(g,A,Ct);
  /* crocks and a blue and white plate on the high shelf (seen at boss zoom) */
  const Hi=new Map();for(let k=0;k<7;k++){const x=ix(.1)+k*11;if(k===3)bnS(Hi,x-2,-97,['..bbbbb..','.bwwwwwb.','bwwbbbwwb','bwbwwwbwb','bwbwbwbwb','bwbwwwbwb','bwwbbbwwb','.bwwwwwb.','..bbbbb..','...kkk...','..kkkkk..','.........'.replace(/./g,'.')].slice(0,11),{b:'#3a5ab8',w:'#f4f4ff',k:'#6a4220'});
   else bnS(Hi,x,-92,['.kkkk.','kccccc','cCcccd','cCcccd','cccccd','.dddd.','......'].slice(0,6).map((r,i)=>i===0?'.kkkk.':r),{k:'#6a4a3a',c:['#c8a070','#a8b8a0','#d8c0a8'][k%3],C:'#f0e0c8',d:'#7a5a3a'});}
  bgLay(g,A,Hi,'#3a2010');
  /* a basket of apples on the left */
  const Bk=new Map(),bx=ix(.13),AP=['.gk.','RWRr','RRRr','.rr.'],APc={g:'#3f9a35',k:'#4a1418',R:'#e8382e',r:'#a8242a',W:'#ffd8c8'};
  bnS(Bk,bx-9,-23,['.....kkkkkkkkk.....','...kk.........kk...','..k.............k..'],{k:'#8a5a2a'});
  for(const a of[-7,-2,3])bnS(Bk,bx+a,-21,AP,APc);for(const a of[-9,-4,1,6])bnS(Bk,bx+a,-19,AP,APc);
  for(let j=-16;j<-6;j++)for(let i=-9;i<=9;i++){const w=9-Math.max(0,Math.floor((j+12)/2));if(Math.abs(i)>w)continue;Bk.set((bx+i)+','+j,j===-16?'#e0b070':j===-15?'#b07a44':((i+(j>>1))&1)?'#c08a50':'#8a5a2a');}
  bgLay(g,A,Bk,'#3a1a0c');
  /* the cider press on the right: a slatted tub with iron hoops between two posts, a beam, the screw, a cross handle; a jug under the spout */
  const Pr=new Map(),px=ix(.84);bnS(Pr,px-8,-27,['.......hh........','...HHHHhhHHHH....','.......ss........','.......ss........','bbbbbbbbbbbbbbbbb','BBBBBBBssBBBBBBBB','.pP....ss.....pP.','.pP....ss.....pP.','.pP..ffffff...pP.','.pP..FFFFFF...pP.','.pPooooooooooopP.','.pPtTtTtTtTtTtpP.','.pPkkkkkkkkkkkpP.','.pPtTtTtTtTtTtpP.','.pPtTtTtTtTtTtpP.','.pPkkkkkkkkkkkpP.','.pPtTtTtTtTtTtpP.','bbbbbbbbbbbbbbbbc','BBBBBBBBBBBBBBBBc','.pP...........pP.','.pP...........pP.'],
   {h:'#c8c8d0',H:'#8a8a98',s:'#a8a8b8',b:'#c89a5a',B:'#8a5a2a',p:'#a8703a',P:'#6a4220',f:'#d8d8e0',F:'#8a8a98',o:'#ffd86a',t:'#c89a5a',T:'#9a6a38',k:'#5a5a66',c:'#7a7a88'});
  bnS(Pr,px+10,-12,['.kk.','kffk','kFFk','kFFk','kFFk','.kk.'],{k:'#6a4220',f:'#ffe0a0',F:'#f0a030'});
  bgLay(g,A,Pr,'#2a1408');
 });};
