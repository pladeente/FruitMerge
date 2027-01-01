"""What the player sees of batch 6: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch6 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(museum='Museum Piece',rope='Rope Bridge',replay='Instant Replay',fossil='Fossil',offb='Off Balance',ayce='All You Can Eat')
OPEN={'crack16','crack30','crack42','crack56','line','tear','seg'}   # cracks are open lines, the picture on the screen has no line of its own, the bridge piece repeats
AIR={('offb','pebbles'),('offb','level'),('replay','line'),('replay','tear'),('rope','post'),('rope','seg')}   # they never stand on the ground
HALVES=dict(museum=['anchor','still2'],rope=['tether','sbirch'],replay=['rewind','echo'],fossil=['petrify','geode'],offb=['tilt','linger'],ayce=['sample','punnet']);NEAR=dict(offb=['slevel'],ayce=['feast'],fossil=['hstone'])
CL=(0,0,0,0)
arc=lambda x0,y0,x1,y1,h,k:(x0+(x1-x0)*k,y0+(y1-y0)*k-h*4*k*(1-k))
hop=lambda t,t0:[3,4,3,1][int(t-t0)] if 0<=t-t0<4 else 0
def dyed(p,l,cx,cy,ramp):
    """fruit l in one colour: stone or gold. In the game its own stone and gold looks are used"""
    f=FR[l].copy();px=f.load();V=sorted(r*3+g*6+b_ for r,g,b_,a in f.getdata() if a);lo,hi=V[len(V)//50],V[-len(V)//10]
    for y in range(f.size[1]):
        for x in range(f.size[0]):
            r,g,b_,a=px[x,y]
            if a:px[x,y]=hx(ramp[min(len(ramp)-1,int(max(0,(r*3+g*6+b_-lo)/(hi-lo+1))*len(ramp)))])
    p.im.alpha_composite(f,(round(cx-f.size[0]/2),round(cy-f.size[1]/2)))
STONE=['#2a1a3a','#5f5a6b','#7a7586','#8f8a99','#aaa5b6','#c9c3d4'];GOLD=['#2a1a3a','#a85f00','#e09600','#ffc21a','#ffd43b','#fff3a0']
# ---- museum piece: the tapped fruit gets its plaque and stays where it is when the fruit under it goes
def g_mus():
    F=[];W,H=130,186;fl=H-6
    for t in range(66):
        p=Pic(W,H);p.floor(50,16,114);p.floor(fl)
        p.part('museum',*(('act',t-8) if 8<=t<20 else ('act',t-50) if 50<=t<62 else ('rest',t//5)),65,49)
        y=fl-28-17
        if t<28:
            p.fruit(4,65,fl-14);p.fruit(4,116,fl-14) if 0 else None
            if t>=20:p.fruit(4,33,min(fl-14,62+1.9*(t-20)**2))
        else:
            k=min(1,(t-28)/6);p.fruit(5,48-20*ease(k),fl-17-hop(t,28))
        if t<50:
            p.fruit(5,65,y)
            if t>=42:p.fruit(5,65,min(y-32,62+2*(t-42)**2)) if t<50 else None
        else:p.fruit(6,65,y-hop(t,50)*0)
        if t>=10:p.part('museum','plaque',0,65,round(y+(13 if t<50 else 15)-(1 if t==10 else 0)))
        F.append(p.im)
    return F
# ---- rope bridge: it gets shorter, two cherries far apart merge on it, then it breaks
def g_rope():
    F=[];W,H=168,150;fl=H-6;cx=84;y0=fl-60
    top=lambda D,x:y0-1+D*(1-(x/30)**2)
    for t in range(72):
        p=Pic(W,H);p.floor(fl)
        for s in(-1,1):p.fruit(6,cx+s*48,fl-19);p.fruit(4,cx+s*45,fl-38-13)
        D=14 if t<12 else 8
        if t<34:p.part('rope','hang3' if t<12 else 'hang2',t//4,cx,y0)
        elif t<42:p.part('rope','act',t-34,cx,y0)
        elif t<54:p.part('rope','hang2',t//4,cx,y0)
        elif t<62:p.part('rope','snap',t-54,cx,y0)
        else:p.part('rope','snap',7,cx,y0)
        for s in(-1,1):p.part('rope','post',0,cx+s*31,y0)
        for s,t0 in((-1,2),(1,14)):
            if t0<=t<38:p.fruit(1,cx+s*16,min(top(D,16)-8,10+1.5*(t-t0)**2)) if t<34 else p.fruit(1,cx+s*(16-3*(t-33)),top(8,16-3*(t-33))-8)
        if 38<=t:
            y=top(8,0)-10;p.fruit(2,cx,y-hop(t,38) if t<54 else min(fl-10,y+1.6*(t-54)**2))
        F.append(p.im)
    return F
# ---- instant replay: the last drop merged badly, the screen runs it backwards
def g_rep():
    F=[];W,H=134,186;fl=H-6
    def jar(p,t):
        p.fruit(6,22,fl-19);p.fruit(0,72,fl-6);p.fruit(4,92,fl-14);p.fruit(3,118,fl-12)
        if t<12:p.fruit(3,53,fl-12);p.fruit(3,53,64+max(0,t-4)**2*1.7 if t<11 else fl-36)
        else:p.fruit(4,53,fl-14-hop(t,12))
    for t in range(72):
        p=Pic(W,H);p.floor(50,18,116);p.floor(fl)
        k=t if t<26 else max(0,16-(t-26)*1.4) if t<40 else 0
        if t<42:jar(p,k)
        else:
            p.fruit(6,22,fl-19);p.fruit(0,72,fl-6);p.fruit(3,53,fl-12)
            if t<60:p.fruit(4,92,fl-14)
            if t<56:p.fruit(3,118,fl-12);p.fruit(3,min(118,53+(t-42)*11),64 if t<49 else min(fl-34,64+2*(t-49)**2))
            elif t<60:p.fruit(4,118,fl-14-hop(t,56))
            else:p.fruit(5,106,fl-17-hop(t,60))
        scr=p.im.crop((0,54,W,H)).resize((18,13),Image.BOX)
        act=26<=t<40
        p.part('replay','act' if act else 'rest',t-26 if act else 0,67,49);p.im.paste(scr,(67-12,49-22))
        p.part('replay','tear' if act else 'line',t-26 if act else t//2,67,49);F.append(p.im)
    return F
# ---- fossil: a fruit turns to stone, three merges beside it crack it open, gold and a size bigger
def g_fos():
    F=[];W,H=138,124;fl=H-6;sx,sy=92,fl-14
    for t in range(66):
        p=Pic(W,H);p.floor(fl)
        T=(16,28,40);n=sum(t>=q for q in T);X=44
        l=n+1
        s=t-40
        if s>=0 and s<8:p.part('fossil','shine',s,sx,fl-17);p.im.paste(CREAM,(0,fl,W,H));p.floor(fl)
        if t<6:p.fruit(4,sx,sy)
        elif s<0:dyed(p,4,sx,sy,STONE)
        elif s>2:dyed(p,5,sx,fl-17-hop(t,43),GOLD)
        if 1<=n<3:p.part('fossil','crack30',n-1,sx,sy)
        p.fruit(l,X,fl-AR[l]/2-(hop(t,T[n-1]) if n else 0))
        if n<3:
            q=T[n]-7
            if t>=q:p.fruit(l,X,min(fl-AR[l]*1.45,-8+2.3*(t-q)**2))
        for m in range(2):
            z=t-T[m]
            if 0<=z<8:
                for c,vx in(('chip1',-2.4),('chip1',2.2)):
                    y=sy-10-4*z+.9*z*z
                    if y<fl-3:p.part('fossil',c,z//2,round(sx+vx*z*2),round(y))
        if s>=1:
            for c,vx,vy in(('chip1',-4.4,-5),('chip2',-2.2,-8),('leaf',1.2,-8.6),('chip3',3.4,-6.4),('chip2',4.2,-3.4),('chip3',-3.8,-2.6)):
                x=sx+vx*s;y=sy+vy*s+.62*s*s
                if y<fl-4 and 7<x<W-8 and y>7:p.part('fossil',c,s//2,round(x),round(y))
        F.append(p.im)
    return F
# ---- off balance: every heavy drop leans the jar to its side, the boulder rolls under it
def g_off():
    F=[];W,H=176,178;jw,jh=112,104
    for t in range(74):
        p=Pic(W,H)
        # the lean: to the right after the first drop, to the left after the second
        def go(s,a0,a1):
            k=min(1,s/7);return a0+(a1-a0)*ease(k)+(a1-a0)*.16*math.sin(min(1,max(0,(s-5)/7))*pi)
        a=0 if t<16 else go(t-16,0,6) if t<44 else go(t-44,6,-6)
        j=Pic(jw+40,jh+40,CL);ox,oy=20,26;fl=oy+jh-4
        j.floor(fl,ox,ox+jw);j.wall(ox,oy,fl);j.wall(ox+jw-3,oy,fl);j.floor(oy,ox-4,ox+12);j.floor(oy,ox+jw-12,ox+jw+4)
        n=max(0,min(6,3-round(a/2.2)));j.floor(oy-3,ox+jw//2-20,ox+jw//2+20);j.part('offb','level',n,ox+jw//2,oy-4)
        g=max(0,min(1,a/6)) if t<44 else 1
        j.fruit(3,ox+36+20*g,fl-12)
        if t>=9:j.fruit(6,ox+73+14*g,min(fl-19,oy+14+1.7*(t-9)**2))
        if t>=36:j.fruit(7,ox+24,min(fl-22,oy+14+1.6*(t-36)**2))
        # only this preview turns the jar as a picture: in the game the jar leans by itself
        r=j.im.rotate(-a,0,center=(ox+jw/2,fl+3))
        s=t-16 if t<44 else t-44;sd='right' if t<44 else 'left'
        by=H-3
        if t>=16 and s<12:p.part('offb',sd,min(3,s//3),W//2,by)
        else:p.part('offb','rest',0,W//2,by)
        p.im.alpha_composite(r,(W//2-ox-jw//2,by-26-fl-2-(2 if t>=16 and s<12 else 0)))
        if t>=16 and s<10:p.part('offb','pebbles',s//2,W//2,by)
        F.append(p.im)
    return F
# ---- all you can eat: every small fruit dropped for free lands on the heap too
def g_ayce():
    F=[];W,H=130,186;fl=H-6;XS=[(0,14),(1,38),(0,62),(2,84),(1,108),(2,112)]
    Y=[fl-6,fl-8,fl-6,fl-10,fl-8,fl-26]
    for t in range(90):
        p=Pic(W,H);p.floor(56,16,114);p.floor(fl)
        n=(t-4)//11;k=(t-4)%11
        if t<4:q=('stage',0)
        elif n<6:q=('act%d'%(n+1),k-3) if k>=3 else ('stage',n)
        elif t<74:q=('stage',6)
        else:q=('done',min(5,t-74))
        p.part('ayce',q[0],q[1],65,55)
        for m,(l,x) in enumerate(XS):
            s=t-4-11*m
            if s>=0:p.fruit(l,x,min(Y[m],70+1.5*s*s))
        F.append(p.im)
    return F
GIF=dict(museum=g_mus,rope=g_rope,replay=g_rep,fossil=g_fos,offb=g_off,ayce=g_ayce)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def smus(st):return lambda p:p.part('museum','act' if st else 'rest',5 if st else 0,40,60)
def srop(st):return (lambda p:[p.part('rope','act',3,50,30)]+[p.part('rope','post',0,50+s*31,30) for s in(-1,1)]) if not st else (lambda p:[p.part('rope','snap',4,50,30)]+[p.part('rope','post',0,50+s*31,30) for s in(-1,1)])
def srep(st):return lambda p:(p.part('replay','act' if st else 'rest',1 if st else 0,40,60),p.part('replay','tear' if st else 'line',1 if st else 3,40,60))
def sfos(st):return (lambda p:(dyed(p,7,40,40,STONE),p.part('fossil','crack42',1,40,40))) if not st else (lambda p:(p.part('fossil','shine',3,40,40),p.part('fossil','leaf',0,70,16),p.part('fossil','chip3',1,78,36),p.part('fossil','chip2',2,68,58)))
def soff(st):return (lambda p:p.part('offb','right',2,60,60)) if not st else (lambda p:p.part('offb','level',1,40,40))
def sayc(st):return lambda p:p.part('ayce','stage' if not st else 'done',6 if not st else 1,40,64)
SHEET={k:(lambda f:lambda:[clear(140,120,f(0)),clear(140,120,f(1))])(f) for k,f in dict(museum=smus,rope=srop,replay=srep,fossil=sfos,offb=soff,ayce=sayc).items()}
