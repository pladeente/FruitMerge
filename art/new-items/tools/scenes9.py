"""What the player sees of batch 9: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch9 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(muscle='Muscle Memory',raise_='',nshift='Night Shift',extra='Extra Time',cabinet='Cabinet of Curiosities',campfire='Campfire Stories')
ITEMS={('raise' if k=='raise_' else k):('Raise the Bar' if k=='raise_' else v) for k,v in ITEMS.items()}
OPEN={('extra','lamps')}
AIR={('nshift',k+s) for k in('ring','brush','ringfree','brushfree','ringclimb','brushclimb') for s in 'LR'}|{('extra','lamps')}
HALVES={'muscle':['lowp','practice'],'raise':['weed','under'],'nshift':['rpos','bpos'],'extra':['stopw','timer'],'cabinet':['spec','herb'],'campfire':['stories','seance']};NEAR=dict(campfire=['bonfire'],cabinet=['abacus'])
CL=(0,0,0,0)
hop=lambda t,t0:[3,4,3,1][int(t-t0)] if 0<=t-t0<4 else 0
def merge(p,t,t0,l,x,fl,top=60):
    """two of size l become one of l+1 at step t0"""
    if t<t0:
        p.fruit(l,x,fl-AR[l]/2)
        if t>=t0-7:p.fruit(l,x,min(fl-AR[l]*1.45,top+1.9*(t-t0+7)**2))
    else:p.fruit(l+1,x,fl-AR[l+1]/2-hop(t,t0))
# ---- muscle memory: each merge of the same size puts a plate on and the bar goes up
def g_mu():
    F=[];W,H=130,180;fl=H-6;T=(10,30,50);X=(20,64,110)
    for t in range(74):
        p=Pic(W,H);p.floor(50,10,120);p.floor(fl);n=sum(t>=q for q in T)
        w=[q for q in T if q<=t<q+12]
        p.part('muscle','act%d'%(n+2) if w else 'stage',t-w[0] if w else n+2,65,49)
        for q,x in zip(T,X):merge(p,t,q,3,x,fl)
        F.append(p.im)
    return F
# ---- raise the bar: the smallest size is cleared, the bar goes up. A cherry lands, it falls
def g_ra():
    F=[];W,H=130,186;fl=H-6
    for t in range(92):
        p=Pic(W,H);p.floor(52,10,120);p.floor(fl)
        q=('stage',1) if t<12 else ('up2',t-12) if t<22 else ('stage',2) if t<36 else ('up3',t-36) if t<46 else ('stage',3) if t<66 else ('down3',t-66) if t<74 else ('stage',0) if t<84 else ('up1',t-84) if 0 else ('stage',0)
        p.part('raise',q[0],q[1],65,51)
        merge(p,t,10,1,24,fl) if t<27 else None
        if 27<=t<34:p.fruit(2,24,fl-10);p.fruit(2,24,min(fl-29,60+1.9*(t-27)**2))
        elif t>=34:p.fruit(3,24,fl-12-hop(t,34))
        p.fruit(4,56,fl-14);p.fruit(6,98,fl-19)
        if t>=56:p.fruit(0,76,min(fl-6,58+1.5*(t-56)**2))
        F.append(p.im)
    return F
# ---- night shift: the lantern flares, both go out, each carries a fruit to its twin, runs to the glass and climbs home
def g_ni():
    F=[];W,H=190,206;fl=H-6;ry=52;C=95;TC,TP,TR,TH=84,106,110,122
    for t in range(142):
        p=Pic(W,H);p.floor(ry+1,0,W);p.floor(fl);p.wall(1,ry+4,fl);p.wall(W-4,ry+4,fl)
        q=('rest',t//3) if t<18 else ('act',t-18) if t<30 else ('empty',(t-30)//3) if t<TH else ('home',t-TH) if t<TH+6 else ('rest',(t-TH-6)//3+2)
        p.part('nshift',q[0],q[1],C,ry)
        for left in(1,0):
            l,x0,x1,m,nm,s,up=(1,24,74,62,'ring',1,23) if left else (4,164,112,70,'brush',-1,27)
            out,inn=('L','R') if left else ('R','L')
            k=(t-36)/(m-4-36);r=AR[l]/2;tw=x1+s*6;wl=4 if left else W-5
            if t<36:
                p.fruit(l,x0,fl-r)
                if t>=28:   # down from the rim to its fruit
                    f=(t-27)/9;p.part('nshift',nm+'free'+out,2,round(C-s*(42+(abs(x0-C)-42)*f)),round(ry-4+(fl-ry+4)*f*f))
            elif k<1:
                x=round(x0+(x1-s*16-x0)*k);p.fruit(l,x+s*3,fl-up-r-[0,1,0,0,1,0][t//2%6]);p.part('nshift',nm+inn,t//2%6,x,fl)
            elif t<m:
                f=(t-(m-4))/4;p.fruit(l,round(x1-s*13+(tw-x1+s*13)*f),round(fl-up-r+up*f));p.part('nshift',nm+inn,0,x1-s*16,fl)
            elif t<TC:
                f=(t-m)/(TC-m);p.part('nshift',nm+'free'+out,t%6,round(x1-s*16+(wl+s*12-x1+s*16)*f),fl)
            elif t<TP:
                f=(t-TC)/(TP-TC);p.part('nshift',nm+'climb'+out,t%6,wl,round(fl-22-(fl-22-ry-26)*f))
            elif t<TR:p.part('nshift',nm+'peek',0,wl+s*14,ry)
            elif t<TH:
                f=(t-TR)/(TH-TR);p.part('nshift',nm+'free'+inn,t%6,round(wl+s*14+(C-s*44-wl-s*14)*f),ry)
            if t<m:p.fruit(l,tw,fl-r)
            else:p.fruit(l+1,tw,fl-AR[l+1]/2-hop(t,m))
        F.append(p.im)
    return F
# ---- extra time: it runs, a merge puts time back, then it rings
def g_ex():
    F=[];W,H=130,180;fl=H-6;n=10
    for t in range(100):
        p=Pic(W,H);p.floor(52,16,114);p.floor(fl)
        L=10 if t<8 else max(0,10-(t-8)//6) if t<32 else min(10,6+3) if t<38 else max(0,9-(t-38)//4)
        q=('rest',0) if t<8 else ('run',(t-8)//2) if t<32 else ('back',t-32) if t<38 else ('run',6+(t-38)//2) if t<74 else ('ring',t-74) if t<86 else ('rest',0)
        if t>=92:L=10
        p.part('extra',q[0],q[1]%8 if q[0]=='run' else q[1],65,51)
        if q[0]!='ring':p.part('extra','lamps',L,65,51)
        merge(p,t,32,2,64,fl);p.fruit(6,22,fl-19);p.fruit(5,106,fl-17)
        F.append(p.im)
    return F
# ---- cabinet: three new kinds, three drawers, then every drawer at once
def g_ca():
    F=[];W,H=130,180;fl=H-6;T=(10,26,42);X=(20,64,108);LV=(1,2,3);D=(1,5,9)
    for t in range(78):
        p=Pic(W,H);p.floor(52,16,114);p.floor(fl)
        w=[(q,d) for q,d in zip(T,D) if q<=t<q+12]
        if w:p.part('cabinet','open%d'%w[0][1],[0,1,2,2,3,3,3,2,2,4,1,5][t-w[0][0]],65,51)
        elif 58<=t<70:p.part('cabinet','all',t-58,65,51)
        else:p.part('cabinet','rest',0,65,51)
        for q,x,l in zip(T,X,LV):merge(p,t,q,l,x,fl)
        F.append(p.im)
    return F
# ---- campfire: a ghost goes down past the fire and up again, finds its twin, and the fire tells of it
def ghost(im):
    o=im.copy();px=o.load()
    for y in range(o.height):
        for x in range(o.width):
            r,g,b_,a=px[x,y]
            if a and (r,g,b_)!=(42,26,58):v=(r*3+g*6+b_)//10;px[x,y]=(min(255,150+v*100//255),min(255,140+v*110//255),min(255,190+v*65//255),a)
    return o
def g_cf():
    F=[];W,H=150,186;fl=H-6;l=3;AR2=AR[l]/2
    gh=ghost(FR[l])
    for t in range(92):
        p=Pic(W,H);p.floor(52,14,136);p.floor(fl)
        q=('leanL',t-14) if 14<=t<22 else ('leanR',t-40) if 40<=t<48 else ('act',t-60) if 60<=t<72 else ('rest',t//2)
        p.part('campfire',q[0],q[1]%6 if q[0]=='rest' else q[1],75,51)
        for L,x in((6,24),(7,70)):p.fruit(L,x,fl-AR[L]/2)
        up=fl-AR[7]-AR2+3
        if t<58:p.fruit(l,70,up)
        if t<8:g=(120,70)
        elif t<30:g=(120,min(fl-AR2,70+(t-8)*5.2))
        elif t<58:
            k=(t-30)/28;g=(120+(74-120)*min(1,k*1.15),fl-AR2+(up-10-fl+AR2)*min(1,k*1.3))
        else:g=None
        if g:
            p.im.alpha_composite(gh,(round(g[0]-AR2),round(g[1]-AR2)))
        if t>=58:p.fruit(5,70,fl-AR[7]-AR[5]/2+3-hop(t,58))
        F.append(p.im)
    return F
GIF={'muscle':g_mu,'raise':g_ra,'nshift':g_ni,'extra':g_ex,'cabinet':g_ca,'campfire':g_cf}
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
def many(L):return lambda p:[p.part(*a) for a in L]
SH={'muscle':([('muscle','stage',5,60,60)],[('muscle','act5',5,60,60)]),
 'raise':([('raise','stage',2,60,60)],[('raise','up3',4,60,60)]),
 'nshift':([('nshift','rest',0,60,60)],[('nshift','ringL',0,34,60),('nshift','brushclimbR',0,86,40)]),
 'extra':([('extra','rest',0,60,60),('extra','lamps',7,60,60)],[('extra','ring',5,60,60)]),
 'cabinet':([('cabinet','rest',0,60,60)],[('cabinet','all',5,60,60)]),
 'campfire':([('campfire','rest',0,60,60)],[('campfire','leanL',3,60,60)])}
SHEET={k:(lambda f:lambda:[clear(140,120,many(f[0])),clear(140,120,many(f[1]))])(f) for k,f in SH.items()}
