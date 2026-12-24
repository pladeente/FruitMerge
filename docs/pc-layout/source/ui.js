/* Overripe PC layout, drawn in cells. One cell = floor(window height / 256) screen pixels, so the art stays crisp */
var U={},K1='#1a1028',RG1='#57447a',PL='#2f1e47',WL='#1a1028',BR='#f4bb4a',CR='#fff2d8',MU='#c9b8dc',TE='#35c2b4',CO='#f0705f',CY='#4cc9f0',PK='#ff4d8d',GO='#ffd43b';
var RCOL=['#8f8a99','#35c2b4','#f4bb4a','#ff4d8d','#ffd43b','#e63946','#b388eb'],RTX=['#fff2d8','#5fe0d2','#f4bb4a','#ff7fb0','#ffd43b','#ff5d6a','#c9a6ff'];
function uiB(c,w,h){const s=h>=768?Math.floor(h/256):Math.floor(h/128)/2;U={c,s,pw:w,ph:h,W:w/s,H:h/s};c.setTransform(s,0,0,s,0,0);c.imageSmoothingEnabled=false;c.globalAlpha=1;}
function bx(x,y,w,h,col){U.c.fillStyle=col;U.c.fillRect(x,y,w,h);}
/* a box with stepped corners, r cells */
function sb(x,y,w,h,col,r=2){const c=U.c;c.fillStyle=col;if(r<=0)return c.fillRect(x,y,w,h);if(r===1){c.fillRect(x+1,y,w-2,h);c.fillRect(x,y+1,w,h-2);return;}
 c.fillRect(x+3,y,w-6,h);c.fillRect(x+1,y+1,w-2,h-2);c.fillRect(x,y+3,w,h-6);}
function pan(x,y,w,h,o={}){const r=o.r??2;if(o.sh!==0){U.c.globalAlpha=.35;sb(x+1,y+2,w,h,'#120a1f',r);U.c.globalAlpha=1;}sb(x,y,w,h,K1,r);sb(x+1,y+1,w-2,h-2,o.ring||RG1,r);sb(x+2,y+2,w-4,h-4,o.fill||PL,r?1:0);if(o.hd){bx(x+3,y+2,w-6,o.hd,o.hc||'#3a2a56');bx(x+2,y+3,w-4,o.hd-1,o.hc||'#3a2a56');bx(x+2,y+2+o.hd,w-4,1,K1);}}
function well(x,y,w,h,col=WL,ring){sb(x,y,w,h,ring||'#120a1f',1);sb(x+1,y+1,w-2,h-2,col,0);}
function fnt(z){U.c.font=`400 ${z}px "Jersey 15"`;}
function tw(t,z){fnt(z);return U.c.measureText(t).width;}
/* text: y is the baseline */
function tx(t,x,y,z,col=CR,al='left',ol){fnt(z);const c=U.c;t=String(t);if(al!=='left'){const w=c.measureText(t).width;x-=al==='center'?w/2:w;}x=Math.round(x*U.s)/U.s;c.textAlign='left';c.textBaseline='alphabetic';if(ol){c.fillStyle=ol;const q=z>12?1:.75;for(const[a,b]of[[-q,0],[q,0],[0,-q],[0,q],[-q,-q],[q,q],[-q,q],[q,-q],[0,q*2]])c.fillText(t,x+a,y+b);}c.fillStyle=col;c.fillText(t,x,y);return x+c.measureText(t).width;}
function fitZ(t,z,w){const q=tw(t,z);return q>w?z*w/q:z;}
function icn2(id){return icn(id);}
function ico(k,x,y,z=1){const m=/^fr(\d+)$/.exec(k);if(m){fru(+m[1],x+6*z,y+6*z,5.6*z);return;}const v=pxC(icn2(k));if(!v){console.error('no icon',k);return;}U.c.imageSmoothingEnabled=false;U.c.drawImage(v,Math.round(x),Math.round(y),12*z,12*z);}
function fru(l,x,y,r,a=0){const c=U.c;c.save();c.imageSmoothingEnabled=false;c.translate(x,y);c.rotate(a);const q=ARW[l];/* own size in whole cells when it is close */drawFruit(c,0,0,r,l);c.restore();}
/* item tile: z = icon scale */
function til(id,x,y,o={}){const z=o.z||1,n=12*z+4,r=o.r??0,col=o.col||RCOL[r];if(o.e){sb(x,y,n,n,'#ffffff14',1);sb(x+1,y+1,n-2,n-2,'#241636',1);return n;}
 sb(x,y,n,n,K1,1);sb(x+.5,y+.5,n-1,n-1,col,1);bx(x+1.5,y+1.5,n-3,n-3,o.bg||(r===5?'#3b2650':'#f1e2c6'));ico(id,x+2,y+2,z);
 if(o.n)cnt2(o.n,x+n,y+n);if(o.hl)ring(x-2,y-2,n+4,n+4);return n;}
