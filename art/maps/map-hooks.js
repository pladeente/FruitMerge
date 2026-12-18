/* ---------- map hooks (art/maps/map-hooks.js, 18 Dec 2026): what maps.js needs so a boss can bring a whole hand-drawn map. Load right after maps.js (or fold into it, see notes).
 A map in MAPS[id] may now give:
  world()  a finished 96x160 canvas of the still world, drawn in place of mpWorld + mDress + bg
  fore()   a finished 96x160 canvas of still art that stands over the signs of stops 1 and 2 (in place of bg's parts)
  fx(b,t,P,st) sprites may carry cv (a finished canvas) in place of fn, and bk:1 to be drawn behind the signs, the player and fore (so fore can stand in front of them); st is the map's state (st.idx the player's spot on the path)
 sign(k)  a sign for key k ('j:1:', 'm:id:1'...) as {cv,w,h}, the same w and h as mpSign(k) so taps land where they did
 Maps without these draw exactly as before. ---------- */
mpBg=function(id){const k='bg|'+id;if(!MPC[k]){mpPath();const M=MAPS[id],P=mpPal(id);
 if(M&&M.world){try{MPC[k]=M.world(P);MPC['bq|'+id]=M.fore?M.fore(P):null;}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}MPC['pal|'+id]=P;if(MPC[k])return MPC[k];}
 const b=[],q=[];try{mpWorld(b,P);if(!M)mDress(b,P);(M||mLair0).bg(q,P);for(let i=q.length-1;i>=0;i--)if(mpHit(q[i]))q.splice(i,1);}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}MPC[k]=pkRen(b,MW,MH);MPC['bq|'+id]=pkRen(q,MW,MH);MPC['pal|'+id]=P;}return MPC[k];};
const mpSpr=(id,o)=>o.cv||mS(id+'|'+o.k,o.w,o.h,o.fn);
const mpSg=(id,k)=>{const M=MAPS[id];if(!M||!M.sign||k[0]==='b')return mpSign(k);const q='s|'+id+'|'+k;return MPC[q]||(MPC[q]=M.sign(k));};
mpSP=function(id,j,w,h){const k='sp|'+id+'|'+j+'|'+w+'x'+h;if(MPC[k])return MPC[k];const M=MAPS[id]||mLair0;let mk=MPC['mk|'+id];if(!mk){const cv=document.createElement('canvas');cv.width=MW;cv.height=MH;const c=cv.getContext('2d');mpBg(id);const bq=MPC['bq|'+id];if(bq)c.drawImage(bq,0,0);for(const t of[.2,.9,1.6,2.3,3,3.7]){const sm=[];try{M.fx(sm,t,MPC['pal|'+id],{idx:MPI[j]});}catch(e){}for(const o of sm)if(o)c.drawImage(mpSpr(id,o),o.x,o.y);}const d=c.getImageData(0,0,MW,MH).data;mk=new Uint8Array(MW*MH);for(let i=0;i<MW*MH;i++)mk[i]=d[i*4+3]>40?1:0;MPC['mk|'+id]=mk;}
 const[x,y]=MPP[MPI[j]],rx=Math.round(x),ry=Math.round(y)+2-h;let best=null,bn=1e9;for(const[dx,dy]of[[3,0],[-7-w,0],[3,-8],[-7-w,-8],[3,6],[-7-w,6],[10,0],[-14-w,0]]){const X=rx+dx,Y=ry+dy;if(X<1||X+w>MW-1||Y<1)continue;let n=0;for(let yy=Y;yy<Y+h;yy++)for(let xx=X;xx<X+w;xx++)n+=mk[yy*MW+xx]||0;if(n<bn){bn=n;best=[X,Y];}}best=best||[rx+3,ry];best[2]=bn>w*h*.08?1:0;return MPC[k]=best;};
