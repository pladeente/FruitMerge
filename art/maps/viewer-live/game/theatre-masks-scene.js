/* Overripe boss scene: The Masks (Comedy and Tragedy). NOT wired into the game yet: see theatre-masks-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js and art/bosses/theatre-masks.js. It adds the arena (ARENA.B_masks), the scene (FXS.B_masks) and FXBD.masks (3.4 s defeat).
   From Dee's drawing: two masked players on a theatre stage, Comedy (red, grinning) and Tragedy (blue, crying). The boss swaps between them,
   and as it swaps the jar swaps: you play two games at once, one each. The game not in play is frozen, and so is its player.
   Who they are: a double act. Comedy is a show-off who can't stand still, laughs at her own jokes, claps at your merges and does jazz hands
   on her way on stage. Tragedy is a ham who milks every moment: she wrings her hands, weeps buckets (the tears run off her mask), reaches out
   to the gods and swoons at a big merge. Waiting in the wings, each one freezes in a tableau, dimmed, with only her eyes following your fruit.
   Phase 1 (Dee's sketch): the jar swaps every few drops. A curtain closes over the jar, the frozen game swaps in, the curtain opens; on stage
   the player whose game it was curtsies and backs off into her wing, and the other skips in to centre stage under her spotlight.
   Phase 2: the house lights dim and the jar swaps on every drop, mid-drop: the lights black out over the jar just after the fruit leaves,
   come up on the other game, and the fruit lands there. You aim at one game and play the other, so you have to remember it.
   Both stand nearer the jar and the spotlight jumps from one to the other.
   Phase 3: both games show at once, one over the other, and both stay live (fruit settle and merge in both). Drops go to each in turn;
   both show at half strength the whole time, so you see through both at once (Dee). The two stop competing
   and perform together hand in hand, a duet, both lit.
   Beaten: their masks crack, they curtsy, roses land on the stage and the main curtain falls.
   Pixel art like the other bosses: every pose is a drawn whole sprite on the boss grid (art in theatre-masks.js), moved in whole cells,
   with stepped timing. The theatre (back drape, stage, proscenium, curtains, valance) is cached once per screen size.
   Live state (engine fxLv): B_masks:{p,ph,done,on,hx,hy,hr,g}
     hx,hy,hr  the held fruit (both players' eyes follow it, even frozen)
     ph        1, 2 or 3 (phase 3 is new: see the notes)
     g         whose game is in play: 0 Comedy, 1 Tragedy (in phase 3, whose game the held fruit goes to)
     dx,dy,dr,dl  the falling fruit while one falls (position, radius, size), else dl null: the phase 2 follow spot redraws it over the blackout
   Events: fx.ev('tmswap',{to}) a swap starts (phase 1: the jar curtain; phase 2: the blackout, fired about 0.1 s after the fruit leaves. The engine swaps the shown game when it is shut or dark: TMK.SW);
     fx.ev('tmmerge',{g,l}) a merge in game g of size l (6+ is a big one); fx.ev('tmdrop',{g}) phase 3, a drop went into game g. */
(function(){
if(typeof FXS==='undefined'||typeof TMK==='undefined')return;
ARENA.B_masks={sky:['#170828','#2a1440'],gr:'#1c0c14',jar:['#3a1d4a',.06],vg:.45};
if(typeof FXBD!=='undefined')FXBD.masks=3.4;
/* the jar curtain's timing, seconds: shut, held shut, open. The engine shows the other game at the end of 'shut' */
TMK.SW={1:[.32,.12,.32],2:[.1,.05,.15]};
/* the theatre fades in fast and stays through the curtain call (the generic arena fade would take it away mid-bow) */
const U=s=>Math.min(1,(s.age||0)/.6)*(s.p==null?1:s.p)*(s.dnt!=null?(s.dnt<2.9?1:Math.max(0,1-(s.dnt-2.9)/.5)):1);
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);};
const VR=['#f06070','#c42a3a','#951d2e','#6a1022','#420818'],VP=['#5a3480','#45255f','#34194c','#250f39','#160826'],
 GD=['#fff6b8','#ffd43b','#e09600','#a86a1a','#6a3e0e'],WD=['#b07a48','#8a5a34','#6e4426','#4a2a16'],SF=['#4a1a2a','#36101e','#240a14'],OK='#2a1a3a';
