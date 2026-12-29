/* a sample player: some things met, some not. Nothing is saved */
SEED(5);window.JIM=new Image();JIM.src='jaranim.png';window.RIM=new Image();RIM.src='ripe.png';
LK.bg=Object.assign({id:'orchard'},COS.bg.orchard);
for(const k in LOCK)PF.d.unlocked[k]=Date.now()-4e9;
for(const k in CH)if(Math.random()<.7)PF.d.seen['ch.'+k]=1;
Object.assign(PF.d.stats,{runs:148,wins:11,jars:1312,bosses:402,merges:48210,'made.10':96,buys:2204,tools:1865,fuses:131,crates:388,rolls:902,skips:57,'made.3':9200,big:9140,'boss.glut.win':23,'boss.glut.loss':4});
for(const id in COS.fs)fsIm(Object.assign({id},COS.fs[id]));

window.IMC={};{const add=u=>{if(typeof u==='string'&&!IMC[u]){const i=IMC[u]=new Image();i.src=u;}};for(const e of ['cheers','lol','love','rage','smug'])add(emjC(e));for(const f of bbD('glut').fr){const q=/src="([^"]+)"/.exec(f.p[0]||'');if(q)add(q[1]);}}
