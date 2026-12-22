"""Rogues' Gallery: every fruit dressed up as one of the game's bosses"""
from kit import *
W='#ffffff'
def cherry(): # The Thief: beanie and mask
    return raw(0,"""
.....pp.....
...aapPaa...
..aqpppPPa..
.aqpppppPPa.
.aPqPqPqPqa.
afgMMMgMMMga
afMMwMMMwMga
aggMMMgMMMha
.agggggKgha.
..aKKKKgha..
...aahhaa...
.....aa.....""",dict(a='#752c4c',f='#ff8fa6',g='#ff4d6d',h='#c23a5e',p='#6b3fb0',P='#4a2a86',q='#9a6fe0',M='#241733',w=W,K='#752c4c'))
def straw(): # The Glutton: the red grub, cheeks full
    return raw(1,"""
......jjjj......
....jjrrrRjj....
...jyyrrrryyRj..
..jhryjrrjyrRRj.
.jhrrjorrojrrRj.
.jhrrroooorrrRj.
jhrkkrrooRrkkRRj
jrkrrkrrRrkRRkRj
jyrrrrrrrrrrRRyj
jrppwKKKKKKwppRj
.jrpwwKKKKwwpRj.
.jryrwKKKKwryRj.
..jrrrKKKKrrRj..
...jrryrryrRj...
....jjRRRRjj....
......jjjj......""",dict(j='#6b1f3c',k='#6b1f3c',K='#6b1f3c',r='#ff6f7f',R='#d9435e',h='#ffa9b0',y='#ffd43b',o='#ff9a3d',p='#ff9fc0',w=W))
def grape(): # The Storm: the thunderbird
    s=S(2);K='#3f2a63';s.ball(s.n,['#d9bfff','#b388eb','#9a6fd8','#7650b0'],t=(.93,.42,.04),dw=.05)
    # storm cloud crest, jagged feathers along its edge, a bolt struck through it
    cr={q for q in s.n if q[1]<=[5,4,3,4,5,4,3,4,5,6,6,5,4,3,4,5,4,3,4,5][q[0]]}
    s.put(grow(cr),K);s.put(cr,'#5f5296');s.put({q for q in cr if q[1]<2},'#a49ad6');s.put({q for q in cr if q[1]==2},'#8073b8');s.dith({q for q in cr if q[1]==3},'#8073b8')
    s.st(9,1,'.y/yy/yyy/.yy/.y./y..',{'y':'#ffe066'})
    m=ell(9.8,12.4,6.4,4.6,-10)&{q for q in s.n if q[1]+.5>12.4-(q[0]-9)*.2};s.put(m,K)
    # glaring eyes
    s.st(3,6,'KK..../KyKKK/KwKyK/.KKK.' if 0 else 'KKK../KyyKK/KwKyyK/.KKKK.',{'K':K,'y':'#ffd43b','w':'#fffbd0'});s.st(12,6,'...KK/.KKyyK/KyyKwK/.KKKK.' if 0 else '..KKKK/KKyyyK/KyKwyK/.KKKK.',{'K':K,'y':'#ffd43b','w':'#fffbd0'})
    # the hooked beak over the laugh
    s.st(8,9,'KKKK./KoyyK/KooyK/KOooK/.KOoK/..KOK',{'K':K,'o':'#ffb703','y':'#ffe066','O':'#d9840a'})
    s.out(K);return s.img()
