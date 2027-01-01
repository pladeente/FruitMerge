"""Drawing kit for the new items: the game's NBK (boss-maestro.js) in Python. One pixel = one cell.
A Grid is w by h with its anchor (foot) at cell ox,oy; cell (i,j) covers i..i+1, j..j+1, y goes down, so the foot row is j=-1.
part() draws one whole part and puts the dark line round it, over older parts too. shade() picks a flat band of a ramp."""
import math
from PIL import Image
OUT='#2a1a3a'
C=dict(brass=['#6a3018','#a85a12','#e09600','#ffd43b','#fff3a0'],wood=['#40242c','#6e4420','#a9713a','#dca064','#f6cf92'],
 steel=['#2f3a58','#4d6282','#8fa3bd','#d2dcea','#ffffff'],plum=['#24123c','#41247c','#6b3fb0','#9a6ede','#c9a8ff'],stone=['#2e2540','#4a3f66','#71648c','#a297b8','#d6cee4'],
 red=['#6a1236','#a3202c','#e63946','#ff7a55','#ffc9a8'],org=['#a03a10','#d85a08','#fb8500','#ffb03a','#ffe08a'],cream=['#c9a878','#ecd0a6','#fff2d8','#ffffff'],
 teal=['#0f4a50','#1d7d74','#35c2b4','#86e3d6','#d6fff4'],blue=['#1a2c58','#234a86','#1f7fb0','#4cc9f0','#c8f4ff'],grn=['#133a3c','#1d5a38','#38862a','#7bc950','#b8ec6e'],
 dark=['#120a1f','#1c1030','#2a1a3a','#3c2850'],ash=['#3a3040','#5a4f5e','#857a86','#b3a9b0','#ddd5d6'],dirt=['#40242c','#5e3626','#855230','#b07a48','#d6a870'],
 pin=['#a78fb0','#cfc0d8','#f0e8f4','#ffffff'],frame=['#8a5a4c','#bd8768','#e3b48e','#f6dcc0','#fff3e6'])
def hx(h):return tuple(int(h[i:i+2],16) for i in(1,3,5))+(255,)
class Grid:
    def __init__(s,w,h,ox=None,oy=None):
        s.w,s.h=w,h;s.ox=w//2 if ox is None else ox;s.oy=h if oy is None else oy;s.c={};s.id={};s.n=0;s.cur=0;s.out=0
    def put(s,i,j,col):
        if not col:return
        i,j=math.floor(i),math.floor(j);x,y=i+s.ox,j+s.oy
        if not(0<=x<s.w and 0<=y<s.h):s.out+=1;return
        s.c[x,y]=col;s.id[x,y]=s.cur
    def get(s,i,j):return s.c.get((math.floor(i)+s.ox,math.floor(j)+s.oy))
    def erase(s,f):
        for (x,y) in list(s.c):
            if f(x-s.ox,y-s.oy):del s.c[x,y];del s.id[x,y]
    def px(s,rows,i,j,pal):
        for b,r in enumerate(rows):
            for a,ch in enumerate(r):
                if ch!='.':s.put(i+a,j+b,pal[ch])
    def img(s):
        o=Image.new('RGBA',(s.w,s.h))
        for (x,y),v in s.c.items():o.putpixel((x,y),hx(v))
        return o
def part(G,fn,ol=OUT,soft=0,clip=None):
    """soft: the line only on empty cells. clip(i,j): cells that may be drawn on"""
    G.n+=1;me=G.n;old=(dict(G.c),dict(G.id)) if clip else None;G.cur=me;fn();G.cur=0
    if clip:
        for q in [q for q,v in G.id.items() if v==me and not clip(q[0]-G.ox,q[1]-G.oy)]:
            if q in old[0]:G.c[q]=old[0][q];G.id[q]=old[1][q]
            else:del G.c[q];del G.id[q]
    if not ol:return
    for (x,y) in [q for q,v in G.id.items() if v==me]:
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            q=(x+a,y+b)
            if not(0<=q[0]<G.w and 0<=q[1]<G.h):
                continue
            if clip and not clip(q[0]-G.ox,q[1]-G.oy):continue
            k=G.id.get(q)
            if k in(me,-1) or (soft and q in G.c):continue
            G.c[q]=ol;G.id[q]=-1
