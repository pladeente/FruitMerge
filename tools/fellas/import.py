"""Duet's Fellas into fellas-art2.js. python3 tools/fellas/import.py <folder with the png files>
A png holds every frame in one row (docs/fellas/DUET-PROMPT.md). The bottom row of a frame is the dark line under the feet (row 0 in the game), the middle column is 0.
To add one: a line in L (the move is the end of HOLD in its drawing on the Duet branch: frame from 0, steps of an eighth of a second), always at the END (a Fella's place is its number in every profile), then run this again with all the pngs in the folder."""
import sys,os
from PIL import Image
# id, name, file, frame width, rare, its move
L=[('weepy','Weepy','weepy',36,0,'3,3 4,10 3,1'),('clove','Count Clovular','clove',36,0,'3,4 4,10 0,1'),('slice','Sir Slice','sir-slice',80,1,'6,2 7,2 8,1 9,2 10,8 11,4 12,3'),
 # v1.300
 ('pip','Pip','pip',26,0,'3,4 4,10 3,1'),('crumbs','Crumbs','crumbs',32,0,'3,5 4,10 0,1'),('popper','Popper','popper',24,0,'3,5 4,10 0,1'),('toasty','Toasty','toasty',32,0,'3,5 4,10 0,1'),('steep','Steep','steep',40,0,'3,4 4,10 3,1'),('billy','Chilli Billy','chilli-billy',42,0,'3,5 4,10 0,1'),
 ('drago','Honahlee','drago',70,1,'6,3 7,2 8,1 9,2 10,4 9,1 10,1 11,3 12,4'),('pumpk','Pumpenn Teller','the-great-pumpkini',56,1,'6,2 7,3 8,2 9,3 10,6 9,2 10,4 11,2 12,5'),('disco','Disco Lemon','disco-lemon',60,1,'6,3 7,1 8,1 9,1 10,2 11,8 12,4'),('pina','Piña Rocks','pina-rocks',64,1,'6,3 7,2 8,1 9,2 10,2 11,7 12,4'),('genie','Habibi Juice','juice-genie',74,1,'6,3 7,3 8,2 9,3 10,5 11,5 12,4'),('krak','What Kraken','cherry-kraken',64,1,'6,3 7,2 8,2 9,2 8,1 9,2 10,4 11,5 12,5')]
PS=['iblra','ijkmblrsacdez'] # the frames by letter
AB='abcdefghijlmnopqrstuvwxyzABCDEFGHIJLMNOPQRSTUVXYZ'
def one(d,f,w,rare):
    im=Image.open(os.path.join(d,f+'.png')).convert('RGBA');n=im.width//w;assert im.width%w==0 and n==(13 if rare else 5),(f,im.size)
    P={};F=[]
    for k in range(n):
        g={(x,y):'#%02x%02x%02x'%im.getpixel((k*w+x,y))[:3] for x in range(w) for y in range(im.height) if im.getpixel((k*w+x,y))[3]>127}
        for c in g.values():
            if c not in('#2a1a3a','#fffffe') and c not in P:P[c]=AB[len(P)]
        xs=[x for x,_ in g];ys=[y for _,y in g];a,b,t,e=min(xs),max(xs),min(ys),max(ys);assert e==im.height-1 or f=='pina-rocks' and k in(8,9,10),(f,k,'feet') # he jumps
        rows=[''.join('.' if (x,y) not in g else 'K' if g[x,y]=='#2a1a3a' else 'W' if g[x,y]=='#fffffe' else P[g[x,y]] for x in range(a,b+1)).rstrip('.') for y in range(t,e+1)]
        F.append([a-w//2,t-im.height+1,'/'.join(rows)])
    return P,F
out=["""/* Overripe: the Fellas Duet drew (v1.298 and v1.300), made by tools/fellas/import.py from its pictures (claude/project-thread-7m6qdm, art/fellas): never edit by hand.
   Each: its colours, a letter each, then its frames [left, top, rows]. A common one has 5 (standing, blink, look, ready, its move), a rare one 13 on half cells (4 standing, blink, look, 2 ready, 4 of its move, 1 settling back). */
const FL2={"""]
for id,nm,f,w,r,_ in L:
    P,F=one(sys.argv[1],f,w,r)
    out.append(' %s:{P:"%s",F:[\n%s]},'%(id,' '.join(v+k[1:] for k,v in P.items()),',\n'.join("  [%d,%d,'%s']"%tuple(q) for q in F)))
out[-1]=out[-1][:-1]+'};'
out.append("""/* the frames by letter. A move (the 4th part of a row below) is a letter and how many eighths of a second it lasts, and so on */
const FL2P=['iblra','ijkmblrsacdez'];
function fl2M(id){const D=FL2[id],C={K:FK,W:EW},M={};for(const q of D.P.split(' '))C[q[0]]='#'+q.slice(1);return i=>{if(M[i])return M[i];const m=new Map(),[x,y,s]=D.F[i];s.split('/').forEach((r,j)=>{for(let k=0;k<r.length;k++)if(r[k]!=='.')m.set((x+k)+','+(y+j),C[r[k]]);});return M[i]=m;};}
/* ln: its dark line is part of the drawing. ps: its poses. mv: its move */
for(const[id,n,r,v]of [%s]){const f=fl2M(id),ps=FL2P[r];FLA.push({id,n,...(r?{h:1,r:1}:{}),ln:1,ps,mv:v.match(/.\\d+/g).map(q=>[q[0],+q.slice(1)]),mk:p=>f(Math.max(0,ps.indexOf(p)))});}
"""%','.join("['%s','%s',%d,'%s']"%(i,n,r,''.join(PS[r][int(a)]+b for a,b in(q.split(',') for q in v.split(' ')))) for i,n,_,_,r,v in L))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../fellas-art2.js'),'w').write('\n'.join(out))
