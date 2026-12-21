/* node walk.js file.js [png] : walks the cherry along the whole path, flags frames where it stands over a big sprite drawn beneath it, and optionally writes a sheet of walk and arrival frames */
const {make,createCanvas}=require('./harness'),vm=require('vm'),fs=require('fs');
const [file,png]=process.argv.slice(2);const id=file.replace('-map.js','');
const C=make(['icons.js','rogue.js','core.js','draw.js','jars.js','fx.js'].concat((process.env.EXTRA||'').split(',').filter(Boolean),['pets.js','maps.js','/home/user/scratch/maps/map-hooks.js','/home/user/scratch/maps/map-kit.js','/home/user/scratch/maps/'+file]));
const s=3,cv=createCanvas(96*s,160*s);C.__cv=cv;C.__id=id;
const r=vm.runInContext(`(()=>{mpPath();const id=__id,M=MAPS[id],P=MPC['pal|'+id];mpBg(id);const bad=[];
 for(let i=0;i<=MPI[2];i+=2){const t=i*0.07,cur=i<MPI[1]?0:i<MPI[2]?1:2;if(typeof MK!=='undefined')MK.ST.ea=-1;const sm=[];M.fx(sm,t,P,{id,t,idx:i,walk:1,cur,sg:['j:1:1','j:2:','b:'+id+':'],open:0});
  const[px,py]=MPP[i];let hit=0,who='';for(const o of sm){if(!o||o.w*o.h<200)continue;const under=o.z==null?o.bk:o.z<py+.5;if(!under)continue;
   const c=mpSpr(id,o),x=c.getContext('2d');const X0=Math.round(px)-5,Y0=Math.round(py)-13;let n=0;
   for(let y=Y0;y<=Math.round(py)-1;y++)for(let xx=X0;xx<X0+10;xx++){const u=Math.floor((xx-o.x)*c.width/o.w),v=Math.floor((y-o.y)*c.height/o.h);if(u<0||v<0||u>=c.width||v>=c.height)continue;if(x.getImageData(u,v,1,1).data[3]>0)n++;}
   if(n>hit){hit=n;who=o.k||'?';}}
  if(hit>12)bad.push(i+':'+who+':'+hit);}
 return bad;})()`,C);
console.log(id,r.length?'OVER '+r.join(' '):'clear');
if(png){const F=[];for(let k=0;k<12;k++)F.push({i:Math.round(k*vm.runInContext('MPI[2]',C)/11),walk:1});for(const e of[0.15,0.5,0.9,1.4,2.6])F.push({i:vm.runInContext('MPI[2]',C),walk:0,ea:e});
 const cols=6,o=createCanvas(cols*(96*s+6),Math.ceil(F.length/cols)*(160*s+6)),ox=o.getContext('2d');ox.fillStyle='#fff';ox.fillRect(0,0,o.width,o.height);
 F.forEach((f,k)=>{C.__f=f;vm.runInContext(`(()=>{const f=__f,cur=f.i<MPI[1]?0:f.i<MPI[2]?1:2;mpDraw(__cv.getContext('2d'),${s},{id:__id,t:f.walk?f.i*0.07:5+f.ea,idx:f.i,walk:f.walk,cur,sg:['j:1:1','j:2:'+(cur>1?1:''),'b:'+__id+':'],open:0,ea:f.ea});})()`,C);ox.drawImage(cv,(k%cols)*(96*s+6),Math.floor(k/cols)*(160*s+6));});
 fs.writeFileSync(png,o.toBuffer('image/png'));}
