/* pxui.js (v1.180, frames v1.186): pixel-art UI. The frames of every rounded panel, card, tile and chip, the buttons (every .go in the game) and the shop's market stall (awning, sign, chalkboard, counter, posts) are drawn on a 4px grid in code at their exact size, from hand-drawn corner pieces and hand-picked shades. Runs after rogue-ui.js; started from boot.js (pxStart). */
const PXK='#2a1a3a',PXCL=4,PXSD='rgba(18,8,28,.5)',PXSD2='rgba(18,8,28,.26)';
const pxH=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296;};
const pxG=(w,h)=>{const g=[];for(let y=0;y<h;y++)g.push(new Array(w).fill(null));return g;};
function pxOut(g){const h=g.length,w=g[0].length,o=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!g[y][x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const v=g[y+b]&&g[y+b][x+a];return v&&v!==PXK&&v!==PXSD&&v!==PXSD2}))o.push([x,y]);for(const [x,y] of o)g[y][x]=PXK;}
function pxPaint(g,c){const h=g.length,w=g[0].length;c=c||document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.clearRect(0,0,w,h);for(let y=0;y<h;y++)for(let i=0;i<w;i++){const v=g[y][i];if(v){x.fillStyle=v;x.fillRect(i,y,1,1);}}return c;}
function pxShadow(g,y0){const h=g.length,w=g[0].length;for(let x=0;x<w;x++){let y=h-1;while(y>=y0&&!g[y][x])y--;if(y<y0)continue;if(y+1<h&&!g[y+1][x])g[y+1][x]=(x+y)%2?PXSD2:PXSD;if(y+2<h&&(x+y)%2&&!g[y+2][x])g[y+2][x]=PXSD2;}}
function pxGrain(g,y,x0,x1,base,dk,p){for(let x=x0;x<=x1;x++){if(g[y][x]===base&&pxH(x,y*3+1)<p){const L=2+Math.floor(pxH(x,y+7)*3);for(let i=0;i<L&&x+i<=x1;i++)if(g[y][x+i]===base)g[y][x+i]=dk;x+=L+2;}}}
const pxZ=e=>e.currentCSSZoom||1;

/* ---- buttons ---- */
/* hand-picked shades per button colour: glint, light, face, shade, lip */
const PXB={'f4bb4a':['#fff6d0','#ffdf85','#f4bb4a','#d99a2b','#a96f16'],'3a2658':['#b6a2dc','#6f58a3','#523c80','#45326c','#3a2a5e'],'b388eb':['#f4ecff','#d6bfff','#b388eb','#9a6cdc','#6b3fb0'],
 '7bc950':['#effbe0','#aee886','#7bc950','#62ad3c','#3f7f22'],'f0705f':['#fff0ea','#ffab9c','#f0705f','#d6574a','#a8402f'],'35c2b4':['#e6fffb','#86e3d6','#35c2b4','#26a497','#1d7f76'],'1b1029':['#8a77ad','#45305f','#2e1f47','#251939','#120a1e']};
const pxMix=(a,b,t)=>'#'+[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*t).toString(16).padStart(2,'0')).join('');
function pxPal(rgb){const hx=rgb.slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join('');if(PXB[hx])return PXB[hx];
 return [pxMix(rgb,[255,255,255],.8),pxMix(rgb,[255,255,255],.38),pxMix(rgb,rgb,0),pxMix(rgb,[0,0,0],.15),pxMix(rgb,[0,0,0],.45)];}
/* the button's ends, hand-drawn: K outline, H glint, L light, M face, D shade, B lip, . clear. Rows: top 3, face (repeats), bottom; up has a 2-row lip under the box, down sits 1 row lower with no lip */
const PXBT={up:{t:['..KK','.KHL','KLMM'],m:'KMMM',b:['KDDD','.KBB','..KK'],tr:['KK..','LLK.','MMMK'],mr:'MMMK',br:['DDDK','BBK.','KK..']},
 dn:{t:['....','..KK','.KHL'],m:'KMMM',b:['KMMM','KDDD','.KKK'],tr:['....','KK..','LLK.'],mr:'MMMK',br:['MMMK','DDDK','KKK.']}};
const PXBC=new Map();
function pxBtnImg(pal,wc,hc,st){const k=pal.join()+wc+'|'+hc+st;if(PXBC.has(k))return PXBC.get(k);
 const T=PXBT[st],h=hc+2,g=pxG(wc,h),col={K:PXK,H:pal[0],L:pal[1],M:pal[2],D:pal[3],B:pal[4]},mw=wc-8;
 const row=(l,m,r)=>{const s=l+m.repeat(Math.max(0,mw))+r;return s;};
 for(let y=0;y<h;y++){let s;if(y<3)s=row(T.t[y],T.t[y][3]==='K'?'K':T.t[y][3],T.tr[y]);else if(y>=h-3){const i=y-(h-3);s=row(T.b[i],T.b[i][3],T.br[i]);}else s=row(T.m,'M',T.mr);
  for(let x=0;x<wc;x++){const c=s[x];if(c&&c!=='.')g[y][x]=col[c];}}
 const u=pxPaint(g).toDataURL();if(PXBC.size>400)PXBC.clear();PXBC.set(k,u);return u;}
