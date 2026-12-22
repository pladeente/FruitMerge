"""Every sprite of every set: gaps in the silhouette, open outlines, pixels on the canvas edge, loose pixels, stray see-through pixels"""
from kit import *;from mat import finish;import silver,mutant,gold,rot,mono,eden,spectral
SETS=(('silver',silver),('mutant',mutant),('gold',gold),('rot',rot),('mono',mono),('eden',eden),('spec',spectral))
MEANT={(1,13,2),(0,8,1),(0,9,2)} # the tip of his strawberry's cap and two dents in the nugget and the shrivelled cherry
def draw(k,l):return finish(dict(SETS)[k].F[l](),k=='spec')
def lum(p):return .299*p[0]+.587*p[1]+.114*p[2]
if __name__=='__main__':
  for nm,m in SETS:
    ok=0
    for l in sorted(m.F):
        im=draw(nm,l);w=AR[l];p=im.load();sil=S(l).m;sp=nm=='spec';op={(x,y) for x in range(w) for y in range(w) if p[x,y][3]>(100 if sp else 0)}
        assert im.size==(w,w)
        miss=[] if sp else [q for q in sil if p[q][3]==0 and (l,)+q not in MEANT]
        semi=[] if sp else [q for q in op if p[q][3]!=255]
        bare=[q for q in op if lum(p[q])>112 and any(((q[0]+i,q[1]+j) not in op) for i,j in N4 if 0<=q[0]+i<w and 0<=q[1]+j<w)]
        edge=[q for q in op if lum(p[q])>112 and (q[0] in(0,w-1) or q[1] in(0,w-1))]
        seen=set();isl=0
        for q in op:
            if q in seen:continue
            st=[q]
            while st:
                c=st.pop()
                if c in seen or c not in op:continue
                seen.add(c);st+=[(c[0]+i,c[1]+j) for i,j in N8]
            isl+=1
        extra=[q for q in op if q not in sil]
        if miss or semi or bare or edge or isl>1:print(nm,NM[l],'| missing',miss[:6],'| semi',len(semi),'| bare',bare[:14],'| edge',edge[:14],'| islands',isl)
        else:ok+=1
    print(nm,ok,'of 11 clean')
