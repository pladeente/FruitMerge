"""The two icons of batch 13, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
@icon
def vaultr(G):
    """a mine cart heaped with gold"""
    # nuggets, each with its own line
    for x,y,r in((12,4.6,3.2),(7.6,8,3.4),(16.4,8,3.4),(4.6,11.6,2.9),(19.4,11.6,2.9),(12,10,3.6)):
        part(G,lambda:ell(G,x,y,r,r*.9,lambda i,j,u,v,w:'#ffffff' if (u+.4)**2+(v+.45)**2<.07 else '#fff3a0' if u+v<-.55 else B[3] if u+v<.35 else B[2] if u+v<.95 else B[1]))
    part(G,lambda:poly(G,[(2,14),(22,14),(20,19),(4,19)],lambda i,j,u,v:STI[2] if i in(7,16) else W_[1] if j==16 else W_[3] if i<12 else W_[2]))
    part(G,lambda:rect(G,1,12,22,2,lambda i,j,w,h:'#ffffff' if j==0 and i<8 else STI[3] if j==0 and i<15 else STI[2] if i<12 else STI[1]))
    for x in(6.5,17.5):part(G,lambda:ell(G,x,20,3,3,lambda i,j,u,v,w:STI[3] if u*u+v*v<.25 else STI[1] if u+v<0 else DK[2]))
@icon
def tight(G):
    """a cherry with a long pole walks a rope"""
    part(G,lambda:rect(G,1,21,22,2,lambda i,j,w,h:W_[3] if (i+j)%3 else W_[1]))
    for x in(8,13):part(G,lambda:[rect(G,x+(1 if x<12 else 0),17,1,2,RD[2]),rect(G,x,19,3,2,lambda i,j,w,h:BL[3] if j==0 else BL[2])])
    part(G,lambda:cap(G,12,4,.6,13,1.6,.6,lambda *q:GR[1]));part(G,lambda:cap(G,14,2.2,1,17,1.8,.7,lambda i,j,s,n,q:GR[3] if n<.2 else GR[2]))
    RS=[RD[1],'#ff4d8d','#ff8fab','#ffffff']
    def b(i,j,u,v,w):
        if (u+.45)**2+(v+.5)**2<.05:return '#ffffff'
        return '#ff8fab' if u+v<-.55 else '#ff4d8d' if u+v<.5 else RD[1]
    part(G,lambda:ell(G,12,10.4,6.6,6.4,b))
    for x in(9,14):G.px(['wk','kk'],x,8,dict(w='#ffffff',k=OUT))
    for x,y in((10,12),(11,12),(12,12),(13,12),(14,11)):G.put(x,y,OUT)
    part(G,lambda:rect(G,1,15,22,2,lambda i,j,w,h:'#ffffff' if i<3 or i>18 else W_[3] if i<12 else W_[2]))
    for x in(4,17):part(G,lambda:rect(G,x,14,3,3,lambda i,j,w,h:'#ff8fab' if i+j<2 else '#ff4d8d'))
