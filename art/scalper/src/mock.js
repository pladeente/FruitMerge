const {chromium}=require('playwright'),fs=require('fs');
const I=(n,x,y,w,h,k=3)=>`<img src="data:image/png;base64,${fs.readFileSync('m_'+n+'.png','base64')}" style="left:${x*k}px;top:${y*k}px;width:${w*k}px;height:${h*k}px">`;
const Tx=(t,x,y,w,s=15,c='#2a1a3a',e='')=>`<div style="left:${x*3}px;top:${y*3}px;width:${w*3}px;font-size:${s}px;color:${c};${e}">${t}</div>`;
const wall='background-color:#1b1430;background-image:linear-gradient(#231a3c 0 0)';
const BX=(x,y,w,h,inner)=>`<div class=bx style="left:${x*3}px;top:${y*3}px;width:${w*3}px;height:${h*3}px">${inner}</div>`;
const BT=(t,x,y,w,h,c,d)=>`<div class=bt style="left:${x*3}px;top:${y*3}px;width:${w*3}px;height:${h*3}px;background:${c};box-shadow:0 -3px #2a1422,0 3px #2a1422,3px 0 #2a1422,-3px 0 #2a1422,inset 0 -6px ${d}">${t}</div>`;
const S=(w,h,b)=>`<div class=s style="width:${w}px;height:${h}px">${b}</div>`;
const it=['kintsugi','us_glue','juicer','tote'],pr=[9,9,8,8];
const talk=(up,n,t)=>up?S(411,844,I('box_up',5,112,128,53)+I('plate',13,107,46,11)+Tx('The Scalper',13,108.6,46,18,'#ffe27a','text-align:center')+Tx(t,14,122,110,20)+I(n,0,282-114,136,114)):S(738,360,I('box_side',138,26,107,48)+I('plate',151,21,46,11)+Tx('The Scalper',151,22.6,46,18,'#ffe27a','text-align:center')+Tx(t,152,38,88,20)+I(n,2,6,136,114));
const shop=up=>{const P=up?[[16,113],[92,113],[16,163],[92,163]]:[[20,38],[58,38],[160,38],[198,38]],sel=up?2:1;
 const info=(x,y,w,h)=>BX(x,y,w,h,`<b>${up?'Juicer':'Superglue'}</b><br>${up?'What it does, in two lines at most, with room to spare.':'Fuse two halves you hold, now, with no crate.'}`);
 return S(up?411:738,up?844:360,I(up?'up':'side',-12,-12,up?161:270,up?306:144)+P.map(([x,y],i)=>I(it[i],x+2,y+2,24,24)+Tx(pr[i],x+12,y+33,14,22,'#2a1a3a','text-align:center')).join('')+(up?info(14,211,109,36)+BT('Buy',62,257,30,16,'#7bc950','#38862a')+BT('Done',98,257,30,16,'#ecd4ba','#c8a592'):info(66,83,112,32)+BT('Buy',184,83,46,14,'#7bc950','#38862a')+BT('Done',184,101,46,14,'#ecd4ba','#c8a592')));};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1310,height:1100},deviceScaleFactor:2});
await p.setContent(`<style>${fs.readFileSync('font.css','utf8')}
body{margin:16px;background:#fff1d8;font-family:'Jersey 15';display:flex;flex-wrap:wrap;gap:16px;width:1270px}
.s{position:relative;overflow:hidden;background:#1b1430;flex:none}.s>*{position:absolute;image-rendering:pixelated}.s div{line-height:1.1}
.bx{background:#fff3df;color:#2a1a3a;font-size:20px;line-height:1.1!important;padding:9px 12px;box-sizing:border-box;box-shadow:0 -3px #2a1422,0 3px #2a1422,3px 0 #2a1422,-3px 0 #2a1422,inset 0 -6px #ecd4ba}
.bt{display:flex;align-items:center;justify-content:center;font-size:24px;color:#2a1422;padding-bottom:4px;box-sizing:border-box}</style>
<div style="display:flex;flex-direction:column;gap:16px">${talk(0,'rest','Psst. Over here. You didn\'t see me, and I didn\'t see these.')}${talk(0,'open','I found this on my way over here. I\'m willing to part with it, but for a... <span style="color:#b02a2a">reasonable price...</span>')}${shop(0)}</div>
<div style="display:flex;gap:16px;width:max-content">${talk(1,'rest','Psst. Over here. You didn\'t see me, and I didn\'t see these.')}${talk(1,'open','I found this on my way over here. I\'m willing to part with it, but for a... <span style="color:#b02a2a">reasonable price...</span>')}${shop(1)}</div>`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);const d=await p.$$('body>div');await d[0].screenshot({path:'sideways.png'});await d[1].screenshot({path:'upright.png'});await b.close();})();
