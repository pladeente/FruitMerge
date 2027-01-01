"""Batch 1: Kitchen Scales, Skewer, Trapdoor, Bowling Ball, Burning Glass, Time Capsule. Every frame is drawn from its pose."""
import math
from kit import *
P={}   # (id,part) -> dict(f=[Grid...],loop,foot)
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];P[id,part_]=dict(f=[x.img() for x in frames],loop=loop,foot=foot or [g.ox,g.oy-1],fps=fps)
RD_=C['red'];B,W_,ST=C['brass'],C['wood'],C['steel']
pi=math.pi
# ---------------------------------------------------------------- 1.1 kitchen scales
def scales(d,n=0,w=36,h=34):
    """d = how many cells the left pan is down (the right one is up by as much), n = the needle's lean"""
    G=Grid(w,h);a=d/9;PY=-15
    bm=[(x,y+PY-x*a) for x,y in[(-9.5,-1),(9.5,-1),(9.5,1),(-9.5,1)]]
    part(G,lambda:poly(G,bm,lambda i,j,u,v:B[3] if (j+.5-PY)+(i+.5)*a<0 else B[2] if i<2 else B[1]))
    part(G,lambda:rect(G,-10,-3,20,2,lambda i,j,ww,hh:shade(B,(1-.7*i/ww)-.25*j)))
    part(G,lambda:poly(G,[(-3,-14),(3,-14),(6,-12),(7,-4),(-7,-4),(-6,-12)],lambda i,j,u,v:B[4] if i+.5<-5.6 else B[3] if u<.3 else B[2] if u<.86 else B[1]))
    part(G,lambda:ell(G,0,-8,4.1,4.1,lambda i,j,u,v,q:C['cream'][2] if u+v<.9 else C['cream'][1]))
    for k in range(5):   # the needle, two cells wide, a row at a time, leaning by n
        x=(1 if n>0 else -1)*int(abs(n)*k*.27+.4)
        if k<4 or abs(n)<2:G.put(-1+x,-7-k,RD_[2]);G.put(x,-7-k,RD_[1])
    G.put(-1,-6,B[0]);G.put(0,-6,B[0])
    for s in(-1,1):
        x=s*8;y=-19-s*d
        part(G,lambda:rect(G,x-1,y+1,2,4,lambda i,j,ww,hh:B[3 if i==0 else 1]))
        def dish():
            for j in range(-4,1):
                r=[6.4,6.4,5.6,4.4,2.4][j+4]
                for i in range(-7,7):
                    u=(i+.5)/6.5
                    if abs(i+.5)<=r:G.put(x+i,y+j,(B[4] if u<.15 else B[3] if u<.7 else B[2]) if j==-4 else shade(B,.74-.5*u-.13*(j+3)))
        part(G,dish)
        G.put(x-4,y-3,'#ffffff');G.put(x-4,y-2,'#ffffff')
    return G
