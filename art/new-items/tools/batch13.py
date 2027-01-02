"""Batch 13: Gold Fever, Tightrope. Every frame is drawn whole from shapes, y down, foot row j=-1."""
from kit import *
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
B,W_,ST,RD,CR,OR,GR,BL,SN=(C[k] for k in('brass','wood','steel','red','cream','org','grn','blue','stone'))
CL=['#b3a6c0','#d6cce0','#f0e8f4','#ffffff'];IR=['#14101f','#2a2540','#454062','#6f6a92','#a8a4c8']
# ---------------------------------------------------------------- 13.1 gold fever
VX,VY=-17,-17
def coin(G,x,y,k=0):part(G,lambda:G.px([['.yy.','yhyo','yyyo','.oo.'],['yy','hy','yo','oo'],['.yy.','yyho','yyyo','.oo.'],['y','y','o','o']][k%4],round(x)-2+(k%2),round(y)-2,dict(y=B[3],h='#ffffff',o=B[2])))
def nug(i,j,s=0):return [B[3],B[2],B[3],B[4],B[3],B[1]][int(hs((i+j%2)//2+s*9,j)*6)]
def vault(G,w=0,op=0):
    """the door in its steel wall. w how far the wheel has turned, op how far it stands open 0..1"""
    part(G,lambda:rect(G,VX-14,-34,28,34,lambda i,j,w_,h:ST[3] if j==0 or i==0 else ST[1] if i>w_-3 or j>h-3 else ST[2]))
    for x in(VX-12,VX+10):
        for y in(-32,-5):G.px(['ab','bc'],x,y,dict(a='#ffffff',b=ST[1],c=ST[0]))
    part(G,lambda:ell(G,VX,VY,12.4,12.4,lambda i,j,u,v,w_:ST[1] if u+v<0 else ST[3]))
    if op>0:
        # inside: dark, with bars of gold that shine
        def ins(i,j,u,v,w_):
            if v>.25:return B[3] if (i+(j%4>1)*2)%5<3 and j%2 else B[2] if (i+(j%4>1)*2)%5<4 else B[1]
            return '#8a4a12' if v>-.1 else '#40242c'
        part(G,lambda:ell(G,VX,VY,10.6,10.6,ins))
    rx=10.6*(1-op)+1.8*op;cx=VX-(10.6-rx)*(1 if op<1 else 1.06)
    if op>0:part(G,lambda:ell(G,cx-1.6,VY,rx,10.6,lambda *a:ST[0]))   # the thickness of the door
    def d(i,j,u,v,w_):
        r=math.hypot(u,v)
        if r>.82:return ST[3] if u+v<-.3 else ST[2] if u+v<.7 else ST[1]
        return ST[2] if u+v<-.2 else ST[1]
    part(G,lambda:ell(G,cx,VY,rx,10.6,d))
    if op<.75:
        k=rx/10.6
        for a in range(0,360,45):
            x,y=cx+8.8*k*math.cos(rad(a+22)),VY+8.8*math.sin(rad(a+22));G.put(x,y,'#ffffff')
        def wh():
            for j in range(-8,8):
                for i in range(-8,8):
                    x,y=(i+.5)/k,j+.5;r=math.hypot(x,y);a=math.degrees(math.atan2(y,x))-w
                    if r<7.2 and (r>5.7 or r<1.9 or abs((a+45)%90-45)*r<46):G.put(cx+i+.5,VY+j,(B[4] if x+y<-3 else B[3] if x+y<2 else B[2]))
        part(G,wh)
    for y in(-25,-11):part(G,lambda:rect(G,VX-15,y,3,4,lambda i,j,w_,h:ST[3] if i==0 and j==0 else ST[1]))
def track(G):
    for x in range(-2,33,6):part(G,lambda:rect(G,x,-2,3,2,lambda i,j,w_,h:W_[2] if i<2 else W_[1]))
    part(G,lambda:rect(G,-4,-3,36,1,lambda i,j,w_,h:ST[3] if i<20 else ST[2]))
def cart(G,x,n,roll=0,y=0):
    """the cart with its middle at x, n how full 0..4"""
    top=-16+y
    if n==0:part(G,lambda:rect(G,x-10,top-1,20,2,lambda i,j,w_,h:IR[1] if j else IR[3]))
    else:
        hh=[0,1.6,4.5,8,10][n]
        def hp():
            for i in range(-10,10):
                t=(i+.5)/10;e=hh*max(0,1-abs(t)**[1,4,2.2,1.6,1.5][n])**.8+(.9 if (i//2)%2 and n>1 else 0)
                for j in range(math.floor(top-e),top+1):
                    q=j-(top-e);G.put(x+i,j,B[4] if q<1.2 and t<.3 else nug(i,j-top,0) if t<.55 else B[2] if hs(i,j-top)>.35 else B[1])
        part(G,hp)
    for s in(-1,1):
        cx=x+s*5.5;part(G,lambda:ell(G,cx,-5.6+y*.4,2.7,2.7,lambda i,j,u,v,w_:IR[4] if w_>.85 else IR[3] if u+v<-.3 else IR[2]))
        a=rad(roll);G.put(cx+1.6*math.cos(a),-5.6+1.6*math.sin(a)+y*.4,'#ffffff')
    part(G,lambda:poly(G,[(x-10,top+1),(x+10,top+1),(x+7.6,-7+y),(x-7.6,-7+y)],lambda i,j,u,v:IR[3] if abs(i+.5-x)<1 or abs(abs(i+.5-x)-6.5)<.8 else W_[1] if (j-top)%4==0 else W_[3] if i<x-2 else W_[2]))
    part(G,lambda:rect(G,x-11,top,22,2,lambda i,j,w_,h:IR[4] if j==0 and i<12 else IR[3] if j==0 or i<8 else IR[2]))
    if n==4:
        for a,b,k in((x-11,top+1,0),(x+9,top+2,2),(x+3,top,0)):coin(G,a,b,k)
def gf(n,dx=0,w=0,op=0,c=None,y=0,glow=0):
    G=Grid(70,46);vault(G,w,op);track(G)
    if n==4:
        for a,k in((-1,0),(28,2)):coin(G,a,-4,k)
    cart(G,8+dx,n,dx*20,y)
    if c:coin(G,*c)
    return G
add('vaultr','stage',[gf(n) for n in range(5)])
DX=[0,-1,0,0,0,0,1,4,8,11,12,11,8,4,1,0];WH=[0,-15,20,70,130,150,150,150,150,150,150,150,150,130,60,0];DO=[0,0,0,0,.15,.5,.8,1,1,1,1,1,.8,.5,.15,0]
def coinat(t,n):
    if not 8<=t<=14:return None
    x=8+DX[t];y=[-22,-30,-35,-37,-35,-29,-21][t-8]+[6,4,1,0,0,0,0][n]*(1 if t in(8,14) else .5);return(x+(t-11)*.6,y,t)
def act13(n,t):
    G=gf(n,DX[t],WH[t],DO[t],None,-1 if t in(7,9) else 0)
    c=coinat(t,n)
    if c:
        # the coin is drawn first behind the cart when it leaves and lands
        G=Grid(70,46);vault(G,WH[t],DO[t]);track(G)
        if n==4:
            for a,k in((-1,0),(28,2)):coin(G,a,-4,k)
        coin(G,*c);cart(G,8+DX[t],n,DX[t]*20,-1 if t in(7,9) else 0)
    return G
for n in range(5):
    add('vaultr','act%d'%(n+1),[act13(n,t) for t in range(16)])
    P['vaultr','act%d'%(n+1)]['f'][-1]=P['vaultr','stage']['f'][n]
def gild(d,t):
    """gold runs over a fruit d across from its left side, its face stays free"""
    G=Grid(d+4,d+4,d//2+2,d//2+2);r=d/2;e=[-.55,-.2,.15,.5,.85,1.3][t]
    for j in range(-d//2-1,d//2+2):
        for i in range(-d//2-1,d//2+2):
            u,v=(i+.5)/r,(j+.5)/r;q=math.hypot(u,v)
            if q>1:continue
            f=(u/.66)**2+((v-.02)/.56)**2
            edge=e+.09*math.sin(v*9+t)+.04*math.sin(v*17)
            if u>edge or f<1:continue
            lead=edge-u<2.2/r*1.3 and t<5;rim=f<1+4.4/r
            G.put(i,j,OUT if q>1-1.3/r else '#ffffff' if lead and edge-u<1.1/r*1.3 else B[4] if lead else B[1] if rim and u+v>0 else B[4] if -1.25<u+v<-.95 else B[3] if u+v<.25 else B[2] if u+v<.95 else B[1])
    return G
for d in(16,30,42,56):add('vaultr','gild%d'%d,[gild(d,t) for t in range(6)],foot=[d//2+2,d//2+2])
# ---------------------------------------------------------------- 13.2 tightrope
CH=['#a82a4c','#d8405f','#ff5272','#ff8a9c','#ffd0d6']
def cherry(G,x,y,a=0,face='smirk',bow=0,pole=0,hands=7.5,hy=5,legs=((-2.4,0),(2.4,0)),foot=None,armup=0,px_=0):
    """x,y the middle of the body, a its lean. pole the tilt of the long pole, hands how far from the middle it is held. legs: where each foot is from the middle, and how high it is lifted. foot: the rope's height"""
    A=rad(a);at=lambda u,v:T([(u,v)],A,x,y)[0]
    for n,(lx,up) in enumerate(legs):
        hx_,hy_=at(-2.6 if n==0 else 2.6,5);fx=x+lx;fy=foot-up
        part(G,lambda:cap(G,hx_,hy_,.7,fx,fy-1,.7,lambda *q:CH[1] if n else CH[2]))
        part(G,lambda:rect(G,round(fx)-(2 if n==0 else 1),round(fy)-2,3,2,lambda i,j,w,h:BL[3] if j==0 else BL[2]))
    def stalk():
        s0,s1=at(0,-5.5+bow*1.1),at(1.4,-8.2+bow*1.7)
        part(G,lambda:cap(G,*s0,.6,*s1,.6,lambda *q:GR[1]))
        l0,l1=at(1.6,-7.4+bow*1.6),at(4.6,-7.8+bow*1.7);part(G,lambda:cap(G,*l0,1.1,*l1,.6,lambda i,j,s,n,q:GR[3] if n<.2 else GR[2]))
    if bow<2:stalk()
    def f(u,v):
        q=math.hypot(u,v)
        if q>6.1:return None
        v2=v-bow*1.5+1;e=lambda c,d,w=1,h=1:abs(u-c)<w and abs(v2-d)<h
        if face=='smirk':
            if e(-2.4,-.5,1,1.2) or e(2.6,-.5,1,1.2):return '#ffffff' if v2<-.9 and (u<-2.4 or 1.6<u<2.6) else OUT
            if 2<=v2<3 and -2<u<1.4 or 1<=v2<2 and 1.4<=u<2.6:return OUT
        elif face=='oh':
            if e(-2.6,-1,1.3,1.5) or e(2.6,-1,1.3,1.5):return OUT if abs(u-(-2.3 if u<0 else 2.3))<.7 and v2>-1.4 else '#ffffff'
            if e(0,2.6,1.3,1.3):return '#6a1236' if v2<3 else OUT
        else:
            if -1<=v2<0 and (abs(u+2.5)<1.3 or abs(u-2.5)<1.3):return OUT
            if 1.6<=v2<2.6 and abs(u)<1.7 or .6<=v2<1.6 and 1.7<=abs(u)<2.6:return OUT
        if (u+3.4)**2+(v+3.6)**2<1.6:return CH[4]
        return CH[3] if u+v<-4.6 else CH[2] if u+v<2.6 else CH[1] if u+v<6 else CH[0]
    part(G,lambda:turned(G,x,y,A,(-7,-7,7,7),f))
    if bow>=2:stalk()   # bent over, its stalk points at you
    # the pole, then a hand of each arm on it
    pa=rad(pole);cx,cy=x+px_,round(y+hy);c,s=math.cos(pa),math.sin(pa)
    part(G,lambda:cap(G,cx-21*c,cy-21*s,1.05,cx+21*c,cy+21*s,1.05,lambda i,j,t,n,q:'#ffffff' if t<.08 or t>.92 else W_[4] if t<.5 else W_[3]))
    for sd in(-1,1):
        h=(cx+sd*hands*c,cy+sd*hands*s);sh=at(sd*5.6,1)
        mid=((h[0]+sh[0])/2+sd*.6,(h[1]+sh[1])/2+(1.2 if not armup else -.4))
        part(G,lambda:[cap(G,*sh,.7,*mid,.7,lambda *q:CH[2] if sd<0 else CH[1]),cap(G,*mid,.7,*h,.7,lambda *q:CH[2] if sd<0 else CH[1])])
        part(G,lambda:rect(G,round(h[0])-1,round(h[1])-1,2,3,lambda i,j,w,h_:CH[4] if i+j==0 else CH[3]))
def wire(sag,fn,sh=0):
    """the rope between the two poles, sag the height of the middle"""
    G=Grid(140,46)
    for x in(-65,64):
        part(G,lambda:rect(G,x-2,-2,5,2,lambda i,j,w,h:B[3] if i<2 and j==0 else B[2]))
        part(G,lambda:rect(G,x-1,-27,3,25,lambda i,j,w,h:([CL[3],CL[3],CL[1]] if ((j+i)//4)%2 else [RD[3],RD[2],RD[1]])[i]))
        part(G,lambda:ell(G,x+.5,-29,2,2,lambda i,j,u,v,w:B[4] if u+v<-.5 else B[3] if u+v<.4 else B[2]))
    def r():
        for i in range(-63,63):
            t=abs(i+.5)/63;y=sag+(-25-sag)*t+sh*math.sin(t*pi)*(1 if i<0 else -1)
            y2=sag+(-25-sag)*min(1,(abs(i+.5)+1)/63)
            for j in range(min(round(y),round(y2)),max(round(y),round(y2))+1):G.put(i,j,W_[4] if (i+j)%3 else W_[2])
    part(G,r)
    fn(G,round(sag));return G
def st(a=0,pole=0,la=0,lb=0,**k):
    def f(G,s):cherry(G,k.pop('x',0) if 0 else 0,s-10,a,pole=pole,legs=((-2.6,la),(2.6,lb)),foot=s,**k)
    return f
S0=-20
REST=[wire(S0,st(0,0)),wire(S0,st(-3,-4,1.6,0)),wire(S0,st(0,0)),wire(S0,st(3,4,0,1.6))]
add('tight','rest',REST,True,fps=5)
def wob(a,pole,la,lb,x=0,sag=-15,sh=0,face='oh'):
    def f(G,s):cherry(G,x,s-10,a,face,0,pole,11,4,((-2.6-x*.5,la),(2.6-x*.5,lb)),s,1)
    return wire(sag,f,sh)
OVER=[wob(-10,-14,0,3,-1,-15,1),wob(-17,-24,0,4,-2,-14,1.4),wob(-6,-6,0,1,-1,-15,0),wob(10,14,3,0,1,-15,-1),wob(17,24,4,0,2,-14,-1.4),wob(6,6,1,0,1,-15,0)]
add('tight','over',OVER,True,fps=10)
def bowf(b,face='smirk',pole=0):
    def f(G,s):cherry(G,0,s-10+b*.5,0,face,b,pole,7.5,5-b*.3,((-2.6,0),(2.6,0)),s)
    return f
add('tight','act',[wob(-8,-12,0,2,-1,-16,1),wob(6,10,1,0,1,-18,-1),wob(-3,-5,0,0,0,-20,0,'smirk'),wire(-20,st(0,2)),wire(-20,st(0,0)),wire(-20,bowf(1)),wire(-19,bowf(2.4,'shut')),wire(-19,bowf(4,'shut')),wire(-19,bowf(4,'shut')),wire(-20,bowf(2.4,'shut')),wire(-20,bowf(1)),wire(S0,st(0,0))])
