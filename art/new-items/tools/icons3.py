"""The six icons of batch 3, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi
def bulb(G,x,y):part(G,lambda:G.px(['.cb.','wcbb','cbba','.ba.'],x,y,dict(a=B[2],b=B[3],c=B[4],w='#ffffff')))
@icon
def flip(G):
    """one from each side, set at two heights so that both are long enough to be flippers, a lit lamp on each pivot"""
    def fl(x,y,x1,y1):
        def col(i,j,t,n,d):
            q=-n if x1>x else n   # + is the lower side
            if .3<t<.96 and abs(q)<.36:return '#ffffff'
            return RD[3] if q<-.3 else RD[2] if q<.5 else RD[1]
        part(G,lambda:cap(G,x,y,3.9,x1,y1,2.1,col))
    fl(5,5,15,8);bulb(G,3,3)
    fl(19,16,9,19);bulb(G,17,14)
@icon
def pinm(G):
    """three big bulbs, the picture, two flippers: few shapes, so that it holds at 15 pixels"""
    for x in(5,12,19):part(G,lambda:G.px(['.ccb.','cwbba','cbbba','cbbaa','bbbaa'],x-2,1,dict(a=B[2],b=B[3],c=B[4],w='#ffffff')))
    part(G,lambda:poly(G,[(3,18),(21,18),(22,23),(2,23)],lambda i,j,u,v:TE[0]))
    part(G,lambda:G.px(['.hh.....','hhrrrr..','rrrrrrrr','...RRRRR'],3,18,dict(h=RD[3],r=RD[2],R=RD[1])))
    part(G,lambda:G.px(['.....hh.','..rrrrhr','rrrrrrrr','RRRRR...'],13,18,dict(h=RD[3],r=RD[2],R=RD[1])))
    part(G,lambda:rect(G,1,6,22,12,lambda i,j,w,h:PU[2] if (j==0 or i==0) and i+j<20 else PU[0] if j==11 or i==21 else PU[1]))
    part(G,lambda:rect(G,4,8,16,8,lambda i,j,w,h:BL[4] if i+j<6 else BL[3]))
    part(G,lambda:ell(G,12,12.2,4.2,3.9,lambda i,j,u,v,w:RD[3] if u+v<-.7 else RD[2] if u+v<.55 else RD[1]))
    G.put(10,10,'#ffffff');G.put(12,8,GR[1]);G.put(13,8,GR[3]);G.put(14,8,GR[3])
@icon
def ping(G):
    def b(s):
        R=RD if s<0 else BL;m=lambda x:x if s<0 else 24-x
        part(G,lambda:cap(G,m(12.5),13.6,1.9,m(18.6),21,1.9,lambda i,j,t,n,d:W_[4] if n*-s*-1>.25 else W_[3] if n*-s*-1>-.5 else W_[2]))
        def f(i,j,u,v,w):
            if 1-w*w>.74:return W_[4] if u+v<.3 else W_[3]
            z=i+j-(7 if s<0 else 15)
            return R[3] if z in(5,6) else R[2] if z<14 else R[1]
        part(G,lambda:ell(G,m(7.5),8.5,6.6,6.6,f))
    b(1);b(-1)
    part(G,lambda:ell(G,12,3.5,2.3,2.3,lambda i,j,u,v,w:'#ffffff' if u+v<.5 else '#c9c3d4'))
@icon
def plank(G):
    a=(4.6,18.4);b=(19.4,5.6);dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy);ux,uy=dx/L,dy/L;h=3.7
    def f():
        for j in range(1,23):
            for i in range(1,23):
                x,y=i+.5-a[0],j+.5-a[1];k=x*ux+y*uy;n=-x*uy+y*ux
                if not(-2.8<=k<=L+2.8 and abs(n)<=h):continue
                c=W_[4] if n<-2.2 else W_[3] if n<1.1 else W_[2]
                if -.6<n<.3 and (2<k<8 or 12<k<16):c=W_[2]
                if 1.2<n<2.2 and 8<k<15:c=W_[1]
                G.put(i,j,c)
    part(G,f)
    for x,y in((12,15),(12,14),(11,13),(12,12),(11,11)):G.put(x,y,OUT)
    for x,y in(a,b):
        part(G,lambda:rect(G,x-1.2,y-1,2,2,lambda i,j,w,h:'#ffffff' if i+j==0 else STI[3] if i+j==1 else STI[2]))
@icon
def boomer(G):
    k0=(12,6.2)
    def f():
        for s,(x,y) in((-1,(3.9,17.8)),(1,(20.1,17.8))):
            ddx,ddy=x-k0[0],y-k0[1]
            def c(i,j,t,n,d):
                lt=-((i+.5-k0[0]-ddx*t)*.7+(j+.5-k0[1]-ddy*t)*.7)/3
                if .42<t<.6:return '#ffffff' if lt>-.3 else '#c9c3d4'
                if .7<t<.9:return TE[2] if lt>.3 else TE[1] if lt>-.5 else TE[0]
                return W_[4] if lt>.45 else W_[3] if lt>-.4 else W_[2]
            cap(G,*k0,3.5,x,y,2.5,c)
    part(G,f)
@icon
def joyst(G):
    part(G,lambda:poly(G,[(4,14),(20,14),(22,18),(2,18)],lambda i,j,u,v:DK[3] if i<9 and j<16 else DK[2]))
    part(G,lambda:rect(G,2,18,20,5,lambda i,j,w,h:DK[3] if j==0 and i<12 else DK[2] if i<7 else DK[1] if i<16 else DK[0]))
    for x,R in((3,B[2:5]),(17,TE)):part(G,lambda:rect(G,x,15,4,2,lambda i,j,w,h:R[2] if i+j<2 else R[1] if i+j<4 else R[0]))
    part(G,lambda:rect(G,11,9,2,7,lambda i,j,w,h:'#ffffff' if i==0 else STI[2]))
    part(G,lambda:ell(G,12,6,5.1,5.1,lambda i,j,u,v,w:RD[3] if u+v<-.65 else RD[2] if u+v<.55 else RD[1]))
    for x,y in((9,4),(10,3),(9,3)):G.put(x,y,'#ffffff')
    rect(G,7,20,10,1,RD[2])
if __name__=='__main__':
    im=Image.new('RGB',(6*310,390),'#f1e2c6')
    for n,(k,v) in enumerate(I.items()):
        t=v.resize((288,288),0);im.paste(t,(n*310+5,5),t)
        for q,z in enumerate((72,48,24,15)):
            t=v.resize((z,z),Image.LANCZOS if z<24 else 0);im.paste(t,(n*310+5+[0,80,135,165][q],305),t)
    im.save('/tmp/w/icons.png')