function cnt2(t,x,y){const w=Math.max(8,tw(t,7)+3);sb(x-w+2,y-6,w,8,K1,1);tx(t,x+2-w/2,y,7,GO,'center');}
/* the focus ring: cyan corner brackets, one cell off the thing it marks */
function ring(x,y,w,h,col=CY){const c=U.c;for(const[k,q]of[[K1,1],[col,0]]){const L=Math.min(8,Math.floor(Math.min(w,h)/3));c.fillStyle=k;const a=x-q,b=y-q,W=w+2*q,H=h+2*q,t=2+(q?2:0);
 for(const[X,Y,sx,sy]of[[a,b,1,1],[a+W,b,-1,1],[a,b+H,1,-1],[a+W,b+H,-1,-1]]){c.fillRect(sx>0?X:X-L-q*2,sy>0?Y:Y-t,L+q*2,t);c.fillRect(sx>0?X:X-t,sy>0?Y:Y-L-q*2,t,L+q*2);}}}
function keycap(k,x,y,o={}){const z=7,w=/[↑↓←→]/.test(k)?10:Math.max(10,Math.ceil(tw(k,z))+6),h=11;sb(x,y,w,h+1,K1,1);sb(x+1,y+1,w-2,h-1,'#b08f68',0);sb(x+1,y+1,w-2,h-3,o.on?CY:CR,0);bx(x+1,y+1,w-2,1,'#ffffff');const A={'↑':['.....','..k..','.kkk.','kkkkk','.....'],'↓':['.....','kkkkk','.kkk.','..k..','.....'],'←':['...k.','..kk.','.kkk.','..kk.','...k.'],'→':['.k...','.kk..','.kkk.','.kk..','.k...']}[k];if(A)A.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='k')bx(x+2.5+i,y+2.5+j,1,1,'#2a1a3a');}));else tx(k,x+w/2,y+8,z,'#2a1a3a','center');return w;}
function pad(k,x,y){const C={A:'#7bc950',B:'#f0705f',X:'#4cc9f0',Y:'#ffd43b'}[k],c=U.c;if(C){sb(x,y,11,11,K1,2);sb(x+1,y+1,9,9,C,2);tx(k,x+5.7,y+8.2,8,'#1b1029','center');return 11;}
 if(k==='LS'||k==='D'){sb(x,y,11,11,K1,2);sb(x+1,y+1,9,9,'#5a4a70',2);if(k==='LS'){sb(x+3,y+3,5,5,CR,1);}else{bx(x+4.5,y+2,2,7,CR);bx(x+2,y+4.5,7,2,CR);}return 11;}
 if(k==='menu'||k==='view'){sb(x,y,13,11,K1,2);sb(x+1,y+1,11,9,'#5a4a70',2);if(k==='menu')for(const q of[3,5,7])bx(x+4,y+q,5,1,CR);else{bx(x+3,y+3,5,4,CR);bx(x+5,y+5,5,4,'#5a4a70');bx(x+6,y+5,4,3,CR);}return 13;}
 const w=Math.ceil(tw(k,7))+6;sb(x,y,w,11,K1,2);sb(x+1,y+1,w-2,9,'#5a4a70',1);tx(k,x+w/2,y+8,7,CR,'center');return w;}
