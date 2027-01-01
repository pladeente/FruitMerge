"""Batch 2: Snow Globe, Freeze Frame, Claw Machine, U-Bend, Leaf Blower, Dehydrator. Every frame is drawn from its pose."""
import math
from kit import *
P={}
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];P[id,part_]=dict(f=[x.img() for x in frames],loop=loop,foot=foot or [g.ox,g.oy-1],fps=fps)
B,W_,ST,RD,CR,OR=C['brass'],C['wood'],C['steel'],C['red'],C['cream'],C['org'];pi=math.pi
ICE=['#4a7fb0','#8fc4e8','#c8ecff','#eefaff','#ffffff'];BK=['#1c1030','#2f2a4a','#4a4668','#6f6c90','#a8a6c4'];GR=C['grn']
def row(R,hi=.95,k=.72,c=.1):return lambda i,j,w,h:shade(R,hi-k*i/w-c*j)
def rot(P_,a,x=0,y=0):return T(P_,a,x,y)
# ---------------------------------------------------------------- 2.1 snow globe
FLK=dict(   # five flakes, four drawn frames each: a full face, turned, thin, turned the other way
 flake1=[['.w.','www','.b.'],['ww','wb'],['.w','wb'],['ww','bw']],
 flake2=[['.w.','wwb','.b.'],['.ww','wwb','bb.'],['.w.','ww.','.wb'],['ww.','wwb','.bb']],
 flake3=[['www','www','wbb'],['.ww','www','wb.'],['ww','ww','wb'],['ww.','www','.bb']],
 flake4=[['..w..','.www.','wwwwb','.wbb.','..b..'],['.ww..','wwww.','.wwwb','..bb.'],['.ww','www','wwb','bb.'],['..ww.','.wwww','wwwb.','.bb..']],
 flake5=[['..w..','wwwww','.www.','wwwwb','..b..'],['.ww..','.wwww','wwww.','.wwwb','..bb.'],['.w.','www','www','wwb','.b.'],['..ww.','wwww.','.wwww','wwwb.','.bb..']])
