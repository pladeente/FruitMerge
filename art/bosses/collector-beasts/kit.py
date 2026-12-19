import math
from PIL import Image
from head2 import HP,head2,hair
P=dict(HP)
P.update({'1':'#6fb894','2':'#4a8a6e','3':'#2f6150','4':'#1c3d34','5':'#f4efe0','6':'#cfc6ae','7':'#ef4652','8':'#b0283a','9':'#6a1424',
 'G':'#eef8ff','I':'#a8d2ec','J':'#6f98b8','W':'#b0702c','w':'#6e4318','L':'#c4404e','l':'#7a2030','x':'#2a2f3a','X':'#454f60','m':'#1a1520','K':'#221630'})
def hexc(c):c=(c if c.startswith('#') else P[c]).lstrip('#');return tuple(int(c[i:i+2],16) for i in(0,2,4))
def sh(m,dx,dy):return {(x+dx,y+dy):c for (x,y),c in m.items()}
def flip(m,cx):return {(2*cx-x,y):c for (x,y),c in m.items()}
def grid(rows,ox,oy,fl=False):
  m={}
  for j,r in enumerate(rows):
    for i,c in enumerate(r):
      if c!='.':m[((-i if fl else i)+ox,j+oy)]=c
  return m
def ell(cx,cy,rx,ry,f):
  m={}
  for y in range(int(cy-ry)-1,int(cy+ry)+2):
    for x in range(int(cx-rx)-1,int(cx+rx)+2):
      u=(x+.5-cx)/rx;v=(y+.5-cy)/ry
      if u*u+v*v<=1:m[(x,y)]=f(u,v)
  return m
def tube(pts,w,cols=('1','2','3','4'),light=(-.6,-.8)):
  m={}
  for (a,b) in zip(pts,pts[1:]):
    L=max(1,math.hypot(b[0]-a[0],b[1]-a[1]));n=int(L*3)+1
    nx,ny=-(b[1]-a[1])/L,(b[0]-a[0])/L
    if nx*light[0]+ny*light[1]<0:nx,ny=-nx,-ny
    for i in range(n+1):
      t=i/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;r=w/2
      for yy in range(int(y-r)-1,int(y+r)+2):
        for xx in range(int(x-r)-1,int(x+r)+2):
          dx=xx+.5-x;dy=yy+.5-y
          if dx*dx+dy*dy<=r*r+.15:
            s=(dx*nx+dy*ny)/max(r,.5)
            c=cols[0] if s>.45 else cols[1] if s>-.1 else cols[2] if s>-.6 else cols[3]
            m[(xx,yy)]=c
  return m
def compose(layers):
  """layers: list of cell maps, back to front; each gets its own dark outline so parts separate"""
  out={}
  for L in layers:
    if L.get('__noline'):L=dict(L);del L['__noline'];out.update(L);continue
    for (x,y) in L:
      for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
        q=(x+dx,y+dy)
        if q not in L:out[q]='K'
    out.update(L)
  return out
def render(m,sc=1,bg=None,box=None):
  xs=[k[0] for k in m];ys=[k[1] for k in m]
  x0,y0,x1,y1=box or (min(xs),min(ys),max(xs)+1,max(ys)+1)
  im=Image.new('RGBA',(x1-x0,y1-y0),bg or (0,0,0,0));p=im.load()
  for (x,y),c in m.items():
    if x0<=x<x1 and y0<=y<y1:p[x-x0,y-y0]=hexc(c)+(255,)
  return im.resize(((x1-x0)*sc,(y1-y0)*sc),Image.NEAREST) if sc>1 else im
# ---- parts
HAND_RIM=["..SSSSS..","SSSSSSSs.","SsSSsSSsd","SdSdSdSd.","S.S.S.Sd.","S.S.S.s..","s.s.s.d..","d.d.d...."]
HAND_GRIP=[".SSSS.","SSSSss","SsSsSd","SdSdSd",".dddd."]
def handrim(x,y,fl=False):return grid(HAND_RIM,x,y,fl)
def handgrip(x,y,fl=False):return grid(HAND_GRIP,x,y,fl)
def cuff(x,y,w=6,h=2):
  return {(x+i,y+j):('5' if i<w-2 else '6') for i in range(w) for j in range(h)}
