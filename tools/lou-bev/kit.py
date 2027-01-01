import numpy as np
from PIL import Image,ImageDraw
SS=8
def curve(pts,closed=True,n=10):
    """points (x,y) smooth, (x,y,1) corner. Catmull-Rom between, corners break the tangent."""
    P=[(p[0],p[1],len(p)>2 and p[2]) for p in pts];N=len(P);out=[]
    rng=range(N if closed else N-1)
    for i in rng:
        p1=P[i];p2=P[(i+1)%N]
        p0=P[i-1] if (closed or i>0) else p1
        p3=P[(i+2)%N] if (closed or i+2<N) else p2
        def tan(a,b,c):  # tangent at b
            if b[2]: return None
            return ((c[0]-a[0])/2,(c[1]-a[1])/2)
        d=(p2[0]-p1[0],p2[1]-p1[1]);L=(d[0]**2+d[1]**2)**.5
        m1=tan(p0,p1,p2) or d; m2=tan(p1,p2,p3) or d
        def lim(m):
            l=(m[0]**2+m[1]**2)**.5
            return (m[0]*L/l,m[1]*L/l) if l>L else m
        m1=lim(m1);m2=lim(m2)
        for k in range(n):
            t=k/n;t2=t*t;t3=t2*t
            a=2*t3-3*t2+1;b=t3-2*t2+t;c=-2*t3+3*t2;e=t3-t2
            out.append((a*p1[0]+b*m1[0]+c*p2[0]+e*m2[0],a*p1[1]+b*m1[1]+c*p2[1]+e*m2[1]))
    if not closed: out.append(P[-1][:2])
    return out
class Art:
    def __init__(s,w,h):
        s.w,s.h=w,h;s.tf=None;s.g=np.full((h,w),None,object)
    zm=None;k=1   # zm=(times,right,down): the same shapes drawn bigger, for a close-up
    def zoom(s,k=1,ox=0,oy=0): s.k=k;s.zm=(k,ox,oy) if k!=1 or ox or oy else None
    def at(s,x,y):
        if s.tf: x,y=s.tf(x,y)
        return (x*s.zm[0]+s.zm[1],y*s.zm[0]+s.zm[2]) if s.zm else (x,y)
    def pts(s,P): return [s.at(p[0],p[1])+tuple(p[2:]) for p in P] if s.tf or s.zm else P
    def turn(s,deg=0,px=0,py=0,dx=0,dy=0):
        """everything drawn from now on is turned by deg round (px,py) and moved: the shapes are drawn again, the cells are not rotated"""
        import math
        c,q=math.cos(math.radians(deg)),math.sin(math.radians(deg))
        s.tf=(lambda x,y:(px+(x-px)*c-(y-py)*q+dx,py+(x-px)*q+(y-py)*c+dy)) if deg or dx or dy else None
    def mask(s,pts,closed=True):
        pts=s.pts(pts)
        im=Image.new('L',(s.w*SS,s.h*SS));ImageDraw.Draw(im).polygon([(x*SS,y*SS) for x,y in curve(pts,closed)],fill=1)
        a=np.asarray(im).reshape(s.h,SS,s.w,SS).mean((1,3));return a>=.5
    def ell(s,cx,cy,rx,ry):
        cx,cy=s.at(cx,cy);rx*=s.k;ry*=s.k
        y,x=np.mgrid[0:s.h,0:s.w];return ((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2<=1
    def part(s,m,col,bands=(),ol='#2a1422',cut=None):
        """m mask, bands [(mask,colour)], outline outside the mask."""
        if not isinstance(m,np.ndarray): m=s.mask(m)
        if cut is not None: m=m&~cut
        if ol: 
            o=grow(m)&~m; s.g[o]=ol
        s.g[m]=col
        for b in bands:
            q=b[0] if isinstance(b[0],np.ndarray) else s.mask(b[0]); s.g[q&m]=b[1]
        return m
    def line(s,pts,col,on=None,closed=False,smooth=True):
        pts=s.pts(pts);P=curve(pts,closed) if smooth else pts
        for (x0,y0),(x1,y1) in zip(P,P[1:]):
            n=int(max(abs(x1-x0),abs(y1-y0))*2)+1
            for k in range(n+1):
                x=int(np.floor(x0+(x1-x0)*k/n));y=int(np.floor(y0+(y1-y0)*k/n))
                if 0<=x<s.w and 0<=y<s.h and (on is None or on[y,x]): s.g[y,x]=col
    def stamp(s,x,y,rows,pal):
        if s.tf or s.zm:
            w,h=len(rows[0])/2,len(rows)/2;X,Y=s.at(x+w,y+h);x,y=int(round(X-w)),int(round(Y-h))
        for j,r in enumerate(rows):
            for i,c in enumerate(r):
                if c in pal and 0<=x+i<s.w and 0<=y+j<s.h: s.g[y+j,x+i]=pal[c]
    def stamp_raw(s,x,y,rows,pal):
        """a stamp whose place is worked out already"""
        for j,r in enumerate(rows):
            for i,c in enumerate(r):
                if c in pal and 0<=x+i<s.w and 0<=y+j<s.h: s.g[y+j,x+i]=pal[c]
    def put(s,col,*xy):
        for x,y in xy:
            if s.tf or s.zm: x,y=(int(np.floor(v)) for v in s.at(x+.5,y+.5))
            if 0<=x<s.w and 0<=y<s.h: s.g[y,x]=col
    def tidy(s,*xy):
        """a lone cell left at the tip of a band takes the colour most of its neighbours have"""
        from collections import Counter
        for x,y in xy:
            c=Counter(s.g[y+j,x+i] for i,j in((1,0),(-1,0),(0,1),(0,-1)) if s.g[y+j,x+i] and s.g[y+j,x+i] not in('#2a1422','#170d1e','#241a3c'))
            if c: s.g[y,x]=c.most_common(1)[0][0]
def grow(m):
    o=m.copy();o[1:]|=m[:-1];o[:-1]|=m[1:];o[:,1:]|=m[:,:-1];o[:,:-1]|=m[:,1:];return o
def img(a,k,bg='#5a4a60',grid=0):
    g=a.g if isinstance(a,Art) else a
    h,w=g.shape;im=Image.new('RGB',(w,h),bg);p=im.load()
    for y in range(h):
        for x in range(w):
            if g[y,x]: 
                c=g[y,x];p[x,y]=tuple(int(c[i:i+2],16) for i in(1,3,5))
    im=im.resize((w*k,h*k),0)
    if grid:
        d=ImageDraw.Draw(im)
        for x in range(0,w,grid): d.line([(x*k,0),(x*k,h*k)],fill='#00000055' if 0 else '#7a6a80');d.text((x*k+1,0),str(x),fill='#fff')
        for y in range(0,h,grid): d.line([(0,y*k),(w*k,y*k)],fill='#7a6a80');d.text((0,y*k),str(y),fill='#fff')
    return im
