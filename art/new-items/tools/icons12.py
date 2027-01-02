"""The six icons of batch 12, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
CRM=['#c7b08b','#ecd0a6','#fff2d8','#ffffff']
@icon
def plus1(G):
    """two glasses touch: one of red, one of gold"""
    for x,y,a,R in((6.5,21.4,-5,RD),(17.5,21.4,5,B)):
        A=rad(-a)
        def f(u,v):
            if -1.6<=v<0:return ('#ffffff' if u<0 else BL[4]) if abs(u)<=3 else None
            if -7<=v<-1.6:return ('#ffffff' if u<0 else BL[4]) if abs(u)<=1 else None
            if -17<=v<-7:
                t=(-7-v)/10;h=4.6*min(1,(t*3.2+.12)**.5) if t<.6 else 4.6-(t-.6)*1.2
                if abs(u)>h:return None
                if v<-13.2:return '#ffffff' if u<-h+1.6 or v<-16.2 and u<1 else BL[4]
                return '#ffffff' if -h+.9<u<-h+2 and v<-10 else R[3] if v<-12.2 else R[2] if u<1.6 else R[1]
        part(G,lambda:turned(G,x,y+.6,A,(-6,-18,6,0),f))
    part(G,lambda:G.px(['.y.','ywy','.y.'],11,1,dict(y=B[3],w='#ffffff')))
@icon
def soup(G):
    """an iron pot over green flames, its soup in two colours"""
    PK_=['#ff4d8d','#ff8fab','#ffd3de'];T_=[TE[1],TE[2],'#c8f4ff']
    for x,h in((4,8),(20,8)):part(G,lambda:poly(G,[(x-3,23),(x-2,23-h*.6),(x+(1 if x<12 else -1),23-h),(x+2.4,23-h*.5),(x+3,23)],lambda i,j,u,v:GR[4] if v>.6 and .25<u<.75 else GR[3] if v>.3 else GR[2]))
    for x in(8,15):part(G,lambda:rect(G,x,18,2,5,lambda i,j,w,h:STI[1] if i==0 else DK[2]))
    part(G,lambda:poly(G,[(9.6,23),(10.4,20.4),(12,18),(13.6,20.4),(14.4,23)],lambda i,j,u,v:GR[4] if v>.5 else GR[3]))
    part(G,lambda:ell(G,12,13.6,9.6,6.4,lambda i,j,u,v,w:STI[2] if (u+.5)**2+(v+.2)**2<.05 else STI[1] if u+v<-.25 else STI[0] if u+v<.45 else DK[2]))
    part(G,lambda:rect(G,2,7,20,3,lambda i,j,w,h:STI[2] if i<5 or j==0 and i<12 else STI[1] if i<15 else STI[0]))
    part(G,lambda:[G.put(i,j,(PK_ if i<12 else T_)[1 if j<6 else 0]) for i in range(4,20) for j in range(5 if 5<i<18 else 6,8)])
    for x,y,w in((7,1,3),(15,1,2)):part(G,lambda:rect(G,x,y,w,2,lambda i,j,w_,h:(PK_ if x<12 else T_)[2 if i+j==0 else 1]))
@icon
def suspen(G):
    """a bridge whose two towers stand on springs"""
    for x in(4,17):
        part(G,lambda:rect(G,x-1,22,5,1,STI[2]))
        for j in(17,19,21):part(G,lambda:rect(G,x-1 if j!=19 else x,j,4,1,lambda i,k,w,h:'#ffffff' if i<2 else STI[3]))
    for x in(4,17):
        part(G,lambda:rect(G,x,1,3,14,lambda i,j,w,h:RD[3] if i==0 else RD[2] if i==1 else RD[1]))
    def c(i):
        if i<5:return 2+(5-i)*2.4
        if i>18:return 2+(i-18)*2.4
        t=(i-5)/13;return 2+7.4*(1-abs(2*t-1)**2.8)
    def cab():
        for a,b in((7,17),(0,4),(20,24)):
            for i in range(a,b):
                if 1<=i<=22:
                    y=round(c(i));z=round(c(i+1)) if b==17 or a==20 else round(c(i-1))
                    for j in range(min(y,z),max(y,z)+1):
                        if j<13:G.put(i,j,'#ffffff' if i<12 else STI[3])
    part(G,cab)
    part(G,lambda:rect(G,1,13,22,3,lambda i,j,w,h:W_[3] if j==0 and i<14 else W_[2] if j<2 else W_[1]))
@icon
def gparty(G):
    """flags over a picnic basket on a gingham cloth"""
    for x in(1,21):part(G,lambda:rect(G,x,1,2,16,lambda i,j,w,h:('#ffffff' if i==0 else STI[3]) if (j//3)%2 else (GR[3] if i==0 else GR[2])))
    part(G,lambda:[ell(G,12,12.4,4.6,4.4,lambda i,j,u,v,w:None if u*u+v*v<.4 or v>.3 else W_[3] if u<0 else W_[2])])
    part(G,lambda:poly(G,[(6,12),(18,12),(17,17.6),(7,17.6)],lambda i,j,u,v:(W_[3] if j==12 else W_[3] if (i+j)%2 and i<12 else W_[2] if i<14 else W_[1])))
    part(G,lambda:[G.put(i,j,[['#ffffff','#ff8fab'],['#ff8fab',RD[2]]][((i-1)//2)%2][((j-17)//2)%2]) for i in range(1,23) for j in range(17,23-(1 if (i-1)%4 in(0,3) else 0))])
    for x,a,b in((3.6,RD[2],RD[1]),(8.6,B[3],B[2]),(13.6,BL[3],BL[2]),(18.6,RD[2],RD[1])):
        k=round(x);part(G,lambda:[G.put(k+q,2+j,a if q<3-j*.5 else b) for j in range(5) for q in range(4) if (j<2 or 0<q<3) and not(j==4 and q==2)] if 0 else [G.put(k+q,2+j,a if q<2 else b) for j in range(4) for q in range(4) if j<2 or 0<q<3])
    for i in range(3,21):
        if not G.get(i,1):G.put(i,1,OUT)
@icon
def fchain(G):
    """the dinner bell on its bracket, with a rope to pull"""
    part(G,lambda:rect(G,1,1,3,15,lambda i,j,w,h:W_[3] if i==0 else W_[2] if i==1 else W_[1]))
    part(G,lambda:pipe(G,[(4,11.6,1),(8.6,3.4,1)],STI[:3],None))
    part(G,lambda:rect(G,2,1,20,2,lambda i,j,w,h:STI[3] if j==0 and i<12 else STI[2] if j==0 else STI[1]))
    part(G,lambda:rect(G,14,3,2,2,STI[3]))
    part(G,lambda:[rect(G,14,18,2,3,lambda i,j,w,h:RD[3] if i==0 else RD[2]),rect(G,13,20,4,3,lambda i,j,w,h:RD[3] if i==0 else RD[2] if i<3 else RD[1])])
    def b():
        for j in range(5,18):
            h=2.2 if j<6 else 3.6 if j<7 else 4.4 if j<11 else 5.2 if j<14 else 6.2 if j<15 else 7.6
            for i in range(5,24):
                d=i+.5-15
                if abs(d)<=h:G.put(i,j,B[1] if j==14 else '#fff3a0' if -h*.75<d<-h*.3 else B[3] if d<h*.25 else B[2])
    part(G,b)
@icon
def hmirror(G):
    """a bent mirror in gold with lit bulbs round it"""
    w=lambda y:1.5*math.cos((y-11)/9*pi*2)
    def sh(k,y0,y1,c,f):return lambda:[G.put(i,j,f(i,j)) for j in range(y0,y1) for i in range(0,24) if abs(i+.5-12)<=k+w(j+.5)-(c if j in(y0,y1-1) else c*.35 if j in(y0+1,y1-2) else 0)]
    part(G,lambda:rect(G,6,21,12,2,lambda i,j,w,h:B[3] if j==0 and i<7 else B[2] if j==0 else B[1]))
    part(G,sh(8.3,1,21,2,lambda i,j:B[3] if i+j<20 else B[2] if i+j<30 else B[1]))
    part(G,sh(4.9,4,18,1.4,lambda i,j:'#ffffff' if (i+round(1.6*math.sin(j*.9))) in(9,10) else BL[4] if i+j<22 else BL[3]))
    for n,(x,y) in enumerate(((11,1),(17,2),(17,7),(19,11),(17,15),(17,18),(11,19),(5,18),(5,15),(3,11),(5,7),(5,2))):G.px(['wy','yy'],x,y,dict(w='#ffffff',y='#fff3a0') if n%2==0 else dict(w=RD[3],y=RD[2]))
