/* the pixel editor. E is the icon being drawn: r its record, L its layers (n name, v shown, g 576 letters), a the layer in use, un and re the steps back and forward (each a whole picture).
   D holds your drawings by id, saved in `edits` ({g: all layers as one, l: the layers when there are several, t, rv: the icon's round}). Older versions are in `vers`.
   Saved on this device at every stroke, and to the page's database about a second later */
const LD='overripe-icon-drawings-2';/* NW wide, NH high, NN squares: 24x24, or the size of a screen (sz in screens.json, see screens.js) */let NW=24,NH=24,NN=576;try{D=JSON.parse(localStorage.getItem(LD))||{};}catch(e){}
const okG=(g,n=576)=>g===''||typeof g==='string'&&g.length===n&&[...g].every(c=>c==='.'||P.n[c]);
const okL=(l,n)=>Array.isArray(l)&&l.length>1&&l.length<9&&l.every(q=>q&&q.g&&okG(UL(q.g),n))?l.map(q=>({n:String(q.n||'Layer').slice(0,20),v:q.v?1:0,g:UL(q.g)})):undefined;
/* the palette as ramps, dark to light: the Shade tool steps along the first ramp that has the colour */
const RAMPS=['HRrhi','ZmpA','FMoO','FfYyac','KNneEC','nCcw','654C','JjGgl','123l','JTtqx','zXBbxw','WVPvw','987P','LUuSw','0IDdsw'];
const TOOLS=[['pen','Pencil','<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13 7l4 4"/>'],['rub','Eraser','<path d="M3 15L14 4l6 6L10 20H7z"/><path d="M8 10l6 6M10 20h10"/>'],['fill','Fill','<path d="M4 12l8-8 8 8-8 8z"/><path class="f" d="M5 13h14l-7 7z"/><path d="M12 4V1"/>'],
['pick','Pick','<path d="M4 20v-4l8-8 4 4-8 8z"/><path class="f" d="M12 6l3-3 6 6-3 3z"/>'],['shade','Shade','<path d="M12 3a9 9 0 100 18 9 9 0 000-18z"/><path class="f" d="M12 3a9 9 0 010 18z"/>'],['line','Line','<path d="M4 20L20 4"/>'],
['box','Box','<path d="M4 5h16v14H4z"/>'],['oval','Oval','<path d="M12 5c5 0 9 3 9 7s-4 7-9 7-9-3-9-7 4-7 9-7z"/>'],['sel','Select','<path stroke-dasharray="4 3" d="M4 4h16v16H4z"/>'],
['lasso','Lasso','<path stroke-dasharray="4 2.5" d="M12 4c5 0 9 2 9 6s-4 6-9 6-9-2-9-6 4-6 9-6z"/><path d="M8 16c-2 1-2 4 1 5"/>'],['wand','Wand','<path d="M4 20L14 10"/><path d="M17 3v6M14 6h6M20 12v3M9 3v3"/>'],['move','Move','<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>'],
['hand','Look','<path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle class="f" cx="12" cy="12" r="3"/>']];
/* a screen has a few colours of its own too (P.x, with ramps P.rm) */
const ramps=()=>E&&E.r.fl?[...E.r.rm,...RAMPS]:E&&E.r.sz?[...P.rm,...RAMPS]:RAMPS;
/* what is remembered between visits */
const LO='overripe-icon-tools',O={tool:'pen',col:'k',c2:'w',sz:1,round:0,smooth:0,dith:0,fil:0,even:0,snap:0,all:0,dark:0,add:0,mx:0,my:0,lines:1,mid:1,on:1,chk:0,fing:'auto',pb:'rub',left:0,taps:1,wd:'Sideways',whole:1,tab:'col'};
try{Object.assign(O,JSON.parse(localStorage.getItem(LO))||{});}catch(e){}O.add=0;O.mx=O.my=0;if(O.tool==='hand')O.tool='pen';
const keepO=()=>{try{localStorage.setItem(LO,JSON.stringify(O));}catch(e){}};
let E=null,back='pen',Z=1,CX=12,CY=12,VW=300,VH=300,hov=-1,stk=null,S=null,pin=null,tP=0,dn=-1,tD=0,tap=null,hold=0,rq=0,REF=null,used='';
const pts=new Map(),saveD={},est=s=>{$('es').textContent=s;};
const LC='overripe-icon-clip';let CB=null;try{const c=JSON.parse(localStorage.getItem(LC));if(c&&c.w>0&&c.h>0&&c.w<300&&c.h<300&&c.bf.length===c.w*c.h)CB=c;}catch(e){}
/* ---- pictures and layers */
const at=(g,x,y)=>x>=0&&y>=0&&x<NW&&y<NH?g[y*NW+x]:'.',inG=(x,y)=>x>=0&&y>=0&&x<NW&&y<NH,cut=s=>[...s],blank=()=>Array(NN).fill('.'),lay=()=>E.L[E.a];
const flat=()=>{if(E.L.length===1)return E.L[0].v?E.L[0].g.slice():blank();const o=blank();for(const l of E.L)if(l.v)for(let i=0;i<NN;i++)if(l.g[i]!=='.')o[i]=l.g[i];return o;};
const state=()=>JSON.stringify([E.a,E.L.map(l=>[l.n,l.v,l.g.join('')])]),load=s=>{const [a,L]=JSON.parse(s);E.L=L.map(([n,v,g])=>({n,v,g:cut(g)}));E.a=a;};
/* ---- saving */
const pushD=async id=>{if(!db||!D[id])return;const q=saveD[id]=saveD[id]||{};if(q.on){q.again=1;return;}q.on=1;try{do{q.again=0;const d=D[id],o={g:RL(d.g),t:d.t,rv:d.rv||1};if(d.l)o.l=d.l.map(l=>({...l,g:RL(l.g)}));await db.doc('edits/'+id).set(o);}while(q.again);if(E&&E.r.id===id)est('Saved');}catch(e){if(E&&E.r.id===id)est('Kept on this device only. It could not be saved.');}q.on=0;};
const keep=()=>{const r=E.r,s=flat().join(''),m=E.L.length>1;D[r.id]={g:s===r.g&&!m?'':s,t:Date.now(),rv:r.rv||1};if(m)D[r.id].l=E.L.map(l=>({n:l.n,v:l.v,g:l.g.join('')}));try{localStorage.setItem(LD,JSON.stringify(D));}catch(e){}est(db?'Saving…':'Kept on this device');clearTimeout(tD);tD=setTimeout(()=>pushD(r.id),900);};
const commit=b=>{if(b===state())return false;E.un.push(b);if(E.un.length>(NN>576?100:300))E.un.shift();E.re=[];keep();ui();return true;};
const act=f=>{done();const b=state();f();commit(b);draw();};
const undo=(a,b)=>{if(!E)return;done();if(!E[a].length){est(a==='un'?'Nothing left to undo.':'Nothing to redo.');return;}E[b].push(state());load(E[a].pop());S=null;keep();ui();draw();};
/* ---- versions: a drawing is put aside when you leave a changed icon, or when you ask */
const verGet=async()=>{const r=E.r;E.V=[];if(db)try{const d=await db.doc('vers/'+r.id).get();if(d.exists&&E&&E.r===r){E.V=(d.data().v||[]).filter(q=>q&&q.g&&okG(UL(q.g),NN)).map(q=>({g:UL(q.g),t:+q.t||0}));if(O.tab==='ver')panel();}}catch(e){}};
const verPut=(r,V,g)=>{if(!g||g==='.'.repeat(NN)||V.some(q=>q.g===g)||g===r.g||g===r.b)return false;V.unshift({g,t:Date.now()});V.length=Math.min(V.length,r.sz&&!r.fl?4:12);if(db)db.doc('vers/'+r.id).set({v:V.map(q=>({...q,g:RL(q.g)}))}).catch(()=>{});return true;};
/* ---- selection: S has its box, a mask m, and once lifted its own squares px over what was under them, un */
const inS=(x,y)=>S&&x>=S.x&&y>=S.y&&x<S.x+S.w&&y<S.y+S.h&&S.m[(y-S.y)*S.w+x-S.x];
const mkS=f=>{let a=NW,b=NH,c=-1,d=-1;for(let i=0;i<NN;i++)if(f[i]){const x=i%NW,y=i/NW|0;a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);}if(c<0){S=null;return;}const w=c-a+1,h=d-b+1,m=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)m.push(f[(b+j)*NW+a+i]?1:0);S={x:a,y:b,w,h,m};};
const maskS=()=>{const f=Array(NN).fill(0);if(S)for(let j=0;j<S.h;j++)for(let i=0;i<S.w;i++)if(S.m[j*S.w+i]&&inG(S.x+i,S.y+j))f[(S.y+j)*NW+S.x+i]=1;return f;};
const lift=()=>{if(S.px)return;const g=lay().g,un=g.slice(),px=[];for(let j=0;j<S.h;j++)for(let i=0;i<S.w;i++){const x=S.x+i,y=S.y+j,k=S.m[j*S.w+i]&&inG(x,y);px.push(k?g[y*NW+x]:'.');if(k)un[y*NW+x]='.';}S={...S,px,un};};
const drop=()=>{if(!S)return;const g=S.un.slice();for(let j=0;j<S.h;j++)for(let i=0;i<S.w;i++){const c=S.px[j*S.w+i];if(c!=='.'&&inG(S.x+i,S.y+j))g[(S.y+j)*NW+S.x+i]=c;}lay().g=g;};
const settle=()=>{if(S){delete S.px;delete S.un;mkS(maskS());}};
const need=t=>{est(t);if(!['sel','lasso','wand'].includes(O.tool))setTool('sel');};
const copy=ct=>{if(!S){need('Select a part first, then '+(ct?'Cut.':'Copy.'));return;}const w=S.w,h=S.h,bf=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)bf.push(S.px?S.px[j*w+i]:S.m[j*w+i]?at(lay().g,S.x+i,S.y+j):'.');CB={x:S.x,y:S.y,w,h,bf:bf.join(''),id:E.r.id,cut:ct};try{localStorage.setItem(LC,JSON.stringify(CB));}catch(e){}if(ct)wipe();else ui();est((ct?'Cut':'Copied')+'. Tap Paste, here or in another icon.');};
/* an icon can not have the colours only screens have: the nearest one it can */
/* P.f: the colours only Fellas have */
const off=(c,r=E.r)=>r.fl?!!P.x[c]:r.sz?!!P.f[c]:!!(P.x[c]||P.f[c]);
const own1=c=>{if(!off(c))return c;const a=rgb3(P.n[c]);let m=1e9,o='k';for(const k in P.n){if(off(k))continue;const b=rgb3(P.n[k]),d=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;if(d<m){m=d;o=k;}}return o;};
const paste=()=>{if(!CB)return;if(!['sel','lasso','wand','move'].includes(O.tool))O.tool='sel';act(()=>{const o=CB.id===E.r.id&&!CB.cut?1:0,q=(v,n,m)=>Math.max(0,Math.min(m-n,v+o)),px=[...CB.bf].map(c=>P.n[c]?own1(c):'.');S={x:q(CB.x,CB.w,NW),y:q(CB.y,CB.h,NH),w:CB.w,h:CB.h,m:px.map(c=>c==='.'?0:1),px,un:lay().g.slice()};if(!S.m.some(Boolean)){S=null;return;}drop();});est('Drag it where you want it.');};
const wipe=()=>act(()=>{if(S){lift();lay().g=S.un.slice();S=null;}else lay().g=blank();});
/* change what is selected, or the whole layer (every layer when Whole picture is on): f(x,y,w,h) says which square lands there */
const xf=(f,turn)=>{if(turn&&!S&&NW!==NH){need('Select a part to turn it. The whole screen keeps its shape.');return;}act(()=>{if(S){lift();const {w,h,px,m}=S,W=turn?h:w,H=turn?w:h,p=[],k=[];for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=f(i,j,W,H),o=q&&q[0]>=0&&q[1]>=0&&q[0]<w&&q[1]<h;p.push(o?px[q[1]*w+q[0]]:'.');k.push(o?m[q[1]*w+q[0]]:0);}S={...S,x:S.x+((w-W)>>1),y:S.y+((h-H)>>1),w:W,h:H,px:p,m:k};drop();return;}
 for(const l of O.whole?E.L:[lay()]){const g=l.g;l.g=g.map((_,i)=>{const q=f(i%NW,i/NW|0,NW,NH);return q?at(g,q[0],q[1]):'.';});}});};
