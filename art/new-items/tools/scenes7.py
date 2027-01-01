"""What the player sees of batch 7: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch7 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(propag='Propagator',comb='Combine Harvester',bunch='Party Balloons',lstreak='Lucky Streak',airshow='Air Show',glider='Sugar Glider')
OPEN={'red','yel','blu'}   # a balloon's string has no line of its own
AIR={('bunch',k) for k in('red','yel','blu','pop','ribbon1','ribbon2','ribbon3','ribbon4')}|{('airshow',k) for k in('smokered','smokewhite','smokeblue','plane')}|{('comb','dust')}|{('glider',k+s) for k in('leap','glide','run','dash','lift','climb') for s in 'LR'}|{('glider','peek')}
HALVES=dict(propag=['shears','cutting'],comb=['harvest','htrick'],bunch=['helium','dbub'],lstreak=['snake','foot'],airshow=['balc','flyer'],glider=['ffox','stooth']);NEAR=dict(bunch=['heli'],propag=['graft'])
CL=(0,0,0,0)
POP=b.BC
hop=lambda t,t0:[3,4,3,1][int(t-t0)] if 0<=t-t0<4 else 0
# ---- propagator: tap a fruit, it shrinks a size, and its twin is what you hold
def g_prop():
    F=[];W,H=120,190;fl=H-6
    for t in range(60):
        p=Pic(W,H);p.floor(50,14,106);p.floor(fl)
        q=('act3',t-8) if 8<=t<22 else ('stage',2) if t<8 else ('stage',3)
        p.part('propag',q[0],q[1],60,49)
        p.fruit(5,24,fl-17);p.fruit(6,98,fl-19)
        if t<20:p.fruit(4,62,fl-14)
        elif t<44:p.fruit(3,62,fl-12)
        else:p.fruit(4,62,fl-14-hop(t,44))
        if t<20:p.fruit(1,62,66)
        elif t<36:p.fruit(3,62,68+(2 if t==20 else 0))
        elif t<44:p.fruit(3,62,min(fl-34,68+1.9*(t-36)**2))
        F.append(p.im)
    return F
# ---- combine harvester: everything over the line goes into one bale, a size bigger than the biggest
def g_comb():
    F=[];W,H=176,150;fl=H-6;ln=62
    top=[(2,66,ln-10),(1,88,ln-8),(3,112,ln-12)]
    for t in range(84):
        p=Pic(W,H);p.floor(fl)
        for l,x in((7,24),(6,68),(7,110),(6,152)):p.fruit(l,x,fl-AR[l]/2)
        for l,x in((5,46),(3,89),(5,132)):p.fruit(l,x,fl-38-AR[l]/2+(4 if l==5 else 9))
        p.floor(ln,0,W)
        x=-26+4*t if t<38 else 126 if t<52 else 126+4*(t-51)
        for l,fx,fy in top:
            if x+17<fx:p.fruit(l,fx,fy)
        for l,fx,fy in top:
            s=(x+17-fx)/4
            if 0<=s<5 and t<38:p.part('comb','dust',int(s),fx,ln-8)
        if t>=43:
            s=t-43
            bx=126-20-min(s,7)*2.2
            if s<10:p.part('comb','bale',s%8,round(bx),ln-1)
        if t<38:p.part('comb','driveR',t//1%6,round(x),ln-1)
        elif t<50:p.part('comb','actR',t-38,126,ln-1)
        else:p.part('comb','driveR',t%6,round(x),ln-1)
        if t>=53:
            s=t-53
            if s<5:p.part('comb','dust',s,89,ln-4)
            y=min(fl-38-AR[3]+9-13,ln-13+1.5*s*s);p.fruit(4,89,y-(0 if s<5 else hop(t,58)*.5))
        F.append(p.im)
    return F
# ---- party balloons: three balloons and ribbons fly up out of a merge and pop
def g_bun():
    F=[];W,H=120,150;fl=H-6
    for t in range(54):
        p=Pic(W,H);p.floor(fl);s=t-10
        if s>=0:
            for n,(vx,vy) in enumerate(((-3.4,-7),(-1.5,-9),(1.7,-8.6),(3.3,-6.6))):
                x=60+vx*s*(1-s*.012);y=fl-20+vy*s+(.42*s*s if s<14 else .42*196+(s-14)*10.4)
                if y<fl-5 and -4<x<W+4 and y>-4:p.part('bunch','ribbon%d'%(n+1),s//2%4,round(x),round(y))
        p.fruit(6,20,fl-19);p.fruit(5,102,fl-17)
        if s>=0:
            for n,(c,vx,sw,end) in enumerate((('blu',-2.1,0,23),('red',.0,1,31),('yel',2.1,2,26))):
                x=60+vx*min(s,12)+2*math.sin(s*.4+n*2);y=fl-26-3.2*s+.02*s*s
                if s<end:p.part('bunch',c,(s//2+n)%4,round(x),round(y))
                elif s<end+4:p.part('bunch','pop',s-end,round(x),round(y),col=POP[c][1])
        if t<10:
            p.fruit(3,60,fl-12);p.fruit(3,60,min(fl-34,-10+1.3*t*t))
        else:p.fruit(4,60,fl-14-hop(t,10))
        F.append(p.im)
    return F
# ---- lucky streak: each miss shows one pip less, then it wins and starts over at six
def g_luck():
    F=[];W,H=130,176;fl=H-6;SEQ=[('face',5,5),('miss6',0,8),('face',4,4),('miss5',0,8),('face',3,4),('miss4',0,8),('face',2,4),('win3',0,14),('face',5,8)]
    L=[];M=[]
    for n,f,k in SEQ:
        if n!='face':M.append(len(L)+1)
        L+=[(n,f+(q if n!='face' else 0)) for q in range(k)]
    PAIR=[(0,20),(1,114),(0,92),(3,54)]
    for t,(n,f) in enumerate(L):
        p=Pic(W,H);p.floor(56,16,114);p.floor(fl);p.part('lstreak',n,f,65,55)
        for (l,x),m in zip(PAIR,M):
            if t<m:
                p.fruit(l,x,fl-AR[l]/2);y=fl-AR[l]*1.5+2
                if t>=m-7:p.fruit(l,x,min(y,70+2.6*(t-m+7)**2))
            else:p.fruit(l+1,x,fl-AR[l+1]/2-hop(t,m))
        F.append(p.im)
    return F
# ---- air show: three trails curl away from a merge above the gold line, a paper plane at the head of each
def fly(c):
    """where a plane is: at the head of its trail while that grows, then one loop on, then away. Heading in degrees, down is 90"""
    f=b.PATH[c];L=[]
    for s in range(1,7):
        k=s/6;x,y=f(k);a,d=f(k-.05);L.append((x,y,math.degrees(math.atan2(y-d,x-a))))
    turn=-32 if c=='red' else 32;n=0
    while len(L)<46:
        x,y,h=L[-1];n+=1
        up=-155<(h+180)%360-180<-25
        if not(n>9 and up):h+=turn
        L.append((x+4*math.cos(math.radians(h)),y+4*math.sin(math.radians(h)),h))
    return L
FLY={c:fly(c) for c in('red','blue','white')}
def g_air():
    F=[];W,H=150,150;fl=H-6;x0,y0=75,fl-44
    for t in range(48):
        p=Pic(W,H);p.floor(fl)
        for l,x in((6,22),(7,128),(6,60),(5,95)):p.fruit(l,x,fl-AR[l]/2)
        for x in range(0,W,6):p.im.paste(hx('#ffd43b'),(x,fl-40,x+3,fl-39))
        y=fl-38-12
        s=t-10
        if 0<=s<14:
            for c in('red','blue','white'):p.part('airshow','smoke'+c,int(s/1.75),75,round(y)-14)
        if t<10:p.fruit(3,75,y);p.fruit(3,75,min(y-22,-12+1.0*t*t))
        else:p.fruit(4,75,y-2-hop(t,10))
        if s>=0:
            for c in('red','blue','white'):
                x_,y_,h_=FLY[c][min(s,len(FLY[c])-1)]
                if -9<75+x_<W+9 and y-14+y_>-9:p.part('airshow','plane',round((h_+10)/60)%6,round(75+x_),round(y-14+y_))
        F.append(p.im)
    return F
# ---- sugar glider: it licks the fruit you hold, and glides a sticky fruit over to its twin
def sticky(p,l,x,y):
    """only this preview: amber drips over the fruit. In the game the Sticky look is its own"""
    f=FR[l];w,h=f.size;c=Pic(w,h,CL);c.im.alpha_composite(f,(0,0));px=c.im.load()
    for i in range(w):
        ys=[j for j in range(h) if px[i,j][3]]
        if not ys:continue
        d=[2,3,5,4,2,2,4,6,5,3][i%10]*h//24
        for j in range(ys[0]+1,min(ys[0]+d,ys[-1]-1)):px[i,j]=hx('#ffd43b' if j<ys[0]+2 else '#ffa81a')
    p.im.alpha_composite(c.im,(round(x-w/2),round(y-h/2)))
def g_gli():
    """it licks the fruit you hold, glides down to the twin, runs with it over the pile, and climbs the glass back up"""
    F=[];W,H=190,206;fl=H-6;ry=50;wl=W-5;spot=154
    PILE=[(6,62),(4,97)];bx=134
    def ground(x,extra=()):
        def g1(x):
            y=fl
            for l,cx in PILE+list(extra):
                r=AR[l]/2
                if abs(x-cx)<r:y=min(y,fl-r-math.sqrt(r*r-(x-cx)**2))
            return y
        return sum(g1(x+d) for d in range(-7,8))/15
    L=39;G_=58;R0=69;R1=97;M=103;C0=117;C1=139
    for t in range(156):
        p=Pic(W,H);p.floor(ry+1,116,W);p.floor(fl);p.wall(1,ry+4,fl);p.wall(W-4,ry+4,fl)
        for l,x in PILE:p.fruit(l,x,fl-AR[l]/2)
        # the licked fruit falls at the right, its twin waits at the left
        if t<17:p.fruit(2,bx,66)
        elif t<M:sticky(p,2,bx,66 if t<24 else min(fl-10,66+1.5*(t-24)**2))
        else:p.fruit(3,bx,fl-12-hop(t,M))
        if t<61:sticky(p,2,17,fl-10)
        gx=29
        if t<12:p.part('glider','rest',t//4,spot,ry)
        elif t<21:p.part('glider','lick',t-12,spot,ry)
        elif t<34:p.part('glider','lookL' if t<27 else 'rest',0,spot,ry)
        elif t<37:p.part('glider','crouchL',t-34,spot,ry)
        elif t<G_:
            k=(t-37)/(G_-37);x=spot+(gx+6-spot)*k;y=ry-14+(fl-26-ry+14)*k**1.25
            p.part('glider','leapL' if t<L else 'glideL',0 if t<L else t//2%3,round(x),round(y))
        elif t<61:p.part('glider','landL',t-G_,gx+6-(t-G_)*3,fl)
        elif t<R0:
            n=(t-61)//2;hx,hy=[(-12,-10),(-12,-15),(-5,-33),(-3,-36)][n];sticky(p,2,gx+hx,fl+hy);p.part('glider','liftL',n,gx,fl)
        elif t<R1:
            k=(t-R0)/(R1-R0);x=gx+(112-gx)*k;y=ground(x);sticky(p,2,round(x)+3,round(y)-36-[0,1,0,0,1,0][t%6]);p.part('glider','runR',t%6,round(x),round(y))
        elif t<M:
            k=(t-R1+1)/(M-R1);sticky(p,2,round(115+(bx-115)*k),round(fl-36+(6)*k-10*4*k*(1-k)));p.part('glider','liftR',3 if t<R1+2 else 2,112,fl)
        elif t<C0:
            k=(t-M)/(C0-M);x=112+(wl-15-112)*k;p.part('glider','dashR',t%4,round(x),round(ground(x,[(3,bx)])))
        elif t<C1:
            k=(t-C0)/(C1-C0);p.part('glider','climbR',t%6,wl,round(fl-22-(fl-22-ry-26)*k))
        elif t<C1+5:p.part('glider','peek',0,W-20,ry)
        elif t<C1+8:p.part('glider','crouchL',1,W-26,ry)
        else:p.part('glider','rest',0,spot,ry)
        F.append(p.im)
    return F
GIF=dict(propag=g_prop,comb=g_comb,bunch=g_bun,lstreak=g_luck,airshow=g_air,glider=g_gli)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def many(L):return lambda p:[p.part(*a) for a in L]
SH=dict(propag=([('propag','stage',4,40,60)],[('propag','act5',5,40,60)]),
 comb=([('comb','driveR',0,60,60)],[('comb','bale',1,26,60),('comb','actR',6,60,60)]),
 bunch=([('bunch','blu',0,30,40),('bunch','yel',1,54,40),('bunch','red',2,42,36)],[('bunch','pop',1,30,30),('bunch','ribbon1',0,46,24),('bunch','ribbon2',1,58,34),('bunch','ribbon3',2,42,44)]),
 lstreak=([('lstreak','face',5,40,60)],[('lstreak','win1',10,40,60)]),
 airshow=([('airshow','smoke'+c,3,60,70) for c in('red','blue','white')],[('airshow','plane',0,40,40)]),
 glider=([('glider','rest',0,30,60),('glider','climbR',0,80,62)],[('glider','glideR',0,50,40),('glider','runR',0,110,60)]))
SHEET={k:(lambda f:lambda:[clear(140,120,many(f[0])),clear(140,120,many(f[1]))])(f) for k,f in SH.items()}
