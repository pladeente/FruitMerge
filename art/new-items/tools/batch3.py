"""Batch 3: Flippers, Pinball Machine, Ping Pong, Plank, Boomerang, Joystick. Every frame is drawn from its pose."""
from kit import *
P={};pi=math.pi;rad=math.radians
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];P[id,part_]=dict(f=[x.img() for x in frames],loop=loop,foot=foot or [g.ox,g.oy-1],fps=fps)
B,W_,ST,RD,CR,OR,GR,TE,PL,BL=(C[k] for k in('brass','wood','steel','red','cream','org','grn','teal','plum','blue'))
BK=['#1c1030','#2f2a4a','#4a4668','#6f6c90','#a8a6c4'];WH=['#a8a6c4','#d2dcea','#ffffff']
BULB=['#a85a12','#e09600','#ffd43b','#fff3a0','#ffffff']
def puff(G,x,y,r):part(G,lambda:ell(G,x,y,r,r,lambda i,j,u,v,w:'#ffffff' if u+v<.35 else '#d6cee4'))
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
# ---------------------------------------------------------------- 3.1 flippers
def flipper(s,a,py=-19,w=116,h=62,hid=False):
    """s 1 the left one (its tip points right), -1 the right one; a its angle in degrees, + is tip down; the pivot stands py over the floor"""
    G=Grid(w,h,26 if s>0 else w-26,h-4)
    L=38;ca,sa=math.cos(rad(a)),math.sin(rad(a));tx,ty=s*L*ca,py+L*sa
    # the post it turns on
    if py<-4:
        part(G,lambda:rect(G,-3,py,6,-py-2,lambda i,j,ww,hh:ST[3] if i<2 else ST[2] if i<4 else ST[1]))
        part(G,lambda:rect(G,-6,-3,12,3,lambda i,j,ww,hh:ST[3] if j==0 else ST[2] if i<8 else ST[1]))
    nx,ny=-s*sa*s,ca   # square to it, pointing down
    def col(i,j,t,n,d):
        x,y=i+.5,j+.5-py;k=(x*s*ca+y*sa)/L;q=-x*s*sa+y*ca   # along 0..1, across in cells, + below
        q=q if True else 0;r=4.4-1.5*max(0,min(1,k))
        if .12<k<1.0 and abs(q-.2)<1.05:return '#ffffff' if q<.3 else '#d2dcea'
        z=q/r;lt=-z*(1 if ca>0 else -1)
        return RD[4] if lt>.8 and .1<k<.9 else RD[3] if lt>.42 else RD[2] if lt>-.5 else RD[1]
    solid(G,lambda:cap(G,0,py,4.4,tx,ty,2.9,col))
    part(G,lambda:ell(G,0,py,2.5,2.5,S(ST,.3)));G.put(-1,py-1,'#ffffff')
    if hid:G.erase(lambda i,j:j>=0)
    return G
FL=[20,8,-8,-21,-30,-26,4,24]
OUTP=[(0,74),(-7,62),(-15,45),(-22,30),(-20,16),(-19,20)]
for s,n in((1,'left'),(-1,'right')):
    add('flip',n,[flipper(s,a) for a in FL],False,None)
    add('flip',n+'out',[flipper(s,a,py,hid=k<4) for k,(py,a) in enumerate(OUTP)],False,None)
def lamp(k):
    """0 on, 1 off, 2 3 4 going out: flares up, sinks to red, a thread of smoke"""
    G=Grid(19,20,9,14)
    part(G,lambda:rect(G,-2,2,5,2,lambda i,j,w,h:B[3] if i<2 else B[2] if i<4 else B[1]))
    R=[BULB[1:4],BK[1:4],BULB[2:],RD[1:4],BK[1:4]][k]
    part(G,lambda:G.px(['.cbb.','cwbbb','cbbba','bbbaa','.baa.'],-2,-3,dict(a=R[0],b=R[1],c=R[2],w='#ffffff' if k in(0,2,3) else BK[4])))
    if k==2:
        for x,y,w,h in((0,-8,1,2),(-4,-7,1,1),(4,-7,1,1)):part(G,lambda:rect(G,x,y,w,h,BULB[3]))
    if k==4:part(G,lambda:[G.put(x,y,'#d6cee4') for x,y in((0,-7),(1,-8),(1,-9),(0,-10),(0,-11))])
    return G