def lemon(): # The Clock: the clockwork owl
    s=S(3);K='#5e3d1c';D='#8a5a10';s.ball(s.n,['#ffe066','#f5bb1f','#d6950f','#a86f0a'],t=(.93,.44,.02))
    # breast plates, scalloped and riveted
    for y,xs in((17,(3,20)),(20,(6,18))):
        for x in xs:s.st(x-1,y,'l..l/.dd.',{'l':D,'d':D});s.st(x,y-1,'w',{'w':'#fff3c0'})
    # big gear eyes: teeth, a cream dial, a brass lid pulled half down
    for x,y in((7,9.6),(17,8.6)):
        for k in range(8):t=math.radians(k*45+22);s.put(ell(x+math.cos(t)*4.7,y+math.sin(t)*4.7,1.05),D)
        s.put(ell(x,y,4.6),D);e=ell(x,y,3.7);s.put(e,'#fff3c0');s.put({q for q in e if q[1]<y-1},'#d6950f');s.put({q for q in e if q[1]<y-2},'#ffcf4a')
        s.st(int(x)-3,int(y)-1,'KKKKKK/.KwwK./..KK..' if 0 else 'KKKKKK/.wwKK./.wKKK.' if 0 else 'KKKKKK/.KwKK./..KK..',{'K':K,'w':W})
    # the little hooked beak, and its hoot
    s.st(11,11,'oO/oO/.O',{'o':'#ff9a2e','O':'#d9640a'})
    m=ell(13.4,18.2,2.7,3.1,-8);s.put(grow(m),D);s.put(m,K);s.out(K)
    for f in(1,-1):
        X=lambda v:v if f>0 else 24-v
        a=poly([(X(1.6),0.6),(X(8),2.6),(X(4),6.4)]);s.put({q for q in grow(a) if q not in s.n},K,0);s.put(a,'#f5bb1f' if f>0 else '#d6950f',0);s.put({q for q in a if (q[0],q[1]-1) not in a},'#ffe066',0)
    s.st(10,2,'l.l/.l.',{'l':D});return s.img()
def orange(): # The Gambler: the one-armed bandit
    s=S(4);K='#6b2d1e';s.ball(s.n,['#ffb04d','#ff8a12','#ee6f00','#b84e00'],t=(.93,.52,.14))
    # the marquee: an arch of bulbs, lit one on, one off
    ar={q for q in s.n if 10.2<s.d(*q)<13.4 and q[1]<13};s.put(ar,'#a3202c')
    for k in range(15):
        a=math.radians(184+k*172/14);x,y=14+math.cos(a)*11.6,14+math.sin(a)*11.6;s.put({(int(x),int(y))},'#fffbd0' if k%2 else '#ffb703')
    # 777 on the brow
    s.put(poly([(7,3),(21,3),(21,10),(7,10)]),'#5f5870');s.put(poly([(8,4),(20,4),(20,9),(8,9)]),W)
    for x in(8,12,16):s.st(x+(x==8)*0,4,'rrr/..r/..r/.r./.r.',{'r':'#e63946'})
    # reel window eyes under slanted chrome brows
    for p in(((4.6,13),(12.8,12),(13.2,18.4),(5,19.4)),((15.4,12),(23.4,10.6),(23.8,16.8),(15.8,18.2))):a=poly(p);s.put(grow(a),'#5f5870');s.bev(s.put(a,'#fff8ea'),W,'#d8cbb8')
    e1=ell(9,16,3.1,3)-ell(9.4,19.2,2.4,2.9);e2=ell(19.5,14.8,3.1,3)-ell(20.1,18,2.4,2.9)
    for e in(e1,e2):s.put(e,K)
    s.st(9,14,'w./.w',{'w':W});s.st(20,12,'w./.w',{'w':W})
    for p in(((4,11.4),(13,13)),((15.4,12.8),(24.4,9.6))):b=line(p,1.9);s.put({(x,y+1) for x,y in b}|b,'#5f5870');s.put(b,'#d8d2e0')
    # the sly smile, a gold tooth in it
    mo=taper(bz((6,20.8),(10,27),(19,25.4),(23.4,19)),1.4,1.4,3.8);s.put(mo,K)
    s.st(10,22,'ww/w.',{'w':W});s.st(17,22,'gg/g.',{'g':'#ffd43b'});s.out(K)
    a=line([(24.6,8.4),(26.4,4)]);s.put(a,'#c9c3d4',0);b=ell(25.6,2.4,1.9);s.put({q for q in grow(b) if q not in s.n},K,0);s.put(b,'#e63946',0);s.st(24,1,'w',{'w':'#ffc4c9'},0);s.seal(K);return s.img()
