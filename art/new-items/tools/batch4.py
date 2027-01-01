"""Batch 4: Knock-on, Tampered With, On the Fly, Jump Leads, Extra Rope, Fridge Magnet. Every frame is drawn from its pose."""
from kit import *
P={};pi=math.pi;rad=math.radians
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];P[id,part_]=dict(f=[x.img() for x in frames],loop=loop,foot=foot or [g.ox,g.oy-1],fps=fps)
B,W_,ST,RD,CR,OR,GR,TE,PL,BL=(C[k] for k in('brass','wood','steel','red','cream','org','grn','teal','plum','blue'))
BK=['#1c1030','#2f2a4a','#4a4668','#6f6c90','#a8a6c4'];SPK=['#fb8500','#ffd43b','#fff3a0','#ffffff'];WH=['#a8a6c4','#d2dcea','#f4f6fb','#ffffff'];ROPE=['#8a5a2c','#b98a4c','#e2bd7c','#f8e2ae']
def quad(p,q,r,n=12):return [((1-t/n)**2*p[0]+2*(1-t/n)*t/n*q[0]+(t/n)**2*r[0],(1-t/n)**2*p[1]+2*(1-t/n)*t/n*q[1]+(t/n)**2*r[1]) for t in range(n+1)]
def s_(*p):   # a smooth line through points
    o=[]
    for k in range(len(p)-1):
        p0=p[max(0,k-1)];p1=p[k];p2=p[k+1];p3=p[min(len(p)-1,k+2)]
        for t in range(6):
            t/=6;o.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3) for a,b,c,d in zip(p0,p1,p2,p3)))
    return o+[p[-1]]
# ---------------------------------------------------------------- 4.1 knock-on
PIPS=[(RD[2],GR[3]),(OR[2],PL[2]),(B[3],RD[2]),(GR[3],OR[2]),(PL[3],B[3])]
def dom(G,x,a,k):
    """domino k, 3 thick and 11 tall, its right foot at x on the board; it turns on that foot, a degrees to the right, on its left foot when a is below 0"""
    p=3 if a>=0 else 0
    def f(u,v):
        i=math.floor(u+p);j=math.floor(v+11)
        if not(0<=i<3 and 0<=j<11):return None
        if j==5:return '#c9a878'
        if 1<=j<=3:return PIPS[k][0]
        if 7<=j<=9:return PIPS[k][1]
        return '#fff2d8'
    part(G,lambda:turned(G,x-3+p,-5,rad(a),(-3,-11,3,0),f))
def dbell(G,t=0,ring=0,gl=0):
    """the brass bell at the end, t its lean"""
    part(G,lambda:rect(G,12,-6,1,1,B[1]))
    ROW=['.aaa.','abbbc','abbbc','bbbcc'] if t==0 else ['..aab','.abbb','abbbc','bbbc.'] if t>0 else ['baa..','bbba.','abbbc','.bbbc']
    part(G,lambda:G.px(ROW,10+(t>0)-(t<0),-10,dict(a=B[4],b=B[3],c=B[2])))
    if gl:G.put(11+(gl==2),-9,'#ffffff')
    if ring:
        x=18+ring*2;part(G,lambda:[G.put(x+(1 if j in(1,2) else 0),-11+j,B[3] if j else B[4]) for j in range(4)])
