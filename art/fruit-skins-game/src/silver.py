"""Silverware: the good drawer. Every fruit is a piece of silver, worked a different way, its face engraved"""
from mat import *
K='#2a2e48';D='#3a4060';W='#ffffff'
R=['#ffffff','#e6edf6','#bcc8da','#8d9ab3','#616c8a','#454d6c']
T5=(.965,.8,.5,.16,-.12)
def cherry(): # a polished bead, the room bent round it
    return raw(0,"""
.....af.....
...aacWWa...
..aWWbWfca..
.aWWbbbKwca.
.aWbbbbKKda.
adKwbbbbccda
adKKccccKdea
.accdddKeda.
.aeeKKKedca.
..adddccca..
...aaccaa...
.....aa.....""",dict(a=K,W=W,b='#dfe7f2',c='#b3c0d4',d='#8d9ab3',e='#5f6a8b',f='#454d6c',w=W,K=K))
def straw(): # a sugar caster, pierced where its seeds were, a cut leaf cap
    return raw(1,"""
......aaaa......
....aaWWceaa....
...afWcfWcffa...
..aWcffWWcfWca..
.aafcbbfcbcffga.
.aWbKbbbbccKdga.
abbKbKcccdKdKega
abbbbbbccccddgga
abkbbbccckcddkga
abbbKccccccKdgga
.abbKKcckdKKgga.
.acbkKKKKKKdgga.
..accdKKKKdkga..
...accckdddga...
....aadddgaa....
......aaaa......""",dict(a=K,W=W,b='#e6edf6',c='#c9d4e3',d='#a3afc6',e='#8d9ab3',f='#4f5878',g='#6e7a9a',K=K,k='#7f8ca8'))
def grape(): # hammered silver
    s=S(2);s.ball(s.n,R,t=T5)
    o,_=cells(s,4.1,5,.5,1);b=face(2);nr=near(2,1)
    for q,(i,e,d) in o.items():
        if q in nr:continue
        cx,cy=_[i];v=lat(s,cx,cy)
        if e<1.05:s.p[q]=R[3] if v>.45 else R[4] if v>.1 else R[5]
        elif q[0]+.5<cx and q[1]+.5<cy:s.p[q]=R[2] if v>.45 else R[3]
        elif q[0]+.5>cx and q[1]+.5>cy and d>.8:s.p[q]=R[0] if v>.3 else R[1] if v>.05 else R[2]
    cut_in(s,b['m'],K,R[0]);ew(s,2,K)
    s.out(K);s.st(8,0,'Kd/Kd/.dK',{'K':K,'d':R[3]},0);l=P('3:9,10;4:8,9');s.put(l,R[1]);s.put(P('3:8;4:10;5:9'),K);return s.img()
def lemon(): # a fluted dish with a polished middle
    s=S(3);c=12;n=16
    for q in s.n:
        dx,dy=q[0]+.5-c,q[1]+.5-c;r=math.hypot(dx,dy);a=(math.degrees(math.atan2(dy,dx))+11)%(360/n)/(360/n);v=lat(s,*q)
        w=(dx*-.6+dy*-.75)/max(r,.1)
        i=1 if a<.34 else 2 if a<.67 else 4
        if v<.25:i+=1
        if a>.86:i=5
        s.p[q]=R[min(5,i)]
    f=ell(12,12.2,8.7);s.put(grow(f)&s.n,K);shade(s,f,R[:5],chrome(-.5,.3,.3),c=(12,12.2),r=9.4)
    s.put(P('5:7-10;6:6,7'),W)
    b=face(3);cut_in(s,b['e'][0]|b['e'][1]|b['m'],K,R[0]);ew(s,3,K)
    s.out(K);l=P('1:12,13;2:11-13;3:11,12');s.put(grow(l)-l,K);s.put(l,R[2]);s.put(P('2:11;1:12'),W);return s.img()