def apple(): # The Reaper: hooded, still grinning
    s=S(5);K='#3a1428'
    # the hood, folds running off the point
    s.ball(s.n,['#6a5a8c','#4a3c6c','#33284e','#221a38'],t=(.93,.55,.14))
    for p in(((26,3),(29,12),(26,22),(20,31)),((22,2),(12,3),(5,9),(2,18)),((29,7),(32,14),(31,22))):s.put(line(bz(*p)),'#7d6ca3')
    f=ell(15,18.4,14.4,12,48);s.put(grow(f)&s.n,'#120c22');s.put(f&s.n,'#120c22')
    g=ell(14.4,19,13,10.6,48);s.ball(g&s.n,['#f4606b','#d93446','#a82a40','#6c1a34'],t=(.86,.5,.16))
    for x,y in((12.4,9.6),(23.6,23.6)):
        e=ell(x,y,3.5);s.put(ell(x,y,4.4)&s.n,'#ff8a3d');s.put(e,K);s.st(int(x)-1,int(y)-3,'www./.www/..ww/...w',{'w':'#fff3c0'})
    m=poly(bz((8.2,11),(3.4,18.6),(8,29.4),(20.6,28.2))+bz((20.6,28.2),(13,23.4),(11.6,17),(8.2,11)));s.put(m,K)
    # bone teeth
    for x,y in((8,14),(8,17),(9,20),(11,22),(14,24),(17,26)):s.st(x,y,'ww/wv',{'w':'#fff6e0','v':'#d8c8a8'})
    s.st(6,18,'.w./www/.w.',{'w':W}) if 0 else None
    s.out('#1a1230')
    # the scythe over its shoulder, where the leaf was
    h=line([(24,15),(31,3)],1.6);s.put({q for q in grow(h) if q in s.n},'#1a1230');s.put({q for q in grow(h) if q not in s.n},'#1a1230',0);s.put(h,'#a9713a',0);s.put({q for q in h if (q[0]-1,q[1]) not in h},'#d99a58',0)
    b=poly(bz((32.4,4),(28,-.6),(21,.6),(16.6,5.6))+bz((16.6,5.6),(22,3.4),(27,3.6),(30.6,7)));s.put(grow(b),'#1a1230',0);s.put(b,'#c9d3de',0);s.put({q for q in b if (q[0],q[1]-1) not in b},W,0);s.put({q for q in b if (q[0],q[1]+1) not in b},'#8a96a8',0)
    return s.img()
def pear(): # The Auditor: bun, half-moon glasses, pearls
    s=S(6);K='#5b4750'
    s.ball(s.n,['#ffe8c8','#ffd6a5','#e5b384','#b98a68'],t=(.93,.5,.12),dw=.06)
    # hair scraped back into a bun with a pencil through it
    hr={q for q in s.n if q[1]+.5<15.5-((q[0]+.5-19)/17)**2*-9-6*math.exp(-((q[0]+.5-19)/7)**2)*-1 and not ell(19,24,15.4,12.6) &{q}}
    s.put({(x,y+1) for x,y in hr},K);s.ball(hr,['#d8d6e2','#aeaabd','#837e96','#5f5a74'],t=(.93,.6,.25),dw=.05)
    for p in(((19,9),(10,10),(4,19)),((19,9),(12,8),(5,13)),((19,9),(28,10),(34,19)),((19,9),(26,8),(33,13))):s.put({q for q in line(bz(*p)) if q in hr},'#6f6a84')
    b=ell(19,5,7,4.8);s.put(grow(b),K,2);s.ball(b&s.m,['#eceaf4','#b9b5c8','#8d889f','#66617a'],t=(.85,.45,.05),c=(19,5),r=7);s.put(line(bz((14,6),(18,8.4),(23,5.6)))&b,'#6f6a84');s.put(line(bz((15,3.6),(19,2),(23,3.6)))&b,W)
    p=line([(10,8.6),(28,1.6)],1.6);s.put(grow(p)&s.n,K);s.put(p,'#ffc61a');s.put({q for q in p if q[0]>25},'#ff8fab');s.put({q for q in p if q[0]<12},'#6b4a2a')
    s.st(4,18,'.....bb/.aKwab./.aKKab./.aaab../bbbbb../.bbb...',{'a':'#ffe8c8','K':K,'w':W,'b':'#c9946c'})
    s.st(27,17,'bb...../.baKw../.baKKa./..baaa./..bbbbb/...bbb.',{'a':'#ffe8c8','K':K,'w':W,'b':'#c9946c'})
    # stern brows
    s.put(line([(4,16.4),(11.6,18.4)],1.5),'#6f6a84');s.put(line([(26.4,17.4),(34,15.4)],1.5),'#6f6a84')
    # half-moon glasses, low on the nose, on their chain
    for x in(5,22):
        g=ell(x+5.5,21.4,5.6,5)&{q for q in s.n if q[1]>=22};s.put(g,'#dcecf4');s.put({q for q in g if (q[0]+q[1])%7<2},W);s.put({q for q in g if (q[0],q[1]-1) not in g},'#c98a1c');s.put({q for q in g if (q[0]-1,q[1]) not in g or (q[0]+1,q[1]) not in g or (q[0],q[1]+1) not in g},'#c98a1c')
    s.put(line(bz((16,22.6),(19,20.4),(22,22.6))),'#c98a1c')
    for x,y in((3,23),(2,25),(3,27),(4,29),(34,22),(35,24),(34,26),(33,28)):s.put({(x,y)},'#ffd43b')
    # pearls, and a pursed red mouth with its lines
    for x in(4,31):s.put(ell(x+1.5,31,2),K);s.put(ell(x+1.5,31,1.5),'#f4f0fa');s.st(x+1,30,'w',{'w':W})
    s.st(13,28,'..bbbbbbbb../.b........b./b..rRrrRr..b/...rkkkkr.../b...rRRr...b',{'b':'#c9946c','r':'#d93446','R':'#ff8a92','k':'#7a1430'})
    s.out(K);return s.img()
