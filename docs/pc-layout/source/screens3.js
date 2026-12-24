/* ---------- the jar on a phone held sideways: the PC look with fewer, bigger, tappable parts ----------
 cell = round(1.4 x device pixel ratio) px, so 32 cells is a 43 to 49 px touch target and size 8 text is 11 to 12 px */
function phB(c,w,h,dpr){uiB(c,w,h);const s=Math.round(1.4*dpr);U={c,s,pw:w,ph:h,W:w/s,H:h/s,dpr,ph1:1};c.setTransform(s,0,0,s,0,0);c.imageSmoothingEnabled=false;c.globalAlpha=1;}
var PT=32;/* touch pitch */
function phLeft(x,y,w,o){const R=RUN,cs=RG.slots(R),os=RG.os(R),pos={};let Y=y;const wd=w>=170,nm=wd&&!(o.ctl&&U.H<240),col=nm?2:Math.floor((w-6)/PT),cw=nm?(w-8)/2:PT,rows=Math.ceil(cs/col),h=16+rows*PT+2;
 pan(x,Y,w,h,{hd:13});tx('Charms',x+7,Y+11,10,BR);tx(R.ch.length+' / '+cs,x+w-7,Y+11,9,MU,'right');
 for(let i=0;i<cs;i++){const c=R.ch[i],X=x+4+(i%col)*cw,ry=Y+17+Math.floor(i/col)*PT;if(!c){til('',X+1,ry+1,{e:1,z:2});continue;}const d=CH[c.id],v=(o.cnt||{})[c.id],hl=o.hl===c.id;if(hl)bx(X-.5,ry,cw,30,'#4a3570');til(c.id,X+1,ry+1,{r:d.r,z:2});
  if(nm){const W=cw-34;const ws=d.n.split(' '),two=ws.length>1&&tw(d.n,9)>W;const L=two?[ws[0],ws.slice(1).join(' ')]:[d.n];let ty=ry+(L.length+(v!=null?1:0)>1?12.5:18);for(const t of L){tx(t,X+33,ty,Math.max(8,fitZ(t,9,W)),hl?'#fff':RTX[d.r]);ty+=9.5;}if(v!=null)tx(v,X+33,ty,9,/×/.test(v)?GO:/\+/.test(v)?PK:MU);}
  pos[c.id]=[X,ry,cw,30];if(hl)ring(X-1,ry-.5,cw-1,31);}
 Y+=h+4;const H=16+PT,bg=Object.keys(R.bag||{}).filter(k=>R.bag[k]),row=(t,X,W,L,n,tc,fn)=>{pan(X,Y,W,H,{hd:13});tx(t,X+7,Y+11,10,tc);tx(L.length+' / '+n,X+W-7,Y+11,9,MU,'right');for(let i=0;i<n;i++)L[i]?fn(L[i],X+5+i*PT,Y+18):til('',X+5+i*PT,Y+18,{e:1,z:2});};
 const ow=Math.min(w*.42,8+os*PT)|0;row('Orchard',x,wd?Math.max(ow,74):w,R.or||[],os,'#9bdc74',(c,X,y1)=>til(c.id,X,y1,{r:CH[c.id].r,z:2}));const bx1=wd?x+Math.max(ow,74)+4:x;if(!wd)Y+=H+4;row('Bag',bx1,x+w-bx1,bg,BAGN,'#ffb45e',(k,X,y1)=>til('us_'+k,X,y1,{r:USB[k].r,z:2,n:R.bag[k]>1?'×'+R.bag[k]:''}));Y+=H+4;return{pos,y:Y};}
