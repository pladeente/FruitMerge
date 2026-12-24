/* one staged run, used by every picture */
window.SCV=document.createElement('canvas');SCV.width=960;SCV.height=400;window.SCX=SCV.getContext('2d');
window.live=n=>{for(let i=0;i<n;i++){step(1);if(i%2===0){SCX.setTransform(.5,0,0,.5,360,0);SCX.globalAlpha=1;G.g.draw(SCX,.032);}}};
function stage(o){window.PX0=-240;window.PX1=720;SEED(o.seed||11);const R=RG.new('classic',o.stake||3);R.dev=1;RG.heal(R);RUN=R;R.off=0;G.mode='rogue';R.depth=o.depth||4;R.jar=o.jar||0;R.coins=o.coins??14;R.sc={};
 R.bs=(o.bs||['glut','rot','gamble','tide','ice','storm','wilt','queen']).slice();if(o.mid!==undefined)R.mid=o.mid;
 R.ch=(o.ch||['juicer','hog','gard','metro','crit']).map(id=>({id}));R.or=(o.or||['berry','fore']).map(id=>({id}));R.bag=o.bag||{pick:1,rst:1};
 R.tl=(o.tl||['shears','shake']).map(id=>({id,c:0}));RG.heal(R);
 LK.bg=Object.assign({id:o.bg||'orchard'},COS.bg[o.bg||'orchard']);G.W=480;G.H=o.H||Math.round(PH*.94*4/Math.max(3,Math.round(PH/216)));FLOAT.length=0;G.g=makeGame(480,G.H,false,null,RG.ro(R,()=>{},()=>{},()=>{}));
 const c=RG.jarCfg(R);R.cfg=c;G.ptL={};rgEv(R,'start');const q=c.quota,dr=c.drops;c.quota=1e9;c.drops=99;G.g.jar(c);G.state='play';live(o.intro||250);
 for(let i=0;i<(o.n||24);i++){const p=G.g.peek();G.g.up(o.aim?o.aim(i,p):60+((i*137)%360));live(45);}live(o.settle??200);
 c.quota=o.quota||q;c.drops=dr;G.g.cheat(o.at??.6);if(o.aimX!=null){G.g.move?G.g.move(o.aimX):0;}live(o.tail??40);
 return R;}
