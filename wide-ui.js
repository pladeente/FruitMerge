/* wide-ui.js (24 Dec 2026): the screens of a phone or tablet held sideways, drawn for that shape (the user approved docs/pc-layout/mobile-landscape 6 to 16; brief: docs/pc-layout/DUET-BRIEF.md). Touch only, on while wuOn(); upright, a PC window, Classic and Wild never come here.
   Each upright screen runs as always (saving, prices, texts, what is sold) and hands over at the end: rgShop and its kind build their own page first, and this file reads the texts and buttons out of it (wuLi) and lays them out again. So a price, a text or a data-a action has one source.
   Lengths are in cells of WU css px, as in wide.js. A screen starts with wuBeg (cell size, the build column), writes its pieces with the wu* writers (numbers as in the drawings: a text's y is its baseline) and ends with wuEnd.
   wuWrap keeps how to open the screen that is up, so turning the phone, the hand or the UI size opens it again in the other shape (wuLater). Loaded after glue.js; tutorial.js wraps after it. */
const wuT=()=>TRQ[0].matches&&trnL(),wuOn=()=>wuT()&&(!RUN||!!G.wd);
let WG=null,WH='',wuQ=0; /* WG: the open screen's sizes in cells. WH: its html while it is written */
const wuPx=v=>+(v*WU).toFixed(2)+'px',wuFl=(x,w)=>LFT?WG.W-x-w:x; /* wuFl: the left hand swaps the sides */
const wuPos=(x,y,w,h)=>`left:${wuPx(x)};top:${wuPx(y)};${w==null?'':`width:${wuPx(w)};`}${h==null?'':`height:${wuPx(h)};`}`,wuA=s=>{WH+=s;};
const wuMc=document.createElement('canvas').getContext('2d'),wuW=(t,z)=>{wuMc.font='400 100px "Jersey 15"';return wuMc.measureText(String(t)).width*z/100;},wuZ=(t,z,w,mn=8)=>{const q=wuW(t,z);return q>w?Math.max(mn,z*w/q):z;};
const wuRg=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),WCR='#fff2d8',WMU='#c9b8dc',WGO='#ffd43b',WTE='#35c2b4',WTX=['#fff2d8','#5fe0d2','#f4bb4a','#ff7fb0','#ffd43b','#ff5d6a','#c9a6ff'];
/* ---- writers ---- */
const wuBx=(x,y,w,h,c,o='')=>wuA(`<i class="wuq" style="${wuPos(x,y,w,h)}background:${c};${o}"></i>`);
const wuIm=(x,y,w,h,u,c='')=>wuA(`<i class="wuq ${c}" style="${wuPos(x,y,w,h)}background-image:${u}"></i>`);
/* a panel, its shadow one cell out; a well is a panel with square corners */
const wuPnS=(w,h,o={})=>`background-image:${o.sh===0?wdImg(['n',w,h,o.ring,o.fill,o.r].join(),w,h,c=>{const r=o.r==null?2:o.r;wdBx(c,0,0,w,h,o.k||WPC.k,r);wdBx(c,1,1,w-2,h-2,o.ring||WPC.rg,r);wdBx(c,2,2,w-4,h-4,o.fill||WPC.pl,r?1:0);}):wdPan(w,h,o)};background-size:${o.sh===0?'100% 100%':`${wuPx(w+1)} ${wuPx(h+2)}`};`;
const wuPn=(x,y,w,h,o={})=>wuA(`<div class="wuq${o.c?' '+o.c:''}" style="${wuPos(x,y,w,h)}${wuPnS(w,h,o)}">${o.h||''}</div>`);
const wuWl=(x,y,w,h,o={})=>wuIm(x,y,w,h,wdImg(['w',w,h,o.fill,o.ring].join(),w,h,c=>{wdBx(c,0,0,w,h,o.ring||WPC.rg,1);wdBx(c,1,1,w-2,h-2,o.fill||'#1f1230',0);}));
/* one line of text; y is its baseline */
const wuTx=(t,x,y,z,o={})=>{const w=wuW(o.t!=null?o.t:t,z);x-=o.al==='c'?w/2:o.al==='r'?w:0;wuA(`<span class="wux${o.ol?' ol':''}${o.c?' '+o.c:''}" style="left:${wuPx(x)};top:${wuPx(y-.75*z)};font-size:${wuPx(z)};color:${o.col||WCR}">${t}</span>`);return x+w;};
/* text with the item keywords in colour, wrapped in a box; it shrinks to 8 cells to fit (wuFit), then scrolls */
const wuR=(h,x,y,w,hh,z=9.5,o={})=>wuA(`<div class="wur${o.c?' '+o.c:''}" data-z="${z}" style="${wuPos(x,y,w,hh)}${o.col?`color:${o.col};`:''}">${h}</div>`);
const wuTlS=(id,cl,z=2,x='')=>`<i class="slot wut ${cl}${z>2?' w3':''}" style="--z:${12*z+4}">${ic(icn(id))}${x}</i>`; /* an item's tile: 28 cells, 40 at z 3 */
const wuTl=(id,x,y,cl,z=2,e='')=>wuA(`<span class="wuq" style="${wuPos(x,y,12*z+4,12*z+4)}">${wuTlS(id,cl,z,e)}</span>`);
const wuCo=(x,y,z=10)=>wuA(`<i class="coin wuq" style="${wuPos(x,y,z,z)}"></i>`);
/* a pixel button, h with its 2 cell lip. at: its attributes */
const wuBtS=(w,h,col)=>`--bu:${wdBtn(w,h,wuRg(col),'up')};--bd:${wdBtn(w,h,wuRg(col),'dn')};color:${(g=>g[0]*.3+g[1]*.6+g[2]*.1>110)(wuRg(col))?'#1f1430':WCR};`;
const wuBt=(at,h,x,y,w,hh,col,z=12,c='')=>wuA(`<button class="wub ${c}" ${at} style="${wuPos(x,y,w,hh)}${wuBtS(w,hh,col)}font-size:${wuPx(z)}">${h}</button>`);
const wuCn=n=>`<i class="coin"></i>${n}`,wuAr=d=>`<i class="wua ${d}"></i>`;
const WCB=[['#4a3b61','#c9b8dc'],['#1f5f62','#8ff0e6'],['#6b4d2a','#ffd27a'],['#7a2850','#ffc0d8'],['#8a6a10','#fff3b0'],['#4a0b1a','#ff7b84'],['#4b3478','#dcc7ff']];
const wuCh=(t,x,y,b='#4a3b61',f='#c9b8dc')=>{wuA(`<small class="chip" style="position:absolute;left:${wuPx(x)};top:${wuPx(y)};background:${b};color:${f}">${t}</small>`);return x+wuW(t,8)+5;};
/* the tiles' pictures that wide.js does not have: green (seeds), coral (bosses) and every colour at 40 cells */
let wuVd=0;function wuVar(){if(wuVd)return;wuVd=1;const s=$('#app').style,t=(n,col,bg)=>wdImg(['T',n,col,bg].join(),n,n,c=>{wdBx(c,0,0,n,n,WPC.k,1);if(col==='r4')for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){c.fillStyle=PXR4[Math.floor((x+y)/3)%3];c.fillRect(x,y,1,1);}else wdBx(c,1,1,n-2,n-2,col,1);c.fillStyle=bg;c.fillRect(2,2,n-4,n-4);});
 const rs=document.documentElement.style;WRC.forEach((c,i)=>rs.setProperty('--wuT'+i,t(28,i===4?'r4':c,i===5?'#3b2650':i===6?'#c6ccd6':'#f1e2c6')));rs.setProperty('--wuTt',t(28,WPC.cy,'#f1e2c6'));rs.setProperty('--wuTb',t(28,WPC.co,'#f1e2c6'));rs.setProperty('--wuTe',wdTileE()); /* on the root too: a card is outside #app */
 WRC.forEach((c,i)=>s.setProperty('--wT'+i,t(40,i===4?'r4':c,i===5?'#3b2650':i===6?'#c6ccd6':'#f1e2c6')));s.setProperty('--wtg',t(28,'#7bc950','#f1e2c6'));s.setProperty('--wtb',t(28,WPC.co,'#f1e2c6'));s.setProperty('--wTt',t(40,WPC.cy,'#f1e2c6'));s.setProperty('--wTg',t(40,'#7bc950','#f1e2c6'));s.setProperty('--wTb',t(40,WPC.co,'#f1e2c6'));}
