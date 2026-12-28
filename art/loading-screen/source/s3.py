from base import *
TE=['#0a2026','#123c40','#1f6a64','#3fb49c','#a8f4dc','#eafff6']
NO='#07040f'
def night(im,t=(150,165,205),rim=True,top='#8ff0d8'):
    """the same colours by the light of his moon: darker, bluer, a pale line where the light from ahead catches the top edges"""
    a=np.array(im).astype(int);m=a[...,3]>0;o=a.copy()
    for k in range(3):o[...,k]=a[...,k]*t[k]//255
    dark=a[...,:3].sum(-1)<150
    if rim:
        up=np.zeros_like(m);up[2:]=m[2:]&~m[:-2];up[:2]=False
        up2=np.zeros_like(m);up2[1:]=m[1:]&~m[:-1]
        inner=up&~up2&~dark;o[inner,:3]=hx(top)
    o[...,3]=a[...,3];o[m&dark,:3]=hx('#0a0614');return Image.fromarray(o.astype(np.uint8))
def fox():
    g=Pix(56,62);OR=['#7a2a14','#c44e16','#f0822c','#ffb45a'];CO=['#4a3a2c','#7a5e3e','#a98450','#ccab6e'];PU=['#2f2550','#4a3a7c','#6a58a4','#9a88cc']
    # tail out to the left
    g.part(curve((26,50),(16,50),(7,43),(3,30),(8,24),(14,33),(20,40),(28,42)),lin(OR,4,28,24,54),NO);g.paint(curve((2,34),(3,24),(8,22),(12,31),(9,33),(7,31),(5,35)),'#fff0dc',ol=NO)
    # legs
    for x in(27,36):g.part(box(x-3,52,x+3,60,1.5),'#2a2230',NO)
    # ears, cap
    for s in(-1,1):g.part(poly((32+s*13,2),(32+s*14,16),(32+s*4,12)),OR[1],NO);g.paint(poly((32+s*13,2),(32+s*14.4,8),(32+s*10,6)),'#241a2c',ol=NO)
    g.part(curve((20,18),(22,10),(32,7),(42,10),(44,18),(40,24),(32,25),(24,24)),lin(OR,22,12,42,26),NO)
    g.part(curve((19,15),(22,8),(32,4.5),(42,8),(45,15),(40,17.5),(32,18.5),(24,17.5)),lin(PU,22,6,44,18,[.25,.5,.8]),NO);g.paint(seg(32,5,31,18,.5),PU[0],ol=NO);g.paint(seg(25,7.5,23,17,.4),PU[0],ol=NO);g.paint(seg(39,7.5,41,17,.4),PU[0],ol=NO);g.part(ell(32,4.5,2,1.3),PU[2],NO)
    # the coat, collar up
    g.part(curve((21,26),(32,23),(43,26),(48,38),(49,54),(40,56),(32,55),(23,56),(15,54),(16,38)),lin(CO,18,28,46,54,[.25,.5,.82]),NO)
    g.paint(seg(32,36,32,55,.6),CO[0],ol=NO);g.paint(seg(20,40,18,53,.5),CO[0],ol=NO);g.paint(seg(44,40,46,53,.5),CO[0],ol=NO);g.paint(box(22,38,42,40.5),CO[1],ol=NO);g.px('#e0a02c',(25,39),(39,39))
    g.part(curve((22,28),(24,21),(32,24),(40,21),(42,28),(32,30)),lin(CO,22,22,42,30),NO)
    return g
