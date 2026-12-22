/* Kit for the 12 new backgrounds (22 Dec 2026). Loads after bg-kit.js (bnS, bnDisc, bnD, bnImg, bnPut, bnSpr, bnDrift, bnCloud), which loads after draw.js.
   bxCry draws one crystal into a cell map: base (x,y), h cells long, w cells half wide, lean cells across per cell up, dir -1 to hang down; P = [tip, light face, mid face, dark face].
   bxRock fills a rock mass between two edge functions with dithered shades; bxHal is a bgSky fx for dithered glows; bxSpk stamps a four point sparkle. */
const bxCry=(M,x,y,h,w,lean,P,dir=1)=>{for(let r=0;r<h;r++){const tp=h-r,hw=Math.max(0,Math.min(w,tp-1)),cx=x+Math.round(r*lean),j=y-r*dir;
  for(let i=-hw;i<=hw;i++){let col=hw===0?P[0]:i<-hw/3?P[1]:i>hw/3?P[3]:P[2];if(hw>=2&&i===-hw+1&&r>h*.25&&r<h*.7)col=P[0];if(tp<=w+1&&hw>0&&i===-hw)col=P[0];M.set((cx+i)+','+j,col);}}},
 bxRock=(M,i0,i1,top,bot,P,sd=0)=>{for(let i=i0;i<=i1;i++){const a=top(i),b=bot(i);for(let j=a;j<=b;j++){const e=j-a,n=hsh(i*1.7+j*3.1+sd);let col=e===0?P[0]:e===1?P[1]:n<.08?P[1]:n>.9?P[3]:bnD(i,j,.35)?P[2]:P[3];if(e>2&&hsh(Math.floor(i/3)*7.3+Math.floor(j/2)*2.9+sd)<.06)col=P[4];M.set(i+','+j,col);}}},
 bxHal=(L)=>(i,j)=>{for(let k=0;k<L.length;k++){const h=L[k],x=h[0],y=h[1],r=h[2];if(j-y>r||y-j>r||i-x>r*1.2||x-i>r*1.2)continue;const d=Math.hypot((i-x)/1.2,j-y);if(d<r&&bnD(i,j,(1-d/r)*(h[4]||.55)))return[.35,h[3]];}return 0;},
 bxSpk=(M,x,y,c1,c2,n=2)=>{M.set(x+','+y,c1);for(let k=1;k<=n;k++){const c=k===n?c2:c1;M.set((x+k)+','+y,c);M.set((x-k)+','+y,c);M.set(x+','+(y+k),c);M.set(x+','+(y-k),c);}};