for id,F_ in FLK.items():
    L=[]
    for r in F_:
        G=Grid(11,11,5,5);w=len(r[0]);h=len(r);part(G,lambda:G.px(r,-(w//2),-(h//2),dict(w='#ffffff',b=ICE[1])));L.append(G)
    add('globe',id,L,True,[5,5])
def stand(o=0,hop=0):
    """the wooden foot under the jar; the jar's floor lies on the anchor row. o = how far the two clamps are open, 0 shut to 1"""
    G=Grid(138,30,69,12)   # y 0 is the top of the wood, the clamps reach up 5 cells past the floor of the jar
    # clamps first: a brass hook on a pin at each end
    for s in(-1,1):
        a=s*o*1.05;c=rot([(0,0),(0,-7),(-s*1.2,-9),(-s*5,-9)],a,s*54,3)
        part(G,lambda:pipe(G,[(x,y,1.7) for x,y in c],B))
    def lay(y,h,w,R,hi=.96):part(G,lambda:rect(G,-w,y,2*w,h,lambda i,j,ww,hh:shade(R,hi-.3*i/ww-.17*j+(.05 if hs(i//7,y+j)>.72 else 0))))
    lay(1,4,57,W_);lay(5,3,50,W_,.72);lay(8,4,59,W_)
    for s in(-1,1):part(G,lambda:ell(G,s*54,3,1.6,1.6,S(B,.25)))
    # the plate, blank, a screw at each end
    part(G,lambda:rect(G,-14,2,28,8,lambda i,j,w,h:B[4] if j==0 or i==0 else B[1] if j==h-1 or i==w-1 else B[3] if i+j*2<30 else B[2]))
    for x in(-12,11):G.put(x,6,B[0])
    return G
add('globe','stand',[stand()],False,[69,12])
add('globe','open',[stand(o) for o in(-.12,.3,.75,1.12,.95,1)],False,[69,12])
add('globe','grip',[stand(o) for o in(1.08,.7,.2,-.14,.06,0)],False,[69,12])
# ---------------------------------------------------------------- 2.2 freeze frame
WH=['#8fa3bd','#c3cfe0','#e6edf7','#ffffff']
def corner(k):
    """one corner of a white photo frame, 18 by 18, its outer corner at the anchor. 0 upper left, 1 upper right, 2 lower left, 3 lower right; frost on it, drawn for that corner"""
    sx=1 if k%2==0 else -1;sy=1 if k<2 else -1;G=Grid(20,24,1 if sx>0 else 19,1 if sy>0 else 23)
    X=lambda x:x if sx>0 else -1-x
    Y=lambda y:y if sy>0 else -1-y
    def L():
        for a in range(18 - 2):
            for b_ in range(16):
                if a<6 or b_<6:
                    # the face is white, the light edge outside at the upper left, the shade where the light does not reach
                    i,j=X(a+1),Y(b_+1);out=min(a,b_)==0;inn=(a==5 and b_>=5) or (b_==5 and a>=5)
                    lo=(sx<0 and a==0) or (sy<0 and b_==0);li=(a==5 and b_>=5 and sx>0) or (b_==5 and a>=5 and sy>0)
                    c=WH[1] if lo or li else WH[3]
                    if (a==b_ and a<6):c=WH[2]
                    if a==14+1 and b_>0 or b_==14+1 and a>0:c=WH[2]
                    G.put(i,j,c)
    part(G,L)
    # frost: icicles under the upper pair, a cap of snow on the lower pair
    if sy>0:
        for x,l in((9,7),(14,4)):
            def ic():
                for j in range(l):
                    w=(3 if j<l*.3 else 2 if j<l*.7 else 1) if x<12 else 1
                    for i in range(w):G.put(X(x+i),7+j,(ICE[4],ICE[3],ICE[1])[i if sx>0 else w-1-i] if w>1 else ICE[3])
            part(G,ic)
    else:
        def sn():
            for a in range(7,16):
                h=[1,2,2,3,2,3,3,2,1][a-7]
                for j in range(h):G.put(X(a),-8-j,ICE[4] if j>=h-1 else ICE[3])
        part(G,sn)
    return G
for k,n in enumerate(('tl','tr','bl','br')):
    g=corner(k);add('freeze2','corner'+n,[g],False,[g.ox if k%2==0 else g.ox-1,g.oy if k<2 else g.oy-1])
BL_=[['#241636','#33204c','#4a3168'],['#1c1030','#2a1a42','#3f2a5a']]
def shutter(R,tw):
    """six dark blades round a hole of R cells, turned by tw"""
    w,h=130,156;G=Grid(w,h,65,78);N=[(math.cos(tw+k*pi/3),math.sin(tw+k*pi/3)) for k in range(6)];I_={}
    for j in range(-78,78):
        for i in range(-65,65):
            d=[(i+.5)*c+(j+.5)*s-R for c,s in N];k=None
            for q in range(6):
                if d[q]>0 and d[(q+1)%6]<=0:k=q
            if k is None and max(d)>0:k=max(range(6),key=lambda q:d[q])
            if k is not None:I_[i,j]=(k,d[k])
    for (i,j),(k,d) in I_.items():
        edge=any(I_.get((i+a,j+b_),(k if abs(i+a+.5)>65 or abs(j+b_+.5)>78 else -1,0))[0]!=k for a,b_ in((1,0),(0,1),(-1,0),(0,-1)))
        t=N[k][0]*-.5+N[k][1]*-.7   # which way the blade faces the light
        p=BL_[k%2];G.put(i,j,'#120a1f' if edge else p[2] if d<2.4 else p[1] if (d%26)<20 else p[0])
    return G
SH=[(66,.0),(46,.16),(22,.36),(3,.54),(0,.6),(20,.4),(48,.14),(72,0)]
add('freeze2','shutter',[shutter(r,t) for r,t in SH],False,[65,78])
def rec(on):
    G=Grid(11,11,5,5);part(G,lambda:ell(G,.5,.5,3.5,3.5,lambda i,j,u,v,w:(RD[3] if u+v<-.6 else RD[2] if u+v<.7 else RD[1]) if on else (RD[1] if u+v<.2 else RD[0])))
    if on:G.put(-1,-1,'#ffffff')
    return G
add('freeze2','rec',[rec(1),rec(0)],True,[5,5],2)
def ring(D,k):
    G=Grid(D+4,D+4,D//2+2,D//2+2);r=D/2-1.9;n={16:6,28:10,40:14}[D]
    for q in range(n):
        a=(q+k/4)*2*pi/n;x,y=math.cos(a)*r,math.sin(a)*r
        part(G,lambda:rect(G,round(x-1),round(y-1),2,2,lambda i,j,w,h:'#ffffff' if i+j<2 else ICE[2]))
    return G
for D in(16,28,40):add('freeze2','ring%d'%D,[ring(D,k) for k in range(4)],True,[D//2+2,D//2+2],8)
# ---------------------------------------------------------------- 2.3 claw machine
RB=['#4a0f2c','#8a1c34','#d83044','#ff6a55']
def hub(G,y=0):
    """the head of the claw, its top at y, where the cable goes in"""
    part(G,lambda:rect(G,-2,y+1,4,3,row(ST)))
    part(G,lambda:poly(G,[(-4,y+4),(4,y+4),(8,y+8),(8,y+10),(-8,y+10),(-8,y+8)],lambda i,j,u,v:shade(ST,.98-.8*u)))
    part(G,lambda:rect(G,-8,y+10,16,4,lambda i,j,w,h:RD[3] if i<3 else RD[2] if i<10 else RD[1] if i<14 else RD[0]))
    part(G,lambda:poly(G,[(-7,y+14),(7,y+14),(5,y+17),(-5,y+17)],lambda i,j,u,v:shade(ST,.8-.75*u)))
CY={16:29,32:37,50:46}   # how far under the top of the head the middle of the fruit hangs
def prong(G,D,o,s,sl=0,jt=0):
    """one side prong. o = how far open, sl = how far its tip has slid down the fruit, jt = a shake"""
    r=D/2;cy=CY[D];e=(s*(r+2.6+o*5+jt*.5),cy-r*.34-o*3);k=(s*(r*.86+2.4+o*9),cy+r*.52-o*2+sl*.3);t=(s*(max(2.6,r*.4)+o*(r*.55+9)-0),cy+r*.95+1.8-o*1.5+sl)
    pipe(G,[],ST) if 0 else None
    part(G,lambda:pipe(G,[(s*6,15,1.9),(e[0],e[1],2)],ST))
    part(G,lambda:pipe(G,[(e[0],e[1],2),(k[0],k[1],2),(t[0],t[1],1.5)],ST))
    ux,uy=t[0]-k[0],t[1]-k[1];L=math.hypot(ux,uy);ux,uy=ux/L,uy/L
    part(G,lambda:pipe(G,[(t[0]-ux*2.2,t[1]-uy*2.2,1.9),(t[0]+ux*1.2,t[1]+uy*1.2,1.7)],RB))
    part(G,lambda:ell(G,e[0],e[1],1.6,1.6,S(B,.3)))
def front(G,D,o,sl=0,jt=0):
    """the prong nearest to us: short, so that it holds the fruit by its top and leaves the face free"""
    r=D/2;cy=CY[D];y1=cy-r*.62-o*1.5;y2=cy-r*(.3 if D>16 else .22)+o*2.5+sl
    part(G,lambda:pipe(G,[(0,15.5,2),(0,max(18.5,y1),2),(jt,y2,1.7)],ST))
    part(G,lambda:pipe(G,[(jt,y2-1,2),(jt,y2+1.2,1.8)],RB))
    part(G,lambda:ell(G,0,16,1.6,1.6,S(B,.3)))
def claw(D,o,fr,sl=0,jt=0):
    G=Grid(2*round(D/2+18)+4,CY[D]+D//2+14,None,1)
    if fr:front(G,D,o,sl,jt)
    else:
        for s in(-1,1):prong(G,D,o,s,sl,jt*s if jt else 0)
        hub(G)
    return G
SL=[(0,1,1),(.04,2,-1),(.1,3,1),(.2,4.2,-1),(.38,5,1),(.7,4,0)]
for D in(16,32,50):
    for fr,nm in((0,'claw'),(1,'front')):
        g=[claw(D,o,fr) for o in(1,.62,.28,0)];add('claw',nm+str(D),g,False,[g[0].ox,1])
        g=[claw(D,o,fr,s*(D/32)**.5,j) for o,s,j in SL];add('claw',('slip' if not fr else 'frontslip')+str(D),g,False,[g[0].ox,1])
def cable():
    G=Grid(6,8,3,0)
    for j in range(8):
        for i in range(-1,1):G.put(i,j,ST[3] if (j+i)%4==0 else ST[2] if (j+i)%4==1 else ST[1])
        G.put(-2,j,OUT);G.put(1,j,OUT)
    return G
add('claw','cable',[cable()],False,[3,0])
def rail():
    G=Grid(16,8,0,0)
    for i in range(16):
        for j,c in((1,OUT),(2,ST[3]),(3,ST[2]),(4,ST[1]),(5,OUT)):G.put(i,j,c)
    for i in(3,11):G.put(i,3,ST[0]);G.put(i+1,2,ST[4])
    return G
add('claw','rail',[rail()],False,[0,0])
def trolley(k):
    """runs under and over the rail (the rail's top is the anchor row); its wheels turn, the cable leaves at the bottom"""
    G=Grid(30,24,15,7)
    for x in(-7,7):
        part(G,lambda:ell(G,x,-1,3.4,3.4,S(BK,.1)));a=k*pi/8
        for q in range(2):
            c,s=math.cos(a+q*pi/2),math.sin(a+q*pi/2)
            for t in(-1.6,-.8,0,.8,1.6):G.put(x+c*t,-1+s*t,ST[3] if t<=0 else ST[2])
    part(G,lambda:poly(G,[(-11,4),(11,4),(11,9),(6,13),(-6,13),(-11,9)],lambda i,j,u,v:RD[3] if u<.12 or v<.12 else RD[2] if u<.7 else RD[1] if u<.92 else RD[0]))
    for x in(-7,7):part(G,lambda:rect(G,x-1,1,2,5,row(ST)))
    part(G,lambda:ell(G,0,8,2.6,2.6,S(B,.25)));G.put(-1+(k%2),7,B[0]);G.put(0-(k%2),8,B[0])
    part(G,lambda:rect(G,-2,13,4,2,row(ST)))
    return G
add('claw','trolley',[trolley(k) for k in range(4)],True,[15,7])
# ---------------------------------------------------------------- 2.4 U-bend
def mouth(R=16,h=9.5,bolt=1,lip=0,drip=None,plate=0,dx=0,drops=()):
    """a pipe's end seen from the front: a flange R across its middle, the hole h, six bolts. lip = how far the inner ring swells, plate = the seam of the shut cover still shows"""
    G=Grid(44,48,22,20)
    def fl(i,j,u,v,w):
        d=math.hypot(u,v);q=-.55*u-.66*v
        if d>.86:return shade(B,.56+.5*q)
        return shade(B,.6+.36*q)
    part(G,lambda:ell(G,0,0,R,R,fl))
    if h>1:
        rr=min(R-4.6,h+2.2+lip)
        part(G,lambda:ell(G,0,0,rr,rr,lambda i,j,u,v,w:shade(B,.5+.55*(-.55*u-.66*v)*(1 if math.hypot(u,v)>.78 or 1 else -1)+.06)))
        def hole(i,j,u,v,w):
            d=math.hypot(u+.12,v+.16);return '#40242c' if d>1.0 else '#2a1a3a' if d>.72 else '#1c1030' if d>.42 else '#120a1f'
        part(G,lambda:ell(G,0,0,h,h,hole))
    if 0:pass
    if bolt:
        for k in range(6):
            a=k*pi/3;x,y=math.cos(a)*(R-3),math.sin(a)*(R-3)
            part(G,lambda:ell(G,x,y,1.5,1.5,lambda i,j,u,v,w:ST[4] if u+v<-.3 else ST[2] if u+v<.5 else ST[1])) if R>11 else None
    if plate:
        for i in range(-int(R)+3,int(R)-3):G.put(i,0,B[1]);G.put(i,1,B[4])
        part(G,lambda:ell(G,0,.5,2,2,S(ST,.25)))
    if drip is not None:
        y,r=drip;part(G,lambda:(ell(G,.5,y,r,r,lambda i,j,u,v,w:ICE[4] if u+v<-.3 else C['blue'][3] if u+v<.6 else C['blue'][2]),G.put(0,y-r-.6,C['blue'][3])))
    for x,y,r in drops:part(G,lambda:ell(G,x,y,r,r,lambda i,j,u,v,w:ICE[4] if u+v<-.3 else C['blue'][3] if u+v<.6 else C['blue'][2]))
    return G
M=[22,20]
add('ubend','mouth',[mouth(16,8,drip=(9,1.4)),mouth(16,8,drip=(13.4,1.8))],True,M,2)
add('ubend','open',[mouth(9,0,0,plate=1),mouth(14,0,0,plate=1),mouth(17,0,1,plate=1),mouth(16,3.5,1),mouth(16,9.6,1),mouth(16,8)],False,M)
add('ubend','swallow',[mouth(16,10,1),mouth(16,4.6,1,4),mouth(15,6.4,1,1.4),mouth(16,8)],False,M)
add('ubend','spit',[mouth(15,5,1,3),mouth(17,10.4,1,drops=[(-9,-10,1.7),(10,-9,1.9),(11,8,1.6)]),mouth(16,9,1,drops=[(-16,-14,1.4),(17,-13,1.6),(16,15,1.3)]),mouth(16,8)],False,M)
def ub(l=None,sq=0,drop=None):
    """the U-shaped drain pipe on the rim. l = where the lump is, 0 the left end to 1 the right one"""
    G=Grid(42,40);A=[(-10,-17)]+[(-10,-12)]+[(-10*math.cos(t*pi/10),-11+6.5*math.sin(t*pi/10)) for t in range(0,11)]+[(10,-12),(10,-17)]
    L=[0]
    for p,q in zip(A,A[1:]):L.append(L[-1]+math.hypot(q[0]-p[0],q[1]-p[1]))
    Q=[]
    for k in range(41):
        t=k/40*L[-1];n=max(i for i in range(len(L)) if L[i]<=t+1e-9);n=min(n,len(A)-2);f=(t-L[n])/((L[n+1]-L[n]) or 1)
        x,y=A[n][0]+(A[n+1][0]-A[n][0])*f,A[n][1]+(A[n+1][1]-A[n][1])*f;u=max(0,min(1,(y+15)/4))   # no swelling up inside the ends
        r=3.5+(2.7*math.exp(-((k/40-l)/.095)**2)*u if l is not None else 0);Q.append((x,min(y,-1-r) if y>-9 else y,r))
    part(G,lambda:pipe(G,Q,B,hi=.53))
    # the nuts where the bend begins, steel, six-sided: three faces show
    for s in(-1,1):
        big=1 if l is not None and abs((.16 if s<0 else .84)-l)<.07 else 0
        part(G,lambda:rect(G,s*10-5-big,-15,10+2*big,4,lambda i,j,w,h:ST[3] if i<w*.28 else ST[2] if i<w*.72 else ST[1]));G.put(s*10-4-big,-15,'#ffffff')
    # the two open ends
    for s in(-1,1):
        w=5+(1 if sq==s else 0);y=-19
        part(G,lambda:rect(G,s*10-w,y,2*w,3,lambda i,j,W,h:B[4-min(1,j)] if i<W*.3 else B[3-min(1,j)] if i<W*.7 else B[2-min(1,j)]))
        part(G,lambda:ell(G,s*10,y+.2,w,2,lambda i,j,u,v,z:B[4] if u<0 else B[3]))
        ell(G,s*10,y+.2,w-1.5,1.3,lambda i,j,u,v,z:'#1c1030' if v>-.3 else '#40242c')
    if drop:
        for x,y,r in drop:part(G,lambda:ell(G,x,y,r,r,lambda i,j,u,v,w:ICE[4] if u+v<-.3 else C['blue'][3] if u+v<.6 else C['blue'][2]))
    return G
add('ubend','rest',[ub(),ub(drop=[(15,-9.4,1.2)]),ub(drop=[(15,-7.6,1.5)]),ub(drop=[(15.5,-2.6,1.2)])],True,None,3)
add('ubend','act',[ub(None,-1),ub(.2),ub(.34),ub(.5),ub(.66),ub(.8),ub(.92,1),ub(None,1,[(10,-25.5,2)]),ub(None,0,[(7,-30,1.5),(13,-29,1.5)]),ub()],False)
# ---------------------------------------------------------------- 2.5 leaf blower
OG=['#8a2c10','#c9500e','#fb8500','#ffb03a','#ffe08a'];BK2=['#1c1030','#3a3450','#5a5474','#8a86a4','#c0bcd4']
def blow(cord=0,dx=0,dy=0,wind=0,tilt=0,leaf=None,tg=0):
    """a leaf blower on its stand, nozzle to the right. cord = how far the pull cord is out, dx dy = its shake, wind = the puff at the nozzle"""
    G=Grid(80,38,36,38)
    # the stand: two bent steel feet, they do not move
    part(G,lambda:rect(G,-14,-3,22,2,lambda i,j,w,h:ST[3-j] if i<8 else ST[2-j]))
    X,Y=dx,dy
    # cord
    if cord:
        x1,y1=-15-cord+X*0,-12-cord*.35
        part(G,lambda:pipe(G,[(-11+X,-10+Y,.75),(x1,y1,.75)],[CR[1],CR[2]]));part(G,lambda:pipe(G,[(x1-.5,y1-2.4,1.3),(x1-.5,y1+2.4,1.3)],RD))
    # the nozzle: a tapered black tube with a flared end
    part(G,lambda:pipe(G,[(5+X,-8+Y,3.4),(13+X,-7.5+Y-tilt,2.6)],BK2))
    part(G,lambda:poly(G,[(12+X,-11+Y-tilt),(16+X,-12+Y-tilt),(16+X,-3+Y-tilt),(12+X,-4+Y-tilt)],lambda i,j,u,v:BK2[4] if v<.15 else BK2[3] if v<.4 else BK2[2] if v<.75 else BK2[1]))
    # the handle over the top
    part(G,lambda:pipe(G,[(-9+X,-13+Y,1.5),(-8+X,-17+Y,1.5),(-1+X,-17.4+Y,1.5),(3+X,-13+Y,1.5)],BK2))
    # the motor: a round orange drum and its front
    part(G,lambda:ell(G,-5+X,-10+Y,6.9,5.9,lambda i,j,u,v,w:shade(OG,.52-.36*u*.9-.42*v)))
    part(G,lambda:poly(G,[(-1+X,-14+Y),(5+X,-12+Y),(6+X,-5+Y),(0+X,-5+Y)],lambda i,j,u,v:OG[3] if v<.25 else OG[2] if v<.7 else OG[1]))
    # the starter: a black ring with its red button, where the cord goes in
    part(G,lambda:ell(G,-7+X,-9.5+Y,3.4,3.4,lambda i,j,u,v,w:BK2[3] if u+v<-.6 else BK2[2] if u+v<.5 else BK2[1]))
    part(G,lambda:ell(G,-7+X,-9.5+Y,1.2,1.2,RD[2]))
    if not cord:part(G,lambda:pipe(G,[(-13.4+X,-12+Y,1.1),(-13.4+X+tg,-8+Y,1.1)],RD))
    for x in(-11,2):part(G,lambda:poly(G,[(x-1,-6),(x+2,-6),(x+3,-2),(x-2,-2)],lambda i,j,u,v:ST[3] if u<.4 else ST[2] if u<.75 else ST[1]))
    for x,y in((-9,-14),(-8,-14)):G.put(x+X,y+Y,'#ffffff')
    if wind:
        for y,l,o in [[(-14,4,0),(-8,7,2),(-3,4,0)],[(-14,7,2),(-8,11,4),(-3,7,2)],[(-14,5,8),(-8,8,10),(-3,5,8)]][wind-1]:
            part(G,lambda:pipe(G,[(20+o,y,1),(20+o+l,y,.7)],['#ffffff'],lambda t,*_:'#ffffff' if t>.3 else ICE[1]))
    if leaf:lf(G,*leaf)
    return G
# leaves: an outline in cells round its middle, and its vein; turned and tumbled before it is drawn, never after
LV=dict(maple=([(0,-4),(1.1,-2),(3.4,-2.6),(2.5,-.4),(4,1),(1.6,1.4),(1,3),(0,2.4),(-1,3),(-1.6,1.4),(-4,1),(-2.5,-.4),(-3.4,-2.6),(-1.1,-2)],['#8a1c34','#d83044','#ff6a55']),
 oval=([(0,-3.6),(1.8,-1.8),(2.2,.4),(1.2,2.4),(0,3.4),(-1.2,2.4),(-2.2,.4),(-1.8,-1.8)],['#a85a12','#e09600','#ffd43b']),
 oak=([(0,-4),(1.6,-3),(1.2,-1.6),(2.7,-.9),(1.6,.4),(2.5,1.7),(.9,2.5),(0,3.6),(-.9,2.5),(-2.5,1.7),(-1.6,.4),(-2.7,-.9),(-1.2,-1.6),(-1.6,-3)],['#6e4420','#a9713a','#dca064']),
 fan=([(0,3.4),(-3.6,-.6),(-2.6,-2.6),(-.5,-2.3),(.5,-2.3),(2.6,-2.6),(3.6,-.6)],['#c9500e','#fb8500','#ffb03a']),
 long=([(0,-4.2),(1.1,-2),(1.4,.4),(.8,2.6),(0,4.2),(-.8,2.6),(-1.4,.4),(-1.1,-2)],['#4c5a1e','#84942c','#bcc83e']))
def lf(G,x,y,nm,a,fl=1.0):
    """leaf nm, its middle at x,y, turned by a, fl = how much of its face we see (negative: its back)"""
    O,R=LV[nm];t=lambda P_:rot([(u*fl,v) for u,v in P_],a,x,y)
    part(G,lambda:poly(G,t(O),lambda i,j,u,v:(R[1] if fl<0 else R[2]) if (i+.5-x)*-.5+(j+.5-y)*-.7>-.3 else (R[0] if fl<0 else R[1])))
    (x0,y0),(x1,y1)=t([(0,-1.4),(0,2)]);own=set(R)
    line(G,x0-.5,y0-.5,x1-.5,y1-.5,lambda i,j,k:R[0] if fl>0 and G.get(i,j) in own else R[2] if G.get(i,j) in own else None)
for k,nm in enumerate(LV):
    L=[]
    for a,fl in((.3,1),(1.25,.62),(2.5,-.9),(4.1,.5)):
        G=Grid(15,15,7,7);lf(G,.5,.5,nm,a,fl);L.append(G)
    add('blower','leaf%d'%(k+1),L,True,[7,7])
def gust(k):
    """two curled lines of wind and a straight one between, blowing to the right; the anchor is where they start"""
    G=Grid(48,46,2,23)
    def curl(x0,y,l,r,up,tl,hd):
        pts=[(x0+l*t/12,y) for t in range(13)]
        for t in range(1,25):
            a=pi/2*up-up*t*pi*1.55/24;q=r*(1-.35*max(0,t-8)/16);pts.append((x0+l+math.cos(a)*q,y-up*r+math.sin(a)*q))
        n=len(pts)-1;A=pts[round(tl*n):round(hd*n)+1];m=len(A)-1
        if m>0:part(G,lambda:pipe(G,[(x,y,.75+.45*min(1,i/3,(m-i)/3)) for i,(x,y) in enumerate(A)],['#ffffff'],lambda t,*_:'#ffffff' if t>.25 else ICE[1]))
    tl,hd=[(0,.3),(0,.62),(.1,1),(.34,1),(.58,1),(.8,1)][k]
    curl(1,-4.5,30,8,1,tl,hd);curl(7,5.5,24,7,-1,tl,hd)
    a,c=[(0,7),(1,14),(5,19),(11,22),(17,24),(22,25)][k];part(G,lambda:pipe(G,[(a+1,.5,.8),(c,.5,.8)],['#ffffff']))
    return G
add('blower','rest',[blow(),blow(tg=1),blow(),blow(tg=-1)],True,None,4)
add('blower','act',[blow(9),blow(13),blow(5),blow(0,1,0,0,1),blow(0,-1,-1,1,0,(28,-21,'oval',.4)),blow(0,0,0,2,1,(35,-25,'oval',1.8,.7)),blow(0,-1,0,3,0),blow(0,0,-1,1,1),blow(0,0,0,3),blow()],False)
add('blower','gust',[gust(k) for k in range(6)],False,[2,23])
# ---------------------------------------------------------------- 2.6 dehydrator
DW=['#8a8fa8','#b9bfd2','#dfe3ee','#f8f9ff','#ffffff'];GL=['#c9500e','#fb8500','#ffd43b']
def dry(glow=(0,0,0),lamp=0,air=None,hop=0,knob=0):
    """a round food dryer: a base with a dial, three trays, a flat lid with slots and a knob"""
    G=Grid(36,48)
    part(G,lambda:poly(G,[(-12,-7),(12,-7),(11,-1),(-11,-1)],lambda i,j,u,v:C['teal'][3] if i<-7 else C['teal'][2] if i<5 else C['teal'][1] if i<9 else C['teal'][0]))
    part(G,lambda:ell(G,0,-4,3,2.6,lambda i,j,u,v,w:DW[3] if u+v<.5 else DW[1]))
    for x,y in(((-1,-4),(-2,-5)),((-1,-4),(-1,-5),(-1,-6)),((0,-4),(0,-5),(0,-6)),((0,-4),(1,-5)))[min(3,int(knob*2))]:G.put(x,y,RD[2])
    part(G,lambda:rect(G,6,-5,2,2,(lambda i,j,w,h:'#ffd43b' if i+j==0 else '#fb8500') if lamp else RD[1]))
    for k in range(3):
        y=-12-k*5+ (-hop if k==2 else 0);g=glow[k]
        # the tray: a pale ring, a dark slot with slices in it
        part(G,lambda:rect(G,-12,y,24,4,lambda i,j,w,h:DW[3] if i<5 else DW[2] if i<16 else DW[1] if i<21 else DW[0]))
        def slot(i,j,w,h):
            x=i%6
            if 1<=x<=4 and not(j==0 and x in(1,4)):
                if g==2:return '#fff3a0' if j==0 else '#ffd43b'
                if g==1:return '#ffb03a' if j==0 else '#fb8500'
                return [RD[2],OR[3],GR[3]][(i//6+k)%3] if j else [RD[3],OR[4],GR[4]][(i//6+k)%3]
            return '#fb8500' if g==2 else '#c9500e' if g==1 else '#2a1a3a'
        rect(G,-9,y+1,18,2,slot)
    y=-22-hop
    def lid():
        for j,r in enumerate((10,11,12,12)):
            for i in range(-r,r):G.put(i,y-4+j,DW[4] if i<-r*.45 and j<2 else DW[3] if i<r*.1 else DW[2] if i<r*.7 else DW[1])
    part(G,lambda:rect(G,-3,y-6,6,2,lambda i,j,w,h:C['teal'][3] if i<2 else C['teal'][2] if i<4 else C['teal'][1]))   # its knob
    part(G,lid)
    for x in(-9,-6,4,7):rect(G,x,y-2,2,1,lambda i,j,w,h:OUT if not max(glow) else '#fb8500')
    if air:
        for x,y0,n,ph in air:
            part(G,lambda:[G.put(x+(1 if int(t+ph*2)%6<3 else 0),y0-t,OR[4] if t>n*.4 else OR[3]) for t in range(n)])
    return G
add('dehyd','rest',[dry(lamp=1),dry(lamp=0)],True,None,2)
O=0
AR_=[[],[],[(-8,-31,2,0)],[(-8,-31,5,.6),(-1,-33,2,1)],[(-8,-32,7,1.2),(-1,-33,5,1.6),(7,-30,2,.4)],[(-8,-33,7,1.8),(-1,-34,7,2.2),(7,-31,5,1)],[(-8,-35,5,2.4),(-1,-35,7,2.8),(7,-32,7,1.6)],[(-8,-37,3,3),(-1,-37,5,3.4),(7,-33,7,2.2)],[(-1,-39,3,4),(7,-35,5,2.8)],[(7,-37,3,3.4)],[],[]]
GW=[(0,0,0),(1,0,0),(2,1,0),(2,2,1),(2,2,2),(2,2,2),(2,2,2),(1,2,2),(1,1,2),(0,1,1),(0,0,1),(0,0,0)]
add('dehyd','act',[dry(GW[k],1 if k<11 else 1,AR_[k] if k<11 else None,[0,0,0,1,0,1,0,1,0,0,0,0][k],[.5,1,1.6,1.8,1.8,1.8,1.8,1.8,1.4,.9,.4,0][k]) for k in range(12)],False)
WR={16:[(6.3,5)],30:[(12.8,7),(10.2,7)],42:[(18.6,8),(15,8)],56:[(24.2,10),(20.2,10),(16.6,9)]}
def wrk(D,s):
    """wrinkles over a fruit D across, stage s of 0 1 2: short creases round its edge in staggered rows, each slants a little, none touch. Dark lines only, none near the middle"""
    G=Grid(D+2,D+2,D//2+1,D//2+1);R_=WR[D]
    for n,(r,N) in enumerate(R_):
        for k in range(N):
            if n==0 and s==0 and k%2 or n==1 and (s==0 or s==1 and k%2) or n==2 and s<2:continue
            a=(k+.5*(n%2)+.1*math.sin(k*3.1+n))*2*pi/N-1.75
            if n and abs(math.sin(a))<[0,.5,.72][n]:continue   # level with the eyes only the edge creases
            w=2*pi/N*[.22,.29,.34][s]*(1+.18*math.sin(k*2.3+n*2));e=(1 if k%2 else -1)*D*.022;p=[]
            for t in range(-4,5):
                q=r+e*t/4-.7*(abs(t)==4)*(D>16);p.append((math.cos(a+w*t/4)*q,math.sin(a+w*t/4)*q))
            for (x0,y0),(x1,y1) in zip(p,p[1:]):line(G,math.floor(x0),math.floor(y0),math.floor(x1),math.floor(y1),OUT)
            if s==2 and D>=42 and n==0:   # the deepest are two cells in the middle
                for (x0,y0),(x1,y1) in zip(p[3:5],p[4:6]):line(G,math.floor(x0*(1-1/r)),math.floor(y0*(1-1/r)),math.floor(x1*(1-1/r)),math.floor(y1*(1-1/r)),OUT)
    return G
for D in(16,30,42,56):add('dehyd','wrinkle%d'%D,[wrk(D,s) for s in range(3)],False,[D//2+1,D//2+1])
