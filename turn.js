/* turn.js (24 Dec 2026, v1.208, the user): Screen direction in Options. Auto follows the phone, Vertical and Horizontal hold the game that way whatever the phone does. Touch only (a PC window has no direction).
   An installed Android app may be locked by the browser itself. Everywhere else (iPhones never allow it) the page is turned by CSS: body gets the swapped size and a quarter turn, so the game stays fixed to the phone as if its rotation lock were on.
   While it is turned (ROT), touches, element boxes and the window's size are handed out in the turned page's own coordinates by the getters below, so no other file has to know. New code can use clientX, getBoundingClientRect and innerWidth as always. In CSS use var(--vw,1vw), var(--vh,1vh) and var(--sal,env(safe-area-inset-left,0px)) and its three sisters, never the bare units.
   Loaded after core.js, before anything that measures the page. */
const TNS=['Auto','Vertical','Horizontal'];
let TNO=store.get('turn',0),ROT=0,TRT=0; /* ROT: 0, 90 (the game's top is at the screen's right) or -90 (at its left). TRT: text is being typed */
if(!TNS[TNO])TNO=0;
const TRQ=[matchMedia('(pointer:coarse)'),matchMedia('(orientation:landscape)')];
const trnB=()=>`<button class="go alt sm" data-a="turn">Screen direction: ${TNS[TNO]}</button>`;
const trnL=()=>TRQ[1].matches!==!!ROT; /* is the game itself wide */
{const W=Object.getOwnPropertyDescriptor(window,'innerWidth'),H=Object.getOwnPropertyDescriptor(window,'innerHeight'),X=Object.getOwnPropertyDescriptor(MouseEvent.prototype,'clientX'),Y=Object.getOwnPropertyDescriptor(MouseEvent.prototype,'clientY'),df=(o,k,d,get)=>Object.defineProperty(o,k,{configurable:true,enumerable:true,get,set:d.set}),
 pw0=()=>document.documentElement.clientWidth,ph0=()=>document.documentElement.clientHeight;
 df(window,'innerWidth',W,()=>(ROT?H:W).get.call(window));df(window,'innerHeight',H,()=>(ROT?W:H).get.call(window));
 /* a click made by the game's own buttons (_px) carries turned coordinates already */
 df(MouseEvent.prototype,'clientX',X,function(){return !ROT||this._px?X.get.call(this):ROT>0?Y.get.call(this):ph0()-Y.get.call(this);});
 df(MouseEvent.prototype,'clientY',Y,function(){return !ROT||this._px?Y.get.call(this):ROT>0?pw0()-X.get.call(this):X.get.call(this);});
 for(const P of [Element.prototype,Range.prototype]){const f=P.getBoundingClientRect;P.getBoundingClientRect=function(){const r=f.call(this);return !ROT?r:ROT>0?new DOMRect(r.top,pw0()-r.right,r.height,r.width):new DOMRect(ph0()-r.bottom,r.left,r.height,r.width);};}}
/* rules that ask for a short window have to ask for a narrow one while the page is turned */
function trnMq(){for(const s of document.styleSheets){let L;try{L=s.cssRules;}catch(_){continue;}for(const r of L)if(r.media&&/max-(width|height)/.test(r.media.mediaText)){if(!r._mq)r._mq=r.media.mediaText;r.media.mediaText=ROT?r._mq.replace(/max-(width|height)/g,(_,k)=>k==='width'?'max-height':'max-width'):r._mq;}}}
/* called by every fit(): works out the turn and sets it. True if it changed */
function trnSet(){const land=TRQ[1].matches,so=screen.orientation,a=((so&&so.angle!=null?so.angle:window.orientation||0)+360)%360;
 const R=!TNO||TRT||!TRQ[0].matches||land===(TNO===2)?0:land?(a===270?90:-90):a===180?-90:90,E=document.documentElement,b=document.body.style;
 if(R){const w=E.clientWidth,h=E.clientHeight;b.width=h+'px';b.height=w+'px';b.transform=R>0?`translate(${w}px,0) rotate(90deg)`:`translate(0,${h}px) rotate(-90deg)`;E.style.setProperty('--vw',h/100+'px');E.style.setProperty('--vh',w/100+'px');}
 if(R===ROT)return false;ROT=R;E.classList.toggle('rt',!!R);E.classList.toggle('rtl',R<0);
 if(!R){b.width=b.height=b.transform='';E.style.removeProperty('--vw');E.style.removeProperty('--vh');}trnMq();return true;}
const trnRe=()=>{if(trnSet())dispatchEvent(new Event('resize'));}; /* the page has a new shape: everything that listens for a resize refits */
function trnLock(){const o=screen.orientation;try{if(!TNO){o&&o.unlock&&o.unlock();return;}const p=TRQ[0].matches&&o&&o.lock&&o.lock(TNO===2?'landscape':'portrait');if(p&&p.catch)p.catch(()=>{});}catch(_){}}
function trnGo(){TNO=(TNO+1)%3;store.set('turn',TNO);trnLock();trnRe();}
/* the phone's keyboard never turns with the page: while a text box is in use the page stands the way the phone does. The wait lets the press that left the box land first */
{const tx=e=>e&&(e.tagName==='TEXTAREA'||e.tagName==='INPUT'&&!/^(range|checkbox|radio|button|file)$/.test(e.type));
 addEventListener('focusin',e=>{if(TNO&&tx(e.target)&&!TRT){TRT=1;trnRe();}});
 addEventListener('focusout',()=>{if(TRT)setTimeout(()=>{if(TRT&&!tx(document.activeElement)){TRT=0;trnRe();}},500);});}
addEventListener('resize',()=>trnSet());
trnLock();trnSet();
/* a slider on a turned page (v1.214): Chrome reads its direction off the glass and lets the finger go, so while the page is turned the finger moves it here (its touch-action is none) */
for(const ty of ['pointerdown','pointermove'])document.addEventListener(ty,e=>{const r=e.target;if(!ROT||!r||r.type!=='range'||e.pointerType==='mouse'||ty==='pointermove'&&!e.buttons)return;const b=r.getBoundingClientRect(),t=b.height*.6,lo=+r.min||0,hi=+r.max||100,s=+r.step||1,v=Math.round((lo+(hi-lo)*Math.max(0,Math.min(1,(e.clientX-b.left-t/2)/(b.width-t))))/s)*s;if(v!=r.value){r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}));}});