function phRight(x,y,w,o){const pk=G.g.peek(),R=RUN,c=R.cfg;let Y=y;const nar=w<170;
 /* next, drops, mult in one row */const mw=nar?0:66,nw=w-mw-(mw?4:0);let h=48;pan(x,Y,nw,h);tx('Next',x+7,Y+12,10,BR);const nl=pk.nxt;if(pk.nxtSp==='stone')drawStone(U.c,x+19,Y+30,12);else fru(nl,x+20,Y+30,Math.min(13,ARW[nl]/2*.95));const fq=(pk.fq||[]).slice(0,2);if(fq.length)tx('then',x+38,Y+20,8,MU);fq.forEach((f,i)=>fru(f[0],x+40+i*11.5,Y+32,5.4));const dx=x+nw-46;bx(dx-3,Y+6,1,h-12,RG1);
 const dl=o.dl??pk.dl,lo=dl<=5,bw=39;tx('Drops',dx+3,Y+12,10,BR);tx(dl,dx+3+bw/2,Y+33,24,lo?'#ff7b84':CR,'center');sb(dx+3,Y+37,bw,6,'#0d0716',1);const f=Math.round((bw-2)*Math.min(1,dl/c.drops));bx(dx+4,Y+38,f,4,lo?'#e63946':'#1f9c90');bx(dx+4,Y+38,f,1,'#ffffff55');
 if(!nar){pan(x+nw+4,Y,mw,h,{fill:'#3a2370',ring:'#8a5cf0'});tx('Mult',x+nw+4+mw/2,Y+14,11,'#d9c6f5','center');tx('×'+o.mult,x+nw+4+mw/2,Y+37,fitZ('×'+o.mult,24,mw-10),'#fff','center','#1a1028');Y+=h+4;}else{Y+=h+4;pan(x,Y,w,25,{fill:'#3a2370',ring:'#8a5cf0'});tx('Mult',x+7,Y+16.5,11,'#d9c6f5');tx('×'+o.mult,x+w-7,Y+19,19,'#fff','right','#1a1028');Y+=29;}
 /* tools: the whole tile is the button */const ts=RG.ts(R),cl=ts>2?3:2,tcw=(w-6-(cl-1)*2)/cl,tr=Math.ceil(ts/cl);h=17+tr*36;pan(x,Y,w,h,{hd:13});tx('Tools',x+7,Y+11,10,'#8ddcff');
 for(let i=0;i<ts;i++){const t=R.tl[i],X=x+3+(i%cl)*(tcw+2),ry=Y+16+Math.floor(i/cl)*36;if(!t){til('',X+2,ry+2,{e:1,z:2});continue;}const d=TL[t.id],nd=RG.need(R,t.id),cg=(o.chg||[])[i]??nd,rd=t.on||cg>=nd;sb(X,ry,tcw,33,rd?CY:'#1a1028',1);sb(X+1,ry+1,tcw-2,31,rd?'#1f4a5e':'#3a2a56',0);til(t.id,X+3,ry+2.5,{col:CY,z:2});
  if(cl<3){tx(d.n,X+35,ry+13,fitZ(d.n,9.5,tcw-38),CR);if(t.on)tx('On · '+t.c,X+35,ry+24,9,GO);else if(rd)tx('Ready',X+35,ry+24,9,GO);else{const bw=tcw-40;sb(X+35,ry+17,bw,8,'#0d0716',1);for(let k=0;k<nd;k++)bx(X+36+k*(bw-2)/nd,ry+18,Math.max(1,(bw-2)/nd-1),6,k<cg?CY:'#3b2a56');}}}
 Y+=h+4;
 /* coins and Run Info */h=32;pan(x,Y,60,h);coin(x+9,Y+10,12);tx(R.coins,x+26,Y+21.5,16,GO);btn('Run Info',x+64,Y,w-64,h-2,'#f4bb4a',{z:11});Y+=h+4;
 /* the boss */const bid=RG.boss(R),B=BOSS[bid],on=c.boss===bid,txt=RG.bt(R,bid,'d')||'',z=8.5,lh=9;h=26+rich(kwH(txt),0,0,w-14,z,CR,lh,1)+13;const lim=o.ctl?U.H-8-CTH-4:U.H-4,fit=Y+h<=lim;if(!fit)h=32;if(Y+h>lim)return Y-4;pan(x,Y,w,h,{ring:on?CO:RG1,fill:on?'#4a1f33':PL});til(bid,x+6,Y+(fit?5:8),{col:CO});if(!fit){tx(B.n,x+28,Y+14.5,11,on?'#ff9a8c':CR);tx('Tap for the rule',x+28,Y+25,8.5,MU);tx(on?'Boss':'Boss of depth '+R.depth,x+w-7,Y+14,8,on?'#ffb5aa':MU,'right');return Y+h;}const e=tx(B.n,x+28,Y+16.5,11,on?'#ff9a8c':CR);tx(on?'Boss':'Boss of depth '+R.depth,x+w-7,Y+16,8,on?'#ffb5aa':MU,'right');rich(kwH(txt),x+7,Y+33,w-14,z,CR,lh);return Y+h;}
/* o.safe = the camera and rounded corner inset in CSS px, kept clear on both sides so the phone can be held either way up */
function phScr(o){world();CTH=U.H<240?54:60;const jw=G.W*(U.ph/G.H)/U.s,sf=(o.safe??30)*U.dpr/U.s,w=Math.floor(Math.min(180,(U.W-jw)/2-sf-6));window.PHI={w,jw,sf,H:U.H};const LX=Math.round(sf);target({w:Math.min(180,U.W-2*(LX+w)-8)});
 const L=phLeft(LX,6,w,o);if(o.ctl){btn('Menu',LX,U.H-8-32,w<170?44:64,30,'#5b3f8c',{z:w<170?10:11});const mx=(w<170?44:64)+(w<170?6:12),dw=w-mx,dh=Math.min(CTH+(w<170?0:6),U.H-8-L.y-2);btn('Drop',LX+mx,U.H-8-dh,dw,dh-2,'#3aa0f0',{z:w<170?15:19,tc:'#ffffff',hl:0});}else btn('Menu',LX,Math.max(L.y,U.H-44),64,30,'#5b3f8c',{z:11});PHI.l=L.y+32;PHI.r=phRight(Math.round(U.W-sf-w),6,w,o);if(o.ctl)phCtl(Math.round(U.W-sf-w),U.H-8-CTH,w,o);
 if(o.card){const p=L.pos[o.hl];phCard(Object.assign({x:LX+w+8,y:p[1]-4,ay:p[1]+15},o.card));}}