/* ---- the cell and the build column ---- */
/* a cell as in wide.js, but the screens need 444 x 236 cells: a browser bar or Large gives way by half steps, a tablet has bigger cells than its jar */
function wuCell(w,h,D){const lo=Math.max(1,Math.round(1.4*D)),W=n=>Math.floor(w*D/n),H=n=>Math.floor(h*D/n);let n=Math.max(lo,Math.floor(h*D/270));while(n>lo&&W(n)<560)n--;const s=Math.max(1,Math.round(n/4));
 if(UIS<1)n=Math.max(Math.min(n,Math.ceil(D)),n-s);else if(UIS>1)for(let m=n+s;m>n;m-=.5)if(W(m)>=444&&H(m)>=236){n=m;break;}
 while((H(n)<236||W(n)<440)&&n>D)n-=.5;return n;}
function wuSize(){const A=$('#app'),w=A.clientWidth,h=A.clientHeight,D=window.devicePixelRatio||1,n=wuCell(w,h,D),cs=document.documentElement;wdBuild();wuVar();const p=v=>parseFloat(getComputedStyle(WDE.wd)[v])||0;
 const in0=Math.max(30,p('paddingLeft'),p('paddingRight'));WU=n/D;cs.style.setProperty('--u',WU+'px');
 WG={W:Math.floor(w*D/n),H:Math.floor(h*D/n),sf:Math.ceil(in0*D/n),w,h,D,o:G.wuO};WG.nar=WG.W<520;WG.x0=WG.sf;return WG;}
/* the build between jars: Charms, Orchard, Tools and Bag down one side, icons only. Called by wdCols while one of these screens is up; true if it did the work */
function wuCol(){const o=G.wuO;if(!o||!WL)return false;const g=wuSize(),A=$('#app'),R=RUN,E=WDE;WL.key=[Math.max(1,RG.slots(R)),Math.max(RG.os(R),R.or.length),Math.max(RG.ts(R),R.tl.length)+R.ch.filter(c=>CH[c.id]&&CH[c.id].act).length,true].join();
 A.classList.remove('wnm');if(o.full){g.lw=0;return true;}
 const cs=Math.max(1,RG.slots(R)),os=Math.max(RG.os(R),R.or.length),ts=Math.max(RG.ts(R),R.tl.length);let cl=4;while(6+18+32*Math.ceil(cs/cl)+3*52>g.H-4&&cl<6)cl++;const lw=g.lw=8+32*cl,x=LFT?g.W-g.sf-lw:g.sf,sv=(e,k,v)=>e.style.setProperty(k,v);g.x0=g.sf+lw+7;g.cl=cl;
 Object.assign(WL,{W:g.W,H:g.H,sf:g.sf,cw:lw,X:x,E0:g.sf+lw,XR:LFT?g.sf:g.W-g.sf-lw});sv(document.documentElement,'--wx0',wuPx(x));sv(document.documentElement,'--wcw',wuPx(lw));
 let y=6;const rows=Math.ceil(cs/cl),ch=18+32*rows,hs=$('#hd .t'),hy=y+17,op=n=>Math.min(32,(lw-8-28)/Math.max(1,n-1));wdPb(E.wdC,x,y,lw,ch,{hd:13});Object.assign(hs.style,{left:wuPx(x+4),top:wuPx(hy),width:wuPx(lw-6)});sv(hs,'--cp',wuPx(32));sv(hs,'--cl',cl);y+=ch+4;
 wdPb(E.wdO,x,y,lw,48,{hd:13});sv(hs,'--ox',WU+'px');sv(hs,'--oy',wuPx(y+18-hy));sv(A,'--op',wuPx(op(os)));y+=52;
 let k=$('#wdK');if(!k){k=document.createElement('div');k.className='wpn';k.id='wdK';k.innerHTML='<b>Tools</b><em></em><span></span>';E.wd.appendChild(k);k.addEventListener('click',e=>{const b=e.target.closest('[data-tl]');if(!b||!RUN||G.state!=='rogue')return;if(G.tipSkip){G.tipSkip=0;return;}snd('ui');tipOpen(b,'tl',+b.dataset.tl);});}
 wdPb(k,x,y,lw,48,{hd:13});sv(k,'--bp',wuPx(op(ts)));k.children[1].textContent=R.tl.length+' / '+RG.ts(R);k.lastChild.innerHTML=Array.from({length:ts},(_,i)=>{const t=R.tl[i],l=`style="left:calc(var(--bp)*${i})"`;return t?`<button class="wt tl${TL[t.id].fu?' r3':''}${edc(t)}" data-tl="${i}" ${l} aria-label="${TL[t.id].n}">${ic(icn(t.id))}</button>`:`<i class="wt e" ${l}></i>`;}).join('');y+=52;
 wdPb(E.wdB,x,y,lw,48,{hd:13});sv(E.wdB,'--bp',wuPx(op(BAGN)));g.cy=y+52;G.wdK={};return true;}
