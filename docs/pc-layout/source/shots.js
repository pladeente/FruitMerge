const CH5="ch:['juicer','magpie','echo','metro','glass']";
const M={
 jar:[1920,1080,`jarScr({mult:'3.4',dl:17,chg:[5,4],cnt:{juicer:'+1',metro:'2.5 s'}})`,`stage({jar:0,quota:2400,at:.62,n:34,seed:21,${CH5}})`],
 boss:[1920,1080,`jarScr({mult:'5.2',dl:11,chg:[5,3],cnt:{juicer:'+1',metro:'2.5 s'}})`,`stage({jar:2,quota:6800,at:.44,n:30,seed:4,intro:330,${CH5}})`],
 deck:[1280,800,`jarScr({deck:1,mult:'3.4',dl:17,chg:[2,4],cnt:{juicer:'+1',metro:'2.5 s'},hl:'magpie',hover:'magpie',card:{id:'magpie',n:'Magpie',r:CH.magpie.r,txt:kwH(CH.magpie.d),chips:[[RAR[CH.magpie.r],...CHB[CH.magpie.r]]],act:[['A','Skill tree'],['B','Back']]}})`,`stage({jar:0,quota:2400,at:.62,n:34,seed:21,${CH5}})`],
 shop:[1920,1080,`shopScr({hl:'ch2',card:(()=>{const id=RUN.shop.ch[2],d=CH[id];return{id,n:d.n,r:d.r,txt:kwH(d.d),chips:[[RAR[d.r],...CHB[d.r]]],price:RG.pr(RUN,'ch',2)}})()})`,`stage({jar:0,n:2,coins:15,ch:['juicer','magpie','echo','metro']});SEED(3);RUN.coins=15;RUN.shop=RG.stock(RUN);RUN.shop.us='rst'`],
 map:[1920,1080,`mapScr({})`,`stage({jar:0,n:2,${CH5}})`],
 title:[1920,1080,`titleScr({ti:'Rolling Stone',fr:[[10,.3],[9,.62],[8,.9],[7,.1],[6,.46],[5,.78],[4,.2],[3,.55],[2,.98],[1,.36],[0,.7]]})`,`stage({jar:1,n:2,${CH5}})`],
 almanac:[1920,1080,`(()=>{const L=alRows("ch").map(x=>x.key);window.rowsI=e=>L.indexOf(e.key);PF.d.seen['fu.cyclone']=1;PF.d.unlocked['fu.cyclone']=1;PF.d.seen['fu.tmach']=0})();almScr({sel:'ch.metro',met:e=>{const i=rowsI(e);return i%7!==5&&i<84},st:[['Times bought','14'],['Jars cleared with it','52'],['Best single merge','4,120']]})`,`stage({jar:0,n:20,${CH5}})`],
};
module.exports=M;
for(const k of['shop','map','title','almanac','boss']){const[w,h,c,p]=M[k];M['deck_'+k]=[1280,800,c.replace(/(jarScr|shopScr|mapScr|titleScr|almScr)\(\{/,'$1({deck:1,'),p];}
for(const[n,w,h]of[['900',1600,900],['1440',2560,1440],['768',1366,768],['uw',3440,1440],['720',1280,720]])M['jar_'+n]=[w,h,M.jar[2],M.jar[3]];M.map_768=[1366,768,M.map[2],M.map[3]];M.shop_720=[1280,720,M.shop[2],M.shop[3]];
for(const b of['fog','wilt','queen','gamble','vise','hour','mirror','storm','glut','collect','stone','melon'])M['b_'+b]=[1920,1080,M.boss[2],`stage({depth:${b==='queen'||b==='melon'?8:4},bs:Array(8).fill('${b}'),jar:2,quota:6800,at:.44,n:6,seed:4,intro:330,${CH5}})`];

const PC="phScr({mult:'3.4',dl:17,chg:[5,4],cnt:{juicer:'+1',metro:'2.5 s'}})",PCB="phScr({mult:'5.2',dl:11,chg:[5,3],cnt:{juicer:'+1',metro:'2.5 s'}})";
M.ph=[2400,1080,PC,M.jar[3],2.625];M.ph_card=[2400,1080,PC.replace('phScr({',"phScr({hl:'magpie',card:{id:'magpie',n:'Magpie',r:CH.magpie.r,txt:kwH(CH.magpie.d),chips:[[RAR[CH.magpie.r],...CHB[CH.magpie.r]]],act:[['Skill tree','#f4bb4a'],['Close','#5b3f8c']]},"),M.jar[3],2.625];
M.ph_boss=[2400,1080,PCB,M.boss[3],2.625];M.ph_bar=[2400,870,PC,M.jar[3],2.625];M.ph_gam=[2400,870,PCB,M.b_gamble[3],2.625];M.ph_ios=[2532,1170,PC,M.jar[3],3];M.ph_se=[1334,750,PC,M.jar[3],2];

M.tv_jar=[1920,1080,M.deck[2],M.deck[3]];M.tv_shop=[1920,1080,M.deck_shop[2],M.deck_shop[3]];M.sw_jar=[1280,720,M.deck[2],M.deck[3]];M.sw_shop=[1280,720,M.deck_shop[2],M.deck_shop[3]];
M.ph_gam2=[2400,1080,PCB,M.b_gamble[3],2.625];

/* thumb controls */
const HOLD=x=>`;G.g.move(${x},300);window.HX=${x};live(8);window.HL=G.g.peek().cur`;
const CT="ctl:1,fl:HL,fx:HX,";M.pc_boss=[2400,1080,PCB.replace('phScr({','phScr({'+CT),M.boss[3]+HOLD(150),2.625];M.pc_jar=[2400,1080,PC.replace('phScr({','phScr({'+CT),M.jar[3]+HOLD(150),2.625];
const SLG=(x,a,b)=>HOLD(x)+`;{const t=RUN.tl[0];t.on=1;t.c=5;for(const q of G.g.tools||[])q;}live(4);G.g.down(${x},400);G.g.move(${x}+${a}*180,400+${b}*180);`,SJ=M.jar[3].replace('stage({',"stage({tl:['sling','shake'],");
const SP=(a,b)=>PC.replace('phScr({','phScr({'+CT+`stick:[${a},${b}],`);
M.pc_sling=[2400,1080,SP(-.38,.47),SJ+SLG(190,-.38,.47),2.625];M.pc_bar=[2400,870,M.pc_jar[2],M.pc_jar[3],2.625];M.pc_bars=[2400,870,SP(-.38,.47),SJ+SLG(190,-.38,.47),2.625];M.pc_se=[1334,750,M.pc_jar[2],M.pc_jar[3],2];M.pc_ses=[1334,750,SP(-.38,.47),SJ+SLG(190,-.38,.47),2];M.pc_gam=[2400,1080,M.pc_boss[2],M.b_gamble[3]+HOLD(150),2.625];