const nudge=(a,b)=>{if(S)act(()=>{lift();S={...S,x:S.x+a,y:S.y+b};drop();});else xf((x,y)=>[x-a,y-b]);};
const centre=()=>{const g=S?null:flat();if(!g){act(()=>{lift();S={...S,x:(NW-S.w)>>1,y:(NH-S.h)>>1};drop();});return;}let a=NW,b=NH,c=-1,d=-1;g.forEach((q,i)=>{if(q==='.')return;const x=i%NW,y=i/NW|0;a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);});if(c<0)return;const w=O.whole;O.whole=1;nudge(((NW-1-c-a)/2)|0,((NH-1-d-b)/2)|0);O.whole=w;};
const outline=()=>act(()=>{const g=lay().g,b=g.slice(),f=(x,y)=>!'.k'.includes(at(b,x,y));for(let i=0;i<NN;i++){const x=i%NW,y=i/NW|0;if(b[i]==='.'&&(!S||inS(x,y))&&(f(x-1,y)||f(x+1,y)||f(x,y-1)||f(x,y+1)))g[i]='k';}});
/* ---- drawing on the layer. Every mark goes through dot: size, round, dots pattern, mirror and the selection */
const shadeOf=c=>{if(c==='.'||c==='k')return c;const r=ramps().find(r=>r.includes(c));if(!r)return c;const i=r.indexOf(c)+(O.dark?-1:1);return r[Math.max(0,Math.min(r.length-1,i))];};
const put=(x,y,s)=>{if(!inG(x,y)||S&&!inS(x,y))return;const i=y*NW+x;lay().g[i]=s.t==='shade'?shadeOf(s.b[i]):s.c;};
const dot=(x,y,s)=>{const n=O.sz,o=(n-1)>>1;for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(O.round&&n>2&&(i===0||i===n-1)&&(j===0||j===n-1))continue;const a=x+i-o,b=y+j-o;if(O.dith&&(s.t==='pen'||s.t==='shade')&&((a+b)&1)!==s.ph)continue;put(a,b,s);if(O.mx)put(NW-1-a,b,s);if(O.my)put(a,NH-1-b,s);if(O.mx&&O.my)put(NW-1-a,NH-1-b,s);}};
const walk=(x,y,a,b,f)=>{const dx=Math.abs(a-x),dy=-Math.abs(b-y),sx=x<a?1:-1,sy=y<b?1:-1;let e=dx+dy;for(;;){f(x,y);if(x===a&&y===b)break;const q=2*e;if(q>=dy){e+=dy;x+=sx;}if(q<=dx){e+=dx;y+=sy;}}};
const oval=(x0,y0,x1,y1,s)=>{if(x0>x1)[x0,x1]=[x1,x0];if(y0>y1)[y0,y1]=[y1,y0];const cx=(x0+x1)/2,cy=(y0+y1)/2,rx=(x1-x0+1)/2,ry=(y1-y0+1)/2,f=(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(f(x,y)&&(O.fil||!(f(x-1,y)&&f(x+1,y)&&f(x,y-1)&&f(x,y+1))))dot(x,y,s);};
const same=(g,x,y)=>{const o=Array(NN).fill(0),a=at(g,x,y);if(O.all){for(let i=0;i<NN;i++)o[i]=g[i]===a?1:0;return o;}const q=[[x,y]];while(q.length){const [u,v]=q.pop();if(!inG(u,v)||o[v*NW+u]||g[v*NW+u]!==a)continue;o[v*NW+u]=1;q.push([u+1,v],[u-1,v],[u,v+1],[u,v-1]);}return o;};
const fill=(x,y,c)=>{const s={t:'fill',c},P2=[[x,y]];if(O.mx)P2.push([NW-1-x,y]);if(O.my)P2.push([x,NH-1-y]);if(O.mx&&O.my)P2.push([NW-1-x,NH-1-y]);for(const [a,b] of P2){const m=same(lay().g,a,b);if(S)for(let i=0;i<NN;i++)if(!inS(i%NW,i/NW|0))m[i]=0;m.forEach((k,i)=>{if(k)put(i%NW,i/NW|0,s);});}};
/* Smooth: a corner square between two diagonal neighbours is left out of a one-square line */
const thin=p=>{const o=[];for(let i=0;i<p.length;i++){const a=o[o.length-1],b=p[i],c=p[i+1];if(a&&c&&(a[0]===b[0]||a[1]===b[1])&&(c[0]===b[0]||c[1]===b[1])&&a[0]!==c[0]&&a[1]!==c[1])continue;o.push(b);}return o;};
const snapTo=(x,y,a,b)=>{const dx=a-x,dy=b-y,X=Math.abs(dx),Y=Math.abs(dy);if(!X&&!Y)return[a,b];let q=[1,0],m=-1;for(const v of [[1,0],[2,1],[1,1],[1,2],[0,1]]){const k=(X*v[0]+Y*v[1])/Math.hypot(...v);if(k>m){m=k;q=v;}}const n=Math.round((X*q[0]+Y*q[1])/(q[0]**2+q[1]**2)),e=q[0]!==q[1]&&q[0]&&q[1]?1:0;return[x+Math.sign(dx)*(q[0]*n+(e&&q[0]>1?1:0)),y+Math.sign(dy)*(q[1]*n+(e&&q[1]>1?1:0))];};
const inPoly=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[u,v]=p[j];if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)c=!c;}return c;};
const step3=(x,y)=>{const s=stk,t=s.t;
 if(t==='pen'||t==='rub'||t==='shade'){const n=[];walk(s.lx,s.ly,x,y,(a,b)=>{const l=s.p[s.p.length-1];if(!l||l[0]!==a||l[1]!==b){s.p.push([a,b]);n.push([a,b]);}});s.lx=x;s.ly=y;if(O.smooth&&O.sz===1&&t==='pen'){lay().g=s.b.slice();for(const q of thin(s.p))dot(...q,s);}else for(const q of n)dot(...q,s);return;}
 if(s.mv){const a=x-s.x,b=y-s.y;if(S){S={...S,x:s.sx+a,y:s.sy+b};drop();}else for(const [l,g] of s.Ls)l.g=g.map((_,i)=>at(g,i%NW-a,(i/NW|0)-b));return;}
 if(t==='sel'){const q=(v,n)=>Math.max(0,Math.min(n-1,v)),a=q(s.x,NW),b=q(s.y,NH),u=q(x,NW),v=q(y,NH),f=s.f0.slice();for(let j=Math.min(b,v);j<=Math.max(b,v);j++)for(let i=Math.min(a,u);i<=Math.max(a,u);i++)f[j*NW+i]=1;mkS(f);return;}
 if(t==='lasso'){walk(s.lx,s.ly,x,y,(a,b)=>s.p.push([a,b]));s.lx=x;s.ly=y;const f=s.f0.slice();for(const [a,b] of s.p)if(inG(a,b))f[b*NW+a]=1;for(let i=0;i<NN;i++)if(inPoly(s.p,i%NW,i/NW|0))f[i]=1;mkS(f);return;}
 lay().g=s.b.slice();let a=x,b=y;if(t==='line'){if(O.snap)[a,b]=snapTo(s.x,s.y,x,y);walk(s.x,s.y,a,b,(u,v)=>dot(u,v,s));return;}
 if(O.even){const m=Math.max(Math.abs(x-s.x),Math.abs(y-s.y));a=s.x+(x<s.x?-m:m);b=s.y+(y<s.y?-m:m);}
 if(t==='oval'){oval(s.x,s.y,a,b,s);return;}for(let j=Math.min(s.y,b);j<=Math.max(s.y,b);j++)for(let i=Math.min(s.x,a);i<=Math.max(s.x,a);i++)if(O.fil||i===s.x||i===a||j===s.y||j===b)dot(i,j,s);};
