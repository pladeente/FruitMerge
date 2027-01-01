"""What the player sees of batch 4: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch4 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(knockon='Knock-on',tamper='Tampered With',onfly='On the Fly',leads='Jump Leads',xrope='Extra Rope',fmag='Fridge Magnet')
OPEN=set()
HALVES={};NEAR=dict(knockon=['echo'],tamper=['knife','spark'],onfly=['joker','stunt'],leads=['battery','dynamo'],xrope=['tether','ribbon'],fmag=['magnet','tnote'])
CL=(0,0,0,0)
arc=lambda x0,y0,x1,y1,h,k:(x0+(x1-x0)*k,y0+(y1-y0)*k-h*4*k*(1-k))
def grow(p,l,x,fl,t,t0):
    """fruit l on the floor that becomes one size bigger at t0, a little hop with it"""
    m=l+(t>=t0);h=[3,4,3,1][t-t0] if 0<=t-t0<4 else 0;p.fruit(m,x,fl-AR[m]/2-h)
# ---- knock-on: one fruit is helped, the dominoes fall, the nearest of its size is helped too
def g_knock():
    F=[];W,H=140,132;fl=H-6
    for t in range(64):
        p=Pic(W,H);p.floor(30,30,110);p.floor(fl)
        q=('act',t-16) if 16<=t<26 else ('act',9) if 26<=t<36 else ('up',t-36) if 36<=t<44 else ('rest',t//4)
        p.part('knockon',q[0],q[1],70,29)
        grow(p,3,26,fl,t,12);p.fruit(6,66,fl-AR[6]/2);grow(p,3,110,fl,t,24);F.append(p.im)
    return F
# ---- tampered with: three tools, a bar on the sticker for each, then the merge lets the parts out
def g_tamp():
    F=[];W,H=130,120;fl=H-6;KEY=['screw','nut','spring','cog','nail','screw','nut'];V=[(-2.6,-5.2),(2.4,-5.8),(-1.3,-6.6),(1.2,-6.9),(3.5,-4.4),(.2,-5.6),(-3.6,-4)]
    for t in range(74):
        p=Pic(W,H);p.floor(fl);p.fruit(3,20,fl-AR[3]/2);p.fruit(2,112,fl-AR[2]/2)
        n=(t>=8)+(t>=18)+(t>=28);x,y=66,fl-AR[4]/2
        if t<46:
            h=[2,3,1][(t-8)%10] if t>=8 and t<38 and (t-8)%10<3 else 0
            p.fruit(4,x,y-h)
            if n:p.part('tamper','sticker',n-1,x,round(y-h-7))
            if t>=38:p.fruit(4,x,min(y-24,-20+(t-38)**2*1.5))
        else:
            p.fruit(5,x,fl-AR[5]/2-([4,5,3,1][t-46] if t<50 else 0))
            for k,(vx,vy) in enumerate(V):
                s=t-46;X=x+vx*s;Y=fl-26+vy*s+.42*s*s
                if 0<X<W and Y<fl-3:p.part('tamper',KEY[k],s//2+k,round(X),round(Y))
        F.append(p.im)
    return F
# ---- on the fly: the pin is up while the fruit falls, a tool used in time brings it down with a spark
def g_fly():
    F=[];W,H=120,150;fl=H-6
    for t in range(56):
        p=Pic(W,H);p.floor(44,20,100);p.floor(fl)
        q=('live',t-8) if 8<=t<24 else ('act',t-24) if 24<=t<30 else ('rest',t//4)
        p.part('onfly',q[0],q[1],60,43);p.fruit(5,24,fl-AR[5]/2);p.fruit(4,98,fl-AR[4]/2)
        k=max(0,t-8);l=2+(t>=24);y=min(fl-AR[l]/2,58+1.5*k+.11*k*k)
        p.fruit(l,62,y);F.append(p.im)
    return F
# ---- jump leads: one tool's charge runs along a line to the other
def g_leads():
    F=[];W,H=132,120;A,B_=gameicon('knife'),gameicon('battery')
    for t in range(58):
        p=Pic(W,H);p.floor(50,20,112)
        q=('act',t-8) if 8<=t<20 else ('rest',t//4);p.part('leads',q[0],q[1],66,49)
        on=16<=t<40
        for x,im in((8,A),(100,B_)):p.im.alpha_composite(im,(x,76))
        if on:
            for x in range(36,98):
                for j,c in((-1,'#2a1a3a'),(0,'#ffd43b'),(1,'#2a1a3a')):p.im.putpixel((x,88+j),hx(c))
            for s in(0,8,16):
                k=(t-18-s)/8
                if 0<=k<1:p.part('leads','spark',t,round(40+52*k),88)
        F.append(p.im)
    return F
# ---- extra rope: a tie takes three fruit, and a turn comes off the peg
def g_rope():
    F=[];W,H=150,146;fl=H-6;X=((3,20),(3,75),(3,130))
    def string(p,x0,y0,x1,y1,k):
        n=int(abs(x1-x0));pts=[(round(x0+(x1-x0)*i/n),round(y0+(y1-y0)*i/n+5*math.sin(pi*i/n))) for i in range(int(n*k)+1)]
        for d,c in((-1,'#2a1a3a'),(2,'#2a1a3a'),(0,'#f8e2ae'),(1,'#b98a4c')):
            for i,(x,y) in enumerate(pts):p.im.putpixel((x,y+d),hx(c if d in(-1,2) or (i//2)%3 else '#8a5a2c'))
    for t in range(66):
        p=Pic(W,H);p.floor(44,24,126);p.floor(fl)
        q=('act',t-10) if 10<=t<19 else ('rest',t//4) if t<10 else ('stage',1)
        p.part('xrope',q[0],q[1],70,43)
        y=fl-AR[3]/2-10
        for l,x in X:p.fruit(l,x,fl-AR[l]/2)
        # the string runs behind the two grapes that are not tied
        if t>=18:string(p,21,y,75,y,min(1,(t-18)/5))
        if t>=23:string(p,75,y,129,y,min(1,(t-23)/5))
        p.fruit(2,102,fl-10);p.fruit(2,48,fl-10)
        if t>=18:
            for x,t0 in((20,18),(75,23),(130,28)):
                if t>=t0:p.part('xrope','knot',0,x,round(y))
        F.append(p.im)
    return F
# ---- fridge magnet: a merge, the magnet jumps, the new fruit pulls its match in
def g_mag():
    F=[];W,H=130,150;fl=H-6
    for t in range(62):
        p=Pic(W,H);p.floor(48,20,110);p.floor(fl)
        q=('act',t-14) if 14<=t<26 else ('rest',t//4);p.part('fmag',q[0],q[1],65,47)
        p.fruit(6,24,fl-AR[6]/2) if 0 else None
        if t<14:
            p.fruit(3,36,fl-12);p.fruit(3,36,min(fl-35,58+max(0,t-4)**2*1.4))
        elif t<38:p.fruit(4,36,fl-14-([3,4,2][t-14] if t<17 else 0))
        x=100-max(0,min(1,(t-26)/10))**2*36
        if t<38:p.fruit(4,x,fl-14,rot=-round((x-100)*3)//45*45)
        else:p.fruit(5,50,fl-17-([3,5,3,1][t-38] if t<42 else 0))
        F.append(p.im)
    return F
GIF=dict(knockon=g_knock,tamper=g_tamp,onfly=g_fly,leads=g_leads,xrope=g_rope,fmag=g_mag)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
one=lambda id,a,c,w=70,h=60:lambda st:lambda p:p.part(id,*(c if st else a),w//2,h-4)
def stamp(st):
    def f(p):
        if not st:p.fruit(4,24,24);p.part('tamper','sticker',2,24,17)
        else:
            for k,(n,x,y) in enumerate((('screw',8,10),('nut',24,8),('spring',40,12),('cog',14,28),('nail',32,28))):p.part('tamper',n,k%2,x,y)
    return f
def srope(st):return lambda p:p.part('xrope','act',5,35,56) if st else p.part('xrope','rest',0,35,56)
SHEET={k:(lambda f:lambda:[clear(140,120,f(0)),clear(140,120,f(1))])(f) for k,f in dict(knockon=one('knockon',('rest',0),('act',7)),tamper=stamp,onfly=one('onfly',('rest',0),('live',1)),leads=one('leads',('rest',0),('act',6)),xrope=srope,fmag=one('fmag',('rest',0),('act',2))).items()}
