"""Batch 7: Propagator, Combine Harvester, Party Balloons, Lucky Streak, Air Show, Sugar Glider. Every frame is drawn from its pose."""
from kit import *
from PIL import Image
P={};pi=math.pi;rad=math.radians
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];F=[x.img() for x in frames]
    if g.oy==g.h and not foot:F=[floor(f) for f in F]
    P[id,part_]=dict(f=F,loop=loop,foot=foot or [g.ox,g.oy-1],fps=fps)
def floor(f):
    """stands it on the bottom row with the dark line under it"""
    w,h=f.size;b=f.getbbox();o=Image.new('RGBA',f.size);o.paste(f,(0,h-(0 if f.getpixel((next(x for x in range(w) if f.getpixel((x,b[3]-1))[3]),b[3]-1))[:3]==(42,26,58) and b[3]<h else 1)-b[3]));px=o.load()
    for x in range(w):
        if px[x,h-2][3] and px[x,h-2][:3]!=(42,26,58):px[x,h-1]=(42,26,58,255)
    return o
B,W_,ST,RD,CR,OR,GR,TE,PL,BL=(C[k] for k in('brass','wood','steel','red','cream','org','grn','teal','plum','blue'))
IV=['#a8895e','#d9bf8e','#f3e3bd','#fff8e6','#ffffff'];STRAW=['#8a5a1c','#c08a2c','#e8b84a','#ffdf7e','#fff3b8']
# ---------------------------------------------------------------- 7.1 propagator
def leaf(G,x,y,a,L,w,curl=0):
    """a leaf from its foot at x,y, pointing a degrees (90 is up), L long; the half that faces the light is pale"""
    a_=-rad(a);up=math.cos(a_)>=0
    def f(u,v):
        if not 0<=u<=L:return None
        h=w*math.sin(pi*min(1,(u/L))**.8)
        if abs(v)>h:return None
        if abs(v)<.5 and 1<u<L-2:return GR[1] if w>2.2 else GR[2]
        o=(v<0) if up else (v>0)
        return (GR[4] if abs(v)>h*.45 and u>L*.25 else GR[3]) if o else (GR[2] if abs(v)<h*.75 else GR[1])
    part(G,lambda:turned(G,x,y,a_,(-1,-w-1,L+1,w+1),f))
def shears(G,x,y,op):
    """small shears from the right, the point of the blades at x,y, op how far they are open in degrees"""
    px,py=x+9,y
    for s in(-1,1):
        a=rad(s*op);c_,s_=math.cos(a),math.sin(a)
        part(G,lambda:pipe(G,[(px+1,py,.9),(px+5*c_,py+5*s_,.9)],[ST[1],ST[2],ST[3]],None))
        hx_,hy=px+7.6*c_,py+7.6*s_+s*1.1
        part(G,lambda:ell(G,hx_,hy,3,2.5,lambda i,j,u,v,w:None if u*u*1.7+v*v*2.1<.42 else RD[3] if u+v<-.7 else RD[2] if u+v<.7 else RD[1]))
        part(G,lambda:poly(G,[(px+1,py-1.1*s),(px-9*c_,py+9*s_*-1),(px-2,py+1.3*-s*-1)],ST[3] if s<0 else ST[2]))
    G.put(px,py,OUT)
def glass(G,st,wob=0,inside=None):
    def w(j):return 6.4+(-j-1)*.09
    def f():
        for j in range(-13,0):
            for i in range(-9,9):
                x=i+.5
                if abs(x)>w(j):continue
                wt=j>=-9+(1 if wob and (i+wob)%4<2 else 0)
                G.put(i,j,'#ffffff' if x<-w(j)+2 and j<-3 else '#c8f4ff' if j==-9+(1 if wob and (i+wob)%4<2 else 0) else '#4cc9f0' if wt and (x>w(j)-2 or j==-1) else '#8fdcf4' if wt else '#8fd6ee' if x>w(j)-1 else '#e4f8ff')
    part(G,f)
    # stem and roots in the water
    for j in range(-13,-4):
        G.put(-1,j,GR[3] if j<-9 else GR[2]);G.put(0,j,GR[2] if j<-9 else GR[1])
    R_=[[],[(-1,-4),(1,-4),(-2,-5)],[(-1,-4),(-1,-3),(-2,-5),(-3,-4),(-4,-3),(1,-5),(2,-4),(3,-3),(0,-3),(1,-2),(-2,-2)],[(-1,-4),(-1,-3),(-2,-5),(-3,-4),(-4,-3),(-4,-2),(1,-5),(2,-4),(3,-3),(3,-2),(0,-3),(1,-2),(-2,-2),(-3,-6),(-4,-5),(2,-6),(3,-5),(4,-5)]][min(st,3)]
    for x,y in R_:G.put(x,y,'#ffffff')
def propag(st,top=1,sh=None,fall=None,wob=0,splash=0,lean=0):
    """st 0 to 4; top how far the top leaf has unrolled; sh shears (x,y,open); fall the cut leaf (x,y,angle)"""
    G=Grid(72,46,30,46)
    if fall:leaf(G,*fall,7.5,2.2)
    for x,y in((-3,-16),(4,-17),(6,-15)) if splash==1 else ((-5,-15),(6,-17)) if splash==2 else ():
        part(G,lambda:rect(G,x,y,1,2 if splash==1 else 1,'#4cc9f0'))
    glass(G,st,wob)
    sx=lambda y:lean*((-y-13)/14)**2
    part(G,lambda:[G.put(-1+sx(j),j,GR[3]) or G.put(sx(j),j,GR[2]) for j in range(-27,-12)])
    glass_lip=[G.put(i,-13,G.get(i,-13)) for i in range(-7,7)]
    leaf(G,-1+sx(-17),-16.5,152,8.6,2.5);leaf(G,.5+sx(-21),-20.5,32,8.8,2.6)
    if st==3:
        part(G,lambda:line(G,0,-16,3,-17,GR[2]));part(G,lambda:G.px(['.p.','PpP','PPq','.q.'],3,-20,dict(p='#ffd0d8',P='#ff8fa3',q='#e0506a')))
    if st==4:
        part(G,lambda:line(G,0,-17,4,-18,GR[2]))
        part(G,lambda:ell(G,6,-14,3.1,3.1,lambda i,j,u,v,w:RD[3] if u+v<-.7 else RD[2] if u+v<.5 else RD[1]));G.put(4,-15,'#ffffff')
    tx=-.2+sx(-27)
    if top>=.9:leaf(G,tx,-26.3,70+lean*-6,8.2*top,3)
    elif top>.45:leaf(G,tx,-26.3,62,8.2*top,1.9)
    elif top>0:part(G,lambda:G.px([['.g','gG'],['.gg','gGg','.g.']][top>.25],tx-1,-28-(top>.25),dict(g=GR[4],G=GR[2])))
    if sh:shears(G,*sh)
    return G
