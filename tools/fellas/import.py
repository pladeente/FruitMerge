"""Duet's Fellas into fellas-art2.js. python3 tools/fellas/import.py <folder with the png files>
A png holds every frame in one row (docs/fellas/DUET-PROMPT.md). The bottom row of a frame is the dark line under the feet (row 0 in the game), the middle column is 0.
To add one: a line in L, always at the END (a Fella's place is its number in every profile), then run this again with all the pngs in the folder."""
import sys,os
from PIL import Image
# id, name, file, frame width, rare
L=[('weepy','Weepy','weepy',36,0),('clove','Clove','clove',36,0),('slice','Sir Slice','sir-slice',80,1)]
AB='abcdefghijlmnopqrstuvwxyzABCDEFGHIJLMNOPQRSTUVXYZ'
def one(d,f,w,rare):
    im=Image.open(os.path.join(d,f+'.png')).convert('RGBA');n=im.width//w;assert im.width%w==0 and n==(13 if rare else 5),(f,im.size)
    P={};F=[]
    for k in range(n):
        g={(x,y):'#%02x%02x%02x'%im.getpixel((k*w+x,y))[:3] for x in range(w) for y in range(im.height) if im.getpixel((k*w+x,y))[3]>127}
        for c in g.values():
            if c not in('#2a1a3a','#fffffe') and c not in P:P[c]=AB[len(P)]
        xs=[x for x,_ in g];ys=[y for _,y in g];a,b,t,e=min(xs),max(xs),min(ys),max(ys);assert e==im.height-1,(f,k,'feet')
        rows=[''.join('.' if (x,y) not in g else 'K' if g[x,y]=='#2a1a3a' else 'W' if g[x,y]=='#fffffe' else P[g[x,y]] for x in range(a,b+1)).rstrip('.') for y in range(t,e+1)]
        F.append([a-w//2,t-e,'/'.join(rows)])
    return P,F
out=["""/* Overripe: the Fellas Duet drew (v1.298, 31 Dec), made by tools/fellas/import.py from its pictures (claude/project-thread-7m6qdm, art/fellas): never edit by hand.
   Each: its colours, a letter each, then its frames [left, top, rows]. A common one has 5 (standing, blink, look, ready, its move), a rare one 13 on half cells (4 standing, blink, look, 2 ready, 4 of its move, 1 settling back). */
const FL2={"""]
for id,nm,f,w,r in L:
    P,F=one(sys.argv[1],f,w,r)
    out.append(' %s:{P:"%s",F:[\n%s]},'%(id,' '.join(v+k[1:] for k,v in P.items()),',\n'.join("  [%d,%d,'%s']"%tuple(q) for q in F)))
out[-1]=out[-1][:-1]+'};'
out.append("""/* the frames by letter, and how long each step of a move lasts in eighths of a second: [letter, steps] */
const FL2P=['iblra','ijkmblrsacdez'],FL2S=[[['r',3],['a',10],['r',1]],[['r',2],['s',2],['a',1],['c',2],['d',8],['e',4],['z',3]]];
function fl2M(id){const D=FL2[id],C={K:FK,W:EW},M={};for(const q of D.P.split(' '))C[q[0]]='#'+q.slice(1);return i=>{if(M[i])return M[i];const m=new Map(),[x,y,s]=D.F[i];s.split('/').forEach((r,j)=>{for(let k=0;k<r.length;k++)if(r[k]!=='.')m.set((x+k)+','+(y+j),C[r[k]]);});return M[i]=m;};}
/* ln: its dark line is part of the drawing. ps: its poses. mv: its move */
for(const[id,n,r]of [%s]){const f=fl2M(id),ps=FL2P[r];FLA.push({id,n,...(r?{h:1,r:1}:{}),ln:1,ps,mv:FL2S[r],mk:p=>f(Math.max(0,ps.indexOf(p)))});}
"""%','.join("['%s','%s',%d]"%(i,n,r) for i,n,_,_,r in L))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../fellas-art2.js'),'w').write('\n'.join(out))
