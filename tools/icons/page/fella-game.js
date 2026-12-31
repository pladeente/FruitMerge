/* made by tools/icons/fella.js out of fellas-art.js: how the game colours a Fella and draws its glow. Never edit by hand */
const FG=(()=>{const FK="#2a1a3a",EW="#fffffe";
/* ==== the colours: 0 normal, 1 gold, 2 cursed, 3 Fusion, 4 Fusion II. A colour maps each cell by how light it is, so the drawing keeps its shades; the eyes stay white, or glow green on a cursed one ==== */
const FLK=['Normal','Gold','Cursed','Fusion','Fusion II'],FLKC=['#fff2d8','#ffd43b','#c98cff','#ff7fb0','#5fe0d2'],
 FLR={gold:['#6a3a08','#b8740f','#eaa81e','#ffd84a','#fff6b8'],cur:['#3f1d6b','#5a2c94','#7a42c4','#a56cf0','#dcbcff'],pk:['#5e1038','#a81f63','#e8468f','#ff8dbd','#ffd9e8'],tl:['#0b3a40','#13707a','#2bb3b0','#6fe6d6','#d2fff4']},FLRB=['#ff4d6d','#ff9a3d','#ffd84a','#6fdc5a','#3fc0f0','#8a6bff','#e86bff'],
 flHx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),flLm=h=>{const[r,g,b]=flHx(h);return r*.3+g*.59+b*.11;},flMx=(a,b,t)=>{const x=flHx(a),y=flHx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');};
/* f a Fella of FLA, p its pose, k its colour, t the step of a Fusion II's moving bands (0 to 6) */
function flMap0(f,p,k,t=0){const m=f.mk(p);if(!k)return m;const g=(i,j)=>m.get(i+','+j),B=f.ey,wide=B&&B[2]>=0||f.id==='wlog',ks=[...m.values()].filter(c=>c!==FK&&c!==EW).map(flLm).sort((a,b)=>a-b),lo=ks[Math.floor(ks.length*.04)],hi=ks[Math.floor(ks.length*.96)],o=new Map(),D=f.h?2:1;
 for(const[q,c]of m){const[i,j]=q.split(',').map(Number);if(c===FK){o.set(q,c);continue;}if(c===EW||B&&(c==='#ffffff'||c==='#fff6e6')&&j>=B[0]-1&&j<=B[1]+1&&i>=B[2]&&(wide||g(i-1,j)===FK||g(i+1,j)===FK)){o.set(q,k===2?'#9dff4a':'#ffffff');continue;}
  const s=Math.max(0,Math.min(4,Math.round((flLm(c)-lo)/(hi-lo||1)*4)));if(k<3)o.set(q,FLR[k===1?'gold':'cur'][s]);else if(k===3)o.set(q,FLR[i*1.2+j*.5<-3*D?'pk':'tl'][s]);else{const b=FLRB[((Math.floor((i+j)/(3*D))-t)%7+7)%7];o.set(q,s<2?flMx(b,'#2a1040',.6-.25*s):s>2?flMx(b,'#ffffff',(s-2)*.3):b);}}return o;}
/* the dark line round it: every Fella has one, in every colour (v1.298, the user: "some don't have them"). Duet's bring their own (ln), the others get it here: a cell beside every edge cell that is not dark already, under the feet too */
function flLine(m){const o=new Map();for(const[q,c]of m){if(c===FK)continue;const[x,y]=q.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const r=(x+a)+','+(y+b);if(!m.has(r))o.set(r,FK);}}for(const[q,c]of m)o.set(q,c);return o;}
const flMap=(f,p,k,t)=>{const m=flMap0(f,p,k,t);return f.ln?m:flLine(m);};
/* ==== the glow of the rare colours (the user, 31 Dec): flat rings of light round the drawing, on whole cells, dimmer outwards, that breathe. t counts eighths of a second; it comes round every FLT steps. The rings are kept a drawing (FLGC): only the colours move ==== */
const FLT=28,FLGC=new Map(),FLGA=['','cc','80','40'],FLGK=[null,['#ffd84a','#ffb020','#e07c10'],['#9dff4a','#8a4ad8','#6a30b4'],0,0];
/* numbers in a flat field, and only from the cells at the edge: the nearest one is always there (v1.298: 10 times quicker for the finer ones) */
function flRing(m,D){const R=5*D,A=[];let a=1e3,b=-1e3,c=1e3,e=-1e3;for(const q of m.keys()){const k=q.indexOf(','),x=+q.slice(0,k),y=+q.slice(k+1);A.push(x,y);a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);e=Math.max(e,y);}
 a-=R;c-=R;const w=b+R-a+1,h=e+R-c+1,F=new Float32Array(w*h).fill(99),K=[],o=[];for(let x=-R;x<=R;x++)for(let y=-R;y<=R;y++){const r=Math.hypot(x,y)/D;if(r<=4.7)K.push([x,y,r]);}for(let n=0;n<A.length;n+=2)F[(A[n+1]-c)*w+A[n]-a]=-1;
 for(let n=0;n<A.length;n+=2){const x=A[n]-a,y=A[n+1]-c,p=y*w+x;if(F[p-1]<0&&F[p+1]<0&&F[p-w]<0&&F[p+w]<0)continue;for(const[u,v,r]of K){const q=p+v*w+u;if(F[q]>r)F[q]=r;}}
 for(let y=0;y<h&&y+c<0;y++)for(let x=0;x<w;x++){const r=F[y*w+x];if(r>=0&&r<9)o.push([x+a,y+c,r]);}return o;}
