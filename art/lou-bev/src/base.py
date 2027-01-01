"""what Lou and Bev share: the limb, the turn inside a turn, a dither edge, a see-through save"""
from kit import *
L='#2a1422'
def limb(a,x0,y0,x1,y1,r0,r1):
    q=a.zm[0] if a.zm else 1;r0*=q;r1*=q
    x0,y0=a.at(x0,y0);x1,y1=a.at(x1,y1)
    yy,xx=np.mgrid[0:a.h,0:a.w];X=xx+.5;Y_=yy+.5;dx=x1-x0;dy=y1-y0;l=dx*dx+dy*dy or 1
    t=np.clip(((X-x0)*dx+(Y_-y0)*dy)/l,0,1);return (X-x0-t*dx)**2+(Y_-y0-t*dy)**2<=(r0+(r1-r0)*t)**2
def sub(a,deg=0,px=0,py=0,dx=0,dy=0):
    o=a.tf;a.turn(deg,px,py,dx,dy);t=a.tf
    if o and t: a.tf=lambda x,y:o(*t(x,y))
    elif o: a.tf=o
    return o
def over(a,b,x=0,y=0):
    """b laid on a at x, y"""
    h,w=b.g.shape
    for j in range(h):
        for i in range(w):
            if b.g[j,i] and 0<=y+j<a.h and 0<=x+i<a.w: a.g[y+j,x+i]=b.g[j,i]
def box(x0,y0,x1,y1): return [(x0,y0,1),(x1,y0,1),(x1,y1,1),(x0,y1,1)]
def save(a,name,k=None):
    o=Image.new('RGBA',(a.w,a.h));p=o.load()
    for y in range(a.h):
        for x in range(a.w):
            c=a.g[y,x]
            if c: p[x,y]=tuple(int(c[i:i+2],16) for i in(1,3,5))+(255,)
    o.save(name)
