/* The Maestro's music and beat clock. Load after maestro-scene.js (art/bosses/). Works with no audio too (Node, muted, no files): the clock
   then runs on frame time.

   THE SETTINGS (all in MAEM below)
     BPM1   102   phase 1, locked to Dee's phase 1 track
     BPM2   136   phase 2. Change this one number to the phase 2 track's tempo once it is written.
     SRC1/SRC2    music/maestro-p1.mp3 and music/maestro-p2.mp3 (repo root). MP3 plays on every phone browser.
     LEAD1/LEAD2  seconds of silence in each file before its first downbeat (0 for a file exported from bar 1)
     NUDGE        seconds. Raise it if the music sounds late against his baton, lower it (negative) if early.

   HOW IT RUNS
   - bp is the beat clock in beats (beat n starts at bp = n, bar beat = n % 4). The engine and the scene read it as before.
   - Count in: he counts 1 2 3 4 on bp 0..3. The phase 1 track starts on bp 4 (COUNT) and loops (whole bars only, so a reverb
     tail at the end of the file is cut off at the loop).
   - Phase 2 starts: the phase 1 track stops at once (the needle skips). The beat carries on at 102 to the next whole bar,
     then the tempo jumps to BPM2 and the phase 2 track starts on that downbeat.
   - Phase 2 rests: every 4th bar of phase 2 is a rest. The track pauses for that bar and carries on from the same point after it,
     so the song itself has no gaps written in: game bars 1 2 3 [rest] 4 5 6 [rest] ... are song bars 1 2 3, 4 5 6, ...
   - While a track plays, bp is read from the audio clock (Web Audio, sample accurate, output latency taken off), so drops, merges
     and his conducting stay on the beat you hear. Each 3-bar stretch between rests is scheduled ahead on the audio clock, so the
     pause and the restart land exactly on the bar line.
   - Beaten: the record winds down (pitch and volume slide to nothing over 1.8 s, as his turntable stops).
   - Game paused: the music stops and bp freezes; on resume it picks up from the same beat.

   USE (engine or viewer)
     MAEM.start(c,bp0)                       at the start of the fight (also stops anything still playing)
     MAEM.tick(c,dt,{ph,done,live,paused,ctx,dest})   every frame, before reading c.bp / c.bpm / c.rest
        ph 1 or 2, done true once he is beaten, live false while warming up or in slow motion (frame clock, silent),
        ctx an AudioContext (the game's ac()), dest the node to play into (the game's master gain). No ctx: silent.
     MAEM.load(ctx)                          fetch and decode SRC1 and SRC2 once (missing files are fine: that phase is silent)
     MAEM.use(n,ctx,arrayBuffer)             set track n (1 or 2) from a file the player picked (viewer)
     MAEM.rest(c,bp)                         1 if bp is in a rest bar
     MAEM.stopAll()                          silence everything now */
