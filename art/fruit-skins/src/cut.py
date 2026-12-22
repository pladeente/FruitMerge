"""Fresh Cut: every fruit sliced open, its face made of what is inside it"""
from kit import *
def base(l,skin,skd,skl,pith,ramp,sw=1.6,pw=1,off=.35,L=(-.5,-.62,.6),t=(.86,.5,.16)):
    s=S(l);s.put(s.n,skin);c=s.c-off
    for q in s.n:
        if q[0]+q[1]>s.w*1.12:s.p[q]=skd
        elif q[0]+q[1]<s.w*.62:s.p[q]=skl
    R=s.c-1-sw+.6;s.cc=c;s.R=R-pw
    s.put(ell(c,c,R),pith);f=ell(c,c,R-pw);s.fl=f&s.n
    s.ball(s.fl,ramp,t=t,L=L);return s
def leaf(s,x,y,rows='d/ed/.e'):
    s.st(x,y,rows,{'d':'#38b000','e':'#358f0d','f':'#2f4e26','g':'#7bc950'},0)

def cherry():
    return raw(0,"""
.....ab.....
...aasdea...
..assffdea..
.asffffFKwa.
.asffffFKKa.
asKwfhqFfFsa
asKKfpqFfFsa
.asfffFFKsa.
.assKKKKFsa.
..assFFssa..
...aassaa...
.....aa.....""",dict(a='#752c4c',b='#1d471f',s='#d04262',f='#ffb0bd',F='#ff8ea3',K='#752c4c',w='#ffffff',d='#38b000',e='#38862a',h='#d99a58',p='#b87440',q='#8a552c'))
def straw():
    return raw(1,"""
......bbbb......
....bbcccddd....
...bccbccdcgdg..
..bccscbccscdg..
.jbcsffcbfcssdg.
.jssffFccFffssj.
jshfkkfwwfkkfssj
jsfkffkwPkffkfsj
jshFfffwwfffFhsj
jsfffFfwPfFfffsj
.jskFffwwffFksj.
.jsskkkkkkkkssj.
..jhsfkkkkfshj..
...jssffffssj...
....jjsssSjj....
......jjjj......""",dict(b='#38b000',c='#7bc950',d='#38862a',g='#2f4e26',j='#754362',k='#754362',s='#f25f82',S='#d0506f',h='#fff0aa',f='#ffb3c6',F='#ffd3de',w='#fff2f4',P='#ffdbe4'))
def grape():
    s=base(2,'#9570c4','#7a58a8','#b388eb','#e8d8fb',['#e6d2fc','#d3b4f8','#bd95f0','#a67de0'],1.2,1,t=(.93,.62,.25))
    # veins running out from the middle
    for a in range(0,360,40):
        t=math.radians(a+12);s.put(line([(10+math.cos(t)*4.6,10+math.sin(t)*4.6),(10+math.cos(t)*6.8,10+math.sin(t)*6.8)]),'#ecdcfe')
    # the pips are its eyes
    for x,y in((4,5),(13,4)):
        s.st(x-1,y-1,'.oo./oppo/opqo/oqqo/.oo.',dict(o='#caa0ee',p='#8a5a34',q='#5e3a22'));s.st(x,y,'w/',{'w':'#ffffff'})
    m=ell(9.2,12.2,6.2,3.6,-14)-{q for q in ell(9.2,12.2,6.2,3.6,-14) if q[1]+.5<11.3-(q[0]-9)*.26}
    s.put(m,'#5a4078')
    s.out('#5a4078');s.st(8,0,'bh/bbg/.gg',dict(b='#482c15',g='#7bc950',h='#358f0d'),0)
    s.st(8,2,'.bg/.gh',dict(b='#482c15',g='#7bc950',h='#358f0d'),0);return s.img()
def wheel(s,n,mem,c0,a0=8,core=1.6,wd=1):
    cx=cy=s.cc
    for k in range(n):
        t=math.radians(a0+k*360/n);s.put(line([(cx,cy),(cx+math.cos(t)*(s.R+.5),cy+math.sin(t)*(s.R+.5))],wd)&s.fl,mem)
    s.put(ell(cx,cy,core),c0)
