/* pckit.js (31 Dec 2026): the parts of the main menu's pages on a PC (pcmenu.js, pcmenu2.js): the window with its tabs, rows, lists, buttons, the key hints, the box that asks, and the keys. The pictures, sizes and colours: docs/pc-menus/README.md on claude/project-thread-ushww0. A mouse and a window of at least 426 x 256 cells (pcMnu, pc.js).
   A page is written as the sideways ones are (wide-ui.js): menu() and its kind build their upright page first, and the PC page reads the texts and buttons out of it, so every data-a has one source. wuBeg({pm:1}) gives the PC's own cell (pcCell: 256 cells down the window, 480 x 270 at 1080p). Loaded after wide-ui.js. */
const pcPg=()=>pcFine()&&!RUN;/* a page of the main menu; the same pages opened in a run keep their sideways look */
const PM={k:'#1a1028',rg:'#57447a',pl:'#2f1e47',hd:'#3a2a56',in:'#241636',cy:'#4cc9f0',br:'#f4bb4a',cr:'#fff2d8',mu:'#c9b8dc',dm:'#8d7bab',te:'#35c2b4',tt:'#5fe0d2',co:'#f0705f',go:'#ffd43b',gr:'#7bc950',pu:'#523c80',vi:'#b388eb'};
/* ---- pieces ---- */
/* a picture in a box of b cells: a whole number of screen pixels for each of its own (nat across), so it is always sharp */
const pcIb=(b,nat=24)=>{const n=WU*WG.D;return nat*Math.max(1,Math.floor(b*n/nat+.01))/n;};
const pcAR={'↑':[2,4,'..kk..','.kkkk.','kkkkkk'],'↓':[2,4,'kkkkkk','.kkkk.','..kk..'],'←':[3,2,'..k','.kk','kkk','kkk','.kk','..k'],'→':[4,2,'k..','kk.','kkk','kkk','kk.','k..']};
const pcKeyA=k=>`<kbd style="width:${wuPx(10)};background-image:${wdImg('pa'+k,10,12,c=>{const[ax,ay,...r]=pcAR[k];wdBx(c,0,0,10,12,WPC.k,1);c.fillStyle='#b08f68';c.fillRect(1,1,8,10);c.fillStyle=WPC.cr;c.fillRect(1,1,8,8);c.fillStyle='#fff';c.fillRect(1,1,8,1);c.fillStyle='#24163a';r.forEach((l,j)=>[...l].forEach((q,i)=>{if(q==='k')c.fillRect(ax+i,ay+j,1,1);}));}).replace(/"/g,'')}"></kbd>`;
/* the keys of a page, in the bottom corner: [[keys, what they do, the button it also is for a mouse], ...] */
function pcHint(L,al='r'){const w1=([k,t])=>k.reduce((a,q)=>a+(pcAR[q]?10:pcKW(q))+1,0)+2+Math.ceil(wuW(t,7.5))+9,w=L.reduce((a,e)=>a+w1(e),0)-1,x=al==='r'?(WG.pX||WG.W-14)-w:27;wuA(`<div class="pchi" style="${wuPos(x,WG.H-18,w,15)}background-image:${wdImg('ph'+w,w,15,c=>wdBx(c,0,0,w,15,WPC.k+'d1',2))}">${L.map(([k,t,a])=>(a?`<button ${a}>`:'')+k.map(q=>pcAR[q]?pcKeyA(q):pcKey(q)).join('')+`<b>${t}</b>`+(a?'</button>':'')).join('')}</div>`);}
const pcEsc=(at,t='Back')=>[['Esc'],t,`${at} aria-label="Back"`],pcMv=(t='Move')=>[['↑','↓','←','→'],t],pcQE=[['Q','E'],'Tab'];
/* a button. o: ic html of its picture, ib its box, sm a second line, nw the New! flag, c a class, fs the page starts here */
function pcBt(at,t,x,y,w,h,col,z,o={}){const b=o.ic?pcIb(o.ib||16):0,q=wuZ(t,z,w-8-(b?b+3:0),6.5);wuA(`<button class="wub pcb${o.c?' '+o.c:''}" ${at}${o.fs?' data-fs="1"':''} style="${b?`--ib:${wuPx(b)};`:''}${wuPos(x,y,w,h)}${wuBtS(w,h,col)}font-size:${wuPx(q)}">${b?o.ic:''}${t||o.sm?`<span>${t}${o.sm?`<small style="font-size:${wuPx(wuZ(o.sm,7.5,w-8,6))}">${o.sm}</small>`:''}</span>`:''}${o.x||''}</button>`);if(o.nw)pcNw(x+w-20,y-5);}
const pcNw=(x,y,t='New!')=>wuA(`<b class="pcnw" style="left:${wuPx(x)};top:${wuPx(y)}">${t}</b>`);
/* a picture (html of ic()) in a box; a jar; the banana of a Ripeness */
const pcIc=(h,x,y,b,c='')=>{const q=pcIb(b);wuA(`<i class="pcic ${c}" style="--ib:${wuPx(q)};${wuPos(x+(b-q)/2,y+(b-q)/2,q,q)}">${h}</i>`);};
const pcJar=(id,x,y,b,c='')=>{const q=pcIb(b,32);wuA(`<i class="wujp ${c}" style="${wuPos(x+(b-q)/2,y+(b-q)/2,q,q)}font-size:${wuPx(q)}">${jarPic(id)}</i>`);};
const pcBan=(k,x,y,b)=>{const q=pcIb(b,34);wuA(`<i class="rpf" style="--k:${k-1};--c:${wuPx(q/34)};position:absolute;${wuPos(x+(b-q)/2,y)}"></i>`);};
const pcAv=(id,fm,x,y,b)=>wuA(`<span class="wuq pcav" style="${wuPos(x,y,b,b)}">${avH(id,b*WU,fm)}</span>`);
const pcLn=(x,y,w)=>wuBx(x,y,w,1,PM.rg),pcPl=(x,y,w,h,o={})=>wuPn(x,y,w,h,{fill:PM.in,sh:0,...o});
/* text in a box: y is the first line's baseline, hh what it may take. pcRh: how high it will be */
const pcTx=(h,x,y,w,hh,z=8.5,o={})=>wuR(h,x,y-.8*z-.3,w,hh,z,o);
function pcRh(h,w,z){z*=TZ;let n=0;for(const p of String(h).split(/<br>|<\/p>|<\/span><span class="dl">/)){const t=p.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#39;/g,"'").trim();if(!t)continue;let X=0;n++;for(const q of t.split(/\s+/)){const a=wuW(q,z),s=wuW(' ',z);if(X&&X+s+a>w-.5){n++;X=a;}else X+=(X?s:0)+a;}}return n*(z+.6);}
const pcRc=(k,x,y,z=8.5,al)=>{const w=Math.ceil(wuW('Ripeness '+k,z))+8;if(al==='r')x-=w;if(al==='c')x-=Math.round(w/2);wuA(`<b class="pcrp" style="${wuPos(x,y,w,Math.round(z+4.5))}font-size:${wuPx(z)};background:${RPC[k-1]}${k>=6?';color:#fff2d8':''}">Ripeness ${k}</b>`);return w;};
/* writes f's pieces apart, for a list: their places count from the list's own corner */
const pcSub=f=>{const o=WH;WH='';f();const r=WH;WH=o;return r;};
/* a list that scrolls in its own dark well. k: its name, by which its place is kept. th: how high all of it is */
function pcLs(k,x,y,w,h,th,f,c=''){wuA(`<div class="pcwl" style="${wuPos(x,y,w,h)}"></div><div class="pcsc ${c}" data-k="${k}" tabindex="-1" style="${wuPos(x+1,y+1,w-2,h-2)}">${pcSub(f)}${th?`<i style="position:absolute;left:0;top:${wuPx(th)};width:1px;height:${wuPx(2)}"></i>`:''}</div>`);}
/* a row or a card that can be picked. o: on, me (your own), c a class, h its html */
const pcRow=(at,x,y,w,h,o={})=>wuA(`<${o.d?'div':'button'} class="pcrw${o.on?' on':''}${o.me?' me':''}${o.c?' '+o.c:''}" ${at}${o.fs?' data-fs="1"':''} style="${wuPos(x,y,w,h)}${o.st||''}">${o.h||''}</${o.d?'div':'button'}>`);
/* the choices of one setting side by side: [[text, attributes, chosen, colour], ...] */
function pcSeg(L,x,y,w,h,z=9,o={}){const q=(w-2)/L.length;wuA(`<div class="pcsg${o.c?' '+o.c:''}" style="${wuPos(x,y,w,h)}">${L.map(([t,a,on,cl],i)=>{const X=Math.round(1+i*q),W=Math.round(1+(i+1)*q)-X-(i<L.length-1?1:0);return`<button ${a} class="${on?'on':''}" style="${wuPos(X,1,W,h-2)}font-size:${wuPx(wuZ(t,z,W-3,6))};${cl?`--sc:${cl}`:''}">${t}</button>`;}).join('')}</div>`);}
/* the window: head, tabs down the left, the page. o: t title, ic picture, tabs [[text, attributes, chosen, picture html, {n, nw}]], mw. Returns the page's box and the head's */
function pcWin(o){const g=wuBeg({c:(o.c||'')+' pcmn',bk:'sky',dim:.55,full:1,pm:1}),{W,H}=g,w=Math.min(Math.floor(W)-28,o.mw||620),x=Math.round((W-w)/2),y=9,h=Math.floor(H)-32,F={x,y,w,h};g.pX=x+w;pcKy={};
 wuA(`<div class="wuq" style="${wuPos(x,y,w+1,h+2)}background-image:${wdImg('pw'+w+','+h,w+1,h+2,c=>{c.globalAlpha=.35;wdBx(c,1,2,w,h,'#120a1f',2);c.globalAlpha=1;wdBx(c,0,0,w,h,PM.k,2);wdBx(c,1,1,w-2,h-2,PM.rg,2);wdBx(c,2,2,w-4,h-4,PM.pl,1);c.fillStyle=PM.hd;c.fillRect(3,2,w-6,20);c.fillRect(2,3,w-4,19);c.fillStyle=PM.k;c.fillRect(2,22,w-4,1);})}"></div>`);
 pcIc(o.ic,x+7,y+4,16);F.hx=wuTx(o.t,x+27,y+16.5,14,{col:PM.br})+10;F.hr=x+w-8;const bt=y+27,bh=h-32;Object.assign(F,{by:bt,bh,bx:x+6,bw:w-12});
 if(o.tabs){const n=o.tabs.length,p=Math.min(o.tp||27,Math.floor((bh+2)/n));o.tabs.forEach((t,i)=>pcTab(t,x+6,bt+i*p,t[2]?87:84,p-2));F.bx=x+98;F.bw=w-104;F.ty=bt+n*p;}return F;}
function pcTab([t,at,on,ih,q={}],x,y,w,h){const b=pcIb(Math.min(16,h-5));wuA(`<button class="pctb${on?' on':''}" ${at} style="--ib:${wuPx(b)};${wuPos(x,y,w,h)}font-size:${wuPx(wuZ(t,9,w-27,6.5))}"><i>${ih||''}</i>${t}</button>`);if(q.n)pcNw(x+w-13,y+(h-10)/2,q.n);if(q.nw)pcNw(x+w-19,y-2);}
/* the page and a plate w wide on its right */
const pcSpl=(F,w)=>[{x:F.bx,y:F.by,w:F.bw-w-5,h:F.bh},{x:F.bx+F.bw-w,y:F.by,w,h:F.bh}];
/* puts the page up. ky: its keys (below). A list keeps its place, and its chosen row is in view */
let pcSc={},pcSg='',pcKy={};
function pcEnd(ky={},pg=''){pcKy=ky;if(pcSg!==pg){pcSg=pg;pcSc={};}const r=wuEnd();for(const e of r.querySelectorAll('.pcsc')){const k=e.dataset.k,v=pcSc[k];if(v!=null)e.scrollTop=v;const o=e.querySelector('.on');if(o&&(v==null||ky.sv))pcSv(o,v==null);e.addEventListener('scroll',()=>{pcSc[k]=e.scrollTop;const f=pcFn&&ui.querySelector('.pcfo');if(f)pcFo(pcFc(r));},{passive:true});}if(pcFn)pcFo(pcFc(r));return r;}
/* brings a row into its list's view, not at all if it is there */
function pcSv(e,c){const s=e.closest('.pcsc');if(!s)return;const a=e.getBoundingClientRect(),b=s.getBoundingClientRect(),g=3*WU;if(c&&(a.top<b.top||a.bottom>b.bottom))s.scrollTop+=a.top-b.top-(b.height-a.height)/2;else if(a.top<b.top+g)s.scrollTop+=a.top-b.top-g;else if(a.bottom>b.bottom-g)s.scrollTop+=a.bottom-b.bottom+g;}
/* the box that asks first. at: the action it carries when the answer is yes; it goes through as a second press (sure) */
function pcAsk(t,p,yes,at,no='Keep it'){const m=ui.querySelector('.msg.pcmn');if(!m)return;const{W,H}=WG,w=208,ph=Math.ceil(pcRh(p,w-18,8.5)),h=58+ph,x=Math.round((W-w)/2),y=Math.round((H-h)/2)-6,d=document.createElement('div'),X=WG.pX;d.className='pcdg';WG.pX=W-14;
 d.innerHTML=pcSub(()=>{wuA(`<div class="wuq" style="${wuPos(x,y,w+1,h+2)}background-image:${wdImg('pd'+w+','+h,w+1,h+2,c=>{c.globalAlpha=.35;wdBx(c,1,2,w,h,'#120a1f',2);c.globalAlpha=1;wdBx(c,0,0,w,h,PM.k,2);wdBx(c,1,1,w-2,h-2,PM.rg,2);wdBx(c,2,2,w-4,h-4,PM.pl,1);c.fillStyle=PM.hd;c.fillRect(3,2,w-6,18);c.fillRect(2,3,w-4,17);c.fillStyle=PM.k;c.fillRect(2,20,w-4,1);})}"></div>`);wuTx(t,x+8,y+15,12,{col:PM.br});pcTx(p,x+9,y+33,w-18,ph+2,8.5);const q=(w-16)/2;pcBt('data-pq="0"',no,x+6,y+h-26,q,20,PM.pu,10,{fs:1});pcBt(`data-sure="1" ${at}`,yes,x+10+q,y+h-26,q,20,PM.co,10);pcHint([[['←','→'],'Move'],[['Enter'],'Select'],pcEsc('data-pq="0"',no)]);});
 WG.pX=X;m.appendChild(d);wuFit(d);if(pcFn){pcF=null;pcFo(pcFc(m));}}
ui.addEventListener('click',e=>{const b=e.target.closest('[data-pq]');if(!b)return;e.stopImmediatePropagation();snd('ui');if(b.dataset.pq==='0'){const d=b.closest('.pcdg'),m=ui.querySelector('.msg');if(d)d.remove();pcF=pcFb;if(pcFn)pcFo(pcFc(m));return;}const[t,p,y,a,n]=JSON.parse(b.dataset.pq);pcFb=pcFk(b);pcAsk(t,p,y,a,n);},true);
const pcQs=(...a)=>`data-pq="${esc(JSON.stringify(a))}"`;/* the attributes of a button that asks first: title, text, yes, its action, no */
/* ---- the keys ----
   A page's keys (pcKy, given to pcEnd): pk what the arrows pick straight away (its chosen one is .on), en what Enter then presses, lr [left, right] buttons when only up and down pick, num the buttons 1 to 8 press (by data-s), k {key: selector}. With no pk the arrows move a mark from button to button and Enter presses it. Q and E go through the tabs, Esc is Back */
let pcF=null,pcFn=0,pcFb=null;/* what is marked, by its action, and whether the mark shows */
const pcFk=e=>[...e.attributes].filter(a=>/^data-/.test(a.name)&&!/^data-(k|fs|sure)$/.test(a.name)).map(a=>a.name+'='+a.value).join(),pcFl=m=>{const d=m.querySelector('.pcdg')||m;return[...d.querySelectorAll('button')].filter(b=>b.offsetWidth&&!b.disabled&&!b.closest('[hidden],.pchi'));};
function pcFo(e){const m=ui.querySelector('.msg.pcmn');let f=m&&m.querySelector('.pcfo');if(!m||!e||!pcFn){if(f)f.remove();return;}pcF=pcFk(e);if(!f){f=document.createElement('i');f.className='pcfo';}(m.querySelector('.pcdg')||m).appendChild(f);
 const a=m.getBoundingClientRect(),r=e.getBoundingClientRect(),s=e.closest('.pcsc'),sb=s&&s.getBoundingClientRect(),d=e.matches('.pcrw,.pcsg button')?1:2,x=(r.left-a.left)/WU-d,y=(r.top-a.top)/WU-d,w=Math.round(r.width/WU)+2*d,h=Math.round(r.height/WU)+2*d;f.hidden=!!sb&&(r.bottom<sb.top+r.height/2||r.top>sb.bottom-r.height/2);f.style.cssText=wuPos(x-1,y-1,w+2,h+2)+'background-image:'+wdImg('pf'+w+','+h,w+2,h+2,c=>{const L=Math.min(8,Math.floor(Math.min(w,h)/3));for(const[k,q]of[[WPC.k,0],[WPC.cy,1]]){const t=4-2*q,l=L+2-2*q,W=w+2-2*q,H=h+2-2*q;c.fillStyle=k;for(const X of[0,1])for(const Y of[0,1]){c.fillRect(q+(X?W-l:0),q+(Y?H-t:0),l,t);c.fillRect(q+(X?W-t:0),q+(Y?H-l:0),t,l);}}});
 if(document.activeElement!==e)e.focus({preventScroll:true});}
const pcFc=m=>{const L=pcFl(m),fs=L.find(b=>b.dataset.fs);if(pcKy.pk&&!m.querySelector('.pcdg'))return fs||L.find(b=>b.matches(pcKy.pk)&&b.classList.contains('on'))||L.find(b=>b.matches(pcKy.pk))||L[0];return L.find(b=>pcFk(b)===pcF)||fs||L[0];};
/* the next button that way: the nearest one, and one that is in line before one that is not */
function pcFg(m,e,k,sel){const v=/Up|Down/.test(k),s=/Up|Left/.test(k)?-1:1,a=e.getBoundingClientRect(),R=r=>v?[r.top,r.bottom,r.left,r.right]:[r.left,r.right,r.top,r.bottom],p=R(a);let best=null,bs=1e9;for(const b of pcFl(m)){if(b===e||sel&&!b.matches(sel))continue;const q=R(b.getBoundingClientRect()),d=s>0?q[0]-p[1]:p[0]-q[1];if(d<-3)continue;const g=Math.max(0,q[2]-p[3],p[2]-q[3]);if(sel&&!v&&g)continue;const n=Math.max(0,d)+g*(v?1.2:4)+Math.abs((q[2]+q[3])-(p[2]+p[3]))*.05;if(n<bs){bs=n;best=b;}}return best;}
const pcRe=()=>setTimeout(()=>{const m=ui.querySelector('.msg.pcmn');if(m&&pcFn)pcFo(pcFc(m));},0);
addEventListener('keydown',e=>{if(!pcMnu()||e.ctrlKey&&e.key!=='f'||e.altKey||e.metaKey||typeof DM!=='undefined'&&DM)return;const m=ui.querySelector('.msg'),k=e.key,tx=e.target&&(/^(TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.tagName==='INPUT'&&!/^(range|checkbox|radio)$/.test(e.target.type)),q=()=>{e.preventDefault();e.stopImmediatePropagation();};if(!m||$('#splash'))return;const dg=m.querySelector('.pcdg');
 if(k==='Escape'){if(e.repeat)return;if($('#tip')){q();return tipClose();}if(tx){q();e.target.blur();return;}const b=[...(dg||m).querySelectorAll('[aria-label="Back"],.bkd')].find(b=>b.offsetWidth);if(b){q();b.click();}return;}
 if(!m.classList.contains('pcmn'))return;if(e.ctrlKey){const s=m.querySelector('input.pcsq');if(s){q();s.focus();s.select();}return;}
 if(k==='Tab'){pcFn=1;setTimeout(()=>{const a=document.activeElement;if(a&&m.contains(a)&&a.tagName==='BUTTON')pcFo(a);else pcFo(null);},0);return;}
 if(tx)return;const K=pcKy,pk=!dg&&K.pk,hit=b=>{q();if(b&&!b.disabled&&!e.repeat){b.click();pcRe();}};if($('#tip')){if(k==='Enter'){q();tipClose();}return;}
 if(!dg){if(/^[qe]$/i.test(k)){const T=[...m.querySelectorAll('.pctb')];if(T.length<2)return;pcFn=1;pcF=null;const i=T.findIndex(b=>b.classList.contains('on'));return hit(T[(i+(/e/i.test(k)?1:-1)+T.length)%T.length]);}
  if(K.num&&/^[1-9]$/.test(k)){const b=[...m.querySelectorAll(K.num)].find(b=>b.dataset.s===k);if(b)return hit(b);}const f=K.k&&K.k[k.length>1?k:k.toLowerCase()];if(f){pcFn=1;const c=m.querySelector('.pcfo')&&pcFc(m);return hit(typeof f==='function'?f(m,c):m.querySelector(f));}}
 if(!/^(Arrow(Up|Down|Left|Right)|Enter| )$/.test(k))return;q();const c=pcFc(m);if(!c)return;const a=document.activeElement,go=k==='Enter'||k===' ';
 if(pk){pcFn=1;if(go){if(e.repeat)return;const b=a&&m.contains(a)&&a.tagName==='BUTTON'&&!a.matches(pk)&&m.querySelector('.pcfo')?a:K.en&&m.querySelector(K.en)||c;b.click();return pcRe();}
  if(K.lr&&/Left|Right/.test(k)){const b=m.querySelector(K.lr[/Right/.test(k)?1:0]);if(b&&!b.disabled)b.click();return pcRe();}
  const o=[...m.querySelectorAll(pk)].find(b=>b.classList.contains('on')),n=o?pcFg(m,o,k,pk):m.querySelector(pk);if(n){pcSv(n);n.click();}return pcRe();}
 if(!pcFn||!m.querySelector('.pcfo')){pcFn=1;pcSv(c);return pcFo(c);}if(go){if(!e.repeat){c.click();pcRe();}return;}
 if(c._st&&/Left|Right/.test(k)){snd('ui');return c._st(/Left/.test(k)?-1:1);}const n=pcFg(m,c,k);if(n){pcSv(n);pcFo(n);}},true);
addEventListener('pointermove',e=>{if(pcFn&&(e.movementX||e.movementY)){pcFn=0;pcFo(null);}},{passive:true});
