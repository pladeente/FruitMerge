"""Batch 5: Clean Cut, Fuse Box, Seeing Double, Poles Apart, Ripple Effect, Pulp Fiction. Every frame is drawn from its pose."""
from kit import *
P={};pi=math.pi;rad=math.radians
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];P[id,part_]=dict(f=[x.img() for x in frames],loop=loop,foot=foot or [g.ox,g.oy-1],fps=fps)
B,W_,ST,RD,CR,OR,GR,TE,PL,BL=(C[k] for k in('brass','wood','steel','red','cream','org','grn','teal','plum','blue'))
BK=['#1c1030','#2f2a4a','#4a4668','#6f6c90','#a8a6c4'];SPK=['#fb8500','#ffd43b','#fff3a0','#ffffff'];WH=['#a8a6c4','#d2dcea','#f4f6fb','#ffffff'];PK=['#9c1f57','#d83a7c','#ff6fa3','#ffa9c6','#ffe0ea']
def quad(p,q,r,n=12):return [((1-t/n)**2*p[0]+2*(1-t/n)*t/n*q[0]+(t/n)**2*r[0],(1-t/n)**2*p[1]+2*(1-t/n)*t/n*q[1]+(t/n)**2*r[1]) for t in range(n+1)]
def smoke(G,x,y,r):
    """a puff of three lobes, one outline round them all"""
    def f():
        for a,b,q in((-.8,.2,.66),(.8,.2,.66),(0,-.1,.95)):
            ell(G,x+a*r,y+b*r,q*r,q*r*.85,lambda i,j,u,v,w:WH[3] if j+.5<y-.15*r else WH[2] if j+.5<y+.4*r else WH[1])
    part(G,f)
# ---------------------------------------------------------------- 5.1 clean cut
def slash(t0,t1,w,gap=None):
    """a white lens along the cut, from t0 to t1 of its 26 cells, w its half width in the middle"""
    G=Grid(34,26,17,13);dx,dy=.82,-.572
    def f():
        for j in range(-12,12):
            for i in range(-16,16):
                x,y=i+.5,j+.5;k=(x*dx+y*dy)/13;n=-x*dy+y*dx
                if not t0<=k<=t1:continue
                if gap and abs(k-gap[0])<gap[1]:continue
                m=(k-(t0+t1)/2)/((t1-t0)/2);h=max(.5,w*(1-m*m)**.7)
                if abs(n)<=h:G.put(i,j,'#ffffff' if abs(n)<h*.62 or h<1 else '#e6eef8')
    part(G,f);return G
