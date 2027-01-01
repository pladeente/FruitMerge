"""The six icons of batch 9, 24 by 24, only the colours of tools/icons/page/pal.json."""
from icons2 import icon,I as _I,fill,B,W_,RD,BL,GR,TE,STI,DK,OR,WH,PU
import icons2
from kit import *
I={};icons2.I=I;pi=math.pi;rad=math.radians
CRM=['#c7b08b','#ecd0a6','#fff2d8','#ffffff']
@icon
def muscle(G):
    """a dumbbell whose weights are two slices of watermelon"""
    part(G,lambda:rect(G,1,10,22,4,lambda i,j,w,h:B[3] if (i<4 or i>17) and j<2 else B[2] if i<4 or i>17 else STI[4] if j==0 else STI[3] if j<3 else STI[2]))
    for x in(7,17):
        def f(i,j,u,v,w):
            d=max(0,math.hypot(u,v))
            return (GR[3] if u+v<-.6 else GR[2] if u+v<.7 else GR[1]) if d>.8 else '#fff2d8' if d>.62 else RD[2] if u+v<.5 else RD[1]
        part(G,lambda:ell(G,x,12,3.3,10.9,f))
        for b in(-5,-1,3):G.put(x-1+(b==-1),11+b+1,OUT)
@icon
def raise_(G):
    """a strawberry clears a high jump bar"""
    for x in(1,20):part(G,lambda:rect(G,x,6,3,17,lambda i,j,w,h:STI[4] if i==0 else STI[3] if i==1 else STI[1]))
    part(G,lambda:rect(G,1,13,22,3,lambda i,j,w,h:(RD[3] if j==0 else RD[2] if j<2 else RD[1]) if i//4%2==0 else ('#ffffff' if j<2 else '#c9c3d4')))
    def b(i,j,u,v,w):return RD[3] if u+v<-.5 else RD[2] if u+v<.5 else RD[1]
    part(G,lambda:poly(G,[(7,3),(17,3),(17.6,6),(12.5,12),(11.5,12),(6.4,6)],lambda i,j,u,v:RD[3] if u+v<.55 else RD[2] if u+v<1.2 else RD[1]))
    for x,y in((9,6),(12,5),(15,6),(11,8)):G.put(x,y,'#fff3a0')
    part(G,lambda:G.px(['...g....','.Ggg.gg.','GGgggggg','.G.gg.g.'],8,1,dict(G=GR[3],g=GR[2])))
@icon
def nshift(G):
    """a brass lantern, a ringtail's tail round its foot: brown, then white to its curled tip"""
    part(G,lambda:[G.put(x,y,B[2]) for x,y in((6,3),(6,2),(7,1),(8,1),(9,1),(10,1),(11,2),(11,3))])
    part(G,lambda:poly(G,[(5.4,4),(12.6,4),(16,8),(2,8)],lambda i,j,u,v:B[3] if u<.45 else B[2] if u<.8 else B[1]))
    part(G,lambda:rect(G,4,8,10,9,lambda i,j,w,h:'#ffffff' if (i-4.5)**2+(j-4)**2*.6<4 else '#fff3a0' if (i-4.5)**2+(j-4)**2*.6<14 else '#ffd43b'))
    part(G,lambda:rect(G,2,17,14,5,lambda i,j,w,h:B[3] if j==0 and i<9 else B[2] if i<10 else B[1]))
    def f(t,l,d,i,j,c):
        if t>.6:return CRM[3] if l>-.35 else CRM[1]
        return W_[3] if l>.4 else W_[2] if l>-.4 else W_[1]
    def g():
        pipe(G,[(1.9,18.4,1.4),(4,20.8,1.8),(10,21,2),(15.6,21,2),(20,19.6,1.9),(22,16,1.2)],W_,f)
        for b,R in enumerate(['..wwww..','.wwwwww.','ww...www','ww.w..ww','ww.ww.ww','cwwww.ww','.cww..ww','......ww']):
            for a,c in enumerate(R):
                if c!='.':G.put(15+a,9+b,CRM[3] if c=='w' else CRM[1])
    part(G,g)
@icon
def extra(G):
    """a stopwatch in an egg cup, half an eggshell for its cap"""
    part(G,lambda:rect(G,7,21,10,2,lambda i,j,w,h:BL[3] if i<4 else BL[2] if i<8 else BL[1]))
    part(G,lambda:ell(G,12,12.4,8.9,8.6,lambda i,j,u,v,w:STI[3] if u+v<-.5 else STI[2] if u+v<.6 else STI[1]))
    part(G,lambda:ell(G,12,12.6,6,5.8,lambda i,j,u,v,w:'#ffffff' if u+v<.7 else '#ecd0a6'))
    for y in range(9,14):G.put(11,y,OUT)
    for x in range(11,16):G.put(x,13,RD[2]);G.put(x,12,RD[2]) if x>11 else 0
    part(G,lambda:[G.put(i,j,BL[3] if i<8 else BL[2] if i<16 else BL[1]) for j in range(17,20) for i in range(3,21) if abs(i-11.5)<[9,8.4,6.6][j-17]])
    part(G,lambda:rect(G,9,1,6,2,lambda i,j,w,h:B[3] if i<2 else B[2] if i<4 else B[1]))
    part(G,lambda:[G.put(i,j,CRM[3] if i+j<14 else CRM[2] if i<16 else CRM[1]) for j in range(3,9) for i in range(4,20) if ((i+.5-12)/8)**2+((j+.5-8)/5.2)**2<=1 and j<[7,7,6,6,7,7,6,6][(i-4)//2%8]])
@icon
def cabinet(G):
    """a dark cabinet, one drawer out and full of light"""
    part(G,lambda:rect(G,3,20,4,3,W_[1]));part(G,lambda:rect(G,17,20,4,3,W_[0]))
    part(G,lambda:rect(G,2,4,20,16,lambda i,j,w,h:W_[1] if i<17 else W_[0]))
    part(G,lambda:rect(G,1,1,22,3,lambda i,j,w,h:W_[3] if j==0 and i<15 else W_[2] if i<17 else W_[1]))
    for x,y in((3,6),(13,6),(3,14)):
        part(G,lambda:rect(G,x,y,8,5,lambda i,j,w,h:W_[2] if j==0 or i<5 else W_[1]));G.px(['ab','bb'],x+3,y+1,dict(a=B[3],b=B[2]))
    part(G,lambda:rect(G,13,12,8,4,lambda i,j,w,h:'#ffffff' if 1<i<6 and j>0 else '#fff3a0' if j>0 else '#ffd43b'))
    part(G,lambda:rect(G,12,16,10,6,lambda i,j,w,h:W_[3] if j==0 or i==0 else W_[2] if i<7 else W_[1]));G.px(['ab','bb'],16,18,dict(a='#ffffff',b=B[3]))
@icon
def campfire(G):
    """a violet fire on crossed logs, a marshmallow on its stick"""
    V=['#5a2fa0',PU[1],PU[2],'#ffffff']
    part(G,lambda:poly(G,[(3,19),(2,13),(4.6,8.4),(6,11.4),(9.6,1),(13.4,7),(15,10.4),(17.4,7.4),(18,13),(16.6,19)],lambda i,j,u,v:PU[1] if u<.62 else PU[0]))
    part(G,lambda:poly(G,[(6,19),(5.6,14.4),(9.6,7),(12,12.6),(14,13),(13.6,19)],PU[2]),ol=None)
    part(G,lambda:poly(G,[(8,19),(8,16.4),(10,12.6),(12,16.4),(12,19)],'#fff3a0'),ol=None)
    part(G,lambda:limb(G,3,18.6,1.9,17,21,1.9,W_));part(G,lambda:limb(G,17,18.6,1.9,3,21,1.9,W_))
    part(G,lambda:limb(G,22,20.6,.9,18.4,10,.9,W_[1:]))
    part(G,lambda:G.px(['.wwwww.','wwwwwwc','wwwwwwc','wwwwwcc','wwwwwcc','ttwwttc','.tttts.'],15,3,dict(w='#ffffff',c='#ecd0a6',t=W_[3],s=W_[2])))
I['raise']=I.pop('raise_')
I={k:I[k] for k in('muscle','raise','nshift','extra','cabinet','campfire')}
