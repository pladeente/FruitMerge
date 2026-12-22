from kit import *;import cut,sweet,tide,rogues,melon
def lum(p):return .299*p[0]+.587*p[1]+.114*p[2]
for nm,m in(('cut',cut),('sweet',sweet),('tide',tide),('rogues',rogues),('melon',melon)):
    for l in sorted(m.F):
        im=m.F[l]();w=AR[l];p=im.load();sil=S(l).m;miss=[q for q in sil if p[q][3]==0];op={(x,y) for x in range(w) for y in range(w) if p[x,y][3]}
        semi=[q for q in op if p[q][3]!=255]
        bare=[q for q in op if lum(p[q])>125 and any(((q[0]+i,q[1]+j) not in op) for i,j in N4 if 0<=q[0]+i<w and 0<=q[1]+j<w)]
        edge=[q for q in op if lum(p[q])>125 and (q[0] in(0,w-1) or q[1] in(0,w-1))]
        # islands
        seen=set();isl=0
        for q in op:
            if q in seen:continue
            st=[q];n=0
            while st:
                c=st.pop()
                if c in seen or c not in op:continue
                seen.add(c);n+=1;st+=[(c[0]+i,c[1]+j) for i,j in N8]
            isl+=1
        cols=len({p[q] for q in op})
        if miss or semi or bare or edge or isl>1:print(nm,NM[l],'missing',miss[:6],'semi',len(semi),'bare',bare[:12],'edge',edge[:12],'islands',isl)
        print(nm,NM[l],cols,end=' | ')
    print()
