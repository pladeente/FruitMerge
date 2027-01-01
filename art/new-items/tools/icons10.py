"""The six icons of batch 10, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
CRM=['#c7b08b','#ecd0a6','#fff2d8','#ffffff']
@icon
def english(G):
    """a fried egg slides off a slice of toast, a tomato beside it"""
    def t(i,j):return (1<=j<8 and 2<=i<22 and not(j<2 and(i<4 or i>19 or 10<i<13))) or (8<=j<22 and 4<=i<20)
    part(G,lambda:[G.put(i,j,W_[2] if not(t(i-2,j) and t(i+2,j) and t(i,j-2) and t(i,j+2)) else CRM[1] if i+j>27 else CRM[2]) for j in range(1,23) for i in range(1,23) if t(i,j)])
    def e(i,j,u,v,w):return '#ffffff' if u+v<.75 else '#c9c3d4'
    part(G,lambda:[ell(G,10,12.5,6.6,5,e),ell(G,13,17,4,4.2,e),ell(G,7.6,15.6,2.6,3.6,e)])
    part(G,lambda:ell(G,10.5,12.5,3.5,3,lambda i,j,u,v,w:'#fff3a0' if u+v<-.75 else B[3] if u+v<.5 else B[2]))
    part(G,lambda:ell(G,18.6,18.4,4.4,4.1,lambda i,j,u,v,w:RD[3] if u+v<-.5 else RD[2] if u+v<.6 else RD[1]))
    part(G,lambda:G.px(['g.G','.g.'],17,14,dict(g=GR[3],G=GR[2])),ol=None)
@icon
def mood(G):
    """a silver ring with a big stone, half green and half violet"""
    def b():
        for j in range(8,23):
            for i in range(3,21):
                d=((i+.5-12)/8)**2+((j+.5-15)/7.5)**2
                if .36<d<=1:G.put(i,j,STI[4] if i<8 and j<19 else STI[3] if i<14 else STI[2])
    part(G,b)
    for j in range(8,23):
        for i in range(3,21):
            if .27<((i+.5-12)/8)**2+((j+.5-15)/7.5)**2<=.37:G.put(i,j,OUT)
    part(G,lambda:ell(G,12,7,8.9,5.9,lambda i,j,u,v,w:B[3] if u+v<.1 else B[2]))
    def s(i,j,u,v,w):
        g=u*.9+math.sin(v*2.6)*.42<0
        return (GR[3] if u+v<-.2 else GR[2]) if g else (PU[2] if u+v<.5 else PU[1])
    part(G,lambda:ell(G,12,7,6.7,4.1,s));G.px(['ww','w.'],8,5,dict(w='#ffffff'))
@icon
def stair(G):
    """marble steps with a red carpet up to a gold door"""
    part(G,lambda:[G.put(i,j,B[3] if i<11 else B[2]) for j in range(1,10) for i in range(7,17) if j>3 or abs(i-11.5)<[0,2.6,3.6,4.6][j]])
    part(G,lambda:[G.put(i,j,'#fff3a0') for j in range(3,10) for i in range(9,15) if j>3 or 9<i<14])
    for x,y,w in((12,10,7),(12,14,9),(12,18,11)):
        h=23-18 if y==18 else 4
        part(G,lambda:rect(G,x-w,y,2*w,h,lambda i,j,W,h_:'#ffffff' if j<2 and i<W*.7 else STI[4] if j<2 or i<W*.6 else STI[3]))
        c={7:3,9:4,11:5}[w];part(G,lambda:rect(G,x-c,y,2*c,h,lambda i,j,W,h_:RD[3] if j<2 else RD[2] if i<W*.7 else RD[1]))
@icon
def repair(G):
    """a glass apple with one thick seam of gold"""
    part(G,lambda:pipe(G,[(12,6,1),(13,2,1)],W_,None))
    part(G,lambda:G.px(['..aab','.aabb','aab..'],14,1,dict(a=GR[3],b=GR[2])))
    def f(i,j,u,v,w):return BL[4] if u+v<-.5 else BL[3] if u+v<.5 else BL[2]
    part(G,lambda:[ell(G,7.9,13.4,6.5,7.6,lambda i,j,u,v,w:f(i,j,(i-12)/10,(j-14)/9,0)),ell(G,16.1,13.4,6.5,7.6,lambda i,j,u,v,w:f(i,j,(i-12)/10,(j-14)/9,0)),ell(G,12,15.5,7.4,7,lambda i,j,u,v,w:f(i,j,(i-12)/10,(j-14)/9,0))])
    for x,y in((5,10),(5,11),(4,12),(4,13),(6,9)):G.put(x,y,'#ffffff')
    Z=[(14,7),(10.5,11),(14.5,14.5),(11,18),(12.5,22)]
    for w,c in((2.1,OUT),(1.25,None)):
        for a,b in zip(Z,Z[1:]):
            cap(G,*a,w,*b,w,lambda i,j,*_:(c or (B[3] if (i+j)%9 else '#fff3a0')) if G.get(i,j) not in(None,) and (c is None or G.get(i,j)!=OUT) and (c or j<22) else None)
@icon
def mendel(G):
    """one flower, half white and half violet, in a clay pot"""
    part(G,lambda:rect(G,11,10,2,7,GR[1]))
    for s in(-1,1):part(G,lambda:G.px([r if s>0 else r[::-1] for r in('..aaa','.aabb','aabb.')],13 if s>0 else 6,13,dict(a=GR[3],b=GR[2])))
    part(G,lambda:poly(G,[(7.5,19),(16.5,19),(15.5,23),(8.5,23)],lambda i,j,u,v:OR[2] if i<11 else OR[1] if i<14 else OR[0]))
    part(G,lambda:rect(G,6,16,12,3,lambda i,j,w,h:OR[2] if i<5 or j==0 and i<8 else OR[1] if i<9 else OR[0]))
    V=lambda d:PU[3] if d<-.2 else PU[2] if d<.6 else PU[1];WW=lambda d:'#ffffff' if d<.5 else '#c9c3d4'
    def pet(x,y,r):part(G,lambda:ell(G,x,y,r,r*.9,lambda i,j,u,v,w:(WW if x<12 else V)(u+v)))
    pet(8,9.6,3.4);pet(16,9.6,3.4);pet(7,5,4.3);pet(17,5,4.3)
    part(G,lambda:ell(G,12,7.6,2.1,2.1,lambda i,j,u,v,w:B[3] if u+v<.4 else B[2]))
@icon
def grow(G):
    """an apple grows out of a mound of soil, two leaves on top"""
    for s in(-1,1):part(G,lambda:poly(G,[(12,6),(12+s*3,1.2),(12+s*9.4,1),(12+s*8.4,4.4),(12+s*4,6.6)],lambda i,j,u,v:GR[3] if j<3+(s<0) else GR[2] if s<0 else GR[1]))
    part(G,lambda:[ell(G,8.6,13,5.9,6.6,lambda i,j,u,v,w:RD[3] if i+j<17 else RD[2]),ell(G,15.4,13,5.9,6.6,lambda i,j,u,v,w:RD[3] if i+j<17 else RD[2] if i+j<30 else RD[1])])
    part(G,lambda:rect(G,11,4,2,5,GR[1]))
    G.px(['.w','ww','w.'],5,9,dict(w='#ffffff'))
    part(G,lambda:poly(G,[(1,23),(23,23),(21.6,19),(17,16.4),(12,17.6),(6,16.2),(2,19.4)],lambda i,j,u,v:W_[2] if j<19 and i<14 else W_[1] if (i*5+j*3)%13 else W_[3]))
