"""Sweet Tooth: the pudding trolley. Every fruit is the dessert it would like to be"""
from kit import *
def cherry(): # a sugared gumdrop
    return raw(0,"""
.....aa.....
...aaLfaa...
..aLffffga..
.affffgKwga.
.afffggKKga.
affKwggggLha
aLfKKgggggha
afggggggKgha
.agLgKKKgLa.
..agggggha..
...aaLhaa...
.....aa.....""",dict(a='#752c4c',f='#ff93a9',g='#ff5f7d',h='#d8406a',L='#ffe3ea',w='#ffffff',K='#752c4c'))
def straw(): # an iced doughnut, its hole the open grin
    s=S(1);K='#754362';s.ball(s.n,['#ecb878','#d99a58','#b9753f'],t=(.8,.35))
    ic={q for q in s.n if s.d(*q,7.8,7.6)<5.9+.7*math.sin(math.atan2(q[1]-7,q[0]-7)*7+.6)}
    s.ball(ic,['#ffd0de','#ffa3bb','#ff8fab','#e4708f'],t=(.93,.62,.2),dw=.03)
    s.st(3,6,'.KK./K..K',{'K':K});s.st(9,6,'.KK./K..K',{'K':K})
    s.st(4,8,'Kddddddk/KkkkkkkK/.KkkkkK./..KKKK..' if 0 else 'K......K/KKKKKKKK/.KKKKKK./..kkkk..',{'K':K,'k':'#b9753f'})
    for x,y,c in((4,3,'h'),(8,2,'b'),(11,4,'h'),(7,5,'g'),(2,8,'g'),(12,10,'b'),(4,12,'h'),(10,12,'g'),(7,13,'b')):s.st(x,y,c,{'h':'#fff0aa','g':'#7bc950','b':'#ffffff'})
    s.out(K);return s.img()
def grape(): # a wobbly jelly with a dollop of cream
    s=S(2);K='#5a4078';s.ball(s.n,['#d9bfff','#b388eb','#9a6fd8','#7d55b8'],t=(.94,.5,.14),dw=.04)
    # the mould's flutes, brighter where the light comes through
    for k in range(-3,4):
        p=[(10+k*3.1*math.sqrt(max(0,1-((y-10)/10.4)**2)),y) for y in range(5,20)];s.put(line(p),'#c9a6f7' if k<1 else '#8a5fc9')
    s.put({q for q in s.n if q[1]>=17},'#7d55b8');s.dith({q for q in s.n if q[1]==16},'#7d55b8')
    for x,y,r in((7,3.6,2.4),(13,3.6,2.4),(10,2.6,2.8)):
        e=ell(x,y,r);s.ol(e,'#8a6fb0');s.ball(e,['#ffffff','#f6ecff','#d9c8ee'],t=(.5,.1),c=(x,y),r=r,dw=.02)
    m=ell(9.4,11.6,6.4,4.8,-12)&{q for q in s.n if q[1]+.5>11.6-(q[0]-9)*.26};s.put(m,K)
    for x,y in((4,6),(13,5)):s.st(x,y,'.KK./KKwK/KKKK' if 0 else 'KKw/KKK/.K.' if 0 else 'Kw/KK/KK',{'K':K,'w':'#ffffff'})
    s.out(K);return s.img()
def lemon(): # a lemon tart with toasted meringue
    s=S(3);K='#755127';s.put(s.n,'#d99a4a')
    for k in range(20):
        a=math.radians(k*18);x,y=12+math.cos(a)*10,12+math.sin(a)*10;e=ell(x,y,1.3);s.put(e,'#e9b566' if x+y<27 else '#c07f38')
        if k%2:s.put(line([(12+math.cos(a)*9,12+math.sin(a)*9),(x*1.02-.24,y*1.02-.24)]),'#a86a2e')
    s.put(ell(12,12,8.9),'#a86a2e');f=ell(11.8,11.8,8.6);s.ball(f,['#ffef8a','#ffd93b','#ffc61a','#eda900'],t=(.92,.55,.18),c=(12,12),r=10)
    # the meringue, three peaks with toasted tips
    for x,y,r in((7,6.6,2.7),(17,6,2.6),(12,5.2,3.5)):
        e=ell(x,y,r,r*.9);s.ol(e,'#c98a3e');s.ball(e,['#ffffff','#fff1d0','#f2d6a2'],t=(.55,.1),c=(x,y),r=r,dw=.02)
    s.st(6,3,'t./Tt',{'t':'#e0a04e','T':'#b8742f'});s.st(11,1,'t./Tt/.t',{'t':'#e0a04e','T':'#b8742f'});s.st(17,3,'t/T',{'t':'#e0a04e','T':'#b8742f'})
    s.st(4,9,'kwwKKKK./KwKKKKKK/KKKKKKK../.KKK....',{'K':K,'k':K,'w':'#ffffff'});s.st(15,8,'.wwKKK/KwKKKK/KKKKK.',{'K':K,'w':'#ffffff'})
    m=ell(14.8,15.8,2.6,3.6,-12);s.put(m,K);s.st(6,15,'yy',{'y':'#fff6b8'});s.st(8,17,'y',{'y':'#fff6b8'})
    s.out(K);return s.img()