const BY=(i,j)=>FBY[((i+64)&3)*4+((j+64)&3)];
/* tiny masks for the crest, the jar curtain's medallion and the rim plaque: Comedy smiles, Tragedy frowns */
const MINI={c:['.rrr.','rkrkr','rrrrr','krrrk','.kkk.'],t:['.bbb.','bkbkb','bbbbb','.kkk.','kbbbk']},
 MC={r:'#e63946',R:'#ff6b6b',b:'#3a86ff',B:'#7cc4ff',k:OK};
/* the plaque: a gold oval round a tiny mask, 9 by 7 cells */
const PLQ=['..ggggg..','.gGGGGGg.','gG.....Gg','gG.....Gg','gG.....Gg','.gGGGGGg.','..ggggg..'];
const plaq=(k,edge)=>{const m=new Map();if(edge){for(let j=0;j<7;j++){m.set('0,'+j,j<3?GD[1]:GD[2]);}return m;}
 PLQ.forEach((r,j)=>{for(let i=0;i<9;i++){const ch=r[i];if(ch==='g')m.set((i-4)+','+j,j<3&&i<5?GD[1]:GD[2]);else if(ch==='G')m.set((i-4)+','+j,j<2||i<2?GD[0]:GD[3]);}});
 MINI[k].forEach((r,j)=>{for(let i=0;i<5;i++){const ch=r[i];if(ch==='.'){m.set((i-2)+','+(j+1),k==='c'?'#6d1424':'#1a3576');continue;}m.set((i-2)+','+(j+1),ch==='k'?OK:(j===0&&i<3?MC[ch.toUpperCase()]:MC[ch]));}});return m;};
const PQ={c:plaq('c'),t:plaq('t'),e:plaq('c',1)};

