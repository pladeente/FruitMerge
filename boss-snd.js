/* Boss sounds (v1.199, the user: every boss its own sounds, from its personality, actions and setting). All synthesised, no files.
   The kit first (one small synth), then a set per boss in BSND, then the watchers that play them:
   - BSND.<boss> = {in arrival, p2 phase 2, end defeat, id voice, am the setting (never played in the game: kept for the page of sounds and the songs), ...actions, w(s,R,p,dt) watches the scene's state, ev:{event:sound}}
   - v1.289 (the user, 31 Dec): dry, and a sound plays only when the boss does what you hear. Nothing runs on a timer of its own. p('x') is a move; p.i('x') is something he does only to pass the time (a wingbeat, a drum of the fingers): one of those in 14 s at most, and never within 1.5 s of a move
   - every sound is also SFX['boss.name'] (so mute and vibration work as for any sound); levels are evened out by BSV, measured, at the end of the file
   - bsTk and bsEvt are called by fxNew (fx.js) and only sound for the game on screen. bsOn(fx,k) = the real boss is on: the engine then leaves out its generic sound. Minions and cursed depths keep the generic ones. */
const [BSND,bsTk,bsEvt,bsOn]=(()=>{
const S={},K={ac:null,ks:{},nb:null,o:null,t:0,v:1,pn:0},R=(a=1,b)=>b==null?Math.random()*a:a+Math.random()*(b-a),I=n=>{const k=Math.floor(Math.random()*n);if(K.vt){K.o.gain.value*=K.vt[k]||1;K.vt=0;}return k;},one=a=>a[I(a.length)];
/* dry on purpose (the user, 31 Dec: no reverb): every sound goes straight to the game's volume */
function start(v){const a=ac();if(K.ac!==a){K.ac=a;K.ks={};K.nb=null;}
 if(!K.nb){const n=a.sampleRate*2|0,b=K.nb=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;}
 const G=a.createGain();G.gain.value=v;G.connect(master);K.o=G;K.t=a.currentTime+.006;K.pn=0;}
/* a param through [[seconds, value], ...]; a number holds */
function pts(q,p,t,lin){if(typeof p==='number'){q.setValueAtTime(p,t);return;}q.setValueAtTime(p[0][1],t+p[0][0]);for(let i=1;i<p.length;i++)lin?q.linearRampToValueAtTime(p[i][1],t+p[i][0]):q.exponentialRampToValueAtTime(Math.max(.01,p[i][1]),t+p[i][0]);}
const FT={lp:'lowpass',hp:'highpass',bp:'bandpass',pk:'peaking'},WV={s:'sine',t:'triangle',q:'square',w:'sawtooth'};let DRV=null;
/* source n to the speakers: o.f filters [kind, Hz or points, Q], o.dr drive, o.tr [Hz, depth, wave] tremolo, o.a attack, o.h share held before it fades, o.pn pan */
function out(n,t,d,o){const a=K.ac,ch=[];for(const f of o.f?Array.isArray(o.f[0])?o.f:[o.f]:[]){const b=a.createBiquadFilter();b.type=FT[f[0]];pts(b.frequency,f[1],t);b.Q.value=f[2]==null?1:f[2];if(f[3])b.gain.value=f[3];ch.push(b);}
 if(o.dr){const g=a.createGain();g.gain.value=o.dr;const w=a.createWaveShaper();if(!DRV){DRV=new Float32Array(257);for(let i=0;i<257;i++)DRV[i]=Math.tanh((i-128)/128*3);}w.curve=DRV;ch.push(g,w);}
 if(o.tr){const g=a.createGain(),L=a.createOscillator(),q=a.createGain();g.gain.value=1-o.tr[1]/2;q.gain.value=o.tr[1]/2;L.type=WV[o.tr[2]||'s'];pts(L.frequency,o.tr[0],t);L.connect(q).connect(g.gain);L.start(t);L.stop(t+d+.05);ch.push(g);}
 const e=a.createGain(),v=(o.v==null?.2:o.v),at=Math.min(o.a==null?.006:o.a,d*.9);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+at);if(o.h)e.gain.setValueAtTime(v,t+at+(d-at)*o.h);e.gain.exponentialRampToValueAtTime(.0004,t+d);ch.push(e);
 const pn=(o.pn||0)+K.pn;if(pn&&a.createStereoPanner){const p=a.createStereoPanner();if(o.p2!=null)pts(p.pan,[[0,cl1(pn)],[d,cl1(o.p2)]],t,1);else p.pan.value=cl1(pn);ch.push(p);}
 let m=n;for(const c of ch){m.connect(c);m=c;}m.connect(K.o);return e;}
const cl1=v=>Math.max(-1,Math.min(1,v)),len=(p,o)=>o.d||(typeof p==='number'?.2:p[p.length-1][0]);
/* O a tone, N noise, M a struck FM sound (ratio, index), B a bell or bar by partials, P a plucked string, V a voice through vowels, T a thump, Gr n scattered grains */
function O(w,p,o={}){const a=K.ac,t=K.t+(o.at||0),d=len(p,o),x=a.createOscillator();x.type=WV[w];pts(x.frequency,p,t);det(x,t,d,o);out(x,t,d,o);x.start(t);x.stop(t+d+.05);}
function det(x,t,d,o){if(o.vb){const L=K.ac.createOscillator(),g=K.ac.createGain();L.frequency.value=o.vr||5.5;g.gain.setValueAtTime(o.vl?0:o.vb,t);if(o.vl)g.gain.linearRampToValueAtTime(o.vb,t+o.vl);L.connect(g).connect(x.detune);L.start(t);L.stop(t+d+.05);}if(o.jt&&x.detune.setValueCurveAtTime){const n=Math.max(4,Math.round(d*(o.jr||26))),c=new Float32Array(n);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*o.jt;x.detune.setValueCurveAtTime(c,t,d);}}
function N(d,o={}){const t=K.t+(o.at||0),x=K.ac.createBufferSource();x.buffer=K.nb;x.loop=true;if(o.rt)x.playbackRate.value=o.rt;out(x,t,d,o);x.start(t,Math.random()*1.8);x.stop(t+d+.05);}
function M(f,r,ix,d,o={}){const a=K.ac,t=K.t+(o.at||0),c=a.createOscillator(),m=a.createOscillator(),g=a.createGain(),f0=typeof f==='number'?f:f[0][1];pts(c.frequency,f,t);m.frequency.value=f0*r;g.gain.setValueAtTime(f0*r*ix,t);g.gain.exponentialRampToValueAtTime(Math.max(.01,f0*r*ix*(o.ie||.02)),t+d*(o.id||.6));m.connect(g).connect(c.frequency);out(c,t,d,o);for(const x of[c,m]){x.start(t);x.stop(t+d+.05);}}
const BP={bell:[[.5,.5,1.2],[1,1,1],[1.19,.5,.8],[1.5,.35,.7],[2,.6,.55],[2.74,.3,.35],[3.76,.2,.22]],glass:[[1,1,1],[2.32,.5,.6],[4.25,.35,.35],[6.63,.2,.2]],iron:[[1,1,.8],[1.47,.8,.7],[2.09,.7,.5],[2.56,.5,.45],[3.39,.45,.3],[4.8,.3,.2]],wood:[[1,1,1],[2.57,.5,.4],[4.95,.25,.2]],gong:[[1,1,1.2],[1.35,.7,1.1],[1.72,.6,1],[2.13,.6,.9],[2.67,.5,.8],[3.31,.4,.6],[4.17,.3,.5]],tine:[[1,1,1],[5.4,.25,.18],[8.9,.08,.08]],box:[[1,1,1],[2,.15,.5],[3.95,.3,.35],[8.2,.08,.1]]};
function B(k,f,d,o={}){for(const[r,v,u]of BP[k])if(f*r<15000)O('s',f*r,Object.assign({},o,{d:d*u,v:(o.v==null?.2:o.v)*v,a:o.a||.002}));}
function P(f,d,o={}){const a=K.ac,sr=a.sampleRate,br=o.b==null?.5:o.b,dm=o.dm||.996,k=[Math.round(f*4),br,dm].join();let b=K.ks[k];if(!b){const n=Math.min(sr*2.2,sr*Math.max(.4,d*1.1))|0,p=Math.max(2,Math.round(sr/f)),y=new Float32Array(p);b=a.createBuffer(1,n,sr);const c=b.getChannelData(0);let z=0;for(let i=0;i<p;i++){z+=((Math.random()*2-1)-z)*(.15+br*.85);y[i]=z;}for(let i=0,j=0;i<n;i++){const j2=j+1>=p?0:j+1,v=y[j];c[i]=v;y[j]=(v+y[j2])*.5*dm;j=j2;}if(Object.keys(K.ks).length>50)K.ks={};K.ks[k]=b;}
 const x=a.createBufferSource(),t=K.t+(o.at||0);x.buffer=b;if(o.bd)pts(x.playbackRate,o.bd,t);out(x,t,d,Object.assign({a:.001},o));x.start(t);x.stop(t+d+.05);}
const VF={a:[730,1090,2440],e:[530,1840,2480],i:[280,2250,2900],o:[500,850,2400],u:[320,800,2240],r:[490,1350,1690],m:[250,900,2200],n:[270,1500,2500],x:[660,1720,2410]};
/* V: vowels as letters spread over the length, pitch points, o.sz throat size (under 1 is a bigger creature), o.br breath, o.gl [Hz, depth] growl, o.sub an octave below, o.nv no voice (a whisper) */
function V(vw,p,o={}){const a=K.ac,t=K.t+(o.at||0),d=len(p,o),mx=a.createGain(),sm=a.createGain(),z=o.sz||1,src=[];
 if(!o.nv){for(const[m,g]of o.sub?[[1,1],[.5,o.sub]]:[[1,1],[1.006,.6]]){const x=a.createOscillator(),q=a.createGain();x.type=WV[o.w||'w'];q.gain.value=g;pts(x.frequency,typeof p==='number'?p*m:p.map(([u,f])=>[u,f*m]),t);det(x,t,d,o);x.connect(q).connect(mx);src.push(x);}}
 if(o.br||o.nv){const x=a.createBufferSource(),q=a.createGain();x.buffer=K.nb;x.loop=true;q.gain.value=o.nv?1.6:o.br*1.6;x.connect(q).connect(mx);src.push(x);}
 [[0,1,7],[1,.7,9],[2,.35,10]].forEach(([k,g,q])=>{const b=a.createBiquadFilter(),w=a.createGain();b.type='bandpass';b.Q.value=q*(o.q||1);w.gain.value=g*2.2;const n=vw.length;pts(b.frequency,n<2?VF[vw][k]*z:[...vw].map((c,i)=>[d*i/(n-1),VF[c][k]*z]),t,1);mx.connect(b).connect(w).connect(sm);});
 out(sm,t,d,Object.assign({a:.02,h:.55},o,o.gl?{tr:[o.gl[0],o.gl[1],o.gl[2]||'w']}:{}));for(const x of src){x.start(t);x.stop(t+d+.05);}}
const T=(f,o={})=>{O('s',[[0,f*2.4],[.035,f*1.1],[o.d||.22,f*.7]],Object.assign({v:.4,a:.002},o));if(o.ck!==0)N(.03,{at:o.at,v:(o.v||.4)*.4,f:['lp',o.ck||900]});},Gr=(n,d,f,at=0)=>{for(let i=0;i<n;i++)f(at+R(d),i,i/n);};
/* L a laugh of n syllables, o.st apart, falling by o.fl; J gibberish of n syllables */
const L=(n,o)=>{for(let i=0;i<n;i++){const u=i/n,f=o.f*(1-(o.fl||0)*u)*R(.97,1.03),d=o.sd||o.st*.75,at=(o.at||0)+i*o.st*(1+(o.sl||0)*u);if(o.hb)N(.04,{at,v:o.v*o.hb,f:['bp',1500*(o.sz||1),1]});V(o.vw||'a',[[0,f*1.12],[d*.3,f*1.05],[d,f*.82]],Object.assign({},o,{at:at+.012,d:0,v:o.v*(1-.45*u),f:0}));}},
 J=(n,o)=>{let at=o.at||0;for(let i=0;i<n;i++){const d=R(.05,.13)*(o.ln||1),f=o.f*R(.75,1.4);V(one(['ai','oe','u','ia','e','ou','x','i']),[[0,f],[d*.5,f*R(.9,1.35)],[d,f*R(.7,1.1)]],Object.assign({},o,{at,v:o.v*R(.6,1),f:0}));at+=d*R(.95,1.7);}return at;};
/* shared matter, each boss tunes its own: cl a click of wood, metal or bone; sh a pane of glass; bub one bubble; drip a drop in water; step a shoe */
const bub=(f,o={})=>O('s',[[0,f],[o.d||.07,f*(o.u||2.1)]],Object.assign({v:.16,a:.004},o)),drip=(at=0,v=.16,f=1500)=>{bub(f*.7,{at,v,d:.03,u:1.9});bub(f*.45,{at:at+.05,v:v*.7,d:.07,u:1.7});},
 sh=(at,v,n,lo=2200,hi=7000)=>{N(.05,{at,v:v*1.1,f:['hp',2500]});N(.3,{at,v:v*.35,f:['hp',5200]});Gr(n,.45,(q,i)=>O('s',R(lo,hi),{at:q,d:R(.05,.3),v:v*R(.15,.5),a:.001}),at+.01);},
 mt=(f,at,v,d=.3,ix=2.4)=>M(f,1.414,ix,d,{at,v,a:.001,id:.5}),cr=(at,v,f=1800)=>N(R(.012,.05),{at,v,f:['bp',f*R(.6,1.5),2],a:.001}),thn=(at,v,d=2)=>{N(.25,{at,v:v*.9,f:['hp',[[0,3500],[.25,900]]]});N(d,{at:at+.05,v,a:.03,f:['lp',[[0,900],[d*.3,260],[d,70]]],tr:[7,.7,'t']});N(d*.7,{at:at+d*.25,v:v*.6,a:.12,f:['lp',160]});};
const def=(k,o)=>{S[k]=o;};

/* ---- depth 1 bosses ---- */
/* The Fog: a wraith with a lantern on a foggy shore. It never speaks, it breathes; foghorns, a bell buoy, a chain creaking */
def('fog',{
 in(){O('w',[[0,73],[.4,82],[1.9,80]],{a:.5,h:.6,v:.22,f:['lp',[[0,160],[.7,620],[1.9,240]],1.5]});O('w',[[0,109],[.4,123],[1.9,121]],{a:.5,h:.6,v:.15,f:['lp',[[0,200],[.7,800],[1.9,260]],1.5]});V('uo',[[0,1],[1.7,1]],{nv:1,at:.9,v:.22,a:.7,h:.3,sz:.8});for(const q of[1.2,1.55])O('w',[[0,310],[.16,370],[.28,290]],{at:q,v:.035,f:['bp',1300,7],jt:60});},
 p2(){O('w',[[0,116],[1.7,110]],{a:.15,h:.6,v:.15,f:['lp',800,2]});O('w',[[0,164],[1.7,155]],{a:.15,h:.6,v:.12,f:['lp',1000,2]});for(const[q,f,pn]of[[.1,620,-.7],[.45,780,.7],[.85,930,0]])O('s',[[0,f*.7],[.3,f*1.5],[.95,f*.6]],{at:q,v:.15,a:.12,vb:85,vr:8.5,h:.4,pn});for(let i=0;i<6;i++)mt(620+i%2*140,.05+i*.17,.07,.1,3);},
 end(){N(2.2,{v:.34,a:.35,f:['bp',[[0,350],[.7,1700],[2.2,260]],1.4]});V('oua',[[0,1],[1.8,1]],{nv:1,at:.35,v:.2,a:.2,sz:.75});O('s',[[0,610],[1.6,170]],{at:.4,v:.07,vb:90,vr:7,a:.1,h:.3});},
 lamp(){sh(0,.22,14,1800,5200);N(.5,{at:.03,v:.2,a:.02,f:['lp',[[0,1400],[.5,200]]]});mt(410,.16,.07,.4);mt(330,.34,.05,.35);},
 id(){let q=0;for(const w of one([['e','ia','u'],['oa','i'],['u','xe','i','o']])){V(w,[[0,1],[.26,1]],{nv:1,at:q,v:.2,a:.05,d:.26,sz:.95,h:.3});q+=R(.2,.34);}N(.7,{at:q,v:.06,a:.2,f:['bp',2600,3]});},
 am(){const k=I(3);if(k===0){O('w',[[0,87],[.3,92],[1.8,91]],{a:.5,h:.6,v:.14,f:['lp',340,1]});}else if(k===1){for(const q of[0,.62,1.9])B('bell',392,1.5,{at:q,v:.07*R(.5,1),a:.01});}else for(const q of[0,.42])O('w',[[0,250],[.18,330],[.36,235]],{at:q,v:.05,f:['bp',1200,8],jt:80});},
 w(s,R,p){if(s.dnt>=.3&&R.o('l',1))p('lamp');}});

/* The Glutton: a huge caterpillar in the leaves. Clicks, rustles, eats loudly, burps, laughs with its mouth full */
def('glut',{
 in(){Gr(26,1.2,(q,i,u)=>N(.05,{at:q,v:.09,f:['bp',R(2500,5200),1.4]}));for(let i=0;i<9;i++)cr(.15+i*.13-i*i*.004,.2,1500+i%2*500);V('uou',[[0,78],[.3,96],[.75,62]],{at:1.15,v:.3,sz:.62,gl:[24,.8],br:.4});N(.3,{at:1.75,v:.12,a:.08,f:['bp',[[0,500],[.3,1500]],3]});},
 clack(){for(const[q,f]of[[0,1250],[.1,1050],[.24,1300],[.33,1100]]){B('wood',f,.09,{at:q,v:.2});N(.02,{at:q,v:.2,f:['bp',2600,2]});}N(.5,{at:.36,v:.12,a:.06,f:['bp',[[0,3000],[.5,5000]],1.6]});},
 dive(){N(.36,{v:.2,a:.16,f:['bp',[[0,400],[.3,1900],[.36,900]],1.4]});V('uo',[[0,90],[.3,150]],{v:.14,sz:.6,gl:[30,.8]});},
 crunch(){for(let k=0;k<2;k++){const q=k*.17;N(.09,{at:q,v:.34,f:['bp',[[0,1900],[.09,700]],1.2],a:.002});Gr(6,.08,x=>cr(x,.2,2400),q);N(.12,{at:q+.06,v:.16,f:['lp',[[0,700],[.12,260]],4]});}},
 gulp(){O('s',[[0,300],[.09,130],[.17,210]],{v:.3,a:.01});N(.1,{v:.12,f:['lp',500,3]});},
 burp(){V('oax',[[0,82],[.12,96],[.55,58]],{v:.42,sz:.7,gl:[27,.95,'q'],br:.3});N(.1,{at:.56,v:.1,f:['bp',900,2]});},
 hehe(){L(4,{f:92,st:.19,fl:.25,vw:'uo',sz:.62,v:.32,gl:[30,.7],br:.5,hb:.5});for(let i=0;i<5;i++)bub(R(260,420),{at:.05+i*.16,v:.08});},
 p2(){let q=0;for(let i=0;i<15;i++){B('wood',i%2?1250:980,.07,{at:q,v:.16+i*.008});N(.015,{at:q,v:.2,f:['bp',2600,2]});q+=.12-i*.006;}for(const[a,f,d]of[[1,150,.16],[1.2,190,.16],[1.4,250,.6]])V(d>.3?'xaao':'xa',[[0,f*.8],[d*.4,f*1.2],[d,f*.7]],{at:a,v:.42,sz:.78,gl:[31,.9,'q'],br:.6});N(.1,{at:2,v:.34,f:['bp',[[0,1900],[.1,600]],1.2]});for(let i=0;i<5;i++)bub(R(240,420),{at:.95+i*.2,v:.1});},
 end(){V('iax',[[0,420],[.5,560],[1.2,190]],{v:.24,sz:.75,vb:60,vr:13,br:.4});V('uou',[[0,120],[.9,46]],{at:.75,v:.34,sz:.55,gl:[18,.9],br:.4});Gr(30,1.2,(q,i,u)=>N(R(.03,.09),{at:q,v:.12,f:['bp',R(900,3600),2]}),1.7);T(62,{at:1.65,v:.4});},
 id(){for(let i=0;i<3;i++)cr(i*.08,.14,1500);V('ou',[[0,74],[.4,66]],{at:.3,v:.2,sz:.6,gl:[22,.7],br:.4});},it:[7,12],
 am(){Gr(14,.8,q=>N(R(.03,.1),{at:q,v:.07,f:['bp',R(3000,6500),1.2]}));if(I(2))for(let i=0;i<4;i++)N(.05,{at:.9+i*.13,v:.05,f:['bp',1500,2]});},
 w(s,R,p){const m=s.md;if(R.e('r',m==='rear'))p('clack');if(R.e('d',m==='dive'))p('dive');if(R.e('b',s.bp&&s.gl!=null&&s.gl<1.2))p('burp');if(R.k('l',s.lf))p('hehe');},ev:{gmunch:'crunch',glut:'gulp',gmark:'id'}});

/* The Syrup: a slow, smug bottle. Everything glugs, stretches and sticks */
def('sticky',{
 glug(n,at,f,v){for(let i=0;i<n;i++){const q=at+i*.15;O('s',[[0,f*(1+i*.07)],[.05,f*2.2],[.11,f*1.5]],{at:q,v,a:.01});O('t',[[0,f*3],[.1,f*3.6]],{at:q,v:v*.2,a:.01,f:['bp',f*3.2,4]});}},
 in(){B('glass',640,.7,{v:.13});N(.35,{at:.05,v:.06,a:.1,f:['bp',2200,3]});S.sticky.glug(5,.45,150,.32);B('wood',820,.08,{at:1.35,v:.2});},
 fling(){O('t',[[0,140],[.28,620],[.4,240]],{v:.17,a:.05,vb:120,vr:19,f:['lp',1600,3]});N(.25,{at:.08,v:.08,a:.1,f:['bp',[[0,500],[.25,1600]],4]});},
 coat(){N(.2,{v:.3,f:['lp',[[0,1500],[.2,240]],3]});O('s',[[0,210],[.16,75]],{v:.3});for(let i=0;i<3;i++)bub(R(190,300),{at:.16+i*.09,v:.12,d:.09});},
 stick(){N(.05,{v:.2,f:['lp',800,2]});O('w',[[0,95],[.22,310],[.26,190]],{at:.05,v:.08,f:['bp',900,5],tr:[38,.9,'q']});bub(240,{at:.3,v:.16,d:.05});},
 p2(){sh(0,.2,8,1600,4200);cr(.12,.3,3200);cr(.22,.3,2600);for(let i=0;i<14;i++)bub(R(110,260),{at:.25+i*.085*R(.7,1.2),v:.22,d:R(.07,.15)});V('uou',[[0,66],[.5,88],[1.2,52]],{at:.35,v:.3,sz:.6,gl:[13,.8],br:.2});},
 end(){Gr(26,.9,q=>bub(R(400,1400),{at:q,v:.05,d:.03}));N(1,{v:.08,a:.3,f:['hp',4500]});V('oue',[[0,150],[.5,190],[.95,88]],{at:.1,v:.2,sz:.7,vb:40,vr:9});N(1.2,{at:1.05,v:.06,a:.3,f:['bp',310,14]});},
 pop(){O('s',[[0,320],[.05,1100]],{v:.4,a:.001,d:.07});N(.04,{v:.25,f:['bp',1400,1]});S.sticky.glug(6,.2,120,.25);},
 id(){V('mum',[[0,98],[.35,130],[.8,84]],{v:.24,sz:.66,a:.1,vb:25,vr:5,br:.05});S.sticky.glug(2,.85,170,.16);},
 am(){O('s',[[0,900],[.04,1500]],{v:.08,a:.002});bub(170,{at:.32,v:.16,d:.16,u:1.6});if(I(2))bub(130,{at:.8,v:.14,d:.2,u:1.5});},
 w(s,R,p){if(R.e('f',s.l.st))p('fling');if(R.e('c',s.ct>0))p('coat');if(s.cp&&R.o('p',1))p('pop');},ev:{bstick:'stick'}});

/* The Padlock: iron in a dungeon. Chains, bolts and a rusty throat */
const chain=(n,d,at,v,f=1500)=>Gr(n,d,q=>{mt(f*R(.7,1.6),q,v*R(.4,1),R(.04,.11),3);},at),bolt=(at,v)=>{T(88,{at,v,d:.3,ck:1600});B('iron',235,.6,{at,v:v*.5});N(.04,{at,v:v*.6,f:['hp',1800]});};
def('lock',{
 in(){chain(34,.8,0,.12);N(.8,{v:.05,a:.2,f:['bp',2600,2]});bolt(.95,.45);B('iron',470,.5,{at:1.12,v:.08});},
 p2(){for(let i=0;i<9;i++){const q=.05+i*.09-i*i*.003;mt(620+i*70,q,.14,.07,4);cr(q,.18,2400);}chain(20,.6,.2,.12,1100);bolt(.95,.45);O('w',[[0,900],[.9,60]],{at:.15,v:.07,f:['lp',1800,3],tr:[24,.6,'q']});V('ro',[[0,58],[.8,44]],{at:.95,v:.3,sz:.5,gl:[21,.9],br:.5});},
 end(){for(const q of[0,.12,.26])cr(q,.35,2900);O('w',[[0,240],[.2,330]],{at:.27,v:.07,f:['bp',1700,8],jt:120});bolt(.5,.3);B('iron',700,.9,{at:.5,v:.16});chain(44,1,.6,.14,1300);T(70,{at:1.35,v:.35});mt(300,1.4,.14,.6);chain(8,.5,1.6,.07,1700);},
 id(){O('w',[[0,190],[.35,260],[.75,170]],{v:.07,f:['bp',1500,9],jt:180,a:.05});V('ru',[[0,54],[.5,46]],{at:.6,v:.22,sz:.5,gl:[17,.95,'q'],br:.4});chain(3,.2,1.1,.06);},
 am(){const k=I(3);if(k===0){drip(0,.13);drip(R(.7,1.3),.08);}else if(k===1)chain(7,.7,0,.05,1700);else{N(1.8,{v:.07,a:.7,f:['bp',420,5]});}}});

/* The Mirror: a clown in a hall of mirrors. Slide whistle, honks, squeaks, a music box out of tune */
const slw=(p,o)=>{O('s',p,Object.assign({vb:35,vr:7,v:.16,a:.02,h:.8},o));N(p[p.length-1][0],Object.assign({v:.02,f:['bp',2400,3],a:.02,h:.8},{at:o&&o.at}));},honk=(at,f,v=.2)=>{O('w',[[0,f*.9],[.03,f],[.2,f*.93]],{at,v,f:['bp',950,2.2],h:.7,dr:1.5});O('q',[[0,f*.45],[.2,f*.46]],{at,v:v*.4,f:['bp',700,2],h:.7});},mbx=(n,at,v)=>{B('box',523*Math.pow(2,n/12),1.1,{at,v});B('box',523*Math.pow(2,(n+.35)/12),.8,{at:at+.012,v:v*.4});};
def('mirror',{
 in(){[[0,7],[.14,8],[.28,7],[.42,4],[.56,3],[.7,4],[.9,11]].forEach(([q,n])=>{const f=392*Math.pow(2,n/12);O('q',f,{at:q,d:.13,v:.05,vb:30,vr:7,h:.6,f:['lp',2600]});O('w',f*1.5,{at:q,d:.12,v:.03,vb:35,vr:6.3,h:.6,f:['lp',2200]});});honk(1.12,250);honk(1.34,186);},
 gig(){L(7,{f:R(400,470),st:.095,fl:-.25,vw:'i',sz:1.05,v:.2,br:.25,hb:.4});V('ia',[[0,620],[.25,390]],{at:.7,v:.14,br:.3});},
 honk(){honk(0,262);honk(.21,262);},
 squeak(){for(const q of[0,.17,.3])O('s',[[0,1500],[.06,2300],[.1,1800]],{at:q,v:.09,vb:180,vr:40});},
 jug(){[0,.24,.48,.72].forEach((q,i)=>{O('s',[[0,420+i%3*110],[.06,900+i%3*200]],{at:q,v:.18,a:.002});N(.02,{at:q,v:.1,f:['bp',1800,2]});});},
 peek(){slw([[0,480],[.32,1150]],{v:.1});O('s',[[0,1600],[.04,2400]],{at:.42,v:.1});},
 dash(){slw([[0,420],[.4,1750],[1,520]],{v:.17});for(let i=0;i<9;i++)N(.025,{at:i*.1,v:.1,f:['bp',1100+i%2*500,3]});},
 boing(){for(const q of[0,.09]){O('t',[[0,240],[.06,520],[.4,210]],{at:q,v:.2,vb:260,vr:17,f:['lp',2200]});}B('glass',1320,.6,{at:.05,v:.08});B('glass',1760,.6,{at:.14,v:.07});},
 p2(){for(const[q,v]of[[0,.3],[.07,.2],[.18,.26]])cr(q,v,3600);sh(.18,.14,10,2600,7500);L(6,{at:.35,f:150,st:.17,fl:.3,vw:'ax',sz:.8,v:.32,gl:[37,.6],br:.4,hb:.5});[0,1,6,7].forEach((n,i)=>mbx(n-12,.4+i*.2,.05));},
 pane(){sh(0,.2,R(8,14)|0,R(1600,2600),R(5200,8200));},
 end(){L(3,{f:430,st:.13,fl:.1,vw:'a',v:.2,br:.3,hb:.4});V('ao',[[0,560],[.5,240]],{at:.42,v:.18,vb:50,vr:9});[[1.75,233],[2.05,220],[2.35,208],[2.65,196]].forEach(([q,f],i)=>O('w',[[0,f*.97],[.06,f],[i>2?.6:.24,f*.95]],{at:q,v:.12,vb:i>2?70:0,vr:6,h:.6,a:.03,f:['bp',[[0,500],[.1,1300],[.24,600]],2]}));},
 am(){const a=one([[0,3,7,6,3],[7,6,3,1,0],[12,11,7,8]]);a.forEach((n,i)=>mbx(n,i*.3+(i>2?.04*i:0),.055));},
 w(s,R,p){if(s.dnt!=null){(s.shd||[]).forEach((v,i)=>{if(v&&R.o('s'+i,1))p('pane');});return;}const c=s.cm>=0&&s.cs===0?s.cp||'':'';if(R.n('c',c)&&c){if(c.startsWith('laugh'))R.t-(R.sw||-9)<4?p('gig'):p.i('gig');else if(c==='point')p.i('honk');else if(c==='wave0')p.i('squeak');else if(c==='jug0')p.i('jug');else if(c==='peek')p.i('peek');}},
 ev:{mswap:'dash',mswapd:(o,p,s,R)=>{R.sw=R.t;p('boing');}}});

/* ---- depth 2 ---- */
/* The Hourglass: a sandstorm with something in the glass. Sand, wine glass hum, cracks, dry lightning */
def('hour',{
 in(){N(2.2,{v:.2,a:1.2,f:['bp',[[0,900],[1.3,3400],[2.2,2200]],1]});N(2.2,{v:.2,a:1,f:['bp',[[0,180],[1.3,520],[2.2,260]],2]});for(const[f,q]of[[523,.3],[527,.3],[784,.8]])O('s',f,{at:q,d:1.7,v:.06,a:.7,h:.2,tr:[4.3,.5]});},
 tick(i){B('glass',1900+(i||0)*230,.35,{v:.13});cr(0,.35,4200);cr(.03,.25,3300);N(.5,{at:.06,v:.07,a:.05,f:['hp',4200]});},
 zap(){Gr(12,.2,q=>cr(q,.22,R(2500,6000)));N(.7,{at:.12,v:.14,a:.03,f:['lp',[[0,500],[.7,110]]],tr:[11,.8,'t']});},
 p2(){let q=0;for(let i=0;i<16;i++){B('glass',1250+i*95,.16,{at:q,v:.1+i*.005});q+=.13-i*.0065;}N(1,{at:.1,v:.16,a:.9,f:['bp',[[0,1800],[1,5200]],2]});V('xaoo',[[0,112],[.2,170],[.95,64]],{at:1.1,v:.4,sz:.62,br:1.3,gl:[43,.7]});B('gong',98,1.2,{at:1.1,v:.2});N(.9,{at:1.1,v:.2,f:['bp',[[0,3800],[.9,1100]],1]});},
 end(){O('s',[[0,900],[.44,1900]],{v:.1,a:.2,vb:110,vr:23,h:.9});for(const q of[.08,.2,.29,.36,.41])cr(q,.3,3800);sh(.45,.34,26,1700,8000);N(2,{at:.5,v:.24,a:.05,h:.3,f:['bp',[[0,4200],[2,1500]],.9]});V('oau',[[0,140],[1.4,48]],{at:.5,v:.2,br:2,sz:.6});},
 id(){V('ei',[[0,1],[.4,1]],{nv:1,v:.12,a:.12,sz:1.1});N(.8,{at:.35,v:.1,a:.1,f:['bp',[[0,3800],[.8,2300]],2]});},
 am(){N(1.1,{v:.05,a:.4,f:['bp',[[0,4200],[1.1,3300]],3]});O('s',[[0,784],[1.6,780]],{at:.1,v:.05,a:.6,h:.2,tr:[3.7,.6]});if(I(2))B('glass',2350,.4,{at:R(.5,1),v:.04});},
 w(s,R,p){if(s.dnt!=null)return;const n=s.nc0||0;if(R.nc!=null&&n>R.nc)p('tick',n);R.nc=n;if(R.k('z',s.lz))p.i('zap');},ev:{hrmark:'id'}});

/* The Swarm: wings, always moving across the ears */
const bz=(f,d,o)=>O('w',Array.isArray(f)?f:[[0,f],[d,f*R(.92,1.08)]],Object.assign({v:.05,jt:70,jr:34,tr:[f0(f)*.51,.35],f:[['hp',260],['bp',[[0,900],[d*.5,1900],[d,1000]],1]]},o)),f0=f=>Array.isArray(f)?f[0][1]:f;
def('swarm',{
 in(){for(let i=0;i<7;i++)bz([[0,150+i*17],[1.1,215+i*19],[2,180+i*15]],2,{at:i*.07,v:.075,a:.9,h:.3,pn:-.8+i*.1,p2:.8-i*.12});Gr(12,.7,q=>cr(q,.08,4800),1.1);},
 dive(){for(let i=0;i<3;i++)bz([[0,250+i*26],[.16,420+i*34],[.42,190+i*14]],.42,{at:i*.05,v:.1,a:.06,h:.4,pn:R(-.8,0),p2:R(0,.8)});},
 p2(){for(let i=0;i<8;i++)bz([[0,190+i*21],[.4,340+i*33],[1.4,270+i*24]],1.4,{at:i*.03,v:.09,a:.12,h:.5,dr:1.5,pn:i%2?.7:-.7,p2:i%2?-.7:.7});for(let i=0;i<22;i++)B('wood',2600+i%3*300,.025,{at:.1+i*.045,v:.07});},
 end(){for(let i=0;i<8;i++)bz([[0,240+i*18],[.3,360+i*30],[1+i*.1,560+i*40]],1+i*.1,{at:i*.06,v:.08,a:.03,pn:0,p2:i%2?1:-1});bz([[0,230],[.5,270],[.9,120],[1.1,60]],1.1,{at:1.3,v:.08,p2:.3});N(.03,{at:2.42,v:.12,f:['lp',1200]});},
 id(){const d=R(.5,1);bz([[0,R(190,240)],[d*.5,R(260,330)],[d,R(170,210)]],d,{v:.07,a:d*.4,h:.1,pn:-.9,p2:.9});},
 am(){for(let k=0;k<3;k++)for(let i=0;i<4;i++)O('s',4300+k*40,{at:k*.42+i*.045,d:.035,v:.035,a:.008});},ev:{drop:(o,p,s,R)=>{if((R.dn=(R.dn||0)+1)%3===1)p('dive');},swlay:'id'}});

/* The Rot: a warty toad ogre in a bog. Croaks, hops, wheezes spores */
const croak=(at,f,d,v,sz=.6)=>V('oao',[[0,f*.8],[d*.6,f*1.15],[d,f*.9]],{at,v,sz,gl:[29,1,'q'],br:.25,a:.02,h:.7});
def('rot',{
 in(){for(const q of[.1,.5,.9]){N(.16,{at:q,v:.24,f:['lp',[[0,900],[.16,260]],4]});T(68,{at:q,v:.3,ck:0});}croak(1.35,88,.42,.4);croak(1.9,74,.55,.42);},
 gulp(){O('s',[[0,150],[.16,90],[.3,170]],{v:.32,a:.04});N(.25,{v:.08,a:.1,f:['lp',420,4]});},
 leap(){N(.8,{v:.16,a:.3,f:['bp',[[0,260],[.45,900],[.8,320]],1.3]});croak(0,125,.16,.26);},
 land(){T(52,{v:.6,d:.4,ck:700});N(.35,{v:.34,f:['lp',[[0,1700],[.35,220]],2.5]});Gr(9,.4,q=>N(.04,{at:q,v:.1,f:['bp',R(500,1400),3]}),.1);},
 puff(){N(.5,{v:.13,a:.12,f:['bp',[[0,1400],[.5,480]],1.2]});V('ue',[[0,1],[.4,1]],{nv:1,v:.14,a:.1,sz:.6});},
 mould(){bub(R(300,420),{v:.13,d:.05});N(.35,{at:.04,v:.12,a:.04,f:['bp',[[0,3200],[.35,1100]],1.2]});Gr(5,.25,q=>bub(R(700,1300),{at:q,v:.04,d:.025}),.08);},
 p2(){croak(0,70,.5,.55,.5);croak(.55,96,.3,.4,.5);V('oax',[[0,64],[.2,82],[.8,42]],{at:.95,v:.5,sz:.48,gl:[23,1,'q'],br:.5});for(let i=0;i<8;i++)bub(R(120,300),{at:.3+i*.15,v:.12,d:.1});},
 end(){croak(0,120,.2,.35);O('w',[[0,190],[.5,120],[1.1,150],[2,48]],{at:.25,v:.17,f:['bp',[[0,900],[2,300]],2],tr:[[[0,38],[2,14]],.95,'q'],jt:120,h:.6});N(1.7,{at:.3,v:.08,a:.2,f:['bp',[[0,1200],[1.7,300]],1]});T(60,{at:2.1,v:.3});N(.25,{at:2.1,v:.2,f:['lp',500,3]});},
 am(){const k=I(3);if(k===0)for(let i=0;i<5;i++)bub(R(150,420),{at:i*R(.1,.22),v:.1,d:.08});else if(k===1){croak(0,150,.14,.08,.85);croak(.22,158,.14,.08,.85);croak(.9,118,.2,.06,.8);}else croak(0,84,.36,.2);},
 w(s,R,p){if(R.n('st',s.st)){if(s.st==='crouch')R.lp=p.i('gulp');else if(R.lp&&s.st==='air')p('leap');else if(R.lp&&s.st==='land'){R.lp=0;p('land');}}if(R.k('pf',s.pf))p.i('puff');},ev:{mould:'mould'}});

/* The Taxman: hard shoes in the rain, and the tax office behind him: a machine that swallows coins and cackles */
const shoe=(at,v,f=1)=>{N(.018,{at,v:v*.9,f:['bp',1900*f,1.5]});B('wood',330*f,.06,{at,v:v*.7});N(.012,{at:at+.055,v:v*.5,f:['bp',2700*f,2]});},add=(at,v)=>{for(let i=0;i<3;i++)cr(at+i*.05,v,2300);N(.12,{at:at+.18,v:v*.8,f:['bp',1100,2]});B('iron',900,.12,{at:at+.18,v:v*.4});};
def('tax',{
 in(){for(let i=0;i<5;i++)shoe(i*.27,.24,i%2?1:.93);add(1.45,.2);B('bell',1568,.7,{at:1.75,v:.12});V('nxm',[[0,150],[.18,185],[.3,140]],{at:2.05,v:.2,q:1.4});},
 coin(){O('s',[[0,700],[.45,2100]],{at:.16,v:.06,a:.1,h:.6,vb:200,vr:26});for(const[q,v]of[[.76,.2],[.82,.12],[.87,.08]]){B('iron',2700*R(.9,1.1),.18,{at:q,v:v*.6});cr(q,v,4600);}},
 gulp(){O('s',[[0,220],[.1,95]],{v:.3});mt(170,.04,.16,.25);for(let i=0;i<3;i++){const q=.2+i*.22;V('xa',[[0,205-i*14],[.16,150-i*10]],{at:q,v:.3,w:'q',q:1.6,sz:.8,gl:[60,.6,'q'],br:.3});}add(.95,.13);},
 bolt(){thn(0,.3,1.3);},
 p2(){for(const q of[0,.32]){T(80,{at:q,v:.5,d:.2,ck:2200});N(.09,{at:q,v:.35,f:['lp',1400]});}for(const[q,f]of[[.62,147],[.8,139],[1,104]])for(const m of[1,1.5,2.01])O('w',f*m,{at:q,d:q>.9?.7:.15,v:.08,a:.02,h:.6,f:['lp',[[0,500],[.1,1900],[.3,900]],1]});},
 end(){O('w',[[0,520],[1.5,38]],{v:.13,h:.7,f:['lp',[[0,2400],[1.5,200]],3]});Gr(16,.9,q=>cr(q,.12,3000));N(.4,{at:.5,v:.25,f:['lp',[[0,2000],[.4,200]]]});for(let i=0;i<12;i++)shoe(.35+i*.145,.2*(1-i*.07),1.1);V('ao',[[0,250],[.3,330],[.6,220]],{at:.1,v:.2,q:1.3,vb:40,vr:10});},
 id(){V('nn',[[0,130],[.1,150]],{v:.18,q:1.5});V('nmx',[[0,128],[.2,165],[.32,120]],{at:.18,v:.2,q:1.5});},
 am(){if(I(2)){add(0,.08);add(.4,.07);B('bell',1568,.4,{at:.8,v:.03});}else{N(1.8,{v:.08,a:.7,f:['hp',3200]});Gr(12,1.5,q=>cr(q,.04,3500));}},
 w(s,R,p){if(R.d('e',s.eat)&&R.g('e',5))p('gulp');if(R.d('b',s.bolt?.3-s.bolt.t:null))p.i('bolt');},ev:{tax:'coin',txtag:'id',txtake:'coin'}});

/* The Clock: a brass owl in a tower clock. A metal hoot, a winding spring, ticks that press harder as your time runs out */
const hoot=(at,f,d,v)=>{O('s',[[0,f*.93],[.06,f],[d,f*.9]],{at,v,a:.03,h:.6,vb:18,vr:6});M([[0,f*.93],[.06,f],[d,f*.9]],2.01,.9,d,{at,v:v*.5,a:.03,h:.5,id:1,ie:.5});N(d,{at,v:v*.16,a:.03,f:['bp',f*2,3]});},rat=(n,at,st,v,f=1700)=>{for(let i=0;i<n;i++){N(.012,{at:at+i*st,v,f:['bp',f*(1+i*.02),3]});mt(f*.9,at+i*st,v*.4,.03,3);}};
def('clock',{
 in(){rat(14,0,.055,.2);B('gong',131,1.6,{at:.9,v:.12});hoot(1.05,392,.3,.24);hoot(1.42,311,.55,.24);},
 tick(i=0,u=0){B('wood',(i%2?760:980)*(1+.12*u),.045,{v:.06+.16*u});N(.01,{v:.08+.12*u,f:['bp',3200,2]});},
 cuck(){hoot(0,466,.17,.3);hoot(.2,349,.32,.3);B('bell',1047,.8,{at:.02,v:.09});B('bell',784,.9,{at:.21,v:.09});},
 p2(){N(1.1,{v:.2,a:.05,h:.4,f:['bp',[[0,5200],[1.1,2600]],.9]});for(let i=0;i<11;i++)mt(210+i%3*60,.1+i*.09,.1,.09,5);hoot(.45,233,.75,.34);O('w',[[0,60],[1,96]],{at:.1,v:.08,f:['lp',700,4],tr:[13,.8,'q']});},
 end(){for(const[q,f]of[[0,300],[.14,420],[.33,250]])O('t',[[0,f],[.05,f*2.4],[.5,f*.8]],{at:q,v:.18,vb:320,vr:21,f:['lp',3000]});Gr(16,1.3,q=>B('iron',R(900,3000),R(.08,.3),{at:q,v:.06}),.1);T(80,{at:.05,v:.4});hoot(.9,330,.4,.2);O('s',[[0,247],[1.2,92]],{at:1.35,v:.22,a:.04,h:.5,vb:40,vr:4});B('gong',98,1.6,{at:1.5,v:.1});},
 am(){if(I(2)){N(.8,{v:.07,a:.05,f:['hp',3600]});rat(5,.5,.09,.05,2200);}else B('gong',165,1.8,{v:.05});},
 w(s,R,p){const k=s.l.ck||0;if(s.dnt==null&&k>0){const n=Math.floor(k*(s.p2t!=null?7:9));if(n!==R.tk&&n>0&&s.age>2)p('tick',n,k);R.tk=n;}else R.tk=0;},ev:{cuckoo:'cuck'}});

/* The Gambler: a slot machine that cheats. Each result has its own sound, and he laughs at the bad ones */
const haha=(at,n,f,v)=>{for(let i=0;i<n;i++)V('xa',[[0,f*1.15],[.13,f*.85]],{at:at+i*.19,v:v*(1-i*.12),w:'q',q:1.5,gl:[48,.5,'q'],sz:.9});},arp=(ns,at,st,v,b=523,w='q',d=.09)=>ns.forEach((n,i)=>O(w,b*Math.pow(2,n/12),{at:at+i*st,d,v,h:.4}));
def('gamble',{
 in(){B('iron',2400,.25,{v:.1});cr(.06,.2,3800);rat(3,.12,.07,.12,2600);arp([0,4,7,12,7,12,16,19,24],.45,.07,.06);for(const f of[131,196])O('w',f,{at:.45,d:.8,v:.05,f:['lp',900]});haha(1.25,3,190,.26);},
 spin(){O('w',[[0,130],[.22,260]],{v:.08,f:['lp',1500,3]});N(.05,{at:.2,v:.3,f:['lp',1600]});B('iron',500,.2,{at:.2,v:.1});let q=.28;while(q<1.22){N(.012,{at:q,v:.12,f:['bp',2100,2]});O('q',880+Math.floor(q*13)%3*110,{at:q,d:.02,v:.025});q+=.034+Math.pow(q,2)*.04;}[.75,1,1.25].forEach((x,i)=>{T(150+i*26,{at:x,v:.32,d:.1,ck:2400});O('q',440+i*110,{at:x,d:.09,v:.05});});},
 skull(){B('gong',73,1.4,{v:.3});T(55,{v:.5,d:.5});for(let i=0;i<8;i++)B('wood',700+i%2*160,.04,{at:.15+i*.06,v:.13});haha(.4,3,120,.34);},
 bust(){for(const[q,f]of[[0,175],[.17,165],[.34,117]])O('q',[[0,f],[q>.3?.55:.13,f*(q>.3?.7:1)]],{at:q,v:.12,h:.7,f:['lp',1500]});haha(.65,3,175,.28);},
 lemon(){O('w',[[0,700],[.35,980],[.8,410]],{v:.09,vb:140,vr:14,f:['bp',1500,3],h:.6});N(.3,{at:.05,v:.14,a:.06,f:['bp',[[0,2600],[.3,900]],3]});haha(.6,2,215,.26);},
 cherry(){for(const q of[0,.13]){B('bell',1319,.7,{at:q,v:.11});B('bell',q?2093:1661,.7,{at:q,v:.1});}arp([12,16,19,24,28],.24,.05,.04,523,'t',.16);},
 seven(){for(let i=0;i<16;i++)B('bell',i%2?1760:2217,.16,{at:i*.07,v:.1});arp([0,4,7,12,4,7,12,16,7,12,16,19,12,16,19,24],.05,.08,.07);Gr(30,1.7,q=>{B('iron',R(2300,3400),.12,{at:q,v:.05});},.3);V('eea',[[0,180],[.3,300],[.7,150]],{at:.5,v:.16,w:'q',q:1.5});},
 sour(){O('w',[[0,520],[.1,760],[.3,330]],{v:.07,vb:160,vr:18,f:['bp',1700,4]});N(.12,{v:.12,f:['bp',2300,3]});},
 p2(){for(let i=0;i<6;i++)O('q',i%2?466:622,{at:i*.13,d:.12,v:.1,h:.8,f:['lp',2600]});Gr(14,.7,q=>cr(q,.18,R(1500,5000)),.1);haha(.85,5,150,.36);O('w',[[0,60],[1.2,120]],{at:.2,v:.1,f:['lp',600,4],tr:[17,.8,'q']});},
 end(){arp([24,19,23,16,18,12,13,7,6,1,0,-5],0,.055,.07);O('w',[[0,180],[.68,900]],{v:.09,f:['lp',2400,4],tr:[26,.7,'q'],h:.9});haha(.1,2,240,.2);},
 burst(){T(70,{v:.55,d:.4});N(.5,{v:.35,f:['lp',[[0,4000],[.5,250]]]});Gr(34,1.5,q=>B('iron',R(2100,3600),R(.06,.16),{at:q,v:.055}),.08);O('w',[[0,300],[1.1,40]],{at:.3,v:.09,f:['lp',1100]});},
 am(){if(I(2)){B('iron',2700,.2,{v:.06});B('iron',2350,.15,{at:.11,v:.04});cr(.2,.06,4200);}else arp([12,16,19,16],0,.11,.018,523,'q',.08);},
 w(s,R,p){if(s.pay&&R.o('b',1))p('burst');},ev:{slot:'spin',sour:'sour',slotd:(o,p)=>p(o.k)}});

/* The Twins: two evil cherries on one stem, one a low brute, one a high cackler */
const brt=(at,f,d,v)=>V('uo',[[0,f*.9],[d*.4,f*1.2],[d,f*.75]],{at,v,sz:.62,gl:[27,.8],br:.35,pn:-.45}),imp=(at,f,d,v)=>V('xi',[[0,f*.9],[d*.4,f*1.25],[d,f*.9]],{at,v,sz:1.15,gl:[52,.5],br:.3,pn:.45});
def('twins',{
 in(){N(.5,{v:.14,a:.4,f:['bp',[[0,2400],[.5,500]],1]});},
 land(){T(58,{v:.6,d:.4,ck:1100});N(.25,{v:.25,f:['lp',[[0,1800],[.25,200]],2]});brt(.4,95,.5,.36);L(5,{at:.75,f:520,st:.1,vw:'i',sz:1.15,v:.2,br:.3,hb:.4,pn:.45});},
 spit(d){const f=d?1.7:1;N(.09,{v:.12,a:.05,f:['bp',1200*f,3],pn:d?.45:-.45});N(.05,{at:.1,v:.4,f:['bp',900*f,1.2],a:.001,pn:d?.45:-.45});O('s',[[0,300*f],[.09,90*f]],{at:.1,v:.34,pn:d?.45:-.45});N(.05,{at:.4,v:.16,f:['lp',1100]});for(let i=0;i<3;i++)N(.07,{at:.52+i*.17,v:.1,f:['bp',[[0,500*f],[.07,1100*f]],4],pn:d?.45:-.45});},
 snarl(){brt(0,82,.42,.4);imp(.22,430,.3,.26);brt(.5,98,.26,.36);imp(.62,520,.22,.26);for(const q of[.2,.21,.66])B('wood',1500,.05,{at:q,v:.16});},
 p2(){for(const[q,k]of[[0,0],[.24,1],[.46,0],[.66,1],[.83,0],[.98,1]])k?V('xi',[[0,480+q*160],[.09,680+q*200],[.17,430]],{at:q,v:.27,sz:1.15,gl:[61,.7],br:.4,pn:.6}):V('oa',[[0,92],[.08,128],[.2,74]],{at:q,v:.4,sz:.6,gl:[27,.8],br:.4,pn:-.6});V('ouo',[[0,82],[.9,61]],{at:1.18,v:.34,sz:.58,gl:[25,.8],br:.4,pn:-.5});V('iai',[[0,620],[.25,980],[.95,700]],{at:1.18,v:.2,sz:1.18,vb:90,vr:13,br:.2,pn:.5});},
 end(){imp(0,640,.3,.26);brt(.1,150,.32,.34);},
 bite(){N(.12,{v:.5,f:['bp',[[0,2200],[.12,600]],1]});T(75,{v:.45});N(.3,{at:.05,v:.25,f:['lp',[[0,1200],[.3,200]],4]});V('iu',[[0,560],[1,130]],{at:.35,v:.18,sz:1.1,vb:60,vr:9,br:.2,pn:.45});V('ou',[[0,120],[1.1,44]],{at:.55,v:.3,sz:.6,vb:40,vr:6,br:.3,pn:-.45});T(62,{at:1.6,v:.28});},
 id(){if(I(2)){L(4,{f:R(480,560),st:.09,vw:'i',sz:1.15,v:.17,br:.3,pn:.45});brt(.5,86,.2,.26);}else{brt(0,78,.34,.28);imp(.4,470,.12,.16);imp(.55,560,.14,.16);}},
 am(){drip(0,.1,900);if(I(2))drip(.6,.08,760);V('u',[[0,1],[.6,1]],{nv:1,at:.9,v:.08,a:.25,sz:.6,pn:-.4});},
 w(s,R,p){if(s.thd&&R.o('t',1))p('land');if(s.bit&&R.o('b',1))p('bite');if(R.e('s',s.snt!=null))p.i('snarl');(s.h||[]).forEach((h,d)=>{if(R.e('h'+d,h.st==='spit'))p('spit',d);});},ev:{twhook:'id'}});

/* The Miser: a goblin chief and his gang round a fire. Chatter, small feet, coins bitten to test them */
const gob=(n,at,v,f=360,o)=>J(n,Object.assign({at,v,f,sz:1.25,q:1.3,br:.25,gl:[70,.35]},o)),feet=(n,at,st,v)=>{for(let i=0;i<n;i++)N(.02,{at:at+i*st,v:v*R(.6,1),f:['bp',[700,950][i%2]*R(.9,1.1),2.5]});};
def('miser',{
 in(){feet(16,0,.065,.2);gob(6,.25,.18,420);gob(5,.7,.18,330);chain(10,.35,1.15,.08,2300);V('xeo',[[0,120],[.2,165],[.45,95]],{at:1.45,v:.34,sz:.85,gl:[34,.7],br:.4});},
 pick(){feet(8,0,.05,.18);N(.1,{at:.42,v:.18,a:.05,f:['bp',[[0,700],[.1,2400]],2]});for(const q of[.5,.56])B('iron',2600,.14,{at:q,v:.1});L(3,{at:.6,f:430,st:.1,vw:'i',sz:1.25,v:.17,gl:[70,.4],br:.3});},
 zip(){O('q',[[0,300],[.12,1500]],{v:.035,tr:[90,.9,'q'],f:['bp',1800,1]});B('glass',1900,.3,{at:.42,v:.07});Gr(4,.1,q=>cr(q,.06,5000),.4);},
 heh(){L(5,{f:118,st:.2,fl:.2,vw:'xe',sz:.85,v:.32,gl:[36,.8],br:.6,hb:.6});},
 bite(){B('iron',3100,.4,{at:.0,v:.12});N(.04,{v:.22,f:['bp',2200,2]});V('nm',[[0,130],[.22,175]],{at:.22,v:.2,sz:.85,gl:[30,.5]});},
 p2(){V('xao',[[0,130],[.2,210],[.7,85]],{v:.38,sz:.8,gl:[38,.9],br:.6});gob(7,.3,.16,480);feet(18,.2,.045,.16);},
 lid(){T(70,{v:.55,d:.35,ck:1500});B('iron',310,.8,{v:.2});B('glass',900,.5,{at:.02,v:.1});V('ae',[[0,115],[.22,92]],{at:.35,v:.26,sz:.85,gl:[36,.8],br:.4});},
 end(){sh(0,.3,20,1500,6500);O('q',[[0,1200],[.5,200]],{at:.05,v:.05,tr:[70,.9,'q']});V('ao',[[0,230],[.25,320],[.9,120]],{at:.2,v:.3,sz:.85,gl:[34,.6],br:.4});for(let i=0;i<4;i++){J(6,{at:.35+i*.22,v:.17*(1-i*.15),f:460+i*70,sz:1.25,q:1.3,br:.3,pn:i%2?.7:-.7});}feet(34,.5,.05,.13);chain(12,.6,.4,.07,2500);},
 id(){gob(3+I(4),0,.15,R(320,460),{pn:R(-.6,.6)});if(I(2))gob(2+I(3),.55,.13,R(380,520),{pn:R(-.6,.6)});},
 am(){Gr(12,1.4,q=>cr(q,R(.04,.14),R(900,2600)));N(1.4,{v:.05,a:.4,f:['lp',420]});},
 w(s,R,p){if(s.dnt!=null)return;if(R.k('c',s.ck)&&R.g('h',6))p('heh');if(R.e('b',s.bit&&s.bt>=0))p.i('bite');if(s.ff&&s.ff.sl&&R.o('l',1))p('lid');},ev:{pick:'pick',mzgold:'pick',mzboo:'id',charge:(o,p,s,R)=>{if(R.g('z',1.6))p('zip');}}});

/* Cold Snap: a mountain that is awake. Lake ice pinging, wind, and a voice as slow as a glacier */
const ping=(at,v,f=1)=>{O('s',[[0,3400*f],[.05,1500*f],[.5,420*f]],{at,v,a:.001});O('s',[[0,5200*f],[.03,2300*f],[.25,700*f]],{at:at+.012,v:v*.4,a:.001});};
def('ice',{
 in(){N(2.2,{v:.24,a:1,f:['bp',[[0,500],[1.1,1250],[2.2,600]],6]});ping(.5,.14);ping(.95,.1,1.2);V('ouo',[[0,46],[.9,58],[1.8,40]],{at:.7,v:.4,sz:.42,br:.7,a:.4,gl:[11,.4]});Gr(7,.9,q=>B('glass',R(2600,5200),.5,{at:q,v:.03}),1);},
 warn(){for(let i=0;i<7;i++)cr(i*.11*R(.8,1.1),.12+i*.03,2600);ping(.3,.1,.8);O('s',[[0,62],[.9,88]],{v:.2,a:.4});},
 rush(){N(1,{v:.36,a:.42,f:['lp',[[0,350],[.5,2300],[1,300]],1]});T(60,{at:.5,v:.4,d:.35});Gr(9,.4,q=>cr(q,.1,2200),.45);},
 aval(){N(2.4,{v:.5,a:.7,h:.3,f:['lp',[[0,220],[.9,1700],[2.4,160]],1],tr:[9,.5,'t']});O('s',[[0,40],[.8,62],[2.2,34]],{v:.35,a:.5,h:.4});Gr(26,1.8,q=>cr(q,.14,1500),.2);},
 freeze(){N(.35,{v:.12,a:.02,f:['hp',[[0,3000],[.35,8000]]]});[2093,2637,3136,3951].forEach((f,i)=>B('glass',f,.5,{at:i*.035,v:.07}));for(const q of[.05,.11,.16])cr(q,.14,4200);},
 shat(){sh(0,.26,12,2400,7800);ping(0,.12,1.3);},
 p2(){T(46,{v:.6,d:.7,ck:2600});ping(.03,.24,.8);ping(.2,.18,.6);V('oaao',[[0,44],[.4,74],[1.6,38]],{at:.15,v:.55,sz:.4,br:1,gl:[17,.6],sub:.6,a:.12});},
 end(){ping(0,.2,.7);ping(.18,.16,.55);ping(.42,.13,.9);for(let i=0;i<9;i++)cr(i*.06,.26,2600);V('oau',[[0,86],[1.3,34]],{at:.1,v:.28,sz:.5,br:.6});Gr(10,1,x=>B('glass',R(2300,4600),.35,{at:x,v:.05}),.5);for(let i=0;i<6;i++)drip(1.6+i*.22*R(.8,1.2),.14,1700);},
 melt(){for(const[q,f]of[[0,3100],[.05,2500],[.11,2050]]){cr(q,.16,3600);B('glass',f,.22,{at:q,v:.06});}drip(.2,.13,1500);drip(.42,.09,1250);},
 fall(){N(1.9,{v:.5,a:.05,f:['lp',[[0,2400],[1.9,120]],1]});T(44,{v:.6,d:.8});Gr(24,1.4,q=>{cr(q,.14,1200);if(I(3)<1)T(R(70,120),{at:q,v:.14,d:.12});});},
 id(){V('uou',[[0,40],[.8,49],[1.7,37]],{v:.34,sz:.42,br:.5,a:.4,gl:[8,.4]});},
 am(){if(I(2)){ping(0,.09,R(.8,1.3));if(I(2))ping(.35,.05,1.5);}else N(2.2,{v:.12,a:.9,f:['bp',[[0,700],[1,1300],[2.2,650]],9]});},
 w(s,R,p){if(R.e('w',s.wn!=null))p('warn');if(R.e('a',!!s.av)&&!(s.dnt!=null)&&!R.bg&&R.g('a',5))p('rush');if(!s.av)R.bg=0;if(s.col&&R.o('c',1))p('fall');},ev:{aval:(o,p,s,R)=>{R.bg=1;p('aval');},freeze:'freeze',fbx:'shat',bmelt:'melt'}});

/* ---- depth 3 ---- */
/* The Quarry: a mine cart, a lever and a foreman who only grumbles. Every sound is a step of the machine */
const clat=(at,v,k=1)=>{N(.03,{at,v,f:['bp',1500*k,2]});B('iron',360*k,.1,{at,v:v*.5});N(.02,{at:at+.05,v:v*.7,f:['bp',1100*k,2]});};
def('stone',{
 in(){for(const f of[466,622,784])O('t',[[0,f*.8],[.12,f],[.9,f],[1.15,f*.7]],{v:.08,a:.05,h:.8,vb:15,vr:6});N(1.1,{v:.09,a:.05,h:.7,f:['bp',1900,1.2]});for(let i=0;i<6;i++)clat(1.05+i*.14,.13);V('ro',[[0,92],[.2,112],[.45,78]],{at:1.75,v:.3,sz:.72,gl:[26,.6],br:.3});},
 roll(){let q=0,st=.21;for(let i=0;i<13;i++){clat(q,.1+i*.011,1+i*.012);q+=st;st*=.9;}N(1.5,{v:.09,a:1,f:['bp',[[0,260],[1.5,620]],2]});},
 clang(){B('iron',270,.7,{v:.26});T(82,{v:.4,ck:1800});chain(4,.2,.1,.08,1300);},
 tip(){O('w',[[0,170],[.16,300]],{v:.08,f:['bp',1300,7],jt:140});N(.04,{at:.18,v:.3,f:['bp',1700,1.5]});B('iron',520,.2,{at:.18,v:.12});N(.3,{at:.2,v:.13,f:['bp',[[0,900],[.3,350]],1]});T(66,{at:.6,v:.46,d:.25,ck:700});Gr(6,.3,x=>cr(x,.12,900),.62);},
 winch(){rat(10,0,.12,.1,900);},
 p2(){cr(0,.2,4000);N(.28,{v:.08,a:.1,f:['hp',5200]});T(42,{at:.3,v:.7,d:.8,ck:3000});N(1.5,{at:.3,v:.5,f:['lp',[[0,3200],[1.5,130]],1]});Gr(16,1,q=>T(R(80,170),{at:q,v:.14,d:.1,ck:700}),.55);V('eao',[[0,130],[.18,190],[.5,110]],{at:.95,v:.36,sz:.72,gl:[31,.7],br:.4});},
 end(){O('w',[[0,1700],[.8,2400],[1,1500]],{v:.055,vb:90,vr:31,f:['bp',2300,6],a:.2,h:.7});let q=0,st=.14;for(let i=0;i<12;i++){clat(q,.17,1.1+i*.03);q+=st;st*=.88;}V('aoa',[[0,190],[.3,260],[.8,150]],{at:.15,v:.26,sz:.75,vb:50,vr:8});},
 crash(){B('iron',210,1,{v:.3});sh(0,.12,5,1200,3000);T(56,{v:.6,d:.4});Gr(10,.9,q=>B('iron',R(260,900),.3,{at:q,v:.07}),.15);},
 blast(){T(62,{v:.6,d:.4,ck:1600});N(.5,{v:.4,a:.002,f:['lp',[[0,5200],[.12,1400],[.5,160]],1],dr:2});Gr(9,.5,q=>T(R(110,240),{at:q,v:.12,d:.08,ck:1400}),.12);},
 cave(){N(1.8,{v:.42,a:.12,f:['lp',[[0,900],[1.8,110]],1],tr:[8,.5,'t']});Gr(20,1.3,q=>T(R(55,140),{at:q,v:.17,d:.14,ck:600}));},
 id(){V(one(['rou','oru','uor']),[[0,88],[.25,104],[.5,72]],{v:.26,sz:.7,gl:[25,.7],br:.3});V('u',[[0,84],[.2,70]],{at:.55,v:.2,sz:.7,gl:[25,.7],br:.3});},
 am(){const k=I(3);if(k<2)for(let i=0;i<3;i++){B('iron',1500,.35,{at:i*.5,v:.055});cr(i*.5,.08,3000);}else{drip(0,.1,1100);Gr(5,.5,q=>cr(q,.06,900),.5);}},
 w(s,R,p){if(R.n('c',s.cs)){if(s.cs==='dn')p('roll');else if(s.cs==='wt')p('clang');else if(s.cs==='up'&&R.g('u',4))p('winch');}if(R.k('y',s.yk)||R.e('f',s.fy&&!(s.yk>0)))p('tip');if(s.fly&&R.o('r',1))p('crash');if(s.cave&&R.o('v',1))p('cave');},ev:{qrblast:'blast',qrlit:(o,p,s,R)=>{if(R.g('i',9))p('id');}}});

/* The Pruner: a giant pair of rusty shears that enjoys its work */
const snip=(at,v,k=1)=>{N(.07,{at,v:v*.5,a:.05,f:['bp',[[0,2600*k],[.07,5200*k]],3]});mt(1900*k,at+.07,v*.5,.14,1.6);N(.02,{at:at+.07,v,f:['hp',3000]});mt(2850*k,at+.075,v*.3,.22,1.2);};
def('prune',{
 in(){for(const[q,f]of[[0,1500],[.38,1900]]){N(.32,{at:q,v:.13,a:.22,f:['bp',[[0,f],[.32,f*2.6]],8]});O('s',[[0,f],[.32,f*1.6]],{at:q,v:.03,a:.2,vb:90,vr:60});}O('w',[[0,150],[.28,230]],{at:.8,v:.09,f:['bp',1500,8],jt:200});snip(1.15,.3,.7);snip(1.4,.34,.7);snip(1.55,.36,.8);},
 whet(){N(.26,{v:.16,a:.2,f:['bp',[[0,1800],[.26,5000]],7]});},
 cut(){snip(0,.5,.62);T(110,{at:.07,v:.3,d:.14,ck:2000});Gr(9,.35,q=>N(.04,{at:q,v:.09,f:['bp',R(2500,5500),1.5]}),.1);},
 p2(){N(1.2,{v:.2,a:.1,h:.6,f:['bp',[[0,3000],[.6,5600],[1.2,4200]],5]});O('w',[[0,420],[.4,900],[1.2,760]],{v:.06,f:['bp',2600,3],tr:[41,.8,'q'],h:.6});Gr(26,1,q=>cr(q,.12,6000),.1);for(const q of[1.15,1.3,1.42])snip(q,.4,.75);},
 end(){snip(0,.3,.8);O('w',[[0,260],[.34,520]],{v:.09,f:['bp',1900,7],jt:220,a:.1});},
 pop(){O('s',[[0,500],[.05,1500]],{v:.24,d:.07,a:.001});mt(1200,.01,.14,.5);for(const[q,f]of[[.35,520],[.62,430],[1.1,610]]){B('iron',f,.8,{at:q,v:.17});N(.05,{at:q,v:.2,f:['hp',2500]});}rat(6,1.3,.06,.05,2500);},
 id(){snip(0,.2);snip(.16,.2,1.05);if(I(2))snip(.42,.2,.95);},
 am(){Gr(16,1,q=>N(R(.04,.12),{at:q,v:.05,f:['bp',R(2600,5600),1]}));if(I(2))for(const[q,a,b]of[[.2,2600,3300],[.34,3400,2500],[.5,2900,3600]])O('s',[[0,a],[.09,b]],{at:q,v:.03});},
 w(s,R,p){if(R.d('l',s.lg?s.lg.t:null))p('whet');if(R.e('s',s.lg&&s.lg.sn))p('cut');if(s.pop&&R.o('b',1))p('pop');},ev:{prnew:'id'}});

/* The Storm: a thunderbird. Raptor screams, wingbeats, rain on the glass */
const cry=(at,f,d,v)=>{O('w',[[0,f*.8],[d*.12,f*1.25],[d,f*.62]],{at,v,a:.015,h:.5,vb:140,vr:47,f:['bp',[[0,f*1.6],[d,f]],2.2],dr:1.4});O('s',[[0,f*1.6],[d*.12,f*2.4],[d,f*1.2]],{at,v:v*.35,a:.02,h:.4,vb:60,vr:47});N(d*.7,{at,v:v*.5,a:.02,f:['bp',f*2,2]});};
def('storm',{
 in(){thn(0,.36,2.2);cry(.75,1500,.9,.2);for(const q of[.2,.62,1.05])N(.3,{at:q,v:.16,a:.12,f:['lp',[[0,250],[.12,700],[.3,200]],2]});},
 bolt(){cry(0,1700,.6,.2);Gr(9,.12,q=>cr(q,.36,R(2000,6000)),.02);thn(.04,.5,2);O('s',[[0,420],[1.1,110]],{at:.35,v:.1,vb:150,vr:6,a:.1,h:.4});N(1.2,{at:.3,v:.13,a:.3,f:['bp',[[0,1300],[1.2,300]],3],tr:[[[0,5],[1.2,13]],.8]});},
 wing(){N(.34,{v:.2,a:.14,f:['lp',[[0,180],[.14,720],[.34,160]],2]});},
 p2(){Gr(16,.25,q=>cr(q,.38,R(2200,7000)));thn(.05,.6,2.6);cry(.4,1350,.75,.26);cry(1.2,1650,1,.26);O('w',98,{at:.2,d:1.4,v:.06,f:['bp',2200,2],tr:[31,1,'q'],a:.2});},
 end(){cry(0,1600,.7,.22);cry(.8,1200,1,.13);thn(.1,.2,1.8);N(2.4,{at:.5,v:.1,a:.3,f:['hp',[[0,2600],[2.4,6500]]]});[523,659,784,988,1175,1319,1568,1976].forEach((f,i)=>P(f,1.4,{at:1.5+i*.09,v:.13,b:.35}));},
 id(){cry(0,R(1300,1650),.5,.11);},
 am(){if(I(2))thn(0,.13,2.4);else{N(2,{v:.11,a:.9,f:['hp',2400]});Gr(14,1.7,q=>cr(q,.05,3800));}},
 w(s,R,p){if(s.dnt==null&&R.k('g',s.gu))p.i('wing');},ev:{storm:'bolt',smmark:'id'}});

/* The Thief: a cat burglar under a neon sign. Tiptoes in plucked strings, never a loud step */
const piz=(n,at,v,b=196)=>P(b*Math.pow(2,n/12),.35,{at,v,b:.3,dm:.985}),snk=(at,v)=>{for(let i=0;i<5;i++){N(.045,{at:at+i*.1,v:v*.9,f:['bp',5200,2]});V('i',[[0,340],[.05,300]],{at:at+i*.1+.02,v:v*.8,br:1,sz:1.05});}};
def('thief',{
 in(){[0,1,3,1,0,-1,-2,-5].forEach((n,i)=>{piz(n,i*.19,.3);if(i%2)piz(n-12,i*.19,.2);});V('i',[[0,1],[.45,1]],{nv:1,at:1.6,v:.02});N(.5,{at:1.6,v:.12,a:.08,h:.5,f:['bp',3800,1.8]});},
 wind(){P(147,.3,{v:.26,b:.4,bd:[[0,.8],[.28,1.5]]});},
 jump(){N(.35,{v:.13,a:.05,f:['bp',[[0,600],[.35,3000]],2]});[0,3,6,9,12,15].forEach((n,i)=>piz(n,i*.035,.16,262));},
 grab(){N(.12,{v:.2,a:.05,f:['hp',[[0,2500],[.12,6500]]]});for(const q of[.1,.15,.22])B('tine',2093*R(.95,1.1),.35,{at:q,v:.09});},
 land(){N(.07,{v:.2,f:['lp',500,2]});piz(-5,.02,.26);piz(-12,.1,.28);},
 snick(){snk(0,.13);},
 p2(){for(let i=0;i<18;i++)B('bell',2489,.09,{at:i*.055,v:.075});O('w',[[0,520],[.45,1050],[.9,520],[1.35,1050],[1.7,620]],{at:.1,v:.07,h:.8,f:['bp',1400,1.2]});snk(.95,.14);},
 end(){for(const q of[0,.62])O('q',2350,{at:q,d:.5,v:.05,vb:110,vr:27,h:.85,f:['bp',2400,2]});[0,1,3,6,3,1,0,-1,-3,-5,-6,-8].forEach((n,i)=>piz(n+12,.3+i*.085,.22));chain(7,.4,.4,.07,2600);V('ao',[[0,300],[.2,420],[.4,260]],{at:.1,v:.17,br:.4});N(.25,{at:1.5,v:.15,f:['bp',1300,1]});B('iron',620,.4,{at:1.52,v:.12});},
 am(){if(I(2)){for(const[q,d]of[[0,.35],[.45,.08],[.6,.6]])O('w',120,{at:q,d,v:.045,h:.9,f:['bp',2400,1.5]});}else{V('iau',[[0,520],[.25,690],[.75,430]],{v:.05,sz:1.2,vb:20,vr:6});}},
 w(s,R,p){if(R.n('s',s.st)){if(s.st==='crouch')p('wind');else if(s.st==='jump')p('jump');else if(s.st==='land')p('land');}if(R.e('w',s.sw))p('grab');if(R.k('k',s.snk))R.sk=.35;if(R.sk>0&&(R.sk-=R.dt)<=0&&R.g('k',6))p('snick');}});

/* The Tide: a sea serpent and its moon. Conch, surf that rises with the line, a hiss like spray */
const wave=(at,d,v,f=1400)=>{N(d,{at,v,a:d*.4,f:['lp',[[0,260],[d*.4,f],[d,220]],1]});N(d*.6,{at:at+d*.35,v:v*.35,a:d*.08,f:['hp',3200]});},conch=(at,f,d,v)=>{for(const[m,g]of[[1,1],[2,.5],[3,.28],[4,.1]])O('s',[[0,f*m*.94],[.15,f*m],[d,f*m*.98]],{at,v:v*g,a:.12,h:.7,vb:12,vr:5,vl:.4});N(d,{at,v:v*.12,a:.1,h:.6,f:['bp',f*2,2]});};
def('tide',{
 in(){wave(0,2.4,.4,1800);conch(.5,196,.55,.22);conch(1.1,294,1.1,.24);},
 rise(){wave(0,1.7,.18,1100);for(let i=0;i<4;i++)bub(R(240,520),{at:.3+i*.13,v:.05});},
 fall(){N(1.6,{v:.12,a:.1,f:['bp',[[0,1900],[1.6,500]],.8]});Gr(10,1.2,q=>cr(q,.05,2600),.2);},
 p2(){N(1.6,{v:.3,a:.15,f:['bp',[[0,2500],[.5,5200],[1.6,1500]],1]});V('oaxo',[[0,84],[.35,132],[1.3,60]],{at:.1,v:.42,sz:.5,br:1.2,gl:[37,.6],a:.1});wave(.5,2,.42,2300);},
 end(){V('iaou',[[0,240],[.3,330],[1.3,80]],{v:.26,sz:.62,br:1,vb:60,vr:7});for(let i=0;i<9;i++)bub(R(280,620),{at:.35+i*.1,v:.09});N(1.1,{at:.1,v:.12,a:.1,f:['bp',[[0,4600],[1.1,2200]],2]});},
 moon(){for(const[f,q]of[[1047,0],[1568,.03],[2093,.07],[2637,.12]])B('glass',f,1.2,{at:q,v:.09});N(.2,{v:.2,f:['hp',2200]});wave(.35,1.6,.4,2600);Gr(12,.8,q=>bub(R(500,1200),{at:q,v:.06}),.7);wave(1.7,1.4,.1,800);},
 id(){N(.7,{v:.15,a:.12,f:['bp',[[0,3600],[.7,5400]],1.6],tr:[33,.5]});V('u',[[0,64],[.5,54]],{at:.3,v:.18,sz:.5,br:.5,gl:[19,.5]});},
 am(){if(I(3)<2)wave(0,2.4,.12,900);else for(const[q,f]of[[0,1500],[.3,1450],[.55,1300]])O('w',[[0,f*.75],[.08,f],[.25,f*.7]],{at:q,v:.028,f:['bp',1900,4]});},
 w(s,R,p){if(s.mex&&R.o('m',1))p('moon');if(s.dnt!=null)return;const u=s.l.u,d=u>(R.u==null?u:R.u)+1e-5?1:u<R.u-1e-5?-1:0;if(d&&R.dr&&d!==R.dr&&R.g('t',3))p(d>0?'rise':'fall');if(d)R.dr=d;R.u=u;},ev:{tdturn:'id'}});

/* The Wilt: the sun itself, broad and jolly and merciless, over a desert */
def('wilt',{
 in(){B('gong',87,2.4,{v:.26,a:.05});B('gong',131,2,{at:.12,v:.12,a:.2});[262,330,392,494,587].forEach((f,i)=>O('w',[[0,f*.98],[1.9-i*.12,f]],{at:i*.12,v:.035,a:.9,h:.3,f:['lp',[[0,300],[1.6,2600]],1]}));},
 rattle(){for(let i=0;i<26;i++)N(.018,{at:i*.034,v:.06+.1*Math.sin(i/26*Math.PI),f:['bp',5600+i%2*900,2.5]});N(.35,{at:.75,v:.08,a:.1,f:['bp',4200,2]});},
 beam(){O('w',[[0,220],[.1,1300]],{v:.08,d:.12,f:['lp',4000,4]});for(const p of[-.4,.4])O('w',[[0,1180],[.52,820]],{at:.09,v:.07,h:.8,tr:[58,.7,'q'],f:['bp',1700,1.4],pn:p});N(.9,{at:.12,v:.2,h:.4,f:['bp',[[0,5200],[.9,2300]],1]});Gr(14,.7,q=>cr(q,.13,2600),.2);},
 ho(){L(4,{f:104,st:.23,fl:.12,vw:'o',sz:.62,v:.36,br:.25,hb:.4,vb:15,vr:6});},
 flare(){N(.7,{v:.16,a:.1,f:['bp',[[0,500],[.16,1600],[.7,350]],1.2]});Gr(6,.4,q=>cr(q,.09,1700),.1);},
 devil(){N(2.6,{v:.14,a:.9,h:.2,f:['bp',[[0,600],[1.3,1700],[2.6,500]],2.6],tr:[[[0,2.5],[1.3,6],[2.6,2.5]],.85],pn:-.6,p2:.6});},
 shade(){N(.4,{v:.2,a:.01,f:['bp',[[0,5200],[.4,700]],1.2]});O('w',[[0,820],[.3,180]],{v:.07,f:['lp',2200,2]});V('om',[[0,112],[.12,124],[.42,78]],{at:.2,v:.3,sz:.62,br:.3});},
 lens(){B('glass',1975,.7,{v:.08});O('w',[[0,900],[.5,2300]],{at:.04,v:.05,a:.2,h:.4,tr:[74,.8,'q'],f:['bp',2400,2]});Gr(12,.5,q=>cr(q,.12,3400),.15);},
 p2(){B('gong',65,2.2,{v:.36});B('gong',92,1.6,{at:.05,v:.2});N(1.5,{v:.4,a:.12,f:['lp',[[0,600],[.3,4200],[1.5,250]],1]});L(5,{at:.5,f:84,st:.22,fl:.2,vw:'oa',sz:.55,v:.42,gl:[29,.5],br:.5,hb:.5});},
 end(){N(1.5,{v:.26,a:.06,f:['hp',[[0,2200],[1.5,6200]]]});V('oau',[[0,150],[.4,170],[1.4,66]],{at:.05,v:.28,sz:.62,br:.4,vb:30,vr:5});Gr(60,2,(q,i,u)=>N(.02,{at:q,v:.07,f:['bp',R(2500,6500),2]}),.95);N(2.2,{at:.9,v:.08,a:.7,h:.3,f:['hp',2600]});B('gong',110,1.4,{at:1.3,v:.05});},
 am(){if(I(3)<2)O('w',4100,{d:1.9,v:.022,a:.8,h:.2,tr:[[[0,38],[1.9,46]],.9],f:['bp',5200,2]});else{O('w',[[0,2300],[.12,2700],[.8,1500]],{v:.03,f:['bp',2600,4],a:.03,h:.3});}},
 w(s,R,p){if(R.k('b',s.bm))p('beam');if(s.dnt!=null)return;if(R.k('l',s.lf))p('ho');if(R.e('n',s.l.n===1&&s.l.tg))p('rattle');if(R.k('f',s.fln)&&R.nf)p.i('flare');R.nf=1;if(R.e('d',s.ddT>=0))p.i('devil');},ev:{wipar:'shade',wilens:'lens'}});

/* The Blackout: the power station gives up, and something in the dark likes it */
const brth=(at,v,d=.7)=>{N(d,{at,v,a:d*.45,f:['bp',[[0,340],[d,620]],2]});N(d*1.1,{at:at+d*1.15,v:v*1.2,a:d*.15,f:['bp',[[0,720],[d*1.1,260]],2],tr:[23,.5]});};
def('dark',{
 in(){O('w',[[0,100],[.8,100]],{v:.07,f:['bp',1500,1],h:.9});for(const q of[.25,.4,.62])Gr(4,.06,x=>cr(x,.2,4200),q);},
 off(){T(64,{v:.5,d:.3,ck:1700});B('iron',330,.35,{v:.12});O('w',[[0,240],[.9,32]],{at:.04,v:.11,h:.3,f:['lp',[[0,1800],[.9,150]],2]});},
 on(){for(const q of[0,.06,.15])B('tine',2700,.12,{at:q,v:.07});O('w',120,{at:.05,d:.6,v:.06,h:.5,f:['bp',2300,1.4]});N(.02,{v:.2,f:['hp',3000]});V('xi',[[0,190],[.12,310],[.4,140]],{at:.1,v:.24,sz:.7,br:1.4,gl:[43,.7]});},
 claw(){[0,.13,.25,.36].forEach((q,i)=>{B('wood',620-i*40,.06,{at:q,v:.24});N(.02,{at:q,v:.18,f:['bp',2900,2]});});N(.5,{at:.6,v:.11,a:.1,h:.4,f:['bp',[[0,3600],[.5,2300]],9]});O('w',[[0,1500],[.5,1150]],{at:.6,v:.02,f:['bp',3000,4],jt:200});},
 p2(){for(const[q,pn]of[[0,-.7],[.2,.1],[.38,.7]]){N(.03,{at:q,v:.5,f:['hp',1800],a:.001,pn});T(120,{at:q,v:.4,d:.1,ck:2500,pn});Gr(5,.12,x=>cr(x,.16,5000),q);}O('w',[[0,320],[.6,30]],{at:.4,v:.1,f:['lp',[[0,2600],[.6,200]],3]});N(.75,{at:1,v:.2,a:.68,f:['bp',[[0,420],[.75,1900]],3]});for(const pn of[-.6,.6])V('xaeu',[[0,1],[.8,1]],{nv:1,at:1.8,v:.26,a:.03,sz:pn>0?.72:.6,h:.2,pn});V('u',[[0,52],[.8,38]],{at:1.8,v:.3,sz:.5,gl:[23,.9],sub:.6});},
 end(){for(const f of[110,165,220,330])O('w',[[0,f*.5],[.8,f],[2.1,f]],{v:.06,a:.5,h:.6,f:['lp',[[0,300],[.9,3600],[2.1,1500]],1]});V('aix',[[0,170],[.5,420],[1.7,90]],{at:.3,v:.32,sz:.65,br:1.2,gl:[47,.7],vb:40,vr:12});N(1.5,{at:.9,v:.14,a:.2,f:['hp',[[0,2000],[1.5,7000]]]});},
 id(){brth(0,.17);},
 am(){if(I(2)){Gr(5,.15,q=>cr(q,.09,4600));O('w',100,{at:.1,d:.4,v:.03,f:['bp',1700,2]});}else{O('w',[[0,190],[.5,240],[.9,170]],{v:.04,f:['bp',1100,9],jt:90,a:.2});}},
 w(s,R,p){if(s.dnt!=null)return;const lit=s.l.dk>.5;if(R.lt!=null&&lit!==R.lt)p(lit?'on':'off');else if(R.lt==null&&!lit)p('off');R.lt=lit;if(R.k('c',s.rch))p.i('claw');},ev:{dkswap:'id'}});

/* The Masks: a theatre. Comedy laughs, Tragedy sobs, and the house reacts */
const com=(at,v)=>L(6,{at,f:R(330,370),st:.115,fl:-.12,vw:'a',sz:1.02,v,br:.2,hb:.35,pn:.3}),tra=(at,v)=>{V('uou',[[0,215],[.25,262],[.9,165]],{at,v,vb:45,vr:6,br:.35,sz:.95,pn:-.3});for(let i=0;i<3;i++)V('u',[[0,235-i*14],[.12,190-i*12]],{at:at+.95+i*.17,v:v*.6,br:.8,pn:-.3});},clapH=(n,d,at,v)=>Gr(n,d,q=>N(.022,{at:q,v:v*R(.4,1),f:['bp',R(900,2200),1.4],pn:R(-.8,.8)}),at);
def('masks',{
 in(){for(const q of[.05,.45,.85]){T(105,{at:q,v:.45,d:.16,ck:1500});B('wood',210,.16,{at:q,v:.2});}tra(1.5,.24);com(2.05,.22);},
 ha(){com(0,.17);},oh(){V('uo',[[0,280],[.45,185]],{v:.2,vb:30,vr:6,br:.4,pn:-.3});},
 hab(){L(9,{f:350,st:.11,fl:-.3,vw:'a',sz:1.02,v:.24,br:.25,hb:.4,pn:.3});clapH(24,1,.3,.12);},ohb(){tra(0,.26);for(const f of[196,233,294])O('w',[[0,f],[1,f*.98]],{at:.1,v:.03,a:.3,vb:20,vr:6,f:['lp',1500]});},
 p2(){N(.35,{v:.18,a:.3,f:['bp',1700,1]});for(const f of[311,370,440,523])V('a',[[0,f],[.4,f*1.06]],{at:.32,v:.07,br:.7,a:.03});for(const f of[73,110,147,156])O('w',f,{at:.75,d:1,v:.08,h:.3,f:['lp',[[0,2200],[1,400]],1]});T(60,{at:.75,v:.5,d:.4});},
 p3(){[[262,.3,'a'],[311,-.3,'o'],[392,.3,'a'],[523,0,'a']].forEach(([f,pn,w])=>V(w+'a',[[0,f*.97],[.2,f],[1.7,f]],{v:.13,vb:35,vr:5.6,vl:.5,a:.15,h:.7,pn}));},
 end(){com(.02,.14);tra(.25,.14);clapH(150,2.6,.35,.2);for(const[q,f]of[[1,330],[1.5,262]])V('ao',[[0,f],[.12,f*1.3],[.4,f*.9]],{at:q,v:.09,br:.4,pn:R(-.7,.7)});O('s',[[0,900],[.12,2200],[.3,1600]],{at:1.25,v:.04});},
 am(){if(I(2)){for(let i=0;i<5;i++)V(one(['u','o','r','x']),[[0,R(110,230)],[.3,R(100,220)]],{at:i*.19,v:.035,br:.6,d:.3,pn:R(-.8,.8)});}else{N(.07,{v:.09,f:['bp',900,1.5]});N(.1,{at:.14,v:.1,f:['bp',800,1.5]});O('w',[[0,220],[.3,270],[.5,210]],{at:.8,v:.02,f:['bp',1400,8],jt:120});}},
 w(s,R,p){if(s.p3!=null&&R.o('3',1)&&s.dnt==null&&s.age>1)p('p3');if(s.dnt!=null||s.age<3.4)return;for(const q of s.P||[]){if(R.n('a'+q.n,q.act)||R.d('t'+q.n,q.at)&&q.at<.05){if(q.act==='react'&&R.g('r',5))p(q.k==='c'?'ha':'oh');else if(q.act==='big')p(q.k==='c'?'hab':'ohb');}}}});

/* The Grandmaster (his moves have sounds in boss-rival.js): a wind-up automaton, so a harpsichord and a ratchet */
const hrp=(ns,at,v,d=1.1,b=220)=>ns.forEach((n,i)=>{P(b*Math.pow(2,n/12),d,{at:at+i*.012,v,b:1,dm:.997,f:['hp',180]});P(b*2*Math.pow(2,n/12),d*.7,{at:at+i*.012,v:v*.4,b:1});});
def('rival',{
 p2(){hrp([0,3,6,9,12],0,.2,1.4,147);hrp([1,4,7,10,13],.32,.22,1.6,147);for(let i=0;i<14;i++)mt(700+i*45,.7+i*.045,.05,.03,4);O('t',[[0,180],[.05,420],[.4,170]],{at:1.35,v:.14,vb:240,vr:19});},
 turn(){rat(6,0,.075,.06,2300);},
 am(){if(I(2)){B('glass',2100,.35,{v:.05});B('glass',2350,.25,{at:.09,v:.035});N(.2,{at:.5,v:.04,a:.1,f:['bp',2600,4]});}else [0,7,12,15,14,12,11].forEach((n,i)=>hrp([n],i*.17+(i>4?.05:0),.045,.7));},
 w(s,R,p){if(s.dnt==null&&s.age>4&&R.e('r',s.roll))p.i('turn');}});

/* The Portrait (her brush has sounds in boss-portrait.js): a grand lady who hums at her work */
const hum=(ns,at,v,b=294)=>ns.forEach(([n,q,d],i)=>V('m',[[0,b*Math.pow(2,(n-.4)/12)],[.06,b*Math.pow(2,n/12)],[d,b*Math.pow(2,n/12)]],{at:at+q,v,vb:38,vr:5.8,vl:.15,a:.05,h:.7,sz:1.05,br:.08}));
def('paint',{
 in(){N(.55,{at:.6,v:.22,a:.18,f:['bp',[[0,500],[.2,1500],[.55,380]],1]});Gr(10,.4,q=>N(.03,{at:q,v:.06,f:['bp',900,2]}),.75);T(96,{at:1.2,v:.34,d:.16,ck:1300});B('wood',260,.14,{at:1.2,v:.2});P(587,1,{at:1.82,v:.1,b:.4});P(880,1.1,{at:1.95,v:.1,b:.4});hum([[0,0,.28],[4,.27,.24],[7,.5,.75]],2.4,.3);},
 tsk(){for(const q of[0,.19]){N(.03,{at:q,v:.3,f:['bp',2900,3],a:.001});O('s',[[0,1900],[.03,1300]],{at:q,v:.08});}V('nm',[[0,330],[.3,220]],{at:.38,v:.18,br:.2,sz:1.05});},
 ooh(){V('ou',[[0,440],[.2,740],[.95,587]],{v:.22,vb:45,vr:6,vl:.25,br:.15,sz:1.08});},
 p2(){V('eaai',[[0,520],[.25,1050],[.9,760]],{v:.28,sz:1.12,vb:70,vr:9,br:.5,gl:[63,.4]});for(let i=0;i<3;i++)N(.24,{at:.35+i*.19,v:.24,h:.7,f:['bp',[[0,1100+i*300],[.24,2500+i*400]],1.4],tr:[72,.8,'q']});for(const f of[104,147,156])O('w',f,{at:.3,d:1.1,v:.06,f:['lp',1500],a:.05});},
 end(){V('aoou',[[0,740],[.3,790],[1.7,150]],{v:.24,vb:70,vr:5,br:.2,sz:1});for(let i=0;i<10;i++)bub(R(200,480),{at:.25+i*.15,v:.09,d:.08,u:.6});for(let i=0;i<11;i++)N(.07,{at:1.9+i*.085,v:.13,a:.02,f:['bp',i%2?3300:2600,2.5]});},
 id(){hum(one([[[0,0,.2],[2,.2,.2],[4,.4,.2],[7,.6,.6]],[[7,0,.35],[5,.36,.18],[4,.55,.2],[0,.78,.6]],[[4,0,.3],[7,.3,.3],[9,.6,.2],[7,.82,.55]]]),0,.22);},
 am(){if(I(2)){B('glass',1150,.3,{v:.07});B('glass',1240,.25,{at:.13,v:.06});N(.3,{at:.1,v:.06,a:.08,f:['lp',800,3]});}else for(let i=0;i<4;i++)shoe(i*.48,.045,.9);},
 w(s,R,p){if(s.dnt!=null)return;if(R.k('m',s.mad))p('tsk');if(R.k('j',s.joy))p('ooh');},ev:{pdab:(o,p,s,R)=>{if(R.g('i',16))p('id');}}});

/* Anansi (his big moments have sounds in boss-anansi.js): talking drum, kalimba, a warm rogue's chuckle */
const tdr=(at,f,g,v,d=.26)=>{O('s',[[0,f],[d*.35,f*g],[d,f*(g>1?g*.9:g*1.05)]],{at,v,a:.003,h:.15});N(.018,{at,v:v*.5,f:['bp',1500,1]});},klm=(n,at,v)=>{const f=392*Math.pow(2,n/12);B('tine',f,.9,{at,v});O('t',f*1.003,{at,d:.4,v:v*.2});};
def('collect',{
 drum(){[[0,150,1.5],[.16,190,1.3],[.28,230,.7],[.46,150,1.7],[.62,210,1.35],[.74,170,.65]].forEach(([q,f,g])=>tdr(q,f,g,.36));},
 laugh(){L(5,{f:126,st:.17,fl:.15,vw:'e',sz:.82,v:.28,br:.3,hb:.45});V('ou',[[0,130],[.4,86]],{at:.95,v:.16,sz:.82,br:.3});},
 roar(){V('oaxa',[[0,82],[.5,190],[1.5,104]],{v:.4,sz:.72,gl:[39,.8],br:.7,sub:.5,a:.12});for(let i=0;i<16;i++)B('wood',R(1300,2300),.04,{at:.1+i*.085*R(.8,1.2),v:.13});for(const q of[.05,.5,.95])tdr(q,95,.7,.4,.4);},
 hee(){L(6,{at:.12,f:168,st:.14,fl:-.25,vw:'ie',sz:.86,v:.28,br:.25,hb:.4});klm(12,.1,.1);klm(16,.25,.1);klm(19,.4,.1);},
 ooh(){V('uou',[[0,150],[.2,230],[.6,185]],{v:.26,sz:.85,vb:22,vr:6,br:.3});},
 tap(){[[0,190,1.1],[.11,190,1.1],[.22,250,.8],[.42,170,1.4],[.53,210,.8]].forEach(([q,f,g])=>tdr(q,f,g,.17,.16));},
 am(){if(I(2)){const a=one([[0,4,7,9,7],[7,9,12,9,4],[12,9,7,4,2,0]]);a.forEach((n,i)=>klm(n,i*.19,.08));}else for(let k=0;k<2;k++)for(let i=0;i<6;i++)O('s',3700+k*500,{at:k*.55+i*.05,d:.04,v:.03,a:.01});},
 w(s,R,p){if(s.dnt!=null)return;if(s.shake&&s.shake.land&&R.o('d',1))p('drum');if(R.d('l',s.laT)&&s.laT<.1)p.i('laugh');if(R.d('r',s.ruT))p.i('tap');}});

/* The Kraken (its grabs and slams are in kraken.js). It has no voice, on purpose: glass, a drowned ship and a bell */
def('kraken',{
 tap(){for(const q of[0,.2,.4]){B('glass',760,.22,{at:q,v:.12});T(150,{at:q,v:.18,d:.08,ck:1800});}O('s',[[0,1500],[.3,1050]],{at:.62,v:.03,vb:200,vr:50,f:['bp',1300,3]});},
 am(){const k=I(3);if(k===0){O('w',[[0,62],[.7,88],[1.5,54]],{v:.15,a:.4,h:.3,f:['bp',[[0,260],[.7,520],[1.5,240]],6],jt:60});}else if(k===1){B('bell',277,2.2,{v:.1,a:.02});}else for(let i=0;i<6;i++)bub(R(110,320),{at:i*R(.08,.2),v:.12,d:.1});},
 w(s,R,p){if(s.dnt==null&&R.d('t',s.tsT))p.i('tap');}});

/* The Maestro (his beat is in boss-maestro.js). Nothing here has a pulse once he starts, so it can never be mistaken for his beat */
def('beat',{
 in(){[[196,.3],[294,.4],[440,.3],[441.5,.38],[659,.5],[220,.45]].forEach(([f,q],i)=>O('w',[[0,f*(i%2?.965:1.03)],[.5,f*1.004],[1,f]],{at:q,d:1,v:.045,a:.25,h:.4,vb:14,vr:5.5+i*.2,f:['lp',1900,1]}));O('q',[[0,466],[.9,440]],{at:.32,v:.025,a:.1,h:.6,f:['bp',1100,3]});for(const q of[1.42,1.52,1.62,1.72]){B('wood',1250,.05,{at:q,v:.2});N(.012,{at:q,v:.2,f:['hp',2600]});}},
 clap(){clapH(30,.8,0,.14);},
 am(){Gr(9,1.6,q=>cr(q,R(.02,.07),R(2500,6000)));N(1.6,{v:.02,a:.5,f:['hp',5000]});},
 w(s,R,p){if(s.dnt!=null)return;const n=s.run||0;if(n>0&&n%8===0&&R.rn!==n)p('clap');R.rn=n;}});

/* ---- depth 4 ---- */
/* The Slick: a tar beast in an oil field. Thick bubbles, a wet throat, a pump jack out the back */
const tarb=(at,f,v,d=.2)=>{O('s',[[0,f],[d*.8,f*1.5],[d,f*2.6]],{at,v,a:.03,h:.7});N(.04,{at:at+d,v:v*.5,f:['lp',900,3]});};
def('slick',{
 in(){for(let i=0;i<8;i++)tarb(i*.17*R(.8,1.2),R(75,130),.28,R(.12,.24));V('uou',[[0,52],[.4,76],[1.1,46]],{at:1,v:.4,sz:.5,gl:[15,.8],br:.3});N(.3,{at:1.8,v:.16,f:['lp',[[0,900],[.3,200]],4]});},
 rear(){O('s',[[0,85],[.32,200]],{v:.28,a:.15,tr:[24,.7]});N(.33,{v:.12,a:.25,f:['bp',[[0,300],[.33,1100]],3]});N(.07,{at:.35,v:.4,f:['bp',800,1],a:.001});O('s',[[0,330],[.1,80]],{at:.35,v:.35});},
 slap(){N(.22,{v:.4,f:['lp',[[0,2300],[.22,180]],3]});O('s',[[0,150],[.15,52]],{v:.36});tarb(.24,120,.14,.12);},
 oil(){O('s',[[0,240],[.12,470],[.2,300]],{v:.16,a:.03,vb:60,vr:22});N(.18,{v:.12,a:.05,f:['lp',[[0,500],[.1,1500],[.18,600]],5]});},
 wrench(){B('iron',180,.9,{v:.22});B('iron',240,.8,{at:.16,v:.2});O('w',[[0,190],[.25,320],[.5,150]],{v:.1,f:['bp',1100,6],jt:160});T(48,{v:.5,d:.4});V('ox',[[0,70],[.35,50]],{at:.35,v:.3,sz:.5,gl:[19,.9]});},
 p2(){V('uoaou',[[0,42],[.4,88],[1.2,40]],{v:.55,sz:.44,gl:[21,.9],br:.7,sub:.6,a:.1});for(let i=0;i<9;i++)tarb(.1+i*.11,R(90,170),.18,.1);},
 slam(){T(50,{v:.6,d:.45,ck:900});N(.4,{v:.4,f:['lp',[[0,1600],[.4,150]],2]});for(let i=0;i<4;i++)tarb(.15+i*.1,R(100,180),.14,.09);},
 end(){V('aou',[[0,110],[.45,170]],{v:.32,sz:.5,gl:[25,.8],br:.3});},
 pop(){T(74,{v:.6,d:.3});N(.35,{v:.5,f:['lp',[[0,4200],[.35,250]],1]});Gr(12,.7,q=>N(.05,{at:q,v:.14,f:['lp',R(500,1200),4]}),.12);O('s',[[0,260],[1,120],[1.7,360]],{at:.55,v:.16,tr:[[[0,7],[1.7,24]],.95,'q'],h:.7,a:.1});N(1.5,{at:.6,v:.1,a:.3,f:['bp',[[0,700],[1.5,1500]],5],tr:[17,.8]});},
 id(){V('uo',[[0,56],[.3,66],[.7,44]],{v:.3,sz:.48,gl:[14,.9],br:.3});tarb(.65,95,.18,.18);},
 am(){const k=I(3);if(k===0){O('w',[[0,130],[.4,190],[.9,120]],{v:.06,f:['bp',900,9],jt:70,a:.2});T(75,{at:1,v:.12,ck:500});}else if(k===1)N(.9,{v:.12,a:.12,f:['lp',[[0,300],[.15,900],[.9,200]],1],tr:[13,.5]});else tarb(0,R(70,100),.2,.26);},
 w(s,R,p){if(s.pop&&R.o('p',1))p('pop');if(s.dnt!=null)return;if(R.d('s',s.sp?s.sp.t:null))p('rear');if(R.e('a',s.arm>=1)&&s.p2t>.3)p('slam');},ev:{tarhit:'slap',slick:'wrench',bslip:(o,p,s,R)=>{if(R.g('o',5))p('oil');}}});

/* The Lodestone (his three tricks are in lodestone.js): a show-off magnet on a junk pile, all cartoon */
def('lodes',{
 in(){slw([[0,1900],[.88,340]],{v:.15});V('i',[[0,520],[.5,400],[.88,300]],{v:.12,sz:1.1,vb:30,vr:9});},
 clang(){B('iron',196,1.1,{v:.3});B('iron',311,.8,{v:.16});T(60,{v:.6,d:.4,ck:2000});Gr(9,.7,q=>B('iron',R(700,2400),.2,{at:q,v:.045}),.1);},
 tada(){for(const[q,ns,d]of[[0,[0,4,7],.12],[.17,[5,9,12],.6]])for(const n of ns)O('w',392*Math.pow(2,n/12),{at:q,d,v:.055,a:.015,h:.6,f:['lp',[[0,900],[.06,3000],[d,1300]],1]});N(.5,{at:.17,v:.08,f:['hp',5200]});},
 zip(){O('w',[[0,180],[.2,620],[.42,240]],{v:.07,f:['bp',1300,3]});N(.3,{v:.09,a:.12,f:['bp',[[0,900],[.3,3000]],2]});},
 ollie(){N(.03,{v:.26,f:['bp',1300,1.5]});O('s',[[0,300],[.24,640],[.5,320]],{at:.04,v:.12,a:.05,h:.6});N(.04,{at:.54,v:.24,f:['bp',900,1.5]});mt(800,.55,.08,.2);},
 rasp(){O('w',[[0,120],[.3,145],[.75,95]],{v:.19,h:.8,tr:[31,1,'q'],f:['bp',760,1.6],jt:140});N(.7,{v:.07,h:.7,f:['bp',2200,1.5],tr:[31,1,'q']});},
 hey(){V('ei',[[0,300],[.12,430],[.3,350]],{v:.24,sz:1.05,br:.15});mt(1500,.33,.06,.3,1);},
 snick(){L(5,{f:330,st:.1,fl:-.1,vw:'e',sz:1.08,v:.2,br:.3,hb:.4});},
 pfft(){N(.35,{v:.18,f:['bp',[[0,1500],[.35,500]],1.5],tr:[40,.7,'q']});B('iron',520,.4,{at:.3,v:.08});},
 rage(){for(let i=0;i<4;i++){T(95,{at:i*.15,v:.36,d:.12,ck:1300});B('iron',260+i%2*50,.16,{at:i*.15,v:.12});}V('xaxa',[[0,290],[.15,380],[.35,300],[.6,410],[.85,260]],{at:.05,v:.26,sz:1.05,gl:[49,.6],br:.3});},
 p2(){O('w',[[0,70],[.8,330],[1.2,300]],{v:.13,a:.2,h:.6,f:['lp',[[0,400],[.9,2600],[1.2,1200]],3],tr:[[[0,9],[1.2,38]],.7,'q']});Gr(20,.8,q=>B('iron',R(400,2600),.15,{at:q,v:.06}),.2);L(6,{at:.7,f:210,st:.13,fl:-.2,vw:'xa',sz:.95,v:.34,gl:[53,.6],br:.4,hb:.4});},
 end(){O('w',[[0,320],[1.2,45]],{v:.12,h:.6,f:['lp',[[0,2600],[1.2,250]],3],tr:[[[0,34],[1.2,6]],.8,'q']});V('aou',[[0,430],[.3,470],[1,210]],{at:.05,v:.24,sz:1.05,vb:40,vr:9});Gr(26,1.4,q=>B('iron',R(300,2200),R(.1,.35),{at:q,v:.055}),.5);T(66,{at:.95,v:.4});},
 am(){if(I(2)){O('w',[[0,210],[.35,290],[.8,190]],{v:.045,f:['bp',1500,8],jt:110,a:.1});B('iron',640,.4,{at:.9,v:.05});}else O('w',50,{d:1.3,v:.05,a:.4,h:.3,f:['bp',300,2],tr:[6,.5]});},
 w(s,R,p){if(s.landed&&R.o('c',1)&&s.dnt==null)p('clang');if(s.tada&&R.o('t',1)&&s.dnt==null)p('tada');if(s.dnt!=null)return;if(R.d('a',s.act?s.at:null)&&s.act)p.i({zip:'zip',ollie:'ollie',raspberry:'rasp',point:'hey',snicker:'snick'}[s.act.k]);},
 ev:{lrend:'pfft',lbig:'rage'}});

/* Bleak Night (its thuds and faces are in boss-bleak.js): one tired sigh, a music box that has nearly stopped, a swing */
const sigh=(at,v,f=165)=>{V('aou',[[0,f*1.15],[.35,f*1.05],[1.7,f*.62]],{at,v:v*.7,sz:.72,br:1.6,a:.25,h:.2,vb:12,vr:4});N(1.6,{at:at+.1,v:v*.35,a:.4,f:['bp',[[0,900],[1.6,300]],1]});};
def('bleak',{
 in(){sigh(.5,.42,140);mbx(3,1.9,.09);mbx(0,2.5,.07);},
 cry(){[[0,10],[.28,8],[.62,3]].forEach(([q,n])=>mbx(n,q,.1));V('u',[[0,300],[.8,170]],{at:.1,v:.08,br:1.2,vb:35,vr:5});},
 sigh(){sigh(0,.3,R(130,160));},
 p2(){[[0,12],[.26,10],[.56,8],[.92,7],[1.36,3],[1.95,2]].forEach(([q,n])=>{mbx(n-12,q,.12);});for(const f of[65,98,104])O('w',f,{d:2.4,v:.06,a:.6,h:.3,f:['lp',[[0,200],[1,700],[2.4,180]],1]});sigh(.2,.3,95);},
 end(){for(const[f,q]of[[131,0],[196,.15],[262,.35],[330,.7],[494,1.1],[587,1.5]])O('w',f,{at:q,d:3-q,v:.045,a:.8,h:.4,vb:8,vr:4.5,f:['lp',[[0,350],[1.4,2100],[3-q,700]],1]});[[.8,12],[1.15,16],[1.5,19],[1.95,24]].forEach(([q,n])=>mbx(n,q,.09));},
 am(){if(I(2))for(const[q,a,b]of[[0,520,700],[.95,680,500],[1.9,520,690]])O('w',[[0,a],[.35,b]],{at:q,v:.03,f:['bp',1500,10],jt:50,a:.08});else N(2.6,{v:.09,a:1.1,f:['bp',[[0,360],[1.3,700],[2.6,340]],7]});},
 w(s,R,p){if(s.dnt==null&&R.e('s',s.sgT!=null))p.i('sigh');},ev:{bbig:(o,p,s,R)=>{if(R.g('c',2.5))p('cry');}}});

/* The Lid: two stone hands in a ruin, bored, drumming their fingers */
const stn=(at,v,f=1)=>{T(78*f,{at,v,d:.14,ck:1100});N(.05,{at,v:v*.6,f:['bp',900*f,1.2]});},grnd=(at,d,v,f=300)=>N(d,{at,v,a:d*.3,h:.4,f:['bp',[[0,f],[d*.5,f*1.6],[d,f*.9]],2],tr:[27,.8,'t']});
def('lid',{
 in(){N(2,{v:.12,a:.9,f:['bp',520,4]});grnd(.3,1.4,.34,240);Gr(12,1.2,q=>cr(q,.1,1000),.5);},
 slam(){T(44,{v:.7,d:.6,ck:1200});N(.6,{v:.42,f:['lp',[[0,2000],[.6,150]],1]});B('glass',420,.6,{at:.02,v:.12});Gr(10,.7,q=>cr(q,.12,1300),.1);},
 drum(){[0,.15,.3,.45].forEach((q,i)=>stn(q,.24-i*.02,1.35-i*.12));},
 grind(){grnd(0,.55,.26,380);O('s',[[0,900],[.4,1250]],{v:.03,a:.2,vb:80,vr:30});cr(.45,.16,2800);},
 p2(){for(const q of[0,.22,.44]){stn(q,.4,1.7);B('wood',420,.1,{at:q,v:.24});}grnd(.7,.8,.34,520);O('w',[[0,140],[.8,420]],{at:.7,v:.06,f:['bp',[[0,700],[.8,2100]],6],jt:220});},
 slam2(){T(38,{v:.75,d:.8,ck:1500});N(.9,{v:.5,f:['lp',[[0,2600],[.9,120]],1]});for(const q of[.04,.14,.3])cr(q,.4,3400);sh(.04,.12,8,2000,5600);B('gong',58,1.4,{v:.16});},
 end(){for(let i=0;i<7;i++)cr(i*.065,.26,1700);grnd(0,.5,.28,420);V('oau',[[0,120],[.55,54]],{v:.28,sz:.5,gl:[17,.7],br:.4});for(const[q,f]of[[.1,1.6],[.24,1.3],[.36,1]])stn(q,.24,f);},
 crumb(){N(1.6,{v:.45,f:['lp',[[0,2200],[1.6,120]],1]});T(42,{v:.6,d:.6});Gr(28,1.3,q=>T(R(70,220),{at:q,v:.13,d:.08,ck:900}));for(const[q,f]of[[.35,587],[.6,880],[.9,1175]])B('bell',f,1.4,{at:q,v:.06,a:.02});},
 am(){if(I(2))N(2.2,{v:.1,a:.9,f:['bp',[[0,430],[1.1,760],[2.2,400]],7]});else{Gr(6,.8,q=>stn(q,.05,R(2,3.4)));}},
 w(s,R,p){if(s.pop&&R.o('p',1))p('crumb');const k=s.k0||0,a=s.age>.05;if(a&&R.k0!=null&&s.dnt==null){if(k>.145&&R.k0<=.145)p('slam2');else if(k>.005&&R.k0<=.005)p('slam');}if(a)R.k0=k;if(s.dnt!=null)return;let dr=0;(s.dt||[]).forEach((v,n)=>{if(R.d('d'+n,v)&&v<.1&&k>.005)dr=1;});if(dr)p.i('drum');if(R.k('g',s.gr)&&s.p2t>1&&R.g('g',6))p('grind');}});

/* The Auditor: heels, a ledger, a red pen. An office after hours */
const page=(at,v)=>{N(.2,{at,v,a:.09,f:['bp',[[0,1700],[.2,4200]],1.1]});N(.04,{at:at+.2,v:v*.8,f:['bp',2600,1.5]});},pen=(n,at,v)=>{for(let i=0;i<n;i++)N(R(.03,.06),{at:at+i*.062,v:v*R(.6,1),a:.012,f:['bp',R(3400,5200),3]});},stmp=(at,v)=>{T(105,{at,v,d:.12,ck:1900});N(.05,{at,v:v*.7,f:['lp',1500]});N(.03,{at:at+.09,v:v*.3,f:['bp',2100,2]});};
def('audit',{
 in(){for(let i=0;i<5;i++)shoe(i*.24,.2,1.5);T(90,{at:1.35,v:.45,d:.2,ck:1200});N(.12,{at:1.35,v:.2,f:['lp',1200]});page(1.65,.18);V('nm',[[0,215],[.14,245],[.26,205]],{at:2.05,v:.2,q:1.5});},
 jab(){N(.07,{v:.14,a:.05,f:['bp',[[0,900],[.07,3000]],2]});stmp(.06,.5);O('q',[[0,196],[.16,185]],{at:.07,v:.05,f:['lp',1300]});},
 note(){pen(9,0,.15);cr(.62,.16,2900);},
 flip(){page(0,.2);},
 tsk(){for(const q of[0,.17,.34])N(.028,{at:q,v:.26,f:['bp',3100,3.5],a:.001});},
 p2(){V('nx',[[0,190],[.25,260]],{v:.24,q:1.5,gl:[45,.4]});},
 slam(){T(66,{v:.6,d:.3,ck:2200});B('wood',180,.25,{v:.3});for(let i=0;i<4;i++)page(.08+i*.07,.09);},
 steam(){O('s',[[0,1500],[.3,2700],[.9,2900]],{v:.06,a:.25,h:.6,vb:40,vr:13});N(.9,{v:.14,a:.2,h:.4,f:['hp',3200]});},
 end(){V('aeo',[[0,280],[.25,460],[.8,250]],{v:.22,q:1.3,br:.4});for(let i=0;i<14;i++)page(.5+i*.11*R(.7,1.3),.09);B('glass',1500,.3,{at:1.2,v:.1});cr(1.2,.3,4200);for(let i=0;i<3;i++)B('wood',1700-i*200,.05,{at:1.5+i*.1,v:.1});},
 id(){if(I(2))S.audit.tsk();else{V('m',[[0,200],[.35,160]],{v:.2,q:1.4});pen(4,.45,.1);}},
 am(){if(I(2)){for(let k=0;k<2;k++)for(let i=0;i<10;i++)O('s',i%2?1480:1290,{at:k*.8+i*.04,d:.045,v:.022});}else{for(let k=0;k<3;k++)O('q',[[0,820+k*60],[.24,900+k*60]],{at:k*.34,v:.016,h:.8,tr:[62,1,'q'],f:['bp',2300,2]});cr(1.1,.1,1900);}},/* a far phone, or the ticker printing */
 w(s,R,p){if(s.dnt!=null)return;if(R.e('j',s.jh&&s.st==='jab'))p('jab');if(R.e('f',s.fp>0))p('flip');if(R.e('n',s.st==='note'&&!(s.fp>0)))p('note');if(s.sm&&R.o('s',1)&&s.p2t<1)p('slam');if(R.k('h',s.hz))p.i('steam');},ev:{auask:'id',aufine:'tsk'}});

/* The Weaver (her silk has sounds in boss-weaver.js): the web is a harp and she is a purring host */
const hp=(ns,at,st,v,b=294)=>ns.forEach((n,i)=>P(b*Math.pow(2,n/12),1.3,{at:at+i*st,v,b:.45,dm:.997}));
def('web',{
 in(){hp([24,23,19,16,15,12,11,7,4,3,0,-1,-5,-12],0,.092,.15);hp([0,3,7,11,15],2.05,.018,.17);V('ruo',[[0,168],[.4,205],[1.1,128]],{at:2.7,v:.26,sz:.95,br:.35,tr:[25,.6]});},
 pluck(){hp(one([[0,7],[3,11],[-5,3],[7,15]]),0,.09,.17);},
 scut(){for(let i=0;i<12;i++)N(.014,{at:i*.036*R(.85,1.15),v:.12*R(.6,1),f:['bp',R(2300,3900),4]});},
 p2(){hp([0,1,6,7,12,13],0,.03,.22,147);V('xiax',[[0,240],[.3,480],[1,210]],{at:.15,v:.3,sz:1,br:1,gl:[57,.7]});N(.9,{at:.15,v:.18,a:.1,f:['bp',[[0,3200],[.9,5600]],1.3]});S.web.scut();},
 end(){V('aia',[[0,420],[.3,720],[1,300]],{v:.24,vb:50,vr:10,br:.4});[0,.2,.4,.6].forEach((q,i)=>{P(392/(1+i*.3),.5,{at:q,v:.3,b:.9,bd:[[0,1.3],[.3,.7]]});N(.1,{at:q,v:.18,f:['hp',2600]});});O('s',[[0,900],[.8,160]],{at:.9,v:.08,vb:60,vr:9,a:.05});T(80,{at:1.75,v:.24});},
 moth(){for(const pn of[-.5,.5])N(1,{v:.09,a:.2,h:.4,f:['bp',900,1.2],tr:[27,1],pn,p2:pn*-1});hp([12,16,19,24],.1,.08,.12);},
 am(){if(I(2))N(.9,{v:.06,a:.3,f:['bp',1000,1.3],tr:[24,1],pn:-.7,p2:.6});else for(let k=0;k<2;k++)for(let i=0;i<3;i++)O('s',[[0,2900],[.06,2700]],{at:k*.6+i*.08,v:.028});},
 w(s,R,p){if(s.d3&&R.o('m',1))p('moth');if(s.dnt!=null||s.age<4.4)return;if(R.k('p',s.plT))p.i('pluck');if(R.e('v',s.mv))p.i('scut');}});

/* The Vise: two canyon walls with faces, older than speech */
def('vise',{
 in(){grnd(0,1.05,.34,170);grnd(0,1.05,.3,620);for(let i=0;i<8;i++)cr(.1+i*.12,.1+i*.015,1300);O('s',[[0,34],[1,58]],{v:.26,a:.6});},
 thud(){T(40,{v:.75,d:.7,ck:900});N(.8,{v:.42,f:['lp',[[0,1500],[.8,110]],1]});Gr(12,1,q=>cr(q,.12,1000),.1);},
 grind(){grnd(0,.42,.32,210);N(.3,{at:.05,v:.07,f:['bp',2300,5],a:.1});stn(.4,.2,.8);},
 roar(){for(const pn of[-.6,.6])V('uoao',[[0,46],[.35,72],[1.2,40]],{v:.36,sz:.4,gl:[19,.7],br:.9,a:.1,pn});N(.9,{at:.1,v:.3,f:['lp',[[0,1700],[.9,160]],1]});Gr(8,.7,q=>T(R(80,170),{at:q,v:.14,d:.1,ck:800}),.2);},
 p2(){V('oau',[[0,58],[.3,84],[.62,52]],{v:.42,sz:.42,gl:[15,.8],br:.7,sub:.4,pn:-.75});V('uao',[[0,74],[.3,108],[.66,60]],{at:.55,v:.42,sz:.5,gl:[19,.8],br:.7,sub:.4,pn:.75});for(let i=0;i<9;i++)tarb(1+i*.11,R(150,260),.2,.1);N(1.1,{at:1.05,v:.14,a:.1,h:.3,f:['hp',[[0,2300],[1.1,4600]]],tr:[9,.7]});},
 end(){for(let i=0;i<9;i++)cr(i*.06,.24,1300);for(const pn of[-.5,.5])V('ou',[[0,62],[.7,36]],{v:.3,sz:.4,br:.9,pn});},
 fall(){N(2,{v:.5,a:.03,f:['lp',[[0,1900],[2,100]],1],tr:[8,.4,'t']});T(38,{v:.7,d:.8});Gr(30,1.6,q=>T(R(50,160),{at:q,v:.16,d:.13,ck:700}));},
 am(){const k=I(3);if(k===0)V('oua',[[0,390],[.35,640],[1.6,560],[2,430]],{v:.045,sz:1.05,vb:18,vr:5,br:.1});else if(k===1)N(2.3,{v:.1,a:1,f:['bp',[[0,320],[1.1,560],[2.3,300]],7]});else Gr(5,.7,(q,i)=>stn(q,.08,R(1.8,3)));},
 w(s,R,p){if(s.cb&&R.o('c',1))p('fall');if(s.th&&R.o('t',1)&&s.dnt==null)p('thud');if(s.dnt==null&&R.k('g',s.gr)&&R.g('gr',5))p('grind');},ev:{viseo:'roar'}});

/* The Negative (shutter, laugh and lyrebird are in boss-negative.js): a camera, a film reel, your own notes thrown back at you */
def('neg',{
 in(){O('w',[[0,190],[.5,760]],{v:.05,f:['bp',2100,4],tr:[44,.6,'q'],h:.8});O('s',[[0,1200],[1,7200]],{at:.2,v:.03,a:.5,h:.6});N(.014,{at:1.25,v:.4,f:['hp',2500]});N(.35,{at:1.26,v:.22,f:['hp',[[0,1500],[.35,6000]]]});N(.03,{at:1.33,v:.24,f:['bp',1700,1.4]});},
 echo(l){const f=[262,294,330,392,440,523,587,659,784,880,1047][Math.min(10,l|0)]*2;O('s',[[0,f*1.02],[.05,f],[.14,f*.98]],{v:.12,vb:30,vr:28});O('s',[[0,f*1.5],[.12,f*1.34]],{at:.15,v:.07,vb:60,vr:34});},
 p2(){O('s',[[0,900],[.7,9000]],{v:.05,a:.3,h:.8});N(.5,{at:.72,v:.32,f:['hp',[[0,900],[.5,5000]]]});for(const f of[116,164,233])O('w',[[0,f*1.02],[1,f*.94]],{at:.72,v:.07,f:['lp',[[0,2600],[1,300]],1]});for(let i=0;i<3;i++)N(.02,{at:.95+i*.12,v:.25,f:['bp',2300,1.5]});},
 end(){for(let i=0;i<22;i++)N(.014,{at:i*.03*(1+i*.055),v:.17,f:['bp',2000-i*50,2]});N(1.3,{at:.7,v:.2,a:.2,f:['bp',[[0,2600],[1.3,700]],.9]});Gr(16,1,q=>cr(q,.13,3200),.75);O('w',[[0,420],[1.5,40]],{at:.3,v:.09,f:['lp',1500,2],vb:120,vr:5,h:.4});},
 am(){if(I(2))for(let i=0;i<9;i++)N(.01,{at:i*.07,v:.05,f:['bp',2400,3]});else O('w',[[0,240],[.4,310]],{v:.03,f:['bp',2300,5],tr:[52,.8,'q'],h:.8});},
 laugh(){for(let i=0;i<9;i++){const at=i*(i<3?.14:.095),f=250*(1+Math.min(i,5)*.09);V(i%2?'ae':'xa',[[0,f*.85],[.03,f*1.3],[.08,f*.8]],{at,v:.22+Math.min(i,5)*.02,br:.3,q:1.2,gl:[90,.4,'q'],a:.008});}O('w',[[0,160],[.95,420]],{v:.04,f:['bp',2300,5],tr:[44,.7,'q'],h:.8});},
 ev:{ngmerge:(o,p)=>p('echo',o&&o.l),ngspin:(o,p,s,R)=>{if(!o.to)R.bk=R.t;}}});

/* The Sky Whale (blowhole, clouds and song are in boss-whale.js) */
const wsong=(at,p,v,vr=5)=>{O('s',p,{at,v,a:.2,h:.6,vb:25,vr});O('t',p.map(([t,f])=>[t,f*2.01]),{at,v:v*.25,a:.25,h:.5,vb:30,vr});};
def('whale',{
 p2(){wsong(0,[[0,130],[.5,98],[1.2,220],[1.9,74]],.34,7);wsong(.25,[[0,196],[.6,139],[1.3,330],[1.8,104]],.16,8);N(1.8,{v:.16,a:.5,f:['bp',[[0,500],[.9,1700],[1.8,400]],1.4]});thn(.9,.22,1.5);},
 song(){wsong(0,[[0,104],[.7,166],[1.5,118]],.3);wsong(1.2,[[0,220],[.35,311],[.9,175]],.2,6);wsong(.9,[[0,415],[.5,392]],.05);},
 sink(){wsong(0,[[0,156],[.8,140],[2.6,58]],.32,4);wsong(.4,[[0,311],[.7,277],[2.2,117]],.12,5);N(1.8,{at:.7,v:.1,a:.6,f:['lp',[[0,600],[1.8,150]],1]});},
 am(){if(I(2))wsong(0,[[0,520],[.35,690],[.9,430]],.05);else N(2.6,{v:.1,a:1.1,f:['bp',[[0,500],[1.3,1050],[2.6,480]],3]});}});

/* Helix (her roots have sounds in boss-helix.js): an olive goddess. Bark, leaves, a double flute */
const aul=(ns,at,st,v,b=392)=>ns.forEach((n,i)=>{const f=b*Math.pow(2,n/12),d=st*1.15;for(const m of[1,1.007])O('w',[[0,f*m*.97],[.03,f*m],[d,f*m]],{at:at+i*st,v:v*.6,a:.03,h:.7,vb:14,vr:6,f:['bp',f*2.5,1.4]});N(d,{at:at+i*st,v:v*.12,a:.02,f:['bp',f*3,3]});});
def('helix',{
 in(){for(let i=0;i<9;i++){const q=.15+i*.15;O('w',[[0,R(70,110)],[.16,R(120,190)]],{at:q,v:.12,f:['bp',R(600,1100),5],jt:260});cr(q+.08,.2,1100);}N(1.3,{at:.2,v:.16,a:.5,f:['lp',500,1]});Gr(26,.9,q=>N(R(.04,.1),{at:q,v:.07,f:['bp',R(2600,5600),1.1]}),1.3);aul([0,2,3,7],2.05,.17,.12);},
 stun(){for(let i=0;i<7;i++)stn(i*.05,.16,1.3+i*.12);V('ao',[[0,470],[.2,560],[.8,290]],{at:.15,v:.2,vb:40,vr:7,br:.3});Gr(16,.8,q=>N(.06,{at:q,v:.07,f:['bp',R(2500,5000),1.2]}),.3);},
 p2(){for(let i=0;i<8;i++)O('w',[[0,R(50,80)],[.22,R(110,170)]],{at:i*.12,v:.16,f:['bp',R(400,900),5],jt:300});V('oae',[[0,220],[.4,392],[1.4,294]],{at:.3,v:.26,vb:40,vr:5.5,br:.3,sz:.92});V('oae',[[0,330],[.4,587],[1.4,440]],{at:.3,v:.16,vb:40,vr:6,br:.3});Gr(34,1.1,q=>N(.06,{at:q,v:.08,f:['bp',R(2500,6000),1.1]}),.7);},
 end(){V('aou',[[0,440],[.5,392],[1.8,196]],{v:.22,vb:30,vr:5,br:.7,a:.15});Gr(50,2,(q,i,u)=>N(R(.04,.1),{at:q,v:.07,f:['bp',R(1800,5000),1.2]}),.4);aul([7,3,2,0,-5],.7,.3,.08);for(const q of[1.7,1.9])O('w',[[0,130],[.3,70]],{at:q,v:.09,f:['bp',800,6],jt:200});},
 id(){aul(one([[7,8,7,3,2],[0,3,2,0],[3,7,8,10,7],[12,10,7,8,7]]),0,.16,.075);},
 am(){if(I(2))for(const q of[0,.28,.75])B('iron',830*R(.96,1.05),.3,{at:q,v:.035});else Gr(18,1.2,q=>N(R(.05,.12),{at:q,v:.045,f:['bp',R(2600,5200),1]}));},
 w(s,R,p){if(s.dnt==null&&R.e('s',s.l.st))p('stun');}});

/* ---- depth 5 ---- */
/* The Leech: it drinks in the background, so its loops are short and soft */
const slp=(at,d,v)=>{N(d,{at,v,a:d*.6,f:['bp',[[0,420],[d,1500]],5],tr:[31,.8]});O('s',[[0,170],[d,360]],{at,v:v*.6,a:d*.5,tr:[27,.8]});};
def('vamp',{
 in(){for(let i=0;i<4;i++)N(.22,{at:i*.24,v:.18,a:.1,f:['lp',[[0,350],[.11,1100],[.22,300]],5]});V('xeu',[[0,150],[.2,230],[.6,90]],{at:.9,v:.26,sz:.8,br:1.4,gl:[39,.8]});},
 latch(){N(.05,{v:.3,f:['bp',1000,1.5],a:.001});O('s',[[0,420],[.08,120]],{v:.28});slp(.1,.42,.24);},
 gulp(){O('s',[[0,210],[.07,110],[.15,175]],{v:.17,a:.015});N(.08,{v:.05,f:['lp',500,4]});},
 p2(){N(.2,{v:.3,f:['bp',[[0,2600],[.2,900]],2],tr:[66,.8,'q']});V('xaix',[[0,310],[.25,640],[1,230]],{at:.1,v:.34,sz:.85,br:1.1,gl:[51,.9]});for(let i=0;i<3;i++)slp(.75+i*.18,.16,.16);},
 end(){V('iax',[[0,520],[.4,900]],{v:.28,sz:.9,br:.8,gl:[58,.7],vb:60,vr:15});},
 burst(){N(.4,{v:.5,f:['lp',[[0,3600],[.4,200]],2]});T(70,{v:.55,d:.25});Gr(16,.9,q=>N(.05,{at:q,v:.13,f:['lp',R(500,1500),5]}),.1);V('au',[[0,260],[1.1,60]],{at:.2,v:.16,sz:.8,br:1.5});},
 am(){N(.5,{v:.09,a:.25,f:['lp',[[0,300],[.25,800],[.5,260]],6]});if(I(2)){drip(.6,.1,700);}},
 w(s,R,p){if(s.pop&&R.o('p',1))p('burst');if(s.dnt!=null)return;if(R.e('l',s.l.on&&s.age>1.1&&!(s.ro>0))&&R.g('l',5))p('latch');const n=(s.pu||[]).filter(u=>u<.03).length;if(R.e('u',n>0))p.i('gulp');}});

/* Slime Mould (the slime itself is in boss-slime.js): an old stump walking, with a real owl on top */
const crk=(at,v,a=150,b=260,d=.2)=>O('w',[[0,a],[d*.6,b],[d,a*1.1]],{at,v,f:['bp',900,6],jt:260}),owl=(at,v,f=370)=>[[0,.13],[.3,.1],[.44,.1],[.72,.42]].forEach(([q,d])=>{O('s',[[0,f*.9],[.04,f],[d,f*.88]],{at:at+q,v,a:.03,h:.6});N(d,{at:at+q,v:v*.12,a:.03,f:['bp',f*1.5,3]});});
def('slime',{
 in(){for(let i=0;i<6;i++){const q=.1+i*.36;stn(q,.3,1.1+i%2*.2);crk(q+.06,.09,R(120,160),R(210,280));cr(q+.02,.16,1500);}N(.4,{at:2.1,v:.14,a:.1,f:['lp',[[0,300],[.4,900]],5]});},
 chomp(){B('wood',300,.12,{v:.3});N(.09,{v:.24,f:['bp',1200,1.5]});for(let i=0;i<3;i++)N(.1,{at:.16+i*.16,v:.13,f:['lp',[[0,500],[.1,1100]],6]});V('mu',[[0,92],[.3,72]],{at:.6,v:.2,sz:.6,gl:[16,.6]});},
 p2(){for(let i=0;i<5;i++)crk(i*.13,.15,R(80,120),R(170,280),.3);V('uoau',[[0,50],[.5,86],[1.3,44]],{at:.3,v:.48,sz:.5,gl:[17,.9],br:.5,jt:40,a:.1});Gr(18,.7,q=>N(.06,{at:q,v:.07,f:['bp',R(1500,3800),1.5]}),.55);for(let i=0;i<4;i++)N(.14,{at:.9+i*.12,v:.14,f:['lp',[[0,400],[.14,1200]],6]});},
 end(){crk(0,.16,170,90,.7);V('ou',[[0,96],[1.4,38]],{at:.15,v:.32,sz:.52,gl:[13,.9],br:.5});Gr(44,1.5,q=>cr(q,.15,R(700,2200)),1.1);for(const q of[1.3,1.7,2.1])stn(q,.24,.9);owl(2.2,.05);},
 id(){crk(0,.08,130,200,.35);V('ou',[[0,62],[.7,50]],{at:.3,v:.24,sz:.52,gl:[12,.8],br:.3});},
 am(){if(I(3)<2)owl(0,.075,R(350,390));else for(let k=0;k<2;k++)for(let i=0;i<7;i++)O('s',3300,{at:k*.7+i*.035,d:.03,v:.025,a:.008});},
 w(s,R,p){if(s.dnt==null&&R.k('c',s.ch))p('chomp');},ev:{sgrow:'id'}});

/* Mooleywonk (his grabs and roar are in boss-moo.js): a bunyip in a billabong at night */
def('moo',{
 in(){for(let i=0;i<13;i++)bub(R(90,260),{at:.25+i*.13*R(.8,1.2),v:.2,d:R(.07,.16)});O('s',[[0,55],[1,82],[2,48]],{at:.4,v:.26,a:.5,h:.3,tr:[9,.4]});N(1.3,{at:.5,v:.09,a:.4,f:['lp',[[0,300],[1.3,700]],3]});},
 peek(){V('mom',[[0,84],[.3,110],[.8,78]],{v:.26,sz:.58,br:.1,vb:20,vr:6,a:.06});for(const q of[.5,.95,1.25])drip(q,.09,1300);},
 end(){V('oax',[[0,140],[.2,190],[.5,100]],{v:.34,sz:.6,gl:[28,.6],br:.4});for(let i=0;i<7;i++){const q=.62+i*.13;V('x',[[0,150],[.05,110]],{at:q,v:.24,sz:.6,br:1});B('wood',R(900,1700),.05,{at:q+.03,v:.14});}for(let i=0;i<12;i++)bub(R(110,300)*(1-i*.03),{at:1.6+i*.09,v:.17,d:.12});},
 roar(){V('uoaao',[[0,58],[.25,132],[.8,108],[1.5,46]],{v:.55,sz:.52,gl:[29,.8],br:.8,sub:.7,a:.05});N(1.1,{at:.05,v:.3,a:.05,f:['lp',[[0,1900],[1.1,220]],1]});for(let i=0;i<9;i++)bub(R(130,330),{at:.5+i*.11,v:.12,d:.1});},
 am(){if(I(5)<3){for(const q of[0,.85])V('uia',[[0,620],[.28,980],[.7,860]],{at:q,v:.055,sz:1.15,vb:25,vr:7,br:.2});}else if(I(2))for(let i=0;i<4;i++)B('wood',1250,.05,{at:i*.16,v:.07});else for(let i=0;i<4;i++)bub(R(140,300),{at:i*.13,v:.1});},
 w(s,R,p){if(s.dnt==null&&R.e('m',s.m&&s.m.k==='peek'))p.i('peek');}});

/* ---- final bosses ---- */
/* The Melon Queen: a fanfare, a harrumph and a royal tantrum */
const brs=(n,at,d,v,b=262)=>{const f=b*Math.pow(2,n/12);for(const m of[1,1.004,.5])O('w',[[0,f*m*.97],[.03,f*m],[d,f*m]],{at,v:v*(m<1?.6:.7),a:.02,h:.75,vb:12,vr:5.5,vl:.3,f:['lp',[[0,500],[.05,3000],[d,1500]],1]});},hrm=(at,v,f=165)=>{V('n',[[0,f],[.12,f*1.05]],{at,v:v*.8,sz:.85,br:.5,gl:[33,.6]});V('rom',[[0,f*1.1],[.2,f*1.5],[.5,f*.85]],{at:at+.17,v,sz:.85,br:.2,vb:20,vr:7});};
def('melon',{
 in(){brs(0,0,.13,.09);brs(0,.17,.08,.09);brs(5,.28,.13,.09);brs(9,.45,.13,.09);for(const n of[5,9,12,17])brs(n,.64,.9,.055);for(const q of[0,.28,.64])T(98,{at:q,v:.26,d:.2,ck:0});hrm(1.6,.34);},
 throw(){N(.28,{at:.18,v:.16,a:.12,f:['bp',[[0,500],[.28,1700]],1.4]});T(48,{at:.5,v:.7,d:.5,ck:900});N(.4,{at:.5,v:.36,f:['lp',[[0,1800],[.4,150]],1]});Gr(8,.5,q=>cr(q,.13,1000),.55);},
 p2(){for(const[q,ns]of[[0,[0,6]],[.16,[1,7]],[.32,[2,8,14]]])for(const n of ns)brs(n,q,q>.3?.75:.12,.08);N(.12,{at:.32,v:.4,f:['bp',[[0,1800],[.12,500]],1]});Gr(7,.3,q=>cr(q,.24,1300),.32);V('xaea',[[0,230],[.2,470],[.5,390],[1.05,180]],{at:.75,v:.36,sz:.95,gl:[43,.6],br:.4,vb:50,vr:9});},
 end(){O('s',[[0,420],[.06,1500]],{v:.26,d:.08,a:.001});for(const[q,v]of[[.75,.16],[1.05,.1],[1.25,.06]])B('iron',1250,.45,{at:q,v});V('oea',[[0,300],[.3,430],[.75,240]],{at:.05,v:.28,sz:.88,vb:40,vr:9,br:.3});[5,4,0,-7].forEach((n,i)=>brs(n,.95+i*.24,i>2?.7:.2,.045));},
 crack(){N(.16,{v:.5,f:['bp',[[0,1600],[.16,450]],1]});T(72,{v:.55,d:.25});N(.5,{at:.08,v:.3,f:['lp',[[0,1500],[.5,220]],4]});Gr(8,.6,q=>N(.03,{at:q,v:.12,f:['bp',1800,3]}),.2);},
 id(){hrm(0,.24,R(155,180));},
 am(){for(const q of[0,.75])V('ia',[[0,480],[.12,760],[.55,560]],{at:q,v:.05,sz:1.1,gl:[29,.3],br:.2});},
 w(s,R,p){if(s.ff&&s.ff.ck&&R.o('c',1))p('crack');},ev:{mrock:'throw'}});

/* The Orchard Queen: the oldest tree. She plays under two other bosses at once, so hers are long, low and warm */
const choir=(fs,at,d,v,w='ua')=>fs.forEach((f,i)=>V(w,[[0,f*.985],[d*.3,f],[d,f]],{at,v,vb:22,vr:5+i*.3,vl:.4,a:d*.35,h:.4,br:.35,sz:.95}));
def('queen',{
 in(){O('w',[[0,48],[.7,74],[1.6,55]],{v:.22,a:.4,h:.4,f:['bp',[[0,260],[.8,620],[1.6,300]],4],jt:120});choir([196,247,294,392],.5,2,.09);[0,4,7,11,12,16,19].forEach((n,i)=>P(294*Math.pow(2,n/12),1.4,{at:1+i*.085,v:.12,b:.35}));},
 lv(){Gr(14,.5,q=>N(R(.04,.1),{at:q,v:.08,f:['bp',R(2600,5600),1.1]}));O('w',[[0,120],[.3,170]],{v:.04,f:['bp',700,7],jt:120,a:.08});},
 p2(){N(1.9,{v:.26,a:.6,f:['bp',[[0,700],[.8,2900],[1.9,900]],.9]});choir([147,175,220,262],.1,1.8,.11,'oa');for(let i=0;i<4;i++)O('w',[[0,R(50,70)],[.3,R(90,130)]],{at:.1+i*.22,v:.17,f:['bp',600,5],jt:260});T(46,{at:.05,v:.5,d:.7});},
 end(){O('w',[[0,92],[1.7,38]],{v:.22,a:.1,h:.5,f:['bp',[[0,700],[1.7,240]],4],jt:160});choir([294,349,440],.1,1.6,.08,'au');Gr(46,2,q=>N(R(.04,.12),{at:q,v:.07,f:['bp',R(1900,5200),1.1]}),.2);},
 apple(){[523,659,784,1047].forEach((f,i)=>B('bell',f,1,{at:i*.07,v:.07}));T(130,{at:.62,v:.26,d:.12});T(140,{at:.9,v:.14,d:.1});},
 am(){if(I(2)){for(const[q,a,b]of[[0,2200,2900],[.15,2900,2300],[.32,2500,3200],[.47,3100,2600]])O('s',[[0,a],[.1,b]],{at:q,v:.03,vb:60,vr:28});}else O('w',[[0,75],[.5,105],[1.1,70]],{v:.08,f:['bp',520,7],jt:90,a:.25});},
 w(s,R,p){if(s.ap&&R.o('a',1))p('apple');if(s.dnt==null&&R.k('c',s.cm))p.i('lv');}});

/* The Reaper: a church bell, a cold breath, a scythe. The soul he lets go is the one bright sound in the yard */
const toll=(at,v,f=147)=>{B('bell',f,2.6,{at,v,a:.004});T(f*.5,{at,v:v*.8,d:.3,ck:1500});},shng=(at,v,k=1)=>{N(.3,{at,v:v*.6,a:.16,f:['bp',[[0,2300*k],[.3,6200*k]],6]});mt(2400*k,at+.17,v*.4,.7,.9);O('s',[[0,3600*k],[.7,3500*k]],{at:at+.17,v:v*.15});};
def('reaper',{
 in(){toll(0,.34);N(1.2,{at:.75,v:.2,a:1,f:['bp',[[0,500],[1.2,1500]],3]});toll(1.5,.28);},
 reap(){shng(0,.34);N(.05,{at:.2,v:.16,f:['hp',2600]});[0,7,12,16].forEach((n,i)=>B('box',523*Math.pow(2,n/12),.8,{at:.42+i*.06,v:.09}));V('u',[[0,520],[.7,790]],{at:.44,v:.08,br:1,vb:30,vr:6,a:.15});},
 p2(){toll(0,.38,131);toll(.5,.36,123);V('uoa',[[0,46],[.6,62],[1.5,40]],{at:.35,v:.42,sz:.45,br:1.6,gl:[18,.6],a:.2});shng(1.25,.3,.8);},
 end(){B('iron',820,.6,{v:.18});for(const[q,v]of[[.16,.12],[.29,.08]])B('iron',900,.35,{at:q,v});let q=.35;for(let i=0;i<15;i++){B('wood',R(500,1500)*(1-i*.025),.07,{at:q,v:.24-i*.009});q+=R(.03,.1);}B('bell',139,1.6,{at:.05,v:.16});B('bell',147.5,1.4,{at:.05,v:.12});},
 souls(){for(let i=0;i<6;i++)V('ua',[[0,330+i*70],[1.2,620+i*110]],{at:i*.09,v:.055,br:1,vb:35,vr:5+i*.4,a:.3,pn:-.7+i*.28});[0,4,7,12,16,19,24].forEach((n,i)=>B('box',392*Math.pow(2,n/12),1.1,{at:.05+i*.1,v:.07}));},
 mark(){toll(0,.26,165);V('ux',[[0,1],[.7,1]],{nv:1,at:.12,v:.16,a:.3,sz:.8});O('s',[[0,1320],[.5,1240]],{at:.1,v:.03,vb:40,vr:7});},
 save(){[0,4,7,12].forEach((n,i)=>B('box',523*Math.pow(2,n/12),.9,{at:i*.065,v:.09}));V('ua',[[0,390],[.6,780]],{at:.06,v:.06,br:1,vb:30,vr:6,a:.12});},
 take(){shng(0,.26,.8);T(52,{at:.2,v:.5,d:.4,ck:1400});toll(.24,.24,110);L(3,{at:.55,f:92,st:.2,fl:.2,vw:'o',sz:.55,v:.28,br:.9,hb:.4});},
 p3(){for(let i=0;i<3;i++)toll(i*.42,.3+i*.03,[131,123,110][i]);V('oau',[[0,40],[.7,58],[1.9,36]],{at:.5,v:.4,sz:.42,br:1.4,gl:[15,.7],a:.25});N(1.7,{at:.3,v:.16,a:.8,f:['bp',[[0,400],[1.2,1900],[1.7,700]],3]});shng(1.5,.3,.7);},
 id(){V('u',[[0,260],[.5,330],[1.3,210]],{v:.1,br:1.6,vb:30,vr:4.5,a:.4});},
 am(){if(I(2))for(const q of[0,.42,.8])V('ax',[[0,330],[.06,390],[.26,290]],{at:q,v:.07,sz:1.1,gl:[61,.9,'q'],br:.7});else for(const q of[0,1.05]){N(.22,{at:q,v:.12,a:.03,f:['bp',[[0,2600],[.22,1300]],1.6]});mt(1700,q,.03,.12);N(.3,{at:q+.5,v:.09,a:.02,f:['bp',[[0,1100],[.3,450]],1]});}},/* a grave being dug */
 w(s,R,p){if(s.dq&&s.dq.sl&&R.o('r',1))p('souls');if(s.dnt==null&&s.l.ph>2&&R.o('3',1))p('p3');},ev:{reap:(o,p,s,R)=>{if(!(R.t-R.sv<.4))p('reap');},mark:'mark',marksave:(o,p,s,R)=>{R.sv=R.t;p('save');},marktake:'take',rpreach:'id',rptake:'reap',rpback:(o,p,s,R)=>{R.sv=R.t;p('save');}}});

/* Spawn: a cane toad as big as the jar. His call is the real one, a long low purr cut up about 15 times a second, dropped to his size. All of it is wet: ropes of eggs, a pool, toxin that hisses on fruit */
const crok=(at,f,d,v,z=.46)=>{V('uou',[[0,f*.86],[d*.25,f],[d*.8,f*.97],[d,f*.8]],{at,v,sz:z,q:.8,gl:[15,.96,'q'],br:.3,a:.05,h:.75});O('t',[[0,f*4.3],[d*.25,f*5],[d,f*4.4]],{at,v:v*.3,a:.05,h:.75,tr:[15,.96,'q'],f:['lp',1800]});},
 wet=(at,v,f=500)=>{N(.13,{at,v,a:.002,f:['lp',[[0,f*4],[.13,f*.6]],2]});bub(f*.5,{at:at+.03,v:v*.8,d:.09,u:.55});},
 tdl=(at,v,f=620)=>O('t',[[0,f*.94],[.05,f],[.22,f*.96]],{at,v,h:.7,a:.01,tr:[26,.9,'q'],f:['bp',f*1.6,1]}),
 fizz=(at,v,d=.4)=>{N(d,{at,v,a:.008,f:['bp',[[0,6200],[d,2600]],1.1],tr:[41,.5]});Gr(6,d*.7,q=>bub(R(700,1500),{at:q,v:v*.5,d:.03,u:1.8}),at);};
def('spawn',{
 in(){for(const[q,pn]of[[.35,-.5],[.72,.5]]){wet(q,.34,420);T(70,{at:q,v:.34,d:.16,ck:1200,pn});}V('mu',[[0,52],[.7,74],[.95,66]],{at:1.02,v:.2,sz:.5,br:.7,a:.3,gl:[22,.5]});T(44,{at:2.02,v:.6,d:.45,ck:1500});wet(2.03,.4,360);Gr(16,1.2,(q,i,u)=>bub(R(130,330)*(1+u*.4),{at:q,v:.13,d:R(.05,.13),u:1.7}),2.2);N(1.3,{at:2.15,v:.12,a:.3,f:['lp',[[0,900],[1.3,380]],3],tr:[9,.6]});crok(2.62,104,1.0,.42);},
 p2(){crok(0,92,.62,.42);crok(.74,80,1.05,.48,.42);T(46,{v:.5,d:.4});N(1.7,{at:.1,v:.2,a:.6,f:['lp',[[0,260],[1,900],[1.7,420]],2],tr:[7,.5]});Gr(22,1.5,(q,i,u)=>bub(R(150,300)*(1+u),{at:q,v:.13,d:R(.05,.12),u:1.9}),.15);},
 end(){V('aou',[[0,120],[.1,150],[.5,96]],{v:.36,sz:.5,br:.5,gl:[24,.8]});O('w',[[0,240],[1.8,42]],{at:.5,v:.12,a:.1,h:.6,vb:60,vr:4,f:['lp',[[0,1100],[1.8,220]],6]});N(1.8,{at:.5,v:.16,a:.2,h:.4,f:['lp',[[0,1500],[1.8,260]],4],tr:[11,.7]});Gr(14,1.5,(q,i,u)=>bub(R(300,480)*(1-u*.6),{at:q,v:.14,d:R(.06,.14),u:.55}),.6);tdl(2.5,.12,700);Gr(16,1.9,(q,i,u)=>{bub(R(240,420),{at:q,v:.15*(1-u*.5),d:.07,u:1.9,pn:R(-.9,.9)});if(i%2)tdl(q+.03,.07*(1-u*.4),R(560,860));},2.8);tdl(5.05,.12,640);bub(300,{at:5.2,v:.14,d:.09,u:1.9});},
 lay(){V('mu',[[0,70],[.5,132]],{v:.26,sz:.46,q:1.2,a:.1,h:.8,gl:[15,.9,'q']});O('w',[[0,150],[.5,310]],{v:.03,a:.2,h:.8,f:['bp',900,6],jt:70});O('s',[[0,210],[.16,66]],{at:.6,v:.4,a:.004});wet(.61,.36,460);Gr(6,.45,q=>bub(R(260,520),{at:q,v:.13,d:.05,u:.6}),.68);},
 hatch(eg){if(eg){Gr(7,.32,q=>bub(R(520,1050),{at:q,v:.14,d:.04,u:1.9}));return;}for(const[q,f]of[[0,560],[.17,660],[.36,760]]){wet(q,.16,700);tdl(q+.05,.13,f);}},
 jump(){tdl(0,.17,470);tdl(.24,.15,560);N(.62,{at:.14,v:.12,a:.4,f:['bp',[[0,900],[.62,3600]],3],tr:[24,.6]});},
 tox(){fizz(0,.24,.42);O('s',[[0,760],[.26,240]],{at:.02,v:.16,a:.004});bub(200,{at:.2,v:.16,d:.1,u:.6});},
 stun(){B('wood',330,.16,{v:.24});B('wood',210,.2,{at:.03,v:.16});O('t',[[0,560],[.12,640],[.5,300]],{at:.07,v:.12,vb:140,vr:11,h:.5,f:['lp',2400]});V('er',[[0,240],[.18,170]],{at:.12,v:.12,sz:.8,gl:[30,.8]});},
 spit(){V('xo',[[0,76],[.3,104],[.42,150]],{v:.26,sz:.5,br:.8,a:.05,gl:[31,.8,'q']});N(.07,{at:.44,v:.34,a:.002,f:['bp',1500,1.4]});N(.42,{at:.48,v:.1,a:.1,f:['bp',[[0,1800],[.42,900]],3]});wet(.94,.4,520);fizz(1,.2,.5);},
 win(){for(const[q,f]of[[0,92],[1.0,98],[2.0,86]])crok(q,f,q>1.5?1.2:.8,.46);T(44,{v:.5,d:.4});Gr(18,2.6,(q,i)=>tdl(q,.075,R(520,900)),.3);},
 id(){crok(0,R(96,108),.85,.4);},
 am(){for(let k=0;k<4;k++)O('s',4500+k%2*260,{at:k*.4,d:.26,v:.022,a:.05,h:.5,tr:[52,.9]});if(I(2))Gr(9,1.5,q=>cr(q,.07,2600),.1);else{tdl(.5,.05,600);tdl(1.1,.035,680);}},/* crickets in the cane, and the field burning a long way off, or two toads out there */
 w(s,R,p){const l=s.l;if(s.dnt!=null)return;if(l.won&&R.o('w',1))p('win');if(l.won||!s.pg)return;const g=s.pg,fx=g.fx||[],f0=k=>fx.some(f=>f.k===k&&f.t<=R.dt*2.1);
  if(f0('hatch')&&R.g('e',3.5))p('hatch',1);let up=0,st=0,hot=0;for(const t of g.toads){if(t.st==='hop'&&t.t<.1&&t.age===0&&t.h>=40&&!t.bn){t.bn=1;up=1;}if(t.n>0)st++;if(t.st==='strike'&&t.t<.2)hot=1;}
  if(up&&R.g('h',1.2))p('hatch');if(R.st!=null&&st>R.st)p('stun');R.st=st;if(R.e('j',hot)&&R.g('j',.9))p('jump');},
 ev:{splay:'lay',spspit:'spit',spgain:(o,p,s,R)=>{if(R.g('x',.35))p('tox');if(R.g('c',12))p('id');}}});

/* ---- playing them ---- */
/* measured levels (23 Dec, v1.199; again dry, 31 Dec, v1.289: the voices up to the level of a move, as that is what they are now): each sound rendered on its own and evened out, judged mostly above 300 Hz because a phone speaker has nothing below it. Arrival, phase 2 and defeat loudest, then actions, the voice, the setting. _ is the newer bosses' own sounds */
const BSV={};for(const[k,t]of Object.entries({
 fog:'in 0.96 id 1.1 p2 0.71 am 1.8 end 1.2 lamp 0.95',
 sticky:'stick 2.8 id 1.1 in 1.6 p2 1.4 am 1.2 fling 1.6 end 0.98 coat 1.2 pop 1.5',
 lock:'end 0.76 id 1.5 in 0.85 am 2.1 p2 0.87',
 mirror:'gig 1.1 peek 0.44 pane 1.2 honk 0.42 dash 0.44 end 1.6 squeak 1.3 boing 0.8 am 0.45 in 1.1 jug 1 p2 1.4',
 hour:'tick 0.8 id 1.3 zap 1.3 am 0.45 p2 0.58 in 1.3 end 0.49',
 swarm:'p2 0.96 end 2.7 in 3.4 id 6.4 dive 1.1 am 1.8',
 rot:'in 1.4 puff 1 am 0.96 gulp 1.3 mould 1.4 leap 1 p2 1.2 land 1.1 end 1.5',
 tax:'bolt 0.78 am 0.6 in 1.3 p2 1.4 coin 0.91 end 0.78 gulp 0.6 id 0.8',
 gamble:'spin 0.9 cherry 0.55 end 1.2 skull 0.6 seven 1.1 burst 0.91 bust 0.75 sour 6.2 am 1.3 in 1 lemon 1.1 p2 1',
 twins:'land 1.3 end 1.3 spit 1.8 bite 0.76 snarl 0.74 id 1.1 in 5.5 p2 1.3 am 1.2',
 miser:'in 1.3 bite 1 id 1.6 pick 1.2 p2 1.1 am 2.7 zip 0.91 lid 0.56 heh 1.2 end 0.64',
 stone:'tip 1.4 crash 0.69 in 1 winch 3 cave 1.3 roll 0.86 p2 0.76 id 1.1 clang 0.56 end 0.95 am 0.61 blast 0.58',
 prune:'in 1.4 end 1.9 whet 2.7 pop 0.61 cut 0.91 id 1.1 p2 1.2 am 1.6',
 storm:'in 0.46 end 0.42 bolt 0.49 id 0.5 wing 1.9 am 0.69 p2 0.36',
 thief:'wind 1.4 snick 0.73 jump 1.4 p2 1.6 grab 1.1 end 1.1 in 2.1 land 1.1 am 3',
 tide:'in 0.52 end 0.52 rise 0.62 moon 0.55 fall 0.89 id 2 p2 0.62 am 0.64',
 wilt:'in 0.71 flare 1.7 am 1.7 rattle 2.6 devil 2.4 beam 0.8 p2 0.6 ho 0.4 end 0.55 shade 0.74 lens 1.3',
 dark:'claw 0.65 am 4 in 4.5 p2 1.3 off 0.81 end 0.77 on 0.56 id 4.4',
 masks:'hab 0.94 end 1.9 in 1.2 ohb 0.83 am 1.5 ha 0.92 p2 1.1 oh 0.81 p3 0.69',
 rival:'am 0.67 p2 0.98 turn 3.1',
 paint:'p2 0.61 in 0.6 end 0.42 tsk 0.37 id 0.29 ooh 0.42 am 1.4',
 collect:'drum 0.58 ooh 0.48 laugh 0.61 tap 0.59 roar 0.84 am 0.29 hee 0.64',
 kraken:'am 0.47 tap 0.68',
 lodes:'tada 1.1 hey 0.33 p2 1.2 zip 4.1 snick 0.78 end 0.85 in 0.7 ollie 0.37 pfft 2.1 am 3.2 clang 0.4 rasp 1.6 rage 0.63',
 bleak:'cry 0.67 am 6.6 sigh 0.36 p2 0.79 in 0.5 end 1.3',
 lid:'grind 1.7 crumb 0.92 in 5.1 p2 1.1 am 1.7 slam 0.87 slam2 0.64 drum 0.98 end 1.4',
 web:'p2 0.64 in 1.4 end 0.85 pluck 1.1 moth 1.6 scut 3.8 am 3.1',
 neg:'in 1.7 am 7.6 echo 1.1 laugh 0.65 p2 1.2 end 1.7',
 whale:'sink 0.58 am 0.35 p2 0.59 song 0.37',
 helix:'p2 0.65 end 1.1 in 3.4 id 2.9 stun 0.56 am 0.95',
 vamp:'in 1.1 end 1.1 latch 0.92 burst 0.72 gulp 1.2 am 1.2 p2 0.44',
 slime:'chomp 1.1 am 0.63 p2 1.1 end 1.7 in 2.6 id 1.3',
 moo:'roar 0.72 in 1.4 am 1 peek 0.57 end 0.88',
 queen:'end 1.3 in 0.88 apple 0.73 lv 1.6 am 1.7 p2 0.85',
 _:'anbst 2.2 bgive 1.6 hxzap 2 bewait 2.2 lightsout 2.6 mooswim 1.6 pndab 2.3 pnwash 2.1 gmscore 2.2 gmjam 3.3 wvcast 2.3 whblow 2.2 kkhand 2.1 kkslam 1.8 ldzap 3.2 ldfree 2.5 anrun 1.9 hxgrab 3.1 hxstun 2 bescr 8.4 moodk 2.9 ngshut 3 pnstripe 2.9 gmwind 3.6 gmcap 2.4 gmsq 2.9 wvwrap 3.3 whform 4 kkstep 2.3 kkp2 2.8 ldflip 1.9 ansil 2.1 bthud 2.3 hxdrink 1.2 hxnew 1.5 beend 1.4 moolash 5.5 nglyre 0.64 pnmud 3.1 gmtap 2.7 gmflip 3.2 squelch 3.4 wvsnap 1.5 whgrow 5.6 kklock 2.8 kkink 2.8 ldleap 1.6 anspn 4.2 btake 1.9 hxtear 2.7 hxwin 2.8 curtain 2.8 moogone 2.9 pnreach 4.3 pnmatch 1.7 gmarm 5.4 gmwin 4.7 slurp 2.1 wvreel 4.7 whpop 3 kkeye 2.1 ldwind 2.8 ldslam 2',
 beat:'in 1.7 clap 5.2 am 1.3',
 audit:'in 1.5 tsk 5.8 end 1.4 jab 1.3 p2 2 id 1.7 note 2.3 slam 0.89 am 1.9 flip 1.3 steam 0.34',
 reaper:'p2 0.61 am 1.2 end 0.79 in 0.64 souls 0.86 reap 1.1 id 0.42 mark 0.58 save 0.71 take 0.92 p3 0.68',
 glut:'in 1.9 gulp 0.91 end 0.63 clack 0.89 burp 0.93 id 1.5 dive 1.4 hehe 0.95 am 1.6 crunch 2 p2 0.66',
 clock:'tick 1.2 am 0.53 cuck 0.22 p2 0.37 in 0.38 end 0.47',
 ice:'aval 0.8 end 0.82 am 0.75 in 1.3 freeze 0.72 melt 1.7 warn 0.98 shat 0.66 fall 0.56 rush 0.95 p2 0.69 id 0.84',
 slick:'oil 1.8 end 1.3 in 0.95 wrench 0.51 pop 0.83 rear 1.3 p2 0.87 id 1.3 slap 1.6 slam 1 am 1.9',
 melon:'in 0.59 crack 1.3 throw 0.98 id 0.45 p2 0.75 am 1 end 0.65',
 vise:'in 1.7 p2 0.75 thud 0.76 end 1 grind 2.4 fall 0.6 roar 0.77 am 0.56',
 spawn:'in 0.84 p2 0.94 end 1.1 lay 1.2 hatch 0.85 jump 1.1 tox 0.88 stun 0.64 spit 1.2 win 0.86 id 0.47 am 1.4',
})){const a=t.split(' ');for(let i=0;i<a.length;i+=2)BSV[(k==='_'?'':k+'.')+a[i]]=+a[i+1];}
/* the same for sounds that pick one of two or three at random: a level for each pick */
const VT={'rot.am':[0.87,1.1,0.59],'tax.am':[0.53,1.6],'stone.am':[1.1,1,1.9],'thief.am':[0.13,1.1],'tide.am':[0.87,0.87,10],'paint.am':[2.7,0.38],'lodes.am':[1.1,0.21],'queen.am':[1.9,1.2],'fog.am':[0.24,0.19,4.8],'ice.am':[2.4,0.62],'wilt.am':[2,2,0.7],'dark.am':[1.7,0.72],'rival.am':[1,1.1],'kraken.am':[2.4,0.5,1.3],'audit.id':[0.81,4.4],'web.am':[0.69,1.5],'vise.am':[1.1,5.6,1.3],'helix.am':[1.7,0.9],'lock.am':[0.41,0.66,1.9],'gamble.am':[1,0.51],'twins.id':[0.85,2.5],'masks.am':[2.8,1.2],'bleak.am':[0.45,2.1],'audit.am':[2.7,0.98],'slime.am':[0.47,0.48,3.1],'storm.am':[0.32,0.85],'paint.id':[1.8,1.7,2.3],'collect.am':[5.5,0.97],'slick.am':[0.87,0.88,0.21],'lid.am':[0.53,1.5],'whale.am':[4.1,0.99],'reaper.am':[1.2,0.7]};
const META=new Set(['w','ev','glug']),HV={'twins.land':90,'twins.bite':[40,30,70],'rot.land':70,'lodes.clang':90,'vise.thud':90,'vise.fall':[60,30,60,30,60],'vise.roar':60,'lid.slam':80,'lid.slam2':[60,40,120],'lid.crumb':[60,30,60,30,60],'slick.slam':90,'slick.pop':60,'ice.aval':[40,30,50,30,70,30,50],'ice.fall':[60,30,80],'storm.bolt':[60,30,40],'stone.crash':80,'stone.cave':[50,30,50,30,50],'prune.cut':25,'audit.slam':80,'audit.jab':20,'melon.crack':70,'gamble.burst':90,'gamble.skull':60,'gamble.seven':[40,40,40,40,140],'miser.lid':80,'miser.end':50,'dark.off':50,'mirror.pane':20,'thief.grab':15,'lock.end':50,'reaper.reap':25,'glut.crunch':[15,110,15,110,15],'sticky.stick':30,'ice.freeze':[10,40,10,40,10],'ice.shat':25,'vamp.burst':80,'stone.blast':80,'reaper.take':80,'reaper.p3':150,'spawn.lay':20,'spawn.jump':20,'spawn.tox':15,'spawn.stun':25,'spawn.spit':30,'spawn.win':[80,60,80,60,140],'fog.lamp':25};
for(const k in S)for(const n in S[k]){if(META.has(n)||typeof S[k][n]!=='function')continue;const id=k+'.'+n;SFX[id]=(...a)=>{start(K.v*(BSV[id]||1));K.vt=VT[id]||0;S[k][n](...a);K.vt=0;};if(HV[id])HAP[id]=HV[id];else if(n==='p2')HAP[id]=150;}
/* the 14 newer bosses' own sounds (in their files) are evened out here too; six weak voices are replaced */
for(const[n,id]of[['angro','collect.roar'],['anhee','collect.hee'],['anooh','collect.ooh'],['mooroar','moo.roar'],['nglaugh','neg.laugh'],['whsong','whale.song'],['whend','whale.sink']])SFX[n]=SFX[id];
for(const[k,ns]of Object.entries({collect:'ansil anspn anbst anrun',bleak:'bthud btake bgive',helix:'hxgrab hxdrink hxtear hxzap hxstun hxnew hxwin',beat:'bewait bescr beend',masks:'curtain lightsout',moo:'moodk moolash moogone mooswim',neg:'ngshut nglyre',paint:'pnreach pndab pnstripe pnmud pnmatch pnwash',rival:'gmwind gmtap gmarm gmscore gmcap gmflip gmwin gmjam gmsq',slime:'squelch slurp',web:'wvcast wvwrap wvsnap wvreel',whale:'whblow whform whgrow whpop',kraken:'kkhand kkstep kklock kkeye kkslam kkp2 kkink',lodes:'ldwind ldzap ldflip ldleap ldslam ldfree'}))for(const n of ns.split(' ')){const f=SFX[n];if(f)SFX[n]=(...a)=>{start((BSV[n]||1)*(G.g&&G.g.fx&&two(G.g.fx,k)?.55:1));const m=master;master=K.o;try{f(...a);}finally{master=m;}};}
/* what a watcher remembers for one jar. e: v has just become true. k: a countdown has just been wound up. d: a clock has just restarted. n: the value changed. o: once a jar. g: at most every q seconds */
const mem=()=>({t:0,dt:0,m:{},e(k,v){const o=this.m['e'+k];this.m['e'+k]=!!v;return !!v&&!o;},k(k,v){v=v||0;const o=this.m['k'+k];this.m['k'+k]=v;return o!=null&&v>o+1e-6&&v>0;},d(k,v){const o=this.m['d'+k];this.m['d'+k]=v;return v!=null&&(o==null||v<o);},n(k,v){const o=this.m['n'+k];this.m['n'+k]=v;return o!==v;},o(k,c){if(!c||this.m['o'+k])return false;this.m['o'+k]=1;return true;},g(k,q){const o=this.m['g'+k];if(o!=null&&this.t-o<q)return false;this.m['g'+k]=this.t;return true;}});
const live=A=>typeof G!=='undefined'&&G.g&&G.g.fx===A,two=(A,k)=>k!=='queen'&&A.S.B_queen&&A.S.B_queen.l&&A.S.B_queen.l.p>0; /* two: one of the Orchard Queen's pair, half as loud */
const say=(A,k,s,r)=>(n,...a)=>{if(!S[k][n])return;const q=r.m['z'+n];if(q!=null&&r.t-q<.08)return;r.m['z'+n]=r.t;K.v=two(A,k)?.5:1;snd(k+'.'+n,...a);K.v=1;};
const IDL=14,sayer=(A,k,s,r)=>{const f=say(A,k,s,r),p=(n,...a)=>{r.lm=r.t;f(n,...a);};p.i=(n,...a)=>{if(r.t<3||r.t-(r.li==null?-99:r.li)<IDL||r.t-(r.lm==null?-99:r.lm)<1.5)return false;r.li=r.t;f(n,...a);return true;};return p;};
function tick(A,dt){if(!live(A))return;for(const k in S){const s=A.S['B_'+k];if(!s||!s.l||!s.l.p)continue;const B2=S[k],a=s.age||0;let r=s.bsr;
  if(r&&r.bk!=null&&r.t-r.bk<1&&(r.jn!==(A.jn||0)||a<r.a)){r.jn=A.jn||0;r.a=a;} /* The Negative starts his own jar each time he takes a turn: that is not him arriving again */
  if(!r||r.jn!==(A.jn||0)||a<r.a){r=s.bsr=mem();r.jn=A.jn||0;r.a=0;r.p2=s.l.ph>1?1:0;r.p=sayer(A,k,s,r);if(s.dnt==null)r.p('in');}
  r.a=a;r.t+=dt;r.dt=dt;const dead=s.dnt!=null,sub=two(A,k);
  if(dead){if(r.o('end',1)&&!sub)r.p('end');}else if(s.l.ph>1&&!r.p2){r.p2=1;r.p('p2');}
  if(B2.w)B2.w(s,r,r.p,dt);}}
function evt(A,n,o){if(!live(A))return;for(const k in S){const e=S[k].ev&&S[k].ev[n];if(!e)continue;const s=A.S['B_'+k],r=s&&s.bsr;if(!r||!s.l||!s.l.p||s.dnt!=null||r.jn!==(A.jn||0))continue;typeof e==='string'?r.p(e):e(o||{},r.p,s,r);}}
return[S,tick,evt,(A,k)=>!!(A&&S[k]&&A.S['B_'+k]&&A.S['B_'+k].l&&A.S['B_'+k].l.p>0)];})();
