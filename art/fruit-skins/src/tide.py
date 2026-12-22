"""Low Tide: the rock pool. Every fruit is the sea creature with its colours and its face"""
from kit import *
W='#ffffff'
def cherry(): # a waratah anemone
    return raw(0,"""
.....aa.....
...aataaa...
..atataTaa..
.atatataTaa.
.atatataTga.
aftTtTtTKwha
afffgggfKKha
afKwggggggha
.aKKgggKgha.
..agKKKgha..
...aahhaa...
.....aa.....""",dict(a='#752c4c',f='#ff7f96',g='#ff4d6d',h='#c23a5e',t='#ffc4d0',T='#ff93a9',w=W,K='#752c4c'))
def straw(): # a nudibranch
    return raw(1,"""
......jjjj......
....jjfFfFjj....
...jyjffffjyjj..
..jYyjffffjYyj..
.jfeejffffjeefj.
.jFfjffffffjfFj.
jfffkkffffkkfgFj
jFfkffkffkffkgfj
jfyffffyffffffFj
jFffkffffffkfgfj
.jffkkkkkkkkggj.
.jFyfkkkkkkfyFj.
..jfffffffgggj..
...jFffyffgFj...
....jjFgFfjj....
......jjjj......""",dict(j='#754362',k='#754362',f='#ff9fba',F='#fff3f7',g='#e87aa0',y='#ffd43b',Y='#fff0aa',e='#ff7f5c'))
def grape(): # an octopus
    s=S(2);K='#5a4078';s.ball(s.n,['#d9bfff','#b388eb','#9a6fd8','#7d55b8'],t=(.93,.42,.0),dw=.05)
    for x,y in((8,2),(12,3),(6,3),(10,5),(15,8)):s.st(x,y,'o',{'o':'#ecdcff'})
    # its arms, tucked under in a row, a pale sucker on each curl
    for x0,x1 in((1,4),(5,8),(9,12),(13,15),(16,18)):
        a={q for q in s.n if x0<=q[0]<=x1 and q[1]>=14};top=min([q[1] for q in a] or [0])
        for q in a:s.p[q]='#d3b4fb' if q[0]==x0 else '#8a5fc9' if q[0]==x1 else '#b388eb'
        s.put({(x1+1,y) for y in range(14,20)},K)
        s.st(x0+1,16,'o./.o' if x0<9 else '.o/o.',{'o':'#ffe3f0'})
    s.dith({q for q in s.n if q[1]==13},'#8a5fc9')
    m=ell(9.4,8.4,5.2,4.6,-14)&{q for q in s.n if q[1]+.5>9-(q[0]-9)*.25};s.put(m,K)
    for x,y in((3,5),(13,4)):s.st(x-1,y-1,'.ooo./ooooo/oooo./.oo..' if 0 else '.oo./owKo/oKKo/.oo.',{'o':'#ecdcff','w':W,'K':K})
    s.out(K);return s.img()
def lemon(): # a pufferfish, puffed
    s=S(3);K='#755127'
    s.ball(s.n,['#ffe867','#ffcb2e','#f7ad00','#cf8a08'],t=(.93,.5,.14))
    b={q for q in s.n if q[1]>14.4+((q[0]-12)/6)**2*-1.2+1.6};s.ball(b,['#ffffff','#fff6d8','#e9d6a2'],t=(.35,.0),dw=.08);s.dith({q for q in s.n if q not in b and (q[0],q[1]+1) in b},'#fff6d8')
    for x,y in((8,3),(13,4),(17,3),(5,6),(20,11),(2,11),(11,6)):s.st(x,y,'oo/oo' if x in(8,17) else 'oo',{'o':'#b8740a'})
    for x,y in((10,2),(4,8),(15,6),(6,18),(10,20),(13,19),(18,19),(3,15),(20,15)):s.st(x,y,'l/d',{'l':'#ffffff','d':'#c99a3a'})
    # spines, longest at the corners where there is room
    for a in(-142,-128,-52,-38,38,52,128,142):
        t=math.radians(a);p=line([(12+math.cos(t)*11.4,12+math.sin(t)*11.4),(12+math.cos(t)*13.6,12+math.sin(t)*13.6)]);s.sp=getattr(s,'sp',set())|p
    s.st(3,9,'kwwKKKK./KwKKKKKK/KKKKKKK./.KKK....',{'K':K,'k':K,'w':W});s.st(15,7,'.wwKKK/KwKKKK/KKKKK.',{'K':K,'w':W})
    m=ell(14.8,15.2,2.9,3.4,-10);s.ol(m,'#ff9f6b');s.put(m,K)
    s.out(K);s.put(s.sp,K,0);return s.img()
