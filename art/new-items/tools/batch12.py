"""Batch 12: Plus One, Primordial Soup, Suspension Bridge, Garden Party, Food Chain, House of Mirrors. Every frame is drawn whole from shapes, y down, foot row j=-1."""
from kit import *
from PIL import Image
P={};pi=math.pi;rad=math.radians
def add(id,part_,frames,loop=False,foot=None,fps=12):
    g=frames[0];F=[x.img() for x in frames]
    if g.oy==g.h and not foot:F=[floor(f) for f in F]
    P[id,part_]=dict(f=F,loop=loop,foot=foot or [g.ox,g.h-1],fps=fps)
def floor(f):
    """the dark line closes the bottom row"""
    w,h=f.size;px=f.load()
    for x in range(w):
        if px[x,h-1][3]:px[x,h-1]=(42,26,58,255)
    return f
B,W_,ST,RD,CR,OR,GR,TE,PL,BL,SN=(C[k] for k in('brass','wood','steel','red','cream','org','grn','teal','plum','blue','stone'))
CL=['#b3a6c0','#d6cce0','#f0e8f4','#ffffff'];GL=['#9fd8ea','#cdeffa','#eafaff','#ffffff'];IR=['#14101f','#2a2540','#454062','#6f6a92','#a8a4c8']
FG=['#0f5a3c','#1fa850','#5fe06a','#c8ff8a','#ffffff']
# ---------------------------------------------------------------- 12.1 plus one
def flame(G,x,y,k,big=0):
    """a candle flame on the wick at x,y"""
    h=[5,6,5,4][k%4]+big;l=[0,.8,0,-.8][k%4];w=1.5+big*.28
    part(G,lambda:poly(G,[(x-w,y-1.4),(x-w*.8,y-2.6),(x+l,y-h),(x+w*.8,y-2.6),(x+w,y-1.4),(x+.6,y),(x-.6,y)],lambda i,j,u,v:'#ffffff' if v>.72 and .25<u<.75 else '#fff3a0' if v>.45 and .2<u<.8 else B[3] if v>.25 else OR[2]))
def chair(G,x,s):
    """from the side, its back at x, its seat towards s"""
    a=lambda q,w:x+(q if s>0 else -q-w)
    part(G,lambda:rect(G,a(7,2),-10,2,10,lambda i,j,w,h:W_[3] if i==0 else W_[1]))
    part(G,lambda:rect(G,a(0,2),-25,2,25,lambda i,j,w,h:W_[4] if j==0 else W_[3] if i==0 else W_[1]))
    part(G,lambda:rect(G,a(0,9),-12,9,2,lambda i,j,w,h:(RD[3] if i<5 else RD[2]) if j==0 else RD[1]))
def glass(G,x,y,a=0):
    """a wine glass, its foot at x,y, leaning a degrees"""
    R=['gwgc','grrc','hrrR','.rR.','.gc.','.g..','.g..','gwgc'];pal=dict(w='#ffffff',g=GL[1],c=GL[0],r=RD[2],R=RD[1],h=RD[3])
    def f(u,v):
        q,z=math.floor(u+2),math.floor(v+8)
        return pal.get(R[z][q]) if 0<=q<4 and 0<=z<8 else None
    part(G,lambda:turned(G,x,y,rad(a),(-2,-8,2,0),f))