FXS.B_masks={
 /* the frame, in world units for its settled zoom (so nothing moves while the camera eases out), like the Kraken's */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.masks)||.9,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,
   cx=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),fy=rim+2*Q,ox=fq(sl-4*Q,Q),oy=fq(st-2*Q,Q),gw=Math.ceil((sr-sl+8*Q)/Q),gh=Math.ceil((g.bot+8*Q-oy)/Q),
   ci=Math.round((cx-ox)/Q),fr=Math.round((fy-oy)/Q),vr=Math.round((hb-oy)/Q)+10,lc=Math.round((sl-ox)/Q),rc=Math.round((sr-ox)/Q);
  return{Q,z,sl,sr,st,hb,cx,rim,fy,ox,oy,gw,gh,ci,fr,vr,lc,rc,wr:fr-3,ty:fr-24,k:[W,H,Q,Math.round(sl),g.L,g.R,g.bot].join('|')};},
 /* where each player stands, in cells from centre stage: phase 1 the wings, phase 2 nearer, phase 3 side by side */
 WING:[36,-36],
 /* the theatre, cached in two images: 'back' (drape, stage floor, footlights, the stage's front) and 'frame' (proscenium, side curtains, valance, crest).
    The main curtain and the players go between them. 'dim' is the house lights going down (phase 2): dithered dark over the drape */
 th(g){const Y=this.lay(g);if(this._t&&this._t.k===Y.k)return this._t;const Q=Y.Q,mk=()=>{const B=document.createElement('canvas');B.width=Y.gw*Q;B.height=Y.gh*Q;return B;};
  const bk=mk(),fr=mk(),d1=mk(),d2=mk(),mc=mk(),b=bk.getContext('2d'),f=fr.getContext('2d'),R=(x,i,j,col)=>{x.fillStyle=col;x.fillRect(i*Q,j*Q,Q,Q);};
  const ci=Y.ci,fR=Y.fr,vr=Y.vr,wr=Y.wr,lc=Y.lc,rc=Y.rc,ar=fR+1;
  /* the back drape: deep purple velvet in pleats, darker up into the flies; the stage floor in planks; footlights on the front edge; the panelled stage front */
  for(let j=0;j<Y.gh;j++)for(let i=0;i<Y.gw;i++){let col;const pi=((i-ci)%6+6)%6;
   if(j<wr){col=VP[[1,0,1,2,3,2][pi]];const up=(j-vr)/14;if(up<1&&BY(i,j)/16>up*1.1-.1)col=VP[4];else if(up<1.6&&pi===1&&BY(i,j)>9)col=VP[1];if(j>=wr-2&&pi!==1)col=VP[Math.min(4,[1,0,1,2,3,2][pi]+1)];}
   else if(j<=fR){const r=j-wr;col=r%2===0&&(i+r*3)%11!==0?WD[3]:WD[(i+j*5)%13<2?0:r<2?2:1];}
   else if(j===ar)col=i%2?GD[2]:GD[1];
   else{const pp=((i-ci)%14+14)%14;col=j===ar+3||j===Y.gh-1?GD[3]:pp===0?GD[4]:j===ar+1?SF[2]:pp===1||j===ar+4?SF[0]:SF[1];}
   R(b,i,j,col);}
  for(let i=ci%8;i<Y.gw;i+=8){R(b,i-1,ar-1,OK);R(b,i,ar-1,'#fff6b8');R(b,i+1,ar-1,OK);R(b,i,ar,OK);for(const[a,c2]of[[-1,1],[1,1],[0,2],[-2,2],[2,2],[0,3]])if(((i+a+c2)&1)===0)R(b,i+a,ar-1-c2,c2<2?GD[1]:GD[0]);} /* footlights: a hood, a lamp, a dithered glow on the boards */
  /* the house going dark: two dither levels over the drape and the boards */
  for(const[x,n]of[[d1.getContext('2d'),4],[d2.getContext('2d'),8]])for(let j=vr;j<=fR;j++)for(let i=0;i<Y.gw;i++)if(BY(i,j)<n)R(x,i,j,'#0b0414');
  /* the main curtain: red velvet right across the stage, a gold fringe at its hem */
  {const x=mc.getContext('2d');for(let j=vr-12;j<=fR+1;j++)for(let i=lc+2;i<=rc-2;i++){const pi=((i-ci)%5+5)%5;let col=VR[[1,0,1,2,3][pi]];if(j>=fR)col=j===fR?GD[1]:((i&1)?GD[2]:GD[3]);else if(j<vr+4&&BY(i,j)<(vr+4-j)*3)col=VR[4];R(x,i,j,col);}}
  /* the proscenium: gold pillars at the edges of the view */
  for(const[c0,sd]of[[lc,1],[rc,-1]])for(let j=vr-2;j<=ar+6;j++)for(let k=0;k<4;k++){const i=c0+sd*k;R(f,i,j,k===0?OK:[GD[3],GD[1],GD[2]][k-1]);if(j>=ar+3&&k<4)R(f,i+sd,j,j===ar+3?GD[1]:GD[3]);}
  /* the side curtains: red velvet gathered by a gold rope, folds running into the tie */
  const ty=Y.ty;for(const[c0,sd]of[[lc+4,1],[rc-4,-1]])for(let j=vr;j<=fR;j++){const u=j<ty?(j-vr)/(ty-vr):(j-ty)/(fR-ty),w=Math.round(j<ty?6+8*Math.pow(1-u,1.4):6+5*u*u),nf=3;
   for(let k=0;k<=w;k++){const i=c0+sd*k,fp=Math.floor(k*nf*3/(w+1))%3;let col=k===w?OK:k===w-1?VR[3]:[VR[1],VR[2],VR[3]][fp];if(fp===0&&k<w-1&&((j+k)%9===0))col=VR[0];R(f,i,j,col);}}
  for(const[c0,sd]of[[lc+4,1],[rc-4,-1]]){for(let k=-1;k<=8;k++)for(let d=-1;d<=1;d++)R(f,c0+sd*k,ty+d,d===0?((k+40)%2?GD[1]:GD[2]):d<0?GD[2]:GD[3]); /* the rope */
   for(let d=2;d<=7;d++)for(let k=6;k<=8;k++)R(f,c0+sd*k,ty+d,d===2?GD[1]:d===7&&k!==7?GD[4]:k===8?GD[3]:k===6?GD[1]:GD[2]);} /* the tassel */
  /* the valance: red velvet swags under the gold rod, each swag hanging lowest in its middle, a gold fringe with tassels at the joins */
  for(let i=lc;i<=rc;i++){const loc=(((i-ci+9)%18)+18)%18-9,drop=Math.round(3*(1-(loc/9)**2)),er=vr+drop;
   for(let j=0;j<=er;j++){const d=er-j,col=j<vr-11?VR[4]:j<vr-9?(j===vr-11?OK:(i&1)?GD[1]:GD[2]):VR[[3,1,1,2,3,1,1,2,2,3,2,2,3][Math.min(12,d)]];R(f,i,j,col);}
   R(f,i,er+1,GD[1]);R(f,i,er+2,(i&1)?GD[2]:GD[3]);if((i&1)===0)R(f,i,er+3,GD[3]);
   if(loc===-9)for(let d=1;d<=6;d++)for(let k=-1;k<=1;k++)R(f,i+k,er+d,d===6&&k?GD[4]:k<0?GD[1]:k>0?GD[3]:GD[2]);}
  /* the crest over the stage: a gold oval with the two masks */
  {const cy=vr-1,ow=8,oh=6;for(let j=-oh;j<=oh;j++)for(let i=-ow;i<=ow;i++){const e=(i/ow)**2+(j/oh)**2;if(e>1.05)continue;R(f,ci+i,cy-oh+j,e>.72?(j<0&&i<2?GD[1]:GD[3]):(j<-2?GD[2]:GD[3]));}
   for(const[k,ox,oy]of[['t',2,-2],['c',-3,-1]])MINI[k].forEach((r,j)=>{for(let i=0;i<5;i++){const ch=r[i];R(f,ci+ox+i-2,cy-oh+oy+j,ch==='.'?(k==='c'?'#6d1424':'#1a3576'):ch==='k'?OK:(j===0&&i<3?MC[ch.toUpperCase()]:MC[ch]));}});}
  return this._t={k:Y.k,Y,bk,fr,d1,d2,mc};},
 /* a spotlight: a cone from the flies down to a pool round the feet, flat light with a dithered edge, cached per colour */
 spot(g,k){const Y=this.lay(g),key=Y.k+k;this._s=this._s||{};if(this._s[key])return this._s[key];const Q=Y.Q,top=Y.vr+3,bot=Y.fr,h=bot-top+3,w=36,B=document.createElement('canvas');B.width=w*Q;B.height=h*Q;const x=B.getContext('2d'),
  col=k==='c'?'255,226,200':'214,230,255';
  for(let j=0;j<h;j++){const u=j/(h-3),hw=5+u*9.5;for(let i=0;i<w;i++){const d=Math.abs(i-w/2+.5);let a=0;
   if(j>=h-5){const e=((i-w/2+.5)/16)**2+((j-(h-3))/2.6)**2;if(e<=1)a=e>.7?(BY(i,j)<8?.3:0):.3;}
   if(!a&&d<=hw)a=d>hw-2?(BY(i,j)<8?.15:0):.15;
   if(a){x.fillStyle='rgba('+col+','+a+')';x.fillRect(i*Q,j*Q,Q,Q);}}}
  return this._s[key]={B,w,h,top};},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l||{},F=this,ph=l.ph||1,dead=s.dnt!=null,gi=l.g|0;
  if(!s.P||s.age<=dt*1.01){s.P=['c','t'].map((k,n)=>({k,n,x:F.WING[n],mx:null,pose:'pose',pt:0,act:'frozen',at:0,ad:0,lit:0,on:-9,g:0,nf:2+n*1.7}));s.g=gi;s.tc=null;s.pq={k:gi,f:null,t:0};s.ro=[];s.p3=null;s.p2s=null;}
  const age=s.age,intro=!dead&&age<3.4,FW=F.WING;
  if(ph>2&&s.p3==null)s.p3=0;else if(s.p3!=null)s.p3+=dt;
  /* the swap: whose game it is now. Phase 1 and 2: the player whose game it was backs off, the other comes on. Phase 3: the plaque turns */
  if(gi!==s.g){const was=s.g;s.g=gi;s.pq={k:gi,f:was,t:0};if(!intro&&!dead){const a=s.P[gi],b=s.P[was];a.on=age;
    if(ph===1){F.act(b,'out',.5);F.act(a,'in',.75);}else if(ph===2){F.act(a,'cue',.8);F.act(b,'frozen',0);}else F.act(a,'flr',.7);}}
  if(s.pq)s.pq.t+=dt;
  if(s.tc){s.tc.t+=dt;const d=s.tc.d;if(s.tc.t>d[0]+d[1]+d[2])s.tc=null;}
  /* where each one should stand */
  for(const p of s.P){const n=p.n,act=gi===n;let tx;
   if(dead||(s.p3!=null))tx=n?-15:15;else if(intro)tx=FW[n];else if(ph===2)tx=n?-22:22;else tx=act?0:FW[n];
   if(intro&&age>2.7&&act)tx=0;
   if(p.mx?p.mx.to!==tx:p.x!==tx){const d=Math.abs(tx-p.x);p.mx={fr:p.x,to:tx,t:0,d:cl(d/48,.4,.9)};}
   if(p.mx){p.mx.t+=dt;p.x=p.mx.fr+(p.mx.to-p.mx.fr)*sm(p.mx.t/p.mx.d);if(p.mx.t>=p.mx.d){p.x=p.mx.to;p.mx=null;}}
   /* the eyes: on the held fruit, a little slow to move back to centre */
   const px=F.lay(g).cx+p.x*F.lay(g).Q,dx=(l.hx!=null?l.hx:px)-px,dz=5*fxBP(g);if(dx>dz)p.g=1;else if(dx<-dz)p.g=-1;else if(Math.abs(dx)<dz*.4)p.g=0;
   p.at+=dt;p.pt+=dt;}
  /* who is lit: the one in play; both in phase 3, the intro's bows and the end */
  for(const p of s.P){const n=p.n;let lit;
   if(dead)lit=1;else if(intro)lit=(n===1?age>1.5:age>1.9)&&(age<2.7||gi===n);else if(s.p3!=null)lit=1;else if(s.p2s!=null&&s.p2s<1.6)lit=1;else lit=gi===n;
   if(lit&&!p.lit)p.on=age;p.lit=lit;}
  /* phase 2 starting: the house lights go down, both start in shock, then point at the jar */
  if(s.p2t!=null&&!dead){if(s.p2s==null){s.p2s=0;for(const p of s.P)F.act(p,'shock',.7);}else s.p2s+=dt;
   if(s.p2s>=.7&&s.p2s-dt<.7)for(const p of s.P)F.act(p,'cue',.9);}
  /* phase 3 starting: they turn to each other and take hands */
  if(s.p3!=null&&s.p3<=dt*1.01&&!dead)for(const p of s.P)F.act(p,'duet',0);
  /* the curtain call */
  if(dead){const t=s.dnt;for(const p of s.P){const want=t<.4?'shock':t<.9?'crack':'cbow';if(p.act!==want)F.act(p,want,0);}
   if(t>.9&&t<2&&s.ro.length<9&&Math.random()<dt*8){const Y=F.lay(g);s.ro.push({x:(Math.random()*2-1)*30,y:Y.fr+10,vx:(Math.random()-.5)*14,vy:-60-Math.random()*16,land:0,k:s.ro.length});}
   for(const r of s.ro){if(r.land)continue;r.vy+=150*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;const Y=F.lay(g);if(r.vy>0&&r.y>=Y.fr-1-(r.k%3)){r.y=Y.fr-1-(r.k%3);r.land=1;}}}
  /* the intro: both frozen behind the main curtain; it rises; Tragedy's light comes on and she weeps, then Comedy's and she laughs */
  if(intro){const a=s.P[1],c=s.P[0];if(age>1.5&&a.act==='frozen'&&age<2.7)F.act(a,'intro',1.2);if(age>1.9&&c.act==='frozen'&&age<2.7)F.act(c,'intro',.8);
   if(age>=2.7&&age-dt<2.7){const on=s.P[gi],off=s.P[1-gi];F.act(off,'frozen',0);F.act(on,'in',.7);}}
  /* in play, between the beats: idle, with a flourish every few seconds */
  for(const p of s.P){if(dead)continue;if(p.ad&&p.at>=p.ad){const back=(s.p3!=null)?'duet':(p.n===gi||(intro&&p.lit))?'idle':'frozen';F.act(p,back,0);}
   if(p.act==='idle'&&p.at>p.nf){F.act(p,'flr',p.k==='c'?1.3:1.6);}
   if(p.act==='frozen'&&p.n===gi&&!intro&&ph<3)F.act(p,'idle',0);}
  /* the tears and the giggles: timed by the clock so they loop with no reset */
  s.t=(s.t||0)+dt;
  if(s.ro.length&&!dead)s.ro=[];},
 /* start a beat: what the player does, and for how long (0 = until told otherwise) */
 act(p,a,d){p.act=a;p.at=0;p.ad=d;p.pt=0;if(a==='flr')p.fv=(p.fv||0)+1;if(a==='idle')p.nf=3+Math.random()*3;},
 /* the pose for a player now: each beat is a few drawn poses stepped at its own rate */
 pose(s,p){const c=p.k==='c',t=s.t||0,f=(r,a,b)=>Math.floor(t*r)%2?b:a;
  switch(p.act){
   case'frozen':return'pose';
   case'intro':return c?f(6,'laugh0','laugh1'):f(4,'weep0','weep1');
   case'in':return c?f(6,'jazz0','jazz1'):f(4,'reach0','reach1');
   case'out':return p.at<.22?'bow0':c?f(6,'laugh0','laugh1'):f(4,'weep0','weep1');
   case'cue':return c?f(4,'point0','point1'):f(4,'point0','point1');
   case'shock':return'shock';case'crack':return'cshock';case'cbow':return'cbow';
   case'react':return c?f(8,'clap0','clap1'):f(4,'dab0','dab1');
   case'big':return c?f(6,'laugh0','laugh1'):'swoon';
   case'duet':return f(3,'duet0','duet1');
   case'flr':{const v=(p.fv||0)%3;if(c)return[f(6,'laugh0','laugh1'),f(5,'jazz0','jazz1'),f(4,'point0','point1')][v];return[f(4,'weep0','weep1'),f(3,'reach0','reach1'),f(4,'dab0','dab1')][v];}
   default:return c?f(3,'idle0','idle1'):f(2.5,'idle0','idle1');}},
 ev(s,n,o,A,g){if(!s.P)return;const F=this,ph=(s.l&&s.l.ph)||1;
  if(n==='tmswap'&&ph<3){const d=TMK.SW[ph>1?2:1];s.tc={t:0,d,ph,to:o.to!=null?o.to:1-(s.g|0)};}
  if(n==='tmmerge'){const p=s.P[o.g|0];if(p&&p.lit&&p.act!=='in'&&p.act!=='out')F.act(p,(o.l|0)>=6?'big':'react',(o.l|0)>=6?1.6:.8);if((o.l|0)>=6&&A&&A.shakeJar)A.shakeJar(2,.25);}
  if(n==='tmdrop'&&ph>2){const p=s.P[o.g|0];if(p)F.act(p,'flr',.7);}},
 /* the face override in phase 2: Comedy's grin goes manic, Tragedy's sob turns to a wail */
 mk(s,p,pn){if(s.p2t==null||s.dnt!=null)return null;const m=TMK.PO[p.k][pn].mk;if(p.k==='c'&&(m==='grin'||m==='laugh'))return'manic';if(p.k==='t'&&(m==='sob'||m==='hush'))return'wail';return null;},
 bg(c,g,s,t,A){if(!s.P)return;const F=this,T=F.th(g),Y=T.Y,Q=Y.Q,dead=s.dnt!=null,age=s.age;const u=U(s);if(u<=0)return;
  c.save();c.globalAlpha=Math.ceil(u*3)/3;const sm0=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;
  c.drawImage(T.bk,Y.ox,Y.oy);
  /* the house lights: down in phase 2 and 3 */
  if(s.p2t!=null&&!dead){c.drawImage(s.p2t<.15?T.d1:T.d2,Y.ox,Y.oy);}
  /* spotlights on whoever is lit, a brighter flick as each comes on */
  for(const p of s.P){if(!p.lit)continue;const S=F.spot(g,p.k),x=Y.cx+Math.round(p.x)*Q-Math.floor(S.w/2)*Q,y=Y.oy+S.top*Q,fl=age-p.on<.1?2:1;for(let k=0;k<fl;k++)c.drawImage(S.B,x,y);}
  /* the players: the frozen one first, the one in play on top */
  const ord=s.P.slice().sort((a,b)=>(a.lit?1:0)-(b.lit?1:0));
  for(const p of ord){const pn=F.pose(s,p),mk=F.mk(s,p,pn),m=p.lit?TMK.body(p.k,pn,mk):TMK.dim(p.k,pn,mk),x=Y.cx+Math.round(p.x)*Q,y=Y.fy;
   p.cv=p.cv||{keep:1};fxBlobI(c,x,y,Q,m,p.cv);
   /* the eyes: a white glint in each eye, on your fruit */
   for(const[i,j]of TMK.eyes(p.k,pn,p.g,mk)){c.fillStyle=p.lit?'#ffffff':'#c9c3d4';c.fillRect(x+i*Q,y+j*Q,Q,Q);}
   if(!p.lit)continue;
   const mm=TMK.body(p.k,pn,mk),hx=mm.hx,hy=mm.hy,fk=mm.mk;
   /* Tragedy's tears run off her mask: one drop at a time, each eye in turn, a cell a step */
   if(p.k==='t'&&(fk==='sob'||fk==='wail'||fk==='hush')){const T2=s.t*1.25,side=Math.floor(T2)%2?1:-1,ph2=T2%1,stp=Math.floor(ph2*10);if(stp<8){const ex=hx+side*4,ey=hy+2+stp;c.fillStyle='#d4f0ff';c.fillRect(x+ex*Q,y+ey*Q,Q,Q);if(stp>0){c.fillStyle='#7cc4ff';c.fillRect(x+ex*Q,y+(ey-1)*Q,Q,Q);}}}
   /* Comedy's giggles: little gold sparks round her head while she laughs */
   if(p.k==='c'&&(fk==='laugh'||fk==='manic'||pn.startsWith('clap'))){const st=Math.floor(s.t*6);[[-13,-9],[12,-12],[14,-1],[-14,1]].forEach(([a,b],n)=>{if((st+n)%2)return;const sx=x+(hx+a)*Q,sy=y+(hy+b)*Q;c.fillStyle=GD[1];c.fillRect(sx,sy,Q,Q);c.fillStyle=GD[0];for(const[e,f]of[[1,0],[-1,0],[0,1],[0,-1]])c.fillRect(sx+e*Q,sy+f*Q,Q,Q);});}}
  /* roses on the stage at the end */
  for(const r of s.ro){const rx=Y.cx+Math.round(r.x)*Q,ry=Y.oy+Math.round(r.y)*Q;for(const[a,b,col]of[[0,0,'#e63946'],[1,0,'#a3202c'],[0,-1,'#ff6b6b'],[1,-1,'#e63946'],[0,1,'#2f9e44'],[0,2,'#2f9e44'],[-1,1,'#51cf66']]){c.fillStyle=col;c.fillRect(rx+a*Q,ry+b*Q,Q,Q);}}
  /* the main curtain: down at the start, rises; falls again at the end */
  let mu=0;if(!dead&&age<1.5)mu=age<.4?1:1-sm((age-.4)/1.1);if(dead&&s.dnt>1.7)mu=sm((s.dnt-1.7)/.8);
  if(mu>0){const lift=Math.round((1-mu)*(Y.fr-Y.vr+14));c.save();c.beginPath();c.rect(Y.ox,Y.oy+(Y.vr-12)*Q,Y.gw*Q,(Y.fr-Y.vr+14)*Q);c.clip();c.drawImage(T.mc,Y.ox,Y.oy-lift*Q);c.restore();}
  c.drawImage(T.fr,Y.ox,Y.oy);
  c.imageSmoothingEnabled=sm0;c.restore();},
 /* the jar: a faint wash of whose game it is, the jar curtain when it swaps, and the plaque on the rim */
 back(c,g,s,t,A){if(!s.P||s.dnt!=null)return;const u=U(s);if(u<=0)return;c.save();c.globalAlpha=Math.ceil(u*3)/3*.05;c.fillStyle=s.g?'#3a86ff':'#e63946';c.fillRect(g.L,fxRim(g),g.R-g.L,g.bot-fxRim(g));c.restore();},
 front(c,g,s,t,A){if(!s.P)return;const F=this,Y=F.lay(g),Q=Y.Q,u=U(s);if(u<=0)return;c.save();c.globalAlpha=Math.ceil(u*3)/3*(s.dnt!=null?Math.max(0,1-s.dnt/.4):1);
  /* phase 2: a blackout, not the curtain. The lights snap off over the jar mid-drop and come up on the other game; a follow spot keeps the falling fruit in view */
  let rf=null;
  if(s.tc&&s.tc.ph>1){const tc=s.tc,[a,b,d]=tc.d,tt=tc.t,lv=tt<a?Math.ceil(tt/a*4):tt<a+b?4:Math.ceil((1-(tt-a-b)/d)*4);
   if(lv>0){const B=F.bo(g);c.imageSmoothingEnabled=false;c.drawImage(B.c[lv-1],B.x,B.y);if(lv>=4){c.fillStyle='#0c0612';c.fillRect(g.L-5,B.y,g.R-g.L+10,g.bot-B.y+5);}if(lv>=4){const m=PQ[tc.to?'t':'c'];F.pcv=F.pcv||{};fxBlobI(c,Y.cx,B.y+Math.round(B.h*.5)*Q,Q,m,F.pcv);}
    const l=s.l||{};if(l.dl!=null&&typeof drawFruit==='function'){const ci=Math.round((l.dx-B.x)/Q),cj=Math.round((l.dy-B.y)/Q),rc=Math.ceil(l.dr/Q);
     for(let j=-rc-2;j<=rc+2;j++)for(let i=-rc-2;i<=rc+2;i++){const dd=Math.hypot(i,j);if(dd<=rc+.9||(dd<=rc+1.9&&BY(ci+i,cj+j)<8)){c.fillStyle=dd<=rc+.9?'#fff1c8':'#d8b878';c.fillRect(B.x+(ci+i)*Q,B.y+(cj+j)*Q,Q,Q);}}
     rf=l;}}}
  else if(s.tc){const tc=s.tc,[a,b,d]=tc.d,tt=tc.t,e=tt<a?sm(tt/a):tt<a+b?1:1-sm((tt-a-b)/d),J=F.jc(g),L=g.L+Q,R0=g.R-Q,hw=Math.round((Y.cx-L)/Q),cl0=Math.round(hw*e);
   if(cl0>0){c.save();c.beginPath();c.rect(L,J.y,R0-L,J.h*Q);c.clip();c.imageSmoothingEnabled=false;c.drawImage(J.l,L+(cl0-J.w)*Q,J.y);c.drawImage(J.r,R0-cl0*Q,J.y);
    if(e>=1){const m=PQ[tc.to?'t':'c'];F.pcv=F.pcv||{};fxBlobI(c,Y.cx,J.y+Math.round(J.h*.42)*Q,Q,m,F.pcv);}c.restore();}}
  /* the plaque on the rim: whose game the next drop goes to. It turns edge-on for a moment when that changes */
  if(s.dnt==null){const pq=s.pq,fr=pq&&pq.f!=null&&pq.t<.24?(pq.t<.08?(pq.f?'t':'c'):pq.t<.16?'e':(pq.k?'t':'c')):(s.g?'t':'c');F.qcv=F.qcv||{};fxBlobI(c,Y.cx,fxRim(g)-2*Q,Q,PQ[fr],F.qcv);}
  if(rf)drawFruit(c,rf.dx,rf.dy,rf.dr,rf.dl);
  c.restore();},
 /* the phase 2 blackout over the jar: four dithered steps to black, on the boss grid, cached */
 bo(g){const Q=fxBP(g),rim=fxRim(g),k=[g.L,g.R,rim,g.bot,Q].join('|');if(this._b&&this._b.k===k)return this._b;const x0=g.L,w=Math.ceil((g.R-x0)/Q),h=Math.ceil((g.bot-rim)/Q),c=[];
  for(let n=1;n<=4;n++){const B=document.createElement('canvas');B.width=w*Q;B.height=h*Q;const b=B.getContext('2d');b.fillStyle='#0c0612';for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(BY(i,j)<n*4)b.fillRect(i*Q,j*Q,Q,Q);c.push(B);}
  return this._b={k,c,x:x0,y:rim,w,h};},
 /* the jar curtain, two panels of the same velvet as the stage's, a gold rod and fringe, cached */
 jc(g){const Q=fxBP(g),rim=fxRim(g),k=[g.L,g.R,rim,g.bot,Q].join('|');if(this._j&&this._j.k===k)return this._j;const w=Math.round(((g.L+g.R)/2-g.L)/Q)+2,h=Math.ceil((g.bot-rim)/Q)+1,mk=()=>{const B=document.createElement('canvas');B.width=w*Q;B.height=h*Q;return B;},l=mk(),r=mk(),xl=l.getContext('2d'),xr=r.getContext('2d');
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const pi=i%5;let col=VR[[1,0,1,2,3][pi]];if(j<2)col=j?GD[2]:GD[1];else if(j>=h-2)col=j===h-2?GD[1]:((i&1)?GD[2]:GD[3]);else if(i>=w-1)col=OK;else if(j<5&&BY(i,j)<(5-j)*3)col=VR[4];
   xl.fillStyle=col;xl.fillRect(i*Q,j*Q,Q,Q);xr.fillStyle=col;xr.fillRect((w-1-i)*Q,j*Q,Q,Q);}
  return this._j={k,l,r,w,h,y:rim};}};
})();