DX=[-12,-7,-2,3,8]
def kn(A,t=0,ring=0,gl=0):
    G=Grid(58,28)
    part(G,lambda:rect(G,-15,-4,30,3,lambda i,j,w,h:shade(W_,.96-.3*i/w-.2*j+(.06 if hs(i//6,j)>.7 else 0))))
    dbell(G,t,ring,gl)
    for k in(4,3,2,1,0):dom(G,DX[k],A[k],k)
    return G
add('knockon','rest',[kn([0]*5,gl=g) for g in(0,1,2,0)],True,None,3)
add('knockon','act',[kn(*q) for q in(([-7,0,0,0,0],),([13,0,0,0,0],),([34,12,0,0,0],),([52,46,34,12,0],),([56,52,46,34,12],),([59,55,51,46,33],),([60,57,54,50,45],1,1),([58,55,52,48,42],-1,2),([60,57,54,50,45],1,3))]+[kn([60,57,54,50,45])])
add('knockon','up',[kn(q) for q in([60,57,54,50,18],[60,57,54,18,-5],[60,57,18,-5,0],[60,18,-5,0,0],[18,-5,0,0,0],[-7,0,0,0,0],[4,0,0,0,0],[0]*5)])
# ---------------------------------------------------------------- 4.2 tampered with
def bit(rows,pal):
    G=Grid(15,15,7,7);w=max(map(len,rows));h=len(rows);part(G,lambda:G.px([r.ljust(w,'.') for r in rows],-(w//2),-(h//2),pal));return G
SP=dict(d=ST[1],m=ST[2],l=ST[3],w='#ffffff',k=ST[0]);BP=dict(d=B[1],m=B[2],l=B[3],w=B[4],k=OUT);RP=dict(d=RD[1],m=RD[2],l=RD[3],w=RD[4],k=OUT)
BITS=dict(
 screw=(SP,[['wlllm','lkkkm','.mmd.','..l..','..md.','..l..','..md.','..d..'],['..wl...','.wkm...','lkmd...','mmdlm..','...mlm.','....mld','.....d.'],['wl......','lkm.....','lkmlmlmd','lkmmdmd.','md......'],['.....d.','....mld','...mlm.','lmdlm..','lkmd...','.lkm...','..lm...']]),
 nut=(BP,[['.wll.','wlkml','lkkkm','lkkkm','llkmd','.mmd.'],['.wl.','wlkm','llkm','lmkd','lmmd','.md.'],['wl','ll','lm','mm','md','dd'],['.wl.','wkml','lkmm','lkmm','mkmd','.md.']]),
 spring=(SP,[['.wlm.','w...d','.lmd.','w...d','.lmd.','w...d','.lmd.'],['..wlm..','.w..d..','.lwlm..','..w..d.','..lwlm.','...w..d','...lmd.'],['wl.wl.wl','l.ml.ml.m','l.ml.ml.m','m.dm.dm.d','.md.md.md'],['....wlm','...w..d','..wlmd.','..w..d.','.wlmd..','.w..d..','.lmd...']]),
 cog=(RP,[['..w.l..','.wllll.','wlkkllm','.lkkkm.','llkkmmd','.mmmmd.','..m.d..'],['.w..l..','wlllllm','.lkkkm.','.lkkkml','llkkkm.','mmmmmmd','..m..d.'],['..wl.','.wllm','wllkm','.lkkm','llkkm','.lkmm','lmmmd','.mmd.','..md.'],['..l..w.','lllllll','.lkkkl.','llkkkm.','.lkkkmm','lmmmmmd','.m..d..']]),
 nail=(SP,[['wlllm','..l..','..l..','..lm.','...lm','....l','....d'],['.w.....','wl.....','lmll...','..mlll.','.....md','......d'],['l......','ll.....','lmlll..','.m..mld','......d'],['......d','.w...md','wl..ml.','lllll..','.m.....']]))
for id,(pal,F_) in BITS.items():add('tamper',id,[bit(r,pal) for r in F_],True,[7,7])
def sticker(n):
    """a strip of warning sticker, torn at both ends, one dark bar for each tool"""
    G=Grid(20,12,10,6);top=[1,0,0,0,0,0,0,0,0,0,0,0,0,1];L=[1,0,1,0,2];R=[0,1,0,2,1]
    def f():
        for j in range(5):
            for i in range(L[j],14-R[j]):
                c='#fff3a0' if j==0 else '#ffd43b' if j<4 else '#e09600'
                for q in range(n):
                    x=[[6],[3,8],[1,5,9]][n-1][q]+(4-j)//2
                    if x<=i<x+2:c='#3c2850'
                G.put(i-7,j-2,c)
    part(G,f);return G
add('tamper','sticker',[sticker(n) for n in(1,2,3)],False,[10,6],1)
# ---------------------------------------------------------------- 4.3 on the fly
def club(G,cx,cy,a,gl=0):
    """a juggling club 19 long, its handle down when a is 0; cx,cy its middle"""
    def rad_(k):   # k 0 the top of the body, 19 the knob
        for k0,r0,k1,r1 in((0,1.6,1.5,2.5),(1.5,2.5,5.5,3.5),(5.5,3.5,10,2.3),(10,2.3,13,1.45),(13,1.45,17,1.25),(17,1.9,19.01,1.9)):
            if k0<=k<k1:return r0+(r1-r0)*(k-k0)/(k1-k0)
        return 0
    lx,ly=-.6,-.75;ux,uy=lx*math.cos(a)+ly*math.sin(a),-lx*math.sin(a)+ly*math.cos(a)
    def f(u,v):
        k=v+9.5;r=rad_(k)
        if abs(u)>r:return None
        l=(u/r)*(1 if ux>0 else -1)*min(1,abs(ux)*1.5)+(.35 if uy<0 and k<2 else 0)
        t=3 if l>.42 else 2 if l>-.25 else 1 if l>-.72 else 0
        if 3<=k<5:return [RD[1],RD[2],RD[2],RD[3]][t]
        if 6.6<=k<8.6:return [BL[1],BL[2],BL[2],BL[3]][t]
        if k>=17:return [RD[1],RD[2],RD[2],RD[3]][t]
        return WH[t]
    solid(G,lambda:turned(G,cx,cy,a,(-4,-9.6,4,9.6),f))
def fstand(G):
    part(G,lambda:rect(G,-6,-3,12,2,lambda i,j,w,h:B[4] if i<3 and j==0 else B[3] if i<7 else B[2] if i<10 else B[1]))
    part(G,lambda:rect(G,-3,-5,6,2,lambda i,j,w,h:B[4] if i<2 and j==0 else B[3] if i<3 else B[2]))
def fly(y=-14.5,a=0,x=0,spark=0):
    G=Grid(44,42)
    fstand(G);club(G,x,y,rad(a))
    if spark:
        Q=[0,['.y.','ywy','.y.'],['..y..','..w..','ywwwy','..w..','..y..'],['...y...','.......','.......','y.....y','.......','.......','...y...']][spark]
        for s in(-1,1):part(G,lambda:G.px(Q,s*(8+spark)-len(Q)//2-(s<0),-8-spark-len(Q)//2,dict(y=SPK[1],w='#ffffff')))
    return G
add('onfly','rest',[fly(a=a,x=x) for a,x in((0,0),(6,1.1),(0,0),(-6,-1.1))],True,None,3)
LY=[-19,-21,-22.5,-23.3,-23.3,-22.5,-21,-19]
add('onfly','live',[fly(LY[k],a=k*45) for k in range(8)],True)
add('onfly','act',[fly(-19,a=-20,x=-1),fly(-14.5,a=8,x=1.3,spark=1),fly(-14.5,a=-9,x=-1.4,spark=2),fly(-14.5,a=6,x=1.1,spark=3),fly(-14.5,a=-6,x=-1.1),fly()])
# ---------------------------------------------------------------- 4.4 jump leads
def clamp(G,x,y,a,o,R):
    """a crocodile clamp, x,y its pin; a where its jaws point (0 up), o how far they are open in degrees, R the colour of its grips"""
    for s in(-1,1):
        t=a+rad(s*o)
        # the jaw, with teeth, and the grip behind the pin
        J=T([(s*.4,1),(s*2.6,.4),(s*2.5,-3),(s*.5,-6.4),(s*.1,-5)],t,x,y)
        part(G,lambda:poly(G,J,lambda i,j,u,v:ST[3] if (i+j)%2==0 and False else ST[3] if s<0 else ST[2]))
        K=T([(s*.6,-.5),(s*2.4,.2),(s*3.1,5.6),(s*1.5,6)],a-rad(s*(3+o*.7)),x,y)
        part(G,lambda:poly(G,K,lambda i,j,u,v:R[2] if s<0 else R[1]))
    part(G,lambda:ell(G,x,y,1.5,1.5,lambda i,j,u,v,w:B[4] if u+v<0 else B[3]))
def bolt(G,x,y,k):
    Q=[['.w.','yyw','.yy'],['..y.','wyy.','.yyw','.y..'],['y...y','.yw..','..wwy','.y.y.'],['w..','.y.','..w']][k]
    part(G,lambda:G.px(Q,round(x)-len(Q[0])//2,round(y)-len(Q)//2,dict(w='#ffffff',y=SPK[1])))
REDG=[RD[1],RD[2],RD[3]];BLKG=[BK[1],BK[2],BK[3]]
def leads(L=(-13,-9,0,0),R_=(13,-9,0,0),sp=None,gl=0):
    G=Grid(54,42)
    # the cables behind, from each clamp to the coil on the battery
    for (x,y,a,o),col,s in((L,RD,-1),(R_,BK,1)):
        bx,by=-math.sin(rad(a)),math.cos(rad(a))
        c=s_((x,y),(x+bx*7,min(-2.5,y+by*7)),(max(15,abs(x+bx*9))*s,min(-3,(y+by*7)*.5-2)),(s*12.5,-2.6),(s*8,-3))
        part(G,lambda:pipe(G,[(p,min(-2.2,q),1.15) for p,q in c],col[1:4]))
    # the battery, its two posts, the coil of cable over it
    part(G,lambda:rect(G,-9,-8,18,7,lambda i,j,w,h:TE[3] if j==0 and i<12 else TE[2] if i<7 else TE[1] if i<14 else TE[0]))
    part(G,lambda:rect(G,-9,-10,18,2,lambda i,j,w,h:BK[3] if j==0 and i<12 else BK[2] if i<12 else BK[1]))
    for s,c in((-1,RD),(1,BK)):part(G,lambda:rect(G,s*6-1,-12,3,2,lambda i,j,w,h:c[3] if i==0 else c[2]))
    part(G,lambda:poly(G,[(.5,-7),(3,-7),(1.6,-5),(3,-5),(-1,-1.6),(0,-4),(-1.6,-4)],lambda i,j,u,v:SPK[1]))
    for n,(rx,c) in enumerate(((5.6,BK),(5,RD))):
        part(G,lambda:pipe(G,[(math.cos(t*pi/10)*rx,-12-n*3+math.sin(t*pi/10)*1.7,1.05) for t in range(21)],c[1:4]))
    clamp(G,L[0],L[1],rad(L[2]),L[3],REDG);clamp(G,R_[0],R_[1],rad(R_[2]),R_[3],BLKG)
    if sp is not None:
        for x,y,k in sp:bolt(G,x,y,k)
    return G
def lr(x,y,a,o,**k):return leads((-x,y,a,o),(x,y,-a,o),**k)
add('leads','rest',[lr(13,-8.5,0,2),leads((-13,-8.5,0,12),(13,-8.5,0,2)),lr(13,-8.5,0,2),leads((-13,-8.5,0,2),(13,-8.5,0,12))],True,None,3)
add('leads','act',[lr(13,-8.5,-6,4),lr(13,-12,10,18),lr(12,-17,40,26),lr(10.5,-21,70,26),lr(9,-22,90,20),lr(6.8,-22,90,2,sp=[(0,-27,1)]),lr(7.4,-22,86,8,sp=[(0,-22,2),(5,-29,1),(-5,-28,3)]),lr(6.8,-22,90,2,sp=[(0,-29,2)]),lr(8,-22.5,84,14,sp=[(0,-22,1)]),lr(11,-17,45,14),lr(13,-10,6,6),lr(13,-8.5,0,2)])
def run(k):
    """a spark 9 across that runs along a line to the right"""
    G=Grid(15,13,7,6)
    Q=[['...y.....','yyyww.y..','..y.wwwyy','.....y...'],['.....y...','..y.ywwyy','yyywwy...','..y......'],['..y...y..','.yyy.yyy.','yy.www.ww','....y....'],['....y....','yy.wwy..y','.ywy.ywww','.y....y..']][k]
    part(G,lambda:G.px(Q,-4,-2,dict(y=SPK[1],w='#ffffff')));return G
add('leads','spark',[run(k) for k in range(4)],True,[7,6])
# ---------------------------------------------------------------- 4.5 extra rope
def rope(G,P_,r=1.35,ph=0,cl=None):
    """a twisted rope through the points: dark slanting turns on a light strand"""
    L=sum(math.hypot(b[0]-a[0],b[1]-a[1]) for a,b in zip(P_,P_[1:]))
    def f(t,l,d,i,j,c):
        if (t*L+(.9 if l>0 else 0)+ph)%3.4<1:return ROPE[0] if l<-.1 else ROPE[1]
        return ROPE[3] if l>.35 else ROPE[2] if l>-.45 else ROPE[1]
    part(G,lambda:pipe(G,[(x,y,r) for x,y in P_],ROPE,f),clip=cl)
def knot(G,x,y):
    """the knot on the loose end: one turn laid over the other"""
    part(G,lambda:G.px(['.lll.','llkmm','lkmmd','mmkdd','.mdd.'],round(x)-3,round(y)-3,dict(l=ROPE[3],m=ROPE[2],d=ROPE[1],k=ROPE[0])))
def coil(n,end=None,kn_=None,ph=0):
    """n turns of rope round an upright peg; end: the points of the loose end, kn_ where its knot is"""
    G=Grid(64,44)
    part(G,lambda:rect(G,-9,-3,18,2,lambda i,j,w,h:W_[3] if j==0 and i<9 else W_[2] if i<11 else W_[1]))
    part(G,lambda:rect(G,-2,-17,4,14,lambda i,j,w,h:W_[2] if i<2 else W_[1]))
    for k in range(n):
        y=-5-k*3.1;rx=8.6-(k%2)*.7
        # the front of a turn hides its back, so only the front is drawn, a fat bowed strand
        part(G,lambda:pipe(G,[(x*rx/10,y+.9*(1-(x/10)**2)-.4,1.55) for x in range(-10,11)],ROPE,lambda t,l,d,i,j,c:ROPE[1] if (i+j+k*3)%5==0 else ROPE[3] if l>.3 and i<5 else ROPE[2] if l>-.5 and i<7 else ROPE[1]))
    part(G,lambda:ell(G,0,-18.2,2.9,1.9,lambda i,j,u,v,w:W_[3] if u+v<-.5 else W_[2] if u+v<.5 else W_[1]))
    if end:rope(G,end,1.3,ph)
    if kn_:knot(G,*kn_)
    return G
def E_(n,s=0):
    y=-5-(n-1)*3.1;return s_((7,y+.3),(10.3,y+1.2),(11+s*.5,min(-2.5,y+5)),(11+s,-2.3)) if n>1 else s_((7,y),(9.5,-4.4),(12,-2.4))
add('xrope','stage',[coil(n,E_(n)) for n in(4,3,2,1)],False,None,1)
add('xrope','rest',[coil(4,E_(4,s)) for s in(0,1.2,0,-.8)],True,None,3)
Y4=(7,-14)
add('xrope','act',[
 coil(4,s_(Y4,(10.5,-13),(12,-9),(13.5,-6))),
 coil(4,s_(Y4,(11,-14),(15,-11),(17,-6))),
 coil(4,s_(Y4,(13,-18),(19,-17),(22,-11))),
 coil(4,s_(Y4,(13,-20),(20,-24),(26,-20))),
 coil(4,s_(Y4,(14,-18),(21,-22),(25,-26),(21,-30),(17,-26),(20,-22))),
 coil(4,s_(Y4,(14,-17),(21,-19),(26,-24),(21,-29),(16,-24),(22,-19),(29,-20))),
 coil(4,s_(Y4,(13,-17),(20,-18),(28,-19)),(20,-18)),
 coil(4,s_(Y4,(13,-14),(18,-11),(23,-6)),(17,-11.5)),
 coil(4,s_(Y4,(10.5,-12.5),(12.5,-7),(13.5,-2.3)),(12.5,-7)),
 coil(4,E_(4))])
def jarknot():
    """the knot on a tied fruit, 9 across: the string comes in from both sides, its two ends stick out below"""
    G=Grid(15,15,7,7);p=dict(l=ROPE[3],m=ROPE[2],d=ROPE[1],k=ROPE[0])
    part(G,lambda:G.px(['lm.....dm','mmm...mmd'],-4,-1,p))
    part(G,lambda:G.px(['..lm','.lm.'],1,-5,p));part(G,lambda:G.px(['.md','md.','d..'],-4,2,p))
    part(G,lambda:G.px(['.llm.','llkmm','lkmkd','mkmmd','.mdd.'],-2,-3,p))
    return G
add('xrope','knot',[jarknot()],False,[7,7])
# ---------------------------------------------------------------- 4.6 fridge magnet
FR=['#1d7d74','#35c2b4','#86e3d6','#c9f5ec','#ffffff']
def berry(G,x,y,w=1.0,back=0):
    """a strawberry magnet, 7 across when w is 1; w how much of its face we see, back shows the dark magnet side"""
    R=[BK[1],BK[2],BK[3]] if back else [RD[1],RD[2],RD[3]]
    rx=max(.8,3.5*w)
    def f():
        for j,r in enumerate((3,3.5,3.5,3,2.4,1.5)):
            q=max(.6,r*w)
            for i in range(math.floor(x-q+.5),math.ceil(x+q-.5)+1):
                if abs(i+.5-x)<=q:
                    u=(i+.5-x)/q;G.put(i,y-2+j,R[2] if u<-.3 and j<3 else R[1] if u+j*.2<1.1 else R[0])
    part(G,f)
    if not back:
        if w>.6:
            for i,j in((-2,1),(1,0),(0,2),(2,2),(-1,3)):
                if G.get(math.floor(x+i),y-1+j) in R:G.put(x+i,y-1+j,'#fff3a0')
        part(G,lambda:[G.put(x+i,y-3+(abs(i)>1),GR[3] if i<1 else GR[2]) for i in range(-round(2*w),round(2*w)+1)])
    return G
def note(G,x,y,lift=0,tilt=0):
    """the note, 8 wide 9 tall; lift: how many of its rows at the bottom stand off the door; tilt as it slips"""
    def f():
        for j in range(9):
            sh=round(tilt*max(0,j-1)/3.2)
            for i in range(8):
                c='#ecd0a6' if i==7 or j==8 else '#fff2d8'
                if j in(4,6) and 1<=i<=(5 if j==4 else 4):c='#8fa3bd'
                e=(7-i)+(8-j)
                if lift and e<1+lift:continue
                if lift and e==1+lift:c='#ffffff'
                elif lift and e==2+lift:c='#c9a878'
                G.put(x+i+sh,y+j,c)
    part(G,f)
def fridge(mx=-1.5,my=-20,w=1,back=0,lift=0,ny=-21,tilt=0,sp=0,gone=0):
    G=Grid(54,44)
    for s in(-1,1):part(G,lambda:rect(G,s*6-1,-2,3,1,ST[1]))
    def body():
        for j in range(-28,-2):
            r=[6,7,8][j+28] if j<-25 else 9
            for i in range(-r,r):
                u=(i+9)/18;G.put(i,j,FR[4] if i==-r and j<-6 or j==-28 and i<2 else FR[3] if u<.18 else FR[2] if u<.72 else FR[1] if u<.93 else FR[0])
    part(G,body)
    # the freezer door's seam, the handles, the lower door
    for i in range(-9,9):G.put(i,-10,FR[0]);G.put(i,-9,FR[3] if i<5 else FR[2])
    for y,h in((-20,6),(-8,4)):part(G,lambda:rect(G,6,y,2,h,lambda i,j,w_,h_:'#ffffff' if i==0 and j<h-1 else ST[2]))
    note(G,-6,ny,lift,tilt)
    if sp:
        for s in(-1,1):
            for dy,k in((-3,1),(1,0)):
                X=12+sp+k*0;part(G,lambda:[G.put((X+m) if s>0 else -X-m-1,-21+dy-(m*k),SPK[2] if m else SPK[1]) for m in range(3-sp)])
    berry(G,mx,my,w,back)
    return G
add('fmag','rest',[fridge(),fridge(lift=1),fridge(),fridge(lift=1)][:3]+[fridge(lift=1)],True,None,3)
add('fmag','act',[fridge(my=-19,lift=1),fridge(mx=-4,my=-26,w=.9,lift=1,ny=-20,tilt=1),fridge(mx=-9,my=-31,w=.5,ny=-19,tilt=2),fridge(mx=-13,my=-34,w=.15,ny=-18,tilt=1),fridge(mx=-16,my=-35,w=.7,back=1,lift=1,ny=-17,tilt=-1),fridge(mx=-17,my=-34,w=1,back=1,ny=-17,tilt=-2),
 fridge(mx=-16,my=-32,w=.5,back=1,ny=-17,tilt=-1),fridge(mx=-13,my=-29,w=.15,lift=1,ny=-18,tilt=1),fridge(mx=-7,my=-24,w=.7,ny=-20,tilt=1),fridge(sp=1,lift=2),fridge(my=-21,sp=2,lift=1),fridge()])
