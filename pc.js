/* pc.js (31 Dec 2026): the jar and the run map on a PC (layout 1 in docs/pc-layout/LAYOUT-NOTES.md; the user approved docs/pc-layout/pc on 23 Dec and picked the full version again on 31 Dec). A mouse and a window of at least 426 x 256 cells.
   It stands on wide.js: G.wd is on too, so the canvas fills the window, every scene and all weather reach its edges, and the live parts (charm slots, tools, coins, Run Info, the boss's face) are the same elements. Its own are the sizes and the places: wide.js hands over in wdFit, wdCols, wdSync and wdTip while G.pc is on, and pc.css only speaks to #app.pc. Nothing here runs on a touch device.
   G.pc is on only while a jar is up (played or paused). Between jars (pcScr) a PC gets the sideways screens of wide-ui.js and shopfront.js at its own cell size (pcWC, #app.pcs), and its own map (pcMap). pcTick watches for the change. The menus are still the narrow page.
   Left: charms with their names, Orchard, bag. Right: Next and Drops, Mult, tools with their keys, coins and Run Info, the boss of the depth. */
const PC={W:426,H:256,MG:6,LW:106,HD:13},pcFine=()=>!WDQ[0].matches;
/* the cell in device px: the biggest whole one with 256 across the window's height, half steps under 768 px, and never so big that the width falls under 426 */
function pcCell(w,h,D){const H=h*D,W=w*D;let n=H>=768?Math.floor(H/PC.H):Math.floor(H/PC.H*2)/2;if(UIS<1)n-=n>3?1:.5;while(n>1.5&&W/n<PC.W)n-=.5;return n/D>=1.75&&W/n>=PC.W&&H/n>=PC.H-1?n:0;}
/* the main menu's pages (pckit.js) have a smaller cell than the jar (the user, 31 Dec: a PC's screen is big, keep the menus a reasonable size): 3 px at 1080p, 2 on a small laptop, 4 at 1440p */
function pcMc(w,h,D){const n0=pcCell(w,h,D),H=h*D;if(!n0||H<768)return n0;let n=Math.max(Math.ceil(1.75*D),Math.floor(H/315));if(UIS<1&&(n-1)/D>=1.75)n--;return Math.min(n0,n);}
const pcFits=()=>!!pcCell(innerWidth,innerHeight,window.devicePixelRatio||1);/* the window, not #app: that is still narrow on the way out of the menu, and the first map came up narrow */
const pcOn=()=>pcFine()&&G.mode==='rogue'&&(!!G.rs||!!G.g&&!!RUN&&/^(play|pause|rogue|over)$/.test(G.state))&&pcFits();
/* between jars (pcScr) the screens are the ones of a phone held sideways (wide-ui.js; G.pc is 0, #app has .pcs) with the cell of pcWC */
const pcScr=()=>!!RUN&&(G.state==='rogue'||G.state==='over');
/* the main menu and its pages (pcmenu.js) */
const pcMnu=()=>!RUN&&G.state==='menu'&&pcFine()&&pcFits();
function pcTick(){if(!G.g||G.mode!=='rogue'||!pcFine())return;if((pcOn()?pcScr()?2:1:0)!==(G.wd?G.pc?1:2:0))fit();}
/* their cell: the biggest whole one with 600 x 300 cells in the window (half steps under 768 px), so the shop always has its pages. A small window takes what fits */
function pcWC(w,h,D){const W=w*D,H=h*D,q=H>=768?1:2,f=(a,b)=>Math.floor(Math.min(W/a,H/b)*q)/q;let n=f(600,300);if(UIS<1&&n/D>2)n-=1/q;return n/D>=1.5?n:Math.max(1,Math.min(Math.ceil(1.5*D*2)/2,Math.floor(Math.min(W/440,H/236)*2)/2));}
/* a jar that is paused (Run Info, Almanac, Friends, Options): the pages are the ones between jars, over the jar, which keeps its layout. Only the page takes their cell, until pcLay runs again */
function pcPs(){if(!G.pc||!iOn())return;const A=$('#app'),w=A.clientWidth,h=A.clientHeight,D=window.devicePixelRatio||1,n=pcWC(w,h,D);WU=n/D;ui.style.setProperty('--u',WU+'px');ui.style.setProperty('--pz',(WU*.7).toFixed(3));WG={W:Math.floor(w*D/n),H:Math.floor(h*D/n),sf:10,x0:10,w,h,D,o:G.wuO};WG.nar=WG.W<540;}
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
function pcLay(w,h,DR){pcBuild();ui.style.removeProperty('--u');ui.style.removeProperty('--pz');pcF=null;const n=pcCell(w,h,DR)||Math.max(1.5,h*DR/PC.H),W=w*DR/n,H=h*DR/n,cw=PC.LW,X=PC.MG,XR=W-PC.MG-cw,E0=X+cw,A=$('#app');WU=n/DR;
 /* a 24 px picture at a whole number of screen pixels, about 13 cells wide, and the tile that holds it */
 const k=Math.max(1,Math.round(13*n/24+.15)),T=Math.max(16,Math.ceil(24*k/n)+3);WL={W,H,sf:X,cw,X,XR,E0,T,pc:1};
 const v=document.documentElement.style,o={u:1,wl:0,wr:0,wg:E0+6,wcy:0,wx0:X,wcw:cw,pt:T};for(const q in o)v.setProperty('--'+q,o[q]*WU+'px');v.setProperty('--pi',24*k/DR+'px');v.setProperty('--po',Math.floor((T*n-24*k)/2)/DR+'px');
 const S=Math.round(T*n),s=A.style;WRC.forEach((c,i)=>s.setProperty('--pt'+i,pcTile(S,n,i===4?'r4':c,i===5?'#3b2650':i===6?'#c6ccd6':'#f1e2c6')));s.setProperty('--pte',pcTile(S,n,'#4a3a66','#241636'));s.setProperty('--ptt',pcTile(S,n,WPC.cy,'#f1e2c6'));s.setProperty('--ptc',pcTile(S,n,WPC.co,'#fff3e6'));s.setProperty('--pk0',pcKeyI(10,0));s.setProperty('--pk1',pcKeyI(10,1));s.setProperty('--kbr',`'${kbL('ri')}'`);for(const i of[1,2,3,4]){const k=KB['t'+i]&&kbL('t'+i),w=k&&pcKW(k),p=(q,v)=>k?s.setProperty('--'+q+i,v):s.removeProperty('--'+q+i);p('kb',`'${k}'`);p('kw',w*WU+'px');p('ki',k&&pcKeyI(w,0));}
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
 Y+=th+4;const co=$('#coins'),ib=$('#iB');wdPb(co,XR,Y,43,19);wdBb(ib,XR+46,Y,cw-46,19,[244,187,74]);ib.style.setProperty('--pkt',pcKeyI(pcKW(kbL('ri')),0));ib.style.setProperty('--pkw',pcKW(kbL('ri'))*WU+'px');Y+=23;
 L.ry=Y;L.rl=H-5;E.wdR.dataset.k='';if(RUN.tgr)setTimeout(tgAt,0);
 /* the keys, bottom left */
 const ks=[[[kbL('al'),kbL('ar')],'Aim'],[[kbL('dr')],'Drop'],[['Esc'],'Menu']],pw=ks.reduce((a,[k,t])=>a+k.reduce((b,q)=>b+pcKW(q)+1,0)+2+Math.ceil(wuW(t,7))+8,0);wdPlc(E.pcP,X,H-20,pw,16);E.pcP.style.backgroundImage=wdImg('pp'+pw,pw,16,c=>{c.globalAlpha=1;wdBx(c,0,0,pw,16,WPC.k+'d1',2);});E.pcP.innerHTML=ks.map(([k,t])=>`<${t==='Menu'?'button data-m="1"':'span'}>${k.map(pcKey).join('')}<b>${t}</b></${t==='Menu'?'button':'span'}>`).join('');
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
function pcHvO(el){if(!pcHvY()||!el.isConnected||$('#tip'))return;const d=el.dataset;if(el.id==='wdR'||el.id==='bossB'){const h=G.g.hs(),id=h.boss||RG.boss(RUN);if(!BOSS[id])return;tipShow(el,`<div class="th">${tile(id,'r3')}<div><b>${BOSS[id].n}</b><br><small class="chip">${h.boss?'Boss':'Boss of depth '+RUN.depth}</small></div></div><p>${dsc(RG.bossD0(RUN,id))}</p>${BOSS[id].d2?`<p><b class="phl">Phase 2</b></p><p>${dsc(RG.bossD0(RUN,id,RUN.depth,1))}</p>`:''}${BOSS[id].d3?`<p><b class="phl">Phase 3</b></p><p>${dsc(BOSS[id].d3)}</p>`:''}`);}
 else if(d.k){const u=USB[d.k];if(!u)return;tipShow(el,`<div class="th">${tile('us_'+d.k,'r'+u.r)}<div><b class="nr${u.r}">${u.n}</b><br>${chip(u.r)}</div></div><p>${dsc(u.d)}</p>`);}
 else if(d.l){const i=RUN.ch.findIndex(c=>c.id===d.l);if(i<0)return;tipOpen(el,'ch',i);}else if(d.t!=null||d.tl!=null)tipOpen(el,'tl',+(d.t||d.tl));else if(d.o!=null)tipOpen(el,'or',+d.o);else if(d.i!=null)tipOpen(el,'ch',+d.i);const t=$('#tip');if(!t)return;t.classList.add('hov');t.querySelectorAll('.tb').forEach(q=>q.remove());(G.pc?pcTip:wuTip)(t,el);pcHv=el;}
/* under the pointer a card only tells: in a jar being played, and between jars on what you hold */
const pcHvY=()=>G.pc?G.state==='play':!!(G.wd&&G.wuO&&pcScr()&&pcFine());
const PCHQ='#hd .slot[data-i],#wdK [data-tl],#hd .slot[data-o],#tb .tlb[data-t],#tb .tlb[data-l],#wdB [data-k],#wdR,#bossB';
addEventListener('pointerover',e=>{if(!pcHvY()||e.pointerType==='touch')return;const el=e.target.closest&&e.target.closest(PCHQ);if(el===pcHv&&el)return;pcHvX();if(el)pcHt=setTimeout(()=>pcHvO(el),pcHv?0:140);});
addEventListener('pointerdown',pcHvX,true); /* before the card's own listener, or the press that should act would only close it */
document.addEventListener('pointerleave',pcHvX);
/* what the mouse clicked must not keep the keyboard's ring, or Space would press it again */
addEventListener('click',()=>{if(!G.pc&&!(pcFine()&&pcScr()))return;const a=document.activeElement;if(a&&a.closest&&a.closest('#hd,#wd,#tb,#iB,#bossB,#coins,.wus'))if(!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))a.blur();});
/* ---- the map between jars (docs/pc-layout/pc/4-run-map.png): the sideways screen's left column, the map with the run's bosses over it (a click opens the run map), and on the right the jar, every rule ahead in full, the skip ticket, Start jar ---- */
/* what stands ahead: [kind, id, name, when, its rule in plain words] */
function pcAhd(){const R=RUN,id=RG.boss(R),mid=R.jar<2?RG.mid(R):null,[e,o,f]=RG.curse(R,R.depth),L=[];if(mid)L.push(['m',mid,BOSS[mid].n,R.jar===1?'Mini boss, this jar':'Mini boss, jar 2',RG.bossD0(R,mid)]);L.push(['b',id,BOSS[id].n,R.jar===2?'Boss, this jar':'Boss, jar 3',RG.bossD0(R,id)]);
 if(!RG.has(R,'flag')){if(CUR[e])L.push(['e',e,CUR[e].n,'Curse on the boss jar',RG.curD(e,f)]);if(CUR[o])L.push(['o',o,CUR[o].n,R.up.hardy?'Curse, Hardy stops it':'Curse from phase 2',CUR[o].d()]);}return L;}