function pxBtn(b){if(!b.isConnected||b.closest('.nopx'))return;
 if(!b.dataset.pc){b.classList.remove('pxb');const m=(getComputedStyle(b).backgroundColor.match(/[\d.]+/g)||[]).map(Number);if(m.length<3||(m.length>3&&m[3]===0)){b.dataset.pc='-';return;}b.dataset.pc=m.slice(0,3).join(',');}
 if(b.dataset.pc==='-')return;const w=b.offsetWidth,h=b.offsetHeight; /* v1.180.4: the layout size, in the button's own (unzoomed) px; the on-screen box grew and shrank with Retry's wiggle */if(w<8||h<8)return;
 const wc=Math.max(9,Math.floor(w/PXCL)),hc=Math.max(6,Math.floor(h/PXCL)),k=wc+'x'+hc;if(b.dataset.px===k&&b.classList.contains('pxb'))return;
 const pal=pxPal(b.dataset.pc.split(',').map(Number));b.dataset.px=k;
 b.style.setProperty('--pb',`url(${pxBtnImg(pal,wc,hc,'up')})`);b.style.setProperty('--pd',`url(${pxBtnImg(pal,wc,hc,'dn')})`);b.style.setProperty('--pw',wc*PXCL+'px');b.style.setProperty('--ph',(hc+2)*PXCL+'px');
 b.classList.add('pxb');}
const PXRO=typeof ResizeObserver!=='undefined'?new ResizeObserver(es=>{for(const e of es)pxBtn(e.target);}):null,PXSEEN=new Set();
function pxScan(root){(root||document).querySelectorAll('button.go,i.go').forEach(b=>{if(!PXSEEN.has(b)){PXSEEN.add(b);if(PXRO)PXRO.observe(b);}pxBtn(b);});
 for(const b of PXSEEN)if(!b.isConnected){PXSEEN.delete(b);if(PXRO)PXRO.unobserve(b);}}
function pxAll(){for(const b of PXSEEN){delete b.dataset.px;}pxScan();}
let pxQ=0;const pxCl=v=>(v||'').split(/\s+/).filter(c=>c&&c!=='pxb'&&c!=='pxf'&&c!=='pxc'&&c!=='pxs').sort().join(' '); /* v1.180.4: only a class change by the game rebuilds a button; pxBtn's own pxb toggle used to retrigger it every frame */
function pxStart(){new MutationObserver(ms=>{let go=0;for(const m of ms){if(m.type==='attributes'){if(m.target.matches&&pxCl(m.oldValue)!==pxCl(m.target.className)){if(m.target.matches('button.go,i.go')){delete m.target.dataset.pc;delete m.target.dataset.px;go=1;}if(m.target._pf||m.target.matches(PXFQ)){m.target._pf=0;m.target._pk=0;go=1;}}}
  else for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches('button.go,i.go,'+PXFQ)||n.querySelector('button.go,i.go,'+PXFQ))){go=1;break;}}
 if(go&&!pxQ)pxQ=requestAnimationFrame(()=>{pxQ=0;pxScan();pxFrScan();});}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeOldValue:true,attributeFilter:['class']});
 addEventListener('resize',()=>{pxAll();if($('#stall'))stallPlace();});pxScan();pxFrScan();pxPress();pxStage();}
/* the stage's corners (v1.186): the menu stage was a 14px rounded box; it stays square and four stepped corner pieces in the page colour sit over it (a clip would cut what a Rogue jar draws past its edge) */
function pxStage(){const bg=getComputedStyle(document.body).backgroundColor,P=pxPro(14/PXCL,99),n=P[0]||1,r=document.documentElement.style;
 for(const [k,fx,fy] of [['tl',0,0],['tr',1,0],['bl',0,1],['br',1,1]]){const g=pxG(n,P.length);for(let j=0;j<P.length;j++)for(let i=0;i<P[j];i++)g[fy?P.length-1-j:j][fx?n-1-i:i]=bg;r.setProperty('--sc-'+k,`url(${pxPaint(g).toDataURL()})`);}r.setProperty('--sc-w',n*PXCL+'px');r.setProperty('--sc-h',P.length*PXCL+'px');}
/* the press (v1.180.1, the user: buttons should look clicked): pointerdown sinks the button onto its base at once (touch screens often skip :active), the action waits until it has been down 110 ms, then it springs back with a one-step flash. State in data-pp, not a class: a class change makes the observer rebuild the button */
function pxPress(){const B=e=>{const b=e.target&&e.target.closest&&e.target.closest('button.go.pxb');return b&&!b.disabled?b:null;},T=performance;
 addEventListener('pointerdown',e=>{const b=B(e);if(!b)return;b.dataset.pp='d';b._pt=T.now();b._go=0;},true);
 const off=e=>setTimeout(()=>{for(const b of document.querySelectorAll('button.go[data-pp="d"]'))if(!b._go)pxPop(b);},60);addEventListener('pointerup',off,true);addEventListener('pointercancel',off,true);
 addEventListener('click',e=>{if(e._px)return;const b=B(e);if(!b||(e.detail===0&&b.dataset.pp!=='d'))return;e.stopImmediatePropagation();e.preventDefault();if(b._go)return;b._go=1;b.dataset.pp='d';const tg=e.target,x=e.clientX,y=e.clientY;
  setTimeout(()=>{pxPop(b);const v=new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y,detail:1});v._px=1;(tg.isConnected?tg:b).dispatchEvent(v);b._go=0;},Math.max(0,110-(T.now()-(b._pt||0))));},true);}