def orange(): # a clownfish
    s=S(4);K='#733f26';s.ball(s.n,['#ffb04d','#ff9416','#fb7a00','#d15f00'],t=(.93,.52,.14))
    # white bands with black edges, bowed round the body
    for f,w in((lambda y:9-2.6*math.cos((y-14)/9),1.7),(lambda y:21.6+3.6*math.cos((y-14)/9),1.1)):
        a={q for q in s.n if abs(q[0]+.5-f(q[1]+.5))<w};s.put({q for q in s.n if abs(q[0]+.5-f(q[1]+.5))<w+1.1},'#3a2030');s.ball(a,[W,'#f4efff','#cfc4de'],t=(.6,.1),dw=.06)
    # the fin on its back and a flipper
    d=poly([(9,1),(12,.4),(16,.2),(19.6,1.6),(18,4.6),(10.6,4.8)]);s.put(d,'#ff9416');s.put({q for q in d if q[1]==1},'#3a2030')
    for x in(11,13,15,17):s.put(line([(x,1.5),(x+.4,4.4)]),'#c25600')
    s.put({q for q in grow(d)-d if q[1]>3},'#c25600')
    e1=ell(12.2,13.4,4,3.7)-ell(12.6,17.2,3.1,3.4);e2=ell(20.4,11.8,3.4,3.6)-ell(21.2,15.6,2.6,3.2)
    for e in(e1,e2):s.ol(e,'#ffc070');s.put(e,K)
    s.st(12,11,'w./.w',{'w':W});s.st(20,9,'w./.w',{'w':W})
    mo=line(bz((8.6,17.4),(11,25.4),(20,23),(22.6,16.4)));s.put(mo|{(x,y+1) for x,y in mo if 10<x<20},K)
    s.out(K);return s.img()
def apple(): # a crab
    s=S(5);K='#6c253e'
    s.ball(s.n,['#f58a7c','#e63946','#c02f42','#8f2136'],t=(.94,.5,.12))
    # bumps on the shell and the notched edge
    for x,y in((21,5),(25,9),(28,14),(22,11),(27,19),(18,8),(24,15),(30,21),(19,14)):s.st(x,y,'oo/Oo',{'o':'#ffb0a0','O':'#a8283c'})
    for k in range(9):
        a=math.radians(-78+k*14);x,y=17+math.cos(a)*15.6,17+math.sin(a)*15.6;s.put(ell(x,y,1.3),'#8f2136');s.put(ell(x-.4,y-.4,.9),'#ffb0a0')
    # legs folded under
    for p in(((12,33),(9,29),(4,27)),((18,33.4),(15,30.4),(9,30.6)),((25,31.6),(22,30),(16,31.4))):
        a=taper(bz(*p),2.6,1.2)&s.n;s.put(grow(a),K);s.bev(s.put(a,'#e63946'),'#f58a7c','#a8283c')
    for x,y in((12,8.6),(23,23.4)):
        e=ell(x,y,4);s.put(ell(x,y,4.8),'#a8283c');s.put(e,'#fff3e6');s.put(ell(x+.3,y+.3,3.1),K);s.st(int(x)-1,int(y)-2,'.ww/..w',{'w':W})
    m=poly(bz((7.6,10.6),(4,18),(8,28),(18.4,27))+bz((18.4,27),(12,23),(10.4,16),(7.6,10.6)));s.put(m,K);s.st(8,17,'.w./www/.w.',{'w':W})
    s.out(K)
    # one big claw up where the leaf was: the fixed finger, the moving one, a dark gap
    A=poly(bz((21.6,12.6),(20.4,5),(25,2),(28.6,1))+bz((28.6,1),(26.4,5),(27.6,8),(28,8.6)))
    B=poly(bz((21.6,12.6),(27,14.6),(33,11),(32.6,4.4))+bz((32.6,4.4),(30.4,6.6),(28.6,8),(26,8.4)))
    a=A|B;a={q for q in a if q[0]<33 and q[1]>0};s.put(grow(a),K,0)
    for q in a:
        v=(q[0]-26.6)*-.5+(q[1]-8)*-.6;s.p[q]='#ff9a8c' if v>2.4 or (v>1.6 and (q[0]+q[1])&1) else '#e63946' if v>-1.8 else '#b02a40'
    for x,y in((26,5),(29,7),(24,8)):s.p[(x,y)]='#fff3e6' if (x,y)!=(24,8) else '#ffc9bd'
    return s.img()
