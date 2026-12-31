/* load-snd.js: the loading screen's sound (v1.290). Every sound is read off the film's own data (LF.film, load-film.js), so it fits both ways up and still fits if the film is made again. All of it is handed to the audio thread at once, just before the game's scripts load: nothing they do can make it stutter.
   A browser plays no sound before the first tap or key. An installed game may at once. So: the context is opened early; if it runs, the film has its sound from the start, else from the moment of the tap. Muted (store key vol): nothing is opened */
const LFS=(()=>{let A=null,M=null,D=null,J=null,off=0;const FR=1/30,mt=n=>440*2**((n-69)/12),get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('fruitMerge.v1.'+k));return v==null?d:v;}catch(e){return d;}};
 const vol=()=>Math.max(0,Math.min(1,+get('vol',get('snd2',true)?1:0)||0)); /* as VOL in core.js */
 /* the film's moments, in seconds: letters, by-line, hits [t, picture, speed], the Watermelon, rim landings, the bird's wing beats and landing, drips, the end */
 const cues=k=>{const f=LF.film[k],E=f.E,rim=E.find(e=>e.id==='jf').y,H=[],R=[],Q={L:[],H,R,mel:f.melon,F:[],end:f.t1+.48,dr:[]};
  for(const e of E){if(e.k==='letter'&&e.s[0]==='f')Q.L.push(.34+e.n*.085);
   if(e.k==='rim')R.push([e.t+e.f.find(p=>p[2]===0)[0]*FR,e.s]);
   if(e.k==='pile'){let pv=0,la=-1;for(let i=1;i<e.f.length;i++){const a=e.f[i-1],b=e.f[i],v=(b[2]-a[2])/(b[0]-a[0]),t=e.t+a[0]*FR;if(pv>5&&v<pv*.4&&e.y+a[2]>rim&&t-la>.12){H.push([t,e.s,pv]);la=t;}pv=v;}} /* a hit: it was falling and all but stops, inside the jar (above it they only bunch up) */
   if(e.k==='bird'){const n=e.f.length-1;for(let q=0;q<n-2;q+=6)Q.F.push(e.t+q*FR);Q.bird=e.t+n*FR;}}
  R.sort((a,b)=>a[0]-b[0]);H.sort((a,b)=>a[0]-b[0]);let l=-1;for(const h of H){if(h[0]<l+.022)h[0]=l+.022;l=h[0];} /* hits of one frame come one after the other, as a patter */
  f.tip.forEach(([,,y],i)=>{let d=1,v=.6,n=17;const to=f.floor-y-6;while(d<to){v=Math.min(9,v+.7);d=Math.min(to,d+v);n++;}Q.dr.push(1.5+i*1.13+n*FR);});return Q;};
 /* plays the film's sound into a context: T = the film's 0 on its clock, out and dr = where the film and the drips go. Also used to render it to a file (tools/sounds/load.js) */
 const play=(a,out,dr,k,T,still)=>{const now=a.currentTime,ok=t=>T+t>=now-.02,at=t=>Math.max(now,T+t),nb=a.createBuffer(1,a.sampleRate,a.sampleRate),c=nb.getChannelData(0);let s=7;for(let i=0;i<c.length;i++){s=s*16807%2147483647;c[i]=s/1073741823.5-1;}
  const env=(t,v,at0,d,o,h)=>{const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at0);if(h)g.gain.setValueAtTime(v,t+d*h);g.gain.exponentialRampToValueAtTime(.0008,t+d);g.connect(o||out);return g;};
  const O=(ty,t,f,d,v,o={})=>{if(!ok(t))return;t=at(t);const x=a.createOscillator();x.type=ty;x.frequency.setValueAtTime(f,t);if(o.to)x.frequency.exponentialRampToValueAtTime(o.to,t+(o.in||d));if(o.vb){const l=a.createOscillator(),g=a.createGain();l.frequency.value=o.vr||6;g.gain.value=o.vb;l.connect(g).connect(x.frequency);l.start(t);l.stop(t+d);}let n=x;if(o.bp){n=a.createBiquadFilter();n.type='bandpass';n.frequency.value=o.bp;n.Q.value=o.q||1.5;x.connect(n);}n.connect(env(t,v,o.a||.003,d,o.out,o.h));x.start(t);x.stop(t+d+.03);};
  const N=(t,d,v,ty,f,o={})=>{if(!ok(t))return;t=at(t);const x=a.createBufferSource(),b=a.createBiquadFilter();x.buffer=nb;x.loop=true;b.type=ty;b.frequency.setValueAtTime(f,t);if(o.to)b.frequency.exponentialRampToValueAtTime(o.to,t+d);b.Q.value=o.q||1;x.connect(b).connect(env(t,v,o.a||.002,d));x.start(t,(t*7.3)%.9);x.stop(t+d+.03);};
  const mar=(t,n,v,d=.34)=>{const f=mt(n);O('sine',t,f,d,v);O('sine',t,f*3.98,.07,v*.28);O('triangle',t,f*.5,d*.45,v*.3);N(t,.018,v*.35,'bandpass',Math.min(6000,f*3),{q:2});}; /* a marimba bar */
  const chord=t=>{[48,60,67,72,76,79].forEach((n,i)=>{const u=t+i*.024,f=mt(n);O('triangle',u,f,1.5-i*.1,i?.062:.13);O('sine',u,f*2,.7,.022);});N(t+.05,.7,.012,'highpass',6500,{a:.05});};
  if(still)return chord(.05); /* reduced motion: a still picture, one soft chord */
  const Q=cues(k),PN=[84,81,79,76,74,72,69,67,64,62,60];
  Q.L.forEach((t,i)=>{mar(t,[67,69,72,74,76,79,81,84][i],.115-i*.003);N(t,.045,.05,'lowpass',420);}); /* OVERRIPE climbs the scale of the game's merges */
  O('sine',1.2,mt(88),.3,.022);O('sine',1.27,mt(91),.4,.022); /* by-line */
  const w=Math.max(.9,Q.mel-.72);O('sine',w,mt(86),Q.mel-w,.042,{to:mt(60),a:.12,vb:14,vr:7,h:.93}); /* the Watermelon falls: a slide whistle, down to the note it lands on */
  O('sine',Q.mel,150,.42,.5,{to:46,in:.2});O('triangle',Q.mel,mt(67),.26,.3,{to:mt(48),in:.09});O('square',Q.mel,mt(60),.12,.06,{to:mt(48),in:.06,bp:900,q:.7});N(Q.mel,.3,.3,'lowpass',900,{to:90});N(Q.mel,.09,.3,'bandpass',1300,{q:.8});[[1175,.9,.026],[2730,.6,.014],[4390,.35,.007]].forEach(([f,d,v])=>O('sine',Q.mel,f,d,v));[60,64,67].forEach(n=>O('triangle',Q.mel+.01,mt(n+12),.55,.06)); /* he lands: thud, the jar rings */
  [0,1,2].forEach(i=>O('triangle',Q.mel+.05+i*.07,mt(79+i*3),.11,.035,{to:mt(84+i*3),in:.07})); /* the three below hop */
  Q.H.forEach(([t,p,v],i)=>{if(p==='i10')return;const g=Math.min(1,.45+v/28)*(Q.H.length>18?.72:1),q=p.slice(1);
   if(q==='dice'){N(t,.02,.16*g,'bandpass',2100,{q:5});N(t+.045,.02,.1*g,'bandpass',2600,{q:5});O('triangle',t,980,.03,.05*g);}
   else if(q==='honey'){O('sine',t,2093,.35,.035*g);O('sine',t,4860,.16,.014*g);O('sine',t,190,.1,.12*g,{to:120});}
   else if(q==='crwn'){[1568,2305,3277].forEach((f,j)=>O('sine',t,f,.5-j*.12,(.034-j*.008)*g));N(t,.015,.05*g,'highpass',4000);}
   else if(q==='cbomb'){O('sine',t,170,.16,.2*g,{to:85});O('sine',t,740,.12,.03*g);}
   else if(q==='lucky')N(t,.07,.05*g,'highpass',3200,{a:.012});
   else{const l=+q,f=mt(PN[l]);O('sine',t,f*1.5,.13+l*.012,(.085+l*.007)*g,{to:f,in:.03});O('triangle',t+.004,f*2,.06,.022*g);N(t,.03,.05*g,'lowpass',500+(10-l)*90);}}); /* the pile: bigger is lower, the notes are the letters' own */
  const last=Math.max(Q.R[3][0],Q.bird)+.06;Q.R.forEach(([t,p],i)=>{if(p==='ikintsugi'){O('sine',t,mt(81),.5,.07);O('sine',t,mt(81)*2.71,.3,.028);}else mar(t,[79,81,84,88][i],.13,.3);mar(t+7*FR,[79,81,84,88][i],.025,.12);}); /* four on the rim, each with its small second bounce */
  Q.F.forEach((t,i)=>N(t,.085,.03+i*.006,'bandpass',620,{to:300,a:.03,q:.9}));O('sawtooth',Q.bird,1250,.2,.065,{to:1720,in:.06,vb:210,vr:43,bp:2300,a:.012});O('sawtooth',Q.bird+.17,1650,.16,.042,{to:1050,vb:190,vr:43,bp:2000,a:.01}); /* Cocky: wings, then his creak of a call */
  chord(last);
  for(let n=0;n<3;n++)Q.dr.forEach((t,i)=>{t+=n*4.6;if(t<last+.5&&t>Q.mel-.2)return;O('sine',t,mt([84,88,91,86][i]),.09,.03,{to:mt([84,88,91,86][i])*1.5,out:dr});}); /* still loading: the juice drips */
 };
 const go=()=>{if(!A||!J||J.on||off||document.hidden||A.state!=='running')return;J.on=1;const lat=Math.min(.2,(A.baseLatency||0)+(A.outputLatency||0)),T=A.currentTime+(J.t0-performance.now())/1000-lat;try{play(A,M,D,J.k,T,J.st);}catch(e){}};
 const wake=()=>{if(A&&!off&&A.state!=='running')A.resume().then(go,()=>{});},EV=['pointerdown','pointerup','click','keydown'];
 const fade=(g,s)=>{if(!g)return;const t=A.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+s);};
 return{ac:()=>A,cues,play,
  open(){const v=vol();if(!v)return;try{const a=new(window.AudioContext||window.webkitAudioContext)();M=a.createGain();A=a;M.gain.value=.55*v;D=A.createGain();D.connect(M);const c=A.createDynamicsCompressor();M.connect(c).connect(A.destination);A.onstatechange=go;wake();for(const e of EV)addEventListener(e,wake,true);document.addEventListener('visibilitychange',()=>{if(document.hidden)LFS.end(1);});}catch(e){off=1;}}, /* no sound must ever hold up the game */
  start(t0,k,st){J={t0,k,st};try{go();}catch(e){}},
  end(cut){if(off||!A)return;off=1;try{A.onstatechange=null;for(const e of EV)removeEventListener(e,wake,true);if(cut)fade(M,.2);else fade(D,.15);}catch(e){}}}; /* the film ends: the last chord rings on over the menu. Skipped: it all goes with the picture */
})();
