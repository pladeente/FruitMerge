/* films a real jar. args: dir scale t0 t1 every 'time:js'... ; env PILE, SEED. The rule is played here, by the film: the game has none of it */
const R=require('./rig2');R.ready((E,ev)=>{const fs=E.fs,[,,dir,sc,t0,t1,nth,...js]=process.argv;fs.rmSync('out/'+dir,{recursive:true,force:true});fs.mkdirSync('out/'+dir,{recursive:true});const q=js.map(j=>{const k=j.indexOf(':');return[+j.slice(0,k),j.slice(k+1)];}).sort((a,b)=>a[0]-b[0]);
ev(`boss('spawn',{seed:${process.env.SEED||9},W:${process.env.VW||412},H:${process.env.VH||687}});RUN.cfg.quota=${process.env.QUOTA||4200};
 window.S=()=>FXC.S.B_spawn;window.SPN_N=${process.env.BAR||0};window.SPN_ST=0;window.WANT=SPN_N;window.DN=0;
 {const o=FXS.B_spawn.tick;FXS.B_spawn.tick=function(s,g,dt,A){window.GG=g;window.AA=A;s.l.n=WANT;s.l.st=SPN_ST;return o.call(this,s,g,dt,A);};}
 window.gain=v=>{WANT=Math.min(100,WANT+v);const s=S();if(s)s.gn=.5;};
 window.SPNH={shrink:(f,w,q)=>{if(f.dead)return;const x=f.x,y=f.y;if(f.l>0){f.l--;f.landed=0;f.vy=-60;}gain(1);floatTxt('+1%',x,y-q.r-24,'#c8f03c',20);}};
 window.sev=(n,o)=>FXS.B_spawn.ev(S(),n,o||{},AA,GG);
 window.pop1=()=>{const g=GG,F=S().l.fr.filter(f=>f.y+f.r>g.bot-54&&f.l>0).sort((a,b)=>b.l-a.l)[DN%3];if(!F)return;const r=F.ref;S().pg.fx.push({k:'pop',x:F.x,y:F.y,r:F.r,l:F.l,t:0,T:.34});r.l--;r.vy=-50;gain(.5);floatTxt('+0.5%',F.x,F.y-F.r-10,'#c8f03c',16);};
 /* one drop: x or a matching fruit */
 window.dropIt=(x,l)=>{const p=G.g.peek();if(l!=null)G.g.__cur(l);const c=l!=null?l:p.cur;if(x==null){const m=(p.fr||[]).filter(f=>f.l===c).sort((a,b)=>a.y-b.y)[0];x=m?m.x:60+(DN*97)%290;}HX=x;DN++;setT.push([t0t+.12,()=>G.g.up(x)],[t0t+.75,()=>{sev('spdrop');if(DN%2===0)pop1();if(SPN_ST>0)SPN_ST--;}]);};
 window.__mg=m=>{if(window.GG&&S())sev('spmerge',{x:m.x,y:m.y,l:m.l});};window.NST=0;{const o=PLG.prototype.stunAt;PLG.prototype.stunAt=function(x,y,r){const n=o.call(this,x,y,r);NST+=n;return n;};}
 /* the next drop is aimed by the film to merge right beside a toad */
 window.zap=()=>{const F=S().l.fr.filter(f=>!f.air&&f.y+f.r<GG.bot-50&&f.l<6),T=S().pg.toads.filter(t=>!t.n);let b=null,m=1e9;for(const f of F){if(F.some(q=>q!==f&&Math.abs(q.x-f.x)<f.r*.8&&q.y<f.y-8))continue;const d=Math.min(...T.map(t=>Math.hypot(t.x-f.x,t.y-18-f.y)));if(d<m){m=d;b=f;}}if(b)dropIt(b.x,b.l);else dropIt();};
 window.setT=[];window.t0t=0;window.HX=${process.env.HX||150};window.hx0=HX;
 window.moveIt=()=>{hx0+=Math.max(-7,Math.min(7,HX-hx0));G.g.move(hx0);SPN_N+=(WANT-SPN_N)*.08;for(const e of setT.splice(0))if(e[0]<=t0t)e[1]();else setT.push(e);};
 step(1);${process.env.PILE!=='0'?`G.g.load(${process.env.PILE||'[[0.2,0.14,5],[0.52,0.12,7],[0.85,0.12,4],[0.75,0.33,6],[0.3,0.36,4],[0.1,0.34,2],[0.95,0.4,2],[0.5,0.38,3]]'});`:''}`);
let fr=0,n=0;for(let t=0;t<+t1;t+=1/60,n++){ev(`t0t=${t}`);while(q.length&&q[0][0]<=t){const j=q.shift()[1];try{ev(j);}catch(e){console.error('Error',e.stack);}}ev('moveIt();step(1)');if(t>=+t0&&n%+nth===0)fs.writeFileSync('out/'+dir+'/'+String(fr++).padStart(4,'0')+'.png',R.shot(ev,+sc).toBuffer('image/png'));}
console.log(dir,fr,'frames',ev(`JSON.stringify({NST,toads:S().pg.toads.length,tads:S().pg.tads.length,eggs:S().pg.eggs.length,mo:S().mo,dnt:S().dnt,m:FXS.B_spawn.L.m.size})`));process.exit();});
