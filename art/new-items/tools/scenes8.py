"""What the player sees of batch 8: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch8 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(sgwin='Stained Glass',thornado='Thornado',spit='Spitball',tesla='Tesla Coil',hardluck='Maneki',ptools='Power Tools')
OPEN=set()
AIR={('thornado',k) for k in('whirl','thorn1','thorn2','thorn3','stickL','stickR')}|{('spit','ball'),('spit','splash'),('tesla','arc'),('hardluck','lamps'),('ptools','lamps')}
HALVES=dict(sgwin=['sglass','sbirch'],thornado=['cactus','briar'],spit=['loose','pea'],tesla=['cwill','mutag'],hardluck=['beckon','shoe'],ptools=['elbow','battery']);NEAR=dict(thornado=['cyclone'],ptools=['quick'],tesla=['battery'])
CL=(0,0,0,0)
hop=lambda t,t0:[3,4,3,1][int(t-t0)] if 0<=t-t0<4 else 0
# ---- stained glass: three merges light the window, then it shatters and the fruit is two smaller ones
def g_sg():
    F=[];W,H=134,186;fl=H-6;T=(12,28,44)
    for t in range(86):
        p=Pic(W,H);p.floor(50,16,118);p.floor(fl);n=sum(t>=q for q in T)
        q=('stage',n) if t<46 else ('act',t-46) if t<56 else ('shatter',t-56) if t<66 else ('stage',0)
        p.part('sgwin',q[0],q[1],67,49);l=1+n
        if t<58:
            p.fruit(l,67,fl-AR[l]/2-(hop(t,T[n-1]) if n else 0))
            if n<3 and t>=T[n]-7:p.fruit(l,67,min(fl-AR[l]*1.45,58+1.9*(t-T[n]+7)**2))
        else:
            k=min(1,(t-58)/7);
            for s in(-1,1):p.fruit(3,67+s*24*ease(k),fl-12-22*4*k*(1-k)*.5)
        F.append(p.im)
    return F
# ---- thornado: out of a merge, over three fruit one after the other, its thorns fly and stick in the glass
def g_th():
    F=[];W,H=150,150;fl=H-6;X=[(2,42),(1,68),(2,96)]
    for t in range(76):
        p=Pic(W,H);p.floor(fl);p.wall(W-4,10,fl)
        m=12;hit=(24,36,48)
        p.fruit(5,126,fl-17)
        for q,(l,x) in enumerate(X):
            if t<hit[q]:p.fruit(l,x,fl-AR[l]/2)
            elif t<hit[q]+10:
                s=t-hit[q]
                for n,(vx,vy) in enumerate(((-2.6,-5),(1.8,-6.4),(3.4,-4))):
                    y=fl-12+vy*s+.62*s*s
                    if y<fl-5:p.part('thornado','thorn%d'%(n+1),s//2,round(x+vx*s),round(y))
        if t<m:p.fruit(3,16,fl-12);p.fruit(3,16,min(fl-34,-10+1.3*max(0,t-1)**2))
        else:p.fruit(4,16,fl-14-hop(t,m))
        if t>=m and t<60:
            P_=[(m,16,fl-30),(24,42,fl-2),(28,42,fl-2),(36,68,fl-2),(40,68,fl-2),(48,96,fl-2),(60,100,fl-10)]
            for a,c in zip(P_,P_[1:]):
                if a[0]<=t<c[0]:
                    k=(t-a[0])/(c[0]-a[0]);x=a[1]+(c[1]-a[1])*k;y=a[2]+(c[2]-a[2])*k-(18*4*k*(1-k) if a[1]!=c[1] and t<48 else 0)
            p.part('thornado','whirl',t%8,round(x),round(y))
        s=t-50
        if 0<=s<9:p.part('thornado','thorn3',s//2,round(100+4.6*s),round(fl-24-5.4*s+.15*s*s))
        elif 9<=s<26:p.part('thornado','stickR',min(4,(s-9)//2),W-9,round(fl-62+max(0,s-15)*1.6))
        F.append(p.im)
    return F
# ---- spitball: the cherry that comes out of a fruit is fired at the nearest cherry, then the strawberry at the next strawberry
def g_sp():
    F=[];W,H=150,170;fl=H-6;rx=54
    for t in range(80):
        p=Pic(W,H);p.floor(50,16,134);p.floor(fl);p.fruit(6,24,fl-19)
        a=('aimR',4) if t<4 or 18<=t<26 else ('aimR',2) if t>=40 or 26<=t<28 else None
        if 4<=t<12 and a is None:a=('actR5',t-4)
        elif 12<=t<18:a=('aimR',4)
        elif 28<=t<36:a=('actR3',t-28)
        elif a is None:a=('aimR',2)
        A=(88,fl-6);B_=(122,fl-8)
        if 8<=t<15:
            k=(t-8)/7;p.part('spit','ball',t,round(rx+8+(A[0]-rx-8)*k),round(48+(A[1]-48)*k))
        if 32<=t<40:
            k=(t-32)/8;p.part('spit','ball',t,round(rx+12+(B_[0]-rx-12)*k),round(44+(B_[1]-44)*k))
        p.part('spit',a[0],a[1],rx,49)
        if t<15:p.fruit(0,*A)
        elif t<28:p.fruit(1,A[0],fl-8-hop(t,15))
        if t<40:p.fruit(1,*B_)
        else:p.fruit(2,B_[0],fl-10-hop(t,40))
        for t0,q in((15,A),(40,B_)):
            if t0<=t<t0+8:p.part('spit','splash',(t-t0)//2,q[0],q[1]-9)
        F.append(p.im)
    return F
# ---- tesla coil: the tesla fruit springs up to the line, where it lands it pushes the others away
def g_te():
    F=[];W,H=150,196;fl=H-6
    for t in range(72):
        p=Pic(W,H);p.floor(56,16,134);p.floor(fl)
        q=('act',t-8) if 8<=t<20 else ('act',t-42) if 42<=t<54 else ('spark',t-30) if 30<=t<35 else ('rest',0)
        p.part('tesla',q[0],q[1],75,55)
        for l,x0,s,d in((4,46,-1,18),(3,104,1,16),(2,126,1,13)):
            k=ease(max(0,min(1,(t-27)/7)));x=x0+s*d*k;p.fruit(l,min(W-AR[l]/2,max(AR[l]/2,x)),fl-AR[l]/2-hop(t,27))
        def up(t0):
            k=(t-t0)/13;return 74*4*k*(1-k) if 0<=k<=1 else 0
        y=fl-17-up(14)-up(48);p.fruit(5,75,y)
        for t0 in(27,61):
            if t0<=t<t0+5:
                for s in(-1,1):p.part('tesla','arc',t%4,75+(17 if s>0 else -40),round(fl-5))
        if 15<=t<19 or 49<=t<53:
            # an arc laid between the ring and the fruit, turned by the game
            a=P['tesla','arc']['f'][t%4].rotate(90,0,expand=True);p.im.alpha_composite(a,(68,round(y-17-26)))
        F.append(p.im)
    return F
# ---- maneki: each win waves, after the last the three lamps light and the next three chances are sure
def g_mk():
    F=[];W,H=130,176;fl=H-6;T=(12,32,52)
    for t in range(92):
        p=Pic(W,H);p.floor(52,16,114);p.floor(fl);n=sum(t>=q for q in T)
        w=[q for q in T if q+1<=t<q+9]
        p.part('hardluck','win' if w else 'rest',t-w[0]-1 if w else t//3,65,51)
        p.part('hardluck','lamps',0 if t<62 else min(3,(t-62)//2+1),65,51);l=1+n
        p.fruit(5,22,fl-17);p.fruit(6,110,fl-19)
        p.fruit(l,62,fl-AR[l]/2-(hop(t,T[n-1]) if n else 0))
        if n<3 and t>=T[n]-7:p.fruit(l,62,min(fl-AR[l]*1.45,60+1.9*(t-T[n]+7)**2))
        F.append(p.im)
    return F
# ---- power tools: a full tool is used twice, one lamp goes out each time, then it charges again
def g_pt():
    F=[];W,H=130,176;fl=H-6
    for t in range(80):
        p=Pic(W,H);p.floor(50,16,114);p.floor(fl)
        n=2 if t<12 else 1 if t<36 else 0 if t<58 else 1 if t<68 else 2
        q=('act',t-8) if 8<=t<18 else ('act',t-32) if 32<=t<42 else ('rest',0)
        p.part('ptools',q[0],q[1],62,49);p.part('ptools','lamps',n,62,49)
        p.fruit(6,24,fl-19);p.fruit(4,104,fl-14)
        l=4 if t<16 else 3 if t<40 else 2;p.fruit(l,65,fl-AR[l]/2-(hop(t,16)+hop(t,40)))
        F.append(p.im)
    return F
GIF=dict(sgwin=g_sg,thornado=g_th,spit=g_sp,tesla=g_te,hardluck=g_mk,ptools=g_pt)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def many(L):return lambda p:[p.part(*a) for a in L]
SH=dict(sgwin=([('sgwin','stage',3,60,60)],[('sgwin','act',5,60,60)]),
 thornado=([('thornado','whirl',0,40,50)],[('thornado','thorn3',0,30,30),('thornado','thorn2',1,46,26),('thornado','stickR',1,60,34)]),
 spit=([('spit','aimR',0,50,60)],[('spit','actL3',4,50,60),('spit','ball',0,20,40)]),
 tesla=([('tesla','rest',0,60,60)],[('tesla','act',8,60,60)]),
 hardluck=([('hardluck','rest',0,40,60)],[('hardluck','win',3,40,60),('hardluck','lamps',3,40,60)]),
 ptools=([('ptools','rest',0,40,60),('ptools','lamps',2,40,60)],[('ptools','act',3,40,60),('ptools','lamps',1,40,60)]))
SHEET={k:(lambda f:lambda:[clear(140,120,many(f[0])),clear(140,120,many(f[1]))])(f) for k,f in SH.items()}
