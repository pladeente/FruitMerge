"""What the player sees of batch 5: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch5 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(cleanc='Clean Cut',fusebox='Fuse Box',double2='Seeing Double',poles='Poles Apart',after='Ripple Effect',jbar='Pulp Fiction')
OPEN={'slide16','slide27','slide38','wavestrong','wavehalf','wavefaint'}|{('jbar','juice'),('jbar','whirl')}   # outlines and waves are open lines, the juice lies inside the jug's own line
AIR={('after','dust'),('jbar','juice'),('jbar','whirl')}   # they never stand on the ground
HALVES=dict(fusebox=['cbomb','bomb'],double2=['twin','ddown'],poles=['lodestar','polar'],after=['shake','tremor'],jbar=['blend','juicer']);NEAR=dict(cleanc=['knife','shears'],poles=['magnet'],double2=['cherry'],jbar=['smoothie'])
CL=(0,0,0,0)
arc=lambda x0,y0,x1,y1,h,k:(x0+(x1-x0)*k,y0+(y1-y0)*k-h*4*k*(1-k))
hop=lambda t,t0:[3,4,3,1][t-t0] if 0<=t-t0<4 else 0
# ---- clean cut: an orange becomes two lemons, and both stay
def g_cut():
    F=[];W,H=150,124;fl=H-6;G_='#fb8500'
    for t in range(44):
        p=Pic(W,H);p.floor(fl);cx,cy=75,fl-14
        if t<11:p.fruit(4,cx,cy)
        else:
            k=min(1,(t-11)/7)
            for s in(-1,1):x,y=arc(cx+4*s,cy,cx+22*s,fl-12,8,k);p.fruit(3,x,y)
        if 8<=t<13:p.part('cleanc','slash',t-8,cx,cy)
        if t>=10:
            s=t-10
            for nm,vx,vy in(('sliceL',-3.6,-7.6),('sliceR',3.6,-7.6)):
                X=cx+vx*s;Y=cy+vy*s+.5*s*s
                if Y<fl-3 and 8<X<W-8:p.part('cleanc',nm,s//2,round(X),round(Y),col=G_)
            for vx,vy in((-.5,-7),(.6,-5.8)):
                X=cx+vx*s;Y=cy+vy*s+.5*s*s
                if Y<fl-3:p.part('cleanc','drop',0 if s<8 else 1,round(X),round(Y),col=G_)
                elif Y<fl+8:p.part('cleanc','drop',2,round(X),fl-3,col=G_)
        F.append(p.im)
    return F
# ---- fuse box: the plunger goes in, the spark runs down the wire to the fruit in hand
def g_fuse():
    F=[];W,H=120,150;fl=H-6
    for t in range(66):
        p=Pic(W,H);p.floor(50,16,104);p.floor(fl)
        x0=78;k=t-22
        p.part('fusebox','wire',0 if not 16<=t<21 else 1+t-16,60+16,50)
        q=('act',t-8) if 8<=t<22 else ('act',13) if 22<=t<40 else ('up',t-40) if 40<=t<46 else ('rest',t//4)
        p.part('fusebox',q[0],q[1],60,49)
        # the held fruit becomes a Boom fruit (the game's own look), falls and goes off
        for l,x in((5,24),(4,100)):p.fruit(l,x-(5 if 33<=t<36 and x<60 else 0)+(5 if 33<=t<36 and x>60 else 0),fl-AR[l]/2)
        if t<33:
            y=84 if t<22 else 84+.55*k*k;p.fruit(3,x0-14,min(fl-12,y))
            if t>=21:p.part('double2','star',0,round(x0-14+6),round(min(fl-12,y)-12)) if 0 else None
        elif t<44:
            n=t-33
            if n<2:
                G=b.Grid(33,29,16,14);b.smoke(G,0,0,[8,10][n]);v=G.img();p.im.alpha_composite(v,(x0-14-16,fl-12-14))
            for a in range(6) if n>=2 else ():
                X=x0-14+math.cos(a*pi/3+.4)*n*2.6;Y=fl-12+math.sin(a*pi/3+.4)*n*2-n
                if Y<fl-4:
                    G=b.Grid(17,15,8,7);b.smoke(G,0,0,max(1,4.2-n*.32));v=G.img();p.im.alpha_composite(v,(max(0,round(X)-8),round(Y)-7))
        F.append(p.im)
    return F
# ---- seeing double: the tapped orange slides off itself, the held fruit is its copy, the copy's merge pops double
def g_dbl():
    F=[];W,H=124,142;fl=H-6
    for t in range(60):
        p=Pic(W,H);p.floor(fl);cx=62
        p.fruit(3,18,fl-12);p.fruit(2,108,fl-10)
        if t<34:p.fruit(4,cx,fl-14)
        if 8<=t<16:p.part('double2','slide27',(t-8)//2,cx,fl-14)
        hy=18 if t<24 else 18+.95*(t-24)**2
        if t<34:p.fruit(1 if t<14 else 4,cx,min(fl-41,hy))
        if 14<=t<22:p.part('double2','slide27',(t-14)//2,cx,18)
        if t>=34:
            p.fruit(5,cx,fl-17-hop(t,34));s=t-34
            for k,(nm,vx,vy) in enumerate((('star',-5,-3.6),('ring',5,-3.4),('spark',-2.4,-7.6),('star',2.6,-7.4))):
                if s<10:p.part('double2',nm,s//2,round(cx+vx*s*.8),round(fl-24+vy*s*.8+.16*s*s))
        F.append(p.im)
    return F
# ---- poles apart: the magnet turns over, a Magnet and a Static fruit of one size fly together
def g_pol():
    F=[];W,H=130,150;fl=H-6
    for t in range(66):
        p=Pic(W,H);p.floor(46,20,110);p.floor(fl)
        q=('act',t-10) if 10<=t<22 else ('rest',t//4) if t<10 else ('restb',t//4) if t<50 else ('actb',t-50) if t<62 else ('rest',t//4)
        p.part('poles',q[0],q[1],65,45);p.fruit(6,65,fl-19)
        k=max(0,min(1,(t-22)/10))**2
        if t<32:
            for s in(-1,1):
                x,y=arc(65+48*s,fl-12,65+12*s,fl-62,8,k);p.fruit(3,x,y,rot=-round(s*k*180)//45*45)
        else:p.fruit(4,65+min(44,max(0,t-36)*3.4),min(fl-14,fl-64+(t-32)*1+max(0,t-36)**2*.75)-hop(t,32))
        F.append(p.im)
    return F
# ---- ripple effect: the pile goes up, a strong wave, then two smaller ones with the next drops
def g_rip():
    F=[];W,H=136,170;fl=H-6;PL=((5,24,17),(3,55,12),(6,86,19),(4,118,14),(2,70,46),(4,40,42),(3,104,46))
    EV=[(8,'wavestrong',26),(42,'wavehalf',12),(70,'wavefaint',6)]
    for t in range(96):
        p=Pic(W,H);p.floor(44,24,112);p.wall(0,50,fl);p.wall(W-3,50,fl);p.floor(fl)
        q=('rest',t//4)
        for t0,nm,h in EV:
            if t0<=t<t0+12 and nm!='wavefaint':q=('act',t-t0)
        p.part('after',q[0],q[1],68,43)
        up=0
        for t0,nm,h in EV:
            s=t-t0-2
            if 0<=s<14:up=h*4*(s/14)*(1-s/14)
        for t0,nm,h in EV:
            s=t-t0-2
            if 0<=s<20 and fl-5-s*4.6>56:p.part('after',nm,s%8,3+65,round(fl-5-s*4.6))
        for n,(l,x,y) in enumerate(PL):p.fruit(l,x,fl-y-up*(1+.16*(n%3)),rot=(15*(n%3-1) if up>6 else 0)*0)
        for t0,nm,h in EV:
            s=t-t0-2
            if 0<=s<6 and nm!='wavefaint':
                for x in((30,68,106) if nm=='wavestrong' else (68,)):p.part('after','dust',s,x,fl-1)
        F.append(p.im)
    return F
# ---- pulp fiction: the pairs merge at once, the one left over is juiced
def g_pulp():
    F=[];W,H=130,156;fl=H-6;C_='#8a60d0'
    def jug(p,l,k=None):
        if k is None:p.part('jbar','rest',0,65,51);l is not None and p.part('jbar','juice',l,65,51,col=C_)
        else:p.part('jbar','act',k,65,51);p.part('jbar','whirl',k,65,51,col=C_)
    for t in range(72):
        p=Pic(W,H);p.floor(52,20,110);p.floor(fl)
        if t<34:jug(p,None if t<20 else min(3,(t-20)//3))
        elif t<58:jug(p,3,(t-34)%12)
        else:jug(p,3)
        p.fruit(5,112,fl-17)
        if t<10:p.fruit(2,18,fl-10);p.fruit(2,38,fl-10);p.fruit(2,64,fl-10)
        else:
            p.fruit(3,28,fl-12-hop(t,10))
            if t<14:p.fruit(2,64,fl-10)
            elif t<22:
                # juiced: drops of its own colour go up to the jug
                s=t-14
                for n in range(5):
                    k=min(1,max(0,(s-n*.5)/5));x,y=arc(64+(n-2)*4,fl-10,65,54,0,k)
                    if k<1:p.part('cleanc','drop',1,round(x),round(y),col=C_)
        F.append(p.im)
    return F
GIF=dict(cleanc=g_cut,fusebox=g_fuse,double2=g_dbl,poles=g_pol,after=g_rip,jbar=g_pulp)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def scut(st):return (lambda p:(p.fruit(4,30,30),p.part('cleanc','slash',1,30,30))) if not st else (lambda p:(p.part('cleanc','sliceL',0,12,14,col='#fb8500'),p.part('cleanc','sliceL',1,30,10,col='#fb8500'),p.part('cleanc','sliceR',2,46,12,col='#fb8500'),p.part('cleanc','drop',0,20,28,col='#fb8500'),p.part('cleanc','drop',1,36,28,col='#fb8500')))
def sfus(st):return lambda p:(p.part('fusebox','wire',3 if st else 0,46,49),p.part('fusebox','act' if st else 'rest',5 if st else 0,30,48))
def sdbl(st):return (lambda p:(p.fruit(4,40,30),p.part('double2','slide27',1,40,30))) if not st else (lambda p:(p.part('double2','star',2,16,10),p.part('double2','ring',3,44,10),p.part('double2','spark',3,28,26)))
def spol(st):return lambda p:p.part('poles','act' if st else 'rest',2 if st else 0,30,50)
def saft(st):return lambda p:p.part('after','act' if st else 'rest',3 if st else 0,30,50)
def sjb(st):return lambda p:(p.part('jbar','act',1,30,50),p.part('jbar','whirl',1,30,50,col='#fb8500')) if st else (p.part('jbar','rest',0,30,50),p.part('jbar','juice',2,30,50,col='#e0405c'))
SHEET={k:(lambda f:lambda:[clear(140,120,f(0)),clear(140,120,f(1))])(f) for k,f in dict(cleanc=scut,fusebox=sfus,double2=sdbl,poles=spol,after=saft,jbar=sjb).items()}