/* a stroke whose lift never came is finished, never left to block the next one */
const done=()=>{if(!stk)return;const s=stk;stk=null;commit(s.st);},drop0=()=>{if(!stk)return;const s=stk;stk=null;load(s.st);S=s.S0;};
/* ---- checks */
const gaps=g=>{const o=[];for(let i=0;i<NN;i++){if(g[i]==='.'||g[i]==='k')continue;const x=i%NW,y=i/NW|0;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(g,x+a,y+b)==='.'))o.push(i);}return o;};
const loose=g=>{const o=[];for(let i=0;i<NN;i++){if(g[i]==='.')continue;const x=i%NW,y=i/NW|0;let n=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if((a||b)&&at(g,x+a,y+b)!=='.')n++;if(!n)o.push(i);}return o;};
/* ---- the canvas. A square is a whole number of screen pixels, so all are the same size */
const dpr=()=>window.devicePixelRatio||1,cell1=()=>Math.max(NW>24?2:4,Math.min((VW-20*dpr())/NW,(VH-20*dpr())/NH)),cellPx=()=>Math.max(1,NW>24?Math.floor(cell1()*Z+.001):Math.round(cell1()*Z)),org=()=>{const s=cellPx();return[Math.round(VW/2-CX*s),Math.round(VH/2-CY*s),s];};
const clampV=()=>{const lo=Math.min(1,dpr()/cell1());Z=Math.max(lo,Math.min(10,Z));const s=cellPx(),q=(v,w,n)=>n*s<=w?n/2:Math.max(w/2/s-2,Math.min(n-w/2/s+2,v));CX=q(CX,VW,NW);CY=q(CY,VH,NH);};
const zoomAt=(k,px=VW/2,py=VH/2)=>{const [ox,oy,s]=org(),u=(px-ox)/s,v=(py-oy)/s;Z*=k;if(Math.abs(Math.log(Z))<.1)Z=1;clampV();const t=cellPx();CX=u-(px-VW/2)/t;CY=v-(py-VH/2)/t;clampV();draw();};
const buf=document.createElement('canvas'),toBuf=g=>paint(buf,g,NW,P.n);
const draw=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;if(E)render();});};
/* the words the game writes on a screen, drawn over it to keep room for them (O.wd: which, '' none). Never part of the drawing */
const WDI={},wordI=()=>{const f=E&&E.r.wd&&E.r.wd[O.wd];if(!f)return null;const m=WDI[f]||(WDI[f]=Object.assign(new Image(),{onload:draw,src:f}));return m.complete&&m.naturalWidth?m:null;};
const render=()=>{const c=$('ev'),x=c.getContext('2d'),d=dpr(),[ox,oy,s]=org(),F=E.peek?cut(E.r.g):flat(),W=NW*s,H=NH*s,big=s>=6*d;bZ.textContent=`${Math.round(W/d)} px`;
 x.imageSmoothingEnabled=false;x.fillStyle='#4b3b60';x.fillRect(0,0,VW,VH);x.fillStyle='#f0e0c8';x.fillRect(ox,oy,W,H);
 if(big){x.fillStyle='#e2cfae';const x0=Math.max(0,Math.floor(-ox/s)),x1=Math.min(NW,Math.ceil((VW-ox)/s)),y0=Math.max(0,Math.floor(-oy/s)),y1=Math.min(NH,Math.ceil((VH-oy)/s));for(let j=y0;j<y1;j++)for(let i=x0+((x0+j)&1);i<x1;i+=2)x.fillRect(ox+i*s,oy+j*s,s,s);}
 const ref=()=>{if(!REF||E.peek||!REF.on)return;x.save();x.beginPath();x.rect(ox,oy,W,H);x.clip();x.globalAlpha=REF.al/100;x.imageSmoothingEnabled=true;const m=REF.im,k=Math.min(W/m.width,H/m.height)*REF.z/100;x.drawImage(m,ox+W/2+REF.x/100*W-m.width*k/2,oy+H/2+REF.y/100*H-m.height*k/2,m.width*k,m.height*k);x.restore();};
 if(REF&&!REF.top)ref();/* a Fella: another of its frames, faint, to draw against */if(E.r.fl&&O.on&&!E.peek){x.globalAlpha=.28;x.drawImage(toBuf(LF.under(E.r)),ox,oy,W,H);x.globalAlpha=1;}x.drawImage(toBuf(F),ox,oy,W,H);const wi=wordI();if(wi){x.imageSmoothingEnabled=true;x.drawImage(wi,ox,oy,W,H);x.imageSmoothingEnabled=false;}if(REF&&REF.top)ref();
 if(O.lines&&big){x.fillStyle='#2a1a3a38';for(let i=0;i<=NW;i++)x.fillRect(ox+i*s,oy,1,H);for(let i=0;i<=NH;i++)x.fillRect(ox,oy+i*s,W,1);}
 if(O.mid&&s>=3*d||O.mx||O.my){x.fillStyle='#d6187a';const t=Math.max(1,Math.round(d));if(O.mid||O.mx)x.fillRect(Math.round(ox+NW/2*s),oy,O.mx?2*t:t,H);if(O.mid||O.my)x.fillRect(ox,Math.round(oy+NH/2*s),W,O.my?2*t:t);}
 const ring=(a,b,w,h,k)=>{x.lineWidth=4*d;x.strokeStyle='#fff';x.strokeRect(ox+a*s,oy+b*s,w*s,h*s);x.lineWidth=2*d;x.strokeStyle=k;x.strokeRect(ox+a*s,oy+b*s,w*s,h*s);};
 if(O.chk&&!E.peek)for(const i of [...gaps(F),...loose(F)])ring(i%NW+.15,(i/NW|0)+.15,.7,.7,'#ff0050');
 if(S&&!E.peek){const e=[];for(let j=0;j<S.h;j++)for(let i=0;i<S.w;i++){if(!S.m[j*S.w+i])continue;const q=(a,b)=>a>=0&&b>=0&&a<S.w&&b<S.h&&S.m[b*S.w+a],X=ox+(S.x+i)*s,Y=oy+(S.y+j)*s;if(!q(i,j-1))e.push([X,Y,X+s,Y]);if(!q(i,j+1))e.push([X,Y+s,X+s,Y+s]);if(!q(i-1,j))e.push([X,Y,X,Y+s]);if(!q(i+1,j))e.push([X+s,Y,X+s,Y+s]);}
  for(const [w,k,ds] of [[4*d,'#fff',[]],[2*d,'#0a6bd6',[6*d,4*d]]]){x.lineWidth=w;x.strokeStyle=k;x.setLineDash(ds);x.beginPath();for(const q of e){x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);}x.stroke();}x.setLineDash([]);}
 if(hov>=0&&!stk&&O.tool!=='hand'){const b=['pen','rub','shade','line','box','oval'].includes(O.tool)?O.sz:1,o=(b-1)>>1,a=hov%NW-o,e=(hov/NW|0)-o;if(O.tool==='pen'||O.tool==='fill'){x.globalAlpha=.75;x.fillStyle=P.n[O.col];x.fillRect(ox+a*s,oy+e*s,b*s,b*s);x.globalAlpha=1;}ring(a,e,b,b,'#2a1a3a');}
 for(const v of PV){const q=v.getContext('2d');if(E.r.sz){const w=wordI();if(v!==PV[0]&&!(E.r.fl&&v===PV[3]))continue;v.width=NW;v.height=NH;q.drawImage(buf,0,0);if(w)q.drawImage(w,0,0,NW,NH);}else{v.width=NW;v.height=NH;q.drawImage(buf,0,0);}}
 const t=O.tab==='lay'?$('tb').querySelectorAll('.ly canvas'):[];t.forEach(v=>paint(v,E.L[+v.dataset.i].g,NW,P.n));};
