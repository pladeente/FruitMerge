/* ---------- The Negative's map (art/maps/neg-map.js, 23 Dec 2026, Dee's idea: a night forest where the lyrebird's reflection in a pool is the brown bird).
 A wet mountain-ash gully at night, the jar's forest: tall pale trunks with ribbons of shed bark, tree ferns, a mossy fallen log with glowing fungi, glow-worms on the bank, low mist,
 and at the bottom a still black pool in a moonbeam. The pale lyrebird spirit stands on the far bank of the pool, and in the water his reflection is his own negative: the real brown bird.
 He is there the whole walk, head bobbing, eyes on the player, and the lunules on his lyrates light one by one as the player comes down the map (his countdown, as in the jar).
 At the boss stop he calls, throws his tail up, then forward over his head in the full display and shimmers, and the reflection does the same. When Start jar is pressed a camera flash
 goes off and a shutter closes over the map (he mimics a camera), and the jar starts (go:{dur}).
 The bird is drawn by his own art core (NGV, art/bosses/the-negative.js) at 2 px a cell and taken down to 2/3 size by the most common colour in each block (the way the other maps take bosses
 down), so he fits beside the path at full display. The reflection is that same frame flipped, inverted cell by cell, darkened by the water and broken by ripples. ---------- */
(()=>{const f=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,rock,mist,drift,zz}=MK;
const C={sky:['#061019','#081620','#0a1c28','#0d2330','#102a38','#12303e','#153644','#183c4a','#1b4250'],
 far:['#0c1c24','#09161d','#061016'],g1:['#173230','#142c2a','#112624','#0e201e','#0b1a18'],g2:['#152c2c','#122626','#0f2020','#0c1a1a','#091414'],g3:['#1a302a','#162a24','#12241e','#0e1e18','#0a1812'],
 stone:['#5a7480','#465e6a','#344a56','#253842','#18262e'],moss:['#3e8a76','#2c6a5b'],path:['#4a5a52','#3e4c46','#323e3a','#26302e','#1a2222'],plank:['#5a4a3a','#463a2e','#342a22','#241c16','#16100c'],
 tr:['#6a8e9c','#4b6c7c','#3a5868','#2b4554','#1d3340'],rb:['#9fc0cc','#7fa2b0','#5f8392'],fn:['#3e8a76','#2c6a5b','#1e4c42','#13342e'],ft:'#0e1c1a',
 log:['#3a3428','#2c2820','#1e1c16'],fung:['#c8f0e0','#7fd8c0'],glow:['#9ff8f4','#4fd0da'],pool:['#05101a','#081822','#0b202c','#2a5060','#5a8a9a'],mb:'#24485a',
 mist:['#9fc3cf','#6f97a6','#4f7584'],leaf:['#4f7d5a','#8fb38a'],cloth:['#5788bb','#3f69a8','#2b4f86','#1c3564']};
const sp=sprs();
/* the pool: a still black oval at the bottom right, its near edge kept off the path */
const PX=77,PY=145,PRX=18.5,PRY=15.5,BANK=130;
const pool=(x,y)=>{if(zz(x,y)!==5||mpd(x,y)<4.6)return false;const w=Math.sin(x/3.1)*.5+Math.sin(y/2.3+x/5)*.4,dx=(x-PX)/PRX,dy=(y-PY)/PRY;return dx*dx+dy*dy<1+w*.06&&y>BANK;};
/* a mountain ash: a tall pale trunk with ribbons of shed bark hanging off it */
function ash(G,x,y0,y1,w){ob(G);for(let y=y0;y<=y1;y++)for(let i=0;i<w;i++)px(G,x+i,y,i===0?C.tr[1]:i===w-1?C.tr[4]:C.tr[(i+y)%7===0?3:2]);ol(G);
 for(let r=0;r<3;r++){const ri=x+1+Math.floor(hs(x*13,r)*(w-2)),rj=y0+Math.floor(hs(x*7,r)*(y1-y0)*.6),rl=4+Math.floor(hs(x,r*5)*7);for(let j=0;j<rl;j++)px(G,ri+(j>rl*.6?1:0),rj+j,C.rb[j%3===0?0:1]);}}
/* a tree fern: a dark furry trunk and a crown of arching fronds with leaflets (the jar's fern, at map size) */
function tfern(G,x,y,h,s){ob(G);for(let j=0;j<h;j++){px(G,x,y-j,C.ft);px(G,x+1,y-j,j%3?C.ft:C.log[1]);}ol(G);const top=y-h;
 for(let n=0;n<7;n++){const an=(-80+n*27)*Math.PI/180,L=Math.round((8+(n%2)*3)*s);let lx=x,ly=top;for(let q=0;q<L;q++){const u=q/L,dx=Math.sin(an)*1.1,dy=-Math.cos(an)*1.1+u*2.1,ii=Math.round(x+dx*q*1.1),jj=Math.round(top+(dy*q*.55+u*u*L*.5));
   px(G,ii,jj,C.fn[1]);if(q%2&&q>1){px(G,ii,jj+1,C.fn[2]);px(G,ii+(dx>0?1:-1),jj-1,C.fn[0]);}lx=ii;ly=jj;}px(G,lx,ly+1,C.fn[3]);}}
/* a mossy fallen log with glowing fungi along it */
function logF(G,x,y,w){ob(G);rect(G,x,y-3,w,4,(i,j)=>j===0?C.moss[i%3?1:0]:j===3?C.log[2]:i===0||i===w-1?C.log[1]:C.log[j===1?0:1]);ol(G);ob(G);rect(G,x-1,y-3,2,4,(i,j)=>j===0||j===3?C.log[2]:C.log[0]);px(G,x,y-2,C.log[2]);px(G,x,y-1,C.log[1]);ol(G);
 for(let k=0;k<4;k++){const X=x+3+k*Math.floor(w/4);px(G,X,y-4,C.fung[0]);px(G,X+1,y-4,C.fung[1]);}}
/* a clump of ground ferns */
function ferns(G,x,y){if(mpd(x,y)<3)return;for(const[dx,dy,c]of[[0,0,1],[-1,-1,0],[1,-1,0],[-2,-1,1],[2,-1,1],[0,-2,0],[-3,0,2],[3,0,2]])px(G,x+dx,y+dy,C.fn[c]);}
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:72,ly:8,lr:26,la:1.4});stars(G,9,['#3d5d70','#8fb3c4'],12,[72,8,8]);
 /* the far canopy, then the moonbeam falling through the gully onto the pool */
 ridge(G,x=>6+vn(x/5,1)*4+Math.sin(x/3)*.8,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:4,tint:(x,y,z,col,v,d)=>{if(z===5&&pool(x,y)){const dy=y-BANK;return C.pool[dy<2?2:dy<6?1:0];}return null;}});
 wall(G,2,C.stone,{st:'stone',moss:C.moss});wall(G,4,C.stone,{st:'block',moss:C.moss});
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 /* the pool's rim: moss and wet stones, and the flat stone he stands on */
 for(let y=120;y<H;y++)for(let x=0;x<W;x++)if(!pool(x,y)&&zz(x,y)===5&&mpd(x,y)>=3.8&&(pool(x+1,y)||pool(x-1,y)||pool(x,y+1)||pool(x,y-1)))px(G,x,y,(x+y)%3?C.moss[1]:C.stone[3]);
 rock(G,BX+1,BANK-.5,11.5,2,C.stone,C.moss[0]);rock(G,BX-12,BANK+1,3,1.5,C.stone,C.moss[1]);rock(G,BX+14,BANK+1,3.5,1.6,C.stone,C.moss[1]);
 /* the top terrace: mountain ash trunks and tree ferns */
 ash(G,6,0,54,4);ash(G,86,0,50,5);ash(G,64,0,42,3);tfern(G,30,52,6,1);for(const[x,y]of[[16,44],[44,46],[60,54],[92,56],[22,56]])ferns(G,x,y);
 /* the middle terrace: the fallen log, a tree fern, glow-worm bank */
 logF(G,4,88,16);tfern(G,88,100,7,1.1);tfern(G,24,100,5,.9);for(const[x,y]of[[24,80],[70,78],[48,100],[56,86],[16,102]])ferns(G,x,y);
 /* the floor: ferns round the pool, a small tree fern on the left */
 tfern(G,8,150,6,.9);for(const[x,y]of[[16,120],[40,124],[6,134],[20,156],[92,126],[58,126]])ferns(G,x,y);
 return MK.cv(G);}
