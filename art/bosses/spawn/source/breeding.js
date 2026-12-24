/* Spawn's breeding as plain arithmetic: 2 toads a string, 5 drops egg to toad, each toad lays once 4 drops after it grows, he drops a string every 5 drops */
function run(st,sh=4,mx=6){let A=[],T=[],p=0,o=[];for(let d=1;d<=30;d++){if(d%5===1)A.push(5,5);A=A.map(a=>a-1);const g=A.filter(a=>a<=0).length;A=A.filter(a=>a>0);for(let i=0;i<g&&T.length<50;i++)T.push({a:0,s:0});for(const t of T){if(t.s>0)t.s--;else t.a++;}
 for(const t of T)if(t.a===4&&!t.l){t.l=1;if(T.length+A.length<50)A.push(5,5);}
 /* st = how many awake toads your merges stun each drop, for 3 drops */let k=st;for(const t of T)if(k>0&&!t.s){t.s=3;k--;}
 const aw=T.filter(t=>!t.s).length,b=aw?Math.min(mx,Math.ceil(aw/sh)):0;p+=b*1+4*.5;o.push([d,T.length,aw,b,Math.round(p)]);}return o;}
for(const st of[0,1,2,4])console.log('stuns',st,run(st).filter(r=>r[0]%6===0).map(r=>`drop ${r[0]}: ${r[1]} toads, ${r[2]} awake, bar ${r[4]}`).join(' | '));