def lemon():
    s=base(3,'#ffc535','#d0940f','#ffe955','#fff6cf',['#ffe14d','#ffd21f','#f5bd05'],1.4,1,t=(.7,.25))
    wheel(s,9,'#fff6cf','#fff6cf',12,1.5)
    K='#755127'
    # squinting eyes, lids and all, on Dee's slant
    s.put(ell(7.6,10.2,4.3,2.6),'#ffe98a');s.st(4,8,'kwwkkkkk/kwkkkkkk/kkkkkkk./.kkk....',{'k':K,'w':'#ffffff'})
    s.put(ell(18.4,7.6,3.5,2.6),'#ffe98a');s.st(15,6,'.wwkkkk/kwkkkk./kkkkk..',{'k':K,'w':'#ffffff'})
    m=ell(15.2,15.3,2.6,3.9,-12);s.ol(m,'#fff3b0');s.put(m,K)
    # a pip or two
    for x,y in((8,16),(10,19)):s.st(x,y,'pq/pq',{'p':'#fffbe6','q':'#d8c48a'})
    s.out(K);s.st(11,1,'.ef/eef/.e.',{'e':'#38b000','f':'#2f4e26'},0);return s.img()
def orange():
    s=base(4,'#fb8500','#cd6d0d','#ffa83d','#fff0d6',['#ffc46b','#ffa62e','#ff9412','#ef7a00'],1.6,1.1)
    wheel(s,10,'#ffe3b8','#fff0d6',4,1.8)
    for x,y in((8,5),(19,4),(5,15),(21,19),(16,23),(9,22),(12,4),(4,10)):s.st(x,y,'g./.g',{'g':'#ffdf9e'})
    K='#733f26'
    e1=ell(11.6,14.4,4.6,3.9)-ell(12,18.4,3.6,3.6);e2=ell(21.6,12.2,4.2,3.9)-ell(22.4,16.2,3.4,3.5)
    for e in(e1,e2):s.ol(e,'#ffd08a');s.put(e,K)
    s.st(13,12,'w./.w',{'w':'#ffffff'});s.st(22,9,'w../.w./..w',{'w':'#ffffff'})
    mo=line(bz((5.4,17.4),(9,25.4),(20,22.6),(24.4,16.4)),1);s.put(mo|{(x,y+1) for x,y in mo if 8<x<21},K)
    s.out(K);s.st(12,1,'dd./dde./.dde/..ee',{'d':'#38b000','e':'#358f0d'},0);return s.img()
def apple():
    s=base(5,'#e63946','#972835','#ed707a','#ffd9c0',['#fffbe8','#fff3d0','#fbe3b0','#ecc98c'],1.9,1)
    K='#6c253e'
    # the bite of the stalk, top right, as on Dee's apple
    # the core: a flower of five seed pockets round the middle, on the apple's own tilt
    c=(21,14.2)
    s.put(ell(*c,6.4),'#fdebc0');s.dith(s.ol(ell(*c,6.4),'#f0d6a0'),'#fbe3b0')
    for k in range(5):
        a=k*72-36;ti=lambda r,o=0:(c[0]+math.sin(math.radians(a+o))*r,c[1]-math.cos(math.radians(a+o))*r)
        s.put(ell(*ti(3.5),2.3,1.5,a+90),'#dba869')
    for k in range(5):
        a=k*72-36;s.put(ell(*ti(3.6),1.5,.95,a+90),'#7a3b1e')
    s.put({(int(c[0]),int(c[1]))},'#fff6dc')
    # two big pips for eyes, shining
    for x,y in((13,8),(24,24)):
        e=ell(x,y,3.5,3.5);s.ol(e,'#d9a066');s.put(e,K);s.st(x-1,y-3,'www./.wwx/..ww/...w',{'w':'#ffffff','x':'#ffffff'})
    # the grin
    m=poly(bz((8.4,10),(5.2,17),(8,26),(20.4,28.4))+bz((20.4,28.4),(11.8,24),(11.4,16),(8.4,10)))
    m|=poly(bz((8.6,9.6),(3.4,18),(8,29.4),(20.8,27.2))+bz((20.8,27.2),(13,22),(12,17),(8.6,9.6)))
    s.put(m,K);s.st(9,17,'.w./www/.w.',{'w':'#ffffff'})
    s.out(K)
    s.ext({(28,7),(28,8),(27,8)},K);s.st(28,3,'..fgg/.fhg./.fgg./fhg../ii...',{'f':'#2f4e26','g':'#38b000','h':'#358f0d','i':'#461828'},0)
    return s.img()