def orange(): # a candied orange dipped in dark chocolate
    s=S(4);K='#733f26';s.ball(s.n,['#ffb964','#fca134','#fb8500','#d96f00'],t=(.93,.6,.22))
    for x,y in((8,4),(13,6),(17,3),(6,9),(20,6),(23,10),(10,8),(15,9),(4,13),(24,15)):s.st(x,y,'s',{'s':'#ffffff'});s.st(x+1,y+1,'t',{'t':'#ffd79a'})
    dip={q for q in s.n if q[1]>18.6-(q[0]-14)*.2+1.6*math.sin(q[0]*.9+.4)}
    dip|={q for q in s.n if q[0] in(7,8) and 17<q[1]<23}
    s.ball(dip,['#8a5232','#6b3a22','#522a18','#3c1d10'],t=(.72,.3,-.05),dw=.06);s.put({q for q in dip if (q[0],q[1]-1) not in dip},'#a86a42')
    e1=ell(11.4,14.2,4.4,3.7)-ell(11.8,18,3.4,3.4);e2=ell(21.2,12.2,4,3.7)-ell(22,16,3.2,3.3)
    for e in(e1,e2):s.ol(e,'#ffbe70');s.put(e,K)
    s.st(12,12,'w./.w',{'w':'#ffffff'});s.st(22,9,'w./.w',{'w':'#ffffff'})
    mo=line(bz((6,19.4),(10,26.4),(20,24),(23.6,17.4)));s.put(mo,'#ffb964');s.put({(x,y+1) for x,y in mo},'#2a120a')
    s.st(18,21,'hh./..h',{'h':'#c98a5c'})
    s.out(K,None,'#3c1d10');s.st(12,1,'dd./dde./.dde/..ee',{'d':'#38b000','e':'#358f0d'},0);return s.img()
def apple(): # a toffee apple, the stick where the stalk was
    s=S(5);K='#6c253e';s.ball(s.n,['#f4737c','#e63946','#c02f42','#8f2136'],t=(.95,.5,.12))
    # toffee poured from the stick, running down in fingers
    def edge(q):
        u=((q[0]-q[1]))/1.414;v=(q[0]+q[1]-34)/1.414;return u>4.2+2.6*math.sin(v*.62+.5)+1.1*math.sin(v*1.5)
    t={q for q in s.n if edge(q)};s.put(grow(t),'#7a1c30');s.ball(t,['#ffd98a','#f5ab3d','#d9822b','#a85a1c'],t=(.995,.6,.3),L=(.1,-.7,.6),dw=.035)
    for x,y in((24,3),(27,10),(23,8),(30,14),(20,4),(29,19),(26,15),(17,2),(31,22),(22,12)):s.st(x,y,'nm/mo',{'n':'#fff0c8','m':'#e8c78a','o':'#a8763a'})
    # shine on the hard shell
    s.put(line(bz((3.4,13),(4,7),(9,3.4))),'#ffc9cd');s.st(3,16,'x',{'x':'#ffc9cd'})
    for x,y in((12.5,8.5),(23.5,24.5)):
        e=ell(x,y,3.6);s.ol(e,'#f4737c');s.put(e,K);s.st(int(x)-1,int(y)-3,'www./.www/..ww/...w',{'w':'#ffffff'})
    m=poly(bz((8.4,10),(4,18),(8,29),(20.4,27.6))+bz((20.4,27.6),(13,23),(11.4,16),(8.4,10)));s.put(m,K);s.st(8,17,'.w./www/.w.',{'w':'#ffffff'})
    s.out(K);st={(x+i,y) for x,y in((26,7),(27,6),(28,5),(29,4),(30,3),(31,2)) for i in(0,1)}
    s.ext(st,'#f3dcae','#8a6238');s.put({q for q in st if (q[0]-1,q[1]) not in st},'#fff6dc',0);return s.img()
