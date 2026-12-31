/* wide.js (24 Dec 2026): a phone or tablet held sideways (layout 3 in docs/pc-layout/LAYOUT-NOTES.md, "Mobile landscape"; the user's pictures are in docs/pc-layout/mobile-landscape). Touch only: a PC window and the Steam Deck are layouts 1 and 2, which are not built and must not share these sizes.
   On for a Rogue run only (G.wd): the canvas fills the window, the jar stands in the middle at full height, the build is on the left (Charms, Orchard, Bag, Menu, Drop), the numbers on the right (Next, Drops, coins, Run Info, tools, on a boss jar its rule, the aim slider), the target board on top. v1.209 (the user: too cluttered): each thing is said once and only while it is needed, so no Mult, no names beside charms, no counts, no boss of the depth.
   Every length is in cells of WU css px. The live parts stay the same elements as upright (the charm slots in #hd .t, #tb, #coins, #iB, #bossB, #cuB), moved by CSS, so their code works in both; the rest is in #wd, built once. The menus and the shop have no landscape drawing yet: they open as they are upright, in the space right of the build (the user has to see drawings of them first).
   Loaded after rogue-ui.js; every call into it is made at run time. */
let LFT=store.get('lefty',0);const lefB=()=>`<button class="go alt sm" data-a="lefty">Left hand: ${LFT?'On':'Off'}</button>`; /* v1.207 (the user): the two sides swap, the slider under the left thumb and Drop under the right */
const WDQ=[matchMedia('(pointer:coarse)'),matchMedia('(orientation:landscape)')];
const wdOn=()=>WDQ[0].matches?trnL()&&G.mode==='rogue'&&(!!G.rs||!!G.g):pcOn(); /* a mouse: the PC's own layout on the same view (pc.js, G.pc) */
let WU=1,WL=null,WDE=null; /* WU: css px a cell. WL: the layout, in cells. WDE: the parts of #wd by id */
const WPC={k:'#1a1028',rg:'#57447a',pl:'#2f1e47',hd:'#3a2a56',cy:'#4cc9f0',br:'#f4bb4a',co:'#f0705f',cr:'#fff2d8'},WRC=['#8f8a99','#35c2b4','#f4bb4a','#ff4d8d','#ffd43b','#e63946','#b388eb'];
/* ---- painted pieces, one canvas pixel a cell ---- */
const WIM=new Map();
function wdImg(k,w,h,fn){if(!WIM.has(k)){if(WIM.size>300)WIM.clear();const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'));WIM.set(k,`url(${cv.toDataURL()})`);}return WIM.get(k);}
/* a box with stepped corners: r 0 square, 1 one cell off, 2 three steps */
function wdBx(c,x,y,w,h,col,r){c.fillStyle=col;if(!r)return c.fillRect(x,y,w,h);if(r===1){c.fillRect(x+1,y,w-2,h);c.fillRect(x,y+1,w,h-2);return;}c.fillRect(x+3,y,w-6,h);c.fillRect(x+1,y+1,w-2,h-2);c.fillRect(x,y+3,w,h-6);}
/* a panel w x h with its shadow (the image is 1 wider and 2 taller); hd: the height of its title band */
function wdPan(w,h,o={}){return wdImg(['p',w,h,o.ring,o.fill,o.hd,o.fa].join(),w+1,h+2,c=>{c.globalAlpha=.35;wdBx(c,1,2,w,h,'#120a1f',2);c.globalAlpha=1;wdBx(c,0,0,w,h,WPC.k,2);wdBx(c,1,1,w-2,h-2,o.ring||WPC.rg,2);wdBx(c,2,2,w-4,h-4,o.fill||WPC.pl,1);if(o.hd){c.fillStyle=WPC.hd;c.fillRect(3,2,w-6,o.hd);c.fillRect(2,3,w-4,o.hd-1);c.fillStyle=WPC.k;c.fillRect(2,2+o.hd,w-4,1);}if(o.fa<1){c.globalCompositeOperation='destination-in';c.globalAlpha=o.fa;c.fillRect(0,0,w+1,h+2);}});} /* fa: UI opacity, the whole backing at once */
/* the 28 cell item tile, ring by rarity */
function wdTile(col,bg){return wdImg('t'+col+bg,28,28,c=>{wdBx(c,0,0,28,28,WPC.k,1);if(col==='r4')for(let y=1;y<27;y++)for(let x=1;x<27;x++){c.fillStyle=PXR4[Math.floor((x+y)/3)%3];c.fillRect(x,y,1,1);}else wdBx(c,1,1,26,26,col,1);c.fillStyle=bg;c.fillRect(2,2,24,24);});}
const wdTileE=()=>wdImg('te',28,28,c=>{wdBx(c,0,0,28,28,'#4a3a66',1);wdBx(c,1,1,26,26,'#241636',1);});
const wdBtn=(w,h,rgb,st)=>`url(${pxBtnImg(pxPal(rgb),w,h-2,st)})`; /* the game's own pixel button, h tall with its lip */
/* ---- on, off and where things go ---- */
function wdFit(){const on=wdOn(),app=$('#app');if(!on){if(G.wd)wdOff();return false;}{const pc=pcFine()?1:0;if(G.wd&&(G.pc||0)!==pc)wdOff();G.pc=pc;}if(!G.wd)wdGo();
 const w=app.clientWidth,h=app.clientHeight;if(w<240||h<140){if(!G.fitR){G.fitR=1;requestAnimationFrame(()=>{G.fitR=0;fit();});}return true;}
 const DR=window.devicePixelRatio||1,dpr=Math.min(2,DR),hd=h*DR,TH=hd*.94*4/Math.max(3,Math.round(hd/216)); /* the jar's height with a width of 480: its cells land on whole pixels */
 if(!G.g){G.W=G.cssW=480;G.H=G.cssH=Math.round(TH);}
 /* a run begun upright keeps its own size, so the pile never moves: the view gets what sky it lacks above it */
 const VH=Math.max(G.H,TH*G.W/480),k=h/VH,ox=(w-G.W*k)/2,oy=(VH-G.H)*k;
 for(const[e,q]of[[st,h],[cv,h]]){e.style.width=w+'px';e.style.height=q+'px';}cv.style.top='0px';cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
 G.vk=k;G.vox=ox;G.voy=oy;G.ovY=oy/k;G.wx=[-ox/k,G.W+ox/k];const zm=.55;G.wdX0=G.W/2-(ox/k+G.W/2)/zm;G.wdX1=G.W/2+(ox/k+G.W/2)/zm; /* zm: the furthest a boss or a set piece zooms out, for the backdrop */
 G.ctxT=[dpr*k,0,0,dpr*k,dpr*ox,dpr*oy];ctx.setTransform(...G.ctxT);G.pc?pcLay(w,h,DR):wdLay(w,h,DR);tzSet();return true;}
/* the wide sky: a boss jar zooms out a touch more, as the target board reaches a little lower than the upright score strip (v1.209: was .12 and .1, the jar got too small) */
function wdSky(d){BSKY+=.05*d;for(const k in BSKYB)BSKYB[k]+=.04*d;}
/* the coins and the boss badge drop the pixel frame pxui.js made for the other layout, and are framed anew */
function wdFrm(){for(const q of['#coins','#bossB']){const e=$(q);if(!e)continue;e._pf=e._pk=null;e.classList.remove('pxf','pxc');pxFrOne(e);}}
function wdGo(){G.wd=1;wdSky(1);wdBuild();$('#app').classList.add('wd');$('#app').classList.toggle('pc',!!G.pc);$('#app').classList.remove('wum'); /* a run continued from the sideways menu: the menu's class hid the charms */ wdFrm();WDE.wd.hidden=false;G.wdK={};G.wdT=1;G.wdG=G.W;G.wdH=58;tipClose();bagClose(1);if(RUN&&G.chKey!=null)rgHead();}
function wdOff(){if(G.wdE){wdEdX();G.opT='gm';setTimeout(()=>iGo('op'),0);}G.wd=0;wdSky(-1);wdEnd();const a=$('#app');if(G.pc){pcHvX();G.pc=0;a.classList.remove('pc','pcg','pc2');}a.classList.remove('wd','wnp','wnar','wlf','wt3','wts'); /* the last two squashed the upright tool buttons (v1.263.2) */WDE.wd.hidden=true;for(const e of [cv,st])e.style.width='';for(const q of ['#bossB','#cuB','#coins','#iB','#tb','#hd .t']){const e=$(q);for(const k of ['left','top','right','width','height','background-image','background-size','--bu','--bd'])if(e)e.style.removeProperty(k);} /* v1.207: what this layout placed goes back to the upright rules (the boss badge sat on the Next panel after a turn) */WL=null;wdFrm();tipClose();if(RUN&&G.chKey!=null)rgHead();}
function wdBuild(){if(WDE)return;const e=document.createElement('div');e.id='wd';e.hidden=true;
 e.innerHTML=`<div class="wpn" id="wdC"><b>Charms</b><em></em></div><div class="wpn" id="wdO"><b>Orchard</b><em></em></div><div class="wpn" id="wdB"><b>Bag</b><em></em><span></span></div>
 <button class="wbn" id="wdM">Menu</button><button class="wbn" id="wdD" aria-label="Drop the fruit">Drop</button><div id="wdS" role="button" aria-label="Slingshot: pull back and let go"><canvas></canvas></div>
 <div class="wpn" id="wdT"><div class="r1"><b></b><em></em></div><div class="wbr"><i></i><b class="co"></b><u></u><u></u><span></span></div><div class="wb2"><i></i><span></span></div></div><div id="wdG"></div>
 <div class="wpn" id="wdN"><button id="wdN1"><b></b><canvas></canvas></button><div id="wdN2"><small>then</small><canvas></canvas></div><button id="wdN3"><small>Hold</small><canvas></canvas></button><div id="wdN4"><b>Drops</b><strong></strong></div></div>
 <div class="wpn" id="wdL"><b>Tools</b></div><button class="wpn" id="wdR"><p></p></button>
 <div class="wpn" id="wdA" aria-label="Slide to aim"><div id="wdAt"></div><div id="wdAh"><canvas></canvas></div></div>
 <div class="wpn" id="wdE"><p></p><button class="wbn">Done</button><button class="wbn">Reset</button></div>`;
 $('#app').insertBefore(e,$('#hd'));WDE={wd:e};{const s=$('#app').style;WRC.forEach((c,i)=>s.setProperty('--wt'+i,wdTile(i===4?'r4':c,i===5?'#3b2650':i===6?'#c6ccd6':'#f1e2c6')));s.setProperty('--wte',wdTileE());s.setProperty('--wtt',wdTile(WPC.cy,'#f1e2c6'));}e.querySelectorAll('[id]').forEach(x=>WDE[x.id]=x);wdBind();}
const wdPlc=(e,x,y,w,h)=>{e.style.left=x*WU+'px';e.style.top=y*WU+'px';e.style.width=w*WU+'px';e.style.height=h*WU+'px';};
const wdPb=(e,x,y,w,h,o)=>{wdPlc(e,x,y,w,h);e.style.backgroundImage=wdPan(w,h,{...o,fa:UIO});e.style.backgroundSize=`${(w+1)*WU}px ${(h+2)*WU}px`;};
const wdBb=(e,x,y,w,h,rgb)=>{wdPlc(e,x,y,w,h);e.style.setProperty('--bu',wdBtn(w,h,rgb,'up'));e.style.setProperty('--bd',wdBtn(w,h,rgb,'dn'));};
/* the smallest normal cell, in device px: 1.1 css px (it was 1.4 up to v1.209.1: "ours compared to Balatro seems to be a lot larger", the user, 24 Dec). Small goes to .95, Large is the old size */
const wdLo=(D,q=1.1)=>Math.max(1,Math.ceil(q*D*2)/2);
function wdLay(w,h,DR){const pr=getComputedStyle(WDE.wd),in0=Math.max(30,parseFloat(pr.paddingLeft)||0,parseFloat(pr.paddingRight)||0),A=$('#app'),jw=G.W*G.vk;
 const lo=wdLo(DR);let n=Math.max(lo,Math.floor(h*DR/350)),W,H,sf,cw;for(;;n--){W=Math.floor(w*DR/n);H=Math.floor(h*DR/n);sf=Math.ceil(in0*DR/n);cw=Math.floor(Math.min(170,(W-jw*DR/n)/2-sf-6));if(cw>=170||n<=lo)break;}
 if(UIS!==1){const m=wdSz(n,w,h,DR,in0,jw);G.uiN=m===n;if(m!==n){n=m;W=Math.floor(w*DR/n);H=Math.floor(h*DR/n);sf=Math.ceil(in0*DR/n);cw=Math.floor(Math.min(170,(W-jw*DR/n)/2-sf-6));}} /* a tablet has room for more, smaller cells */
 if(cw<170&&cw>140)cw=140;/* four to a row and no wider */cw=Math.max(92,cw);WU=n/DR;const nar=cw<170,low=H<240,CT=low?44:42,PT=32,X=LFT?W-sf-cw:sf,XR=LFT?sf:W-sf-cw,E0=sf+cw;WL={W,H,sf,cw,nar,low,CT,X,XR,PT,E0};{const v=document.documentElement.style,o={u:1,wl:LFT?sf:E0+8,wr:LFT?E0+8:sf,wg:E0+6,wcy:CT,wx0:X,wcw:cw};for(const k in o)v.setProperty('--'+k,o[k]*WU+'px');} /* on the root: the tutorial's cards are outside #app */
 /* text on the canvas shrinks with the jar: G.wdT brings it back to a readable size, inside the gap between the columns (G.wdG, in world units) */
 const gap=(W-2*E0-8)*WU;G.wdG=gap/G.vk;G.wdT=Math.max(1,11/(13*FS*G.vk));G.wdH=36*WU/G.vk-G.ovY;WL.gap=gap;
 A.classList.toggle('wnar',nar);A.classList.toggle('wlf',!!LFT);G.wdK={};wdCols();}
/* UI size: Small is a cell a quarter smaller, never under .95 css px. Large is a quarter bigger, or the biggest half step on which both columns and the target board still fit with what this run holds; the normal size if none does */
function wdSz(n,w,h,DR,in0,jw){const s=Math.max(1,Math.round(n/4));if(UIS<1)return Math.max(Math.min(n,wdLo(DR,.95)),n-s);const R=RUN;if(!R)return n;const cs=Math.max(1,RG.slots(R)),ts=Math.max(RG.ts(R),R.tl.length)+R.ch.filter(c=>CH[c.id]&&CH[c.id].act).length;
 for(let m=n+s;m>n;m-=.5){const W=Math.floor(w*DR/m),H=Math.floor(h*DR/m),sf=Math.ceil(in0*DR/m),cw=Math.floor(Math.min(170,(W-jw*DR/m)/2-sf-6)),nar=cw<170;if(cw<92||W-2*(sf+cw)-10<112)continue;
  if(68+32*Math.ceil(cs/Math.floor((cw-6)/32))+(nar?104:52)>H-8||79+(nar?36:0)+36*Math.ceil(ts/(ts>6&&cw>=134?4:ts>2?3:2))>H-8-(H<240?44:48)-4)continue;return m;}return n;}
/* the two columns: again when the number of slots, tools or bag places changes */
function wdCols(){if(G.pc)return pcCols();WDE.wdB.hidden=false;if(wuCol())return;const E=WDE,L=WL,{X,XR,cw,nar,low,CT,H,W,PT,E0}=L,A=$('#app'),R=RUN;if(!R)return;const np=A.classList.contains('wnp'),cs=Math.max(1,RG.slots(R)),os=Math.max(RG.os(R),R.or.length),ts=Math.max(RG.ts(R),R.tl.length)+R.ch.filter(c=>CH[c.id]&&CH[c.id].act).length;
 const bu=wdBag().length,bn=np?RG.bagMx(R):bu;L.key=[cs,os,ts,np].join()+(np?'':'b'+bu);let y=6;
 const tw0=nar&&bn&&Math.max(62,8+os*PT)+12+bn*PT>cw;let cl=Math.max(1,Math.floor((cw-6)/PT));while(124+(tw0?52:0)+Math.ceil(cs/cl)*PT>H&&cl<cs)cl++; /* a big build on a small phone: the charms stand closer, or there was no room left for Drop and the whole layout stopped */const cp=Math.min(PT,Math.floor((cw-34)/Math.max(1,cl-1))),rows=Math.ceil(cs/cl),ch=16+rows*PT+2;wdPb(E.wdC,X,y,cw,ch,{hd:13});const hs=$('#hd .t'),hy=y+17;Object.assign(hs.style,{left:(X+4)*WU+'px',top:(y+17)*WU+'px',width:(cw-6)*WU+'px'});hs.style.setProperty('--cp',cp*WU+'px');hs.style.setProperty('--cl',cl);
 /* the Orchard and the Bag share a row when they fit; in a jar the Bag is as wide as what is in it, and an empty one is not shown */
 y+=ch+4;const oh=16+PT,o0=Math.max(62,8+os*PT),b0=bn?8+bn*PT:0,two=nar&&bn&&o0+4+b0>cw,bw=two?Math.min(cw,b0):Math.min(b0,Math.max(Math.floor(cw*.45),cw-4-o0)),ow=Math.min(o0,two||!bn?cw:cw-bw-4),op=Math.min(PT,(ow-8-28)/Math.max(1,os-1));wdPb(E.wdO,X,y,ow,oh,{hd:13});hs.style.setProperty('--ox',WU+'px');hs.style.setProperty('--oy',(y+18-hy)*WU+'px');A.style.setProperty('--op',op*WU+'px');
 if(two)y+=oh+4;const bx=two?X:X+ow+4,bp=Math.min(PT,(bw-8-28)/Math.max(1,bn-1));E.wdB.hidden=!bn;if(bn)wdPb(E.wdB,bx,y,bw,oh,{hd:13});E.wdB.style.setProperty('--bp',bp*WU+'px');L.bag=bp;y+=oh+4;L.fy=y;
 /* the thumb controls: Menu and Drop, or the Slingshot's stick where Drop is */
 const mw=nar?44:50,g=nar?6:10,dw=Math.min(80,cw-mw-g),mx=LFT?X+cw-mw:X,dx=LFT?X+cw-mw-g-dw:X+mw+g,dh=Math.max(24,Math.min(low?46:50,H-8-y-2)),by=H-8;wdBb(E.wdM,mx,by-30,mw,30,[91,63,140]);wdBb(E.wdD,dx,by-dh,dw,dh,[58,160,240]);L.fb=by-dh;L.mw=mw;L.mx=mx;L.by=by;
 const R2=Math.max(16,Math.floor(Math.min(76,cw-mw-g,by-y-1)/2));L.R=L.R0=R2;L.d0=[dx,by-dh,dw,dh];L.s0=[dx+Math.round(dw/2)-R2-1,by-2*R2-3,2*R2+2,2*R2+4];
 /* between jars the controls make way for the coins and Run Info */
 const cy0=by-32;
 /* the target board */
 const bw2=Math.min(180,W-2*E0-10),tx=Math.round(W/2-bw2/2);L.tw=bw2;L.tx=tx;wdPb(E.wdT,tx,4,bw2,28,{fill:'#241636'});const bb=$('#bossB'),cu=$('#cuB');wdPlc(bb,tx-5,3,29,29);bb.style.backgroundImage=wdImg('bb',29,29,c=>{wdBx(c,0,0,29,29,WPC.k,2);wdBx(c,1,1,27,27,WPC.co,2);wdBx(c,2,2,25,25,'#fff3e6',1);});cu.style.right=(W-tx-bw2+5)*WU+'px';cu.style.top=33*WU+'px';L.tb='';
 /* right column */
 let Y=6;const xw=nar?0:58,nw=cw-xw-(xw?4:0),co=$('#coins'),ib=$('#iB');wdPb(E.wdN,XR,Y,nw,48);L.nw=nw;if(!np&&xw){wdPb(co,XR+nw+4,Y,xw,20);wdBb(ib,XR+nw+4,Y+22,xw,26,[244,187,74]);}Y+=52;if(np||!xw){const ry=np?cy0:Y,cx=np?X:XR,kw=nar?46:60;wdPb(co,cx,ry,kw,32);wdBb(ib,cx+kw+4,ry,cw-kw-4,32,[244,187,74]);if(!np)Y+=36;}
 let c2=ts>2?3:2;while(c2>2&&c2<5&&(ts>6&&c2<4||Y+17+Math.ceil(ts/c2)*36>H-8-CT-4)&&Math.floor((cw-6-c2*2)/(c2+1))>=30)c2++; /* more to a row when the rows would reach the slider, never under a tile's width */ const tw=Math.floor((cw-6-(c2-1)*2)/c2),tr=Math.max(1,Math.ceil(ts/c2)),th=17+tr*36;wdPb(E.wdL,XR,Y,cw,th,{hd:13});const tb=$('#tb');Object.assign(tb.style,{left:(XR+3)*WU+'px',top:(Y+16)*WU+'px'});tb.style.setProperty('--tc',tw*WU+'px');tb.style.setProperty('--tn',c2);A.classList.toggle('wt3',c2>2||tw<54);A.classList.toggle('wts',tw<76);{let z=10.5*TZ;for(const n of[...R.tl.map(t=>TL[t.id].s||TL[t.id].n),...R.ch.filter(c=>CH[c.id]&&CH[c.id].act).map(c=>CH[c.id].n)])z=Math.min(z,wuZ(n,10.5*TZ,tw-38));tb.style.setProperty('--tf',z);} /* the names: the size the longest one fits at */
 const tl=(on,rg)=>wdImg(['tl',tw,on,rg].join(),tw,33,c=>{wdBx(c,0,0,tw,33,rg,1);wdBx(c,1,1,tw-2,31,on,0);});for(const[k,a,b]of[['n','#3a2a56',WPC.k],['r','#1f4a5e',WPC.cy],['a','#35c2b4','#e6fffb'],['o','#2f5a2a','#7bc950'],['g','#5a3a00','#ffd43b']])tb.style.setProperty(k==='n'?'--tn_':'--t'+k,tl(a,b));Y+=th+4;
 L.ry=Y;L.rl=H-8-CT-4;E.wdR.dataset.k='';if(RUN&&RUN.tgr)setTimeout(tgAt,0);L.a0=[XR,H-8-CT,cw,CT];wdPb(E.wdA,...L.a0,{fill:'#241636',ring:WPC.br});L.aw=cw-12;L.kw=34;const kh=low?33:36;L.kh=kh;L.ay=Math.round((CT-kh)/2);
 wdPlc(E.wdAt,6,L.ay+kh/2-6,L.aw,12);E.wdAt.style.backgroundImage=wdImg('at'+L.aw,L.aw,12,c=>{wdBx(c,0,0,L.aw,12,WPC.rg,1);wdBx(c,1,1,L.aw-2,10,'#0d0716',0);c.fillStyle=WPC.rg;for(let i=1;i<8;i++)c.fillRect(Math.round(L.aw*i/8),4,1,4);});
 wdBb(E.wdAh,0,L.ay,34,kh,[244,187,74]);L.au=-1;const hc=E.wdAh.firstChild;hc.width=hc.height=Math.round(28*WU*2);G.wdK={};wdMv();}
/* ---- v1.244 (the user): Drop (or the stick) and the slider go where the player put them. Kept as the middle of each, a part of the window, for the right hand (WPS, store wdpos: d and a); the left hand mirrors it. A place that an item panel or the other control has since taken gives way to the nearest free one, so nothing is ever covered. L.rc: where both stand, in cells ---- */
const WPS=store.get('wdpos',null)||{},wdMvd=()=>!!(WPS.a||WPS.d);
function wdNr(w,h,x,y,O){const{W,H,sf}=WL,X1=W-sf-w,Y1=H-6-h,hit=(a,b)=>O.some(o=>a<o[0]+o[2]+3&&a+w+3>o[0]&&b<o[1]+o[3]+3&&b+h+3>o[1]);x=Math.round(clampN(x,sf,X1));y=Math.round(clampN(y,4,Y1));if(!hit(x,y))return[x,y,w,h];let q=null,m=1e9;for(let b=4;b<=Y1;b+=2)for(let a=sf;a<=X1;a+=2){const d=(a-x)*(a-x)+(b-y)*(b-y);if(d<m&&!hit(a,b)){m=d;q=[a,b,w,h];}}return q;}
/* k: the one just let go of, which gives way to the other */
function wdMv(k){const L=WL,E=WDE,A=$('#app');if(!L||!L.d0||!L.a0||A.classList.contains('wnp'))return;const sk=A.classList.contains('wsk'),R=WPS.d?Math.max(L.R0,32):L.R0,D={a:L.a0,d:sk?L.s0:L.d0},Z={a:[L.cw,L.CT],d:sk?[2*R+2,2*R+4]:[L.d0[2],L.low?46:50]},O=[E.wdC,E.wdO,E.wdB,E.wdM,E.wdN,E.wdL,E.wdT,$('#coins'),$('#iB'),$('#cuB')].filter(e=>e&&e.offsetWidth).map(e=>[e.offsetLeft/WU,e.offsetTop/WU,e.offsetWidth/WU,e.offsetHeight/WU]),rc=L.rc={};L.ob=O;
 for(const i of['a','d'])if(!WPS[i])rc[i]=D[i];for(const i of k==='a'?['d','a']:['a','d'])if(WPS[i]){const[w,h]=Z[i],[x,y]=WPS[i];rc[i]=wdNr(w,h,(LFT?1-x:x)*L.W-w/2,y*L.H-h/2,O.concat(Object.values(rc)))||D[i];}
 wdPlc(E.wdA,...rc.a);if(sk){const r=rc.d;L.R=(r[2]-2)/2;wdPlc(E.wdS,...r);const c=E.wdS.firstChild;c.width=r[2];c.height=r[3];L.sk='';}else wdBb(E.wdD,...rc.d,[58,160,240]);
 /* what is left of the columns for the boss's rule and a race's panels */
 const up=(x,w,y0,y1)=>Math.min(y1,...Object.values(rc).filter(r=>r[0]<x+w&&r[0]+r[2]>x&&r[1]+r[3]>y0).map(r=>r[1]));L.rl=up(L.XR,L.cw,L.ry,L.H-4)-4;L.fb=up(L.X,L.cw,L.fy,L.by-30);L.fm=up(L.mx,L.mw,L.fy,L.by-30);E.wdR.dataset.k='';if(RUN&&RUN.tgr)setTimeout(tgAt,0);
 if(G.wdE){const w=Math.min(168,L.W-2*L.E0-6),n=w<150?3:2,h=16+n*11+34,x=Math.round((L.W-w)/2),b=(w-17)>>1;wdPb(E.wdE,x,50,w,h,{fill:'#241636',ring:WPC.cy});const[p,d,r]=E.wdE.children;p.textContent=`Drag ${sk?'the stick':'Drop'} and the slider to where you want them.`;wdBb(r,6,h-37,b,32,[91,63,140]);wdBb(d,w-6-b,h-37,b,32,[244,187,74]);r.disabled=!wdMvd();}}
/* moving them: over the paused jar, from Options. Done goes back there */
function wdEd(){if(!G.wd||!wuInJ())return;hide();G.wdE=1;$('#app').classList.add('wde');}
function wdEdX(){G.wdE=0;WC.mv=null;$('#app').classList.remove('wde');}
function wdRst(){delete WPS.a;delete WPS.d;store.set('wdpos',WPS);}
/* what is in the bag, one id for each */
const wdBag=()=>{const B=RUN.bag||{};return Object.keys(USB).flatMap(k=>Array(B[k]>0?B[k]:0).fill(k)).slice(0,RG.bagMx(RUN));};
/* ---- every frame: only what changed is written ---- */
const wdS=(k,v,fn)=>{if(G.wdK[k]!==v){G.wdK[k]=v;fn(v);}};
function wdFru(cv,L,z){const n=Math.round(cv.clientWidth*2),h=Math.round(cv.clientHeight*2);if(!n)return;if(cv.width!==n||cv.height!==h){cv.width=n;cv.height=h;}const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,n,h);const u=WU*2;c.setTransform(u,0,0,u,0,0);for(const[l,sp,x,y,r0,o]of L){const r=Math.min(r0,z?z:99);if(o.fog){T(c,'?',x,y+1,r*1.5,'#fff2d8','center',FD);continue;}if(sp==='stone')drawStone(c,x,y,r);else drawFruit(c,x,y,r,l,'',sp==='gapl'||!!o.g);if(sp)drawSp(c,{sp,seed:1,l,cm:o.cm},x,y,r,o.t);if(o.mg&&sp==='ghost')drawSp(c,{sp:'magnet',seed:1,l},x,y,r,o.t);}}
const wdRd=l=>Math.min(13,6+l*1.5); /* a fruit's size in the Next panel: grows with its tier, to the panel's height */
const wdBx1=i=>G.pc?`left:calc(var(--bp)*${i%WL.bper});top:calc(var(--bp)*${Math.floor(i/WL.bper)})`:`left:calc(var(--bp)*${i})`;
function wdSync(){if(!G.wd||!WL||!RUN||!WDE)return;const E=WDE,L=WL,A=$('#app'),sh=G.state==='play'||G.state==='pause'&&!!(G.pc||G.tipP||G.bgP||G.tutP||G.wdE),np=!sh;if(G.wdE&&(G.state!=='pause'||ui.firstChild))wdEdX();
 if(A.classList.contains('wnp')!==np){A.classList.toggle('wnp',np);if(np)wdEnd();wdCols();}
 {const cs=Math.max(1,RG.slots(RUN)),os=Math.max(RG.os(RUN),RUN.or.length),ts=Math.max(RG.ts(RUN),RUN.tl.length)+RUN.ch.filter(c=>CH[c.id]&&CH[c.id].act).length;if(L.key!==[cs,os,ts,np].join()+(np?'':'b'+wdBag().length))UIS>1?wdLay(A.clientWidth,A.clientHeight,window.devicePixelRatio||1):wdCols();
  wdS('c',RUN.ch.length+' / '+cs,v=>E.wdC.querySelector('em').textContent=v);wdS('o',RUN.or.length+' / '+RG.os(RUN),v=>E.wdO.querySelector('em').textContent=v);
  const u=wdBag(),mx=RG.bagMx(RUN),bn=np?mx:G.pc?Math.max(mx,u.length):u.length;wdS('b',u.join()+'|'+bn+'|'+mx,()=>{E.wdB.querySelector('em').textContent=u.length+' / '+mx;E.wdB.querySelector('span').innerHTML=Array.from({length:bn},(_,i)=>u[i]?`<button class="wt r${USB[u[i]].r}" data-k="${u[i]}" data-n="${i}" style="${wdBx1(i)}" aria-label="${USB[u[i]].n}">${ic('us_'+u[i])}</button>`:`<i class="wt e" style="${wdBx1(i)}"></i>`).join('');});}
 {const n=String(RUN.coins),w=$('#coins').clientWidth;wdS('cz',[n.length,w,TZ].join(),()=>$('#coins').style.setProperty('--cz',TZ>1?Math.max(16,wuZ(n,16*TZ,w/WU-28)):16*TZ));}
 if(np)return;const s=G.g&&G.g.hs?G.g.hs():null;if(!s)return;const bs=s.boss,T0=E.wdT,d1=s.tag.split(' · ')[1];
 /* the board: jar or boss, the bar, what is left */
 wdS('tk',[bs,s.b2&&s.b2.k,L.tw].join(),()=>{const b2=!!s.b2;wdPb(T0,L.tx,4,L.tw,b2?41:28,{fill:'#241636',ring:bs?WPC.co:WPC.rg});T0.classList.toggle('bs',!!bs);T0.classList.toggle('two',b2);T0.dataset.b=b2?s.b2.k:'';E.wdG.style.top=(b2?48:35)*WU+'px';$('#cuB').style.top=(b2?47:34)*WU+'px';G.wdH=((b2?49:36)+(s.tags?0:0))*WU/G.vk-G.ovY;});
 wdS('tn',s.tag,()=>{T0.querySelector('.r1 b').textContent=bs?d1:d1.replace(/^Jar (\d)\/(\d)/,'Jar $1 of $2');});
 const js=Math.floor(s.js),lf=s.q-js;
 wdS('te',G.pc?pcTe(s,lf):s.done||lf<=0&&!s.gold?'Cleared':s.ph>1?'Phase '+s.ph:bs?'':'Depth '+RUN.depth,v=>{const e=T0.querySelector('.r1 em');e.textContent=v;e.className=/^Phase \d$/.test(v)?'on':'';wdTf();});
 wdS('tp',Math.round((L.tw-(bs?38:14))*clampN(s.js/s.q,0,1))+(s.done?'d':s.gold?'g':''),()=>{const i=T0.querySelector('.wbr>i');i.style.width=100*clampN(s.js/s.q,0,1)+'%';i.className=s.done?'d':s.gold?'g':'';});
 {const t=L.tw-(bs?38:14),a=clampN(s.js/s.q,0,1),b=s.done||!(s.cp>0)||!(s.js>0)?0:clampN(s.cp/s.js,0,1);wdS('tc',Math.round(t*a)+'|'+Math.round(t*a*b),()=>{const e=T0.querySelector('.wbr>.co');e.hidden=!b;e.style.left=100*a*(1-b)+'%';e.style.width=100*a*b+'%';});} /* co-op: the partner's part of the bar */
 wdS('ts',shortN(js)+' / '+shortN(s.q),v=>T0.querySelector('.wbr span').textContent=v);
 wdS('tm',s.mk.join(),()=>T0.querySelectorAll('.wbr u').forEach((e,i)=>{e.hidden=s.mk[i]==null;if(!e.hidden)e.style.left=s.mk[i]*100+'%';}));
 if(s.b2){const b=s.b2,v=clampN(b.n/b.of,0,1);wdS('t2',Math.round(v*400)+'|'+Math.floor(b.n)+'|'+b.t+'|'+b.lim,()=>{T0.querySelector('.wb2>i').style.width=v*100+'%';T0.querySelector('.wb2 span').textContent=b.k==='rival'?`Grandmaster ${b.n} / ${b.of}`:b.k==='helix'?`Helix ${Math.round(b.n)}%`:b.k==='spawn'?`Spawn ${Math.floor(b.n)}%   Toads ${b.t}/${b.lim}`:`The Negative ${shortN(Math.floor(b.n))}`;});}
 wdS('tg',s.tags.split(' · ').filter(t=>t&&!/^(Phase \d|Unfair advantage)$/.test(t)).join(' · ')+(s.arm?'|'+s.arm:''),()=>{const t=s.tags.split(' · ').filter(t=>t&&!/^(Phase \d|Unfair advantage)$/.test(t));if(s.arm)t.unshift(TL[s.arm].n+(s.knf?': swipe a falling fruit':s.arm==='lead'?': tap a fruit or yours':': tap a fruit'));E.wdG.innerHTML=t.map(x=>`<span>${x}</span>`).join('');E.wdG.style.transform='';const c=$('#cuB').getBoundingClientRect();if(c.width&&t.length){const r=E.wdG.lastChild.getBoundingClientRect(),d=r.right+4*WU-c.left;if(d>0&&r.top<c.bottom)E.wdG.style.transform=`translateX(${-d}px)`;} /* clear of the curse icons */});
 /* next, hold, drops */
 const an=(s.nxtSp||s.alt||s.cel&&s.cel[1]||s.fq.some(q=>q[1]))&&!RMO?Math.floor(s.time*12):0,nr=L.nar;
 wdS('n',[s.nxt,s.nxtSp,s.nxG,s.nxtMg,s.fq.join('/'),s.alt,s.cel,s.hasC,s.fog,an,L.nw,WU].join(),()=>{const N=E.wdN,pk=!!s.alt,o={t:s.time,fog:s.fog};N.classList.toggle('pk',pk);N.classList.toggle('hd',s.hasC);N.classList.toggle('nq',!s.fq.length);
  {const b=E.wdN1.firstChild,t=b.textContent=pk?'Pick':s.nxtSp&&!s.fog&&SPN[s.nxtSp]||'Next';b.style.fontSize=wuPx(wuZ(t,11*TZ,s.hasC||pk?26:L.nw-54,7.5));}const c1=E.wdN1.lastChild;
  if(pk){const r=Math.min(7.5,wdRd(s.cur)),r2=Math.min(7.5,wdRd(s.alt[0]));wdFru(c1,[[s.cur,s.curSp,9,10,r,o],[s.alt[0],s.alt[1],22,20,r2,o]]);}else wdFru(c1,[[s.nxt,s.nxtSp,17,15,wdRd(s.nxt),{...o,g:s.nxG,mg:s.nxtMg}]]);
  const f=s.fq.slice(0,3);wdFru(E.wdN2.lastChild,f.map(([l,sp],i)=>[l,sp,s.hasC?5+i*9:f.length>2?5+i*9.5:7+i*12,7,s.hasC||f.length>2?4.4:5.6,o]));if(s.hasC)wdFru(E.wdN3.lastChild,s.cel?[[s.cel[0],s.cel[1],13,12,Math.min(11,wdRd(s.cel[0])),o]]:[]);});
 const d=G.g.dr();if(d){const[dl,dm,fr,dn,ck]=d,q=ck?dl/2.5:dl,lo=q<=5&&!fr&&!dn;wdS('d',dl+'|'+dm+'|'+fr+lo+!!ck,()=>{E.wdN4.classList.toggle('lo',lo);E.wdN4.firstChild.textContent=ck?'Time':'Drops';{const b=E.wdN4.querySelector('strong'),t=(ck?'s':'')+(fr?'+'+fr:''),w=wuW(dl,24)+wuW(t,10);b.innerHTML=dl+(ck?'<small>s</small>':'')+(fr?`<small class="fr">+${fr}</small>`:'');b.style.setProperty('--dz',TZ>1?clampN(40/w,1,TZ):TZ);}});}
 if(G.pc)return pcSync(s);wdBoss(s);wdCtl(s);}
/* the board's name line shrinks to fit beside what is left on the right */
function wdTf(){const r=WDE.wdT.querySelector('.r1');r.style.setProperty('--fz',1);const over=()=>[...r.children].reduce((a,e)=>a+(getComputedStyle(e).display==='none'?0:e.scrollWidth+3*WU),0)>r.clientWidth;const b=r.firstChild;let z=1;while(over()&&z>.6){z-=.05;r.style.setProperty('--fz',z);}}
/* on a boss jar only (the user, v1.209): the rule of the boss, whose name and face are on the target board. If it does not fit, "Tap for the rule"; if that does not fit either, nothing (the board opens it too) */
function wdBoss(s){const e=WDE.wdR,L=WL,id=s.boss,k=[id,s.ph,s.stn,RUN.depth,L.ry,L.rl,L.cw].join();if(e.dataset.k===k)return;e.dataset.k=k;e.hidden=!id||!!(RUN&&RUN.tgr);if(e.hidden)return; /* in a race the rival's panel stands there, the board opens the rule */
 const p=e.firstChild,room=L.rl-L.ry,h0=Math.min(24,room);const d0=kwH(RG.bossD0(RUN,id)),d2=s.ph>1&&`<b>Phase ${s.ph}:</b> `+kwH(s.ph>2&&BOSS[id].d3||RG.bossD0(RUN,id,RUN.depth,1)),d3=s.ph>2&&id==='reaper'&&`<i>Phase 2: ${kwH(RG.bossD0(RUN,id,RUN.depth,1))}</i> ${d2}`;wdPlc(e,L.XR,L.ry,L.cw,room);let h=0;const set=t=>{p.innerHTML=t;return h=Math.ceil((p.offsetTop+p.offsetHeight)/WU)+7;};
 p.style.setProperty('--rf',9.5*TZ);const ln=s.stn>=0?0:d3?0:d2?`<i>${dsc(RG.bossD0(RUN,id))}</i><b class="phl">Phase ${s.ph}</b>${dsc(s.ph>2&&BOSS[id].d3||RG.bossD0(RUN,id,RUN.depth,1))}`:dsc(RG.bossD0(RUN,id));if(ln&&set(ln)<=room){wdPb(e,L.XR,L.ry,L.cw,h,{ring:WPC.co,fill:'#4a1f33'});return;} /* 28 Dec: one line a sentence where it fits */
 const zs=[9.5*TZ];for(let z=9.5*TZ-.5;z>8.5*Math.min(1,TZ);z-=.5)zs.push(z);zs.push(8.5*Math.min(1,TZ));for(const z of zs){p.style.setProperty('--rf',z);for(const t of s.stn>=0?[`<b>Stunned:</b> ${RG.stnT(id,s.stn)}`]:d3?[d3,d2]:d2?[`<i>${d0}</i> ${d2}`,d2]:[d0]){p.innerHTML=t;h=Math.ceil((p.offsetTop+p.offsetHeight)/WU)+7;if(h<=room)break;if(z>zs[zs.length-1])break;/* smaller before shorter */}if(h<=room)break;} /* a phase 2 line alone ("It drops 2 of them.") says nothing without the rule it changes */if(h>room){p.textContent='Tap for the rule';h=h0;if(h<20){e.hidden=true;return;}}wdPb(e,L.XR,L.ry,L.cw,h,{ring:WPC.co,fill:'#4a1f33'});}
/* ---- the thumb controls (the user, 24 Dec): a slider that places the fruit, a Drop button, and with the Slingshot on a stick in Drop's place ---- */
const WC={sl:null,sk:null}; /* the finger on the slider and the one on the stick, by pointerId */
function wdCtl(s){const E=WDE,L=WL,skO=s.sl,tap=!!s.arm&&!s.knf;wdS('sk',skO,v=>{$('#app').classList.toggle('wsk',!!v);if(!v)wdEnd();wdMv();});
 wdS('off',(tap||s.lock)+'|'+s.beQ,()=>{E.wdD.classList.toggle('off',tap||s.lock);E.wdS.classList.toggle('off',tap||s.lock);});
 const a=s.L+s.r,b=s.Rw-s.r,u=clampN((s.aim-a)/Math.max(1,b-a),0,1),x=Math.round(u*(L.aw-L.kw));if(x!==L.au){L.au=x;E.wdAh.style.left=(6+x)*WU+'px';E.wdAh.classList.toggle('l0',x<1);E.wdAh.classList.toggle('r0',x>=L.aw-L.kw);}
 const an=s.curSp&&!RMO?Math.floor(s.time*12):0;wdS('hf',[s.kl,s.curSp,s.curG,s.curMg,s.fog1>1,an,WU,L.kh].join(),()=>wdFru(E.wdAh.firstChild,[[s.kl,s.curSp,14,14,Math.min(12.5,7+s.kl*1.4),{cm:2,t:s.time,g:s.curG,mg:s.curMg,fog:s.fog1>1}]]));
 if(skO)wdStk();}
function wdStk(){const L=WL,R=L.R,q=WC.sk,px=q?q.kx:0,py=q?q.ky:0,p=q?q.p:0,k=[R,Math.round(px*R),Math.round(py*R),p<.5?0:p<.85?1:2,q?1:0].join();if(L.sk===k)return;L.sk=k;const c=WDE.wdS.firstChild.getContext('2d'),cx=R+1,cy=R+1,col=!q?'#57447a':p<.5?'#7bc950':p<.85?'#fb8500':'#e63946';c.clearRect(0,0,2*R+2,2*R+4);
 const D=(x,y,r,f)=>{c.fillStyle=f;const n=Math.ceil(r);for(let j=-n;j<n;j++){const v=r*r-(j+.5)*(j+.5);if(v<=0)continue;const w=Math.round(Math.sqrt(v));c.fillRect(x-w,y+j,2*w,1);}};
 D(cx,cy+2,R,'#120a1f88');D(cx,cy,R,WPC.k);D(cx,cy,R-1,col);D(cx,cy,R-3,WPC.k);D(cx,cy,R-4,'#241636');D(cx,cy,9,WPC.hd);D(cx,cy,7,WPC.k);
 c.fillStyle='#6b5590';for(const[a,b]of[[0,-1],[0,1],[-1,0],[1,0]])for(let i=0;i<3;i++){const h=5-2*i,o=R-9+i,m=(h-1)/2;a?c.fillRect(cx+a*o-(a<0?1:0),cy-m-1,1,h):c.fillRect(cx-m-1,cy+b*o-(b<0?1:0),h,1);}
 const r=Math.round(R*.44),m=R-r+3,x=Math.round(cx+px*m),y=Math.round(cy+py*m);for(let i=0;i<=6;i++)D(Math.round(cx+(x-cx)*i/6),Math.round(cy+(y-cy)*i/6),4,'#6e4420');D(x,y+2,r,'#120a1f');D(x,y,r,WPC.k);D(x,y+1,r-1,'#b88420');D(x,y,r-2,'#f4bb4a');D(x,y,r-5,'#ffd98a');D(x,y+1,r-6,'#f4bb4a');}
/* let go of everything without playing it: the jar ended, a screen opened, the phone was turned */
function wdEnd(){if(WC.sk&&G.g){const q=WC.sk;WC.sk=null;if(G.state==='play'&&G.g.can)G.g.can();}WC.sl=null;if(WDE){WDE.wdAh.classList.remove('dn');WDE.wdD.classList.remove('dn');}if(WL)WL.sk='';}
function wdBind(){const E=WDE,on=(e,t,f)=>e.addEventListener(t,f),cap=(e,ev)=>{try{e.setPointerCapture(ev.pointerId);}catch(_){}},play=()=>G.state==='play'&&!!G.g;
 E.wd.addEventListener('contextmenu',e=>e.preventDefault());
 /* the slider moves by how far the thumb moves, never by jumping to it, so a touch can not throw the aim off */
 on(E.wdA,'pointerdown',e=>{e.preventDefault();if(!play()||WC.sl)return;const s=G.g.hs();if(!s)return;cap(E.wdA,e);WC.sl={id:e.pointerId,x:e.clientX,a:clampN(s.aim,s.L+s.r,s.Rw-s.r)};E.wdAh.classList.add('dn');});
 on(E.wdA,'pointermove',e=>{const q=WC.sl;if(!q||q.id!==e.pointerId)return;if(!play())return;if(WC.sk){q.x=e.clientX;return;}const s=G.g.hs();if(!s)return;const lo=s.L+s.r,hi=s.Rw-s.r,sp=(hi-lo)/((WL.aw-WL.kw)*WU);q.a+=(e.clientX-q.x)*sp;q.x=e.clientX;q.a=clampN(q.a,lo,hi);G.g.move(q.a,0);});
 for(const t of ['pointerup','pointercancel','lostpointercapture'])on(E.wdA,t,e=>{if(WC.sl&&WC.sl.id===e.pointerId){WC.sl=null;E.wdAh.classList.remove('dn');}});
 /* Drop acts on the press, not on letting go: The Maestro is about timing */
 on(E.wdD,'pointerdown',e=>{e.preventDefault();E.wdD.classList.add('dn');cap(E.wdD,e);if(!play())return;if(E.wdD.classList.contains('off')){snd('nope');return;}G.g.up(null);});
 for(const t of ['pointerup','pointercancel','lostpointercapture'])on(E.wdD,t,()=>E.wdD.classList.remove('dn'));
 on(E.wdD,'click',e=>{if(e.detail===0&&play()&&!E.wdD.classList.contains('off'))G.g.up(null);}); /* a screen reader's press has no pointer */
 /* the stick feeds the Slingshot's own pull: the start point is the slider's aim, the pull is the thumb's. The thumb can go past the ring, the knob can not */
 on(E.wdS,'pointerdown',e=>{e.preventDefault();if(!play()||WC.sk)return;if(E.wdS.classList.contains('off')){snd('nope');return;}const s=G.g.hs();if(!s||s.done){G.g.skip();return;}cap(E.wdS,e);WC.sk={id:e.pointerId,x:e.clientX,y:e.clientY,a:s.aim,kx:0,ky:0,p:0};G.g.down(s.aim,0);wdStk();});
 on(E.wdS,'pointermove',e=>{const q=WC.sk;if(!q||q.id!==e.pointerId||!play())return;const f=Math.max(44,(WL.R-6)*WU),M=150*G.W/400,x=(e.clientX-q.x)/f,y=(e.clientY-q.y)/f,d=Math.hypot(x,y),z=d>1?1/d:1;q.kx=x*z;q.ky=y*z;q.p=Math.min(1,d);q.dx=x*M;q.dy=y*M;G.g.move(q.a+q.dx,q.dy);});
 on(E.wdS,'pointerup',e=>{const q=WC.sk;if(!q||q.id!==e.pointerId)return;WC.sk=null;if(play())G.g.up(q.a+(q.dx||0),q.dy||0);});
 for(const t of ['pointercancel','lostpointercapture'])on(E.wdS,t,e=>{if(WC.sk&&WC.sk.id===e.pointerId)wdEnd();});
 /* moving the controls (wdEd): held by where the finger took it, red over what it can not cover, and it settles in the nearest free place */
 for(const[e,k]of[[E.wdA,'a'],[E.wdD,'d'],[E.wdS,'d']]){on(e,'pointerdown',v=>{if(!G.wdE||WC.mv)return;cap(e,v);const r=WL.rc[k];WC.mv={k,id:v.pointerId,x:v.clientX,y:v.clientY,r,q:r};snd('ui');});
  on(e,'pointermove',v=>{const m=WC.mv,L=WL;if(!m||m.k!==k||m.id!==v.pointerId)return;const[x,y,w,h]=m.r,a=clampN(x+(v.clientX-m.x)/WU,L.sf,L.W-L.sf-w),b=clampN(y+(v.clientY-m.y)/WU,4,L.H-6-h);m.q=[a,b,w,h];m.mv=m.mv||Math.hypot(a-x,b-y)>3;e.style.left=a*WU+'px';e.style.top=b*WU+'px';e.classList.toggle('bad',L.ob.concat([L.rc[k==='a'?'d':'a']]).some(o=>a<o[0]+o[2]&&a+w>o[0]&&b<o[1]+o[3]&&b+h>o[1]));});
  for(const t of['pointerup','pointercancel','lostpointercapture'])on(e,t,v=>{const m=WC.mv,L=WL;if(!m||m.k!==k||m.id!==v.pointerId)return;WC.mv=null;e.classList.remove('bad');if(!L)return;const c=q=>{const x=(q[0]+q[2]/2)/L.W;return[+(LFT?1-x:x).toFixed(4),+((q[1]+q[3]/2)/L.H).toFixed(4)];};if(m.mv){const d=k==='a'?L.a0:$('#app').classList.contains('wsk')?L.s0:L.d0;if(Math.hypot(m.q[0]-d[0],m.q[1]+m.q[3]-d[1]-d[3])<7)delete WPS[k];/* close to its own place: back in it */else{WPS[k]=c(m.q);wdMv(k);WPS[k]=c(L.rc[k]);}store.set('wdpos',WPS);snd('ui');}wdMv(k);});}
 on(E.wdE.children[1],'click',()=>{if(!G.wdE)return;wdEdX();G.opT='gm';iGo('op');});on(E.wdE.children[2],'click',()=>{if(!G.wdE)return;snd('ui');wdRst();wdCols();});
 on(E.wdM,'click',()=>{if(G.state==='play')iGo('op');});on(E.wdT,'click',()=>{if(G.state==='play'&&RUN.cfg&&(RUN.cfg.boss||RUN.cfg.en||RUN.cfg.de))$('#bossB').click();});
 on(E.wdR,'click',()=>{if(!play())return;if(RUN.cfg.boss)$('#bossB').click();else{G.riT='boss';iGo('ri');}});
 on(E.wdN1,'click',()=>{if(play())G.g.pick();});on(E.wdN3,'click',()=>{if(play())G.g.hud(-1e5,0);});
 on(E.wdB,'click',e=>{if(!RUN)return;if(G.tipSkip){G.tipSkip=0;return;}const b=e.target.closest('[data-k]');bagOpen(b?+b.dataset.n:-1);});}
/* the item card beside the column its item is in, under the target board */
const wdTipOn=el=>!!(G.wd&&WL&&el&&el.closest(G.pc?'#hd,#wd,#tb':'#hd,#wd,.wus'));
function wdTip(t,el){if(G.pc)return pcTip(t,el);if(G.wuO)return wuTip(t,el);const L=WL,z=TZ,cw=Math.min(150,Math.round(L.W-L.E0-L.sf-10)),b=el.getBoundingClientRect(),a=$('#app').getBoundingClientRect(),y0=(G.state==='rogue'?5:36)*WU,mh=L.H*WU-y0-5*WU,st=t.style;t.classList.add('wtp');el.classList.add('wsel');st.setProperty('--wu',WU+'px');st.setProperty('--wz',z);st.setProperty('--wn',getComputedStyle(el).getPropertyValue('--wn')||'#fff2d8');st.width=cw*WU/z+'px';st.maxHeight=mh/z+'px';
 for(const g of t.querySelectorAll('.tb .go')){const gd=!/tipx|sell/.test(g.dataset.a||'')&&!g.disabled,w=Math.max(20,Math.round(g.offsetWidth*z/WU));g.classList.toggle('gd',gd);g.style.setProperty('--bu',wdBtn(w,30,gd?[244,187,74]:[91,63,140],'up'));g.style.setProperty('--bd',wdBtn(w,30,gd?[244,187,74]:[91,63,140],'dn'));}
 const ch=Math.round(t.offsetHeight*z/WU),y=clampN(b.top-a.top-5*WU,y0,Math.max(y0,(L.H-ch-5)*WU));st.setProperty('--wf',wdPan(cw,ch,{fill:'#241636',ring:WPC.cy}));st.left=(a.left+(LFT?L.X-8-cw:L.E0+8)*WU)/z+'px';st.top=(a.top+y)/z+'px';}
/* the tutorial says and points at where things are in this layout */
const WDT=[['Tap Shop.','Tap To the shop.'],['Drag to aim, let go to drop.','Slide to aim, then press Drop.'],['They sit in the row at the top, 5 at most.','They sit on the left, 5 at most.'],['Your tools are at the bottom.','In a jar your tools are on the right.']],WDP={'#dr':'#wdN4','#hd':'#wdC'};
const wdTut=s=>wdTut0(G.wuO?wuTut(s):s),wdTut0=([t,sel,al])=>[G.pc?PCT.reduce((q,[a,b])=>q.replace(a,b),t):G.wd?WDT.reduce((q,[a,b])=>q.replace(a,LFT?b.replace(/on the (left|right)/,(m,d)=>'on the '+(d==='left'?'right':'left')):b),t):t,G.wd&&WDP[sel]||sel,al];
WDQ.forEach(q=>q.addEventListener&&q.addEventListener('change',()=>fit()));
