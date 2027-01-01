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
# ---- arms: each one is ONE shape from the shoulder to the wrist, shaded as one
def path(P,R,n=9):
    """a smooth line through P, the thickness R at each point going along with it"""
    c=curve(P,False,n);m=len(P)-1;q=[]
    for i,p in enumerate(c):
        t=min(m,i/n);k=min(m-1,int(t));f=t-k;q.append((p[0],p[1],R[k]+(R[k+1]-R[k])*f))
    return q
def tube(a,P,R,ox=0,oy=0,k=1,add=0):
    """the mask of it. ox, oy: moved by so much of its thickness, k: so much as thick"""
    q=path(P,R);m=None
    for (x0,y0,r0),(x1,y1,r1) in zip(q,q[1:]):
        l=limb(a,x0+ox*r0,y0+oy*r0,x1+ox*r1,y1+oy*r1,max(.3,r0*k+add),max(.3,r1*k+add));m=l if m is None else m|l
    return m
def arm(a,P,R,C,extra=None,ol=L,cut=None):
    """C: dark, base, light. extra: a mask that belongs to the same shape (the back of the hand)"""
    m=tube(a,P,R)
    if extra is not None: m=m|extra
    d=m&~(tube(a,P,R,-.22,-.26,.98) if extra is None else tube(a,P,R,-.22,-.26,.98)|extra)
    return a.part(m,C[1],[(d,C[0]),(tube(a,P,R,-.34,-.4,.42),C[2])],ol=ol,cut=cut)
def cuff(a,x,y,dx,dy,r,w,C,ol=L):
    """a band across an arm that runs in the direction dx, dy; r half its length, w its width"""
    l=(dx*dx+dy*dy)**.5;dx/=l;dy/=l;nx,ny=-dy,dx;P=lambda s,t:(x+nx*r*s+dx*w*t,y+ny*r*s+dy*w*t)
    up=-1 if ny>0 or (ny==0 and nx>0) else 1          # the end that is higher is the lit one
    return a.part([P(-1,-.5)+(1,),P(0,-.7),P(1,-.5)+(1,),P(1.04,.5)+(1,),P(0,.8),P(-1.04,.5)+(1,)],C[1],[([P(up*1.3,-1)+(1,),P(up*.2,-1)+(1,),P(up*.2,1.2)+(1,),P(up*1.3,1.2)+(1,)],C[2]),([P(-up*1.3,-1)+(1,),P(-up*.55,-1)+(1,),P(-up*.55,1.2)+(1,),P(-up*1.3,1.2)+(1,)],C[0])],ol=ol)
