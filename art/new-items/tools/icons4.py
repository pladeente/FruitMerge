"""The six icons of batch 4, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
CRM=[B[1],'#ecd0a6','#fff2d8','#ffffff'];RO=[W_[1],W_[2],W_[3],W_[4]]
@icon
def knockon(G):
    """two big dominoes, one falls against the other"""
    def tile(x,y,a,c1,c2):
        """x,y its right foot"""
        def f(u,v):
            i=math.floor(u+8);j=math.floor(v+19)
            if not(0<=i<8 and 0<=j<19):return None
            if j==9:return B[1]
            for c,t in((c1,2),(c2,11)):
                if math.hypot(u+4,v+19-t-3)<=2.75:return c
            return CRM[3] if i==0 or j==0 else CRM[1] if i>=7 else CRM[2]
        part(G,lambda:turned(G,x,y,rad(a),(-8,-19,0,0),f))
    tile(22,22,0,GR[3],RD[2]);tile(12.4,22.8,27,OR[1],PU[1])
@icon
def tamper(G):
    part(G,lambda:poly(G,[(10.5,6),(11,2.5),(12.4,2.5),(12.4,6)],lambda i,j,u,v:W_[2]))
    part(G,lambda:G.px(['.gGG','gGG.'],13,2,dict(g=GR[4],G=GR[3])))
    def f():
        for cx in(7.6,13.4):ell(G,cx,13,6.2,7.4,lambda i,j,u,v,w:None or '#000000')
        ell(G,10.5,15.5,7.2,7,lambda i,j,u,v,w:'#000000')
        for y in range(4,23):
            for x in range(1,23):
                if G.get(x,y)=='#000000':
                    t=(x-10.5)/9+(y-14)/9;G.put(x,y,RD[3] if t<-.7 else RD[2] if t<.75 else RD[1])
    part(G,f);G.put(13,8,'#ffffff');G.put(12,9,'#ffffff');G.put(12,10,'#ffffff')
    # the strip of sticker across it
    def t_():
        for y in range(7,23):
            for x in range(4,10):
                q=x+(y-5)//5
                if y==7 and x in(5,8) or y==22 and x in(4,6,7,9):continue
                G.put(x,y,OUT if (x+y)%6==0 else '#fff3a0' if x==4 else B[3] if x<8 else B[2])
    part(G,t_)
    # the screw, half out of its side
    part(G,lambda:[G.put(16+k+a,10-k+b,(STI[3] if k%2 else STI[1]) if a+b==0 else STI[2]) for k in range(4) for a,b in((0,0),(1,0),(0,1))])
    part(G,lambda:poly(G,[(17.2,4),(19.4,1.8),(22.6,5.2),(20.4,7.4)],lambda i,j,u,v:'#ffffff' if u+v<-1.2 else STI[3] if u+v<1 else STI[2]))
    G.put(19,4,OUT);G.put(20,4,OUT) if 0 else None;G.put(20,5,OUT)
@icon
def onfly(G):
    cx,cy=12,12;a=rad(45)
    def r(k):
        for k0,r0,k1,r1 in((0,2.6,1.6,3.9),(1.6,3.9,7,4.9),(7,4.9,13,3),(13,3,16.5,1.8),(16.5,1.8,21.6,1.7),(21.6,2.6,24.6,2.6)):
            if k0<=k<k1:return r0+(r1-r0)*(k-k0)/(k1-k0)
        return 0
    def f(u,v):
        k=v+12.3;q=r(k)
        if abs(u)>q:return None
        l=-u/q;t=3 if l>.3 else 2 if l>-.35 else 1
        if 3.4<=k<6:return [0,RD[1],RD[2],RD[3]][t]
        if 8<=k<10.6:return [0,BL[1],BL[2],BL[3]][t]
        if k>=21.6:return [0,RD[1],RD[2],RD[3]][t]
        return [0,'#c9c3d4','#e6eef8','#ffffff'][t]
    part(G,lambda:turned(G,cx,cy,a,(-6,-12.4,6,12.4),f))
@icon
def leads(G):
    """the red clamp and the black one side by side, their cables joined below"""
    for cx,R in((6.5,[RD[1],RD[2],RD[3]]),(17.5,[DK[1],DK[2],DK[3]])):
        e=1 if cx<12 else -1
        part(G,lambda:pipe(G,[(cx,15,1.5),(cx,19,1.5),(cx+e*1.5,21.3,1.5),(12-e*.3,21.4,1.5)],R,None))
        for d in(-1,1):
            part(G,lambda:poly(G,[(cx+d*.1,10.4),(cx+d*3.6,10.4),(cx+d*4.4,6),(cx+d*2,.9),(cx+d*.7,1.4),(cx+d*1.5,5),(cx+d*.1,8)],lambda i,j,u,v:'#ffffff' if d<0 and i<cx-3 else STI[3] if d<0 else STI[2]))
            part(G,lambda:poly(G,[(cx+d*.1,10.6),(cx+d*3.4,10.6),(cx+d*4.9,14),(cx+d*4.3,18.6),(cx+d*2.2,18.6),(cx+d*1.9,14.5)],lambda i,j,u,v:R[2] if d<0 and i<cx-3 else R[1] if d<0 or i<cx+3 else R[0]))
        part(G,lambda:rect(G,cx-1,9.5,2,2,lambda i,j,w,h:B[4] if i+j==0 else B[3]))
@icon
def xrope(G):
    """a hank of thick rope, bound at the top, its end hangs out"""
    def col(ph):return lambda t,l,d,i,j,c:RO[1] if (i-j+ph)%5==0 else RO[3] if l>.25 else RO[2] if l>-.6 else RO[1]
    part(G,lambda:pipe(G,[(16,14,1.7),(20,17.5,1.7),(20.6,21,1.6)],RO,col(2)))
    for rx,ry,ph in((8.2,8.6,0),(4.7,5.2,2)):part(G,lambda:pipe(G,[(11+math.cos(k*pi/20)*rx,13+math.sin(k*pi/20)*ry,1.8) for k in range(41)],RO,col(ph)))
    for y in(8,5,2):part(G,lambda:rect(G,6,y-1,10,3,lambda i,j,w,h:RO[3] if j==0 and i<6 else RO[1] if i>7 or j==2 and i>3 else RO[2]))
@icon
def fmag(G):
    for x in(4,17):part(G,lambda:rect(G,x,22,3,1,STI[1]))
    F=[TE[0],TE[1],TE[2],'#c9f5ec','#ffffff']
    def f():
        for j in range(1,22):
            r=[6,8,9][j-1] if j<4 else 10
            for i in range(12-r,12+r):
                u=(i-2)/20;G.put(i,j,F[2] if u<.72 else F[1] if u<.92 else F[0])
    part(G,f)
    for i in range(7,15):G.put(i,1,'#ffffff')
    for j in range(5,14):G.put(2,j,'#ffffff')
    for i in range(2,22):G.put(i,17,OUT)
    part(G,lambda:rect(G,18,7,2,6,lambda i,j,w,h:'#ffffff' if i==0 else STI[2]))
    part(G,lambda:rect(G,5,7,10,8,lambda i,j,w,h:'#fff2d8' if i<9 and j<7 else '#ecd0a6'))
    def s():
        for j,r in enumerate((4,5,5,4.5,4,3,2,1)):
            for i in range(12):
                x=i+4
                if abs(x+.5-10)<=r:t=(x-10)/5+(j-3)/5;G.put(x,4+j,RD[3] if t<-.7 else RD[2] if t<.7 else RD[1])
    part(G,s)
    for x,y in((7,6),(11,6),(9,8),(12,8),(10,10)):G.put(x,y,'#fff3a0')
    part(G,lambda:G.px(['..gg..','ggGggG'],7,3,dict(g=GR[3],G=GR[2])))
