"""The six icons of batch 5, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
CRM=[B[1],'#ecd0a6','#fff2d8','#ffffff'];PK=['#a01e62','#ff4d8d','#ff8fab']
def quad_(p,q,r,n=10):return [((1-t/n)**2*p[0]+2*(1-t/n)*t/n*q[0]+(t/n)**2*r[0],(1-t/n)**2*p[1]+2*(1-t/n)*t/n*q[1]+(t/n)**2*r[1],.9) for t in range(n+1)]
@icon
def cleanc(G):
    """a kiwi, two halves, a clean gap between them"""
    def half(cx,cy,s):
        def f(u,v):
            # v is across the cut; each half keeps its own side of it
            d=math.hypot(u,v)
            if d>9.2 or v*s<0:return None
            if d>7.7:return W_[2] if u*-.7-v*.7*1<2 else W_[3]
            if d<2.6:return '#fff2d8'
            if 3.6<d<5.2 and (math.degrees(math.atan2(v,u))+360+11)%36<14:return OUT
            return GR[4] if d>6.3 or d<3.6 else GR[3]
        part(G,lambda:turned(G,cx,cy,rad(-38),(-9.5,-9.5,9.5,9.5),f))
    half(10.4,10.2,-1);half(13.4,13.8,1)
@icon
def fusebox(G):
    """the detonator: plunger up, a lit fuse out of its side"""
    part(G,lambda:pipe(G,quad_((16,18),(21.5,19),(20.5,11)),[W_[2],W_[3],W_[4]],None))
    part(G,lambda:rect(G,7,4,4,8,lambda i,j,w,h:[STI[3],STI[3],STI[2],STI[1]][i]))
    part(G,lambda:rect(G,2,1,14,3,lambda i,j,w,h:RD[3] if j==0 and i<10 else RD[1] if j==2 or i>11 else RD[2]))
    part(G,lambda:rect(G,1,11,16,12,lambda i,j,w,h:W_[4] if j==0 and i<11 else W_[1] if i>14 or j==11 else W_[3] if i<7 else W_[2]))
    for sx in(0,1):
        for sy in(0,1):
            for a in range(4):
                for b in range(4-a):
                    i=1+a if sx==0 else 16-a;j=11+b if sy==0 else 22-b
                    G.put(i,j,OUT if a+b==3 else B[4] if a+b==0 and sx==0 and sy==0 else B[3] if sx==0 else B[2])
    part(G,lambda:ell(G,9,17.8,3.5,3.4,lambda i,j,u,v,w:RD[3] if u+v<-.7 else RD[2] if u+v<.6 else RD[1]))
    G.put(7,16,'#ffffff');G.put(9,13,GR[2]);G.put(10,13,GR[3]);G.put(10,12,GR[3]);G.put(11,12,GR[3])
    part(G,lambda:G.px(['..y..','.ywy.','ywwwy','.ywy.','..y..'],18,7,dict(y=B[3],w='#ffffff')))
@icon
def double2(G):
    """one cherry pair seen twice: the red one and, a step to the side, the blue one"""
    for cx,x1 in((6.5,11),(17.5,13)):
        part(G,lambda:pipe(G,quad_((cx,12),(cx,6),(12,3)),[W_[1],W_[2],W_[3]],None))
    part(G,lambda:G.px(['..gggg.','.ggGGGG','gGGG...'],11,1,dict(g=GR[4],G=GR[3])))
    for cx,R in((17,[BL[1],BL[2],BL[3]]),(7,[RD[1],RD[2],RD[3]])):
        part(G,lambda:ell(G,cx,16.5,6,6,lambda i,j,u,v,w:R[2] if u+v<-.7 else R[1] if u+v<.55 else R[0]))
        G.put(cx-3,13,'#ffffff');G.put(cx-4,14,'#ffffff');G.put(cx-3,14,'#ffffff')
@icon
def poles(G):
    """the horseshoe on its side, one leg red and one blue, a bolt between the tips"""
    c=(10.3,13.7);a=rad(45)
    def w(u,v):return (c[0]+u*math.cos(a)-v*math.sin(a),c[1]+u*math.sin(a)+v*math.cos(a))   # v is negative towards the tips
    for s,R in((-1,RD),(1,BL)):
        P_=[w(s*6.1*math.cos(t*pi/12),6.1*math.sin(t*pi/12)) for t in range(6,-1,-1)]+[w(s*6.1,-4)]
        part(G,lambda:pipe(G,[(x,y,2.9) for x,y in P_],[R[1],R[2],R[3]],None))
        part(G,lambda:poly(G,[w(s*6.1-3.3,-4),w(s*6.1+3.3,-4),w(s*6.1+3.3,-8.6),w(s*6.1-3.3,-8.6)],lambda i,j,u,v:'#ffffff' if u+v<-1 else STI[3] if u+v<2 else STI[2]))
    part(G,lambda:G.px(['yw...','.yw..','wwyy.','..wy.','...wy'],16,3,dict(y=B[3],w='#ffffff')))
@icon
def after(G):
    """raspberry ripple in a cone, the ripple in rings round the scoop"""
    part(G,lambda:poly(G,[(2.6,10),(21.4,10),(13.2,23.4),(10.8,23.4)],lambda i,j,u,v:W_[1] if (i+j)%5==0 or (i-j)%5==0 else W_[3] if i<13 else W_[2]))
    def sc():
        for j in range(1,13):
            for i in range(1,23):
                x,y=i+.5-12,j+.5-7.4
                if math.hypot(x/8.6,y/6.6)<=1 and j<12:
                    d=math.hypot(x*.95,(j+.5-12.5));lt=x/9+y/8
                    G.put(i,j,(PK[1] if lt<.55 else PK[0]) if 2.2<=d<4 or 6.8<=d<8.8 else '#ffffff' if lt<.1 else '#fff2d8' if lt<.8 else '#ecd0a6')
        for i,l in((7,3),(8,3),(12,1),(15,2),(16,2)):
            for q in range(l):
                for z in(0,1):G.put(i-1+z,12+q,'#ffffff' if i<12 else '#fff2d8')
        rect(G,4,11,16,1,lambda i,j,w,h:'#ffffff' if i<8 else '#fff2d8')
    part(G,sc)
@icon
def jbar(G):
    """a worn paperback, an orange on its cover, juice running out of the pages"""
    L=[0,3,3,4,0,0,6,6,5,0,0,3,3,0,0,4,4,0]   # how far the juice has run down under each cell of the pages
    part(G,lambda:[G.put(4+i,16+j,(OR[2] if i<9 else OR[1]) if j<1 else OR[1] if i<13 else OR[0]) for i in range(18) for j in range(L[i])])
    part(G,lambda:rect(G,4,15,18,2,lambda i,j,w,h:'#ecd0a6' if j==1 and i%5 else '#fff2d8'))
    part(G,lambda:rect(G,2,1,20,14,lambda i,j,w,h:TE[0] if i<3 or j==13 else TE[2] if j==0 or i==3 else TE[1]))
    for j in range(1,15):G.put(5,j,OUT)
    part(G,lambda:ell(G,13.5,8.8,4.9,4.6,lambda i,j,u,v,w:OR[2] if u+v<-.55 else OR[1] if u+v<.55 else OR[0]))
    for x,y in((11,6),(10,7),(11,7)):G.put(x,y,'#ffffff')
    part(G,lambda:G.px(['.gg','GGg'],13,2,dict(g=GR[4],G=GR[3])))
