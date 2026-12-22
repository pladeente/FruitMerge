"""Pixel kit for the Overripe fruit skins (a copy of fruit-skins/src/kit.py; the Watermelon here is the approved new one). Every shape is tested at the pixel centre, so everything is on one grid.
The silhouette of each size is Dee's own (the alpha of fruits.png); colours, bodies and faces are drawn here."""
import math,sys,os
from PIL import Image
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../fruits.png') # the game's own strip
AR=[12,16,20,24,28,34,38,44,46,52,60,60]
NM=['Cherry','Strawberry','Grape','Lemon','Orange','Apple','Pear','Pineapple','Peach','Rockmelon','Watermelon','Rock']
_im=Image.open(SRC).convert('RGBA')
ORIG=[];_o=0
for _w in AR: ORIG.append(_im.crop((_o,0,_o+_w,_w)));_o+=_w
_mw=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../fruit-skins/fruits-melon.png')).convert('RGBA')
ORIG[10]=_mw.crop((314,0,374,60)) # Dee's approved new watermelon
def hx(c): c=c.lstrip('#');return tuple(int(c[i:i+2],16) for i in (0,2,4))+(int(c[6:8],16) if len(c)>6 else 255,) # an eight digit colour is see-through
def grid(x0,y0,x1,y1):
    for y in range(int(math.floor(y0)),int(math.ceil(y1))+1):
        for x in range(int(math.floor(x0)),int(math.ceil(x1))+1): yield x,y
def ell(cx,cy,rx,ry=None,a=0):
    ry=rx if ry is None else ry;t=math.radians(a);C,Sn=math.cos(t),math.sin(t);R=max(rx,ry)+1;o=set()
    for x,y in grid(cx-R,cy-R,cx+R,cy+R):
        dx,dy=x+.5-cx,y+.5-cy;u,v=dx*C+dy*Sn,-dx*Sn+dy*C
        if (u/rx)**2+(v/ry)**2<=1:o.add((x,y))
    return o
def poly(p):
    xs=[a for a,_ in p];ys=[b for _,b in p];o=set();n=len(p)
    for x,y in grid(min(xs),min(ys),max(xs),max(ys)):
        X,Y=x+.5,y+.5;k=False
        for i in range(n):
            x1,y1=p[i];x2,y2=p[(i+1)%n]
            if (y1>Y)!=(y2>Y) and X<(x2-x1)*(Y-y1)/(y2-y1)+x1:k=not k
        if k:o.add((x,y))
    return o