mpDraw=function(c,s,st){const id=st.id,M=MAPS[id]||mLair0,bg=mpBg(id),bq=MPC['bq|'+id],P=MPC['pal|'+id],t=st.t,fr=mFr(t);c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(bg,0,0,MW*s,MH*s);
 const spr=o=>{const cv=mpSpr(id,o);c.drawImage(cv,o.x*s,o.y*s,o.w*s,o.h*s);},sa=[],sm=[];if(!M.world)try{mpFx(sa,t,P);}catch(e){console.error(e);}try{M.fx(sm,t,P,st);}catch(e){console.error(e);}for(const o of sa)spr(o);for(const o of sm)if(o.bk)spr(o);
 const sign=(j,fr2)=>{if(j===2&&!M.bn)return;const[x,y]=j===2?M.bn:MPP[MPI[j]],sg=mpSg(id,st.sg[j]),[X,Y,F]=j===2?[x,y+2-sg.h,1]:mpSP(id,j,sg.w,sg.h);if(!!F!==!!fr2)return;if(j===st.cur&&!st.walk&&!st.open&&(fr>>3)%2===0){const gl=mpGlow(id+'|'+st.sg[j],sg);for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])c.drawImage(gl,(X+dx)*s,(Y+dy)*s,sg.w*s,sg.h*s);}c.drawImage(sg.cv,X*s,Y*s,sg.w*s,sg.h*s);};
 const[px,py]=MPP[st.idx],front=py>=138,chr=()=>{const[pid,P]=mpPl(),sf=P.q?fr:fr>>1,bob=st.walk&&!P.nb?sf%2:0,ch=mpCh(st.walk?1+sf%2:0,fr,pid);let ax=Math.round(px)-(P.w>>1);if(P.w>12&&!st.walk&&st.cur<2&&st.idx===MPI[st.cur]){const sg=mpSign(st.sg[st.cur]),[X]=mpSP(id,st.cur,sg.w,sg.h);ax=X+sg.w/2>px?Math.round(px)+6-P.w:Math.round(px)-6;}c.drawImage(ch,(ax-PLM)*s,(Math.round(py)-P.h+1-bob-PLM)*s,ch.width*s/(P.z||1),ch.height*s/(P.z||1));};
 const cF=!front&&!st.walk&&st.cur<2&&st.idx===MPI[st.cur]&&(sg=>mpSP(id,st.cur,sg.w,sg.h)[2])(mpSign(st.sg[st.cur]));
 sign(0);sign(1);if(!front&&!cF)chr();if(bq)c.drawImage(bq,0,0,MW*s,MH*s);for(const o of sm)if(!o.bk)spr(o);sign(0,1);sign(1,1);if(cF)chr();sign(2,1);if(front)chr();
 if(!st.walk&&!st.open){const[ax,ay]=MPP[MPI[st.cur]],d=(fr>>2)%2;c.drawImage(mpArr(),(Math.round(ax)-4)*s,(Math.round(ay)-27-d)*s,9*s,8*s);}};
/* ---------- depth and encounters (18 Dec, the user's review: the cherry walked over the bosses and through the props) ----------
 For a map with world(): everything that stands on the ground is drawn in order of the row its foot stands on, so the player passes behind a sign, a prop or the boss when it is further away and in front when nearer.
  The still world: world() and fore() canvases carry __z, the foot row of every standing thing in them (map-kit.js). After the player, a sign or a boss is drawn, the still things whose foot is nearer than its own are drawn over it again.
  Sprites from fx: give z (the foot row) to stand in that order; bk without z stays behind everything (sky, far things), and no bk, no z stays over everything (weather, petals).
 A map may give pl(ea,t,st) for the boss stop: {dx,dy} moves the player, {hide:1} takes it off (carried off, fallen in), so an encounter can take the player into it.
 A map may also give go:{dur} for a gag that plays when Start jar is pressed: the game passes st.go (seconds since the press, else leave it out) and starts the jar dur seconds later; MK.ST.go reads it.  The boss stop: MK.ST.ea is how long the player has stood there (below 0 before they arrive); a boss with an encounter comes on then (map-kit.js enc). */
const MPEN={};
const mpOcc=(id,z)=>{const k='oc|'+id+'|'+z;if(MPC[k])return MPC[k];let Zm=MPC['z|'+id];if(!Zm){const w=MPC['bg|'+id],f=MPC['bq|'+id];Zm=new Int16Array(MW*MH).fill(-1);for(const c of[w,f])if(c&&c.__z)for(let i=0;i<Zm.length;i++)if(c.__z[i]>Zm[i])Zm[i]=c.__z[i];MPC['z|'+id]=Zm;}
 const cv=document.createElement('canvas');cv.width=MW;cv.height=MH;const x=cv.getContext('2d');x.drawImage(MPC['bg|'+id],0,0);if(MPC['bq|'+id])x.drawImage(MPC['bq|'+id],0,0);const im=x.getImageData(0,0,MW,MH),D=im.data;let any=0;
 for(let i=0;i<Zm.length;i++){if(Zm[i]>z&&D[i*4+3])any=1;else D[i*4+3]=0;}x.putImageData(im,0,0);return MPC[k]=any?cv:1;};
