"""The close-ups, working: Lou's flush and Bev's seed tray, sideways (270x144) and upright (161x306), 12 spare cells every side.
Every function gives a whole-size picture; export.py keeps what differs from the plain one, or what is drawn at all"""
from close import *
import places
from bev import chick as chick_
# ---- Lou. C: the middle of the bowl, the seat, the china, the water, the head's zoom, the chain's x, the glove's y
# arm: the near sleeve and the far one (drawn mirrored about mid), where the sleeve ends, half its width there, the hand's size. pl: how far the chain comes down, half and whole
LC={0:dict(wh=(270,144),c=(98,95),seat=(84,42),z=(1.5,-2,-65),web=(36,112),chain=168,gy=17,pl=(6,12),rolls=[(202,62),(222,62),(242,62)],sp=(1.4,-16,-34),
      arm=dict(near=[(66,45),(52,45.6),(38,49.4),(27,57),(22,65),(21.4,71,1),(46,71,1),(48,65),(56,58),(67,54)],far=[(62,36),(50,38.6),(38,47),(27,57),(22,65),(21.4,71,1),(46,71,1),(48,65),(56,58),(67,54)],end=(33.6,68),w=12,k=1.14,mid=98,dai=[(50,51),(33,60)],fold=[[(44,56),(40,62)],[(31,66),(38,67.4)]])),
    1:dict(wh=(161,306),c=(80,154),seat=(65,33),z=(1.45,-17,-6),web=(22,205),chain=139,gy=78,pl=(7,14),rolls=[(60,203),(80,203),(100,203)],sp=(1.25,0,-77),
      arm=dict(near=[(46,97.4),(36,100),(26,105.6),(19,114),(16.4,124),(17.4,131,1),(37.6,131,1),(39.6,122),(44,113),(49,106)],far=[(43,92),(35,96.4),(26,105.6),(19,114),(16.4,124),(17.4,131,1),(37.6,131,1),(39.6,122),(44,113),(49,106)],end=(27.4,128),w=10,k=1,mid=80.5,dai=[(36,105),(25,118)],fold=[[(30,112),(27,119)],[(25,125),(31,127)]]))}
