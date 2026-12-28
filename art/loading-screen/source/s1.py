from base import *
def scene(side):
    W,H=(422,206) if side else (206,422)
    T=162 if side else 276       # the counter's back edge
    p=Pix(W,H);X,Y=p.X,p.Y;r=np.random.default_rng(5)
    # night sky, flat bands
    sky=['#0d0820','#150c30','#1f1244','#2c1a58','#3c246a'];top=60 if side else 120
    i=np.clip((Y/top*5).astype(int),0,4);p.c[:]=np.array(sky,object)[i]
    for _ in range(W*top//420):
        x,y=int(r.integers(0,W)),int(r.integers(0,top));p.c[y,x]=['#8a78c0','#d9c2ff','#fff2d8'][int(r.integers(0,3))]
    # inside the stall: back wall
    aw=18 if side else 112     # where the awning's cloth ends
    wall=['#1c1030','#2a1840','#38204e','#472a5a'];wt=0 if side else 90
    for x in range(0,W):
        k=x%17;v=1 if k else 0
        if k==1:v=2
        p.c[wt:,x]=wall[v]
    # lamplight on the wall
    L_=((92,60),(330,60)) if side else ((103,140),)
    ck=(np.floor(X)+np.floor(Y))%2>0
    for lx,ly in L_:
        d=np.hypot((X-lx)/1.15,Y-ly)
        for rr,a in((74,1),(46,2)):
            q=(d<rr)|((d<rr+3)&ck)
            for a0,a1 in(('#2a1840','#3c2348'),('#38204e','#5a3450'),('#3c2348','#6a3e4c'),('#5a3450','#8c5648'),('#1c1030','#2a1838')):
                if a==1 and a0 in('#2a1840','#38204e','#1c1030') or a==2 and a0 in('#3c2348','#5a3450'):p.c[q&(p.c==a0)&(Y>wt)]=a1
    D=pil(p)
    # shelf with jars, up behind them
    q=Pix(W,H);sy=(92,) if side else (150,)
    # awning: striped cloth with a scalloped edge
    n=16;a0,a1=(-6,aw) if side else (90,aw)
    q=Pix(W,H);lo=lambda x:a1+5*np.sqrt(np.clip(1-((x%n)/n*2-1)**2,0,1))
    B=lambda x,y:np.maximum(y-lo(x),a0-y);RD=['#6e1230','#a8203a','#dc3a48','#ff7a62'];CR=['#a88a94','#dcc0b4','#fff2d8','#ffffff']
    def cl(sd,x,y):
        s=(np.floor(x/n)%2).astype(int);v=np.where(y>a1-2,0,np.where(y<a0+4,3,np.where(y>a1-8,1,2)));v=np.where((x%n)<1.2,np.maximum(0,v-1),v)
        return np.where(s==0,np.array(RD,object)[v],np.array(CR,object)[v])
    q.part(B,cl)
    put(D,pil(q),0,0)
    # lanterns
    def lamp(x,y):
        g=Pix(26,46);g.part(seg(13,0,13,12,.6),'#6e5a3a');g.part(poly((6,16),(20,16),(17,11),(9,11)),lin(['#5a2e14','#a9713a','#f6cf92'],8,11,18,17));g.part(box(6,17,20,34,3),lin(['#e08a1c','#ffc63a','#fff3a0','#ffffff'],10,20,20,36,[.3,.6,.85]));g.paint(box(9.5,17,10.5,34),'#a85a12');g.paint(box(15.5,17,16.5,34),'#a85a12');g.part(box(7,35,19,38,1),'#a9713a');put(D,pil(g),x-13,y)
    if side:
        for x in(92,330):lamp(x,16)
    # the crowd
    if side:
        fox=fr('SCP','open');koa=fr('REGA','tip1');rab=fr('SWNA','laugh1')
        put(D,down(fox,10),2,T-107);put(D,down(koa,10),284,T-107);rx=134;ckx,cky=246,T-62
    else:
        fox=fr('SCP','laugh1');koa=fr('REGA','say1');rab=fr('SWNA','laugh1')
        put(D,down(koa,70),76,118)
        f2=down(fox,70);z=np.array(f2);z[113:,:22]=0;put(D,Image.fromarray(z),-10,111);put(D,crate(34,56),-9,T-52)
        for l,x,y in((5,118,231),(3,140,238),(4,102,241),(6,132,246),(2,122,252),(1,152,256)):f=fruit(l);put(D,f,x,y)
        put(D,crate(70,24),98,T-18);rx=-6;ckx,cky=141,T-62
    # the counter, in the rabbit's own table colours
    q=Pix(W,H);q.c[T]= '#2a1422';WD=['#5c3a30','#8a5a3c','#b27e50','#d2a470']
    for y in range(T+1,T+11):
        for x in range(W):q.c[y,x]=WD[3 if x<W*.3 else 2 if x<W*.72 else 1]
    for _ in range(W//22):
        x,y,l=int(r.integers(0,W-20)),int(r.integers(T+3,T+10)),int(r.integers(8,20));q.c[y,x:x+l]=WD[2 if x<W*.3-l else 1]
    q.c[T+11]='#2a1422'
    fy=T+12
    for y in range(fy,H):
        b=(y-fy)//24;yy=(y-fy)%24
        for x in range(W):
            v=2 if x<W*.3 else 1 if x<W*.75 else 0
            c=[WD[0],WD[1],WD[2]][v]
            if yy==23:c='#3a2024'
            elif yy==0 and v<2:c=WD[v+1]
            q.c[y,x]=c
        if yy in(6,13,18):
            for _ in range(W//60):x,l=int(r.integers(0,W-24)),int(r.integers(8,24));q.c[y,x:x+l]=np.where(q.c[y,x:x+l]==WD[2],WD[1],'#4a2c28')
    put(D,pil(q),0,0)
    # Dodgy leans on it: his own table goes, his cups stay
    a=np.array(rab);tab=[hx(c) for c in('#d2a470','#b27e50','#8a5a3c')]
    for y in range(100,114):
        for x in range(136):
            c=tuple(a[y,x][:3])
            if y>=109 or c in tab or (x<11 or x>126):a[y,x]=0
    put(D,Image.fromarray(a),rx,T-100)
    # the shadow he throws on the wood is left out: the light is above. Cocky on the counter's edge
    put(D,pil(cocky(1)),ckx,cky)
    # goods in trays
    def tray(x,y,n):
        g=Pix(30,30);g.part(box(1,1,29,29,2),'#2a1838');g.part(box(3,3,27,27,1),'#3c2450',ol='#1c1030')
        for s,c in((box(1,1,29,3),'#e8b478'),(box(1,27,29,29),'#7a4c2c'),(box(1,1,3,29),'#d09a5a'),(box(27,1,29,29),'#8a5a3c')):g.paint(s,c)
        i=pil(g);i.alpha_composite(ic(n),(3,3));put(D,i,x,y)
    if side:
        for k,n in enumerate(('lucky','honey','phoenix','kintsugi')):tray(6+k*31,fy+1,n)
        for k,n in enumerate(('dice','cbomb','jar_classic','crwn')):tray(W-6-30-(3-k)*31,fy+1,n)
        b=bar(152);put(D,b,(W-152)//2,fy+10)
    else:
        for k,n in enumerate(('lucky','honey','phoenix','kintsugi','dice','piggy')):tray(8+k*32,fy+5,n)
        for k,n in enumerate(('hot','cbomb','jar_classic','tarot','bbowl','crwn')):tray(8+k*32,fy+37,n)
        for k,n in enumerate(('early','fever','popper','bee','jar_moon','trophy')):tray(8+k*32,fy+69,n)
        b=bar(174);put(D,b,(W-174)//2,fy+109)
    if not side:bulbs(D,[(-6,8),(70,10),(140,8),(212,10)])
    # the lit board with the name
    HT=31 if side else 32.5;w=int(width('OVERRIPE',HT));bw,bh=w+14,62 if side else 66;bx,by=(W-bw)//2,(1 if side else 26)
    g=Pix(W,H)
    if side:
        for x in(bx+20,bx+bw-20):g.part(box(x-2,0,x+2,by+2),'#6e4420')
    g.part(box(bx,by,bx+bw,by+bh,5),lin(['#7a3e14','#b8701c','#f0b23a','#ffe08a'],bx,by,bx+bw,by+bh,[.1,.35,.9]))
    g.part(box(bx+5,by+5,bx+bw-5,by+bh-5,3),lin(['#1c0f38','#26154a','#301c5a'],bx,by,bx+30,by+bh,[.4,.75]),ol='#4a1f10')
    # bulbs round the frame, every other one lit
    P=[];s=8
    for x in np.arange(bx+7,bx+bw-5,s):P+=[(x,by+2.5),(x,by+bh-2.5)]
    for y in np.arange(by+10,by+bh-7,s):P+=[(bx+2.5,y),(bx+bw-2.5,y)]
    for k,(x,y) in enumerate(P):
        on=(int(x/s)+int(y/s))%2;x,y=int(x),int(y);c=('#ffffff','#fff3a0') if on else ('#c9500e','#a03a14')
        for a_,b_ in((0,0),(1,0),(0,1),(1,1)):g.c[min(H-1,y+b_-1),x+a_]=c[1]
        g.c[y-1,x]=c[0]
    put(D,pil(g),0,0)
    put(D,word_im('OVERRIPE',HT,KIND),bx+2,by-7)
    t=text('by Dante Ghetsis','#ffe08a','#1c0f38');put(D,t,(W-t.width)//2,by+bh-6-t.height+1)
    return D
if __name__=='__main__':
    for s in(0,1):scene(s).save(f'f1_{"su"[1-s]}.png')
    a,b=Image.open('f1_u.png'),Image.open('f1_s.png');a.resize((a.width*4,a.height*4),0).save('a.png');b.resize((b.width*4,b.height*4),0).save('b.png')