def koala():
    g=Pix(62,62);GY=['#453c50','#6e6478','#94909e','#b8b4bc'];HA=['#96601c','#cf982e','#eec257','#fbe59c'];BL=['#202e5c','#33498a','#5270b4'];RE=['#8c1f2c','#c93a36','#ea6a50']
    for x in(21,35):g.part(box(x-4,50,x+4,60,2),lin(GY,x-4,48,x+4,60),NO)
    # ears
    for s in(-1,1):
        g.part(ell(28+s*17,17,8.5,8.5),lin(GY,18+s*17,8,38+s*17,26),NO)
        for a in range(8):t=a*math.pi/4;g.part(ell(28+s*17+8*math.cos(t),17+8*math.sin(t),1.6,1.6),GY[3 if a in(4,5,6) else 1],ol=None)
        g.paint(ell(28+s*17,18,5.2,5.4),GY[0])
    g.part(ell(28,21,15,12.5),lin(GY,16,10,42,34),NO)
    # body and singlet
    g.part(curve((14,34),(28,29),(42,34),(46,46),(43,56),(28,59),(13,56),(10,46)),lin(GY,12,32,46,58),NO)
    B=curve((16,42),(20,31),(23,31),(24,38),(32,38),(33,31),(36,31),(40,42),(45,50),(43,57),(28,60),(13,57),(11,50));g.paint(B,lin(BL,12,34,44,58,[.35,.75]),ol=NO)
    for a,b,c,d in((20,31,16,42),(23,31,24.5,38),(24.5,38,31.5,38),(31.5,38,33,31),(36,31,40,42)):g.paint(seg(a,b,c,d,.6),'#f4f0f6',ol=NO)
    # arms: left hangs, right holds the esky
    g.part(curve((13,35),(9,42),(7,51),(11,54),(15,48),(17,39)),lin(GY,7,36,17,54),NO)
    g.part(box(44,50,60,61,1.5),lin(RE,44,50,60,62,[.4,.8]),NO);g.part(box(43,47,61,51.5,1.2),lin(['#8e7c9a','#cfc3d4','#f6f0f4'],43,47,61,52),NO)
    g.part(curve((41,34),(47,40),(52,47),(48,50),(43,46),(39,40)),lin(GY,40,34,52,50),NO)
    # hat
    g.part(curve((10,17),(16,12),(28,14),(40,12),(46,17),(42,21),(28,22),(14,21)),lin(HA,12,12,44,22,[.25,.5,.85]),NO)
    g.part(poly((17,14),(19,4),(24,2),(33,2),(37,4),(39,14),(28,16)),lin(HA,16,2,40,16,[.25,.5,.85]),NO);g.paint(U(seg(17,12.5,28,14.5,1.5),seg(28,14.5,39,12.5,1.5)),'#2f8450',ol=NO)
    return g
def rabbit():
    g=Pix(52,66);BR=['#4a3440','#6e5450','#95745f','#bd9c7a'];SH=['#8e88a4','#b4acc8','#dcd6e6','#faf6fc'];VE=['#17484a','#23706a','#3f9c88'];ST=['#a08050','#dec4a0','#f6ebc8','#fffbe8']
    for x in(21,32):g.part(ell(x,62,5,2.6),BR[2],NO);g.part(box(x-2.5,52,x+2.5,61,1),'#3a2a44',NO)
    # ears: one up, one that has given up
    g.part(curve((19,17),(12,10),(5,1),(9,1),(18,7),(24,14)),lin(BR,5,2,24,18),NO);g.paint(curve((5,1),(9,1),(11,4),(7,5)),BR[0],ol=NO)
    g.part(curve((31,15),(34,6),(41,3),(49,8),(50,16),(46,15),(41,10),(37,16)),lin(BR,33,4,50,16),NO)
    g.part(ell(26,22,11,9.5),lin(BR,16,14,36,32),NO)
    # shirt, waistcoat
    g.part(curve((13,38),(19,32),(33,32),(39,38),(39,52),(32,56),(20,56),(13,52)),lin(VE,14,34,40,56,[.4,.8]),NO)
    for x in(19,23.5,28.5,33):g.paint(seg(x,34,x-.5,55,.35),VE[2],ol=NO)
    g.paint(box(20,44,32,46),VE[0],ol=NO);g.px('#f2bd2c',(26,44),(26,45))
    for s in(-1,1):
        X=lambda v:26+s*v
        g.part(curve(*[(X(a),b) for a,b in((8,32),(14,35),(18,43),(17,51),(12,52),(11,44),(8,39))][::s]),lin(SH,X(8) if s<0 else 34,34,X(18) if s>0 else 14,52),NO);g.paint(seg(X(11.5),40.5,X(17),38.5,1.1),'#c93a36',ol=NO);g.part(ell(X(15),53,3,2.6),BR[2],NO)
    g.part(ell(26,57,4.4,4),lin(SH,22,53,30,61),NO)
    # boater
    g.part(ell(26,16.5,16,3.6),lin(ST,12,13,42,20,[.2,.5,.85]),NO);g.part(box(16,6,36,15.5,1.5),lin(ST,16,5,38,15,[.2,.5,.85]),NO);g.paint(box(16,10.6,36,14.6),lin(['#8c1f2c','#c93a36','#ea6a50'],16,10,36,15,[.4,.8]),ol=NO)
    return g
