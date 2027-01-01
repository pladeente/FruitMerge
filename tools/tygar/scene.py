"""The street: the far shot under the lamp, and the wall behind him once we are close. Sideways 270x144, upright 161x306, 12 spare cells every side, and PAD more at the sides and at the top and bottom: a phone's browser or a PC shows more than the 246x120 or 137x282 it is laid out on"""
from tygar import *
import random,mapspr as MS
N=['#120e24','#1a1534','#251d46','#332858','#46366a']            # the night, walls in the dark
Y=['#5a4056','#86604e','#b8894e','#e4bc62','#fff0a8']            # where the lamp reaches
IR=['#0f1420','#1f2a3a','#34465a','#54708a']                      # iron
FEET=([148,126],[94,234])                                          # the soles of his shoes
LX=([128,25],[74,122])                                            # the lamp's glass, its middle
PAD=([24,36],[42,24])                                            # goes to the game as W.s.pad, W.u.pad
def band(a,m,c): a.g[m]=c
def light(a,cx,top,floor,w0,w1,mp,one=0):
    """the cone of the lamp: every colour under it goes one step up by mp, a checker along its two edges"""
    y,x=np.mgrid[0:a.h,0:a.w];q=np.clip((y-top)/(floor-top),0,1);r=w0+(w1-w0)*q;d=np.abs(x+.5-cx)-r;d=np.where(one&(x<cx),-9,d);in_=(y>=top)&(y<=floor)&((d<=-1.5)|((d<=1.5)&((x+y)%2==0)))
    for yy,xx in zip(*np.nonzero(in_)):
        c=a.g[yy,xx]
        if c in mp: a.g[yy,xx]=mp[c]
