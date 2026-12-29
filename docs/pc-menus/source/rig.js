/* loads the live game's scripts into Node, so the drawings use today's icons, jars, looks and texts */
const E=require('./env');const {W,run,vm,createCanvas,fs}=E;
const sw=fs.readFileSync(E.GD+'index.html','utf8'),LIST=sw.match(/S\.js='([^']+)'/)[1].split(' ').filter(f=>!/^(tutorial|boot|dev)$/.test(f)).map(f=>f+'.js');
for(const f of LIST){try{run(f);if(f==='app.js')vm.runInContext("G.state='rogue'",W);}catch(e){console.error('LOAD',f,e.message);}}
const ev=s=>vm.runInContext(s,W);
exports.ready=f=>setTimeout(()=>{ev(`PF.load();lookSync();window.SEED=s=>{Math.random=(()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})};SEED(7);`);
 W.RLV=2;
 f(E,ev);},700);
exports.E=E;