def bird():
    """Cocky from behind"""
    g=Pix(24,40);B=['#14101e','#231f30','#343248','#4c4f6c','#7a84a8'];R=['#6e1026','#b01c30','#ee3b38','#ff7a4a']
    g.part(curve((8,20),(12,18),(16,20),(17.5,36),(12,38),(6.5,36)),lin(B[:4],7,20,18,38),NO)
    for x in(9.3,14.7):g.paint(seg(x,27,x,33,1.5),lin(R,x-2,26,x+2,35,[.2,.5,.8]),ol=NO)
    g.part(curve((3,18),(7,12),(17,12),(21,18),(19,28),(12,31),(5,28)),lin(B[:4],4,12,21,30,[.3,.6,.85]),NO);g.paint(seg(12,14,12,30,.5),B[0],ol=NO)
    for x,y in((8,17),(15.5,17),(7.5,21),(16.5,21),(9,25),(15,25)):g.paint(D(ell(x,y,2.4,2.2),ell(x,y-1.2,2.4,2.2)),B[0],ol=NO)
    g.part(ell(12,9,6.2,5.8),lit(B[:4],6),NO)
    for a,b,c in((9,4,0),(12,3,-2),(15,4,0)):g.part(curve((a-2,b+4),(a-1,b-1+c/2),(a+1+(a-12)*.4,b-2.5+c/2),(a+2,b+4)),B[3],NO)
    return g
def dead(g,x,y,s,f=1):
    K='#0a0712';L_='#1a1230'
    P=[((0,0,4),(1,-24,3)),((1,-22,3),(-9,-42,1.8)),((1,-24,3),(10,-44,2)),((-9,-41,1.7),(-20,-50,.8)),((-9,-41,1.7),(-7,-58,.7)),((10,-43,1.8),(21,-52,.9)),((10,-43,1.8),(9,-62,.8)),((-4,-32,1.6),(-17,-34,.8)),((16,-48,1),(24,-46,.6)),((-14,-45,1),(-18,-58,.6)),((0,0,3),(-8,3,1)),((0,0,3),(8,3,1))]
    U_=U(*[seg(x+f*a*s,y+b*s,x+f*c*s,y+d*s,w*s,v*s) for (a,b,w),(c,d,v) in P]);g.part(U_,lin([K,'#120c20',L_],x-6*s,y-40*s,x+6*s,y,[.4,.8]),'#05030a')
def grave(g,x,y,s=1,cross=0):
    R=['#120e20','#1e1a32','#2c2a48','#4a5a78']
    if cross:g.part(U(box(x-2*s,y-18*s,x+2*s,y),box(x-7*s,y-14*s,x+7*s,y-10*s)),lin(R,x-7*s,y-18*s,x+7*s,y,[.35,.6,.85]),'#05030a')
    else:g.part(U(box(x-7*s,y-10*s,x+7*s,y),ell(x,y-10*s,7*s,6*s)),lin(R,x-7*s,y-16*s,x+7*s,y,[.35,.6,.85]),'#05030a');g.paint(seg(x-3*s,y-9*s,x+3*s,y-9*s,.5),R[0]);g.paint(seg(x-3*s,y-6*s,x+2*s,y-6*s,.5),R[0])