/* a row of prompts: [[keys],label] ; al right = laid out from the right */
function prompts(L,x,y,al,deck){const z=7,ws=L.map(([k,t])=>k.reduce((a,q)=>a+(deck?({A:11,B:11,X:11,Y:11,LS:11,D:11,menu:13,view:13}[q]||Math.ceil(tw(q,7))+6):/[↑↓←→]/.test(q)?10:Math.max(10,Math.ceil(tw(q,7))+6))+1,0)+2+tw(t,z)+8);let X=al==='right'?x-ws.reduce((a,b)=>a+b,0)+8:x;const w=ws.reduce((a,b)=>a+b,0);
 U.c.globalAlpha=.82;sb(X-4,y-2.5,w,16,'#1a1028',2);U.c.globalAlpha=1;L.forEach(([k,t],i)=>{let q=X;for(const s of k)q+=(deck?pad(s,q,y):keycap(s,q,y))+1;tx(t,q+2,y+8.4,z,CR);X+=ws[i];});}
const BTI={};
function btn(t,x,y,w,h,col='#f4bb4a',o={}){const rgb=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),pal=pxPal(rgb),st=o.dn?'dn':'up',T=PXBT[st],hc=h,g=pxG(w,hc+2),cl={K:PXK,H:pal[0],L:pal[1],M:pal[2],D:pal[3],B:pal[4]};
 for(let j=0;j<hc+2;j++){let s;const R=(l,m,r)=>l+m.repeat(Math.max(0,w-8))+r;if(j<3)s=R(T.t[j],T.t[j][3],T.tr[j]);else if(j>=hc-1){const i=j-(hc-1);s=R(T.b[i],T.b[i][3],T.br[i]);}else s=R(T.m,'M',T.mr);for(let i=0;i<w;i++)if(s[i]&&s[i]!=='.')g[j][i]=cl[s[i]];}
 const id=[col,w,h,st].join();const v=BTI[id]||(BTI[id]=pxPaint(g));U.c.globalAlpha=o.off?.45:1;U.c.drawImage(v,Math.round(x),Math.round(y));const z=o.z||9,dk=o.tc||(rgb[0]*.3+rgb[1]*.6+rgb[2]*.1>110?'#1f1430':CR);
 let W=tw(t,z)+(o.coin!=null?11+tw(o.coin,z):0)+(o.ic?15:0),X=x+w/2-W/2+(o.dx||0),Y=y+h/2+z*.3+.4;if(o.ic){ico(o.ic,X,y+h/2-6);X+=15;}X=tx(t,X,Y,z,dk);if(o.coin!=null){coin(X+2,y+h/2-4);tx(o.coin,X+11,Y,z,dk);}U.c.globalAlpha=1;if(o.hl)ring(x-2,y-2,w+4,h+6);}
