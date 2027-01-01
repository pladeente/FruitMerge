"""The six icons of batch 8, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
SL=['#3f3a52','#5f5a6b','#8f8a99','#c9c3d4','#e6eef8'];CRM=['#c7b08b','#ecd0a6','#fff2d8','#ffffff']
def arch(x,y,r,top,base):
    if y>base:return False
    h=r*1.15;t=(top+h-y)/h
    return abs(x)<r if t<=0 else t<=1 and abs(x)<r*(1-t**2.2)**.6
@icon
def sgwin(G):
    """a church window, a pear in coloured panes"""
    cell=lambda f:[G.put(i,j,f(i,j)) for j in range(0,24) for i in range(0,24) if f(i,j)]
    part(G,lambda:cell(lambda i,j:(SL[3] if i<9 and j<14 or i<4 else SL[2] if i<19 else SL[1]) if arch(i+.5-12,j+.5,10,1,21) else None))
    def gl(i,j):
        x=i+.5-12;y=j+.5
        if not arch(x,y,7.6,3.4,20):return None
        p=min(math.hypot(x,y-14)/4,math.hypot(x,y-9.6)/2.4)
        if p<=1:return B[4] if x+y<10.5 else B[3] if x+y<15.6 else B[2]
        if math.hypot(x,y-14)<5 or math.hypot(x,y-9.6)<3.4 or abs(y-12.5)<.6:return OUT
        return ('#4cc9f0' if x<0 else '#1f7fb0') if y<12 else (RD[2] if x<0 else RD[1]) if y<30 else None
    part(G,lambda:cell(gl))
    G.px(['GG.','GGg'],12,5,dict(G=GR[3],g=GR[2]))
    part(G,lambda:rect(G,1,20,22,3,lambda i,j,w,h:SL[4] if j==0 and i<14 else SL[3] if j<2 and i<17 else SL[1] if j==2 or i>19 else SL[2]))
@icon
def thornado(G):
    """a whirl of thorny vine: four winds, each smaller, red thorns on them"""
    def th(x,y,dx,dy):part(G,lambda:poly(G,[(x-1.5*(dy!=0),y-1.5*(dx!=0)),(x+1.5*(dy!=0),y+1.5*(dx!=0)),(x+dx,y+dy)],lambda i,j,u,v:RD[3] if u+v<.7 else RD[2]))
    th(3,5.5,-3.4,-2.4);th(20.4,6,2.6,-2.6);th(5,11,-3.6,1);th(18.6,11.6,3.6,1.2);th(8.4,16.6,-3.4,1.4)
    for x,y,rx,ry in((12.6,21,2.6,2),(11.4,16.2,4.6,2.3),(12.6,11,7.4,2.5),(12,5,10,3)):
        part(G,lambda:ell(G,x,y,rx,ry,lambda i,j,u,v,w:GR[3] if v<-.1 and u<.35 or u<-.6 else GR[1] if u>.55 and v>-.2 else GR[2]))
    part(G,lambda:ell(G,12,4,6.4,1.3,lambda i,j,u,v,w:GR[1]))
    for x,y in((7,7),(15,12),(10,17)):part(G,lambda:G.px(['ab','.b'],x,y,dict(a=RD[3],b=RD[2])))
    part(G,lambda:G.px(['.gG','gGg','gg.'],17,18,dict(g=GR[2],G=GR[3])))
@icon
def spit(G):
    """a bent striped straw, a wet ball on its way"""
    P_=[(2.6,3.4,2),(7,3.4,2),(9.4,5.4,2),(10.8,8.4,2),(12.6,11.6,2),(16.2,17.4,2)]
    def f(t,l,d,i,j,c):
        red=int(t*8.6)%2==0
        return (RD[3] if l>.4 else RD[2] if l>-.45 else RD[1]) if red else ('#ffffff' if l>-.2 else '#c9c3d4')
    part(G,lambda:pipe(G,P_,RD,f))
    part(G,lambda:turned(G,16.6,17.8,rad(58),(-2,-4,2,4),lambda u,v:None if (u/1.3)**2+(v/2.7)**2>1 else '#ffffff' if abs(v)>1.4 or u<-.4 else RD[0] if 0 else OUT))
    part(G,lambda:ell(G,20.5,20.4,2.6,2.6,lambda i,j,u,v,w:'#ffffff' if u+v<.2 else '#c8f4ff' if u+v<.8 else '#4cc9f0'))
    for x,y,R in((21,13,['c','b']),(11,19,['cb']),(14,22,['cb'])):part(G,lambda:G.px(R,x,y,dict(c='#c8f4ff',b='#4cc9f0')))
@icon
def tesla(G):
    """the coil, two sparks off its ring"""
    for s in(-1,1):
        L=[(12+s*5,6),(12+s*8,9),(12+s*6,11),(12+s*10,15)]
        def b():
            for p,q in zip(L,L[1:]):
                line(G,p[0]-(s<0),p[1],q[0]-(s<0),q[1],'#ffffff');line(G,p[0]-(s<0),p[1]+1,q[0]-(s<0),q[1]+1,'#4cc9f0')
        part(G,b)
    part(G,lambda:rect(G,3,20,18,3,lambda i,j,w,h:W_[4] if j==0 and i<11 else W_[3] if j==0 or i<6 else W_[1] if j==2 or i>14 else W_[2]))
    part(G,lambda:rect(G,8,8,8,12,lambda i,j,w,h:(OR[2] if i<2 else OR[1] if i<5 else OR[0]) if j%3!=1 else W_[1]))
    part(G,lambda:ell(G,12,5,8,3.9,lambda i,j,u,v,w:STI[4] if u*.5+v<-.55 else STI[3] if u*.5+v<.05 else STI[2] if u*.5+v<.6 else STI[1]))
    part(G,lambda:rect(G,9,3,6,1,STI[0]))
@icon
def hardluck(G):
    """the lucky cat looks out of a horseshoe, one paw up"""
    P_=[(4.4,22,2.4),(2.9,16.5,2.6),(3.2,10,2.6),(6.4,5,2.6),(12,3,2.6),(17.6,5,2.6),(20.8,10,2.6),(21.1,16.5,2.6),(19.6,22,2.4)]
    part(G,lambda:pipe(G,[(x+(.3 if x<12 else -.3),y+.6,r) for x,y,r in P_],[STI[1],STI[2],STI[3]],None))
    for x,y in((3,16),(4,9),(8,4)):G.put(x,y,OUT)
    part(G,lambda:ell(G,11.5,21.6,5.4,3.4,lambda i,j,u,v,w:B[3] if u<.4 else B[2]))
    for x0,x1,x2 in((6,6.4,9.6),(15,14.6,11.4)):part(G,lambda:poly(G,[(x0,7),(x1,13),(x2,9.6)],lambda i,j,u,v:B[3] if x0<12 else B[2]))
    part(G,lambda:ell(G,10.5,14,5.2,4.4,lambda i,j,u,v,w:B[4] if u+v<-.75 else B[3] if u+v<.6 else B[2]))
    for x in(8,12):G.put(x,12,OUT);G.put(x,13,OUT);G.put(x,14,OUT)
    for x in(9,10,11):G.put(x,16,'#fff2d8')
    G.put(10,15,'#ff8fab');G.put(10,14,'#ff8fab') if 0 else None;G.put(9,15,'#fff2d8');G.put(11,15,'#fff2d8')
    for x in range(7,14):G.put(x,20,RD[3] if x<9 else RD[2])
    part(G,lambda:pipe(G,[(15,22,1.7),(17.2,18.6,1.8),(17.2,14.4,2.2)],[B[2],B[3],B[4]],None))
    G.put(16,12,RD[2]);G.put(18,13,RD[2])
    for x in range(24):
        if G.get(x,23):G.put(x,23,OUT)
@icon
def ptools(G):
    """the drill on its fat battery"""
    YE=[B[1] if 0 else '#c9500e',B[2],B[3],B[4]];D=['#2a1a3a','#3f3a52','#5f5a6b','#8f8a99']
    part(G,lambda:[G.put(i,5+d,[STI[3],STI[4],STI[2]][(i+d)%3]) for i in range(17,23) for d in(0,1)])
    part(G,lambda:poly(G,[(5,8),(11,8),(11,17),(4,17)],lambda i,j,u,v:B[3] if i<7 else D[1]))
    part(G,lambda:rect(G,12,10,2,3,lambda i,j,w,h:RD[3] if j==0 else RD[2]))
    part(G,lambda:poly(G,[(13,1.6),(16,1.6),(19,4),(19,7.6),(16,10),(13,10)],lambda i,j,u,v:D[3] if v<.25 else D[2] if u<.5 and v<.7 else D[1]))
    part(G,lambda:poly(G,[(2,2.4),(12.5,1),(12.5,10),(3,10),(1,7)],lambda i,j,u,v:B[4] if v<.26 and i<10 else B[3] if v<.7 else B[2]))
    for x in(4,6,8):
        for y in(4,5,6):G.put(x,y,OUT)
    part(G,lambda:rect(G,1,16,15,7,lambda i,j,w,h:(B[4] if i<8 else B[3] if i<11 else B[2]) if j<2 else D[3] if j==3 and i<8 else D[2] if i<2 else D[1]))
    for x in(4,7):part(G,lambda:G.px(['wg'],x,20,dict(w='#ffffff',g=GR[3])))
