/* Node stand-in for the browser: enough DOM for the game's scripts to load, real canvases from @napi-rs/canvas */
const fs=require('fs'),path=require('path'),vm=require('vm');
const need=n=>{for(const p of [n,process.env.NODE_TOOLS&&process.env.NODE_TOOLS+'/'+n,'/opt/node-tools/node_modules/'+n])try{if(p)return require(p);}catch(e){}throw new Error('Needs '+n+': npm i '+n+' somewhere outside the repo, then NODE_TOOLS=<that>/node_modules');};
const CV=need('@napi-rs/canvas'),{createCanvas,loadImage,GlobalFonts,Image,DOMMatrix}=CV;
const GD=path.join(__dirname,'../../../');/* the repo: the game's own files are read, never written */
if(!GlobalFonts.registerFromPath(path.join(__dirname,'jersey15.ttf'),'Jersey 15'))console.error('no font');/* font.css's own Jersey 15, unpacked from woff2 */
const canv=(w=300,h=150)=>{const c=createCanvas(w,h);c.style=sty();c.dataset={};c.classList=cl();c.getBoundingClientRect=()=>({left:0,top:0,width:c.width,height:c.height,right:c.width,bottom:c.height});c.addEventListener=()=>{};c.setAttribute=()=>{};c.remove=()=>{};c.toDataURL0=c.toDataURL;return c;};
const sty=()=>new Proxy({setProperty(){},removeProperty(){}},{get:(t,k)=>k in t?t[k]:'',set:(t,k,v)=>(t[k]=v,true)});
const cl=()=>({set(){},add(){},remove(){},toggle(){},contains:()=>false});
function el(tag='div'){const base={tagName:tag.toUpperCase(),style:sty(),dataset:{},classList:cl(),children:[],childNodes:[],innerHTML:'',textContent:'',className:'',hidden:false,value:'',clientWidth:480,clientHeight:872,offsetWidth:480,offsetHeight:872,isConnected:true,
 getBoundingClientRect:()=>({left:0,top:0,width:480,height:872,right:480,bottom:872}),querySelector:()=>null,querySelectorAll:()=>[],closest:()=>null,matches:()=>false,appendChild:x=>x,append(){},prepend(){},insertBefore:x=>x,removeChild(){},remove(){},setAttribute(){},getAttribute:()=>null,removeAttribute(){},addEventListener(){},removeEventListener(){},focus(){},blur(){},click(){},insertAdjacentHTML(){},contains:()=>false,cloneNode:()=>el(tag),animate:()=>({finished:Promise.resolve(),cancel(){}}),scrollTo(){},
 sheet:{insertRule(){return 0},cssRules:[],deleteRule(){}}};
 base.firstChild=base.lastChild=null;Object.defineProperty(base,'parentNode',{get:()=>base._p||(base._p=null)});return base;}
const byId={};const cvMain=canv(480,872);
const document={createElement:t=>t==='canvas'?canv():t==='img'?new Img():el(t),createElementNS:(n,t)=>el(t),createTreeWalker:()=>({nextNode:()=>null}),head:el(),body:el(),documentElement:el(),hidden:false,visibilityState:'visible',addEventListener(){},removeEventListener(){},querySelectorAll:()=>[],
 querySelector:s=>{if(/^#hd /.test(s))return byId[s]||(byId[s]=el());const m=s.match(/^#([\w-]+)$/);if(!m)return null;if(m[1]==='cv')return cvMain;if(['chain','tip','stall','fxl','tutc','jancss'].includes(m[1]))return null;return byId[m[1]]||(byId[m[1]]=el());},getElementById:i=>document.querySelector('#'+i),fonts:{ready:Promise.resolve(),load:()=>Promise.resolve([])}};
const pend=[];
class Img extends Image{set src(v){if(typeof v==='string'&&!v.startsWith('data:')){try{super.src=fs.readFileSync(GD+v.split('?')[0]);}catch(e){console.error('img',v,e.message);}}else super.src=v;}get src(){return super.src;}
 decode(){return new Promise(r=>setTimeout(r,20));}addEventListener(e,f){this['on'+e]=f;}}
const ls={};const localStorage={getItem:k=>k in ls?ls[k]:null,setItem:(k,v)=>{ls[k]=String(v)},removeItem:k=>{delete ls[k]},clear(){},key:()=>null,length:0};
const W={document,localStorage,sessionStorage:localStorage,navigator:{userAgent:'node',onLine:false,serviceWorker:undefined,vibrate(){},language:'en-AU'},location:{search:'',href:'http://x/',hash:'',origin:'http://x',pathname:'/',protocol:'http:',hostname:'x'},history:{replaceState(){},pushState(){}},
 DOMMatrix,Image:Img,HTMLImageElement:Img,performance:{now:()=>W.__now},requestAnimationFrame:()=>0,cancelAnimationFrame(){},setTimeout,clearTimeout,setInterval:()=>0,clearInterval(){},console,innerWidth:480,innerHeight:872,devicePixelRatio:1,matchMedia:()=>({matches:false,addEventListener(){},addListener(){}}),addEventListener(){},removeEventListener(){},getComputedStyle:()=>new Proxy({},{get:(t,k)=>k==='getPropertyValue'?()=>'':k==='backgroundColor'?'rgb(18,10,31)':'0px'}),
 MutationObserver:class{observe(){}disconnect(){}},ResizeObserver:class{observe(){}disconnect(){}unobserve(){}},IntersectionObserver:class{observe(){}disconnect(){}},NodeFilter:{SHOW_TEXT:4},fetch:()=>Promise.reject(new Error('off')),crypto:globalThis.crypto,TextEncoder,TextDecoder,URL,URLSearchParams,Path2D:CV.Path2D,ImageData:CV.ImageData,OffscreenCanvas:function(w,h){return canv(w,h)},btoa,atob,Event:class{},MouseEvent:class{},PointerEvent:class{},TouchEvent:class{},CustomEvent:class{},HTMLElement:class{},screen:{width:1920,height:1080},alert(){},confirm:()=>true,scrollTo(){},structuredClone,queueMicrotask,Blob:class{},AbortController,__now:1000};
W.window=W;W.self=W;W.globalThis=W;W.top=W;vm.createContext(W);
const run=(f,dir=GD,ed)=>{let s=fs.readFileSync(dir+f,'utf8');if(ed)s=ed(s);vm.runInContext(s,W,{filename:f});};
module.exports={W,run,createCanvas,loadImage,GD,canv,vm,fs};