/* ---- a screen opens, closes, turns ---- */
/* o: c its class, bk what is behind it ('sky' the backdrop, 'map' the boss's map, else the live jar), dim how dark, full no build column */
function wuBeg(o){const A=$('#app');G.wuO=o;WH='';A.classList.add('wu');A.classList.toggle('wuf',!!o.full);if(G.wd){A.classList.add('wnp');wdEnd();wdLay(A.clientWidth,A.clientHeight,window.devicePixelRatio||1);}else wuMenu();return WG;}
function wuBack(){const o=G.wuO,g=WG;let c=$('#wuK');if(!c){c=document.createElement('canvas');c.id='wuK';$('#stage').insertBefore(c,$('#cv').nextSibling);}const D=Math.min(2,g.D),w=Math.round(g.w*D),h=Math.round(g.h*D),k=[o.bk,o.bk==='map'?RG.boss(RUN):LK.bg&&LK.bg.id,w,h].join();c.style.background=o.bk?'':`rgba(18,10,31,${o.dim})`;if(!o.bk){c.width=c.height=1;c._k='';return;}if(c._k!==k+o.dim){c._k=k+o.dim;c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  if(o.bk==='map'){const b=mpBg(RG.boss(RUN));x.drawImage(b,0,b.height*.3,b.width,b.width*h/w,0,0,w,h);}else{const z=h/800;x.setTransform(z,0,0,z,(w-480*z)/2+(o.ox||0)*w,0);drawBg(x,480,800,3.2,360,1.2);x.setTransform(1,0,0,1,0,0);}x.globalAlpha=1;x.fillStyle=`rgba(18,10,31,${o.dim})`;x.fillRect(0,0,w,h);}}
function wuEnd(){wuBack();const o=G.wuO,h=WH;WH='';const m=show(h);m.className='msg wus nopx '+o.c;wuFit(m);return m;}
function wuFit(m){for(const e of m.querySelectorAll('.wur')){let z=+e.dataset.z*(e.classList.contains('nt')?1:TZ);const s=q=>{e.style.fontSize=wuPx(q);e.style.lineHeight=wuPx(q+.6);};s(z);while(z>8&&e.scrollHeight>e.clientHeight+1){z=Math.max(8,z-.25);s(z);}const v=e.scrollHeight>e.clientHeight+1;e.classList.toggle('sc',v);}}
function wuOff(){G.wuO=null;const A=$('#app');A.classList.remove('wu','wuf','wum');if(G.wd)wdLay(A.clientWidth,A.clientHeight,window.devicePixelRatio||1);else fit();}
const wuKey=()=>wuOn()?[$('#app').clientWidth,$('#app').clientHeight,LFT,UIS,UIO,TZ].join():'u';
/* after what is running now has finished: drop this layout if another kind of screen came up, or open the same screen again if the shape changed */
function wuLater(){if(wuQ)return;wuQ=1;Promise.resolve().then(()=>{wuQ=0;const m=ui.querySelector('.msg'),t=G.wuTip;G.wuTip=null;if(G.wuO&&!(m&&m.classList.contains('wus')))wuOff();if(m&&m._wr&&m._wk!==wuKey()){const b=m.querySelector('.mfb')||m.querySelector('.wusc')||m,y=b.scrollTop/Math.max(1,b.scrollHeight-b.clientHeight);m._wr();const n=ui.querySelector('.msg'),q=n&&(n.querySelector('.mfb')||n.querySelector('.wusc')||n);if(q)q.scrollTop=y*(q.scrollHeight-q.clientHeight);}
 if(t&&!$('#tip')&&RUN&&G.state!=='play'){const e=t.k==='tl'?$(`#wdK [data-tl="${t.i}"]`):$(`#hd .t [data-${t.k==='or'?'o':'i'}="${t.i}"]`);if(e&&e.offsetWidth)tipOpen(e,t.k,t.i);}});}
/* the card that is open, by its item */
function wuTipK(){const e=G.tipEl;if(!e||!$('#tip')||!e.closest('#hd,#wdK'))return null;return e.dataset.tl!=null?{k:'tl',i:+e.dataset.tl}:e.dataset.o!=null?{k:'or',i:+e.dataset.o}:e.dataset.i!=null?{k:'ch',i:+e.dataset.i}:null;}
(f=>{window.show=function(h){const m=f(h);m._wr=null;wuLater();return m;};})(show);
(f=>{window.hide=function(){f();wuLater();};})(hide);
(f=>{window.fit=function(){const t=G.state==='rogue'&&wuTipK();f();if(t)G.wuTip=t;if(!RUN&&G.wuO&&wuT())wuMenu();wuLater();};})(fit);
/* re: how to open the screen again as it is */
const wuKeep=re=>{const m=ui.querySelector('.msg');if(m){m._wr=re;m._wk=wuKey();}};
const wuWrap=(n,re)=>(f=>{window[n]=function(...a){const r=f.apply(this,a);wuKeep(()=>re(...a));return r;};})(window[n]);
/* a run's menus have no run: filled in with the main menu */
function wuMenu(){wuSize();}
/* ---- reading an upright page: a row of items as {id, name, chips, text, tile class, button} ---- */
function wuLi(li){const d=li.querySelector(':scope>div'),t=li.querySelector('.tile'),b=li.querySelector(':scope>button.go'),h=document.createElement('div'),q=document.createElement('div');let on=0;for(const n of [...d.childNodes]){if(!on&&n.nodeName==='BR'){on=1;continue;}if(n.classList&&(n.classList.contains('tile')||n.classList.contains('crf')||n.classList.contains('crph')))continue;(on?q:h).appendChild(n.cloneNode(true));}
 const ex=[...q.querySelectorAll('button')].map(e=>{const s=e.outerHTML;e.remove();return s;}),nm=h.querySelector('b'),r=+((nm&&nm.className.match(/nr(\d)/)||[])[1]||0),fb=t&&t.querySelector('.fub'),bt=b&&b.cloneNode(true),op=bt&&bt.querySelector('.ops'),sh=bt&&bt.querySelector('.sht');if(op)op.remove();if(sh)sh.remove();
 return {n:nm?nm.innerHTML:'',nt:nm?nm.textContent:'',r,ch:[...h.querySelectorAll('.chip')].map(c=>c.outerHTML).join(''),d:q.innerHTML.replace(/^(\s|<br>)+|(\s|<br>)+$/g,''),ic:((t&&[...t.querySelectorAll('.px')].map(p=>p.className.match(/px-(\S+)/)).find(Boolean)||[])[1])||'',tc:t?t.className.replace(/\btile\b/,'').trim():'',fb:fb?fb.outerHTML:'',ex,bt:bt?bt.outerHTML:'',bh:bt?bt.innerHTML.trim():'',off:bt?bt.disabled:false,at:bt?[...bt.attributes].filter(a=>/^data-/.test(a.name)&&!/^data-p[cxp]$/.test(a.name)).map(a=>`${a.name}="${a.value}"`).join(' '):'',p:bt?+(bt.textContent.match(/\d+/)||[0])[0]:0,op:op?op.textContent:'',sh:sh?sh.innerHTML:''};}
