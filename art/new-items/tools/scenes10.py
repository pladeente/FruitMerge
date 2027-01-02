"""What the player sees of batch 10: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
from kit import tint
import batch10 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(english='Full English',mood='Mood Ring',stair='Grand Staircase',repair='Good as Gold',mendel="Mendel's Garden",grow='Growing Season')
OPEN={('english','flame'),('mood','change'),('repair','dust')}|{('repair','join%d'%d) for d in(16,30,42,56)}|{('repair','veins%d'%d) for d in(16,30,42,56)}|{('mendel','plant'),('mendel','act')}|{('grow','act%d'%n) for n in(1,2,3,4)}|{('stair','act%d'%n) for n in range(1,7)}
AIR=set(k for k in P if k[0]=='repair')|{('mood','change'),('english','flame'),('mendel','plant'),('mendel','act'),('grow','drop')}
HALVES=dict(english=['second2','tyolk'],mood=['colours','mimic'],stair=['cresc','ladder'],repair=['smash','kintsugi'],mendel=['couple','breeder'],grow=['fertile','spurt','compote']);NEAR=dict(repair=['sglass'],grow=['can'])
CL=(0,0,0,0)
hop=lambda t,t0:[3,4,3,1][int(t-t0)] if 0<=t-t0<4 else 0
def merge(p,t,t0,l,x,fl,top=60):
    """two of size l become one of l+1 at step t0"""
    if t<t0:
        p.fruit(l,x,fl-AR[l]/2)
        if t>=t0-7:p.fruit(l,x,min(fl-AR[l]*1.45,top+1.9*(t-t0+7)**2))
    else:p.fruit(l+1,x,fl-AR[l+1]/2-hop(t,t0))
# ---- full english: every merge puts one more thing in the pan, and the pan tosses it all
def g_en():
    F=[];W,H=130,180;fl=H-6;T=(8,24,40,56);X=(14,42,76,112);LV=(1,2,3,3)
    for t in range(78):
        p=Pic(W,H);p.floor(50,10,120);p.floor(fl);n=2+sum(t>=q for q in T);w=[q for q in T if q<=t<q+12]
        p.part('english','act%d'%n if w else 'stage',t-w[0] if w else n,65,49);p.part('english','flame',t//2,65,49)
        for q,x,l in zip(T,X,LV):merge(p,t,q,l,x,fl)
        F.append(p.im)
    return F
# ---- mood ring: the stone takes the colour of each chameleon that merges. After a red one it burns
COL=('green','yellow','red','violet','grey')
def g_mo():
    F=[];W,H=130,186;fl=H-6;E=[(10,0,1),(34,1,3),(58,3,2)]
    for t in range(98):
        p=Pic(W,H);p.floor(50,10,120);p.floor(fl);c=0
        for a,x,y in E:
            if t>=a+8:c=y
        if 68<=t<78:p.part('mood','red',t-68,65,49)
        else:p.part('mood','stage',c,65,49)
        for a,x,y in E:
            if a<=t<a+8:
                f=tint(P['mood','change']['f'][t-a],b.GEM[COL[y]][2]);p.im.alpha_composite(f,(65-24,49-41))
        merge(p,t,10,2,24,fl);merge(p,t,34,3,64,fl);merge(p,t,58,4,106,fl)
        F.append(p.im)
    return F
# ---- grand staircase: one fruit grows merge by merge, a cherry climbs a step each time
def g_st():
    F=[];W,H=130,190;fl=H-6;T=[10+13*n for n in range(6)]
    for t in range(118):
        p=Pic(W,H);p.floor(54,10,120);p.floor(fl);n=sum(t>=q for q in T);w=[q for q in T if q<=t<q+10]
        if w:p.part('stair','act%d'%n,t-w[0],65,53)
        elif 86<=t<96:p.part('stair','top',t-86,65,53)
        elif t>=96:p.part('stair','top',9,65,53)
        else:p.part('stair','stage',n,65,53)
        if n:
            x,y,_=b.STEP[n-1];x0,y0=b.STEP[n-2][:2] if n>1 else (30,0);k=min(1,(t-T[n-1])/5);R=AR[0]/2
            p.fruit(0,65+x0+(x-x0)*k,54+y0+(y-y0)*k-R+1-14*k*(1-k)*(2 if n==1 else 1))
        l=1+n;q=T[n] if n<6 else None;X=64
        p.fruit(l,X,fl-AR[l]/2-(hop(t,T[n-1]) if n else 0))
        if q and t>=q-6:p.fruit(l,X,min(fl-AR[l]*1.45,66+2.6*(t-q+6)**2))
        F.append(p.im)
    return F
# ---- good as gold: glass breaks under what lands on it, the halves turn gold and join
def gold(im):
    o=im.copy();px=o.load()
    for y in range(o.height):
        for x in range(o.width):
            r,g,b_,a=px[x,y]
            if a and (r,g,b_)!=(42,26,58):
                v=(r*3+g*6+b_)//10;c=('#a85a12','#e09600','#ffd43b','#fff3a0')[0 if v<70 else 1 if v<110 else 2 if v<215 else 3];px[x,y]=(*[int(c[i:i+2],16) for i in(1,3,5)],a)
    return o
def half(im,s):
    """one half of a fruit, cut along the seam"""
    o=im.copy();px=o.load();h=o.height
    for y in range(h):
        for x in range(o.width):
            z=o.width/2+b.crack(max(-1,min(1,(y+.5)/(h/2)-1)))*h/2
            if (x+.5<z)!=(s<0):px[x,y]=CL
            elif px[x,y][3] and abs(x+.5-z)<1:px[x,y]=(42,26,58,255)
    return o
def glass(im):
    o=im.copy();px=o.load()
    for y in range(o.height):
        for x in range(o.width):
            r,g,b_,a=px[x,y]
            if a and (r,g,b_)!=(42,26,58):v=(r*3+g*6+b_)//10;c=(60,150,200) if v<80 else (76,201,240) if v<130 else (160,228,250) if v<215 else (255,255,255);px[x,y]=(*c,a)
    return o
def g_re():
    F=[];W,H=150,170;fl=H-6;l=7;r=AR[l]/2;X=64;im=FR[l];gl=glass(im);go=gold(im);T=14
    for t in range(78):
        p=Pic(W,H);p.floor(fl)
        def put(i,x,y):p.im.alpha_composite(i,(round(x-i.width/2),round(y-i.height/2)))
        if t<T:put(gl,X,fl-r);p.fruit(3,X,min(fl-2*r-8,20+1.3*max(0,t-4)**2)) if t>=4 else 0
        elif t<34:
            k=t-T;d=[3,7,10,12,13,13,13,13,13,13,13,13,12,10,7,4,2,1,0,0][k];s=go if k>=8 else gl
            put(half(s,-1),X-d,fl-r);put(half(s,1),X+d,fl-r)
            p.fruit(3,min(128,X+4+k*7),min(fl-10,fl-2*r-8-10*k+2.3*k*k))
        else:put(go,X,round(fl-r))
        if t>=38:p.part('repair','veins42',(t//3)%3,X,round(fl-r))
        if 32<=t<38:p.part('repair','join42',t-32,X,round(fl-r))
        if t>=34:p.fruit(3,128,fl-10)
        if T<=t<T+14:
            k=t-T
            for n in range(6):
                a=-pi*(.12+.15*n);x=X+math.cos(a)*(14+k*4.2);y=fl-r+math.sin(a)*(14+k*5)+k*k*.55
                if y<fl-4:p.part('repair','shard%d'%(n%3+1),k//2+n,round(x),round(y))
        for s,N in((34,10),):
            if s<=t<s+12:
                k=t-s
                for n in range(N):
                    a=2*pi*n/N+.3;x,y=X+math.cos(a)*(16+k*2.6),fl-r+math.sin(a)*(16+k*2.6)+k*k*.1
                    if y<fl-4:p.part('repair','flake' if n%3==0 else 'dust',k//2+n,round(x),round(y))
        F.append(p.im)
    return F
# ---- mendel's garden: a plant for each variant dropped, then two lean together and the next one flowers in both colours
def g_me():
    F=[];W,H=130,182;fl=H-6;C='wvwvwv';X=(20,64,108)
    for t in range(108):
        p=Pic(W,H);p.floor(54,10,120);p.floor(fl);act=64<=t<78
        for n,x in enumerate(b.PX_):
            if act and n in(2,3):continue
            a=t-(4+n*8);st=0 if a<0 else 1 if a<5 else 2 if a<11 else 3
            if t>=78 and n==4:
                st=[1,1,1,2,2,2][t-78] if t<84 else 3
            i=st if st<3 else 5 if n==4 and t>=84 else 3 if C[n]=='w' else 4
            p.part('mendel','plant',i,65+x,39)
        if act:p.part('mendel','act',t-64,65+b.PX_[2],39)
        p.part('mendel','rest',0,65,53)
        merge(p,t,20,2,X[0],fl);merge(p,t,44,3,X[1],fl);merge(p,t,68,4,X[2],fl)
        F.append(p.im)
    return F
# ---- growing season: the fruit on the floor grows a size each time the can tips
def g_gr():
    F=[];W,H=130,184;fl=H-6
    for t in range(118):
        p=Pic(W,H);p.floor(54,10,120);p.floor(fl);n=sum(t>=8+24*k for k in range(4));t0=8+24*(n-1)
        if n and t<t0+14:p.part('grow','act%d'%n,t-t0,65,53)
        else:p.part('grow','stage',n,65,53)
        g=sum(t>=8+24*k+10 for k in range(4));h=hop(t,8+24*(g-1)+10) if g else 0
        for l,x in((1,24),(3,66),(2,108)):p.fruit(l+g,x,fl-AR[l+g]/2-h)
        F.append(p.im)
    return F
GIF=dict(english=g_en,mood=g_mo,stair=g_st,repair=g_re,mendel=g_me,grow=g_gr)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def many(L):return lambda p:[p.part(*a) for a in L]
def garden(act=0):
    L=[('mendel','plant',[5,3,4,3,2,1][n] if n not in(2,3) or not act else 0,65+x,60) for n,x in enumerate(b.PX_)]
    return L+([('mendel','act',10,65+b.PX_[2],60)] if act else [])+[('mendel','rest',0,65,74)]
SH=dict(english=([('english','stage',6,60,60),('english','flame',0,60,60)],[('english','act6',5,60,60),('english','flame',1,60,60)]),
 mood=([('mood','stage',0,60,60)],[('mood','red',4,60,60)]),
 stair=([('stair','stage',3,60,60)],[('stair','top',5,60,60)]),
 repair=([('repair','veins42',1,24,60),('repair','join42',2,72,60)],[('repair','shard1',0,20,30),('repair','shard2',1,40,30),('repair','shard3',0,58,30),('repair','flake',0,24,50),('repair','dust',0,40,50)]),
 mendel=(garden(),garden(1)),
 grow=([('grow','stage',3,60,60)],[('grow','act3',6,60,60)]))
SHEET={k:(lambda f:lambda:[clear(140,120,many(f[0])),clear(140,120,many(f[1]))])(f) for k,f in SH.items()}