def table(k=0,big=0,gl=((-2,-14,0),(4,-14,0)),sp=-1):
    G=Grid(54,44)
    chair(G,-23,1);chair(G,25,-1)
    # the guest: a small suitcase with a hat on
    part(G,lambda:rect(G,-20,-20,10,8,lambda i,j,w,h:W_[1] if i in(2,7) else W_[4] if j==0 else W_[3] if i<5 and j<6 else W_[2]))
    for q in(-18,-13):G.put(q,-17,B[3]);G.put(q,-16,B[2])
    part(G,lambda:rect(G,-18,-25,7,4,lambda i,j,w,h:RD[2] if j==3 and i<4 else RD[1] if j==3 else None if j==0 and i in(0,6) else PL[3] if i<2 else PL[2] if i<5 else PL[1]))
    part(G,lambda:rect(G,-20,-21,11,1,lambda i,j,w,h:PL[3] if i<6 else PL[2]))
    # the table and its cloth
    part(G,lambda:rect(G,-1,-7,3,6,lambda i,j,w,h:W_[3] if i==0 else W_[2] if i==1 else W_[1]))
    part(G,lambda:poly(G,[(-5,0),(-3,-2),(4,-2),(6,0)],lambda i,j,u,v:W_[3] if i<1 else W_[1]))
    def dr():
        for i in range(-11,12):
            e=-5+[0,0,1,2,2,1][(i+12)%6]-(1 if abs(i)>9 else 0)
            for j in range(-14,e):G.put(i,j,CL[0] if (i+12)%6==0 and j>-12 else CL[3] if i<-3 and (i+12)%6<4 else CL[1] if i>6 or (i+12)%6==5 else CL[2])
    part(G,dr)
    part(G,lambda:ell(G,.5,-14,11.6,2.2,lambda i,j,u,v,w:CL[3] if u+v<.5 else CL[2]))
    part(G,lambda:rect(G,-9,-16,5,1,lambda i,j,w,h:B[3] if i<3 else B[2]));part(G,lambda:rect(G,-8,-22,3,6,lambda i,j,w,h:'#ffffff' if i==0 else CR[2] if i==1 else CR[1]))
    flame(G,-6.5,-22,k,big)
    if big>1:
        for q in range(4):
            a=rad(-150+q*40+k*12);G.put(-6.5+math.cos(a)*(5+big*.4),-27+math.sin(a)*(5+big*.5),B[3] if q%2 else '#fff3a0')
    for x,y,a in gl:glass(G,x,y,a)
    if sp>=0:
        for q in range(5):
            a=rad(-170+q*40);r=3+sp*2;G.put(1+math.cos(a)*r,-27+math.sin(a)*r,'#ffffff' if q%2 else B[3])
    return G
L0=((-1.5,-14,0),(4.5,-14,0))
def at(y,d,a):return((-.5+d,-14-y,a),(5.5-d,-14-y,-a))
add('plus1','rest',[table(k,0,L0) for k in range(4)],True,fps=6)
add('plus1','act',[table(k%4,b,g,s) for k,(b,g,s) in enumerate([(0,L0,-1),(1,at(3,0,0),-1),(3,at(6,-.5,-8),-1),(4,at(8,0,4),-1),(5,at(8,-.8,14),0),(5,at(8,-.8,14),1),(4,at(8,-.5,8),2),(3,at(7,0,4),-1),(2,at(4,0,0),-1),(1,at(1,0,0),-1),(1,L0,-1),(0,L0,-1)])]);P['plus1','act']['f'][-1]=P['plus1','rest']['f'][0]
# the stack stands on the empty chair's side of the table
def plates(n):
    G=Grid(54,44)
    for q in range(n):
        y=-14-q*2;part(G,lambda:rect(G,7,y-1,6,1,lambda i,j,w,h:'#ffffff' if i<3 else CL[2] if i<5 else CL[1]))
    return G
add('plus1','plates',[plates(n) for n in range(1,6)])
# ---------------------------------------------------------------- 12.2 primordial soup
LG=['#010101','#020202','#030303','#040404','#050505'];RG_=['#010111','#020212','#030313','#040414','#050515']
def sc(i,v):return (LG if i<0 else RG_)[max(0,min(4,int(v*5)))]
def split(G):
    """three layers from one picture: the pot, the left half of the soup in grey, the right half in grey"""
    O=[Grid(G.w,G.h,G.ox,G.oy) for _ in range(3)]
    for q,v in G.c.items():
        if v in LG:O[1].c[q]=GREY[LG.index(v)];O[0].c[q]=IR[0]
        elif v in RG_:O[2].c[q]=GREY[RG_.index(v)];O[0].c[q]=IR[0]
        else:O[0].c[q]=v
    return O
