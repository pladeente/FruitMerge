# tiny pixel-art kit: cells keyed (x,y), y up from the rim; parts drawn back to front with ramps, auto outline
import math
from PIL import Image
BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
K='#221630'
PAL={
 'coat':['#7cc49a','#4f8a6e','#2f5b4f','#1d3a35','#132823'],
 'skin':['#eef3e2','#cfd6c2','#a9b29c','#7c8672','#4a5246'],
 'bone':['#f6f1e2','#dcd4bc','#b3a98e','#857c66','#544c40'],
 'shirt':['#fffaf0','#f0e8d6','#cfc4aa','#a89c82','#6e6452'],
 'red':['#ff6b70','#e63946','#b02334','#7a1e2a','#4a0f18'],
 'brass':['#fff0a0','#ffc94a','#d8962a','#9a6416','#5a3a0e'],
 'hair':['#ffffff','#e8e8f2','#b8b8cc','#8a8aa2','#5a5a72'],
 'glass':['#e3f3ff','#a8cfe8','#6e9cc0','#44688a','#2a3e58'],
 'paper':['#fffbec','#f2e6c6','#d6c39a','#a8936c','#6e5c40'],
 'leather':['#c07a44','#8a5028','#6e3a1a','#4a2410','#2e160a'],
 'velvet':['#b04060','#7a2a42','#5a1a30','#3e1020','#260814'],
 'eye':['#fff8e6','#ffe066','#e09600','#a06000','#5a3400'],
 'eyer':['#ffd0d0','#ff4d4d','#c8202c','#8a1020','#500810'],
 'dark':['#4a3a5a','#3a2a4a','#2a1e38','#1e1428','#140c1c'],
}
class S:
  def __init__(s):s.c={};s.pid=0
  def part(s):s.pid+=1;return s.pid
  def put(s,x,y,col,pid=None,mat=None):s.c[(x,y)]=(col,s.pid if pid is None else pid,mat)
  def get(s,x,y):return s.c.get((x,y))
  def shade(s,mat,v,x,y,dither=True):
    # v in 0..1 bright->dark index across ramp[0..3]
    r=PAL[mat];n=4;f=max(0,min(n-1-1e-6,v*(n-1)));i=int(f);fr=f-i
    if dither and fr>0.35 and fr<0.65 and BAY[(x&3)*4+(y&3)]/16<(fr-0.35)/0.3: i+=1
    elif fr>=0.65:i+=1
    return r[min(i,n-1)]
  def ell(s,cx,cy,rx,ry,mat,lx=-.55,ly=.6,amb=.15,pid=None,cut=None,flat=None):
    pid=pid or s.part()
    for y in range(math.floor(cy-ry)-1,math.ceil(cy+ry)+2):
      for x in range(math.floor(cx-rx)-1,math.ceil(cx+rx)+2):
        dx=(x-cx)/rx;dy=(y-cy)/ry;d=dx*dx+dy*dy
        if d>1:continue
        if cut and not cut(x,y):continue
        nz=math.sqrt(max(0,1-d));l=dx*lx+dy*ly+nz*.55
        v=1-(l*.8+.35) if flat is None else flat
        s.put(x,y,s.shade(mat,max(0,min(1,v)),x,y),pid,mat)
    return pid
  def poly(s,pts,mat,v=.35,grad=None,pid=None):
    pid=pid or s.part();xs=[p[0] for p in pts];ys=[p[1] for p in pts]
    for y in range(math.floor(min(ys)),math.ceil(max(ys))+1):
      for x in range(math.floor(min(xs)),math.ceil(max(xs))+1):
        if inpoly(x,y,pts):
          vv=grad(x,y) if grad else v
          s.put(x,y,s.shade(mat,max(0,min(1,vv)),x,y),pid,mat)
    return pid
  def cap(s,a,b,r0,r1,mat,pid=None,lx=-.6,ly=.6):
    # tapered capsule, shaded across its width
    pid=pid or s.part();ax,ay=a;bx,by=b;L=math.hypot(bx-ax,by-ay) or 1;ux,uy=(bx-ax)/L,(by-ay)/L;nx,ny=-uy,ux
    R=max(r0,r1)
    for y in range(math.floor(min(ay,by)-R)-1,math.ceil(max(ay,by)+R)+2):
      for x in range(math.floor(min(ax,bx)-R)-1,math.ceil(max(ax,bx)+R)+2):
        t=((x-ax)*ux+(y-ay)*uy)/L;tc=max(0,min(1,t));px=ax+ux*L*tc;py=ay+uy*L*tc;r=r0+(r1-r0)*tc
        d=math.hypot(x-px,y-py)
        if d>r+.15:continue
        side=((x-px)*nx+(y-py)*ny)/(r+.01);ll=(nx*lx+ny*ly)*side
        if t<0 or t>1:
          ex,ey=(x-px)/(r+.01),(y-py)/(r+.01);ll=ex*lx+ey*ly
        v=.45-ll*.45
        s.put(x,y,s.shade(mat,max(0,min(1,v)),x,y),pid,mat)
    return pid
  def outline(s,col=K,inner=True):
    c=s.c;new={}
    for (x,y),(cl,p,m) in list(c.items()):
      for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
        q=(x+dx,y+dy)
        if q not in c and q not in new:new[q]=(col,0,None)
    if inner:
      for (x,y),(cl,p,m) in list(c.items()):
        if m is None:continue
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
          o=c.get((x+dx,y+dy))
          if o and o[1]>p and o[2] is not None and o[2]!=m and o[2]!='_':
            c[(x,y)]=(col if PAL.get(m) and PAL.get(o[2]) else cl,p,m);break
          if o and o[1]>p and o[2]==m:
            c[(x,y)]=(PAL[m][4],p,m);break
    c.update(new)
  def bbox(s):xs=[k[0] for k in s.c];ys=[k[1] for k in s.c];return min(xs),max(xs),min(ys),max(ys)
  def img(s,scale=1,box=None,bg=None):
    x0,x1,y0,y1=box or s.bbox();w=x1-x0+1;h=y1-y0+1
    im=Image.new('RGBA',(w,h),bg or (0,0,0,0));p=im.load()
    for (x,y),(cl,_,_) in s.c.items():
      if x0<=x<=x1 and y0<=y<=y1:p[x-x0,y1-y]=hexc(cl)
    if scale!=1:im=im.resize((w*scale,h*scale),Image.NEAREST)
    return im
def hexc(h):h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in(0,2,4))+(255,)
def inpoly(x,y,pts):
  x+=.0;y+=.0;ins=False;n=len(pts)
  for i in range(n):
    x1,y1=pts[i];x2,y2=pts[(i+1)%n]
    if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1:ins=not ins
  return ins
