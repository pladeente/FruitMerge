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
SN_=['#2c2836','#4a4558','#6d687c','#948fa2','#bdb8c8'];HOT=['#6a1236','#a3202c','#e63946','#fb8500','#ffb03a','#ffd43b','#fff3a0','#ffffff']
class Stone:
    """carved stone that can glow: every cell keeps its shade, and the heat spreads from the heart of the bird outwards"""
    def __init__(s,g,k):s.g=g;s.k=k
    def __call__(s,i,j,v,cool=0):
        v=max(0,min(.999,v));q=math.hypot((i+.5)*1.05,(j+.5+21)*.95)/25+cool+.03*math.sin(i*1.7+j*1.1+s.k*pi/2);t=s.g-q
        if t<=0:return SN_[int(v*5)]
        n=(1.9+t*3.6)+(v-.5)*3.4;return HOT[max(1,min(7,int(min(n,4.6+v*3.6))))]
mix_=lambda a,b,q:a+(b-a)*q
def statue(g,k=0,spk=-1):
    """the phoenix in stone on its block, wings up. g how far the glow reaches: 0 none, .42 the heart only, 1.3 all of it"""
    G=Grid(52,46);M=Stone(g,k)
    def block(x,y,w,h,c):part(G,lambda:rect(G,x,y,w,h,lambda i,j,W,H:M(x+i,y+j,(.95 if j==0 else .68 if i<W*.3 else .48 if i<W*.72 else .25),c)))
    block(-12,-3,24,3,.16);block(-9,-10,18,7,.1)
    # the wings: five carved feathers each, the longest on top
    for sd in(-1,1):
        wx,wy=9.4,-27.4;F=[(mix_(3.5,wx,q),mix_(-23,wy,q),a,L) for q,a,L in((.1,64,6.5),(.38,52,8),(.66,38,9.4),(.9,22,10.6))]+[(wx,wy,a,L) for a,L in((2,10.4),(-19,11),(-41,11.6),(-64,11.4),(-88,10.4))]
        for x0,y0,a,L in F:
            a=rad(a);P_=[(sd*(x0+math.cos(a)*L*z),y0+math.sin(a)*L*z,w) for z,w in((0,1.5),(.4,1.9),(.75,1.9),(1,.8))]
            part(G,lambda:pipe(G,P_,SN_,lambda t,l,d,i,j,c:M(i,j,.52+.42*l-(0 if d>.25 or t<.15 else .22))))
        part(G,lambda:pipe(G,[(sd*3,-22.4,2.4),(sd*6.6,-25.6,2.3),(sd*wx,wy,1.8)],SN_,lambda t,l,d,i,j,c:M(i,j,.58+.4*l)))
    # the tail falls over the front of the block, three feathers that end in an eye
    def tail():
        for j in range(-16,-2):
            w=2+(j+16)*.42
            for i in range(-8,8):
                u=(i+.5)/w
                if abs(u)>1 or j>[-5,-4,-3,-4,-5][min(4,int((u+1)*2.5))]:continue
                groove=abs(abs(u)-.42)<.5/w and j>-14
                G.put(i,j,SN_[0] if groove and g<.5 else HOT[1] if groove and g<.9 else HOT[3] if groove else M(i,j,.62-.3*u-(.25 if (j+abs(i))%4==0 else 0),-.06))
    part(G,tail)
    def b(i,j,u,v,w):return M(i,j,.55-.3*u-.34*v-(.16 if (i+2*(j%2))%4==0 and j%2==0 and v>-.5 else 0),-.05)
    part(G,lambda:ell(G,0,-19.4,4.9,6.4,b))
    # crest, neck and head, from the side
    for x,y,dx,h in((-2,-33,-4.4,1),(-1,-34,-3,2.6),(.6,-34.4,-1.2,3.6)):part(G,lambda:poly(G,[(x-1.2,y+1.6),(x+1.4,y+1),(x+dx,y-h)],lambda i,j,u,v:M(i,j,.72-.3*u)))
    part(G,lambda:[pipe(G,[(0,-23,2.6),(-.4,-28,2.2)],SN_,lambda t,l,d,i,j,c:M(i,j,.52+.36*l)),ell(G,.4,-31.6,3.7,3.2,lambda i,j,u,v,w:M(i,j,.56-.32*u-.36*v))])
    part(G,lambda:poly(G,[(3.4,-33),(8,-31),(3.4,-29.8)],lambda i,j,u,v:M(i,j,.8 if v<.5 else .4)))
    G.px(['kk','.k'],0,-33,dict(k=SN_[0] if g<.25 else HOT[0]))
    if spk>=0:
        for n in range(5):
            x=[-15,-7,3,11,17][n];y=-24-((spk*1.5+n*5)%14)-[0,8,10,7,1][n]*.6
            if y>-38:G.put(x+[0,1,0,-1][(spk+n)%4],y,HOT[[6,4,5][n%3]])
    return G