function pxPop(b){b.dataset.pp='u';clearTimeout(b._pq);b._pq=setTimeout(()=>{if(b.dataset.pp==='u')delete b.dataset.pp;},200);}


/* ---- frames (v1.186, the user: the rest of the rounded UI in pixel art) ---- */
/* every rounded panel, card, tile, slot, chip, tab and small button is drawn whole at its size on a grid of c px cells (4 for panels and big buttons, 2 for the small pieces), from its own computed colours: the fill, a 1-cell ring in its border or inset-ring colour, corners stepped on a pixel circle of its radius, a lit top row and a shaded bottom row on opaque fills, and a 1-cell lip where it had a hard drop shadow. Blurred shadows and glows go (no blurred glows in pixel art). Legendary rings are gold, pink and cyan in diagonal runs. Opt in by selector (PXFS); clip (k) also cuts the children to the steps */
const PXFS=[['.msg:not(.stall)',4],['.rgc',4],['.dlc',4],['.atk',4],['.mpf',4],['.mop',4],['.mtl>button',4],['.tlb',4,'k'],['.pwb',4],['.coins',4],['.mpgo',4],['.mpsh',4],['button.pill',4],['#tip',4],['.md',4],['canvas.mpc',4,'k'],['.msk',2],['.msb',2],
 ['.tile:not(.crw .tile)',2],['.slot',2],['.chip',2],['.tabs',2,'k'],['.tabs>button',2],['.seg',2,'k'],['.seg>button',2],['.xb',2],['.stq',2],['.nwt',2],['.db',2,'k'],['.db>b',2,'w'],['.alp',2,'k'],['.altb>button',2],['.srch',2],['.srt',2],['ul.it',2,'k'],['ul.it>li',2],['.own',2],['.orc',2],['.mph',2],['.bgcap',2],['.vol>.ib',2],
 ['.av',2],['.unp',2],['.ttp',2],['.awp',2,'k'],['.sgr>div',2],['.mpm>button',2],['.yh',2],['.mb',2],['.mc',2],['.sct>span',2],
 ['#cuB',0],['i.cu',0],['#bossB',0],['.bcd',0],['.nm input',0],['.new',0],['.jt',0],['.pips i',0],['.jp',0],['.rps button',0],['.rpp',0],['.sec.dly',0],['.rgb',0],['.pcd',0],['.pen',0],['.pp',0],['.pdg',0],['.avg button',0],['.tlr',0],['.pst div',0],['.ibc',0],['.ond',0],['.frf input',0],['.rdm input',0],['.cdm input',0],['.cdm select',0],['.acf input',0],['.jsum>div',0],['.nwb',0],['.dot',0],['.stamp',0],['#toast',0],['.bb',0],['.rs',0],['.cnt',0],['.rp',0],['.swb',0],['.dmap',0],['.bxt',0],['.coach',0],['.coach small',0],['.tutc',0],['.nd',0],['.plv',0],['.mech button',0],['.pxp',0],['.fur',0],['.psb',0],['.ptb',0],['.pnd',0],['.pfv button',0],['.ppt',0],['.ptm',0],['.lay',0],['.stw',0],['.repT',0],['.mpb',0],['.fvf',0],['#bagB',0],['#bagP',0],['.bgw',0],['.bgsl',0],['.usu',0],['.awb input',0]]; /* 0: the cell is 4 px when the piece is at least 56 px both ways, else 2 */