add('propag','stage',[propag(s) for s in range(5)],False,None,1)
ACT=[dict(),dict(sh=(13,-25.5,24)),dict(sh=(5,-25.5,30)),dict(sh=(-3,-25.5,30)),dict(sh=(-3,-25.5,3),lean=-1,top=0,fall=(0,-28.5,78)),dict(sh=(5,-25.5,20),lean=1,top=0,fall=(3.5,-26.5,40)),dict(sh=(14,-25.5,20),top=0,fall=(4,-20,-10)),dict(top=0,fall=(3.5,-19,-80)),dict(top=0,wob=1,splash=1,fall=(3.5,-14,-88)),dict(top=.2,wob=3,splash=2),dict(top=.4,wob=1),dict(top=.7),dict(top=1.14,lean=.6),dict()]
for s in range(5):add('propag','act%d'%(s+1),[propag(s,**k) for k in ACT])
# ---------------------------------------------------------------- 7.2 combine harvester
def wheel(G,x,y,r,a,hub):
    def f(i,j,u,v,w):
        d=math.hypot(u,v);t=(math.degrees(math.atan2(v,u))-a)%45
        if d>.58:return '#5f5a6b' if t<16 and d>.78 else '#4a4258' if u+v<-.5 else '#352d44'
        return OUT if d>.5 and r>4.5 else hub[3] if u+v<-.25 else hub[2] if u+v<.35 else hub[1]
    part(G,lambda:ell(G,x,y,r,r,f))
    if r>4.5:
        for q in range(3):
            b=rad(a*1.0+q*120);G.put(x+math.cos(b)*1.7,y+math.sin(b)*1.7,hub[1])
    G.put(x-.01,y-.01,OUT)
def comb(s,ph=0,bob=0,door=0,puff=None,stop=0):
    """s 1 it faces right, -1 left; ph the turn of wheels and reel in degrees; door how far the back is open"""
    G=Grid(60,42);b_=-bob
    X=lambda x:s*x
    pl=lambda pts,f,dy=b_:poly(G,[(X(x),y+dy) for x,y in pts],f)
    L=lambda i,lo=-20,hi=20:(i-lo)/(hi-lo)
    # the far side of the reel's arm, then the chaff door at the back, which swings up
    if door:
        a=rad(door);dx,dy=-math.sin(a)*9,math.cos(a)*9
        ox_,oy_=X(-15.5),-17.5+b_;part(G,lambda:pipe(G,[(ox_,oy_,1.3),(ox_+s*dx,oy_+dy,1.3)],[RD[1],RD[2],RD[3]],None))
        part(G,lambda:pl([(-17,-17),(-13,-17),(-13,-8),(-17,-8)],'#3c2850'))
    # the feeder from the body down to the cutter
    part(G,lambda:pl([(5,-12),(9,-13),(15,-5),(12,-2)],lambda i,j,u,v:RD[1] if v>.45 else RD[2]))
    # body: a long red box, its back lower corner cut off
    bx=-17 if not door else -14
    part(G,lambda:pl([(bx,-19),(5,-19),(8,-14),(8,-7),(bx+3,-7),(bx,-10)],lambda i,j,u,v:RD[3] if v<.14 and u<.8 else RD[1] if v>.72 or u>.9 else RD[2]))
    # a cream stripe and the vents
    for i in range(-13,2):G.put(X(i)-(s<0),-12+b_,CR[2] if (i*s)<4 else CR[1]);G.put(X(i)-(s<0),-11+b_,CR[1])
    for i in(-11,-9,-7):
        for j in(-16,-15,-14):G.put(X(i)-(s<0),j+b_,RD[0])
    # grain tank with straw on top, the pipe
    part(G,lambda:pl([(-11,-23),(1,-23),(0,-19),(-9,-19)],lambda i,j,u,v:RD[3] if v<.3 else RD[2] if u<.7 else RD[1]))
    part(G,lambda:[G.put(X(i)-(s<0),-24+b_-(1 if -8<i<-2 else 0)+k,STRAW[3] if k==0 else STRAW[2]) for i in range(-10,0) for k in range(2 if -8<i<-2 else 1)])
    # cab
    part(G,lambda:pl([(2,-25),(9,-25),(10.5,-14),(2,-14)],lambda i,j,u,v:BL[4] if u+v<.55 else BL[3] if u+v<1.25 else BL[2]))
    part(G,lambda:pl([(1,-26.6),(10.5,-26.6),(10.5,-24.6),(1,-24.6)],lambda i,j,u,v:RD[3] if u<.5 else RD[2]))
    for j in range(-23,-14):G.put(X(5)-(s<0),j+b_,OUT)
    # wheels stay on the ground
    wheel(G,X(-10.5),-4.5,4,s*ph,B);wheel(G,X(3),-6.5,6,s*ph,B)
    # the cutter: a red tray with teeth and the yellow reel turning over it
    part(G,lambda:pl([(9,-3),(19,-3),(20.5,-1),(9,-1)],lambda i,j,u,v:ST[3] if v<.5 else ST[2],0))
    cx,cy=X(15.2),-7.4;R=5
    part(G,lambda:ell(G,cx,cy,R,R,lambda i,j,u,v,w:(B[4] if u+v<-.9 else B[3] if u+v<.5 else B[2]) if u*u+v*v>.5 else '#8a4a14'))
    for q in range(4):
        a=rad(s*ph+q*90+22);c_,s_=math.cos(a),math.sin(a)
        line(G,cx-.5+c_,cy-.5+s_,cx-.5+c_*(R-1.4),cy-.5+s_*(R-1.4),B[4])
        part(G,lambda:rect(G,round(cx+c_*(R+.3)-1),round(cy+s_*(R+.3)-1),2,2,lambda i,j,w,h:B[4] if i+j==0 else B[3]),soft=1)
    part(G,lambda:rect(G,round(cx-1),round(cy-1),2,2,ST[3]),ol=None)
    return G
for s,nm in((-1,'L'),(1,'R')):
    add('comb','drive'+nm,[comb(s,k*15,[0,0,1,0,0,1][k]) for k in range(6)],True)
    add('comb','act'+nm,[comb(s,p,b_,d) for p,b_,d in((0,0,0),(15,1,0),(22,0,0),(22,1,14),(22,0,55),(22,1,86),(22,0,80),(22,0,80),(22,0,60),(22,0,26),(11,1,0),(0,0,0))])
def bale(a):
    G=Grid(18,18,9,16)
    def f(i,j,u,v,w):
        d=math.hypot(u,v);t=(math.atan2(v,u)/(2*pi)-a/360)%1
        q=(d*2.3-t)%1
        if d>.86:return STRAW[3] if u+v<-.5 else STRAW[2] if u+v<.5 else STRAW[1]
        return STRAW[1] if q<.36 else STRAW[3] if u+v<.1 else STRAW[2]
    part(G,lambda:ell(G,0,-6.5,5.9,5.9,f));return G