add('flip','lampon',[lamp(0)],False,[9,14]);add('flip','lampoff',[lamp(1)],False,[9,14]);add('flip','lampout',[lamp(2),lamp(3),lamp(4)],False,[9,14])
def bar():
    G=Grid(60,12,30,6)
    part(G,lambda:rect(G,-28,-2,56,5,lambda i,j,w,h:ST[3] if j==0 else ST[2] if j<3 and i<44 else ST[1]))
    for x in(-27,26):G.put(x,0,ST[0])
    for k in range(6):rect(G,-23+k*9,-1,1+0,1,ST[0])
    return G
add('flip','bar',[bar()],False,[30,6])
# ---------------------------------------------------------------- 3.2 pinball machine
def minifl(G,s,a,y):
    L=8;px,py=s*12,y;tx,ty=px-s*L*math.cos(rad(a)),py+L*math.sin(rad(a))
    part(G,lambda:cap(G,px,py,2,tx,ty,1.4,lambda i,j,t,n,d:RD[3] if j+.5<py+(ty-py)*t-.3 else RD[2]))
    G.put(px-.5,py-.5,'#ffffff')
SYM=[RD[2],B[3],GR[3],BL[3],OR[2]]
def drum(G,x,y,k,spin):
    """a drum 5 wide 8 tall behind its window: a dot of colour in the middle at rest, bands that run down while it spins"""
    for j in range(8):
        for i in range(5):
            sh=j in(0,7)
            c='#ecd0a6' if sh or i==4 else '#fff2d8' if i>0 else '#ffffff'
            if spin is not None:
                q=(j-spin*3-k*2)%8;c=SYM[(k+spin)%5] if q in(0,1) and 1<=i<=3 else SYM[(k+spin+2)%5] if q==4 and 1<=i<=3 else c
            elif 2<=j<=5 and 1<=i<=3:   # a cherry, a lemon, a lime
                q=[['..g','.g.','rrr','rrr'],['.yy','yyy','yyy','yy.'],['lll','lll','lll','.l.']][k][j-2][i-1]
                c={'g':GR[2],'r':RD[2],'y':B[3],'l':GR[3],'.':c}[q]
            G.put(x+i,y+j,c)