def pool(a,cx,cy,rx,ry,mp):
    y,x=np.mgrid[0:a.h,0:a.w];e=((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2;in_=(e<=.86)|((e<=1.1)&((x+y)%2==0))
    for yy,xx in zip(*np.nonzero(in_)):
        c=a.g[yy,xx]
        if c in mp: a.g[yy,xx]=mp[c]
def lamp(a,cx,cy,floor,lit=1):
    """an old iron street lamp: cx, cy the middle of the glass"""
    P=lambda q:[(cx+p[0],cy+p[1])+tuple(p[2:]) for p in q]
    a.part([(cx-1.6,cy+8,1),(cx+1.6,cy+8,1),(cx+2,floor-14,1),(cx-2,floor-14,1)],IR[2],[([(cx+.4,cy,1),(cx+4,cy,1),(cx+4,floor,1),(cx+.4,floor,1)],IR[1]),([(cx-3,cy,1),(cx-1,cy,1),(cx-1,floor,1),(cx-3,floor,1)],IR[3])])
    a.part([(cx-9,cy+16,1),(cx+9,cy+16,1),(cx+9,cy+18,1),(cx-9,cy+18,1)],IR[2],[([(cx,cy+15,1),(cx+10,cy+15,1),(cx+10,cy+19,1),(cx,cy+19,1)],IR[1])]);
    for s in(-1,1): a.part(a.ell(cx+s*9.4,cy+17,1.5,1.5),IR[3] if s<0 else IR[1])
    for y,w in((cy+22,3.4),(floor-38,3)): a.part([(cx-w,y,1),(cx+w,y,1),(cx+w,y+2.4,1),(cx-w,y+2.4,1)],IR[2],[([(cx-w,y,1),(cx-.6,y,1),(cx-.6,y+3,1),(cx-w,y+3,1)],IR[3])])
    a.part([(cx-3,floor-14,1),(cx+3,floor-14,1),(cx+4,floor-5,1),(cx+6,floor-3,1),(cx+6,floor+1,1),(cx-6,floor+1,1),(cx-6,floor-3,1),(cx-4,floor-5,1)],IR[2],[([(cx+1,floor-15,1),(cx+8,floor-15,1),(cx+8,floor+2,1),(cx+1,floor+2,1)],IR[1]),([(cx-7,floor-15,1),(cx-2,floor-15,1),(cx-3,floor+2,1),(cx-7,floor+2,1)],IR[3])])
    g=a.part(P([(-4,8,1),(4,8,1),(6.6,-5,1),(-6.6,-5,1)]),'#fff0a8' if lit else '#2b3448',[(P([(2,9,1),(8,9,1),(8,-6,1),(4,-6,1)]),'#ffd76a' if lit else '#222a3c'),(P([(-7,-6,1),(-4,-6,1),(-2.6,9,1),(-7,9,1)]),'#ffffff' if lit else '#3b4a62')]);a.line(P([(0,-5),(0,8)]),IR[1],on=g,smooth=False)
    if lit: a.part(P([(-1.6,5,1),(-1.6,0),(0,-3,1),(1.8,0),(1.6,5,1)]),'#ffffff',[(P([(-3,3.4,1),(3,3.4,1),(3,6,1),(-3,6,1)]),'#ffb84a')],ol=None)
    a.part(P([(-8.4,-5,1),(8.4,-5,1),(5,-10,1),(1.4,-12,1),(-1.4,-12,1),(-5,-10,1)]),IR[2],[(P([(-9,-4,1),(-2,-13,1),(-1,-4,1)]),IR[3]),(P([(3,-13,1),(10,-4,1),(3,-4,1)]),IR[1])]);a.part(a.ell(cx,cy-13.6,1.7,1.9),IR[2],[(a.ell(cx-.6,cy-14,.8,.8),IR[3])])
def bricks(a,m,x0,y0,w,h,c,c2,c3,seed=1):
    """courses of brick: mortar c, brick c2, a lighter one here and there c3"""
    R_=random.Random(seed);a.g[m]=c
    y,x=np.nonzero(m)
    for r in range(y.min(),y.max()+1,h):
        o=(r//h%2)*(w//2)
        for q in range(int(x.min())-w-(x.min()%w)+o,x.max()+1,w):
            b=np.zeros_like(m);b[r:r+h-1,max(0,q):max(0,q+w-1)]=1;a.g[b&m]=c3 if R_.random()<.16 else c2
def far(up=0,lit=1):
    l,t0=PAD[up];a=Art(161+2*l,306+2*t0) if up else Art(270+2*l,144+2*t0);w,h=a.w,a.h;fx,fy=FEET[up][0]+l,FEET[up][1]+t0;lx,ly=LX[up][0]+l,LX[up][1]+t0;pv=fy-14;R_=random.Random(4)
    a.g[:,:]=N[1];a.g[:max(0,pv-(150 if up else 92))]=N[0]
    # sky, stars, moon
    for _ in range(78 if up else 58):
        x,y=R_.randrange(w),R_.randrange(6,int(pv-78));a.put(N[4] if R_.random()<.7 else '#a89cc4',(x,y))
    mx,my=(122+l,62+t0) if up else (240+l,17+t0);a.part(a.ell(mx,my,9.4,9.4),'#d8d0e4',[(a.ell(mx+3,my+2,9,9),'#a89cc4'),(a.ell(mx-3,my-2,2,1.6),'#a89cc4'),(a.ell(mx+2,my+3,2.4,2),'#8676b2'),(a.ell(mx-4,my+4,1.4,1.2),'#a89cc4')],ol=None)
    # a terrace of shut shops
    X=[-64,-6,48,104,166,222,280,340] if not up else [-72,-14,40,102,170,232];T_=[86,82,90,76,88,80,92] if not up else [90,84,96,80,88];X=[x+l for x in X]      # the first and the last only where the screen is wider
    for i,(x0,x1) in enumerate(zip(X,X[1:]),-1):
        t=pv-T_[i+1];a.part([(x0,t+6,1),(x1,t+6,1),(x1,t-2,1),(x0+4,t-2,1)],N[3],[([(x0,t+3,1),(x1,t+3,1),(x1,t+7,1),(x0,t+7,1)],N[2])],ol=N[0])
        c=x0+(12 if i%2 else 34);a.part([(c,t-12,1),(c+11,t-12,1),(c+11,t-2,1),(c,t-2,1)],N[2],[([(c-1,t-13,1),(c+12,t-13,1),(c+12,t-10,1),(c-1,t-10,1)],N[3])],ol=N[0])
        for q in(2,7): a.part([(c+q,t-15,1),(c+q+2.4,t-15,1),(c+q+2.4,t-12,1),(c+q,t-12,1)],N[3],ol=N[0])
        m=a.mask([(x0+.5,t+7,1),(x1-.5,t+7,1),(x1-.5,pv,1),(x0+.5,pv,1)]);bricks(a,m,x0,t,8,4,N[1],N[2],N[3],i+3);a.line([(x0,t+6),(x0,pv)],N[0],smooth=False)
        W_=x1-x0
        for k,wx in enumerate((x0+9,x1-23)):
            on=(i,k) in((1,0),(3,1)) if not up else (i,k) in((0,1),(2,0));a.part([(wx,t+14,1),(wx+13,t+14,1),(wx+13,t+30,1),(wx,t+30,1)],'#c8860f' if on else N[1],[([(wx,t+14,1),(wx+13,t+14,1),(wx+13,t+17,1),(wx,t+17,1)],'#8c4a1c' if on else N[0]),([(wx+1,t+18,1),(wx+4,t+18,1),(wx+4,t+30,1),(wx+1,t+30,1)],'#f2bd2c' if on else N[2])],ol=N[0]);a.line([(wx+6,t+14),(wx+6,t+29)],N[0],smooth=False);a.line([(wx,t+22),(wx+12,t+22)],N[0],smooth=False)
            a.part([(wx-1.6,t+31,1),(wx+14.6,t+31,1),(wx+14.6,t+33,1),(wx-1.6,t+33,1)],N[3],ol=N[0])
        # the shop: a sign board, a striped awning rolled out, a shutter
        s=t+38;a.part([(x0+3,s,1),(x1-4,s,1),(x1-4,s+6,1),(x0+3,s+6,1)],[ '#3c1830','#1d3a48','#3a2a5c','#3c1830','#1d3a48'][i%5],[([(x0+3,s,1),(x1-4,s,1),(x1-4,s+1.4,1),(x0+3,s+1.4,1)],N[4])],ol=N[0])
        m=a.part([(x0+6,s+8,1),(x1-7,s+8,1),(x1-7,pv,1),(x0+6,pv,1)],N[2],ol=N[0])
        for y in range(int(s+10),pv,3): a.line([(x0+6,y),(x1-7,y)],N[1],on=m,smooth=False)
        for j in range(int(W_-8)//6+1):
            q=x0+4+j*6;a.part([(q,s+7,1),(min(q+6,x1-4),s+7,1),(min(q+6,x1-4)-.5,s+14),(min(q+3,x1-5),s+16),(q+.5,s+14)],[N[4],['#6a2440','#24565c','#7a4a30','#6a2440','#24565c'][i%5]][j%2],ol=None)
        a.line([(x0+4,s+6.5),(x1-4,s+6.5)],N[0],smooth=False)
    # crates and a bin left out for the morning
    def crate(x,y,f):
        a.part([(x,y-9,1),(x+17,y-9,1),(x+16,y,1),(x+1,y,1)],'#4a3040',[([(x,y-5,1),(x+17,y-5,1),(x+17,y-3.6,1),(x,y-3.6,1)],N[1]),([(x-1,y-10,1),(x+18,y-10,1),(x+18,y-7.6,1),(x-1,y-7.6,1)],'#6a4850')],ol=N[0])
        for i in range(4): a.part(a.ell(x+3+i*3.7,y-10.4,2.3,2.2),f[0],[(a.ell(x+2.4+i*3.7,y-11,1,1),f[1])],ol=N[0]) if f else None
        a.line([(x,y-9),(x+17,y-9)],N[0],smooth=False)
    q=(18+l,pv+4) if up else (62+l,pv+4);crate(q[0],q[1],None);crate(q[0]+2,q[1]-10,('#8c3a14','#d8641a'));q=(134+l,pv+3) if up else (212+l,pv+3);crate(q[0],q[1],('#5a1a34','#98263a'))
    # pavement, kerb, cobbles that run to us
    m=a.part([(-3,pv,1),(w+3,pv,1),(w+3,fy+5,1),(-3,fy+5,1)],N[3],[([(-3,pv,1),(w+3,pv,1),(w+3,pv+2,1),(-3,pv+2,1)],N[1])],ol=None)
    for i in range(-6,20): a.line([(lx+(i-6)*22,pv+2),(lx+(i-6)*27,fy+5)],N[2],on=m,smooth=False)
    a.line([(-3,pv+8),(w+3,pv+8)],N[2],on=m,smooth=False)
    a.part([(-3,fy+5,1),(w+3,fy+5,1),(w+3,fy+9,1),(-3,fy+9,1)],N[2],[([(-3,fy+5,1),(w+3,fy+5,1),(w+3,fy+6,1),(-3,fy+6,1)],N[4])],ol=N[0])
    y=fy+10;k=0
    a.g[fy+10:]=N[0]
    while y<h:
        ch=4 if y<fy+22 else 5 if y<fy+44 else 6;cw=int(ch*2.4)
        for x in range(-cw+(k%2)*(cw//2),w+cw,cw): a.part([(x+1,y+.6),(x+cw/2,y),(x+cw-1,y+.6),(x+cw-1,y+ch-1.4),(x+1,y+ch-1.4)],N[2],[([(x,y,1),(x+cw*.6,y,1),(x+cw*.4,y+1.3,1),(x,y+1.6,1)],N[3])],ol=None)
        y+=ch;k+=1
    if lit:
        W1={N[0]:'#2a1c34',N[1]:'#33244a',N[2]:'#4c3660',N[3]:'#664a6c',N[4]:'#8c6c78','#6a2440':'#8c3448','#24565c':'#3c787a','#7a4a30':'#a86c3c','#4a3040':'#6a4848','#6a4850':'#94685c'}
        G1={N[0]:'#4a3040',N[1]:'#6a4850',N[2]:Y[1],N[3]:Y[2],N[4]:Y[3]}
        light(a,lx,ly+8,pv-1,4,38,W1);pool(a,lx+4,fy+1,58,13,G1)
        for q,(rx,ry) in enumerate(((22,22),(14,14))):
            y,x=np.mgrid[0:h,0:w];e=((x+.5-lx)/rx)**2+((y+.5-ly)/ry)**2;z=(e<=1)&((x+y)%2==0 if q==0 else (x+y)%2==0)
            for yy,xx in zip(*np.nonzero(z)):
                c=a.g[yy,xx];a.g[yy,xx]={**W1,**{v:'#c99a5c' if q else v for v in W1.values()}}.get(c,c)
    lamp(a,lx,ly,fy-3,lit)
    return a
def near(up=0):
    """the wall behind him when he talks: bricks, the lamp post at his back, its light from above"""
    l,t0=PAD[up];a=Art(161+2*l,306+2*t0) if up else Art(270+2*l,144+2*t0);w,h=a.w,a.h;px=(22 if up else 24)+l
    m=np.ones((h,w),bool);bricks(a,m,0,0,18,8,N[0],N[1],N[2],8)
    B1={N[0]:'#1c1430',N[1]:'#2a2046',N[2]:'#362a54'};B2={'#1c1430':'#2a1c38','#2a2046':'#40304e','#362a54':'#50405c'};B3={'#2a1c38':'#40283e','#40304e':'#5e4654','#50405c':'#74585e'}
    ly=(44 if up else -26)+t0;cx=px+4;y0=ly if up else -4;h0=h-t0      # the cone keeps its slope above and below what is laid out
    for q,mp in enumerate((B1,B2,B3)):
        w0,w1=[34,20,10][q],[150,104,66][q] if up else [190,130,80][q];k=(w1-w0)/(h0-ly);light(a,cx,y0,h,w0+k*(y0-ly),w0+k*(h-ly),mp,not up)
    # the post, big
    for x0,x1,c in((px-4,px+6,IR[1]),(px-3,px+1,IR[2]),(px-3,px-1.6,IR[3])): a.part([(x0,ly+20 if up else -3,1),(x1,ly+20 if up else -3,1),(x1,h+3,1),(x0,h+3,1)],c,ol=L if x0==px-4 else None)
    if up:
        a.zoom(2,px+1-2*20,ly-2*20);lamp(a,20,20,400,1);a.zoom()
        y_,x_=np.mgrid[0:h,0:w];e=((x_+.5-px-1)/38)**2+((y_+.5-ly)/38)**2;z=(e<=1)&((x_+y_)%2==0)
        for yy,xx in zip(*np.nonzero(z)):
            c=a.g[yy,xx]
            if c in B3.values() or c in B2.values() or c in B1.values() or c in N: a.g[yy,xx]='#8c6858' if e[yy,xx]<.5 else '#5e4654'
    else: a.part([(px-7,t0+30,1),(px+9,t0+30,1),(px+9,t0+36,1),(px-7,t0+36,1)],IR[2],[([(px-8,t0+29,1),(px-2,t0+29,1),(px-2,t0+37,1),(px-8,t0+37,1)],IR[3]),([(px+4,t0+29,1),(px+10,t0+29,1),(px+10,t0+37,1),(px+4,t0+37,1)],IR[1])])
    return a
BILL=([208,92],[112,70])                                           # where it hangs: W.s.bill, W.u.bill
def bill():
    """an old bill on the wall, half torn, no words that matter. Its own picture: on a taller screen it goes down with his speech box"""
    a=Art(31,35);x=y=1
    a.part([(x,y,1),(x+27,y+1,1),(x+26,y+22,1),(x+20,y+26,1),(x+15,y+22,1),(x+9,y+30,1),(x+1,y+31,1)],'#8c7480',[([(x+18,y,1),(x+30,y,1),(x+30,y+32,1),(x+16,y+32,1)],'#6e5a6c')],ol=N[0])
    for i,l in enumerate((18,14,16)): a.line([(x+4,y+5+i*5),(x+4+l,y+5.6+i*5)],'#4c3a50',smooth=False)
    return a
# ---- the small one: head to foot, 68x86, his soles on row 82, the lamp post behind his shoulder at x 10
# his head in letters: at this size every cell counts
HEAD=["........LLLLLLLLLLLLLL........",
"......LLRRRRDDDDDDDDddL.......",
"......LRrRRDDLLLLLDDdddL......",
"......LRRRRDDDDDDDDDdddL......",
"......LooLooLOOLOOLOqLqL......",
"..LLLLLooLooLOOLOOLOqLqLLLLL..",
".LrrrrrLLLLLLLLLLLLLLLLddddL..",
"..LRrrrrrrrrrRRRDDDDDddddLL...",
"...LLLRRRRRRRDDDDDDddddLL.....",
"......LLLLLLLLLLLLLLLLLLLL....",
".....LbbbbbbbbbbbbbbbbbbbbL...",
".....LbbvbbvvbbbbvvvvbbbbvvL..",
".....LubuubUUuuuuUUUUUUUUUvvL.",
".....LubuubUUuuuUUUkUUUUkUUvL.",
".....LubuUULUUUUUUUUUUUUccccL.",
".....LuuUULmLcccccccccccccCCL.",
".....LuuUULmtLLcccccccCCCCeL..",
".....LcvcccLmttLLLLLLLLLLLLL..",
"......LcvccLmmttmttmttmttmL...",
"......LccvccLmmtmmtmmtmmtmL...",
".......LcccccLmxtxxtxxtxmL....",
"........LCccccLLLLLLLLLLCL....",
".........LeCCCcccccCCCCeL.....",
"..........LLLeeeeeeeeLLL......"]
def wee(k=0,face='dark'):
    """k: 0 the coin on his thumb, 1 going up, 2 at the top, 3 coming down, 4 in his fist"""
    a=Art(54,68);y,x=np.mgrid[0:68,0:54];e=((x+.5-27)/20)**2+((y+.5-64.4)/2.4)**2;a.g[(e<=.75)|((e<=1.1)&((x+y)%2==0))]='#4a3040'
    a.zoom(.78,1,0);a.k=1;a.tf=lambda X,Y:(X-(82-Y)*.075,Y)      # he leans on the post. Drawn at 78 in 100, the outline still one cell
    # tail
    a.part([(24,58,1),(19,63),(13.6,66.6),(9.6,66,1),(9,70,1),(15,72),(22,69),(28,62,1)],F[2],[([(24,57,1),(18,62),(10,65,1),(10,67,1),(18,65.6),(27,60,1)],F[3]),([(9,69,1),(16,70.4),(23,67,1),(24,72,1),(10,74,1)],F[1])])
    t=a.part([(12,66,1),(10,61),(6,56),(1.6,52.6,1),(3,60),(5.4,66.4,1),(4.6,72),(5.6,79,1),(9,75),(12,70,1)],F[2],[([(1,51,1),(7,56),(11.4,62),(12.6,66,1),(10,66,1),(7,60)],F[3]),([(4,69,1),(13,69,1),(8,80,1),(4,80,1)],F[1])])
    for q in([(9.6,57.6,1),(11.4,60,1),(5,60,1),(4.6,58.6,1)],[(12.4,64,1),(12.4,66.4,1),(5.6,66,1),(5.4,64.4,1)],[(12,70,1),(11,72.6,1),(5,72.4,1),(5,71,1)]): a.part(q,ST,ol=None,cut=~t)
    a.part([(18.4,64,1),(20.6,62,1),(22.4,66.6,1),(20.4,69,1)],ST,ol=None);a.part([(14,66.6,1),(16,65.6,1),(17,69.6,1),(15,71,1)],ST,ol=None)
    # legs: the near one straight, the far one crossed over it on its toe
    m=a.part([(25,60,1),(33.6,60,1),(32,70),(31,78,1),(25,78,1),(25.4,70)],S[2],[([(25,60,1),(27.4,60,1),(27.4,78,1),(24,78,1)],S[3]),([(31,60,1),(35,60,1),(33,78,1),(29.6,78,1)],S[1])])
    a.part([(24.6,77.4,1),(31.4,77.4,1),(33,79.4,1),(37.4,80.6,1),(37.6,82.4,1),(24.4,82.4,1)],W[1],[([(24,77,1),(32,77,1),(32,80.4,1),(24,80.4,1)],'#dcdae2'),([(24,77,1),(27,77,1),(27,80.4,1),(24,80.4,1)],'#f6f6f0'),([(33,79.4,1),(36,80.4,1),(33,81,1)],W[3])]);a.put(L,(29,79))
    m=a.part([(30,60,1),(38.6,60,1),(39,68),(41.4,76.6,1),(36,78.6,1),(32.6,70)],S[2],[([(30,60,1),(32.6,60,1),(35,70),(38,78,1),(35,79,1),(31,70)],S[3]),([(36.4,60,1),(40,60,1),(43,77,1),(40,78,1),(37,69)],S[1])])
    a.part([(35.6,77.6,1),(41.6,75.6,1),(43.4,77.4,1),(46.6,80.6,1),(46,82.4,1),(43,81.6,1),(37,80.4,1)],W[1],[([(35,77.6,1),(42,75,1),(42.6,78.4,1),(36.4,80.4,1)],'#f6f6f0'),([(44,78,1),(46,80.4,1),(43.6,80,1)],W[3])])
    # far arm behind the coat's edge
    u=1.4 if k in(0,4) else 0
    n=limb(a,39,46,46.6,55,3.6,3.2);a.part(n,S[1],[(limb(a,38.6,44.6,46,53,2.2,1.6),S[2])]);n=limb(a,46.8,55,49.6,46+u,3.2,2.7);a.part(n,S[2],[(limb(a,48.2,56,51,46+u,2.4,2),S[1])])
    # coat
    b=a.part([(16.4,45),(20,42),(27,40.6),(37,41.4),(41.4,45),(41.6,54),(40.6,65.6,1),(22.4,65.6,1),(20.4,55)],S[2],[([(15,42,1),(22,40,1),(23,52),(25,66,1),(21,66,1)],S[3]),([(37,41,1),(43,42,1),(43,66,1),(37,66,1),(38.4,54)],S[1])])
    for q in([(24,46),(26,64)],[(37,47),(37,64)]): a.line(q,S[4] if q[0][0]<30 else S[1],on=b,smooth=False)
    a.part([(25,41,1),(37,41,1),(32.6,54,1),(31,54,1)],K[1],[([(25,41,1),(29,41,1),(31,54,1)],K[2])]);t=a.part([(30,43,1),(33.4,43,1),(33,51,1),(31.6,53,1),(30.4,51,1)],O[2],[([(29,42,1),(31.4,42,1),(31.4,54,1),(29,54,1)],O[3])],ol=None)
    for q in((31,45),(33,47),(31,49),(32,51)): a.put(L,(int(q[0]),int(q[1])))
    a.part([(23.4,42.6,1),(26,43.4,1),(31.4,55,1),(28,54,1),(22.6,49,1)],S[3],[([(23,42,1),(26,43,1),(31.6,55,1),(30,55,1),(24.6,46,1)],S[4])]);a.part([(38.4,42.6,1),(36,43.4,1),(32.6,55,1),(35.4,54,1),(40,49,1)],S[2],[([(38,42,1),(36,43,1),(32.6,55,1),(34,54,1)],S[3])])
    a.line([(32,55),(32,65)],L,on=b,smooth=False);a.put(G[2],(29,58),(34,58),(29,62),(34,62));a.part([(36.6,50,1),(39.6,49.6,1),(39.4,51.6,1),(36.6,51.6,1)],O[2],ol=None)
    # near arm: the elbow out, the hand in his pocket
    n=limb(a,13.6,54.6,21.6,60.6,3,2.7);a.part(n,S[2],[(limb(a,13.4,53.4,21,59,1.8,1.4),S[3])]);n=limb(a,19,46,13.4,54.6,3.8,3.1);a.part(n,S[3],[(limb(a,17.4,45.4,12,54,1.7,1.2),S[4]),(limb(a,21.6,48,16,56.4,1.2,1.2),S[2])]);a.line([(20.6,57.6),(24.4,63)],K[2]);a.line([(21.6,57.4),(25.4,62.6)],L)
    # the hand with the coin
    X,Y=(int(round(v)) for v in a.at(46.4,38.4+u));P_={'L':L,'u':F[3],'U':F[2],'v':F[1],'G':G[2],'c':B[3],'C':B[2],'e':B[1],'a':G[4],'g':G[3],'Y':G[1]}
    fist=["..LLLL..",".LuUUvL.","LLLUUvL.","LuUGUvL.","LLLUvvL.",".LLLLL.."];palm=["LLLLLL..","LcLcLcL.","LcLcLcL.",".LccccL.",".LcCCeL.","..LLLL.."]
    if k==1: fist=[".....LL.",".LLLLuL.","LuuUUUL."]+fist[3:]
    a.stamp_raw(X-1,Y,palm if k in(2,3) else fist,P_)
    if k<4: a.stamp_raw(X+[0,2,1,2][k],[Y-5,12,2,10][k],[[".LLLL.","LaggGL","LgGGYL","LGGYYL",".LLLL."],[".LL.","LagL","LgGL","LGYL",".LL."],[".LLLL.","LaaggL","LGGGYL",".LLLL."],[".LL.","LagL","LgGL","LGYL",".LL."]][k],P_)
    # head
    f=a.part([(20.6,15,1),(21,10),(17.4,3.6,1),(24,4.6),(30.4,8.6),(35,15,1)],F[2],[([(16,3,1),(24,4),(31,8.4),(35,14,1),(31,13),(24,8)],F[3]),([(16.6,3,1),(20.6,8),(23,15,1),(20,16,1)],F[1])]);a.part([(27.4,6.6,1),(29.4,8,1),(26,10.4),(22,10.6,1),(22,9.4,1),(25.4,9)],ST,ol=None,cut=~f);a.part([(31,10,1),(33,12.4,1),(28,13.6),(22.6,13.6,1),(22.6,12.4,1),(27,12.4)],ST,ol=None,cut=~f)
    a.stamp_raw(4,10,HEAD,{**MS.MP,'x':'#c8404e'})
    if face=='lit': a.stamp_raw(15,20,["bbiwb...biwb"],{'b':ST,'i':'#7fd8d4','w':'#ffffff'});a.stamp_raw(15,21,["bLiiL...LiiL"],{'b':ST,'L':L,'i':'#2c7c8c'})
    if face=='mad': a.stamp_raw(15,19,['LLb.....LL','bLLL...LLL','bbiw...wib'],{'b':ST,'L':L,'i':'#ffe680','w':'#fff6dc'})
    a.tf=None;a.zoom(.78,1,0);a.k=1
    # the case at his feet
    c=a.part([(50,69,1),(65,69,1),(65,82.4,1),(50,82.4,1)],W[2],[([(49,68,1),(66,68,1),(66,70.4,1),(49,70.4,1)],W[3]),([(60,70.4,1),(66,70.4,1),(66,83,1),(61,83,1)],W[1])]);a.part([(54,68.8,1),(54.6,66.6,1),(60.4,66.6,1),(61,68.8,1),(59.4,68.8,1),(59,68,1),(56,68,1),(55.6,68.8,1)],W[2],ol=L);a.line([(50,73.4),(65,73.4)],L,on=c,smooth=False)
    a.put(G[2],(53,73),(54,73),(61,73),(62,73),(51,69),(50,70),(63,69),(64,70));a.put(G[3],(50,69),(64,69));a.put(G[0],(53,74),(54,74),(61,74),(62,74))
    return a
WEE={'wee0':(0,'dark'),'wee1':(1,'dark'),'wee2':(2,'dark'),'wee3':(3,'dark'),'wee4':(4,'dark'),'wee_look':(4,'lit'),'wee_mad':(4,'mad')}
def rain():
    """64x64, tiles both ways: moved down and left by the code"""
    a=Art(64,64);R_=random.Random(5)
    for i in range(26):
        x,y,n=R_.randrange(64),R_.randrange(64),R_.choice((3,4,6));c=['#54708a','#54708a','#8198c6'][i%3]
        for k in range(n): a.g[(y+k)%64,(x-k//3)%64]=c
    return a
def compose(up,k='wee0',lit=1):
    a=far(up,lit);s_=wee(*WEE[k]).g;x,y=FEET[up][0]+PAD[up][0]-26,FEET[up][1]+PAD[up][1]-64;m=s_!=None;a.g[y:y+68,x:x+54][m]=s_[m];return a
if __name__=='__main__':
    import sys
    if len(sys.argv)>1:
        S_=Image.new('RGB',(6*54*6,68*6));
        for i,k in enumerate(WEE): S_.paste(img(wee(*WEE[k]),6,'#86604e'),(i*54*6,0))
        S_.save('wee.png')
    img(compose(0),5).save('fs.png');img(compose(1,'wee2'),4).save('fu.png')