function fore(){const G=cg();for(const[x,y]of[[2,160],[92,160]])for(const[dx,dy,c]of[[0,0,1],[-1,-1,0],[1,-1,0],[0,-2,0],[2,-1,1]])px(G,x+dx,y+dy,C.fn[c]);return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,
 orn:G=>{px(G,12,2,C.rb[0]);px(G,13,1,C.rb[0]);px(G,14,0,C.rb[1]);px(G,16,0,C.rb[1]);px(G,17,1,C.rb[0]);px(G,18,2,C.rb[0]);},
 born:G=>{px(G,16,3,C.glow[0]);px(G,17,4,C.glow[1]);}});
/* ---- the bird ---- */
const HAS=()=>typeof NGV!=='undefined',BX=72,BY=BANK,QD=2,BK=3,SW=78,SH=78,AX=39,AY=74;
const SC={};let SCn=0;const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
/* a pose at 2/3 size: drawn by NGV at 2 px a cell, then each 3 px block takes its most common colour (half empty stays empty). Feet at (AX*2/3, AY*2/3) */
const OW=Math.ceil(SW*QD/BK),OH=Math.ceil(SH*QD/BK),FX=Math.round(AX*QD/BK),FY=Math.round(AY*QD/BK);
function birdD(pn,d,lit){const key=pn+d+lit;if(SC[key])return SC[key];const c=cvs(SW*QD,SH*QD);NGV.draw(c.getContext('2d'),AX*QD,AY*QD,QD,pn,d,lit,1);
 const s=c.getContext('2d').getImageData(0,0,SW*QD,SH*QD).data,o=cvs(OW,OH),ox=o.getContext('2d'),im=ox.createImageData(OW,OH),D=im.data,KY=[],CN=[];
 for(let j=0;j<OH;j++)for(let i=0;i<OW;i++){let na=0,nk=0,best=-1,bk=0;for(let y=0;y<BK;y++)for(let x=0;x<BK;x++){const X=i*BK+x,Y=j*BK+y,q=(Y*SW*QD+X)*4;if(X>=SW*QD||Y>=SH*QD||s[q+3]<128){na++;continue;}const kk=s[q]<<16|s[q+1]<<8|s[q+2];let m=0;while(m<nk&&KY[m]!==kk)m++;if(m===nk){KY[m]=kk;CN[m]=0;nk++;}if(++CN[m]>best){best=CN[m];bk=kk;}}
  if(na*2>BK*BK)continue;const q=(j*OW+i)*4;D[q]=bk>>16&255;D[q+1]=bk>>8&255;D[q+2]=bk&255;D[q+3]=255;}
 ox.putImageData(im,0,0);return SC[key]={cv:o,D,eyes:NGV.eyes(pn,d).map(([i,j])=>[FX+Math.round(i*QD/BK),FY+Math.round(j*QD/BK)])};}