/* the item card a tap opens: PC card, bigger text, full size buttons */
function phCard(o){const w=150,z=9.5,lh=10,ty=rich(o.txt,0,0,w-16,z,CR,lh,1),h=44+ty+12+(o.act?38:0),x=o.x,y=Math.max(35,Math.min(U.H-h-5,o.y));pan(x,y,w,h,{fill:'#241636',ring:CY});const ay=Math.max(y+8,Math.min(y+h-12,o.ay));for(let i=0;i<4;i++){bx(x-i-1,ay-4+i,1,9-2*i,K1);if(i<3)bx(x-i,ay-3+i,1,7-2*i,CY);}
 til(o.id,x+7,y+7,{r:o.r,z:2});tx(o.n,x+40,y+19,fitZ(o.n,13,w-46),RTX[o.r]);let q=x+40;for(const[t,b,f]of o.chips||[])q+=chp(t,q,y+24,b,f,8)+2;rich(o.txt,x+8,y+48,w-16,z,CR,lh);
 if(o.act){const n=o.act.length,bw=(w-12-(n-1)*4)/n;o.act.forEach(([t,c],i)=>btn(t,Math.round(x+6+i*(bw+4)),y+h-38,Math.floor(bw),30,c,{z:10.5}));}}

/* thumb controls (Dee, 24 Dec): a slider that places the fruit, a Drop button by the left thumb; with the Slingshot on, a stick that is pulled back and let go */
var CTH=60;
function disc(cx,cy,r,col){const R=Math.ceil(r);U.c.fillStyle=col;for(let j=-R;j<R;j++){const v=r*r-(j+.5)*(j+.5);if(v<=0)continue;const q=Math.round(Math.sqrt(v));U.c.fillRect(cx-q,cy+j,2*q,1);}}
function phCtl(x,y,w,o){const sl=o.stick,sw=sl?w-CTH-6:w,L0=12,R0=G.W-12,r=ARW[o.fl]||20,fx0=o.fx,u=Math.max(0,Math.min(1,(fx0-L0-r)/(R0-L0-2*r)));
 /* the slider: its track is the jar's width, the handle carries the fruit you hold */
 pan(x,y,sw,CTH,{fill:'#241636',ring:sl?RG1:BR});tx(sl?'Move':'Slide to aim',x+8,y+12.5,9.5,BR);const ty=y+33,kw=34,tx0=x+6,tw0=sw-12;well(tx0,ty-1,tw0,12,'#0d0716','#57447a');const n=sl?4:8;for(let i=1;i<n;i++)bx(Math.round(tx0+tw0*i/n),ty+3,1,4,'#57447a');
 const kx=Math.round(tx0+u*(tw0-kw)),ky=y+18;btn('',kx,ky,kw,36,'#f4bb4a');fru(o.fl,kx+kw/2,ky+17,12.5);if(!sl)for(const[a,d]of[[kx-7,-1],[kx+kw+3,1]])for(let i=0;i<4;i++){const h=7-2*i;if(h>0)bx(d<0?a+3-i:a+i,ky+18-(h-1)/2-1,1,h,CR);}
 if(!sl)return;
 /* the stick: how far it is pulled is the power, coloured as the game colours the band */
 const R=CTH/2,cx=x+w-R,cy=y+R,[px,py]=o.stick,d=Math.hypot(px,py),p=Math.min(1,d),col=p<.5?'#7bc950':p<.85?'#fb8500':'#e63946';disc(cx,cy+2,R,'#120a1f88');disc(cx,cy,R,K1);disc(cx,cy,R-1,col);disc(cx,cy,R-3,K1);disc(cx,cy,R-4,'#241636');disc(cx,cy,9,'#3a2a56');disc(cx,cy,7,'#1a1028');
 for(const[a,b]of[[0,-1],[0,1],[-1,0],[1,0]])for(let i=0;i<3;i++){const h=5-2*i,c0=R-9+i;a?bx(cx+a*c0-(a<0?1:0),cy-h/2,1,h,'#6b5590'):bx(cx-h/2,cy+b*c0-(b<0?1:0),h,1,'#6b5590');}
 const kr=13,mx=R-kr+3,kx1=Math.round(cx+px*mx),ky1=Math.round(cy+py*mx);for(let i=0;i<=6;i++)disc(Math.round(cx+(kx1-cx)*i/6),Math.round(cy+(ky1-cy)*i/6),4,'#6e4420');disc(kx1,ky1+2,kr,'#120a1f');disc(kx1,ky1,kr,K1);disc(kx1,ky1+1,kr-1,'#b88420');disc(kx1,ky1-.0,kr-2,'#f4bb4a');disc(kx1,ky1,kr-5,'#ffd98a');disc(kx1,ky1+1,kr-6,'#f4bb4a');}
