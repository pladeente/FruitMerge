"""The six icons of batch 7, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians;PKI='#ff8fab'
CRM=['#c7b08b','#ecd0a6','#fff2d8','#ffffff'];FUI=['#3f3a52','#5f5a6b','#8f8a99','#c9c3d4','#e6eef8']
def lf(G,x,y,a,L,w):
    a_=-rad(a);up=math.cos(a_)>=0
    def f(u,v):
        if not 0<=u<=L:return None
        h=w*math.sin(pi*min(1,u/L)**.8)
        if abs(v)>h:return None
        return GR[3] if (v<-.3 if up else v>.3) else GR[1] if abs(v)<.5 and u<L-2 else GR[2]
    part(G,lambda:turned(G,x,y,a_,(-1,-w-1,L+1,w+1),f))
@icon
def propag(G):
    """a cutting in a glass, white roots, its first cherry"""
    def gl(i,j,w,h):
        if j==h-1 and i in(0,w-1):return None
        if j<3:return '#ffffff' if i<2 else '#4cc9f0' if i==w-1 else '#c8f4ff'
        return '#ffffff' if i==1 and j<8 else '#1f7fb0' if i>w-3 or j==h-1 else '#4cc9f0'
    part(G,lambda:rect(G,5,12,14,11,gl))
    for y in range(12,17):G.put(11,y,GR[3]);G.put(12,y,GR[2])
    for x,y in((11,17),(12,17),(10,18),(9,19),(8,20),(13,18),(14,19),(15,20),(11,18),(11,19),(12,19),(12,20),(7,19),(16,19),(10,21),(13,21)):G.put(x,y,'#ffffff')
    part(G,lambda:rect(G,11,3,2,9,lambda i,j,w,h:GR[3-i]))
    lf(G,11.5,11,142,12,3.8);lf(G,12.5,6,68,5.2,2.4)
    part(G,lambda:line(G,13,7,15,7,GR[2]))
    part(G,lambda:ell(G,18,8,4,4,lambda i,j,u,v,w:RD[3] if u+v<-.65 else RD[2] if u+v<.5 else RD[1]));G.put(16,6,'#ffffff')
@icon
def comb(G):
    """the harvester from the side, its reel at the front"""
    part(G,lambda:poly(G,[(2,7),(4,4.5),(8,4.5),(9,7)],lambda i,j,u,v:B[4] if j<6 else B[3]))
    part(G,lambda:poly(G,[(1,7),(12,7),(14,11),(14,16),(3,16),(1,13)],lambda i,j,u,v:RD[3] if j==7 and i<9 else RD[1] if j>13 or i>12 else '#fff2d8' if j==11 and i<8 else RD[2]))
    part(G,lambda:poly(G,[(8,3),(13,3),(14.6,11),(8,11)],lambda i,j,u,v:'#c8f4ff' if i+j<14 else '#4cc9f0' if i+j<20 else '#1f7fb0'))
    part(G,lambda:rect(G,7,1,8,2,lambda i,j,w,h:RD[3] if i<5 else RD[2]))
    part(G,lambda:rect(G,13,21,10,2,lambda i,j,w,h:'#e6eef8' if j==0 else '#8fa3bd'))
    for x,y,rr in((3.6,19.5,2.7),(9.5,18,4.4)):
        part(G,lambda:ell(G,x,y,rr,rr,lambda i,j,u,v,w:(B[3] if u+v<.2 else B[2]) if u*u+v*v<.22 else '#5f5a6b' if u+v<-.7 else '#3f3a52'))
    # the reel: a yellow wheel with four bars that stick out
    for x,y,w,h in((17,10,2,2),(17,20,2,1),(12,15,2,2),(22,15,1,2)):part(G,lambda:rect(G,x,y,w,h,lambda i,j,w,h:B[4]))
    part(G,lambda:ell(G,18,16,4.2,4.2,lambda i,j,u,v,w:B[4] if u+v<-.8 else B[3] if u+v<.7 else B[2]))
    for x in range(15,21):
        for y in range(13,19):
            if (x in(15,20))+(y in(13,18))<2:G.put(x,y,W_[1])
    for y in range(13,19):G.put(17,y,B[4]);G.put(18,y,B[3])
    for x in range(15,21):G.put(x,15,B[4]);G.put(x,16,B[3])
@icon
def bunch(G):
    """three balloons on one string"""
    for x0,y0 in((7,12),(17,12)):
        line(G,x0,y0,12,19,lambda *_:OUT)
    def bal(x,y,R):
        part(G,lambda:G.px(['.a.','aaa'],int(x)-1,int(y)+5,dict(a=R[0])))
        part(G,lambda:ell(G,x,y,4.4,5.1,lambda i,j,u,v,w:R[2] if u+v<-.62 else R[1] if u+v<.5 else R[0]))
        for d in(0,1):G.put(x-2,y-3+d,'#ffffff')
    bal(5.5,7.5,['#1f7fb0','#4cc9f0','#c8f4ff']);bal(18.5,7.5,[B[2],B[3],B[4]])
    part(G,lambda:[G.put(x,y,CRM[2]) for x,y in((12,15),(12,16),(12,17),(11,18),(11,19),(12,20),(12,21),(12,22))])
    bal(12,8.5,RD[1:])
@icon
def lstreak(G):
    """one big die on a green tray, the white rabbit's foot on its edge"""
    part(G,lambda:poly(G,[(3,14),(21,14),(23,20),(1,20)],lambda i,j,u,v:B[4] if i<9 and j==14 else B[3] if j==14 else GR[2] if 3<i<20 else B[3]))
    part(G,lambda:rect(G,1,20,22,3,lambda i,j,w,h:B[4] if j==0 and i<14 else B[3] if j<2 and i<17 else B[2]))
    T_=[(11,1),(19,5),(12,10),(3.5,5.5)]
    part(G,lambda:poly(G,[(11,1),(19.5,5),(19.5,13),(12,18),(3.5,14),(3.5,5.5)],lambda i,j,u,v:'#ffffff'))
    for j in range(1,18):
        for i in range(3,20):
            if G.get(i,j)=='#ffffff':
                x=i+.5;y=j+.5
                if x<12 and y>5.5+(x-3.5)*.53:G.put(i,j,'#fff2d8')
                elif x>=12 and y>10-(x-12)*.66:G.put(i,j,'#ecd0a6')
    part(G,lambda:ell(G,11.5,5.6,2,1.5,RD[2]),ol=None)
    for x,y in((5,8),(8,13)):rect(G,x,y,2,2,OUT)
    for x,y in((13,14),(15,11),(17,8)):rect(G,x,y,2,2,OUT)
    fo=['.bb.','.ww.','.www','wwww','wwwc','pppc']
    part(G,lambda:G.px(fo,19,16,dict(b=B[3],w='#ffffff',c='#c9c3d4',p=PKI)))
