/* demo.js (v1.265, the user's go 28 Dec: a trial of three): "Show me". A small button on a boss's or a curse's card and on the Almanac's boss page opens a panel where the move plays in a small jar, one tab a phase. No film: it is a second makeGame, as on The Negative's jar, with the real boss, the real rules and scripted drops, so it can never go out of date.
   While it is open the page's loop runs only this game (dmTick, called first thing by loop), so it costs one jar. Everything of the page's own game that a jar touches is swapped out for each step and put back after (dmIn): the run, the size of the stage, the pop-ups, the sounds.
   A demo: DMO[id] = a list of phases {c the line under the jar, p the pile [x 0 to 1, y above the floor in jar widths, size, special], d the drops [x, size, seconds after the one before, line], q how long it runs on after the last drop, t toads [x, y], at how far the bar is}. Every size is the fruit's number less 1.
   Engine: ro.dm (what it deals, no score strip, no banner) and api.dmo. */
const DMO={
 spawn:[
  {c:'Green toxin covers his floor, and toads sit on your fruit.',p:[[.16,.12,6],[.5,.1,4],[.86,.08,2],[.33,.42,7]],t:[[.33,.8]],q:4.2,
   d:[[.7,0,1.6,'A toad turns red one drop before it strikes.'],[.97,0,2.6,'2nd drop: the toad strikes, and its fruit shrinks one size.'],[.68,1,3.4,'So does every fruit touching the toxin.'],[.04,0,2.6,'It happens again every 2nd drop. Each shrink fills his bar.']]},
  {c:'Phase 2: the toxin is deeper.',p:[[.12,.14,7],[.44,.16,8],[.74,.12,6],[.94,.08,3],[.27,.42,5]],q:4,
   d:[[.04,0,1.6,'Every 3 drops he spits on your biggest fruit outside it.'],[.42,1,4,'Every 2nd drop it shrinks, and fills his bar by 5%.'],[.85,5,4,'Merge it to wash the spit off.']]}],
 masks:[
  {c:'You play two jars, Comedy and Tragedy.',p:[[.15,.08,3],[.42,.1,4],[.75,.12,5]],q:4.2,
   d:[[.2,1,1.4,'Drop 1.'],[.55,2,1.1,'Drop 2.'],[.9,1,1.1,'Drop 3. Now the curtain closes.'],[.3,3,3.4,'This is the other jar. It has its own pile.'],[.6,2,1.3],[.85,1,1.3,'3 more drops, and you swap back.']]},
  {c:'Phase 2: you swap jars on every drop.',p:[[.15,.08,3],[.42,.1,4],[.75,.12,5]],q:3.6,
   d:[[.2,2,1.6,'The lights go out as you let go.'],[.6,3,3,'The fruit lands in the other jar, and you go there too.'],[.8,1,3,'So aim for the jar you can\'t see.'],[.4,2,3]]},
  {c:'Phase 3: you see both jars at once.',p:[[.15,.08,3],[.42,.1,4],[.75,.12,5]],q:3.6,
   d:[[.25,2,2.4,'Your drops take turns between the two jars.'],[.6,3,2.2,'Fruit from different jars pass through each other.'],[.8,1,2.2,'The plaque on the rim shows which jar is next.'],[.45,2,2.2]]}],
 miner:[
  {c:'Every Lemon and Orange you get is Sugar Glass.',p:[[.1,.12,6],[.34,.14,7],[.74,.05,2],[.9,.04,0]],q:3.4,
   d:[[.82,3,1.6,'On a smaller fruit it is safe.'],[.1,4,2.2,'On a bigger fruit it shatters.'],[.82,5,2.8,'If a bigger fruit falls on it, it shatters too.']]}]};
let DM=null; /* the panel while it is open: {id, n phases shown, i the phase, el, cv, x, g its game, R its run, k scale, t seconds in the script, ...} */
const DMW=400,DMH=640,DMT=34, /* DMT: the strip at the top left out of the picture (the score stands there in a real jar) */
 dmB=(id,n=9)=>DMO[id]?`<button class="dmb" data-dm="${id}" data-n="${n}"><i class="dma"></i>Show me</button>`:'';
