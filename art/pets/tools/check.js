// pure JS stand-in for fxGrid + pkRen2 (tl sprites only): composes every frame of PZB2 into 96x72 RGBA and writes them as JSON
const fs=require('fs');global.FXD={};global.FXDP={};eval(fs.readFileSync('out/pets2.js','utf8')+';global.PZB2=PZB2');
const K='#2a1a3a';const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
function grid(k){const rows=FXD[k].replace(/^\n/,'').split('\n'),pal=FXDP[k];return rows.map(r=>[...r].map(ch=>pal[ch]||null));}
const out={};
for(const k in PZB2){const S=PZB2[k],fr=[];
 for(let f=0;f<48;f++){const b=[];S.f(b,f/12);const cv=Array.from({length:72},()=>Array(96).fill(null));
  for(const p of b){const g=grid(p.sp),h=g.length,w=Math.max(...g.map(r=>r.length));
   const t=Array.from({length:h+2},()=>Array(w+2).fill(null));
   for(const[a,d]of[[0,1],[2,1],[1,0],[1,2]])for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(g[y][x])t[y+d][x+a]=K;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(g[y][x])t[y+1][x+1]=g[y][x];
   for(let y=0;y<h+2;y++)for(let x=0;x<w+2;x++){const X=p.x-1+x,Y=p.y-1+y;if(t[y][x]&&X>=0&&Y>=0&&X<96&&Y<72)cv[Y][X]=t[y][x];}}
  fr.push(cv.map(r=>r.map(c=>c||'').join(',')).join(';'));}
 out[k]=fr;}
fs.writeFileSync('out/jsframes.json',JSON.stringify(out));console.log('ok',Object.keys(out).length);
