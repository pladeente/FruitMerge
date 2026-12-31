/* pc.js (31 Dec 2026): the jar on a PC (layout 1 in docs/pc-layout/LAYOUT-NOTES.md; the user approved docs/pc-layout/pc on 23 Dec and picked the full version again on 31 Dec). A mouse and a window of at least 426 x 256 cells.
   It stands on wide.js: G.wd is on too, so the canvas fills the window, every scene and all weather reach its edges, and the live parts (charm slots, tools, coins, Run Info, the boss's face) are the same elements. Its own are the sizes and the places: wide.js hands over in wdFit, wdCols, wdSync and wdTip while G.pc is on, and pc.css only speaks to #app.pc. Nothing here runs on a touch device.
   On only while a jar is up (played or paused). Between jars the window looks as it always has until those screens are drawn for a PC: pcTick watches for the change.
   Left: charms with their names, Orchard, bag. Right: Next and Drops, Mult, tools with their keys, coins and Run Info, the boss of the depth. */
const PC={W:426,H:256,MG:6,LW:106,HD:13},pcFine=()=>!WDQ[0].matches;
/* the cell in device px: the biggest whole one with 256 across the window's height, half steps under 768 px, and never so big that the width falls under 426 */
function pcCell(w,h,D){const H=h*D,W=w*D;let n=H>=768?Math.floor(H/PC.H):Math.floor(H/PC.H*2)/2;if(UIS<1)n-=n>3?1:.5;while(n>1.5&&W/n<PC.W)n-=.5;return n/D>=1.75&&W/n>=PC.W&&H/n>=PC.H-1?n:0;}
const pcFits=()=>{const A=$('#app');return !!pcCell(A.clientWidth,A.clientHeight,window.devicePixelRatio||1);};
const pcOn=()=>pcFine()&&G.mode==='rogue'&&(!!G.rs||!!G.g&&!!RUN&&(G.state==='play'||G.state==='pause'))&&pcFits();
function pcTick(){if(!G.g||G.mode!=='rogue'||!pcFine())return;if(pcOn()!==!!G.pc)fit();}
/* ---- pieces ---- */
/* an item's tile at the window's own pixels: half a cell of outline, one of ring, so a 24 px picture always lands on whole pixels */
function pcTile(S,n,col,bg){return wdImg(['pt',S,n,col,bg].join(),S,S,c=>{const o=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(n)),bx=(i,f,q)=>{c.fillStyle=f;c.fillRect(i+q,i,S-2*i-2*q,S-2*i);c.fillRect(i,i+q,S-2*i,S-2*i-2*q);};bx(0,WPC.k,r);if(col==='r4'){bx(o,PXR4[0],o);c.globalCompositeOperation='source-atop';for(let y=o;y<S-o;y+=o)for(let x=o;x<S-o;x+=o){c.fillStyle=PXR4[Math.floor((x+y)/o/3)%3];c.fillRect(x,y,o,o);}c.globalCompositeOperation='source-over';c.fillStyle=WPC.k;c.fillRect(0,0,S,o);c.fillRect(0,S-o,S,o);c.fillRect(0,0,o,S);c.fillRect(S-o,0,o,S);c.clearRect(0,0,o,o);c.clearRect(S-o,0,o,o);c.clearRect(0,S-o,o,o);c.clearRect(S-o,S-o,o,o);}else bx(o,col,o);const q=o+r;c.fillStyle=bg;c.fillRect(q,q,S-2*q,S-2*q);});}
const pcKeyI=(w,on)=>wdImg('pk'+w+on,w,12,c=>{wdBx(c,0,0,w,12,WPC.k,1);c.fillStyle='#b08f68';c.fillRect(1,1,w-2,10);c.fillStyle=on?WPC.cy:WPC.cr;c.fillRect(1,1,w-2,8);c.fillStyle='#fff';c.fillRect(1,1,w-2,1);});
const pcKW=k=>Math.max(10,Math.ceil(wuW(k,7))+6),pcKey=k=>{const w=pcKW(k);return`<kbd style="width:${w*WU}px;background-image:${pcKeyI(w,0).replace(/"/g,'')}">${k}</kbd>`;};
const pcMt=m=>'×'+(m<10?+m.toFixed(1):m<1e4?Math.round(m):shortN(m));
function pcBuild(){if(WDE.pcM)return;const E=WDE,mk=(t,id,h)=>{const e=document.createElement(t);e.id=id;e.innerHTML=h;E.wd.appendChild(e);return E[id]=e;};
 mk('div','pcM','<b>Mult</b><strong></strong>').className='wpn';mk('div','pcP','');
 const d=document.createElement('small');d.className='pkdp';E.wdT.querySelector('.r1').insertBefore(d,E.wdT.querySelector('.r1 em'));E.pcd=d;
 const s=document.createElement('s');s.innerHTML='<i></i>';E.wdN4.appendChild(s);E.pcb=s.firstChild;
 E.pcP.addEventListener('click',e=>{if(e.target.closest('[data-m]')&&G.state==='play')iGo('op');});}
