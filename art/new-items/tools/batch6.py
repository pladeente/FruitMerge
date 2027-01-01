"""Batch 6: Museum Piece, Rope Bridge, Instant Replay, Fossil, Off Balance, All You Can Eat. Every frame is drawn from its pose."""
from kit import *
import random
P={};pi=math.pi;rad=math.radians
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];P[id,part_]=dict(f=[x.img() for x in frames],loop=loop,foot=foot or [g.ox,g.oy-1],fps=fps)
B,W_,ST,RD,CR,OR,GR,TE,PL,BL,SN=(C[k] for k in('brass','wood','steel','red','cream','org','grn','teal','plum','blue','stone'))
BK=['#1c1030','#2f2a4a','#4a4668','#6f6c90','#a8a6c4'];SPK=['#fb8500','#ffd43b','#fff3a0','#ffffff'];ROPE=['#8a5a2c','#b98a4c','#e2bd7c','#f8e2ae']
SN=['#3f3a52','#5f5a6b','#8f8a99','#c9c3d4','#f4f0f8']   # the grey of the game's own stone
# ---------------------------------------------------------------- 6.1 museum piece
def museum(sw=0,light=0,gl=None,sag=0):
    """sw how far the rope has swung, light 0 to 3 the light from above, gl where the shine is on the glass"""
    G=Grid(56,46)
    if light:
        r0,l=18,[0,1,2,3][light]
        for a in(-45,0,45):
            dx,dy=math.sin(rad(a)),-math.cos(rad(a));
            part(G,lambda:[G.put(round(dx*(r0+m)*(1 if a==0 else 1.2)),round(-18+dy*(r0+m)*(1 if a==0 else 1.2)),SPK[2] if m<l-1 else SPK[1]) for m in range(l)])
    # the plinth
    part(G,lambda:rect(G,-8,-4,16,3,lambda i,j,w,h:CR[3] if j==0 and i<11 else CR[2] if i<9 else CR[1] if i<14 else CR[0]))
    part(G,lambda:rect(G,-6,-13,12,9,lambda i,j,w,h:CR[3] if i==0 else CR[2] if i<7 else CR[1] if i<11 else CR[0]))
    part(G,lambda:rect(G,-8,-15,16,2,lambda i,j,w,h:CR[3] if j==0 and i<11 else CR[2] if i<9 else CR[1]))
    # the dome, with the pip on its cushion inside
    hi=light>=2
    def dome():
        for j in range(-30,-15):
            r=7 if j>=-25 else [2.6,4.3,5.4,6.1,6.6][j+30]
            for i in range(-8,8):
                x=i+.5
                if abs(x)<=r:G.put(i,j,'#ffffff' if x<-r+1.1 and j<-18 else '#8fd6ee' if x>r-1 else '#fff6c8' if hi else '#dff6ff')
    part(G,dome)
    part(G,lambda:G.px(['.hrrrrrR.','hrrrrrrRR','rrrrrrRRR'],-5,-19,dict(h=RD[3],r=RD[2],R=RD[1])))
    part(G,lambda:G.px(['..b..','.cbb.','wcbba','ccbba','.bba.'],-3,-25,dict(a=B[2],b=B[3],c=B[4],w='#ffffff')))
    if gl is not None:
        for j in range(5):
            x=-5+gl*3+ (4-j)//2
            for d in(0,1):
                if G.get(x+d,-27+j) in('#dff6ff','#fff6c8'):G.put(x+d,-27+j,'#ffffff')
    part(G,lambda:ell(G,0,-31.6,1.5,1.2,lambda i,j,u,v,w:B[4] if u<0 else B[3]))
    # the two posts, then the velvet rope before it all
    for s in(-1,1):
        x=s*18
        part(G,lambda:rect(G,x-4,-3,7,2,lambda i,j,w,h:B[4] if j==0 and i<4 else B[3] if i<4 else B[2] if i<6 else B[1]))
        part(G,lambda:rect(G,x-2,-16,3,13,lambda i,j,w,h:[B[4],B[3],B[2]][i]))
        part(G,lambda:ell(G,x-.5,-17.6,2.6,2.4,lambda i,j,u,v,w:'#ffffff' if u<-.3 and v<-.3 and w>.6 else B[4] if u+v<-.3 else B[3] if u+v<.7 else B[2]))
    pts=[]
    for t in range(25):
        k=t/24;pts.append((-17.5+34*k+sw*math.sin(pi*k)*1.6,-13.5+(8+sag-abs(sw)*.5)*math.sin(pi*k)**.8+sw*.5*math.sin(2*pi*k),1.55))
    part(G,lambda:pipe(G,pts,[RD[0],RD[1],RD[2],RD[3]],lambda t,l,d,i,j,c:RD[3] if l>.45 else RD[2] if l>-.35 else RD[1]))
    for s in(-1,1):part(G,lambda:rect(G,s*17-(s>0)-1,-15,2,3,lambda i,j,w,h:B[4] if i+j==0 else B[3]))
    return G
