// contact sheet of effects: node sheet.js id[,id] l x y t0,t1.. zoom
const R=require('./rig');const [,,ids,l='3',xs='.5',ys='.55',ts='.08,.22,.45,.75,1.1,1.5,1.95,2.5',wd]=process.argv;
R.ready((E,ev)=>{const T=ts.split(',').map(Number),W=411,H=620,s=+(process.env.S||1);
 const IDS=ids==='all'?ev('Object.keys(VMF)'):ids.split(',');
 for(const id of IDS){ev(`jar({ch:[],W:${W},H:${H},seed:5});step(250);{const p=[];for(let i=0;i<9;i++)p.push([.1+.1*i,.07,[1,3,2,0,4,1,3,2,0][i],0,0,0,0,0,0]);G.g.load(p);step(40);}`);
 const top=ev('G.g.peek().line'),cw=Math.round(W*s),ch=Math.round((H-top+30)*s);const cols=+(process.env.C||8),cv=E.createCanvas(cols*cw,Math.ceil(T.length/cols)*ch),x=cv.getContext('2d');
 ev(`{const p=G.g.peek(),l=${l},r=G.g.__rad(l);window.MX=p.L+(p.Rw-p.L)*${xs};window.MY=p.line+(G.H-12-p.line)*${ys};G.g.__fx().ev('vm',{k:'${id}',x:MX,y:MY,r,l});}`);let t=0;const err=[];E.W.console={...console,error:e=>err.push(String(e&&e.stack||e).slice(0,300))};
 T.forEach((tt,i)=>{const n=Math.round((tt-t)*60);t=tt;ev(`step(${n})`);const c=R.shot(ev,s);x.drawImage(c,0,c.height-ch,cw,ch,(i%cols)*cw,Math.floor(i/cols)*ch,cw,ch);x.fillStyle='#000';x.font='15px sans-serif';x.fillText(id+' '+tt,(i%cols)*cw+30,Math.floor(i/cols)*ch+16);});
 E.fs.writeFileSync('out/s_'+id+'.png',cv.toBuffer('image/png'));console.log(id,'left',ev('G.g.__fx().A?0:0'),[...new Set(err)].join('\n'));}
 process.exit(0);});
