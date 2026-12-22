/* Overripe profile art kit (22 Dec 2026). PFA: small helpers the pictures (pictures.js) and frames (frames.js) draw with.
   Paste it once above AVD / FMD when wiring in (NOTES.md). Everything here is plain math: no canvas, no game globals.
   A surface S(W,H) collects cells in a Map, later parts paint over earlier ones, out(px) hands every cell to the game's px(x,y,colour). */
const PFA={
 K:'#2a1a3a',TAU:Math.PI*2,
 h:(a,b)=>{const v=Math.sin(a*91.3+b*217.9)*43758.5453;return v-Math.floor(v);},
 /* signed distances (negative inside), x and y are cell centres */
 circ:(cx,cy,r)=>(x,y)=>Math.hypot(x-cx,y-cy)-r,
 ell:(cx,cy,rx,ry)=>(x,y)=>(Math.hypot((x-cx)/rx,(y-cy)/ry)-1)*Math.min(rx,ry),
 box:(cx,cy,hw,hh,rr=0)=>(x,y)=>{const qx=Math.abs(x-cx)-hw+rr,qy=Math.abs(y-cy)-hh+rr;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-rr;},
 seg:(ax,ay,bx,by,r)=>(x,y)=>{const px=x-ax,py=y-ay,dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-dx*t,py-dy*t)-r;},
 poly:P=>(x,y)=>{let d=1e9,s=1;for(let i=0,j=P.length-1;i<P.length;j=i++){const[ax,ay]=P[j],[bx,by]=P[i],ex=bx-ax,ey=by-ay,wx=x-ax,wy=y-ay,t=Math.max(0,Math.min(1,(wx*ex+wy*ey)/(ex*ex+ey*ey))),qx=wx-ex*t,qy=wy-ey*t;d=Math.min(d,qx*qx+qy*qy);
   if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)s=-s;}return s*Math.sqrt(d);},
 U:(...F)=>(x,y)=>Math.min(...F.map(f=>f(x,y))),
 I:(...F)=>(x,y)=>Math.max(...F.map(f=>f(x,y))),
 D:(a,b)=>(x,y)=>Math.max(a(x,y),-b(x,y)),
 /* a shape turned by angle a round (cx,cy) */
 rot:(f,cx,cy,a)=>(x,y)=>{const c=Math.cos(-a),s=Math.sin(-a),dx=x-cx,dy=y-cy;return f(cx+dx*c-dy*s,cy+dx*s+dy*c);},
 move:(f,ox,oy)=>(x,y)=>f(x-ox,y-oy),
 /* a surface: W x H cells */
 S(W,H=W){const M=new Map(),L=[-.55,-.68,.48],ln=Math.hypot(...L),Ln=L.map(v=>v/ln),TH={2:[.5],3:[.74,.4],4:[.82,.6,.33],5:[.9,.74,.44,.24],6:[.93,.8,.64,.45,.25]};
  const o={W,H,M,
   p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H&&c)M.set(x+','+y,c);},
   g(x,y){return M.get(Math.round(x)+','+Math.round(y));},
   e(x,y){M.delete(Math.round(x)+','+Math.round(y));},
   /* the cells inside a shape */
   cells(sd){const C=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(sd(x+.5,y+.5)<0)C.push([x,y]);return C;},
   /* fill a shape with a ramp (light to dark), shaded from the upper left by its own bulge.
      q: ol outline colour (default K, 0 none), r bulge depth in cells (default 3), sph [cx,cy,r] a true sphere, flat one colour (index), lift shifts the light (+ brighter), dith dithers band edges, clip a shape it stays inside, ix(x,y) picks the ramp index itself (null: shade as usual) */
   fill(sd,R,q={}){const C=this.cells(q.clip?PFA.I(sd,q.clip):sd),inS=new Set(C.map(([x,y])=>x+','+y)),ol=q.ol===undefined?PFA.K:q.ol,r=q.r||3;
    if(ol)for(const[x,y]of C)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!inS.has((x+a)+','+(y+b)))this.p(x+a,y+b,ol);
    const hf=(x,y)=>{const v=-sd(x,y);return v<=0?0:Math.min(1,Math.sqrt(v/r));},T=TH[R.length]||TH[5];
    for(const[x,y]of C){let c;const ix=q.ix&&q.ix(x+.5,y+.5);if(ix!=null&&ix!==false)c=R[Math.max(0,Math.min(R.length-1,ix))];else if(q.flat!=null)c=R[q.flat];else{let n;
      if(q.sph){const[cx,cy,rr]=q.sph,dx=(x+.5-cx)/rr,dy=(y+.5-cy)/rr,z=Math.sqrt(Math.max(0,1-dx*dx-dy*dy));n=[dx,dy,z];}
      else{const k=1.6,gx=hf(x+1.5,y+.5)-hf(x-.5,y+.5),gy=hf(x+.5,y+1.5)-hf(x+.5,y-.5);n=[-gx*k,-gy*k,1];}
      const nl=Math.hypot(...n);let l=(n[0]*Ln[0]+n[1]*Ln[1]+n[2]*Ln[2])/nl+(q.lift||0);if(q.dith)l+=((x+y)&1?.035:-.035);
      let i=0;while(i<T.length&&l<T[i])i++;c=R[Math.min(i,R.length-1)];}
     this.p(x,y,c);}
    return C;},
   /* a one-cell line */
   line(x0,y0,x1,y1,c){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){this.p(x0,y0,c);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}},
   /* a letter grid at x,y: '.' skips, other letters through the palette P */
   grid(G,x,y,P){G.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')this.p(x+i,y+j,P[r[i]]||r[i]);});},
   /* a four-point twinkle: v 0 to 3 (3 = biggest) */
   twk(x,y,v,c1='#ffffff',c2='#ffd43b'){if(v<=0)return;this.p(x,y,c1);if(v>1)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])this.p(x+a,y+b,c2);if(v>2)for(const[a,b]of[[2,0],[-2,0],[0,2],[0,-2]])this.p(x+a,y+b,c2);},
   /* outline every empty cell next to a filled one (for art on no background) */
   olAll(c=PFA.K){const add=[];for(const k of M.keys()){const[x,y]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x2=x+a,y2=y+b;if(x2>=0&&y2>=0&&x2<W&&y2<H&&!M.has(x2+','+y2))add.push([x2,y2]);}}for(const[x,y]of add)this.p(x,y,c);},
   out(px){for(const[k,c]of M){const[x,y]=k.split(',').map(Number);px(x,y,c);}}};
  return o;},
 /* ramps, light to dark */
 R:{
  gold:['#fff8d0','#ffe066','#ffc61a','#e09600','#9a5c00'],silver:['#ffffff','#e4e8f0','#b8bfcc','#7d8696','#4a5060'],
  red:['#ffb3b8','#ff5a64','#e63946','#a3202c','#5e0f1a'],pink:['#ffe0ea','#ffb3c8','#ff8fab','#e0607f','#9a3050'],
  orange:['#ffe0a8','#ffb347','#fb8500','#c25400','#7a3000'],yellow:['#fffbe0','#fff07a','#ffd43b','#e0a800','#8a6200'],
  green:['#e8ffb0','#b6e36a','#7bc950','#38862a','#1d4d1a'],teal:['#d8fff8','#86e3d6','#35c2b4','#1d7d74','#0f4a46'],
  blue:['#e0f6ff','#9fe0ff','#4cc9f0','#1f7fb0','#0f4a70'],purple:['#efe0ff','#d2b4ff','#b388eb','#6b3fb0','#3a1f66'],
  wood:['#f6d7a6','#e0a868','#a9713a','#6e4420','#3e2410'],cream:['#ffffff','#fff8ea','#fff2d8','#e9d6b4','#b8a07c'],
  stone:['#e8e4ee','#c9c3d4','#8f8a99','#5f5a6b','#3a3644'],iron:['#9a95a8','#6b6578','#46415a','#2c2838','#17141f'],
  brown:['#e8c49a','#c48a52','#8a5a2e','#5a3618','#331d0c'],flesh:['#fff1e0','#ffd8b0','#f0b080','#c07848','#7a4224']}
};
