/* node tools/icons/test.js [port]: drives the editor (copy, cut, paste, undo, zoom) on a static server that serves tools/icons/page */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:1000,height:750},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:'+(process.argv[2]||8101)+'/index.html',{waitUntil:'domcontentloaded'});await p.waitForTimeout(800);
await p.click('article .big');await p.click('#ed');await p.waitForTimeout(400);
const box=await p.locator('#ev').boundingBox();const C=(x,y)=>[box.x+(x+.5)*box.width/24,box.y+(y+.5)*box.height/24];
const B=(t)=>p.locator('#ep button',{hasText:new RegExp('^'+t+'$')}).first().click();
const G=()=>p.evaluate(()=>{const c=document.querySelector('#pv2 canvas'),d=c.getContext('2d').getImageData(0,0,24,24).data;let s='';for(let i=0;i<576;i++)s+=d[i*4+3]?'#':'.';return s});
const g0=await G();
await B('Copy');console.log(await p.textContent('#es'));
const drag=async(a,c)=>{await p.mouse.move(...a);await p.mouse.down();await p.mouse.move((a[0]+c[0])/2,(a[1]+c[1])/2);await p.mouse.move(...c);await p.mouse.up();};
await drag(C(4,4),C(9,9));await B('Copy');console.log(await p.textContent('#es'));await B('Paste');await drag(C(7,7),C(-2,3));
await B('Flip across');await p.click('#eu');await p.click('#eu');await p.click('#eu');console.log('undo back',await G()===g0);
await B('Select');await drag(C(8,8),C(15,15));await B('Cut');const g1=await G();console.log('cut cells',[...g0].filter((c,i)=>c!==g1[i]).length);await B('Paste');console.log('paste restores',await G()===g0);
await B('Unselect');for(let i=0;i<3;i++){await B('Zoom out');console.log(await p.textContent('#zs'));}
await B('Pencil');const m=[box.x+box.width/2,box.y+box.height/2];await p.mouse.move(m[0]-20,m[1]);await p.mouse.down();await p.mouse.move(m[0]+20,m[1]);await p.mouse.up();
for(let i=0;i<9;i++)await B('Zoom out');console.log(await p.textContent('#zs'));for(let i=0;i<12;i++){await B('Zoom in');}console.log(await p.textContent('#zs'));await B('Fit');
await p.click('#ex');await p.click('#nx');await p.click('#ed');await B('Paste');await p.waitForTimeout(200);console.log(er);await b.close();})();
