/* ---------- nbmap.js (art/maps, 19 Dec 2026): helpers for the five new bosses' maps (Maestro, Weaver, Grandmaster, Portrait, Sky Whale). Load after map-kit.js and the bosses' sprite files (nb-kit.js first).
 The new bosses are drawn on their maps from their own sprite parts (not captured from their jar scenes), posed by the map on whole cycles, so every loop is seamless by construction.
 NBM.comp(parts) puts baked parts ({cv,w,h,ax,ay}) at their anchors on one canvas, one boss cell to one pixel.
 NBM.shrink(c,r) redraws a composed boss smaller (r = 4/5, 2/3, 4/7...) for bosses too big to stand at their true size: each map cell takes the colour that covers most of it,
  dark outline cells win close votes so thin outlines survive, and the silhouette is outlined again in the sprite's own outline colour. Every pose is shrunk once and cached.
 NBM.fr(key,fn) caches one finished frame. NBM.spr(k,cv,x,y,o) makes the map sprite object (x,y the origin on the map). ---------- */
const NBM=(()=>{const C={},mem=(k,f)=>C[k]||(C[k]=f());
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c;};
/* parts: [baked, x, y] (x,y where the part's anchor goes, in cells from the boss origin); returns {cv,w,h,ox,oy}: the origin sits at (ox,oy) in the canvas */
function comp(parts){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of parts){if(!p||!p[0])continue;const[b,x,y]=p;x0=Math.min(x0,x+b.ax);y0=Math.min(y0,y+b.ay);x1=Math.max(x1,x+b.ax+b.w);y1=Math.max(y1,y+b.ay+b.h);}
 const c=mk(x1-x0,y1-y0),g=c.getContext('2d');g.imageSmoothingEnabled=false;for(const p of parts){if(!p||!p[0])continue;const[b,x,y,al]=p;if(al!=null)g.globalAlpha=al;g.drawImage(b.cv,x+b.ax-x0,y+b.ay-y0);g.globalAlpha=1;}return{cv:c,w:c.width,h:c.height,ox:-x0,oy:-y0};}
const lum=(r,g,b)=>r*.3+g*.59+b*.11;
function shrink(src,r,o={}){if(r>=.999)return src;const W=src.w,H=src.h,d=src.cv.getContext('2d').getImageData(0,0,W,H).data,w=Math.max(1,Math.round(W*r)),h=Math.max(1,Math.round(H*r)),out=mk(w,h),g=out.getContext('2d'),im=g.createImageData(w,h),D=im.data;
 /* the sprite's outline colour: the commonest colour on its silhouette edge */
 const op=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>127,ec={};let olk=o.ol,best=0;if(!olk){for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!op(x,y))continue;if(op(x+1,y)&&op(x-1,y)&&op(x,y+1)&&op(x,y-1))continue;const k=(y*W+x)*4,key=d[k]<<16|d[k+1]<<8|d[k+2];ec[key]=(ec[key]||0)+1;if(ec[key]>best){best=ec[key];olk=key;}}}
 else olk=parseInt(olk.slice(1),16);
 const s=1/r;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ax=i*s,bx=(i+1)*s,ay=j*s,by=(j+1)*s,V=new Map();let tr=0,tot=0;
  for(let y=Math.floor(ay);y<Math.ceil(by);y++)for(let x=Math.floor(ax);x<Math.ceil(bx);x++){if(x>=W||y>=H)continue;const wx=Math.min(bx,x+1)-Math.max(ax,x),wy=Math.min(by,y+1)-Math.max(ay,y),wt=wx*wy;if(wt<=0)continue;tot+=wt;const k=(y*W+x)*4;
   if(d[k+3]<128){tr+=wt;continue;}const key=d[k]<<16|d[k+1]<<8|d[k+2],dk=lum(d[k],d[k+1],d[k+2])<(o.dark||58)?(o.dw||1.45):1;V.set(key,(V.get(key)||0)+wt*dk);}
  if(tr>tot*.5||!V.size)continue;let bk=0,bv=-1;for(const[k,v]of V)if(v>bv){bv=v;bk=k;}const q=(j*w+i)*4;D[q]=bk>>16&255;D[q+1]=bk>>8&255;D[q+2]=bk&255;D[q+3]=255;}
 /* the silhouette outlined again */
 if(olk!=null&&o.reol!==0){const A=new Uint8Array(w*h);for(let p=0;p<w*h;p++)A[p]=D[p*4+3]?1:0;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=j*w+i;if(!A[p])continue;let e=false;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const I=i+dx,J=j+dy;if(I<0||J<0||I>=w||J>=h||!A[J*w+I]){e=true;break;}}
   if(e){D[p*4]=olk>>16&255;D[p*4+1]=olk>>8&255;D[p*4+2]=olk&255;}}}
 g.putImageData(im,0,0);return{cv:out,w,h,ox:Math.round(src.ox*r),oy:Math.round(src.oy*r)};}
/* a map sprite: c is {cv,w,h,ox,oy}, (x,y) the boss origin on the map */
const spr=(k,c,x,y,o={})=>Object.assign({k,x:Math.round(x-c.ox),y:Math.round(y-c.oy),w:c.w,h:c.h,cv:c.cv},o);
/* a sprite whose part below the map line clip(x) is cut away (rising out of a sea, a pit, a cloud bank): dy cells still hidden */
function clipS(s,clip,key){const c=mem('cl|'+key,()=>mk(s.w,s.h)),x=c.getContext('2d');x.clearRect(0,0,s.w,s.h);x.drawImage(s.cv,0,0);for(let i=0;i<s.w;i++){const L=Math.round(clip(s.x+i))-s.y;if(L<s.h)x.clearRect(i,Math.max(0,L),1,s.h);}return Object.assign({},s,{cv:c});}
return{mem,mk,comp,shrink,spr,clipS,fr:mem};})();
