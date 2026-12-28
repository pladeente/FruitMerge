const fs=require('fs'),vm=require('vm');const {createCanvas}=require('/opt/node-tools/node_modules/@napi-rs/canvas');
const s=fs.readFileSync('/mnt/project-files/overripe/art/mascot/cockatoo/final/cocky.js','utf8');const W={FXD:{},FXBP:{},FXDP:{},FXDA:{}};let r;
try{r=vm.runInNewContext(s+';({RKG,FXBP,FXDP,FXD})',W);}catch(e){console.log(e.message)}
const P=r.FXBP.rk||r.FXDP.rk;console.log(P);
for(const k of['rkFS','rkSU','rkT2']){const g=r.RKG[k].trim().split('\n'),w=Math.max(...g.map(q=>q.length)),c=createCanvas(w,g.length),x=c.getContext('2d');g.forEach((l,j)=>[...l].forEach((q,i)=>{const v=P[q];if(v){x.fillStyle=v;x.fillRect(i,j,1,1);}else if(q!=='.')console.log('?',q);}));fs.writeFileSync(k+'.png',c.toBuffer('image/png'));console.log(k,w,g.length);}