def pot(k,bub=(),big=None,mound=0,drops=(),shake=0,ring=0):
    G=Grid(48,46);x0=shake
    # the far flames, legs, pot
    def fl(x,h,w,n):
        l=[0,1.2,0,-1.2][(k+n)%4];h=h+[0,1,2,1][(k+n*2)%4]
        part(G,lambda:poly(G,[(x-w,0),(x-w-.4,-h*.35),(x-w*.3+l,-h*.7),(x+l*1.3,-h),(x+w*.6+l*.5,-h*.6),(x+w+.4,-h*.3),(x+w,0)],lambda i,j,u,v:FG[3] if v>.62 and abs(u-.5)<.28 else FG[2] if v>.38 else FG[1]))
    for n,(x,h,w) in enumerate(((-14,12,2.8),(14,13,2.8))):fl(x,h,w,n)
    for x,d in((-10,-1.5),(0,0),(10,1.5)):part(G,lambda:cap(G,x+x0,-10,1.8,x+d,-1,1.3,lambda i,j,s,n,q:IR[3] if n>.2 and d<=0 or n>.5 else IR[1]))
    for s in(-1,1):part(G,lambda:[ell(G,s*16+x0,-20,2.6,3,lambda i,j,u,v,w:None if u*u+v*v<.3 else IR[3] if s<0 else IR[2])])
    def body():
        for j in range(-27,-8):
            h=15.6*math.sqrt(max(0,1-((j+.5+18.5)/10.6)**2));h=max(h,12.6) if j<-23 else h
            for i in range(-17,18):
                if abs(i+.5)<=h:
                    u=(i+.5)/15.6;v=(j+18)/10;q=-.62*u-.5*v;c=IR[4] if (u+.5)**2*5+(v+.35)**2*5<.3 else IR[3] if q>.42 else IR[2] if q>.0 else IR[1]
                    if v>.45 and abs(u)<.75:c=FG[0] if q<.05 else IR[2]
                    G.put(i+x0,j,c)
    part(G,body)
    for n,(x,h,w) in enumerate(((-5,9,2.5),(5,8,2.5))):fl(x,h,w,n+1)
    part(G,lambda:ell(G,x0,-27,14.8,4,lambda i,j,u,v,w:IR[4] if u<-.2 and v<.4 else IR[3] if u<.5 else IR[2]))
    def soup(i,j,u,v,w):
        q=math.sin(i*.9+j*2+k*pi/3);r=abs(math.hypot(u,v)-ring*.28) if ring else 9
        return sc(i-x0,.99 if r<.12 else .86 if v<-.35 else .7 if q>.45 else .52)
    part(G,lambda:ell(G,x0,-27,12.4,2.7,soup))
    if mound:part(G,lambda:[G.put(i+x0,j,sc(i,.95 if j==-27-int(h) else .75)) for i in range(-7,7) for h in [mound*math.cos((i+.5)/7*pi/2)] for j in range(-27-int(h),-25)])
    for x,y,r in bub:part(G,lambda:ell(G,x+x0,y-3,r,r,lambda i,j,u,v,w:sc(x,.99 if u+v<-.3 or r<1.5 else .72)),ol=OUT if r>=1.5 else None)
    # where the front of the rim stands before the soup
    if big:
        x,y,r,pop=big
        if not pop:
            part(G,lambda:ell(G,x,y,r,r,lambda i,j,u,v,w:sc(i,.99 if (u+.45)**2+(v+.5)**2<.05 or w<.42 and u+v<0 else .84 if w<.45 else .5)))
        else:
            for a in range(0,360,30):
                q=rad(a+15);c,s=math.cos(q),math.sin(q);R=r+1+pop*2
                if y+s*R>-38 and y+s*R<-26 and (pop<2 or a%60==0):part(G,lambda:rect(G,round(x+c*R),round(y+s*R),2,2 if pop<2 else 1,lambda i,j,w,h:sc(c,.99 if i+j==0 else .7)))
    for x,y in drops:
        if y<-26:part(G,lambda:G.px(['ab','bb'],round(x),round(y),dict(a=sc(x,.99),b=sc(x,.7))))
    return G
def layers(name,F,loop,fps):
    S=[split(g) for g in F]
    for q,nm in enumerate(('','l','r')):add('soup',name+nm,[s[q] for s in S],loop,fps=fps)
BB=[((-6,-25,1.6),(5,-24,1)),((-6,-25.4,2.2),(5,-24.4,1.6)),((-6,-25,1.2),(5,-25,2.2),(0,-23.6,1)),((5,-24.4,1.4),(0,-24,1.7),(9,-24,1)),((0,-24.5,2.2),(9,-24.2,1.6),(-8,-23.8,1)),((0,-24,1.2),(-7,-24.4,1.4),(9,-24,1))]
layers('rest',[pot(k,BB[k]) for k in range(6)],True,8)
BIG=[None,None,None,(0,-28,4.6,0),(0,-29.6,5.8,0),(.5,-31,6.8,0),(-.5,-31.4,7.2,0),(0,-31.6,7.4,0),(0,-32,6,1),(0,-32,6,2)]
def dr(t):return [(s*(3+q*2.4+t*(1+q*.35)),-35-q*1.5+[ -1,1,4,8][t]+q) for q in range(3) for s in(-1,1)]
ACT=[dict(bub=BB[0]),dict(mound=2,shake=-1),dict(mound=5,shake=1),dict(big=BIG[3],shake=-1),dict(big=BIG[4]),dict(big=BIG[5]),dict(big=BIG[6]),dict(big=BIG[7]),dict(big=BIG[8]),dict(big=BIG[9],drops=dr(0)),dict(drops=dr(2),ring=1),dict(drops=dr(3)[:4],ring=2,mound=1),dict(ring=3,bub=BB[5]),dict(bub=BB[0])]
layers('act',[pot(k if k<13 else 0,**a) for k,a in enumerate(ACT)],False,12)
SHP=dict(tail=['ww.......','wwsww....','.wwswww..','..wwwsww.','....wwsw.','.....www.','.ww...ww.','.w...ww..','..wwww...'],
 wing=['www......','wwwww....','wwwwwww..','wswwwwww.','.wswswwww','..wswswsw','...w.wsws','......w.w'],
 horn=['.......w.','......ww.','.....wws.','....wsw..','...wwws..','..wsww...','.wwwws...','wwsww....','.www.....'],
 leaf=['......ww.','...wwwwww','..wwwwsww','.wwwwswww','.wwwswww.','.wwswww..','..swww...','.w.......'])