const PXFQ=PXFS.map(s=>s[0]).join(','),PXFC=new Map(),PXR4=['#ffd43b','#ff4d8d','#4cc9f0'];
const pxRGB=s=>{const m=(s||'').match(/[\d.]+/g);return m&&m.length>=3?{r:+m[0],g:+m[1],b:+m[2],a:m.length>3?+m[3]:1,s}:null;};
const pxRA=(c,t,k)=>`rgba(${Math.round(c.r+(t[0]-c.r)*k)},${Math.round(c.g+(t[1]-c.g)*k)},${Math.round(c.b+(t[2]-c.b)*k)},${c.a})`;
/* split box-shadow into its layers: [colour, x, y, blur, spread, inset] */
function pxShL(v){if(!v||v==='none')return[];const o=[];for(const p of v.split(/,(?![^(]*\))/)){const c=(p.match(/rgba?\([^)]*\)/)||[''])[0],n=p.replace(c,'').match(/-?[\d.]+px|-?[\d.]+(?=\s|$)/g)||[];o.push({c:pxRGB(c),x:parseFloat(n[0])||0,y:parseFloat(n[1])||0,bl:parseFloat(n[2])||0,sp:parseFloat(n[3])||0,in:/inset/.test(p)});}return o;}
/* the shape: per row, how many cells each side is cut, from a pixel circle of radius rc cells */
function pxPro(rc,hc){const P=[];rc=Math.min(rc,hc/2);for(let j=0;j<Math.ceil(rc);j++){const dy=rc-(j+.5),v=Math.round(rc-Math.sqrt(Math.max(0,rc*rc-dy*dy)));if(v<=0)break;P.push(v);}return P;}
function pxFrImg(w,h,c,rad,fill,ring,lip,r4,raw){const k=[w,h,c,rad,fill&&fill.s,ring&&ring.s,lip&&lip.s,r4].join('|');if(!raw&&PXFC.has(k))return PXFC.get(k);
 const wc=Math.ceil(w/c),hc0=Math.ceil(h/c),L=lip?1:0,hc=hc0-L,P=pxPro(rad/c,Math.min(wc,hc)),ins=j=>{const d=Math.min(j,hc-1-j);return d<P.length?P[d]:0;};
 const IN=(i,j)=>j>=0&&j<hc&&i>=ins(j)&&i<=wc-1-ins(j),cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');
 const mx=wc>>1,my=hc0>>1,X=i=>i<=mx?i*c:w-(wc-i)*c,Y=j=>j<=my?j*c:h-(hc0-j)*c,op=fill&&fill.a>.85; /* cell spans never overlap (a see-through fill drawn twice made a seam): the middle cell takes what is left */
 const put=(i,j,col)=>{x.fillStyle=col;x.fillRect(X(i),Y(j),X(i+1)-X(i),Y(j+1)-Y(j));};
 for(let j=0;j<hc;j++)for(let i=0;i<wc;i++){if(!IN(i,j))continue;const edge=!IN(i-1,j)||!IN(i+1,j)||!IN(i,j-1)||!IN(i,j+1);
  if(edge&&(ring||r4)){put(i,j,r4?PXR4[Math.floor((i+j)/3)%3]:ring.s);continue;}
  if(!fill)continue;let col=fill.s;if(op){const r=ring?1:0;if(!IN(i,j-1-r)||(r&&!IN(i,j-1)))col=pxRA(fill,[255,255,255],.22);else if(!IN(i,j+1+r)||(r&&!IN(i,j+1)))col=pxRA(fill,[0,0,0],.18);}put(i,j,col);}
 if(lip)for(let i=0;i<wc;i++){let j=hc-1;while(j>=0&&!IN(i,j))j--;if(j>=0)put(i,j+1,lip.s);}
 if(raw)return cv;const u=`url(${cv.toDataURL()})`;if(PXFC.size>600)PXFC.clear();PXFC.set(k,u);return u;}
/* a bar whose width slides ('w' in PXFS, v1.253): its two ends and one column of its flat middle, as three pictures that .pxs lays over each other, so no width needs a picture of its own (one was drawn and encoded on every frame of the slide, right after each drop) */
function pxFrBar(h,c,sw,f){const k=['bar',h,c,sw,f.rad,f.fill&&f.fill.s,f.ring&&f.ring.s,f.lip&&f.lip.s].join('|');if(PXFC.has(k))return PXFC.get(k);
 const cv=pxFrImg(sw,h,c,Math.min(f.rad,h/2),f.fill,f.ring,f.lip,0,1),n=sw/4+c,cut=(x,w)=>{const q=document.createElement('canvas');q.width=w;q.height=h;q.getContext('2d').drawImage(cv,-x,0);return`url(${q.toDataURL()})`;},u=[cut(0,n),cut(sw-n,n),cut(sw/2-c,c)];PXFC.set(k,u);return u;}
function pxFr(e,c,o){if(!e.isConnected)return;const w=Math.round(e.offsetWidth),h=Math.round(e.offsetHeight);if(w<6||h<6)return;
 if(!e._pf){e.classList.remove('pxf','pxc','pxs');e.style.removeProperty('--pf');e.style.clipPath='';const s=getComputedStyle(e);
  const r0=parseFloat(s.borderTopLeftRadius)||0;if(r0<1){e._pf='-';return;}
  if(s.backgroundImage!=='none'){e._pf={clip:1,rad:/%/.test(s.borderTopLeftRadius)?1e3:r0};}else{
  let fill=pxRGB(s.backgroundColor);if(fill&&fill.a===0)fill=null;let ring=null,lip=null,r4=e.matches('.tile.r4,.slot.r4');
  const bw=parseFloat(s.borderTopWidth);if(bw>0){const b=pxRGB(s.borderTopColor);if(b&&b.a>0)ring=b;}
  for(const l of pxShL(s.boxShadow)){if(!l.c||l.c.a===0)continue;if(l.in&&l.sp>0&&!l.x&&!l.y&&!ring)ring=l.c;else if(!l.in&&l.y>0&&!l.bl&&!lip)lip=l.c;else if(!l.in&&l.sp>0&&!l.bl&&!l.x&&!l.y&&!ring)ring=l.c;}
  if(!fill&&!ring&&!r4){e._pf=o&&o.includes('k')?{clip:1,rad:/%/.test(s.borderTopLeftRadius)?1e3:r0}:'-';if(e._pf==='-')return;}else e._pf={fill,ring,lip,r4,rad:/%/.test(s.borderTopLeftRadius)?1e3:r0};}}
 if(e._pf==='-')return;const f=e._pf,sw=o&&o.includes('w')&&!f.clip&&!f.r4?4*Math.ceil(f.rad/c)*c:0,sl=sw&&w>=sw,k=sl?'s'+h:w+'x'+h,cl=f.clip?'pxc':'pxf';if(e._pk===k&&e.classList.contains(cl))return;e._pk=k;
 const rad=Math.min(f.rad,Math.min(w,h)/2);if(sw)e.classList.toggle('pxs',!!sl);if(sl){const u=pxFrBar(h,c,sw,f);e.style.setProperty('--pf',u[0]);e.style.setProperty('--pf2',u[1]);e.style.setProperty('--pf3',u[2]);e.style.setProperty('--ps',sw/4+c+'px');e.style.setProperty('--pt',sw/4+'px');}else if(!f.clip)e.style.setProperty('--pf',pxFrImg(w,h,c,rad,f.fill,f.ring,f.lip,f.r4));
 if(f.clip||(o&&o.includes('k'))){const P=pxPro(rad/c,Math.min(Math.ceil(w/c),Math.ceil(h/c))),L=P.length,q=[],a=(x,y)=>q.push(x+'px '+y+'px');
  if(L){a(0,L*c);for(let j=L-1;j>=0;j--){a(P[j]*c,(j+1)*c);a(P[j]*c,j*c);}for(let j=0;j<L;j++){a(w-P[j]*c,j*c);a(w-P[j]*c,(j+1)*c);}a(w,L*c);
   a(w,h-L*c);for(let j=L-1;j>=0;j--){a(w-P[j]*c,h-(j+1)*c);a(w-P[j]*c,h-j*c);}for(let j=0;j<L;j++){a(P[j]*c,h-j*c);a(P[j]*c,h-(j+1)*c);}a(0,h-L*c);}
  e.style.clipPath=L?`polygon(${q.join(',')})`:'';}
 e.classList.add(cl);}