def pear():
    s=base(6,'#eebd84','#aa8d73','#ffd6a5','#fff3d6',['#fff4d4','#fbe8bd','#f0d5a0','#dcb981'],2.1,1,t=(.9,.55,.2))
    K='#755c5f'
    # it has been left out: the cut is going brown along the bottom
    for q in s.fl:
        r=math.hypot(q[0]+.5-19,q[1]+.5-15)
        if r>18.4 or (r>16.6 and (q[0]+q[1])&1):s.p[q]='#c99b66'
    # grit in the flesh, where Dee's pear has its freckles
    for x,y in((10,9),(27,8),(29,14),(9,16),(6,20),(32,20),(24,31),(12,31),(20,35)):s.put({(x,y)},'#a9713a')
    # the core on its brow: the string of the stalk, the pocket, two pips
    c=(21,12.6);co=poly(rot(bz((21,6),(25,9),(25.6,13),(24,16.4))+bz((24,16.4),(21,19),(18,16.4))+bz((18,16.4),(16.4,13),(17,9),(21,6)),c,38))
    s.put(line([(15.4,6),(17,8)]),'#d9b071')
    s.dith(s.ol(co,'#e3c48c'),'#cda273');s.put(co,'#fff6da');s.dith({q for q in co if q[0]+q[1]>36},'#f0d5a0')
    for o in(-2.3,2.3):
        e=ell(*rot([(21+o,13)],c,38)[0],2,1,128+o*7);s.put(e,'#7a4526');s.put({min(e,key=lambda q:q[0]+q[1])},'#c08552')
    # tired eyes and their bags
    s.st(5,19,'.....bb/.aKwab./.aKKab./.aaab../bbbbb../.bbb...',{'a':'#f3d9a8','K':K,'w':'#ffffff','b':'#cda273'})
    s.st(26,18,'bb...../.baKw../.baKKa./..baaa./..bbbbb/...bbb.',{'a':'#f3d9a8','K':K,'w':'#ffffff','b':'#cda273'})
    # the tight little mouth
    s.st(12,25,'...bbbbbbbb.../..bbbbbbbbbb../.bb.aaaaaa.bb./bb.aaaaaaaa.bb/bb.aaKKKaaa.bb/bb..aaaaaa..bb/b............b',{'a':'#fff3d6','b':'#d1a677','K':K})
    s.out(K);s.st(12,3,'tu../stu./.stu/..ut',{'s':'#a9713a','t':'#9b6b34','u':'#733f26'},0);return s.img()
def pine():
    s=S(7);K='#725f4f';c=22
    # the peel, cut through: a scalloped brown and green edge
    s.put(s.n,'#bba564')
    for k in range(26):
        a=math.radians(k*360/26);x,y=c+math.cos(a)*20.4,c+math.sin(a)*20.4;s.put(ell(x,y,1.5),'#8a9a3c' if k%2 else '#d3be64')
    f=ell(c,c,18.6);s.put(f,'#fff3b8');f=ell(c,c,17.6);s.ball(f,['#fff0a0','#fbe06a','#f5cf45','#e0b234'],t=(.88,.5,.14))
    # fibres running to the middle
    for k in range(30):
        a=math.radians(k*12+3);r0,r1=(9.4,16.8) if k%2 else (12.5,17.4)
        s.put(line([(c+math.cos(a)*r0,24+math.sin(a)*r0),(c+math.cos(a)*r1,c+math.sin(a)*r1)]),'#fff3a8' if (k%4<2) else '#dfae38')
    # the ring's hole is its yawn
    m=ell(22,28.6,8.4,7.8);s.put(m,'#fdeb98');s.dith(m-shrink(m),'#e6bd45');s.put(ell(22,28.6,6.3,6),'#e6bd45');s.put(ell(22,29,5.3,5.2),K)
    # heavy eyes
    for x in(9,29):
        s.put(ell(x+2.5,20.4,3.6,2.6),'#fdeb98');s.st(x-1,19,'KyyyyyK/yKKKKKy',{'K':K,'y':'#d3b246'});s.st(x,18,'yyyyy',{'y':'#e6bd45'})
    s.out(K);crown(s);return s.img()