def shape(n,t):
    G=Grid(48,46)
    b=BIG[t] if t<10 else None
    if b and t<8:
        R=SHP[n];x,y,r,_=b;w,h=len(R[0]),len(R)
        if t==3:return G
        off=[0,1,0,-1][t%4]
        part(G,lambda:G.px(R,round(x-w/2)+off,round(y-h/2)+(0 if t>4 else 1),dict(zip('ws',dict(tail=('#fb8500','#8a2f10'),wing=('#ffffff','#a78fb0'),horn=('#ffe08a','#b07a48'),leaf=(GR[4],GR[2]))[n]))))
    return G
for n in SHP:add('soup',n,[shape(n,t) for t in range(14)])
# ---------------------------------------------------------------- 12.3 suspension bridge
TW=['#6a1236','#a3202c','#e63946','#ff7a55','#ffc9a8'];TW=ST
def bridge(sp=(8,8),am=0,ph=0,sw=0,sparks=-1,lift=0):
    """sp how long each spring is, am and ph the wave on the deck, sw how the cable sways, lift how far the whole deck is thrown up"""
    G=Grid(68,44);X=17
    dy=lambda x:-13-lift*max(0,1-(abs(x)/30)**4)-am*math.sin((x+32)/64*pi*3-ph)*(1-(abs(x)/32)**3)
    for s in(-1,1):
        part(G,lambda:rect(G,s*29-3,-11,6,11,lambda i,j,w,h:SN[3] if i<2 and j%4 else SN[1] if j%4==0 or i==w-1 else SN[2]))
    top=[-sp[0]-27,-sp[1]-27]
    # springs under the towers
    for n,x in enumerate((-X,X)):
        h=sp[n];part(G,lambda:rect(G,x-4,-2,9,2,lambda i,j,w,h_:IR[3] if i<4 and j==0 else IR[2]))
        c=4
        for q in range(c):
            y=-2-(h-3)*(q+.5)/c
            part(G,lambda:line(G,x-3,y+.6,x+3,y-.6,lambda i,j,k:'#ffffff' if k<2 else ST[3] if k<5 else ST[2]))
    # towers: two legs, two cross bars
    for n,x in enumerate((-X,X)):
        b=-sp[n]
        part(G,lambda:rect(G,x-3,b-1,7,2,lambda i,j,w,h:RD[3] if j==0 and i<4 else RD[1]))
        for a in(-2,2):part(G,lambda:rect(G,x+a-(0 if a<0 else 0),b-26,1 if a else 2,25,lambda i,j,w,h:RD[3] if a<0 else RD[2]))
        part(G,lambda:rect(G,x-1,b-24,3,23,lambda i,j,w,h:(RD[2] if i<2 else RD[1]) if (j%8 in(0,1)) else None))
    # the cable
    def cy(x):
        if x<-X:t=(x+32)/(32-X);return dy(-32)+1+(top[0]-dy(-32)-1)*t**1.5
        if x>X:t=(32-x)/(32-X);return dy(32)+1+(top[1]-dy(32)-1)*t**1.5
        t=(x+X)/(2*X);return top[0]*(1-t)+top[1]*t+(12.5+sw*.8)*4*t*(1-t)+sw*1.1*math.sin(t*2*pi)
    for x in range(-28,29,4):
        if abs(abs(x)-X)>2:
            for j in range(math.ceil(cy(x+.5)),math.floor(dy(x))):
                if not G.get(x,j):G.put(x,j,OUT)
    Q=[(x,cy(x+.5)) for x in range(-32,32)]
    part(G,lambda:[line(G,a,b,c,d,lambda i,j,k:('#ffffff' if (i+j)%4==0 else ST[3]) if i<2 else ST[3] if (i+j)%4==0 else ST[2]) for (a,b),(c,d) in zip(Q,Q[1:])])
    for n,x in enumerate((-X,X)):part(G,lambda:rect(G,x-3,-sp[n]-27,7,2,lambda i,j,w,h:RD[4] if j==0 and i<3 else RD[3] if i<4 else RD[2]))
    # the shoe hangs by its laces
    sx=6;y=cy(sx);o=round(sw*.9)
    part(G,lambda:line(G,sx+1,y+1,sx+1+o,y+4,CR[2]))
    part(G,lambda:G.px(['.rrR....','.rrR....','.rrrwr..','rrrrrwRR','wwwwwwww'],sx-2+o,round(y)+4,dict(r=RD[2],R=RD[1],w='#ffffff')))
    # the deck
    def deck():
        for i in range(-32,32):
            y=round(dy(i+.5))
            for j in range(3):G.put(i,y+j,OUT if (i+32)%5==4 and j<2 else [W_[4],W_[3],W_[1]][j] if i<4 else [W_[3],W_[2],W_[1]][j])
    part(G,deck)
    if sparks>=0:
        for s in(-1,1):
            for q in range(2):
                x=s*(2+sparks*4.2-q*6)
                if 0<=s*x<31:
                    yy=cy(x);part(G,lambda:G.px(['.y.','ywy','.y.'] if q==0 else ['y'],round(x)-(1 if q==0 else 0),round(yy)-(2 if q==0 else 1),dict(y=B[3],w='#ffffff')))
    return G