const PXFSEEN=new Set(),PXFRO=typeof ResizeObserver!=='undefined'?new ResizeObserver(es=>{for(const x of es)pxFrOne(x.target);}):null;
function pxFrOne(e){for(const [s,c,o] of PXFS)if(e.matches(s)){pxFr(e,c||(Math.min(e.offsetWidth,e.offsetHeight)>=56?4:2),o);return;}}
function pxFrScan(root){(root||document).querySelectorAll(PXFQ).forEach(e=>{if(!PXFSEEN.has(e)){PXFSEEN.add(e);if(PXFRO)PXFRO.observe(e);}if(PXFRO&&e.closest('.skc'))return; /* v1.200: the Skins list is 365 cards. The browser lays one out only near the screen (content-visibility) and the observer then frames it; asking for sizes here laid out all of them */pxFrOne(e);});
 for(const e of PXFSEEN)if(!e.isConnected){PXFSEEN.delete(e);if(PXFRO)PXFRO.unobserve(e);}}

/* ---- award meters and the tracker's plaque (v1.183.1, the user: the first tracker looked cheap and cluttered) ---- */
/* the meter: wc cells wide, 5 tall, a well sunk into the panel: a dark rim on top and down both ends, a lit lip along the foot (light from above), round corners. The fill is gold in three shades (light, face, shade) with a glint on its leading cell and a notch in the shade row every 4 cells; the empty well is darkest under the rim */
const PXMC=['#fff6d0','#ffdf85','#f4bb4a','#d99a2b','#a96f16','#0d0716','#1b1029','#5a4580'],PXMM=new Map();
function pxMtrG(wc,n){const C=PXMC,g=pxG(wc,5);for(let x=1;x<wc-1;x++){g[0][x]=C[5];g[4][x]=C[7];}for(let y=1;y<4;y++){g[y][0]=C[5];g[y][wc-1]=C[5];}
 for(let i=0;i<wc-2;i++){const x=i+1;if(i<n){const ld=i===n-1&&n<wc-2;g[1][x]=ld?C[0]:C[1];g[2][x]=C[2];g[3][x]=i%4===3&&!ld?C[4]:C[3];}else{g[1][x]=C[5];g[2][x]=C[6];g[3][x]=C[6];}}return g;}
/* draw a meter canvas (.pxm, data-v and data-of) at its laid-out width; v given = draw that value instead (the stepped fill) */
function pxMtr(c,v){if(!c)return;let wc=+c.dataset.wc;if(!wc){const w=c.clientWidth;if(w<16)return;wc=Math.max(6,Math.floor(w/PXCL));c.dataset.wc=wc;c.width=wc;c.height=5;c.style.width=wc*PXCL+'px';}
 const of=+c.dataset.of||1;v=Math.max(0,Math.min(of,v==null?+c.dataset.v||0:v));const m=wc-2,n=v>=of?m:v>0?Math.max(1,Math.floor(v/of*m)):0;if(c.dataset.n==n)return;c.dataset.n=n;pxPaint(pxMtrG(wc,n),c);}
function pxMtrs(root){if(root)root.querySelectorAll('canvas.pxm').forEach(c=>pxMtr(c));}
document.addEventListener('toggle',e=>{if(e.target.open)pxMtrs(e.target);},true); /* a fold opened: its meters have a width now */
/* fill from v0 to v1 in up to 6 steps at 12 fps (stepped, like every animation in the game) */
function pxMtrTo(c,v0,v1){clearInterval(c._ft);pxMtr(c,v0);c.dataset.v=v1;let k=0;const N=6;c._ft=setInterval(()=>{k++;pxMtr(c,v0+(v1-v0)*k/N);if(k>=N)clearInterval(c._ft);},83);}
/* the tracker's plaque: the buttons' stepped corners on a plum face, a light top row with a glint at the upper left, a shade row and outline at the foot. TKW x TKH cells (176 x 48 px; v1.183.2 the user: smaller, was 248 x 64) */
const TKW=44,TKH=12;let PXPQ='';
function pxPlq(wc,hc){if(PXPQ)return PXPQ;const g=pxG(wc,hc),P=['#8a77ad','#45305f','#2e1f47','#251939'];
 for(let y=0;y<hc;y++)for(let x=0;x<wc;x++){const e0=x===0||x===wc-1,e1=x===1||x===wc-2;let v=null;
  if(y===0||y===hc-1)v=e0||e1?null:PXK;else if(y===1||y===hc-2)v=e0?null:e1?PXK:y===1?P[1]:P[3];else v=e0?PXK:P[2];g[y][x]=v;}
 g[1][2]=g[1][3]=g[2][1]=P[0];return PXPQ=pxPaint(g).toDataURL();}