def pear(): # a creme brulee, slightly burnt, like it feels
    s=S(6);K='#6a4a45'
    s.put(s.n,'#f3e8d8')
    for q in s.n:
        a=math.degrees(math.atan2(q[1]+.5-19,q[0]+.5-19))%15;t=q[0]+q[1]
        s.p[q]=('#ffffff' if t<30 else '#f3e8d8' if t<48 else '#d3c0ae') if a<9 else ('#e3d3c0' if t<44 else '#b8a392')
    s.put(ell(19,19,15.6),'#b8a392');s.put(ell(18.8,18.8,15),'#fbeccb');f=ell(18.8,18.8,14);s.ball(f,['#ffe09a','#f7c266','#e8a244','#c97c2e'],t=(.93,.55,.16),c=(19,19),r=16)
    # scorched patches
    for x,y,a,b,r in((26.4,9.4,5,3,32),(9,28.6,3,1.8,40),(31,26,1.5,3,10),(6.6,15,1.2,2.4,8)):
        e=ell(x,y,a,b,r)&f;s.dith(grow(e)&f,'#b8692a');s.put(e,'#b8692a');s.put(ell(x+.3,y+.2,a*.62,b*.55,r)&f,'#7d411d')
    # one tap of the spoon: a crack
    s.put(line([(14.5,6),(17,10.5),(15,14),(19,17.5),(18,20)])&f,'#8a4a1f');s.put(line([(17,10.5),(21,13),(22,16.5)])&f,'#8a4a1f');s.put(line([(18,10),(22,12.4)])&f,'#ffe9b0')
    s.st(6,19,'.....bb/.aKwab./.aKKab./.aaab../bbbbb../.bbb...',{'a':'#ffe09a','K':K,'w':'#ffffff','b':'#a8602a'})
    s.st(25,18,'bb...../.baKw../.baKKa./..baaa./..bbbbb/...bbb.',{'a':'#ffe09a','K':K,'w':'#ffffff','b':'#a8602a'})
    s.st(13,25,'..bbbbbbbb../.bbaaaaaabb./bbaaaaaaaabb/b.aaKKKaaa.b/b..aaaaaa..b',{'a':'#ffe09a','b':'#b8692a','K':K})
    s.out(K);return s.img()
def pine(): # an upside-down cake
    from cut import crown
    s=S(7);K='#725f4f';c=22
    s.ball(s.n,['#f7d98a','#eebf5c','#d99a3e','#b3742c'],t=(.9,.5,.14))
    for x,y in((4,14),(3,22),(5,30),(10,37),(18,40),(28,40),(35,35),(40,27),(40,17),(36,9),(8,8)):s.st(x,y,'o./.o',{'o':'#b3742c'})
    s.put(ell(c,c,18.4),'#a8641f');f=ell(21.8,21.8,17.8);s.ball(f,['#ffcf6a','#f2a838','#dd8a26','#b86a1c'],t=(.93,.55,.16))
    def ring(x,y,r,h,cherry=1):
        e=ell(x,y,r)&f;s.put(grow(e)&f,'#a8641f');s.ball(e,['#fff2a0','#ffe067','#f7ca3e','#dfa52c'],t=(.8,.4,0),c=(x,y),r=r)
        for k in range(16):
            a=math.radians(k*22.5+6);s.put(line([(x+math.cos(a)*(h+1.4),y+math.sin(a)*(h+1.4)),(x+math.cos(a)*(r-1.4),y+math.sin(a)*(r-1.4))])&e,'#efbb3a' if k%2 else '#fff6b8')
        if cherry:
            g=ell(x,y,h);s.put(grow(g)&f,'#a8641f');s.ball(g&f,['#ff8fa0','#e63946','#a81f38'],t=(.8,.3),c=(x,y),r=h);s.st(int(x-h*.4),int(y-h*.6),'w',{'w':'#ffffff'})
    ring(7,30.6,5.6,2);ring(37,30.6,5.6,2);ring(6.4,13,5,2);ring(37.6,13,5,2);ring(22,28.8,9.6,5.4,0)
    s.put(ell(22,28.8,6),'#a8641f');s.put(ell(22,29,5.3),K)
    for x in(11,26):s.put(ell(x+3.5,20.6,4.4,2.6),'#ffcf6a');s.st(x,20,'KyyyyyK/yKKKKKy' if 0 else 'K.....K/.KKKKK.',{'K':K});s.st(x+1,19,'yyyyy/yyyyy',{'y':'#f2a838'})
    s.out(K);crown(s);return s.img()