/* ---- where things go ---- */
function pcLay(w,h,DR){pcBuild();const n=pcCell(w,h,DR)||Math.max(1.5,h*DR/PC.H),W=w*DR/n,H=h*DR/n,cw=PC.LW,X=PC.MG,XR=W-PC.MG-cw,E0=X+cw,A=$('#app');WU=n/DR;
 /* a 24 px picture at a whole number of screen pixels, about 13 cells wide, and the tile that holds it */
 const k=Math.max(1,Math.round(13*n/24+.15)),T=Math.max(16,Math.ceil(24*k/n)+3);WL={W,H,sf:X,cw,X,XR,E0,T,pc:1};
 const v=document.documentElement.style,o={u:1,wl:0,wr:0,wg:E0+6,wcy:0,wx0:X,wcw:cw,pt:T};for(const q in o)v.setProperty('--'+q,o[q]*WU+'px');v.setProperty('--pi',24*k/DR+'px');v.setProperty('--po',Math.floor((T*n-24*k)/2)/DR+'px');
 const S=Math.round(T*n),s=A.style;WRC.forEach((c,i)=>s.setProperty('--pt'+i,pcTile(S,n,i===4?'r4':c,i===5?'#3b2650':i===6?'#c6ccd6':'#f1e2c6')));s.setProperty('--pte',pcTile(S,n,'#4a3a66','#241636'));s.setProperty('--ptt',pcTile(S,n,WPC.cy,'#f1e2c6'));s.setProperty('--ptc',pcTile(S,n,WPC.co,'#fff3e6'));s.setProperty('--pk0',pcKeyI(10,0));s.setProperty('--pk1',pcKeyI(10,1));
 const gap=(W-2*E0-8)*WU;G.wdG=gap/G.vk;G.wdT=Math.max(1,6.5*WU/(13*FS*G.vk))/* pop-ups: a phone's 11 px is tiny on a monitor */;G.wdH=36*WU/G.vk-G.ovY;WL.gap=gap;G.wdK={};pcCols();}
