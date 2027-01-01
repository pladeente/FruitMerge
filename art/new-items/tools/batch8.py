"""Batch 8: Stained Glass, Thornado, Spitball, Tesla Coil, Maneki, Power Tools. Every frame is drawn whole from shapes, y down, foot row j=-1."""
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
def bolt(G,pts,core='#ffffff',side='#4cc9f0',thin=0):
    """a jagged spark: a white line with a blue one under it, the dark line round both"""
    def f():
        for a,b in zip(pts,pts[1:]):line(G,a[0],a[1]+(0 if thin else 1),b[0],b[1]+(0 if thin else 1),side)
        for a,b in zip(pts,pts[1:]):line(G,*a,*b,core)
    part(G,f)
def zig(x0,y0,x1,y1,n,amp,seed):
    """a jagged way from one place to the other, its kinks of uneven length and height"""
    d=math.hypot(x1-x0,y1-y0) or 1;nx,ny=-(y1-y0)/d,(x1-x0)/d;L=[]
    for q in range(n+1):
        t=q/n+(0 if q in(0,n) else (hs(seed,q+20)-.5)*.9/n);h=0 if q in(0,n) else (hs(seed,q)*.9+.25)*amp*(1 if (q+seed)%2 else -1);L.append((x0+(x1-x0)*t+nx*h,y0+(y1-y0)*t+ny*h))
    return L