function pcMap(J,bk,g){pcF=null;/* after a run the menu's keys start at Continue */const{W,H,sf,x0,lw}=g,R=RUN,cf=RG.jarCfg(R),q=WU*g.D,n=RG.nd(R),d=R.depth;
 /* the sizes: the map at a whole scale, the row of bosses over it, the right column gets the rest */
 const top=RG.ends(R)?n:Math.max(n,d+1),a0=d<=n?1:d-6,bs=[];for(let i=a0;i<=Math.min(top,a0+7);i++)bs.push(i);const tw=k=>24*k/q+3,aw=W-sf-x0-22/* the map and the right column */;
 let k=Math.max(1,Math.round(14*q/24)),z=Math.max(1,Math.floor((H-8)*q/MH));while(z>1&&(MH*z/q+17+tw(k)>H||aw-MW*z/q<200))z--;wuMpS=Math.max(1,Math.round(z*Math.min(3,g.D)/g.D));const mw=MW*z/q,mh=MH*z/q;while(tw(k+1)<=27&&mh+20+tw(k+1)<=H&&aw-bs.length*(tw(k+1)+2)>=208)k++;
 const T=tw(k),rh=T+5,rw=Math.floor(Math.min(240,aw-Math.max(mw,bs.length*(T+2)))),X=W-sf-rw,l=x0-7,x=Math.round((l+X-mw)/2),y=Math.round((H-mh-8-rh)/2)+rh+4,pit=Math.min(T+6,(X-l-8)/bs.length),bw=pit*bs.length;
 wuA(`<button class="pmr" data-a="rmap" aria-label="Map of the run" title="Map of the run" style="${wuPos(Math.round((l+X-bw)/2),y-4-rh,bw,T)}--mi:${wuPx(24*k/q)}">${bs.map((i,j)=>{const b=RG.boss(R,i),s=i<d?'dn':i===d?'on':'';return`<i class="${s}" style="${wuPos(j*pit+(pit-T)/2,0,T,T)}">${ic(icn(b))}${i<d?`<u>${ic('check')}</u>`:''}</i>`;}).join('')}</button>`);
 wuPn(x-4,y-4,Math.round(mw)+8,Math.round(mh)+8,{ring:'#a9713a',fill:'#6e4420'});
 wuA(`<div class="mpv" style="left:${wuPx(x)};top:${wuPx(y)}"><canvas class="mpc" aria-label="Map of this depth"></canvas>${[0,1,2].map(j=>`<button class="mps${j===J?' cur':''}" data-a="rmst" data-j="${j}" aria-label="${rgMsN(j)}"></button>`).join('')}</div>`);
 /* the jar */let Y=6;wuPn(X,Y,rw,56,{hd:16});wuTx(`Jar ${R.jar+1} of 3`,X+8,Y+13.5,12,{col:'#f4bb4a'});wuTx(jn(),X+rw-8,Y+13,9,{col:WMU,al:'r'});[['Score',wuN(cf.quota),.2,WCR],['Drops',cf.drops,.54,'#5fe0d2'],['Pays',cf.pay,.84,WGO]].forEach(([t,v,u,c],i)=>{const a=X+rw*u;wuTx(t,a,Y+28,9,{col:WMU,al:'c'});if(i>1){const e=wuW(v,18)/2;wuCo(a-e-6,Y+35.5,10);wuTx(v,a+6,Y+47,18,{col:c,al:'c'});}else wuTx(v,a,Y+47,18,{col:c,al:'c'});});Y+=60;
 /* coins, Run Info, the menu and what is held: under the build, or here when the build is too big */
 const nt=wuNt(),low=H-g.cy>=44,bx=low?sf:X,bwd=low?lw:rw,by0=low?H-37:Y,cw=48,nw=nt?36:0;let bX=bx;const bw2=bwd-cw-4-nw;wuPn(bX,by0,cw,30,{fill:'#241636',c:'wucn s',h:`<i class="coin"></i>${R.coins}`});bX+=cw+4;if(nt){wuBt('data-a="wunote" aria-label="What you hold"',ic(nt),bX,by0,32,31,'#7a2850',11);bX+=36;}
 {const kx=!nt,a=Math.round(bw2*.57)-2,b=bw2-a-4;wuBt('data-a="rinfo"','Run Info'+(kx?pcKey(kbL('ri')):''),bX,by0,a,31,'#f4bb4a',kx?10:9.5,'pkb');wuBt('data-a="pcmn"','Menu'+(kx?pcKey('Esc'):''),bX+a+4,by0,b,31,'#523c80',kx?10:9.5,'pkb');}
 if(!low)Y+=35;
 /* from the bottom up: Start jar and the contract, the skip ticket, the shop */
 const by=H-46,ct=R.ct&&!R.tut?R.ct:null;let sx=X,sw=rw,E=by-4;if(ct){const w=58;wuBt('data-a="wuct" aria-label="Contract"',`${ic({short:'hour',high:'sky',thin:'ice'}[ct.id]||icn(CT[ct.id].r||CT[ct.id].cu))}<small>${ct.on?'Signed':'Contract'}</small>`,sx,by,w,40,ct.on?'#7bc950':'#523c80',9,'ic2');sx+=w+4;sw-=w+4;}
 const sk=!(R.tut||R.jar>1||cf.boss)&&RG.skO(R),hp=RG.hz(R,'hpass'),t2=sk&&sk.length>1?25:0,tt=sk?sk.slice(0,hp?2:1).map(k=>SKR[k].n+': '+SKR[k].d).join(' '):'',h=sk?clampN(21+Math.ceil(wuW(tt,9)*1.12/(rw-44-t2))*9.6,42,70):0;
 if(bk&&E-(sk?h+4:0)-33-Y<19+31*Math.ceil(pcAhd().length/2)){bk=0;wuBt('data-a="rshop" aria-label="Back to the shop"','Shop',sx,by,52,40,'#b388eb',12);sx+=56;sw-=56;}/* a low window: the shop stands beside Start jar */
 wuBt('data-a="rgo"','Start jar'+pcKey('Enter'),sx,by,sw,40,'#7bc950',17,'pkb big');
 if(sk){const tx=rw-44-t2,ns=R.up.road?'3 coins, no shop':'No pay, no shop',tz=wuZ('Tap again: '+ns,11,tx-14);E-=h;
  wuA(`<button class="tk wutk" data-a="rskip" style="${wuPos(X,E,rw,h)}${wuPnS(rw,h,{fill:'#f1e2c6',ring:'#b08f68'})}">${skP2(sk)}<span style="left:${wuPx(37+t2)};font-size:${wuPx(tz)}">Skip this jar</span><small style="font-size:${wuPx(wuZ(ns,8.5,tx-18-wuW('Skip this jar',tz)))};right:${wuPx(21)}">${ns}</small>${pcKey('S')}</button>`);wuR(tt,X+37+t2,E+17,tx,h-19,9,{col:'#3b2416',c:'nt wutt'});E-=4;}
 if(bk){wuBt('data-a="rshop"','Back to the shop',X,E-29,rw,29,'#b388eb',12);E-=33;}
 /* what is ahead, each with its whole rule. No room for them all: smaller writing, then the longest rule is a click away, then they stand two to a row */
 const L=pcAhd(),av=E-Y-19,ms=pcMsr(),tx=rw-46;let hs=[],s=9.5,cut=new Set(),pr=0;const go=()=>{hs=L.map((a,i)=>cut.has(i)?31:Math.max(31,16+ms(dsc(a[4]),tx,s)+4));return hs.reduce((a,b)=>a+b,0)<=av;};
 for(s of[...(TZ===1?[]:[9.5*TZ,9*TZ]),9.5,9,8.5,8].filter(q=>q<=9.5*Math.max(1,TZ)))if(go())break;while(!go()&&cut.size<L.length){let m=-1;hs.forEach((h,i)=>{if(!cut.has(i)&&(m<0||h>hs[m]))m=i;});cut.add(m);s=9;}ms.end();
 let rows=hs.reduce((a,b)=>a+b,0);while(rows>av&&pr<L.length>>1){pr++;rows-=31;}/* two to a row, from the end */
 const sp=Math.min(6,Math.max(0,(av-rows)/L.length));wuPn(X,Y,rw,19+rows+sp*(L.length-pr),{hd:13});wuTx('Ahead',X+7,Y+11,10,{col:'#ff9a8c'});wuTx('Click for more',X+rw-7,Y+11,8.5,{col:WMU,al:'r'});let yy=Y+16;
 L.forEach((a,i)=>{const hf=i>=L.length-2*pr,rt=hf&&(i-L.length)%2!==0,w=hf?(rw-8)/2:rw-6,nz=wuZ(a[2],11,hf?w-36:rw-60-wuW(a[3],8.5)),r=cut.has(i)||hf;wuA(`<button class="wuah pca${r?'':' f'}" data-a="rbx" data-k="${a[0]}" data-i="${a[1]}" data-d="${d}" style="${wuPos(X+3+(rt?w+2:0),yy,w,hs[i]+(r?0:sp-1))}">${wuTlS(a[1],'boss tile')}<span><b style="font-size:${wuPx(nz)}">${a[2]}${hf||r?'':`<small>${a[3]}</small>`}</b>${r?`<small>${hf?{o:'Phase 2',e:'Curse',m:'Mini boss',b:'Boss'}[a[0]]:a[3]}</small>`:`<p style="font-size:${wuPx(s)}">${dsc(a[4])}</p>`}</span></button>`);if(!(hf&&!rt))yy+=hs[i]+sp;});
 const cs=G.mpSh&&G.mpSh.v==='ct';wuA(`<div class="mpsh${G.mpSh&&!cs?' on':''}">${G.mpSh&&!cs?rgMst(G.mpSh.j,G.mpSh.v):''}</div>`);const m=wuEnd();m.wuCx=[l,X];mpMount(m);if(cs)wuCt(m);return m;}