def crown(s):
    g,h,d='#7bc950','#38862a','#28601e'
    for p,w in(((22,8),(17,7),(12,12)),2.6),(((22,8),(28,7),(32,13)),2.6),(((22,7),(18,2),(14,4)),2.2),(((22,7),(27,2),(31,4)),2.2),(((22,8),(19,12),(18,17)),2.6),(((22,8),(25,12),(26,16)),2.6),(((22,7),(22,3),(23,1)),2.4):
        pt=bz(*p);a=taper(pt,w,.8);s.put(a,h,2);s.put({q for q in a if (q[0]-1,q[1]) not in a},g,2);s.put({q for q in a if (q[0]+1,q[1]) not in a and (q[0]-1,q[1]) in a},d,2)
def peach():
    s=base(8,'#ffafcc','#d08eac','#ffc5da','#ffe9d2',['#ffe6c0','#ffd5a4','#ffc18d','#f0a077'],2.3,1,t=(.9,.55,.14))
    K='#754e6d'
    # the red bleeding out from the stone, in rays
    c=(31,28);
    for k in range(22):
        a=math.radians(k*360/22);r=14.5 if k%2 else 12
        s.put(taper([(c[0]+math.cos(a)*q*.86,c[1]+math.sin(a)*q) for q in(7,9,11,r)],2.4,.8)&s.fl,'#f58a86')
    s.put(ell(*c,9.2,10.8)&s.fl,'#ea5f6c');s.put(ell(*c,8.4,10)&s.fl,'#a8344e')
    st=ell(c[0]-.4,c[1]-.4,7.4,9);s.ball(st,['#d99a5c','#b87443','#935430','#6e3b24'],t=(.8,.45,.05),c=c,r=9.5)
    s.ol(st,'#5e2a2a')
    for p in(((27,21),(24.6,26),(27,32)),((31,19.4),(28.4,24),(31.6,28),(29.6,36)),((35,22),(32.6,27),(35.6,31))):s.put(line(bz(*p))&st,'#5e2f1e')
    for x,y in((26,24),(29,31),(33,23),(33,33),(29,22)):s.put({(x,y)},'#efb878')
    # the seam still shows down the near side
    s.put(line(bz((21,3),(12,10),(13,22),(12.4,27))),'#f0a077')
    # wide eye, wink, kiss
    s.st(4,14,'.bb.b../wwKK.b./wwKKb../KKKK.../pp...../..p....',{'b':'#e39a80','w':'#ffffff','K':K,'p':'#ff8fab'})
    s.st(19,12,'..b.b.../.b.b.b../b.b.b.b./.KKKKK../K.....K./K.....K.' if 0 else '..b.b.../.b.b.b../b.b.b.b./.KKKKK.b/K.....K.',{'b':'#e39a80','K':K})
    s.st(8,27,'.KK..../KrrrK../Krrpk../.KrrK../..KKp../.KrrrK./.KrwrK./.KrrK../..KK...',{'K':K,'r':'#ed707a','p':'#ff8fab','k':'#e39a80','w':'#ffd0dc'})
    s.put(ell(17,34,2.8,1.6),'#ffb5a6');s.out(K)
    s.st(24,1,'d.../ed../de../dge./.dge/..gd/...d',{'d':'#38b000','e':'#38862a','g':'#7bc950'},0);return s.img()
