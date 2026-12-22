"""Solid Gold: the treasure room. Every fruit is a different kind of gold, with a few stones set in the best of them"""
from mat import *
K='#4a2800';W='#ffffff'
R=['#fffbe0','#ffe680','#ffcb1f','#e89f00','#b36c00','#7a4400']
T5=(.965,.78,.42,.1,-.2)
def gem(s,x,y,rows,pal,K2=K): # a cut stone in its claw setting
    rows=rows.split('/');a={(x+i,y+j) for j,r in enumerate(rows) for i,c in enumerate(r) if c!='.'};s.put(grow(a)-a,K2);s.st(x,y,rows,pal);return a
RUBY=dict(a='#ffd0d8',b='#ff4d6d',c='#c9184a',d='#7a0c30');EMER=dict(a='#d8ffe0',b='#4fd67a',c='#1a9a4c',d='#0c5a30');DIA=dict(a='#ffffff',b='#d8f4ff',c='#8fcbe8',d='#5a8fb8');AME=dict(a='#f6dcff',b='#c08af0',c='#8a4fc8',d='#5a2a90')
def cherry(): # a nugget
    return raw(0,"""
.....af.....
...aadff....
..abWcdfda..
.abWbcdcKwa.
.abbcccdKKa.
adKwcddccdea
abKKccccddea
.acddccKeea.
.adcKKKedea.
..adeddeea..
...aaedaa...
.....aa.....""",dict(a=K,W='#fffbe0',b='#ffe680',c='#ffcb1f',d='#e89f00',e='#b36c00',f='#ffd94a',w=W,K=K))
def straw(): # its seeds are diamonds, its cap beaten gold leaf
    return raw(1,"""
......aaaa......
....aadfddaa....
...adfddfdeda...
..adfdehddfdea..
.aedhchedhchdea.
.awcKaccaecKcwa.
abbKbKccccKcKdea
abbccccwcccccdea
abwcbcccccccwdea
abccKcccwccKdeea
.accKKccccKKdea.
.acwcKKKKKKddea.
..acccKKKKdwea..
...accwcddeea...
....aaccdeaa....
......aaaa......""",dict(a=K,w=W,b='#ffe680',c='#ffcb1f',d='#e89f00',e='#b36c00',f='#fffbe0',g='#e89f00',h='#7a4400',K=K))
def grape(): # granulation: hundreds of tiny gold beads, a purple stone on the brow
    s=S(2);s.put(s.n,R[5]);b=face(2)
    for j in range(-1,8):
        for i in range(-1,8):
            x=i*3+(1.5 if j%2 else 0)+.6;y=j*2.6+1.2;v=lat(s,x,y);k=0 if v>.8 else 1 if v>.42 else 2 if v>.08 else 3
            X,Y=int(x),int(y);s.put([(X,Y)],R[max(0,k)]);s.put([(X+1,Y),(X,Y+1)],R[k+1]);s.put([(X+1,Y+1)],R[k+2])
    for e in b['e']:s.put(grow(e),R[2])
    s.put(grow(b['m']),R[1]);s.put({(x,y-1) for x,y in grow(b['m'])}&grow(b['m']),R[3]);s.put(b['m'],K);ew(s,2,K)
    gem(s,8,3,'.ab./abbc/bbcd/.cd.',AME)
    s.out(K);s.st(8,0,'ad/ad',{'a':R[2],'d':R[4]},0);return s.img()
