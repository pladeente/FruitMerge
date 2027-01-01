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
    a.zoom(1.5,-2,-65);lou.body(a);lou.head(a,rot=1,down=1);a.zoom()
    # her sleeves: one to the hand on the seat, one up to the chain
    s=a.part([(60,46),(46,46),(32,53),(22,64,1),(34,74,1),(50,68),(66,60)],lou.K[2],[([(62,44,1),(44,45),(30,53),(24,64,1),(16,60,1),(30,44,1)],lou.K[3]),([(66,54,1),(50,64),(34,72,1),(36,78,1),(70,70,1)],lou.K[1])])
    for x,y in((46,53),(35,62)): lou.daisy(a,x,y,s)
    a.line([(52,58),(44,62)],lou.K[1],on=s)
    s=a.part([(134,46),(146,46),(156,47),(166,42,1),(172,51,1),(161,61),(146,67),(132,62)],lou.K[1],[([(132,44,1),(146,45),(155,46),(165,41,1),(168,46,1),(154,54),(132,56,1)],lou.K[2])])
    for x,y in((147,54),(159,50)): lou.daisy(a,x,y,s)
    a.line([(150,60),(158,56)],lou.K[0],on=s)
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
    a.zoom(1.6,3,-86);lou.near_hand(a);a.zoom()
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
def frame(a):
    """the gold edge every one of their screens has"""
    for d,c in((0,bev.G[1]),(1,bev.G[2]),(2,L)):
        a.g[12+d,12+d:258-d]=c;a.g[131-d,12+d:258-d]=c if d!=1 else bev.G[1];a.g[12+d:132-d,12+d]=c;a.g[12+d:132-d,257-d]=c if d!=1 else bev.G[1]
def loo(a,x,y,on):
    """a pull that was good: a full roll. One still to come: the bare tube"""
    W=lou.W
    if on:
        m=a.part([(x-7,y-4),(x-7,y+6,1),(x+7,y+6,1),(x+7,y-4,1),(x,y-2)],W[2],[(box(x-8,y-6,x-3,y+8),W[3]),(box(x+3,y-6,x+8,y+8),W[1])]);a.part(a.ell(x,y-4,7,2.9),W[3]);a.part(a.ell(x,y-4,2.4,1.1),lou.B[1])
    else:
        a.part([(x-3,y-4),(x-3,y+6,1),(x+3,y+6,1),(x+3,y-4,1)],'#a8845c',[(box(x-4,y-6,x-1,y+8),'#d0ac80'),(box(x+1.4,y-6,x+4,y+8),'#7c5c48')]);a.part(a.ell(x,y-4,3,1.4),'#4a3430',ol='#d0ac80')
def lou2(out):
    a=bowl();a.part(box(186,48,270,144),'#21183a',[(box(186,48,188,144),'#3a2c58')],ol=L);glove(a)
    for i in range(3): loo(a,202+i*20,62,i<1)
    speech(a,190,72,63,35);button(a,190,111,40,16);button(a,234,111,19,16,CREAM);frame(a)
    return final(a,[(194,73.6,7.4,'#6b3fb0','Curse: Pest'),(194,81.8,7,'#2a1a3a','Pull on the gold.'),(194,90,7,'#2a1a3a','So far you can'),(194,97.4,7,'#2a1a3a','pick a Common.'),(210,119,9,'#102a14','Pull','mm'),(243.5,119,7,'#3a2432','Leave','mm')],out+'/lou-2-flush.png')
