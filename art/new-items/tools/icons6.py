"""The six icons of batch 6, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
SL=['#3f3a52','#5f5a6b','#8f8a99','#c9c3d4','#e6eef8'];CRM=['#c7b08b','#ecd0a6','#fff2d8','#ffffff']
@icon
def museum(G):
    """a golden pip under glass, on a red cushion"""
    part(G,lambda:rect(G,2,20,20,3,lambda i,j,w,h:W_[4] if j==0 and i<12 else W_[1] if i>16 or j==2 else W_[3] if i<9 else W_[2]))
    def dome():
        for j in range(3,20):
            r=[3.6,5.6,6.9,7.7,8.3][j-3] if j<8 else 8.5
            for i in range(3,21):
                x=i+.5-12
                if abs(x)<=r:G.put(i,j,'#ffffff' if x<-r+2 and 6<j<16 else '#4cc9f0' if x>r-1.6 else '#c8f4ff')
    part(G,dome)
    part(G,lambda:rect(G,10,1,4,2,lambda i,j,w,h:B[4] if i<2 else B[3]))
    part(G,lambda:poly(G,[(6.5,15),(17.5,15),(18.5,19.5),(5.5,19.5)],lambda i,j,u,v:RD[3] if j==15 and i<12 else RD[1] if i>15 or j==19 else RD[2]))
    part(G,lambda:G.px(['...b...','..bbb..','.cwbba.','ccbbba.','ccbbbaa','cbbbbaa','.bbbaa.'],9,8,dict(a=B[2],b=B[3],c=B[4],w='#ffffff')))
@icon
def rope(G):
    yb=lambda x:16.2-((x-12)/8.5)**2*4.2
    yt=lambda x:10.6-((x-12)/8.5)**2*4.6
    for x in(7.6,12,16.4):part(G,lambda:line(G,x,yt(x),x,yb(x),lambda *_:B[4] if 0 else '#f6cf92'))
    part(G,lambda:pipe(G,[(x/2,yt(x/2),.95) for x in range(7,42)],[W_[2],W_[3],'#f6cf92'],None))
    for x in(5.4,9.8,14.2,18.6):
        a=math.atan((yb(x+1)-yb(x-1))/2);part(G,lambda:turned(G,x,yb(x)+1,a,(-2.2,-1.9,2.2,1.9),lambda u,v:W_[3] if v<0 else W_[2] if u<1 else W_[1]))
    for x in(1,19):
        part(G,lambda:rect(G,x,4,4,19,lambda i,j,w,h:[W_[3],W_[2],W_[2],W_[1]][i]))
        part(G,lambda:rect(G,x-(x>9),2,5,2,lambda i,j,w,h:W_[4] if i<3 else W_[3]))
        part(G,lambda:rect(G,x-(x>9),6,5,3,lambda i,j,w,h:'#dca064' if (i+j)%3==0 else '#f6cf92'))
@icon
def replay(G):
    """the old television, its picture torn by two lines"""
    for s,x1,y1 in((-1,5,1.5),(1,19,2.2)):part(G,lambda:pipe(G,[(12+s,7,.9),(x1,y1,.9)],[STI[1],STI[2],STI[3]],None))
    for s in(-1,1):part(G,lambda:poly(G,[(12+s*6,19),(12+s*9,19),(12+s*10.5,23),(12+s*8,23)],lambda i,j,u,v:W_[2] if s<0 else W_[1]))
    part(G,lambda:rect(G,1,7,22,13,lambda i,j,w,h:None if i in(0,21) and j in(0,12) else OR[2] if j==0 and i<15 or i==0 else OR[0] if j==12 or i>19 else OR[1]))
    part(G,lambda:rect(G,3,9,13,9,lambda i,j,w,h:BL[1] if 0 else '#1f7fb0' if i+j>9 else '#4cc9f0'))
    part(G,lambda:ell(G,9,14,2.9,2.9,lambda i,j,u,v,w:RD[3] if u+v<-.5 else RD[2] if u+v<.6 else RD[1]))
    for i in range(3,16):
        G.put(i,11,'#ffffff' if i%6!=2 else '#8fa3bd');
        if i<13:G.put(i,15,'#ffffff' if i%5 else '#8fa3bd')
    for y in(10,14):part(G,lambda:rect(G,18,y,2,2,lambda i,j,w,h:'#fff2d8' if i+j==0 else '#ecd0a6'))
@icon
def fossil(G):
    """a strawberry pressed into a slab"""
    part(G,lambda:poly(G,[(3,2),(14,1),(21,3),(23,11),(21.5,21),(12,23),(3,21.5),(1,13)],lambda i,j,u,v:'#fff2d8' if i+j<13 else '#ecd0a6' if i+j<33 and i<20 and j<20 else '#c7b08b'))
    K=OUT
    # the print: sunk, so its upper left edge is dark and its lower right edge is light
    sh=['..kkkkkkk...','.kaaaaaaak..','kaaabaaabal.','kabaaabaaal.','kaaabaaabal.','.kaaabaaal..','.kabaaabal..','..kaaaaal...','...kabal....','....kal.....']
    G.px([r.replace('.',' ').replace(' ','.') for r in sh],6,9,dict(k=K,a=W_[1],b=K,l='#ffffff'))
    G.px(['....k.k....','.kk.kkk.kk.','..kkaaakkl.','...kkakkl..'],6,5,dict(k=K,a=W_[1],l='#ffffff'))
    for x,y in((19,4),(19,5),(18,6),(20,16),(19,17),(19,18),(3,17),(4,18)):G.put(x,y,OUT)
    fill(G)
@icon
def offb(G):
    """three flat stones on each other, leaning, a cherry on top"""
    def st(x,y,rx,ry,a,R):
        part(G,lambda:turned(G,x,y,rad(a),(-rx-1,-ry-1,rx+1,ry+1),lambda u,v:None if (abs(u/rx)**2.2+abs(v/ry)**2.2)>1 else R[2] if v<-ry*.25 and u<rx*.35 else R[1] if v<ry*.4 and u<rx*.7 else R[0]))
    st(9.2,20.3,8.6,2.8,0,['#5f5a6b','#8f8a99','#c9c3d4'])
    st(12.8,15.2,7,2.7,8,['#796755','#a08662','#ecd0a6'])
    st(16,10.4,5.6,2.6,15,['#5d7189','#8fa3bd','#e6eef8'])
    part(G,lambda:ell(G,18.6,5.4,3,2.9,lambda i,j,u,v,w:RD[3] if u+v<-.6 else RD[2] if u+v<.55 else RD[1]))
    G.put(17,4,'#ffffff')
    part(G,lambda:G.px(['.gg','ggG'],20,1,dict(g=GR[3],G=GR[2])))
@icon
def ayce(G):
    """a silver dome lifted off a plate that is far too full"""
    def f(u,v):
        h=-v
        if h<0 or h>10.9:return None
        if h<1.9:return ('#ffffff' if u<-3 else STI[3] if u<4 else STI[2]) if abs(u)<=10 else None
        if h<9:
            w=9*math.sqrt(max(0,1-((h-1.9)/7.2)**2))
            if abs(u)>w:return None
            return '#ffffff' if -6<u<-3.4 and h>3 else STI[3] if u<1 else STI[2] if u<5.6 else STI[1]
        return (B[4] if u<0 else B[3]) if abs(u)<=1.6 else None
    for x,y,rr,R in((7.2,13,3,PU),(12.6,14,3,OR)):
        part(G,lambda:ell(G,x,y,rr,rr,lambda i,j,u,v,w:R[2] if u+v<-.6 else R[1] if u+v<.55 else R[0]));G.put(x-1.2,y-1.4,'#ffffff')
    for x,y,rr,R in((4.6,17,2.9,RD[1:]),(10,17,3,B[2:]),(15.2,17.3,2.9,GR[2:]),(19.6,17.2,2.6,PU)):
        part(G,lambda:ell(G,x,y,rr,rr,lambda i,j,u,v,w:R[2] if u+v<-.6 else R[1] if u+v<.55 else R[0]));G.put(x-1.2,y-1.4,'#ffffff')
    part(G,lambda:poly(G,[(1,19),(23,19),(19,23),(5,23)],lambda i,j,u,v:'#ffffff' if j==19 and i<15 else '#e6eef8' if j<21 and i<16 else '#c9c3d4' if j<22 else '#8f8a99'))
    part(G,lambda:turned(G,13,11.6,rad(13),(-10.5,-12.5,10.5,.5),f))
    fill(G)