def pear(): # a blobfish
    s=S(6);K='#755c5f'
    s.ball(s.n,['#ffe6d2','#f9c9ae','#e3a78f','#bd8274'],t=(.93,.52,.14),dw=.06)
    # the brow and cheeks sagging down
    for p in(((4,14),(8,10),(14,12)),((24,11.6),(30,9.6),(34,14)),((3,28),(6,33),(11,32)),((35,27),(32,33),(27,32.4))):
        a=line(bz(*p));s.put(a,'#c98d7c');s.put({(x,y-1) for x,y in a},'#ffe6d2')
    for x,y in((8,7),(28,6),(31,16),(16,5),(22,8),(5,24),(33,24)):s.st(x,y,'o',{'o':'#b5735e'})
    # the mouth, a long tired line, drawn under the nose
    mo=bz((6.6,31),(11,25.6),(27,25.2),(31.6,30.6));a=taper(mo,1.4,1.4,2.2);s.put({(x,y-1) for x,y in a},'#ffe0cc');s.put({(x,y+1) for x,y in a}|{(x,y+2) for x,y in a},'#d99583');s.put(a,K)
    # the nose
    n=ell(18.6,20.6,5.4,6.4)|ell(18.6,24,6,4.2);s.put(grow(n),'#c07f70');s.ball(n,['#ffeada','#fbcfb6','#eab29a','#cf9080'],t=(.86,.42,.02),c=(18.6,21.6),r=7.4);s.st(15,17,'ww/w.',{'w':W})
    s.st(5,17,'.....bb/.aKwab./.aKKab./.aaab../bbbbb../.bbb...',{'a':'#ffe0cc','K':K,'w':W,'b':'#cf9080'})
    s.st(26,16,'bb...../.baKw../.baKKa./..baaa./..bbbbb/...bbb.',{'a':'#ffe0cc','K':K,'w':W,'b':'#cf9080'})
    s.out(K);return s.img()
def pine(): # an Australian pineapplefish
    s=S(7);K='#4f3f35';c=22
    s.ball(s.n,['#fff0a0','#fbdc5e','#efc136','#c9962a'],t=(.92,.52,.14),dw=.06)
    # plates edged in black, each with its keel
    for j in range(-1,8):
        for i in range(-1,8):
            x,y=i*7+(3.5 if j%2 else 0)+1,j*5.4+5
            if s.d(x,y)<21 and not(8<x<36 and 15<y<37 and (y>21 or (x<18 or x>27) )):
                a=poly([(x-3.6,y),(x,y-3.2),(x+3.6,y),(x,y+3.2)]);s.put(line([(x-3.4,y),(x,y+3)])|line([(x,y+3),(x+3.4,y)]),'#6b5433');s.st(int(x)-1,int(y)-1,'l./.d',{'l':'#fffbd8','d':'#b5832a'})
    m=ell(22,29,6.4,7);s.put(ell(22,29,9,9.4),'#fbdc5e');s.dith(ell(22,29,9,9.4)-ell(22,29,8,8.4),'#efc136');s.put(ell(22,29,7.6,8.2),'#c9962a');s.put(m,K);
    # the lights it carries by its jaw
    for x in(10,31):s.put(ell(x+1.5,33.5,2.6,2),'#6b5433');s.put(ell(x+1.5,33.5,1.8,1.2),'#38d6b0');s.st(x+1,33,'w',{'w':'#eafff8'})
    for x in(10,27):s.put(ell(x+3.5,20.4,4.6,3),'#fff0a0');s.st(x,20,'K.....K/.KKKKK.',{'K':K});s.st(x+1,18,'yyyyy/yyyyy',{'y':'#efc136'})
    # side fins
    for f in(1,-1):
        X=lambda v:v if f>0 else 44-v
        a=poly([(X(1),24),(X(7),26),(X(5),31),(X(2),33)])&s.n;s.put(grow(a),'#6b5433');s.put(a,'#fff0a0');s.put(line([(X(2.5),26),(X(5.5),28)])&a,'#efc136');s.put(line([(X(2.5),29),(X(4.8),30)])&a,'#efc136')
    s.out(K)
    # the spines on its back, alternately leaning, where the crown was
    for i,(x,dx,h) in enumerate(((12,-3,8),(17,-1.6,10),(22,.4,11),(27,2,10),(32,3.4,8))):
        a=poly([(x-2.2,11.6),(x+dx,11.6-h),(x+2.2,11.6)]);a={q for q in a if q in s.m or q in s.n};s.put(grow(a)&s.m,'#28601e',2);s.put(a,'#38862a',2);s.put({q for q in a if (q[0]-1,q[1]) not in a},'#7bc950',2)
    s.seal(K);return s.img()
