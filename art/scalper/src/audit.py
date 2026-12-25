from close import *
OL={L,D[0],B[0],K[0],V[0],W[0]}
def chk(n,a,full=0):
    g=a.g;h,w=g.shape;f=np.array([[c is not None for c in r] for r in g])
    if full: print(n,'holes',[(x,y) for y in range(h) for x in range(w) if not f[y,x]][:9])
    else:
        bad=[]
        for y in range(h):
            for x in range(w):
                if f[y,x] and g[y,x] not in OL:
                    for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                        X,Y=x+dx,y+dy
                        if 0<=X<w and 0<=Y<h and not f[Y,X]: bad.append((x,y,g[y,x]))
        edge=[(x,y) for y in range(h) for x in(0,w-1) if f[y,x]]+[(x,0) for x in range(w) if f[0,x]]
        print(n,'open outline',bad[:12],len(bad),'touches edge',edge[:6],len(edge))
    # lone cells: no 8-neighbour of a similar colour
    lone=[]
    for y in range(1,h-1):
        for x in range(1,w-1):
            c=g[y,x]
            if c and c not in OL and not any(g[y+j,x+i]==c for i in(-1,0,1) for j in(-1,0,1) if i or j): lone.append((x,y,c))
    print('  lone',len(lone),lone[:70])
r=rest();head(r);chk('rest',r)
o=opened();head(o,0,0,'grin');chk('open',o)
chk('side',closeup(0),1);chk('up',closeup(1),1)
print(closeup(0).g[142:144,158:166])