/* ---- the shop stall ---- */
const STP=['#ff7b72','#e63946','#a3202c','#6e1424'],STCR=['#ffffff','#fff2d8','#e3c79c','#b08f68'],STW=['#f6cf95','#dca064','#a9713a','#6e4420','#4a2c16'],
 STN=['#9a6636','#76482a','#5c3620','#422614','#2e190d'],STGL=['#fffbe0','#ffe27a','#ffc93b','#e8a21c','#b8700e'],STPN=['#e0a800','#b07a14','#7a4e0c'],STM=['#e4e0ec','#b4adc2','#7d768c','#57506a'],
 STS=['#33463c','#2f4138','#263630','#1e2a25'],STSs=new Set(STS),STCH=['#eef3ea','#c9d3c9','#97a89d'];
/* the awning on its beam; fl[k] drops scallop k one row (the breeze) */
function stAwn(w,fl){const sw=8,bp=[10,11,12,12,12,12,11,10],sh=[1,0,0,1,1,1,2,2],h=17,g=pxG(w,h),W=STW;
 for(let x=1;x<w-1;x++){g[1][x]=W[0];g[2][x]=W[1];g[3][x]=W[2];}pxGrain(g,2,3,w-4,W[1],W[2],.06);
 for(let x=27;x<w-3;x+=26){g[1][x]=W[1];g[2][x]=W[3];g[3][x]=W[3];}
 g[1][1]=W[1];g[2][1]=W[2];g[3][1]=W[3];g[1][w-2]=W[1];g[2][w-2]=W[3];g[3][w-2]=W[3];
 const c0=Math.floor(w/2)-sw/2;
 for(let x=1;x<w-1;x++){const k=Math.floor((x-c0)/sw),j=((x-c0)%sw+sw)%sw,C=k%2?STCR:STP,f=fl&&fl[k+50]?1:0,b=bp[j]+f;
  g[5][x]=C[0];g[6][x]=C[1];g[7][x]=C[j>=sw-2?3:2];g[8][x]=C[3];for(let y=9;y<=b;y++)g[y][x]=C[y===b?Math.min(3,sh[j]+1):(f&&y===9)?2:sh[j]];}
 pxOut(g);g[4][0]=g[4][w-1]=PXK;pxShadow(g,5);return g;}
/* serif capitals, 9 cells tall, for the sign */
const STL={S:['..#####.','.##...##','.##....#','..###...','...####.','......##','#.....##','##...##.','.#####..'],H:['####..####','.##....##.','.##....##.','.##....##.','.########.','.##....##.','.##....##.','.##....##.','####..####'],
 O:['..#####..','.##...##.','##.....##','##.....##','##.....##','##.....##','##.....##','.##...##.','..#####..'],P:['#######.','.##...##','.##...##','.##...##','.######.','.##.....','.##.....','.##.....','####....']};
/* the sign: chamfered walnut, moulded edge, gold pin line, gold-leaf SHOP, two iron chains. sw: sway in cells, gl: glint position */
function stSign(sw,gl){const word='SHOP',gap=2,tw=[...word].reduce((a,c)=>a+STL[c][0].length,0)+gap*(word.length-1),bw=tw+12,bh=17,ch=10,mx=2,w=bw+2+mx*2,h=ch+bh+3,g=pxG(w,h),ox=1+mx+sw,oy=ch,N=STN;
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const r=bw-1-x,b=bh-1-y,d=Math.min(x,y,r,b,Math.min(x+y,r+y,x+b,r+b)-2);if(d<0)continue;const lit=Math.min(x,y)<=Math.min(r,b);let c;
  if(d===0)c=lit?N[0]:N[3];else if(d===1)c=lit?N[1]:N[2];else if(d===2)c=lit?STPN[0]:(x===r-2||y===b-2?STPN[2]:STPN[1]);else if(d===3)c=lit?N[4]:N[2];else c=y===Math.floor(bh/2)?N[3]:N[2];
  g[oy+y][ox+x]=c;}
 for(let y=5;y<bh-4;y++)pxGrain(g,oy+y,ox+5,ox+bw-6,N[2],N[3],.05);
 let lx=ox+6;const ly=oy+4,cells=[];for(const c of word){const L=STL[c];for(let y=0;y<9;y++)for(let x=0;x<L[y].length;x++)if(L[y][x]==='#')cells.push([lx+x,ly+y,y]);lx+=L[0].length+gap;}
 const isL=new Set(cells.map(([x,y])=>x+','+y));for(const [x,y] of cells)if(!isL.has((x+1)+','+(y+1)))g[y+1][x+1]=N[4];
 for(const [x,y,r] of cells){const sr=[1,1,2,2,2,3,3,3,4][r];let c=STGL[sr];if(!isL.has((x-1)+','+y)&&r<7)c=STGL[sr-1];
  if(gl!=null){const q=(x-ox)+(y-oy)-gl;if(q===0||q===1)c='#ffffff';else if(q===-1||q===2)c=STGL[0];}g[y][x]=c;}
 for(const e of [6,bw-7]){const bx=ox+e,tx=1+mx+e;g[oy-1][bx]=STM[1];g[oy-1][bx-1]=PXK;g[oy-1][bx+1]=PXK;
  for(let y=0;y<ch-1;y++){const cx=tx+Math.round((bx-tx)*(y/(ch-1))),m=(y+1)%5,rw=[[PXK,STM[1],PXK],[STM[0],PXK,STM[2]],[STM[0],PXK,STM[2]],[PXK,STM[2],PXK],[PXK,STM[1],PXK]][m];
   for(let i=0;i<3;i++)g[y][cx-1+i]=rw[i];if(m===1||m===2){g[y][cx-2]=PXK;g[y][cx+2]=PXK;}}}
 pxOut(g);pxShadow(g,oy+1);return g;}
