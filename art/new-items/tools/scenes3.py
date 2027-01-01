"""What the player sees of batch 3: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch3 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(flip='Flippers',pinm='Pinball Machine',ping='Ping Pong',plank='Plank',boomer='Boomerang',joyst='Joystick')
OPEN={'mid','leftout','rightout'}   # mid repeats, the flippers come up through the floor
OPEN|={('plank','left'),('plank','right')}   # they join the middle
HALVES=dict(pinm=['ricochet','trick','pinball'],ping=['sling','ricochet']);NEAR=dict(flip=['pinball'],pinm=['slotm'],ping=['lob'],plank=['shelf','bribe'],boomer=['lucky','crumble'],joyst=['lodestar','wire'])
CL=(0,0,0,0)
arc=lambda x0,y0,x1,y1,h,k:(x0+(x1-x0)*k,y0+(y1-y0)*k-h*4*k*(1-k))
# ---- flippers: out, six flicks, a lamp goes with each, in again
def g_flip():
    F=[];W,H=138,152;fl=H-6;L,R_=12,W-12;y0=fl-1
    fa=(2,0);S1=(44,y0-23);S2=(W-44,y0-23);T=14
    for t in range(6+6*T+10+10):
        p=Pic(W,H);p.floor(fl,0,W);p.wall(0,20,fl);p.wall(W-3,20,fl)
        p.part('flip','bar',0,W//2,22);n=(t-10)//T;ph=(t-10)%T
        for k in range(6):
            if t>=10 and k<n or t>=10+6*T:q=('lampoff',0)
            elif t>=10 and k==n and ph>=2:q=('lampout',(ph-2)//3) if ph<11 else ('lampoff',0)
            else:q=('lampon',0)
            p.part('flip',q[0],q[1],W//2-22+k*9,17)
        for s,nm,x in((0,'left',L),(1,'right',R_)):
            if t<6:q=(nm+'out',t)
            elif t>=10+6*T+4:
                e=t-(10+6*T+4)
                if e>5:continue
                q=(nm+'out',5-e)
            elif 0<=n<6 and n%2==s and ph<8:q=(nm,ph)
            else:q=(nm,0)
            p.part('flip',q[0],q[1],x,y0)
        # the grape goes from one to the other, a strawberry after it
        for l,dx,dh,dt in((2,0,0,0),(1,18,32,1)):
            A=(36+dx,y0-25+dx*.36+(2 if l==1 else 0));B_=(W-36-dx,A[1])
            if t<10+2+dt:
                k=max(0,t-2)/8;x,y=A[0],min(A[1],A[1]-60+.95*(t**2)) if 1 else 0
            elif n>=6 or t>=10+6*T:
                e=t-(10+6*T);x,y=A;y=min(fl-AR[l]/2,A[1]+max(0,e-4)*3.2);x=A[0]+min(14,max(0,e-4)*2.4)+(12 if l==1 and e>7 else 0)
            else:
                tt=t-10-2-dt;m=tt//T;ps=tt%T;a,c=(A,B_) if m%2==0 else (B_,A);k=min(1,ps/(T-2));x,y=arc(*a,*c,62+dh,k)
            p.fruit(l,x,y)
        F.append(p.im)
    return F
# ---- pinball machine: a thrown strawberry hits three bumpers, the table goes off
def g_pinm():
    F=[];W,H=150,156;fl=H-6;FR_=((6,26,19,'40'),(8,76,23,'46'),(9,123,26,'52'))
    PT=[(8,70,0),(40,112,10),(88,60,0),(98,104,20),(140,58,0)]
    SEG=[((-8,84),(33,105),10,0),((33,105),(68,97),8,1),((68,97),(116,91),12,2),((116,91),(158,70),14,None)]
    for t in range(72):
        p=Pic(W,H);p.floor(46,20,130);p.floor(fl);a=t-26
        p.part('pinm','act',a,75,45) if 0<=a<14 else p.part('pinm','rest',t//3,75,45)
        hits={22:0,30:1,42:2}
        for n,(l,x,h,D) in enumerate(FR_):
            p.fruit(l,x,fl-h)
            for h0,m in hits.items():
                if m==n and 0<=t-h0<8:p.part('pinm','bump'+D,(t-h0)//2,x,fl-h)
        for (p0,p1,du,_),t0 in zip(SEG,(12,22,30,42)):
            if t0<=t<t0+du:
                k=(t-t0)/du;x,y=arc(*p0,*p1,[10,16,24,20][(12,22,30,42).index(t0)],k);p.fruit(1,x,y,rot=(-(t*40))%360//45*45)
        F.append(p.im)
    return F
# ---- ping pong: the bats answer every wall the thrown grape hits
def g_ping():
    F=[];W,H=150,150;fl=H-6;PL_=((5,24,17),(6,76,19),(5,126,17))
    hits=[(20,(30,101),0),(32,(75,96),1),(44,(120,101),0)]
    for t in range(74):
        p=Pic(W,H);p.floor(50,4,146);p.floor(fl)
        for s,nm,x in((0,'left',18),(1,'right',132)):
            q=(nm,t//4)
            for h,_,w in hits:
                if w==s and 0<=t-h<8:q=(nm+'act',t-h)
            p.part('ping',q[0],q[1],x,49)
        p.part('ping','net',0,75,49)
        # the little ball over the net, from one bat to the other
        for h0,d in((24,1),(36,-1),(48,1)):
            if h0<=t<h0+11:x,y=arc(75-46*d,33,75+46*d,33,12,(t-h0)/11);p.part('ping','ball',0,round(x),round(y))
        for l,x,h in PL_:p.fruit(l,x,fl-h)
        TH=[((-10,70),(30,101),14,8,6),((30,101),(75,96),20,12,20),((75,96),(120,101),32,12,20),((120,101),(160,70),44,10,8)]
        for p0,p1,t0,du,h in [(TH[0][0],TH[0][1],12,8,10)]+[(a,b_,c,d,e) for a,b_,c,d,e in TH[1:]]:
            if t0<=t<t0+du:x,y=arc(*p0,*p1,h,(t-t0)/du);p.fruit(2,x,y,rot=(-t*30)%360//45*45)
        for h,(x,y),_ in hits:
            if 0<=t-h<8:p.part('ping','ball',(t-h)//2,x,y+4-(t-h)*3)
        F.append(p.im)
    return F
# ---- plank: swiped into the jar, it bends with every fruit, then it goes
def g_plank():
    F=[];W,H=136,150;fl=H-6;cx,cy=68,62;DR=[(3,40,16),(2,92,26),(4,70,36),(1,54,46),(2,84,56),(1,69,66)];base=[(6,28,19),(5,68,17),(6,108,19)]
    for t in range(104):
        p=Pic(W,H);p.floor(fl);p.wall(0,20,fl);p.wall(W-3,20,fl)
        for l,x,h in base:p.fruit(l,x,fl-h)
        st=sum(t>=d[2]+7 for d in DR);st=min(5,st-1 if st else 0);brk=t>=86
        sag=lambda x:b.SAG[st]*(1-((x-cx)/39)**2)
        rows={3:12,2:10,4:14,1:8}
        for n,(l,x,t0) in enumerate(DR):
            if t<t0:continue
            r=rows[l];top=cy-4-r+(sag(x) if not brk else 11*(1-((x-cx)/39)**2))
            if n>=3:top=cy-4-r-[0,0,0,19,15,27][n]+(sag(x)*.9 if not brk else 9)   # the last three lie on the first
            y=min(top,-10+.95*(t-t0)**2*1.6)
            if brk:y=min(top+.75*(t-86)**2,[fl-52,fl-50,fl-50,fl-70,fl-68,fl-80][n])
            p.fruit(l,x,y)
        if t<8:
            e=min(80,t*12)
            if e>0:
                x0=cx-40;p.part('plank','left',0,x0+2,cy);n=x0+15
                while n<x0+e-14:
                    f=P['plank','mid']['f'][0];w=min(16,x0+e-14-n);p.im.alpha_composite(f.crop((0,0,w,11)),(n,cy-5));n+=16
                if e>=30:p.part('plank','right',0,x0+e-2 if e<80 else cx+38,cy)
        elif not brk:p.part('plank','stage',st,cx,cy)
        elif t<94:p.part('plank','break',t-86,cx,cy)
        F.append(p.im)
    return F
# ---- boomerang: a thrown lemon finds nothing and comes back
def g_boom():
    F=[];W,H=150,130;fl=H-6;home=(22,22)
    for t in range(70):
        p=Pic(W,H);p.floor(fl)
        for l,x in((5,20),(4,52),(6,88)):p.fruit(l,x,fl-AR[l]/2)
        if t<10:x,y=home
        elif t<24:x,y=arc(*home,128,fl-12,20,(t-10)/14)
        elif t<32:x,y=128,fl-12
        elif t<50:
            k=ease((t-32)/18);x=128+(home[0]-128)*k;y=fl-12+(home[1]-fl+12)*k-26*math.sin(pi*k)
        else:x,y=home
        if 33<=t<50:
            # behind it: the dashes, turned the way it flies
            tr=P['boomer','trail']['f'][0 if t<46 else 1 if t<48 else 2].transpose(Image.FLIP_LEFT_RIGHT);p.im.alpha_composite(tr,(max(0,round(x)+14),max(0,round(y)-2)))
        p.fruit(3,x,y,rot=((t-10)*30)%360//45*45 if 10<=t<24 else 0)
        if 28<=t<50:p.part('boomer','spin',t,round(x+(16 if t>=32 else 16+(32-t)*4)),round(y-9))
        if 50<=t<58:p.part('boomer','catch',(t-50)//2,home[0]+17,home[1]-9)
        F.append(p.im)
    return F
# ---- joystick: it leans, the fruit goes with it
def g_joy():
    F=[];W,H=130,140;fl=H-6
    for t in range(72):
        p=Pic(W,H);p.floor(40,24,106);p.floor(fl)
        k=max(0,min(1,(t-10)/26));y=52+(fl-10-52-34)*k;x=40+(-16*math.sin(pi*min(1,k*2)) if k<.5 else 50*ease((k-.5)*2))
        a=0 if t<10 or t>=36 else 1 if t<12 else 2 if t<18 else 1 if t<20 else 0 if t<22 else 3 if t<25 else 4 if t<33 else 3
        q=('act',t-38) if 38<=t<46 else ('lean',a) if a else ('press',t//3%2) if 46<=t<46 else ('rest',t//4)
        p.part('joyst',q[0],q[1],65,39)
        for l,xx in((5,20),(4,54)):p.fruit(l,xx,fl-AR[l]/2)
        if t<37:p.fruit(2,90,fl-10);p.fruit(2,x,y)if t>=8 else p.fruit(2,40,52)
        else:p.fruit(3,90,fl-12)
        F.append(p.im)
    return F
GIF=dict(flip=g_flip,pinm=g_pinm,ping=g_ping,plank=g_plank,boomer=g_boom,joyst=g_joy)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def sflip(st):
    def f(p):
        p.part('flip','left',4 if st else 0,12,70);p.part('flip','right',4 if st else 0,112,70);p.part('flip','bar',0,62,12)
        for k in range(6):p.part('flip',*(('lampoff',0) if st and k==0 else ('lampout',0) if st and k==1 else ('lampon',0)),40+k*9,7)
    return f
def spin(st):return lambda p:(p.part('pinm','act' if st else 'rest',5 if st else 0,26,70),p.fruit(8,88,40),p.part('pinm','bump46',1,88,40) if st else None)
def sping(st):return lambda p:(p.part('ping','leftact' if st else 'left',3 if st else 0,20,40),p.part('ping','rightact' if st else 'right',1 if st else 0,100,40),p.part('ping','net',0,60,40),p.part('ping','ball',2 if st else 0,60,16))
def splank(st):return lambda p:p.part('plank','break',2,56,30) if st==2 else (p.part('plank','stage',5 if st else 0,46,30),p.fruit(3,50,24) if st else None)
def sboom(st):return lambda p:(p.part('boomer','spin',0,20,40),) if not st else (p.part('boomer','spin',3,50,20),p.part('boomer','trail',0,42,28),p.part('boomer','catch',1,90,24))
def sjoy(st):return lambda p:p.part('joyst','act',2,20,40) if st else p.part('joyst','rest',0,20,40)
SHEET={k:(lambda f:lambda:[clear(140,120,f(0)),clear(140,120,f(1))])(f) for k,f in dict(flip=sflip,pinm=spin,ping=sping,plank=splank,boomer=sboom,joyst=sjoy).items()}