def _f(f,*a):return f(*a) if callable(f) else f
def ell(G,cx,cy,rx,ry,f):
    for j in range(math.floor(cy-ry-1),math.ceil(cy+ry+1)+1):
        for i in range(math.floor(cx-rx-1),math.ceil(cx+rx+1)+1):
            u,v=(i+.5-cx)/rx,(j+.5-cy)/ry;d=u*u+v*v
            if d<=1:G.put(i,j,_f(f,i,j,u,v,math.sqrt(1-d)))
def rect(G,x,y,w,h,f):
    for b in range(h):
        for a in range(w):G.put(x+a,y+b,_f(f,a,b,w,h))
def poly(G,P,f):
    X=[p[0] for p in P];Y=[p[1] for p in P];i0,i1,j0,j1=min(X),max(X),min(Y),max(Y)
    for j in range(math.floor(j0),math.ceil(j1)+1):
        yc=j+.5;xs=[]
        for k in range(len(P)):
            (a,b),(c,d)=P[k],P[(k+1)%len(P)]
            if (b<=yc)!=(d<=yc):xs.append(a+(yc-b)/(d-b)*(c-a))
        xs.sort()
        for k in range(0,len(xs)-1,2):
            for i in range(math.ceil(xs[k]-.5),math.floor(xs[k+1]-.5)+1):G.put(i,j,_f(f,i,j,(i+.5-i0)/max(1,i1-i0),(yc-j0)/max(1,j1-j0)))
def cap(G,x0,y0,r0,x1,y1,r1,f):
    dx,dy=x1-x0,y1-y0;L=dx*dx+dy*dy or 1e-6;R=max(r0,r1)
    for j in range(math.floor(min(y0,y1)-R-1),math.ceil(max(y0,y1)+R+1)+1):
        for i in range(math.floor(min(x0,x1)-R-1),math.ceil(max(x0,x1)+R+1)+1):
            px,py=i+.5-x0,j+.5-y0;s=max(0,min(1,(px*dx+py*dy)/L));qx,qy=px-s*dx,py-s*dy;r=r0+(r1-r0)*s;d=math.hypot(qx,qy)
            if d<=r:G.put(i,j,_f(f,i,j,s,(qx*dy-qy*dx)/math.sqrt(L)/max(.01,r),d/max(.01,r)))
def chain(G,P,f):
    for a,b in zip(P,P[1:]):cap(G,*a,*b,f)
def line(G,x0,y0,x1,y1,f):
    x0,y0,x1,y1=map(round,(x0,y0,x1,y1));dx,dy=abs(x1-x0),-abs(y1-y0);sx=1 if x0<x1 else -1;sy=1 if y0<y1 else -1;e=dx+dy;k=0
    while 1:
        G.put(x0,y0,_f(f,x0,y0,k));k+=1
        if (x0,y0)==(x1,y1):break
        q=2*e
        if q>=dy:e+=dy;x0+=sx
        if q<=dx:e+=dx;y0+=sy
def shade(R,v):return R[max(0,min(len(R)-1,int(max(0,min(.999,v))*len(R))))]
def lit(u,v,w,amb=.16):return max(0,min(1,amb+(1-amb)*((-.5*u-.62*v+.6*w)*.75+.38)))
def S(R,a=.16):return lambda i,j,u,v,w:shade(R,lit(u,v,w,a))
def limb(G,x0,y0,r0,x1,y1,r1,R,b=0):
    """a round post lit from the upper left whatever way it points"""
    d=math.hypot(x1-x0,y1-y0) or 1;k=((y1-y0)*-.55+(x1-x0)*.68)/d;cap(G,x0,y0,r0,x1,y1,r1,lambda i,j,s,n,q:shade(R,b+.5+.62*k*n+.2*(1-q)))