add('suspen','rest',[bridge(sw=[0,1,0,-1][k]) for k in range(4)],True,fps=5)
SA=[((8,8),0,0,0,-1,0),((6,6),0,0,0,-1,-1),((4,4),0,0,1,-1,-2),((4,4),0,0,1,-1,-2),((9,9),1,0,-1,0,1),((11,11),1.5,.8,-2,1,3),((12,12),2,1.6,-2,2,4),((11,11),2,2.4,-1,3,3),((8,9),2,3.2,1,4,1),((5,5),2,4,2,5,-1),((6,6),1.6,4.8,1,6,0),((9,9),1.3,5.6,-1,7,1),((9,9),1,6.4,-1,-1,0),((7,7),.7,7.2,1,-1,0),((8,8),.5,8,0,-1,0),((8,8),0,0,0,-1,0)]
add('suspen','act',[bridge(*a) for a in SA])
# ---------------------------------------------------------------- 12.4 garden party
FC=[(RD[2],RD[1]),('#ffd43b','#e09600'),(BL[3],BL[2]),('#ffffff','#cfc0d8'),(GR[3],GR[2])]
def gin(i,j):return [['#ffffff','#ffb3bd'],['#ffb3bd',RD[2]]][(i//2)%2][(j//2)%2]
def party(k,op=0,lamp=0,amp=1):
    """op how far the curtain is open 0..1, lamp how many lamps burn 0..5"""
    G=Grid(70,44);S=-8
    for x in(-31,30):
        part(G,lambda:rect(G,x,-34,2,34,lambda i,j,w,h:(CL[3] if i==0 else CL[2]) if (j//4)%2 else (GR[3] if i==0 else GR[2])))
        part(G,lambda:ell(G,x+1,-36,1.8,1.8,lambda i,j,u,v,w:B[3] if u+v<.2 else B[2]))
    # the stage
    part(G,lambda:rect(G,S-15,-21,30,16,lambda i,j,w,h:W_[3] if i<2 else W_[2] if i<w-2 else W_[1]))
    def back(i,j,w,h):
        if op<=0:return PL[0]
        if j>h-4:return W_[3] if (i+j)%5 else W_[2]
        d=abs(i+.5-w/2);return '#ffe08a' if lamp and d<2.5+j*.35 else PL[2] if lamp else PL[1]
    part(G,lambda:rect(G,S-12,-18,24,12,back))
    if op>.6:part(G,lambda:G.px(['...y...','..yyo..','yyyyooo','.yyooo.','.yy.oo.','.y...o.'],S-3,-15,dict(y=B[3],o=B[2])))
    def cur(s):
        w=12-round(op*8)
        for q in range(w):
            i=(-12+q) if s<0 else (11-q);f=(q+(1 if op>.5 else 0))%3
            e=-6-(1 if op>.3 and q>w-3 else 0)
            for j in range(-18,e):
                if op>.5 and j==-11:c=B[3]
                else:c=[RD[1],RD[2],RD[3]][f] if s<0 else [RD[0],RD[2],RD[1]][f]
                G.put(S+i,j,c)
    part(G,lambda:cur(-1));part(G,lambda:cur(1))
    # its roof with lamps
    def roof():
        for i in range(-17,17):
            e=[0,1,1,0][(i+17)%4]
            for j in range(-23,-17+e):G.put(S+i,j,(B[3] if i<2 else B[2]) if j==-23 or j==-18+e else PL[3] if i<-9 else PL[2] if i<9 else PL[1])
    part(G,roof)
    for n in range(5):
        x=S-13+n*6;on=n in((2,),(1,2,3),(0,1,2,3,4))[min(2,lamp-1)] if lamp else 0
        part(G,lambda:rect(G,x,-21,2,2,lambda i,j,w,h:('#ffffff' if i+j==0 else '#fff3a0') if on else ('#857a86' if i+j==0 else '#5a4f5e')))
    # the cloth, its hem hangs over the rim
    def cloth():
        for i in range(-28,29):
            for j in range(-6,-1+[0,1,1,0][(i+28)%4]):G.put(i,j,gin(i+28,j+6))
    part(G,cloth)
    # the basket
    x=17
    part(G,lambda:[ell(G,x,-14,6,6,lambda i,j,u,v,w:None if u*u+v*v<.52 or v>.4 else W_[4] if u<0 else W_[2])])
    for a,r,R in((x-3.4,2.6,RD),(x+.6,2.9,GR),(x+4,2.3,OR)):part(G,lambda:ell(G,a,-13.4,r,r,lambda i,j,u,v,w:R[3] if u+v<-.3 else R[2] if u+v<.6 else R[1]))
    part(G,lambda:poly(G,[(x-7.5,-12),(x+7.5,-12),(x+6,-4),(x-6,-4)],lambda i,j,u,v:(W_[4] if (i+j//2)%3 else W_[2]) if i<x-1 else (W_[3] if (i+j//2)%3 else W_[1])))
    part(G,lambda:rect(G,x-8,-13,16,2,lambda i,j,w,h:W_[4] if i<7 and j==0 else W_[3] if j==0 else W_[2]))
    # the flags on a line
    ry=lambda i:-34+2.6*(1-(i/30)**2)
    for i in range(-29,30):line(G,i,ry(i),i+1,ry(i+1),OUT)
    for n in range(8):
        cx=-26.2+n*7.5;l=[0,1,0,-1][(k+n)%4]*amp;y=round(ry(cx))+1;a,b=FC[n%5]
        part(G,lambda:poly(G,[(cx-2.6,y),(cx+2.6,y),(cx+l,y+5)],lambda i,j,u,v:a if i+.5<cx+.6+l*v else b))
    return G
add('gparty','rest',[party(k) for k in range(4)],True,fps=6)
OP=[0,0,.15,.4,.75,1,1,1,1,1,1,.8,.5,.2,0,0];LA=[0,0,0,1,2,3,3,2,3,3,3,2,1,0,0,0]
add('gparty','act',[party(k if k<15 else 0,o,l,1.6 if 2<k<12 else 1) for k,(o,l) in enumerate(zip(OP,LA))])
G=Grid(16,8)
for i in range(-8,8):
    for j in range(-8,0):
        e=[1,0,0,1][(i+8)%4]
        if j>=-8+e+1:G.put(i,j,gin(i+8,j+8))
        elif j>=-8+e:G.put(i,j,OUT)
add('gparty','edge',[G])
# ---------------------------------------------------------------- 12.5 food chain
BW=[(-24,5,3,BL),(-15.5,7,4,GR),(-5,9,6,OR),(8,11,8,PL),(23,13,10,RD)]
def bowl(G,n,full,y=0,lump=0):
    cx,w,h,R=BW[n];x0=round(cx-w/2)
    if full:
        r=w/2-.6
        def food():
            for i in range(x0+1,x0+w-1):
                t=(i+.5-cx)/r;e=(h*.45+lump)*math.sqrt(max(0,1-t*t))
                for j in range(math.floor(-h-e+.5),-h+1):G.put(i,y+j,[W_[3],W_[2],OR[2],W_[4]][int(hs(i//2+n*7,(j-y if 0 else j)//2)*4)])
        part(G,food)
    else:part(G,lambda:[rect(G,x0,y-h-1,w,1,lambda i,j,w_,h_:R[2] if i in(0,w_-1) else R[0]),rect(G,x0+1,y-h-2,w-2,1,R[2])])
    part(G,lambda:poly(G,[(x0+.4,y-h+1),(x0+w-.4,y-h+1),(x0+w+.8+h*.14,y),(x0-.8-h*.14,y)],lambda i,j,u,v:R[3] if u<.22 else R[2] if u<.72 else R[1]))
    part(G,lambda:rect(G,x0-1,y-h,w+2,1,lambda i,j,w_,h_:R[4] if i<w_*.4 else R[3] if i<w_*.75 else R[2]))
    if n==4:
        for q in(-3,0,3):[line(G,cx+q+2,y-h+3,cx+q-1,y-3,OUT),line(G,cx+q+2,y-h+4,cx+q,y-4,OUT)]
def dbell(G,x,y,a,cl=0):
    """the bell hangs from x,y, turned a degrees"""
    A=rad(a)
    c=T([(cl,12.6)],A,x,y)[0];part(G,lambda:ell(G,c[0],c[1],1.8,1.8,lambda i,j,u,v,w:ST[3] if u+v<0 else ST[1]))
    def f(u,v):
        h=2.2 if v<1 else 3.6 if v<2 else 4.4+.02*(v-2)**2.2 if v<9 else 7
        if v<0 or v>=11.5 or abs(u)>h:return None
        if 7.5<=v<8.5:return B[1] if u>-h*.5 else B[2]
        q=u/h-.05*(v<2);return '#fff3a0' if -.72<q<-.3 else B[3] if q<.15 else B[2] if q<.66 else B[1]
    part(G,lambda:turned(G,x,y,A,(-8,0,8,12),f))
def row(full,a=0,cl=0,hop=(0,)*5,lump=(0,)*5,bits=-1,waves=0):
    G=Grid(72,44);X=-32
    part(G,lambda:rect(G,X,-33,3,33,lambda i,j,w,h:W_[4] if i==0 else W_[3] if i==1 else W_[1]));part(G,lambda:rect(G,X-1,-3,5,3,lambda i,j,w,h:W_[3] if i<3 and j==0 else W_[1]))
    part(G,lambda:cap(G,X+3,-22,.8,X+11,-30,.8,lambda *a:IR[3]))
    part(G,lambda:rect(G,X-1,-33,33,2,lambda i,j,w,h:IR[4] if j==0 and i<14 else IR[3] if j==0 else IR[2]))
    part(G,lambda:ell(G,X+33,-31.5,1.9,1.9,lambda i,j,u,v,w:IR[4] if u+v<0 else IR[2]))
    bx=-4;part(G,lambda:rect(G,bx-1,-31,2,3,lambda i,j,w,h:ST[3] if i==0 else ST[1]))
    dbell(G,bx,-29,a,cl)
    for s in(-1,1):
        for w in range(waves):
            x=bx+s*(10+w*3);part(G,lambda:[G.put(x+(s*-1 if abs(j)>1+w else 0),-22+j,B[3]) for j in range(-2-w,3+w)])
    for n in range(5):
        bowl(G,n,n<full,-hop[n],lump[n])
    if bits>=0:
        cx,w,h,R=BW[full-1]
        for q in range(5):
            a_=rad(-160+q*35);r=3+bits*2.2;x=cx+math.cos(a_)*r;y=-h-5+math.sin(a_)*r+bits*bits*.7
            if y>-39:part(G,lambda:rect(G,round(x),round(y),2,1,lambda i,j,w,h:W_[3] if i==0 else OR[1]))
    return G
add('fchain','bowls',[row(n) for n in range(6)])
SW=[0,-8,-20,14,24,-18,-22,14,16,-9,-8,4,2,0];CLP=[0,2,3,-3,-3,3,3,-2,-2,1,1,0,0,0];WV=[0,0,0,1,2,0,1,2,0,1,0,0,0,0]
def rowact(n,t):
    f=n if t>=7 else n-1
    hop=[0]*5
    if 7<=t<12:hop=[max(0,[2,3,2,0,1][(t-7)]-(1 if abs(q-n+1)>1 else 0)) for q in range(5)]
    if t in(5,6):hop[n-1]=0
    l=[0]*5
    if t in(7,8):l[n-1]=2 if t==7 else 1
    return row(f,SW[t],CLP[t],hop,l,t-7 if 7<=t<11 else -1,WV[t])
for n in range(1,6):add('fchain','act%d'%n,[rowact(n,t) for t in range(14)])
# ---------------------------------------------------------------- 12.6 house of mirrors
def M_tall(i,j):return abs((i+.5+21.5)/4)**4+abs((j+.5+21)/11.6)**3<=1
def M_wide(i,j):return abs((i+.5)/9.6)**3+abs((j+.5+17)/6.6)**3<=1
def M_wavy(i,j):
    v=(j+.5+20)/10.8;return abs(v)<=1 and abs(i+.5-22)<=(4.6+1.5*math.cos(v*pi*2))*(1-abs(v)**7)**.5
MI=[M_tall,M_wide,M_wavy]
GLS=[{(i,j) for i in range(-34,34) for j in range(-42,0) if m(i,j)} for m in MI]
def ringc(S,d):
    """the cells up to d from the glass"""
    o=set()
    for i,j in S:
        for a in range(-d,d+1):
            for b in range(-d,d+1):
                if a*a+b*b<=d*d+1:o.add((i+a,j+b))
    return o-S
RING=[ringc(S,3) for S in GLS];LINE=[ringc(S,1) for S in GLS]
def bulbs(n):
    """places for the bulbs, two by two cells, in order round the frame"""
    S=RING[n]-LINE[n];cx=sum(i for i,j in S)/len(S);cy=sum(j for i,j in S)/len(S);ry=(max(j for i,j in S)-min(j for i,j in S))/(max(i for i,j in S)-min(i for i,j in S))
    L=sorted([p for p in S if {(p[0]+1,p[1]),(p[0],p[1]+1),(p[0]+1,p[1]+1)}<=S],key=lambda p:math.atan2((p[1]-cy)/ry,p[0]-cx));o=[]
    for p in L:
        if all(math.hypot(p[0]-q[0],p[1]-q[1])>=4.4 for q in o):o.append(p)
    return o[:len(o)//2*2]
BU=[bulbs(n) for n in range(3)]
def mirrors(k,sweep=None,sq=-1,allon=0):
    G=Grid(70,46)
    part(G,lambda:rect(G,-32,-3,64,3,lambda i,j,w,h:(RD[3] if i<20 else RD[2]) if (i//4)%2 else (B[3] if i<36 else B[2])))
    part(G,lambda:rect(G,-31,-5,62,2,lambda i,j,w,h:(W_[4] if i<30 else W_[3]) if j==0 else W_[2]))
    for x,y in((-21.5,-36),(0,-27),(22,-34)):part(G,lambda:[ell(G,x,y,3,2.6,lambda i,j,u,v,w:B[4] if u+v<-.7 else B[3] if u+v<.2 else B[2]),ell(G,x,y-.2,1,1,RD[2])])
    for n in range(3):
        xs=[i for i,j in RING[n]];c=sum(xs)/len(xs);ys=[j for i,j in RING[n]];m=sum(ys)/len(ys);w=(max(xs)-min(xs))/2;h=(max(ys)-min(ys))/2
        part(G,lambda:[G.put(i,j,B[3] if (i-c)/w*.6+(j-m)/h*.8<-.25 else B[2] if (i-c)/w*.6+(j-m)/h*.8<.45 else B[1]) for i,j in RING[n]])
        # the glass is open, and the line round it goes on the frame's side
        for i,j in GLS[n]:
            q=(i+G.ox,j+G.oy)
            if q in G.c:del G.c[q];G.id.pop(q,None)
        for i,j in LINE[n]:G.put(i,j,OUT)
        for m_,(i,j) in enumerate(BU[n]):
            on=allon or (m_+k)%2==0
            G.px(['ab','bb'],i,j,dict(a='#ffffff' if on else RD[2],b='#fff3a0' if on else RD[1]))
        if sweep is not None:
            for i,j in GLS[n]:
                d=i+j*.5+11-sweep
                if 0<=d<4 or 6<=d<7.5:G.put(i,j,'#ffffff' if d<2.5 else GL[2])
    if sq>=0:
        for q in range(9):
            a=rad(-175+q*21);r=[9,13,11,12,10,13,11,12,9][q]+sq*3.2;X=[-22,-16,-10,-5,0,6,12,18,22][q];x=X+math.cos(a)*(r-8);y=-25+math.sin(a)*(r-6)+sq*sq*.25
            if -38<y and abs(x)<31:a,b=(('#4cc9f0','#1f7fb0'),('#ff8fb3','#e0507f'),('#ffd43b','#e09600'))[q%3];n_=3 if sq<4 else 2;rect(G,round(x),round(y),n_,n_,lambda i,j,w,h:'#ffffff' if i+j==0 else a if i+j<3 else b)
    return G
add('hmirror','rest',[mirrors(k) for k in range(4)],True,fps=6)
add('hmirror','act',[mirrors(t,None if t<2 or t>10 else -36+(t-2)*9,t-5 if 5<=t<11 else -1,t in(6,8)) for t in range(13)]+[mirrors(0)])
G=Grid(70,46)
for S in GLS:
    ys=[j for i,j in S];a,b=min(ys),max(ys)
    for i,j in S:G.put(i,j,GL[1] if (i+j)%11 in(0,1,3) else GL[0] if j>a+(b-a)*.7 else '#b6e4f2')
add('hmirror','glass',[G])
