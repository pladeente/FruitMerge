"""What the player sees of batch 11: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch11 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(happy='Happy Hour',auction='Auction House',platter='Fruit Platter',ctop='Topsy Turvy',ashes2='From the Ashes',rgiant='Red Giant')
OPEN={('ashes2','wave'),('ashes2','ash'),('rgiant','burst'),('rgiant','after'),('auction','sold')}|{('happy','hour%d'%n) for n in(1,2,3)}|{('ashes2',k) for k in('flakes','rest2','dim2','dim1')}
AIR={('ashes2','wave'),('ashes2','ash'),('ashes2','flakes'),('ashes2','flyR'),('ashes2','flyL'),('platter','fill')}|{('platter','act%d'%n) for n in(1,2,3,4)}
HALVES=dict(happy=['tpunch','tbrz','tiki'],auction=['rainy','lchange','antique'],platter=['picker','zest','cider','pit'],ctop=['corch','cake'],ashes2=['net','phoenix'],rgiant=['timer','nova']);NEAR=dict(auction=['smash'])
CL=(0,0,0,0)
hop=lambda t,t0:[3,4,3,1][int(t-t0)] if 0<=t-t0<4 else 0
def merge(p,t,t0,l,x,fl,top=60):
    """two of size l become one of l+1 at step t0"""
    if t<t0:
        p.fruit(l,x,fl-AR[l]/2)
        if t>=t0-7:p.fruit(l,x,min(fl-AR[l]*1.45,top+1.9*(t-t0+7)**2))
    else:p.fruit(l+1,x,fl-AR[l+1]/2-hop(t,t0))
def fall(p,l,x,y1,t,t0,y0=62):
    if t>=t0:p.fruit(l,x,min(y1,y0+1.9*(t-t0)**2))
# ---- happy hour: two pineapples fill the glass, the sign lights, then three drops are two for one
def g_ha():
    F=[];W,H=150,196;fl=H-6;D=(44,58,72)
    for t in range(98):
        p=Pic(W,H);p.floor(54,4,146);p.floor(fl)
        n=sum(t>=q+7 for q in D);q=('stage',0) if t<12 else ('stage',1) if t<26 else ('hour3',t) if n==0 else ('hour2',t) if n==1 else ('hour1',t) if n==2 else ('stage',0)
        p.part('happy',q[0],q[1]%8 if q[0]!='stage' else q[1],75,53)
        for x,a in((28,12),(78,26)):
            if t<a:p.fruit(7,x,fl-22);p.fruit(7,x,min(fl-64,66+1.9*max(0,t-a+8)**2)) if t>=a-8 else 0
            else:p.fruit(8,x,fl-AR[8]/2-hop(t,a))
        for l,X,y,d in((1,(45,62),fl-42,D[0]),(2,(113,134),fl-10,D[1]),(0,(118,130),fl-24,D[2])):
            for x in X:fall(p,l,x,y,t,d)
        F.append(p.im)
    return F
# ---- auction house: the hammer bangs, the lot is sold, and its price goes to the next merge
def g_au():
    F=[];W,H=130,184;fl=H-6
    for t in range(84):
        p=Pic(W,H);p.floor(52,10,120);p.floor(fl)
        q=('act',t-10) if 10<=t<22 else ('sold',t-26) if 26<=t<38 else ('act',t-58) if 58<=t<70 else ('rest',0)
        p.part('auction',q[0],q[1],65,51);merge(p,t,48,4,64,fl);p.fruit(3,22,fl-12);p.fruit(5,108,fl-17);F.append(p.im)
    return F
# ---- fruit platter: each family that merges fills its place. All four, and the stand turns once
def g_pl():
    F=[];W,H=130,184;fl=H-6;T=(8,24,40,56);X=(16,46,80,112);LV=(1,2,3,3)
    for t in range(96):
        p=Pic(W,H);p.floor(52,10,120);p.floor(fl)
        if 70<=t<82:p.part('platter','turn',t-70,65,51)
        else:
            p.part('platter','rest',0,65,51)
            for n,q in enumerate(T):
                if q<=t<q+8:p.part('platter','act%d'%(n+1),t-q,65,51)
                elif t>=q+8:p.part('platter','fill',n,65,51)
        for q,x,l in zip(T,X,LV):merge(p,t,q,l,x,fl)
        F.append(p.im)
    return F
# ---- topsy turvy: the 5th strawberry falls apart into three cherries as the next drop lands
def g_ct():
    F=[];W,H=130,184;fl=H-6
    for t in range(84):
        p=Pic(W,H);p.floor(52,10,120);p.floor(fl)
        q=('act',t-34) if 34<=t<48 else ('rest',(t//3)%4)
        p.part('ctop',q[0],q[1],65,51)
        if t<12:p.fruit(0,40,fl-6);p.fruit(0,40,min(fl-17,62+1.9*max(0,t-5)**2)) if t>=5 else 0
        elif t<34:p.fruit(1,40,fl-8-hop(t,12))
        else:
            k=t-34
            for n,x1 in enumerate((28,40,53)):p.fruit(0,40+(x1-40)*min(1,k/6),fl-6-(9*math.sin(pi*min(1,k/6))*(1 if n!=1 else 1.3)))
        fall(p,3,84,fl-12,t,27);p.fruit(5,110,fl-17);F.append(p.im)
    return F
# ---- from the ashes: the pile is over the line. The phoenix flies across, fire falls behind it, and the statue has lost some of its glow. The second time it comes from the right
def g_as():
    F=[];W,H=210,226;fl=H-6;ry=54;L,R=40,170;line=fl-112
    PI=[(6,60,fl-19),(5,96,fl-17),(6,133,fl-19),(3,158,fl-12),(4,77,fl-47),(5,114,fl-50),(3,148,fl-46),(3,54,fl-49)]
    UP=[(4,90,fl-77),(3,62,fl-73),(4,128,fl-80),(3,152,fl-71),(3,108,fl-99),(3,76,fl-97),(2,142,fl-102),(2,94,fl-118)]
    def land(x,K=()):
        # the ash lies on top of the fruit it falls on, so no face is covered
        return min([(cy-math.sqrt(max(0,(AR[l]/2)**2-(x-cx)**2)),cx,cy-AR[l]/2+3) for l,cx,cy in PI+list(K) if abs(x-cx)<AR[l]/2]+[(fl,x,fl)])[1:]
    A,B,C_=12,58,100;V=11
    def over(Y,l):return Y-AR[l]/2<line+6
    for t in range(150):
        p=Pic(W,H);p.floor(ry,L-4,R+4);p.floor(fl,L-4,R+4)
        for x in(L-3,R+1):p.im.paste((230,180,142,255),(x,ry+3,x+2,fl))
        for x in range(L+2,R,6):p.im.paste((230,57,70,255),(x,line,x+3,line+1))
        st=('rest2',t//2%4) if t<A else ('dim2',t-A) if t<A+12 else ('rest1',t//2%4) if t<C_ else ('dim1',t-C_) if t<C_+12 else ('rest0',0)
        p.part('ashes2',st[0],st[1],105,ry-1)
        for l,x,Y in PI:p.fruit(l,x,Y)
        late=[]
        for n,(l,x,Y) in enumerate(UP):
            b0=A+2+(x+50)/V;d1=b0+max(0,(Y-88)/7.5)
            e0=C_+2+(W+50-x)/V;d2=e0+max(0,(Y-88)/7.5)
            g=B+n*3;y2=min(Y,62+1.9*max(0,t-g)**2)
            def burn(d,lo):
                k=t-d;ax,lo=lo;yy=min(lo-4,Y+.9*k*k)
                if yy<lo-5:late.append(('flakes',int(k)%4,x,yy))
                elif k<22:late.append(('ash',int(k)//2%4,ax,lo))
            if t<d1:p.fruit(l,x,Y)
            elif t<g:burn(d1,land(x))
            elif t<d2 or not over(Y,l):p.fruit(l,x,y2)
            else:burn(d2,land(x,[u for u in UP if not over(u[2],u[0])]))
        for k,i,x,y in late:p.part('ashes2',k,i,round(x),round(y))
        # fire falls where the bird has passed, in strips five cells wide
        for t0,sd,stop in((A+2,1,fl-62),(C_+2,-1,line+12)):
            if t0<=t<t0+50:
                f=P['ashes2','wave']['f'][t%8]
                for q in range(26):
                    x=L+q*5;tp=t0+((x+50) if sd>0 else (W+50-x))/V;y=88+(t-tp)*7.5
                    if t>=tp and y<stop:p.im.alpha_composite(f.crop((q*5,0,q*5+5,20)),(x,round(y)-18))
                bx=(-50+(t-t0)*V) if sd>0 else (W+50-(t-t0)*V)
                if -75<bx<W+75:p.part('ashes2','flyR' if sd>0 else 'flyL',(t-t0)%8,round(bx),84)
        F.append(p.im)
    return F
# ---- red giant: pressed, every pair merges at once. Each merge swells it until it bursts
def g_rg():
    F=[];W,H=150,186;fl=H-6;T=(10,22,34,46);X=(20,54,92,130);LV=(1,2,3,2)
    for t in range(112):
        p=Pic(W,H);p.floor(54,14,136);p.floor(fl)
        n=sum(t>=q for q in T)
        q=('size%d'%(n+1),(t//2)%4) if t<62 else ('burst',t-62) if t<78 else ('after',(t//2)%4) if t<90 else ('ember',t-90) if t<97 else ('size1',(t//2)%4)
        p.part('rgiant',q[0],q[1],75,53)
        for q_,x,l in zip(T,X,LV):merge(p,t,q_,l,x,fl)
        F.append(p.im)
    return F
GIF=dict(happy=g_ha,auction=g_au,platter=g_pl,ctop=g_ct,ashes2=g_as,rgiant=g_rg)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def many(L):return lambda p:[p.part(*a) for a in L]
SH=dict(happy=([('happy','stage',1,60,60)],[('happy','hour3',0,60,60)]),
 auction=([('auction','rest',0,60,60)],[('auction','sold',6,60,60)]),
 platter=([('platter','rest',0,60,60)],[('platter','turn',11,60,60)]),
 ctop=([('ctop','rest',0,60,60)],[('ctop','act',5,60,60)]),
 ashes2=([('ashes2','rest2',0,24,60),('ashes2','rest1',0,72,60),('ashes2','rest0',0,120,60)],[('ashes2','flyR',0,64,60)]),
 rgiant=([('rgiant','size1',0,30,60),('rgiant','size5',0,80,60)],[('rgiant','burst',6,60,60)]))
SHEET={k:(lambda f:lambda:[clear(150,120,many(f[0])),clear(140,120,many(f[1]))])(f) for k,f in SH.items()}
