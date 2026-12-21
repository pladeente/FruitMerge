# beast kit: shaded shapes with colour ramps (hi, mid, lo, dark)
import math
from kit import *
def shade(r,s):
  """r ramp (hi,mid,lo,dk), s from -1 (lit) to 1 (shadow)"""
  return r[0] if s<-.45 else r[1] if s<.15 else r[2] if s<.65 else r[3]
def blob(cx,cy,rx,ry,r,lx=-.6,ly=-.7):
  return ell(cx,cy,rx,ry,lambda u,v:shade(r,-(u*lx+v*ly)/1.0+0.0*(u*u+v*v)))
def blob2(cx,cy,rx,ry,r):
  # lit from upper left, darker rim
  def f(u,v):
    d=u*u+v*v;s=(u*.55+v*.75)
    if d>.78:s+=.45
    return shade(r,s)
  return ell(cx,cy,rx,ry,f)
def poly(pts,r=None,col=None):
  xs=[p[0] for p in pts];ys=[p[1] for p in pts];m={}
  for y in range(int(min(ys))-1,int(max(ys))+2):
    for x in range(int(min(xs))-1,int(max(xs))+2):
      X,Y=x+.5,y+.5;ins=False;j=len(pts)-1
      for i in range(len(pts)):
        xi,yi=pts[i];xj,yj=pts[j]
        if (yi>Y)!=(yj>Y) and X<(xj-xi)*(Y-yi)/(yj-yi)+xi:ins=not ins
        j=i
      if ins:m[(x,y)]=col if col else r[1]
  return m
def taper(pts,w0,w1,r,light=(-.6,-.8),wf=None):
  m={};segs=list(zip(pts,pts[1:]));tot=sum(math.hypot(b[0]-a[0],b[1]-a[1]) for a,b in segs) or 1;acc=0
  for (a,b) in segs:
    L=max(.01,math.hypot(b[0]-a[0],b[1]-a[1]));n=int(L*3)+1
    nx,ny=-(b[1]-a[1])/L,(b[0]-a[0])/L
    if nx*light[0]+ny*light[1]<0:nx,ny=-nx,-ny
    for i in range(n+1):
      t=i/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;f=(acc+L*t)/tot;rr=(wf(f) if wf else (w0+(w1-w0)*f))/2
      for yy in range(int(y-rr)-1,int(y+rr)+2):
        for xx in range(int(x-rr)-1,int(x+rr)+2):
          dx=xx+.5-x;dy=yy+.5-y
          if dx*dx+dy*dy<=rr*rr+.12:
            s=(dx*nx+dy*ny)/max(rr,.5)
            m[(xx,yy)]=shade(r,-s*1.1)
    acc+=L
  return m
def curve(p0,p1,p2,n=12):
  return [((1-t)**2*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0],(1-t)**2*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]) for t in [i/n for i in range(n+1)]]
def mir(m,cx):
  o=dict(m)
  for (x,y),c in m.items():o[(2*cx-x,y)]=c
  return o
def mirx(m,cx):return {(2*cx-x,y):c for (x,y),c in m.items()}
def fruit_sil(cx,cy,r,col='#1a1520'):
  m=ell(cx,cy,r,r,lambda u,v:col);m[(int(cx),int(cy-r-1))]=col;m[(int(cx)+1,int(cy-r-2))]=col
  return m
def fruit(cx,cy,r,ramp):
  m=blob2(cx,cy,r,r,ramp);m[(int(cx-r*.4),int(cy-r*.45))]='#ffffff'
  m[(int(cx),int(cy-r-1))]='#5a3a1a';m[(int(cx)+1,int(cy-r-1))]='#3f8a3a';m[(int(cx)+2,int(cy-r-2))]='#3f8a3a'
  return m
def hoard(cx,base,rx,ry,G=('#fff0b0','#f6c648','#c88a22','#7a4c12'),seed=1):
  import random
  R=random.Random(seed)
  m=blob2(cx,base,rx,ry,G)
  for _ in range(int(rx*ry*.35)):
    x=R.randint(int(cx-rx+2),int(cx+rx-3));y=R.randint(int(base-ry+1),int(base))
    if (x,y) in m and (x+1,y) in m:
      m[(x,y)]=G[0];m[(x+1,y)]=G[0] if R.random()<.5 else G[1]
      if (x,y+1) in m:m[(x,y+1)]=G[2]
  return m