add('museum','rest',[museum(),museum(gl=0),museum(gl=1),museum(gl=2)],True,None,3)
add('museum','act',[museum(0,0,sag=-1),museum(1,1),museum(2,2,0),museum(1,3,1),museum(-1.6,3,2),museum(-2,3,3),museum(0,3),museum(1.3,3),museum(1,3),museum(-.8,2),museum(-.5,1),museum()])
def plaque():
    G=Grid(15,10,7,5)
    part(G,lambda:rect(G,-5,-3,11,6,lambda i,j,w,h:None if (i in(0,10) and j in(0,5)) else B[4] if j==0 and i<8 or i==0 else B[1] if j==5 else B[2] if i==10 or j==4 else B[3]))
    G.put(-3,-1,B[1]);G.put(3,-1,B[1])
    for i in(-1,0,1):G.put(i,-1,B[1]);G.put(i,1,B[1])
    return G
add('museum','plaque',[plaque()],False,[7,5])
# ---------------------------------------------------------------- 6.2 rope bridge
def plank(G,x,y,a,k=0):
    """one plank, 6 wide 3 thick, its middle at x,y, turned by a"""
    part(G,lambda:turned(G,x,y,a,(-3,-1.5,3,1.5),lambda u,v:W_[4] if v<-.5 and u<1 else W_[3] if v<-.5 or (v<.5 and u<1+k%2) else W_[2] if v<.5 else W_[1]))
def rline(G,P_,r=.8):
    def f(t,l,d,i,j,c):return ROPE[1] if (i+j)%4==0 else ROPE[3] if l>.2 else ROPE[2]
    part(G,lambda:pipe(G,[(x,y,r) for x,y in P_],ROPE,f))
HX=30
def bridge(D,sw=0,rip=None,G=None):
    """60 long, D deep in the middle; sw its sway; rip where a wave of planks is, from -30 to 30. 0,0 is the middle of the line between its ends, where the planks begin"""
    G=G or Grid(74,40,37,14)
    def y(x):
        v=D*(1-(x/HX)**2)+sw*math.sin(pi*(x+HX)/HX)*.9*(1 if D else 0)
        if rip is not None:
            d=(x-rip)/7
            if abs(d)<1:v-=3.6*math.cos(d*pi/2)**2*math.sqrt(max(0,1-(x/HX)**2))
        return v
    top=lambda x:y(x)*.86-7.5+ (abs(x)>24)*0
    N=[-26,-18,-10,-2,6,14,22];N=[-26.25+7.5*k for k in range(8)]
    for x in[-30]+[n+3.75 for n in N[:-1]]+[30]:
        part(G,lambda:line(G,x,top(x),x,y(x),lambda *_:ROPE[2]))
    for k,x in enumerate(N):plank(G,x,y(x),math.atan((y(x+2)-y(x-2))/4),k)
    rline(G,[(x,top(x)) for x in range(-30,31,2)],.9)
    return G
