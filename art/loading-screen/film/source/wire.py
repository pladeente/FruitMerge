"""Puts the loading screen into a copy of the game: python3 wire.py <folder of the game>. It stops if a line it needs has changed"""
import sys,re
G=sys.argv[1]+'/'
def ed(f,*R):
    s=open(G+f,encoding='utf8',newline='').read()
    for a,b in R:
        assert s.count(a)==1,(f,s.count(a),a[:70]);s=s.replace(a,b)
    open(G+f,'w',encoding='utf8',newline='').write(s)
s=open(G+'index.html',encoding='utf8').read()
i=s.index("/* The splash and the loader");j=s.index(" S.n=0;S.bar=v=>");k=s.index("/* v1.218 the bar:");l=s.index("  const d=devicePixelRatio||1,z=Math.max(1,Math.floor(Math.min((e.clientWidth-32)/W");m=s.index(" if(/[?&]dev\\b/.test(location.search)){S.on=0;",l)
n=s.index(" const im=new Image();im.onload=",m);o=s.index("</script>",n);LD=s.index(" const at=k=>`translate(",k);ft=s.index(" const fit=()=>",i);ld=s.index("load=()=>{if(S.go)",LD)
s=(s[:i]+"""/* The splash and the loader. The film is load-film.js (LF): small canvases stepped by CSS transforms, which the phone's graphics process plays by itself, so no amount of loading can hold it up. The game's scripts start only when its first frame is on the screen. boot.js takes the splash away (SPL) when the film is over and the menus are ready. The page is turned here as turn.js will turn it (same sums, trnSet) */
const SPL=(()=>{const e=document.getElementById('spl'),S={e,t0:0,skip:0,on:1,get len(){return M?M.len:0;}},mq=q=>matchMedia(q).matches;let M=null;
"""+s[ft:l]+"  if(M)M.fit();};\n S.n=0;S.bar=v=>{if(S.on&&M)M.bar(v);}; "+s[k:LD]+" const "+s[ld:m]+s[m:n]+""" const P=f=>{const i=new Image();i.src=f;return i;},im={up:P('load-up.png'),side:P('load-side.png')},ca=P('load-cast.png'),k=e.clientWidth>e.clientHeight?'side':'up';
 Promise.all([im[k].decode(),ca.decode()]).then(()=>{if(!S.on||typeof LF==='undefined')return load();S.t0=performance.now();M=LF.make(e,im,ca);S.bar(S.go?S.n/S.js.length*.6:0);requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(load,0)));}).catch(load);setTimeout(load,1500);return S;})();
"""+s[o:])
for a,b in(('<link rel="preload" as="image" href="logo.png">','<link rel="preload" as="image" href="load-up.png" media="(orientation:portrait)">\n<link rel="preload" as="image" href="load-side.png" media="(orientation:landscape)">\n<link rel="preload" as="image" href="load-cast.png">'),('<div id="spl"><i><canvas></canvas></i><u><b></b></u></div>','<div id="spl" style="background:linear-gradient(#2f8fc8 50%,#2f7a3c 50%)"></div>')):assert s.count(a)==1,a;s=s.replace(a,b)
q=s.index('<script>\n/* The splash');s=s[:q]+'<script src="load-film.js"></script>\n'+s[q:]
open(G+'index.html','w',encoding='utf8').write(s)
sw=open(G+'sw.js',encoding='utf8').read();a="'./index.html', ";assert sw.count(a)==1
open(G+'sw.js','w',encoding='utf8').write(sw.replace(a,a+"'./load-film.js', './load-up.png', './load-side.png', './load-cast.png', "))
print('done. Still to do by hand: the CACHE bump in sw.js and the version')
