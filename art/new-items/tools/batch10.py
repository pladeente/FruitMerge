"""Batch 10: Full English, Mood Ring, Grand Staircase, Good as Gold, Mendel's Garden, Growing Season. Every frame is drawn whole from shapes, y down, foot row j=-1."""
from kit import *
from PIL import Image
P={};pi=math.pi;rad=math.radians
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];F=[x.img() for x in frames]
    if g.oy==g.h and not foot:F=[floor(f) for f in F]
    P[id,part_]=dict(f=F,loop=loop,foot=foot or [g.ox,g.h-1],fps=fps)
def floor(f):
    """the dark line closes the bottom row"""
    w,h=f.size;px=f.load()
    for x in range(w):
        if px[x,h-1][3]:px[x,h-1]=(42,26,58,255)
    return f
B,W_,ST,RD,CR,OR,GR,TE,PL,BL,SN=(C[k] for k in('brass','wood','steel','red','cream','org','grn','teal','plum','blue','stone'))
def spark(G,x,y,k,pal=None):
    R=[['.y.','ywy','.y.'],['y'],['yy','oy']][k%3];part(G,lambda:G.px(R,round(x)-len(R[0])//2,round(y)-len(R)//2,pal or dict(y=B[3],w='#ffffff',o=B[2])))
VI=['#2f1a5a','#5a2fa0','#8f5fe0','#c49bff','#f0e4ff'];WH=['#8f8aa6','#c9c3d4','#e6e2ee','#ffffff'];IR=['#1d1a2c','#2f2a44','#4a4560','#7d7896']
def sell(G,cx,cy,rx,ry,k,f):
    """an oval whose ends are lifted by k, for a pan that tips"""
    for j in range(math.floor(cy-ry-rx*abs(k)-1),math.ceil(cy+ry+rx*abs(k)+1)):
        for i in range(math.floor(cx-rx-1),math.ceil(cx+rx+1)):
            u=(i+.5-cx)/rx;v=(j+.5-cy-k*(i+.5-cx))/ry
            if u*u+v*v<=1:
                c=f(i,j,u,v) if callable(f) else f
                if c:G.put(i,j,c)
# ---------------------------------------------------------------- 10.1 full english
def f_toast(G,x,y,a=0):
    def f(u,v):
        if abs(u)>4.6 or v>4 or v<-4.6 or (v<-3.4 and .9>abs(u)) or abs(u)>3.9 and v>-1:return None
        if abs(u)>3.5 or v>3 or v<-3.6 or abs(u)>2.9 and v>-1.4:return '#a8683c' if u>0 or v>3 else '#c48a52'
        return '#f6d9a0' if u+v<1 else '#e0ac74'
    part(G,lambda:turned(G,x,y,rad(a),(-6,-6,6,6),f))
def f_mush(G,x,y,a=0):
    def f(u,v):
        if v>.6:return ('#fff2d8' if u<.4 else '#d9b98a') if abs(u)<1.6 and v<3.2 else None
        return None if (u/3.9)**2+((v-.6)/3.4)**2>1 else '#c49a6a' if u+v<-2 else '#9a6a3a' if u+v<1.4 else '#6b431c'
    part(G,lambda:turned(G,x,y,rad(a),(-5,-5,5,5),f))
def f_tom(G,x,y,a=0,under=0):
    def f(u,v):
        d=math.hypot(u/3.9,v/2.8)
        if d>1:return None
        if under:return RD[3] if u+v<-1 else RD[2] if u+v<2 else RD[1]
        if d>.72:return RD[2] if u+v<1.4 else RD[1]
        q=int((math.atan2(v/2.8,u/3.9)/pi*3+6)%2)
        return '#ffd0a0' if d<.2 else RD[3] if q else '#ff9a7a'
    part(G,lambda:turned(G,x,y,rad(a),(-5,-5,5,5),f))
def f_egg(G,x,y,a=0,under=0,w=5.2):
    def f(u,v):
        e=(u/w)**2+(v/3)**2+.12*math.sin(math.atan2(v,u)*3+1)
        if e>1:return None
        if under:return '#f6d9a0' if e>.7 else '#ffffff' if u+v<0 else '#fff2d8'
        d=((u+.4)/2.4)**2+((v+.3)/1.7)**2
        if d<=1:return '#fff3a0' if u+v<-1.6 else '#ffd43b' if u+v<.9 else '#ff9f1c'
        return '#ffffff' if u+v<2.6 else '#e6e2ee'
    part(G,lambda:turned(G,x,y,rad(a),(-7,-7,7,7),f))
def f_bean(G,x,y,a=0):
    for q,(p,o) in enumerate(((-3,.4),(0,-1),(3,.2),(-1.2,1.6),(1.8,2))):
        part(G,lambda:ell(G,x+p*(1+a*.25),y+o-a*(q%3)*1.3,1.5,1.1,lambda i,j,u,v,w:'#ff9a4a' if u+v<-.1 else '#d9601a'))
ITEMS=[('toast',-12.4,-22.6),('mush',-3.2,-21.4),('tom',5,-20.8),('egg',-10.4,-17),('egg2',.4,-16.2),('bean',7,-17)]
ORD=dict(egg=1,egg2=2,tom=3,mush=4,toast=5,bean=6);PX=-4
def pan(n,y=0,k=0,fly=None,sq=0):
    """n things in the pan. y how far it is up, k how far it tips, fly: for each thing how high it is and how far it has turned"""
    G=Grid(56,44)
    # the gas ring
    part(G,lambda:rect(G,-16,-2,24,2,lambda i,j,w,h:IR[3] if j==0 and i<15 else IR[1]))
    for x in(-15,5):part(G,lambda:rect(G,x,-9,2,7,lambda i,j,w,h:IR[3] if i==0 else IR[1]))
    part(G,lambda:rect(G,-11,-4,14,2,lambda i,j,w,h:B[3] if j==0 and i<8 else B[2] if i<10 else B[1]))
    Y=-15.6-y;S_=lambda x:k*(x-PX)
    # the handle, then the pan
    part(G,lambda:pipe(G,[(10,Y+.6+S_(10),1.9),(15,Y+S_(15)-.6,1.6),(22,Y+S_(22)-1.6,1.9)],IR,None));part(G,lambda:G.put(21,Y+S_(21)-1.6,OUT),ol=None)
    part(G,lambda:[sell(G,PX,Y+4.6,12.4,3.2,k,lambda i,j,u,v:IR[1]),[G.put(i,j,IR[2] if i<-12 else IR[1] if i<4 else IR[0]) for i in range(-19,12) for j in range(round(Y+S_(i)),round(Y+S_(i)+4.8)) if abs(i+.5-PX)<15.4-(j-Y-S_(i))*.55]])
    part(G,lambda:sell(G,PX,Y,15.6,5.8,k,lambda i,j,u,v:IR[3] if u+v<-.2 else IR[2]))
    part(G,lambda:sell(G,PX,Y+.5,13.6,4.5,k,lambda i,j,u,v:IR[0] if v<-.3 else IR[1]))
    # what is in it
    for id_,x,yy in ITEMS:
        if ORD[id_]>n:continue
        h,a=(fly or {}).get(id_,(0,0));yy=yy-y+(S_(x) if h<1 else 0)-h;und=90<a%360<270
        if id_=='toast':f_toast(G,x+h*.1,yy,a)
        elif id_=='mush':f_mush(G,x,yy,a)
        elif id_=='tom':f_tom(G,x,yy,a if not und else a-180,und)
        elif id_=='bean':f_bean(G,x,yy,min(2,h*.2))
        else:f_egg(G,x-(h*.05),yy,(a if not und else a-180)*(.5 if h else 1),und,5.4 if id_=='egg' else 5)
    def lip(i,j,u,v):
        e=u*u+v*v
        return None if v<.42 or e<.74 else IR[3] if u<.1 else IR[2]
    sell(G,PX,Y,15.6,5.8,k,lip)
    return G
add('english','stage',[pan(n) for n in range(7)])
TOP=dict(toast=12,mush=15,tom=14,egg=17,egg2=19,bean=12);TURN=dict(toast=360,mush=360,tom=360,egg=360,egg2=360,bean=0);LAG=dict(toast=0,mush=.5,tom=0,egg=.2,egg2=.5,bean=.3)
def toss(t):
    F={}
    for id_ in ORD:
        q=max(0,min(1,(t-3-LAG[id_])/6));F[id_]=(TOP[id_]*4*q*(1-q),TURN[id_]*q if q<1 else 0)
    return F
TS=[(0,0),(-1,.06),(-1,.1),(3,-.1),(4,-.12),(3,-.04),(1,0),(0,0),(0,0),(-1,.03),(0,-.03),(0,0)]
for n in range(1,7):add('english','act%d'%n,[pan(n,*TS[t],toss(t)) for t in range(12)])
def gas(k):
    G=Grid(56,44)
    for q,x in enumerate((-9.5,-6,-2.5,1)):
        h=[5,3.4,4.4,3][(q+k)%4];d=[.7,-.7][(q+k//2)%2]
        part(G,lambda:poly(G,[(x-1.6,-4),(x+1.6,-4),(x+1.2,-6),(x+d,-4-h),(x-1.2,-6)],lambda i,j,u,v:'#c8f4ff' if j>=-5 else '#4cc9f0' if j>=-7 else '#3a8fe0'),ol=None)
    return G
add('english','flame',[gas(k) for k in range(4)],True,[28,43])
# ---------------------------------------------------------------- 10.2 mood ring
GEM=dict(green=['#1d5a38','#38862a','#7bc950','#d8f5a0'],yellow=['#a85a12','#e09600','#ffd43b','#fff3a0'],red=['#6a1236','#c02848','#ff4a5a','#ffb0a8'],violet=['#41247c','#6b3fb0','#a06ef0','#e0c8ff'],grey=['#3f3a52','#5f5a6b','#8f8a99','#c9c3d4'])
SX,SY=0,-23
def stone(G,R,f=None,ol=OUT):
    def g(i,j,u,v,w):
        if f and not f(i,j,u,v):return None
        return R[3] if u+v<-.75 or (abs(u+.35)<.12 and abs(v+.35)<.3) else R[2] if u+v<.25 else R[1] if u+v<.95 else R[0]
    def d():
        for j in range(SY-7,SY+7):
            for i in range(-8,8):
                u,v=(i+.5-SX)/6.6,(j+.5-SY)/5.1
                if u*u+v*v<=1:
                    c=g(i,j,u,v,0)
                    if c:G.put(i,j,c)
    part(G,d,ol=ol)
def mood(c,lid=0,glow=-1):
    """c the stone's colour, lid how far the lid shakes, glow the burst round the stone"""
    G=Grid(48,42)
    l=lid
    part(G,lambda:[G.put(i+l,j,VI[3] if j==-28 or i==-12 else VI[2] if i<9 else VI[1]) for j in range(-28,-5) for i in range(-12,12) if not((j==-28 and abs(i+.5)>9) or (j==-27 and abs(i+.5)>11))])
    part(G,lambda:[G.put(i+l,j,VI[1] if i>-9 and j>-26 else VI[0]) for j in range(-26,-4) for i in range(-10,10) if not(j==-26 and abs(i+.5)>8)])
    # the cushion, the ring in its slot, the box in front
    part(G,lambda:ell(G,0,-6.2,10.6,2.6,lambda i,j,u,v,w:VI[4] if u+v<-.5 else VI[3] if u+v<.5 else VI[2]))
    def band():
        for j in range(-23,-5):
            for i in range(-10,10):
                u,v=(i+.5)/8.8,(j+13.4)/8.3;d=u*u+v*v
                if .44<d<=1:G.put(i,j,ST[4] if u<-.1 and v<.35 else ST[3] if u<.55 else ST[2])
                elif d<=.44 and j<-7:G.put(i,j,VI[1])
    part(G,band)
    def hole():
        for j in range(-23,-5):
            for i in range(-10,10):
                u,v=(i+.5)/8.8,(j+13.4)/8.3;d=u*u+v*v
                if .3<d<=.44 and j<-7:G.put(i,j,OUT)
    hole()
    if glow>=0:
        for q in range(9):
            a=rad(180+q*22.5);d=9.4+glow*1.5+(q%2)*1.4;x,y=SX+d*math.cos(a)*1.05,SY+d*math.sin(a)*.86
            part(G,lambda:line(G,x,y,x+math.cos(a)*1.6,y+math.sin(a)*1.6,'#ff8a6a' if q%2 else '#ffd43b'))
    R=GEM[c] if glow<0 else [GEM[c][1],GEM[c][2],'#ff8a7a','#ffffff'] if glow%2==0 else GEM[c]
    part(G,lambda:ell(G,SX,SY,8.9,7.3,lambda i,j,u,v,w:ST[4] if u+v<-.3 else ST[3] if u+v<.5 else ST[1]))
    stone(G,R)
    part(G,lambda:rect(G,-13,-6,26,6,lambda i,j,w,h:B[3] if j==0 and i<15 else B[2] if j==0 else VI[2] if i<2 else VI[1] if i<20 else VI[0]))
    part(G,lambda:G.px(['ab','bc'],-1,-4,dict(a=B[3],b=B[2],c=B[1])));return G
COL=('green','yellow','red','violet','grey')
add('mood','stage',[mood(c) for c in COL])
def swirl(k):
    """the new colour winds in from the edge, in grey"""
    G=Grid(48,42)
    def f(i,j,u,v):
        if k>=7:return True
        d=math.hypot(u,v);a=(math.atan2(v,u)/(2*pi)+.25)%1;q=(k+1)/8
        return ((a+d*.9-q*1.1)%1)<q*1.05 if k<6 else d>.25
    stone(G,GREY[1:],f,None);return G
add('mood','change',[swirl(k) for k in range(8)],False,[24,41])
add('mood','red',[mood('red'),mood('red',-1),mood('red',1,0),mood('red',-1,1),mood('red',1,2),mood('red',-1,3),mood('red',1,0),mood('red',-1,1),mood('red',1),mood('red')])
# ---------------------------------------------------------------- 10.3 grand staircase
MA=['#8f8aa6','#b8b2cc','#dcd7e8','#f6f3fb','#ffffff']
# the six steps from the lowest: middle, top of the tread, half width. They narrow as they rise and bend to the left
STEP=[(1,-5,21),(1,-10,18),(0,-15,15),(0,-19,13),(-1,-23,11),(-2,-27,9)]
def stairs(k=-1,lit=0,top=0,flash=-1):
    """k how far the ripple in the carpet has climbed (-1 still), lit how many steps have their lamps on, top how far the curtains are open, flash the step whose lamps flare"""
    G=Grid(56,46);cx=STEP[5][0]
    def arch(w,h,f):
        for j in range(-41,-26):
            for i in range(cx-10,cx+10):
                d=(i+.5-cx)/w
                if abs(d)<=1 and j>=-33-h*math.sqrt(max(0,1-d*d)):G.put(i,j,f(i,j))
    part(G,lambda:arch(8,6.2,lambda i,j:B[3] if i<cx-4 else B[2] if i<cx+5 else B[1]))
    def cur(i,j):
        e=abs(i+.5-cx);w=6*(1-top*.7)+max(0,(j+33)*top*.0)
        if 6-e<w or j<-37:return RD[3] if (i-cx)%3==0 else RD[2] if (i-cx)%3==1 else RD[1]
        return '#fff3a0' if e<2.2 else '#ffd43b'
    part(G,lambda:arch(6,4.6,cur))
    for n in range(5,-1,-1):
        x,y,w=STEP[n];y0=STEP[n-1][1] if n else 0;c=[7,6.4,5.8,5.2,4.6,4.2][n]
        q=k-n*1.2;d=1 if k>=0 and 0<=q<1.3 else 0;q2=k-n*1.2+.9;e2=k>=0 and 0<=q2<.9
        part(G,lambda:rect(G,x-w,y,2*w,y0-y,lambda i,j,W,h:MA[4] if j==0 and i<W*.7 else MA[3] if j==0 else MA[3] if j==1 and i<W*.5 else MA[2] if i<W*.62 else MA[1]))
        part(G,lambda:[rect(G,round(x-c)-d,y-d,round(2*c)+2*d,2+d,lambda i,j,W,h:B[3] if i in(0,W-1) else '#ff8a7a' if d else RD[3]),rect(G,round(x-c),y+2,round(2*c),y0-y-2,lambda i,j,W,h:B[2] if i in(0,W-1) else RD[2] if i<W*.65 and not e2 else RD[1])])
    for s in(-1,1):
        Q=[(x+s*(w-1.5)-(s>0)*1,y) for x,y,w in STEP]
        part(G,lambda:pipe(G,[(x+.5,y-4.4,.8) for x,y in Q],B,None))
        for x,y in Q:part(G,lambda:rect(G,round(x-.6),y-5,2,5,lambda i,j,w,h:B[3] if i==0 else B[1]))
        for n,(x,y) in enumerate(Q):
            on=n<lit;X=round(x-.6);Y=y-8
            if flash==n:part(G,lambda:[G.put(X+a,Y+b,'#ffd43b') for a,b in((-3,1),(4,1),(-2,-2),(3,-2))],ol=None)
            part(G,lambda:G.px(['ab','ab','bc'],X,Y,dict(a='#ffffff' if on else MA[1],b='#ffe98a' if on else MA[0],c='#ffb02e' if on else '#5f5a6b')))
    return G
add('stair','stage',[stairs(lit=n) for n in range(7)])
for n in range(1,7):
    add('stair','act%d'%n,[stairs(k=-1 if t in(0,9) else (t-1)*n*1.2/7,lit=n if t>7 else n-1 if t<6 else n,flash=n-1 if t in(6,7) else -1) for t in range(10)])
add('stair','top',[stairs(lit=6,top=q) for q in(0,-.1,.15,.5,.8,1,.84,.9,.9,.9)])
# ---------------------------------------------------------------- 10.4 good as gold
CRACK=[(.02,-1),(-.13,-.74),(.1,-.5),(-.1,-.26),(.12,.02),(-.1,.3),(.1,.56),(-.08,.78),(.04,1)]   # the line every mended fruit breaks along, in parts of its radius
def crack(y):
    for a,b in zip(CRACK,CRACK[1:]):
        if a[1]<=y<=b[1]:return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])
    return 0
def gap(d):return (-.5,.72) if d<20 else (-.34,.7) if d<50 else (-.3,.72)   # where the face is: no gold there
def seam(d):
    """the gold that stays: the crack itself, above the face and below it, on the big ones with a splinter or two"""
    r=d/2-1.2;a,b=gap(d);p=lambda y:(crack(y),y)
    top=[p(-1),p(-.74)]+([p(-.5)] if a>-.5 else [])+[p(a)];L=[top,[p(1)]+([p(.78)] if b<.78 else [])+[p(b)]]
    if d>=42:L+=[[p(-.5),(.24,-.56)]]
    if d>=56:L+=[[p(-.74),(-.24,-.68)],[p(.78),(-.18,.84)]]
    return [[(x*r,y*r) for x,y in l] for l in L]
def veins(d,k,G=None):
    w=d+2;G=G or Grid(w,w,w//2,w//2);S_=seam(d);w2=1 if d<40 else 2
    def cells(f):
        for n,l in enumerate(S_):
            for m,(a,b) in enumerate(zip(l,l[1:])):
                N=max(2,round(math.hypot(b[0]-a[0],b[1]-a[1])*3))
                for q in range(N+1):f(n,a[0]+(b[0]-a[0])*q/N,a[1]+(b[1]-a[1])*q/N,(m+q/N)/(len(l)-1))
    def put(x,y,c):
        if math.hypot(math.floor(x)+.5,math.floor(y)+.5)<d/2-.6:G.put(x,y,c)
    wd=lambda n:w2 if n<2 else max(1,w2-1)
    cells(lambda n,x,y,q:[put(x+a,y+b_,B[0]) for a in range(wd(n)+1) for b_ in range(wd(n)+1)])
    cells(lambda n,x,y,q:[put(x+a,y+b_,B[3] if a==0 else B[2]) for a in range(wd(n)) for b_ in range(wd(n))])
    # the glint: a short white run that moves along
    cells(lambda n,x,y,q:put(x,y,'#ffffff') if k is not None and n<2 and abs(q-[.15,.5,.85][k])<.13 else None)
    return G
for d in(16,30,42,56):add('repair','veins%d'%d,[veins(d,k) for k in range(3)],True,[(d+2)//2,(d+2)//2])
DUST=[['..y..','..w..','ywwwy','..w..','..y..'],['y.y','.w.','y.y'],['.y.','ywy','.y.'],['oy','yo']]
add('repair','dust',[(lambda G:(G.px(DUST[k],-(len(DUST[k][0])//2),-(len(DUST[k])//2),dict(y=B[3],w='#ffffff',o=B[2])),G)[1])(Grid(7,7,3,3)) for k in range(4)],True,[3,3])
FLK=[['.yyo','yyoo','yoo.'],['.yw','yyo','oo.'],['yyyw','..oo'],['yy..','oyyy','.ooo']]
add('repair','flake',[(lambda G:(part(G,lambda:G.px(FLK[k],-2,-1,dict(y=B[3],w='#ffffff',o=B[2]))),G)[1])(Grid(10,9,4,4)) for k in range(4)],True,[4,4])
SHARD=[[(-4.6,-2),(3.4,-4.4),(1,4.6)],[(-3.8,-3),(3.8,-1.4),(-.6,3.6)],[(-2.8,-2.6),(2.8,-2),(.6,3)]]
def shard(n,k):
    G=Grid(15,15,7,7);a=rad(k*90+[10,40,-20][n]);Q=T(SHARD[n],a,.5,.5)
    part(G,lambda:poly(G,Q,lambda i,j,u,v:'#ffffff' if (i+j-k)%7==0 else '#c8f4ff' if i+j<1 else '#8fdcf5'))
    (x0,y0),(x1,y1)=Q[0],Q[1];cx=sum(p[0] for p in Q)/3;cy=sum(p[1] for p in Q)/3;m=.84
    line(G,cx+(x0-cx)*m,cy+(y0-cy)*m,cx+(x1-cx)*m,cy+(y1-cy)*m,lambda i,j,q:(B[3] if q<5 else B[2]) if G.get(i,j) not in(None,OUT) else None);return G
for n in range(3):add('repair','shard%d'%(n+1),[shard(n,k) for k in range(4)],True,[7,7])
def join(d,k):
    """the flash where the halves meet: it opens from the middle of the crack, flares, then draws back off the face and leaves the gold"""
    w=d+10;G=Grid(w,w,w//2,w//2);r=d/2-1.2;m=(d/42)**.6
    L=[.38,.8,1.04,1,1,0][k];W=[.8,1.5,2.7,1.9,1.1,0][k]*m
    for wd,c in((W+1.1*m,B[2]),(W,B[3]),(W*.5,'#ffffff')):
        for j in range(-round(r*L),round(r*L)+1):
            y=(j+.5)/r;f=wd*(1-(abs(y)/(L+.05))**2*.6)
            for i in range(-w//2+1,w//2):
                if L and abs(i+.5-crack(max(-1,min(1,y)))*r-.5)<=f:G.put(i,j,c)
    if k>=4:veins(d,0 if k==5 else None,G)
    if k==5:
        a,b=gap(d)
        for q in range(5):
            y=a+(b-a)*(q+.5)/5;G.put(crack(y)*r+.5,y*r,B[3])
    if k in(2,3,4):
        R=[0,0,.34,.5,.62][k]*d
        for q in range(8):
            a=rad(q*45+22);x,y=R*math.cos(a)*.7,R*math.sin(a)
            G.px([['.y.','ywy','.y.'],['y'],['y']][k-2],round(x)-(k==2),round(y)-(k==2),dict(y=B[3],w='#ffffff'))
    return G
for d in(16,30,42,56):add('repair','join%d'%d,[join(d,k) for k in range(6)],False,[(d+10)//2,(d+10)//2])
# ---------------------------------------------------------------- 10.5 mendel's garden
PX_=[-20,-14,-8,-2,4,10];Y0=-14
GN=['#1d5a38','#38862a','#5fb83e','#a8e070'];FW=dict(w=('#ffffff','#e6e2ee','#b8b2cc'),v=('#c49bff','#8f5fe0','#5a2fa0'))
def leaf(G,x,y,s,w=3):part(G,lambda:G.px([r if s>0 else r[::-1] for r in(['.ab','aab','bb.'] if w>2 else ['ab','b.'])],round(x) if s>0 else round(x)-w+1,round(y),dict(a=GN[3],b=GN[2])))
def bloom(G,x,y,c):
    """a pea flower from the front: two wide petals on top, a small keel under them. c 'w', 'v' or 'b' for half and half"""
    l=FW['v' if c=='v' else 'w'];r=FW['w' if c=='w' else 'v']
    part(G,lambda:G.px(['aa.cc','aaacc','.bgd.','bb.dd'],round(x)-2,round(y)-2,dict(a=l[0],b=l[1],c=r[0],d=r[1],g='#ffd43b')))
def pea(G,x,st,lean=0,c='w'):
    """one plant in its pot. st 0 soil 1 sprout 2 plant 3 flowering. lean in cells at its top"""
    X=lambda h:x+round(lean*(h/13)**1.4)
    if st==0:part(G,lambda:G.px(['aba'],x-1,Y0,dict(a='#9a6a3a',b='#6b431c')));return
    h=[0,3,8,11][st]
    def f():
        for k in range(h):G.put(X(k),Y0-k,GN[1])
        if st==1:G.px(['aa.aa','.a.b.'],x-2,Y0-4,dict(a=GN[3],b=GN[2]));return
        for k,sd in((2,-1),(5,1),(8,-1))[:st]:
            q=X(k);G.px(['.ab','aab'] if sd>0 else ['ba.','baa'],q+1 if sd>0 else q-3,Y0-k-1,dict(a=GN[3] if sd<0 else GN[2],b=GN[2]))
        if st==2:G.px(['a.b','aab'],X(h)-1,Y0-h-1,dict(a=GN[3],b=GN[2]))
    part(G,f)
    if st==3:bloom(G,X(h+1),Y0-h-1,c)
def pots(G):
    for x in PX_:
        part(G,lambda:poly(G,[(x-1,-11),(x+2,-11),(x+1.6,-5),(x-.6,-5)],lambda i,j,u,v:OR[3] if i<x else OR[2] if i<x+1 else OR[1]))
        part(G,lambda:rect(G,x-2,-13,5,2,lambda i,j,w,h:OR[3] if i<2 else OR[2] if i<4 else OR[1]))
def front(G):
    part(G,lambda:rect(G,-23,-6,47,6,lambda i,j,w,h:W_[3] if j==0 else W_[1] if i in(0,w-1) or j==h-1 else W_[2] if i<35 else W_[1]))
    for x in PX_:part(G,lambda:G.px(['aaa','aba'],x-1,-4,dict(a='#ffffff',b='#8f8aa6')))
    part(G,lambda:G.px(['.aaa...aaa.','awlla.awlla','alllaaalllb','alllb.alllb','.abb...abb.'],13,-11,dict(a=B[3],b=B[1],w='#ffffff',l='#a8e6ff')))
def box(pl):
    G=Grid(56,42)
    for n,x in enumerate(PX_):
        if pl[n]:pea(G,x,*pl[n])
    pots(G);front(G);return G
add('mendel','rest',[box([None]*6)])
def one(*a):
    G=Grid(15,20,7,33);pea(G,0,*a);return G
add('mendel','plant',[one(0),one(1),one(2),one(3,0,'w'),one(3,0,'v'),one(3,0,'b')],False,[7,19],0)
def pair(t,c1='w',c2='v'):
    """the plants of two pots side by side lean apart, then together until they touch, and a pod opens over them"""
    G=Grid(31,28,12,41);l=[0,-1,-2,0,1,1,1,1,1,1,1,0,-1,0][t]
    pea(G,0,3,l,c1);pea(G,6,3,-l,c2)
    U=dict(a=GN[3],b=GN[2],c=GN[1],w='#ffffff',W='#dcd7e8',v='#c49bff',V='#8f5fe0')
    if t in(5,6):spark(G,3,-31,t-5)
    if t==7:part(G,lambda:G.px(['.aaab','abbbc','.ccc.'],1,-34,U))
    if t==8:part(G,lambda:G.px(['..aaaaab.','aabbbbbbc','.ccccccc.'],-1,-34,U))
    if t in(9,10):
        o=(1,2)[t-9]
        part(G,lambda:G.px(['.aaaaaaaa..','abbbbbbbbbb'],-2,-36-o,U))
        for q,c in enumerate('wvw'):part(G,lambda:G.px([c+c,c+c.upper()] if o<2 else [c+c+'.',c+c+c.upper(),'.'+c.upper()+'.'] if 0 else [c+c,c+c.upper()],-1+q*3+(q>0)*0,-34,U))
        part(G,lambda:G.px(['bbbbbbbbbbc','.ccccccccc.'],-2,-31,U))
    if t==11:
        for q,(a,b) in enumerate(((-4,-31),(3,-35),(10,-31))):part(G,lambda:G.px(['wW','WW'] if q!=1 else ['vV','VV'],a-1,b,U))
    if t==12:
        for q,(a,b) in enumerate(((-7,-29),(3,-38),(13,-29))):G.put(a,b,U['W' if q!=1 else 'v'])
    return G
add('mendel','act',[pair(t) for t in range(14)],False,[12,27])
# ---------------------------------------------------------------- 10.6 growing season
ZN=['#4a5570','#6f7f9a','#9db0c8','#c8d6e6','#eef6ff']
def can(G,x,y,a):
    """the zinc can, x,y the front of its foot, turned by a degrees on that corner"""
    A=rad(a);R=lambda *p:T(p,A,x,y)
    b=R((-13,0),(0,0),(-1,-12),(-12,-12));ca,sa=math.cos(A),math.sin(A)
    # the spout, the hoop of the handle, the body, the rim, the rose
    part(G,lambda:pipe(G,[(u,v,r) for (u,v),r in zip(R((-1,-3.5),(3.4,-7),(6,-12)),(1.7,1.4,1.1))],ZN,None))
    part(G,lambda:pipe(G,[(u,v,1) for u,v in R((-12,-4),(-15,-8),(-14.4,-14),(-9,-17.4),(-4,-16),(-2.4,-12))],ZN,None))
    def f(i,j,*_):
        X,Y=i+.5-x,j+.5-y;u,v=X*ca+Y*sa,-X*sa+Y*ca
        if -9.6<v<-8.4 or -3.4<v<-2.4:return ZN[1] if u>-5 else ZN[4]
        if (u+5)**2+(v+5.8)**2<2.6:return ZN[1] if u+v<-10.6 else ZN[3]
        return ZN[4] if u<-10.6 else ZN[3] if u<-7 else ZN[2] if u<-3 else ZN[1]
    part(G,lambda:poly(G,b,f))
    part(G,lambda:pipe(G,[(u,v,1) for u,v in R((-12.4,-12.4),(-.6,-12.4))],ZN,None))
    part(G,lambda:pipe(G,[(u,v,1.2) for u,v in R((3.8,-13.4),(8.4,-11.4))],ZN,None))
    return R((6.8,-14))[0]
HT=[0,6,11,17,22]
def shoot(G,h):
    """the shoot beside the ruler, h cells tall"""
    if h<1:return
    x0,y0=7.5,-4.5;n=max(2,round(h/3.4));P_=[(x0+math.sin(q*1.5)*.9*min(1,q),y0-h*q/n,.9 if q<n else .6) for q in range(n+1)]
    part(G,lambda:pipe(G,P_,GN,None))
    for q in range(1,n):
        sd=-1 if q%2 else 1
        if h>7:leaf(G,P_[q][0]+sd,P_[q][1]-1,sd)
    X,Y=P_[-1][0],P_[-1][1];leaf(G,X-1,Y-2,-1);leaf(G,X+1,Y-2,1)
def grow(h,a=0,water=None,lift=0):
    G=Grid(50,42,25,42)
    part(G,lambda:[rect(G,11,-33,6,33,lambda i,j,w,h_:W_[1] if i==5 else W_[3] if i<5 else W_[2])])
    for q in range(9):line(G,11,-31+q*3,12+(q%2==0),-31+q*3,OUT)
    shoot(G,h)
    part(G,lambda:poly(G,[(-17,0),(17,0),(15,-3),(8,-5.4),(-2,-6.4),(-12,-5.2),(-16,-2.6)],lambda i,j,u,v:'#9a6a3a' if j<-4 and i<4 else '#7a4a24' if (i*3+j*5)%11 else '#5a3a1c' if j>-3 else '#b98a52'))
    tip=can(G,-4-lift*.7,-6-lift,a)
    if water is not None:
        x,y=tip
        for q in range(3):
            X=x-1.5+q*2;y1=-6
            for j in range(round(y)+[2,3,2][q],y1):
                u=(j-y)/(y1-y)
                if water[0]<=u<=water[1] and (j+q*2)%4:G.put(X+u*1.4,j,['#3a8fe0','#8fe4ff','#4cc9f0'][q])
        if water[1]>=1:
            for d in(-3,0,6):G.put(x+d,-8-(d%2),'#4cc9f0')
    return G
add('grow','stage',[grow(h) for h in HT])
for n in range(1,5):
    a0,a1=HT[n-1],HT[n];g=lambda q:a0+(a1-a0)*q
    AC=[(0,0,None,0),(-6,0,None,0),(8,0,None,2),(24,0,None,4),(34,0,(0,.5),5),(38,0,(0,1),5),(36,0,(0,1),5),(36,.35,(0,1),5),(36,.75,(.3,1),5),(30,1.15,(.7,1),4),(16,1.05,None,3),(4,.95,None,1),(-4,1,None,0),(0,1,None,0)]
    add('grow','act%d'%n,[grow(g(q),a,w,l) for a,q,w,l in AC])
DR=[['.a.','abb','bbc'],['.a','ab','bc'],['..a..','a...b','.bcc.']]
add('grow','drop',[(lambda G:(part(G,lambda:G.px(DR[k],-1-(k==2),-1,dict(a='#eafaff',b='#4cc9f0',c='#3a8fe0'))),G)[1])(Grid(10,9,4,4)) for k in range(3)],False,[4,4])
if __name__=='__main__':print(len(P),'parts')