/* the bird with his eyes on the player: the pupil a cell toward them */
function birdF(pn,d,lit,lx){const key='b'+pn+d+lit+lx;if(SC[key])return SC[key];const B=birdD(pn,d,lit),o=cvs(OW,OH),x=o.getContext('2d');x.drawImage(B.cv,0,0);
 for(const[ex,ey]of B.eyes){x.fillStyle=NGV.C.r[0];x.fillRect(ex,ey,1,1);x.fillStyle=NGV.C.e;x.fillRect(ex+lx,ey,1,1);}return SC[key]={cv:o,D:x.getImageData(0,0,OW,OH).data};}
/* his reflection: the same frame flipped about the bank, every cell inverted (the negative: the pale spirit turns into the real brown bird), sunk a little into the dark water,
   rows nudged by the ripples (4 frames), and only where the pool is */
function reflF(pn,d,lit,lx,k){const key='r'+pn+d+lit+lx+k;if(SC[key])return SC[key];if(++SCn>500){for(const q in SC)if(q[0]==='r')delete SC[q];SCn=0;}
 const B=birdF(pn,d,lit,lx),o=cvs(OW,OH),x=o.getContext('2d'),im=x.createImageData(OW,OH),D=im.data,x0=BX-FX,y0=BY+1;
 for(let j=0;j<OH;j++){const sj=FY-j;if(sj<0)break;const sh=Math.round(Math.sin(j*.9+k*Math.PI/2)*.7*Math.min(1,j/4));
  for(let i=0;i<OW;i++){const si=i-sh;if(si<0||si>=OW)continue;const q=(sj*OW+si)*4;if(!B.D[q+3])continue;if(!pool(x0+i,y0+j))continue;const dk=j%3===1&&by(i,j)<.35?.62:.82-Math.min(.3,j*.012),r=(255-B.D[q])*dk,g=(255-B.D[q+1])*dk,b=(255-B.D[q+2])*dk,p=(j*OW+i)*4;
   D[p]=r;D[p+1]=g;D[p+2]=b;D[p+3]=255;}}
 x.putImageData(im,0,0);return SC[key]={cv:o};}