add('cleanc','slash',[slash(-.95,-.2,1),slash(-.97,.97,2),slash(-.97,.97,1.2),slash(-.6,.97,.6,(.15,.12)),slash(.35,.97,.5,(.62,.1))],False,[17,13])
def gpx(rows,w=11,h=11):
    G=Grid(w,h,w//2,h//2);part(G,lambda:G.px(rows,-(len(rows[0])//2),-(len(rows)//2),dict(a=GREY[1],b=GREY[2],c=GREY[3],w=GREY[4])));return G
add('cleanc','drop',[gpx(['.c..','ccb.','wcbb','cbba','.ba.']),gpx(['.c.','.c.','cwb','cbb','cba','.b.']),gpx(['..c..','wcbba','.bba.'])],True,[5,5])
def slice_(a,b,s):
    """a round slice 9 across; a its turn, b how much of its face we see (below 0 its back)"""
    G=Grid(15,15,7,7);h=4.5*abs(b)
    def f(u,v):
        def e(v,r,rh):return (u/r)**2+(v/max(.45,rh))**2<=1
        if e(v,4.5,h):
            if h<1.2:return GREY[3]
            if not e(v,3.5,h*.76):return GREY[1]
            return GREY[4] if u*s+v<-.6 else GREY[3]
        if any(e(v-k,4.5,h) for k in(.6,1.2,1.8)) and abs(b)<.95:return GREY[1]
        return None
    part(G,lambda:turned(G,.5,.5,rad(a),(-5,-5,5,7),f));return G
for nm,s in(('sliceL',-1),('sliceR',1)):add('cleanc',nm,[slice_(s*a,b,1) for a,b in((18,.98),(40,.62),(70,.22),(100,.62))],True,[7,7])
# ---------------------------------------------------------------- 5.2 fuse box
def spark(G,x,y,k=0):
    Q=[['..y..','.ywy.','ywwwy','.ywy.','..y..'],['y...y','.ywy.','.www.','.ywy.','y...y']][k%2]
    part(G,lambda:G.px(Q,round(x)-2,round(y)-2,dict(y=SPK[1],w='#ffffff')))
WIRE=quad((10,-6),(14,-8.5),(15.8,-5),6)+[(16.2,-3.5),(16.5,-2)]
def box(d,hop=0,sp=None,sm=(),gl=None):
    """d: how far the plunger is pushed in, 0 to 9; hop lifts the box; sp: where on the wire the spark is, 0 to 1"""
    G=Grid(50,46);y0=-hop
    w=[(x,y-hop*max(0,1-n/6)) for n,(x,y) in enumerate(WIRE)]
    part(G,lambda:pipe(G,[(x,y,.8) for x,y in w],[W_[2],W_[3],W_[4]]))
    # the plunger behind the box's lid
    yt=-29+d+y0
    part(G,lambda:rect(G,-1.5,yt+2,3,-14+y0-yt,lambda i,j,w_,h:[ST[3],ST[2],ST[1]][i]))
    part(G,lambda:rect(G,-7,yt,14,3,lambda i,j,w_,h:RD[3] if j==0 and i<9 else RD[1] if j==2 or i>11 else RD[2]))
    if gl is not None:G.put(-5+gl*3,yt,'#ffffff');G.put(-4+gl*3,yt,'#ffffff')
    part(G,lambda:rect(G,-3,-17+y0,6,2,lambda i,j,w_,h:B[4] if i<2 and j==0 else B[3] if i<4 else B[2]))
    def body():
        rect(G,-11,-15+y0,22,14,lambda i,j,w_,h:W_[4] if j==0 and i<15 else W_[1] if i>19 or j==13 else W_[1] if j in(6,) else W_[3] if i<8 else W_[2])
    part(G,body)
    # brass corners
    for sx in(0,1):
        for sy in(0,1):
            for a in range(4):
                for b in range(4-a):
                    i=-11+a if sx==0 else 10-a;j=-15+b+y0 if sy==0 else -2-b+y0
                    G.put(i,j,B[4] if (a+b==0 and sx==0) else B[3] if sx==0 else B[2])
            for a in range(5):
                i=-11+a if sx==0 else 10-a;j=-15+4-a+y0 if sy==0 else -2-4+a+y0
                G.put(i,j,OUT)
    # the painted cherry
    part(G,lambda:ell(G,0,-6.5+y0,3.6,3.5,lambda i,j,u,v,w_:RD[3] if u+v<-.7 else RD[2] if u+v<.6 else RD[1]))
    G.put(-2,-8+y0,'#ffffff');G.put(0,-11+y0,GR[1]);G.put(1,-12+y0,GR[3]);G.put(2,-12+y0,GR[3]);G.put(2,-13+y0,GR[3])
    if sp is not None:
        n=min(len(w)-1,round(sp*(len(w)-1)));spark(G,w[n][0]+.5,min(-4,w[n][1]),int(sp*10)%2)
    for x,y,r in sm:smoke(G,x,y,r)
    return G
add('fusebox','rest',[box(0),box(0,gl=0),box(0,gl=1),box(0,gl=2)],True,None,3)
add('fusebox','act',[box(-1),box(3),box(9),box(10),box(9,2,0),box(9,4,.35,[(-12,-4,2)]),box(9,3,.7,[(-14,-5,3),(5,-22,2)]),box(9,0,1,[(-16,-7,3.4),(6,-25,3)]),box(10,0,None,[(-17,-10,3.2),(7,-29,3.4)]),box(9,0,None,[(-18,-13,2.6),(8,-32,3)]),box(9,0,None,[(-18,-16,2),(9,-34,2.3)]),box(9,0,None,[(-19,-18,1.3),(9,-36,1.6)]),box(9,0,None,[(9,-37,1.1)]),box(9)])
add('fusebox','up',[box(10),box(7),box(4),box(1),box(-1),box(0)])
def wire(k=None):
    """the end of the wire that hangs over the rim into the jar; its first cell is at the foot"""
    G=Grid(13,28,6,4)
    part(G,lambda:pipe(G,[(.5,0,.8),(1.2,5,.8),(.5,10,.8),(-.3,14,.8),(.5,18,.8)],[W_[2],W_[3],W_[4]]))
    if k is not None:
        q=[(.5,1),(1.6,5),(.3,9.5),(-.4,14),(.8,18)][k];spark(G,q[0]+.5,q[1],k)
    return G
add('fusebox','wire',[wire()]+[wire(k) for k in range(5)],False,[6,4])
# ---------------------------------------------------------------- 5.3 seeing double
SH=dict(star=[['...a...','...b...','..bcb..','abcwcba','..bcb..','...b...','...a...'],['..a..','..b..','abwba','..b..','..a..']],
 ring=[['..bbb..','.b...b.','c.....b','c.....b','c.....a','.c...a.','..baa..'],['.cb.','c..b','c..a','.ba.']],
 spark=[['...bc','..bc.','.bcc.','bcwwc','..cb.','.cb..','cb...'],['..c','.c.','cwc','.b.','b..']])
RR=dict(a=RD[1],b=RD[2],c=RD[3],w='#ffffff');BB=dict(a=BL[1],b=BL[2],c=BL[3],w='#ffffff');PP=dict(a=PL[1],b=PL[2],c=PL[3],w='#ffffff')
def twin(nm,k):
    G=Grid(25,13,12,6);big,small=SH[nm]
    d=[0,1,3,5,7][k];R=small if k in(0,4) else big
    def one(x,p):part(G,lambda:G.px(R,round(x)-len(R[0])//2,-(len(R)//2),p))
    if k==0:one(0,PP)
    else:one(d+(k<2),BB);one(-d,RR)
    return G
for nm in SH:add('double2',nm,[twin(nm,k) for k in range(5)],False,[12,6])
def away(D,k):
    """a fruit's outline, D across, that slides off it to both sides: red to the left, blue to the right, and breaks up as it goes"""
    G=Grid(D+24,D+6,D//2+12,D//2+3);r=D/2;c=.5 if D%2 else 0;s=[1,3,6,9][k];lim=[90,90,80,60][k]
    inn=lambda i,j:math.hypot(i+.5-c,j+.5-c)<=r
    N=((1,0),(-1,0),(0,1),(0,-1))
    for sg,R in((1,BL),(-1,RD)):
        for lay in(0,1):
            for j in range(-D//2-2,D//2+3):
                for i in range(-D//2-2,D//2+3):
                    a=abs(math.degrees(math.atan2(j+.5-c,(i+.5-c)*sg)))   # 0 is the side it slides to
                    if a>lim or k==3 and 16<a<30:continue
                    if lay==0 and not inn(i,j) and any(inn(i+p,j+q) for p,q in N):G.put(i+sg*s,j,OUT)
                    if lay==1 and inn(i,j) and not all(inn(i+p,j+q) for p,q in N):G.put(i+sg*s,j,R[3] if j<-r*.3 else R[2])
    return G
for D in(16,27,38):add('double2','slide%d'%D,[away(D,k) for k in range(4)],False,[D//2+12,D//2+3])
# ---------------------------------------------------------------- 5.4 poles apart
def arcp(G,x0,y0,x1,y1,k):
    """a small bolt between two points"""
    n=6;Z=[[0,-1.6,1.4,-1.4,1.6,-1.2,0],[0,1.5,-1.6,1.3,-1.5,1.4,0],[0,-1.2,1.8,-.6,-1.8,1,0]][k%3];Q=[(x0+(x1-x0)*t/n,y0+(y1-y0)*t/n+Z[t]) for t in range(n+1)]
    part(G,lambda:[line(G,*a,*b,lambda *_:'#ffffff' if i%2 else SPK[1]) for i,(a,b) in enumerate(zip(Q,Q[1:]))])
def mag(a,arc_=None,lean=0,rb=0):
    """the magnet turned by a degrees round its upright middle: at 0 red is left, at 180 blue is"""
    G=Grid(44,42);a%=360;ca,sa=math.cos(rad(a)),math.sin(rad(a));cy=-13
    # the back of the cradle
    part(G,lambda:rect(G,-7,-8,14,6,lambda i,j,w,h:W_[1] if j>0 else W_[2]))
    U=[(-1,-10,-28)]+[(-1,-10,y) for y in(-25,-22,-19,-16)]+[(-1,-10*math.cos(t*pi/12),cy+10*math.sin(t*pi/12)*.96-.5) for t in range(7)]
    def half(s):
        R=RD if s<0 else BL;ramp=[R[1],R[2],R[3]]
        pts=[]
        for _,x,y in U:
            X=x*-s*-1 if s>0 else x   # the blue half is the red one on the other side
            X=-x if s>0 else x
            z=X*sa;pts.append((X*ca+lean*(-(y+4))/24,y,3.3+z*.03))
        n=len(pts)
        part(G,lambda:pipe(G,pts[2:],ramp,None))
        part(G,lambda:pipe(G,[pts[0],pts[1],pts[2]],[ST[2],ST[3],'#ffffff'],None))
    o=(-1,1) if sa*1>=0 else (1,-1)   # the far half first
    for s in o:half(s)
    # the cradle's front: two arms and the base
    part(G,lambda:rect(G,-11,-4,22,3,lambda i,j,w,h:W_[4] if j==0 and i<13 else W_[3] if i<9 else W_[2] if i<18 else W_[1]))
    for s in(-1,1):part(G,lambda:poly(G,[(s*4,-4),(s*10,-4),(s*9,-9),(s*6.5,-9)],lambda i,j,u,v:W_[3] if s<0 else W_[2]))
    if arc_ is not None:
        x=10*abs(ca)-3.5
        if x>1.5:arcp(G,-x+lean,-28.5,x+lean-1,-28.5,arc_)
        else:spark(G,0,-34,arc_)
    return G
for nm,a0 in(('',0),('b',180)):
    add('poles','rest'+nm,[mag(a0),mag(a0),mag(a0,0),mag(a0,1)],True,None,4)
    add('poles','act'+nm,[mag(a0-8,None),mag(a0+15,0),mag(a0+40,1),mag(a0+66,2),mag(a0+90),mag(a0+114,1),mag(a0+140,2),mag(a0+168,0),mag(a0+190,1),mag(a0+186,2),mag(a0+176,None),mag(a0+180)])
# ---------------------------------------------------------------- 5.5 ripple effect
def wave(k,s):
    """one wave front across the jar; k its step of 8, s 0 strong, 1 half, 2 faint"""
    G=Grid(130,10,65,5);A=[2,1.5,1][s]
    for lay in(0,1):
        for i in range(-65,65):
            y=round(A*math.sin((i+k*65/16+1.3)*2*pi/32.5)+(.6*math.sin((i+k*65/16)*4*pi/32.5) if s==0 else 0))
            if s==2 and (i+65+k*65/16)%16.25<6:continue
            T_=[[PK[3],'#ffffff',PK[2],PK[1]],['#ffffff',PK[2]],[PK[3]]][s]
            for n,c in enumerate(T_):
                j=y+n-len(T_)//2
                if lay:G.put(i,j,c)
                else:
                    for a,b in((0,1),(0,-1),(1,0),(-1,0)):G.put(max(-65,min(64,i+a)),j+b,OUT)
    return G
for s,nm in enumerate(('strong','half','faint')):add('after','wave'+('',)[0]+nm,[wave(k,s) for k in range(8)],True,[65,5])
DIRT=[C['dirt'][k] for k in range(len(C['dirt']))]
def dust(k):
    G=Grid(40,20)
    for x,r0,v in((-9,2.6,-1),(0,3.2,0),(9,2.6,1)):
        r=r0*[.6,1,1.15,1,.7,.4][k];y=-2-r-[0,1,2,3.4,5,6.4][k]*(1 if v else 1.3)
        part(G,lambda:ell(G,x+v*k*.9,y+.6,r,r*.85,lambda i,j,u,v_,w:CR[3] if u+v_<-.2 else CR[2] if u+v_<.7 else CR[1]))
    for x,vx,vy in((-5,-1.3,4.6),(4,1.1,5.4),(-12,-.9,3),(12,1,3.4)):
        y=-3-vy*k+.95*k*k
        if y<=-2:part(G,lambda:rect(G,round(x+vx*k),round(y),2,1 if k%2 else 2,W_[1]))
    return G
add('after','dust',[dust(k) for k in range(6)])
def shake_(a=0,x=0,crack=1,drip=0,slop=(),up=0,gl=None):
    """a tall milkshake on a cracked piece of ground; a its lean, crack how wide the ground is open"""
    G=Grid(42,42)
    D=['#5a3418','#7d4a22','#a5682f','#c98a48']
    def ground(s):
        def f():
            for j in range(-7,-1):
                z=[0,1,0,-1,0,1][j+7];e=crack/2
                for i in range(-10,10):
                    if (i<z-e if s<0 else i>=z+e):
                        G.put(i,j,(GR[3] if s<0 else GR[2]) if j==-7 else GR[1] if j==-6 and i%3 else D[2] if s<0 and j<-3 else D[1] if j<-2 or s<0 else D[0])
        part(G,f)
    ground(-1);ground(1)
    for j in range(-7,-1):
        for i in range(-4,5):
            if not G.get(i,j):G.put(i,j,BK[0] if 0 else OUT)
    # the glass: foot, bowl full of shake, cream, cherry, straw
    def f(u,v):
        y=-v   # height over the ground
        if y<1.6:return None if abs(u)>4.2 else (BL[4] if u<1 else '#8fa3bd')
        if y<3:return None if abs(u)>1.3 else '#c9f0ff'
        if y<15:
            w=3.4+(y-3)*.2
            if abs(u)>w:return None
            if u<-w+1.1:return '#ffffff' if y<13 and y>5 else '#c9f0ff'
            if u>w-1:return '#8fd6ee'
            if y<4.2:return PK[1]
            return PK[3] if u<-1.2 else PK[2] if u<2.4 else PK[1]
        return None
    def top(u,v):
        y=-v
        if y<14 or y>19.5:return None
        w=[6,6.2,5.6,4.2,3,1.6][min(5,int(y-14))]
        if abs(u)>w:return None
        return '#ffffff' if u+ (y-16)*-.4<.5 else '#f4e6ec' if u<w-1.6 else '#d8c0cf'
    oy=-7-up
    part(G,lambda:turned(G,x+3.2+a*.27,oy-16-.0,rad(a+14),(-1.2,-7,1.2,5),lambda u,v:RD[2] if math.floor(v)%4<2 else '#ffffff'))
    part(G,lambda:turned(G,x,oy,rad(a),(-8,-21,8,0),f))
    part(G,lambda:turned(G,x,oy,rad(a),(-8,-21,8,0),top))
    if gl is not None:
        for q in(0,1,2):G.put(x-1+gl,oy-6-q-gl*2,PK[4])
    if drip:
        for dx,l in((-4,drip),(2,max(0,drip-2))):
            if l>0:
                X=x+dx+math.sin(rad(a))*12;part(G,lambda:rect(G,X,oy-14,2,l+1,lambda i,j,w,h:'#ffffff' if i==0 else '#f4e6ec'))
    cx,cy_=x+math.sin(rad(a))*20-1,oy-math.cos(rad(a))*20.2
    part(G,lambda:ell(G,cx,cy_,2.3,2.2,lambda i,j,u,v,w:'#ffffff' if u<-.3 and v<-.3 and w>.5 else RD[3] if u+v<-.4 else RD[2] if u+v<.7 else RD[1]))
    for X,Y,r in slop:part(G,lambda:ell(G,X,Y,r,r,lambda i,j,u,v,w:PK[4] if u+v<-.4 else PK[3] if u+v<.5 else PK[2]))
    return G
add('after','rest',[shake_(),shake_(gl=0),shake_(gl=1),shake_(gl=2)],True,None,3)
add('after','act',[shake_(a=-3,crack=1),shake_(a=9,crack=2,up=1,slop=[(10,-24,1.6)]),shake_(a=-12,crack=3,up=2,drip=2,slop=[(13,-25,2),(-12,-25,1.7)]),shake_(a=11,crack=4,up=1,drip=4,slop=[(15,-21,2),(-14,-26,2.1),(10,-29,1.5)]),shake_(a=-9,crack=5,up=1,drip=5,slop=[(16,-14,1.8),(-16,-22,2),(13,-29,1.8)]),shake_(a=8,crack=5,drip=6,slop=[(-17,-14,1.8),(15,-24,1.8)]),shake_(a=-6,crack=5,drip=6,slop=[(16,-15,1.7)]),shake_(a=5,crack=4,drip=5),shake_(a=-4,crack=3,drip=4),shake_(a=3,crack=2,drip=3),shake_(a=-2,crack=1,drip=1),shake_()])
# ---------------------------------------------------------------- 5.6 pulp fiction
JW=lambda j:5.4+(-15-j)*.11   # half the inside of the jug at row j
def body(press=0,lid=0,lt=0,sh=0):
    """the blender on the book, its jug empty; press the button, lid how far the lid has jumped, lt how far it has slipped to the side"""
    G=Grid(40,46)
    # the paperback
    def book():
        for j in range(5):
            for i in range(24):
                if 0<j<4 and i>=23:continue
                c=(OR[3] if i<14 else OR[2]) if j==0 else OR[0] if j==4 else (OR[2] if j==1 else OR[1]) if i<3 else CR[3] if j!=2 else CR[1] if i%7 else CR[3]
                G.put(i-12,j-6,c)
        G.put(10,-7,OR[2]);G.put(11,-7,OR[3]);G.put(11,-6,CR[2])   # a dog-eared corner
    part(G,book)
    for j in(-5,-4,-3):G.put(-9,j,OUT)
    # the steel base
    part(G,lambda:poly(G,[(-9.5,-6.4),(9.5,-6.4),(7.4,-14),(-7.4,-14)],lambda i,j,u,v:'#ffffff' if i==-7 and j<-8 else ST[3] if i<-3 else ST[2] if i<5 else ST[1]))
    part(G,lambda:rect(G,-2,-11+press,4,3-press,lambda i,j,w,h:RD[3] if i+j==0 else RD[2] if i<3 else RD[1]))
    # the handle, then the jug
    part(G,lambda:pipe(G,[(6,-28.3,1),(10.2,-28.3,1),(11,-26,1),(10.6,-21.5,1),(7,-18,1)],[BK[1],BK[2],BK[3]]))
    def jug():
        for j in range(-31,-14):
            w=JW(j)+1
            for i in range(-9,10):
                x=i+.5-sh
                if abs(x)<=w:G.put(i,j,'#ffffff' if x<-w+1 else '#8fd6ee' if x>w-1 else '#dff6ff')
    part(G,jug)
    ly=-35-lid
    def lid_():
        for i in range(-7,8):
            for j in range(4):
                if j==0 and abs(i)==7:continue
                G.put(i+lt,ly+j,BK[3] if j==0 and i<2 or i==-7 else BK[2] if i<3 else BK[1])
    part(G,lid_)
    part(G,lambda:rect(G,-2+lt,ly-2,4,2,lambda i,j,w,h:RD[3] if i==0 else RD[2] if i<3 else RD[1]))
    return G
TOP=[-18,-21,-24,-27,-30]
def juice(l,w_=None,sh=0):
    """what is in the jug, grey; l its height 0 to 4; w_ the step of the whirl"""
    G=Grid(40,46)
    def f():
        for j in range(-31,-14):
            w=JW(j)
            for i in range(-9,10):
                x=i+.5-sh
                if abs(x)>w:continue
                top=TOP[l]
                if w_ is not None:top+=3.2-3.6*(abs(x)/w)**2+(.6 if (i+w_)%5<2 else 0)   # the whirl sinks in the middle
                if j<top:continue
                c=GREY[4] if j<top+1 else GREY[3] if x<1 else GREY[2]
                if w_ is not None and j>=top+1 and (j*2+round(x*1.1)+w_*3)%9<2:c=GREY[1] if x>0 else GREY[2]
                if j>=top+2 and x<-w+1.5:c=GREY[4]
                G.put(i,j,c)
    f()
    if w_ is not None:
        # bits of fruit go round: near ones lighter and whole, far ones dark and small
        for n in range(4):
            a=w_*pi/6*1+n*pi/2;y=-17-n*2.6;x=math.cos(a)*(JW(y)-1.6);near=math.sin(a)>0
            if not G.get(x-.5,y) or not G.get(x+.5,y+1):continue
            if near:G.put(x-.5+sh,y,GREY[4]);G.put(x+.5+sh,y,GREY[1]);G.put(x-.5+sh,y+1,GREY[1]);G.put(x+.5+sh,y+1,GREY[1])
            else:G.put(x+sh,y,GREY[1])
    return G
add('jbar','rest',[body()],True,None,1)
add('jbar','juice',[juice(l) for l in range(5)],False,None,1)
SHV=[0,1,0,-1]
add('jbar','act',[body(2,[1,2,0][k%3],[1,0,0,-1,0,0][k%6],0) for k in range(12)],True)
add('jbar','whirl',[juice(3,k) for k in range(12)],True)
