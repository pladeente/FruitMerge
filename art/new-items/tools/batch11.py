"""Batch 11: Happy Hour, Auction House, Fruit Platter, Topsy Turvy, From the Ashes, Red Giant. Every frame is drawn whole from shapes, y down, foot row j=-1."""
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
PK=['#a8305a','#e0507f','#ff8fb3','#ffc4d8','#fff0f5'];GL=['#9fd8ea','#cdeffa','#eafaff','#ffffff'];FL=['#a3202c','#e63946','#fb8500','#ffd43b','#fff3a0','#ffffff'];AS=C['ash'];GRN=C['grn'];OR_=C['org']
def R_(f):return lambda i,j,u,v,w:f[3] if u+v<-.6 else f[2] if u+v<.5 else f[1]
# ---------------------------------------------------------------- 11.1 happy hour
GX=-6
def neon(G,k):
    """the sign: a pineapple bent from two glass tubes on a pole. k None off, 0..7 how it burns"""
    X=11;on=k is not None
    part(G,lambda:rect(G,X-1,-12,2,12,lambda i,j,w,h:ST[2] if i==0 else ST[0]));part(G,lambda:rect(G,X-4,-2,8,2,lambda i,j,w,h:ST[2] if j==0 and i<5 else ST[1]))
    by=on and k!=4;gr=on and k!=2;la=on and k!=1
    part(G,lambda:poly(G,[(X-3.4,-27),(X-7.4,-34),(X-3.4,-32.4),(X-2.6,-38),(X,-34.4),(X+2.6,-38),(X+3.4,-32.4),(X+7.4,-34),(X+3.4,-27)],lambda i,j,u,v:(GRN[4] if j<-34 or abs(i-X)>4 else GRN[3] if (i-X)%3 else GRN[2]) if gr else ('#5f5a72' if (i-X)%3 else '#3a3650')))
    def body(i,j,u,v,w):
        if u*u+v*v>.68:return ('#fff3a0' if u+v<-.5 else '#ffd43b') if by else '#857aa0'
        if (i-X+j)%4==0 or (i-X-j)%4==0:return '#ffb03a' if la else '#5f5a72'
        return '#a03a10' if la else '#3a3650'
    part(G,lambda:ell(G,X,-20.5,6.9,8.4,body))
    if on and k in(5,6,7,0):
        for a in range(8):
            q=rad(a*45+22+(k%2)*22);G.put(X+9.6*math.cos(q),-22+11.6*math.sin(q),'#ffd43b') if math.cos(q)>.2 else None
