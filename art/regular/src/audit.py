"""closed outline, nothing on the side edges, lone cells"""
from koala import *
OL={L,F[0],N[0],R[0],G[0],H[0]}
a=rest();g=a.g;h,w=g.shape;f=np.array([[c is not None for c in r] for r in g])
print('open',[(x,y,g[y,x]) for y in range(h) for x in range(w) if f[y,x] and g[y,x] not in(L,N[0],R[0]) and any(0<=x+i<w and 0<=y+j<h and not f[y+j,x+i] for i,j in((1,0),(-1,0),(0,1),(0,-1)))])
print('edge',[(x,y) for y in range(h) for x in(0,w-1) if f[y,x]],[x for x in range(w) if f[0,x]])
print('lone',[(x,y,g[y,x]) for y in range(1,h-1) for x in range(1,w-1) if g[y,x] and g[y,x]!=L and not any(g[y+j,x+i]==g[y,x] for i in(-1,0,1) for j in(-1,0,1) if i or j)])