add('ashes2','rest2',[statue([1.22,1.27,1.32,1.27][k],k,k) for k in range(4)],True,fps=6)
add('ashes2','rest1',[statue([.4,.43,.46,.43][k],k) for k in range(4)],True,fps=6)
add('ashes2','rest0',[statue(0)])
def fade(a,b,last):return [statue(g,t%4,t if g>1 else -1) for t,g in enumerate((a,a+.5,a+1.3,a+1.9,a+1.5,a+.8,a+.2,(a+b)/2+.12,b+.14,b-.04 if b else .08,b+.02 if b else 0))]+[last]
add('ashes2','dim2',fade(1.22,.4,statue(.4,0)));add('ashes2','dim1',fade(.4,0,statue(0)))
# the living bird. sd 1 flies to the right, -1 to the left: each is drawn for itself, so the light stays upper left
FEA=['#a85a12','#e09600','#ffd43b','#fff3a0'];FED=['#6a3018','#a85a12','#d98a00','#f0b429']
BEAT=[(1,0),(.72,-1),(.1,-2.4),(-.6,-3),(-1,-2),(-.66,-.4),(.05,1),(.66,1)]
def bird(sd,t):
    """a phoenix in full flight, t its place in the wing beat: two wings, feet tucked away, three tail streamers behind it"""
    G=Grid(118,92,59+sd*10,46);f,dy=BEAT[t];X=lambda x:sd*x;Y=lambda y:y+dy
    mix=lambda a,b,q:a+(b-a)*q
    def wing(x0,y0,C_,k,ld=0):
        S_=(x0,y0);al=mix(-58,72,(f+1)/2);A=rad(al);wx,wy=x0+2+9*math.cos(A)*.75,y0-12*math.sin(A)
        N=6;F=[]
        for i in range(N):
            up,mid,dn=84-ld+i*16,156+i*5,276+ld-i*16;th=rad(mix(mid,up,f) if f>0 else mix(mid,dn,-f))
            F.append((wx,wy,th,[25,26,24,21,18,15][i]*(.72+.28*abs(f))*k))
        for i in range(4):
            q=(i+1)/5;th=rad(mix(178,158+i*4,f) if f>0 else mix(178,202-i*4,-f));F.append((mix(wx,x0-3,q),mix(wy,y0,q),th,(14-i*1.6)*k))
        for bx,by,th,L in F[::-1]:
            P_=[(X(bx+math.cos(th)*L*z),Y(by-math.sin(th)*L*z),w) for z,w in((0,1.6),(.4,2.3),(.78,2.1),(1,.8))]
            part(G,lambda:pipe(G,P_,C_,lambda t_,l,d,i,j,c:('#e63946' if C_ is FEA else '#a3202c') if t_>.9 else ('#fb8500' if C_ is FEA else '#d85a08') if t_>.66 else C_[3] if l>.35 else C_[2] if l>-.45 else C_[1]))
        R=RD if C_ is FEA else ['#40102a','#6a1236','#a3202c','#e63946']
        part(G,lambda:pipe(G,[(X(x0-2),Y(y0+1),3.4),(X(mix(x0,wx,.55)),Y(mix(y0,wy,.55)),3.1),(X(wx),Y(wy),2.1)],R,lambda t_,l,d,i,j,c:R[3] if l>.3 else R[2] if l>-.5 else R[1]))
    wing(8,-5.4,FED,.92,26)
    # the tail: three streamers, each a wave that runs to its end
    for n,(ay,L,r) in enumerate(((-2.5,34,1.7),(3,35,1.7),(0,42,2.1))):
        P_=[]
        for q in range(9):
            z=q/8;P_.append((X(-10-L*z),Y(ay*(1+z*3.4)+1+math.sin(z*6-t*pi/4+n*.7)*3.4*z),r*(1.25-.45*z) if q<7 else r*1.55 if q==7 else r*.9))
        part(G,lambda:pipe(G,P_,RD,lambda t_,l,d,i,j,c:('#fff3a0' if d<.45 else '#ffd43b') if t_>.84 else '#ffd43b' if t_>.76 else ('#ffb03a' if l>.2 else '#fb8500') if t_>.4 or d<.35 else RD[3] if l>.2 else RD[2]))
    # the body, the neck and the head
    part(G,lambda:pipe(G,[(X(-13),Y(1.6),2),(X(-7),Y(1),4.6),(X(1),Y(0),6.2),(X(8),Y(-2),5),(X(14),Y(-6),3.4),(X(18),Y(-8.4),3.2)],RD,lambda t_,l,d,i,j,c:RD[3] if l>.42 else RD[2] if l>-.5 else RD[1]))
    for n in range(7):G.put(X(-3+n*2),Y(2.4-(n>4)*(n-4)*1.2+(n%2)*1.3),'#fb8500')
    for n,(x,y,dx,h) in enumerate(((15.5,-9.6,-9,2),(17,-11,-7,5.6),(19,-11.4,-3.6,7))):
        w=[.8,-.6,.3,-.5][(t+n)%4];part(G,lambda:poly(G,[(X(x-1.6),Y(y+1)),(X(x+1.6),Y(y+.6)),(X(x+dx),Y(y-h+w))],lambda i,j,u,v:'#ffd43b' if v>.4 else '#fb8500'))
    part(G,lambda:ell(G,X(19),Y(-8.8),4.4,3.9,lambda i,j,u,v,w:RD[3] if u+v<-.5 else RD[2] if u+v<.6 else RD[1]))
    part(G,lambda:poly(G,[(X(22.6),Y(-10.6)),(X(28.4),Y(-7.6)),(X(22.4),Y(-6.4))],lambda i,j,u,v:'#ffd43b' if v<.55 else '#e09600'))
    G.px(['wk','kk'] if sd>0 else ['kw' if 0 else 'wk','kk'],round(X(20.4))-1,round(Y(-10.6)),dict(w='#ffffff',k='#1a1026'))
    wing(1,-3,FEA,1)
    return G