function flGlow(m,k,t,put,D=1,key){if(!k)return;let L=key&&FLGC.get(key);if(!L){L=flRing(m,D);if(key)FLGC.set(key,L);}const g=[0,.25,.5,.5,.25,0,-.2][Math.floor(t/4)%7];
 for(const[i,j,r]of L){if(r<=1){put(i,j,FK);continue;}const n=r<=2.1+g*.5?1:r<=3.1+g?2:r<=4.1+g?3:0;if(!n)continue;put(i,j,(k<3?FLGK[k][n-1]:k===3?(i*1.2+j*.5<-3*D?['#ff8dbd','#e8468f','#c02c74']:['#6fe6d6','#2bb3b0','#1c8c92'])[n-1]:FLRB[((Math.floor((Math.atan2(j+8*D,i)/Math.PI+1)*3.5)+Math.floor(t/4))%7+7)%7])+FLGA[n]);}}
/* over it: glints on gold and Fusion II, wisps that rise off a cursed one, sparks that jump between the halves of a Fusion */
function flBits(b,k,t,put,D=1){if(!k)return;const[x0,x1,y0,y1]=b,w=x1-x0+1,h=y1-y0+1,P=(x,y,c)=>{for(let a=0;a<D;a++)for(let e=0;e<D;e++)put(Math.round(x)*D+a,Math.round(y)*D+e,c);},X0=x0/D,Y0=y0/D,WW=w/D,HH=h/D;
 if(k===1||k===4)for(let n=0;n<3;n++){const s=(t+n*9)%FLT;if(s>5)continue;const x=X0+[.16,.86,.6][n]*WW,y=Y0+[.22,.42,.02][n]*HH,c=k===1?'#fffbd8':'#ffffff',e=k===1?'#ffd84a':FLRB[(n*3+Math.floor(t/2))%7];P(x,y,c);if(s>0&&s<5)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])P(x+a,y+b,s===2||s===3?c:e);if(s===2||s===3)for(const[a,b]of[[2,0],[-2,0],[0,2],[0,-2]])P(x+a,y+b,e);}
 if(k===2)for(let n=0;n<4;n++){const s=(t+n*7)%FLT/FLT,x=X0+[.05,.35,.7,.98][n]*WW+(Math.floor(s*8)%2?1:0),y=Y0+HH*(.75-s*.95);if(s>.86)continue;P(x,y,s<.5?'#b4ff5a':'#7ac83a');if(s<.6)P(x,y+1,s<.3?'#7ac83a':'#7a42c4');if(s<.3)P(x,y+2,'#7a42c4');}
 if(k===3){const s=t%14;if(s<5){const y=Y0+HH*(t%28<14?.1:.55),x=X0+WW*.5-3;for(let i=0;i<=s+2;i++)P(x+i,y+[0,1,0,-1,0,1,0][i],i<3?'#ffd9e8':'#d2fff4');}}}
return{map0:flMap0,line:flLine,glow:flGlow,bits:flBits,K:FLK,KC:FLKC,T:FLT,C:FLGC};})();
