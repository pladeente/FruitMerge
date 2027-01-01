"""Batch 9: Muscle Memory, Raise the Bar, Night Shift, Extra Time, Cabinet of Curiosities, Campfire Stories. Every frame is drawn whole from shapes, y down, foot row j=-1."""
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
# ---------------------------------------------------------------- 9.1 muscle memory
# a plate is a slice of fruit: rind, pith, flesh light, flesh, its lines or seeds
SL=[dict(r=('#38862a','#1d5a38'),p='#d8f5a0',f=('#ff6a5a','#e63946'),s='#4a1030',k='seed'),dict(r=('#ffa940','#e07000'),p='#fff2d8',f=('#ffb84d','#ff8a1f'),s='#fff2d8',k='seg'),
    dict(r=('#9a6a3a','#6b431c'),p='#b8ec6e',f=('#b8ec6e','#7bc950'),s='#2a1a3a',k='kiwi'),dict(r=('#ffd43b','#e09600'),p='#ffffff',f=('#fff3a0','#ffe066'),s='#ffffff',k='seg'),dict(r=('#e63946','#a81e3a'),p='#ffc4cd',f=('#ff8fa3','#ff5f7a'),s='#ffc4cd',k='seg')]
RX=[3.9,3.7,3.5,3.3,3.1];RY=[9.6,8.7,7.8,6.9,6];PX=[8.4,11.2,13.8,16.3,18.7]
def plate(G,n,s,y,face):
    q=SL[n];x=s*PX[n]
    def f(i,j,u,v,w):
        d=math.hypot(u,v)
        if d>.8:return q['r'][0] if u+v<.3 else q['r'][1]
        if d>.64 or not face:return q['p']
        a=math.atan2(v,u)
        if q['k']=='seg' and (d<.16 or abs((a/pi*3)%1-.5)>.36):return q['s']
        if q['k']=='kiwi':return '#fff2d8' if d<.25 else q['s'] if .3<d<.5 and int(a/pi*6+6)%2 else q['f'][0 if u+v<0 else 1]
        if q['k']=='seed' and (i+j*2)%5==0 and .2<d:return q['s']
        return q['f'][0 if u+v<0 else 1]
    solid(G,lambda:ell(G,x,y,RX[n],RY[n],f))
def bar(n,dy=0,b=0,puff=-1):
    """n plates a side. dy how far the bar is up, b how far its ends hang down"""
    G=Grid(56,42);Y=lambda x:-12.5-dy+b*(x/20)**2
    part(G,lambda:rect(G,-9,-3,18,3,lambda i,j,w,h:ST[3] if j==0 and i<12 else ST[1] if i>14 or j==2 else ST[2]))
    for s in(-1,1):
        x=s*5-1;part(G,lambda:rect(G,x,-11,2,8,lambda i,j,w,h:ST[3] if i==0 else ST[1]))
    def rod():
        for i in range(-21,21):
            y=round(Y(i+.5)-.5)
            for d in(0,1):G.put(i,y+d,ST[4] if d==0 and i<10 else ST[3] if d==0 else ST[2] if i<14 else ST[1])
    part(G,rod)
    part(G,lambda:[G.put(i,round(Y(0)-.5)+d-1,(RD[3] if d==0 else RD[2] if d<3 else RD[1]) if i%2 else RD[1]) for i in range(-2,2) for d in range(4)])
    for s in(-1,1):   # the forks the bar lies in, in front of it
        x=s*5-1;part(G,lambda:[G.put(x+i,-11+j,ST[3] if i==0 else ST[1]) for i in(0,1) for j in(0,1)]) if dy<1.5 else None
    for k in range(n):
        for s in(-1,1):plate(G,k,s,Y(PX[k]),k==n-1)
    for s in(-1,1):   # the bar's end and its nut
        x=PX[n-1]+1 if n else 8;yy=round(Y(x)-.5)
        part(G,lambda:rect(G,round(s*(x+.5))-1,yy-1,2,4,lambda i,j,w,h:B[3] if i+j<2 else B[2] if j<3 else B[1]))
    if puff>=0:
        for s in(-1,1):part(G,lambda:ell(G,s*(13+puff*3.4),-2.2-puff*.8,2.9-puff*.7,2-puff*.5,lambda i,j,u,v,w:'#fff2d8' if u+v<.5 else '#d9b98a'))
    return G
