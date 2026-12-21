/* Shared kit for the redrawn backgrounds (18 Dec 2026). Loads after draw.js, which holds bgCel, bgSky, bgPx, bgSp, bgLay, bgClump, BY4, hsh, RMO and BGF.
   Every scene is pixel art on the same grid as Treehouse, Thunderhead and Babylon: Q game px a cell, j counts cells down from the line (negative is up), ix(f) is the column at a share of the width.
   bnS stamps a drawn sprite into a cell map, bnDisc fills a disc, bnD is the ordered dither test, bnImg caches a cell map as an image at the current cell size, bnPut draws one on the grid. */
const bnS=(M,i,j,rows,pal,fl)=>{const w=rows[0].length;rows.forEach((r,y)=>{for(let x=0;x<w;x++){const ch=r[fl?w-1-x:x];if(ch!=='.'&&pal[ch])M.set((i+x)+','+(j+y),pal[ch]);}});},
 bnDisc=(M,cx,cy,r,f)=>{const R=Math.ceil(r);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.hypot(i,j);if(d<=r+.25){const col=f(i,j,d);if(col)M.set((cx+i)+','+(cy+j),col);}}},
 bnD=(i,j,f)=>BY4[(i&3)*4+(j&3)]/16<f,
 BNI={},
 bnImg=(id,Q,fn)=>{const k=id+'|'+Q;let e=BNI[k];if(!e){const M=new Map();fn(M);let a=1e9,b=-1e9,p=1e9,q=-1e9;for(const key of M.keys()){const s=key.indexOf(','),i=+key.slice(0,s),j=+key.slice(s+1);if(i<a)a=i;if(i>b)b=i;if(j<p)p=j;if(j>q)q=j;}
  const cv=document.createElement('canvas');cv.width=Math.max(1,(b-a+1)*Q);cv.height=Math.max(1,(q-p+1)*Q);const g=cv.getContext('2d');for(const[key,col]of M){const s=key.indexOf(',');g.fillStyle=col;g.fillRect((+key.slice(0,s)-a)*Q,(+key.slice(s+1)-p)*Q,Q,Q);}e=BNI[k]={cv,a,p};}return e;},
 bnPut=(c,G,e,i,j)=>c.drawImage(e.cv,G.X0+(i+e.a)*G.Q,G.L0+(j+e.p)*G.Q),
 /* a drifting thing: its column after t seconds at v cells a second, wrapping over a span wide enough that it leaves and enters off screen (a third of the width past each side) */
 bnDrift=(G,t,v,ph,w,lo=-.7,hi=1.7)=>{const a=G.ix(lo),sp=G.ix(hi)-a+w;return a+(((Math.floor(t*v+ph*sp))%sp)+sp)%sp-w;};
/* a pixel cumulus: bumps of radius r on a flat base w cells long, lit from lx (-1 left, 1 right) and from above; P = [rim, light, body, shade, base]. No outline: it sits in the sky */
const bnCloud=(M,w,sd,P,lx=-1)=>{const B=new Set(),n=Math.max(2,Math.round(w/7));for(let k=0;k<n;k++){const r=2.5+hsh(sd+k*3.1)*3.2*(1-Math.abs(k-(n-1)/2)/n*1.2),cx=Math.round((k+.5)*w/n+(hsh(sd+k)-.5)*2),cy=-Math.round(r*.55);
  for(let j=-Math.ceil(r);j<=Math.ceil(r);j++)for(let i=-Math.ceil(r)-1;i<=Math.ceil(r)+1;i++)if(Math.hypot(i/1.25,j)<=r&&cy+j<=0)B.add((cx+i)+','+(cy+j));}
 for(let i=1;i<w-1;i++)B.add(i+',0');
 for(const k of B){const s=k.indexOf(','),i=+k.slice(0,s),j=+k.slice(s+1),up=!B.has(i+','+(j-1)),up2=!B.has(i+','+(j-2)),dn=!B.has(i+','+(j+1)),side=lx<0?!B.has((i-1)+','+j):!B.has((i+1)+','+j),dside=lx<0?!B.has((i+1)+','+j):!B.has((i-1)+','+j);
  M.set(k,dn?P[4]:up?(side?P[0]:P[1]):(up2||side)?P[1]:j>=-1?P[3]:dside?P[3]:bnD(i,j,.5)&&!B.has(i+','+(j+2))?P[3]:P[2]);}};

/* a drawn sprite, cached as an image per id, cell size and facing: the live layers call this in place of bgSp so a frame costs one drawImage a sprite */
const bnSpr=(c,G,id,i,j,rows,pal,fl)=>bnPut(c,G,bnImg(id+(fl?'f':''),G.Q,M=>bnS(M,0,0,rows,pal,fl)),i,j);