def lemon(): # a coin, struck with its own face
    s=S(3);c=12;s.ball(s.n,R,t=T5,dw=.03)
    for q in s.n: # the milled edge
        if s.d(*q)>9.4:
            a=int((math.degrees(math.atan2(q[1]+.5-c,q[0]+.5-c))%360)/9);v=lat(s,*q);s.p[q]=(R[1] if v>.35 else R[2] if v>-.05 else R[3]) if a%2 else (R[3] if v>.2 else R[4])
    f=ell(c,c,9);s.put(f-ell(c,c,8.3),K);f=ell(c,c,8.2);s.ball(f,R[1:5],t=(.72,.2,-.3),dw=.05)
    s.put({q for q in f if s.d(*q)>7.2 and q[0]+q[1]<22},R[4]);s.put({q for q in f if s.d(*q)>7.2 and q[0]+q[1]>25},R[1])
    b=face(3);cut_in(s,b['e'][0]|b['e'][1]|b['m'],K,R[0]);ew(s,3,K)
    s.out(K);l=P('1:12,13;2:11-13;3:11,12');s.put(grow(l)-l,K);s.put(l,R[2]);s.put(P('2:11;1:12'),R[0]);return s.img()
def orange(): # a gilded sun, its rays beaten out from the face
    s=S(4);c=14;n=18
    for q in s.n:
        dx,dy=q[0]+.5-c,q[1]+.5-c;a=(math.degrees(math.atan2(dy,dx))+4)%(360/n)/(360/n);v=lat(s,*q)
        i=1 if a<.5 else 3
        if v<.3:i+=1
        if v<-.05 and i<5:i+=1
        if v>.75 and i==1:i=0
        s.p[q]=R[min(5,i)]
    # wavy points round a smooth face
    f={q for q in s.n if math.hypot(q[0]+.5-14.6,(q[1]+.5-14.4)*1.1)<9.2+1.3*math.cos(math.radians((math.degrees(math.atan2(q[1]+.5-14.4,q[0]+.5-14.6))+4)*n/1))}
    s.put(grow(f)-f,R[5]);s.ball(f,R[:5],t=(.985,.7,.24,-.12),dw=.04,c=(14.6,14.4),r=12)
    b=face(4);cut_in(s,b['m'],K,R[0]);ew(s,4,K)
    s.out(K);l=P('2:11,12;3:11-13;4:12-14;5:13,14;6:14');s.put(grow(l)-l,K);s.put(l,EMER['c']);s.put(P('2:11,12;3:12;4:13'),EMER['b']);s.put(P('2:11'),EMER['a']);return s.img()
def apple(): # the golden apple, a key pattern cut round its shoulder
    s=S(5);shade(s,s.n,R[:5]+['#8a5000'],lamp((-.42,-.6,.66),a=.02,g=1.05),dw=.03)
    # the key band, following the curve of the right side
    def pol(q):
        dx,dy=q[0]+.5-17,q[1]+.5-17;return math.hypot(dx,dy),math.degrees(math.atan2(dy,dx))
    KEY=['######.','#....#.','#.##.#.','#.#..#.','#.####.','#......','#######']
    for q in s.n:
        r,a=pol(q)
        if 10.4<r<15.6 and -78<a<34 and not(math.hypot(q[0]-28.6,q[1]-7)<4.6):
            u=int((a+78)/360*2*math.pi*13.4)%6;v=int((15.6-r)/5.2*5)
            m=['#####.','#...#.','#.#.#.','#.###.','#.....'][v][u];L=lat(s,*q)
            if m=='#':s.p[q]=R[5] if L<.5 else R[4]
            else:s.p[q]=R[1] if L>.3 else R[2]
    s.put({q for q in s.n if (10<pol(q)[0]<=10.5) and -78<pol(q)[1]<34},R[4])
    s.put(taper(bz((3.6,13),(4.4,7.6),(8.6,4)),1,1,2),R[0])
    b=face(5)
    for e,r in zip(b['e'],b['r']):s.put(grow(r),R[4]);s.put(r,R[1]);s.put(e,K)
    for g in b['g']:s.put(g,W)
    cut_in(s,b['m'],K,R[0]);s.put(b['t'],W)
    s.out(K);l=poly([(27,8.6),(27.6,5),(31,3),(32,4.4),(30.6,8)]);s.put(grow(l)-l,K,0);s.put(l,EMER['c'],0);s.put({q for q in l if (q[0]-1,q[1]) not in l},EMER['b'],0);s.put({q for q in l if (q[0]+1,q[1]) not in l},EMER['d'],0);s.put([(29,5)],EMER['a']);s.put(P('8:26,27;9:27'),K);return s.img()
