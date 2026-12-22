"""Materials shared by the seven skins"""
from kit import *
from face import *
import random
def shade(s,a,ramp,f,dw=.045,c=None,r=None):
    """ramp light to dark, f(nx,ny,z) = brightness 0..1, stepped, with one checker step between shades"""
    cx,cy=c or (s.c,s.c);r=r or s.c;n=len(ramp)
    for x,y in a:
        nx,ny=(x+.5-cx)/r,(y+.5-cy)/r;z=math.sqrt(max(0,1-nx*nx-ny*ny));v=max(0,min(.9999,1-f(nx,ny,z)))*n;i=int(v);k=v-i
        if k>1-dw*n and (x+y)&1:i+=1
        elif k<dw*n and i and not (x+y)&1:i-=1
        s.put([(x,y)],ramp[max(0,min(n-1,i))])
    return a
def smooth(a,b,v):t=max(0,min(1,(v-a)/(b-a)));return t*t*(3-2*t)
def chrome(tilt=-.35,hz=.08,lo=.12,hi=.98):
    """polished metal: bright sky down to a hard dark horizon, then the table's light coming back up"""
    C,Sn=math.cos(tilt),math.sin(tilt)
    def f(nx,ny,z):
        u,v=nx*C+ny*Sn,-nx*Sn+ny*C;v=v+.16*u*u-hz
        if v<0:return hi-(hi-.62)*smooth(-1,-.42,v) if v<-.3 else .62+.36*smooth(-.3,-.05,v)
        return lo+.7*smooth(0,.95,v)
    return f
def lamp(L=(-.5,-.62,.6),a=.1,g=1):
    k=math.sqrt(sum(v*v for v in L));L=[v/k for v in L]
    return lambda nx,ny,z:a+(1-a)*max(0,nx*L[0]+ny*L[1]+z*L[2])**g
def lat(s,x,y):
    """the brightness 0..1 of a plain lit ball at a pixel, for choosing a pattern's shade"""
    nx,ny=(x+.5-s.c)/s.c,(y+.5-s.c)/s.c;z=math.sqrt(max(0,1-nx*nx-ny*ny));return max(0,min(1,(-.5*nx-.62*ny+.6*z)))
def cut_in(s,a,K,hi,clip=1):
    """engraved: the dark cut, and the light catching its lower right lip"""
    s.put({(x+1,y+1) for x,y in a}-set(a),hi,clip);s.put(a,K,clip);return a
def raised(s,a,ramp,K,clip=1):
    """a small raised piece: light on its upper left, dark on its lower right, a line round it. ramp = light, mid, dark"""
    s.put(grow(a)-set(a),K,clip);s.put(a,ramp[1],clip)
    s.put({q for q in a if (q[0]-1,q[1]) not in a or (q[0],q[1]-1) not in a},ramp[0],clip);s.put({q for q in a if (q[0]+1,q[1]) not in a or (q[0],q[1]+1) not in a},ramp[2],clip);return a
def ew(s,l,K,W='#ffffff'):
    """the plain eyes: dark shapes and their glints"""
    f=face(l)
    for e in f['e']:s.put(e,K)
    for g in f.get('g',[]):s.put(g,W)
def cells(s,step,seed=1,jit=.9,c=None):
    """voronoi cells over the sprite: gives q -> (cell index, distance to the edge) and the centres"""
    rd=random.Random(seed);P0=[]
    y=-step
    while y<s.w+step:
        x=-step+(0 if int(round(y/step))%2 else step/2)
        while x<s.w+step:P0.append((x+rd.uniform(-jit,jit),y+rd.uniform(-jit,jit)));x+=step
        y+=step*.88
    o={}
    for q in s.n:
        d=sorted((math.hypot(q[0]+.5-a,q[1]+.5-b),i) for i,(a,b) in enumerate(P0))[:2];o[q]=(d[0][1],d[1][0]-d[0][0],d[0][0])
    return o,P0
def leafy(s,p,w,K,g,clip=0):
    """a leaf along the curve p, widest in the middle: g = light, mid, dark"""
    a=taper(p,1,1,w);s.put({q for q in grow(a)-a},K,clip);s.put(a,g[1],clip);m=set(path(p))
    s.put({q for q in a if (q[0]-1,q[1]) not in a or (q[0],q[1]-1) not in a},g[0],clip);s.put({q for q in a if (q[0]+1,q[1]) not in a or (q[0],q[1]+1) not in a},g[2],clip)
    if w>=3:s.put(m&a,g[2],clip)
    return a
def crown(s,K,g,clip=2,th=1):
    """the pineapple's crown, Dee's seven blades: g = light, mid, dark. The line goes round the whole tuft, not round each blade"""
    B=[(((22,8),(18,2.6),(14.6,3.2)),2.6),(((22,8),(27,2),(31.8,3)),2.6),(((22,8),(21.4,3),(22.6,1)),3),(((22,8),(16,7),(9.6,9.6)),3.2),(((22,8),(28.6,6.6),(33,13.6)),3.2),(((22,8),(17.4,10.6),(14,16.8)),3.2),(((22,8),(24.4,12),(24.6,18.2)),3.4)]
    A=set();T=[]
    for p,w in B:a=taper(bz(*p),w*th,1);T.append((a,bz(*p)));A|=a
    if K:s.put({q for q in grow(A)-A if q in s.n},K)
    for a,p in T:
        s.put(a,g[1],clip);s.put({q for q in a if (q[0]-1,q[1]) not in a or (q[0],q[1]-1) not in a},g[0],clip);s.put({q for q in a if (q[0]+1,q[1]) not in a or (q[0],q[1]+1) not in a},g[2],clip)
    return A
def look(mod,k=8,fn='/home/user/w/look.png',which=None,cols=4):
    ims=build(mod,which);return sheet(ims,k,fn,cols=cols)
def finish(im,thin=0):
    """the last pass: a pale pixel left facing open air, or sitting on the canvas edge, is drawn as outline instead (its own colour, much darker; the ghosts' violet)"""
    p=im.load();w=im.width;a=100 if thin else 0;f=lambda c:.299*c[0]+.587*c[1]+.114*c[2]
    for q in [(x,y) for x in range(w) for y in range(w) if p[x,y][3]>a and f(p[x,y])>112]:
        if any(not(0<=q[0]+i<w and 0<=q[1]+j<w) or p[q[0]+i,q[1]+j][3]<=a for i,j in N4):c=p[q];p[q]=(58,42,122,235) if thin else tuple(int(v*.34) for v in c[:3])+(255,)
    return im