function coin(x,y,z=8){const v=pxC('coin');U.c.drawImage(v,x,y,z,z);}
/* the game's own HTML item text, with its keyword colours, wrapped */
function rich(h,x,y,w,z,col=CR,lh=z*1.02,dry){const T=[];let k=[col];for(const p of String(h).replace(/<br>/g,' \n ').split(/(<[^>]+>)/)){if(!p)continue;if(p[0]==='<'){if(p[1]==='/')k.length>1&&k.pop();else{const m=/--k:(#\w+)/.exec(p);k.push(m?m[1]:/^<b/.test(p)?BR:k[k.length-1]);}continue;}const t=p.replace(/&amp;/g,'&');for(const wd of t.split(/( |\n)/))if(wd)T.push([wd,k[k.length-1]]);}
 /* glue pieces with no space between */const Ws=[];let cur=[];for(const[t,c]of T){if(t===' '||t==='\n'){if(cur.length)Ws.push(cur);cur=[];if(t==='\n')Ws.push('\n');}else cur.push([t,c]);}if(cur.length)Ws.push(cur);
 let X=x,Y=y;const sp=tw(' ',z);for(const q of Ws){if(q==='\n'){X=x;Y+=lh;continue;}const W=q.reduce((a,[t])=>a+tw(t,z),0);if(X>x&&X+W>x+w){X=x;Y+=lh;}for(const[t,c]of q){if(!dry)tx(t,X,Y,z,c);X+=tw(t,z);}X+=sp;}return Y;}
function chp(t,x,y,bg,fg,z=6){const w=tw(t,z)+5;sb(x,y,w,8,bg,1);tx(t,x+2.5,y+6.1,z,fg);return w;}
const CHB=[['#4a3b61','#c9b8dc'],['#1f5f62','#8ff0e6'],['#6b4d2a','#ffd27a'],['#7a2850','#ffc0d8'],['#8a6a10','#fff3b0'],['#4a0b1a','#ff7b84'],['#4b3478','#dcc7ff']];
/* hover card: what an item is, its text, and what a click does. ax = the thing it points at */
function card(o){const w=o.w||112,z=7.5,ty=o.txt?rich(o.txt,0,0,w-14,z,CR,8,1):0,h=30+(o.txt?ty+8:0)+(o.ex?o.ex.length*9+3:0)+(o.act?17:4);let x=o.x,y=Math.max(4,Math.min(U.H-h-5,o.y));
 pan(x,y,w,h,{fill:'#241636',ring:o.ring||CY});if(o.arr){const ay=Math.max(y+8,Math.min(y+h-12,o.ay??y+14));const d=o.arr==='l'?-1:1,ex=d<0?x:x+w;for(let i=0;i<4;i++){bx(d<0?ex-i-1:ex+i,ay-4+i,1,9-2*i,K1);if(i<3)bx(d<0?ex-i:ex+i-1,ay-3+i,1,7-2*i,o.ring||CY);}}
 const t0=til(o.id,x+6,y+6,{r:o.r,col:o.col});tx(o.n,x+27,y+13,fitZ(o.n,10,w-33),RTX[o.r]||CR);let q=x+27;for(const[t,b,f]of o.chips||[])q+=chp(t,q,y+15.5,b,f)+2;let Y=y+33;if(o.txt){rich(o.txt,x+7,Y,w-14,z,CR,8);Y+=ty+10;}
 for(const[a,b,c]of o.ex||[]){tx(a,x+7,Y,7,MU);tx(b,x+w-7,Y,7,c||CR,'right');Y+=9;}
 if(o.act){bx(x+3,y+h-17,w-6,1,RG1);let X=x+6;for(const[k,t]of o.act){X+=(U.deck?pad(k,X,y+h-14):keycap(k,X,y+h-14))+2;X=tx(t,X,y+h-5.6,7,CR)+7;}}return h;}
const fmt=n=>Math.round(n).toLocaleString('en-AU');
/* the live jar: the real game view, centred, its scene running to both window edges */
const cellPx=()=>Math.max(3,Math.round(U.ph/216)),worldH=()=>U.ph*.94*4/cellPx();
function world(ox=0){const c=U.c,H=G.H,k=U.ph/H,x0=(U.pw-G.W*k)/2+ox,SS=RUN.cfg&&RUN.cfg.boss?3:1;window.PX0=-x0/k;window.PX1=(U.pw-x0)/k;let v=null,x=c;if(SS>1){v=document.createElement('canvas');v.width=U.pw*SS;v.height=U.ph*SS;x=v.getContext('2d');}
 x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle='#120a1f';x.fillRect(0,0,U.pw*SS,U.ph*SS);x.setTransform(k*SS,0,0,k*SS,x0*SS,0);x.globalAlpha=1;G.g.draw(x,0);x.restore();if(v){c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(v,0,0,U.pw,U.ph);c.restore();}c.globalAlpha=1;c.imageSmoothingEnabled=false;}
/* the backdrop alone, no jar */
function sky(ox=0,ly=520,t=3.2){const c=U.c,k=U.ph/800;c.save();c.setTransform(k,0,0,k,(U.pw-480*k)/2+ox*U.pw,0);drawBg(c,480,800,t,ly,1.2);c.restore();c.globalAlpha=1;c.imageSmoothingEnabled=false;}