/* ---- buttons */
const PV=[],btn=(h,l,f,on,c)=>{const b=el('button',c||'',l);b.onclick=f;if(on)b.on=on;h.append(b);return b;},press=()=>{for(const b of $('e').querySelectorAll('button'))if(b.on)b.setAttribute('aria-pressed',!!b.on());};
const flip=(h,l,k,c)=>btn(h,l,()=>{O[k]=O[k]?0:1;keepO();ui();draw();},()=>O[k],c);
const setTool=k=>{if(k==='pick'&&O.tool!=='pick')back=['pen','fill','shade','line','box','oval'].includes(O.tool)?O.tool:'pen';O.tool=k;hov=-1;keepO();opts();ui();draw();};
for(const [k,l,i] of TOOLS){const b=btn($('et'),'',()=>setTool(k),()=>O.tool===k);b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${l}`;b.dataset.k=k;}
const bU=btn($('et'),'',()=>undo('un','re')),bR=btn($('et'),'',()=>undo('re','un'));bU.id='eu';bR.id='er';bU.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5L4 10l5 5M4 10h10a5 5 0 010 10h-3"/></svg>Undo';bR.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l5 5-5 5M20 10H10a5 5 0 000 10h3"/></svg>Redo';
/* Reset: back to the original sprite, the one the icon had before you drew on it (r.z once a drawing of yours is in the game, else the one in the game). What you had goes to Versions first, so it is never lost */
const orig=r=>r.z||r.g,reset=()=>{done();const o=orig(E.r),was=flat().join('');if(was===o&&E.L.length===1){est('This is the original already.');return;}const kept=verPut(E.r,E.V,was);act(()=>{S=null;E.L=[{n:'Layer 1',v:1,g:cut(o)}];E.a=0;});if(O.tab==='lay'||O.tab==='ver')panel();est('Back to the original. Undo brings yours back'+(kept?', and it is kept under Versions.':'.'));};
const bZr=btn($('et'),'',reset);bZr.id='ez0';bZr.innerHTML='<svg viewBox="0 2 24 24"aria-hidden="true"><path d="M5 4v6h6"/><path d="M5.5 10a8 8 0 11-1 5"/></svg>Reset';
/* what the tool in hand can do */
const opts=()=>{const h=$('opt'),t=O.tool,note=s=>h.append(el('small','',s));h.replaceChildren();
 if(['pen','rub','shade','line','box','oval'].includes(t)){for(const n of E&&E.r.sz?[1,2,3,4,6,8,12,16]:[1,2,3,4])btn(h,n,()=>{O.sz=n;keepO();opts();ui();},()=>O.sz===n,'n').setAttribute('aria-label','Size '+n);}
 if(t==='shade'){btn(h,'Lighter',()=>{O.dark=0;keepO();ui();},()=>!O.dark);btn(h,'Darker',()=>{O.dark=1;keepO();ui();},()=>O.dark);}
 if(O.sz>2&&['pen','rub','shade','line'].includes(t))flip(h,'Round','round');if(t==='pen'&&O.sz===1)flip(h,'Smooth','smooth');if(t==='pen'||t==='shade')flip(h,'Dots','dith');
 if(t==='line')flip(h,'Neat angles','snap');if(t==='box'||t==='oval'){flip(h,'Filled','fil');flip(h,'Even sides','even');}
 if(t==='fill'||t==='wand')flip(h,'Every match','all');if(t==='fill')note(O.all?'Changes this colour everywhere.':'Fills up to the next colour.');
 if(['sel','lasso','wand'].includes(t)){flip(h,'Add to it','add');btn(h,'Unselect',()=>{S=null;ui();draw();});btn(h,'Copy',()=>copy(0));btn(h,'Cut',()=>copy(1));h.pb=btn(h,'Paste',paste);btn(h,'Delete',()=>S?wipe():need('Select a part first.'));note(t==='wand'?'Tap a colour to select it.':'Drag round a part, then drag it to move it.');}
 if(t==='move')note('Drag the picture, or what you selected.');if(t==='pick')note('Tap a colour in the picture.');if(t==='hand')note('Drag to look around. Nothing is drawn.');
 if(['pen','rub','fill','shade','line','box','oval'].includes(t)){flip(h,'Mirror across','mx');flip(h,'Mirror down','my');}};
/* ---- the side: zoom and the picture at the sizes the game uses */
btn($('ez'),'−',()=>zoomAt(1/1.4)).setAttribute('aria-label','Zoom out');btn($('ez'),'+',()=>zoomAt(1.4)).setAttribute('aria-label','Zoom in');btn($('ez'),'Fit',()=>{Z=1;CX=NW/2;CY=NH/2;clampV();draw();},0,'w');const bZ=el('small','num');bZ.id='zs';$('ez').append(bZ);
const bK=btn($('ez'),'Hold: in game',()=>{},0,'w');for(const [k,v] of [['pointerdown',1],['pointerup',0],['pointercancel',0],['pointerleave',0]])bK.addEventListener(k,()=>{if(E){E.peek=v;draw();}});
for(const b of ['#f1e2c6','#2a2036']){const s=el('span');s.style.background=b;for(const n of [72,48,24]){const c=document.createElement('canvas');c.style.width=c.style.height=n+'px';PV.push(c);s.append(c);}$('pv2').append(s);}
/* ---- the panel */
const TABS=[['col','Colours'],['edit','Edit'],['lay','Layers'],['ver','Versions'],['view','View']];for(const [k,l] of TABS){const b=btn($('tabs'),l,()=>{O.tab=k;keepO();panel();draw();});b.dataset.k=k;b.setAttribute('role','tab');}
const setCol=c=>{if(c!==O.col){O.c2=O.col;O.col=c;}if(!['pen','fill','line','box','oval'].includes(O.tool))setTool('pen');keepO();ui();draw();};
const sw=c=>{const b=el('button');b.style.setProperty('--c',P.n[c]);b.dataset.c=c;b.setAttribute('aria-label','Colour '+P.n[c]);b.onclick=()=>setCol(c);return b;};
const panel=()=>{const h=$('tb'),H=t=>h.append(el('h3','',t)),box=c=>{const b=el('div',c);h.append(b);return b;},note=t=>h.append(el('small','',t));h.replaceChildren();h.scrollTop=0;used='';for(const b of $('tabs').children)b.setAttribute('aria-selected',b.dataset.k===O.tab);
 if(O.tab==='col'){const n=box('now');n.id='now';const a=el('button','c'),b=el('button','c'),k=el('button','','Outline');a.id='c1';b.id='c2';a.setAttribute('aria-label','Colour in use');b.setAttribute('aria-label','Colour before, tap to swap');b.onclick=()=>setCol(O.c2);k.onclick=()=>setCol('k');n.append(a,b,k);H(E.r.fl?'In this frame':E.r.sz?'In this screen':'In this icon');box('pal').id='p1';H('All colours, dark to light');for(const r of ramps())box('rmp').append(...[...r].map(sw));}
 else if(O.tab==='edit'){let g=box('g2');if(E.L.length>1)flip(g,'Whole picture, not one layer','whole','w');H('Turn and flip');g=box('g2');btn(g,'Flip across',()=>xf((x,y,w)=>[w-1-x,y]));btn(g,'Flip down',()=>xf((x,y,w,h)=>[x,h-1-y]));btn(g,'Turn left',()=>xf((x,y,w,h)=>[h-1-y,x],1));btn(g,'Turn right',()=>xf((x,y,w)=>[y,w-1-x],1));
  H('Move one square');g=box('g4');for(const [l,a,b,n] of [['←',-1,0,'left'],['→',1,0,'right'],['↑',0,-1,'up'],['↓',0,1,'down']])btn(g,l,()=>nudge(a,b)).setAttribute('aria-label','Move '+n);btn(g,'Put in the middle',centre,0,'w');
  H('Selection');g=box('g2');btn(g,'Select all',()=>{done();mkS(lay().g.map(c=>c==='.'?0:1));ui();draw();});btn(g,'Unselect',()=>{S=null;ui();draw();});btn(g,'Copy',()=>copy(0));btn(g,'Cut',()=>copy(1));h.pb=btn(g,'Paste',paste);btn(g,'Swap round',()=>{done();const f=maskS();mkS(f.map(v=>v?0:1));ui();draw();});
  H('Outline and clear');g=box('g2');btn(g,'Add outline',outline);btn(g,'Clear',wipe);note('These change what you selected, or the picture if nothing is selected.');}
 else if(O.tab==='lay'){for(let i=E.L.length-1;i>=0;i--){const l=E.L[i],b=box('ly'),c=document.createElement('canvas'),t=el('div','t');c.dataset.i=i;t.append(c);b.append(t);btn(b,l.n,()=>{done();settle();E.a=i;panel();ui();draw();},()=>E.a===i);btn(b,l.v?'Shown':'Hidden',()=>act(()=>{l.v=l.v?0:1;setTimeout(panel);}));}
  const g=box('g2'),re=f=>()=>{act(f);panel();},n=E.L.length;btn(g,'New layer',re(()=>{S=null;const k=Math.max(0,...E.L.map(l=>+(/\d+$/.exec(l.n)||[0])[0]))+1;E.L.splice(++E.a,0,{n:'Layer '+k,v:1,g:blank()});})).disabled=n>7;btn(g,'Copy layer',re(()=>{S=null;const l=lay();E.L.splice(++E.a,0,{n:(l.n+' copy').slice(0,20),v:1,g:l.g.slice()});})).disabled=n>7;
  btn(g,'Move up',re(()=>{S=null;[E.L[E.a],E.L[E.a+1]]=[E.L[E.a+1],E.L[E.a]];E.a++;})).disabled=E.a>=n-1;btn(g,'Move down',re(()=>{S=null;[E.L[E.a],E.L[E.a-1]]=[E.L[E.a-1],E.L[E.a]];E.a--;})).disabled=!E.a;
  btn(g,'Join to the one below',re(()=>{S=null;const t=lay().g,b=E.L[E.a-1].g;t.forEach((c,i)=>{if(c!=='.')b[i]=c;});E.L.splice(E.a--,1);}),0,'w').disabled=!E.a;btn(g,'Delete this layer',re(()=>{S=null;E.L.splice(E.a,1);E.a=Math.min(E.a,E.L.length-1);}),0,'w').disabled=n<2;note('The game gets all the shown layers as one picture.');}
 else if(O.tab==='ver'){const g=box('vs'),V=(l,s,p)=>{if(!s)return;const b=el('button'),c=document.createElement('canvas');paint(c,s,p||NW,p?P.o:P.n);b.append(c,l);if(p)b.disabled=true;else b.onclick=()=>{act(()=>{S=null;E.L=[{n:'Layer 1',v:1,g:cut(s)}];E.a=0;});est('Loaded. Undo brings yours back.');};g.append(b);},wh=t=>new Date(t).toLocaleString(undefined,{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});if(E.r.z)V('The original',E.r.z);V('In the game',E.r.g);V('The one before',E.r.b);V('When you opened it',E.o0);for(const v of E.V||[])V(wh(v.t),v.g);if(E.r.o)V('The first, 12x12',E.r.o,12);
  btn(box('g2'),'Keep a copy of this one',()=>{est(verPut(E.r,E.V,flat().join(''))?'Kept.':'That one is already here.');panel();},0,'w').style.marginTop='10px';note('Tap one to load it. A changed drawing is also kept here each time you leave the icon.');}
 else{let g=box('g2');flip(g,'Grid','lines');flip(g,'Middle lines','mid');const bC=btn(g,'',()=>{O.chk^=1;keepO();ui();draw();},()=>O.chk,'w');bC.id='bC';
  H('Fingers');g=box('g2');for(const [k,l] of [['auto','Auto'],['draw','Always draw'],['move','Only move']])btn(g,l,()=>{O.fing=k;keepO();ui();},()=>O.fing===k,k==='auto'?'w':'');note('Auto: fingers draw until you use the pen, then they move the picture. Two fingers always move and zoom.');flip(box('g2'),'Two-finger tap undoes','taps','w');
  H('Pen button');g=box('g2');for(const [k,l] of [['rub','Rubs out'],['pick','Picks a colour']])btn(g,l,()=>{O.pb=k;keepO();ui();},()=>O.pb===k);
  H('Photo to draw over');g=box('g2');btn(g,REF?'Another photo':'Choose a photo',()=>$('ph').click(),0,REF?'':'w');if(REF){btn(g,'Remove',()=>{REF=null;panel();draw();});btn(g,'Show it',()=>{REF.on^=1;ui();draw();},()=>REF.on);btn(g,'In front',()=>{REF.top^=1;ui();draw();},()=>REF.top);for(const [k,l,a,b] of [['al','Strength',5,100],['z','Size',30,400],['x','Across',-100,100],['y','Down',-100,100]]){const q=el('label','',l),i=el('input');i.type='range';i.min=a;i.max=b;i.value=REF[k];i.id='rf'+k;i.oninput=()=>{REF[k]=+i.value;draw();};q.append(i);h.append(q);}}
  H('Screen');g=box('g2');flip(g,'Tools on the right','left');if(document.documentElement.requestFullscreen)btn(g,'Full screen',()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:'hide'})).catch(()=>est('This view does not allow full screen.'));});}
 ui();};
$('ph').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f),m=new Image();m.onload=()=>{REF={im:m,al:45,z:100,x:0,y:0,on:1,top:1};panel();draw();};m.onerror=()=>est('That file is not a picture this can open.');m.src=u;};
const ui=()=>{if(!E)return;bU.disabled=!E.un.length;bR.disabled=!E.re.length;$('e').classList.toggle('left',!!O.left);press();for(const h of [$('opt'),$('tb')])if(h.pb)h.pb.disabled=!CB;
 if(O.tab==='col'&&$('c1')){$('c1').style.setProperty('--c',P.n[O.col]);$('c2').style.setProperty('--c',P.n[O.c2]);const u=new Set(flat()),s=ramps().join('')+'k'+(E.r.fl?[...u].filter(c=>c!=='.').join(''):''),L=[...new Set(s)].filter(c=>u.has(c)).join('');if(L!==used){used=L;$('p1').replaceChildren(...[...L].map(sw));}for(const b of $('tb').querySelectorAll('[data-c]'))b.setAttribute('aria-pressed',b.dataset.c===O.col);}
 if($('bC')){const f=flat(),a=gaps(f).length,b=loose(f).length;$('bC').textContent=O.chk?`Outline gaps: ${a}, loose squares: ${b}`:'Show gaps in the outline';}};
const edMarks=()=>{if(E)for(const b of $('eh').querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',mk(E.r.id).v===b.dataset.v);};
for(const b of $('eh').querySelectorAll('[data-v]'))b.onclick=()=>{const r=E.r,k=mk(r.id),v=b.dataset.v;set(r,{...k,v:k.v===v?'':v});edMarks();};
/* the words of a screen: a button in the bar goes through them */
const wdT=()=>{const r=E&&E.r,b=$('ewd');if(r&&r.fl)b.textContent=O.on?'Faint frame: on':'Faint frame: off';if(!r||!r.wd)return;if(O.wd&&!r.wd[O.wd])O.wd=Object.keys(r.wd)[0];b.textContent=O.wd?O.wd+' words':'No words';};
$('ewd').onclick=()=>{if(E.r.fl){O.on^=1;keepO();wdT();draw();return;}const k=[...Object.keys(E.r.wd||{}),''];O.wd=k[(k.indexOf(O.wd)+1)%k.length];keepO();wdT();draw();};
/* ---- opening, the next icon, leaving */
const size=()=>{const b=$('ec').getBoundingClientRect(),d=dpr(),w=Math.max(50,Math.round(b.width*d)),h=Math.max(50,Math.round(b.height*d)),c=$('ev');if(c.width!==w||c.height!==h){c.width=w;c.height=h;}VW=w;VH=h;clampV();if(E)render();};
const roE=new ResizeObserver(()=>E&&size());roE.observe($('ec'));
const edLoad=r=>{[NW,NH]=r.sz||[24,24];NN=NW*NH;const d=D[r.id],g=art(r),l=d&&(d.rv||0)>=(r.rv||1)&&okL(d.l,NN);E={r,L:l?l.map(q=>({...q,g:cut(q.g)})):[{n:'Layer 1',v:1,g:cut(g)}],a:l?l.length-1:0,un:[],re:[],o0:g,V:[],ref:E&&E.ref};S=stk=pin=null;pts.clear();Z=1;CX=NW/2;CY=NH/2;hov=-1;$('e').classList.toggle('scr',!!r.sz);$('e').classList.toggle('fz',!!r.fz);$('e').classList.toggle('fl',!!r.fl);ev.setAttribute('aria-label',`Drawing area, ${NW} by ${NH}`);if(!r.sz){O.sz=Math.min(4,O.sz);}if(off(O.col,r))O.col='k';if(off(O.c2,r))O.c2='w';wdT();const o=mk(r.id);$('en').textContent=r.name;est(o.note?'Your note: '+o.note:label(r)+'. Every line saves by itself.');edMarks();opts();panel();size();verGet();};
const edOpen=(r,from)=>{if(!P.n[O.col])O.col='k';if(!P.n[O.c2])O.c2='w';$('e').hidden=false;$('page').inert=true;document.body.style.overflow='hidden';edLoad(r);E.ref=from;};
const edLeave=()=>{done();const r=E.r,ch=E.un.length&&art(r)!==E.o0;clearTimeout(tD);if(E.un.length)pushD(r.id);if(ch)verPut(r,E.V,art(r));if(r.fl)LF.back();else if(r.fz)fBack();else if(ch||E.un.length){const at=r.el;card(r);if(at.isConnected)at.replaceWith(r.el);if(ch&&!r.sz&&art(r)!==r.g)set(r,{...mk(r.id),v:'ok'});}return r;};
const edStep=n=>{const r=E.r.fl?LF.near(E.r,n):near(E.r,n),from=E.ref;if(!r||r===E.r){est(n>0?'That was the last one in this list.':'This is the first one in this list.');return;}edLeave();edLoad(r);E.ref=from;};
$('ep').onclick=()=>edStep(-1);$('ex2').onclick=()=>edStep(1);
$('ex').onclick=()=>{const from=E.ref,r=edLeave();E=null;S=null;$('e').hidden=true;$('page').inert=false;document.body.style.overflow='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});count();if(r.fl)LF.seen(r);else if(r.fz)$('fm').querySelector('.fa').scrollIntoView({block:'center'});else if(from)shOpen(r);else{list();r.el.scrollIntoView({block:'center'});}};
/* ---- pen, fingers, mouse. The pen turns fingers from drawing to moving (the palm); in Auto they draw again 3 seconds after the pen was last seen, when not zoomed in */
const ev=$('ev'),xy=e=>{const b=ev.getBoundingClientRect();return[(e.clientX-b.left)*VW/b.width,(e.clientY-b.top)*VH/b.height];},cell=e=>{const [a,b]=xy(e),[ox,oy,s]=org();return[Math.floor((a-ox)/s),Math.floor((b-oy)/s)];};
const fDraw=()=>O.fing==='draw'||O.fing==='auto'&&(!tP||Date.now()-tP>3000&&Z<=1);
const pickAt=(x,y)=>{const c=at(flat(),x,y);if(c==='.')return false;if(c!==O.col){O.c2=O.col;O.col=c;}keepO();return true;};
const pan0=()=>{const v=[...pts.values()],m=v.length>1?[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2]:v[0],[ox,oy,s]=org();pin={n:v.length,d:v.length>1?Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1])||1:0,z:Z,u:(m[0]-ox)/s,v:(m[1]-oy)/s,m};};
ev.onpointerdown=e=>{if(!E)return;e.preventDefault();dn=e.pointerId;try{ev.setPointerCapture(e.pointerId);}catch(_){}const away=Date.now()-tP>3000,T=e.pointerType;
 if(T==='pen'){tP=Date.now();pts.clear();pin=null;tap=null;clearTimeout(hold);if(stk&&!stk.pen)drop0();done();}else if(T==='mouse'){pts.clear();pin=null;done();}else if(e.isPrimary){pts.clear();pin=null;if(!stk||!stk.pen||away)done();}
 if(T==='touch'){if(stk&&stk.pen)return;pts.set(e.pointerId,xy(e));if(pts.size===1)tap={t:Date.now(),n:1,ok:Date.now()-tP>900};else if(tap)tap.n=Math.max(tap.n,pts.size);clearTimeout(hold);
  if(pts.size>1){if(stk)drop0();if(pts.size===2)pan0();draw();return;}
  if(!fDraw()&&O.tool!=='hand'){pan0();const c=cell(e);hold=setTimeout(()=>{if(pin&&pin.n===1&&!pin.go&&pickAt(...c)){pin.go=1;est('Picked that colour.');if(navigator.vibrate)navigator.vibrate(15);ui();draw();}},420);if(O.fing==='auto')est('Fingers move the picture while you use the pen. Change it under View.');return;}}
 if(stk||T==='mouse'&&e.button===1)return;const [x,y]=cell(e),g=inG(x,y),bt=(e.buttons&34)>0,t=bt?O.pb:O.tool;hov=-1;
 if(t==='hand'){pts.set(e.pointerId,xy(e));pan0();return;}
 if(t==='pick'){if(g){const k=pickAt(x,y);if(!bt)setTool(k?back:'rub');else{ui();draw();}}return;}
 if(!lay().v&&t!=='sel'&&t!=='lasso'){lay().v=1;est('That layer was hidden, so it is shown again.');if(O.tab==='lay')panel();}
 if(t==='fill'){if(g){if(S&&!inS(x,y)){S=null;}settle();act(()=>fill(x,y,O.col));}return;}
 if(t==='wand'){if(g){const b=same(lay().g,x,y);if(at(lay().g,x,y)==='.'&&!O.all&&!O.add){S=null;}else{settle();const f=O.add?maskS():Array(NN).fill(0);b.forEach((k,i)=>{if(k)f[i]=1;});mkS(f);}ui();draw();}return;}
 stk={id:e.pointerId,t,x,y,lx:x,ly:y,p:[],c:t==='rub'?'.':O.col,ph:(x+y)&1,st:state(),S0:S&&{...S},pen:T==='pen',f0:Array(NN).fill(0)};
 if(t==='sel'||t==='lasso'||t==='move'){if(S&&(inS(x,y)&&!O.add||t==='move')){lift();stk.mv=1;stk.sx=S.x;stk.sy=S.y;}else if(t==='move'){stk.mv=1;stk.Ls=(O.whole?E.L:[lay()]).map(l=>[l,l.g]);}else{if(O.add&&S)stk.f0=maskS();S=null;}}
 else{if(S){if(!inS(x,y)&&(t==='pen'||t==='rub'||t==='shade')){S=null;est('Unselected, so you can draw anywhere.');}else settle();}}
 stk.b=lay().g.slice();if(bt)est('Pen button: rubbing out.');step3(x,y);draw();};
ev.onpointermove=e=>{if(!E)return;if(e.pointerType==='pen'){tP=Date.now();/* pressed, but the tablet never said so, or cancelled the stroke: start one here */if(dn!==e.pointerId&&!stk&&(e.buttons&1||e.pressure>0)){ev.onpointerdown(e);return;}}
 if(pts.has(e.pointerId)){const p=xy(e);pts.set(e.pointerId,p);if(pin&&!pin.wait){const v=[...pts.values()];if(v.length<pin.n)return;const m=pin.n>1?[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2]:v[0],mv=Math.hypot(m[0]-pin.m[0],m[1]-pin.m[1]),dd=pin.n>1?Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]):0;
   if(!pin.go&&mv<9*dpr()&&Math.abs(dd-pin.d)<12*dpr())return;pin.go=1;clearTimeout(hold);if(tap)tap.ok=0;if(pin.n>1)Z=pin.z*dd/pin.d;clampV();const s=cellPx();CX=pin.u-(m[0]-VW/2)/s;CY=pin.v-(m[1]-VH/2)/s;clampV();draw();return;}if(pin)return;}
 if(stk&&stk.id===e.pointerId){const L=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const q of L.length?L:[e]){const [x,y]=cell(q);if(x!==stk.qx||y!==stk.qy){stk.qx=x;stk.qy=y;if(tap&&(x!==stk.x||y!==stk.y))tap.ok=0;step3(x,y);draw();}}return;}
 if(e.pointerType!=='touch'&&!stk){const [x,y]=cell(e),h=inG(x,y)?y*NW+x:-1;if(h!==hov){hov=h;draw();}}};
const up=e=>{if(!E)return;if(e.type!=='lostpointercapture'&&dn===e.pointerId)dn=-1;clearTimeout(hold);
 if(pts.delete(e.pointerId)&&!pts.size&&tap){const t=tap;tap=null;if(e.type==='pointerup'&&O.taps&&t.ok&&t.n>1&&Date.now()-t.t<320){pin=null;if(t.n===2)undo('un','re');else undo('re','un');return;}}
 if(pin){if(!pts.size)pin=null;else if(pin.n>1)pin={wait:1};return;}
 if(!stk||stk.id!==e.pointerId)return;if(e.type==='pointercancel'&&!stk.pen)drop0();else done();if(S&&!S.px&&S.w*S.h===1&&['sel','lasso'].includes(O.tool)&&!O.add)S=null;ui();draw();};
ev.onpointerup=ev.onpointercancel=ev.onlostpointercapture=up;ev.onpointerleave=()=>{if(hov>=0){hov=-1;draw();}};$('e').oncontextmenu=e=>e.preventDefault();
/* the browser must not take a pen stroke for a scroll */
for(const k of ['touchstart','touchmove'])ev.addEventListener(k,e=>{if(e.cancelable)e.preventDefault();},{passive:false});
ev.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.2:1/1.2,...xy(e));},{passive:false});
addEventListener('keydown',e=>{if(!E||$('d').open||$('o').open)return;const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey,no=()=>e.preventDefault();
 if(c&&k==='z'){no();e.shiftKey?undo('re','un'):undo('un','re');}else if(c&&k==='y'){no();undo('re','un');}else if(c&&k==='c'){no();copy(0);}else if(c&&k==='x'){no();copy(1);}else if(c&&k==='v'){no();paste();}
 if(c||e.altKey||e.target.type==='range')return;const t={b:'pen',e:'rub',g:'fill',i:'pick',d:'shade',l:'line',u:'box',o:'oval',s:'sel',q:'lasso',w:'wand',v:'move',h:'hand'}[k];if(t)setTool(t);else if(k==='x')setCol(O.c2);else if('1234'.includes(k)&&k){O.sz=+k;opts();ui();}else if(k==='m'){O.mx^=1;ui();draw();}else if(k==='escape'){S=null;ui();draw();}else if(k==='delete'||k==='backspace'){if(S)wipe();}else if(k.startsWith('arrow')){no();nudge(...{arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[k]);}});
const edReady=()=>{const w=[...Object.keys(P.n)].filter(c=>c!=='k'&&!P.x[c]&&!P.f[c]&&!RAMPS.some(r=>r.includes(c)));if(w.length)RAMPS.push(...(w.join('').match(/.{1,6}/g)||[]));};
window.claude?.hot?.snapshot?.(()=>({id:E?E.r.id:cur?cur.id:'',note:$('note').value,set:$('set').value,show:$('show').value,ed:!!E}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