const mpDraw0=mpDraw;
mpDraw=function(c,s,st){const id=st.id,M=MAPS[id];if(!M||!M.world)return mpDraw0(c,s,st);
 const bg=mpBg(id),bq=MPC['bq|'+id],P=MPC['pal|'+id],t=st.t,fr=mFr(t);c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(bg,0,0,MW*s,MH*s);if(bq)c.drawImage(bq,0,0,MW*s,MH*s);
 const at=st.cur===2&&!st.walk&&st.idx===MPI[2],ek=id;if(at){if(MPEN[ek]==null)MPEN[ek]=t;}else MPEN[ek]=null;const ea=at?t-MPEN[ek]:-1;if(typeof MK!=='undefined')MK.ST.ea=st.ea!=null?st.ea:ea;MK.ST.go=st.go!=null?st.go:-1;
 const sm=[];try{M.fx(sm,t,P,st);}catch(e){console.error(e);}const S=sm.filter(Boolean);
 const spr=o=>c.drawImage(mpSpr(id,o),o.x*s,o.y*s,o.w*s,o.h*s);
 const stamp=(z,x,y,w,h)=>{const oc=mpOcc(id,Math.floor(z));if(oc===1)return;x=Math.max(0,Math.floor(x));y=Math.max(0,Math.floor(y));w=Math.min(MW-x,Math.ceil(w)+1);h=Math.min(MH-y,Math.ceil(h)+1);if(w>0&&h>0)c.drawImage(oc,x,y,w,h,x*s,y*s,w*s,h*s);};
 for(const o of S)if(o.bk&&o.z==null)spr(o);
 const L=[];for(const o of S)if(o.z!=null)L.push({z:o.z,d:()=>{spr(o);stamp(o.z,o.x,o.y,o.w,o.h);}});
 for(const j of[0,1,2]){if(j===2&&!M.bn)continue;const[x,y]=j===2?M.bn:MPP[MPI[j]],sg=mpSg(id,st.sg[j]),[X,Y]=j===2?[x,y+2-sg.h]:mpSP(id,j,sg.w,sg.h);
  L.push({z:Y+sg.h-1,d:()=>{if(j===st.cur&&!st.walk&&!st.open&&(fr>>3)%2===0){const gl=mpGlow(id+'|'+st.sg[j],sg);for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])c.drawImage(gl,(X+dx)*s,(Y+dy)*s,sg.w*s,sg.h*s);}c.drawImage(sg.cv,X*s,Y*s,sg.w*s,sg.h*s);stamp(Y+sg.h-1,X-1,Y-1,sg.w+2,sg.h+2);}});}
 const[px,py]=MPP[st.idx];L.push({z:py+.5,d:()=>{const[pid,Pp]=mpPl(),sf=Pp.q?fr:fr>>1,bob=st.walk&&!Pp.nb?sf%2:0,ch=mpCh(st.walk?1+sf%2:0,fr,pid);let ax=Math.round(px)-(Pp.w>>1);
  if(Pp.w>12&&!st.walk&&st.cur<2&&st.idx===MPI[st.cur]){const sg=mpSign(st.sg[st.cur]),[X]=mpSP(id,st.cur,sg.w,sg.h);ax=X+sg.w/2>px?Math.round(px)+6-Pp.w:Math.round(px)-6;}
  const po=M.pl&&MK.ST.ea>=0?M.pl(MK.ST.ea,t,st):null;if(po&&po.hide)return;const X=ax-PLM+(po&&po.dx|0),Y=Math.round(py)-Pp.h+1-bob-PLM+(po&&po.dy|0),w=ch.width/(Pp.z||1),h=ch.height/(Pp.z||1);c.drawImage(ch,X*s,Y*s,w*s,h*s);stamp(Math.round(py)+(po&&po.dy|0),X,Y,w,h);}});
 L.sort((a,b)=>a.z-b.z);for(const e of L)e.d();
 for(const o of S)if(!o.bk&&o.z==null)spr(o);
 if(!st.walk&&!st.open){const[ax,ay]=MPP[MPI[st.cur]],d=(fr>>2)%2;c.drawImage(mpArr(),(Math.round(ax)-4)*s,(Math.round(ay)-27-d)*s,9*s,8*s);}};