def peach(): # a peach melba: a scoop of ice cream, raspberry sauce, a wafer
    s=S(8);K='#754e6d';c=23
    s.ball(s.n,['#ffd9e6','#ffc0d6','#ffa9c8','#d98ab0'],t=(.93,.55,.12),dw=.06)
    # the scoop's rough drag marks
    for x,y,n in((6,24,5),(30,31,6),(33,25,5),(20,35,7),(36,20,4),(14,31,4),(26,38,6)):s.put(line(bz((x,y),(x+n/2,y+1.6),(x+n,y))),'#e79abb');s.put(line(bz((x+.6,y+1),(x+n/2,y+2.4),(x+n-.6,y+1))),'#ffd9e6')
    # the skirt where the scoop was pressed
    sk={q for q in s.n if q[1]>38.4+1.2*math.sin(q[0]*1.15)};s.put(grow(sk),'#c2749c');s.ball(sk,['#ffd9e6','#ffb7d0','#e091b5'],t=(.35,.1),dw=.06)
    # sauce
    sa={q for q in s.n if q[1]<8.4+max(0,4.6*math.sin((q[0]-3)*.42+.4))+ (6 if 28<=q[0]<=31 else 0)+(3 if 35<=q[0]<=37 else 0) and s.d(*q)<21.8}
    s.put(grow(sa),'#8f2450');s.ball(sa,['#ff7f9c','#e23f69','#bd2657','#961c4a'],t=(.92,.5,.1))
    s.put(line(bz((10,9),(13,5),(18,3.4))),'#ffd0dc');s.st(29,17,'w/w',{'w':'#ffb3c6'});s.st(21,3,'ww',{'w':'#ffd0dc'})
    # raspberry pips
    for x,y in((15,8),(24,7),(32,9),(27,4),(35,13)):s.st(x,y,'p',{'p':'#ffd98a'})
    s.st(4,19,'.bb.b../wwKK.b./wwKKb../KKKK.../pp...../..p....',{'b':'#e07fa8','w':'#ffffff','K':K,'p':'#ff7f9c'})
    s.st(21,21,'..b.b.../.b.b.b../b.b.b.b./.KKKKK.b/K.....K.',{'b':'#e07fa8','K':K})
    s.st(9,28,'.KK..../KrrrK../Krrpk../.KrrK../..KKp../.KrrrK./.KrwrK./.KrrK../..KK...',{'K':K,'r':'#e23f69','p':'#ff8fab','k':'#e07fa8','w':'#ffd0dc'})
    s.dith(ell(27,29.6,3.4,1.8),'#ff8fab')
    s.out(K)
    # a wafer stuck in at the back
    w=poly([(33,1.6),(38.4,0.4),(43.4,6.4),(38.6,14),(32,10)]) ;s.put(w,'#e9b566',0);s.put({q for q in w if (q[0]+q[1])%4==0 or (q[0]-q[1])%4==0},'#b8742f',0);s.put({q for q in grow(w)-w},K,0)
    s.put({q for q in w if (q[0]-1,q[1]) not in w},'#ffe0a0',0)
    s.put({q for q in s.n if q[1]>11 and q[1]<14 and 31<q[0]<40},'#bd2657');s.put({q for q in s.n if q[1]==14 and 31<q[0]<40},'#8f2450')
    return s.img()