add('muscle','stage',[bar(n) for n in range(6)])
ACT=[(0,0),(0,1),(1.5,2.6),(7,3.4),(12,1.4),(14,-2),(13,-1.4),(7,-3),(0,3,0),(2.4,-1.6,1),(0,1.2,2),(0,0)]
for n in range(6):add('muscle','act%d'%n,[bar(n,*a) for a in ACT])
# ---------------------------------------------------------------- 9.2 raise the bar
HT=[-12,-17,-22,-27,-32];STR=['#ffffff','#e63946']
def jump(h,ends=None,flag=0,mat=0,shake=0):
    """the bar at notch h (None: it is off, ends says where its two ends are). flag how far the little flag is up, mat how far the mat gives"""
    G=Grid(56,42)
    for s in(-1,1):
        x=s*19-1
        if s>0 and flag:
            t=[0,3,5,5,5][flag]
            part(G,lambda:G.px([['gg.','ggg','GG.'],['gg.....','gggg...','ggggggg','GGGG...','GG.....'],['gg.....','ggggggg','gggggg.','GGGG...','GG.....'],['gg.....','gggg...','gggggg.','GGGGggg','GG.....']][[0,0,1,2,3][flag]],x+1,-34-t,dict(g='#ff8a1f',G='#d95f00')))
            part(G,lambda:rect(G,x,-34-t,1,t+1,ST[4]))
        part(G,lambda:rect(G,x-3,-2,8,2,lambda i,j,w,h:ST[2] if i<5 else ST[1]))
        part(G,lambda:rect(G,x-1,-34,3,32,lambda i,j,w,h:ST[4] if i==0 else ST[3] if i==1 else ST[1]))
        for y in HT:G.put(x-1 if s>0 else x+1,y+1,OUT);G.put(x,y+1,ST[1])
    part(G,lambda:[G.put(i,j,(BL[3] if i<6 else BL[2]) if j==-7+mat else ('#ffffff' if i<8 else '#c9c3d4') if j==-4+mat//2 else BL[2] if i<4 else BL[1]) for j in range(-7+mat,0) for i in range(-14,14) if not(i in(-14,13) and j in(-7+mat,-1))])
    for s in(-1,1):   # the peg the bar lies on
        y=HT[h if h is not None else 0];x=s*19-1;part(G,lambda:rect(G,x-1,y+2,3,2,lambda i,j,w,hh:B[3] if i+j==0 else B[2] if j==0 else B[1]))
    L,R=ends if ends else ((-21.5,HT[h]+shake),(20.5,HT[h]-shake))
    def rod():
        d=math.hypot(R[0]-L[0],R[1]-L[1]);n=int(max(abs(R[0]-L[0]),1))
        for k in range(n+1):
            t=k/n;x=math.floor(L[0]+(R[0]-L[0])*t+1e-6);y=round(L[1]+(R[1]-L[1])*t);red=int(t*7)%2==0
            for q in(-1,0,1):G.put(x,y+q,(RD[3] if q<0 else RD[2] if q==0 else RD[1]) if red else ('#ffffff' if q<1 else '#c9c3d4'))
    part(G,rod);return G
add('raise','stage',[jump(h) for h in range(5)])
for h in range(4):
    a,b=HT[h],HT[h+1];E=lambda l,r:((-21.5,l),(20.5,r))
    add('raise','up%d'%(h+1),[jump(h),jump(h,E(a+1,a+1)),jump(h,E(b+2,a)),jump(h+1,E(b-2,b-2),1),jump(h+1,shake=1,flag=2),jump(h+1,shake=-1,flag=3),jump(h+1,shake=1,flag=4),jump(h+1,flag=3),jump(h+1,flag=1),jump(h+1)])
for h in range(1,5):
    a=HT[h];m=(a-8)/2
    add('raise','down%d'%h,[jump(h),jump(h,shake=-1),jump(h,((-21.5,a),(18,a+6))),jump(h,((-20,m-2),(19,m+5))),jump(0,((-20,-9.4),(20,-7.6)),mat=2),jump(0,((-20.6,-12),(20,-15))),jump(0,((-21.5,-13),(20.5,-13))),jump(0)])
# ---------------------------------------------------------------- 9.3 night shift
ZS=None;_K=dict(ell=ell,pipe=pipe,poly=poly,turned=turned,rect=rect)
def zx(x):return x if not ZS else ZS[0]+(x-ZS[0])*ZS[2]
def zy(y):return y if not ZS else ZS[1]+(y-ZS[1])*ZS[2]
def zr(r):return r if not ZS else r*ZS[2]
def ell(G,cx,cy,rx,ry,f):_K['ell'](G,zx(cx),zy(cy),zr(rx),zr(ry),f)
def pipe(G,P,R,f=None,hi=.5):_K['pipe'](G,[(zx(x),zy(y),max(.9,zr(r)) if ZS else r) for x,y,r in P],R,f,hi)
def poly(G,P,f):_K['poly'](G,[(zx(x),zy(y)) for x,y in P],f)
def rect(G,x,y,w,h,f):_K['rect'](G,x if not ZS else round(zx(x)),y if not ZS else round(zy(y)),w,h,f)
def turned(G,cx,cy,a,box,f):_K['turned'](G,zx(cx),zy(cy),a,box,(lambda u,v:f(u/ZS[2],v/ZS[2])) if ZS else f)
SM=.86   # the ringtail is this much smaller than the brushtail
zi=lambda x:x if not ZS else ZS[0]+(x-ZS[0])/ZS[2]   # a place given in cells of the picture
zj=lambda y:y if not ZS else ZS[1]+(y-ZS[1])/ZS[2]
def small(k,x,y):
    global ZS
    ZS=(x,y,SM) if k=='r' else None
CRE=['#d9b98a','#f0d9b0','#fff2d8','#ffffff'];PK=['#c0506a','#ff8fa3','#ffc4cd']
KIND=dict(r=dict(f=['#4a2c14','#6b431c','#9a6a3a','#c48a52','#e0ac74'],in_=PK[1]),b=dict(f=['#3a3650','#5f5a72','#8f8a9f','#b9b5c6','#dcd9e6'],in_='#ff8a1f'))
CURL=['..wwwww..','.wwwwwwc.','www...wwc','ww.....wc','ww.ww..wc','ww.w..wwc','ww.wwwwc.','ww..wwc..']
def rtail(G,P_,mx=1,my=1,wt=.72):
    """the ringtail's tail: a brown stem through P_, then the curl, drawn by hand so that it keeps its shape in every frame. mx -1: it curls to the left, my -1: it hangs"""
    F=KIND['r']['f'];ex,ey=round(zx(P_[-1][0])),round(zy(P_[-1][1]));Q=P_[:-1]+[(zi(ex),zj(ey),P_[-1][2])]
    def f(t,l,d,i,j,c):
        if t>wt:return CRE[3] if l>-.25 else CRE[1]
        return F[3] if l>.38 else F[2] if l>-.35 else F[1]
    def g():
        pipe(G,Q,F,f)
        for b,R in enumerate(CURL):
            for a,c in enumerate(R):
                if c!='.':
                    x=ex-1+a if mx>0 else ex-a;y=ey-8+b if my>0 else ey+7-b
                    G.put(x,y,CRE[3] if (c=='w' if mx*my>0 or my<0 else a>0) else CRE[1])
    part(G,g)
def ptail(G,k,P_):
    F=KIND[k]['f']
    def f(t,l,d,i,j,c):
        R=[F[1],F[2],F[3]] if t<.3 else ['#1f1b30','#2f2a44','#4a4560'];return R[2] if l>.4 else R[1] if l>-.35 else R[0]
    part(G,lambda:pipe(G,P_,F,f))
def phead(G,k,x,y,look=0,shut=0,wide=0):
    """front on. ringtail: round ears with pink in them. brushtail: tall pointed ears, orange in them. look -1 left, 1 right"""
    F=KIND[k]['f']
    for s in(-1,1):
        if k=='r':
            part(G,lambda:ell(G,x+s*5,y-4.6,2.7,2.7,lambda i,j,u,v,w:PK[1] if (u+s*.1)**2+(v-.1)**2<.34 else F[3] if s<0 else F[2]))
        else:
            part(G,lambda:poly(G,[(x+s*5.6,y-9),(x+s*6.4,y-1),(x+s*1.4,y-3.4)],lambda i,j,u,v:F[3] if s<0 else F[2]));part(G,lambda:poly(G,[(x+s*5.2,y-7.6),(x+s*5.8,y-2),(x+s*2.6,y-3.4)],'#ff8a1f'),ol=None)
    part(G,lambda:ell(G,x,y,6.4,5,lambda i,j,u,v,w:F[4] if u+v<-.95 else F[3] if u+v<.05 else F[2] if u+v<.95 else F[1]))
    l=look
    part(G,lambda:ell(G,x+l*1.2,y+2.1,3.4,2.4,lambda i,j,u,v,w:CRE[3] if u+v<.5 else CRE[1]),ol=None)
    X=math.floor(x+.5)
    y=zy(y)
    for q in((-5,2) if k=='b' else(-4,1)):
        e=X+q+l
        if shut:G.px(['k.k','.k.'],e,round(y)-1,dict(k=OUT))
        else:G.px(['wkk','kkk','kkk'] if not wide else ['wyk','kky','kkk'],e,round(y)-2,dict(k='#1a1026',w='#ffffff',y=B[3]))
    G.px(['pp'],X-1+l,round(y)+1,dict(p=PK[1]));G.px(['k..k','.kk.'] if 0 else ['kk'],X-1+l,round(y)+3,dict(k=F[0]))
def psit(G,k,x,y,look=0,shut=0,br=0,tw=0,wide=0):
    """sitting up, looking at you: two hands held at its chest, two hind feet on the branch. y the branch's top"""
    F=KIND[k]['f'];o=-1 if k=='r' else 1;h=-br
    if k=='r':rtail(G,[(x-3,y-2.4,1.9),(x-8,y-2.2,1.9),(x-13.4,y-3.6,1.7),(x-15.4+tw,y-7.4,1.3)])
    else:ptail(G,k,[(x+o*3,y-2.8,2),(x+o*7,y-3,2.6),(x+o*9.4,y-7,2.8),(x+o*9.6+tw,y-11,2.7),(x+o*9+tw*1.5,y-14,1.9)])
    part(G,lambda:ell(G,x,y-5.4,5.2,5.6,lambda i,j,u,v,w:F[3] if u+v<-.5 else F[2] if u+v<.6 else F[1]))
    part(G,lambda:ell(G,x,y-4.6,2.9,4.4,lambda i,j,u,v,w:CRE[2] if u+v<.5 else CRE[1]),ol=None)
    for s in(-1,1):part(G,lambda:rect(G,(round(x+s*3.4)-2) if k=='b' else zi(x+(1 if s>0 else -4)),(y-2) if k=='b' else zj(y-2),3,2,lambda i,j,w,hh:PK[2] if i+j==0 else PK[1] if j==0 else PK[0]))
    for s in(-1,1):
        part(G,lambda:pipe(G,[(x+s*4.4,y-8.4+h,1.4),(x+s*4.8,y-5.4+h*.5,1.4)],[F[1],F[2],F[3]],None))
        part(G,lambda:[G.put(math.floor(x+.5)+((3 if s>0 else -5) if k=='b' else (2 if s>0 else -4))+q,round(zy(y-4.6+h*.5)),PK[1]) for q in(0,1)])
    phead(G,k,x,y-13+h,look,shut,wide)
def pside(G,k,s,x,y,mode,q=0):
    """from the side, facing s. mode crouch: low, ready. leap: stretched out in the air. Two hands, two hind feet, the far ones darker"""
    F=KIND[k]['f']
    n,f=[F[1],F[2],F[3]],[F[0],F[1],F[2]]
    X=lambda v:x+s*v
    def lg(P_,ft,R,pk,air=0):
        part(G,lambda:pipe(G,[(X(a),y+b,r) for a,b,r in P_],R,None));a,b=ft
        part(G,lambda:[G.put(zx(X(a))+s*m-.5,zy(y+b)-.5-(air*m*.6),pk) for m in(0,1,2)])
    def hd(P_,h,R,pk):
        part(G,lambda:pipe(G,[(X(a),y+b,r) for a,b,r in P_],R,None));part(G,lambda:ell(G,X(h[0]),y+h[1],1.3,1.2,pk))
    if mode=='crouch':
        T_=[(-4,-4,1.9),(-8,-4.2,1.8),(-10.8,-6,1.6),(-11.4,-8.4,1.3)] if k=='r' else [(-4,-4,2.1),(-7,-6,2.5),(-8.4,-11,2.7),(-7.6,-15.6,1.9)]
        (rtail(G,[(X(a),y+b,r) for a,b,r in T_],s) if k=='r' else ptail(G,k,[(X(a),y+b,r) for a,b,r in T_]))
        hd([(4,-5,1.4),(6,-2.4,1.2)],(6.8,-1.4),f,PK[0])
        part(G,lambda:turned(G,X(-.6),y-5.6,s*rad(-8),(-9,-6,9,6),lambda u,v:None if (u/7.4)**2+(v/4.6)**2>1 else CRE[2] if v>2.9 else F[3] if v<-1.4 else F[2] if v<1.6 else F[1]))
        lg([(-3.4,-4,2.8),(-3.6,-1.8,1.4)],(-4,-1),n,PK[1]);hd([(2.6,-5,1.5),(3.8,-2.2,1.2)],(4.4,-1.4),n,PK[1]);hx_,hy,a=7.4,-9.6,-4
    else:
        T_=[(-7,-3,1.9),(-13,-2,1.8),(-17.6,-3.4,1.6),(-18.6,-6,1.3)] if k=='r' else [(-7,-3,2.1),(-11,-2.6,2.7),(-16,-3.4,2.8),(-20,-5,2)]
        (rtail(G,[(X(a),y+b,r) for a,b,r in T_],s) if k=='r' else ptail(G,k,[(X(a),y+b,r) for a,b,r in T_]))
        hd([(5,-6,1.4),(9,-8,1.2)],(11,-8.6),f,PK[0]);lg([(-5,-4,2.2),(-9,-1,1.2)],(-11,0),f,PK[0],1)
        part(G,lambda:turned(G,x,y-5.4,s*rad(-14),(-10,-6,10,6),lambda u,v:None if (u/8.6)**2+(v/3.9)**2>1 else CRE[2] if v>2.3 else F[3] if v<-1.2 else F[2] if v<1.3 else F[1]))
        lg([(-5,-3.4,2.6),(-8.4,.4,1.4)],(-10.4,1.4),n,PK[1],1);hd([(4,-5,1.5),(8,-4.6,1.3)],(10,-4.8),n,PK[1]);hx_,hy,a=9.6,-10.6,10
    pshead(G,k,s,X(hx_),y+hy,a)
def pshead(G,k,s,x,y,a=0,shut=0):
    """its head from the side, a how far the nose is up"""
    F=KIND[k]['f'];c_,s_=math.cos(rad(a)),math.sin(rad(a));Q=lambda u,v:(x+s*(u*c_+v*s_),y+v*c_-u*s_)
    ex,ey=Q(-2.4,-3.6)
    if k=='r':part(G,lambda:ell(G,ex,ey-.6,2.5,2.6,lambda i,j,u,v,w:PK[1] if u*u+v*v<.3 else F[3] if u+v<0 else F[2]))
    else:part(G,lambda:turned(G,ex,ey,s*rad(-14-a),(-3,-7,3,2),lambda u,v:None if v<-5.6 or v>1 or abs(u)>2.3*(v+6)/5 else '#ff8a1f' if abs(u)<1.3*(v+4.6)/5 and v>-4 else F[3] if u*s<0 else F[2]))
    def f(u,v):
        u=u*s;a_=(u/4.8)**2+(v/4.1)**2<=1;b_=((u-3.6)/2.6)**2+((v-1.1)/2)**2<=1
        if not(a_ or b_):return None
        if u>5.2:return PK[1] if v<1.4 else CRE[2]
        if v>1.6 or u>3 and v>.4:return CRE[2] if v<2.8 else CRE[1]
        return F[4] if v<-2.6 and u<0 else F[3] if v<-.4 else F[2] if u>-3 else F[1]
    part(G,lambda:turned(G,x,y,-s*rad(a),(-6,-6,7,6),f))
    ex,ey=Q(1.6,-.6);ex=math.floor(zx(ex));ey=math.floor(zy(ey))
    if shut:[G.put(ex+q,ey,OUT) for q in(-1,0,1)]
    else:[G.put(ex+p,ey+q,'#1a1026') for p in(-1,0,1) for q in(-1,0,1)];G.put(ex-1,ey-1,'#ffffff')
def lant(G,sw=0,fl=0,ph=0):
    """the branch's own twig holds the lantern. sw how far it has swung, fl how hard it flares"""
    part(G,lambda:pipe(G,[(-3.4,-4,1.6),(-3.8,-14,1.3),(-3.2,-24,1.2),(-.4,-27.4,1.1),(2,-26.4,.9)],W_,None))
    part(G,lambda:G.px(['.gg','ggd'],-7,-20,dict(g=GR[3],d=GR[2])))
    x=1+sw;x1=1+sw*1.6
    part(G,lambda:[G.put(round(1+(x-1)*q/3)-.5,-26+q,B[2]) for q in range(4)])
    if fl>0:
        for n in range(8):
            a=rad(n*45+22+ph*20);d=6.6+fl*1.3;cx,cy=x1+d*math.cos(a),-15.5+d*math.sin(a)
            part(G,lambda:line(G,cx,cy,cx+2*fl*.6*math.cos(a),cy+2*fl*.6*math.sin(a),B[3]))
    part(G,lambda:poly(G,[(x-1.4,-23),(x+1.6,-23),(x+4,-20),(x-4,-20)],lambda i,j,u,v:B[3] if u<.45 else B[2] if u<.8 else B[1]))
    g=['#e09600','#ffd43b','#fff3a0','#ffffff'];hot=min(1,fl)
    part(G,lambda:rect(G,round(x1)-4,-19,7,8,lambda i,j,w,h:g[3] if (i-3)**2+(j-4.4)**2*.5<1.4+hot*4 else g[2] if (i-3)**2+(j-4.4)**2*.5<5+hot*8 else g[1]))
    for q in(0,6):part(G,lambda:None)
    part(G,lambda:rect(G,round(x1)-5,-11,9,2,lambda i,j,w,h:B[3] if j==0 and i<5 else B[2] if i<7 else B[1]))
def branch(G):
    part(G,lambda:pipe(G,[(-22,-2.6,1.7),(-12,-2.4,2.1),(0,-2.6,2.3),(12,-2.4,2.1),(22,-3,1.6)],W_,lambda t,l,d,i,j,c:W_[1] if (i*3+j*5)%17==0 and l<.3 else c))
    for s in(-1,1):part(G,lambda:G.px(['.gg.','gggd','.gd.'] if s<0 else ['.gg.','gggd','.gd.'],s*23-2,-6 if s>0 else -5,dict(g=GR[3],d=GR[1])))
def night(r=(0,0,0,0,0),b=(0,0,0,0,0),sw=0,fl=0,ph=0,act=None):
    """r and b: look, shut, br, tw, wide of the ringtail (left) and the brushtail (right), None: it is out"""
    G=Grid(124,42);branch(G);lant(G,sw,fl,ph)
    for k,v,x in(('r',r,-13),('b',b,13)):
        if v is None:continue
        o=-1 if k=='r' else 1;small(k,x+(o*v[1] if isinstance(v[0],str) else 0),-5+(v[2] if isinstance(v[0],str) else 0))
        if isinstance(v,tuple) and isinstance(v[0],str):pside(G,k,(-1 if k=='r' else 1)*(-1 if len(v)>3 else 1),x+(-1 if k=='r' else 1)*v[1],-5+v[2],v[0])
        else:psit(G,k,x,-5,*v)
        small('b',0,0)
    return G
add('nshift','rest',[night(sw=-1),night(b=(0,1,0,0,0)),night(r=(1,0,1,0,0),b=(-1,0,1,0,0),sw=1),night(r=(-1,0,0,1,0),b=(1,0,0,1,0)),night(r=(0,1,0,0,0),sw=-1),night()],True,None,4)
add('nshift','act',[night(),night((1,0,0,0,0),(-1,0,0,0,0),0,.4),night((1,0,1,0,1),(-1,0,1,0,1),0,1,1),night((1,0,1,0,1),(-1,0,1,0,1),0,1.7,2),night((1,0,0,0,1),(-1,0,0,0,1),1,1.2,3),night(('crouch',0,0),('crouch',0,0),0,.6),night(('crouch',2,1),('crouch',2,1),-1,.3),night(('leap',12,-6),('leap',12,-6)),night(('leap',22,-3),('leap',22,-3),1),night(None,None,-1),night(None,None,1),night(None,None)])
IN=lambda m,a,b:(m,a,b,1)
add('nshift','home',[night(IN('leap',24,-2),IN('leap',24,-2)),night(IN('leap',12,-6),IN('leap',12,-6),1),night(IN('crouch',6,1),IN('crouch',6,1),-1),night(IN('crouch',5,0),IN('crouch',5,0),1),night((0,0,-1,0,0),(0,0,-1,0,0)),night()])
add('nshift','empty',[night(None,None),night(None,None,1),night(None,None),night(None,None,-1)],True,None,4)
def pwalk(k,s,n,hh=-26,free=0):
    """upright on its hind legs, both hands over its head for the fruit, which the game draws behind it. free: no fruit, its arms swing"""
    F=KIND[k]['f'];G=Grid(56,42,28,41);b=[0,-1,-.4,0,-1,-.4][n];N=[F[1],F[2],F[3]];D=[F[0],F[1],F[2]]
    A=[(6,-1.4,0),(3,-1,0),(-1.6,-1,0),(-5.4,-2.4,1),(-4,-4.6,1),(2,-4,0)];near,far=A[n],A[(n+3)%6];tw=[0,1,1.6,1,0,-.6][n]
    T_=[(-4,-7,1.9),(-9,-5.2,1.9),(-14,-6,1.7),(-16,-9.4,1.3)] if k=='r' else [(-4,-7,2.2),(-9,-5.6,2.9),(-14,-6.4,3.1),(-18,-9.4,2.9),(-20,-13,1.9)]
    small(k,0,0)
    if k=='r':rtail(G,[(s*a,c+b+tw*.4*(q>1),r) for q,(a,c,r) in enumerate(T_)],s)
    else:ptail(G,k,[(s*a,c+b+(tw*.5 if q%2 else -tw*.4)*(q>0),r) for q,(a,c,r) in enumerate(T_)])
    def lg(h,ft,R,pk):
        x,y,u=ft;part(G,lambda:pipe(G,[(s*h[0],h[1],2.6),(s*((h[0]+x)/2+1.2),(h[1]+y)/2,1.9),(s*x,y-1.2,1.2)],R,None))
        part(G,lambda:[G.put(zx(s*x)+s*p-.5,min(-1,zy(y)+q-.5),pk) for p,q in([(0,0),(1,0),(2,0)] if not u else [(0,0),(0,1),(-1,0)])])
    sw=[5,3,-1,-4,-2,2][n]
    def am(x0,y0,h,R,pk):
        if free:
            e=(sw if pk==PK[0] else -sw);hx_,hy=x0+1+e*1.1,y0+6.6-abs(e)*.5
            part(G,lambda:pipe(G,[(s*x0,y0,1.6),(s*(x0+e*.3-.4),y0+3.6,1.4),(s*hx_,hy,1.1)],R,None));part(G,lambda:ell(G,s*(hx_+.5),hy+.4,1.4,1.3,pk));return
        part(G,lambda:pipe(G,[(s*x0,y0,1.6),(s*(h-.4),(y0+hh)/2,1.4),(s*h,hh+1.6,1.1)],R,None));part(G,lambda:ell(G,s*h,hh+.5,1.5,1.3,pk))
    lg((.2,-8+b),far,D,PK[0]);am(4,-14+b,9.4,D,PK[0])
    part(G,lambda:turned(G,s*.8,-11.6+b,s*rad(-64),(-10,-7,10,7),lambda u,v:None if (u/7)**2+(v/5)**2>1 else CRE[2] if v>2.4 else F[3] if v<-1.6 else F[2] if v<1 else F[1]))
    lg((-1.4,-8+b),near,N,PK[1]);pshead(G,k,s,s*5,-19+b,6);am(1.4,-14+b,-3.6,N,PK[1]);small('b',0,0);return G
def pclimb(k,s,n):
    """straight up the glass like the glider, belly to it (s=1: the glass is on its right). Hands and feet take turns"""
    F=KIND[k]['f'];g=9;gx=s*g;G=Grid(44,74,22+4*-s,48);N=[F[1],F[2],F[3]];D=[F[0],F[1],F[2]];small(k,gx,0)
    d=[(0,11),(3,8),(8,3),(11,0),(8,3),(3,8)][n];nh,fh=-12.6-d[0],-12.6-d[1];nf,ff=4-d[1]*.5,4-d[0]*.5;w=[0,.6,1,0,-.6,-1][n]
    if k=='r':rtail(G,[(s*.6,3,1.9),(s*(-.2+w*.3),8,1.8),(s*(-1.2+w*.8),12.6,1.6),(s*(-1.6+w*1.2),15.4,1.3)],-s,-1)
    else:ptail(G,k,[(s*.6,3,2.1),(s*(-.8+w*.3),8,2.8),(s*(-1.4+w*.8),14,3),(s*(-2.6+w*1.4),20,2.2)])
    def am(P_,h,R,pk):part(G,lambda:pipe(G,[(s*x,y,r) for x,y,r in P_],R,None));part(G,lambda:ell(G,s*h[0],h[1],1.5,1.3,pk))
    def lg(P_,y,R,pk):part(G,lambda:pipe(G,[(s*a,b,r) for a,b,r in P_],R,None));part(G,lambda:[G.put(s*(g-.4)-.5,zy(y)-q,pk) for q in(0,1,2)])
    am([(3,-11.6,1.4),(7,min(-12.4,(fh-11)/2+1),1.3),(g-1.2,fh+1.4,1.2)],(g-.6,fh),D,PK[0])
    lg([(2.4,0,2.4),(6,(ff+1)/2+1.4,1.7),(g-1,ff,1.1)],ff,D,PK[0])
    part(G,lambda:turned(G,s*1,-5.6,s*rad(-86),(-12,-7,12,7),lambda u,v:None if (u/9.4)**2+(v/4.9)**2>1 else CRE[2] if v>2.6 else F[3] if v<-1.6 else F[2] if v<1.2 else F[1]))
    lg([(1,.4,2.9),(5,(nf+1)/2+1.6,1.9),(g-1,nf,1.2)],nf,N,PK[1])
    pshead(G,k,s,0,-18,76)
    am([(2,-11,1.6),(6.6,min(-11.6,(nh-10)/2+1),1.4),(g-1.2,nh+1.4,1.3)],(g-.4,nh),N,PK[1]);small('b',0,0);return G
def ppeek(k):
    """its head and both hands come up over the rim"""
    G=Grid(34,30);small(k,0,0);phead(G,k,0,-5.4);small('b',0,0)
    for x in((-8,6) if k=='b' else(-7,5)):part(G,lambda:G.px(['pq','Pp'],x,-2,dict(p=PK[1],q=PK[2],P=PK[0])))
    return G
for s,nm in((-1,'L'),(1,'R')):
    for k,id_ in(('r','ring'),('b','brush')):add('nshift',id_+nm,[pwalk(k,s,n) for n in range(6)],True,[28,41]);add('nshift',id_+'free'+nm,[pwalk(k,s,n,free=1) for n in range(6)],True,[28,41]);add('nshift',id_+'climb'+nm,[pclimb(k,s,n) for n in range(6)],True,[22+4*-s+s*9,47])
for k,id_ in(('r','ring'),('b','brush')):add('nshift',id_+'peek',[ppeek(k)])
# ---------------------------------------------------------------- 9.4 extra time
SHL=['#c7b08b','#ecd0a6','#fff2d8','#ffffff'];EG=['#a8683c','#d98f5c','#f6c79b','#ffe4c8'];CX,CY=0,-15
LP=[(round(CX+7.7*math.sin(rad(36*n+18))-1),round(CY-7.7*math.cos(rad(36*n+18))-1)) for n in range(10)]
def watch(hand=0,cap_=(0,0,0),dy=0,tick=-1,blur=None,ring=-1):
    """hand in degrees. cap_: how the half eggshell with the button has moved: x, up, tilt. tick: the mark as time goes back on"""
    G=Grid(44,42)
    # the egg cup
    part(G,lambda:rect(G,-7,-2,14,2,lambda i,j,w,h:BL[3] if j==0 and i<6 else BL[1] if i>10 else BL[2]))
    part(G,lambda:rect(G,-3,-4,6,2,lambda i,j,w,h:BL[3] if i<1 else BL[1] if i>3 else BL[2]))
    # the button and the shell are behind the watch
    x,u,a=cap_
    def shell(p,q):
        if -7.4<=q<-5 and abs(p)<2.6:return B[3] if p<-.4 and q<-6.2 else B[2] if p<1.4 else B[1]
        if q<-5.6 or q>4:return None
        if 60<a<300 and q>.6 and abs(p)<5.4:return SHL[0]
        k=(p/7)**2+((q-2.6)/8)**2
        if k>1 or q>2.4+[.8,.8,-.8,-.8,.8,.8,-.8,-.8,.8][int((p+9)//2)%9]:return None
        return '#d98f5c' if (round(p),round(q)) in((-3,-1),(2,-2),(4,1),(-1,1)) else SHL[3] if p+q<-2.6 else SHL[2] if p+q<4 else SHL[1]
    def draw_shell():part(G,lambda:turned(G,x,-27+dy-u,rad(a),(-9,-8,9,5),shell))
    if u<=3:pass
    part(G,lambda:ell(G,CX,CY+dy,10,10,lambda i,j,p,q,w:ST[4] if p+q<-.6 else ST[3] if p+q<.5 else ST[2]))
    part(G,lambda:ell(G,CX,CY+dy,5.7,5.7,lambda i,j,p,q,w:'#ecd0a6' if p+q<-.95 else '#fff2d8' if p+q<.5 else '#ffffff'),ol=None)
    for n in range(36):
        k=rad(n*10);X,Y=CX+6.1*math.sin(k)-.5,CY+dy-6.1*math.cos(k)-.5;G.put(X,Y,OUT)
    for n,(X,Y) in enumerate(LP):lampe(G,X,Y+dy,0)
    for n in range(4):
        k=rad(n*90);G.put(CX+4.9*math.sin(k)-.5,CY+dy-4.9*math.cos(k)-.5,W_[1])
    if blur is not None:
        for q in range(1,4):
            k=rad(blur+q*22);G.put(CX+4.4*math.sin(k)-.5,CY+dy-4.4*math.cos(k)-.5,'#ff8fa3')
    k=rad(hand)
    def hd():
        for q in range(0,9):
            d=q*.5;G.put(CX+d*math.sin(k)-.5,CY+dy-d*math.cos(k)-.5,RD[2])
        for q in range(0,5):
            d=q*.5;G.put(CX+d*math.sin(k)-.5+(abs(math.cos(k))>.7),CY+dy-d*math.cos(k)-.5+(abs(math.cos(k))<=.7),RD[2])
    hd();G.px(['kk','kk'],-1,CY-1+dy,dict(k=OUT))
    # the cup's bowl holds it
    part(G,lambda:[G.put(i,j,('#ffffff' if i<3 else '#c8f4ff') if j==-7 else BL[3] if i<-3 else BL[2] if i<4 else BL[1]) for j in range(-7,-3) for i in range(-10,10) if abs(i+.5)<[8.6,8.6,7.6,5.6][j+7]])
    draw_shell()
    if ring>=0:
        for s in(-1,1):
            q=ring%2;part(G,lambda:[G.put(s*((14,17)[q]+.5-(abs(v+.5)>2.6+q))-.5,CY+dy+v,B[3]) for v in range(-4-q,4+q)])
    if tick>=0:
        t=[0,2,3,3][tick];part(G,lambda:[G.put(12+p,-20-t+q,GR[3] if d==0 else GR[2]) for p,q in((0,3),(1,4),(2,5),(3,4),(4,3),(5,2),(6,1),(7,0)) for d in(0,1) for q in(q+d,)])
    return G
def lampe(G,X,Y,on):G.px(['ab','bc'],X,Y,dict(a='#ffffff',b='#ff8a1f',c='#e63946') if on else dict(a='#5f5a72',b='#3a3650',c='#3a3650'))
add('extra','rest',[watch()])
add('extra','run',[watch(n*45) for n in range(8)],True)
add('extra','back',[watch(0),watch(20),watch(-60,blur=-60,tick=0,cap_=(0,.5,0)),watch(-100,blur=-100,tick=1,cap_=(0,1,0)),watch(-88,tick=2),watch(-90)])
add('extra','ring',[watch(0,(0,-1,0)),watch(0,(0,2,0),ring=0),watch(0,(1,4.6,14),ring=1),watch(0,(2,4,45),-1,ring=0),watch(0,(2,4.6,90),0,ring=1),watch(0,(2,5,150),-1,ring=0),watch(0,(1.4,5,215),0,ring=1),watch(0,(1,4.6,280),-1,ring=0),watch(0,(.4,4.6,330)),watch(0,(0,2,352)),watch(0,(0,-1,0)),watch()])
def lmp(n):
    G=Grid(44,42)
    for X,Y in LP[:n]:lampe(G,X,Y,1)
    return G
add('extra','lamps',[lmp(n) for n in range(11)],False,[22,41],1)
# ---------------------------------------------------------------- 9.5 cabinet of curiosities
DW=['#2a1420','#43202a','#5e3030','#7d4638','#a0634a'];DX=[-16,-5,6];DY=[-27,-19,-11]
def cab(op={},lit_=0):
    """op: for each drawer 0 to 8 how far it is out, 0 to 4"""
    G=Grid(56,42)
    for s in(-1,1):part(G,lambda:rect(G,s*13-3,-3,6,3,lambda i,j,w,h:DW[3] if i<2 else DW[1]))
    part(G,lambda:rect(G,-18,-29,36,26,lambda i,j,w,h:DW[4] if i==0 else DW[3] if i<2 else DW[1] if i>33 else DW[2]))
    # on top: a shell, and a cherry stone that looks like a skull
    part(G,lambda:poly(G,[(2,-31),(2.4,-35),(6,-38),(10,-38),(13.6,-35),(14,-31)],lambda i,j,u,v:('#ffc4cd' if u<.5 else '#ff8fa3') if (i*2+(8-i)*(j+31)//6)%4<2 else ('#ffffff' if u<.5 else '#ffc4cd')))
    part(G,lambda:rect(G,6,-32,4,2,'#ff8fa3'))
    part(G,lambda:ell(G,-8,-35.6,4.6,3.6,lambda i,j,u,v,w:SHL[3] if u+v<-.3 else SHL[2] if u+v<.7 else SHL[1]))
    part(G,lambda:rect(G,-10,-33,4,2,lambda i,j,w,h:SHL[2] if i<3 else SHL[1]),ol=None)
    for x in(-11,-7):G.px(['kk','kk'],x,-36,dict(k=OUT))
    G.put(-9,-34,OUT) if 0 else None;G.put(-9,-32,OUT);G.put(-7,-32,OUT)
    G.put(-11,-32,OUT);G.put(-11,-33,OUT);G.put(-6,-32,OUT);G.put(-6,-33,OUT)
    part(G,lambda:rect(G,-19,-31,38,2,lambda i,j,w,h:DW[4] if j==0 and i<26 else DW[3] if j==0 or i<30 else DW[2]))
    for q in range(9):
        if not op.get(q):drawer(G,q,0)
    for q in range(9):
        if op.get(q):drawer(G,q,op[q])
    return G
def drawer(G,q,o):
    x,y=DX[q%3],DY[q//3];w=10
    if not o:
        part(G,lambda:rect(G,x,y,w,6,lambda i,j,ww,h:DW[4] if j==0 and i<8 else DW[3] if i<6 and j<5 else DW[2]))
        part(G,lambda:G.px(['ab','bc'],x+4,y+2,dict(a=B[3],b=B[2],c=B[1])));return
    d=[0,1,2,3,3][o];g=1 if o>1 else 0   # it comes towards us: lower, a little bigger, the light shows over its front
    part(G,lambda:rect(G,x,y,w,6,lambda i,j,ww,h:'#1a0c16'))
    part(G,lambda:rect(G,x,y,w,d+1,lambda i,j,ww,h:'#ffffff' if 2<i<7 and j>0 else '#fff3a0' if 0<i<9 else '#ffd43b'),ol=None)
    if o>=2:   # the light spills up as loose specks
        for a,b,c in ([(2,1,0),(7,2,1)],[(1,1,1),(4,2,0),(8,1,0),(6,3,1)],[(2,2,0),(5,3,1),(8,2,0),(3,4,1)])[o-2]:
            if (x+a,y-b)!=(0,0):G.put(x+a,y-b,'#fff3a0' if c==0 else B[3])
    part(G,lambda:rect(G,x-g,y+d,w+2*g,6,lambda i,j,ww,h:DW[4] if j==0 or i==0 else DW[3] if i<7 and j<5 else DW[2]))
    part(G,lambda:G.px(['ab','bc'],x+4,y+d+2,dict(a='#ffffff',b=B[3],c=B[2])))
add('cabinet','rest',[cab()])
for q in range(9):add('cabinet','open%d'%(q+1),[cab({q:o}) for o in(0,1,3,4,2,0)])
WV=[0,1,3,4,4,2,1,0];add('cabinet','all',[cab({q:(WV[t-(q%3+q//3)] if 0<=t-(q%3+q//3)<8 else 0) for q in range(9)}) for t in range(12)])
# ---------------------------------------------------------------- 9.6 campfire stories
FIRE=('#e63946','#ff8a1f','#ffd43b','#fff3a0');VIO=('#5a2fa0','#8f5fe0','#c49bff','#f0e4ff')
def flame(G,cx,k,lean=0,h=1,pal=FIRE):
    """three tongues from one root; k the step of their flicker, lean how far the wind has them"""
    w=[0,1,.6,0,-1,-.6][k%6];v=[0,.6,1,.3,-.4,-1][k%6]
    def tg(x0,x1,y,r0,c,dy):
        pipe(G,[(cx+x0,-5.4+dy,r0),(cx+x0*.9+lean*.25,-5.4+dy+y*.38,r0*.95),(cx+x0*.7+x1*.6+lean*.6,-5.4+dy+y*.72,r0*.55),(cx+x1+lean,-5.4+dy+y,.55)],[c],None)
    part(G,lambda:[tg(0,w*1.4,-16*h+v*1.4,4.6,pal[0],0),tg(-4.2,-5-w,-10*h-v*1.6,3,pal[0],.4),tg(4.2,4.6-v,-9*h+w*2,3,pal[0],.4)])
    inn={q for q,v_ in G.id.items() if v_==G.n};cl=lambda i,j:(math.floor(i)+G.ox,math.floor(j)+G.oy) in inn
    part(G,lambda:[tg(0,w,-11*h+v,3.4,pal[1],.3),tg(-3.2,-3.6-w*.6,-6*h-v,2,pal[1],.6),tg(3.2,3.4-v*.6,-5.4*h+w,2,pal[1],.6)],ol=None,clip=cl)
    part(G,lambda:tg(.2,w*.8,-7*h+v*.8,2.4,pal[2],.6),ol=None,clip=cl)
    part(G,lambda:ell(G,cx,-5.4,1.7,1.9,pal[3]),ol=None,clip=cl)
def camp(k=0,lean=0,h=1,pal=FIRE,smoke=None,emb=-1,mm=0):
    G=Grid(64,42);cx=-6
    # the log seat on the right, its cut end towards us
    part(G,lambda:rect(G,8,-8,13,7,lambda i,j,w,hh:W_[3] if j<1 else W_[2] if j<4 else W_[1]))
    for x,y in((16,-6),(18,-4),(15,-3)):G.put(x,y,W_[1]);G.put(x+1,y,W_[1])
    part(G,lambda:ell(G,9.6,-4.6,3.5,4,lambda i,j,u,v,w:CRE[1] if .5<u*u+v*v<1.1 else W_[3] if .18<u*u+v*v<=.5 else CRE[0]))
    # the back stones, the sticks in the fire
    for x in(-12,-6,0):part(G,lambda:ell(G,x,-4.6,3,2.2,S(SN[1:4])))
    flame(G,cx,k,lean,h,pal)
    part(G,lambda:limb(G,cx-7,-2.6,1.4,cx+4,-5.2,1.2,W_));part(G,lambda:limb(G,cx+7,-2.6,1.4,cx-4,-5.2,1.2,W_))
    if emb>=0:
        for n in range(4):
            x=cx-6+n*4+hs(n,2)*2+lean*.4;y=-16-((emb*3+n*5)%16)
            if all(G.get(x+p,y+q) is None for p in(-1,0,1) for q in(-1,0,1)):part(G,lambda:G.put(x,y,pal[2] if n%2 else pal[1]))
    # the stones in front
    for x,r_ in((-15.4,3),(-10.2,3.1),(-4.4,3.2),(1.6,3)):part(G,lambda:ell(G,x,-2.2,r_,2.5,S(SN)))
    # the stick leans on the log, the marshmallow over the fire's edge
    y=mm
    part(G,lambda:limb(G,13,-8.4,.8,2.6,-16+y,.8,W_[1:]))
    part(G,lambda:turned(G,1.4,-17+y,rad(36),(-3.4,-2.6,3.4,2.6),lambda u,v:None if abs(u)>2.9 or abs(v)>2.1 or abs(u)>2.2 and abs(v)>1.4 else '#d98f5c' if u<-1.7 else '#ffffff' if v<.4 else '#ecd0a6'))
    if smoke is not None:
        R=smoke;cy=R[1];s_=['#5f5a72','#8f8a9f','#b9b5c6','#dcd9e6']
        q=R[0]
        def puff():
            f=lambda i,j,u,v,w:s_[3] if u+v<-.3 else s_[2] if u+v<.75 else s_[1]
            pipe(G,[(cx+.6,cy+5+7*q,.7),(cx+2.2,cy+3+5*q,1.3),(cx-.6,cy+2+3.4*q,2.2*q),(cx,cy,3*q)],[s_[1],s_[2],s_[3]],None);ell(G,cx-3.4*q,cy-1.6,3.2*q,3*q,f);ell(G,cx+3.6*q,cy-1.2,3*q,2.8*q,f);ell(G,cx-3*q,cy+2,2.6*q,2.2*q,f);ell(G,cx+3*q,cy+2.2,2.4*q,2*q,f);ell(G,cx,cy,4.8*q,4.9*q,f)
        part(G,puff)
        if R[2]:
            b=R[2]
            for s in(-1,1):G.px(['kk','kk','kk'] if b<3 else ['kk'],round(cx+s*2.6)-1,round(cy)-2+(b==3),dict(k=OUT))
            if b>1:G.px(['.kk.','kkkk','kkkk'] if b==2 else ['kk'],cx-2+(b==3),round(cy)+2,dict(k=OUT))
    return G
add('campfire','rest',[camp(k) for k in range(6)],True,None,8)
LN=[0,2,5,8,8.4,6,2.4,0]
for s,nm in((-1,'L'),(1,'R')):add('campfire','lean'+nm,[camp(t%6 if t<7 else 0,s*LN[t],[1,1,.95,.9,.9,.95,1,1][t],VIO if 1<=t<=6 else FIRE,emb=t if 1<t<6 else -1) for t in range(8)])
add('campfire','act',[camp(0),camp(1,0,.8),camp(2,0,.66),camp(3,0,1.15,emb=0),camp(4,0,1.3,emb=1,smoke=(.5,-31,0)),camp(5,0,1.2,emb=2,smoke=(.85,-33,1)),camp(0,0,1,emb=3,smoke=(1,-33.4,2)),camp(1,0,1,emb=4,smoke=(1,-33.8,2)),camp(2,0,1,smoke=(1,-33.4,2)),camp(3,0,1,smoke=(.85,-34,3)),camp(4,0,1,smoke=(.5,-35,0)),camp(0)])
if __name__=='__main__':print(len(P),'parts')