BP=[(x,-32) for x in range(-18,19,6)]+[(20,-26),(20,-20),(20,-14)]+[(x,-10) for x in range(18,-19,-6)]+[(-20,-14),(-20,-20),(-20,-26)]
def pinm(t=0,flash=None,spin=(None,)*3,fl=0,wink=0,dx=0):
    """the head of the table. t runs the bulbs, flash 1 all on, 0 every second, fl the angle of the flippers from 24 down to -30 up"""
    G=Grid(60,44)
    # the foot with the two flippers, the lower end of the table seen from the front
    part(G,lambda:poly(G,[(-18,-9),(18,-9),(20,-1),(-20,-1)],lambda i,j,u,v:TE[1] if j<-3 and abs(i+.5)<17 else PL[2] if i<-6 else PL[1]))
    rect(G,-20,-2,40,1,lambda i,j,w,h:PL[3] if i<14 else PL[2])
    for x,y in((-3,-7),(2,-7),(0,-5)):G.put(x,y,TE[3])
    a=20-fl*36
    for s in(-1,1):minifl(G,s,a,-5)
    # the box: a purple frame, its bulbs, a picture behind glass
    part(G,lambda:rect(G,-21+dx,-33,42,25,lambda i,j,w,h:PL[4] if j==0 and i<30 or i==0 else PL[0] if j==h-1 or i==w-1 else PL[2] if i+j<46 else PL[1]))
    part(G,lambda:rect(G,-17+dx,-29,34,17,lambda i,j,w,h:BL[1] if (i-9)*.6+j>14 or i>16 else BL[2]))
    # rays behind the cherry
    for i in range(0,17):
        for j in range(17):
            u,v=i-8+.5,j-9+.5;q=math.atan2(v,u)
            if int((q+pi)/(pi/6))%2==0:G.put(-17+i+dx,-29+j,BL[3])
    # the cherry, cheeky: one brow up, a side smile, its tongue out while it winks
    cx,cy=-8.5+dx,-19
    part(G,lambda:ell(G,cx,cy,5.6,5.4,lambda i,j,u,v,w:RD[3] if u+v<-.72 else RD[2] if u+v<.6 else RD[1]))
    for x,y in((-9,-25),(-8,-26),(-7,-27),(-6,-28)):G.put(x+dx,y,GR[1])
    part(G,lambda:G.px(['.gg','ggd'],-5+dx,-28,dict(g=GR[3],d=GR[2])))
    X=int(cx-.5)
    eye=lambda x,w:[G.put(X+x,-21+j,c) for j,c in enumerate(('#ffffff',OUT))] if not w else [G.put(X+x-1+i,-20,OUT) for i in range(3)]
    eye(-2,0);eye(2,wink)
    G.put(X-3,-22,'#ffffff') if 0 else None
    for x,y in((-2,-17),(-1,-16),(0,-16),(1,-16),(2,-17),(3,-18)):G.put(X+x,y,'#6a1236')
    if wink:G.put(X+1,-15,'#ff8fab');G.put(X+2,-15,'#ff8fab');G.put(X+2,-16,'#ff8fab')
    # the reel: three drums in a brass frame
    part(G,lambda:rect(G,-2+dx,-25,19,10,lambda i,j,w,h:B[4] if j==0 and i<9 else B[3] if i<12 else B[2]))
    for k in range(3):
        D=Grid(5,8,0,0);drum(D,0,0,k,spin[k])
        for (x,y),c in D.c.items():G.put(-1+k*6+x+dx,-24+y,c)
    for x in(4,10):rect(G,x+dx,-24,1,8,OUT)
    # bulbs
    for k,(x,y) in enumerate(BP):
        on=(k-t)%4==0 if flash is None else True if flash==1 else k%2==flash//2
        R=BULB[2:] if on else [B[0],B[1],B[2]]
        part(G,lambda:rect(G,x-1+dx,y,2,2,lambda i,j,w,h:R[2] if i+j==0 else R[1] if i+j==1 else R[0]),soft=0)
    return G
add('pinm','rest',[pinm(t) for t in range(4)],True,None,4)
N_=None
ACT=[dict(t=0,fl=0),dict(flash=1,spin=(0,0,0),fl=1.1),dict(flash=2,spin=(1,1,1),fl=1,dx=-1,wink=1),dict(flash=0,spin=(2,2,2),fl=.3,wink=1),dict(flash=1,spin=(3,3,3),fl=0,dx=1,wink=1),dict(flash=2,spin=(4,4,4),fl=1.1,wink=1),
 dict(flash=0,spin=(5,5,5),fl=1,wink=1,dx=-1),dict(flash=1,spin=(N_,6,6),fl=.3,wink=1),dict(flash=2,spin=(N_,7,7),fl=0,wink=1),dict(flash=0,spin=(N_,N_,8),wink=1),dict(flash=1,spin=(N_,N_,9),wink=1),dict(flash=1,wink=1),dict(flash=2),dict(t=0)]
