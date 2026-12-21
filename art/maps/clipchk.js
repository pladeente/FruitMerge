/* node clipchk.js file.js : for each MK.boss in a map, capture a much wider box over 48 frames and report how far the art reaches past the box used */
const {make}=require('./harness'),vm=require('vm');const file=process.argv[2];
const C=make(['icons.js','rogue.js','core.js','draw.js','jars.js','fx.js'].concat((process.env.EXTRA||'').split(',').filter(Boolean),['pets.js','maps.js','/home/user/scratch/maps/map-hooks.js','/home/user/scratch/maps/map-kit.js','/home/user/scratch/wrapboss.js','/home/user/scratch/maps/'+file]));
const r=vm.runInContext(`(()=>{mpPath();const out=[];for(const b of (window.__BS||[]).slice()){const o=b.o,[bx,by,bw,bh]=o.box,P=24;
 const w=Object.assign({},o,{box:[bx-P,by-P,bw+2*P,bh+2*P],at:[0,0],enc:null,q:4,mask:null,key:(o.key||o.id)+'~chk'});const F=MK.boss(w).all(48);let x0=1e9,y0=1e9,x1=-1,y1=-1;
 for(const f of F){const d=f.getContext('2d').getImageData(0,0,f.width,f.height).data;for(let y=0;y<f.height;y++)for(let x=0;x<f.width;x++)if(d[(y*f.width+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
 out.push((o.key||o.id)+' box x '+bx+'..'+(bx+bw-1)+' y '+by+'..'+(by+bh-1)+' | art x '+(x0+bx-P)+'..'+(x1+bx-P)+' y '+(y0+by-P)+'..'+(y1+by-P));}return out.join('\\n');})()`,C);
console.log(file+'\n'+r);