/* a tile's class for this layout: rarity, edition, the can't be sold mark */
const wuTc=c=>c.split(/\s+/).filter(k=>/^(r\d|ed-\w|nsl|sd|tl|up|boss|e)$/.test(k)).join(' ');
/* ==== 1. the shop ==== */
/* what the shop's page offers, read once: groups of [key, title, colour, items]. The Specials hold the crates, the usable, the usables in the bag that work here, the Wishing Well and what is written over the shop (a fusion that is ready, held tickets) */
function wuShop(m){const g=k=>[...m.querySelectorAll(`details[data-s="${k}"] ul.it>li`)].map((l,i)=>{const o=wuLi(l);o.k=k+':'+(l.querySelector('button.go')||{dataset:{}}).dataset.i;return o;}),S=RUN.shop,sp=g('sp'),nt=[];
 sp.forEach(o=>{const c=/data-k="(\w+)"/.exec(o.at);o.k=/rcbuy/.test(o.at)?'cr:'+c[1]:'us';if(o.k==='us'&&!o.p){o.p=RG.usCost(RUN,S.us);}});
 m.querySelectorAll('.usu').forEach(e=>{const pk=!!e.querySelector('[data-a="rpck"]');sp.push({k:pk?'pick':'rst',n:e.querySelector('b').innerHTML,ic:pk?'us_pick':'us_rst',tc:'r1',r:1,ch:'<small class="chip">In your bag</small>',d:e.querySelector('small').innerHTML+'.',mb:[...e.querySelectorAll('button')].map(b=>[b.textContent,`data-a="${b.dataset.a}"${b.dataset.k?` data-k="${b.dataset.k}"`:''}${b.disabled?' disabled':''}`]),use:1});});
 {const w=m.querySelector('[data-a="rwish"]');if(w)sp.push({k:'wish',n:'Wishing Well',ic:'well',tc:RUN.wwA?'r4':'r2',r:2,ch:'',d:RUN.wwA?'Wish made: your next item is free.':'Make a wish and your next item is free.',mb:[[RUN.wwA?'Undo':'Wish','data-a="rwish"']],use:1});}
 m.querySelectorAll(':scope>.nxt').forEach(e=>nt.push(e.innerHTML));m.querySelectorAll(':scope>.tgs .tgb').forEach(e=>nt.push(`<b>${e.querySelector('b').textContent}</b>${e.querySelector('em')?' ('+e.querySelector('em').textContent+')':''}: ${e.querySelector('small').innerHTML}`));
 if(nt.length)sp.push({k:'note',n:m.querySelector(':scope>.nxt')?'Fusion ready':'Your tickets',ic:m.querySelector(':scope>.nxt')?'graft':skIc(Object.keys(RUN.tg).find(id=>SKR[id])||'fine'),tc:'r3',r:3,ch:'',d:nt.join('<br>'),use:1});
 const rr=m.querySelector('[data-a="rroll"]'),fine=m.querySelector('.tgf');G.wuSh={g:[['ch','Charms','#f4bb4a',g('ch')],['or','Orchard','#9bdc74',g('or')],['tl','Tools','#8ddcff',g('tl')],['up','Upgrades','#c9a6ff',g('up')],['sd','Seeds','#9bdc74',g('sd')],['sp','Specials','#eef3ea',sp]],rr:rr.innerHTML,ro:rr.disabled,fine:fine?fine.querySelector('b').textContent:''};return wuShopD();}