add('comb','bale',[bale(k*45) for k in range(8)],True,[9,15])
def sdust(k):
    """straw and dust from under the bale"""
    G=Grid(40,20,20,17)
    for n,(vx,vy,r) in enumerate(((-2.3,-1,2.4),(2.3,-1.1,2.3),(-.7,-1.7,2.6),(1,-1.5,2.1))):
        R=r*[.8,1.15,1,.7,.35][k]
        part(G,lambda:ell(G,vx*(k+1)*1.0,-2.2+vy*k*.8,R*1.15,R,lambda i,j,u,v,w:'#fff2d8' if u+v<-.2 else '#ecd0a6' if u+v<.7 else '#c9a878'))
    for vx,vy,a in((-3.1,-3.4,0),(3.2,-3.2,1),(.6,-4.6,2)):
        x=vx*(k+.8)*.95;y=-2+vy*(k+.8)*.9+.62*(k+.8)**2
        if y<-1:part(G,lambda:line(G,x-1,y,x+1,y+[(0,1,-1),(1,-1,0)][k%2][a],STRAW[3]))
    return G
add('comb','dust',[sdust(k) for k in range(5)],False,[20,16])
# ---------------------------------------------------------------- 7.3 party balloons
BC=dict(red=[RD[1],RD[2],RD[3]],yel=[B[2],B[3],B[4]],blu=[BL[2],BL[3],BL[4]]);STR='#b98a4c'
def balloon(R,k):
    """k 0 to 3: it sways, the string swings after it"""
    G=Grid(15,19,7,9);a=[0,8,0,-8][k];x0=[0,.5,0,-.5][k]
    sw=[[0,0,-1,-1,0],[0,-1,-1,-2,-1],[0,0,1,1,0],[0,1,1,2,1]][k]
    for n,d in enumerate(sw):
        if n<4:G.put(round(x0*-1)+d,4+n,STR)
    part(G,lambda:turned(G,x0,-2,rad(a),(-5,-6,5,6),lambda u,v:None if (u/3.9)**2+((v)/(4.4 if v<0 else 4.9))**2>1 else R[2] if u+v*.8<-2.2 else R[1] if u+v*.8<2.6 else R[0]))
    for d in((-2,-4),(-2,-3)):G.put(x0+d[0],d[1],'#ffffff')
    kx=round(x0-math.sin(rad(a))*5.4)
    part(G,lambda:[G.put(kx,3,R[1]),G.put(kx-1,4,R[1]),G.put(kx,4,R[0]),G.put(kx+1,4,R[0])]);return G
for c,R in BC.items():add('bunch',c,[balloon(R,k) for k in range(4)],True,[7,9],6)
def pop(k):
    """in grey: the skin bursts into a star, then into bits"""
    G=Grid(25,25,12,12)
    if k<2:
        n=8;ro,ri=[(6.2,3.2),(9.4,4.2)][k];pts=[(math.cos(pi*q/n+.2)*(ro if q%2==0 else ri),math.sin(pi*q/n+.2)*(ro if q%2==0 else ri)) for q in range(2*n)]
        part(G,lambda:poly(G,pts,lambda i,j,u,v:GREY[4] if math.hypot(i+.5,j+.5)<[3.4,3.2][k] else GREY[3] if i+j<0 else GREY[2]))
        if k==1:hole=lambda i,j:math.hypot(i+.5,j+.5)<2.6;G.erase(hole);[G.put(i,j,OUT) for i in range(-5,5) for j in range(-5,5) if not hole(i,j) and any(hole(i+a,j+b) for a,b in((1,0),(-1,0),(0,1),(0,-1)))]
    else:
        D=[9,10.4][k-2]
        for q in range(7):
            a=q*2*pi/7+.3;x,y=math.cos(a)*D,math.sin(a)*D+(k-2)*.6
            part(G,lambda:G.px([[['gg','.G'],['.g','gG'],['g.','gG'],['gG','d.']][q%4],['g']][k-2],round(x)-(k==2),round(y)-(k==2),dict(g=GREY[4],G=GREY[3],d=GREY[2])))
    return G
add('bunch','pop',[pop(k) for k in range(4)],False,[12,12])
def ribbon(n,k):
    """a curled scrap of ribbon; its inside is darker than its outside"""
    R=[(RD[2],RD[3],RD[1]),(B[3],B[4],B[2]),(BL[3],BL[4],BL[2]),('#ff8fa3','#ffd0d8','#e0506a')][n];G=Grid(15,15,7,7)
    L=[3.2,2.8,3.4,2.5][n];tu=[1.25,1.5,1,1.3][n];ph=k*pi/2+n;a=rad([20,65,110,155][k]+n*35)
    pts=[]
    for q in range(25):
        t=q/24;u=(t-.5)*2*L;v=1.9*math.sin(t*2*pi*tu+ph);pts.append((u,v,math.cos(t*2*pi*tu+ph)))
    ca,sa=math.cos(a),math.sin(a)
    def f():
        for u,v,z in sorted(pts,key=lambda p:p[2]):
            x,y=u*ca-v*sa,u*sa+v*ca
            for d in(-.45,.45):G.put(x-d*sa,y+d*ca,R[2] if z<-.35 else R[1] if z>.75 else R[0])
    part(G,f);return G