const pcN=()=>{const R=RUN;return[Math.max(1,RG.slots(R)),Math.max(RG.os(R),R.or.length),Math.max(RG.ts(R),R.tl.length)+R.ch.filter(c=>CH[c.id]&&CH[c.id].act).length];};
function pcCols(){const E=WDE,L=WL,R=RUN,A=$('#app');if(!R||!L||!L.pc)return;const{X,XR,cw,H,W,T,E0}=L,[cs,os,ts]=pcN(),HD=PC.HD,P=T+3,per=Math.floor((cw-8)/P),bn=Math.max(RG.bagMx(R),wdBag().length),y1=H-24;
 L.key=[cs,os,ts,false].join()+'b'+wdBag().length;const bh=n=>HD+4+Math.ceil(n/per)*P;
 /* the charms: a row each with its name while they all fit, else pictures alone */
 const rest=bh(Math.max(1,os))+4+bh(Math.max(1,bn))+4,rp=T+2;let y=PC.MG;const nm=y+HD+6+cs*rp+4+rest<=y1;L.nm=nm;A.classList.toggle('pcg',!nm);
 let cl=nm?1:per,cp=P;if(!nm)while(y+HD+4+Math.ceil(cs/cl)*P+4+rest>y1&&cl<cs){cl++;cp=(cw-10-T)/(cl-1);}
 const ch=nm?HD+6+cs*rp:HD+4+Math.ceil(cs/cl)*P,hs=$('#hd .t'),t0=y+HD+(nm?3:4);wdPb(E.wdC,X,y,cw,ch,{hd:HD-1});Object.assign(hs.style,{left:(X+(nm?3:5))*WU+'px',top:t0*WU+'px',width:(cw-6)*WU+'px'});const hv=(k,v)=>hs.style.setProperty(k,v);hv('--cl',cl);hv('--cp',(nm?cw-6:cp)*WU+'px');hv('--cr',(nm?rp:P)*WU+'px');
 y+=ch+4;const oh=bh(Math.max(1,os));wdPb(E.wdO,X,y,cw,oh,{hd:HD-1});hv('--ox',(nm?2:0)*WU+'px');hv('--oy',(y+HD+4-t0)*WU+'px');hv('--ol',per);A.style.setProperty('--op',P*WU+'px');
 y+=oh+4;wdPb(E.wdB,X,y,cw,bh(Math.max(1,bn)),{hd:HD-1});E.wdB.hidden=false;E.wdB.style.setProperty('--bp',P*WU+'px');L.bper=per;y+=bh(Math.max(1,bn))+4;L.fy=y;L.fb=H-22;L.mx=X;L.mw=cw;L.fm=L.fb;
 /* the board over the jar */
 const bw=Math.min(176,Math.floor(W-2*E0-10)),tx=Math.round(W/2-bw/2);L.tw=bw;L.tx=tx;wdPb(E.wdT,tx,4,bw,28,{fill:'#241636'});const bb=$('#bossB'),cu=$('#cuB');wdPlc(bb,tx-5,3,29,29);bb.style.backgroundImage=wdImg('bb',29,29,c=>{wdBx(c,0,0,29,29,WPC.k,2);wdBx(c,1,1,27,27,WPC.co,2);wdBx(c,2,2,25,25,'#fff3e6',1);});cu.style.right=(W-tx-bw+5)*WU+'px';cu.style.top=33*WU+'px';
 /* the numbers */
 let Y=PC.MG;L.nw=cw;wdPb(E.wdN,XR,Y,cw,48);Y+=52;wdPb(E.pcM,XR,Y,cw,25,{fill:'#3a2370',ring:'#8a5cf0'});Y+=29;
 /* the tools, a row each. Past what fits (the boss needs about 60) they stand two to a row without their names */
 const tr=T+5,fit1=Y+HD+3+ts*tr+4+23+60<=H-6,tc=fit1?1:2,tq=fit1?tr:T+4,th=HD+3+Math.ceil(ts/tc)*tq,tb=$('#tb');A.classList.toggle('pc2',!fit1);wdPb(E.wdL,XR,Y,cw,th,{hd:HD-1});Object.assign(tb.style,{left:(XR+3)*WU+'px',top:(Y+HD+1)*WU+'px'});tb.style.setProperty('--tn',tc);tb.style.setProperty('--tc',(fit1?cw-6:(cw-6)/2)*WU+'px');tb.style.setProperty('--tr1',tq*WU+'px');
 {let z=8.5*TZ;for(const n of[...R.tl.map(t=>TL[t.id].n),...R.ch.filter(c=>CH[c.id]&&CH[c.id].act).map(c=>CH[c.id].n)])z=Math.min(z,wuZ(n,8.5*TZ,cw-T-29,6.5));tb.style.setProperty('--tf',z);}
 Y+=th+4;const co=$('#coins'),ib=$('#iB');wdPb(co,XR,Y,43,19);wdBb(ib,XR+46,Y,cw-46,19,[244,187,74]);ib.style.setProperty('--pkt',pcKeyI(pcKW('Tab'),0));ib.style.setProperty('--pkw',pcKW('Tab')*WU+'px');Y+=23;
 L.ry=Y;L.rl=H-5;E.wdR.dataset.k='';if(RUN.tgr)setTimeout(tgAt,0);
 /* the keys, bottom left */
 const ks=[[['A','D'],'Aim'],[['Space'],'Drop'],[['Esc'],'Menu']],pw=ks.reduce((a,[k,t])=>a+k.reduce((b,q)=>b+pcKW(q)+1,0)+2+Math.ceil(wuW(t,7))+8,0);wdPlc(E.pcP,X,H-20,pw,16);E.pcP.style.backgroundImage=wdImg('pp'+pw,pw,16,c=>{c.globalAlpha=1;wdBx(c,0,0,pw,16,WPC.k+'d1',2);});E.pcP.innerHTML=ks.map(([k,t])=>`<${t==='Menu'?'button data-m="1"':'span'}>${k.map(pcKey).join('')}<b>${t}</b></${t==='Menu'?'button':'span'}>`).join('');
 G.wdK={};}