(function(root){
const M={BPM1:102,BPM2:136,SRC1:'music/maestro-p1.mp3',SRC2:'music/maestro-p2.mp3',LEAD1:0,LEAD2:0,NUDGE:0,COUNT:4,VOL:.9,AHEAD:1.5,
 buf:{1:null,2:null},live:[]};
const bpmOf=n=>n===2?M.BPM2:M.BPM1,leadOf=n=>n===2?M.LEAD2:M.LEAD1;
/* whole bars of song in a decoded track (from its lead-in to the end) */
M.loopBeats=n=>{const b=M.buf[n];if(!b)return 0;const beats=(b.duration-leadOf(n))*bpmOf(n)/60;return Math.max(4,Math.floor(beats/4+.02)*4);};
M.rest=(c,bp)=>c.p2!=null&&bp>=c.p2&&((Math.floor((bp-c.p2)/4)%4+4)%4)===3?1:0;
M.bpmAt=(c,bp)=>c.p2!=null&&bp>=c.p2?M.BPM2:M.BPM1;
/* the stretch of song that plays at or after game beat bp: {n track, b0, b1 game beats, s0 song beat at b0, key} */
M.segAt=(c,bp)=>{const p2=c.p2;
 if(p2==null)return{n:1,b0:M.COUNT,b1:Infinity,s0:0,key:'1'};
 const k=Math.max(0,Math.floor((bp-p2)/16)),b0=p2+16*k,b1=b0+12;
 if(bp>=b1)return{n:2,b0:b0+16,b1:b0+28,s0:12*(k+1),key:'2:'+(k+1)};
 return{n:2,b0,b1,s0:12*k,key:'2:'+k};};
/* audio-clock time at which game beat b plays, from anchor an (splits at the phase 2 tempo change) */
M.timeOf=(c,an,b)=>c.p2!=null&&an.b<c.p2&&b>c.p2?an.t+(c.p2-an.b)*60/an.bpm+(b-c.p2)*60/M.BPM2:an.t+(b-an.b)*60/an.bpm;
M.use=(n,ctx,ab)=>ctx.decodeAudioData(ab.slice(0)).then(b=>{M.buf[n]=b;return b;});
M.load=ctx=>Promise.all([1,2].map(n=>typeof fetch!=='function'||M.buf[n]?null:fetch(n===2?M.SRC2:M.SRC1).then(r=>r.ok?r.arrayBuffer():null).then(ab=>ab?M.use(n,ctx,ab):null).catch(()=>null)));
const lat=ctx=>(ctx.outputLatency||ctx.baseLatency||0)+M.NUDGE;
function kill(e,at,fade){try{const t=Math.max(at,e.ctx.currentTime);e.g.gain.cancelScheduledValues(t);e.g.gain.setValueAtTime(e.g.gain.value,t);e.g.gain.linearRampToValueAtTime(0,t+(fade||.04));e.src.stop(t+(fade||.04)+.01);}catch(_){}}
M.stopAll=()=>{for(const e of M.live)kill(e,0);M.live=[];};
function stopTrack(c,n){M.live=M.live.filter(e=>{if(e.c===c&&(n==null||e.n===n)){kill(e,0);return false;}return true;});}
function wind(c){const now=c.an&&c.an.ctx?c.an.ctx.currentTime:0;M.live=M.live.filter(e=>{if(e.c!==c)return true;
 try{e.src.playbackRate.cancelScheduledValues(now);e.src.playbackRate.setValueAtTime(1,now);e.src.playbackRate.linearRampToValueAtTime(.05,now+1.8);
  e.g.gain.setValueAtTime(e.g.gain.value,now);e.g.gain.linearRampToValueAtTime(0,now+1.8);e.src.stop(now+1.9);}catch(_){}return false;});}
/* play the part of segment sg that is still to come, on the audio clock */
function play(c,sg){const an=c.an,ctx=an.ctx,b=M.buf[sg.n];c.keys[sg.key]=1;if(!b)return;
 const bpm=bpmOf(sg.n),spb=60/bpm,L=M.loopBeats(sg.n),lead=leadOf(sg.n);
 let when=M.timeOf(c,an,sg.b0),from=0;const now=ctx.currentTime+.02;if(when<now){from=(now-when)/spb;when=now;}
 const len=sg.b1-sg.b0-from;if(len<=.05)return;
 const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=b;src.loop=true;src.loopStart=lead;src.loopEnd=Math.min(b.duration,lead+L*spb);
 g.gain.value=M.VOL;src.connect(g).connect(an.dest||ctx.destination);
 const off=lead+(((sg.s0+from)%L)+L)%L*spb;
 if(isFinite(len))src.start(when,off,len*spb);else src.start(when,off);
 const e={c,n:sg.n,src,g,ctx};M.live.push(e);src.onended=()=>{M.live=M.live.filter(q=>q!==e);};}
M.start=(c,bp0)=>{M.stopAll();c.bp=bp0;c.bpm=M.BPM1;c.rest=0;c.p2=null;c.an=null;c.keys={};c.mend=0;};
/* advance the frame clock by dt, splitting at the phase 2 tempo change */
function stepDt(c,dt){let left=dt;while(left>1e-9){const bpm=M.bpmAt(c,c.bp),edge=c.p2!=null&&c.bp<c.p2?c.p2:Infinity,need=(edge-c.bp)*60/bpm;
 if(need>left){c.bp+=left*bpm/60;left=0;}else{c.bp=edge;left-=need;}}}
M.tick=(c,dt,o={})=>{
 const ph=o.ph||1;
 /* phase changes */
 if(ph>1&&c.p2==null){c.p2=Math.ceil((c.bp+1)/4)*4;stopTrack(c,1);c.keys={};if(c.an)c.an=anchor(c,c.an.ctx,c.an.dest);}
 else if(ph<=1&&c.p2!=null&&!o.done){c.p2=null;stopTrack(c);c.keys={};if(c.an)c.an=anchor(c,c.an.ctx,c.an.dest);}
 if(o.paused){if(c.an){stopTrack(c);c.an=null;c.keys={};}return c;}
 const audio=o.live!==false&&o.ctx&&!c.mend&&(M.buf[1]||M.buf[2]);
 if(!audio&&c.an){stopTrack(c);c.an=null;c.keys={};}
 if(audio&&!c.an)c.an=anchor(c,o.ctx,o.dest);
 if(c.an){/* bp from the audio clock: what is heard now */
  let an=c.an;const h=an.ctx.currentTime-lat(an.ctx);let bp=an.b+(h-an.t)*an.bpm/60;
  if(c.p2!=null&&an.b<c.p2&&bp>=c.p2){const t2=an.t+(c.p2-an.b)*60/an.bpm;c.an=an={ctx:an.ctx,dest:an.dest,b:c.p2,t:t2,bpm:M.BPM2};bp=an.b+(h-an.t)*an.bpm/60;}
  c.bp=Math.max(c.bp,bp);
  /* schedule what starts within the next AHEAD seconds */
  let b=c.bp;for(let i=0;i<4;i++){const sg=M.segAt(c,b);if(!isFinite(sg.b0))break;const at=M.timeOf(c,an,sg.b0);
   if(at>an.ctx.currentTime+M.AHEAD)break;if(!c.keys[sg.key]&&sg.b1>c.bp)play(c,sg);b=Math.max(sg.b1,b)+.001;if(!isFinite(sg.b1))break;}
 }else stepDt(c,dt);
 c.bpm=M.bpmAt(c,c.bp);c.rest=M.rest(c,c.bp);
 if(o.done&&!c.mend){c.mend=1;wind(c);c.an=null;}
 return c;};
/* tie bp as it is now to the audio clock (the tempo in force at bp) */
function anchor(c,ctx,dest){return{ctx,dest,b:c.bp,t:ctx.currentTime-lat(ctx),bpm:M.bpmAt(c,c.bp)};}
root.MAEM=M;
})(typeof window!=='undefined'?window:globalThis);