/* what he does: on the walk he idles (head bob, a step every 7 s); at the stop he calls, throws his tail up and over into the full display, shimmers, and settles to watch */
function pose(t,ea){if(ea>=0){if(ea<.4)return'call';if(ea<.8)return'rise';if(ea<1)return'over';if(ea<2.6)return Math.floor(ea*6)%2?'veil1':'veil0';if(ea<2.8)return'over';if(ea<3.1)return'rise';}
 const u=t%7;if(u<.5)return u<.25?'step0':'step1';return Math.floor(t*2)%2?'idle1':'idle0';}
/* ---- the Start gag: a camera flash, then a shutter closing over the map ---- */
const FL=n=>sp('nfl'+n,W,H,G=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(by(x,y)<n)px(G,x,y,'#ffffff');});
const SHT=r=>sp('nsh'+r,W,H,G=>{const cx=48,cy=80;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=Math.atan2(y-cy,x-cx),d=Math.hypot(x-cx,y-cy),hex=r/Math.cos(((a+Math.PI*2)%(Math.PI/3))-Math.PI/6);if(d>hex){const bl=Math.floor(((a+Math.PI)/(Math.PI/3)+d/40))%6;px(G,x,y,d<hex+1.5?'#2a3640':bl%2?'#0a0e12':'#111820');}}});
const LEAF=[[0,0],[1,0],[2,1],[1,1]],LEAF2=[[0,0],[0,1],[1,1],[1,2]];
MAPS.neg={world,fore,sign,go:{dur:.95},
 fx(b,t,P,st){const ea=MK.ST.ea,go=MK.ST.go,k4=Math.floor(t*2)%4;
  /* the moonbeam on the pool: a dithered shaft, its edge breathing on a whole 6 s cycle */
  {const k=Math.floor(t*2)%12;b.push({k:'nmb'+k,x:56,y:0,w:40,h:BANK,bk:1,cv:sp('nmb'+k,40,BANK,G=>{const s=Math.sin(k/12*Math.PI*2)*.04;for(let y=8;y<BANK;y++)for(let x=0;x<40;x++){const cx=20+(y-BANK)*.12,a=Math.abs(x-cx)/14,dd=(1-a)*(.22+.25*y/BANK+s);if(a<1&&by(x,y)<dd*.55)px(G,x,y,C.mb);}})});}
  /* mist lying low on each terrace, drifting a cell at a time and wrapping */
  [[48,104,6,.3,0],[56,150,7,.22,30],[40,60,5,.4,60]].forEach(([w,y,h,v,ph],i)=>{const d=drift(t,v,w,ph);b.push({k:'nmi'+i,x:d,y,w,h,bk:1,cv:sp('nmi'+i,w,h,G=>{for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const e=Math.min(xx,w-1-xx)/8,v2=1-Math.abs(yy-h/2)/(h/2),dd=Math.min(1,e)*v2*(.5+.5*Math.sin(xx/w*Math.PI*3+i));if(by(xx,yy)<dd*.45)px(G,xx,yy,C.mist[yy<h/2?1:2]);}})});});
  /* glow-worms on the log's bank and the wall: each one glows and fades on its own whole cycle */
  for(let i=0;i<14;i++){const x=Math.round(hs(i,21)*90+3),y=Math.round(i<8?98+hs(i,22)*6:62+hs(i,23)*5),per=2+i%3,u=((t+i*.37)%per)/per;if(u<.6&&mpd(x,y)>3){const c=u<.15||u>.45?1:0;b.push({k:'ngw'+c,x,y,w:1,h:1,bk:1,cv:sp('ngw'+c,1,1,G=>px(G,0,0,C.glow[c]))});}}
  /* the fungi on the log pulse */
  if(Math.floor(t*1.5)%3===0)b.push({k:'nfg',x:7,y:83,w:16,h:2,bk:1,cv:sp('nfg',16,2,G=>{for(let k=0;k<4;k++){px(G,k*5,1,C.glow[0]);px(G,k*5+1,0,C.glow[1]);}})});
  /* a gum leaf spins down through the gully on a whole 11 s cycle */
  {const u=(t%11)/11,x=Math.round(30+u*30+Math.sin(u*14)*6),y=Math.round(10+u*120),fl=Math.floor(t*3)%2;if(mpd(x,y)>2)b.push({k:'nlf'+fl,x,y,w:3,h:3,cv:sp('nlf'+fl,3,3,G=>{for(const[a,c]of fl?LEAF2:LEAF)px(G,a,c,C.leaf[0]);px(G,0,0,C.leaf[1]);})});}
  if(!HAS())return;
  /* the bird and his reflection: head and eyes turned to the player, the lunules lit as they come down the map */
  const pp=st&&typeof MPP!=='undefined'&&MPP[st.idx]?MPP[st.idx]:[48,147],d=pp[0]<BX-8?-1:pp[0]>BX+8?1:0,lx=pp[0]<BX-4?-1:pp[0]>BX+4?1:0,
   lit=typeof MPI!=='undefined'&&st?Math.max(0,Math.min(4,Math.floor((st.idx||0)/MPI[2]*4.99))):0,pn=pose(t,ea),ltn=ea>=1&&ea<2.6?Math.floor(ea*8)%5:lit;
  const B=birdF(pn,d,ltn,lx),R=reflF(pn,d,ltn,lx,k4);
  b.push({k:'nrf'+pn+d+ltn+lx+k4,x:BX-FX,y:BY+1,w:OW,h:OH,bk:1,cv:R.cv});
  b.push({k:'nbd'+pn+d+ltn+lx,x:BX-FX,y:BY-FY,w:OW,h:OH,cv:B.cv,z:BY+.5});
  /* Start jar: the flash, then the shutter */
  if(go>=0&&go<.95){if(go<.18)b.push({k:'nfl'+(go<.09?.8:.45),x:0,y:0,w:W,h:H,z:200,cv:FL(go<.09?.8:.45)});
   else{const r=Math.max(0,Math.round(20*(1-Math.pow(Math.min(1,(go-.18)/.6),1.4)))*6);b.push({k:'nsh'+r,x:0,y:0,w:W,h:H,z:200,cv:SHT(r)});}}}};
};if(typeof MPF!=='undefined')MPF.neg=f;else f();})();