/* ---- every frame, after wdSync's own: only what changed ---- */
/* what a charm that grows is at now, short: +3, ×1.4 */
function pcV(c){const d=CH[c.id];if(!d)return'';if(d.now){const t=String(d.now(c)).replace(/<[^>]+>/g,'').replace(/^Now /,'').replace(/\.$/,'');return/^[+×]?[\d.,]+%?$/.test(t)?t:'';}return d.live==='x'?'×'+num((d.x0||1)+(c.v||0)):d.live?'+'+num(c.v||0):'';}
function pcNames(){const L=WL,t=$('#hd .t');if(!t.classList.contains('ch'))return;const vs=L.nm?RUN.ch.map(pcV):[],k=vs.join('|')+'|'+L.nm+L.T+TZ;if(t.firstChild&&t.firstChild._pc===k)return;const n=RG.slots(RUN);
 for(let i=0;i<n;i++){const e=t.children[i];if(!e||e.classList.contains('orc'))break;let s=e.querySelector('.pknm');if(!L.nm){if(s)s.remove();continue;}if(!s){s=document.createElement('span');s.className='pknm';e.appendChild(s);}const c=RUN.ch[i],nm=c?CH[c.id].n:'Empty',v=vs[i]||'';s.innerHTML=`<b>${nm}</b>${v?`<em${v[0]==='×'?' class="x"':''}>${v}</em>`:''}`;const vw=v?wuW(v,8*TZ)+4:0;s.style.setProperty('--nf',wuZ(nm,8.5*TZ,L.cw-6-L.T-8-vw-4,6));}
 if(t.firstChild)t.firstChild._pc=k;}
function pcTe(s,lf){return s.done||lf<=0&&!s.gold?'Cleared':s.ph>1?'Phase '+s.ph:s.boss?s.mk.length?'Phase 2 at '+(Math.abs(s.mk[0]-.5)<.001?'half':Math.abs(s.mk[0]-1/3)<.01?'a third':Math.round(s.mk[0]*100)+'%'):'':shortN(lf)+' to go';}
function pcSync(s){const E=WDE;pcNames();wdS('pm',pcMt(s.m),v=>{const e=E.pcM.lastChild;e.textContent=v;e.style.setProperty('--mz',wuZ(v,19,58));});
 wdS('pd','Depth '+RUN.depth+(RUN.depth<=RG.nd(RUN)?' of '+RG.nd(RUN):''),v=>{E.pcd.textContent=v;wdTf();});
 const d=G.g.dr();if(d){const[dl,dm,,,ck]=d;wdS('pb',Math.round(clampN((ck?dl/2.5:dl)/Math.max(1,ck?dm/2.5:dm),0,1)*100)+(E.wdN4.classList.contains('lo')?'l':''),v=>E.pcb.style.width=parseInt(v)+'%');}
 pcBoss(s);}