ui.addEventListener('click',e=>{if(!e.target.closest('[data-a="pcmn"]'))return;e.stopImmediatePropagation();snd('ui');bGo('op');},true);
/* a mouse clicks: the words of the sideways screens are a phone's */
const pcTap=h=>pcFine()?h.replace(/\b([Tt])ap\b(?![^<]*>)/g,(m,t)=>t==='T'?'Click':'click'):h;
/* how tall a rule stands, in cells: its real writing, set out of sight */
function pcMsr(){const e=document.createElement('p');e.className='pcms';$('#app').appendChild(e);const f=(h,w,z)=>{e.style.width=wuPx(w);e.style.fontSize=wuPx(z);e.innerHTML=h;return Math.ceil(e.offsetHeight/WU);};f.end=()=>e.remove();return f;}
/* ---- the keys that can be changed (Options, Controls: pcmenu5.js) ----
   KBL: [name, what it is, its key, the keys that always do it too, where it counts, what the code below hears]. Where: j in a jar, r anywhere in a run, m on the main menu's pages, a all of them. KB keeps only what was changed (this device). A changed key is turned into the one the rest of the code listens for, so nothing else knows of it. This listener has to be the first one */
const KBL=[['al','Aim left','a',['ArrowLeft'],'j','a'],['ar','Aim right','d',['ArrowRight'],'j','d'],['dr','Drop',' ',['ArrowDown'],'j',' '],['t1','Tool 1','1',[],'j','1'],['t2','Tool 2','2',[],'j','2'],['t3','Tool 3','3',[],'j','3'],['t4','Tool 4','4',[],'j','4'],['ri','Run Info','Tab',[],'r','Tab'],['ps','Pause','p',['Escape'],'r','Escape'],['fs','Fullscreen','F11',[],'a',''],['tn','Next tab','e',[],'m','e'],['tb','Tab before','q',[],'m','q']],KBN={' ':'Space',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Escape:'Esc',Delete:'Del',Insert:'Ins',PageUp:'PgUp',PageDown:'PgDn'};
let KB=store.get('keys',null)||{};
const kbK=a=>KB[a]||KBL.find(e=>e[0]===a)[2],kbN=k=>KBN[k]||(k.length>1?k:k.toUpperCase()),kbL=a=>kbN(kbK(a)),kbO=(a,b)=>a===b||a==='a'||b==='a'||a+b==='jr'||a+b==='rj',kbQ=k=>k.length>1?k:k.toLowerCase();
/* keys that mean something else where this one counts: Enter picks, the arrows move, the digits 5 to 9 are the later tools, and the letters the shop, the map and the menus' own hints use */
const kbNo=(w,k)=>/^(Enter|Escape|Arrow.*|Home|End|Shift|Control|Alt|AltGraph|Meta|CapsLock|NumLock|ScrollLock|ContextMenu|Dead|Process|Unidentified|F(\d|10|12)|(Audio|Media|Browser|Launch).*)$/.test(k)||k==='F11'&&w!=='a'||w!=='m'&&/^[5-9]$/.test(k)||/[ra]/.test(w)&&/^[rcsad ]$/.test(k)||/[ma]/.test(w)&&/^([rstp1-8 ]|Tab|Delete|PageUp|PageDown)$/.test(k);
/* gives a its new key. Another one that had it gets the old key back for it. Returns what to say when it can not be */
function kbSet(a,k){const e=KBL.find(q=>q[0]===a),o=kbK(a);if(k===o)return'';if(kbNo(e[4],k))return`${kbN(k)} can not be used here.`;const L=KBL.filter(q=>q!==e&&kbO(q[4],e[4])&&kbK(q[0])===k);if(L.length>1||L[0]&&(kbNo(L[0][4],o)||o==='F11'||KBL.some(q=>q!==e&&q!==L[0]&&kbO(q[4],L[0][4])&&kbK(q[0])===o)))return`${kbN(k)} is taken: ${L.map(q=>q[1]).join(', ')}.`;for(const[q,v]of[[e,k],...L.map(q=>[q,o])])if(v===q[2])delete KB[q[0]];else KB[q[0]]=v;store.set('keys',KB);return L[0]?`${L[0][1]} is ${kbN(o)} now.`:'';}
const fsOn=()=>!!document.fullscreenElement||matchMedia('(display-mode:fullscreen)').matches;
function fsT(){const d=document;if(d.fullscreenElement)d.exitFullscreen().catch(()=>{});else if(!fsOn()&&d.documentElement.requestFullscreen)d.documentElement.requestFullscreen().then(()=>{const k=navigator.keyboard;if(k&&k.lock)k.lock(['Escape']).catch(()=>{});/* Esc stays the game's Back; held down it still closes fullscreen */}).catch(()=>{});}
addEventListener('keydown',e=>{if(e._kb||e.ctrlKey||e.altKey||e.metaKey||!pcFine()||typeof DM!=='undefined'&&DM)return;const q=()=>{e.preventDefault();e.stopImmediatePropagation();},k=kbQ(e.key);
 if(G.kbW){if(!ui.querySelector('.pckw')){G.kbW=null;}else{q();if(!e.repeat&&!/^(Shift|Control|Alt|AltGraph|Meta)$/.test(k)){const a=G.kbW;G.kbW=null;G.kbS=k==='Escape'?'':kbSet(a,k);snd(G.kbS&&/can not|taken/.test(G.kbS)?'nope':'ui');opts();}return;}}
 if(!Object.keys(KB).length||e.target&&(/^(TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.tagName==='INPUT'&&!/^(range|checkbox|radio)$/.test(e.target.type)))return;
 const w=G.state==='play'?'jr':RUN&&/^(pause|rogue)$/.test(G.state)?'r':pcMnu()?'m':'',L=KBL.filter(a=>a[4]==='a'||w.includes(a[4])),a=L.find(a=>KB[a[0]]===k);if(a){q();if(a[0]==='fs'){if(!e.repeat)fsT();return;}const n=new KeyboardEvent('keydown',{key:a[5],bubbles:true,cancelable:true,repeat:e.repeat});n._kb=1;(e.target&&e.target.dispatchEvent?e.target:document.body).dispatchEvent(n);}
 else if(k!=='F11'&&L.some(a=>KB[a[0]]&&a[2]===k))q();/* what it was before does nothing */},true);
/* ---- keys: Esc the menu, Tab or I Run Info (the same again goes back to the jar), 1 to 9 the tools, then what a Legendary does ---- */
addEventListener('keydown',e=>{if(!G.pc||e.ctrlKey||e.altKey||e.metaKey||typeof DM!=='undefined'&&DM)return;const k=e.key,tx=e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName),q=()=>{e.preventDefault();e.stopImmediatePropagation();};pcHvX();
 const inf=k==='Tab'||k==='i'||k==='I';if(G.state==='pause'){if(tx||e.repeat)return;if($('#tip')&&(k==='Escape'||inf)){q();tipClose();}else if(G.bgP&&k==='Escape'){q();bagClose();}else if(iOn()&&!G.tutP&&(k==='Escape'||inf)){q();snd('ui');rsm();}else if(k==='Tab')e.preventDefault();return;}
 if(G.state!=='play'||tx)return;if(k==='Escape'&&!e.repeat){const a=$('#tb .tlb.arm');if(a){q();a.click();a.blur();return;}}if(k==='Escape'||inf){q();if(!e.repeat)iGo(inf?'ri':'op');return;}if(k==='A'||k==='D'){q();G.g.nudge((k==='A'?-1:1)*G.W/24);return;}
 if(G.g.pk&&G.g.pk(k)){q();return;}if(/^[1-9]$/.test(k)){const b=$('#tb').children[+k-1];if(+k>4||b&&b.dataset.l){q();if(!e.repeat&&b&&!b.disabled)b.click();}}},true);