@icon
def airshow(G):
    """a paper plane and its three-coloured smoke"""
    for d,R in((4.4,['#1f7fb0','#4cc9f0','#c8f4ff']),(0,['#c9c3d4','#e6eef8','#ffffff']),(-4.4,[RD[1],RD[2],RD[3]])):
        P_=[(13.5-9*q/10+d*.5,8.5+9.4*q/10+1.6*math.sin(q*.42)+d*.66,1.1+.055*q*1) for q in range(11)]
        part(G,lambda:pipe(G,P_,R,None))
    part(G,lambda:poly(G,[(23,1),(6.5,5.5),(11.5,9.5)],'#ffffff'))
    part(G,lambda:poly(G,[(23,1),(13.5,11),(18,16)],'#c9c3d4'))
    part(G,lambda:poly(G,[(23,1),(11,9),(12.6,14),(14.4,11)],'#8fa3bd'))
@icon
def glider(G):
    """the sugar glider coming at you, its skin spread"""
    def tl(t,l,d,i,j,c):return ('#ffffff' if l>-.3 else '#e6eef8') if t>.72 else FUI[0] if t>.3 else FUI[2]
    part(G,lambda:pipe(G,[(12,16,1.5),(12,19,2),(12,21.6,1.5)],FUI,tl))
    for x,y in((1,7),(21,7),(2,19),(20,19)):part(G,lambda:rect(G,x,y,2,2,lambda i,j,w,h:PKI))
    part(G,lambda:poly(G,[(3,7),(21,7),(20,13),(21.4,20),(15,17.6),(9,17.6),(2.6,20),(4,13)],lambda i,j,u,v:'#c9c3d4' if i<15 else '#8f8a99'))
    me=max(G.id.values())
    for x,y in [q for q,v in G.id.items() if v==me]:
        if G.id.get((x-1,y))!=me or G.id.get((x+1,y))!=me or G.id.get((x,y+1))!=me:G.c[x,y]='#ecd0a6'
        elif 9<=x<15:G.c[x,y]='#fff2d8' if x<13 else '#ecd0a6'
    for x,R in((4,['gg...','gppg.','gpppg','.gppg']),(15,['...gg','.gppg','gpppg','gppg.'])):part(G,lambda:G.px(R,x,1,dict(g=FUI[2],p=PKI)))
    part(G,lambda:G.px(['...lddg...','.lllddggg.','lllddddggs','lwelddwegs','leelddeegs','lccccccccg','.cccppccc.','...cppc...'],7,3,dict(l=FUI[3],g=FUI[2],s=FUI[1],d=FUI[0],e='#1a1026',w='#ffffff',c='#fff2d8',p=PKI)))