/* the boss of the depth: its rule is up from the first jar, in red on its own. In a race the rival's panel stands there */
function pcBoss(s){const e=WDE.wdR,L=WL,on=!!s.boss,id=s.boss||RG.boss(RUN),k=[id,on,s.ph,s.stn,RUN.depth,L.ry,L.rl,TZ].join();if(e.dataset.k===k)return;e.dataset.k=k;e.hidden=!id||!BOSS[id]||!!RUN.tgr;if(e.hidden)return;
 const p=e.firstChild,room=L.rl-L.ry,ph=on&&s.ph>1,d0=dsc(RG.bossD0(RUN,id)),d2=ph?dsc(s.ph>2&&BOSS[id].d3||RG.bossD0(RUN,id,RUN.depth,1)):'',hd=`<span class="pch"><i class="pct">${ic(icn(id))}</i><small>${on?ph?'Boss, phase '+s.ph:'Boss':'Boss of depth '+RUN.depth}</small><b>${BOSS[id].n}</b></span>`;
 p.style.setProperty('--bn',wuZ(BOSS[id].n,9.5*TZ,L.cw-L.T-17,7));let h=0;const T=s.stn>=0&&on?[`<b>Stunned:</b> ${RG.stnT(id,s.stn)}`]:ph?[`<i>${d0}</i><b class="phl">Phase ${s.ph}</b>${d2}`,d2,kwH(s.ph>2&&BOSS[id].d3||RG.bossD0(RUN,id,RUN.depth,1))]:[d0,kwH(RG.bossD0(RUN,id))];wdPlc(e,L.XR,L.ry,L.cw,room);
 const go=(t,z)=>{p.style.setProperty('--rf',z);p.innerHTML=hd+`<span class="pcr">${t}</span>`;return h=Math.ceil((p.offsetTop+p.offsetHeight)/WU)+6;};
 let ok=0;for(const t of T){for(const z of[7.5*TZ,7*TZ,6.5*TZ,6.5])if(go(t,z)<=room){ok=1;break;}if(ok)break;}if(!ok)go('Click for the rule',7.5*TZ);if(h>room+2){e.hidden=true;return;}wdPb(e,L.XR,L.ry,L.cw,h,on?{ring:WPC.co,fill:'#4a1f33'}:{});e.classList.toggle('on',on);}
/* ---- the card of an item, beside its column. Under the pointer it only tells (no buttons, the jar goes on); a click opens it with its buttons and the jar waits, as on a phone ---- */
function pcTip(t,el){const L=WL,z=TZ,cw=128,b=el.getBoundingClientRect(),a=$('#app').getBoundingClientRect(),lf=b.left+b.width/2-a.left<a.width/2,mh=(L.H-10)*WU,st=t.style;t.classList.add('wtp','pctp');el.classList.add('wsel');st.setProperty('--wu',WU+'px');st.setProperty('--wz',z);st.setProperty('--wn',getComputedStyle(el).getPropertyValue('--wn')||'#fff2d8');st.width=cw*WU/z+'px';st.maxHeight=mh/z+'px';
 for(const g of t.querySelectorAll('.tb .go')){const gd=!/tipx|sell/.test(g.dataset.a||'')&&!g.disabled,w=Math.max(20,Math.round(g.offsetWidth*z/WU));g.classList.toggle('gd',gd);g.style.setProperty('--bu',wdBtn(w,20,gd?[244,187,74]:[91,63,140],'up'));g.style.setProperty('--bd',wdBtn(w,20,gd?[244,187,74]:[91,63,140],'dn'));}
 const ch=Math.round(t.offsetHeight*z/WU),y=clampN(b.top-a.top-5*WU,5*WU,Math.max(5*WU,(L.H-ch-5)*WU));st.setProperty('--wf',wdPan(cw,ch,{fill:'#241636',ring:WPC.cy}));st.left=(a.left+(lf?L.E0+6:L.XR-6-cw)*WU)/z+'px';st.top=(a.top+y)/z+'px';}