def pine(): # The Quarry: the grumpy foreman in his hard hat
    s=S(7);K='#4f4035';c=22
    s.ball(s.n,['#fff0a8','#f9e076','#dcbf5c','#ad8f45'],t=(.92,.5,.12),dw=.06)
    for k in range(-5,6): # the peel's lattice, bowed
        o=k*7.4
        for f in(1,-1):
            p=[]
            for i in range(41):
                v=(i-20)/20*21;u=o*math.sqrt(max(0,1-(v/23)**2));p.append((c+(u*f+v)/1.414*1,c+(v*f-u)/1.414*f))
            s.put(path(p),'#bba564')
    # rock dust and a smudge
    for x,y in((6,31),(9,35),(35,33),(38,28)):s.st(x,y,'dd./.dd',{'d':'#a08a5a'})
    # the yawn, under a moustache of old peel
    m=ell(22,33.4,6,5.8);s.put(grow(grow(m)),'#dcbf5c');s.put(m,K)
    for f in(1,-1):
        X=lambda v:v if f>0 else 44-v
        a=poly(bz((X(22),25.4),(X(17),24.6),(X(12),26.4),(X(8.6),31.4))+bz((X(8.6),31.4),(X(14),32),(X(19),30.6),(X(22),29.4)));s.put(grow(a),K)
        s.ball(a&s.n,['#c98a4b','#9b6432','#6e4420'],t=(.75,.45),dw=.06);s.put(line(bz((X(19),27),(X(14),28),(X(11),30.4))),'#6e4420')
    # shut eyes under heavy brows
    for x in(8,28):s.put(ell(x+3.8,20.4,5,3.2),'#fff0a8');s.st(x,20,'K......K/.KKKKKK.',{'K':K})
    s.put(line([(7,16.8),(17,19)],2),K);s.put(line([(27,19),(37,16.8)],2),K)
    s.out(K)
    # leaves poking out from under the brim
    for p in(((8,15),(3,13),(1.4,9)),((36,15),(41,13),(42.6,9)),((11,14),(6,9),(5,5)),((33,14),(38,9),(39,5))):
        a=taper(bz(*p),3,.9);s.put(grow(a)&s.m,'#1d471f',2);s.put(a,'#38862a',2);s.put({q for q in a if (q[0],q[1]-1) not in a},'#7bc950',2)
    # the hat: dome, ridges, brim, lamp
    h={q for q in ell(22,13,14.6,13) if q[1]<13};s.put(grow(h),K,2);s.ball(h&s.m,['#fff2a0','#ffd43b','#f2ae10','#c27d08'],t=(.93,.62,.28),c=(22,14),r=15,dw=.05);
    for x in(16,27):s.put(line(bz((x,1),(x-(1 if x<20 else -1),7),(x-(1.6 if x<20 else -1.6),12))),'#c27d08');s.put(line(bz((x+1,1),(x+1-(1 if x<20 else -1),7),(x+1-(1.6 if x<20 else -1.6),12))),'#ffec8a')
    b=poly(bz((4,13),(12,11),(32,11),(40,13))+bz((40,13),(34,17),(10,17),(4,13)));s.put(grow(b),K,2);s.put(b,'#ffd43b',2);s.put({q for q in b if (q[0],q[1]-1) not in b},'#fff2a0',2);s.put({q for q in b if (q[0],q[1]+1) not in b},'#c27d08',2)
    l=ell(22,8,4.2);s.put(grow(l),K);s.put(l,'#8a8296');s.put(ell(22,8,3.1),'#fff8d0');s.put(ell(22.6,8.6,2),'#ffe066');s.st(20,6,'ww/w.',{'w':W})
    s.seal('#1d471f');return s.img()
