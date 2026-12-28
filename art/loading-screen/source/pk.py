"""pixel kit for big sprites: cells hold a colour index into PAL ('' = see-through)"""
import numpy as np, math
from PIL import Image
def hx(h):return tuple(int(h[i:i+2],16) for i in(1,3,5))
OL='#2a1a3a'
# ---- shapes: signed distance on arrays, negative inside
def circ(cx,cy,r):return lambda x,y:np.hypot(x-cx,y-cy)-r
def ell(cx,cy,rx,ry,a=0):
    ca,sa=math.cos(a),math.sin(a)
    def f(x,y):
        dx,dy=x-cx,y-cy;u,v=dx*ca+dy*sa,-dx*sa+dy*ca
        return (np.hypot(u/rx,v/ry)-1)*min(rx,ry)
    return f
def seg(ax,ay,bx,by,r0,r1=None):
    r1=r0 if r1 is None else r1
    def f(x,y):
        dx,dy=bx-ax,by-ay;t=np.clip(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy or 1),0,1)
        return np.hypot(x-ax-dx*t,y-ay-dy*t)-(r0+(r1-r0)*t)
    return f
def path(*P):return U(*[seg(p[0],p[1],q[0],q[1],p[2],q[2]) for p,q in zip(P,P[1:])])
def poly(*P):
    def f(x,y):
        d=np.full(np.broadcast(x,y).shape,1e9);s=np.ones(d.shape);n=len(P)
        for i in range(n):
            ax,ay=P[i-1];bx,by=P[i];ex,ey=bx-ax,by-ay;wx,wy=x-ax,y-ay
            t=np.clip((wx*ex+wy*ey)/(ex*ex+ey*ey or 1),0,1);d=np.minimum(d,np.hypot(wx-ex*t,wy-ey*t))
            if ay!=by:
                c=((ay>y)!=(by>y))&(x<(bx-ax)*(y-ay)/(by-ay)+ax);s=np.where(c,-s,s)
        return s*d
    return f
def curve(*P,n=8):
    """smooth closed outline through the points (Catmull-Rom), as a polygon"""
    O=[];m=len(P)
    for i in range(m):
        a,b,c,d=P[i-1],P[i],P[(i+1)%m],P[(i+2)%m]
        for k in range(n):
            t=k/n;O.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return poly(*O)
def box(x0,y0,x1,y1,r=0):
    cx,cy,hw,hh=(x0+x1)/2,(y0+y1)/2,(x1-x0)/2,(y1-y0)/2
    def f(x,y):
        qx,qy=np.abs(x-cx)-hw+r,np.abs(y-cy)-hh+r
        return np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-r
    return f
def U(*F):return lambda x,y:np.minimum.reduce([g(x,y) for g in F])
def I(*F):return lambda x,y:np.maximum.reduce([g(x,y) for g in F])
def D(a,*B):return lambda x,y:np.maximum.reduce([a(x,y)]+[-b(x,y) for b in B])
def mv(f,dx,dy,a=0,cx=0,cy=0):
    ca,sa=math.cos(a),math.sin(a)
    def g(x,y):
        u,v=x-dx-cx,y-dy-cy;return f(u*ca+v*sa+cx,-u*sa+v*ca+cy)
    return g
L=(-.53,-.66,.53)
TH={2:[.45],3:[.35,.7],4:[.27,.5,.78],5:[.2,.4,.64,.86],6:[.15,.32,.52,.72,.9]}
def lit(R,r=6,lift=0,th=None,dz=0,k=1.4):
    """round, lit from the upper left, flat bands. R dark to light"""
    def f(sd,x,y):
        h=lambda a,b:np.sqrt(np.clip(-sd(a,b)/r,0,1))
        gx=h(x+1,y)-h(x-1,y);gy=h(x,y+1)-h(x,y-1);m=np.sqrt((gx*k)**2+(gy*k)**2+1)
        l=(-gx*k*L[0]-gy*k*L[1]+L[2])/m*.62+.42+lift
        if callable(lift):pass
        if dz:l=l+np.where((np.floor(x)+np.floor(y))%2>0,dz,-dz)
        i=np.zeros(l.shape,int)
        for t in (th or TH[len(R)]):i+=l>=t
        return np.array(R,object)[i]
    return f
def flat(c):return lambda sd,x,y:np.full(np.broadcast(x,y).shape,c,object)
def lin(R,ax,ay,bx,by,th=None):
    """bands along a line from a (light end last in R) to b"""
    n=len(R);T=th or [i/n for i in range(1,n)]
    def f(sd,x,y):
        t=((x-ax)*(bx-ax)+(y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2);i=np.zeros(t.shape,int)
        for q in T:i+=t>=q
        return np.array(R[::-1],object)[i]
    return f
class Pix:
    def __init__(s,w,h):s.w,s.h=w,h;s.c=np.full((h,w),None,object);s.X,s.Y=np.meshgrid(np.arange(w)+.5,np.arange(h)+.5)
    def part(s,sd,sh=None,ol=OL,clip=None,only=None):
        M=sd(s.X,s.Y)<0
        if clip is not None:C=clip(s.X,s.Y)<0
        else:C=np.ones(M.shape,bool)
        if only is not None:C&=only
        if ol:
            P=np.pad(M,1);O=(P[2:,1:-1]|P[:-2,1:-1]|P[1:-1,2:]|P[1:-1,:-2])&~M&C;s.c[O]=ol
        if sh is not None:
            v=sh(sd,s.X,s.Y) if callable(sh) else np.full(M.shape,sh,object);m=M&C;s.c[m]=v[m]
        return s
    def paint(s,sd,sh,on=None,ol=OL):
        """no outline, only over cells already drawn. on = colours it may cover"""
        M=(sd(s.X,s.Y)<0)&np.not_equal(s.c,None)
        if on is not None:M&=np.isin(s.c.astype(str),list(on))
        elif ol:M&=np.not_equal(s.c,ol)
        v=sh(sd,s.X,s.Y) if callable(sh) else np.full(M.shape,sh,object);s.c[M]=v[M];return s
    def px(s,c,*P):
        for x,y in P:
            if 0<=x<s.w and 0<=y<s.h:s.c[y,x]=c
        return s
    def grid(s,x0,y0,rows,pal):
        for j,r in enumerate(rows):
            for i,ch in enumerate(r):
                if ch not in ' .' and 0<=x0+i<s.w and 0<=y0+j<s.h:s.c[y0+j,x0+i]=pal[ch]
        return s
    def over(s,o,dx=0,dy=0):
        for y in range(o.h):
            for x in range(o.w):
                if o.c[y,x] is not None and 0<=x+dx<s.w and 0<=y+dy<s.h:s.c[y+dy,x+dx]=o.c[y,x]
        return s
    def img(s,z=1,bg=None):
        a=np.zeros((s.h,s.w,4),np.uint8)
        for c in {v for v in s.c.ravel() if v}:a[s.c==c]=hx(c)+(255,)
        I=Image.fromarray(a,'RGBA')
        if bg:B=Image.new('RGBA',I.size,bg);B.alpha_composite(I);I=B
        return I.resize((s.w*z,s.h*z),0)
    def open(s,ol):
        """cells of colour touching see-through (outline gaps); ol = colours that count as outline"""
        out=[]
        for y in range(s.h):
            for x in range(s.w):
                c=s.c[y,x]
                if c is None or c in ol:continue
                for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                    u,v=x+a,y+b
                    if 0<=u<s.w and 0<=v<s.h and s.c[v,u] is None:out.append((x,y,c));break
        return out
