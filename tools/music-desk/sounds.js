/* the game's own synth (draw.js), copied so its sounds can be heard here. hear(name, ...args) plays one */
var VOL=1,LK={};
let AC=null,master=null,NB=null;
function ac(){if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.55*VOL;const comp=AC.createDynamicsCompressor();master.connect(comp).connect(AC.destination);}if(AC.state==='suspended')AC.resume();return AC;}
function tone(f,d,o={}){const{type='sine',vol=.3,slide=0,at=0,attack=.005}=o;const a=ac(),t=a.currentTime+at,os=a.createOscillator(),g=a.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(slide)os.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.001,t+d);os.connect(g).connect(master);os.start(t);os.stop(t+d+.03);}
function noise(d,o={}){const{vol=.3,type='lowpass',f=1000,f2=0,q=1,at=0}=o;const a=ac();if(!NB){NB=a.createBuffer(1,a.sampleRate,a.sampleRate);const ch=NB.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;}const t=a.currentTime+at,s=a.createBufferSource();s.buffer=NB;s.loop=true;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);fl.Q.value=q;const g=a.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl).connect(g).connect(master);s.start(t);s.stop(t+d+.03);}
function bsw(pts,o={}){const{type='sine',vol=.16,at=0,vib=0,vr=30,bp=0,q=2}=o;const a=ac(),t=a.currentTime+at,os=a.createOscillator(),g=a.createGain(),d=pts[pts.length-1][0];os.type=type;os.frequency.setValueAtTime(pts[0][1],t);for(const[u,f]of pts.slice(1))os.frequency.exponentialRampToValueAtTime(f,t+u);let L=null;if(vib){L=a.createOscillator();const lg=a.createGain();L.frequency.value=vr;lg.gain.value=vib;L.connect(lg).connect(os.frequency);L.start(t);L.stop(t+d+.03);}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.setValueAtTime(vol,t+d*.65);g.gain.exponentialRampToValueAtTime(.001,t+d);let n=os;if(bp){const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=bp;f.Q.value=q;os.connect(f);n=f;}n.connect(g).connect(master);os.start(t);os.stop(t+d+.03);} /* v1.169 a bird's whistle through [seconds, Hz] points, with vibrato (vib Hz deep at vr Hz) */
/* v1.169 the birds' calls, synthesised (real recordings wait on network access): the cockatoo's harsh screech, the lorikeets' shrill chatter, the falcon's kek-kek, the currawong's rolling curra-wong, the whipbird's rising whistle and whip-crack with the mate's choo-choo answer, the bell miner's tink */
const BCALL={ckt(){bsw([[0,1100],[.12,1900],[.42,950]],{type:'sawtooth',vol:.09,vib:260,vr:55,bp:2200,q:1.2});noise(.4,{vol:.06,type:'bandpass',f:2600,q:1.5});},
 lori(){for(let i=0;i<5;i++)bsw([[0,2900+(i%2)*500],[.05,3500-(i%3)*300]],{type:'square',vol:.035,at:i*.065,vib:180,vr:70,bp:3200});},
 falc(){for(let i=0;i<4;i++){bsw([[0,2000],[.07,1500]],{type:'sawtooth',vol:.06,at:i*.1,bp:1900,q:3});noise(.05,{vol:.03,type:'bandpass',f:2000,at:i*.1});}},
 curr(){bsw([[0,560],[.12,820],[.3,700]],{type:'triangle',vol:.16,vib:70,vr:22});bsw([[0,760],[.08,620],[.45,380]],{type:'triangle',vol:.16,at:.34,vib:25,vr:6});bsw([[0,1520],[.3,1300]],{vol:.03,at:.02,vib:120,vr:22});},
 whip(){bsw([[0,1400],[.6,3200],[.66,3600]],{vol:.11,vib:30,vr:9});noise(.04,{vol:.22,type:'highpass',f:3500,at:.66});bsw([[0,6000],[.05,1800]],{type:'square',vol:.07,at:.66});bsw([[0,2300],[.09,2100]],{vol:.08,at:.86});bsw([[0,2500],[.09,2300]],{vol:.08,at:.99});},
 magpie(){for(const[at,a,b,c]of[[0,780,1180,1040],[.15,1180,1560,1320],[.3,1320,940,1100],[.46,1560,1240,1700],[.62,1040,700,820]])bsw([[0,a],[.07,b],[.13,c]],{type:'triangle',vol:.12,at,vib:55,vr:26});bsw([[0,390],[.35,560],[.75,330]],{vol:.06,at:.06,vib:35,vr:12});for(let i=0;i<3;i++)bsw([[0,2100+i*240],[.04,1700]],{vol:.03,at:.2+i*.19,bp:2000});},
 bmin(){tone(2700,.45,{type:'sine',vol:.12});tone(5400,.25,{type:'sine',vol:.04});tone(4050,.2,{type:'triangle',vol:.03,at:.005});}};