/* between jars. Everywhere: Tab or I Run Info, Esc the menu, the same again goes back. The map: Enter starts the jar, S the skip ticket (twice, as with a finger). The shop: the arrows (or A and D) turn the page, Enter buys what is picked, R rerolls, C goes on. Each key presses the button that is on the screen */
addEventListener('keydown',e=>{if(G.pc||!G.wd||!RUN||G.state!=='rogue'||!pcFine()||e.ctrlKey||e.altKey||e.metaKey||typeof DM!=='undefined'&&DM||e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;const m=ui.querySelector('.msg'),k=e.key.length>1?e.key:e.key.toLowerCase(),$b=q=>m&&[...m.querySelectorAll(q)].find(b=>b.offsetWidth&&!b.disabled),hit=b=>{e.preventDefault();e.stopImmediatePropagation();if(b&&!e.repeat)b.click();};if(!m)return;const inf=k==='Tab'||k==='i';
 if(k==='Escape'||inf){const t=$('#tip');pcHvX();if(t&&t.isConnected){hit();return tipClose();}if($('#bagP')){hit();return bagClose();}if(bOn()){const b=$b('[data-a="rback"]');return hit(b);}if(m.querySelector('.wupar'))return hit($b('[data-a="wuctx"]'));if(m.querySelector('.mpsh.on'))return hit($b('[data-a="rmsx"]'));if(G.wuSel&&k==='Escape'&&m.classList.contains('wush')){hit();G.wuSel=G.wuSw=null;return void wuShopD();}
  if(/\b(wush|mapm)\b/.test(m.className)){hit();if(!e.repeat){snd('ui');bGo(inf?'ri':'op');}return;}const b=$b('[data-a="rback"],[data-a="rhub"]');if(b)hit(b);else if(k==='Tab')hit();return;}
 if(m.classList.contains('mapm')){if(m.querySelector('.wupar'))return;if(k==='Enter'||k===' ')hit($b('.wub[data-a="rgo"]'));else if(k==='s')hit($b('.wutk'));return;}
 if(m.classList.contains('wush')){if(k==='r')hit($b('[data-a="rroll"]'));else if(k==='c')hit($b('[data-a="rhub"]'));else if(k==='Enter'||k===' ')hit($b('.sfbuy.ok'));else if(/^(ArrowLeft|ArrowRight|a|d)$/.test(k))hit($b(`.sfar[data-d="${/Left|^a$/.test(k)?-1:1}"]`));}},true);
const PCT=[['Drag to aim, let go to drop.','Move the mouse to aim, click to drop.'],['They sit in the row at the top, 5 at most.','They sit on the left, 5 at most.'],['Your tools are at the bottom.','In a jar your tools are on the right.']];
WDQ[0].addEventListener&&WDQ[0].addEventListener('change',()=>fit());
