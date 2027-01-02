"""The six icons of batch 11, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
CRM=['#c7b08b','#ecd0a6','#fff2d8','#ffffff']
@icon
def happy(G):
    """one wide cocktail, yellow into pink, with a paper umbrella and a cherry"""
    line(G,8,4,11,12,W_[1])
    part(G,lambda:[G.put(i,j,['#ff4d8d','#ffffff','#ff8fab','#ffffff','#ff4d8d'][min(4,max(0,int(((i+.5-7.5)/(j*1.16)+1)*2.5)))]) for j in range(1,7) for i in range(1,15) if abs(i+.5-7.5)<=j*1.12 and not(j==6 and i in(4,10))])
    part(G,lambda:[rect(G,11,16,2,5,lambda i,j,w,h:'#ffffff' if i==0 else BL[4]),rect(G,7,21,10,2,lambda i,j,w,h:'#ffffff' if i<5 and j==0 else BL[4] if i<8 else BL[3])])
    def b():
        for j in range(8,17):
            w=10.4-(j-8)*1.13
            for i in range(1,23):
                d=i+.5-12
                if abs(d)<=w:G.put(i,j,'#ffffff' if abs(d)>w-1.3 and d<0 or j==8 and d<3 else BL[4] if abs(d)>w-1.3 or j==8 else '#fff3a0' if j==9 and d<2 else B[3] if j<11 else OR[2] if j<13 else '#ff8fab' if j<14 else '#ff4d8d')
    part(G,b)
    part(G,lambda:ell(G,18.4,6.6,3,3,lambda i,j,u,v,w:'#ffffff' if (u+.35)**2+(v+.35)**2<.09 else RD[3] if u+v<-.6 else RD[2] if u+v<.5 else RD[1]))
@icon
def auction(G):
    """an auctioneer's hammer comes down on a gold coin"""
    part(G,lambda:pipe(G,[(12,10,1.3),(21,18.6,1.6)],W_,None))
    def f(u,v):
        if abs(u)>6.6 or abs(v)>(3.7 if abs(u)>4.2 else 3):return None
        if 2.8<abs(u)<=4.2:return B[3] if v<0 else B[2]
        return W_[3] if v<-1.2 else W_[2] if v<1.2 else W_[1]
    part(G,lambda:turned(G,9.5,8.2,rad(-47),(-7,-5,7,5),f))
    part(G,lambda:[ell(G,7,20.4,6,2.3,lambda *a:B[1]),ell(G,7,19.2,6,2.3,lambda i,j,u,v,w:'#fff3a0' if u+v<-.5 else B[3] if u+v<.5 else B[2])])
@icon
def platter(G):
    """a cake stand of fruit: an orange and berries below, a peach on top"""
    part(G,lambda:poly(G,[(9,20),(15,20),(17,23),(7,23)],lambda i,j,u,v:STI[4] if i<12 else STI[3]))
    part(G,lambda:rect(G,11,9,2,10,lambda i,j,w,h:B[3] if i==0 else B[2]))
    part(G,lambda:ell(G,6.4,15.4,3.9,3.9,lambda i,j,u,v,w:OR[2] if u+v<-.4 else OR[1] if u+v<.6 else OR[0]))
    for x,y,R in((16,16.6,PU),(20,16.6,BL),(18,13.6,RD)):part(G,lambda:ell(G,x,y,2.3,2.3,lambda i,j,u,v,w:R[3] if u+v<-.3 else R[2] if u+v<.6 else R[1]))
    part(G,lambda:rect(G,1,18,22,2,lambda i,j,w,h:('#ffffff' if i<15 else STI[3]) if j==0 else B[3] if i<12 else B[2]))
    part(G,lambda:rect(G,5,10,14,1,lambda i,j,w,h:'#ffffff' if i<9 else STI[3]))
    part(G,lambda:ell(G,12,6,4,3.9,lambda i,j,u,v,w:CRM[1] if u+v<-.6 else OR[2] if u+v<.3 else RD[3]))
    part(G,lambda:G.px(['.gg','ggG'],12,1,dict(g=GR[3],G=GR[2])))
@icon
def ctop(G):
    """a cake stands on its own cherry"""
    part(G,lambda:ell(G,12,20,3.1,3,lambda i,j,u,v,w:'#ffffff' if (u+.35)**2+(v+.35)**2<.09 else RD[3] if u+v<-.6 else RD[2] if u+v<.5 else RD[1]))
    A=rad(9)
    def f(w,y0,y1,ice,dr):
        def g(u,v):
            if abs(u)>w or not y0<=v<y1:return None
            if v>=y1-2-dr[int((u+w)//3)%len(dr)]:return ice[0] if u<-w*.3 else ice[1] if u<w*.5 else ice[2]
            return CRM[2] if u<-w*.3 else CRM[1] if u<w*.5 else CRM[0]
        return g
    part(G,lambda:turned(G,12,9.4,A,(-12,-12,12,12),f(6.2,1,8,[W_[2],W_[1],W_[0]],(1,2,0,2))))
    part(G,lambda:turned(G,12,9.4,A,(-12,-12,12,12),f(9.6,-7.4,1,['#ffd3de','#ff8fab','#ff4d8d'],(1,3,0,2,1,3,0))))
@icon
def ashes2(G):
    """a cracked egg glows in a heap of ash"""
    part(G,lambda:ell(G,12,10,7,8.6,lambda i,j,u,v,w:CRM[3] if u+v<-.5 else CRM[2] if u+v<.4 else CRM[1]))
    Z=[(5.6,10),(8.4,7.4),(10.6,10.6),(13,6.6),(15,10.4),(18.4,8)]
    for w,c in((2.1,RD[2]),(1.5,OR[1]),(.9,'#fff3a0')):
        for a,b in zip(Z,Z[1:]):cap(G,*a,w,*b,w,lambda i,j,*_:c if G.get(i,j) not in(None,OUT) else None)
    line(G,13,6,12,3,lambda i,j,q:OR[1])
    def m(i,j,u,v):return DK[4] if j<17 and i<12 or i<5 and j<20 else DK[3] if i<15 and (i*3+j*5)%7 else DK[2]
    part(G,lambda:poly(G,[(1,23),(1.6,20),(5,16),(8,17.4),(12,15.6),(16,17.6),(19,16),(22.4,20),(23,23)],m))
    for x,y in((6,20),(13,19),(17,21)):G.put(x,y,OR[1])
@icon
def rgiant(G):
    """a great red star, a small planet passes in front"""
    def h(i,j):
        a=math.atan2(j+.5-12,i+.5-12);return 9.9+.55*math.sin(a*10)
    part(G,lambda:[G.put(i,j,B[3] if i+j<22 else OR[1]) for j in range(1,23) for i in range(1,23) if math.hypot(i+.5-12,j+.5-12)<=h(i,j)])
    def s(i,j,u,v,w):
        if (u+.25)**2/.12+(v+.45)**2/.03<1 or (u-.3)**2/.1+(v-.1)**2/.02<1:return OR[2]
        if (u+.1)**2/.2+(v-.5)**2/.02<1:return RD[1]
        return RD[3] if u+v<-.55 else RD[2] if u+v<.6 else RD[1]
    ell(G,12,12,8.4,8.4,s)
    part(G,lambda:ell(G,17,16.6,3.1,3,lambda i,j,u,v,w:BL[4] if u+v<-.5 else BL[3] if u+v<.5 else BL[1]))