def belljar(x,y,want=True,lit=0):
  """x,y: bottom-centre of the base. dome 15 wide 16 tall, base 19 wide"""
  m={}
  d=ell(x,y-11,7.5,9,lambda u,v:'G' if (u<-.55 and v<.2) or (u<-.35 and v<-.6) else 'I' if u<.5 else 'J')
  for (a,b),c in d.items():
    if b<=y-4:m[(a,b)]=c
  for b in range(y-11,y-3):
    for a in range(x-7,x+8):m.setdefault((a,b),'I' if a<x+4 else 'J')
  if want:
    for (a,b),c in ell(x+.5,y-9,4.2,4.2,lambda u,v:'m').items():m[(a,b)]=c
    m[(x,y-14)]='x';m[(x+1,y-15)]='x'
  m[(x-4,y-15)]='G';m[(x-5,y-13)]='G';m[(x-5,y-12)]='G'
  for a in range(x-1,x+2):m[(a,y-21)]='B'
  m[(x,y-22)]='B'
  rows=[('b','B'),('W','W'),('W','w'),('w','w')]
  for j,(c1,c2) in enumerate(rows):
    for a in range(x-9,x+10):m[(a,y-3+j)]=c1 if a<x+6 else c2
  for a in range(x-3,x+4):m[(a,y-2)]='B' if a<x+2 else 'b'
  m[(x,y-2)]='j'
  return m
def magnifier(x,y,r=6,ang=60,hl=8,p2=False):
  m={}
  for b in range(y-r-1,y+r+2):
    for a in range(x-r-1,x+r+2):
      d=math.hypot(a+.5-x-.5,b+.5-y-.5)
      if d<=r+.3 and d>r-1.4:m[(a,b)]='B' if (a-x)+(b-y)<0 else 'b' if (a-x)+(b-y)<3 else 'j'
      elif d<=r-1.4:m[(a,b)]='G' if (a-x)+(b-y)<-r*.6 else 'I'
  t=math.radians(ang);hx,hy=math.cos(t),math.sin(t)
  for i in range(r,r+hl):
    a=int(round(x+hx*i));b=int(round(y+hy*i));m[(a,b)]='w' if i>r+1 else 'b';m[(a+1,b)]='W' if i>r+1 else 'b'
  return m
def ledger(x,y,fl=False):
  rows=["LLLLLLLLl","LooooooLl","LOOOOOoLl","LooooooLl","LOOOOOoLl","LooooooLl","LOOOOOoLl","LLLLLLLLl","lllllllll"]
  return grid(rows,x,y,fl)
def quill(x,y,fl=False):
  rows=["....HH","...HHh","..HHh.","..Hh..",".Hh...",".h....","k.....","k....."]
  return grid(rows,x,y,fl)
def torso(cx,top,rim,hw=17,dark=False):
  """shoulders and coat from the neck (top) down to the rim row, behind the jar"""
  c=('X','x','x','m') if dark else ('1','2','3','4')
  m={}
  for y in range(top,rim+1):
    t=(y-top)
    w=min(hw,6+t*2) if t<6 else hw
    for x in range(cx-w,cx+w+1):
      dx=(x-cx)/max(w,1)
      col=c[1] if dx<-.55 else c[0] if dx<-.2 else c[1] if dx<.45 else c[2]
      if abs(x-cx)>=w-1:col=c[3] if x>cx else c[2]
      m[(x,y)]=col
  # shirt V and lapels
  for y in range(top,rim+1):
    v=max(0,6-(y-top)//2) if y-top<12 else 0
    v=max(1,7-int((y-top)*.45))
    for x in range(cx-v,cx+v+1):m[(x,y)]='5' if x<=cx else '6'
    for k in(1,2,3):
      m[(cx-v-k,y)]=(c[0] if k==1 else c[1]) ;m[(cx+v+k,y)]=(c[2] if k==1 else c[3])
  return m
def cravat(cx,y,p2=False):
  rows=[".7777778.","778777788",".7787788.","..7778...","..77888..",".777788..","..7988...","...98...."]
  return grid(rows,cx-4,y)
def collar(cx,y):
  rows=["55.....66","555...666",".55...66."]
  return grid(rows,cx-4,y)