let pcHv=null,pcHt=0;
function pcHvX(){clearTimeout(pcHt);if(pcHv){pcHv=null;const t=$('#tip');if(t&&t.classList.contains('hov'))tipClose();}}
function pcHvO(el){if(!G.pc||G.state!=='play'||!el.isConnected||$('#tip'))return;const d=el.dataset;if(el.id==='wdR'||el.id==='bossB'){const h=G.g.hs(),id=h.boss||RG.boss(RUN);if(!BOSS[id])return;tipShow(el,`<div class="th">${tile(id,'r3')}<div><b>${BOSS[id].n}</b><br><small class="chip">${h.boss?'Boss':'Boss of depth '+RUN.depth}</small></div></div><p>${dsc(RG.bossD0(RUN,id))}</p>${BOSS[id].d2?`<p><b class="phl">Phase 2</b></p><p>${dsc(RG.bossD0(RUN,id,RUN.depth,1))}</p>`:''}${BOSS[id].d3?`<p><b class="phl">Phase 3</b></p><p>${dsc(BOSS[id].d3)}</p>`:''}`);}
 else if(d.k){const u=USB[d.k];if(!u)return;tipShow(el,`<div class="th">${tile('us_'+d.k,'r'+u.r)}<div><b class="nr${u.r}">${u.n}</b><br>${chip(u.r)}</div></div><p>${dsc(u.d)}</p>`);}
 else if(d.l){const i=RUN.ch.findIndex(c=>c.id===d.l);if(i<0)return;tipOpen(el,'ch',i);}else if(d.t!=null)tipOpen(el,'tl',+d.t);else if(d.o!=null)tipOpen(el,'or',+d.o);else if(d.i!=null)tipOpen(el,'ch',+d.i);const t=$('#tip');if(!t)return;t.classList.add('hov');t.querySelectorAll('.tb').forEach(q=>q.remove());pcTip(t,el);pcHv=el;}
const PCHQ='#hd .slot[data-i],#hd .slot[data-o],#tb .tlb[data-t],#tb .tlb[data-l],#wdB [data-k],#wdR,#bossB';
addEventListener('pointerover',e=>{if(!G.pc||e.pointerType==='touch')return;const el=e.target.closest&&e.target.closest(PCHQ);if(el===pcHv&&el)return;pcHvX();if(el)pcHt=setTimeout(()=>pcHvO(el),pcHv?0:140);});
addEventListener('pointerdown',pcHvX,true); /* before the card's own listener, or the press that should act would only close it */
document.addEventListener('pointerleave',pcHvX);
/* what the mouse clicked must not keep the keyboard's ring, or Space would press it again */
addEventListener('click',()=>{if(!G.pc)return;const a=document.activeElement;if(a&&a.closest&&a.closest('#hd,#wd,#tb,#iB,#bossB,#coins'))a.blur();});
/* ---- keys: Esc the menu, Tab or I Run Info (the same again goes back to the jar), 1 to 9 the tools, then what a Legendary does ---- */
addEventListener('keydown',e=>{if(!G.pc||e.ctrlKey||e.altKey||e.metaKey||typeof DM!=='undefined'&&DM)return;const k=e.key,tx=e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName),q=()=>{e.preventDefault();e.stopImmediatePropagation();};pcHvX();
 const inf=k==='Tab'||k==='i'||k==='I';if(G.state==='pause'){if(tx||e.repeat)return;if(G.tipP&&(k==='Escape'||inf)){q();tipClose();}else if(G.bgP&&k==='Escape'){q();bagClose();}else if(iOn()&&!G.tutP&&(k==='Escape'||inf)){q();snd('ui');rsm();}else if(k==='Tab')e.preventDefault();return;}
 if(G.state!=='play'||tx)return;if(k==='Escape'&&!e.repeat){const a=$('#tb .tlb.arm');if(a){q();a.click();a.blur();return;}}if(k==='Escape'||inf){q();if(!e.repeat)iGo(inf?'ri':'op');return;}if(k==='A'||k==='D'){q();G.g.nudge((k==='A'?-1:1)*G.W/24);return;}
 if(G.g.pk&&G.g.pk(k)){q();return;}if(/^[1-9]$/.test(k)){const b=$('#tb').children[+k-1];if(+k>4||b&&b.dataset.l){q();if(!e.repeat&&b&&!b.disabled)b.click();}}},true);
const PCT=[['Drag to aim, let go to drop.','Move the mouse to aim, click to drop.'],['They sit in the row at the top, 5 at most.','They sit on the left, 5 at most.'],['Your tools are at the bottom.','In a jar your tools are on the right.']];
WDQ[0].addEventListener&&WDQ[0].addEventListener('change',()=>fit());