def peach(): # a jellyfish
    s=S(8);K='#754e6d';c=23
    s.ball(s.n,['#ffe0eb','#ffc2d8','#ffa3c4','#d580a8'],t=(.93,.55,.14),dw=.06)
    # the four rings in its bell
    for x,y,a in((14,8.6,-24),(23,6.6,0),(32,8.6,24)):
        o=ell(x,y,4,2.8,a);s.put(o,'#f06a9b');s.put(ell(x,y+.4,2.6,1.5,a),'#ffc2d8')
    s.put(line(bz((5,17),(7,9),(13,4.6))),W);s.st(4,20,'w',{'w':W})
    # below the bell: dark water and the arms trailing in it
    ed=lambda x:33.4+1.6*abs(math.sin(x*.42))
    lo={q for q in s.n if q[1]>ed(q[0])};s.put(lo,'#8a4a80')
    for k,x in enumerate(range(5,43,5)):
        p=[(x+1.7*math.sin(y*.55+k*1.4),y) for y in range(33,46)];a=taper(p,3.4,2)&lo;s.put(a,'#ffa3c4' if k%2 else '#ffc2d8');s.put({q for q in a if (q[0]+1,q[1]) not in a},'#e07aa6')
    fr={q for q in s.n if ed(q[0])-2.6<q[1]<=ed(q[0])};s.put(fr,'#ffe0eb');s.put({q for q in fr if q[1]>ed(q[0])-1},'#d1588c');s.put({q for q in s.n if ed(q[0])-3.6<q[1]<=ed(q[0])-2.6},'#f28bb0')
    s.st(4,14,'.bb.b../wwKK.b./wwKKb../KKKK.../pp...../..p....',{'b':'#e07fa8','w':W,'K':K,'p':'#ff7f9c'})
    s.st(21,16,'..b.b.../.b.b.b../b.b.b.b./.KKKKK.b/K.....K.',{'b':'#e07fa8','K':K})
    s.st(9,21,'.KK..../KrrrK../Krrpk../.KrrK../..KKp../.KrrrK./.KrwrK./.KrrK../..KK...',{'K':K,'r':'#e8517a','p':'#ff8fab','k':'#e07fa8','w':'#ffd0dc'})
    s.dith(ell(26,24.6,3.4,1.8),'#ff7fa6')
    s.out(K);return s.img()
def rock(): # a green turtle, tucked in
    s=S(9);K='#4c5a48';c=26
    # its shell fills the upper right
    s.ball(s.n,['#cdeb9a','#9ccb6a','#6fa552','#4c7f45'],t=(.93,.56,.16),dw=.06)
    cs=[(30,13),(41,22),(19,8.4),(43.6,33.4),(29,25),(18,18.6),(39,11),(30,2.6),(49,22)]
    for q in s.n: # scutes: nearest centre, a pale seam between
        d=sorted((math.hypot(q[0]+.5-x,q[1]+.5-y),i) for i,(x,y) in enumerate(cs));g=d[1][0]-d[0][0]
        if g<1.5:s.p[q]='#eaf7c4' if q[0]+q[1]<58 else '#c3dd94'
        elif g<2.7:s.p[q]='#4c7f45' if (q[0]+.5>cs[d[0][1]][0]) or (q[1]+.5>cs[d[0][1]][1]) else '#cdeb9a'
        elif 3<d[0][0]<4 and (q[0]+q[1])&1:s.p[q]='#b8dd80'
    # the head: pale netted skin across the lower left
    ln=lambda x:bz
    def hd(q):
        u=(q[0]+.5-26+q[1]+.5-26)/1.414;v=(-(q[0]+.5-26)+(q[1]+.5-26))/1.414;return v>-7.6+(u/20)**2*3.4-1.6*math.cos(u*.12)
    h={q for q in s.n if hd(q)};rm=grow(grow(h))-h;s.put(grow(rm),'#3c6438');s.put(rm,'#f2e3a4');s.put({q for q in rm if (q[0]*3+q[1])%7==0},'#c9a95c')
    s.ball(h,['#eefbd8','#d6efb4','#b5d98c','#8fb873'],t=(.8,.42,.02),dw=.06)
    for x,y in((13,20),(19,26),(25,31),(31,34),(18,20),(24,25),(6,30),(11,38),(20,44),(30,47),(15,26),(28,28),(7,24),(16,42),(36,33),(26,47)):s.put(ell(x,y,1.9,1.3,30)&h,'#9cc67a');s.put({(x,y)},'#7fae62')
    m=taper(bz((4,23),(10.6,35.4),(21.6,42.6),(38.6,45.6)),1.2,2.2,3.4);s.put(grow(m),'#eefbd8');s.put(m,K)
    for x,y in((9.5,13.5),(40.5,37.5)):
        s.put(ell(x,y,4.4),'#8fb873');s.put(ell(x,y,3.6),'#eefbd8');s.put(ell(x,y,2.8),'#38352f');s.st(int(x)-0,int(y)-2,'ww/.w',{'w':W})
    s.out(K);return s.img()