def peach(): # The Orchard Queen: a crown of branches in blossom
    s=S(8);K='#754e6d';B='#5e3a2a'
    s.ball(s.n,['#ffd9e6','#ffc0d6','#ffafcc','#d08eac'],t=(.95,.62,.14),dw=.06)
    # leaf tresses down her far side
    for k,(x,y) in enumerate(((36,12),(41,14),(33,16),(38,18),(43,20),(35,22),(40,24),(43.4,27),(36,28),(41,31),(37,34),(33,38),(38,38),(30,42),(34,42),(42,35))):
        e=ell(x,y,3.6,2.1,50 if k%2 else 20);s.put(grow(e),'#1d471f');s.put(e,'#38862a' if k%3 else '#5fb84a');s.put({q for q in e if (q[0],q[1]-1) not in e},'#7bc950');s.put(line([(x-2,y-1.4),(x+2,y+1.4)])&e,'#28601e')
    # her seam, and bark creeping up from below
    s.put(line(bz((19,8),(12.6,14),(12.4,24),(18,35))),'#d08eac')
    bk={q for q in s.n if q[1]>38.4-2.6*math.sin(q[0]*.55)-max(0,q[0]-24)*.16};s.put(grow(bk),B);s.ball(bk,['#d9a066','#a8703f','#7d4e2c','#5e3a2a'],t=(.6,.3,-.05),dw=.06);
    for x in range(8,40,4):s.put({q for q in line(bz((x,38),(x+1.6,41),(x,46))) if q in bk},'#5e3a2a')
    # face
    s.st(4,18,'.bb.b../wwKK.b./wwKKb../KKKK.../pp...../..p....',{'b':'#d08eac','w':W,'K':K,'p':'#ff7fa0'})
    s.st(20,19,'..b.b.../.b.b.b../b.b.b.b./.KKKKK.b/K.....K.',{'b':'#d08eac','K':K})
    s.st(7,26,'.KK..../KrrrK../Krrpk../.KrrK../..KKp../.KrrrK./.KrwrK./.KrrK../..KK...',{'K':K,'r':'#e63e62','p':'#ff8fab','k':'#d08eac','w':'#ffd0dc'})
    s.dith(ell(25,28,3.4,1.9),'#ff8fab');s.out(K)
    # the crown: a woven branch band with bare twigs standing off it
    for p,w in(((((9,8),(8,4),(5,2.4)),2)),(((15,6),(15,4),(12.6,2.2)),2),(((23,6),(23.4,4),(23,1.9)),2.4),(((31,6),(31,4),(34,2.2)),2),(((37,8),(39,4),(42,2.4)),2)):
        a=taper(bz(*p),w,1);s.put({q for q in grow(a) if q not in a},B,0);s.put(a,'#a8703f',0);s.put({q for q in a if (q[0]-1,q[1]) not in a},'#d9a066',0)
    for ph in(0,3.1):
        a=taper([(x,10.4-3.6*math.sin((x-4)/38*3.14)+1.3*math.sin(x*.7+ph)) for x in range(4,43)],2.2,2.2);s.put(grow(a),B,2);s.put(a,'#a8703f' if ph else '#8a5a34',2);s.put({q for q in a if (q[0],q[1]-1) not in a},'#d9a066',2)
    for x,y,k in((10,7,0),(18,6,1),(27,5.4,0),(35,8,1)):
        for j in range(5):t=math.radians(j*72-90);e=ell(x+math.cos(t)*2.4,y+math.sin(t)*2.4,1.7);s.put(grow(e)-set(),'#a8446e') if j==0 and 0 else None;s.put(e,W if k else '#ff8fc0')
        s.put(ell(x,y,1.3),'#ffd43b');s.put({(int(x+1),int(y+2)),(int(x-3),int(y))},'#e6b8d0' if k else '#d9608f')
    s.seal(B);return s.img()
