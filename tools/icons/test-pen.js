/* node tools/icons/test-pen.js [port] 3500: pen and finger in the editor (a missed lift, fingers after the pen, the palm), on a static server that serves tools/icons/page */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),x=await b.newContext({viewport:{width:1000,height:750},deviceScaleFactor:2,hasTouch:true}),p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:'+process.argv[2]+'/index.html',{waitUntil:'domcontentloaded'});await p.waitForTimeout(900);await p.click('article .big');await p.click('#ed');await p.waitForTimeout(300);
const st=()=>p.evaluate(()=>{const c=document.querySelector('#pv2 canvas'),d=c.getContext('2d').getImageData(0,0,24,24).data;let s=0;for(let i=0;i<d.length;i++)s=(s*31+d[i])|0;return s});
const fire=(t,id,type,x,y,bt=1)=>p.evaluate(([t,id,type,x,y,bt])=>{const c=document.querySelector('#ev'),r=c.getBoundingClientRect();c.dispatchEvent(new PointerEvent(t,{pointerId:id,pointerType:type,isPrimary:true,clientX:r.left+(x+.5)*r.width/24,clientY:r.top+(y+.5)*r.height/24,buttons:bt,bubbles:true,cancelable:true}));},[t,id,type,x,y,bt]);
const try_=async(n,f)=>{const a=await st();await f();const ok=a!==await st();console.log((ok?'draws   ':'NOTHING ')+n+'  | '+await p.textContent('#es'));};
await p.locator('#ea button',{hasText:'Clear'}).click();const line=(id,ty,y,end='pointerup')=>async()=>{await fire('pointerdown',id,ty,1,y);await fire('pointermove',id,ty,4,y);if(end)await fire(end,id,ty,4,y,0);};
await try_('finger, before any pen',line(1,'touch',0));await try_('pen',line(2,'pen',1));await try_('finger straight after pen',line(3,'touch',2));
await p.waitForTimeout(+process.argv[3]||0);await try_('finger a while after pen',line(4,'touch',3));
await p.click('#ex');await p.click('#nx');await p.click('#ed');await p.waitForTimeout(200);await p.locator('#ea button',{hasText:'Clear'}).click();await try_('finger, next icon',line(5,'touch',0));
await try_('pen whose lift is lost',line(6,'pen',1,null));await try_('pen after a lost lift',line(7,'pen',2));await try_('pen again',line(8,'pen',22));
await try_('undo with a stroke stuck',async()=>{await line(9,'pen',9,null)();await p.click('#eu');await line(10,'pen',10)();});
await p.waitForTimeout(3300);await try_('palm then pen: palm mark is dropped',async()=>{await fire('pointerdown',11,'touch',20,20);await line(12,'pen',12)();await fire('pointerup',11,'touch',20,20,0);});
console.log('palm cell empty',await p.evaluate(()=>document.querySelector('#pv2 canvas').getContext('2d').getImageData(20,20,1,1).data[3]===0));
await p.locator('#eo button',{hasText:'Finger draws'}).click();await try_('finger turned on by hand',line(13,'touch',13));await p.locator('#eo button',{hasText:'Finger draws'}).click();await p.waitForTimeout(3300);await try_('finger turned off by hand (should be NOTHING)',line(14,'touch',14));
await p.locator('#ea button',{hasText:'Clear'}).click();await try_('pen stroke the tablet cancels',line(15,'pen',15,'pointercancel'));
await try_('pen goes on after the cancel, no new press',async()=>{await fire('pointermove',15,'pen',8,15);await fire('pointermove',15,'pen',12,15);await fire('pointerup',15,'pen',12,15,0);});
await try_('pen only hovers (should be NOTHING)',async()=>{await fire('pointermove',16,'pen',3,17,0);await fire('pointermove',16,'pen',9,17,0);});
await b.close();})();
