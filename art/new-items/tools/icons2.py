"""The six icons of batch 2, 24 by 24, only the colours of tools/icons/page/pal.json."""
import math
from kit import *
B,W_,RD,BL,GR,TE=C['brass'],C['wood'],C['red'],C['blue'],C['grn'],['#1d7d74','#35c2b4','#86e3d6'];STI=['#3a4465','#5d7189','#8fa3bd','#e6eef8','#ffffff'];DK=['#1a1026','#3f3a52','#5f5a6b','#8f8a99','#c9c3d4'];OR=['#c9500e','#fb8500','#ffb03a'];WH=['#8f8a99','#c9c3d4','#e6eef8','#ffffff'];PU=['#41247c','#6b3fb0','#b388eb','#d9c2ff']
I={}
def icon(f):
    G=Grid(24,24,0,0);f(G);I[f.__name__]=G.img();return f
def fill(G):
    """one- and two-cell holes that the lines close in become line"""
    for y in range(1,23):
        for x in range(1,23):
            if not G.get(x,y) and sum(bool(G.get(x+a,y+b)) for a,b in((1,0),(-1,0),(0,1),(0,-1)))>=3:G.put(x,y,OUT)
def cherry(G,x,y,up=0):
    """a cherry 6 across, its stalk up or, up=1, turned over with the stalk below"""
    part(G,lambda:ell(G,x,y,3.2,3.2,lambda i,j,u,v,w:RD[3] if u+v<-.75 else RD[2] if u+v<.5 else RD[1]))
    G.put(int(x)-2,int(y)-2,'#ffffff')
@icon
def globe(G):
    part(G,lambda:ell(G,12,9.5,9.2,8.6,lambda i,j,u,v,w:BL[4] if u+v<.55 else BL[3] if u+v<1.05 else BL[2]))
    # snow on the bottom of the glass
    for y,a,b_ in((14,7,16),(15,6,17),(16,7,17)):
        for x in range(a,b_+1):
            if G.get(x,y) and G.get(x,y)!=OUT:G.put(x,y,'#ffffff' if x<14 else '#e6eef8')
    # the cherry, upside down: its stalk runs down from it, a leaf at the end
    cherry(G,11.5,6.5)
    for x,y in((11,10),(11,11),(12,12),(13,13)):G.put(x,y,OUT)
    part(G,lambda:G.px(['.gg','gGg','gg.'],14,11,dict(g=GR[3],G=GR[2])))
    for x,y in((5,6),(5,7),(6,5),(5,8)):G.put(x,y,'#ffffff')
    for x,y in((17,5),(19,9),(7,12)):G.put(x,y,'#ffffff')
    part(G,lambda:poly(G,[(6,17),(18,17),(21,23),(3,23)],lambda i,j,u,v:W_[3] if j==17 and i<14 else W_[2] if i<9 else W_[1] if i>16 else W_[2]))
    rect(G,9,19,6,3,lambda i,j,w,h:B[4] if i+j<2 else B[3] if i<4 else B[2])
@icon
def freeze2(G):
    # icicles first, they hang from behind the frame's lower edge
    for x,w,l in((3,3,5),(8,3,3),(13,3,5),(18,3,4)):
        part(G,lambda:[G.put(x+i,17+j,'#ffffff' if i==0 else BL[4] if i==1 else BL[3]) for j in range(l) for i in range(w) if i<w-(j>1)-(j>3)*1 and not(j>3 and i==0) or j>3 and i==1])
    part(G,lambda:rect(G,1,1,22,17,lambda i,j,w,h:'#c9c3d4' if j==16 or i==21 else '#e6eef8' if j==15 or i==20 else '#ffffff'))
    for j in range(4,15):
        for i in range(4,19):G.put(i,j,OUT if j in(4,14) or i in(4,18) else BL[2] if i+j<17 else BL[1])
    part(G,lambda:ell(G,11.5,9.6,3.6,3.5,lambda i,j,u,v,w:'#ffd43b' if u+v<-.5 else OR[1] if u+v<.5 else OR[0]))
    G.put(11,6,GR[3]);G.put(12,6,GR[3]);G.put(10,8,'#ffffff')
@icon
def claw(G):
    # back to front: the cable, the two side prongs, the fruit, the front prong, the hub
    part(G,lambda:rect(G,11,1,2,3,STI[1]))
    part(G,lambda:ell(G,12,15.5,7,6.2,lambda i,j,u,v,w:GR[4] if u+v<-.55 else GR[3] if u+v<.45 else GR[2]))
    for x,y in((8,13),(9,12),(8,14)):G.put(x,y,'#ffffff')
    for s in(-1,1):
        q=lambda P_:[(12+s*x,y,r) for x,y,r in P_]
        part(G,lambda:pipe(G,q([(4,8,1.2),(9,13,1.2),(9,17,1.2),(6.5,20,1.1)]),[STI[1],STI[2],STI[3]]))
        part(G,lambda:pipe(G,q([(7,19.6,1.4),(4.6,21,1.3)]),[RD[1],RD[2],RD[3]]))
    part(G,lambda:rect(G,11,10,2,6,lambda i,j,w,h:STI[3-i]));part(G,lambda:rect(G,11,16,2,3,lambda i,j,w,h:RD[3-i]))
    hub=lambda i:STI[3] if i<9 else STI[2] if i<14 else STI[1]
    part(G,lambda:[G.put(12+i,y,(RD[3] if i<-3 else RD[2] if i<3 else RD[1]) if y in(6,7) else hub(12+i)) for y,r in((3,3),(4,5),(5,6),(6,6),(7,6),(8,4)) for i in range(-r,r)])
    G.put(9,4,'#ffffff');G.put(8,4,'#ffffff')
    fill(G)