def rock(): # The Miser: the goblin chief
    s=S(9);K='#2f4a24';c=26
    s.ball(s.n,['#d6f0a0','#a8d468','#7fb04a','#5a8636'],t=(.93,.55,.14),dw=.06)
    for x,y in((19,12),(29,19),(24,24),(37,27),(15,22),(20,45),(9,33),(34,34),(28,48)):s.st(x,y,'.l./lod/.d.',{'l':'#d6f0a0','o':'#a8d468','d':'#5a8636'})
    # heavy brows, slit eyes on Dee's tilt
    for x,y in((11,15),(38,38)):
        s.put(ell(x,y,5),'#5a8636');e=ell(x,y,4);s.put(e,'#ffe14d');s.put({q for q in e if q[0]+q[1]>x+y+3},'#e0a81a');s.put(line([(x-2.4,y+1.4),(x+1.4,y-2.4)],1.7),K);s.st(int(x)-2,int(y)-2,'w',{'w':W})
    for p in(((10,8),(17.2,17)),((35.4,32.4),(45.2,40.4))):b=line(p,2.8);s.put(grow(b),K);s.put(b,'#6e9c3e');s.put({q for q in b if (q[0],q[1]-1) not in b},'#a8d468')
    # the hooked warty nose
    n=taper(bz((29,20),(27,26),(20.6,29.6)),4.4,8);s.put(grow(n),K);s.ball(n,['#e6f7b8','#b8de78','#8cbc52','#5f8c3a'],t=(.88,.5,.1),c=(24,26),r=9);s.st(19,26,'w',{'w':'#f6ffd8'});s.st(23,31,'dd',{'d':K});s.st(26,24,'o/d',{'o':'#e6f7b8','d':'#5f8c3a'})
    # the long greedy smile, jagged, one gold
    top=bz((5,24),(11,33),(19,40),(37,46));bot=bz((37,46),(20,50.4),(8.6,41),(5,24));m=poly(top+bot);s.put(grow(m),'#5a8636');s.put(m,'#3a1428')
    pt=bz((6.6,27),(12,35.6),(20,42),(35,46.6),n=9)
    for i,(x,y) in enumerate(pt[:-1]):
        x2,y2=pt[i+1];nx,ny=-(y2-y),(x2-x);d=math.hypot(nx,ny);nx,ny=nx/d,ny/d;h=3.6 if i%2 else 2.6
        a=poly([(x-nx*1.2+.2,y-ny*1.2),(x2-nx*1.2-.2,y2-ny*1.2),((x+x2)/2+nx*h,(y+y2)/2+ny*h)])&m;s.put(a,'#ffd43b' if i==4 else '#fff6d8');s.put({q for q in a if (q[0]+1,q[1]) not in a},'#d9940a' if i==4 else '#cfc096')
    s.out(K)
    # ears out at the two corners, a hoop in one
    for p,q2 in(([(3,16),(1,2),(15,3.4),(9,10)],[(5,12),(3.4,4.6),(11,5),(7.4,9)]),([(36.6,49),(50.6,51),(48.6,37),(42,43)],[(40,47.4),(47.8,48.6),(47,41),(43.4,44)])):
        a=poly(p);s.put({q for q in grow(a) if q not in s.n},K,0);s.put(a,'#8cbc52',0);s.put(poly(q2),'#f29aa6',0)
    h=ell(47,48.6,2.9)-ell(47,48.6,1.6);s.put(h,'#ffd43b',0)
    # a dented crown, crooked on the high side
    C=[(24,4),(26,.6),(29.6,5.4),(34,1.4),(36.4,8),(43,5.6),(42.4,12.4),(48.6,13.4),(45.6,18.4),(49.6,24.6),(45,24.4),(38,14.6),(25,8)]
    a=poly(C);s.put({q for q in grow(a)},'#6b3d0a',0);s.ball(a,['#fff2a0','#ffd43b','#e0a016','#a86a0a'],t=(.85,.5,.15),c=(36,12),r=13)
    for q in a:
        if q not in s.n:s.p[q]='#ffd43b' if q[0]+q[1]<52 else '#e0a016'
    s.put({q for q in a if (q[0]-1,q[1]) not in a},'#fff2a0',0)
    g=ell(40.4,14,2.6);s.put(grow(g),'#6b3d0a',0);s.put(g,'#e63946',0);s.st(39,12,'w',{'w':'#ffc4c9'},0);s.put(line([(40,13),(41.6,15.6)]),'#7a1430',0)
    for x,y in((31,8),(45,21)):s.put(ell(x,y,1.2),'#a86a0a',0)
    s.seal('#6b3d0a');return s.img()