def post():
    G=Grid(14,30,7,20)
    part(G,lambda:rect(G,-2,-12,5,18,lambda i,j,w,h:W_[4] if i==0 else W_[3] if i<3 else W_[2] if i<4 else W_[1]))
    part(G,lambda:rect(G,-3,-14,7,2,lambda i,j,w,h:W_[4] if j==0 and i<5 else W_[3] if i<4 else W_[2]))
    for j in(-9,0):part(G,lambda:rect(G,-3,j,7,3,lambda i,jj,w,h:ROPE[1] if (i+jj)%3==0 else ROPE[3] if i<4 else ROPE[2]))
    return G
add('rope','post',[post()],False,[7,20])
def seg():
    G=Grid(8,16,4,11)
    for lay in(0,1):
        for i in range(-4,4):
            for j,cs in((-8,[ROPE[3],ROPE[2]]),(0,[W_[4] if i<1 else W_[3],W_[3],W_[1]])):
                gap=j==0 and i in(-4,3)
                if lay:
                    for n,c in enumerate(cs):
                        if not gap:G.put(i,j+n,ROPE[1] if j<0 and (i+n)%4==0 else c)
                else:
                    for n in range(-1,len(cs)+1):G.put(i,j+n,OUT)
    for j in range(-6,0):G.put(3,j,ROPE[2]);G.put(2,j,OUT);G.put(-4,j,OUT)
    G.put(3,1,ROPE[1]);return G
add('rope','seg',[seg()],False,[4,11])
for n,D in enumerate((3,8,14)):add('rope','hang%d'%(n+1),[bridge(D,s) for s in(0,1,0,-1)],True,[37,14],5)
add('rope','act',[bridge(8,0,r) for r in(-28,-20,-12,-4,4,12,20,28)],False,[37,14])
def snap(k):
    G=Grid(74,62,37,14)
    if k==0:return bridge(10.5,0,None,G)
    # each half hangs from its own post and swings down; the two middle planks fall free
    for s in(-1,1):
        th=[0,26,44,64,80,98,86,91][k]   # how far down it points, 90 is straight down
        px,py=s*30,0;Q=[];x,y=px,py
        for q in range(3):
            a=rad(min(100,th*(.72+.14*q)+[0,10,9,8,5,0,2,0][k]));dx,dy=-s*math.cos(a)*7.5,math.sin(a)*7.5
            Q.append((x+dx/2,y+dy/2,a));x+=dx;y+=dy
        R_=[(px,py-7.5*.95)]
        for cx,cy,a in Q:
            R_.append((cx-s*math.sin(a)*-6*-1,cy-math.cos(a)*6))
        R_=[(px,py-7)]+[(cx-s*math.cos(a)*3.7+(-s)*-math.sin(a)*6*1,cy+math.sin(a)*3.7-math.cos(a)*6) for cx,cy,a in Q]
        for (cx,cy,a),(rx,ry) in zip(Q,R_[1:]):
            ex,ey=cx-s*math.cos(a)*3.75,cy+math.sin(a)*3.75
            part(G,lambda:line(G,rx,ry,ex,ey,lambda *_:ROPE[2]))
        for n,(cx,cy,a) in enumerate(Q):plank(G,cx,cy,-s*a,n)
        rline(G,R_,.9)
    for s in(-1,1):
        t=k;y=9+.3*t+.95*t*t;x=s*(3.7+t*.9)
        if y<44:plank(G,x,y,rad(s*t*24),0)
    return G