def bz(*p,n=40):
    o=[]
    for i in range(n+1):
        t=i/n;q=list(p)
        while len(q)>1:q=[(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for a,b in zip(q,q[1:])]
        o.append(q[0])
    return o
def path(p):
    """1 px line through points, no doubled corners"""
    o=[]
    for (x1,y1),(x2,y2) in zip(p,p[1:]):
        n=max(1,int(max(abs(x2-x1),abs(y2-y1))*3))
        for i in range(n+1):
            q=(math.floor(x1+(x2-x1)*i/n),math.floor(y1+(y2-y1)*i/n))
            if not o or o[-1]!=q:o.append(q)
    k=1
    while k<len(o)-1:
        a,b,c=o[k-1],o[k],o[k+1]
        if (a[0]==b[0] or a[1]==b[1]) and (c[0]==b[0] or c[1]==b[1]) and a[0]!=c[0] and a[1]!=c[1]:o.pop(k)
        else:k+=1
    return set(o)
def line(p,th=1):
    if th==1:return path(p)
    o=set()
    for i in range(len(p)-1):
        (x1,y1),(x2,y2)=p[i],p[i+1];n=max(1,int(math.hypot(x2-x1,y2-y1)*2))
        for k in range(n+1):o|=ell(x1+(x2-x1)*k/n,y1+(y2-y1)*k/n,th/2)
    return o
def taper(p,w0,w1,wm=None):
    o=set();n=len(p)
    for i,(x,y) in enumerate(p):
        t=i/(n-1);w=(w0+(w1-w0)*t) if wm is None else (w0*(1-2*t)+wm*2*t if t<.5 else wm*(2-2*t)+w1*(2*t-1))
        o|=ell(x,y,max(.55,w/2))
    return o
N4=((1,0),(-1,0),(0,1),(0,-1));N8=N4+((1,1),(1,-1),(-1,1),(-1,-1))
def grow(a,nb=N4):
    o=set(a)
    for x,y in a:
        for i,j in nb:o.add((x+i,y+j))
    return o
def shrink(a,nb=N4): return {(x,y) for x,y in a if all((x+i,y+j) in a for i,j in nb)}
def rot(p,c,a):
    t=math.radians(a);C,Sn=math.cos(t),math.sin(t)
    return [(c[0]+(x-c[0])*C-(y-c[1])*Sn,c[1]+(x-c[0])*Sn+(y-c[1])*C) for x,y in p]
class S:
    def __init__(s,l):
        s.l=l;s.w=w=AR[l];s.c=w/2;a=ORIG[l].load()
        s.m={(x,y) for x in range(w) for y in range(w) if a[x,y][3]>0}
        if l==5:s.m={(x,y) for x,y in s.m if math.hypot(x+.5-17,y+.5-17)<17.2 }
        s.rim={(x,y) for x,y in s.m if any((x+i,y+j) not in s.m for i,j in N4)}
        s.n=s.m-s.rim;s.p={}
    def d(s,x,y,cx=None,cy=None): return math.hypot(x+.5-(s.c if cx is None else cx),y+.5-(s.c if cy is None else cy))
    def put(s,a,col,clip=1):
        for q in a:
            if clip==0 or q in (s.m if clip==2 else s.n):
                if 0<=q[0]<s.w and 0<=q[1]<s.w:s.p[q]=col
        return a
    def ball(s,a,ramp,t=(.86,.52,.12),dw=.05,L=(-.5,-.62,.6),c=None,r=None):
        """ramp light to dark; t = the light levels where it steps down; dw = half width of the checker band"""
        cx,cy=c or (s.c,s.c);r=r or s.c;k=math.sqrt(sum(v*v for v in L));L=[v/k for v in L]
        for x,y in a:
            nx,ny=(x+.5-cx)/r,(y+.5-cy)/r;z=math.sqrt(max(0,1-nx*nx-ny*ny));v=nx*L[0]+ny*L[1]+z*L[2];i=0
            for q in t:
                if v<q-dw or (v<q+dw and (x+y)&1):i+=1
            s.put([(x,y)],ramp[min(i,len(ramp)-1)])
        return a
    def dith(s,a,col,odd=0): return s.put({q for q in a if (q[0]+q[1])&1==odd},col)
    def bev(s,a,hi=None,lo=None,clip=1):
        for x,y in a:
            if lo and ((x+1,y) not in a or (x,y+1) not in a):s.put([(x,y)],lo,clip)
            elif hi and ((x-1,y) not in a or (x,y-1) not in a):s.put([(x,y)],hi,clip)
        return a
    def ol(s,a,col,nb=N4,clip=1): return s.put(grow(a,nb)-set(a),col,clip)
    def st(s,x,y,rows,pal,clip=1):
        if isinstance(rows,str):rows=rows.split('/')
        for j,r in enumerate(rows):
            for i,ch in enumerate(r):
                if ch in pal:s.put([(x+i,y+j)],pal[ch],clip)
    def out(s,col,lit=None,dk=None):
        """the 1 px outline; lit = colour on the upper left, dk = on the lower right"""
        for x,y in s.rim:
            v=(x+.5-s.c)+(y+.5-s.c);s.p[(x,y)]=lit if lit and v<-s.w*.42 else dk if dk and v>s.w*.42 else col
    def ext(s,a,col,ol=None):
        """a piece that sticks out past the silhouette"""
        s.put(a,col,0)
        if ol:s.put({q for q in grow(a)-set(a) if q not in s.n},ol,0)
        return a
    def seal(s,K):
        """close the outline: any pale pixel facing open air gets a dark neighbour"""
        f=lambda c:(lambda p:.299*p[0]+.587*p[1]+.114*p[2])(hx(c))
        for q in [q for q,c in s.p.items() if f(c)>125]:
            for i,j in N4:
                n=(q[0]+i,q[1]+j)
                if n not in s.p and 0<=n[0]<s.w and 0<=n[1]<s.w:s.p[n]=K
        return s
    def img(s):
        im=Image.new('RGBA',(s.w,s.w));p=im.load()
        for (x,y),c in s.p.items():
            if 0<=x<s.w and 0<=y<s.w:p[x,y]=hx(c)
        return im
def raw(l,rows,pal):
    """a sprite written out by hand, one letter a pixel"""
    rows=[r for r in rows.strip().split('\n')];w=AR[l];assert len(rows)==w,(l,len(rows));im=Image.new('RGBA',(w,w));p=im.load()
    for y,r in enumerate(rows):
        assert len(r)==w,(l,y,len(r),r)
        for x,ch in enumerate(r):
            if ch!='.':p[x,y]=hx(pal[ch])
    return im
def sheet(ims,k,fn,cmp=True,bg=(241,228,200,255),cols=4):
    """contact sheet, each new sprite with Dee's original small beside it"""
    cell=[];
    for l,im in ims:
        W=im.width*k;c=Image.new('RGBA',(W+(im.width*3+8 if cmp else 0),W),(0,0,0,0));c.alpha_composite(im.resize((W,W),0))
        if cmp:
            o=ORIG[l].resize((im.width*3,)*2,0);c.alpha_composite(o,(W+8,0));c.alpha_composite(im.resize((im.width*3,)*2,0),(W+8,im.width*3+6)) if W>im.width*6+6 else None
        cell.append(c)
    rows=[cell[i:i+cols] for i in range(0,len(cell),cols)];W=max(sum(c.width+16 for c in r) for r in rows)+16;H=sum(max(c.height for c in r)+16 for r in rows)+16
    o=Image.new('RGBA',(W,H),bg);y=16
    for r in rows:
        x=16
        for c in r:o.alpha_composite(c,(x,y));x+=c.width+16
        y+=max(c.height for c in r)+16
    o.save(fn);return o.size
def build(mod,which=None):
    return [(l,mod.F[l]()) for l in (which if which is not None else range(11))]
def strip(ims):
    o=Image.new('RGBA',(434,60));x=0
    d=dict(ims)
    for l,w in enumerate(AR):o.paste(d.get(l,ORIG[l]),(x,0));x+=w
    return o
def lid(s,x,y,w,ramp,K,crease,h=6,sag=4,fl=1):
    """a shut, painted eye: the domed lid in three shades that follow the lash line, a crease over it, a thick winged lash line, lashes fanning out. fl=-1 puts the wing on the left"""
    X=(lambda v:x+v) if fl>0 else (lambda v:x+w-v)
    up=lambda t:y-h*(1-(2*t-1)**2)**.6*(1 if t>.5 else .95);dn=lambda t:y+sag*(1-(2*t-1)**2)-t*1.6
    L=set()
    for i in range(int(w*4)+1):
        t=i/(w*4);px=X(t*w);a,b=up(t),dn(t);j=a
        while j<=b:
            q=(math.floor(px),math.floor(j));L.add(q);v=(j-a)/max(.1,b-a);k=v*3;m=int(k);
            if k-m>.6 and (q[0]+q[1])&1:m+=1
            s.put([q],ramp[min(2,m)]);j+=.5
    cr=set(path([(X(t/20*w),up(t/20)-1) for t in range(1,20)]));s.put(cr-L,crease)
    pt=[(X(t/24*w),dn(t/24)) for t in range(25)];n=len(pt)
    s.put(taper(pt,1.5,2,2.6),K);ex,ey=pt[-1]
    s.put(taper(bz((ex,ey),(ex+2*fl,ey-.6),(ex+3.4*fl,ey-3)),2,.8),K)
    for t,dx,dy in((.1,-1.6,2.2),(.34,-.9,3.2),(.6,.6,3.4),(.84,2,2.8)):
        px,py=X(t*w),dn(t)+.8;s.put(path([(px,py),(px+dx*fl,py+dy)]),K)
    return L
