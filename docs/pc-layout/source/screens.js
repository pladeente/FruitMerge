/* ---------- the screens ---------- */
var LW=106,MG=6;
/* left column: your build. The same on the jar, the shop and the map */
function buildCol(x,y,o={}){const R=RUN,cs=RG.slots(R),os=RG.os(R),cn=G.g&&G.g.cnt?G.g.cnt():{};const pos={};let Y=y;
 const hh=13,rh=18,h=hh+5+Math.max(cs,1)*rh+1;pan(x,Y,LW,h,{hd:hh-1});{const e=tx('Charms',x+6,Y+10,9,BR);if(U.deck)pad('LB',e+4,Y+1.5);}tx(R.ch.length+' / '+cs,x+LW-6,Y+10,8,MU,'right');
 for(let i=0;i<cs;i++){const c=R.ch[i],ry=Y+hh+4+i*rh;if(!c){til('',x+5,ry,{e:1});tx('Empty',x+26,ry+11,8,'#7d6a99');continue;}const d=CH[c.id],hl=o.hl===c.id;if(hl){bx(x+3,ry-1,LW-6,18,'#4a3570');}
  til(c.id,x+5,ry,{r:d.r});const v=(o.cnt||{})[c.id];const wv=v!=null?tw(v,8)+4:0;tx(d.n,x+26,ry+11,fitZ(d.n,8.5,LW-33-wv),hl?'#fff':RTX[d.r]);if(v!=null)tx(v,x+LW-6,ry+11,8,/×/.test(v)?GO:/\+/.test(v)?PK:MU,'right');pos[c.id]=[x,ry,LW,16];if(hl)ring(x+2,ry-1.5,LW-4,19);}
 Y+=h+4;const row=(t,L,n,k,fn)=>{const H=34;pan(x,Y,LW,H,{hd:hh-1});tx(t,x+6,Y+10,9,k==='or'?'#9bdc74':k==='bag'?'#ffb45e':'#8ddcff');tx(L.length+' / '+n,x+LW-6,Y+10,8,MU,'right');for(let i=0;i<Math.max(n,L.length);i++){const tx0=x+5+i*19;if(L[i])fn(L[i],tx0,Y+hh+3);else til('',tx0,Y+hh+3,{e:1});pos[k+i]=[tx0,Y+hh+3,16,16];if(o.hl===k+i)ring(tx0-1,Y+hh+2,18,18);}Y+=H+4;};
 row('Orchard',R.or||[],os,'or',(c,X,y1)=>til(c.id,X,y1,{r:CH[c.id].r}));
 if(o.tools)row('Tools',R.tl,RG.ts(R),'tl',(t,X,y1)=>til(t.id,X,y1,{col:CY}));
 const bg=Object.keys(R.bag||{}).filter(k=>R.bag[k]);if(!o.nobag)row('Bag',bg,BAGN,'bag',(k,X,y1)=>til('us_'+k,X,y1,{r:USB[k].r,n:R.bag[k]>1?'×'+R.bag[k]:''}));
 return{pos,y:Y};}
/* target board, top centre: where the eye already is when a fruit drops */
function target(o){const c=RUN.cfg,B=c.boss,w=Math.min(o.w||176,U.W-2*(LW+MG)-10),x=Math.round(U.W/2-w/2),y=4,h=27,pk=G.g.peek(),js=pk.js,p=Math.min(1,js/c.quota);pan(x,y,w,h,{ring:B?CO:RG1,fill:'#241636'});
 let L=x+7;if(B){pan(x-6,y-1,29,29,{ring:CO,fill:'#fff3e6',sh:0});ico(B,x-3.5,y+1.5,2);L=x+28;}
 const nm=B?BOSS[B].n:'Jar '+(RUN.jar+1)+' of 3',z=10;let q=tx(nm,L,y+11.5,z,B?'#ff9a8c':BR);const q2=tx('Depth '+RUN.depth+' of '+RG.nd(RUN),q+6,y+11.3,8,MU);
 const cu=[c.en,c.de].filter(Boolean);let r=x+w-6;if(o.ph2){r-=chp('Phase 2',r-tw('Phase 2',7)-5,y+4,'#e63946','#fff',7);}else if(B&&BOSS[B].d2){if(q2+tw('Phase 2 at half',7)+6<r)tx('Phase 2 at half',r,y+11,7,MU,'right');}else tx(p>=1?'Cleared':fmt(c.quota-js)+' to go',r,y+11,8,CR,'right');
 const bx0=L,bw=x+w-6-L,by=y+13.5,bh=10,col=B?'#e63946':PK,dk=B?'#a3202c':'#c2185b';sb(bx0,by,bw,bh,'#0d0716',1);bx(bx0+1,by+1,bw-2,bh-2,'#3b2a56');const f=Math.round((bw-2)*p);bx(bx0+1,by+1,f,bh-2,dk);bx(bx0+1,by+1,f,bh-4,col);bx(bx0+2,by+2,Math.max(0,f-2),1,'#ffffff66');if(B&&BOSS[B].d2){bx(bx0+bw/2-.5,by-1,2,bh+2,CR);}
 tx(fmt(js)+' / '+fmt(c.quota),bx0+bw/2,by+8.2,9,'#fff8ec','center','#1a1028');return{x,y,w,h};}