def melon(): # The Melon Queen herself
    s=S(10);c=30;K='#0e2e0d'
    s.ball(s.n,['#8be04e','#4fc41f','#38b000','#2c8a10'],t=(.93,.55,.12),dw=.06)
    # stripes down her meridians, softer over the face
    for k in range(-4,5):
        o=k*7.4;p=[(c+o*math.sqrt(max(0,1-((y-30)/31)**2))+1.3*math.sin(y*.5+k*2),y) for y in range(2,59)];a=taper(p,1.6,1.6,3.4 if k%2 else 2.4)&s.n
        s.ball(a,['#3f9a35','#26802a','#1a5f24','#154a20'],t=(.93,.55,.12),dw=.06)
    f=ell(30,33,20.4,16.6);
    for q in f&s.n:
        if s.p[q] in('#3f9a35','#26802a','#1a5f24') and s.d(*q,30,33)<17:s.p[q]='#6fd23a' if q[0]+q[1]<52 else '#2f9a14' if q[0]+q[1]<74 else '#267d10'
    # blush and a seed for a beauty spot
    s.dith(ell(12,37,4.4,2.8),'#ff8fab');s.dith(ell(49,35,4,2.6),'#ff8fab');s.st(46,43,'k./kk/k.' if 0 else 'kk/.k',{'k':'#14060c'})
    # half-lidded, looking down on you
    for x,y,w in((10,29,13),(33,26.6,14)):
        ey=ell(x+w/2,y,w/2-.4,4.2);s.put(ey,'#fff8ea');s.put(ell(x+w/2+1,y+1.2,3,3.1),'#c98a1c');s.put(ell(x+w/2+1,y+1.4,1.7,2),'#14060c');s.st(int(x+w/2)-1,int(y)+0,'w',{'w':W})
        L={q for q in ey if q[1]<y};s.put(L,'#e63e62');s.put({q for q in L if q[1]<y-2},'#ff8fab');s.put({q for q in ey if q[1]==math.floor(y)},K)
        s.put(ey-shrink(ey)-L,K);s.put({(q[0],q[1]-1) for q in L if (q[0],q[1]-1) not in L},'#1a5f24')
        s.put(taper(bz((x-.6,y+.4),(x+w*.5,y-.6),(x+w+.4,y+.2)),1.2,1.8),K);s.put(line(bz((x+w,y),(x+w+2,y-1),(x+w+3,y-3.4))),K);s.put(line([(x+w-1,y-2),(x+w+1.4,y-4.4)]),K);s.put(line([(x+.6,y-1.4),(x-1.4,y-3.4)]),K)
    # brows
    s.put(taper(bz((10,22.6),(15,18.6),(23,21.4)),1,2.2),K);s.put(taper(bz((35,20),(42,15),(50,18.6)),2.2,1),K)
    # the smirk
    up=bz((18,41.6),(23,41.4),(27,38.4),(30.4,40.8))+bz((30.4,40.8),(34,37.6),(40,38.6),(46,36.6));dn=bz((46,36.6),(44,46),(35,50),(28,49))+bz((28,49),(22,48),(19,45),(18,41.6))
    M=poly(up+dn);s.put(grow(M),K);s.ball(M,['#ff6f8a','#e63946','#a81f38'],t=(.7,.4),dw=.05)
    t2=poly(bz((20.6,43),(26,43.6),(31,43),(44,39))+bz((44,39),(41,45),(34,47),(28,46.4))+bz((28,46.4),(23,45.6),(20.6,43)));s.put(grow(t2)&M,'#5c1024');s.put(t2,W);s.put({q for q in t2 if (q[0]-22)%5==0},'#b9b6c9');s.put({q for q in t2 if (q[0],q[1]+1) not in t2},'#d9d9e6')
    # a gold chain round her neck, a ruby hung from it
    for k in range(17):
        a=math.radians(40+k*100/16);x,y=30+math.cos(a)*25.6,29.4+math.sin(a)*25.6;e=ell(x,y,1.25);s.put(grow(e),K);
    for k in range(17):
        a=math.radians(40+k*100/16);x,y=30+math.cos(a)*25.6,29.4+math.sin(a)*25.6;e=ell(x,y,1.25);s.put(e,'#ffd43b' if k%2 else '#d9940a');s.put({min(e,key=lambda q:q[0]+q[1])},'#fff6b8' if k%2 else '#ffd43b')
    e=ell(30,54.6,3.2,3);s.put(grow(e),K);s.put(e,'#ffd43b');e=ell(30,54.6,2.1,2);s.put(e,'#e63946');s.st(29,53,'w',{'w':'#ffc4c9'})
    s.out(K,'#1d471f')
    # the crown
    a=poly([(12,13.6),(10,3),(17.4,8),(21,2.6),(25.4,7.6),(30,2),(34.6,7.6),(39,2.6),(42.6,8),(50,3),(48,13.6)])
    bd=poly(bz((11.6,12),(22,16.4),(38,16.4),(48.4,12))+bz((48.4,16),(38,20.4),(22,20.4),(11.6,16)))
    a|=bd|poly([(12,12),(48,12),(38,17),(22,17)]);s.put({q for q in grow(a)},'#6b3d0a',0);s.ball(a,['#fff6b8','#ffd43b','#eeb01c','#b87a0c'],t=(.9,.62,.3),c=(30,16),r=24)
    for q in a:
        if q not in s.p:s.p[q]='#ffd43b'
    s.put({q for q in a if (q[0]-1,q[1]) not in a or (q[0],q[1]-1) not in a},'#fff6b8',0);s.put(line(bz((12,12.4),(22,16),(38,16),(48,12.4))),'#b87a0c',0)
    for x,y,r,cl in((30,17.4,2.2,('#ff8a92','#e63946','#8f1a30')),(21,16.6,1.5,('#b8f0ff','#2ec4b6','#157a78')),(39,16.6,1.5,('#b8f0ff','#2ec4b6','#157a78')),(30,9.6,1.8,('#b8f08a','#38b000','#1d6a10')),(20.6,9.4,1.3,('#ff8a92','#e63946','#8f1a30')),(39.4,9.4,1.3,('#ff8a92','#e63946','#8f1a30'))):
        e=ell(x,y,r);s.put(grow(e),'#8a540a',0);s.put(e,cl[1],0);s.put({min(e,key=lambda q:q[0]+q[1]*1.1)},cl[0],0);s.put({max(e,key=lambda q:q[0]+q[1])},cl[2],0)
    for x,y in((10.4,3.6),(21,3),(39,3),(49.6,3.6),(30,2.8)):e=ell(x,y,1.6);s.put({q for q in grow(e) if q not in a},'#6b3d0a',0);s.put(e,'#ffe98a',0);s.put({min(e,key=lambda q:q[0]+q[1])},W,0)
    return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