def pear(): # a chocolate coin somebody has started on, the foil gone soft
    s=S(6);o,C=cells(s,6.2,11,2.2);nr=near(6,1);rd=random.Random(4);b=face(6)
    for q,(i,e,d) in o.items(): # crumpled foil: every crease a facet, its own way to the light
        cx,cy=C[i];rd=random.Random(i*7+3);ax,ay=rd.uniform(-1,1),rd.uniform(-1,1);v=lat(s,cx,cy)+.34*((q[0]+.5-cx)*ax+(q[1]+.5-cy)*ay)/4+rd.uniform(-.16,.2)
        if q in nr:v=lat(s,*q)*.9+.05
        i2=0 if v>.94 else 1 if v>.68 else 2 if v>.3 else 3 if v>-.02 else 4
        if e<.75 and q not in nr:i2=min(5,i2+1)
        s.p[q]=R[i2]
    # the torn corner: foil curled back, chocolate under it with a tooth mark
    ch={q for q in s.n if (q[0]+.5-40)**2+(q[1]+.5-6)**2<14.6**2-20*math.sin(math.atan2(q[1]-6,q[0]-40)*9)};s.put(grow(grow(ch))-ch,R[0]);s.put(grow(ch)-ch,R[4]);s.ball(ch,['#a8683c','#7d4726','#5c3018','#401f0e'],t=(.62,.3,0),dw=.04)
    s.put({q for q in ch if s.d(*q)>15.4},'#401f0e');s.put({q for q in ch if 14.4<s.d(*q)<=15.4},'#a8683c')
    z=b['z'];s.put(z,R[3]);s.put({(x,y-1) for x,y in z}-z,R[1]);s.put({(x,y+1) for x,y in z}-z,R[4])
    for g in b['b']:s.put(g,R[4])
    for l in(line([(6,18.4),(10,17.6)]),line([(27,16.8),(31,17.8)])):s.put(l,R[4])
    s.put(b['m'],K);ew(s,6,K)
    s.out(K);st=line(bz((13.6,3),(14.4,5),(16,7.6)),2);s.put(grow(st)&s.n,K);s.put(st,R[3]);s.put({q for q in st if (q[0]-1,q[1]) not in st},R[1]);return s.img()