function rightCol(x,y,o={}){const pk=G.g.peek(),R=RUN,c=R.cfg;let Y=y;
 /* next + drops */let h=48;pan(x,Y,LW,h);const nw=52;tx('Next',x+7,Y+11,9,BR);const nl=pk.nxt,rr=Math.min(13,ARW[nl]/2*.95);if(pk.nxtSp==='stone')drawStone(U.c,x+19,Y+29,11);else fru(nl,x+20,Y+29,rr);const fq=pk.fq||[];fq.slice(0,3).forEach((f,i)=>{tx('then',x+34,Y+20,6,MU);fru(f[0],x+42+i*11,Y+31,5.2);});bx(x+nw+8,Y+6,1,h-12,RG1);
 const dl=o.dl??pk.dl,dm=c.drops,lo=dl<=5;tx('Drops',x+nw+14,Y+11,9,BR);tx(dl,x+nw+32,Y+32,23,lo?'#ff7b84':CR,'center');sb(x+nw+13,Y+37,LW-nw-19,6,'#0d0716',1);bx(x+nw+14,Y+38,Math.round((LW-nw-21)*Math.min(1,dl/dm)),4,lo?'#e63946':'#1f9c90');bx(x+nw+14,Y+38,Math.round((LW-nw-21)*Math.min(1,dl/dm)),1,'#ffffff55');Y+=h+4;
 /* mult */h=25;pan(x,Y,LW,h,{fill:'#3a2370',ring:'#8a5cf0'});tx('Mult',x+7,Y+16.5,11,'#d9c6f5');tx('×'+o.mult,x+LW-7,Y+19,19,'#fff','right','#1a1028');Y+=h+4;
 /* tools */const ts=RG.ts(R);h=16+ts*21;pan(x,Y,LW,h,{hd:12});tx('Tools',x+6,Y+10,9,'#8ddcff');for(let i=0;i<ts;i++){const t=R.tl[i],ry=Y+16+i*21;if(!t){til('',x+5,ry,{e:1});tx('Empty',x+26,ry+11,8,'#7d6a99');continue;}const d=TL[t.id],nd=RG.need(R,t.id),cg=(o.chg||[])[i]??nd,rd=cg>=nd;if(rd)bx(x+3,ry-1.5,LW-6,19.5,'#1f4a5e');til(t.id,x+5,ry,{col:CY});tx(d.n,x+26,ry+7,8.5,CR);if(rd)tx('Ready',x+26,ry+15,7.5,GO);else{sb(x+26,ry+9,48,6,'#0d0716',1);for(let k=0;k<nd;k++)bx(x+27+k*46/nd,ry+10,Math.max(1,46/nd-1),4,k<cg?CY:'#3b2a56');}
  if(U.deck)pad(['X','Y','RB'][i],x+LW-6-(i>1?15:11),ry+2);else keycap(String(i+1),x+LW-17,ry+2,{on:rd});if(o.hl==='tl'+i)ring(x+2,ry-2.5,LW-4,21);}Y+=h+4;
 /* coins */h=19;pan(x,Y,43,h);coin(x+7,Y+5.5);tx(R.coins,x+19,Y+14,12,GO);btn('Run Info',x+46,Y,LW-46,h-2,'#f4bb4a',{z:8,dx:-10});if(U.deck)pad('view',x+LW-15,Y+3);else keycap('Tab',x+LW-20.5,Y+2.5);Y+=h+4;
 /* boss of this depth */const bid=RG.boss(R),B=BOSS[bid],on=c.boss===bid,ph=o.ph2,txt=(ph?B.d2:RG.bt(R,bid,'d'))||'',ln=rich(kwH(txt),0,0,LW-13,7.5,CR,8,1)>44,bz=ln?6.8:7.5,bl=ln?7.2:8,tyh=rich(kwH(txt),0,0,LW-13,bz,CR,bl,1);h=34+tyh+4;pan(x,Y,LW,h,{ring:on?CO:RG1,fill:on?'#4a1f33':PL});til(bid,x+5,Y+5,{col:CO});tx(on?(ph?'Boss, phase 2':'Boss'):'Boss of depth '+R.depth,x+26,Y+10,7,on?'#ffb5aa':MU);tx(B.n,x+26,Y+19,9.5,on?'#ff9a8c':CR);rich(kwH(txt),x+7,Y+31,LW-13,bz,CR,bl);
return Y+h;}
function jarScr(o){world();U.deck=o.deck;const t=target(o),L=buildCol(MG,MG,o);const R0=U.W-MG-LW;rightCol(R0,MG,o);
 if(o.hover){const p=L.pos[o.hover];card(Object.assign({x:MG+LW+7,y:p[1]-6,ay:p[1]+8,arr:'l'},o.card));}
 const y=U.H-17;if(o.deck){prompts([[['LS'],'Aim'],[['A'],'Drop'],[['menu'],'Menu']],MG+4,y,'left',1);}
 else{prompts([[['A','D'],'Aim'],[['Space'],'Drop'],[['Esc'],'Menu']],MG+4,y);}
 if(o.mouse)mouse(...o.mouse);}
/* the pointer, drawn as a pixel hand arrow */
function mouse(x,y){const G0=['k.........','kk........','kwk.......','kwwk......','kwwwk.....','kwwwwk....','kwwwwwk...','kwwwwwwk..','kwwwwkkkk.','kwkwwk....','kk.kwwk...','k..kwwk...','....kk....'];G0.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.')bx(x+i,y+j,1,1,q==='k'?K1:'#fff');}));}