def sc(u,x): return x*LC[u]['seat'][0]/84
def water(u,ph=0,a=None):
    """the water, going round: ph 0 to 5, a third of a turn in all"""
    C=LC[u];w_,h_=C['wh'];a=a or Art(w_,h_);cx,cy=C['c'];yy,xx=np.mgrid[0:h_,0:w_];U=['#123c6c','#1c62a0','#2f92cc','#6cc6e6','#c8f2fa'];RX,RY=sc(u,58),sc(u,25)
    w=a.ell(cx,cy+3,RX,RY);a.part(w,U[1],ol=U[0]);X=(xx+.5-cx)/RX;Y=(yy+.5-cy-3)/RY;R=np.sqrt(X*X+Y*Y);TH=np.arctan2(Y,X);q=(TH/(2*math.pi)*3+1.5*np.log(R+.08)*1.7-ph/6)%1
    for lo,hi,c in((0,.34,U[2]),(.1,.2,U[3])): a.g[w&(q>lo)&(q<hi)&(R>.16)]=c
    a.g[w&(q>.13)&(q<.17)&(R>.3)&((xx//5+yy//3)%3!=0)]=U[4]
    a.part(a.ell(cx,cy+4,sc(u,9.6),sc(u,4.8)),'#08142c',[(a.ell(cx,cy+5,sc(u,7),sc(u,3)),'#02060f')],ol=U[0]);return a
ZN=[(62,116),(69,109),(75,103)]          # the gold, in degrees, 0 is to the right, 90 the front: shorter every pull. At the front, clear of both her hands
def zone(u,z,hit=0):
    """hit 1: caught it, white hot. hit -1: missed, gone dull"""
    C=LC[u];w_,h_=C['wh'];a=Art(w_,h_);cx,cy=C['c'];yy,xx=np.mgrid[0:h_,0:w_];RX,RY=sc(u,58),sc(u,25);X=(xx+.5-cx)/RX;Y=(yy+.5-cy-3)/RY;R=np.sqrt(X*X+Y*Y);d=np.degrees(np.arctan2(Y,X))
    w=a.ell(cx,cy+3,RX,RY);ch=a.ell(cx,cy,sc(u,66),sc(u,31.4))&~w;dd=(d>ZN[z][0])&(d<ZN[z][1]);g=((R>.58)&w|ch)&dd;P=[['#c8860f','#f2bd2c','#ffe680','#fffbd8'],['#ffe680','#fffbd8','#ffffff','#ffffff'],['#5c5a78','#77768e','#9a98aa','#b4b2c0']][hit];a.g[g]=P[0];a.g[g&(R>.66)]=P[1];a.g[g&(R>.7)&(R<.8)]=P[2];a.g[g&ch]=P[2];a.g[g&grow(~g)]=P[2] if hit else '#ffe680';e=grow(g)&~g&((R<1)|ch);a.g[e]='#0e2c54';return a
def pip(u,ang):
    """the pointer: where the middle of its point is, on the china. On the gold is a good pull, off it is a miss"""
    cx,cy=LC[u]['c'];t=math.radians(ang);return cx+math.cos(t)*sc(u,61.5),cy+2+math.sin(t)*sc(u,27.6)
def pin():
    """9x9, its middle at 4, 4: a red bead with a white heart"""
    a=Art(9,9);a.part(a.ell(4.5,4.5,3.4,3.4),'#e0362e',[(a.ell(3.6,3.6,1.9,1.9),'#ff9a78')]);a.put('#ffffff',(3,3),(4,3),(3,4));return a
def place(u,ang,r=.72):
    """where the thing is on its way round: the middle of its foot"""
    cx,cy=LC[u]['c'];t=math.radians(ang);return cx+math.cos(t)*sc(u,58)*r,cy+3+math.sin(t)*sc(u,25)*r
def foam(k):
    """the ring of white round whatever floats, 30x10, its middle at 15, 5"""
    a=Art(30,10)
    for t in range(0,360,9):
        if (t//9+k)%5==0: continue
        x,y=15+math.cos(math.radians(t))*12,5+math.sin(math.radians(t))*3.4
        if math.sin(math.radians(t))>-.35: a.put('#ffffff' if (t//9+k)%2 else '#c8f2fa',(int(x),int(y)),(int(x+1),int(y)))
    return a
def hole(k):
    """it opens up and swallows: 64x26, its middle at 32, 13"""
    a=Art(64,26);r=[14,22,27,12][k];a.part(a.ell(32,13,r,r*.44),'#08142c',[(a.ell(32,14,r*.8,r*.32),'#02060f')],ol='#c8f2fa')
    for t in range(0,360,14):
        x,y=32+math.cos(math.radians(t+k*9))*(r+2.4),13+math.sin(math.radians(t+k*9))*(r+2.4)*.44;a.put('#ffffff',(int(x),int(y)))
    return a
def spout(k):
    """up it comes again: 40x50, its foot at 20, 46"""
    a=Art(40,50);h=[16,34,24][k];U=['#123c6c','#1c62a0','#2f92cc','#6cc6e6','#c8f2fa'];a.part([(13,47,1),(15,46-h*.6),(12,46-h,1),(20,42-h),(28,46-h,1),(25,46-h*.6),(27,47,1)],U[2],[([(12,48,1),(14,46-h*.6),(11,44-h,1),(18,42-h,1),(18,48,1)],U[3]),([(23,48,1),(23,44-h,1),(30,44-h,1),(28,48,1)],U[1])],ol=U[0]);a.line([(17,44),(16.6,46-h*.5),(17,48-h)],U[4])
    for x,y in(((8,30),(31,26)),((6,16),(33,12),(9,6),(30,24)),((5,26),(34,22),(8,38),(32,36)))[k]: a.part(a.ell(x,y,1.8,2),U[3],[(a.ell(x-.6,y-.6,.9,.9),U[4])],ol=U[0])
    return a
def seat_arm(a,u,far):
    """her arm down to the seat: the sleeve out of the collar, its cuff (the glove's on the far side), the wrist. seat_hand is on the end of it"""
    K=lou.K;A_=LC[u]['arm'];P=A_['far' if far else 'near'];x1,y1=A_['end'];X=(lambda P:[(A_['mid']*2-p[0],p[1])+tuple(p[2:]) for p in P]) if far else (lambda P:P);top,bot=P[0][1],y1+3
    w=A_['w'];x0=x1-w;x2=x1+w
    if not far: s=a.part(P,K[2],[([(P[0][0]+2,top-2,1),(P[1][0],top+1),(P[2][0],P[2][1]),(x0-4,P[3][1]),(x0-4,bot,1),(x0+w*.5,bot,1),(x0+w*.7,P[3][1]+5),(P[2][0]+5,P[2][1]+6),(P[0][0]-2,top+5,1)],K[3]),([(P[0][0]+4,top+7,1),(P[2][0]+17,P[2][1]+6),(x2-4,P[3][1]+7),(x2-5,bot,1),(x2+5,bot,1),(x2+9,P[3][1]+4,1),(P[0][0]+6,P[2][1]+2,1)],K[1])])
    else: s=a.part(X(P),K[1],[(X([(P[0][0]+7,top-2,1),(P[1][0],top+1),(P[1][0]+2,top+10),(P[0][0]+3,top+12,1)]),K[2]),(X([(x0-4,bot,1),(x0-4,P[3][1]-4,1),(x0+5,P[2][1]-2,1),(x0+6,P[3][1]+4),(x0+7,bot,1)]),K[0])])
    for q in X(A_['dai']): lou.daisy(a,*q[:2],s)
    for q in A_['fold']: lou.strokes(a,s,K[0 if far else 1],X(q))
def seat_hand(a,u,far):
    """wrist, cuff, the back of the hand on the wood, four fingers over the edge of it into the bowl"""
    A_=LC[u]['arm'];x1,y1=A_['end'];F=lou.F;Y=lou.Y;K=lou.K;c=(F[1],F[2],F[3],F[4]) if not far else (Y[1],Y[2],Y[3],Y[3]);li,da=(c[2],c[0]) if not far else (c[0],c[2]);f=A_['k']
    X=lambda P:[((A_['mid']*2-(x1+(p[0]-27.4)*f)) if far else x1+(p[0]-27.4)*f,y1+(p[1]-128)*f)+tuple(p[2:]) for p in P]
    a.part(X([(19.6,129,1),(20,134),(18.6,139),(21,144),(28,146),(37,144.6),(41,140.6),(39,136),(35.6,133.6),(35.4,129,1)]),c[1],[(X([(17,128,1),(25,128,1),(25,136),(22.6,146,1),(16,146,1)]),li),(X([(33.4,128,1),(44,128,1),(44,147,1),(34,147,1),(36.4,140)]),da)])
    for q in((21.4,142.6,20.6,151),(27.6,144,28.4,153.4),(33.4,143,34.8,151.8),(38.4,140.4,43,146.4)): p=X([q[:2],q[2:]]);lou.toe(a,*p[0],*p[1],r=2.7*f,C=c[:3],hi=c[3] if not far else None)
    if not far: a.part(X([(15.4,128.4,1),(26,129.4),(38.6,128.4,1),(39,133.6,1),(26,135),(15.2,133.6,1)]),K[3],[(X([(25,127,1),(41,127,1),(41,137,1),(25,137,1)]),K[2]),(X([(34,127,1),(41,127,1),(41,137,1),(34,137,1)]),K[1])])
    else: a.part(X([(14.6,127,1),(26,128.4),(39.4,127,1),(38.6,134,1),(26,135.6),(15.6,134,1)]),Y[3],[(X([(27,126,1),(12,126,1),(12,137,1),(27,137,1)]),Y[2]),(X([(20,126,1),(12,126,1),(12,137,1),(20,137,1)]),Y[1])])
def lou_base(u,m='rest',e='rest',pull=0,sp=0,ring=1):
    """she leans on the seat with both hands, as the others lean on their edge. The chain hangs beside her and goes by itself. pull: how far down it is"""
    C=LC[u];w_,h_=C['wh'];a=Art(w_,h_);a.g[:]=T_[0]
    for r in range(0,h_//10+1):
        for c in range(-1,w_//10+1): a.part(box(c*10+1+(0 if r%2 else 5),r*10+1,c*10+10+(0 if r%2 else 5),r*10+10),T_[1] if (r*3+c*5)%7 else T_[2],ol=None)
    top=43 if not u else 100;a.part(box(0,0,w_,top),'#170f28',[(box(0,top-7,w_,top),'#21183a')],ol=None);K=lou.K;cx,cy=C['c'];x=C['chain']
    if not u: a.part(box(186,48,270,144),'#21183a',[(box(186,48,188,144),'#3a2c58')],ol=L)
    else: a.part(box(-2,193,163,308),'#21183a',[(box(-2,193,163,195),'#3a2c58')],ol=L)
    a.zoom(*C['z']);lou.body(a);a.zoom();seat_arm(a,u,0);seat_arm(a,u,1)
    a.zoom(*C['z']);lou.head(a,rot=1,down=1 if e=='rest' else 0,m=m,e=e);a.zoom()
    # seat, hinges, china
    sx,sy=C['seat'];k=sx/84;a.part(a.ell(cx,cy+3*k,sx+2,sy+2),'#1a1228',ol=None)
    s=a.part(a.ell(cx,cy,sx,sy),lou.B[2],[(a.ell(cx-3*k,cy-3*k,81*k,39*k),lou.B[3]),(a.ell(cx-k,cy-k,78*k,37.6*k),lou.B[2]),(a.ell(cx+4*k,cy+3*k,80*k,39*k)&~a.ell(cx,cy,78*k,37.6*k),lou.B[1])])
    for i,(r1,r2) in enumerate(((75,36.6),(71,34.4))):
        for t0,t1 in((20,64),(110,150)): a.line([(cx+math.cos(math.radians(t))*r1*k,cy+math.sin(math.radians(t))*r2*k) for t in range(t0+i*7,t1-i*5,6)],lou.B[1],on=s)
    for q in(-28,28): X=cx+q*k;y=cy-42*k;a.part(box(X-5*k,y,X+5*k,y+6),'#8a94a8',[(box(X-5*k,y,X+5*k,y+2),'#d4dce4')])
    A=['#7c88ac','#b4c4dc','#dfeaf2','#ffffff'];a.part(a.ell(cx,cy,66*k,31.4*k),A[1],[(a.ell(cx,cy+3.2*k,65*k,29.6*k),A[2]),(a.ell(cx,cy+5.6*k,62*k,26.8*k),A[3]),(a.ell(cx,cy+2.4*k,60.4*k,26.6*k),A[0])])
    water(u,0,a)
    seat_hand(a,u,0);seat_hand(a,u,1)
    # the chain, its wooden pull at the end
    gy=C['gy']+pull
    for y in range(-1+pull%4-4,gy,4): a.stamp_raw(x-1,y,[".ll.","l..d","l..d",".dd."] if ((y-pull)//4)%2 else ["....",".ld.",".ld.","...."],{'l':'#d4dce4','d':'#8a94a8'})
    a.part(box(x-2.6,gy-3,x+2.6,gy+1),'#8a94a8',[(box(x-2.6,gy-3,x,gy+1),'#d4dce4')]);a.part([(x-3,gy+1,1),(x+3,gy+1,1),(x+4.6,gy+13),(x+3,gy+17,1),(x-3,gy+17,1),(x-4.6,gy+13)],'#c8362e',[(box(x-7,gy,x-1.8,gy+20),'#ee7650'),(box(x+1.8,gy,x+7,gy+20),'#8a1a24')])
    for q in C['rolls']: loo(a,*q,0)
    if not u: speech(a,190,72,63,35)
    else: speech(a,25,216,111,38)
    a.zoom(*C['sp'])
    lou.spider(a,*C['web'],*SP[sp])
    a.zoom();return a
def hands(u):
    """her two hands alone: they go over the water, which moves, and over the thing in it"""
    a=Art(*LC[u]['wh']);seat_hand(a,u,0);seat_hand(a,u,1);return a
SP=[(0,0),(0,1),(1,0),(2,0),(-1,0)]
def frame2(a,u):
    """the gold edge"""
    h,w=a.g.shape
    for d,c in((0,bev.G[1]),(1,bev.G[2]),(2,L)):
        k=c if d!=1 else bev.G[1];a.g[12+d,12+d:w-12-d]=c;a.g[h-13-d,12+d:w-12-d]=k;a.g[12+d:h-12-d,12+d]=c;a.g[12+d:h-12-d,w-13-d]=k
def roll(): a=Art(17,16);loo(a,8,7,1);return a
# ---- Bev
def pockets(u): return [(18+i%5*47,50+i//5*32) for i in range(10)] if not u else [(18+i%2*64,107+i//2*26) for i in range(10)]
PK=lambda u:dict(w=45,h=30,fruit=(11,9),lv=(32,9.4),minus=(2,17),plus=(29,17),add=(22.6,23)) if not u else dict(w=60,h=24,fruit=(10,12),lv=(35,6.6),minus=(20,12),plus=(44,12),add=(39,17.6))
def key(plus,st):
    """a + or a - to tap, 16x14 with its edge. st: 0 up, 1 pressed, 2 nothing to do"""
    a=Art(16,14);c=GREY if st==2 else GREEN if plus else ('#8a2a2a','#d8524a','#ff9478');d=1 if st==1 else 0
    if d: a.part(box(1,2,15,13),c[1],[(box(1,2,15,3.5),c[0])])
    else: button(a,1,1,14,12,c)
    i='#ffffff' if st!=2 else '#d8d4e0';a.g[6+d:8+d,5:11]=i
    if plus: a.g[4+d:10+d,7:9]=i
    return a
def seed():
    a=Art(9,10);a.part([(4.5,1,1),(7.4,4.4),(6.8,8),(4.5,9),(2.2,8),(1.6,4.4)],'#a86c38',[([(0,0,1),(4,0,1),(3.6,5),(4,10,1),(0,10,1)],'#dca460'),([(6,0,1),(9,0,1),(9,10,1),(5.6,10,1),(6.4,5)],'#6c3c24')]);a.put('#fff2c8',(3,3));return a
def sprout(k):
    """a level going in: 11x14, its foot at the bottom. 0 a seed in a hole, 1 a hook, 2 two leaves, 3 two leaves and a shine"""
    a=Art(11,14);D='#1e1214';GN=['#2c7a30','#58b848','#a0e070']
    a.part(a.ell(5.5,12,4.4,1.7),'#54342a' if k else '#120a0e',ol=D)
    if k==0: a.part(a.ell(5.5,10.6,1.7,2),'#dca460',ol=D)
    if k==1: a.line([(5,11),(5,8),(6,7)],GN[2]);a.line([(6,11),(6,8.4)],GN[0])
    if k>=2:
        a.line([(5,11),(5,6)],GN[1]);a.part([(5,6.6,1),(1.4,5),(1,1.6,1),(4,2.6)],GN[1],[([(0,0,1),(4,1,1),(2,5,1)],GN[2])],ol=D);a.part([(5.8,6.6,1),(9.6,5),(10,1.6,1),(7,2.6)],GN[1],[([(8,4,1),(11,1,1),(11,7,1),(6,8,1)],GN[0])],ol=D)
    if k==3: a.put('#ffffff',(1,0),(9,0),(5,1),(0,7),(10,8))
    return a
BC={0:dict(wh=(270,144),z=(1.35,16,-66),g=[(34,36),(176,36)],ck=(59,26),seeds=(70,38)),1:dict(wh=(161,306),z=(1.18,0,-4),g=[(32,92),(130,92)],ck=(112,78),seeds=(42,94))}
TA={0:[[(74,52),(62,34),(46,20),(34,16)],[(134,52),(148,34),(164,20),(176,16)]],1:[[(44,86),(34,70),(27,66),(28,76)],[(112,82),(122,70),(132,66),(133,76)]]}
def tray_arm(a,u,far,tap):
    """her arm to the edge of the tray: the feathered sleeve out of the coat, over the elbow, down to the wrist. The hand (grip) is on the end of it"""
    P=TA[u][far];s=-1 if far else 1;R=[15,14,12,10] if not u else [13,12.4,11.4,10];k=2 if not far else 1
    a.part(tube(a,P,R),bev.Q[k],ol=bev.Q[0]);q=path(P,R,8);N_=len(q)
    for j in range(1,N_,3):
        x,y,r=q[j];x1,y1,_=q[min(N_-1,j+1)];x0,y0,_=q[max(0,j-1)];l=math.hypot(x1-x0,y1-y0) or 1;dx,dy=(x1-x0)/l,(y1-y0)/l
        for w in(-.7,0,.7): bev.lock(a,x-dy*r*w,y+dx*r*w+2,12,-4*s*(1 if dy<.5 else .3),5,(3 if (w<=0)==(s>0) else 2) if not far else (2 if w else 1))
def bev_base(u,m='rest',e='rest',ck=None,tap=0):
    V=places.V;C=BC[u];w_,h_=C['wh'];a=Art(w_,h_);a.g[:]=V[1]
    if not u:
        a.part([(120,-2,1),(214,-2,1),(224,60,1),(110,60,1)],V[2],ol=None);a.part([(146,-2,1),(196,-2,1),(204,60,1),(138,60,1)],V[3],ol=None)
        for q in((16,36,40,-80),(262,8,34,150),(132,52,30,-70)): places.fan(a,*q,(V[2],V[3],V[1]))
    else:
        a.part([(60,-2,1),(150,-2,1),(160,120,1),(50,120,1)],V[2],ol=None);a.part([(96,-2,1),(140,-2,1),(150,120,1),(86,120,1)],V[3],ol=None)
        for q in((14,24,40,-60),(152,12,36,150),(150,78,26,-70)): places.fan(a,*q,(V[2],V[3],V[1]))
    a.zoom(*C['z']);bev.coat(a);a.zoom();tray_arm(a,u,0,tap);tray_arm(a,u,1,0);a.zoom(*C['z']);bev.neck(a);bev.bib(a);bev.wattles(a);bev.head(a,m=m,e=e);a.zoom()
    if ck is not None:
        b=Art(w_,h_);b.zoom(.8,C['ck'][0]*.2,C['ck'][1]*.2);chick_(b,C['ck'][0],C['ck'][1]+ck[1],ck[0]);b.zoom();over(a,b)
    y0=41 if not u else 97;a.part([(13 if not u else 5,y0,1),(w_-13 if not u else w_-5,y0,1),(w_-10 if not u else w_-2,h_+2,1),(10 if not u else 2,h_+2,1)],WD[2],[(box(8,y0-1,w_-8,y0+2.6),WD[4]),(box(8,y0+2.6,14.6,h_+4),WD[3]),(box(w_-15,y0+4.6,w_-8,h_+4),WD[1])])
    P=PK(u)
    for i,(x,y) in enumerate(pockets(u)):
        w,h=P['w'],P['h'];a.part(box(x,y,x+w,y+h),'#3a2420',[(box(x,y,x+w,y+2),'#1e1214'),(box(x,y+h-2.4,x+w,y+h),'#54342a')],ol=WD[0])
        for k in range(9): a.put('#5c3c30',(int(x+3+(k*13+i*7)%(w-5)),int(y+3+(k*7+i*5)%(h-6))));a.put('#24161a',(int(x+4+(k*11+i*3)%(w-7)),int(y+4+(k*9+i*4)%(h-7))))
    if not u: a.line([(13,113.5),(257,113.5)],WD[0],smooth=False)
    (x,y),(X,Y)=C['g'];grip(a,x,y-tap);grip(a,X,Y,-1)
    if not u: speech(a,195,17,58,18);speech(a,18,115,160,13)
    else: speech(a,17,241,127,26)
    return a
if __name__=='__main__':
    import sys
    R='/home/user/ref/';k=4
    for u in(0,1):
        a=lou_base(u);over(a,zone(u,0));x,y=place(u,-62);over(a,icon('pest'),int(x-12),int(y-17));over(a,foam(0),int(x-15),int(y));frame2(a,u);img(a,k).save(R+'cl%d.png'%u)
        b=bev_base(u,ck=('left',0));P=PK(u)
        for i,(x,y) in enumerate(pockets(u)): over(b,key(0,2 if i%3 else 0),x+P['minus'][0]-1,y+P['minus'][1]-1);over(b,key(1,0),x+P['plus'][0]-1,y+P['plus'][1]-1);over(b,sprout(i%4),x+22,y+P['h']-15)
        for i in range(6): over(b,seed(),BC[u]['seeds'][0]+i*9,BC[u]['seeds'][1])
        frame2(b,u);im=img(b,k)
        for i,(x,y) in enumerate(pockets(u)): fruit(im,i+1,x+P['fruit'][0],y+P['fruit'][1],14,k,0)
        im.save(R+'cb%d.png'%u)
    S=Image.new('RGB',(1000,240),'#5a4a60');x=4
    for g in(hole(0),hole(1),hole(2),spout(0),spout(1),spout(2),roll(),key(1,0),key(1,1),key(1,2),key(0,0),key(0,1),seed(),foam(1)): S.paste(img(g,3),(x,4));x+=g.w*3+4
    S.save(R+'sp.png')