@icon
def ubend(G):
    pi=math.pi
    P_=[(5.5,7,3.5),(5.5,11.5,3.5)]+[(12-6.5*math.cos(t*pi/10),12+6.6*math.sin(t*pi/10),3.5) for t in range(11)]+[(18.5,11.5,3.5),(18.5,7,3.5)]
    part(G,lambda:pipe(G,P_,B,hi=.55))
    for x in(5.5,18.5):
        x=int(x)
        part(G,lambda:rect(G,x-4,7,9,4,lambda i,j,w,h:STI[3] if i<3 else STI[2] if i<6 else STI[1]));G.put(x-3,7,'#ffffff');G.put(x-3,8,'#ffffff')
        part(G,lambda:rect(G,x-4,2,9,3,lambda i,j,w,h:B[4] if j==0 and i<6 else B[3] if i<5 else B[2] if i<8 else B[1]))
        rect(G,x-2,2,5,1,'#1a1026')
@icon
def blower(G):
    part(G,lambda:pipe(G,[(11,13,3.6),(18,15.4,2.6)],DK[1:4]))
    part(G,lambda:poly(G,[(17,12),(22,12),(23,20),(17,19)],lambda i,j,u,v:DK[3] if j<14 else DK[2] if j<18 else DK[1]))
    part(G,lambda:pipe(G,[(3.5,8,1.2),(4.5,3.6,1.2),(11,3.4,1.2),(13.4,9,1.2)],DK[1:4]))
    part(G,lambda:ell(G,7.5,13.5,6.6,6.2,lambda i,j,u,v,w:OR[2] if u+v<-.5 else OR[1] if u+v<.5 else OR[0]))
    part(G,lambda:ell(G,7.5,14,3.2,3.2,lambda i,j,u,v,w:DK[3] if u+v<-.5 else DK[2] if u+v<.5 else DK[1]))
    part(G,lambda:rect(G,7,13,2,2,RD[2]))
    for x,y in((4,9),(5,9),(3,10)):G.put(x,y,'#ffffff')
    part(G,lambda:rect(G,2,21,12,2,lambda i,j,w,h:STI[3-j] if i<7 else STI[2-j]))
    # the leaf
    part(G,lambda:poly(G,[(15,8),(15.5,4),(19,1),(22.6,1),(22.4,4.5),(19.5,8)],lambda i,j,u,v:GR[4] if i+j<22 else GR[3] if i+j<26 else GR[2]))
    for k in range(4):G.put(17+k,6-k,GR[2])
    fill(G)
@icon
def dehyd(G):
    wh=lambda i:WH[3] if i<9 else WH[2] if i<16 else WH[1]
    for y in(14,10,6):
        part(G,lambda:rect(G,2,y,20,3,lambda i,j,w,h:wh(i+2)))
        rect(G,5,y+1,13,1,OUT)
        for x,c in zip((6,10,14),{14:(OR[1],GR[3],RD[2]),10:(RD[2],OR[2],GR[3]),6:(GR[3],RD[2],OR[1])}[y]):G.put(x,y+1,c);G.put(x+1,y+1,c);G.put(x+2,y+1,c)
    part(G,lambda:rect(G,10,1,4,2,lambda i,j,w,h:TE[2] if i<2 else TE[1]))
    part(G,lambda:[G.put(12+i,y,wh(12+i)) for y,r in((3,9),(4,10)) for i in range(-r,r)])
    part(G,lambda:rect(G,2,18,20,5,lambda i,j,w,h:TE[2] if i<4 else TE[1] if i<13 else TE[0]))
    part(G,lambda:rect(G,8,19,4,3,lambda i,j,w,h:'#ffffff' if i<3 else '#c9c3d4'));G.put(10,19,RD[2]);G.put(9,20,RD[2])
    G.put(17,20,OR[1]);G.put(18,20,OR[1])
if __name__=='__main__':
    im=Image.new('RGB',(6*310,390),'#f1e2c6')
    for n,(k,v) in enumerate(I.items()):
        t=v.resize((288,288),0);im.paste(t,(n*310+5,5),t)
        for q,z in enumerate((72,48,24,15)):
            t=v.resize((z,z),Image.LANCZOS if z<24 else 0);im.paste(t,(n*310+5+[0,80,135,165][q],305),t)
    im.save('/tmp/w/icons.png')