def rock():
    s=S(9);K='#5b6157';c=26
    # netted rind, seen edge on
    s.put(s.n,'#dfe9bd')
    for q in s.n:
        if (q[0]+q[1])%4==0 or (q[0]-q[1])%5==0:s.p[q]='#b9c98f'
        if q[0]+q[1]>60 and s.p[q]=='#dfe9bd':s.p[q]='#b5e48c'
    s.put(ell(25.6,25.6,22.4),'#96b87a');s.put(ell(25.6,25.6,21.5),'#cfe89a');f=ell(25.6,25.6,20.6);s.put(f,'#ffdca0')
    f=ell(25.6,25.6,19.7);s.ball(f,['#ffc78a','#ffb066','#fb9a4b','#e5813a'],t=(.88,.54,.14))
    # flecks in the flesh
    for x,y in((22,9),(29,11),(35,15),(39,22),(33,21),(41,28),(27,17),(35,27),(14,36),(18,40),(24,44),(29,30),(11,31),(17,8),(43,20),(36,10)):s.st(x,y,'o./.o',{'o':'#ffd8a3' if x+y<56 else '#ffb066'})
    # the seed hollow is its long flat smile
    top=bz((5,22),(12,30),(20,37),(39,43.4));bot=bz((39,45.4),(20,48.4),(8,37),(5,22))
    m=poly(top+bot);s.put(grow(grow(m)),'#ffd08c');s.put(grow(m),'#d9702f');s.put(m,'#7c3a2a')
    pt=bz((6.6,25.6),(12.6,36),(22,42.6),(37.4,44.6),n=10)
    for i,(x,y) in enumerate(pt[1:-1]):
        a=52-i*6.4;e=ell(x+.3,y+.1,2.7,1.5,a+90);s.put(e&m,'#e0bd7a');s.put(ell(x-.1,y-.3,2.1,1,a+90)&m,'#fff1c4')
    # bead eyes on Dee's tilt
    for x,y in((9,13),(40,37)):
        s.put(ell(x,y,3.4),'#ffd59b');s.put(ell(x,y,2.9),'#d9702f');s.put(ell(x,y,2.3),K);s.st(x,y-2,'w./.w',{'w':'#ffffff'})
    s.out(K);return s.img()
def melon():
    s=S(10);c=30
    # rind: light and dark bands seen edge on, then the white, then the red
    for q in s.n:
        a=math.degrees(math.atan2(q[1]+.5-c,q[0]+.5-c));k=(a+math.hypot(q[0]-c,q[1]-c)*1.2)%30
        s.p[q]='#1a5418' if k<13 else '#38b000' if q[0]+q[1]<66 else '#358f0d'
    s.put(ell(29.6,29.6,26),'#a8dd7c');s.put(ell(29.6,29.6,25),'#eefbd8');s.dith(ell(29.6,29.6,25)-ell(29.6,29.6,24.2),'#d3f0b4')
    f=ell(29.6,29.6,24);s.put(f,'#ffb0b4');f=ell(29.6,29.6,23.2);s.ball(f,['#ff8088','#f9545f','#e63946','#c02a3c'],t=(.9,.5,.1),dw=.06)
    # seeds, a ring of drops all pointing in, two of them beauty spots
    for a,r in((-148,20.4),(-122,20),(-96,18.6),(-70,20.4),(-42,21.4),(-14,20.4),(10,20.6),(146,20.4),(170,19.4)):
        t=math.radians(a);x,y=29.6+math.cos(t)*r,29.6+math.sin(t)*r;e=ell(x,y,2,1.3,a)|ell(x-math.cos(t)*1.4,y-math.sin(t)*1.4,1.1,.8,a);s.put(e,'#2a1020');s.put({min(e,key=lambda q:q[0]+q[1])},'#8a5a68')
    K='#2a1020'
    for x,y,w in((9.5,22.6,12),(32,18.6,14)):lid(s,x,y,w,['#a8dd7c','#5fc22e','#358f0d'],K,'#a8203a')
    # the big painted smile
    up=bz((17,36.6),(22,37.4),(27,34),(30,36.6))+bz((30,36.6),(34,32),(41,33),(48,33));dn=bz((48,33),(46,45),(34,50),(26,48))+bz((26,48),(20,46.4),(18,42),(17,36.6))
    M=poly(up+dn);s.put(grow(M),K);s.put(M,'#9c1230')
    t2=poly(bz((19.6,39),(26,39.4),(30,39),(45.4,35.4))+bz((45.4,35.4),(43,43),(34,46.4),(27,45.4))+bz((27,45.4),(22,44),(19.6,39)));s.put(t2,'#ffffff')
    s.put({q for q in t2 if q[1]>42+(-(q[0]-32)*.12)},'#d9d9e6');s.put({q for q in t2 if (q[0]-20)%5==0 and q[1]<47},'#b9b6c9')
    s.put({q for q in shrink(M)-grow(t2) if q[1]<38 and q[0]<40},'#d0284a');s.st(26,47,'pppp',{'p':'#ff8fab'});s.st(22,38,'pp',{'p':'#ff8fab'})
    s.out('#1d471f','#2f4e26','#0e2e0d');return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
