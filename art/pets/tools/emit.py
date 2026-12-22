import json,sys
sys.path.insert(0,'/home/user/work')
import export
data,frames=export.build()
L=[]
L.append("""/* ---------- pets2.js: the skill tree pet portraits redrawn in one style (art pack, 22 Dec 2026; not loaded yet).
 All 17 pets on half cells (96x72, drawn by pkRen2 like the v1.169 birds): one outline colour (PXP.k), four shades a
 material lit from the upper left with a Bayer band, the animal filling the frame on its own habitat strip. Each pet is
 a background sprite and 4 or 5 whole pose sprites (drawn, never derived), with its own palette; PZB2[k].q is the pose
 for each of the 48 frames of the 4 s loop at 12 fps. To use: load this file after pets.js and fx.js (index.html, sw.js
 CORE), then Object.assign(PZB,PZB2) (or the line at the end). Built by art/pets/tools (pk.py, one p_<pet>.py each). ---------- */""")
fxd={};pal={}
pz=[]
for k,d in data.items():
    bgk=[]
    for i,(rows,p,(x0,y0)) in enumerate(d['bg']):
        key='zq_%s_bg%s'%(k,i if i else ''); fxd[key]=rows; pal[key]=p; bgk.append((key,x0,y0))
    poses={}
    for ps,(rows,p,(x0,y0)) in d['fg'].items():
        key='zq_%s_%s'%(k,ps); fxd[key]=rows; pal[key]=p; bk=bgk[d['bgi'][ps]]; poses[ps]=(bk[0],bk[1],bk[2],key,x0,y0)
    order=list(poses)
    q=''.join(str(order.index(x)) for x in d['seq'])
    P='['+','.join("['%s',%d,%d,'%s',%d,%d]"%v for v in poses.values())+']'
    pz.append("%s:{v:2,L:4,P:%s,q:'%s',f(b,t){const p=this.P[+this.q[Math.floor(t*12)%%48]];b.push({sp:p[0],x:p[1],y:p[2],tl:1},{sp:p[3],x:p[4],y:p[5],tl:1});}}"%(k,P,q))
L.append('Object.assign(FXD,{'+',\n'.join("%s:`\n%s`"%(k,'\n'.join(v)) for k,v in fxd.items())+'});')
L.append('Object.assign(FXDP,{'+',\n'.join("%s:%s"%(k,json.dumps(v,separators=(',',':'))) for k,v in pal.items())+'});')
L.append('const PZB2={\n'+',\n'.join(pz)+'\n};')
L.append('/* Object.assign(PZB,PZB2); */')
open('/home/user/work/out/pets2.js','w').write('\n'.join(L)+'\n')
print(len('\n'.join(L)))