# ---- Bev
WD=['#2a1820','#4a2c28','#74462f','#a06a40','#cc9860']
def grip(a,x,y,s=1):
    """her hand over the edge: three thick toes, the dagger on the inside one, a ring, the feathers of her sleeve"""
    c=bev.A;X=lambda P:[(x+p[0]*s,y+p[1])+tuple(p[2:]) for p in P];li,da=(c[3],c[1]) if s>0 else (c[1],c[3])
    for dx,l,ln in((-15,20,-3),(-8,22,-1),(0,22,1),(8,21,3)): bev.lock(a,x+dx*s,y-26,l,ln*s,5.6,3 if s>0 else 2)
    h=a.part(X([(-13,3),(-14,-5),(-9,-11),(2,-12),(11,-8),(13,0),(11,4,1),(-11,5,1)]),c[2],[(X([(-17,-14,1),(-3,-14,1),(-8,-4),(-9,6,1),(-17,6,1)]),li),(X([(6,-14,1),(17,-14,1),(17,6,1),(5,6,1),(8,-3)]),da)])
    for q in([(-6,-8),(-5,-4)],[(1,-8),(1.6,-4)],[(7,-6),(7.4,-2)]): a.line(X(q),c[1],on=h)
    for dx,l in((-9.6,9),(0,11),(9.6,9)):
        t=a.part(X([(dx-4,-3,1),(dx-4.8,3),(dx-3.6,l),(dx+3.6,l),(dx+4.8,3),(dx+4,-3,1)]),c[2],[(X([(dx-6,-4,1),(dx-1.4,-4,1),(dx-1.4,l+2,1),(dx-6,l+2,1)]),li),(X([(dx+2,-4,1),(dx+6,-4,1),(dx+6,l+2,1),(dx+2,l+2,1)]),da)])
        for yy in(0,3.4,6.8): a.line(X([(dx-4,yy),(dx,yy+1.2),(dx+4,yy)]),c[1],on=t)
        n=5 if dx<5 else 11
        a.part(X([(dx-3,l-1,1),(dx,l-2),(dx+3,l-1,1),(dx+2.2,l+n*.5),(dx+(0 if n<9 else 2.4),l+n,1),(dx-2,l+n*.45)]),'#2a2230',[(X([(dx-4,l-3,1),(dx-.6,l-3,1),(dx-.4,l+n,1),(dx-4,l+n,1)]),'#8a7c88')])
    a.part([(x-4.4,y+1.4,1),(x+4.4,y+1.4,1),(x+4.4,y+4.8,1),(x-4.4,y+4.8,1)],bev.G[2],[(box(x-6,y,x-1,y+6),bev.G[3]),(box(x+2,y,x+6,y+6),bev.G[1])])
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
    # Bev leans over the back of it: the grin, the towel, a hand each side
    a.zoom(1.35,16,-66);bev.coat(a);bev.neck(a);bev.bib(a);bev.wattles(a);bev.head(a);a.zoom()
    # the tray: old planks, ten pockets of dirt
    a.part([(13,41,1),(257,41,1),(260,146,1),(10,146,1)],WD[2],[(box(8,40,262,43.6),WD[4]),(box(8,43.6,14.6,148),WD[3]),(box(255,45.6,262,148),WD[1])])
    for i in range(10):
        x,y=GX[i%5],GY[i//5];g=ADD[i]
        a.part(box(x,y,x+45,y+30),'#3a2420',[(box(x,y,x+45,y+2),'#1e1214'),(box(x,y+27.6,x+45,y+30),'#54342a')],ol=WD[0])
        for k in range(9): a.put('#5c3c30',(x+3+(k*13+i*7)%40,y+3+(k*7+i*5)%24));a.put('#24161a',(x+4+(k*11+i*3)%38,y+4+(k*9+i*4)%23))
        sign(a,x+2,y+17,0,g>0);sign(a,x+29,y+17,1,sum(ADD)<ALL)
    a.line([(13,113.5),(257,113.5)],WD[0],smooth=False)
    grip(a,34,36);grip(a,176,36,-1)
    return a
def fruit(im,l,cx,cy,d,k=6,m=12):
    """the game's own fruit, made smaller the way its menus do"""
    W_=[12,16,20,24,28,34,38,44,46,52,60];f=Image.open(ROOT+'fruits.png').convert('RGBA');o=sum(W_[:l]);f=f.crop((o,0,o+W_[l],W_[l]));n=int(d*k);f=f.resize((W_[l]*8,)*2,0).resize((n,n),Image.LANCZOS);im.paste(f,(int((cx-m)*k-n/2),int((cy-m)*k-n/2)),f)
def bev2(out):
    a=tray();left=ALL-sum(ADD)
    speech(a,195,17,58,18);speech(a,18,115,160,13);button(a,182,115,70,13,GREY if left else GREEN);frame(a)
    T=[(224,26,9.4,'#2a1a3a','%d levels left'%left,'mm'),(22,117.4,7.4,'#b06a00','Gourd Vine'),(22+font(44).getlength('Gourd Vine ')/6,117.4,7.4,'#2a1a3a','was Rare. She left you 6 seed levels.'),(217,121.4,8.4,'#f4f0f8','Plant them','mm')]
    for i in range(10):
        x,y=GX[i%5],GY[i//5];g=ADD[i];T+=[(x+32,y+9.4,8,'#c6ee84' if g else '#fff3df','Lv %d'%(LV[i]+g),'mm')]
        if g: T.append((x+22.6,y+23,8,'#c6ee84','+%d'%g,'mm'))
    im=final(a,T,out+'/bev-2-seeds.png')
    for i in range(10): fruit(im,i+1,GX[i%5]+11,GY[i//5]+9,14)
    im.save(out+'/bev-2-seeds.png');return im