function bCall(k){if(!sndOn)return;try{if(BCALL[k])BCALL[k]();}catch(e){}} /* synthesised on purpose: the user listened and chose these over recordings (10 Dec) */
const PENTA=[262,294,330,392,440,523,587,659,784,880,1047];let BBK=0; /* v1.158 Boom Bap: merges alternate kick and snare */
const SFX={
 ui(){tone(700,.06,{vol:.12,slide:1.3})},
 ovtk(i){tone(PENTA[Math.min(10,2+(i||0))],.12,{type:'triangle',vol:.1});}, /* v1.192 game over stats: one lands, a step up each time */
 ovcl(){tone(392,.1,{type:'square',vol:.05});tone(370,.12,{type:'square',vol:.05,at:.12});tone(349,.3,{type:'square',vol:.05,at:.24,slide:.9});}, /* so close */
 rare(){[1319,1568,1976,2637].forEach((f,i)=>{tone(f,.2,{type:'triangle',vol:.1,at:i*.07})});noise(.35,{vol:.04,type:'highpass',f:6000,at:.12})}, /* a rare charm turns up in the shop or a crate */
 legend(){[523,659,784,1047,1319,1568,2093].forEach((f,i)=>{tone(f,.5,{type:'triangle',vol:.13,at:i*.09});tone(f*1.5,.4,{vol:.05,at:i*.09+.03})});tone(131,1.1,{type:'sawtooth',vol:.05});noise(.9,{vol:.06,type:'highpass',f:6000,at:.5})}, /* a Legendary charm is on offer */
 crsh(i){tone(240+i*60,.05,{type:'square',vol:.05});noise(.04,{vol:.05,f:900})}, /* crate shake knock, rising */
 crrise(){tone(180,.32,{type:'sawtooth',vol:.045,slide:5});noise(.32,{vol:.05,type:'highpass',f:2500})}, /* last moment of the shake: a rising whoosh before the pop */
 crpop(t){const n={wood:4,gold:6,melon:8}[t]||4,N=[523,659,784,1047,1319,1568,2093,2637];tone(140,.3,{vol:.35,slide:.3});noise(.14,{vol:.3,type:'bandpass',f:2800,q:.8});noise(.6,{vol:.04,type:'highpass',f:7000,at:.05}); /* crate bursts open: thump and crack, a rising major arpeggio that runs longer for better crates, then sparkle pings */
  N.slice(0,n).forEach((f,i)=>{tone(f,.28,{type:'triangle',vol:.11,at:.04+i*.045});tone(f*2,.12,{vol:.025,at:.04+i*.045});});const e=.04+n*.045;tone(N[n-1],.5,{type:'triangle',vol:.08,at:e});tone(N[n-3],.5,{type:'triangle',vol:.06,at:e});for(let i=0;i<n;i++)tone([2637,3136,3520,4186][i%4],.1,{vol:.035,at:e+.06+i*.055});},
 /* v1.185 crate reels (the user: a jackpot rush, after Vampire Survivors' chests): a fast arcade arpeggio loops while the reels spin and climbs a semitone with each reel that stops; a tick each time an icon passes (from the first reel still spinning, so the ticks slow as it slows); a rising siren while a rare or better reel teases; each stop a thump and a note up the scale, with a chime by how big the pick is; a cadence when the last one lands */
 crjg(st,bar){const R=[0,9,5,7][bar%4],mn=bar%4===1,A=mn?[0,3,7,12,15,12,7,3]:[0,4,7,12,16,12,7,4],b=523*Math.pow(2,(R+st)/12);A.forEach((n,i)=>tone(b*Math.pow(2,n/12),.05,{type:'square',vol:.028,at:i*.06}));tone(b/4,.2,{type:'triangle',vol:.09,at:0});tone(b/4,.16,{type:'triangle',vol:.07,at:.24});noise(.02,{vol:.03,type:'highpass',f:7000,at:.12});noise(.02,{vol:.03,type:'highpass',f:7000,at:.36});},
 crtk(st){tone(2100+st*140,.014,{type:'square',vol:.022});},
 crtz(lv){const d=lv>=3?1.35:.95;bsw([[0,330],[d*.85,1300],[d,1500]],{type:'sawtooth',vol:.035,vib:40,vr:16,bp:1800,q:1.5});noise(d,{vol:.025,type:'highpass',f:4000});if(lv>=3)tone(98,d,{type:'sawtooth',vol:.05});},
 crst(st,lv){const f=PENTA[Math.min(10,3+st)];tone(150,.13,{vol:.26,slide:.5,attack:.002});noise(.05,{vol:.12,type:'bandpass',f:1500,q:1});tone(f,.2,{type:'triangle',vol:.13,at:.02});tone(f*2,.08,{type:'square',vol:.02,at:.02});
  if(lv>=1)tone(f*1.5,.22,{type:'triangle',vol:.08,at:.08});if(lv===2)SFX.rare();if(lv===3)SFX.hi();if(lv>=4){SFX.legend();for(let i=0;i<14;i++)tone(2400+Math.random()*1800,.05,{type:'square',vol:.025,at:.35+i*.055});}},
 crbuild(l){const d=l>=5?.9:.5;tone(98,d+.35,{type:'sawtooth',vol:.05,slide:4});tone(147,d+.35,{type:'square',vol:.025,slide:4});noise(d+.35,{vol:.06,type:'bandpass',f:600,f2:5000,q:1.5});for(let i=0;i<8+l*2;i++)tone(330*Math.pow(2,i/(6+l)),.05,{type:'square',vol:.025,at:i*(d+.3)/(8+l*2)});}, /* v1.186.1 a fusion or Legendary is in the crate: a long rising roll under the shake */
crfan(l){const C=(n,at,d,v=.07,ty='square')=>tone(262*Math.pow(2,n/12),d,{type:ty,vol:v,at}); /* v1.186.1 the crate's fanfare (the user: a tune, bigger for better crates): a run up, then held chords that climb with the tier */
 [0,4,7,12,16,19,24].slice(0,l>=3?7:5).forEach((n,i)=>C(n+12,i*.05,.12,.05));const h=l>=3?.38:.28;
 const ch=(r,at,d)=>{[0,4,7,12].forEach(n=>{C(r+n+12,at,d,.045);C(r+n+12.08,at,d,.03,'sawtooth');});C(r-12,at,d,.12,'triangle');noise(.5,{vol:.05,type:'highpass',f:6000,at});};
 if(l<3){ch(0,h,.6);return;}
 if(l===3){ch(5,h,.22);ch(7,h+.24,.22);ch(12,h+.48,1);}
 else if(l===4){ch(5,h,.2);ch(7,h+.22,.2);ch(9,h+.44,.2);ch(12,h+.66,1.2);for(let i=0;i<16;i++)C(36+[0,4,7,12][i%4],h+.7+i*.06,.08,.03);}
 else{ch(0,h,.2);ch(2,h+.22,.2);ch(4,h+.44,.2);ch(7,h+.66,.2);ch(9,h+.88,.2);ch(14,h+1.1,1.5);for(let i=0;i<24;i++)C(38+[0,4,7,12,16][i%5],h+1.1+i*.05,.08,.03);noise(1.4,{vol:.07,type:'highpass',f:5000,at:h+1.1});}},
crlaugh(){const a=ac(),t0=a.currentTime+.08; /* v1.186.3 the cursed crate's low evil laugh (the user: a low "mwahahaha"): a sawtooth voice and a sub voice an octave down through two vowel formants; "mw" opens from a hum, then five "ha"s with a breath each, falling, and a long last "haaa" */
 const S=[[0,.36,118,132,1],[.42,.15,128,120],[.61,.15,122,114],[.8,.15,116,108],[.99,.15,110,102],[1.18,.15,104,96],[1.37,.6,100,70]];
 for(const[mul,vol]of[[1,1],[.5,.7]]){const o=a.createOscillator();o.type='sawtooth';const f1=a.createBiquadFilter(),f2=a.createBiquadFilter(),g=a.createGain(),g2=a.createGain(),m=a.createGain();f1.type=f2.type='bandpass';f1.Q.value=3;f2.Q.value=5;g2.gain.value=.45;m.gain.value=vol*.7;g.gain.setValueAtTime(0,t0);
  o.connect(f1).connect(g);o.connect(f2).connect(g2).connect(g);g.connect(m).connect(master);const L=a.createOscillator(),lg=a.createGain();L.frequency.value=6;lg.gain.value=3*mul;L.connect(lg).connect(o.frequency);
  for(const[at,d,p0,p1,mm]of S){const t=t0+at;o.frequency.setValueAtTime(p0*mul,t);o.frequency.linearRampToValueAtTime(p1*mul,t+d);
   if(mm){f1.frequency.setValueAtTime(260,t);f2.frequency.setValueAtTime(900,t);f1.frequency.linearRampToValueAtTime(260,t+.1);f1.frequency.linearRampToValueAtTime(720,t+.18);f2.frequency.linearRampToValueAtTime(1150,t+.18);}else{f1.frequency.setValueAtTime(700,t);f2.frequency.setValueAtTime(1120,t);}
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(mm?.6:1,t+(mm?.08:.025));if(mm)g.gain.linearRampToValueAtTime(1,t+.18);g.gain.setValueAtTime(1,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);
   if(!mm&&mul===1)noise(.07,{vol:.05,type:'bandpass',f:1500,q:.8,at:at+.08});}
  o.start(t0);L.start(t0);o.stop(t0+2.1);L.stop(t0+2.1);}
 tone(55,1.9,{type:'sine',vol:.12,slide:.7,at:.08});noise(1.6,{vol:.03,type:'lowpass',f:300,at:.1});},
crfw(i){const at=.35;tone(500+(i%4)*90,.34,{type:'sine',vol:.035,slide:3});tone(70,.4,{type:'sine',vol:.3,slide:.4,at});noise(.25,{vol:.22,type:'lowpass',f:900,at});noise(.6,{vol:.05,type:'highpass',f:4000,at:at+.05});for(let k=0;k<7;k++)noise(.02,{vol:.06,type:'highpass',f:6000,at:at+.25+k*.06+Math.random()*.04});}, /* v1.186.1 a firework: whistle up, boom, crackle */
crend(b){const N=b>=3?[523,659,784,1047,1319]:b>=2?[523,659,784,1047]:[523,659,784];N.forEach((f,i)=>{tone(f,.5,{type:'triangle',vol:.07,at:i*.035});tone(f*2,.25,{vol:.02,at:i*.035});});tone(131,.5,{type:'triangle',vol:.1});},
 land(l){const f=200-l*12;tone(f,.14,{vol:.22,slide:.55});noise(.05,{vol:.07,f:500+l*40})},
 merge(l,combo){const f=PENTA[Math.min(10,l)]*Math.pow(1.122,Math.min(combo,6)),ss=LK.ss&&LK.ss.id; /* ss = the sound set worn (looks) */
  if(ss==='boom'){BBK^=1;if(BBK){tone(150,.18,{vol:.55,slide:.3,attack:.002});noise(.02,{vol:.12,type:'lowpass',f:400});tone(f*.5,.1,{type:'triangle',vol:.1,at:.02});}else{noise(.13,{vol:.32,type:'bandpass',f:1800,q:.7});tone(210,.07,{type:'triangle',vol:.2,attack:.002,slide:.7});tone(f,.07,{type:'square',vol:.04,at:.02});}if(combo>=3)noise(.03,{vol:.1,type:'highpass',f:7000,at:.11});return;} /* v1.158 Boom Bap (C.R.E.A.M): kick then snare, the fruit's note under it, a hat on combos */
  if(ss==='carn'){tone(f*1.5,.24,{type:'square',vol:.06});tone(f*1.5*1.008,.24,{type:'triangle',vol:.15});tone(f*.75,.12,{type:'triangle',vol:.1});noise(.05,{vol:.05,type:'highpass',f:5000});if(combo>=2)tone(f*2.25,.18,{type:'triangle',vol:.1,at:.08});if(combo>=3)tone(f*3,.35,{vol:.08,at:.15,attack:.002});return;} /* v1.176 Carnival (Wheel of Fortune): a steam calliope pipe, two voices a hair apart, a puff of steam, an oom-pah fifth and a bell on combos */
  if(ss==='cann'){const b=Math.max(55,140-l*8);noise(.35,{vol:.4,type:'lowpass',f:1600,f2:120});tone(b,.32,{vol:.5,slide:.35,attack:.002});tone(f*.5,.08,{type:'triangle',vol:.08,at:.01});noise(.08,{vol:.12,type:'bandpass',f:3200,q:1.2,at:.06});if(combo>=2)noise(.25,{vol:.18,type:'lowpass',f:900,f2:100,at:.13});return;} /* v1.176 Cannonade (Powder Keg): a cannon, deeper for bigger fruit, the fruit's note in it, debris after, an echoing second shot on combos */
  if(ss==='bell'){const g=f*1.5;tone(g,.7,{vol:.2,attack:.002});tone(g*2.76,.35,{vol:.06,attack:.002});tone(g*5.4,.18,{vol:.03,attack:.002});tone(g*.5,.5,{type:'triangle',vol:.06});return;} /* v1.173 Church Bells (Ding Ding): a struck bell, its partials out of tune like a real one */if(ss==='chip'){tone(f*.75,.08,{type:'square',vol:.08});tone(f*1.5,.14,{type:'square',vol:.07,at:.07});return;}if(ss==='mar'){tone(f*1.5,.3,{vol:.32,attack:.002});tone(f*6,.06,{vol:.07,attack:.002});tone(f*.75,.12,{type:'triangle',vol:.1});return;}if(ss==='wood'){tone(f*1.5,.06,{type:'triangle',vol:.32,attack:.002});noise(.035,{vol:.22,type:'bandpass',f:f*3,q:5});return;}
  tone(f*.75,.16,{type:'sine',vol:.3,slide:1.45});tone(f*1.5,.12,{type:'triangle',vol:.08,at:.04});noise(.04,{vol:.05,type:'highpass',f:3000})},
 melon(){[523,659,784,1047,1319].forEach((f,i)=>{tone(f,.35,{type:'triangle',vol:.14,at:i*.08});tone(f*2,.2,{vol:.05,at:i*.08+.02})});noise(.6,{vol:.06,type:'highpass',f:5000,at:.3})},
 boom(){noise(.9,{vol:.7,f:2200,f2:50});tone(120,.55,{vol:.55,slide:.25});tone(60,.8,{type:'square',vol:.1,slide:.5});noise(.25,{vol:.2,type:'bandpass',f:900,q:.7,at:.05})},
 fuse(){noise(1.2,{vol:.05,type:'highpass',f:5000,f2:7000})},
 ice(){[1568,2093,2637,3136].forEach((f,i)=>tone(f,.6,{vol:.06,at:i*.045}));noise(.35,{vol:.05,type:'highpass',f:6000})},
 crack(){noise(.12,{vol:.35,type:'bandpass',f:3200,q:2});noise(.08,{vol:.2,type:'bandpass',f:1600,q:3,at:.06});tone(2400,.06,{type:'square',vol:.03,slide:.4})},
 sticky(){tone(160,.2,{vol:.28,slide:.6});noise(.12,{vol:.12,type:'lowpass',f:700,f2:200})},
 slip(){tone(500,.3,{vol:.12,slide:2.4});tone(750,.25,{vol:.05,slide:2.4,at:.03})},
 magnet(){tone(90,.5,{type:'sawtooth',vol:.05,slide:1.8});tone(180,.5,{vol:.08,slide:1.8})},
 munch(){[0,.13,.26].forEach(at=>{noise(.07,{vol:.3,type:'bandpass',f:800+Math.random()*400,q:1.5,at});tone(120,.05,{vol:.08,at})})},
 cat(){tone(880,.07,{type:'square',vol:.05});tone(1175,.09,{type:'square',vol:.05,at:.08});tone(988,.1,{type:'square',vol:.05,at:.17})},
 fly(){[784,988,1175,1568,1976].forEach((f,i)=>tone(f,.3,{vol:.1,at:i*.06}))},
 coin(){tone(988,.07,{type:'square',vol:.06});tone(1319,.28,{type:'square',vol:.06,at:.07})},
 tear(){[0,.06,.11,.15].forEach((t,i)=>noise(.05+.02*(i%2),{vol:.22-.03*i,type:'bandpass',f:[3200,2300,4100,2800][i],q:1.3,at:t}));tone(620,.06,{type:'square',vol:.03,slide:-.5,at:.17})}, /* v1.147 a skip ticket is torn off: four quick paper rips */
 nope(){tone(140,.16,{type:'square',vol:.07,slide:.8})},
 tool(){tone(660,.09,{type:'triangle',vol:.16});tone(990,.16,{type:'triangle',vol:.14,at:.07,slide:1.2})},
 ready(){tone(784,.07,{vol:.1});tone(1175,.14,{vol:.1,at:.06})},
 swap(){tone(520,.1,{vol:.18,slide:1.6});tone(780,.1,{vol:.18,slide:.65,at:.08})},
 shake(){for(let i=0;i<5;i++)noise(.07,{vol:.25,type:'bandpass',f:420+i*90,q:2,at:i*.06});tone(70,.4,{vol:.25,slide:1.3})},
 whirl(){noise(1.1,{vol:.22,type:'bandpass',f:250,f2:1400,q:1.2});tone(180,1,{vol:.1,slide:2.2})},
 rumble(){noise(3,{vol:.3,type:'lowpass',f:160,q:.8});tone(48,3,{type:'sawtooth',vol:.04})},
 buzz(){tone(220,.45,{type:'sawtooth',vol:.035,slide:1.1});tone(233,.45,{type:'sawtooth',vol:.03,slide:.95})},
 pollen(){[1319,1568,1760].forEach((f,i)=>tone(f,.12,{vol:.06,at:i*.05}))},
 dig(){for(let i=0;i<4;i++)noise(.06,{vol:.2,type:'lowpass',f:500,at:i*.09});tone(90,.25,{vol:.12,slide:.7})},
 roll(){noise(1.2,{vol:.1,type:'bandpass',f:300,f2:600,q:2});for(let i=0;i<6;i++)tone(300+i*20,.04,{type:'square',vol:.025,at:i*.18})},
 lady(){tone(1568,.05,{vol:.06});tone(2093,.07,{vol:.06,at:.05})},
 warn(){tone(330,.12,{type:'square',vol:.06})},
 over(){[392,330,262,196].forEach((f,i)=>tone(f,.32,{type:'triangle',vol:.2,at:i*.16,slide:.97}))},
 hi(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,.25,{type:'triangle',vol:.14,at:i*.09}))}
};
/* v1.58 vibration: HAP = pattern per sound (ms, or a list on/off/on, or a function of the sound's arguments). snd() calls hap() first, so it buzzes even when muted. Android browsers use navigator.vibrate; iOS Safari has no vibrate, so VBI clicks a hidden iOS 18 switch input, which gives one system tick (no patterns, untested on a device). */

function hear(n,...a){try{ac();if(!n)return;if(SFX[n])SFX[n](...a);else if(BCALL[n])BCALL[n]();}catch(e){}}