def T(P,a,x=0,y=0,k=1):
    c,s=math.cos(a),math.sin(a);return [(x+k*(u*c-v*s),y+k*(u*s+v*c)) for u,v in P]
GREY=['#404040','#707070','#a0a0a0','#d0d0d0','#ffffff']   # "in grey": the game gives it the colour of the fruit
def tint(im,col):
    """what the game does with a grey part: the grey times the colour, the dark line stays"""
    r,g,b,_=hx(col);o=im.copy();px=o.load()
    for x in range(o.size[0]):
        for y in range(o.size[1]):
            p=px[x,y]
            if p[3] and p[0]==p[1]==p[2]:v=p[0];px[x,y]=tuple(min(255,int(c*v/190) if v<190 else int(c+(255-c)*(v-190)/90)) for c in(r,g,b))+(255,)
    return o
def pipe(G,P,R,f=None,hi=.5):
    """a bent round tube through points (x,y,r), lit from the upper left all along. f(t,l,d,i,j,base) may change a cell: t along it 0..1, l how lit, d how far from its middle"""
    S_=[];L=0
    for a,b in zip(P,P[1:]):
        l=math.hypot(b[0]-a[0],b[1]-a[1]);S_.append((a,b,L,l));L+=l
    X=[p[0] for p in P];Y=[p[1] for p in P];M=max(p[2] for p in P)+1
    for j in range(math.floor(min(Y)-M),math.ceil(max(Y)+M)):
        for i in range(math.floor(min(X)-M),math.ceil(max(X)+M)):
            best=None
            for a,b,l0,l in S_:
                dx,dy=b[0]-a[0],b[1]-a[1];t=max(0,min(1,((i+.5-a[0])*dx+(j+.5-a[1])*dy)/(l*l or 1)))
                qx,qy=i+.5-a[0]-t*dx,j+.5-a[1]-t*dy;r=a[2]+(b[2]-a[2])*t;d=math.hypot(qx,qy)/max(.01,r)
                if d<=1 and (best is None or d<best[0]):best=(d,(l0+t*l)/(L or 1),-(qx*.6+qy*.72)/max(.01,r))
            if best:
                d,t,l=best;c=shade(R,hi+.52*l);G.put(i,j,f(t,l,d,i,j,c) if f else c)
def hs(a,b=0):
    h=math.sin(a*127.1+b*311.7)*43758.5453;return h-math.floor(h)
def solid(G,fn):
    """a part without nubs: cells that hang on by one side only are left out before the line goes round"""
    def f():
        me=G.cur;old=(dict(G.c),dict(G.id));fn()
        for _ in(0,1):
            for (x,y) in [q for q,v in G.id.items() if v==me]:
                if sum(G.id.get((x+a,y+b))==me for a,b in((1,0),(-1,0),(0,1),(0,-1)))<2:
                    if (x,y) in old[0]:G.c[x,y]=old[0][x,y];G.id[x,y]=old[1][x,y]
                    else:del G.c[x,y];del G.id[x,y]
    part(G,f)
def turned(G,cx,cy,a,box,f):
    """a shape given by f(u,v) in its own cells (colour or None), turned by a round its own 0,0 at cx,cy. Every cell of the picture is asked for, so nothing tears"""
    ca,sa=math.cos(a),math.sin(a);R=max(abs(q) for q in box)*1.5+2
    for j in range(math.floor(cy-R),math.ceil(cy+R)):
        for i in range(math.floor(cx-R),math.ceil(cx+R)):
            x,y=i+.5-cx,j+.5-cy;u,v=x*ca+y*sa,-x*sa+y*ca
            if box[0]<=u<box[2] and box[1]<=v<box[3]:
                c=f(u,v)
                if c:G.put(i,j,c)