def rock(): # melon pan, the scored melon bun
    s=S(9);K='#5b6157';c=26
    s.ball(s.n,['#eefbd6','#d3f0a8','#b8e088','#93bf6c'],t=(.92,.55,.14),dw=.06)
    # the scores, bowed over the bun both ways
    L=set()
    for k in range(-3,4):
        o=k*8.4;p=[]
        for i in range(49):
            t=(i-24)/24;v=t*24;u=o*math.sqrt(max(0,1-(t*.9)**2)) ;p.append((c+(u+v)/1.414,c+(v-u)/1.414))
        L|=path(p);L|=path([(c+(v2)/1.414,c+(u2)/1.414) for v2,u2 in [((o*math.sqrt(max(0,1-(((i-24)/24)*.9)**2)))+(i-24),(o*math.sqrt(max(0,1-(((i-24)/24)*.9)**2)))-(i-24)) for i in range(49)]])
    L&=s.n
    s.put({(x+1,y+1) for x,y in L}-L,'#fbffe9');s.put({(x+1,y) for x,y in L if x+y>40}-L,'#a3cf78');s.put(L,'#8a9a55')
    # baked gold along the bottom
    s.dith({q for q in s.n if q[1]>40 and s.d(*q)>19 and q not in L},'#e3c272');s.put({q for q in s.n if s.d(*q)>23 and q[1]>34 and q not in L},'#d9b05c')
    # sugar
    for x,y in((14,6),(22,10),(31,5),(38,12),(9,20),(27,17),(36,22),(44,20),(19,24),(30,29),(43,33),(24,37),(13,40),(33,46),(6,31),(20,16)):s.st(x,y,'w',{'w':'#ffffff'})
    e=poly(bz((4,21),(12,33),(22,41),(38,45.6))+bz((38,45.6),(24,45),(11,38),(4,21)));m=taper(bz((4.6,22),(12,35),(22,42),(37,45)),1.2,2,3.4);s.put(grow(m),'#eefbd6');s.put(m,K)
    for x,y in((9.5,12.5),(39.5,36.5)):
        s.put(ell(x,y,3.6),'#eefbd6');s.put(ell(x,y,2.6),K);s.st(int(x),int(y)-2,'w./.w',{'w':'#ffffff'})
    s.out(K);return s.img()
def melon(): # an ice cream bombe
    s=S(10);c=30;K='#143d18'
    s.ball(s.n,['#b9f08e','#7fdc4c','#4fc41f','#359a18'],t=(.93,.52,.1),dw=.06)
    # mint sauce drizzled down it like the rind's stripes
    for k in range(-3,4):
        o=k*8.6+1;p=[(c+o*math.sqrt(max(0,1-((y-30)/33)**2))+1.5*math.sin(y*.36+k*1.7),y) for y in range(6,57)]
        if k in(-2,0,2) or 1:
            a=taper(p,2.2,2.2,3.6)&s.n;s.ball(a,['#3f9a35','#26802a','#1a5f24','#154a20'],t=(.93,.52,.1),dw=.06)
    # piped pink cream round the foot
    for k in range(13):
        a=math.radians(33+k*114/12);x,y=c+math.cos(a)*27.2,c+math.sin(a)*27.2;e=ell(x,y,2.7);s.put(grow(e),'#b8446e');s.ball(e,['#ffffff','#ffd0de','#ff9dbb','#e2759b'],t=(.85,.45,0),c=(x,y),r=2.7,dw=.02)
    # whipped cream and a cherry on top
    for x,y,r in((21,8.6,5),(39,8.6,5),(26,6,5),(34,6,5),(30,9.6,5.6)):
        e=ell(x,y,r,r*.86);s.put(grow(e),'#a9b8c9');s.ball(e,['#ffffff','#fff8ee','#e6dfee'],t=(.5,.05),c=(x,y),r=r,dw=.03)
    e=ell(30,4.6,3.6);s.put(grow(e),'#7a1430');s.ball(e,['#ff7f8f','#e63946','#a81f38'],t=(.8,.2),c=(30,4.6),r=3.6);s.st(28,3,'ww/w.',{'w':'#ffffff'})
    lid(s,9.5,26,13,['#ffd0de','#ff8fb3','#d94f86'],K,'#1a5f24');lid(s,32,23.4,14.5,['#ffd0de','#ff8fb3','#d94f86'],K,'#1a5f24')
    up=bz((15,38),(21,38.4),(27,34.6),(30.4,37.4))+bz((30.4,37.4),(35,33),(42,34),(47.6,34));dn=bz((47.6,34),(45,45.6),(34,50),(26,48.4))+bz((26,48.4),(19,47),(16,43),(15,38))
    M=poly(up+dn);s.put(grow(M),K);s.ball(M,['#ff8fb3','#f0447a','#c2255c'],t=(.75,.45),dw=.05)
    t2=poly(bz((18,40),(25,41),(30,40),(45,36.4))+bz((45,36.4),(42,44),(34,46.6),(27,46))+bz((27,46),(21,45),(18,40)));s.put(grow(t2)&M,'#7a1440');s.put(t2,'#ffffff')
    s.put({q for q in t2 if q[1]>43-(q[0]-32)*.12},'#d9d9e6');s.put({q for q in t2 if (q[0]-20)%5==0},'#b9b6c9')
    s.out('#1d471f','#2f4e26','#0e2e0d');return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
