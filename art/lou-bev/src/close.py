"""the close-ups: Lou's flush and Bev's seed tray. 270x144, 12 spare cells every side"""
from ui import *
import os,json,math
import lou,bev
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../')
def icon(k):
    """a 24x24 icon of the game, out of icons24.js"""
    s=open(ROOT+'icons24.js',encoding='utf8').read();pal=dict(re.findall(r"(\w):'(#[0-9a-f]{6})'",re.search(r'PXP24=\{([^}]*)\}',s).group(1)))
    g=re.search(r'\b'+k+r':`\s*\n(.*?)`',s,re.S).group(1).strip().split('\n');a=Art(24,24)
    for y,r in enumerate(g):
        for x,c in enumerate(r[:24]):
            if c in pal: a.g[y,x]=pal[c]
    return a
T_=['#2c3c4c','#3c5464','#4e6c78']
def bowl(hit=2,ang=-62):
    """hit: how many pulls were good so far. ang: where the thing is on its way round, 0 is to the right"""
    a=Art(270,144);yy,xx=np.mgrid[0:144,0:270]
    # dunny floor: small old tiles, a few cracked
    a.g[:]=T_[0]
    for r in range(0,15):
        for c in range(-1,28): a.part(box(c*10+1+(0 if r%2 else 5),r*10+1,c*10+10+(0 if r%2 else 5),r*10+10),T_[1] if (r*3+c*5)%7 else T_[2],ol=None)
    a.part(box(0,0,270,43),'#170f28',[(box(0,36,270,43),'#21183a')],ol=None)
    # Lou, leaning over the back of it: her throat, her wide mouth
    a.zoom(1,32,-24);lou.body(a);lou.head(a,rot=-1,down=1);a.zoom()
    # her sleeve, down to the hand on the seat; the other one up to the chain
    s=a.part([(74,50),(62,52),(48,57),(36,66,1),(44,76,1),(60,72),(76,64)],lou.K[2],[([(74,48,1),(60,51),(46,57),(38,66,1),(30,62,1),(44,48,1)],lou.K[3]),([(78,58,1),(62,68),(44,74,1),(46,80,1),(80,76,1)],lou.K[1])])
    for x,y in((60,58),(50,65)): lou.daisy(a,x,y,s)
    s=a.part([(130,50),(140,50),(152,52),(164,46,1),(170,55,1),(158,64),(144,68),(132,64)],lou.K[1],[([(130,48,1),(142,49),(152,51),(163,45,1),(166,50,1),(152,57),(130,58,1)],lou.K[2])])
    for x,y in((144,57),(157,54)): lou.daisy(a,x,y,s)
    # the seat: old varnished timber, then the china
    cx,cy=98,95
    a.part(a.ell(cx,cy+3,86,44),'#1a1228',ol=None)
    s=a.part(a.ell(cx,cy,84,42),lou.B[2],[(a.ell(cx-3,cy-3,81,39),lou.B[3]),(a.ell(cx-1,cy-1,78,37.6),lou.B[2]),(a.ell(cx+4,cy+3,80,39)&~a.ell(cx,cy,78,37.6),lou.B[1])])
    for k,(r1,r2) in enumerate(((75,36.6),(71,34.4))):
        for t0,t1 in((200,250),(20,64),(110,150),(290,330)): a.line([(cx+math.cos(math.radians(t))*r1,cy+math.sin(math.radians(t))*r2) for t in range(t0+k*7,t1-k*5,6)],lou.B[1],on=s)
    for x in(70,126): a.part(box(x-5,53,x+5,59),'#8a94a8',[(box(x-5,53,x+5,55),'#d4dce4')])
    A=['#7c88ac','#b4c4dc','#dfeaf2','#ffffff']
    a.part(a.ell(cx,cy,66,31.4),A[1],[(a.ell(cx,cy+3.2,65,29.6),A[2]),(a.ell(cx,cy+5.6,62,26.8),A[3]),(a.ell(cx,cy+2.4,60.4,26.6),A[0])])
    # the water, going round
    U=['#123c6c','#1c62a0','#2f92cc','#6cc6e6','#c8f2fa'];w=a.ell(cx,cy+3,58,25)
    a.part(w,U[1],ol=U[0]);X=(xx+.5-cx)/58;Y=(yy+.5-cy-3)/25;R=np.sqrt(X*X+Y*Y);TH=np.arctan2(Y,X)
    q=(TH/(2*math.pi)*3+1.5*np.log(R+.08)*1.7)%1
    for lo,hi,c in((0,.34,U[2]),(.1,.2,U[3])): a.g[w&(q>lo)&(q<hi)&(R>.16)]=c
    a.g[w&(q>.13)&(q<.17)&(R>.3)&((xx//5+yy//3)%3!=0)]=U[4]
    a.part(a.ell(cx,cy+4,9.6,4.8),'#08142c',[(a.ell(cx,cy+5,7,3),'#02060f')],ol=U[0])
    # the good part of the ring: gold, where you want it to be
    ring=w&(R>.58)&(R<.97);d=np.degrees(TH);g0,g1=-38,16;z=ring&(d>g0)&(d<g1);e=grow(z)&~z
    a.g[z]='#c8860f';a.g[z&(q<.36)]='#f2bd2c';a.g[z&(q>.08)&(q<.22)]='#ffe680';a.g[z&(q>.13)&(q<.17)]='#fffbd8';a.g[z&grow(~z)]='#ffe680';a.g[e&w]='#0e2c54'
    # the curse, going round: its icon, half under, with its wake behind it
    px,py=cx+math.cos(math.radians(ang))*58*.72,cy+3+math.sin(math.radians(ang))*25*.72
    for k in range(3):
        for t in range(int(ang)-24-k*16,int(ang)-10-k*16,2):
            x=cx+math.cos(math.radians(t))*58*(.72+(k-1)*.1);y=cy+3+math.sin(math.radians(t))*25*(.72+(k-1)*.1);a.put(U[4],(int(x),int(y)))
    ic=icon('pest');over(a,ic,int(px-12),int(py-17))
    for t in range(-60,250,9):
        x,y=px+math.cos(math.radians(t))*12,py+5+math.sin(math.radians(t))*3.6
        if math.sin(math.radians(t))>-.2: a.put('#ffffff' if t%2 else U[4],(int(x),int(y)),(int(x+1),int(y)))
    # the hands: a bare one on the seat, four round toes
    a.zoom(1.3,8,-44);lou.near_hand(a);a.zoom()
    # the redback, on the rim where it lives
    a.zoom(1.4,-16,-34);lou.spider(a,36,112);a.zoom()
    # the chain, and the glove on its wooden pull
    x=190
    for y in range(-1,26,4): a.stamp_raw(x-1,y,[".ll.","l..d","l..d",".dd."] if (y//4)%2 else ["....",".ld.",".ld.","...."],{'l':'#d4dce4','d':'#8a94a8'})
    return a
def glove(a,x=190,y=22):
    """her glove round the handle of the chain, the arm coming from her side of it"""
    a.part([(x-4,y+4,1),(x-12,y+6),(x-26,y+21,1),(x-20,y+33,1),(x-8,y+26),(x+2,y+18,1)],lou.Y[2],[([(x-2,y+2,1),(x-14,y+5),(x-28,y+21,1),(x-24,y+26,1),(x-10,y+13)],lou.Y[3]),([(x+2,y+18,1),(x-8,y+22),(x-22,y+30,1),(x-18,y+36,1),(x+4,y+26,1)],lou.Y[1])])
    a.part([(x-29,y+20,1),(x-24,y+15,1),(x-15,y+33,1),(x-21,y+37,1)],lou.Y[3],[([(x-25,y+29,1),(x-17,y+26,1),(x-12,y+34,1),(x-21,y+39,1)],lou.Y[1])])
    a.part([(x-5,y-4,1),(x+5,y-4,1),(x+6,y+24,1),(x+3,y+28,1),(x-3,y+28,1),(x-6,y+24,1)],'#c8362e',[(box(x-7,y-5,x-2.6,y+30),'#ee7650'),(box(x+2.6,y-5,x+7,y+30),'#8a1a24')])
    a.part(box(x-3,y-7,x+3,y-3),'#8a94a8',[(box(x-3,y-7,x,y-3),'#d4dce4')])
    a.part([(x-2,y-3,1),(x-11,y-3),(x-16,y+3),(x-16,y+12),(x-12,y+20),(x-2,y+21,1)],lou.Y[2],[([(x-2,y-4,1),(x-12,y-4,1),(x-18,y+4),(x-17,y+14,1),(x-11,y+8)],lou.Y[3])])
    for k in range(4):
        y1=y+1+k*5.6;a.part(limb(a,x-10,y1,x+5,y1+1,2.9,2.9),lou.Y[2],[(limb(a,x-11,y1-1.5,x+4,y1-.5,1.1,1.1),lou.Y[3]),(limb(a,x-10,y1+2.2,x+6,y1+3.2,.8,.8),lou.Y[1])])
def loo(a,x,y,on):
    """a pull that was good: a full roll. One still to come: the bare tube"""
    W=lou.W
    if on:
        m=a.part([(x-7,y-4),(x-7,y+6,1),(x+7,y+6,1),(x+7,y-4,1),(x,y-2)],W[2],[(box(x-8,y-6,x-3,y+8),W[3]),(box(x+3,y-6,x+8,y+8),W[1])]);a.part(a.ell(x,y-4,7,2.9),W[3]);a.part(a.ell(x,y-4,2.4,1.1),lou.B[1])
    else:
        a.part([(x-3,y-4),(x-3,y+6,1),(x+3,y+6,1),(x+3,y-4,1)],'#a8845c',[(box(x-4,y-6,x-1,y+8),'#d0ac80'),(box(x+1.4,y-6,x+4,y+8),'#7c5c48')]);a.part(a.ell(x,y-4,3,1.4),'#4a3430',ol='#d0ac80')
def lou2(out):
    a=bowl();a.part(box(186,48,270,144),'#21183a',[(box(186,48,188,144),'#3a2c58')],ol=L);glove(a)
    for i in range(3): loo(a,202+i*20,66,i<1)
    speech(a,192,77,62,31);button(a,192,112,40,16);button(a,236,112,18,16,CREAM)
    return final(a,[(196,79,7.4,'#6b3fb0','Curse: Pest'),(196,87,7,'#2a1a3a','Pull when it is'),(196,95.4,7,'#2a1a3a','on the gold.'),(212,120,9,'#102a14','Pull','mm'),(245,120,7,'#3a2432','Leave','mm')],out+'/lou-2-flush.png')
# ---- Bev
WD=['#2a1820','#4a2c28','#74462f','#a06a40','#cc9860']
def foot(a,x,y,s=1):
    """three toes and the dagger: a cassowary's foot, gripping. x, y: where the toes come over the edge"""
    F_=['#2c2a34','#524e5c','#827c84','#b8b0ac'];X=lambda P:[(x+p[0]*s,y+p[1])+tuple(p[2:]) for p in P]
    g=a.part(X([(-9,-40,1),(5,-40,1),(8,-20),(14,-8),(10,2,1),(-12,2,1),(-15,-8),(-10,-20)]),F_[2],[(X([(-16,-42,1),(-5,-42,1),(-5,-20),(-9,2,1),(-18,2,1)]),F_[3] if s>0 else F_[1]),(X([(2,-42,1),(16,-42,1),(18,2,1),(7,2,1),(6,-16)]),F_[1] if s>0 else F_[3])])
    for yy in range(-38,-6,5): a.line(X([(-9,yy),(-1,yy+2.4),(8,yy)]),F_[0],on=g)
    for dx,l,c in((-12,15,0),(0,18,0),(12,13,0)):
        t=a.part(X([(dx*.8-4.4,-7),(dx*.9-5,2),(dx-4,l*.6),(dx,l*.75),(dx+4,l*.6),(dx*.9+5,2),(dx*.8+4.4,-7)]),F_[2],[(X([(dx-7,-9,1),(dx*.9-1.6,-9,1),(dx-1.6,l,1),(dx-7,l,1)]),F_[3]),(X([(dx*.9+2.4,-9,1),(dx+8,-9,1),(dx+8,l,1),(dx+2,l,1)]),F_[1])])
        for yy in(-3,1,5): a.line(X([(dx*.92-4,yy),(dx*.92,yy+1.4),(dx*.92+4,yy)]),F_[0],on=t)
        n=7 if dx!=12 else 15          # the inner toe carries the dagger
        a.part(X([(dx-3.2,l*.56,1),(dx,l*.5),(dx+3.2,l*.56,1),(dx+2.4,l*.56+n*.55),(dx-.4 if n<9 else dx-3,l*.56+n,1),(dx-2.6,l*.56+n*.5)]),'#2c2430',[(X([(dx-4,l*.4,1),(dx-.8,l*.4,1),(dx-1,l*.56+n,1),(dx-5,l*.56+n,1)]),'#8a7c88')])
GX=[18+i*47 for i in range(5)];GY=[50,82]
LV=[1,2,0,1,0,0,0,0,0,0];ADD=[0,2,1,0,0,0,0,0,0,0];ALL=6      # levels held, levels given so far, how many she left (a Rare)
def sign(a,x,y,plus,on=1):
    """a + or a - to tap, 14x12"""
    button(a,x,y,14,12,(GREEN if plus else ('#8a2a2a','#d8524a','#ff9478')) if on else GREY);c='#ffffff' if on else '#d8d4e0'
    a.g[y+5:y+7,x+4:x+10]=c
    if plus: a.g[y+3:y+9,x+6:x+8]=c
def tray():
    import places
    V=places.V;a=Art(270,144);a.g[:]=V[1];a.part([(120,-2,1),(214,-2,1),(224,60,1),(110,60,1)],V[2],ol=None);a.part([(146,-2,1),(196,-2,1),(204,60,1),(138,60,1)],V[3],ol=None)
    for x,y,r,d in((16,36,40,-80),(262,8,34,150),(132,52,30,-70)): places.fan(a,x,y,r,d,(V[2],V[3],V[1]))
    # Bev behind it, her bill over the edge
    a.zoom(1,14,-27);bev.coat(a);bev.neck(a);bev.pearls(a);bev.wattles(a);bev.head(a,rot=6);a.zoom()
    # the tray: old planks, ten pockets of dirt
    a.part([(13,41,1),(257,41,1),(260,146,1),(10,146,1)],WD[2],[(box(8,40,262,43.6),WD[4]),(box(8,43.6,14.6,148),WD[3]),(box(255,45.6,262,148),WD[1])])
    for i in range(10):
        x,y=GX[i%5],GY[i//5];g=ADD[i]
        a.part(box(x,y,x+45,y+30),'#3a2420',[(box(x,y,x+45,y+2),'#1e1214'),(box(x,y+27.6,x+45,y+30),'#54342a')],ol=WD[0])
        for k in range(9): a.put('#5c3c30',(x+3+(k*13+i*7)%40,y+3+(k*7+i*5)%24));a.put('#24161a',(x+4+(k*11+i*3)%38,y+4+(k*9+i*4)%23))
        sign(a,x+2,y+17,0,g>0);sign(a,x+29,y+17,1,sum(ADD)<ALL)
    a.line([(13,113.5),(257,113.5)],WD[0],smooth=False)
    foot(a,170,33,-1)
    return a
def fruit(im,l,cx,cy,d,k=6,m=12):
    """the game's own fruit, made smaller the way its menus do"""
    W_=[12,16,20,24,28,34,38,44,46,52,60];f=Image.open(ROOT+'fruits.png').convert('RGBA');o=sum(W_[:l]);f=f.crop((o,0,o+W_[l],W_[l]));n=int(d*k);f=f.resize((W_[l]*8,)*2,0).resize((n,n),Image.LANCZOS);im.paste(f,(int((cx-m)*k-n/2),int((cy-m)*k-n/2)),f)
def bev2(out):
    a=tray();left=ALL-sum(ADD)
    speech(a,194,15,62,20);speech(a,18,117,160,13);button(a,184,117,71,13,GREY if left else GREEN)
    T=[(225,25.6,10,'#2a1a3a','%d levels left'%left,'mm'),(22,119.6,7.4,'#b06a00','Gourd Vine'),(22+font(44).getlength('Gourd Vine ')/6,119.6,7.4,'#2a1a3a','was Rare. She left you 6 seed levels.'),(219.5,123.6,8.4,'#f4f0f8','Plant them','mm')]
    for i in range(10):
        x,y=GX[i%5],GY[i//5];g=ADD[i];T+=[(x+32,y+9.4,8,'#c6ee84' if g else '#fff3df','Lv %d'%(LV[i]+g),'mm')]
        if g: T.append((x+22.6,y+23,8,'#c6ee84','+%d'%g,'mm'))
    im=final(a,T,out+'/bev-2-seeds.png')
    for i in range(10): fruit(im,i+1,GX[i%5]+11,GY[i//5]+9,14)
    im.save(out+'/bev-2-seeds.png');return im