/* run f with the page's own game put away. The jar is stepped 60 times a second whatever the screen does, on its own row of random numbers (D.sd), so a demo plays out the same way on every phone */
function dmIn(f){const S=['W','H','wd','ovY','g'].map(k=>[k,G[k]]),R=RUN,s=snd,F=FLOAT.splice(0),mr=Math.random,cm=CHMD,F2=DM.fl;Math.random=()=>{DM.sd=DM.sd+0x6D2B79F5|0;let t=Math.imul(DM.sd^DM.sd>>>15,1|DM.sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};G.W=DMW;G.H=DMH;G.wd=0;G.ovY=0;G.g=DM.g;RUN=DM.R;snd=()=>{};FLOAT.push(...F2);
 try{return f();}finally{Math.random=mr;CHMD=cm;DM.fl=FLOAT.splice(0).filter(f=>f.num);/* the line under the jar says it: no news box, no words over the fruit */FLOAT.push(...F);snd=s;RUN=R;for(const[k,v]of S)G[k]=v;}}
/* a fresh jar for phase i: the boss has already arrived and the pile lies still when it is first seen (w = steps still to run before that) */
function dmNew(){const D=DM,P=DMO[D.id][D.i],bs=!!BOSS[D.id],Q=P.d.map(d=>[d[1],null]);D.R=D.R||RG.new('classic',1);D.fl=[];D.sd=7;D.ac=0;D.t=0;D.j=0;D.w=bs?96:30;D.g=null;
 dmIn(()=>{const ro=RG.ro(D.R,()=>{},()=>{},()=>{});ro.ev=()=>{};ro.dm={gen:()=>Q.shift()||[0,null]};D.g=G.g=makeGame(DMW,DMH,false,null,ro);
  D.g.jar({name:'',rule:'',rule2:'',ic:D.id,quota:1e6,drops:RDROPS,pay:0,tag:'D5 · ',boss:bs?D.id:'',rules:bs?[D.id]:[],mn:[],p2:bs?1:0,p2s:bs&&D.i?1:0,en:bs?'':D.id,en2:'',de:'',ct:'',fs:0,fam:'',pz:0,jk:''});
  D.g.load(P.p.map(([x,y,l,sp])=>[x,y,l,sp||null]));if(D.i>1)D.g.mate(7e5);});
 dmSay(P.c);}
function dmSay(t){const e=DM.el.querySelector('.dmc');if(t&&e.textContent!==t)e.textContent=t;}
function dmStep(dt){const D=DM,g=D.g;g.dmo();g.update(dt);}
/* called by loop before anything else: true = the page's own game stands still this frame */
function dmTick(dt){const D=DM;if(!D)return false;if(!D.el.isConnected){DM=null;return false;}
 try{const P=DMO[D.id][D.i];
  if(D.w>0){const t0=performance.now();dmIn(()=>{while(D.w>0&&performance.now()-t0<14){dmStep(1/24);if(--D.w===24&&P.t)for(const[x,y]of P.t)D.g.dmo('toad',x,y);}if(!D.w)D.g.dmo('zoom');});D.cv.style.opacity=0;if(D.w>0)return true;D.t=0;}
  D.ac=Math.min(.07,D.ac+dt);const h=1/60;dmIn(()=>{while(D.ac>=h-1e-4){D.ac-=h;D.t+=h;const d=P.d[D.j];if(d){D.g.dmo('aim',d[0],h);if(D.t>=d[2]&&D.g.dmo('drop')){D.t=0;D.j++;D.say=d[3];}}dmStep(h);}
   const sd=D.sd,c=D.x;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle='#120a1f';c.fillRect(0,0,D.cv.width,D.cv.height);c.setTransform(D.k,0,0,D.k,0,-DMT*D.k);c.save();D.g.draw(c,dt);c.restore();D.sd=sd;});
  if(D.say){dmSay(D.say);D.say='';}
  const e=D.j>=P.d.length?P.q-D.t:9;D.cv.style.opacity=e<.4?Math.max(0,Math.ceil(e/.1)/4):1;if(e<=0)dmNew();
 }catch(e){console.error(e);errLog(e);dmOff();}
 return true;}
function dmFit(){const D=DM;if(!D)return;const w=innerWidth,h=innerHeight,ls=w>h;D.el.classList.toggle('ls',ls);const b=D.el.querySelector('.dmv'),mh=ls?h-24:h-214,mw=ls?w*.5:w-44,cw=Math.floor(Math.min(mw,mh*DMW/(DMH-DMT))),ch=Math.floor(cw*(DMH-DMT)/DMW),dp=Math.min(2,devicePixelRatio||1);
 b.style.width=D.cv.style.width=cw+'px';b.style.height=D.cv.style.height=ch+'px';D.cv.width=Math.round(cw*dp);D.cv.height=Math.round(ch*dp);D.k=D.cv.width/DMW;}
function dmOpen(id,n=9){dmOff();const L=DMO[id],N=Math.min(n,L.length),b=!!BOSS[id],el=document.createElement('div');el.id='dmo';
 el.innerHTML=`<div class="dmp"><div class="dmv"><canvas></canvas></div><div class="dms"><div class="dmh">${tile(id,'boss')}<b>${(b?BOSS:CUR)[id].n}</b></div>${N>1?`<div class="dmt">${L.slice(0,N).map((_,i)=>`<button data-ph="${i}">Phase ${i+1}</button>`).join('')}</div>`:''}<p class="dmc"></p><button class="dmx" data-dx="1">Back</button></div></div>`;
 document.body.appendChild(el);const cv=el.querySelector('canvas');DM={id,n:N,i:0,el,cv,x:cv.getContext('2d'),fl:[],g:null,R:null};dmFit();dmPh(0);}
function dmPh(i){DM.i=i;DM.el.querySelectorAll('.dmt button').forEach((b,k)=>b.classList.toggle('on',k===i));dmNew();}
function dmOff(){if(DM){DM.el.remove();DM=null;G.last=0;}}
addEventListener('resize',dmFit);
/* first in line for every tap: the button never signs, buys or closes what it stands on, and with the panel open nothing under it is touched */
for(const k of['pointerdown','pointerup','click'])addEventListener(k,e=>{const q=e.target.closest?e.target:null;if(!q)return;const b=q.closest('[data-dm]');if(!DM&&!b)return;e.stopImmediatePropagation();if(k!=='click')return;e.preventDefault();
 if(!DM){snd('ui');dmOpen(b.dataset.dm,+b.dataset.n);return;}const p=q.closest('[data-ph]');if(p){snd('ui');dmPh(+p.dataset.ph);}else if(q.closest('[data-dx]')||!q.closest('.dmp')){snd('ui');dmOff();}},true);
addEventListener('keydown',e=>{if(!DM)return;e.stopImmediatePropagation();if(e.key==='Escape')dmOff();},true);