add('rope','snap',[snap(k) for k in range(8)],False,[37,14])
# ---------------------------------------------------------------- 6.3 instant replay
SX,SY=-12,-23   # the screen's upper left cell, 18 by 13
def tv(sh=0,on=0,hop=0):
    """an old television; sh how far the aerial has bent to the side"""
    G=Grid(44,44);o=-hop
    for s in(-1,1):part(G,lambda:poly(G,[(s*9-1.5,-7+o),(s*9+1.5,-7+o),(s*12+1,-1),(s*12-1.5,-1)],lambda i,j,u,v:W_[2] if s<0 else W_[1]))
    for s,x1,y1 in((-1,-9,-33),(1,7,-34)):
        kx,ky=(s*3.4,-29)
        pts=[(s*.8,-25.5+o),(kx+sh*.4,ky+o),(x1+sh*(1.2 if s<0 else 1),y1+o+(2 if s<0 else 0))]
        part(G,lambda:pipe(G,[(x,y,.75) for x,y in pts],[ST[2],ST[3],'#ffffff']))
        part(G,lambda:ell(G,pts[2][0],pts[2][1],1.4,1.4,lambda i,j,u,v,w:RD[3] if u+v<0 else RD[2]))
    part(G,lambda:rect(G,-3,-27+o,6,1,BK[3]))
    def body():
        for j in range(20):
            for i in range(28):
                if (i in(0,27)) and j in(0,19):continue
                G.put(i-14,j-26+o,OR[4] if j==0 and i<20 else OR[3] if j==0 or i==0 else OR[0] if j==19 else OR[1] if i>25 or j==18 else OR[2])
    part(G,body)
    part(G,lambda:rect(G,SX,SY+o,18,13,BK[0]))
    if on:
        for i in(1,2,3):G.put(SX+i,SY+1+o,BK[2])
        G.put(SX+1,SY+2+o,BK[2])
    for y,c in((-22,0),(-17,1)):part(G,lambda:ell(G,10.5,y+.5+o,1.7,1.7,lambda i,j,u,v,w:CR[3] if u+v<0 else CR[1]))
    for j in(-13,-11):
        for i in(9,10,11):G.put(i,j+o,OR[0])
    return G
add('replay','rest',[tv(on=1)],True,None,1)
def scr(f):
    G=Grid(44,44);f(lambda i,j,c:G.put(SX+i,SY+j,c) if 0<=i<18 and 0<=j<13 else None);return G
def scan(k):
    def f(p):
        y=k*2-1
        for i in range(18):
            p(i,y,BK[3]);p(i,y+1,BK[2])
    return scr(f)
add('replay','line',[scan(k) for k in range(7)],True,None,6)
ARR=['....w','..www','wwwww','..www','....w']
def tear(k):
    rnd=random.Random(40+k)
    def f(p):
        for y,h,c in((k*2%15-1,2,'#a8a6c4'),((k*3+6)%15-1,1,'#d2dcea'),((k*5+9)%15-1,1,'#6f6c90')):
            for j in range(h):
                a=rnd.randrange(0,5);b_=rnd.randrange(12,18)
                for i in range(a,b_):
                    if (i*7+k*3+j)%11>1:p(i,y+j,c)
        if k%4<3 and k<12:
            for x0 in(3,10):
                for dj in range(-1,6):
                    for di in range(-1,6):
                        near=any(0<=di+a<5 and 0<=dj+b<5 and ARR[dj+b][di+a]=='w' for a in(-1,0,1) for b in(-1,0,1))
                        if near:p(x0+di,4+dj,BK[0])
                for dj,r in enumerate(ARR):
                    for di,c in enumerate(r):
                        if c=='w':p(x0+di,4+dj,'#ffffff' if dj<3 else '#fff3a0')
    return scr(f)