for nm,sd in(('flyR',1),('flyL',-1)):add('ashes2',nm,[bird(sd,t) for t in range(8)],True,[59+sd*10,46])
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
    """what is left of a fruit: a low pile of ash, a few sparks going out in it"""
    G=Grid(26,13,13,13);H=[1,2,3,3,4,5,5,6,6,7,7,7,6,6,6,5,4,4,3,2,2,1]
    part(G,lambda:[G.put(i-11,-1-j,AS[4] if j>=h-2 and i<12 and hs(i,j)>.15 else AS[3] if i+(h-j)<13 or hs(i,j)>.8 else AS[2] if i<17 or hs(i,j)>.6 else AS[1]) for i,h in enumerate(H) for j in range(h)])
    for n,(x,y) in enumerate(((-6,-2),(-1,-4),(3,-2),(6,-3),(1,-6))):
        c=(k+n)%4
        if c<3:G.put(x,y,['#ffd43b','#fb8500','#a3202c'][c])
    return G
add('ashes2','ash',[heap(k) for k in range(4)],True,fps=8)
def flakes(k):
    """a burnt fruit as it comes down: loose flakes of ash and a spark or two"""
    G=Grid(28,28,14,14)
    for n in range(17):
        a=n*2.4;r=2+9.5*math.sqrt(n/17);x=r*math.cos(a)+math.sin(k*pi/2+n)*1.2;y=r*math.sin(a)*.9+math.cos(k*pi/2+n*2)*.9
        R=[['ab','bb'],['a'],['aab','.b.'],['ab']][(n+k//2)%4];c=dict(a=AS[4],b=AS[2]) if n%5 else dict(a='#ffd43b',b='#fb8500')
        part(G,lambda:G.px(R,round(x)-1,round(y)-1,c)) if len(R)>1 else G.px(R,round(x),round(y),c)
    return G
add('ashes2','flakes',[flakes(k) for k in range(4)],True,[14,14])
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