def spark(G,x,y,k):
    R=[['.y.','ywy','.y.'],['y'],['yy','oy']][k%3];part(G,lambda:G.px(R,round(x)-len(R[0])//2,round(y)-len(R)//2,dict(y=B[3],w='#ffffff',o=B[2])))
# ---------------------------------------------------------------- 8.1 stained glass
SKY=[('#1a2c58','#234a86','#1f7fb0','#4cc9f0','#c8f4ff'),('#24123c','#41247c','#6b3fb0','#9a6ede','#d9c2ff')];PEAR=('#5a3410','#8a5a12','#e09600','#ffd43b','#fff3a0');LEAF=('#133a3c','#1d5a38','#38862a','#7bc950','#d8f5a0');EARTH=[('#4a1030','#6a1236','#c02848','#ff6a5a','#ffc9a8'),('#133a3c','#1d5a38','#38862a','#7bc950','#d8f5a0')]
def arch(x,y,r,top,base):
    """inside an arch with a soft point: half width r, its point at top"""
    if y>base:return False
    h=r*1.25;ys=top+h
    if y>=ys:return abs(x)<r
    t=(ys-y)/h;return t<=1 and abs(x)<r*(1-t**2.3)**.62
def pane(x,y):
    """which part of the picture a cell is: (part 0 to 2, its colours, cell of a light edge), or None for the lead"""
    d1=math.hypot(x,(y+15.4)/.95)/5.6;d2=math.hypot(x,y+21.6)/3.3;p=min(d1,d2)
    if p<=1:
        if abs(x-1.2)<.6 and y>-21 and 0:return None
        return 1,PEAR
    if y<-24.4 and 0<x<5.2 and math.hypot(x-2.6,(y+26.4)*1.5)<2.7:return 2,LEAF
    if math.hypot(x,(y+15.4)/.95)<6.7 or math.hypot(x,y+21.6)<4.4 or y<-24.4 and math.hypot(x-2.6,(y+26.4)*1.5)<4:return None
    if y>-10.4:
        if abs(y+9.9)<.6 or abs(x-4)<.5 or abs(x+3.5)<.6:return None
        return 0,EARTH[1 if -3.5<x<4 else 0]
    if abs(y+10)<1:return None
    a=math.degrees(math.atan2(-(y+17),x))%360
    for e in(38,142,180,359.9,0):
        if abs((a-e+180)%360-180)<4.5:return None
    return 2,SKY[1 if (38<a<142 or 180<a<270 or a>270) and not 38<a<142 else 0]
def window(lit=0,band=None,gone=(),crack=0,spots=(),shards=()):
    G=Grid(72,46)
    for n,(x,c) in enumerate(spots):
        part(G,lambda:G.px(['.hh.','haab','.bb.'] if n%2==0 else ['hha','abb'],round(x)-2,-3 if n%2==0 else -2,dict(h=c[4],a=c[3],b=c[2])))
    def stone(i,j):
        x,y=i+.5,j+.5
        v=x*.03-.02*(y+18);c=SN[3] if v<.02 else SN[2] if v<.52 else SN[1]
        a=math.degrees(math.atan2(-(y+19),x))
        if y>-19 and (j%6==0) or y<=-19 and min(abs(a-q) for q in(30,62,118,150))<2.4:c=SN[1]
        elif x<-11 and y>-22 or y<-30 and x<0:c=SN[4] if x<-12 or y<-33.4 else c
        return c
    part(G,lambda:[G.put(i,j,stone(i,j)) for j in range(-36,-3) for i in range(-13,13) if arch(i+.5,j+.5,13,-36,-3) and not arch(i+.5,j+.5,9.6,-32,-4)])
    hole=[(i,j) for j in range(-33,-4) for i in range(-10,10) if arch(i+.5,j+.5,9.6,-32,-4)]
    G.cur=99
    for i,j in hole:
        q=pane(i+.5,j+.5)
        if q and q[0] in gone:continue
        if not q:
            if len(gone)==3 :continue
            G.put(i,j,OUT);continue
        n,R=q;on=lit>n;x,y=i+.5,j+.5
        v=(x+ (y+18)*.7)
        s=(3 if v<(-4 if n!=1 else 2.4) else 2) if on else (1 if v<2 else 0)
        if band is not None and abs(x+(y+18)*.55-band)<2.6:s=4
        elif n==1 and on and -3.5<x<-1.5 and -19<y<-14:s=4
        G.put(i,j,R[s])
    if crack:
        for L in([(-6,-28),(-2,-22),(-4,-16),(1,-12)],[(7,-24),(3,-20),(5,-14),(2,-7)],[(-8,-14),(-4,-10),(-6,-6)])[:crack]:
            for a,b in zip(L,L[1:]):line(G,*a,*b,lambda i,j,k:'#ffffff' if G.get(i,j) not in(OUT,None) else None)
    # the line round the opening, where the glass is out
    for i,j in hole:
        if not G.get(i,j):
            pass
    G.cur=0
    for (x,y),c in list(G.c.items()):
        if c!=OUT:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+a,y+b) not in G.c and 0<=x+a<G.w and 0<=y+b<G.h:G.c[x+a,y+b]=OUT;G.id[x+a,y+b]=-1
    part(G,lambda:rect(G,-14,-4,28,4,lambda i,j,w,h:SN[4] if j==0 and i<18 else SN[3] if j<2 and i<22 else SN[1] if i>23 or j==3 else SN[2]))
    for x,y,a,c in shards:
        part(G,lambda:poly(G,T([(-2.2,-1.6),(2.4,-1),(0,2.4)],a,x,y),lambda i,j,u,v:c[4] if u+v<.6 else c[3] if u+v<1.2 else c[2]))
    return G
add('sgwin','stage',[window(n) for n in range(4)])
SP=[PEAR,SKY[0],EARTH[0],SKY[1],LEAF,EARTH[0]];SX=[-17,17,-23,23,-29,29]
add('sgwin','act',[window(3),window(3,-16),window(3,-10),window(3,-4,spots=list(zip(SX,SP))[:2]),window(3,2,spots=list(zip(SX,SP))[:4]),window(3,8,spots=list(zip(SX,SP))),window(3,14,spots=list(zip(SX,SP))),window(3,spots=list(zip(SX,SP))[2:]),window(3,spots=list(zip(SX,SP))[4:]),window(3)])
def shd(t,n):
    L=[]
    for q,(x,y,vx,c) in enumerate([(-5,-24,-1.1,SKY[0]),(4,-27,.9,SKY[1]),(6,-20,1.5,SKY[0]),(0,-17,-.5,PEAR),(-3,-13,-1.4,PEAR),(4,-12,1.2,PEAR),(-6,-7,-1.8,EARTH[0]),(6,-7,1.9,EARTH[0]),(0,-8,.3,EARTH[1])]):
        s=t-[0,0,0,1,1,1,2,2,2][q]
        if s<0 or s>n:continue
        Y=y-1.6*s+1.5*s*s
        if Y<-3:L.append((x+vx*s*1.5,Y,q*1.3+s*.8,c))
    return L
add('sgwin','shatter',[window(3),window(3,crack=1),window(3,crack=3),window(3,gone=(2,),crack=0,shards=shd(1,9)),window(3,gone=(1,2),shards=shd(2,9)),window(3,gone=(0,1,2),shards=shd(3,9)),window(3,gone=(0,1,2),shards=shd(4,9)),window(3,gone=(0,1,2),shards=shd(5,9)),window(3,gone=(0,1,2)),window(0)])
# ---------------------------------------------------------------- 8.2 thornado
TH=['#4a1030','#8a1c3c','#d03a5a','#ff8a80','#ffd0b8']
def thorn(G,x,y,a,L=6,w=1.3,back=0):
    """one rose thorn, x,y its middle, a the way its point goes: a broad foot, a hooked sharp point"""
    R=[TH[1],TH[2],TH[3],TH[4]] if not back else [TH[0],TH[1],TH[2],TH[2]]
    def f(u,v):
        u+=L/2;t=u/L
        if t<0 or t>1:return None
        c=.9*t*t-.15;h=w*(1-t)**.85+.3
        if t<.16:h+=.3
        if abs(v-c)>h:return None
        return R[0] if t>.78 or t<.12 else R[2] if (v<c)==(math.cos(a)>=0) else R[1]
    part(G,lambda:turned(G,x,y,a,(-L,-4,L,4),f))
def leafb(G,x,y,a,L=5,w=1.9,back=0):
    """a torn leaf, a bite out of its side"""
    R=[GR[1],GR[2],GR[3]] if not back else [GR[0],GR[1],GR[2]]
    def f(u,v):
        u+=L/2
        if u<0 or u>L or abs(v)>w*math.sin(pi*min(1,(u+.3)/(L+.3)))**.7 or v>.5 and 2<u<3.2:return None
        return R[0] if abs(v)<.5 and u<L-1 else R[2] if v<0 else R[1]
    part(G,lambda:turned(G,x,y,a,(-L,-4,L,4),f))
def whirl(k):
    """three rings of thorns and leaves, one over the other, each turning once in 8 frames"""
    G=Grid(28,30,14,28);Q=[]
    for m,(y,r,c,o) in enumerate(((-4,1.8,2,0),(-11.4,4.8,3,.8),(-20,8.2,5,.3))):
        for q in range(c):
            a=o+q*2*pi/c+k*pi/4;Q.append((math.sin(a),m,q,y,r,a))
    for z,m,q,y,r,a in sorted(Q,key=lambda e:(e[0]>0,-e[1] if e[0]<=0 else e[1],e[0])):
        x=r*math.cos(a)+[.6,.2,-.4][m];Y=y+z*[1.3,2.2,2.9][m]-x*.12
        t=math.atan2(.3*math.cos(a)-.05,-math.sin(a) or .01);b=z<-.2
        if (q+m)%2:leafb(G,x,Y,t,[5.4,6.4,7][m],2,b)
        else:thorn(G,x,Y,t,[6,7,7.6][m],1.5,b)
    return G
add('thornado','whirl',[whirl(k) for k in range(8)],True,[14,27])
for n,(L,w) in enumerate(((5,1.5),(6,1.7),(7,1.6))):
    def th(k,L=L,w=w,n=n):
        G=Grid(13,13,6,6);thorn(G,.5,.5,rad(k*90+[20,65,-35][n]),L,w-.2);return G
    add('thornado','thorn%d'%(n+1),[th(k) for k in range(4)],True,[6,6])
def stick(s,k):
    """its point in the glass at the right (s=1) or the left: it hits, shivers and tips as it slides down"""
    G=Grid(17,15,8,7);a=[0,-12,9,20,34][k];x=[-3.4,-3.2,-3.2,-3,-2.6][k]
    c,q=math.cos(rad(a)),math.sin(rad(a))
    if k==0:
        for dx,dy in((1,-4),(1,4),(-2,-5)):part(G,lambda:G.px(['w'],s*dx-(s<0),dy,dict(w='#ffffff')))
    thorn(G,s*(3.6-3.5*c),.5-3.5*q,rad(a) if s>0 else pi-rad(a),7,1.4)
    return G
for s,nm in((-1,'L'),(1,'R')):add('thornado','stick'+nm,[stick(s,k) for k in range(5)],False,[8,7])
# ---------------------------------------------------------------- 8.3 spitball
SW=['#b9c6dc','#e6eef8','#ffffff']
def straw(s,a,bulge=None,back=0,puff=0,hop=0):
    """a how far its mouth points down. bulge: where along the straw the swelling is. back: how far it springs back. puff: breath at the mouth"""
    G=Grid(64,40);ca,sa=math.cos(rad(a)),math.sin(rad(a))
    px,py=-3-back*ca,-15-back*sa*.6
    L=13.5;mx,my=px+L*ca,py+L*sa
    part(G,lambda:rect(G,-7,-3,14,3,lambda i,j,w,h:W_[4] if j==0 and i<9 else W_[1] if j==2 or i>11 else W_[3] if i<5 else W_[2]))
    part(G,lambda:rect(G,-2,-14,4,11,lambda i,j,w,h:[W_[3],W_[3],W_[2],W_[1]][i]))
    # the mouthpiece: up and away, its bend ribbed
    top=[(px+1*ca,py+1*sa),(px-1.6,py-.4),(px-3.8,py-2.4),(px-5,py-4.4),(px-5.6,py-7.2)]
    pts=[(mx,my,1.9),(px+L*.5*ca,py+L*.5*sa,1.9)]+[(x,y,1.9) for x,y in top]
    if bulge is not None:
        full=[];
        for p,q in zip(pts,pts[1:]):
            for t in range(6):full.append((p[0]+(q[0]-p[0])*t/6,p[1]+(q[1]-p[1])*t/6))
        full.append(pts[-1][:2]);n=len(full)
        pts=[(x,y,1.9+1.5*math.exp(-((i/(n-1)-bulge)/.13)**2)) for i,(x,y) in enumerate(full)]
    def f(t,l,d,i,j,c):
        if .56<t<.78:return (RD[2] if int(t*40)%2 else SW[1]) if l>-.3 else (RD[1] if int(t*40)%2 else SW[0])
        red=int((t*26+l*.9*s*0)//2.1)%2==0
        return (RD[3] if l>.45 else RD[2] if l>-.4 else RD[1]) if red else (SW[2] if l>.3 else SW[1] if l>-.4 else SW[0])
    M=[(s*x,y,r) for x,y,r in pts];part(G,lambda:pipe(G,M,RD,f))
    # its open mouth
    part(G,lambda:turned(G,s*(mx+.6*ca),my+.6*sa,rad(a)*s,(-1,-3,1,3),lambda u,v:None if (u/.9)**2+(v/2.3)**2>1 else RD[0] if abs(v)<1.5 else SW[2]))
    # the clamp's jaws close over the straw
    jx,jy=px+2.6*ca,py+2.6*sa
    part(G,lambda:turned(G,s*jx,jy,rad(a*.5)*s,(-2,-3.6,2,4.4),lambda u,v:W_[4] if v<-2.6 or u*s<-1 and v<2 else W_[2] if v>2.4 or u*s>1 else W_[3]))
    part(G,lambda:G.px(['ab','bc'],round(s*jx)-1,round(jy)-1,dict(a=B[4],b=B[3],c=B[2])))
    if puff:
        for n,(d,o,r) in enumerate([[(3,0,1.6)],[(4.4,-1.8,1.7),(4.8,1.6,1.5)],[(6.6,-2.6,1.2),(7.2,1.8,1)]][puff-1]):
            X,Y=mx+d*ca-o*sa,min(my+d*sa+o*ca,-2.2-r);part(G,lambda:ell(G,s*X,Y,r,r,lambda i,j,u,v,w:'#ffffff' if u+v<.3 else '#c8f4ff'))
    return G
AIM=[0,14,28,42,55]
for s,nm in((1,'R'),(-1,'L')):
    add('spit','aim'+nm,[straw(s,a) for a in AIM],False)
    for n,a in enumerate(AIM):
        add('spit','act%s%d'%(nm,n+1),[straw(s,a),straw(s,a-2,.92),straw(s,a-3,.66),straw(s,a-2,.3),straw(s,a,.02,1.6,1),straw(s,a-5,None,2.6,2),straw(s,a+3,None,-.8,3),straw(s,a)],False)
def ball(k):
    G=Grid(17,13,11,6)
    for x,y in [[(-5,-2),(-7,1)],[(-5,1),(-8,-1)],[(-4,-3),(-7,2)],[(-5,2),(-8,0)]][k]:part(G,lambda:G.px(['w'] if x<-6 else ['wb'],x,y,dict(w='#ffffff',b=BL[3])))
    R=[['.ww..','wwgw.','wgwww','wwwgb','.gwb.'],['.www.','wgwww','wwwgw','gwwwb','.wgb.'],['..ww.','wwwgw','wgwww','wwgwb','.wwb.'],['.wgw.','wwwwg','gwwww','wwgwb','.wbb.']][k]
    part(G,lambda:G.px(R,-2,-2,dict(w='#ffffff',g='#b9c6dc',b='#8fa3bd')));return G
add('spit','ball',[ball(k) for k in range(4)],True,[11,6])
def splash(k):
    G=Grid(23,21,11,10)
    if k==0:part(G,lambda:ell(G,.5,.5,4,3.4,lambda i,j,u,v,w:'#ffffff' if u+v<.1 else '#c8f4ff'))
    for n in range([0,6,7,5][k]):
        a=n*2*pi/[1,6,7,5][k]+.4*k;d=[0,4.6,6.8,8][k]
        part(G,lambda:G.px([['cw','bc'],['wc'],['w','b'],['wc','.b']][(n+k)%4] if k<3 else ['c'],round(d*math.cos(a)),round(d*.8*math.sin(a)+k*.4),dict(w='#ffffff',c='#c8f4ff',b=BL[3])))
    return G
add('spit','splash',[splash(k) for k in range(4)],False,[11,10])
# ---------------------------------------------------------------- 8.4 tesla coil
CU=['#6a2a14','#a84a18','#e07a2c','#ffb06a','#ffe0b8']
def coil(ch=0,arcs=(),sp=None,ring=0):
    """ch how many cells of the winding glow, counted from below"""
    G=Grid(88,46)
    for a in arcs:
        bolt(G,a)
    part(G,lambda:rect(G,-12,-4,24,4,lambda i,j,w,h:W_[4] if j==0 and i<15 else W_[1] if j==3 or i>20 else W_[3] if i<9 else W_[2]))
    for x in(-9,8):part(G,lambda:rect(G,x,-2,1,1,B[3]),ol=None)
    # the wide flat winding at the foot, then the tall one
    for n,(r,y) in enumerate(((9,-6),(8,-8))):
        part(G,lambda:[G.put(i,y+d,(('#c8f4ff','#4cc9f0')[d] if ch>0 else (CU[4] if i<-r*.3 else CU[3] if i<r*.4 else CU[2]) if d==0 else CU[2] if i<r*.3 else CU[1])) for d in(0,1) for i in range(-r,r) if not(d==0 and i in(-r,r-1))])
    def wind(i,j,w,h):
        b=h-1-j;on=b<ch;q=j%3
        R=['#1f7fb0','#4cc9f0','#c8f4ff','#ffffff'] if on else CU[1:]
        if q==2:return '#234a86' if on else CU[0]
        v=(3 if i<2 else 2 if i<5 else 1 if i<7 else 0)-(q==1);return R[max(0,v)]
    part(G,lambda:rect(G,-4,-25,9,16,wind));part(G,lambda:rect(G,-2,-27,5,2,lambda i,j,w,h:ST[3] if i<2 else ST[2]))
    # the ring: a fat steel tyre, its hole seen from the side only as a dark slit
    T_=ST[1:] if not ring else ['#1f7fb0','#4cc9f0','#c8f4ff','#ffffff']
    part(G,lambda:ell(G,.5,-30.2,11.4,4.4,lambda i,j,u,v,w:T_[3] if u*.45+v<-.62 else T_[2] if u*.45+v<-.05 else T_[1] if u*.45+v<.6 else T_[0]))
    part(G,lambda:ell(G,.5,-32,5,1.2,lambda i,j,u,v,w:ST[0] if not ring else '#1f7fb0'))
    for q in(-8,-7,-6):G.put(q,-32,'#ffffff')
    if sp is not None:bolt(G,sp,'#c8f4ff',thin=1)
    return G
add('tesla','rest',[coil()])
SPK=[(-8,-34),(-5,-38),(-1,-37),(3,-39),(6,-37),(9,-34)]
add('tesla','spark',[coil(sp=SPK[:3]),coil(sp=SPK[:5]),coil(sp=[(x,y+(q%2)) for q,(x,y) in enumerate(SPK)]),coil(sp=SPK[3:]),coil()],False)
A_=lambda k:[zig(-11,-31,-36,-30+8*hs(k,1),5,3.2,k*3+1),zig(-10,-28,-25-6*hs(k,2),-8,4,2.8,k*3+2),zig(12,-31,37,-30+8*hs(k,3),5,3.2,k*3+3),zig(11,-28,26+6*hs(k,4),-8,4,2.8,k*3+4)]
hf=lambda L:[p[:4] for p in L]
add('tesla','act',[coil(),coil(3),coil(7),coil(12),coil(16),coil(16,ring=1),coil(16,hf(A_(1)),ring=1),coil(16,A_(2),ring=1),coil(16,A_(3),ring=1),coil(12,A_(4)[::2]),coil(5),coil()])
def arc(k):
    G=Grid(28,15,2,7);bolt(G,zig(0,0,23,0,5,3.4,k*5+3));return G
add('tesla','arc',[arc(k) for k in range(4)],True,[2,7])
# ---------------------------------------------------------------- 8.5 maneki
def cat(pw=0,eye=0,lamps=0,gl=-1,bob=0):
    """a china lucky cat: two front legs and no more, its left one up, its right one down on its belly. The hind legs are tucked in under the body and the tail is behind it.
    pw how far the raised paw has tipped forwards, 0 to 3. eye 1: they shine"""
    G=Grid(48,44);h=-bob;CRM_=['#ecd0a6','#fff2d8','#ffffff']
    part(G,lambda:[G.put(i,j,RD[3] if j==-6 and i<4 else RD[1] if j==-1 or i>9 else RD[2]) for j in range(-6,0) for i in range(-12,12) if not(i in(-12,11) and j in(-6,-1))])
    for n,x in enumerate((-8,-1,6)):lamp(G,x,n<lamps)
    gold=lambda i,j,u,v,w:B[4] if u+v<-.85 else B[3] if u+v<.4 else B[2] if u+v<1 else B[1]
    # the raised front leg starts behind the chin
    X,Y=[(12.4,-29),(13.6,-28),(15,-26),(15.4,-23.6)][pw]
    part(G,lambda:pipe(G,[(5.4,-14,2.6),(9.4,-17,2.6),(11,-21,2.4),(X-.6,Y+2,2.3)],B))
    # one smooth body, like a bell
    part(G,lambda:[ell(G,0,-13,7.6,6.4,gold),[G.put(x-.5,y-.5,B[4] if x<-6 and y<-9 else B[3] if x<3.4 else B[2] if x<7 else B[1]) for y in range(-11,-5) for x in range(-8,10) if abs(x-.5)<8.4+min(0,(y+10)*-.2)*0]])
    part(G,lambda:ell(G,.6,-10,4.4,4.6,lambda i,j,u,v,w:CRM_[1] if u+v<.7 else CRM_[0]) ,ol=None)
    # the red cord, a horseshoe where the bell would hang
    part(G,lambda:[G.put(i,-18+d,RD[3] if d==0 and i<1 else RD[2] if d<2 else RD[1]) for i in range(-7,7) for d in(0,1,2)])
    part(G,lambda:G.px(['.aaab.','aabbbb','ab..bc','ab..bc','aa..bc'],-2,-15,dict(a=ST[4],b=ST[3],c=ST[2])))
    # the head
    for s in(-1,1):
        part(G,lambda:poly(G,[(s*8,-34+h),(s*8.8,-25+h),(s*1.4,-29.6+h)],lambda i,j,u,v:B[3] if s<0 else B[2]))
        part(G,lambda:poly(G,[(s*6.9,-31.4+h),(s*7.2,-27+h),(s*4,-29+h)],RD[2]),ol=None)
    part(G,lambda:ell(G,0,-24.4+h,9.2,6.6,lambda i,j,u,v,w:B[4] if u+v<-.85 else B[3] if u+v<.6 else B[2]))
    part(G,lambda:ell(G,0,-21.4+h,4,2.6,lambda i,j,u,v,w:CRM_[1] if u+v<.8 else CRM_[0]),ol=None)
    for x in(-6,3):
        if eye==0:G.px(['wkk','kkk','kkk'],x,-26+h,dict(k=OUT,w='#ffffff'))
        else:G.px(['.kkk.','kcwwk','kwwwk','kwwck','.kkk.'],x-1,-27+h,dict(k=OUT,w='#ffffff',c='#c8f4ff'))
    G.px(['pp','.p'] if 0 else ['pp'],-1,-23+h,dict(p='#ff6f91'));G.px(['k..k','.kk.'],-2,-22+h,dict(k=W_[1]))
    # the front leg that is down: shoulder at its side, the paw on its belly
    part(G,lambda:pipe(G,[(-7,-14.4,2.1),(-8.2,-11,2.2),(-6.4,-8.8,2.3),(-3.6,-8.6,2.5)],[B[2],B[3],B[4]],None))
    for x in(-4,-2):
        for y in(-8,-7):
            if all(G.get(x+a,y+c) is not None for a,c in((1,0),(-1,0),(0,1),(0,-1))):G.put(x,y,B[1])
    # the raised paw
    part(G,lambda:ell(G,X,Y,3.3,3,lambda i,j,u,v,w:B[4] if u+v<-.3 else B[3] if u+v<.8 else B[2]))
    for q in(-1,1):
        x,y=[(X+q*1.3-.5,Y-2.4),(X+q*1.2+.2,Y-1.9+q*.5),(X+1.4,Y+q*1.3-.5),(X+1.4,Y+q*1.3-.3)][pw]
        if all(G.get(x+a,y+c) not in(None,) for a,c in((1,0),(-1,0),(0,1),(0,-1))):G.put(x,y,B[1])
    if gl>=0:
        for n in range(3):
            a=rad([178,208,266][n]);d=14.8+gl*1.6;spark(G,d*math.cos(a)*.95-1,-22+d*math.sin(a)*.8,n+gl)
    return G
def lamp(G,x,on):
    part(G,lambda:G.px(['ab','bc'],x,-4,dict(a='#ffffff',b='#b8ec6e',c='#7bc950') if on else dict(a=SN[2],b=SN[1],c=SN[0])))
add('hardluck','rest',[cat(0),cat(1),cat(2),cat(1)],True,None,4)
add('hardluck','win',[cat(0),cat(2,1,bob=-1),cat(3,1,gl=0),cat(1,1,gl=1,bob=1),cat(3,1,gl=2),cat(1,1,gl=3),cat(2,0),cat(0)])
def lampo(n):
    G=Grid(48,44)
    for q,x in enumerate((-8,-1,6)):lamp(G,x,q<n)
    return G
add('hardluck','lamps',[lampo(n) for n in range(4)],False,[24,43],1)
# ---------------------------------------------------------------- 8.6 power tools
YE=['#a85a12','#e09600','#ffd43b','#fff3a0'];BK=['#2f2a4a','#4a4668','#6f6c90','#a8a6c4']
def drill(ph=0,dx=0,dy=0,sp=-1,lamps=0,tr=0):
    """ph which way the bit is turned, dx dy how the machine shakes on its battery, sp the burst of sparks"""
    G=Grid(52,38,20,38);x,y=dx,dy
    part(G,lambda:poly(G,[(-5+x*.5,-19+y),(1+x*.5,-19+y),(0,-7),(-7,-7)],lambda i,j,u,v:YE[2] if (i+.5-(-5-(j+19)*.17))<2.2 else BK[1] if (i+.5-(-5-(j+19)*.17))<5 else BK[0]))
    part(G,lambda:rect(G,round(1+x*.5),-18+y+tr*0,2-tr,4,lambda i,j,w,h:RD[3] if j==0 else RD[2]))
    part(G,lambda:rect(G,-11,-9,17,3,lambda i,j,w,h:YE[3] if j==0 and i<10 else YE[2] if i<13 else YE[1]))
    part(G,lambda:rect(G,-12,-6,19,6,lambda i,j,w,h:BK[3] if j==0 and i<12 else BK[2] if i<2 or j==0 else BK[0] if i>15 or j==5 else BK[1]))
    for n,q in enumerate((-8,-3)):dlamp(G,q,n<lamps)
    # bit, chuck, body
    bx=15+x
    part(G,lambda:[G.put(i,-24+y+d,(ST[4] if (i+d+ph)%4==0 else ST[3] if (i+d+ph)%4==1 else ST[2] if (i+d+ph)%4==2 else ST[1])) for i in range(9+x,bx+3) for d in(0,1) if not(i==bx+2 and d==0)])
    part(G,lambda:poly(G,[(6+x,-27+y),(8+x,-27+y),(11+x,-25+y),(11+x,-21+y),(8+x,-19+y),(6+x,-19+y)],lambda i,j,u,v:BK[3] if v<.25 else BK[2] if (i+ph)%2==0 and v<.7 else BK[1]))
    part(G,lambda:poly(G,[(-9+x,-27+y),(6+x,-28+y),(6+x,-18+y),(-8+x,-18+y),(-10+x,-21+y)],lambda i,j,u,v:YE[3] if v<.2 and u<.75 else YE[2] if v<.62 else YE[1] if v<.85 else YE[0]))
    part(G,lambda:rect(G,2+x,-28+y,3,10,lambda i,j,w,h:BK[2] if i==0 or j==0 else BK[1]))
    for q in(-7,-5,-3):
        for d in(0,1,2):G.put(q+x,-24+y+d,BK[0])
    if sp>=0:
        for n in range(6):
            a=rad(-75+n*30);d=3+sp*2.6+hs(n,sp)*1.5;spark(G,bx+4+d*math.cos(a),-23+y+d*math.sin(a)+sp*sp*.3,n+sp)
    return G
def dlamp(G,x,on):
    part(G,lambda:G.px(['abb','bbc'],x,-4,dict(a='#ffffff',b='#b8ec6e',c='#7bc950') if on else dict(a=SN[2],b=SN[1],c=SN[0])))
add('ptools','rest',[drill()])
add('ptools','act',[drill(),drill(0,0,0,tr=1),drill(1,1,0,0,tr=1),drill(2,0,-1,1,tr=1),drill(3,1,0,2,tr=1),drill(0,0,-1,0,tr=1),drill(1,1,0,1,tr=1),drill(2,0,-1,2,tr=1),drill(3,-1,0),drill()])
def dl(n):
    G=Grid(52,38,20,38)
    for q,x in enumerate((-8,-3)):dlamp(G,x,q<n)
    return G
add('ptools','lamps',[dl(n) for n in range(3)],False,[20,37],1)
if __name__=='__main__':print(len(P),'parts')