/* the counter: a planked top the buttons stand on, a rounded front edge, a short planked front */
function stCounter(w,h){const g=pxG(w,h),pw=12,fe=h-8,W=STW;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){let c;if(y===1)c=W[2];else if(y<fe)c=(y-2)%4===3?W[2]:W[1];else if(y===fe)c=W[0];else if(y===fe+1)c=W[1];else if(y===fe+2)c=W[3];else if(y===fe+3)c=null;
  else{const p=(x-1)%pw;c=p===0?W[4]:p===1?W[2]:p===pw-1?W[4]:W[3];if(y===fe+4&&p!==0)c=W[4];}g[y][x]=c;}
 for(let y=2;y<fe;y++)if((y-2)%4!==3)pxGrain(g,y,3,w-4,W[1],W[2],.035);pxOut(g);return g;}
/* the chalkboard: pine frame, slate, a tray with chalk and a duster, a chalk line under the title */
function stBoard(w,h,ul){const g=pxG(w,h),L=2,R=w-3,T=1,B=h-5,W=STW,S=STS,CH=STCH;
 for(let y=T;y<=B;y++)for(let x=L;x<=R;x++){const d=Math.min(x-L,R-x,y-T,B-y);let c;
  if(d===0)c=(x-L===0||y===T)?W[0]:W[2];else if(d===1)c=W[1];else if(d===2)c=(x-L===2||y===T+2)?W[2]:W[0];
  else{c=S[1];if(x-L===3||y===T+3)c=S[3];else if(x-L===4||y===T+4)c=S[2];else if(pxH(x>>3,y>>2)<.22&&(x+y)%2&&pxH(x,y)<.5)c=S[0];}g[y][x]=c;}
 for(const [x,y] of [[L+1,T+1],[R-1,T+1],[L+1,B-1],[R-1,B-1]])g[y][x]=STM[1];
 for(let y=B+1;y<=B+2;y++)for(let x=1;x<w-1;x++)g[y][x]=y===B+1?(x===1?W[1]:W[0]):W[2];for(let x=1;x<w-1;x++)g[B+3][x]=W[3];
 pxOut(g);
 const cx=Math.floor(w*.24);for(let i=-1;i<=6;i++){g[B+1][cx+i]=i<0||i>5?PXK:i<4?CH[0]:i<5?CH[1]:CH[2];if(i>=0&&i<=5){g[B][cx+i]=PXK;g[B+2][cx+i]=W[3];}}
 const dx=Math.floor(w*.68);for(let i=-1;i<=8;i++){const e=i<0||i>7;if(!e)g[B-2][dx+i]=PXK;g[B-1][dx+i]=e?PXK:i===0?W[0]:W[1];g[B][dx+i]=e?PXK:i===7?W[3]:W[2];g[B+1][dx+i]=e?PXK:i===0?STM[0]:i===7?STM[3]:STM[2];if(!e)g[B+2][dx+i]=W[3];}
 for(const i of [-3,-5,10,11,13])g[B+1][dx+i]=CH[1];
 if(ul){const [x0,x1,y0]=ul;for(let x=x0;x<=x1;x++)if(g[y0]&&STSs.has(g[y0][x]))g[y0][x]=x===x1?CH[1]:pxH(x,9)<.18?CH[1]:CH[0];}
 pxShadow(g,B+3);return g;}
function stPost(h){const w=8,g=pxG(w,h),pb=h-6,W=STW;
 for(let y=0;y<h-1;y++){if(y<pb){for(let x=2;x<=5;x++){let c=[W[0],W[1],W[2],W[3]][x-2];if(c===W[1]&&pxH(x,y>>1)<.12)c=W[2];if(y>=pb-4&&y<=pb-3)c=y===pb-4?(x===2?'#ffffff':STM[1]):(x===5?STM[3]:STM[2]);g[y][x]=c;}}
  else for(let x=1;x<=6;x++){const yy=y-pb;let c=yy===0?W[0]:yy===4?W[3]:W[1];if(x===1&&yy>0&&yy<4)c=W[0];if(x===6&&yy>0)c=W[2];if(x===6&&yy===4)c=W[3];g[y][x]=c;}}
 pxOut(g);return g;}