def drink(lv,k=None,ripple=0):
    """lv how full, 0 to 1. k the sign's frame, None when it is off"""
    G=Grid(52,42);neon(G,k);x=GX
    top=lambda j:5+(-6-j)*.15   # half the glass at row j
    part(G,lambda:rect(G,x-6,-2,12,2,lambda i,j,w,h:GL[3] if j==0 and i<7 else GL[0] if i>8 else GL[1]))
    part(G,lambda:rect(G,x-1,-5,2,3,GL[1]))
    part(G,lambda:pipe(G,[(x+1,-12,.9),(x+4.6,-26,.9),(x+7.4,-35,.9),(x+9.6,-36.5,.9)],RD,lambda t,l,d,i,j,c:'#ffffff' if int(t*11)%2 else RD[2]))
    # the glass and what is in it
    def g():
        for j in range(-26,-5):
            w=top(j)
            for i in range(math.floor(x-w),math.ceil(x+w)):
                if abs(i+.5-x)>w:continue
                e=abs(i+.5-x)>w-1;y=(-6-j)/20
                if e:c=GL[3] if i<x else GL[1]
                elif lv and y<=lv:
                    s=-6-20*lv
                    c='#fff3a0' if j-s<1.2 else ('#ffd43b' if (i+ripple)%7 else '#fff3a0') if y>.55 else '#ffb03a' if y>.32 else '#fb8500' if y>.14 else RD[3]
                    if i<x-w+2.6 and j%9<6:c='#fff3a0'
                else:c=GL[2] if i<x+1 else GL[1]
                G.put(i,j,c)
    part(G,g)
    if lv>.3:
        for a,b_ in((x-2,-12),(x+1,-9))[:1 if lv<.6 else 2]:G.px(['ww','wl'],a,b_-round(20*lv)+14 if 0 else b_,dict(w='#ffffff',l=GL[1]))
    # a wedge of pineapple on the rim, the paper umbrella
    part(G,lambda:poly(G,[(x-11,-30),(x-4,-28),(x-5,-21.6),(x-9,-23)],lambda i,j,u,v:'#e09600' if i<x-8 else '#fff3a0' if (i+j)%4==0 else '#ffd43b'))
    part(G,lambda:G.px(['a.b','aab','.ab'],x-10,-33,dict(a=GRN[3],b=GRN[2])))
    line(G,x-1,-26,x-1,-31,W_[1])
    for q in(x-2,x):
        for j in(-28,-27):
            if not G.get(q,j):G.put(q,j,OUT)
    def um(i,j,u,v):return [PK[2],'#ffffff',PK[1]][int((i-x+8)//2.6)%3]
    part(G,lambda:poly(G,[(x-6,-29),(x-4.4,-32.4),(x+.5,-35),(x+5,-32.4),(x+7,-29)],um));return G
add('happy','stage',[drink(0),drink(.5),drink(.95)])
for n,l in((3,.95),(2,.63),(1,.32)):add('happy','hour%d'%n,[drink(l,k,k//2) for k in range(8)],True)
# ---------------------------------------------------------------- 11.2 auction house
MH=['#4a1f22','#7a3226','#a84c2c','#d67a42','#f6b27a']
def gavel(G,a):
    """the hammer turned a degrees up on the end of its handle"""
    A=rad(a);px_,py=9,-24.5;q=lambda u,v:T([(u,v)],A,px_,py)[0]
    (x0,y0),(x1,y1)=q(0,0),q(-11,0)
    part(G,lambda:pipe(G,[(x0,y0,1.5),((x0+x1)/2,(y0+y1)/2,1),(x1,y1,1)],MH,None))
    cx,cy=q(-14,0)
    def f(u,v):
        if abs(v)>5 or abs(u)>(3.4 if abs(v)>3.2 else 2.8):return None
        if 2.2<abs(v)<=3.2:return B[3] if u<0 else B[2]
        return MH[4] if u<-2 else MH[3] if u<0 else MH[2] if u<2 else MH[1]
    part(G,lambda:turned(G,cx,cy,A,(-5,-6,5,6),f))
def paddle(G,y):
    X=14
    part(G,lambda:rect(G,X-1,-9-y,2,9 if y==0 else 10,lambda i,j,w,h:W_[3] if i==0 else W_[1]))
    part(G,lambda:rect(G,X-5,-17-y,9,7,lambda i,j,w,h:'#fff2d8' if i+j<13 else '#ecd0a6'))
def coin(G,x,y,k):part(G,lambda:G.px([['.yy.','yhyo','yyyo','.oo.'],['yy','hy','yo','oo'],['.yy.','yyho','yyyo','.oo.'],['y','y','o','o']][k%4],round(x)-2+(k%2),round(y)-2,dict(y=B[3],h='#ffffff',o=B[2])))
def stand(a=0,y=0,dust=-1,coins=()):
    G=Grid(44,46)
    if y:paddle(G,y)
    part(G,lambda:rect(G,-15,-15,22,13,lambda i,j,w,h:MH[3] if i<2 else MH[2] if i<14 else MH[1]))
    part(G,lambda:rect(G,-12,-12,16,8,lambda i,j,w,h:MH[1] if j==0 or i==0 else MH[3] if j==h-1 or i==w-1 else MH[2]),ol=None)
    part(G,lambda:G.px(['..a..','.aba.','abbbc','.bbc.','..c..'],-6,-11,dict(a=B[3],b=B[2],c=B[1])))
    part(G,lambda:rect(G,-17,-2,26,2,lambda i,j,w,h:MH[3] if i<14 else MH[2]))
    part(G,lambda:rect(G,-17,-18,26,3,lambda i,j,w,h:MH[4] if j==0 and i<17 else MH[3] if i<17 else MH[2]))
    part(G,lambda:rect(G,-10,-20,10,2,lambda i,j,w,h:B[3] if j==0 and i<6 else B[2] if i<7 else B[1]))
    if not y:paddle(G,0)
    gavel(G,a)
    if dust>=0:
        for s in(-1,1):
            for q,(u,v) in enumerate(((7,0),(9,-2),(11,1))):
                X,Y=-5+s*(u+dust*1.6),-20+v-dust*(q%2+.6)
                R=[['aa','ab'],['aab','abb'],['a']][(dust+q)%3] if dust<2 else ['a']
                part(G,lambda:G.px(R,round(X),round(Y),dict(a='#fff2d8',b='#d9b98a')))
    for x,yy,k in coins:
        if -38<yy<-2:coin(G,x,yy,k)
    return G
add('auction','rest',[stand()])
add('auction','act',[stand(a,0,d) for a,d in((0,-1),(18,-1),(34,-1),(38,-1),(24,-1),(0,0),(0,1),(24,2),(30,-1),(10,-1),(0,0),(0,-1))])
def pour(t):
    L=[]
    for n in range(9):
        q=t-2-n*.7
        if q<0:continue
        x=-13+n*2.4+hs(n,1)*2;L.append((x-(n%2)*.3*q,-19-4.4*q+1.5*q*q if q<1.2 else -19-4.4*q+1.5*q*q,n+int(q*2)))
    return L
SY_=[0,-0,6,13,15,14,14,14,14,10,4,0]
add('auction','sold',[stand(0 if t else 0,SY_[t],-1,pour(t) if t<11 else ()) for t in range(12)])
# ---------------------------------------------------------------- 11.3 fruit platter
CH=['#8fa3bd','#c9d6e6','#eef4fb','#ffffff']
def o_berry(G,x,y,q=0):
    for a,b_,R in((0,-4.8,PL),(-2.7,-1.9,BL),(2.7,-1.9,['#5a1030','#a3202c','#e63946','#ff7a8a'])):
        part(G,lambda:ell(G,x+a*(1 if q<.5 else -1),y+b_,2.5,2.4,lambda i,j,u,v,w:R[3] if u+v<-.5 else R[2] if u+v<.5 else R[1]))
def o_cit(G,x,y,q=0):
    def wh(cx,cy,r,rim,fl):
        def f(i,j,u,v,w):
            d=math.hypot(u,v);a=(math.atan2(v,u)/pi*3+.5)%1
            return rim if d>.78 else '#fff3d8' if d>.64 or a<.16 or d<.14 else fl
        part(G,lambda:ell(G,cx,cy,r,r,f))
    s=1 if q<.5 else -1
    wh(x+2.4*s,y-4.4,3.7,'#fb8500','#ffb03a');wh(x-2.2*s,y-3.2,3.5,'#e0b000','#ffe55a')
def o_apple(G,x,y,q=0):
    part(G,lambda:line(G,x,y-9,x+.6,y-7,W_[1]))
    s=1 if q%1<.5 else -1;part(G,lambda:G.px([r[::s] for r in('.ab','ab.')],round(x)+(1 if s>0 else -4),round(y-10),dict(a=GRN[3],b=GRN[2])))
    part(G,lambda:[ell(G,x-1.8,y-3.9,3.5,3.9,R_(RD)),ell(G,x+1.8,y-3.9,3.5,3.9,lambda i,j,u,v,w:RD[2] if u+v<.5 else RD[1])]);G.put(x-3.4,y-6,'#ffffff')
def o_peach(G,x,y,q=0):
    s=1 if q%1<.5 else -1;part(G,lambda:G.px([r[::s] for r in('.aab','aabb')],round(x)+(0 if s>0 else -4),round(y-10),dict(a=GRN[3],b=GRN[2])))
    e=math.cos(q*2*pi)*1.6
    part(G,lambda:ell(G,x,y-4,4.4,4.1,lambda i,j,u,v,w:'#ff8a6a' if abs(i+.5-x-e-v*v*1.4*(1 if e>0 else -1))<.6 and v<.8 else '#ffe0b0' if u+v<-.7 else '#ffc08a' if u+v<.3 else '#ff9a7a' if u+v<.95 else '#e0705a'))
OB=[o_berry,o_cit,o_apple,o_peach];SP=[(-10,-7),(10,-7),(0,-18),(0,-28)]
def plate(G,y,w,f=0):
    part(G,lambda:[ell(G,0,y,w,1.9,lambda i,j,u,v,w_:CH[3] if u+v<.2 else CH[2]),rect(G,-w+2,y+.6,2*w-4,2,lambda i,j,W,h:B[3] if j==0 and i<W*.6 else B[2] if j==0 else CH[1] if i<W*.7 else CH[0])])
def tiers(front=None,back=None):
    G=Grid(44,46)
    part(G,lambda:poly(G,[(-4,-5),(4,-5),(8,0),(-8,0)],lambda i,j,u,v:CH[3] if u<.35 else CH[2] if u<.7 else CH[1]))
    def pole(y0,y1):part(G,lambda:rect(G,-1,y0,2,y1-y0,lambda i,j,w,h:B[3] if i==0 else B[1]))
    plate(G,-6,17);
    if back:back(G,0)
    pole(-17,-7)
    if front:front(G,0)
    plate(G,-17,12)
    pole(-27,-18)
    if front:front(G,1)
    plate(G,-27,7)
    if front:front(G,2)
    return G
def have(L,dy=(0,0,0,0),tw=None):
    def f(G,lv):
        for n in range(4):
            if n in L and (lv==0 and n<2 or lv==1 and n==2 or lv==2 and n==3):
                x,y=SP[n];OB[n](G,x,y-dy[n])
                if tw and tw[0]==n:
                    for a,b_,q in((-5,-7,0),(5,-4,1),(1,-10 if n<3 else -6,2)):spark(G,x+a,y+b_-dy[n],tw[1]+q) if (tw[1]+q)%3<2 else None
    return f
def only(n,dy=0,tw=None):
    G=Grid(44,46);have([n],[dy]*4,(n,tw) if tw is not None else None)(G,0 if n<2 else n-1);return G
add('platter','rest',[tiers()])
add('platter','fill',[only(n) for n in range(4)],False,[22,45])
DY=[7,3,0,3,1,0,0,0]
for n in range(4):add('platter','act%d'%(n+1),[only(n,DY[t] if n<3 else [1,1,0,1,0,0,0,0][t],t-2 if 2<=t<6 else None) for t in range(8)],False,[22,45])
def turn(t):
    q=t/12;a=2*pi*q
    def side(back):
        def f(G,lv):
            if lv==0:
                for n,s in((0,pi),(1,0)):
                    d=math.sin(a+s)
                    if (d<-.05)==back:OB[n](G,10*math.cos(a+s),-7+(-1 if back else .6*max(0,d)),q)
            elif lv==1 and not back:OB[2](G,0,-18,q)
            elif not back:OB[3](G,0,-28,q)
        return f
    G=tiers(side(False),side(True))
    if t%3==1:spark(G,[-15,14,-12,12][t//3],[-22,-24,-33,-12][t//3],0)
    return G
add('platter','turn',[turn(t) for t in range(1,12)]+[tiers(have([0,1,2,3]))])
# ---------------------------------------------------------------- 11.4 topsy turvy
SPG=['#a9713a','#dca064','#f6cf92','#ffe8bd']
def cake(G,cx,cy,a):
    """the cake, upside down at a=0: its wide layer on top, its icing below, the drips run up. cx,cy the middle of the cake"""
    A=rad(a);bot=11.5
    X,Y=T([(0,bot+2.6)],A,cx,cy)[0]
    part(G,lambda:pipe(G,[(*T([(1,bot+.4)],A,cx,cy)[0],.6),(*T([(0,bot+2)],A,cx,cy)[0],.6)],GRN,lambda *q:GRN[1]),ol=None)
    part(G,lambda:ell(G,X,Y,3.3,3.2,lambda i,j,u,v,w:'#ffffff' if (u+.4)**2+(v+.4)**2<.06 else RD[3] if u+v<-.6 else RD[2] if u+v<.5 else RD[1]))
    ly=-A;lit_=lambda u,v:(u*math.cos(A)-v*math.sin(A))/12
    def tier(w,y0,y1,ice,dr):
        def f(u,v):
            if abs(u)>w or not y0<=v<y1:return None
            l=lit_(u,v);e=dr[int((u+w)//2)%len(dr)]
            if v>=y1-3-e:return ice[4] if l<-.5 and v>y1-2.4-e else ice[3] if l<-.1 else ice[2] if l<.55 else ice[1]
            m=(y0+y1-3)/2
            if abs(v-m)<1:return '#fff2d8' if l<.4 else '#ecd0a6'
            return SPG[3] if l<-.55 else SPG[2] if l<.3 else SPG[1]
        part(G,lambda:turned(G,cx,cy,A,(-14,-14,14,14),f))
    tier(12,-11,1,PK,(2,0,3,1,0,2,4,1,0,3,1,2,0))
    tier(8,1,11,['#40242c','#5e3626','#7a4426','#a0623a','#c48a52'],(0,2,1,3,0,1,2,0))
def dish(G,s=0):
    part(G,lambda:rect(G,-5,-2,10,2,lambda i,j,w,h:GL[3] if i<4 else GL[1] if i<7 else GL[0]))
    part(G,lambda:ell(G,0,-3.5,16,1.9,lambda i,j,u,v,w:GL[3] if u+v<-.3 else GL[2] if u+v<.5 else GL[1]))
def topsy(a=0,dx=0,h=0,crumb=None):
    G=Grid(46,44);dish(G)
    A=rad(a);L=14.1+3
    if h==0:cx=dx+L*math.sin(A);cy=-4.4-L*math.cos(A)
    else:cx=dx;cy=-4.4-L-h
    cake(G,cx,cy,a)
    if crumb is not None:
        for n in range(8):
            x=(n-3.5)*3.6*(1+crumb*.18);y=-8-5*crumb*(1+n%3*.25)+1.3*crumb*crumb
            if -38<y<-5:part(G,lambda:G.px([['ab','b.'],['a'],['ab']][n%3],round(x),round(y),dict(a=SPG[2] if n%4 else PK[3],b=SPG[1] if n%4 else PK[2])))
    return G
WB=[0,6,0,-6]
add('ctop','rest',[topsy(a) for a in WB],True)
AC=[(0,0,0),(-7,0,0),(9,0,0),(30,0,1.8),(75,0,1.8),(125,0,1.6),(180,0,.4),(235,0,1.6),(290,0,1.8),(335,0,1.6),(360,0,0),(367,0,0),(355,0,0),(360,0,0)]
add('ctop','act',[topsy(a if a<360 else a-360,dx,h,t-10 if 10<=t<13 else t-3 if 3<=t<6 else None) for t,(a,dx,h) in enumerate(AC)])
# ---------------------------------------------------------------- 11.5 from the ashes
def flame(G,x,y,w,h,k,R=('#e63946','#fb8500','#ffd43b'),d=0):
    """one tongue of fire, foot at x,y"""
    b_=[.3,-.4,.1,-.2][k%4]*w
    for q,c in enumerate(R):
        s=1-q*.3;part(G,lambda:poly(G,[(x-w*s/2,y),(x+w*s/2,y),(x+w*s*.45,y-h*s*.45),(x+b_*s+d*h*s,y-h*s),(x-w*s*.45,y-h*s*.4)],lambda *a:c),ol=OUT if q==0 else None)
def netp(G):
    for s in(-1,1):
        part(G,lambda:rect(G,s*18-1,-12,3,12,lambda i,j,w,h:(RD[2] if i<2 else RD[1]) if (j//3)%2==0 else ('#ffffff' if i<2 else '#c9c3d4')));part(G,lambda:rect(G,s*18-1,-14,3,2,lambda i,j,w,h:B[3] if i<2 else B[2]))
    def n():
        for i in range(-16,17):
            t=-10+3.4*(1-(i/16.5)**2);b_=-3+2*(1-(i/16.5)**2)
            for j in range(round(t),round(b_)+1):
                G.put(i,j,'#ffffff' if j==round(t) else BL[1] if (i+j)%3==0 or (i-j)%3==0 else '#c8e4f4')
    part(G,n)
def feather(G,s,k,c=None,cut=0):
    """a long tail feather, s its side, c a ramp when it turns to ash, cut how many cells of its end have fallen off"""
    P_=[(s*1.8,-15,1.2),(s*5,-11.5,1.4),(s*8.6,-8,1.6),(s*(11+[0,.5,0,-.5][k%4]),-4.4,2.1)];R=c or ['#a3202c','#e63946','#fb8500','#ffd43b','#fff3a0']
    part(G,lambda:pipe(G,P_,R,lambda t,l,d,i,j,q:None if t>1-cut else (R[4] if d<.5 else R[3]) if t>.8 else R[2] if d<.45 else R[1] if l>-.3 else R[0]))
def phoenix(k=0,fe=2,s=0,hot=0,ash=None,dust=-1,blink=0):
    """k the flicker, fe long feathers left, s how far the wings are out, hot how much it burns, ash the feather that turns (0..1), dust its crumbs"""
    G=Grid(52,46);netp(G)
    part(G,lambda:rect(G,-3,-15,6,15,lambda i,j,w,h:'#fb8500' if (i*3+j*7)%23==0 and j>1 else '#5a4a52' if i<1 else '#3a3040' if i<4 else '#2a2030'))
    part(G,lambda:rect(G,-4,-16,8,2,lambda i,j,w,h:'#857a86' if i<3 else '#5a4f5e'))
    if fe>1 and not(ash is not None and fe==2):feather(G,-1,k)
    if fe>0 and not(ash is not None and fe==1):feather(G,1,k)
    if ash is not None and ash<1:feather(G,-1 if fe==2 else 1,k,['#3a3040','#5a4f5e','#857a86','#b3a9b0','#ddd5d6'] if ash>.25 else ['#fb8500','#ffd43b','#fff3a0','#ffffff','#ffffff'],max(0,ash-.45)*1.6)
    for q,x in enumerate((-2.6,2.6,0)):flame(G,x,-14,3.6,-5.4-[0,1,0,-1][(k+q)%4],k+q,d=0)
    RB=['#6a1236','#a3202c','#e63946','#ff7a55'] if hot<1 else ['#e63946','#fb8500','#ffd43b','#fff3a0'];WG=['#a85a12','#e09600','#ffd43b','#fff3a0'] if hot<1 else ['#fb8500','#ffd43b','#fff3a0','#ffffff']
    if hot:
        for q,(x,y,w,h) in enumerate(((-7,-22,5,11),(7,-22,5,11),(-3,-28,5,8),(4,-28,5,8.6))):flame(G,x,y,w,h-[0,2,1,3][(k+q)%4],k+q)
    def folded(sd):
        """a closed wing: one smooth shape along the body, its flight feathers meet below"""
        d=1.5*max(0,s)/.3
        def f(u,v):
            e=(u/3.1)**2+(v/7)**2
            if e>1:return None
            return '#fb8500' if v>3.4 or v>1 and int(u+9)%2==0 else WG[3] if u*sd<-.2 and v<0 or v<-3.6 else WG[2] if v<1.4 or int(v)%3 else WG[1]
        part(G,lambda:turned(G,sd*(5+d),-21+.2,rad(-sd*(8+d*9)),(-4,-8,4,8),f))
    def wing(sd):
        """an open wing: five feathers, the longest on top"""
        for n in range(4,-1,-1):
            a0=86-n*4;a1=-74+n*22;q=(s-.3)/.7;a=rad(a0+(a1-a0)*max(0,min(1.06,s)));L=[13,13.6,12.6,11,8.5][n]*(.66+.34*s);x0,y0=sd*(3.4+n*.2),-25.4+n*1.5
            P_=[(x0+sd*math.cos(a)*L*z,y0+math.sin(a)*L*z,w) for z,w in((0,1.3),(.35,1.8),(.7,1.9),(1,.8))]
            part(G,lambda:pipe(G,P_,WG,lambda t,l,d,i,j,c:'#e63946' if t>.93 else '#fb8500' if t>.66 else (WG[3] if l>.1 else WG[2]) if t>.2 else WG[1]))
    op=s>=.4
    if op:wing(-1);wing(1)
    part(G,lambda:ell(G,0,-20.8,5.6,6.6,lambda i,j,u,v,w:RB[3] if u+v<-.7 else RB[2] if u+v<.45 else RB[1]))
    part(G,lambda:G.px(['.b.b.','b.b.b','.b.b.','..b..'],-2,-22,dict(b='#ffb03a' if hot<1 else '#ffffff')),ol=None)
    if not op:folded(-1);folded(1)
    # the crest swept back, the head from the side, one eye, the beak
    for q,(x,y,dx,h) in enumerate(((-1.6,-30.6,-5,2.4),(-.6,-31.8,-3.4,4.6),(1,-32.2,-1,5.4))):
        w=[.6,-.5,.3,-.4][(k+q)%4];part(G,lambda:poly(G,[(x-1.3,y+1),(x+1.5,y+.4),(x+dx+w,y-h)],lambda i,j,u,v:'#ffd43b' if v>.45 else '#fb8500'))
    part(G,lambda:ell(G,.6,-29.4,4,3.7,lambda i,j,u,v,w:RB[3] if u+v<-.6 else RB[2] if u+v<.6 else RB[1]))
    part(G,lambda:G.px(['aa..','aaab','.ab.'],4,-31,dict(a='#ffd43b',b='#e09600')))
    if blink:G.px(['kkk'],0,-29,dict(k=OUT))
    else:G.px(['wkk','kkk','.k.'],0,-31,dict(w='#ffffff',k='#1a1026'))
    for x in(-3,1):part(G,lambda:G.px(['aa'],x,-16,dict(a='#ffd43b')))
    if dust>=0:
        sd=-1 if fe==2 else 1
        for n in range(6):
            x=sd*(4+n*1.7)+(n%2)*dust*.5*sd;y=-12+n*1.4+dust*(1+n%3*.5)
            if y<-1:G.px([['ab'],['a'],['b']][n%3],round(x),round(y),dict(a='#b3a9b0',b='#857a86'))
    return G
for f in(2,1,0):add('ashes2','rest%d'%f,[phoenix(k,f,blink=k==2) for k in range(4)],True,fps=8)
SW=[0,-.06,.25,.65,1.06,1,.96,1,1,.95,.7,.35,.1,0];HT_=[0,0,0,0,1,1,1,1,1,0,0,0,0,0]
def rise(f):
    A=[None,None,None,None,.1,.2,.4,.6,.8,1,1,1,1,1]
    return [phoenix(t%4 if t<13 else 0,f if t<9 else f-1,SW[t],HT_[t],A[t] if t<9 else None,t-6 if 6<=t<9 else -1) for t in range(13)]+[phoenix(0,f-1)]
add('ashes2','act2',rise(2));add('ashes2','act1',rise(1))
def wave(t):
    """a wall of fire that comes down: a bright front below, its tongues trail up behind it"""
    G=Grid(130,20,0,20);p=2*pi*t/8
    for x in range(130):
        q=2*pi*x/130;h=11+3.6*math.sin(q*5+p)+2.6*math.sin(q*11-p*2)+1.6*math.sin(q*23+p*3);b_=-1-1.2*(1+math.sin(q*7-p))
        for j in range(-20,0):
            if j>b_:continue
            d=(b_-j)/h
            if d<=1:G.put(x,j,'#ffffff' if d<.12 else '#fff3a0' if d<.27 else '#ffd43b' if d<.47 else '#fb8500' if d<.7 else '#e63946' if d<.9 else '#a3202c')
    return G
add('ashes2','wave',[wave(t) for t in range(8)],True,[65,19])
def heap(k):
    """what is left of a fruit: its round shape in ash, slumping at the foot, a stub of a stalk, an ember where its heart was"""
    G=Grid(28,26,14,26);e=[('#fb8500','#ffd43b','#a3202c'),('#ffd43b','#ffffff','#e63946'),('#fb8500','#fff3a0','#e63946'),('#e63946','#fb8500','#6a1236')][k]
    part(G,lambda:[rect(G,-1,-22,2,4,AS[1]),G.px(['.ab','abb'],1,-22,dict(a=AS[3],b=AS[2]))])
    def f():
        for j in range(-19,0):
            for i in range(-12,12):
                a=math.atan2(j+10.5,i+.5);rr=9+.3*math.sin(a*9+1)
                if math.hypot(i+.5,j+10.5)<=rr or j>=-3 and abs(i+.5)<8.6+(j+3)*1.1:
                    u=(i+(j+10)*.95)/9;n=hs(i,j)
                    G.put(i,j,AS[1] if n>.93 else (AS[4] if n<.8 else AS[3]) if u<-.55 else (AS[3] if n<.75 else AS[2]) if u<.45 else AS[2] if n<.7 else AS[1])
    part(G,f)
    G.px(['....b','...cb','..bc.','..ca.','.bac.','..cab','.baac','bcaab','caacb','bcab.'],0,-14,dict(a=e[1],b=e[2],c=e[0]))   # one crack that runs up from the foot, so it is no mouth and no eye
    for a in((-7,-3),(6,-2),(3,-4),(-3,-2)):G.px(['ab'],*a,dict(a=AS[4],b=AS[1]))
    if k in(1,2):G.put([0,4,-3][k],-22-k,'#fb8500')
    return G
add('ashes2','ash',[heap(k) for k in range(4)],True,fps=8)
# ---------------------------------------------------------------- 11.6 red giant
DM=['#1d1a2c','#3a3552','#5a5478','#8f88ad','#c9c3dc'];RR=[4.8,6.8,8.8,10.8,12.8]
def cup(G):
    part(G,lambda:[rect(G,-8,-2,16,2,lambda i,j,w,h:DM[3] if j==0 and i<8 else DM[2] if i<9 else DM[1]),rect(G,-3,-5,6,3,lambda i,j,w,h:DM[3] if i<2 else DM[2] if i<4 else DM[1])])
    part(G,lambda:poly(G,[(-10,-14),(10,-14),(8.6,-8),(4,-4.6),(-4,-4.6),(-8.6,-8)],lambda i,j,u,v:DM[4] if j==-14 and i<3 else DM[3] if i<-5 or j==-14 else DM[2] if i<4 else DM[1]))
    G.px(['..aa...','.aaab.c','cccccc.','.abbb..'] if 0 else ['..aaa.c','.aaabc.','.cccbb.','c.bbb..'],-3,-12,dict(a=B[3],b=B[2],c=DM[4]))
    G.px(['ab','bb'],-7,-11,dict(a=DM[4],b=DM[3]));G.px(['a'],6,-12,dict(a=DM[4]));G.px(['a'],6,-9,dict(a=DM[3]))
def sun(G,r,k,y=None,R=None,fl=1):
    """the star, r its radius. Its spots drift, so the surface moves: after 4 frames they have gone one whole step"""
    y=-12.4-r*.62 if y is None else y;R=R or ['#6a1236','#a3202c','#e63946','#ff7a55','#ffb03a']
    if fl:
        def halo():
            N=12 if r>10 else 9 if r>6 else 6
            for j in range(math.floor(y-r-4),math.ceil(y+r+2)):
                for i in range(-20,20):
                    a=math.atan2(j+.5-y,i+.5);m=min(1,r/10)
                    if math.hypot(i+.5,j+.5-y)<=r+1.1+.5*math.sin(a*N+k*pi/2)*m:G.put(i,j,R[4] if (i+.5)*.5+(j+.5-y)*.7<r*.1 else R[3])
        part(G,halo)
    def f(i,j,u,v,w):
        th=math.atan2(u,max(.05,w))*3+k*pi/2*1;s=math.sin(th+v*3.1)+math.sin(v*r*.9+math.cos(th)*1.2)*.9
        b_=u*.55+v*.6
        if s>1.15:return R[4] if b_<.1 else R[3]
        if s<-1.2:return R[1]
        return R[3] if b_<-.5 else R[2] if b_<.55 else R[1]
    part(G,lambda:ell(G,0,y,r,r,f),ol=None if fl else OUT)
def giant(r,k,**a):
    G=Grid(54,46);sun(G,r,k,**a);cup(G);return G
for n,r in enumerate(RR):add('rgiant','size%d'%(n+1),[giant(r,k) for k in range(4)],True,fps=8)
HOTR=['#fb8500','#ffb03a','#ffd43b','#fff3a0','#ffffff']
def dot(G,y,r,k):
    """what is left: a small white star that hangs over the cup"""
    y=-20;L=[3,4,5,4][k%4]
    for a,b_ in((1,0),(-1,0),(0,1),(0,-1)):
        for q in range(3,3+L-1):
            for z in(-1,0):G.put((a*q if a>0 else -q-1) if a else z,(b_*q if b_>0 else -q-1)+y if b_ else y+z,'#8fdcf5' if q>L else '#c8f4ff')
    part(G,lambda:G.px(['.ww.','wwww','wwwb','.bb.'],-2,y-2,dict(w='#ffffff',b='#c8f4ff')))
def boom(t):
    G=Grid(54,46);yc=-20.7
    def ring(r,w,c,gap=0):
        for j in range(-41,-1):
            for i in range(-26,26):
                d=math.hypot((i+.5)/1.0,(j+.5-yc)/.74)
                if r-w<d<=r and not(gap and int((math.atan2(j+.5-yc,i+.5)/pi+1)*9)%gap==0):G.put(i,j,c)
    if t<4:sun(G,[12.8,12.2,13.2,13.6][t],t,R=[None,None,['#a3202c','#e63946','#fb8500','#ffd43b','#fff3a0'],HOTR][t])
    elif t<12:
        q=t-4;r=[15.5,18,20,21.6,23,24,24.8,25.4][q];w=[6,5,4,3,2.4,1.8,1.4,1][q]
        ring(r,w,'#e63946' if q>4 else '#fb8500',0 if q<4 else 4);ring(r-w*.25,w*.55,'#ffd43b' if q<5 else '#fb8500',0 if q<4 else 4)
        if q<3:ring(r-w*.4,w*.3,'#ffffff')
        sun(G,[11,8,5.6,3.8,2.8,2.2,2,2][q],q,y=yc+.2*q,R=HOTR,fl=0) if q<4 else dot(G,-16,[2.6,2.2,2,2][q-4],q)
    else:dot(G,-16,2,t-12)
    cup(G);return G
add('rgiant','burst',[boom(t) for t in range(16)])
def small(k):
    G=Grid(54,46);dot(G,-16,2,k);cup(G);return G
add('rgiant','after',[small(k) for k in range(4)],True,fps=8)
def ember(t):
    G=Grid(54,46);r=[2,2.2,2.8,3.6,4.4,4.9][t] if t<6 else 4.6
    sun(G,r,t%4,R=[HOTR,['#e63946','#fb8500','#ffb03a','#ffd43b','#fff3a0']][min(1,t//2)] if t<4 else None,fl=0,y=-20+(t/5)**2*5 if t<6 else None);cup(G);return G
add('rgiant','ember',[ember(t) for t in range(6)]+[giant(RR[0],0)])
if __name__=='__main__':print(len(P),'parts')