def pine(): # a temple idol: stepped blocks, turquoise in the lids, plumes for a crown
    s=S(7);TQ=['#c8fff2','#4fd6c0','#1a9a90','#0c5a5a'];s.put(s.n,R[5])
    for j in range(9): # courses of cut blocks, bowed round the ball
        for i in range(-1,10):
            for q in s.n:
                y=(q[1]+.5)-1.2-1.6*((q[0]+.5-22)/22)**2*(1 if q[1]>22 else -1)*(abs(q[1]-22)/22);x=(q[0]+.5)
                if not(j*5.2<=y<j*5.2+5.2):continue
                w=6.4;X=x-22+(w/2 if j%2 else 0)+w*5
                if int(X//w)!=i:continue
                fx,fy=X%w,y-j*5.2;v=lat(s,*q);k=1 if v>.5 else 2 if v>.1 else 3
                if fx<.9 or fy<.9:c=R[5]
                elif fx<1.9 or fy<1.9:c=R[k-1]
                elif fx>w-1 or fy>4.2:c=R[k+2]
                elif 2.6<fx<w-1.6 and 2.6<fy<3.6:c=R[k+1]
                else:c=R[k]
                s.p[q]=c
    b=face(7)
    # the mouth's square step frame
    fr=poly([(14,24),(30,24),(30,26),(32,26),(32,38),(30,38),(30,40),(14,40),(14,38),(12,38),(12,26),(14,26)])&s.n;s.put(grow(fr),K);s.put(fr,R[2]);s.bev(fr,R[0],R[4])
    in_=ell(22,32,6.4,6.4);s.put(in_,TQ[2]);s.put({q for q in in_ if q[0]+q[1]<51},TQ[3]);s.put({q for q in in_ if q[0]+q[1]>59},TQ[1]);s.put(b['m'],K)
    for x in(17,25):s.st(x,25,'TT',{'T':TQ[1]})
    for x in(11.5,32.5):
        X=int(x);d=poly([(x-5,18),(x-3,16.4),(x+3,16.4),(x+5,18),(x+5,24),(x-5,24)]);s.put(grow(d),K);s.put(d,R[1]);s.bev(d,R[0],R[4])
        s.put({(X+i,17) for i in range(-3,4)},TQ[1]);s.put({(X+i,17) for i in range(-3,0)},TQ[0]);s.put({(X+i,18) for i in range(-3,4)},K) # a turquoise brow
        s.put({(X+i,y) for i in range(-3,4) for y in(19,20)},R[2]);s.put({(X+i,19) for i in range(-3,2)},R[1]);s.put({(X+i,21) for i in range(-3,4)}|{(X+i,22) for i in range(-2,3)}|{(X-4,20),(X+4,20)},K)
    s.out(K)
    crown(s,K,(TQ[0],TQ[1],TQ[2]),th=1.15);g=ell(22,8,2.6);s.put(grow(g),K,2);s.ball(g,R[:4],t=(.8,.4,0),c=(22,8),r=2.6);return s.img()
def peach(): # chased gold with pearls down the cleft and ruby lips
    s=S(8);c=23;s.ball(s.n,R,t=T5,dw=.04);b=face(8);f=b['f']
    # rays chased from the cleft out to the edge
    for k in range(-5,7):
        p=bz((16.6,21+k*2.4),(27,21+k*3.4),(43,20+k*4.6+(k*k*.05)));g={q for q in path(p) if 17<q[0]<44 and s.d(*q)<20}
        if k in(-1,0,1):g={q for q in g if q[0]>30}
        s.put({(x,y+1) for x,y in g},R[1] if k<3 else R[2]);s.put(g,R[4])
    s.put({(x+k,y) for x,y in f for k in(-2,-1,0,1,2)}&s.n,R[4]);s.put({(x+3,y) for x,y in f}&s.n-f,R[1])
    ps=bz((20.6,3),(12.8,8),(11.8,22),(13.4,27))+bz((13.4,27),(14.6,32.6),(16.8,34.4),(19.4,38));last=None # the pearls
    for p in ps:
        if last is None or math.hypot(p[0]-last[0],p[1]-last[1])>=3:
            last=p;x,y=int(p[0]),int(p[1]);s.st(x-1,y-1,'.KK./KwpK/KpqK/.KK.',{'K':K,'w':'#ffffff','p':'#f3e6ea','q':'#c9a9b8'})
    for e in b['e']:s.put(e,K)
    s.put(b['h'],R[4]);s.put({(x,y+1) for x,y in b['e'][1]}-b['e'][1],R[0]);s.put(b['g'][0],W);s.put(b['c'],R[3])
    L=b['m']|b['k'];s.put(L,RUBY['c']);s.put(grow(L)-L,K);s.put(P('26:8;27:8,9;28:9;31:9;32:9'),RUBY['b']);s.put(P('27:8;31:9'),RUBY['a']);s.put(P('30:9,10,11;29:11;33:11;34:10'),RUBY['d'])
    s.out(K);l=leafy(s,bz((23.6,1),(27,3),(27,8.6)),3,K,(EMER['b'],EMER['c'],EMER['d']));return s.img()
def rock(): # bullion, stacked and stamped
    s=S(9);c=26;t=math.radians(45);b=face(9);s.put(s.n,K);bw,bh=12.4,6.4
    for q in s.n: # courses of bars laid along the slant of the smile
        dx,dy=(q[0]+.5-c)/26.8,(q[1]+.5-c)/26.8;r=min(.985,math.hypot(dx,dy));k=math.asin(r)/max(r,1e-6)*18.6;X,Y=dx*k,dy*k
        u,v=(X+Y)/1.414,(Y-X)/1.414;j=math.floor(v/bh+.5);U=u+(bw/2 if j%2 else 0);fu,fv=U%bw,(v/bh+.5)%1*bh;L=lat(s,*q);n=1 if L>.55 else 2 if L>.12 else 3
        if fu<.8 or fv<.8:i=5
        elif fv<2.2:i=n+1
        elif fu<2 :i=n
        elif fv>bh-1.2:i=n-1 # the top edge faces up and to the right here, the light comes from the upper left
        elif fu>bw-1.4:i=n+2
        else:
            i=n
            if 3.6<fu<bw-3 and 3<fv<4.2:i=n+2
        s.p[q]=R[max(0,min(5,i))]
    m=b['m'];s.put(grow(grow(m)),R[2]);s.put({(x+1,y+1) for x,y in grow(m)}|{(x,y+2) for x,y in m},R[0]);s.put({(x-1,y-2) for x,y in m}-grow(m),R[4]);s.put(m,K)
    for x,y in((9.5,12.5),(40.5,36.5)):s.put(ell(x,y,4.4),K);s.put(ell(x,y,3.5),R[1]);s.put({q for q in ell(x,y,3.5) if q[0]+q[1]+1>x+y+2.4},R[3])
    ew(s,9,K);s.out(K);return s.img()
def melon(): # the crown jewel: brushed stripes in raised gold, set with emeralds
    s=S(10);c=30;s.ball(s.n,R,t=(.975,.72,.36,.04,-.24),dw=.04)
    from melon_rind import stripes
    a=stripes(s)
    for q in a:
        v=lat(s,*q);s.p[q]=R[3] if v>.62 or (v>.56 and (q[0]+q[1])&1) else R[4] if v>.14 or (v>.08 and (q[0]+q[1])&1) else R[5]
    E={(x-1,y) for x,y in a if (x-1,y) not in a}|{(x,y-1) for x,y in a if (x,y-1) not in a};s.put(E,R[1]);s.put({q for q in E if q[1]<30},R[0]);s.put({q for q in a if (q[0]+1,q[1]) not in a or (q[0],q[1]+1) not in a},K)
    b=face(10)
    for x,y,p in((9,13,EMER),(18,8,EMER),(28,17,EMER),(43,6,EMER),(51,15,EMER),(6,41,EMER),(52,40,EMER),(13,50,EMER),(46,50,EMER)):gem(s,x,y,'.ab./abbc/bbcd/.cd.',p)
    for e,l in zip(b['e'],b['l']):s.put(l,RUBY['b']);s.put({(x,y+1) for x,y in l}-l-e,R[0]);s.put(e,K)
    cut_in(s,b['m'],K,R[0]);s.put(b['g'][0],W)
    for x,y in b['q']:s.put([(x,y)],W);s.put([(x+1,y),(x,y+1)],R[4])
    s.out(K)
    leafy(s,bz((30.6,4),(37,2.4),(38,11.4)),5,K,(EMER['a'],EMER['b'],EMER['c']));st=line([(29.4,1),(29,5)],2);s.put(grow(st)&s.n,K);s.put(st&s.n,R[3]);s.put({q for q in st&s.n if (q[0]-1,q[1]) not in st},R[1]);return s.img()
F={0:cherry,1:straw,2:grape,3:lemon,4:orange,5:apple,6:pear,7:pine,8:peach,9:rock,10:melon}
