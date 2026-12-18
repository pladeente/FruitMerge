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
