"""What the player sees of batch 2: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch2 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(globe='Snow Globe',freeze2='Freeze Frame',claw='Claw Machine',ubend='U-Bend',blower='Leaf Blower',dehyd='Dehydrator')
OPEN={'shutter','cable','rail','wrinkle16','wrinkle30','wrinkle42','wrinkle56'}   # cover the whole jar, repeat, or are lines only
HALVES={};NEAR=dict(globe=['seance'],freeze2=['window','paint'],claw=['reach'],ubend=['shoe','magnet'],blower=['dynamo'],dehyd=['pcook','hive'])
CL=(0,0,0,0)
def scaled(p,l,x,y,k,rot=0):
    f=FR[l];w=max(2,round(f.size[0]*k));f=f.resize((w,w),0);p.im.alpha_composite(f,(round(x-w/2),round(y-w/2)))
# ---- snow globe: the stand lets go, the jar turns over, the small ones are now below; then back
def g_globe():
    F=[];W,H=100,100;CX,CY=80,102;FL=CY+H//2
    A=[(5,18,17),(5,52,17),(4,84,14),(1,18,42),(2,52,44),(1,84,36)];B_=[(5,82,33),(5,48,37),(4,16,30),(1,82,8),(2,48,10),(1,16,8)]   # x from the left, height over the floor
    fl=[(i%5+1,(i*37)%W,(i*53)%H,1+(i%3)*.5,i) for i in range(16)]
    def jar(pos,up,t,snow):
        q=Pic(W+6,H+6,CL)
        if snow:
            for n,x,y,v,i in fl:q.part('globe','flake%d'%n,t//2+i,round((x+4*math.sin(t*.15+i))%(W-10))+8,round((y+v*t)%(H-10))+8)
        for l,x,y in pos:q.fruit(l,x+3,H-y+3,rot=180 if up else 0)
        for x in range(W+6):
            for j in range(3):
                for y in(j,H+5-j):q.im.putpixel((x,y),hx('#e3b48e' if j==0 else '#f6dcc0'))
        for y in range(H+6):
            for j in range(3):
                for x in(j,W+5-j):q.im.putpixel((x,y),hx('#e3b48e' if j==0 else '#f6dcc0'))
        return q.im
    def turn(pos,k,up):
        im=jar(pos,up,0,0);return im if k==0 else im.rotate(-180*k,0,expand=True)
    for t in range(84):
        p=Pic(160,172);s=t%42;back=t>=42;X,Y=(B_,A) if back else (A,B_);st=('stand',0);snow=s>=18 or back
        if s<6:im=jar(X,back,t,back)
        elif s<12:st=('open',s-6);im=jar(X,back,t,back)
        elif s<21:st=('open',5);k=ease((s-11)/10);im=turn(X,k,back)
        else:
            st=('grip',s-21) if s<27 else ('stand',0);e=s-21;pos=[]
            for (l,x0,y0),(l,x1,y1) in zip(X,Y):pos.append((l,x1,max(y1,H-y0-.9*e*e)))
            im=jar(pos,not back,t,True)
        lift=im.size[1]//2-53+(2 if 12<=s<21 else 0)
        p.part('globe',*st,CX,FL+4);p.im.alpha_composite(im,(CX-im.size[0]//2,CY-lift-im.size[1]//2));p.part('globe',*st,CX,FL+4,) if s<8 or s>=21 else None
        F.append(p.im)
    return F
# ---- freeze frame: the shutter, then three fruit are put in the air, then it all moves
def g_freeze():
    F=[];W,H=130,156;fl=H-3
    pile=[(6,20,19),(5,57,17),(6,94,19),(1,118,8),(4,37,47),(4,77,46)];put=[(2,28,62,'ring16',10),(4,104,76,'ring28',14),(6,62,50,'ring40',19)]
    rest_=[(2,13,48),(4,106,43),(6,57,79)]
    for t in range(88):
        p=Pic(W,H);p.floor(fl,3,W-3);p.wall(0,20,fl+3);p.wall(W-3,20,fl+3);on=12<=t<70
        for l,x,h in pile:p.fruit(l,x+2,fl-h)
        if t<70:
            e=min(t,14);p.fruit(1,100,22+e*2)   # one that was falling when it all stopped
        else:p.fruit(1,100+min(8,(t-70)*2),min(fl-65,50+.9*(t-70)**2))
        for n,(l,x,y,rg,r) in enumerate(put):
            a=t-20-n*15
            if 0<=a<8:p.part('freeze2',rg,t//2,x,y)
            elif a>=8 and t<70:
                p.fruit(l,x,y)
            elif t>=70:
                d=.9*(t-70)**2;X,h=rest_[n][1:];k=min(1,(t-70)/8);p.fruit(l,x+(X-x)*k,min(fl-h,y+d))
        if on:
            for c,x,y in(('tl',4,24),('tr',W-5,24),('bl',4,fl-2),('br',W-5,fl-2)):p.part('freeze2','corner'+c,0,x,y)
            p.part('freeze2','rec',t//6,W-34,30)
        if 8<=t<16:p.part('freeze2','shutter',t-8,W//2,H//2)
        F.append(p.im)
    return F
# ---- claw: down, grip, up, swing, and it slips out
def g_claw():
    F=[];W,H=168,156;fl=H-6;cy=b.CY[32];PILE=[(6,22,19),(5,66,17),(6,112,19),(4,150,14),(5,92,48)];gx,gy=92,fl-48
    top=30;dn=gy-cy
    for t in range(92):
        p=Pic(W,H);p.floor(fl)
        tx=130-(130-gx)*ease(min(1,t/10));hy=top;op=0;got=False;dx=0;sl=None
        if t>=10:hy=round(top+(dn-top)*ease(min(1,(t-10)/10)))
        if t>=22:op=min(3,(t-22)//2)
        if t>=30:got=True;hy=round(dn-(dn-top-6)*ease(min(1,(t-30)/12)))
        if t>=42:tx=gx-48*ease(min(1,(t-42)/14));dx=round(5*math.sin((t-42)*.55)*max(0,1-(t-42)/26))
        rel=t-64
        if rel>=0:sl=min(5,rel//2)
        if t>=80:op=0
        tx=round(tx)
        for x in range(0,W,16):p.part('claw','rail',0,x,5)
        y=14
        while y<hy:
            k=(y-14)/max(1,hy-14);f=P['claw','cable']['f'][0];f=f.crop((0,0,6,min(8,hy+1-y)));p.im.alpha_composite(f,(tx-3+round(dx*k),y));y+=8
        p.part('claw','trolley',tx//3,tx,9)
        for n,(l,x,h) in enumerate(PILE):
            if n==4 and t>=30:continue
            p.fruit(l,x,fl-h)
        q=('slip32',sl) if sl is not None and t<82 else ('claw32',op)
        p.part('claw',q[0],q[1],tx+dx,hy)
        if got:
            drop=0 if rel<7 else .9*(rel-7)**2;slide=0 if rel<0 else min(7,rel)*.9;p.fruit(5,tx+dx,min(hy+cy+slide+drop,fl-48) if rel>=7 else hy+cy+slide)
        if t<22:
            pass
        p.part('claw','front'+q[0][-2:] if q[0][0]=='c' else 'front'+q[0],q[1],tx+dx,hy)
        F.append(p.im)
    return F
# ---- u-bend: in at one, out of the other, and the lump goes round on the rim
def g_ubend():
    F=[];W,H=152,160;fl=H-6;A=(48,112);B_=(112,84)
    for t in range(72):
        p=Pic(W,H);p.floor(46,30,122);p.floor(fl);a=t-22
        p.part('ubend','act',a,76,45) if 0<=a<10 else p.part('ubend','rest',t//4,76,45)
        ma=('open',t-4) if 4<=t<10 else ('swallow',a) if 0<=a<4 else ('mouth',t//6);mb=('open',t-7) if 7<=t<13 else ('spit',a-7) if 7<=a<11 else ('mouth',t//6+1)
        for l,x in((5,18),(4,136),(4,78)):p.fruit(l,x,fl-AR[l]/2)
        if t>=4:p.part('ubend',*ma,*A)
        if t>=7:p.part('ubend',*mb,*B_)
        if t<22 and t>=12:p.fruit(3,A[0],58+.62*(t-12)**2)
        elif 0<=a<2:scaled(p,3,A[0],A[1],[.75,.45][a])
        e=a-8
        if e>=0:
            k=min(1,.55+e*.2);x=B_[0]-e*2.2 if e<8 else 94+0;y=min(fl-12,B_[1]+.62*e*e);x=max(106,B_[0]-e*1.4);scaled(p,3,x,y,k)
        F.append(p.im)
    return F
# ---- leaf blower: the cord, then three seconds of wind
def g_blow():
    F=[];W,H=168,150;fl=H-6
    for t in range(70):
        p=Pic(W,H);p.floor(46,30,138);p.floor(fl);a=t-6
        seq=[0,1,2,3]+[4,5,6,7]*9
        if 0<=a<40:p.part('blower','act',seq[a],80,45)
        elif 40<=a<43:p.part('blower','act',a-40+7,80,45)
        else:p.part('blower','rest',t//3,80,45)
        w=a-5
        if 0<=w<44:
            for n,(x,y) in enumerate(((16,90),(64,112),(104,80))):
                k=(w-n*4)%14
                if w>=n*4 and k<6 and w<40:p.part('blower','gust',k,x,y)
        for n,(l,x0,hh,d) in enumerate(((7,52,0,5),(0,24,1,0),(1,84,1,2),(0,110,1,4),(2,128,0,3))):
            r=AR[l]/2;q=max(0,w-d);x,y,rt=x0,fl-r,0
            if l==7:x=x0+18*ease(min(1,q/34));rt=-(x-x0)/r*57
            elif q>0 and w<60:
                k=min(1,q/30);x=x0+([0,109,124,139,156][n]-x0)*ease(min(1,k*1.15));y=fl-r-[0,62,48,30,16][n]*math.sin(pi*k);rt=-k*360*2
            p.fruit(l,x,y,rot=round(rt/15)*15)
        for n in range(5):
            q=w*3.4-n*17
            if 0<w and 0<q<W+10:p.part('blower','leaf%d'%(n+1),t//2+n,round(q),round(74+n*13+7*math.sin(q*.06+n)))
        F.append(p.im)
    return F
# ---- dehydrator: they shrink a fifth and wrinkle, then swell and push
def g_dry():
    F=[];W,H=164,126;fl=H-6;L=((2,18,'16'),(6,52,'30'),(9,114,'42'))
    for t in range(78):
        p=Pic(W,H);p.floor(46,40,124);p.floor(fl);a=t-6
        p.part('dehyd','act',a,82,45) if 0<=a<12 else p.part('dehyd','rest',t//6,82,45)
        s=t-14;k=1 if s<0 else 1-.2*ease(min(1,s/5)) if t<56 else [.84,.94,1.08,1.05,.98,1][min(5,t-56)];st=-1 if s<4 or t>=57 else min(2,(s-4)//11)
        for n,(l,x,D) in enumerate(L):
            e=[-5,-2,7][n]*(min(1,max(0,t-56)/4) if t>=56 else 0);w=AR[l]*k;scaled(p,l,x+e,fl-w/2,k)
            if st>=0:p.part('dehyd','wrinkle'+D,st,round(x+e),round(fl-w/2))
        F.append(p.im)
    return F
GIF=dict(globe=g_globe,freeze2=g_freeze,claw=g_claw,ubend=g_ubend,blower=g_blow,dehyd=g_dry)
def cut(id,pt,n):
    f=P[id,pt]['f'][n];return f.crop(f.getbbox())
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def sg(st):
    def f(p):
        p.part('globe','open' if st else 'stand',5 if st else 0,70,50)
        for k in range(5):p.part('globe','flake%d'%(k+1),st*2,30+k*20,20+(k%2)*8)
    return f
def sf(st):
    def f(p):
        for c,x,y in(('tl',4,4),('tr',95,4),('bl',4,75),('br',95,75)):p.part('freeze2','corner'+c,0,x,y)
        p.part('freeze2','rec',st,50,10);p.part('freeze2','ring28',0,50,42) if not st else p.fruit(4,50,42)
    return f
def sc_(st):
    def f(p):
        p.part('claw','claw32',3 if st else 0,40,10);p.fruit(5,40,10+b.CY[32]) if st else None;p.part('claw','front32',3 if st else 0,40,10)
    return f
def su(st):return lambda p:(p.part('ubend','act' if st else 'rest',4 if st else 0,24,56),p.part('ubend','spit' if st else 'mouth',1 if st else 0,76,36))
def sb(st):return lambda p:(p.part('blower','act' if st else 'rest',5 if st else 0,40,50),[p.part('blower','leaf%d'%(k+1),st,8+k*13+(st*0),62) for k in range(5)],p.part('blower','gust',2,90,34) if st else None)
def sd(st):return lambda p:(p.part('dehyd','act' if st else 'rest',5 if st else 0,20,50),scaled(p,9,70,29,.8) if st else p.fruit(9,72,28),p.part('dehyd','wrinkle42',2,70,29) if st else None)
SHEET=dict(globe=lambda:[clear(140,70,sg(0)),clear(140,70,sg(1))],freeze2=lambda:[clear(100,80,sf(0)),clear(100,80,sf(1))],claw=lambda:[clear(80,90,sc_(0)),clear(80,90,sc_(1))],ubend=lambda:[clear(110,70,su(0)),clear(110,70,su(1))],blower=lambda:[clear(140,80,sb(0)),clear(140,80,sb(1))],dehyd=lambda:[clear(110,60,sd(0)),clear(110,60,sd(1))])