def melon(): # a parrotfish in full lipstick
    s=S(10);c=30;K='#0e3b34'
    s.ball(s.n,['#9cf0a0','#43d08a','#1fae7a','#148066'],t=(.93,.54,.12),dw=.06)
    # rows of big scales, every other row in the rind's dark green
    for j in range(12):
        y=j*5.2+2
        for i in range(-1,10):
            x=i*7+(3.5 if j%2 else 0)+1
            if s.d(x,y)>31:continue
            a=ell(x,y,3.9,4.4)&{q for q in s.n if q[1]+.5>y-1}
            dk=(int((x+2.4*math.sin(y*.3))/9))%2==0
            for q in a:
                v=(q[0]+.5-30)*-.5+(q[1]+.5-30)*-.62
                if dk:s.p[q]='#2f9a3a' if v>8 else '#1f7f34' if v>-9 else '#17602e'
            ar=a-{(x2,y2-1) for x2,y2 in a};s.put(ar,'#0f6a4c' if not dk else '#114a26')
    # rosy face markings round the eyes and off the lips
    for p in(((4,26),(12,16),(23,17),(27,26)),((31,22),(36,11.6),(48,12),(55,21)),((6,34),(10,33),(14,37))):
        a=taper(bz(*p),1.4,1.4,2.6)&s.n;s.put(grow(a),'#0f6a4c');s.put(a,'#ff9d6b');s.put({q for q in a if (q[0],q[1]-1) not in a},'#ffd0a0')
    fa=ell(17,27,9.5,7.4)|ell(40.6,24.4,10.4,7.6);
    lid(s,10,27,12.6,['#ffd9f0','#ff8fd0','#c94fb0'],K,'#0f6a4c');lid(s,33,24,14,['#ffd9f0','#ff8fd0','#c94fb0'],K,'#0f6a4c')
    # lips and the beak of teeth
    up=bz((14.6,38),(21,38.4),(27,34.4),(30.4,37))+bz((30.4,37),(35,32.6),(42,33.6),(48,33.6));dn=bz((48,33.6),(46,47),(34,52),(26,50))+bz((26,50),(18,48),(15.4,43),(14.6,38))
    M=poly(up+dn);s.put(grow(M),K);s.ball(M,['#ff9ac0','#ff4f8b','#c9246a'],t=(.72,.42),dw=.06)
    t2=poly(bz((18,40.4),(25,41),(30,40),(45,36.4))+bz((45,36.4),(42.6,45),(34,48),(27,47.4))+bz((27,47.4),(21,46),(18,40.4)));s.put(grow(t2)&M,'#6a1240');s.put(t2,'#f3fffb')
    md=line(bz((18,43),(28,44.6),(45,39.6)));s.put(md&t2,'#6a1240')
    s.put({q for q in t2 if (q[0]-21)%6==0 and q not in md},'#a8d4cc');s.put({(x,y-1) for x,y in dn and [q for q in t2 if (q[0],q[1]+1) not in t2]}&t2,'#cfe9e2')
    # side fins and the fin along its back
    for f in(1,-1):
        X=lambda v:v if f>0 else 60-v
        a=poly([(X(1),36),(X(9),40),(X(12),46),(X(9),52),(X(4),46)])&s.n;s.put(grow(a),K);s.put(a,'#ff9d6b')
        for p in(((2,37.6),(10.6,45)),((2.4,40.6),(10,48)),((4,45),(9,51))):s.put(line([(X(p[0][0]),p[0][1]),(X(p[1][0]),p[1][1])])&a,'#ff4f8b')
    d={q for q in s.n if q[1]<6.6+1.2*math.sin(q[0]*1.3) and 14<q[0]<46};s.put(grow(d),K);s.put(d,'#ff9d6b');s.put({q for q in d if q[0]%4==0},'#ff4f8b');s.put({q for q in d if q[1]<3},'#ffd0a0')
    s.out(K,'#1c5a4a','#082a26');return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