const stBg=(e,g,pos)=>{const c=pxPaint(g);e.style.background=`url(${c.toDataURL()}) ${pos||'center top'}/${c.width*PXCL}px ${c.height*PXCL}px no-repeat`;};
const STA={aw:null,sg:null,aww:0,k:'',raf:0,ro:null};
/* lay the stall out round the shop panel m (called by rgShop after show) */
function stall(m){m.classList.add('stall');const h3=m.querySelector('h3.sgn');
 if(h3){const c=pxPaint(stSign(0,null));c.className='sgc';h3.prepend(c);h3.style.setProperty('--sw',c.width*PXCL+'px');h3.style.setProperty('--sh',c.height*PXCL+'px');STA.sg=c;}
 const sp=m.querySelector('details[data-s="sp"]');if(sp)sp.classList.add('chalk');
 if(STA.ro)STA.ro.disconnect();STA.ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(()=>{stallFit(m);stallPlace();}):null;
 const f=m.querySelector('.shf');if(STA.ro){if(sp)STA.ro.observe(sp);if(f)STA.ro.observe(f);STA.ro.observe(m);}stallFit(m);
 let l=$('#stall');if(!l){l=document.createElement('div');l.id='stall';l.innerHTML='<canvas class="po"></canvas><canvas class="po"></canvas><canvas class="aw"></canvas>';ui.appendChild(l);}
 STA.aw=l.querySelector('.aw');stallPlace();if(!STA.raf)STA.raf=requestAnimationFrame(stTick);}
function stallFit(m){const z=pxZ(m),sp=m.querySelector('details.chalk');
 if(sp){const r=sp.getBoundingClientRect(),w=r.width/z,h=r.height/z,cw=Math.floor(w/PXCL),chh=Math.floor(h/PXCL),h5=sp.querySelector('h5');let ul=null;
  if(h5&&h5.firstChild){const rg=document.createRange();rg.selectNodeContents(h5.firstChild);const tr=rg.getBoundingClientRect(),ox=r.left+(r.width-cw*PXCL*z)/2;ul=[Math.floor((tr.left-ox)/z/PXCL),Math.floor((tr.right-ox)/z/PXCL)-1,Math.floor((tr.bottom-r.top)/z/PXCL)];}
  const k=cw+'x'+chh+'|'+ul;if(cw>=24&&chh>=14&&sp.dataset.k!==k){sp.dataset.k=k;stBg(sp,stBoard(cw,chh,ul));}}
 const f=m.querySelector('.shf');if(f){const r=f.getBoundingClientRect(),cw=Math.floor(r.width/z/PXCL),k=''+cw;if(cw>=16&&f.dataset.k!==k){f.dataset.k=k;stBg(f,stCounter(cw,23),'center top');f.style.backgroundColor=PXK;}}}
function stallPlace(){const l=$('#stall'),m=ui.querySelector('.msg.stall');if(!l||!m)return;const u=ui.getBoundingClientRect(),pr=m.getBoundingClientRect();
 STA.aww=Math.floor((innerWidth-4)/PXCL);const a=STA.aw;pxPaint(stAwn(STA.aww),a);STA.k='';
 Object.assign(a.style,{left:Math.round(pr.left+pr.width/2-STA.aww*PXCL/2-u.left)+'px',top:Math.round(Math.max(pr.top-16,u.top)-u.top)+'px',width:a.width*PXCL+'px',height:a.height*PXCL+'px'});
 const top=pr.top+4,ph=Math.floor((pr.bottom+2-top)/PXCL),pg=stPost(ph);
 [...l.querySelectorAll('.po')].forEach((c,i)=>{pxPaint(pg,c);Object.assign(c.style,{left:Math.round((i?pr.right-18:pr.left-14)-u.left)+'px',top:Math.round(top-u.top)+'px',width:c.width*PXCL+'px',height:c.height*PXCL+'px'});});}
function stallOff(){const l=$('#stall');if(l)l.remove();if(STA.ro){STA.ro.disconnect();STA.ro=null;}STA.sg=null;STA.aw=null;}
/* the motion (5 s loop, stepped at 12 fps): a gust ripples the scallops left to right, the sign sways after it, then light runs across the gold. Reduced motion holds still */
function stTick(){STA.raf=0;if(!$('#stall'))return;STA.raf=requestAnimationFrame(stTick);if(RMO)return;
 const t=(performance.now()/1000)%5,st=Math.floor(t*12);const fl={};let fk='';
 if(t<1.6){const p=t*11-1;for(let k=-20;k<=20;k++){const kk=k+8;if(p-kk>=0&&p-kk<1.6){fl[k+50]=1;fk+=k+',';}}}
 const sq=[1,1,0,-1,-1,0],s=t>=.5&&t<2?sq[Math.floor((t-.5)*4)]||0:0,gl=t>=2.6&&t<3.9?Math.floor((t-2.6)*12)*5-10:null,k=fk+'|'+s+'|'+gl;
 if(k===STA.k)return;const ok=STA.k.split('|');STA.k=k;
 if(STA.aw&&ok[0]!==fk)pxPaint(stAwn(STA.aww,fl),STA.aw);if(STA.sg&&STA.sg.isConnected&&(ok[1]!==''+s||ok[2]!==''+gl))pxPaint(stSign(s,gl),STA.sg);}