add('replay','tear',[tear(k) for k in range(14)])
add('replay','act',[tv(s,1,h) for s,h in((-1,0),(3,1),(-3,0),(3,1),(-3,0),(2.5,0),(-2.5,1),(2.5,0),(-2,0),(2,0),(-1.5,0),(1,0),(-.5,0),(0,0))])
# ---------------------------------------------------------------- 6.4 fossil
def crack(D,st):
    """cracks over a stone fruit D across, they come in from the edge at the top and the sides and stop before the face"""
    G=Grid(D+4,D+4,D//2+2,D//2+2);r=D/2-1
    L=[((-38,1),(-30,.86),(-41,.74),(-30,.62),(-36,.5)),((58,1),(66,.88),(57,.76),(64,.66))]
    if st:L+=[((-41,.74),(-54,.7),(-62,.58)),((-30,.86),(-12,.8),(-4,.66),(8,.6)),((57,.76),(42,.72),(34,.58)),((128,1),(120,.88),(131,.78),(122,.7)),((-122,1),(-114,.88),(-125,.76),(-116,.68)),((66,.88),(84,.8),(88,.68)),((-174,1),(-166,.9),(-178,.82))]
    pt=lambda a,q:(math.sin(rad(a))*r*q,-math.cos(rad(a))*r*q)
    cells=set()
    for l in L:
        for (a0,q0),(a1,q1) in zip(l,l[1:]):
            x0,y0=pt(a0,q0);x1,y1=pt(a1,q1);n=max(1,int(max(abs(x1-x0),abs(y1-y0))*2))
            for t in range(n+1):
                x=x0+(x1-x0)*t/n;y=y0+(y1-y0)*t/n;cells.add((math.floor(x),math.floor(y)))
    for x,y in cells:
        if (x+1,y+1) not in cells and D>16:G.put(x+1,y+1,SN[4]) if math.hypot(x+1.5,y+1.5)<r else None
    for x,y in cells:G.put(x,y,OUT)
    return G
for D in(16,30,42,56):add('fossil','crack%d'%D,[crack(D,0),crack(D,1)],False,[D//2+2,D//2+2])
SP=dict(d=SN[1],m=SN[2],l=SN[3],w=SN[4],k=SN[0],g=GR[2],G=GR[1])
def bit(rows):
    G=Grid(15,15,7,7);w=max(map(len,rows));h=len(rows);part(G,lambda:G.px([r.ljust(w,'.') for r in rows],-(w//2),-(h//2),SP));return G
CH=dict(chip1=[['.wll','wlmm','.mdd'],['.wl.','wlmd','lmd.','.d..'],['wl.','lmd','lmd','.d.'],['wlm.','.lmd','..dd']],
 chip2=[['..wll.','.wlllm','wllmmd','.mmdd.'],['.wl..','wllm.','llmmd','.lmd.','..d..'],['.wll.','wllmd','llmmd','.mdd.'],['wll...','lllmm.','.lmmdd','..dd..']],
 chip3=[['...wl..','.wllmm.','wllmmdd','lllmmd.','.mmdd..'],['..wl..','.wllm.','wllmmd','llmmdd','.lmdd.','..dd..'],['.wlll.','wllmmd','lllmmd','.llmdd','..mdd.'],['wll....','lllmm..','.llmmdd','..lmmd.','...dd..']],
 leaf=[['.wlllll..','wlllklkm.','wlklkkmmd','llklkkkmd','llkkmmmmd','llkkkkmmd','lkmmmmmdd','.mmmmmdd.','..mmdd...'],['..wll..','.wlkmm.','wlklkmm','llkkkmd','lklkmkd','llkkkmd','llmkmmd','.mmkmd.','..mdd..'],['..wllll..','.wklkmmm.','wllkkmkmm','lkkkkmkmd','lllmkkkmd','llkkkkkmd','.lmmmmkd.','.mmmmmdd.','..mmmdd..'],['.wlllll..','wlklklkm.','llkkkkmmd','lkkkkkkkd','.lkkkkmmd','.mkmkmkd.','..mmddd..']])
for nm,F_ in CH.items():add('fossil',nm,[bit(r) for r in F_],True,[7,7])
def shine(k):
    """a gold star that opens behind the new fruit, 40 across at its widest"""
    G=Grid(48,48,24,24);R=[6,12,17,20,20,20,20,20][k];wi=[2.2,3,3.4,3.2,2.6,2,1.4,.9][k];in_=[0,0,0,0,7,11,14,17][k];tw=[0,0,0,0,6,10,14,18][k]
    for n in range(8):
        a=n*pi/4+rad(tw);L=R if n%2==0 else R*.72
        if L<=in_:continue
        dx,dy=math.cos(a),math.sin(a)
        def f(dx=dx,dy=dy,L=L):
            for j in range(-22,22):
                for i in range(-22,22):
                    x,y=i+.5,j+.5;q=x*dx+y*dy;m=abs(-x*dy+y*dx)
                    if in_<=q<=L:
                        h=wi*(1-q/L)+.45
                        if m<=h:G.put(i,j,SPK[3] if m<h*.35 and q<L*.6 else SPK[2] if m<h*.7 else SPK[1])
        part(G,f) if k>=4 else None
        if k<4:G._s=getattr(G,'_s',[])+[f]
    if k<4:part(G,lambda:[f() for f in G._s])
    return G
add('fossil','shine',[shine(k) for k in range(8)],False,[24,24])
# ---------------------------------------------------------------- 6.5 off balance
def boulder(a=0,x0=0,d=0):
    """the boulder turned by a degrees; it stays on the ground and moves x0 to the side"""
    G=Grid(84,40)
    KN=[(-28,3),(-26.5,-5),(-19,-10.5),(-7,-12.6),(6,-12.6),(18,-11),(26,-5.5),(28.6,2.5),(25,9),(14,12.2),(-2,12.6),(-16,12),(-25,9)]
    def ins(u,v):
        c=False
        for (x1,y1),(x2,y2) in zip(KN,KN[1:]+KN[:1]):
            if (y1>v)!=(y2>v) and u<(x2-x1)*(v-y1)/(y2-y1)+x1:c=not c
        return c
    ca,sa=math.cos(rad(a)),math.sin(rad(a))
    low=max(u*sa+v*ca for u in range(-32,33) for v in range(-15,16) if ins(u,v))
    cy=-1.5-low+d
    lx,ly=-.5,-.85;ul,vl=lx*ca+ly*sa,-lx*sa+ly*ca   # the light, in the boulder's own cells
    CR_=[((1,-14),(-1,-10),(3,-7),(0,-3),(2,0)),((3,-7),(8,-5),(9,-2)),((-22,2),(-18,4),(-19,7))]
    ck=set()
    for l in CR_:
        for p,q in zip(l,l[1:]):
            n=int(max(abs(q[0]-p[0]),abs(q[1]-p[1]))*3)+1
            for t in range(n+1):ck.add((math.floor(p[0]+(q[0]-p[0])*t/n),math.floor(p[1]+(q[1]-p[1])*t/n)))
    moss=lambda u,v:any((u-a_)**2/(r*r)+(v-b_)**2/(q*q)<=1 for a_,b_,r,q in((-15,-13,9,4.6),(-21,-8,4,4),(-9,-11,3,4.5),(20,-10.5,7,3.6),(23,-6,3,3.6),(14,-11.5,3,3)))
    def f(u,v):
        if not ins(u,v):return None
        c=(math.floor(u),math.floor(v))
        if moss(u,v):
            return GR[3] if not ins(u+ul*2.2,v+vl*2.2) else GR[2] if moss(u-.5,v+1.3) and moss(u,v+1) else GR[2]
        if c in ck:return OUT
        if (c[0]-1,c[1]-1) in ck:return SN[3]
        # flat planes: the top, the front, the two flanks
        e=v+.18*abs(u)*(1 if (math.floor(u/7)%2) else .8)
        return SN[4] if v<-9.5 and u<4 else SN[3] if e<-3.5 and u<14 or u<-22 and v<3 else SN[2] if e<6 and u<19 or u<-12 and v<9 else SN[1]
    part(G,lambda:turned(G,x0,cy,rad(a),(-32,-15,32,15),f))
    return G if d or G.img().getbbox()[3]==40 else boulder(a,x0,1)
add('offb','rest',[boulder()],True,None,1)
add('offb','left',[boulder(-2,-1),boulder(-5,-2.5),boulder(-8,-4),boulder(-6,-3)])
add('offb','right',[boulder(2,1),boulder(5,2.5),boulder(8,4),boulder(6,3)])
def pebbles(k):
    G=Grid(96,26)
    for s in(-1,1):
        for x,vx,vy,r in((30,2.2,4.4,1.9),(33,1.2,5.6,1.4),(28,.7,3.2,1.2)):
            y=min(0,-vy*(k+.6)+1.05*(k+.6)**2)-1-r;X=s*(x+vx*(k+.6))
            part(G,lambda:ell(G,X,y,r,r*.9,lambda i,j,u,v,w:SN[4] if u+v<-.3 else SN[3] if u+v<.6 else SN[1]))
    return G
add('offb','pebbles',[pebbles(k) for k in range(5)])
def level(n):
    """n 0 to 6, where the bubble is"""
    G=Grid(32,12,16,11)
    part(G,lambda:rect(G,-14,-8,28,7,lambda i,j,w,h:None if i in(0,27) and j in(0,6) else B[4] if j==0 and i<20 or i==0 else B[1] if j==6 else B[2] if i==27 or j==5 else B[3]))
    part(G,lambda:rect(G,-10,-6,20,3,lambda i,j,w,h:GR[4] if j==0 else GR[3]))
    for x in(-4,3):
        for j in(-6,-5,-4):G.put(x,j,GR[1])
    x=-8+n*2.33;x=round(x)
    for i,j,c in((0,-6,'#ffffff'),(1,-6,'#ffffff'),(-1,-5,'#ffffff'),(0,-5,'#f4ffe0'),(1,-5,'#f4ffe0'),(2,-5,'#f4ffe0'),(0,-4,'#f4ffe0'),(1,-4,'#f4ffe0')):G.put(x+i,j,c)
    return G
add('offb','level',[level(n) for n in range(7)],False,[16,10],1)
# ---------------------------------------------------------------- 6.6 all you can eat
FRU=dict(c=(RD,3),s=([RD[1],'#ff5a6e','#ff8fa3','#ffd0d8'],3),g=(PL,3),y=([B[1],B[2],B[3],B[4]],3),o=([OR[0],OR[1],OR[2],OR[3]],3))
#   the heap, each fruit by kind, place on the plate and size; a stage adds its own to the ones before
HEAP=[[('g',-5,3.2),('y',0,3.4),('c',5,3)],[('o',-9.2,2.8),('g',8.8,2.8),],[('c',-2.6,3.1,1),('s',3,3.2,1)],[('y',-7.2,2.9,1),('o',7.2,2.8,1)],[('g',-.2,3.2,2),('s',-5,2.8,2)],[('c',4.6,2.8,2),('y',1.6,2.8,3)]]
HEAP_=[f for s_ in HEAP for f in s_];PX=-7;PY=-11.5
def fruit_(G,k,x,y,r,sq=0):
    R,_=FRU[k];rx,ry=r*(1+sq*.22),r*(1-sq*.26)
    part(G,lambda:ell(G,x,y,rx,ry,lambda i,j,u,v,w:R[3] if u+v<-.72 else R[2] if u+v<.5 else R[1]))
    G.put(x-r*.45,y-r*.5,'#ffffff')
    # the leaf, just inside the line at the top
    j=math.floor(y-ry-2);i=math.floor(x+(.4 if k in'cs' else 0))
    while G.get(i,j)!=OUT or G.get(i,j+1)==OUT:j+=1
    if k!='g':G.put(i,j+1,GR[3] if k in'cs' else GR[2])
def warmer(G,fl=0):
    for s in(-1,1):part(G,lambda:poly(G,[(PX+s*9-1,-9),(PX+s*9+1,-9),(PX+s*11+1,-1),(PX+s*11-1,-1)],lambda i,j,u,v:B[3] if s<0 else B[2]))
    part(G,lambda:rect(G,PX-3,-3,6,2,lambda i,j,w,h:ST[3] if i<2 and j==0 else ST[2] if i<4 else ST[1]))
    part(G,lambda:G.px([['.o.','.y.','oyo'],['o..','.y.','oyo']][fl],PX-2,-6,dict(o=SPK[0],y=SPK[1])))
    part(G,lambda:rect(G,PX-10,-9,20,1,lambda i,j,w,h:B[4] if i<8 else B[3]))
def plate(G):
    part(G,lambda:poly(G,[(PX-13,-12),(PX+13,-12),(PX+10,-10),(PX-10,-10)],lambda i,j,u,v:'#ffffff' if j==-12 and i<PX+4 else '#e6eef8' if i<PX+5 else '#b9c6dc'))
def dome(G,x,y,a=0):
    """the silver dome, x,y the middle of its rim, a its tilt"""
    def f(u,v):
        h=-v
        if h<0 or h>13:return None
        if h<1.6:return ('#ffffff' if u<-4 else ST[3] if u<4 else ST[2]) if abs(u)<=12 else None
        if h<11:
            w=11*math.sqrt(max(0,1-((h-1.6)/9.6)**2))
            if abs(u)>w:return None
            t=u/11+(h-4)*-.02
            return '#ffffff' if -.72<t<-.45 and h>3 else ST[3] if t<.15 else ST[2] if t<.62 else ST[1]
        return B[4] if abs(u)<=1.5 and u<0 else B[3] if abs(u)<=1.5 else None
    part(G,lambda:turned(G,x,y,rad(a),(-12.5,-13.5,12.5,.5),f))
def buffet(n,sq=0,drop=None,d=(6.8,-13,80),hide=0,lean=0,fl=0):
    """n stages of heap; sq how far it is pressed; drop: the new fruit, their height over their place, squash; d the dome's place and tilt"""
    G=Grid(64,52)
    beside=d[2]!=0
    if beside:dome(G,*d)
    warmer(G,fl)
    if not hide:
        # the new fruit lie in the heap where they belong, only higher while they fall
        L=[(f,0,None) for s_ in HEAP[:n] for f in s_];D=[]
        for n_,f in enumerate(drop[0] if drop else ()):(D if drop[1]>4 else L).append((f,drop[1]+(n_*4 if drop[1]>4 else n_*.3),drop[2]))
        row=lambda f:f[3] if len(f)>3 else 0
        for f,h,z in sorted(L,key=lambda q:(-row(q[0]),HEAP_.index(q[0])))+D:
            x,y=PX+f[1]*(1+sq*.07)-(h*.22 if f[1]>6 and h>4 else 0)+lean*row(f),PY-f[2]*.55-row(f)*4.3*(1-sq*.14)+sq*.5-h
            if h>4:y=max(y,-35.5+f[2]*.2);x-=h*.3*(n>=5 and f[1]<4)
            fruit_(G,f[0],x,y,f[2],(sq if sq>0 else sq*.6) if z is None else z)
        plate(G)
    else:plate(G)
    if not beside:dome(G,*d)
    # a leaf or a pressed side that broke through the line: close it
    for (x,y),c in list(G.c.items()):
        if c!=OUT and any((x+p,y+q) not in G.c for p,q in((1,0),(-1,0),(0,1),(0,-1))):G.c[x,y]=OUT
    return G
add('ayce','stage',[buffet(n) for n in range(7)],False,None,1)
BN_=[(0,16,0),(0,7,0),(.9,1,1.2),(1.2,.6,1.3),(-.7,2.6,-.8),(.5,0,.5),(-.25,.4,-.25),(0,0,0)]
for n in range(1,7):
    L=HEAP[n-1];add('ayce','act%d'%n,[buffet(n-1 if k<7 else n,q,None if k==7 else (L,h*(.62 if n>4 else .8 if n>2 else 1) if h>4 else h,z),lean=[0,0,0,0,1,-1,.6,0][k]) for k,(q,h,z) in enumerate(BN_)])
add('ayce','done',[buffet(6,0,None,(8,-20,52)),buffet(6,0,None,(5,-25,24)),buffet(6,.4,None,(PX,-25.5,0)),buffet(6,1.3,None,(PX,-16.5,0)),buffet(6,0,None,(PX,-11.2,0),1),buffet(6,0,None,(PX,-12,0),1)])