def orange(): # a tea ball, pierced all over, with its clasp
    s=S(4);s.ball(s.n,R,t=T5,dw=.04);nr=near(4,1)
    for y in range(2,27,3):
        for x in range(1+(y//3)%2*2,28,4):
            u=14+(x-14)*1.0
            if (x,y) in s.n and (x,y) not in nr and s.d(x,y)<12.4:s.put([(x,y)],D);s.put([(x+1,y+1)],R[0] if lat(s,x,y)>.35 else R[2])
    b=face(4);cut_in(s,b['m'],K,R[0]);s.put(grow(b['e'][0]|b['e'][1])-b['e'][0]-b['e'][1],R[1]);ew(s,4,K)
    s.out(K)
    l=P('3:11-13;4:11-14;5:12-15;6:13-15;7:15');s.put(grow(l)-l,K);s.put(l,R[2]);s.put(P('3:11,12;4:13;5:14;6:15'),W);s.put(P('5:12;6:13,14'),R[3]);return s.img()
def apple(): # mirror polish: the window and the table in it
    s=S(5);shade(s,s.n,R,chrome(-.62,.1,.1,.9),dw=.03)
    # the window
    w=poly([(18,3.4),(23.4,4.6),(26.6,9.6),(20.4,10.6)]);s.put(w,W);s.put(line([(21,3.6),(23.4,10.4)])&w,R[3]);s.put(line([(18.6,7),(25.4,7)])&w,R[3])
    s.put(line(bz((3,20),(5.6,26),(9.6,29.6))),R[1])
    b=face(5)
    for e,r in zip(b['e'],b['r']):s.put(grow(r),R[4]);s.put(r,R[1]);s.put(e,K)
    for g in b['g']:s.put(g,W)
    cut_in(s,b['m'],K,W);s.put(b['t'],W)
    s.out(K);l=poly([(27,8.6),(27.6,5),(31,3),(32,4.4),(30.6,8)]);s.put(grow(l)-l,K,0);s.put(l,R[2],0);s.put({q for q in l if (q[0]-1,q[1]) not in l},W,0);s.put({q for q in l if (q[0]+1,q[1]) not in l},R[4],0);s.put(P('8:26,27;9:27'),K);return s.img()
def pear(): # tarnished: nobody has polished it in years, bar one wipe
    s=S(6);T=['#e9e2dc','#cbc0bd','#a59aa0','#7c7384','#5a546c','#443f58'];s.ball(s.n,T,t=(.95,.66,.34,.06,-.2),dw=.04)
    B='#8f7a6c';B2='#6c5a62'
    for x,y,a,b,r in((31.4,10,4.4,6.4,-40),(5.4,28,3,5.4,-20),(33.6,27.6,2.4,5,14),(19,35.4,7,1.6,0),(24,13,2.2,1.4,20)):
        e=ell(x,y,a,b,r)&s.n;s.dith(grow(e)-e,B);s.put(e,B);s.put(ell(x+.8,y+.6,a*.55,b*.55,r)&s.n,B2)
    w=taper(bz((5,15.6),(9,8.4),(22,6)),3,2.6,5.4)&s.n;s.put(w,R[1]);s.put(taper(bz((6.4,13.8),(10.6,8),(21,5)),1,1,2.2)&w,W);s.put({q for q in w if (q[0],q[1]+1) not in w},R[2])
    b=face(6);z=b['z'];s.put(z,T[3]);s.put({(x,y-1) for x,y in z}-z,T[1])
    for g in b['b']:s.put(g,T[4]);s.put({(x,y+1) for x,y in g}-g,T[1])
    for l in(line([(6,18.4),(10,17.6)]),line([(27,16.6),(31,17.6)])):s.put(l,T[4])
    cut_in(s,b['m'],K,W);ew(s,6,K)
    s.out(K);st=line(bz((13.6,3),(14.4,5),(16,7.6)),2);s.put(grow(st)&s.n,K);s.put(st,R[3]);s.put({q for q in st if (q[0]-1,q[1]) not in st},W);return s.img()
def pine(): # cut like crystal, each lozenge a little pyramid, under an acanthus crown
    s=S(7);nr=near(7,1);c=22;p=6.6
    def uv(q): # the lattice bows round the ball
        dx,dy=(q[0]+.5-c)/22.6,(q[1]+.5-c)/22.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*13.6;X,Y=dx*k,dy*k*.86;return (X+Y)/p+.5,(X-Y)/p+.5
    for q in s.n:
        u,v=uv(q);fu,fv=u-math.floor(u),v-math.floor(v);a,b=fu-.5,fv-.5;L=lat(s,*q)
        # four facets: which side of the lozenge the pixel is on
        if abs(a)>.42 or abs(b)>.42:i=4
        elif abs(a)>abs(b):i=1 if a<0 else 3
        else:i=2 if b<0 else 1
        if L<.5:i+=1
        if L<.1:i+=1
        i=min(5,i)
        s.p[q]=R[i]
    b=face(7);s.put(b['r']&s.n,R[1]);shade(s,b['r'],R[1:5],lambda nx,ny,z:.5+.5*(nx*.6+ny*.7),c=(22,31.6),r=8);s.put(grow(b['r'])-b['r'],K)
    s.put(grow(b['m']),R[4]);cut_in(s,b['m'],K,W)
    for e,l,x in zip(b['e'],b['l'],(11.5,32.5)):
        d=ell(x,20.8,4.4,3.4);s.put(grow(d),K);shade(s,d,R[:4],lamp(a=.2),c=(x,20.8),r=4.4);cut_in(s,e|{(int(x)-3,20),(int(x)+3,20)},K,W)
    s.out(K);crown(s,K,(W,R[1],R[3]));return s.img()
def peach(): # a locket: its seam runs down the cleft, a sprig engraved on the lid
    s=S(8);c=23;s.ball(s.n,R,t=T5,dw=.03,r=21)
    rg={q for q in s.n if s.d(*q)>19.2};s.put(rg,R[4]);s.put({q for q in s.n if 18.2<s.d(*q)<=19.2},K)
    for k in range(40): # the beaded edge
        a=math.radians(k*9);x,y=c+math.cos(a)*20.6,c+math.sin(a)*20.6;e=ell(x,y,1.25);v=lat(s,x,y);s.put(e,R[1] if v>.3 else R[2]);s.put([(int(x-.6),int(y-.6))],W if v>.1 else R[1])
    b=face(8);f={q for q in b['f'] if s.d(*q)<19}
    for k,cl in((1,R[4]),(2,R[3]),(3,R[2])):s.put({(x+k,y) for x,y in f if s.d(x+k,y)<18.2},cl)
    s.put(f,K);s.put({(x-1,y) for x,y in f}-f,W)
    # one rose engraved on the lid: petals, a curl for its heart, three leaves
    for (x,y),(u,v) in(((30,35),(23,36.6)),((36,27),(39.4,21.4)),((37,33),(39.6,36))):
        l=taper(bz((x,y),((x+u)/2+.8,(y+v)/2-.8),(u,v)),1.4,1,4);l&={q for q in s.n if s.d(*q)<18};s.ol(l,K)
        for q in l:s.p[q]=R[1] if lat(s,*q)>.3 else R[2]
        s.put(path([(x,y),(x+(u-x)*.75,y+(v-y)*.75)])&l,R[4])
    fx,fy=32.6,30.6
    for a in(126,54,198,-18,-90):
        x,y=fx+math.cos(math.radians(a))*3.7,fy+math.sin(math.radians(a))*3.7;p=ell(x,y,2.5);s.put(grow(p),K);s.put(p,R[1]);s.put({q for q in p if q[0]+q[1]+1<x+y-1},W);s.put({q for q in p if q[0]+q[1]+1>x+y+2},R[2]);s.put(path([(x,y),(fx,fy)])&p,R[3])
    c0=ell(fx,fy,1.7);s.put(grow(c0),K);s.put(c0,R[2]);s.put([(int(fx-1),int(fy-1))],W)
    s.put(b['h'],R[3]);cut_in(s,b['e'][0]|b['e'][1],K,W);ew(s,8,K);s.put(b['c'],R[3])
    s.put(b['m'],R[3]);s.put(b['k'],K);s.put(P('27:8,9;31:9;32:9'),W);s.put(P('28:11;29:11;32:11;33:11'),R[4]);s.put({(12,y) for y in range(27,33)}&s.n-b['f'],R[1])
    # the clasp
    cl={(x,y) for x in range(42,45) for y in range(20,26)};s.put(grow(cl),K);s.put(cl,R[1]);s.put({(44,y) for y in range(20,26)}|{(x,25) for x in range(42,45)},R[3])
    s.out(K);l=leafy(s,bz((23.6,1),(27,3),(27,8.6)),3,K,(W,R[2],R[4]));return s.img()
def rock(): # woven silver strip, like a bread basket
    s=S(9);c=26;nr=near(9,1)
    for q in s.n:
        dx,dy=(q[0]+.5-c)/26.6,(q[1]+.5-c)/26.6;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*18.5;X,Y=dx*k,dy*k
        u,v=X/4.6+50.5,Y/4.6+50.5;iu,iv=int(u),int(v);fu,fv=u-iu,v-iv;L=lat(s,*q)
        a,b=(fu,fv) if (iu+iv)&1 else (fv,fu) # a runs along the strip, b across it
        if b<.13 or b>.87:i=5
        else:
            i=1 if .28<a<.72 else 2 if .14<a<.86 else 3
            if b<.36:i-=1
            elif b>.68:i+=1
        i+=1 if L<.42 else 0;i+=1 if L<.12 else 0
        s.p[q]=R[max(0,min(5,i))]
    b=face(9);m=b['m'];s.put(grow(grow(m)),R[1]);s.put({(x+1,y+1) for x,y in grow(m)}|{(x,y+2) for x,y in m},W);s.put({(x-1,y-2) for x,y in m}-grow(m),R[3]);s.put(m,K)
    for x,y in((9.5,12.5),(40.5,36.5)):s.put(ell(x,y,4.2),K);s.put(ell(x,y,3.4),R[1]);s.put({q for q in ell(x,y,3.4) if q[0]+q[1]+1>x+y+2.4},R[3])
    ew(s,9,K);s.out(K);return s.img()
def melon(): # the best platter: chased rind in black niello, a beaded rim
    s=S(10);c=30;s.ball(s.n,R,t=(.975,.74,.42,.1,-.16),dw=.04)
    from melon_rind import stripes
    a=stripes(s);
    for q in a:
        v=lat(s,*q);s.p[q]='#5d6888' if v>.66 or (v>.6 and (q[0]+q[1])&1) else '#4a5274' if v>.2 or (v>.14 and (q[0]+q[1])&1) else '#383e5c'
    s.put({q for q in {(x+1,y) for x,y in a if (x+1,y) not in a}|{(x,y+1) for x,y in a if (x,y+1) not in a} if q[1]<50},W);s.put({(x-1,y) for x,y in a if (x-1,y) not in a}-a,R[3])
    rg={q for q in s.n if s.d(*q)>26.4};s.put(rg,R[5]);s.put({q for q in s.n if 25.4<s.d(*q)<=26.4},K)
    for k in range(52):
        t=math.radians(k*360/52);x,y=c+math.cos(t)*27.9,c+math.sin(t)*27.9;v=lat(s,x,y);s.put(ell(x,y,1.35),R[1] if v>.3 else R[2] if v>-.0 else R[3]);s.put([(int(x-.7),int(y-.7))],W if v>.1 else R[1])
    b=face(10);n=set()
    for e,l in zip(b['e'],b['l']):cut_in(s,e,K,W);s.put(l,R[2]);s.put({(x,y+1) for x,y in l}-l-e,W)
    cut_in(s,b['m'],K,W);s.put(b['g'][0],W)
    for q in b['q']:s.put([q],K);s.put([(q[0]+1,q[1]+1)],W)
    s.out(K)
    leafy(s,bz((30.6,4),(37,2.4),(38,11.4)),5,K,(W,R[2],R[4]));st=line([(29.4,1),(29,5)],2);s.put(grow(st)&s.n,K);s.put(st&s.n,R[3]);s.put({q for q in st&s.n if (q[0]-1,q[1]) not in st},W);return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