function wuShopD(){const D=G.wuSh,R=RUN,key=R.depth+'.'+R.jar,all=D.g.flatMap(q=>q[3]),q0=G.wuSel&&G.wuSel.key===key?G.wuSel:null;let cur=q0&&all.find(o=>o.k===q0.k);
 if(!cur){cur=q0?all.filter(o=>o.k.split(':')[0]===q0.k.split(':')[0])[0]:null;cur=cur||all.find(o=>!o.use)||all[0];} /* bought: the next one of its kind */
 if(cur)G.wuSel={key,k:cur.k,ls:q0&&q0.ls};
 const g=wuBeg({c:'wush',bk:'sky',dim:.45}),{W,H,sf,nar}=g,rx=W-4,x0=g.x0,po=stPost(8)[0].length,cy=H-41,F=wuFl;
 /* the back wall, the posts, the awning and the sign */
 const ww=rx-x0-10,wx=F(x0+5,ww);wuIm(wx,8,ww,cy-8,wdImg('sw'+ww,ww,cy-8,c=>{c.fillStyle='#33204d';c.fillRect(0,0,ww,cy);for(let x=0;x<ww;x+=17){c.fillStyle='#26183b';c.fillRect(x,0,1,cy);c.fillStyle='#3d2860';c.fillRect(x+1,0,1,cy);}c.fillStyle='#120a1f59';c.fillRect(0,6,ww,6);}));
 const gi=(k,q)=>wdImg(k,q[0].length,q.length,c=>c.drawImage(pxPaint(q),0,0)),ph=Math.floor(cy-8),pu=gi('po'+ph,stPost(ph));wuIm(F(x0,po),8,po,ph,pu);wuIm(F(rx-po,po),8,po,ph,pu);
 const gx=x0+po+4,ge=Math.min(W-sf,rx-po-3),sp=D.g[5][3],bw=nar?0:90,gw=(nar?ge:ge-bw-7)-gx,X0=F(gx,gw),big=H>=340?1:0,tall=H>=300?Math.min(6,Math.floor((H-262-24*big)/14)):0;
 const SH=nar?[[D.g[0]],D.g.slice(1,4),[D.g[4],D.g[5]]]:[[D.g[0]],D.g.slice(1,5)];
 const tag=(o,x,y,hl)=>{if(o.use)return;const p=o.p?o.p:'Free',t=(o.op?o.op+' ':'')+p,af=!o.off,w=Math.ceil(wuW(t,10))+18;return `<span class="wtg" style="${wuPos(x-w/2,y,w,13)}background-image:${wdImg(['tg',w,af,hl].join(),w,13,c=>{wdBx(c,0,0,w,13,WPC.k,2);wdBx(c,1,1,w-2,11,af?(hl?'#ffdf85':'#f4bb4a'):'#6d6078',1);c.fillStyle=af?'#a96f16':'#4a4058';c.fillRect(2,10,w-4,1);})};color:${af?'#1f1430':'#c9b8dc'}"><i class="coin"></i>${o.op?`<s>${o.op}</s>`:''}${p}</span>`;};
 const nmw=o=>o.nt||o.n.replace(/<[^>]+>/g,''),nmS=o=>nmw(o).replace(/( \(\d+\))? Seed$/,'');
 let y=(nar?27:30)+tall*3;SH.forEach((gs0,si)=>{const gs=gs0.filter(q=>q[3].length||gs0.length===1||!nar),wl=gs.flatMap(q=>q[3].length?q[3].map(o=>si&&!nar?Math.max(34,wuW(nmS(o),8.5)+5):1):[si&&!nar?34:.8]),ws=wl.reduce((a,b)=>a+b,0),z=!nar&&(big||!si&&H>=262)?3:2,t=12*z+4,nm=!nar&&!wl.some(v=>v>34&&v*gw/ws<v*.93),ty=y+t+(nm?11:-5);let wi=0,X=X0;
  wuIm(X0-1,ty+5,gw+2,12,wdImg('pk'+gw,gw+2,12,c=>{c.fillStyle=WPC.k;c.fillRect(0,0,gw+2,8);['#e8b478','#d0915a','#a9713a','#7a4c24'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(1,1+[0,1,4,5][i],gw,[1,3,1,1][i]);});c.fillStyle='#a9713a';for(let i=6;i<gw-9;i+=23)c.fillRect(1+i,3,7,1);c.fillStyle='#120a1f4d';c.fillRect(3,8,gw-4,3);}));
  gs.forEach(([k,lb,col,L],gi2)=>{const sw=gw/ws*wl.slice(wi,wi+Math.max(1,L.length)).reduce((a,b)=>a+b,0);if(gi2){wuBx(X,y-12,1,ty-y+16,'#26183b');wuBx(X+1,y-12,1,ty-y+16,'#4a3170');}
   const e=wuTx(lb,X+(gi2?4:1),y-4,wuZ(lb,10,sw-4),{col,ol:1});if(k==='ch'){const s=`You hold ${R.ch.length} of ${RG.slots(R)}`+(D.fine?' · '+D.fine:'');wuTx(s,e+7,y-4,8.5,{col:WMU,ol:1});}
   if(!L.length){wuTx('Sold out',X+sw/2,y+t/2+3,nar?8:9,{col:'#8d7bab',al:'c'});wi++;X+=sw;}
   L.forEach(o=>{const cw=gw*wl[wi++]/ws,hl=o===cur,a=X+cw/2;
    wuA(`<button class="wsi${hl?' on':''}" data-a="wusel" data-k="${o.k}" aria-label="${nmw(o)}" style="${wuPos(X+1,y-3,cw-2,ty-y+18)}">${wuTlS(o.ic,wuTc(o.tc),z,(o.fb?o.fb.replace(/ data-\w+="[^"]*"/g,''):'')+(o.sh&&!o.use?`<span class="sht">${o.sh}</span>`:''))}${nm?`<em style="top:${wuPx(t+4)};font-size:${wuPx(wuZ(si?nmS(o):nmw(o),z>2?9.5:8.5,cw-3))};color:${hl?'#fff':WTX[o.r]}">${si?nmS(o):o.n}</em>`:''}${tag(o,cw/2-1,ty-y+3,hl)||''}${hl?`<u class="wurg" style="width:${wuPx(t+6)};margin-left:${wuPx(-t/2-3)}"></u>`:''}</button>`);X+=cw;});});
  y=ty+13+(nar?12:20)+tall*4;});
 const py=Math.min(y-(nar?8:15),cy-46-tall*6);
 /* the chalkboard */
 if(!nar){const bh=py-25,BX=F(ge-bw,bw),q=stBoard(bw,bh,[14,bw-15,17]);wuIm(BX,20,bw,bh,gi('bd'+bh,q));wuTx('Specials',BX+bw/2,34,11,{col:'#eef3ea',al:'c'});const n=sp.length,cb=n<3;
  if(!n)wuTx('Sold out',BX+bw/2,42+bh/3,9,{col:'#97a89d',al:'c'});
  sp.forEach((o,i)=>{const hl=o===cur,rh=cb?Math.floor((bh-26)/2):Math.min(46,(bh-26)/Math.ceil(n/2)),bx=cb?BX+4:BX+5+i%2*40,by=40+(cb?i:i>>1)*rh,w=cb?bw-8:40,h=rh-1,sm=wuZ(nmw(o),9,bw-48);
   wuA(`<button class="wsi cb${hl?' on':''}${cb?'':' cp'}" data-a="wusel" data-k="${o.k}" aria-label="${nmw(o)}" style="${wuPos(bx,by,w,Math.max(30,h))}">${wuTlS(o.ic,o.k==='us'||o.use?wuTc(o.tc):'r2',2)}${cb?`<em style="width:${wuPx(bw-46)};font-size:${wuPx(sm)}">${nmw(o)}</em>${tag(o,49,wuW(nmw(o),sm)>bw-46?23:13,hl)||''}${h>=48?`<p style="top:${wuPx(33)};height:${wuPx(h-33)}">${/^cr/.test(o.k)?o.d.replace(/\..*$/,'.'):'For your bag.'}</p>`:''}`:tag(o,20,22,hl)||''}${hl?`<u class="wurg" style="${cb?`left:${wuPx(1)};width:${wuPx(34)};height:${wuPx(34)}`:`width:${wuPx(34)};height:${wuPx(40)};margin-left:${wuPx(-17)}`}"></u>`:''}</button>`);});}
 /* the plate: the chosen item in full, Buy under the thumb */
 const h=cy-py-3,w0=ge-gx,PX=F(gx,w0),z=nar?11.5:13;wuPn(PX,py,w0,h,{fill:'#241636',ring:WPC.cy,c:'wupl'});
 if(cur){const o=cur,mb=o.mb||(o.at?[[o.off&&!o.p?o.bh:o.bh,o.at+(o.off?' disabled':'')]]:[]),ex=[],bb=o.use?Math.min(nar?44:52,Math.floor((w0*.55)/Math.max(1,mb.length))-3):nar?64:77,by=Math.round(py+h/2-16);let bx=LFT?PX+7:PX+w0-7,ix=nar?8:42;const put=(w,fn)=>{if(!LFT)bx-=w;fn(bx);bx+=LFT?w+3:-3;};
  for(const[t,at]of o.use?mb.slice().reverse():mb)put(bb,x=>{const lb=o.use?t:/Swap/.test(t)?'Swap '+wuCn(o.p):/Bag full/.test(t)?t:'Buy '+(o.p?wuCn(o.p):'free');wuBt(at,lb,x,by,bb,32,'#f4bb4a',o.use?wuZ(t,12,bb-8):wuZ(lb.replace(/<[^>]+>/g,'00'),14,bb-8),'');});
  if(o.fb)put(30,x=>wuBt(o.fb.match(/data-\w+="[^"]*"/g).join(' '),'<b class="fub'+(/ on"/.test(o.fb)?' on':'')+'"></b>',x,by,30,32,'#7a2850',12,'fb'));
  for(const e of o.ex){const vd=/rvoid/.test(e),at=e.match(/data-\w+="[^"]*"/g).join(' ');put(nar?30:40,x=>wuBt(at,vd?ic('us_void')+(nar?'':'Void'):nar?ic('lay'):'Keep',x,by,nar?30:40,32,'#5b3f8c',10,vd&&!nar?'ic2':''));}
  const tx=LFT?bx+2:PX+ix,tw=LFT?PX+w0-(nar?8:42)-tx:bx-3-tx;if(!nar)wuTl(o.ic,LFT?PX+w0-35:PX+7,Math.round(py+h/2-14),o.k.startsWith('cr')?'r2':wuTc(o.tc));
  const nz=wuZ(nmw(o),z,tw);wuA(`<div class="wuh" style="${wuPos(tx,py+(nar?3:5),tw,13)}"><b style="font-size:${wuPx(nz)};color:${WTX[o.r]}">${o.n}</b>${o.ch}</div>`);
  wuR(o.d+(/nsl/.test(o.tc)?` <span class="nsp">${NSX}</span>`:''),tx,py+(nar?16:19),tw,h-(nar?18:22));}
 else wuTx('Everything is sold.',PX+w0/2,py+h/2+3,11,{al:'c',col:WMU});
 /* the awning over it all, moving in the breeze, and the counter */
 const aw=Math.floor(rx-x0)+6,ax=F(x0-3,aw),A=stAwn(aw),sg=stSign(0,null),sx=X0+gw*(LFT?.37:.63)-sg[0].length/2;wuA(`<div id="stall" class="wust"><canvas class="aw" style="${wuPos(ax,-3,A[0].length,A.length)}"></canvas>${nar?'':`<canvas class="sg" style="${wuPos(sx,-1,sg[0].length,sg.length)}"></canvas>`}</div>`);
 const ow=Math.floor(W-x0)+6,cq=stCounter(ow,44);wuIm(F(x0-3,ow),cy,ow,44,gi('ct'+ow,cq));const by=cy+5,cw=nar?92:130,rw=nar?66:92,kw=nar?46:58;wuBt(`data-a="rroll"${D.ro?' disabled':''}`,D.rr,F(gx,rw),by,rw,32,'#6b4d9a',/\(/.test(D.rr)?nar?8:9:12);
 wuPn(F(gx+rw+4,kw),by,kw,30,{fill:'#241636',c:'wucn',h:`<i class="coin"></i>${R.coins}`});wuBt('data-a="rinfo"',nar?ic('tb_info'):'Run Info',F(gx+rw+kw+8,nar?32:62),by,nar?32:62,32,'#f4bb4a',11);wuBt('data-a="rhub"','Continue',F(ge-cw,cw),by,cw,32,'#b388eb',nar?13:15,'');
 const m=wuEnd();STA.aw=m.querySelector('.aw');STA.sg=m.querySelector('.sg');STA.aww=aw;STA.k='';pxPaint(A,STA.aw);if(STA.sg)pxPaint(sg,STA.sg);if(!STA.raf)STA.raf=requestAnimationFrame(stTick);wuKeep(()=>rgShop(1));return m;}
wuWrap('rgShop',()=>rgShop(1));
/* taps that belong to these screens only */
ui.addEventListener('click',e=>{const b=e.target.closest('.wus [data-a^="wu"]');if(!b)return;const a=b.dataset.a;e.stopImmediatePropagation();snd('ui');
 if(a==='wusel'){G.wuSel={key:RUN.depth+'.'+RUN.jar,k:b.dataset.k};wuShopD();}
 else if(a==='wunote')tipShow(b,`<div class="th"><div><b>${RG.fusable(RUN).length?'Fusion ready':'Your tickets'}</b></div></div>${rgFuNote()}${rgTags()}`);
 else if(a==='wusk'||a==='wuct'){G.mpSh={j:Math.min(RUN.jar,2),v:a==='wusk'?'sk':'ct',k:RUN.depth+'.'+RUN.jar};const h=ui.querySelector('.mpsh');h.innerHTML=rgMst(G.mpSh.j,G.mpSh.v);h.classList.add('on');h.scrollTop=0;}
},true);
/* ==== 2. the run map ==== */
const wuN=n=>n<1e5?Math.round(n).toLocaleString('en-AU'):shortN(n);
/* a button for what is written over the map and the shop (a fusion that is ready, held tickets); '' if there is nothing */
const wuNt=()=>RG.fusable(RUN).length?'graft':(k=>k?skIc(k):'')(Object.keys(RUN.tg).find(id=>SKR[id]));
let wuMpS=0; /* how many screen pixels one pixel of the map gets, for mpMount */
function wuMap(J,bk){const g=wuBeg({c:'mapm wum',bk:'map',dim:.62}),{W,H,sf,x0,lw,nar}=g,R=RUN,id=RG.boss(R),cf=RG.jarCfg(R),n=RG.nd(R),q=WU*g.D,F=wuFl,rw=nar?142:Math.min(200,182+Math.max(0,W-640)),X=W-sf-rw,l=x0-1;
 let z=Math.max(1,Math.floor(Math.min((g.h*g.D-12*q)/MH,(W-2*sf-lw-rw-(nar?16:52))*q/MW)));const dm=Math.min(3,g.D)/g.D;while(!nar&&z>2&&X-10-MW*z/q-8-l<70)z--;wuMpS=Math.max(1,Math.round(z*dm));const mw=MW*z/q,mh=MH*z/q,x=nar?Math.round((l+X-6-mw)/2):Math.round(X-10-mw),y=Math.round((H-mh)/2);
 const nt=wuNt(),bt=(a,i,x,y,w,t,c='#f4bb4a')=>wuBt(a,t?`<b>${t}</b>`:ic(i),F(x,w),y,w,32,c,11);
 if(!nar){/* the whole run, a ladder: depth 1 at the foot. A tap opens the Run map */const d0=R.depth<=n?1:R.depth-6,top=Math.min(Math.max(n,R.depth+1),d0+7),c=top-d0+1,p=Math.min(38,Math.floor((H-10)/c)),lx=l+Math.max(2,Math.floor((x-8-l-70)/2)),yb=Math.round((H+c*p)/2);let h='';for(let d=d0;d<=top;d++){const on=d===R.depth,dn=d<R.depth,b=wdImg(['ld',p,on,dn].join(),28,p-3,c=>{wdBx(c,0,0,28,p-3,WPC.k,1);wdBx(c,1,1,26,p-5,on?WPC.co:WPC.rg,1);c.fillStyle=dn?'#2c4a3a':on?'#fff3e6':'#2f1e47';c.fillRect(2,2,24,p-7);});h+=`<i class="wuq wld${dn?' dn':''}" style="${wuPos(0,(top-d)*p,28,p-3)}background-image:${b}">${ic(icn(RG.boss(R,d)))}${dn?ic('check'):''}</i>`;}
  wuA(`<button class="wldb" data-a="rmap" aria-label="Run map" style="${wuPos(F(lx,30),yb-c*p,30,c*p)}">${h}</button>`);const ix=lx+36;wuPn(F(ix,34),6,34,30,{fill:'#241636',c:'wucn s',h:`<i class="coin"></i>${R.coins}`});let by=H-8-32;bt('data-a="rinfo" aria-label="Run Info"','tb_info',ix,by,34);by-=36;if(bk){bt('data-a="rshop"','',ix,by,34,'Shop','#b388eb');by-=36;}if(nt)bt('data-a="wunote" aria-label="What you hold"',nt,ix,by,34,'','#7a2850');}
 else{const a=x-4,w=mw+8,e=[['data-a="rinfo"','','Run Info'],['data-a="rmap"','','Run map']],b=Math.floor((w-4)/2),t=y-4-34;e.forEach(([k,i,s],j)=>bt(k,i,a+j*(b+4),y+mh+7,b,s,j?'#523c80':'#f4bb4a'));const c=(bk?1:0)+(nt?1:0),cw=w-c*36;wuPn(F(a,cw),t,cw,30,{fill:'#241636',c:'wucn s',h:`<i class="coin"></i>${R.coins}`});let bx=a+cw+4;if(bk){bt('data-a="rshop"','',bx,t,32,'Shop','#b388eb');bx+=36;}if(nt)bt('data-a="wunote" aria-label="What you hold"',nt,bx,t,32,'','#7a2850');}
 const mx=F(x,mw);wuPn(mx-4,y-4,Math.round(mw)+8,Math.round(mh)+8,{ring:'#a9713a',fill:'#6e4420'});
 wuA(`<div class="mpv" style="left:${wuPx(mx)};top:${wuPx(y)}"><canvas class="mpc" aria-label="Map of this depth"></canvas>${[0,1,2].map(j=>`<button class="mps${j===J?' cur':''}" data-a="rmst" data-j="${j}" aria-label="${rgMsN(j)}"></button>`).join('')}</div>`);
 /* the stop you are at */const X1=F(X,rw);let Y=6;wuPn(X1,Y,rw,56,{hd:16});wuTx(`Jar ${R.jar+1} of 3`,X1+8,Y+13.5,12,{col:'#f4bb4a'});wuTx(jn(),X1+rw-8,Y+13,9,{col:WMU,al:'r'});[['Score',wuN(cf.quota),.2,WCR],['Drops',cf.drops,.54,'#5fe0d2'],['Pays',cf.pay,.84,WGO]].forEach(([t,v,u,k],i)=>{const a=X1+rw*u;wuTx(t,a,Y+28,9,{col:WMU,al:'c'});if(i>1){const e=wuW(v,18)/2;wuCo(a-e-6,Y+35.5,10);wuTx(v,a+6,Y+47,18,{col:k,al:'c'});}else wuTx(v,a,Y+47,18,{col:k,al:'c'});});Y+=60;
 /* what is ahead: a tap opens its rule */const sk=!(R.tut||R.jar>1||cf.boss)&&RG.skO(R),hp=RG.has(R,'hpass'),mid=R.jar<2?RG.mid(R):null,[e1,o1]=RG.curse(R,R.depth),fl=RG.has(R,'flag'),by=H-46,ah=[];if(mid)ah.push(['m',mid,BOSS[mid].n,R.jar===1?'Mini boss, this jar':'Mini boss, jar 2']);ah.push(['b',id,BOSS[id].n,R.jar===2?'Boss, this jar':'Boss, jar 3']);if(!fl&&CUR[e1])ah.push(['e',e1,CUR[e1].n,'Curse on the boss jar']);if(!fl&&CUR[o1])ah.push(['o',o1,CUR[o1].n,R.up.hardy?'Curse, Hardy stops it':'Curse from phase 2']);
 const mxr=Math.floor((by-4-(sk&&!nar?36:0)-Y-17)/32),pr=clampN(ah.length-mxr,0,ah.length>>1),fr=ah.length-2*pr,rows=fr+pr,h=17+rows*32;wuPn(X1,Y,rw,h,{hd:13});wuTx('Ahead',X1+7,Y+11,10,{col:'#ff9a8c'});wuTx('Tap for the rule',X1+rw-7,Y+11,8.5,{col:WMU,al:'r'});
 ah.forEach((a,i)=>{const hf=i>=fr,r=hf?fr+(i-fr>>1):i,w=hf?(rw-8)/2:rw-6,bx=X1+3+(hf&&(i-fr)%2?w+2:0);wuA(`<button class="wuah" data-a="rbx" data-k="${a[0]}" data-i="${a[1]}" data-d="${R.depth}" style="${wuPos(bx,Y+16+r*32,w,31)}">${wuTlS(a[1],'boss tile')}<span><b style="font-size:${wuPx(wuZ(a[2],hf?9:11,w-37))}">${a[2]}</b><small>${hf?{o:'Phase 2',e:'Curse',m:'Mini boss',b:'Boss'}[a[0]]:a[3]}</small></span></button>`);});Y+=h+4;
 /* skip, contract, start */const ct=R.ct&&!R.tut?R.ct:null;let sx=X,sw=rw;const c2=ct?(ct.on?'#7bc950':'#523c80'):0,ci=ct&&({short:'hour',high:'sky',thin:'ice'}[ct.id]||icn(CT[ct.id].r||CT[ct.id].cu));
 if(sk&&!nar){const a=Math.min(46,by-4-Y),t=`${sk.slice(0,hp?2:1).map(k=>SKR[k].n+': '+SKR[k].d).join(' ')}`;wuA(`<button class="tk wutk" data-a="rskip" style="${wuPos(X1,Y,rw,a)}${wuPnS(rw,a,{fill:'#f1e2c6',ring:'#b08f68'})}">${ic(skIc(sk[0]))}<span>Skip this jar</span><small>${R.up.road?'3 coins, no shop':'No pay, no shop'}</small></button>`);wuR(t,X1+37,Y+16,rw-44,a-18,8.5,{col:'#3b2416',c:'nt wutt'});}
 if(sk&&nar){wuBt(`data-a="wusk" aria-label="Skip this jar"`,ic(skIc(sk[0])),F(sx,36),by,36,38,'#f1e2c6');sx+=39;sw-=39;}
 if(ct){const w=nar?36:58;wuBt('data-a="wuct" aria-label="Contract"',nar?ic(ci):`${ic(ci)}<small>${ct.on?'Signed':'Contract'}</small>`,F(sx,w),by,w,38,c2,9,'ic2');sx+=w+3;sw-=w+3;}
 wuBt('data-a="rgo"','Start jar',F(sx,sw),by,sw,38,'#7bc950',wuZ('Start jar',nar?16:17,sw-10));
 wuA(`<div class="mpsh${G.mpSh?' on':''}">${G.mpSh?rgMst(G.mpSh.j,G.mpSh.v):''}</div>`);const m=wuEnd();mpMount(m);return m;}
wuWrap('rgHub',()=>rgHub());
/* the tutorial's steps where this layout works another way: the jar starts with one press, the tools stand with the build */
function wuTut(s){const[t,sel]=s;if(sel==='.mpgo'){const L=Object.values(TUT).find(a=>a.includes(s)),n=L[L.indexOf(s)+1];return[(/boss/.test(t)?'Next is the boss. Tap it under Ahead to read what it does. ':'')+n[0].replace(' here, on its sign',' here'),n[1],/boss/.test(t)?['rgo','rbx']:n[2]];}return[t,{'#tb':'#wdK','.it li':'.wupl','.fub':'.wupl','.wl':'.wupy'}[sel]||sel,s[2]];}
/* ==== 3. the card of an item, between jars ==== */
/* called by wdTip. It stands beside the thing it belongs to and points at it; a tap anywhere else closes it, so it has no Close */
function wuTip(t,el){const g=WG,z=TZ,A=$('#app').getBoundingClientRect(),b=el.getBoundingClientRect(),col=!!el.closest('#hd,#wd'),st=t.style,cw=Math.min(g.nar?172:196,g.W-2*g.sf);
 t.classList.add('wtp','wuc');el.classList.add('wsel');t.querySelectorAll('[data-a="tipx"]').forEach(e=>e.remove());const c=el.dataset.i!=null&&col&&RUN?RUN.ch[+el.dataset.i]:null;
 if(c&&PTR[PLK[c.id]]&&!t.querySelector('.wlv')){const q=t.querySelector('.th .chip');if(q)q.insertAdjacentHTML('afterend',` <small class="chip r2 wlv">Level ${RG.plv(c)}</small>`);}
 st.setProperty('--wu',WU+'px');st.setProperty('--wz',z);st.setProperty('--wn',(m=>m&&t.querySelector('.th')?WTX[+m[1]]:'#fff2d8')(/\bnr(\d)/.exec((t.querySelector('.th b')||{}).className)));st.width=cw*WU/z+'px';st.maxHeight=(g.H-12)*WU/z+'px';
 for(const e of t.querySelectorAll('.go')){e.classList.add('nopx');const a=e.dataset.a||'',gd=!/sell|rmv/.test(a)&&!e.disabled;e.classList.toggle('gd',gd);e.classList.toggle('ar',a==='rmv');if(a==='rmv'&&!e.querySelector('.wua'))e.innerHTML=wuAr(e.dataset.d<0?'l':'');}
 for(const e of t.querySelectorAll('.go')){const w=Math.max(20,Math.round(e.offsetWidth*z/WU)),q=wuRg(e.classList.contains('gd')?'#f4bb4a':'#5b3f8c');e.style.setProperty('--bu',wdBtn(w,32,q,'up'));e.style.setProperty('--bd',wdBtn(w,32,q,'dn'));}
 const ch=Math.min(g.H-12,Math.round(t.offsetHeight*z/WU)),L=(b.left-A.left)/WU,R=(b.right-A.left)/WU,T=(b.top-A.top)/WU,B=(b.bottom-A.top)/WU,rt=col?!LFT:L<g.W-R;let x=col?(LFT?g.W-g.x0-2-cw:g.x0+2):rt?R+8:L-8-cw;const sd=x>=4&&x+cw<=g.W-4;x=clampN(x,g.sf,g.W-g.sf-cw);
 let y=col?6:T-6;if(!sd)y=B+ch+6<=g.H?B+4:T-ch-4;y=clampN(y,6,Math.max(6,g.H-ch-6));if(col)y=clampN(y,Math.min(6,T),Math.max(6,(T+B)/2-ch+14));const ay=clampN(Math.round((T+B)/2-y),10,ch-12);
 const rg=col?WPC.br:WPC.cy;st.setProperty('--wf',wdPan(cw,ch,{fill:'#241636',ring:rg}));st.left=(A.left+x*WU)/z+'px';st.top=(A.top+y*WU)/z+'px';
 let r=$('#wuAr');if(r)r.remove();if(sd){r=document.createElement('i');r.id='wuAr';const pl=rt?x-4:x+cw;r.style.cssText=`left:${A.left+pl*WU}px;top:${A.top+(y+ay-5)*WU}px;width:${wuPx(5)};height:${wuPx(11)};background-image:${wdImg('ar'+rt+rg,5,11,q=>{for(let k=0;k<4;k++){const X=rt?3-k:1+k;q.fillStyle=k<3?rg:WPC.k;q.fillRect(X,1+k,1,9-2*k);}})}`;document.body.appendChild(r);}
 const o=new MutationObserver(()=>{if(!t.isConnected){if(r)r.remove();o.disconnect();}});o.observe(document.body,{childList:true});}