add('scales2','rest',[scales(0,n) for n in(0,1,0,-1)],True)
ACT=[(-1,-1),(1,1),(4,2),(5,3),(4,3),(1,1),(-2,-1),(-4,-3),(-3,-2),(0,0),(2,2),(1,1),(-1,-1),(0,0)]
add('scales2','act',[scales(d,n) for d,n in ACT])
def pan(w,foot):
    """the brass dish under a tapped fruit: the fruit's lowest point stands on the anchor, the front lip comes up over its bottom"""
    hh={16:3,32:5,48:7}[w];G=Grid(w+4,hh+8,None,hh+2);r=w/2-1
    part(G,lambda:poly(G,[(-foot,hh*.2+1),(foot,hh*.2+1),(foot+1,3.6),(-foot-1,3.6)],lambda i,j,u,v:shade(B,.7-.6*u)))
    def dish():
        for j in range(-hh,2):
            t=(j+hh)/(hh+1);rr=r*math.sqrt(max(0,1-t**2.2*.82))if j>-hh else r
            for i in range(-w//2,w//2):
                u=(i+.5)/r
                if abs(i+.5)<=rr:G.put(i,j,(B[4] if u<.1 else B[3] if u<.7 else B[2]) if j==-hh else shade(B,.82-.42*u-.5*t))
    part(G,dish)
    for k in range(2 if w<30 else 4):G.put(-r*.66+(k%2),-hh+2+k//2-(w<30),'#ffffff')
    return G
for w,f in((16,2),(32,4),(48,6)):add('scales2','pan%d'%w,[pan(w,f)])
def glint(k):
    G=Grid(17,17,8,8);R=[3,6,4,2][k]
    def f():
        for j in range(-7,8):
            for i in range(-7,8):
                m,n=max(abs(i),abs(j)),min(abs(i),abs(j))
                if m<=R and n<=(R-m)*.45:G.put(i,j,'#ffffff' if m<=R*.4 else B[4] if m<=R*.7 else B[3])
    part(G,f);return G
add('scales2','glint',[glint(k) for k in range(4)],True,[8,8])
# ---------------------------------------------------------------- 1.2 skewer, 3 tall with its line; row 0 is the wood
RD=C['red']
def grain(i):return W_[[4,4,4,3,3,4,4,4,4,2,3,4,4,4,3,4][i%16]]   # light, so that it still shows as a line on a dark jar
def splash(G,x,y,r,t=0):
    """one drop of juice"""
    part(G,lambda:ell(G,x,y,r,r,lambda i,j,u,v,w:GREY[4] if u+v<-.8 else GREY[3] if u+v<-.1 else GREY[2] if u+v<.8 else GREY[1]))
def tip(k=0):
    """the sharp end, its point at the anchor, flying right. k = the speed marks"""
    G=Grid(34,15,30,6)
    part(G,lambda:[G.put(i,0,W_[4] if i>-6 else grain(i+48)) for i in range(-18,0)])
    for i in range(3):G.erase(lambda a,b:a==-1 and b!=0)
    G.put(0,0,OUT);G.put(-1,0,OUT);G.put(-19,0,None)
    G.erase(lambda a,b:a<=-19)
    if k:
        for y,x0,l in((-4,[-27,-25,-23][k-1],[10,8,5][k-1]),(4,[-22,-21,-20][k-1],[9,6,4][k-1])):
            part(G,lambda:[G.put(x0+i,y,W_[4] if i<l*.5 else '#ffffff') for i in range(l)])
    return G
def wet(k):
    """the juice on the point as it comes out, in grey, laid over the tip: one drop gathers and falls"""
    G=Grid(34,15,30,6)
    if k:splash(G,-5,[0,2.5,4][k],[0,1.6,1.1][k]) if k<3 else None
    for i in range(-10+k,-2):G.put(i,0,GREY[2] if i%3 else GREY[3])
    if k==0:splash(G,-5,1.6,1.2);[G.put(i,0,GREY[2] if i%3 else GREY[3]) for i in range(-10,-2)]
    return G
add('skewer','tip',[tip()],False,[30,6])
add('skewer','shoot',[tip(k) for k in(1,2,3)],True,[30,6])
add('skewer','wet',[wet(k) for k in range(4)],False,[30,6])
def mid():
    G=Grid(16,5,0,2)
    for i in range(16):G.put(i,0,grain(i));G.put(i,-1,OUT);G.put(i,1,OUT)
    return G
add('skewer','mid',[mid()],False,[0,2])
def handle(q=0):
    """grip and ball; the middle piece joins at the anchor, on its right. q = how far the ball is up or down as it quivers"""
    G=Grid(28,21,24,10);b=lambda x:q*((-x)/16)**2
    part(G,lambda:[G.put(i,math.floor(.5+b(i)),grain(i+48)) for i in range(-8,2)])
    G.erase(lambda a,_:a>=1)
    part(G,lambda:cap(G,-12,.5+b(-12),1.6,-6,.5+b(-6),1.3,lambda i,j,s,n,d:W_[3] if j<.3+b(i) else W_[2] if j<1.2+b(i) else W_[1]))
    part(G,lambda:rect(G,-5,-1+round(b(-5)),2,3,lambda i,j,w,h:B[3 if j==0 else 2 if j==1 else 1]))
    part(G,lambda:ell(G,-16.5,.5+q,4.5,4.5,S(W_,.2)))
    y=round(q);G.put(-19,-2+y,'#fff2d8');G.put(-18,-3+y,'#fff2d8')
    return G
add('skewer','handle',[handle()],False,[24,10])
add('skewer','quiver',[handle(q) for q in(-3,3,-2,1,-1,0)],False,[24,10])
def juice(k):
    """a squirt where it goes in: drops thrown back to the left from the hole at the anchor"""
    G=Grid(25,25,17,12)
    D=[[(-2,0,2.3)],[(-3,-1,2.8),(-7,-5,1.9),(-8,3,1.6)],[(-3,0,1.6),(-9,-7,1.9),(-11,2,1.6),(-6,6,1.4)],[(-11,-6,1.2),(-13,5,1.2),(-7,9,1.2)]][k]
    for x,y,r in D:splash(G,x+.5,y+.5,r)
    return G
add('skewer','puff',[juice(k) for k in range(4)],False,[17,12])
# ---------------------------------------------------------------- 1.3 trapdoor
# seen from a little above, because under the jar's floor there are only three cells before the screen ends: the hole lies inside the jar
FR=C['frame'];IR=['#1c1030','#2f3a58','#4d6282','#8fa3bd','#d2dcea']
def prj(X,Y,Z=0):
    s=1/(1+.36*Y);return X*s,-3-12*(1-s)/(1-1/1.36)+Z*s
def puffs(G,k,s):
    R=['#c9a878','#ecd0a6','#fff2d8','#ffffff']
    for D in [[[(27,-3.5,2.4),(30,-4.5,3)]],[[(28,-4,3),(32,-6,3.6),(35,-3.5,2.4)]],[[(30,-5,2.4),(33,-8,2.8),(36,-6.5,2.2)]],[[(32,-9,1.6)],[(36.5,-10,1.5)]]][k]:
        def f():
            for x,y,r in D:ell(G,s*x,y,r,r,lambda i,j,u,v,w:R[2] if u+v<.25 else R[1] if u+v<.9 else R[0])
        part(G,f)
def trap(th,dust=None,swl=0):
    G=Grid(80,24);h=lambda a:a*pi/180
    # the trim, in the colours of the jar's frame
    a,b=prj(-22,0),prj(-22,1);tl=[(a[0]-4,-1),(b[0]-4,b[1]-3),(-b[0]+4,b[1]-3),(-a[0]+4,-1)]
    part(G,lambda:poly(G,tl,lambda i,j,u,v:FR[4] if j<-15 else FR[2] if i+.5>12+.45*(j+18) and j>-15 else FR[3]))
    hole=set()
    def hl():
        def q(i,j,u,v):
            hole.add((i,j));r=j+15
            c=['#855230','#5e3626','#5e3626','#40242c','#40242c','#40242c'][r] if 0<=r<6 else '#2a1a3a' if r<9 else '#1c1030'
            if r in(1,2,4) and (i+80)%9==0:c='#40242c' if r<3 else '#2a1a3a'
            if r>5 and r<9 and (i+80)%9==0:c='#1c1030'
            return c
        poly(G,[prj(-22,0),prj(-22,1),prj(22,1),prj(22,0)],q)
    part(G,hl)
    for s in(-1,1):
        t=h(th+swl*s);ct,sn=math.cos(t),math.sin(t);up=th<0
        LN=22 if t<=0 else 21.2;pt=lambda p,q:prj(s*(22-LN*p*ct),q,LN*p*sn)
        quad=lambda p0,p1,q0,q1,c:poly(G,[pt(p0,q0),pt(p1,q0),pt(p1,q1),pt(p0,q1)],c)
        dk=(1 if s<0 else 0)*(abs(sn)>.5)   # the left flap turns its face from the light
        ok=(lambda i,j:j<-2) if up else (lambda i,j:(i,j) in hole)
        def flap():
            quad(0,1,0,1,W_[2-dk])
            for m,(p0,p1) in enumerate(((0,.34),(.34,.67),(.67,1))):quad(p0,p1,0,1,W_[[3,2,3][m]-dk] if s<0 else W_[[2,3,2][m]])
            if ct>.3:
                for p in(.34,.67):line(G,*[math.floor(z) for z in pt(p,0)],*[math.floor(z) for z in pt(p,1)],lambda x,y,k:W_[1-dk] if G.get(x,y) in W_ else None)
        part(G,flap,clip=ok)
        if ct>.3:
            def iron():
                for q0,q1 in((.1,.3),(.66,.84)):quad(0,.72,q0,q1,IR[2-dk])
            part(G,iron,IR[0] if 0 else None,clip=ok)
            for q in(.2,.75):
                for p in(.1,.36,.6):
                    x,y=pt(p,q);c=(math.floor(x),math.floor(y))
                    if ok(*c):G.put(*c,IR[4])
            x,y=pt(.86,.5)
            for k in(0,1):
                c=(math.floor(x),math.floor(y)-k)
                if ok(*c):G.put(*c,IR[3+(k>0)])
        else:
            for q in(.2,.75):
                x,y=pt(.05,q);c=(math.floor(x),math.floor(y)+1)
                for k in(0,1,2):
                    if ok(c[0],c[1]+k):G.put(c[0],c[1]+k,IR[3 if k==0 else 2])
    if dust is not None:
        for s in(-1,1):puffs(G,dust,s)
    return G
add('trapd','shut',[trap(0)])
add('trapd','open',[trap(t) for t in(9,20,38,66,98,90)])
add('trapd','hang',[trap(90,None,k) for k in(0,-4,0,4)],True)
add('trapd','close',[trap(60),trap(24),trap(-9,0),trap(0,1),trap(-4,2),trap(0,3),trap(0)])
# ---------------------------------------------------------------- 1.4 bowling ball
PU=['#1e0c34','#34165c','#522890','#7440b8','#a878e4'];MB=['#4a1458','#7a2484','#b040a8','#dc78d0','#f4b4e8']
HOL=['.kk.','kkkk','kkkl','.kl.'];THM=['.kkk.','kkkkk','kkkkk','kkkkl','.kkl.']
def ball(a,R=14,G=None,x0=0,y0=None):
    """turned by a. The marbling and the three holes turn with it, the light stays at the upper left"""
    G=G or Grid(2*R+6,2*R+6,None,2*R+4);y0=-R-1 if y0 is None else y0;c,s=math.cos(a),math.sin(a)
    def f(i,j,u,v,w):
        X,Y=u*c+v*s,-u*s+v*c
        z=Y-.34*math.sin(2.9*X+.6)-.18;z2=Y+.62-.25*math.sin(3.4*X+2.2);z3=X-.5-.3*math.sin(3.2*Y)
        m=abs(z)<.085+.05*math.sin(5*X) or abs(z2)<.06*(1-X) or (abs(z3)<.05 and Y>.25)
        q=lit(u,v,w,.1)*.9
        return shade(MB if m else PU,q)
    part(G,lambda:ell(G,x0,y0,R,R,f))
    for hx_,hy,P_ in((-.16,-.5,HOL),(.26,-.46,HOL),(.08,-.06,THM)):
        n=len(P_);x=round(x0+(hx_*c-hy*s)*R-n/2);y=round(y0+(hx_*s+hy*c)*R-n/2)
        G.px(P_,x,y,dict(k='#120a1f',l=PU[4]))
    for i,j in((-8,-10),(-7,-10),(-9,-9),(-8,-9),(-9,-8),(-6,-11)):G.put(x0+i,y0+j,'#ffffff')
    return G
add('bowl2','ball',[ball(k*pi/4) for k in range(8)],True,[17,17])
PN=C['pin'];SK=[(0,1.1),(1,1.7),(2,2),(3,1.9),(4,1.35),(5,1.2),(6,1.6),(7,2.3),(8,2.8),(9,2.8),(10,2.4),(11,1.9)]
def pin(G,x,y,a=0,k=1):
    """a skittle, its foot at x,y, leaning by a; 14 tall with its line"""
    c,s=math.cos(a),math.sin(a);Q={}
    def f():
        for j in range(-18,19):
            for i in range(-18,19):
                X,Y=i+.5,j+.5;u=X*c+Y*s;h=-(-X*s+Y*c)-.0   # h = height along the pin
                t=11.5-h
                if not 0<=t<=11.5:continue
                n=min(10,int(t));q=t-n;r=SK[n][1]+(SK[n+1][1]-SK[n][1])*q
                if abs(u)>r+.12:continue
                z=(u*c-h*0*s)/r
                col=RD[2 if z<.35 else 1] if 4.2<=t<6.3 else PN[3] if z<.05 else PN[2] if z<.5 else PN[1]
                Q[i,j]=col
        for _ in(0,1):   # no single cells sticking out when it leans
            for q in [q for q in Q if sum((q[0]+a_,q[1]+b_) in Q for a_,b_ in((1,0),(-1,0),(0,1),(0,-1)))<2]:del Q[q]
        for (i,j),col in Q.items():G.put(x+i,y+j,col)
    part(G,f)
SPOT=[(-12,-6),(-4,-6),(4,-6),(12,-6),(-8,-4),(0,-4),(8,-4),(-4,-2),(4,-2),(0,0)]
def deck(G):
    part(G,lambda:poly(G,[(-14,-7),(14,-7),(15,-4),(-15,-4)],lambda i,j,u,v:W_[4] if (i+60)%6 else W_[3]))
    part(G,lambda:rect(G,-15,-4,30,3,lambda i,j,w,h:shade(W_,.92-.5*i/w-.14*j)))
def pins():
    G=Grid(34,24);deck(G)
    for x,y in SPOT:pin(G,x,y-3)
    return G
add('bowl2','rest',[pins()],True)
# the strike: each skittle flies on its own path and lands lying on the deck or beside it
#  n: height of the throw, turns, where its middle ends, 1 = it drops behind the deck, out of sight
FLY=[(17,-1.25,-7,-4,1),(23,.77,-8.5,-7.5,0),(25,-.77,8.5,-7.5,0),(18,1.25,7,-4,1),(12,-.75,-5,-4,1),(21,1.3,1,-10.5,0),(13,.75,5,-4,1),(15,-1.19,-5,-12,0),(16,1.2,8,-12,0),(9,.75,0,-4,1)]
OUTW=[-16,-5,5,16,-14,1,14,-8,10,-2]   # how far out each one swings on its way
W2,H2=78,44
def star(G,x,y,R):
    Pt=[]
    for q in range(16):
        r=R if q%2==0 else R*.5;Pt.append((x+math.cos(q*pi/8)*r,y+math.sin(q*pi/8)*r*.9))
    part(G,lambda:poly(G,Pt,lambda i,j,u,v:'#ffffff' if math.hypot(i+.5-x,j+.5-y)<R*.45 else B[4] if math.hypot(i+.5-x,j+.5-y)<R*.68 else B[3]))
def mpin(G,x,y,a):
    """a skittle by its middle"""
    a=round(a/(pi/8))*pi/8
    pin(G,round(x-math.sin(a)*5.5),round(y+math.cos(a)*5.5),a)
def pose(n,t):
    """skittle n at time t (0 standing, 1 landed): its middle and its lean"""
    (x,y),(hh,tr,ex,ey,_)=SPOT[n],FLY[n];q=4*t*(1-t)
    return x+(ex-x)*t+OUTW[n]*q,(y-8.5)*(1-t)+ey*t-hh*q,tr*2*pi*t
def heap(G,t,hop=0):
    L=sorted(range(10),key=lambda n:(n in(5,7,8),n))
    low=lambda n:FLY[n][4] and t>.7
    for n in L:
        if low(n):mpin(G,*pose(n,t))
    deck(G)
    for n in L:
        if not low(n):
            x,y,a=pose(n,t);mpin(G,x,y-hop*(2 if n in(5,7,8) else 1),a)
def strike(k):
    G=Grid(W2,H2);t=[0,.1,.2,.32,.45,.58,.7,.8,.9,1,1,1][k]
    if k==0:
        deck(G)
        for x,y in SPOT:pin(G,x,y-3)
        star(G,0,-8,7);return G
    heap(G,t,1 if k==10 else 0)
    if k<2:star(G,0,-9,10)
    return G
add('bowl2','act',[strike(k) for k in range(12)])
# the bar of the pinsetter comes up behind the deck, lifts all ten by their cords, sets them down and sinks again
def setup(k):
    G=Grid(W2,H2);by,u,lf,sw=[(-10,0,0,0),(-19,.35,2,0),(-29,.8,9,0),(-36,1,13,.1),(-36,1,13,-.07),(-31,1,8,.03),(-24,1,1,0),(-22,2,0,0),(-14,2,0,0),(0,2,0,0)][k]
    if by:
        for s in(-1,1):part(G,lambda:rect(G,s*14-1,by,2,-by-2,lambda i,j,w,h:ST[3-i*2]))
        part(G,lambda:rect(G,-17,by-1,34,3,lambda i,j,w,h:(RD if (i+j)//4%2 else C['cream'])[[3,2,1][j]]))
    P_=[]
    for n in range(10):
        x0,y0,a0=pose(n,1);a0=(a0+pi)%(2*pi)-pi
        x1,y1=SPOT[n][0],SPOT[n][1]-8.5-lf;v=min(1,u);P_.append((x0+(x1-x0)*v,y0+(y1-y0)*v,a0*(1-v)+sw))
    lowp=lambda n:FLY[n][4] and u<.3
    for n in range(10):
        if lowp(n):mpin(G,*P_[n])
    deck(G)
    for n in range(10):
        if lowp(n):continue
        x,y,a=P_[n]
        if 0<u<=1:line(G,SPOT[n][0]-1,by+2,x+math.sin(a)*6-.5,y-math.cos(a)*6.5,OUT)
        mpin(G,x,y,a)
    return G
add('bowl2','set',[setup(k) for k in range(10)])
def gutter(k,s=1):
    """the way out in the jar's side wall, at the floor: a steel frame seen from the side, a rubber flap on its top edge. s=1 the right wall, -1 the left. The anchor is the corner of wall and floor"""
    G=Grid(26,44,20 if s>0 else 6,42);hole=set();m=lambda P_:[(x*s,y) for x,y in P_]
    fr=m([(-1,-1),(-1,-39),(-14,-31),(-14,-7)]);inn=m([(-1,-4),(-1,-34),(-11,-27.5),(-11,-9)])
    part(G,lambda:poly(G,fr,lambda i,j,u,v:ST[1] if j>-9.5-(i+.5)*s*-.45+.45*12-3.2+(-1 if 0 else 0) and j>-10 else ST[3] if s>0 or j<-28 else ST[2]))
    for x,y in((-12.5,-29),(-12.5,-19),(-12.5,-10),(-5,-35),(-5,-5)):G.put(math.floor(x*s),y,ST[0])
    def hl():
        def q(i,j,u,v):
            hole.add((i,j));e=abs(i+.5);return '#1c1030' if e>7 else '#120a1f' if j>-26 else '#1c1030'
        poly(G,inn,q)
    part(G,hl)
    a=[0,38,74,-16][k]*pi/180;L1,L2=29.5,18
    p0,p1=(-1,-34),(-11,-27.5);q0=(p0[0]+L1*math.sin(a)*.5,p0[1]+L1*math.cos(a)),(p1[0]+L2*math.sin(a)*.5,p1[1]+L2*math.cos(a))
    ok=(lambda i,j:(i,j) in hole) if k<3 else (lambda i,j:(i+.5)*s<0 and j<-1)
    R=C['stone']
    fl=m([p0,q0[0],q0[1],p1])
    def rub(i,j,u,v):
        X=(i+.5)*s;t=(X-p1[0])/10;top=p1[1]+(p0[1]-p1[1])*max(0,min(1,t));Ln=(L2+(L1-L2)*max(0,min(1,t)))*max(.2,math.cos(a));z=(j+.5-top)/Ln
        if .5<z<.72:return B[3] if ((j+i*s)//3)%2 else '#2a1a3a'
        return R[2] if z<.14 else R[1] if int(X+20)%4 else R[0]
    part(G,lambda:poly(G,fl,rub),clip=ok)
    return G
add('bowl2','gutter',[gutter(k) for k in range(4)])
add('bowl2','gutterleft',[gutter(k,-1) for k in range(4)])
# ---------------------------------------------------------------- 1.5 burning glass
def lens(k=0):
    """the anchor is the middle of the glass. k moves the two glints a little"""
    G=Grid(74,74,24,24)
    c,s=math.cos(.785),math.sin(.785);at=lambda r,o=0:(r*c-o*s,r*s+o*c)
    # the handle: turned wood, a brass collar at each end, lower right
    part(G,lambda:cap(G,*at(27),3.6,*at(52),4.2,lambda i,j,t,n,d:W_[0] if .3<t<.34 or .66<t<.7 else shade(W_,.5-.52*n if n>-.3 else .9) ))
    part(G,lambda:cap(G,*at(54),3.7,*at(55.5),3.4,lambda i,j,t,n,d:shade(B,.5-.45*n-.1)))
    part(G,lambda:cap(G,*at(20),2.4,*at(27),2.8,lambda i,j,t,n,d:shade(B,.56-.5*n-.1)))
    part(G,lambda:poly(G,[at(25.6,-4.6),at(28.6,-4.6),at(28.6,4.6),at(25.6,4.6)],lambda i,j,u,v:shade(B,.75-.5*(u*.2+v*.2+ (1-(u-v+1)/2)*.8))))
    def ring():
        for j in range(-22,22):
            for i in range(-22,22):
                x,y=i+.5,j+.5;d=math.hypot(x,y)
                if 17<d<=20.3:
                    q=(-x*.55-y*.72)/d;o=(d-17)/3.3
                    G.put(i,j,shade(B,.5+.42*q*(1 if o>.45 else -.55)+(.08 if o>.45 else -.02)))
    part(G,ring)
    # glass: clear, two glints only
    def g1():
        for j in range(-17,17):
            for i in range(-17,17):
                x,y=i+.5,j+.5;d=math.hypot(x,y);t=math.degrees(math.atan2(-y,-x))
                if 12.4<d<14.8 and 18+k*8<t<62+k*8:G.put(i,j,'#ffffff')
                if 13<d<14.8 and 72+k*8<t<82+k*8:G.put(i,j,'#ffffff')
                if 12.6<d<14.4 and -168+k*8<t<-140+k*8:G.put(i,j,'#c8f4ff')
    g1()
    return G
add('sunglass','glass',[lens(k) for k in(0,1,2,1)],True,[24,24],6)
FL=['#a3202c','#fb8500','#ffd43b','#fff3a0','#ffffff']
def smoke(G,x,y,n,ph):
    """a thread of smoke going up"""
    def f():
        for k in range(n):
            X=x+math.sin(k*.5+ph)*(.6+k*.09);r=1 if k<n*.55 else 1.5
            rect(G,round(X),round(y-k),2 if k<n*.6 else 3,1,lambda i,j,w,h:C['ash'][3 if i==0 else 2])
    part(G,f)
def spot(k,ph=0):
    """the spot of sunlight on the fruit, its middle at the anchor"""
    G=Grid(40,52,20,38)
    if k==0:part(G,lambda:ell(G,0,0,3,3,lambda i,j,u,v,w:FL[3] if u+v<.5 else FL[2]))
    if k==1:
        part(G,lambda:ell(G,0,0,5,5,lambda i,j,u,v,w:'#ffffff' if u*u+v*v<.2 else FL[3] if u*u+v*v<.62 else FL[2]))
    if k==2:
        smoke(G,-1,-8,20,ph)
        def f():
            for j in range(-11,12):
                for i in range(-11,12):
                    x,y=abs(i),abs(j);m,n,d=max(x,y),min(x,y),math.hypot(i,j)
                    if d<=5.6 or (m<=9 and n<=(10-m)*.3) or (abs(m-n)<1 and m<=5):G.put(i,j,'#ffffff' if d<=4.2 else FL[3] if d<=5.6 else FL[2])
        part(G,f)
    if k==3:
        fire(G,[[(-9,15,12,-.5,0),(9,13,12,.5,1),(-3,24,14,.25,2),(4,31,14,-.3,0)],[(-9,18,12,-.3,1),(9,11,12,.7,2),(-3,29,14,-.2,0),(5,25,14,.35,1)],[(-10,12,11,-.7,2),(9,18,12,.35,0),(-4,31,14,.3,1),(4,24,14,-.35,2)],[(-9,16,12,-.5,1),(10,15,11,.6,1),(-3,25,14,-.35,2),(3,30,15,.25,0)]][ph],8)
        for x,y in[[(-13,-14),(13,-20)],[(-14,-19),(14,-14)],[(-15,-20),(12,-24)],[(-11,-23),(15,-17)]][ph]:part(G,lambda:[G.put(x,y,FL[3]),G.put(x+1,y,FL[2]),G.put(x,y+1,FL[2]),G.put(x+1,y+1,FL[1])])
    return G
def fire(G,D,y0):
    """tongues (x, height, width, how the tip bends, phase) that grow out of one bed of fire, its foot at y0"""
    Q={}
    for x,h,w,ln,p_ in D:
        for j in range(math.floor(y0-h),y0):
            t=(y0-j-.5)/h;cx=x*(1-.12*t)+ln*h*.3*t*t+math.sin(t*5.5+p_*2.1)*1.8*t
            r=w/2*(1-max(0,(.2-t)/.2)**2*.45 if t<.2 else (1-(t-.2)/.8)**1.15*(1+.5*math.sin((t-.2)/.8*pi)))
            for i in range(math.floor(cx-r-1),math.ceil(cx+r+1)):
                u=abs(i+.5-cx)
                if u<=r:
                    q=max(u/max(.4,r)*.75+t*.3,t*.98);Q[i,j]=min(Q.get((i,j),9),q)
    wd=max(abs(i) for i,_ in Q);Q={q:v for q,v in Q.items() if q[1]<=y0-1-5*(abs(q[0]+.5)/wd)**2.2*(1 if wd>12 else .5)}
    D_={};E_=set(Q);n=0
    while E_:   # how deep a cell lies in the fire gives its colour: hot inside, red at the tips
        n+=1;rim={(i,j) for i,j in E_ if any(q not in E_ for q in((i+1,j),(i-1,j),(i,j-1)))}
        for q in rim:D_[q]=n
        E_-=rim
    hh=max(h for _,h,_,_,_ in D)
    part(G,lambda:[G.put(i,j,FL[3] if n>=(7 if hh>20 else 5) and (y0-j)<hh*.34 else FL[2] if n>=3 and (y0-j)<hh*.6 else FL[1] if n>=2 or (y0-j)<hh*.45 else '#e63946') for (i,j),n in D_.items()])
add('sunglass','spot',[spot(0),spot(1),spot(2),spot(3)],False,[20,38])
add('sunglass','smoke',[spot(2,p*pi/2) for p in range(4)],True,[20,38],8)
add('sunglass','flames',[spot(3,p) for p in range(4)],True,[20,38])
AS=C['ash']
def ash(k):
    """a fruit 40 across burns up: black shell, embers in the cracks, it caves in from the top to a heap, the heap blows away. Anchor: the fruit's lowest point"""
    G=Grid(60,56,30,52)
    CH=['#1c1030','#2a1a3a','#3a3040','#5a4f5e','#857a86']
    if k<4:
        top=[-40,-38,-27,-15][k]
        if k==0:
            fire(G,[(-9,10,9,-.5,0),(9,9,9,.5,1),(-1,14,12,.2,2)],-34)
        if k==1:fire(G,[(-9,13,9,-.4,1)],-31);fire(G,[(10,11,8,.4,2)],-31)
        def shell(i,j,u,v,w):
            y=j+.5
            edge=top+[0,2.2,4,3][k]*math.sin(i*.9+k)+[0,1.5,3,3][k]*math.sin(i*.37+2*k)
            if y<edge:return None
            z=abs((u*1.3+.34*math.sin(v*5+.5)))%.72;z2=abs(v+.3*math.sin(u*4+1))%.7
            if k<3 and (z<.045 or z2<.05) and u*u+v*v<.8:return FL[2] if (i+j)%5==0 else FL[1]
            if k and y<edge+1.5:return AS[3]
            return shade(CH,lit(u,v,w,.06))
        if k>1:mound(G,[0,0,17,22][k],[0,0,8,12][k],0,k)
        part(G,lambda:ell(G,0,-20,19,19,shell))
        if k>1:mound(G,[0,0,20,25][k],[0,0,5,9][k],0,k+3)
        bits=[[],[(-10,-44),(13,-42)],[(-14,-36),(3,-38),(15,-32),(-3,-31)],[(-16,-27),(8,-30),(17,-20),(-6,-22),(1,-26)]][k]
    else:
        mound(G,[24,22,16,9][k-4],[11,9,6,3][k-4],[3,2,0,0][k-4],k)
        bits=[[(-12,-22),(10,-25),(18,-15)],[(4,-20),(14,-22),(22,-14),(-4,-15)],[(10,-18),(20,-19),(24,-11),(0,-12)],[(16,-17),(24,-20),(8,-9)]][k-4]
    for n,(x,y) in enumerate(bits):part(G,lambda:[G.put(x+a_,y+b_,AS[3] if b_==0 else AS[2]) for a_,b_ in [((0,0),(1,0),(1,1)),((0,0),(0,1),(1,1),(2,1)),((1,0),(2,0),(0,1),(1,1))][(n+k)%3]])
    return G
def mound(G,w,h,em,sd):
    def f(i,j,u,v):
        y=-j-.5;x=(i+.5)/w
        H=h*(1-x*x)**.75 if abs(x)<1 else 0
        H+=(.8*math.sin(i*1.1+sd)+.5*math.sin(i*.47+2*sd))*(1 if h>4 else .4)
        if y>H or abs(x)>=1:return None
        t=(H-y)/max(2,h);q=.9-.45*(x+1)/2-.55*t
        return shade(AS,q)
    part(G,lambda:[G.put(i,j,f(i,j,0,0)) for i in range(-w-1,w+1) for j in range(-h-4,-1)])
    if em:
        for a_,b_ in((-.62,.25),(-.34,.5),(-.08,.2),(.2,.55),(.42,.25),(.7,.2))[:3+em]:
            x,y=int(a_*w),-2-int(b_*h);G.put(x,y,FL[1]);G.put(x+1,y,FL[2] if em>2 else FL[1]);G.put(x+1,y-1,FL[1])
add('sunglass','ash',[ash(k) for k in range(8)],False,[30,51])
# ---------------------------------------------------------------- 1.6 time capsule
DT=C['dirt'];SL=['#2f3a58','#4d6282','#8fa3bd','#c2d0e2','#f2f6fc']
def tube(G,d=0,ph=0,lid=0,x0=0,lean=0,lidup=None,inside=0):
    """the capsule sunk d rows into the floor (nothing is drawn below it), turned by ph, its lid open by lid degrees on the hinge at the left"""
    ok=lambda i,j:j<=-1;Y=lambda y:y+d;cyl=lambda i,w=9:SL[4] if i<-w*.72 else SL[3] if i<-w*.1 else SL[2] if i<w*.55 else SL[1]
    X=lambda y:x0+round(lean*(-y)/30)
    P_=lambda f:part(G,f,clip=ok)
    # three turns of thread under the tube, each narrower
    for n,(w,y) in enumerate(((4,-3),(6,-5),(8,-7))):
        P_(lambda:poly(G,[(X(y)-w-.5,Y(y-1)),(X(y)+w+.5,Y(y-2)),(X(y)+w+.5,Y(y)),(X(y)-w-.5,Y(y+1))],lambda i,j,u,v:B[4 if u<.2 else 3 if u<.5 else 2 if u<.85 else 1]))
    # the body
    P_(lambda:rect(G,X(-16)-9,Y(-26),18,18,lambda i,j,w,h:cyl(i-9)))
    for yb in(-25,-10):   # the two bands with their rivets, which turn with it
        for k in range(8):
            t=ph+k*pi/4
            if math.cos(t)>.2:
                x=X(yb)+math.floor(9*math.sin(t));
                if ok(x,Y(yb)):G.put(x,Y(yb),SL[0])
                if ok(x-1,Y(yb)-0) and abs(math.sin(t))<.95:G.put(x-1,Y(yb),SL[4])
    for t in(ph,ph+pi):
        ct=math.cos(t)
        if ct>.15:
            x=X(-17)+9*math.sin(t)*.8;r=5.1
            P_(lambda:ell(G,x,Y(-17.5),max(1.4,r*ct),r,lambda i,j,u,v,w:B[4] if u+v<-.75 else B[3] if u+v<.3 else B[2] if u+v<1 else B[1]))
            P_(lambda:ell(G,x,Y(-17.5),max(.8,3.2*ct),3.2,lambda i,j,u,v,w:C['blue'][4] if u+v<-.55 else C['blue'][3] if u+v<.35 else C['blue'][2]))
    # the mouth and the lid
    hx_,hy=X(-27)-9,Y(-26)
    if lid or lidup is not None:P_(lambda:ell(G,X(-26),Y(-26.5),8.4,2.2,lambda i,j,u,v,w:C['org'][3] if inside and abs(u)<.6 and v>0 else '#1c1030'))
    a=-lid*pi/180;ox,oy,a=(hx_,hy,a) if lidup is None else (X(-27)+lidup[0]-9*math.cos(lidup[2]),Y(-26)+lidup[1]-9*math.sin(lidup[2]),lidup[2])
    dome=[(0,0),(0,-3),(18,-3),(18,0)]
    cap_=[(1,-3),(2,-5),(5,-7),(7,-7.6),(11,-7.6),(13,-7),(16,-5),(17,-3)]
    ca,sa=math.cos(a),math.sin(a)
    def dm(i,j,u,v):
        xx=(i+.5-ox)*ca+(j+.5-oy)*sa-9;return SL[4] if xx*ca<-5 else SL[3] if xx*ca<-.5 else SL[2] if xx*ca<5 else SL[1]
    P_(lambda:poly(G,T(cap_,a,ox,oy),dm))
    P_(lambda:poly(G,T(dome,a,ox,oy),lambda i,j,u,v:B[[4,3,2,1][min(3,int(((i+.5-ox)*ca+(j+.5-oy)*sa)/4.6))]]))
    if lid>60:P_(lambda:poly(G,T([(1.5,0),(1.5,1.6),(16.5,1.6),(16.5,0)],a,ox,oy),'#4d6282'))
def dirt(G,w,h,sd,x0=0):
    """the earth it throws up round itself, in front of it"""
    def f():
        for i in range(-w,w):
            x=(i+.5)/w;H=max(1,h*(.55+.45*abs(x))*(1-abs(x)**5)+.7*math.sin(i*1.3+sd))
            for j in range(round(H)):G.put(x0+i,-2-j,DT[3] if j>=round(H)-1 and i<w*.3 else DT[2] if (i+j+sd)%5 else DT[1])
    part(G,f)
def clods(G,L):
    for n,(x,y,z) in enumerate(L):part(G,lambda:rect(G,x,y,z,z,lambda i,j,w,h:DT[3] if i+j==0 else DT[2] if i+j<z else DT[1]))
def cloud(G,L,join=1):
    """lobes of a puff, one line round them all, each lobe lit alone"""
    R=['#a78fb0','#cfc0d8','#f0e8f4','#ffffff'];L=sorted(L,key=lambda q:q[1])
    def f():
        for x,y,r in L:ell(G,x,y,r,r,lambda i,j,u,v,w:R[3] if u+v<-.1 else R[2] if u+v<.6 else R[1] if u+v<1.05 else R[0])
    part(G,f)
def flagon(G,x,y,k,lean=0,face=1):
    """pole with its foot at x,y and the red flag, 3 waves; the face is 7 by 5 and does not move"""
    part(G,lambda:[G.put(x+(lean if j>5 else 0),y-j,B[3] if j<10 else B[4]) for j in range(11)])
    X,Y=x+2+lean,y-10
    def f():
        for i in range(12):
            w=0 if i<9 else [[0,0,1],[0,1,1],[1,1,0]][k][i-9]
            for j in range(7):
                if i==10 and j==3 or i==11 and j in(2,3,4):continue
                G.put(X+i,Y+j+w,C['cream'][2] if 1<=i<8 and 1<=j<6 else RD[3] if j==0 else RD[1] if j==6 or i==9 and k!=1 or i==10 and k==1 else RD[2])
    part(G,f)
def flag(G,k,up=1,x0=0,lean=0):
    """what stays: the lid's crown in a ring of earth, and the flag"""
    if up==1:flagon(G,x0+1,-2,k,lean)
    else:
        part(G,lambda:rect(G,x0+1,-8,1,7,B[3]))
        part(G,lambda:poly(G,[(x0+3,-9),(x0+7,-8),(x0+9,-3),(x0+6,-4),(x0+3,-3)],lambda i,j,u,v:RD[3] if v<.25 else RD[2] if u<.6 else RD[1]))
    part(G,lambda:ell(G,x0-.5,-1,6.6,5,lambda i,j,u,v,w:None if j>-2 or i>x0-1 else SL[4] if u<-.5 else SL[3] if u<-.1 else SL[2]))
    part(G,lambda:rect(G,x0+2,-3,4,2,lambda i,j,w,h:SL[2 if i<2 else 1]))
    dirt(G,10,1.6,1,x0)
def bury(k):
    G=Grid(52,54,27,52);L=[0,35,80,118,108,50,0,0,0,0][k]
    if k<6:tube(G,0,0,L,inside=0)
    if k==6:tube(G,5,.8);dirt(G,13,2.6,0);clods(G,[(-16,-6,2),(14,-7,2)])
    if k==7:tube(G,15,2.3);dirt(G,14,3.6,1);clods(G,[(-18,-12,2),(16,-13,3),(-14,-18,2),(12,-20,2)])
    if k==8:tube(G,26,3.1);dirt(G,13,2.8,2);clods(G,[(-19,-5,2),(17,-7,2),(14,-14,2)])
    if k==9:flag(G,0,.5)
    return G
add('capsule','bury',[bury(k) for k in range(10)])
def fl_(k):
    G=Grid(32,16,13,15);flag(G,k);return G
add('capsule','flag',[fl_(k) for k in(0,1,2)],True,None,6)
def back(k):
    G=Grid(70,64,35,62)
    if k==0:flag(G,1,1,-1,-0);clods(G,[(-13,-5,2)])
    if k==1:flag(G,2,1,1);clods(G,[(-14,-7,2),(17,-4,2)])
    if k==2:flag(G,0,1,-1);clods(G,[(-15,-12,2),(18,-6,3),(-12,-5,2)])
    if k==3:flagon(G,1,-13,1,-1);tube(G,22,3.1);dirt(G,13,3.4,0);clods(G,[(-18,-10,3),(17,-9,2),(-13,-20,2),(20,-18,2)])
    if k==4:flagon(G,1,-29,2,-2);tube(G,7,1.5);dirt(G,15,4,1);clods(G,[(-22,-17,3),(19,-14,2),(-17,-29,2),(23,-25,3)])
    if k==5:flagon(G,1,-39,0,1);tube(G,-4,0);dirt(G,15,3,2);clods(G,[(-26,-13,2),(24,-16,3),(-21,-26,2)])
    if k==6:
        flagon(G,2,-46,1,1);tube(G,0,0,0,lidup=(1,-9,.2));dirt(G,13,2,0);cloud(G,[(-7,-29,4),(6,-30,4.6),(0,-31,4)]);clods(G,[(-25,-5,2),(25,-6,2)])
    if k==7:
        tube(G,0,0,0);cloud(G,[(-11,-9,7),(11,-9,7.4),(-14,-19,7),(14,-20,7),(-8,-30,7.4),(8,-31,7),(0,-10,8),(0,-20,11),(0,-28,6)]);lidf(G,16,-50,1.1);flagon(G,-23,-45,2,-1)
    if k==8:
        cloud(G,[(-18,-8,6),(18,-8,5.6),(-22,-19,6),(22,-20,6),(-15,-32,6.6),(14,-34,6),(0,-39,5.6),(-20,-13,4),(20,-14,4),(-19,-26,4),(19,-27,4),(-8,-37,4),(8,-38,4)]);lidf(G,24,-42,1.9);flagon(G,-32,-36,0,0)
    if k==9:
        cloud(G,[(-25,-9,3),(-27,-12,2.4)]);cloud(G,[(25,-8,2.6),(28,-10,2.4)]);cloud(G,[(-26,-26,2.6),(-24,-28,2.2)]);cloud(G,[(27,-27,3),(24,-29,2.2)]);cloud(G,[(-14,-42,2.6)]);cloud(G,[(15,-44,2.6),(17,-46,2)])
    return G
def lidf(G,x,y,a):
    P_=T([(-8,0),(-8,-3),(-7,-5),(-4,-7),(4,-7),(7,-5),(8,-3),(8,0)],a,x,y)
    part(G,lambda:poly(G,P_,lambda i,j,u,v:SL[4] if u+v<.5 else SL[3] if u+v<1 else SL[2] if u+v<1.5 else SL[1]))
    part(G,lambda:poly(G,T([(-9,1),(-9,-2),(9,-2),(9,1)],a,x,y),lambda i,j,u,v:B[4] if u+v<.5 else B[3] if u+v<1.1 else B[2]))
add('capsule','back',[back(k) for k in range(10)])