for n in range(4):add('bunch','ribbon%d'%(n+1),[ribbon(n,k) for k in range(4)],True,[7,7])
# ---------------------------------------------------------------- 7.4 lucky streak
SZ=6;PT=rad(46);YAW=34   # half the die's side, and how far it is seen from above
PIP={1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],4:[(-1,-1),(1,-1),(-1,1),(1,1)],5:[(-1,-1),(1,-1),(0,0),(-1,1),(1,1)],6:[(-1,-1),(0,-1),(1,-1),(-1,1),(0,1),(1,1)]}
def mat(ax,a):
    c,s=math.cos(rad(a)),math.sin(rad(a));return {'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax]
mul=lambda A,B_:[[sum(A[i][k]*B_[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
app=lambda A,v:[sum(A[i][k]*v[k] for k in range(3)) for i in range(3)]
def die(G,N,M=None,x0=0,y0=-8.6,up=0,left=None):
    """the die with N on top, turned by M. Its front lower edge stands on row y0 when it lies flat"""
    M=mul(mat('y',YAW),M or mat('x',0));fr=1 if N in(3,4) else 3
    F=[((0,1,0),(1,0,0),(0,0,1),N),((0,0,1),(1,0,0),(0,-1,0),fr),((-1,0,0),(0,0,1),(0,-1,0),left or (2 if N!=2 and N!=5 else 4)),((1,0,0),(0,0,-1),(0,-1,0),5 if N not in(2,5) else 4),((0,-1,0),(1,0,0),(0,0,-1),7-N),((0,0,-1),(-1,0,0),(0,-1,0),7-fr)]
    pr=lambda p:(p[0],-p[1]*math.cos(PT)+p[2]*math.sin(PT))
    V=[app(M,(a,b,c)) for a in(-1,1) for b in(-1,1) for c in(-1,1)];low=min(v[1] for v in V)
    oy=y0-SZ*math.sin(PT)+ (low)*SZ*math.cos(PT)-up
    def f():
        for n,a,b,num in F:
            n_,a_,b_=app(M,n),app(M,a),app(M,b)
            if n_[1]*math.sin(PT)+n_[2]*math.cos(PT)<=.03:continue
            (cx,cy),(ax,ay),(bx,by)=pr(n_),pr(a_),pr(b_);D=ax*by-ay*bx
            if abs(D)<.02:continue
            li=n_[1]*.8-n_[0]*.5+n_[2]*.25
            base=3 if li>.6 else 2 if li>.12 else 1
            for j in range(-60,0):
                for i in range(-20,20):
                    u,v=(i+.5-x0)/SZ-cx,(j+.5-oy)/SZ-cy;s=(u*by-v*bx)/D;t=(ax*v-ay*u)/D
                    if abs(s)>1 or abs(t)>1:continue
                    if abs(s)>.9 and abs(t)>.9:pass
                    c=IV[base]
                    if base==3 and (s<-.8 or t<-.8):c=IV[4]
                    G.put(i,j,c)
        # the pips are whole cells, set where the face has them
        for n,a,b,num in F:
            n_,a_,b_=app(M,n),app(M,a),app(M,b);z=n_[1]*math.sin(PT)+n_[2]*math.cos(PT)
            if z<=.3:continue
            (cx,cy),(ax,ay),(bx,by)=pr(n_),pr(a_),pr(b_);top=n_[1]*.8-n_[0]*.5+n_[2]*.25>.6
            for p,q in PIP[num]:
                X=x0+SZ*(cx+.58*(p*ax+q*bx));Y=oy+SZ*(cy+.58*(p*ay+q*by));w=2 if abs(ax)+abs(bx)>.9 else 1;h=2 if top else 1
                for di in range(w):
                    for dj in range(h):G.put(round(X-w/2)+di,round(Y-h/2)+dj,(RD[2] if num==1 else OUT) if top else '#8a6a58')
    part(G,f)
def tray(G,sw=0):
    for x in(-12,10):part(G,lambda:rect(G,x,-4,2,4,lambda i,j,w,h:B[3] if i==0 else B[2]))
    part(G,lambda:poly(G,[(-13,-13),(13,-13),(15,-7),(-15,-7)],lambda i,j,u,v:B[4] if i<-4 and j==-13 else B[3]))
    for j in range(-12,-7):
        w=12+(j+12)*.35
        for i in range(math.ceil(-w),math.floor(w)):G.put(i,j,GR[1] if j==-12 or i<-w+1.2 else GR[3] if (i-j)%7==0 and i<0 and j%2 else GR[2])
    part(G,lambda:rect(G,-15,-7,30,3,lambda i,j,w,h:B[4] if j==0 and i<20 else B[3] if j<2 and i<24 else B[2]))
def rfoot(G,sw=0):
    """a white rabbit's foot on a gold ring, from the tray's right corner"""
    x=17
    def f(u,v):
        if v<1:return (B[4] if u<-.3 else B[3] if u<.8 else B[2]) if abs(u)<1.6 and v>=-1 else None
        h=[1.5,1.6,1.7,2.3,2.6,2.3][int(v-1)] if v<7 else 0;c=.0 if v<4 else .5
        if abs(u-c)>h:return None
        return '#d9a9a0' if v>=6 and abs(u-c-.2)<1.4 else '#ffffff' if u<c+h*.3 else '#e6dcd2'
    part(G,lambda:turned(G,x,-6.5,rad(sw),(-4,-1,5,7),f))
def gold(G,k):
    """the burst of gold round the landed die"""
    if not 0<=k<5:return
    for q,(a,L) in enumerate(((-176,1),(-152,1.15),(-122,1),(-58,1),(-28,1.15),(-4,1))):
        r0=12+k*2.4;x,y=math.cos(rad(a))*r0*L,-16+math.sin(rad(a))*r0*.8+k*k*.35;big=(k+q)%2==0 and k<3
        part(G,lambda:G.px(['.g.','gwg','.g.'] if big else ['gG','Gg'] if k<4 else ['g'],round(x)-1,round(y)-1,dict(g=B[3],w='#ffffff',G=B[4])))
def streak(N,M=None,up=0,sw=0,g=-1,left=None,x0=0):
    G=Grid(56,46);tray(G);rfoot(G,sw);die(G,N,M,x0,-8.6,up,left);gold(G,g);return G
add('lstreak','face',[streak(N) for N in range(1,7)],False,None,1)
for N in range(6,1,-1):
    z=lambda a:mat('z',a)
    add('lstreak','miss%d'%N,[streak(N),streak(N,z(9),0,-6),streak(N,z(-14),0,8),streak(N,z(-42),1,14,left=N-1),streak(N-1,z(20),0,4),streak(N-1,z(-9),0,-8),streak(N-1,z(4),0,-4),streak(N-1)])
for N in range(1,7):
    K=[(N,(0,0),0,0,-1),(N,(0,0),-.01,-4,-1),(N,(40,10),5,10,-1),(N,(95,25),7.5,18,-1),(N,(150,40),9,10,-1),(3,(205,50),9.6,-4,-1),(6,(-110,40),9,-14,-1),(6,(-55,22),7.5,-18,-1),(6,(-18,8),4,-10,-1),(6,(0,0),0,8,0),(6,(0,0),1.6,14,1),(6,(0,0),0,6,2),(6,(0,0),0,-6,3),(6,(0,0),0,0,-1)]
    add('lstreak','win%d'%N,[streak(n,mul(mat('y',b),mat('x',a)),u,s,g) for n,(a,b),u,s,g in K])
# ---------------------------------------------------------------- 7.5 air show
PATH=dict(red=lambda t:(-26*t**.9*math.cos(t*.9)+6*t*t*0,-9*math.sin(t*3.6)-15*t),white=lambda t:(5*math.sin(t*5),-30*t),blue=lambda t:(26*t**.9*math.cos(t*.9),-9*math.sin(t*3.6)-15*t))
SMK=dict(red=[RD[1],RD[2],RD[3]],white=['#b9c6dc','#e6eef8','#ffffff'],blue=[BL[1],BL[2],BL[3]])
def trail(c,k):
    """k 0 a tight line that is still growing, 7 the last loose puffs"""
    G=Grid(46,46,23,42);f=PATH[c];R=SMK[c];end=[.4,.75,1,1,1,1,1,1][k]
    n=[30,50,26,13,9,8,7,6][k];pts=[]
    for q in range(n):
        t=end*q/(n-1);x,y=f(t);old=1-t
        r=[1.1,1.25,1.5+.5*old,1.9+.8*old,2.2+1*old,2.3+.9*old,1.9+.5*old,1.2+.3*old][k]
        if k>1:
            r*=.72+.5*hs(q*3,k//3);x+=(hs(q,1)-.5)*(k-1)*1.1;y+=(hs(q,2)-.5)*(k-1)*1.1-(k-2)*.35
        pts.append((x,y,r))
    if k<2:part(G,lambda:pipe(G,pts,R,None));return G
    def g():
        for x,y,r in pts:ell(G,x,y,r,r,lambda i,j,u,v,w:R[2] if u+v<-.45 else R[1] if u+v<.55 else R[0])
    part(G,g) if k<4 else [part(G,lambda q=q:ell(G,q[0],q[1],q[2],q[2]*.92,lambda i,j,u,v,w:R[2] if u+v<-.3 else R[1] if u+v<.65 else R[0])) for q in pts]
    return G
for c in PATH:add('airshow','smoke'+c,[trail(c,k) for k in range(8)],False,[23,41],8)
def plane(k):
    """a folded paper plane, its nose going round: right, down right, down left, left, up left, up right. Each view lit from the upper left"""
    G=Grid(19,19,9,9);a=rad(k*60-10)
    up=math.cos(a)>=-.2;hi,lo=('#ffffff','#b9c6dc') if up else ('#b9c6dc','#ffffff');n=(6.6,0)
    part(G,lambda:poly(G,T([n,(-5.6,-5),(-3.4,0),(-5.6,5)],a),hi))
    poly(G,T([n,(-3.4,0),(-5.6,5)],a),lo)
    q=T([(5,0),(-2,0)],a);line(G,q[0][0]-.5,q[0][1]-.5,q[1][0]-.5,q[1][1]-.5,'#5d7189')
    return G
add('airshow','plane',[plane(k) for k in range(6)],True,[9,9])
# ---------------------------------------------------------------- 7.6 sugar glider
# from photographs: grey fur with a dark stripe from between the eyes down the back, a dark patch under each ear, cream cheeks and belly,
# big black eyes, pink nose, ears and hands, a cream edge on the folded skin, a thick tail that ends dark with a white tip
FU=['#3f3a52','#6a677c','#9390a4','#b9b7c8','#dcdbe6'];CB=['#d9b98a','#f0d9b0','#fff2d8','#ffffff'];PK=['#c0506a','#ff8fa3','#ffc4cd']
FP=dict(g=FU[2],l=FU[3],s=FU[1],d=FU[0],c=CB[2],C=CB[1],e='#1a1026',w='#ffffff',p=PK[1],P=PK[0],q=PK[2])
HEAD=dict(front=['....llddgg....','..llllddgggg..','.lllllddggggs.','llweelddgweegs','lleeelddgeeegs','lceeecccceeeCs','.dccccppccccd.','...cccPPcCC...','.....cCCC.....'],
 left=['....lddggg....','..llddgggggg..','.lllddgggggss.','lwelddgweeggss','leelddgeeeggss','ceecccceeecggs','.cccppccccdgs.','..cPPcccCC....','....cCCC......'],
 right=['....llgddg....','..lllllgddgg..','.lllllggddggs.','lllgweegddgwes','lllgeeegddgees','llgceeecccceeC','.lgdccccppccC.','....cccccPPC..','......cCCC....'],
 shut=['....llddgg....','..llllddgggg..','.lllllddggggs.','lllllldggggggs','lldddlddgdddgs','lcccccccccccCs','.dccccppccccd.','...cccPPcCC...','.....cCCC.....'])
EARL=['gg...','gqp..','gqppg','.gqpg','..ggg'];EARR=['...gs','..qps','gqpps','gqps.','gss..']
def tail(G,P_,b=0):
    """the thick tail through its points, dark towards its end, the tip white"""
    def f(t,l,d,i,j,c):
        if t>.9:return CB[3] if l>-.1 else CB[2]
        R=[FU[0],FU[0],FU[1]] if t>.66 else [FU[1],FU[2],FU[3]]
        return R[2] if l>.38 else R[1] if l>-.35 else R[0]
    part(G,lambda:pipe(G,P_,FU,f))
def sit(face='front',paw=0,tongue=0,br=0,tw=0):
    """it sits on the rim and looks at you; paw how far its left hand is raised to its mouth"""
    G=Grid(34,30);h=br
    tail(G,[(5,-2.6,1.6),(9,-2.8,2),(12,-5,2.1),(12.6+tw*.5,-9,2),(11+tw,-12.4,1.5)])
    def body(i,j,u,v,w):
        x=i+.5
        if abs(x+.0)<3.1 and j>-11:return CB[2] if x<1 else CB[1]
        if 3.1<=abs(x)<4.2 and -9<j<-2:return CB[1] if x<0 else CB[0]
        return FU[3] if x<-5 and v<.3 else FU[2] if x<5 else FU[1]
    part(G,lambda:ell(G,0,-5.6,7.4,5.6,body))
    for s in(-1,1):part(G,lambda:G.px(['ppp','pqp'] if s<0 else ['ppP','pPp'],-7 if s<0 else 4,-2,FP))
    dx=dict(left=-1,right=1).get(face,0)
    for e,x in((EARL,-9),(EARR,4)):part(G,lambda:G.px(e,x+dx*0,-22+h,FP))
    part(G,lambda:G.px(HEAD[face],-7+dx,-20+h,FP))
    # the hands, held together, or one lifted to be licked
    if paw:
        part(G,lambda:pipe(G,[(-4.5,-7,1.2),(-3.4,-9.5-paw*.5,1.2)],[FU[1],FU[2],FU[3]],None));part(G,lambda:G.px(['pq','pp'],-4,-11-paw,FP))
        if tongue:G.px(['P','p'],-1,-12,FP) if 0 else (G.put(-1,-12-(paw>1),PK[0]),G.put(-2,-12-(paw>1),PK[1]))
        part(G,lambda:G.px(['...gs','qpgs.','pPs..'],2,-9,FP))
    else:
        part(G,lambda:G.px(['ll...','.lgqp','..gpp'],-7,-9,FP));part(G,lambda:G.px(['...gs','qpgs.','pPs..'],2,-9,FP))
    return G
add('glider','rest',[sit(),sit(tw=0),sit(br=1,tw=1),sit(br=1,tw=1)],True,None,3)
add('glider','blink',[sit('shut'),sit('shut'),sit()],False)
add('glider','lookL',[sit('left')],False,None,1);add('glider','lookR',[sit('right')],False,None,1)
add('glider','lick',[sit(),sit(paw=1),sit('shut',2,1),sit('shut',1,0),sit('shut',2,1),sit('shut',1,0),sit('shut',2,1),sit(paw=1),sit()],False)
def sidehead(G,s,x,y,a=0,shut=0):
    """its head from the side, x,y its middle, a how far the nose is up in degrees"""
    c_,s_=math.cos(rad(a)),math.sin(rad(a));Q=lambda u,v:(x+s*(u*c_+v*s_),y+v*c_-u*s_)
    ex,ey=Q(-2.6,-3.6);part(G,lambda:turned(G,ex,ey,s*rad(-28-a),(-2.6,-5.5,2.6,1),lambda u,v:None if (u/2.1)**2+((v+2.2)/3.2)**2>1 else PK[1] if (u/1.2)**2+((v+1.8)/2.1)**2<1 else FU[2] if u*1<0 else FU[1]))
    def f(u,v):
        u=u*s   # u forwards, v down
        a_=(u/4.6)**2+(v/3.9)**2<=1;b_=((u-3.4)/2.6)**2+((v-1)/2)**2<=1
        if not(a_ or b_):return None
        if u>5.05:return PK[1] if v<1.3 else PK[0] if v<2 else CB[2]
        if v>1.5 or u>2.9 and v>.3:return CB[2] if v<2.6 else CB[1]
        if v<-1.9 and u<2.4:return FU[0] if v>-3.1 or u>1 else FU[3]
        if u<-2.6 and v>-1:return FU[0]
        return FU[3] if v<-.6 else FU[2]
    part(G,lambda:turned(G,x,y,-s*rad(a),(-8,-5,8,5),f))
    X,Y=Q(1.4,-.5)
    if shut:
        for d in(-1,0,1):G.put(X+d-.5,Y,OUT)
    else:
        for i in(-1,0,1):
            for j in(-1,0,1):G.put(X+i-.5,Y+j-.5,'#1a1026')
        G.put(X-1.5,Y-1.5,'#ffffff')
def arm(G,s,P_,hand,dark=0):
    part(G,lambda:pipe(G,[(s*x,y,r) for x,y,r in P_],[FU[0],FU[1],FU[2]] if dark else [FU[1],FU[2],FU[3]],None))
    x,y=s*hand[0],hand[1];part(G,lambda:ell(G,x,y,1.5,1.3,lambda i,j,u,v,w:PK[2] if u+v<-.3 else PK[1] if u+v<.7 else PK[0]))
def fur(a,s,rx,ry,stripe=1):
    def f(u,v):
        u=u*s
        if (u/rx)**2+(v/ry)**2>1:return None
        k=v/math.sqrt(max(.05,1-(u/rx)**2))/ry
        if stripe and k<-.36 and -rx*.8<u<rx*.97:return FU[0] if k>-.8 or ry>4.5 and k>-.86 else FU[2]
        return CB[2] if k>.66 else FU[3] if k<-.1 else FU[2] if k<.4 else FU[1]
    return f
def crouch(s,d=0,tw=0,H=32):
    """ready to jump: low on its hind legs, d how far it has sunk"""
    G=Grid(56,H,28,H)
    tail(G,[(s*-8,-4.5,1.7),(s*-13,-6-tw,2.1),(s*-17.5,-9-tw*1.5,2.1),(s*-21,-13-tw*2,1.5)])
    arm(G,s,[(4,-5+d,1.3),(6,-2,1.2)],(7.2,-1.6),1)
    part(G,lambda:turned(G,s*-1.5,-7+d*.8,s*rad(-6+d*4),(-10,-7,10,7),fur(0,s,8.6,5.2-d*.3)))
    # the folded skin: a cream wavy edge along the flank
    for q in range(9):
        x=-5+q;G.put(s*(x+.5)-.5,-5+d*.8+(1 if q%4 in(1,2) else 0),CB[1])
    part(G,lambda:ell(G,s*-5.5,-4.6+d*.4,3.5,3.4,lambda i,j,u,v,w:FU[3] if u+v<-.5 else FU[2] if u+v<.6 else FU[1]))
    part(G,lambda:rect(G,round(s*-4.5-2.5),-2,5,2,lambda i,j,w,h:PK[2] if i+j==0 else PK[1] if j==0 else PK[0]))
    arm(G,s,[(2.5,-5+d,1.4),(3.6,-2,1.2)],(4.6,-1.6))
    sidehead(G,s,s*8.6,-9+d*1.4,-8+d*4);return G
def rim(G):
    """the cream edge of the skin: the two lowest rows of the part drawn last"""
    me=max(G.id.values())
    for (x_,y_) in [q for q,c in G.c.items() if G.id[q]==me and G.c.get((q[0],q[1]+1))==OUT and G.id.get((q[0],q[1]+1))==-1]:
        for d in(0,1):
            if G.id.get((x_,y_-d))==me:G.c[x_,y_-d]=CB[2] if d==0 else CB[1]
def leapp(s):
    """off the rim, stretched out, the skin just opening"""
    G=Grid(64,44,32,30)
    tail(G,[(s*-9,-5,1.7),(s*-14,-5.5,2.1),(s*-19,-5,2.1),(s*-24,-3,1.5)])
    arm(G,s,[(6,-9,1.3),(12,-12,1.2)],(13.4,-12.8),1)
    part(G,lambda:poly(G,[(s*9,-9),(s*-9,-3),(s*-13,2),(s*-1,2.4),(s*12.4,-4.4)],lambda i,j,u,v:FU[3]))
    rim(G)
    part(G,lambda:turned(G,0,-7.5,s*rad(-20),(-11,-6,11,6),fur(0,s,10,4)))
    arm(G,s,[(-7,-4,1.6),(-12,0,1.3)],(-14,1.2));arm(G,s,[(6.5,-9,1.4),(11,-6,1.2)],(12.6,-5.6))
    sidehead(G,s,s*11.5,-14,18);return G
def glide(s,k,carry=0):
    """drawn from a photo in mid-air: seen from above its side, nose up, all four limbs out, the skin one broad sheet between them,
    the tail trailing. carry: the near hand and foot come in round a fruit, which the game draws behind"""
    G=Grid(80,50,40,30);a=[0,-1,1][k];b=[0,1,.4][k];M=lambda L:[(s*x,y) for x,y in L]
    if carry:fh,ff,nh,nf=(16,-20.4),(-10,-13),(11.4,3.4),(-10.6,6.6)
    else:fh,ff,nh,nf=(16.6,-22.4),(-9.4,-12.6),(14.4,-.4),(-12,8)
    tail(G,[(s*-9,-3,1.6),(s*-15,0+a*.4,2.3),(s*-22,2.6+a*1.2,2.7),(s*-29,2.4+a*2.4,2.4),(s*-34.4,-.4+a*3.4,1.5)])
    def paw(x,y,d):
        part(G,lambda:[G.put(s*(x+d*p)-.5,y+q,c) for p,q,c in((-1,0,PK[1]),(0,0,PK[1]),(0,1,PK[1]),(-1,1,PK[0]),(1,-1,PK[2]),(2,0,PK[2]),(1,1,PK[1]),(1,0,PK[1]),(1,2,PK[0]))])
    paw(fh[0],fh[1],1);paw(ff[0],ff[1]-.6,-1);paw(nh[0],nh[1],1);paw(nf[0],nf[1],-1)
    # the line of the back: the sheet is lit above it on the far side and below it towards the near edge
    yb=lambda x:-7.2+(x*-.2 if not carry else x*-.14)
    lp=lambda A,B,t,d:(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t+d)
    far=[lp(fh,ff,.2,.5),lp(fh,ff,.3,1.2+b*.3),lp(fh,ff,.5,2+b*.5),lp(fh,ff,.75,1.3+b*.3)];nr=[lp(nf,nh,.25,-1.8-b*.7),lp(nf,nh,.5,-2.6-b),lp(nf,nh,.75,-1.8-b*.7)]
    if carry:nr=[lp(nf,nh,.2,-3.4),lp(nf,nh,.5,-4.6-b*.5),lp(nf,nh,.8,-3.4)]
    P_=M([fh]+far+[ff,(-9.6,yb(-9.6)),nf]+nr+[nh,(11.4,yb(11))])
    def sheet(i,j,u,v):
        x=s*(i+.5);y=j+.5;d=y-yb(x)
        if d<-3:return FU[1]
        return FU[2] if d<3.4 or x<-8 else FU[3]
    part(G,lambda:poly(G,P_,sheet));me=max(G.id.values());on=lambda i,j:G.id.get((math.floor(i)+G.ox,math.floor(j)+G.oy))==me
    def band(A,B,w,R,bow=0):
        n=40
        for q in range(n+1):
            t=q/n;x=A[0]+(B[0]-A[0])*t;y=A[1]+(B[1]-A[1])*t;r=w*(1-t*.5)
            for p in range(-3,4):
                for o in range(-3,4):
                    X=math.floor(s*x)+p;Y=math.floor(y)+o;e=math.hypot(X+.5-s*x,Y+.5-y)
                    if e<=r and on(X,Y):G.c[X+G.ox,Y+G.oy]=R[0] if (X+.5-s*x)+(Y+.5-y)>r*.5 else R[1]
    # limbs: a soft ridge in the sheet, from shoulder to hand and from hip to foot
    band((8,yb(8)),nh,1.9,[FU[1],FU[2]]);band((-7,yb(-7)),nf,2.3,[FU[1],FU[2]])
    hem(G,me)
    # the back: round and dark along the middle, without a line of its own
    for X in range(-13,13):
        x=s*(X+.5)
        if abs(x)>11.6:continue
        r=3.5*math.sqrt(max(0,1-(x/12.4)**2));c=yb(x)
        for Y in range(math.floor(c-r),math.ceil(c+r)):
            e=(Y+.5-c)/max(r,.1)
            if abs(e)<=1 and on(X,Y):G.c[X+G.ox,Y+G.oy]=FU[3] if e<-.72 else FU[0] if e<-.12 else FU[3] if e<.5 else FU[2] if e<.8 else FU[1]
    sidehead(G,s,s*14.6,yb(14)-1.2+(k==1)*-.5,16 if not carry else 12);return G
def hem(G,me):
    """the cream hem on the sheet's upper and lower edge"""
    for (x_,y_) in [q for q,c in G.c.items() if G.id[q]==me]:
        for d in(-1,1):
            if G.c.get((x_,y_+d))==OUT and G.id.get((x_,y_+d))!=me:
                G.c[x_,y_]=CB[2] if d>0 else CB[1]
                if d>0 and G.id.get((x_,y_-1))==me:G.c[x_,y_-1]=CB[1]
def landd(s,k):
    G=Grid(56,44,28,44)
    if k==0:
        # nose up, all four feet forward, the skin full of air between them, the tail down
        tail(G,[(s*-5,-6,1.8),(s*-9,-4.4,2.1),(s*-14,-4,2.1),(s*-19,-6,1.5)])
        part(G,lambda:ell(G,s*12.6,-22,1.5,1.3,PK[1]));part(G,lambda:ell(G,s*11.4,-4.6,1.5,1.3,PK[1]))
        part(G,lambda:poly(G,[(s*1,-22),(s*12,-19.4),(s*10,-15),(s*9.2,-11),(s*10.6,-4),(s*-3,-6)],lambda i,j,u,v:FU[4] if (u if s>0 else 1-u)>.5 else FU[3]))
        me=max(G.id.values())
        for (x_,y_) in [q for q,c in G.c.items() if G.id[q]==me]:
            if G.c.get((x_+s,y_))==OUT or G.c.get((x_+2*s,y_))==OUT and G.id.get((x_+s,y_))==me:G.c[x_,y_]=CB[2] if G.c.get((x_+s,y_))==OUT else CB[1]
        arm(G,s,[(1,-19.4,1.5),(9,-18.6,1.1)],(11.6,-18.4));arm(G,s,[(-2,-7,1.7),(7,-3.6,1.1)],(9.8,-3))
        part(G,lambda:turned(G,s*-2.4,-13.6,s*rad(-72),(-11,-6,11,6),fur(0,s,9,3.6)))
        sidehead(G,s,s*3.6,-25.4,20);return G
    return crouch(s,[0,1.6,.5][k],[0,1.4,.6][k],44)
def leg(G,s,hip,foot_,far=0,up=0):
    """a hind leg: a round thigh, a thin shin, a long pink foot; up: its toes point down"""
    R=[FU[0],FU[1],FU[2]] if far else [FU[1],FU[2],FU[3]];x,y=foot_;kx=(hip[0]+x)/2+1.8;ky=(hip[1]+y)/2
    part(G,lambda:pipe(G,[(s*hip[0],hip[1],2.5),(s*kx,ky,1.8),(s*x,y-1.2,1.1)],R,None))
    K=[(0,0),(1,0),(2,0)] if not up else [(0,0),(0,1),(-1,0)]
    part(G,lambda:[G.put(s*(x+p)-.5,y+q-.5,PK[1] if not far else PK[0]) for p,q in K])
def run(s,k,sq=0,hh=-27,hx=(-3,9.6),step=None):
    """up on its hind legs, both hands over its head for the fruit, which the game draws behind it. sq how far it squats, hh how high the hands are"""
    G=Grid(56,42,28,41);b=[0,-1,-.4,0,-1,-.4][k]+sq
    A=[(8,-1.6,0),(4,-1,0),(-2,-1,0),(-8,-3,1),(-6.4,-6.4,1),(1.6,-5.6,0)]   # where one foot is: in front, under it, behind, lifted, swung through
    near,far=(A[k],A[(k+3)%6]) if step is None else step
    tw=[0,1,1.6,1,0,-.6][k]
    tail(G,[(s*-4,-9+b,1.7),(s*-9,-8.4+b+tw*.3,2.2),(s*-14,-10+b-tw*.5,2.3),(s*-18,-13.4+b-tw,2),(s*-20,-17+b-tw*1.4,1.4)])
    hip=(-1.8,-9+b);low=hh>-18
    leg(G,s,(hip[0]+1,hip[1]),far[:2],1,far[2])
    el=lambda x,y,o:((x+o[0])/2+(1.4 if low else 0),(y+o[1])/2+(1.6 if low else 0)) if low else (o[0]-.5,(y+o[1])/2)
    h1,h0=(hx[1],hh+.6),(hx[0],hh+.6);e=el(4.4,-15+b,h1)
    arm(G,s,[(4.4,-15+b,1.3),(e[0],e[1],1.2),(h1[0],h1[1]+1.2*(not low),1)],h1,1)
    part(G,lambda:turned(G,s*1,-12.8+b,s*rad(-60),(-10,-7,10,7),fur(0,s,7.2,4.3)))
    for q in range(6):   # the folded skin along its flank
        t=q/5;G.put(s*(3.6-3.4*t)-.5,-15+b+5.4*t+(q%2)*.8,CB[1])
    leg(G,s,hip,near[:2],0,near[2])
    e=el(1.8,-15+b,h0)
    def near_arm():arm(G,s,[(1.8,-15+b,1.5),(e[0],e[1],1.3),(h0[0],h0[1]+1.2*(not low),1)],h0)
    if low:near_arm()
    sidehead(G,s,s*5.8,-19.6+b,10 if not low else -4)
    if not low:near_arm()
    return G
def dash(s,k):
    """on all fours with empty hands: gathered, pushing off, stretched, landing on its hands"""
    G=Grid(60,35,30,34);y,a,nh,nf,fh,ff,tl=[(-7.4,0,(3,-1.6),(1,-1),(6,-1.6),(-2,-1),0),(-8.4,-12,(9,-7),(-7,-1),(12,-8),(-4,-1),1),(-11,-2,(13,-8),(-12,-6.6),(11,-10.6),(-10,-9),2),(-8,10,(9,-1.6),(-9,-6),(6,-1.6),(-11,-4.6),1)][k]
    tail(G,[(s*-8,y+1+a*-.06,1.7),(s*-13,y+1-tl*.5,2.2),(s*-19,y-1-tl*.6,2.3),(s*-25,y-3+tl*.8,1.6)])
    leg(G,s,(-4.4,y+2),ff,1,k>1);arm(G,s,[(4.6,y+1.4,1.3),((4.6+fh[0])/2+.6,(y+fh[1])/2+1,1.2)],fh,1)
    w=[7.6,9,10,8.8][k];part(G,lambda:turned(G,0,y,s*rad(a),(-12,-7,12,7),fur(0,s,w,[5,4.3,3.9,4.4][k])))
    for q in range(9):
        t=q/8;X=-5+10*t;G.put(s*X-.5,y+1.6+X*math.tan(rad(a))*.9+(1 if q%4 in(1,2) else 0),CB[1])
    leg(G,s,(-5,y+1.4),nf,0,k>1);arm(G,s,[(4,y+1,1.5),((4+nh[0])/2,(y+nh[1])/2+1,1.3)],nh)
    sidehead(G,s,s*(w+2.4),y-3.4+w*math.tan(rad(a))*.8,-a*.7);return G
def climb(s,k):
    """straight up the glass, belly to it (s=1: the glass is on its right). Hands and feet take turns"""
    G=Grid(38,70,19+4*-s,47);g=9   # g: how far the glass is from its back line
    d=[(0,11),(3,8),(8,3),(11,0),(8,3),(3,8)][k];nh,fh=-12.6-d[0],-12.6-d[1];nf,ff=4-d[1]*.5,4-d[0]*.5;w=[0,.6,1,0,-.6,-1][k]
    tail(G,[(s*.6,3,1.7),(s*(-.6+w*.3),8,2.2),(s*(-1+w),13.4,2.3),(s*(-3+w*1.6),17.4,1.5)])
    arm(G,s,[(3,-11.6,1.3),(7,min(-12.4,(fh-11)/2+1),1.3),(g-1.2,fh+1.4,1.2)],(g-.6,fh),1)
    part(G,lambda:pipe(G,[(s*2.4,0,2.3),(s*6,(ff+1)/2+1.4,1.6),(s*(g-1),ff,1)],[FU[0],FU[1],FU[2]],None));part(G,lambda:[G.put(s*(g-.4)-.5,ff-q,PK[0]) for q in(0,1,2)])
    part(G,lambda:turned(G,s*1,-5.6,s*rad(-86),(-12,-7,12,7),fur(0,s,9.6,4.6)))
    for q in range(8):G.put(s*(3.2+(q%4 in(1,2)))-.5,-11+q*1.5,CB[1])
    part(G,lambda:pipe(G,[(s*1,.4,2.7),(s*5,(nf+1)/2+1.6,1.8),(s*(g-1),nf,1.1)],[FU[1],FU[2],FU[3]],None));part(G,lambda:[G.put(s*(g-.4)-.5,nf-q,PK[1]) for q in(0,1,2)])
    sidehead(G,s,s*0,-18,76)
    arm(G,s,[(2,-11,1.5),(6.6,min(-11.6,(nh-10)/2+1),1.4),(g-1.2,nh+1.4,1.3)],(g-.4,nh));return G
def peek():
    """its head and both hands come up over the rim"""
    G=Grid(34,30)
    for e,x in((EARL,-9),(EARR,4)):part(G,lambda:G.px(e,x,-13,FP))
    part(G,lambda:G.px(HEAD['front'],-7,-11,FP))
    for x,m in((-9,0),(5,1)):part(G,lambda:G.px(['gpp','ppq'] if m==0 else ['ppg','qpP'],x+m,-3,FP))
    return G
for s,nm in((-1,'L'),(1,'R')):
    add('glider','crouch'+nm,[crouch(s,0),crouch(s,1),crouch(s,2,-1)],False)
    add('glider','leap'+nm,[leapp(s)],False,[32,29])
    add('glider','glide'+nm,[glide(s,k) for k in range(3)],True,[40,29],8)
    ST2=((2.6,-1,0),(-3,-1,0))
    add('glider','lift'+nm,[run(s,2,3,-7,(10,12.6),ST2),run(s,2,2.4,-12,(9.6,12.6),ST2),run(s,2,1.2,-23,(-2,10.4),ST2),run(s,2,.4,-27,step=ST2)],False,[28,41])
    add('glider','run'+nm,[run(s,k) for k in range(6)],True,[28,41])
    add('glider','dash'+nm,[dash(s,k) for k in range(4)],True,[30,34])
    add('glider','climb'+nm,[climb(s,k) for k in range(6)],True,[19+4*-s+s*9,46])
    add('glider','land'+nm,[landd(s,k) for k in range(3)],False)

add('glider','peek',[peek()],False,None,1)