def scene(side):
    W,H=(422,206) if side else (206,422);p=Pix(W,H);X,Y=p.X,p.Y;ck=(np.floor(X)+np.floor(Y))%2>0
    cx=211 if side else 103;R0=96 if side else 164;gy=156 if side else 284
    sy=R0-50;d=np.hypot(X-cx,Y-sy)
    p.c[:]='#07040f'
    rings=[(150,'#0a0a1a'),(120,'#0c1424'),(94,'#0f2430'),(74,'#16403f')]
    if side:rings=[(250,'#0a0a1a'),(180,'#0c1424')]+[(130,'#0f2430'),(84,'#16403f')]
    for rr,c in rings:p.c[d<rr]=c;p.c[(d>=rr)&(d<rr+4)&ck]=c
    r=np.random.default_rng(9)
    for _ in range(W*H//1500):
        x,y=int(r.integers(0,W)),int(r.integers(0,gy-20))
        if d[y,x]>78:p.c[y,x]=['#2f6a68','#8ff0d8','#5a4a8a'][int(r.integers(0,3))]
    # far ridges
    hill=lambda b,a,f,ph,a2=2,f2=.13:(lambda x,y:b+a*np.sin(x*f+ph)+a2*np.sin(x*f2+ph*2)-y)
    p.part(hill(gy-22,9,.035,2),'#0d1f2a',ol=None);p.part(hill(gy-10,7,.05,.6),'#0a1420',ol=None)
    D=pil(p)
    A=lambda n:Image.open('/root/r/out/'+n+'.png').convert('RGBA')
    sn=np.array(A('r_sun'));yy,xx=np.mgrid[0:260,0:200];dd=np.hypot(xx+.5-100,yy+.5-60);sn[dd>47]=0;put(D,Image.fromarray(sn),cx-100,R0-110)
    # the cursed items he keeps, turning slowly round his moon
    CU=('cmir','ipact','lout','tarot','pcook','hstone')
    at=[(cx+79*math.cos(math.radians(a)),sy+(79 if not side else 0)*math.sin(math.radians(a))) for a in(-166,-137,-106,-74,-43,-14)] if not side else [(cx+x,sy+y) for x,y in((-150,14),(-112,-18),(-74,6),(76,-20),(112,-14),(150,16))]
    for n,(x,y) in zip(CU,at):
        i=ic(n);b=Image.new('RGBA',(30,30));m_=np.array(i)[...,3]>0;M=np.pad(m_,3);G_=M.copy()
        for _ in range(2):q_=np.pad(G_,1);G_=G_|q_[2:,1:-1]|q_[:-2,1:-1]|q_[1:-1,2:]|q_[1:-1,:-2]
        z=np.zeros((30,30,4),np.uint8);z[G_]=hx('#3fb49c')+(255,);q_=np.pad(M,1);z[M|q_[2:,1:-1]|q_[:-2,1:-1]|q_[1:-1,2:]|q_[1:-1,:-2]]=hx('#0a1a20')+(255,)
        b=Image.fromarray(z);b.alpha_composite(i,(3,3));put(D,b,round(x)-15,round(y)-15);body=A('r_body')
    put(D,body,cx-100,R0-110)
    # cursed things going round him
    ids=('petrify','vamp','tarot','cmir','cplum','ash','web')
    # ground
    g=Pix(W,H)
    G1=['#0a0a16','#101426','#18243a','#24455a'];g.part(hill(gy,4,.03,1.2,1.5,.11),lin(G1,0,gy-4,0,gy+60,[.3,.6,.93]),'#05030a')
    # the road up to him, lit by the moon
    bot=H;hw=lambda y:(5+(y-gy)*(.42 if not side else .8));mid=lambda y:cx+(10 if not side else 26)*np.sin((y-gy)*(.034 if not side else .07))
    road=(np.abs(X-mid(Y))<hw(Y))&(Y>gy+1);rc=np.array(['#1c3a48','#24505a','#2f6a68'],object)[np.clip((3-(Y-gy)/((H-gy)/3)).astype(int),0,2)]
    ed=(np.abs(X-mid(Y))>hw(Y)-1.5)
    q=road&np.not_equal(g.c,None);g.c[q]=rc[q];g.c[q&ed]='#122833';
    for _ in range(26):
        y=int(r.integers(gy+6,H-3));x=int(mid(y)+r.uniform(-.7,.7)*hw(y));w=int(1+(y-gy)/34)
        if g.c[y,min(W-1,max(0,x))] in('#1c3a48','#24505a','#2f6a68'):g.c[y,max(0,x-w):x+w]='#143040';g.c[y-1,max(0,x-w):x+w]='#4a9a90'
    T_=((26,gy+8,.95,1),(186,gy+10,1.0,-1)) if not side else ((22,gy+6,1.2,1),(388,gy+8,1.3,-1),(120,gy+2,.7,-1),(306,gy+1,.65,1))
    for x,y,s,f in T_:dead(g,x,y,s,f)
    for x,y,s,c in (((52,gy+10,.8,0),(158,gy+8,.75,1),(18,gy+34,1.1,1),(190,gy+38,1.1,0)) if not side else ((112,gy+16,.9,0),(326,gy+12,.9,1),(404,gy+36,1.2,0),(148,gy+6,.7,1),(278,gy+6,.7,0))):grave(g,x,y,s,c)
    D.alpha_composite(pil(g))
    # mist: flat wisps
    m=np.array(D)
    for k in range(9 if side else 7):
        x0=r.uniform(-20,W-40);y0=gy-6+r.uniform(-4,16);L_=r.uniform(40,110)
        f=(np.abs(Y-y0-1.5*np.sin(X*.08+k))<1.6)&(X>x0)&(X<x0+L_)&(((X-x0>8)&(X<x0+L_-8))|ck)
        m[f,:3]=(m[f,:3].astype(int)*2+np.array(hx('#3fb49c')))//3
    D=Image.fromarray(m)
    # the title takes the place of the jar: his hand rests on it
    HT=34 if side else 32.5;w=int(width('OVERRIPE',HT))
    tw=Pix(W,H);x0=cx-w/2;word(tw,'OVER',x0,R0,HT,['b']*4,0,mode='bone',ol=NO);xr=x0+width('OVER',HT)+5*HT/100;word(tw,'RIPE',xr,R0,HT,['b']*4,4,mode='bone',ol=NO)
    # cold light from the moon behind on their top edges
    c=tw.c;solid=np.not_equal(c,None)&(c!=NO);up=solid.copy();up[1:]&=~solid[:-1];up[0]=False;c[up]='#a8f4dc'
    D.alpha_composite(pil(tw))
    # the O is the fruit, gone over: the one warm thing in the picture
    o=Pix(W,H);letter(o,'O','melon',x0,R0,HT/100,0,'fruit',NO)
    D.alpha_composite(pil(o))
    put(D,A('r_hand'),cx-100,R0-110-1)
    t=text('by Dante Ghetsis','#f4bb4a',NO,20,1);put(D,t,cx-t.width//2,R0+int(HT)+(8 if not side else 6))
    # the four on the road
    F=[night(pil(q())) for q in(fox,koala,rabbit)]+[night(pil(bird()),(205,215,255))]
    z=np.array(F[3]);o_=np.array(pil(bird()));q_=o_[...,0]>150;z[q_,:3]=o_[q_,:3];F[3]=Image.fromarray(z)
    if side:P=((0,176-30,H-66),(1,232-28,H-60),(2,130-26,H-68)) ;P=((0,-2,H-68),(1,46,H-64),(2,336,H-72));ck_=(1,)
    else:P=((0,18,H-128),(2,142,H-132),(1,72,H-104))
    for k,x,y in P:
        s=Pix(W,H);im=F[k];s.part(ell(x+im.width/2,y+im.height-2,im.width*.42,3),'#0a1420',ol=None);D.alpha_composite(pil(s));put(D,im,x,y)
        if k==1:put(D,F[3],x+16,y-31)
    v=bar(170 if not side else 150,frame='#2f6a68',back='#07040f',cols=('#a8f4dc','#3fb49c','#1f6a64'),tip='#ffffff',ol='#05030a')
    put(D,v,(W-v.width)//2,H-(25 if not side else 19))
    return D
if __name__=='__main__':
    im=Image.new('RGBA',(200,70),'#24505a');x=2
    for q in(fox,koala,rabbit,bird):i=pil(q());im.alpha_composite(i,(x,2));x+=i.width-4
    im2=Image.new('RGBA',(200,140));im2.paste(im,(0,0));im2.paste('#24505a',(0,70,200,140));x=2
    for q in(fox,koala,rabbit,bird):i=night(pil(q()));im2.alpha_composite(i,(x,72));x+=i.width-4
    im2.resize((1200,840),0).save('c.png')
    for s in(0,1):scene(s).save(f'f3_{"us"[s]}.png')
    a,b=Image.open('f3_u.png'),Image.open('f3_s.png');a.resize((a.width*4,a.height*4),0).save('a3.png');b.resize((b.width*4,b.height*4),0).save('b3.png')