add('pinm','act',[pinm(**k) for k in ACT],False)
def ring(D,k):
    """a bumper's lit ring, outside the fruit: tight, wide and white, wide and broken, last dashes"""
    G=Grid(D+22,D+22,(D+22)//2,(D+22)//2);r=D/2+1.2
    r0,r1=[(r,r+3),(r,r+5),(r+2.4,r+5.6),(r+4.4,r+6.6)][k];n=12 if D<50 else 16
    def f():
        for j in range(-G.oy+1,G.oy-1):
            for i in range(-G.ox+1,G.ox-1):
                d=math.hypot(i+.5,j+.5);a=(math.atan2(j+.5,i+.5)/(2*pi)*n+.25)%1
                if r0<=d<=r1 and (k<2 or a<[0,0,.68,.34][k]):
                    lt=-(i*.6+j*.75)/d
                    G.put(i,j,[RD[3] if lt>.2 else RD[2] if lt>-.5 else RD[1],('#ffffff' if d<r0+2.2 else BULB[2] if lt>-.3 else BULB[1]),BULB[3] if lt>.1 else BULB[2],BULB[2]][k])
    part(G,f)
    if k==0:
        for q in range(n):
            a=q/n*2*pi;x,y=math.cos(a)*(r+1.5),math.sin(a)*(r+1.5);G.put(x,y,BULB[3])
    return G
for D in(40,46,52,60):add('pinm','bump%d'%D,[ring(D,k) for k in range(4)],False,[(D+22)//2]*2)
# ---------------------------------------------------------------- 3.3 ping pong
def bat(s,a=0,gl=0,hop=0):
    """s -1 the left red one, 1 the right blue one; a degrees, + leans to the middle of the rim"""
    G=Grid(56,34);R=RD if s<0 else BL;q=rad(a)*-s;b=lambda x,y:T([(x,y)],q,0,-3-hop)[0]
    # handle, then the head over it, then the stand over the handle
    h0,h1=b(0,-1),b(0,-8)
    part(G,lambda:limb(G,*h0,1.7,*h1,1.7,W_,.12))
    c=[round(v) for v in b(0,-13)]
    def head():
        def f(i,j,u,v,w):   # flat rubber on a wooden blade: its edge shows all round, a band of shine crosses it
            if 1-w*w>.72:return W_[4] if u+v<.3 else W_[3]
            z=(i+.5-c[0])+(j+.5-c[1]);g0=[-4,-2,0][gl%3]
            return R[3] if g0-1.5<=z<g0+.5 else R[2] if z<5 else R[1]
        ell(G,c[0],c[1],6.95,7.3,f)
    def wood():
        x0,y0=b(-3.6,-8.9);x1,y1=b(3.6,-8.9);x2,y2=b(1.9,-5.8);x3,y3=b(-1.9,-5.8);poly(G,[(x0,y0),(x1,y1),(x2,y2),(x3,y3)],lambda i,j,u,v:W_[4] if u<.45 else W_[3])
    solid(G,head);part(G,wood)
    part(G,lambda:poly(G,[(-4,-4),(4,-4),(5,-1),(-5,-1)],lambda i,j,u,v:W_[4] if j==-4 and i<2 else W_[3] if i<1 else W_[2]))
    return G
SW=[-14,-26,8,44,52,18,-7,0]
for s,n in((-1,'left'),(1,'right')):
    add('ping',n,[bat(s,0,g) for g in(0,1,2,1)],True,None,3)
    add('ping',n+'act',[bat(s,a) for a in SW],False)
def net(k=0):
    G=Grid(32,16)
    def mesh():
        for i in range(-10,10):
            for j in range(0,6):G.put(i,-7+j,'#ffffff' if j==0 else '#d2dcea' if (i+10)%3==0 or j==3 else BK[2])
    part(G,mesh)
    for s in(-1,1):part(G,lambda:rect(G,s*10-(1 if s>0 else 1),-8,2,7,lambda i,j,w,h:ST[3-i*1] if j else '#ffffff'))
    return G
add('ping','net',[net()],False)
def pball(k):
    G=Grid(23,23,11,11);r=[2.4,3.2,3.2,2.6][k]
    if k in(1,2):
        n=5;R0,R1=(7.6,3.6) if k==1 else (9.4,4.6)
        pts=[((R0 if q%2==0 else R1)*math.sin(q*pi/n)+.5,-(R0 if q%2==0 else R1)*math.cos(q*pi/n)+.5) for q in range(2*n)]
        part(G,lambda:poly(G,pts,lambda i,j,u,v:BULB[3] if u+v<.8 else BULB[2]))
    if k==3:
        for q in range(5):
            a=q*2*pi/5-pi/2;part(G,lambda:rect(G,math.cos(a)*8,math.sin(a)*8,1,1,BULB[2]))
    part(G,lambda:ell(G,.5,.5,r,r,lambda i,j,u,v,w:'#ffffff' if u+v<.5 else '#d2dcea'))
    return G
add('ping','ball',[pball(k) for k in range(4)],False,[11,11])
# ---------------------------------------------------------------- 3.4 plank
KN=[(-27,2),(11,4),(30,1)]
def grain(x,y):
    """the plank's own grain, x along it from its middle, y 0 to 6 from the top: the same board in every stage"""
    c=[W_[4],W_[3],W_[3],W_[3],W_[2],W_[2],W_[1]][max(0,min(6,y))]
    for kx,ky in KN:
        d=math.hypot((x-kx)/2.4,(y-ky)/1.1)
        if d<.55:return W_[1]
        if d<1.2:return W_[2] if y<5 else W_[1]
    g=hs(round(y)*3+1,math.floor((x+80+y*9)/13))
    if y in(2,3,5) and g>.35 and (x+80+y*9)%13<9:c=W_[2] if y<4 else W_[1]
    return c
def nail(G,x,y):
    part(G,lambda:rect(G,x-1,y,3,2,lambda i,j,w,h:ST[4] if i+j==0 else ST[3] if i<2 and j==0 else ST[2]))
def splint(G,x,y,a,l,c=None):
    dx,dy=math.cos(a)*l/2,math.sin(a)*l/2;part(G,lambda:line(G,x-dx,y-dy,x+dx,y+dy,lambda i,j,k:W_[4] if k<l/2 else W_[3]))
def pl_end(s):
    G=Grid(16,11,0 if s<0 else 15,5)
    def b():
        for i in range(14):
            for j in range(7):
                if i==0 and j in(0,6):continue
                x=i+2 if s<0 else 13-i;G.put(x-(0 if s<0 else 15)+(0 if s<0 else 0),j-3,grain(-40+i if s<0 else 39-i,j))
    G.ox=0 if s<0 else 15
    part(G,b);nail(G,(6 if s<0 else -6),-2)
    return G
def pl_mid():
    G=Grid(16,11,0,5)
    for i in range(16):
        for j in range(7):
            c=[W_[4],W_[3],W_[3],W_[3],W_[2],W_[2],W_[1]][j]
            if (j,i) in((2,2),(2,3),(2,4),(2,5),(2,6),(2,7),(2,8),(3,9),(3,10),(3,11),(3,12),(3,13)):c=W_[2]
            if j==5 and i in(0,1,2,3,4,11,12,13,14,15):c=W_[1]
            G.put(i,j-3,c)
        G.put(i,-4,OUT);G.put(i,4,OUT)
    return G
add('plank','left',[pl_end(-1)],False,[2,5]);add('plank','mid',[pl_mid()],False,[0,5]);add('plank','right',[pl_end(1)],False,[13,5])
SAG=[0,2,4,6.5,8.5,11]
def board(G,y_of,x0,x1,tear=None):
    """columns of the board from x0 to x1, y_of(x) the row of its top"""
    def f():
        for x in range(x0,x1):
            y=round(y_of(x+.5))
            for j in range(7):
                if x in(-39,38) and j in(0,6):continue
                if tear and tear(x,j):continue
                G.put(x,y+j,grain(x,j))
    part(G,f)
def stage(k):
    G=Grid(88,34,44,9);s=SAG[k];f=lambda x:-3+s*(1-(x/39)**2)
    if k>=4:f=lambda x:-3+s*(.62*(1-(x/39)**2)+.38*(1-abs(x)/39))
    board(G,f,-39,39)
    nail(G,-35,round(f(-35))+1);nail(G,34,round(f(34))+1)
    m=round(f(0));K='#40242c'
    # the crack runs up from the underside, where the board is stretched most
    CRK=[[],[],[],[(0,6),(0,5),(1,4),(1,3)],[(-1,6),(0,6),(0,5),(1,4),(1,3),(0,2),(2,3),(3,3),(4,3),(5,3),(-1,4),(-2,4),(-3,4),(-4,4)],
     [(-2,6),(-1,6),(0,6),(1,6),(0,5),(1,5),(1,4),(1,3),(0,2),(0,1),(1,1),(2,3),(3,3),(4,3),(5,3),(6,2),(7,2),(8,2),(9,2),(-1,4),(-2,4),(-3,4),(-4,4),(-5,5),(-6,5),(-7,5),(-8,5)]][k]
    for x,j in CRK:G.put(x,round(f(x+.5))+j,OUT if j>1 else K)
    if k==4:splint(G,-5,m+8,.5,3)
    if k==5:
        for x,y,a,l in((-7,m+8,.5,5),(6,m+8,-.7,4),(1,m+10,1.5,4),(3,m-3,-.9,4)):splint(G,x,y,a,l)
    return G
add('plank','stage',[stage(k) for k in range(6)],False,[44,8],1)
def half(G,s,px,py,a,nl=True):
    """one broken half, its nailed end at px,py (the top of the board), turned by a. Every cell is asked for, so it stays whole when it turns"""
    ca,sa=math.cos(a),math.sin(a)
    def f():
        for j in range(-G.oy+1,G.h-G.oy-1):
            for i in range(-G.ox+1,G.w-G.ox-1):
                x,y=i+.5-px,j+.5-py;u,v=(x*ca+y*sa),(-x*sa+y*ca)
                if s<0:X=-39+u
                else:X=39+u
                J=math.floor(v)
                if not 0<=J<7:continue
                e=[3,1,4,0,-2,2,-1][J]   # the torn end, its teeth fit the other half's
                if (s<0 and not(-39<=X<e-1)) or (s>0 and not(e<X<=39)):continue
                G.put(i,j,W_[4] if (s<0 and X>e-2.2) or (s>0 and X<e+1.2) else grain(math.floor(X),J))
    part(G,f)
    if nl:
        u,v=(4,1.6) if s<0 else (-5,1.6);nail(G,math.floor(px+u*ca-v*sa),math.floor(py+u*sa+v*ca))
def brk(k):
    G=Grid(104,122,52,26)
    # the halves swing down on their nails, the nails let go, they fall
    A=[.3,.52,.8,1.02,1.12,1.18,1.24,1.3][k];D=[0,0,1,4,10,19,31,46][k]
    if 1:
        for s in(-1,1):half(G,s,s*39,-3+D,-s*A if s>0 else A)
    SP=[(-5,1,-.9,-2.0,.3,5),(5,0,.8,-2.5,-.7,4),(0,2,.1,-3.3,1.2,4),(-10,2,-1.3,-1.5,.9,3),(10,2,1.4,-1.6,-.3,5),(1,14,-.2,.6,2.1,3)]
    for n,(x,y,vx,vy,a,l) in enumerate(SP):
        t=k+1.6;yy=y+vy*t*1.5+.62*t*t
        if yy<92:splint(G,x+vx*t*1.6,yy,a+t*.7*(1 if n%2 else -1),l)
    return G
add('plank','break',[brk(k) for k in range(8)],False,[52,25])
# ---------------------------------------------------------------- 3.5 boomerang
def boom(a):
    G=Grid(23,23,11,11)
    V=rad(52);arm=8.6;e=[(arm*math.cos(V*s),arm*math.sin(V*s)) for s in(-1,1)];cxx=2.9
    pt=lambda x,y:T([(x-cxx,y)],a,.5,.5)[0]
    k0=pt(0,0);ends=[pt(*q) for q in e]
    def f():
        for (x,y) in ends:
            dx,dy=x-k0[0],y-k0[1];L=math.hypot(dx,dy)
            def c(i,j,t,n,d):
                lt=-((i+.5-k0[0]-dx*t)*.6+(j+.5-k0[1]-dy*t)*.75)
                if .46<t<.66:return ('#ffffff' if lt>.2 else '#d2dcea')
                if .7<t<.9 :return (TE[3] if lt>.5 else TE[2] if lt>-.5 else TE[1])
                return W_[4] if lt>.7 else W_[3] if lt>-.5 else W_[2]
            cap(G,*k0,2.1,x,y,1.5,c)
    solid(G,f);return G
add('boomer','spin',[boom(k*pi/4) for k in range(8)],True,[11,11])
def trail(k):
    """three dashes on a curve behind it, it flies to the upper right; they go out from the back"""
    G=Grid(40,30,37,4);R=30
    for n in range(3):
        if n>2-k:continue
        l=[.17,.14,.1][n]-(0.02*k);a0=.1+n*.34
        p=[(-R*math.sin(a0+l*t/6),R*(1-math.cos(a0+l*t/6))*1.5) for t in range(7)]
        part(G,lambda:pipe(G,[(x,y,1.1 if n<2 else .75) for x,y in p],['#ffffff'],lambda t,*_:'#ffffff' if t<.6 else '#d2dcea'))
    return G
add('boomer','trail',[trail(k) for k in range(3)],False,[37,4])
def catch(k):
    G=Grid(33,33,16,16)
    if k<3:
        for q in range(6):
            if k==2:a=q*pi/3+.25;puff(G,.5+math.cos(a)*10,.5+math.sin(a)*10,2+(q%2)*.5)
        if k<2:   # one cloud with lobes, then a ring of it
            def cl():
                for q in range(6):
                    a=q*pi/3+.25;r=[4.2,7.4][k];ell(G,.5+math.cos(a)*r,.5+math.sin(a)*r,*[[3,3.2][k]]*2,lambda i,j,u,v,w:'#ffffff' if (i+j<3 if k==0 else u+v<.4) else '#d6cee4')
                if k==0:ell(G,.5,.5,4,4,lambda i,j,u,v,w:'#ffffff' if i+j<3 else '#d6cee4')
            solid(G,cl)
    if k==3:
        for q in range(5):
            a=q*2*pi/5+.5;part(G,lambda:rect(G,math.cos(a)*12,math.sin(a)*12,1,1,'#ffffff'))
    return G
add('boomer','catch',[catch(k) for k in range(4)],False,[16,16])
# ---------------------------------------------------------------- 3.6 joystick
def joy(a=0,p=(0,0),lit_=(0,0),shine=0,gl=0):
    """a the lean in degrees, p which buttons are down, lit_ which are lit, shine 0 to 3 of the ball, gl where its glint is"""
    G=Grid(44,34)
    # the box: its top seen a little from above, then its front
    part(G,lambda:poly(G,[(-8,-9),(8,-9),(9,-5),(-9,-5)],lambda i,j,u,v:BK[3] if i<-2 and j<-7 else BK[2]))
    part(G,lambda:rect(G,-9,-5,18,4,lambda i,j,w,h:BK[3] if j==0 and i<11 else BK[2] if i<5 else BK[1] if i<14 else BK[0]))
    rect(G,-5,-3,10,1,lambda i,j,w,h:RD[2] if i<7 else RD[1])
    for s,R,n in((-1,[B[1],B[2],B[3],B[4]],0),(1,[TE[0],TE[1],TE[2],TE[3]],1)):
        x=-8 if s<0 else 4;h=1 if p[n] else 2
        if lit_[n]:R=R[1:]+['#ffffff']
        part(G,lambda:rect(G,x,-7-h,4,h+0,lambda i,j,w,hh:(R[3] if i<2 else R[2]) if j==0 else R[2] if i<3 else R[1]))
    # the boot and the stick
    part(G,lambda:rect(G,-2,-8,4,2,lambda i,j,w,h:BK[3] if i<1 else BK[1]))
    L=8.4;x,y=L*math.sin(rad(a)),-8-L*math.cos(rad(a))
    part(G,lambda:limb(G,0,-8,1.2,x,y,1.2,ST,.1))
    bx,by=(L+.8)*math.sin(rad(a)),-8-(L+.8)*math.cos(rad(a))
    R=RD[1:] if shine<2 else [RD[2],RD[3],RD[4],'#ffffff']
    solid(G,lambda:ell(G,bx,by,4.1,4.1,lambda i,j,u,v,w:R[2] if u+v<(-.6+.3*shine) else R[1] if u+v<.6 else R[0]))
    gx,gy=[(-2.6,-1.6),(-2,-2.2),(-1,-2.6)][gl];
    for dx,dy in((0,0),(1,-1)) if gl<2 else((0,0),(1,0)):G.put(bx+gx+dx,by+gy+dy,'#ffffff')
    if shine>=2:
        for q in range(5):
            b_=pi+q*pi/4;r0=7.6 if shine==2 else 9.4;X,Y=round(math.cos(b_)*r0),round(math.sin(b_)*r0);n=2 if shine==2 else 1
            part(G,lambda:[G.put(bx-.5+X+round(math.cos(b_))*m,by-.5+Y+round(math.sin(b_))*m,BULB[3]) for m in range(n)])
    return G
add('joyst','rest',[joy(gl=g) for g in(0,1,2,1)],True,None,3)
add('joyst','lean',[joy(a) for a in(0,-16,-32,16,32)],False,None,1)
add('joyst','press',[joy(p=(1,0),lit_=(1,0)),joy(p=(0,1),lit_=(0,1))],False,None,1)
add('joyst','act',[joy(p=(1,1)),joy(p=(1,1),lit_=(1,1),shine=1),joy(lit_=(1,1),shine=2),joy(shine=3),joy(p=(1,1),lit_=(1,1),shine=2),joy(lit_=(1,1),shine=3),joy(shine=1),joy()],False)
