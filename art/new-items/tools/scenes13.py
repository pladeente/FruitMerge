"""What the player sees of batch 13: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
import batch13 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(vaultr='Gold Fever',tight='Tightrope')
OPEN={('vaultr','gild%d'%n) for n in(16,30,42,56)};AIR=set()
HALVES=dict(vaultr=['fknox','gdig']);NEAR=dict(vaultr=['gstd','bump'],tight=['cbomb','under'])
CL=(0,0,0,0)
hop=lambda t,t0:[3,4,3,1][int(t-t0)] if 0<=t-t0<4 else 0
def merge(p,t,t0,l,x,fl,top=59):
    """two of size l become one of l+1 at step t0"""
    if t<t0:
        p.fruit(l,x,fl-AR[l]/2)
        if t>=t0-7:p.fruit(l,x,min(fl-AR[l]*1.45,top+AR[l]/2+1.9*(t-t0+7)**2))
    else:p.fruit(l+1,x,fl-AR[l+1]/2-hop(t,t0))
def golden(l):
    """a stand-in for the game's gold fruit"""
    o=FR[l].copy();px=o.load()
    for x in range(o.width):
        for y in range(o.height):
            r,g,b_,a=px[x,y]
            if a:v=(r*.35+g*.5+b_*.15)/255;px[x,y]=hx(['#5a2c10','#a85a12','#e09600','#ffd43b','#fff3a0'][min(4,int(v*5.2))])
    return o
# ---- gold fever: gold runs over the fruit next to a gold one, and the cart fills up stage by stage
def g_va():
    F=[];W,H=130,190;fl=H-6;T0=(6,30,54,78,102);GD={};S=[(0,2,13),(1,4,31),(2,5,64),(3,7,105)]
    for l in(2,4,5,7):GD[l]=golden(l)
    for t in range(130):
        p=Pic(W,H);p.floor(54,10,120);p.floor(fl)
        n=sum(t>=a for a in T0);q=next((('act%d'%(i+1),t-a) for i,a in enumerate(T0) if a<=t<a+16),('stage',max(0,n-1)))
        if q[0]=='stage' and n<5 and n and t>=T0[n-1]+16:q=('stage',min(4,n))
        p.part('vaultr',q[0],q[1],65,53)
        for i,l,x in S:
            cy=fl-AR[l]/2;a=T0[i]+10
            if t<a:p.fruit(l,x,cy)
            elif t<a+8 and i:
                d={4:30,5:30,7:42}[l];p.fruit(l,x,cy);p.part('vaultr','gild%d'%d,min(5,(t-a)),round(x),round(cy))
            else:p.im.alpha_composite(GD[l],(round(x-AR[l]/2),round(cy-AR[l]/2)))
        F.append(p.im)
    return F
# ---- tightrope: the pile goes over the line, a merge brings it back under, and the cherry bows
def g_ti():
    F=[];W,H=150,200;fl=H-6;ry=54;L,R=10,140;line=ry+46
    for t in range(104):
        p=Pic(W,H);p.floor(ry,L-3,R+3);p.floor(fl,L-3,R+3)
        for x in(L-3,R+1):p.im.paste(hx('#e3b48e'),(x,ry+3,x+2,fl))
        over=26<=t<66
        for x in range(L+2,R-2,6):p.im.paste(hx('#e63946' if not over or t%4<2 else '#ffb03a'),(x,line,x+3,line+1))
        for l,x,y in((6,31,fl-19),(5,67,fl-17),(6,103,fl-19),(4,128,fl-12-AR[3]-10)):p.fruit(l,x,y)
        p.fruit(3,128,fl-12)
        # the stack in the middle
        y0=fl-34
        p.fruit(4,52,y0-12);p.fruit(5,86,y0-16)
        if t<66:
            p.fruit(3,66,y0-34);a=18
            if t>=a:p.fruit(3,68,min(y0-34-23,ry+18+1.9*(t-a)**2))
        else:p.fruit(4,66,y0-37-hop(t,66))
        q=('rest',t//3) if t<26 else ('over',t-26) if t<66 else ('act',t-66) if t<78 else ('rest',(t-78)//3)
        p.part('tight',q[0],q[1],75,ry-1);F.append(p.im)
    return F
GIF=dict(vaultr=g_va,tight=g_ti)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);return p.im.crop(p.im.getbbox())
SHEET=dict(vaultr=lambda:[clear(80,70,lambda p:p.part('vaultr','stage',3,40,60)),clear(80,70,lambda p:p.part('vaultr','act5',10,40,60))],
 tight=lambda:[clear(150,70,lambda p:p.part('tight','rest',0,75,60)),clear(150,70,lambda p:p.part('tight','over',1,75,60))])
