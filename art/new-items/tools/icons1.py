"""The six icons of batch 1, 24 by 24, only the colours of tools/icons/page/pal.json."""
from kit import *
B,W_,RD=C['brass'],C['wood'],C['red'];CR=['#ecd0a6','#fff2d8'];STI=['#3a4465','#5d7189','#8fa3bd','#e6eef8','#ffffff'];PUI=['#1a1026','#41247c','#6b3fb0','#b388eb','#d9c2ff'];PI_=['#8f8a99','#c9c3d4','#e6eef8','#ffffff'];K_='#2a1a3a';BL=C['blue'];GR=C['grn'];OR=['#c9500e','#fb8500','#ffb03a']
I={}
def icon(f):
    G=Grid(24,24,0,0);f(G);I[f.__name__]=G.img();return f
@icon
def scales2(G):
    a=-.34;PY=10
    part(G,lambda:poly(G,[(5,PY+1+2.6),(5,PY+3+2.6),(21,PY+3-3.2),(21,PY+1-3.2)],lambda i,j,u,v:B[3] if u<.5 else B[2]))
    part(G,lambda:rect(G,4,21,16,2,lambda i,j,w,h:B[[3,2][j] if i<11 else [2,1][j]]))
    part(G,lambda:poly(G,[(9,10),(15,10),(18,13),(19,20),(5,20),(6,13)],lambda i,j,u,v:B[4] if i<7 else B[3] if i<11 else B[2] if i<17 else B[1]))
    part(G,lambda:ell(G,12,15.5,3.6,3.6,lambda i,j,u,v,w:CR[1] if u+v<.8 else CR[0]))
    for x,y in((11,16),(12,16),(11,15),(10,14),(10,13)):G.put(x,y,RD[2])
    G.put(12,16,RD[1])
    for s,x,y in((-1,6,9),(1,18,3)):
        part(G,lambda:rect(G,x-1,y+2,2,3,lambda i,j,w,h:B[3-i*2]))
        def d():
            for j,r in enumerate((5,5,4,2)):
                for i in range(-r,r):G.put(x+i,y-2+j,B[4] if j==0 and i<2 or i==-r else B[3] if i<1-j//2 else B[2] if i<4-j//2 else B[1])
        part(G,d);G.put(x-3,y-1,'#ffffff');G.put(x-3,y,'#ffffff')
@icon
def skewer(G):
    # wood first, from the ball at the lower left to the point at the upper right, two cells thick on the diagonal
    def rod():
        for k in range(19):
            x,y=3+k,20-k;G.put(x,y,W_[4] if k>13 else W_[3]);
            if k<17:G.put(x+0,y+1,W_[3] if k>14 else W_[2])
    part(G,rod)
    def fr(x,y,r,R,t=.0):part(G,lambda:ell(G,x,y,r,r,lambda i,j,u,v,w:R[3] if -.5*u-.6*v>.5 else R[2] if u*.8+v<.55 else R[1] if u*.8+v<1.02 else R[0]))
    fr(8.5,15.5,4.2,['#6a1236','#a3202c','#e63946','#ff7a55'])
    G.put(6,13,'#ffffff');G.put(7,13,'#ffffff');G.put(6,14,'#ffffff')
    fr(15.5,8.5,4.2,['#a85a12','#e09600','#ffd43b','#fff3a0'])
    G.put(13,6,'#ffffff');G.put(14,6,'#ffffff');G.put(13,7,'#ffffff')
    fr(3.5,20.5,2.7,[W_[1],W_[2],W_[3],W_[4]])
@icon
def trapd(G):
    def hl():
        poly(G,[(1,22),(4.4,9),(14.6,9),(18,22)],lambda i,j,u,v:'#6e4420' if j<10 else '#40242c' if j<13 else '#1a1026')
    part(G,hl)
    def lf():
        for j in range(9,22):
            x0=[4,4,4,3,3,3,3,2,2,2,2,1,1][j-9]
            for i in range(x0,8):G.put(i,j,W_[4] if i==x0 else W_[3] if i<5 else W_[1] if i==5 else W_[2])
    part(G,lf)
    for y in(11,17):
        rect(G,4 if y<14 else 2,y,4 if y<14 else 6,2,lambda i,j,w,h:STI[3] if i==0 and j==0 else STI[2] if j==0 else STI[1])
    part(G,lambda:rect(G,1,21,17,2,lambda i,j,w,h:W_[4-j] if i<11 else W_[3-j]))
    def rf():
        for j in range(1,20):
            # the open flap, leaning back to the right on its hinges
            l=16+(j-9)//4 if j>=8 else 16+(8-j)//2;r=min(22,20+(j)//4 if j<8 else 22)
            r=22 if 3<=j<=13 else 21 if j<3 else 22-(j-13)*2//3
            l={1:19,2:18,3:18,4:17,5:17,6:16,7:16,8:15}.get(j,15+(j-8)//4)
            for i in range(l,r+1):G.put(i,j,W_[4] if i==l else W_[3] if i<l+3 else W_[1] if i==l+3 else W_[2])
    part(G,rf)
    for y,x,n in((5,17,5),(14,16,5)):rect(G,x,y,n,2,lambda i,j,w,h:STI[3] if i==0 and j==0 else STI[2] if j==0 else STI[1])
@icon
def bowl2(G):
    SK=[(1,1.2),(2,2),(3,2.3),(4,2.3),(5,1.9),(6,1.5),(7,1.5),(8,1.9),(9,2.5),(10,3),(11,3.4),(12,3.6),(13,3.8),(14,3.8),(15,3.7),(16,3.5),(17,3.2),(18,3),(19,2.6),(20,2.3)]
    def pn():
        for y,r in SK:
            for i in range(-5,5):
                if abs(i+.5)<=r+.1:
                    G.put(18+i,y,(RD[2] if i<1 else RD[1]) if y in(5,7) else PI_[3] if i<0 else PI_[2] if i<2 else PI_[1])
    part(G,pn)
    def f(i,j,u,v,w):
        q=-.5*u-.6*v
        vein=abs(v-.62+.5*u+.16*math.sin(5*u+.4))<.1
        R=['#41247c','#a01e62','#ff4d8d','#ff8fab'] if vein else [PUI[0],PUI[1],PUI[2],PUI[3]]
        return R[3] if q>.42 else R[2] if q>-.22 else R[1] if q>-.62 else R[0]
    part(G,lambda:ell(G,10,14,9,9,f))
    for x,y in((10,7),(14,10)):G.px(['kk','kk'],x,y,dict(k='#1a1026'))
    G.px(['kkk','kkk','kkk'],9,11,dict(k='#1a1026'))
    for x,y in((5,8),(6,7),(5,9),(6,8)):G.put(x,y,'#ffffff')
@icon
def sunglass(G):
    # the glass held flat in the sun, its handle up to the right, and what its spot of light does
    pass
@icon
def capsule(G):
    cx=10
    part(G,lambda:rect(G,cx,1,1,6,B[3]))
    part(G,lambda:[G.put(cx+2+i,1+j+(i>4),RD[3] if j==0 and i<5 else RD[2] if i<5 else RD[1]) for i in range(7) for j in range(4) if not(i==6 and j in(1,2))])
    for w,y in((3,22),(5,20)):part(G,lambda:rect(G,cx-w,y,2*w,1,lambda i,j,ww,h:B[3] if i<w else B[2] if i<2*w-2 else B[1]))
    cy=lambda i:STI[4] if i<1 else STI[3] if i<4 else STI[2] if i<9 else STI[1]
    part(G,lambda:rect(G,cx-6,10,12,9,lambda i,j,w,h:cy(i)))
    def dome():
        for y,r in((5,3),(6,5),(7,6)):
            for i in range(-r,r):G.put(cx+i,y,STI[3] if i<-1 else STI[2] if i<3 else STI[1])
        G.put(cx-4,6,'#ffffff');G.put(cx-5,7,'#ffffff')
    part(G,dome)
    part(G,lambda:rect(G,cx-6,8,12,2,lambda i,j,w,h:B[4-j] if i<3 else B[3-j] if i<9 else B[2-j]))
    part(G,lambda:G.px(['.ayyY.','axxbbY','yxbbbY','ybbbBY','YbbBBf','.YYff.'],cx-3,12,dict(a=B[4],y=B[3],Y=B[2],f=B[1],x=BL[4],b=BL[3],B=BL[2])))
def sunA(G):
    """as in the jar, with a flame in its light"""
    part(G,lambda:cap(G,16,8.6,1.7,20.8,3.6,1.9,lambda i,j,s,n,d:W_[3] if n>.0 else W_[2]))
    def ring():
        for j in range(0,16):
            for i in range(0,22):
                u,v=(i+.5-10)/9.4,(j+.5-9)/6.4;d=math.hypot(u,v)
                if d<=1:G.put(i,j,(B[4] if u+v<-.7 else B[3] if u+v<.35 else B[2] if u+v<.95 else B[1]))
    part(G,ring)
    part(G,lambda:ell(G,10,9,6.6,4,lambda i,j,u,v,w:BL[4] if u+v<.5 else BL[3]))
    for x,y in((6,7),(7,6),(7,7),(8,6),(6,8)):G.put(x,y,'#ffffff')
    def fl():
        R=['....r....','....r....','...rO.r..','.r.OO.r..','.rOOyOO..','rOOyyOOr.','rOyyayyO.','.OyaayyO.','..yaayO..']
        G.px(R,6,14,dict(r='#e63946',O='#fb8500',y='#ffd43b',a='#fff3a0'))
    part(G,fl)
I['sunglass']=(lambda G:(sunA(G),G.img())[1])(Grid(24,24,0,0))
if __name__=='__main__':
    im=Image.new('RGB',(6*250,300),'#f1e2c6')
    for n,(k,v) in enumerate(I.items()):
        t=v.resize((240,240),0);im.paste(t,(n*250+5,5),t)
        for q,z in enumerate((48,24,15)):
            t=v.resize((z,z),Image.LANCZOS if z<24 else 0);im.paste(t,(n*250+5+q*60,250),t)
    im.save('/tmp/w/icons.png')
