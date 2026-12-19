/* the preview: both maps drawn live by the game's own map code, on one clock that never resets */
window.requestAnimationFrame=window.__raf;window.setInterval=window.__si;
{
const IDS=['twins','fog','glut','sticky','lock','mirror','hour','swarm','rot','tax','clock','gamble','miser','ice','stone','prune','storm','thief','tide','wilt','dark','collect','slick','lid','audit','vise','vamp','melon','queen','reaper','kraken','lode','slime','bleak','masks'],NEW={};IDS.forEach(k=>NEW[k]=MAPS[k]);
const q=new URLSearchParams(location.search);let id=IDS.includes(q.get('b'))?q.get('b'):'twins',stop='w',paused=false,t0=performance.now(),tp=0;
const cv={new:document.getElementById('cnew'),old:document.getElementById('cold')},store={};let cur=null;
/* the map caches are keyed by boss id, so swap the new and current sets in and out around each draw */
function use(mode){const key=mode+':'+id;if(cur===key)return;if(cur){const[,cid]=cur.split(':'),suf='|'+cid,s=store[cur]||(store[cur]={});for(const k of Object.keys(MPC))if(k.includes(suf)){s[k]=MPC[k];delete MPC[k];}}
 Object.assign(MPC,store[key]||{});MAPS[id]=mode==='new'?NEW[id]:window.__OLD[id];if(window.__CS&&window.__CS.new)FXS.B_collect=window.__CS[mode==='new'?'new':'old'];cur=key;}
const st={};function state(mode){const k=mode+id+stop;return st[k]||(st[k]={id,t:0,idx:MPI[stop==='w'?0:stop],walk:0,sg:['j:1:1','j:2:'+(stop>1?1:''),'b:'+id+':'],cur:stop==='w'?0:stop,open:0});}
/* Walk: the game's own walk, stop to stop (the same smoothstep and speed as mpMount, 12 steps a second), a pause at each stop, the boss stop held for 7 s so its entrance plays, then the cherry starts over from the top. The map's own clock never resets */
let wk0=0;const WSEG=()=>{const L=[[0,0]];for(let j=0;j<3;j++){const a0=j?MPI[j-1]:0,a1=MPI[j],dW=Math.min(2.6,.5+(a1-a0)/45);L.push([a0,a1,dW]);}return L;};
function walkAt(s,t){const segs=WSEG().slice(1),hold=[1.6,1.6,7];const P=segs.reduce((a,g,j)=>a+g[2]+.3+hold[j],0)+1;let u=((t-wk0)%P+P)%P;for(let j=0;j<3;j++){const[a0,a1,dW]=segs[j];
 if(u<dW+.3){s.go=undefined;const v=Math.max(0,Math.min(1,(u-.3)/dW)),e=v*v*(3-2*v);s.idx=Math.round(a0+(a1-a0)*e);s.walk=v>0&&v<1?1:0;s.cur=j;s.sg=['j:1:'+(j>0?1:''),'j:2:'+(j>1?1:''),'b:'+id+':'];return;}
 u-=dW+.3;if(u<hold[j]){s.idx=a1;s.walk=0;s.cur=j;s.go=j===2&&NEW[id].go&&u>=3.5?u-3.5:undefined;s.sg=['j:1:'+(j>0?1:''),'j:2:'+(j>1?1:''),'b:'+id+':'];return;}u-=hold[j];}
 s.idx=0;s.walk=0;s.cur=0;s.go=undefined;s.sg=['j:1:','j:2:','b:'+id+':'];}
const T=[];let shown=0,goAt=null;
/* Start jar: a map with go:{dur} plays a gag when the player presses Start (the Auditor's grab). In Walk it plays 3.5 s into the boss stop; at the Boss stop the button plays it */
function gobtn(){const b=document.getElementById('gojar');b.hidden=!NEW[id].go;}
function draw(mode,t){const c=cv[mode],x=c.getContext('2d');use(mode);const s=state(mode);s.t=t;if(stop==='w'){const tq=Math.floor(t*12)/12;walkAt(s,tq);}else s.go=goAt!=null&&NEW[id].go&&t-goAt<NEW[id].go.dur+2?t-goAt:undefined;const a=performance.now();try{mpDraw(x,c.width/96,s);}catch(e){window.__err.push(mode+': '+e.message);}return performance.now()-a;}
function tick(now){if(!paused)tp=Math.max(0,now-t0);const t=tp/1000,dn=draw('new',t);draw('old',t);
 if(t>12){T.push(dn);if(T.length>120)T.shift();if(now-shown>1000&&T.length>30){shown=now;const a=T.slice().sort((p,q)=>p-q),m=a[Math.floor(a.length/2)];document.getElementById('ft').textContent=m.toFixed(2)+' ms';}}
 if(window.__err.length){const e=document.getElementById('err');e.hidden=false;e.textContent=window.__err.slice(-3).join('\n');}
 requestAnimationFrame(tick);}
function names(){const n=k=>(typeof BOSS!=='undefined'&&BOSS[k]&&BOSS[k].n)||k;
 document.querySelectorAll('[data-b]').forEach(b=>{b.textContent=n(b.dataset.b).replace(/^The /,'');b.setAttribute('aria-pressed',b.dataset.b===id);});
 gobtn();document.getElementById('bs').textContent=n(id).replace(/^The /,'');document.getElementById('bn').textContent=n(id);
 document.querySelectorAll('.note').forEach(p=>p.hidden=p.dataset.n!==id);}
document.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click',()=>{id=b.dataset.b;T.length=0;wk0=tp/1000;names();history.replaceState(null,'','?b='+id);}));
document.querySelectorAll('[data-s]').forEach(b=>b.addEventListener('click',()=>{stop=b.dataset.s==='w'?'w':+b.dataset.s;if(stop==='w')wk0=tp/1000;document.querySelectorAll('[data-s]').forEach(o=>o.setAttribute('aria-pressed',o===b));}));
document.getElementById('gojar').addEventListener('click',()=>{if(stop==='w'){stop=2;document.querySelectorAll('[data-s]').forEach(o=>o.setAttribute('aria-pressed',o.dataset.s==='2'));}goAt=tp/1000;});
const pb=document.getElementById('pause');pb.addEventListener('click',()=>{paused=!paused;if(!paused)t0=performance.now()-tp;pb.setAttribute('aria-pressed',paused);pb.textContent=paused?'Play':'Pause';});
try{mpPath();names();document.getElementById('load').remove();requestAnimationFrame(tick);}catch(e){document.getElementById('load').textContent='The map code did not load: '+e.message;}
}
