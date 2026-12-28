from base import *
def settle(L,R,B,items,seed=3,n=1500):
    """drop circles one by one into a box L..R with floor B, then let the pile relax. items [(radius,name)]"""
    r=np.random.default_rng(seed);P=[]
    for k,(rad,nm) in enumerate(items):
        P.append([r.uniform(L+rad,R-rad),B-200-k*22.0,0,0,rad,nm])
    dt=.12
    for step in range(n):
        for p in P:p[3]+=2.2*dt*6;p[0]+=p[2]*dt;p[1]+=p[3]*dt
        for _ in range(8):
            for i in range(len(P)):
                a=P[i]
                for j in range(i):
                    b=P[j];dx=a[0]-b[0];dy=a[1]-b[1];d=math.hypot(dx,dy) or .01;o=a[4]+b[4]-d
                    if o>0:
                        ma,mb=a[4]**2,b[4]**2;f=mb/(ma+mb);nx,ny=dx/d,dy/d
                        a[0]+=nx*o*f*.6;a[1]+=ny*o*f*.6;b[0]-=nx*o*(1-f)*.6;b[1]-=ny*o*(1-f)*.6
                        rv=(a[2]-b[2])*nx+(a[3]-b[3])*ny
                        if rv<0:a[2]-=nx*rv*f;a[3]-=ny*rv*f;b[2]+=nx*rv*(1-f);b[3]+=ny*rv*(1-f)
                if a[0]<L+a[4]:a[0]=L+a[4];a[2]*=-.1
                if a[0]>R-a[4]:a[0]=R-a[4];a[2]*=-.1
                if a[1]>B-a[4]:a[1]=B-a[4];a[3]=0;a[2]*=.8
        for p in P:p[2]*=.98;p[3]*=.985
    return P
def tree(g,x,y,s,fr_):
    G=['#1c5038','#2f7a3c','#52a344','#86cc50','#c0ec6e']
    g.part(poly((x-2.4*s,y),(x+2.4*s,y),(x+1.6*s,y-9*s),(x-1.6*s,y-9*s)),lin(['#4a2c28','#7a4a30','#b07a44'],x-2*s,y,x+2*s,y),'#1c3040')
    C=U(ell(x,y-17*s,10*s,8.5*s),ell(x-7*s,y-13*s,6.5*s,5.8*s),ell(x+7*s,y-13*s,6.5*s,5.8*s));g.part(C,lit(G,7*s,k=1.6),'#1c3040')
    if s>.6:
        for dx,dy in((-6,-14),(1,-20),(6,-12),(-1,-13),(8,-16),(-9,-10)):
            X,Y=x+dx*s,y+dy*s;g.paint(ell(X,Y,1.7*s,1.7*s),fr_[0]);g.paint(ell(X-.5,Y-.5,.9*s,.9*s),fr_[1])
def scene(side):
    W,H=(422,206) if side else (206,422);p=Pix(W,H);X,Y=p.X,p.Y;ck=(np.floor(X)+np.floor(Y))%2>0
    hz=128 if side else 290
    SK=['#2f8fc8','#4aa8d8','#6cc2e4','#98dcec','#c8f0ea','#fdf0c0','#ffdc94'];t=np.clip(Y/hz,0,.999)*7;i=t.astype(int);j=np.where((t-i>.86)&ck,np.minimum(6,i+1),i);p.c[:]=np.array(SK,object)[j]
    # sun and its rays, low behind the jar
    sx,sy=(332,96) if side else (103,250);a=np.arctan2(Y-sy,X-sx);d=np.hypot(X-sx,Y-sy)
    ray=(np.sin(a*14)>.35)&(Y<hz)&(d>48);UP=dict(zip(SK,['#46a0d4','#62b6e0','#86d0ea','#b0e6f0','#dcf8ee','#fffad8','#ffeab0']))
    for c,v in UP.items():p.c[ray&(p.c==c)]=v
    p.c[(d<56)&(Y<hz)&((d<53)|ck)]='#fff0b0';p.c[(d<46)]='#fffbe0'
    # clouds
    def cloud(x,y,s):
        f=U(ell(x,y,13*s,5*s),ell(x-9*s,y+2*s,9*s,4*s),ell(x+10*s,y+2*s,10*s,4*s),ell(x+3*s,y-4*s,7*s,5*s));f2=I(f,lambda X,Y:Y-(y+4*s));p.part(f2,lin(['#a8cce0','#d8eef4','#ffffff'],x-4*s,y-6*s,x+4*s,y+5*s,[.35,.6]),ol=None)
    for c in(((30,16,.9),(236,24,1.0),(404,20,.8),(228,92,.7)) if side else ((22,22,1.1),(184,34,1.0),(16,150,.9),(196,164,.9))):cloud(*c)
    # hills and orchard
    hill=lambda b,am,f,ph:(lambda x,y:b+am*np.sin(x*f+ph)-y)
    p.part(hill(hz-18,7,.03,1),lin(['#4a9a8c','#6cb89c'],0,hz-24,0,hz),'#3a8088');p.part(hill(hz-8,5,.045,3),lin(['#4a9a54','#74bc58'],0,hz-14,0,hz+6),'#2f6e50')
    ap=('#c8203a','#ff7a6a');og=('#e07a10','#ffc85a')
    for k,x in enumerate(range(6,W+10,17)):tree(p,x,hz+2+(k%2)*2,.55,ap)
    GR=['#2f7a3c','#4a9a40','#74bc4a','#a4dc5a'];p.part(hill(hz+6,2,.05,0),lin(GR,0,hz+4,0,H,[.35,.6,.9]),'#1f5a3c')
    r=np.random.default_rng(4)
    for _ in range(W*(H-hz)//190):
        x,y=int(r.integers(0,W-3)),int(r.integers(hz+12,H-2));c=GR[int(r.integers(0,2))];p.px(c,(x,y),(x+1,y-1)) if r.random()<.75 else p.px(['#ffffff','#ffd43b','#ff8fab'][int(r.integers(0,3))],(x,y),(x+1,y))
    for k,(x,y,s) in enumerate(((226,172,1.25),(414,176,1.35)) if side else ((10,338,1.7),(197,342,1.7))):tree(p,x,y,s,ap if k%2==0 else og)
    D=pil(p)
    # the jar
    if side:JX0,JX1,JY,JB=258,406,30,176
    else:JX0,JX1,JY,JB=26,180,184,374
    cx=(JX0+JX1)/2
    body=lambda o:U(box(JX0+o,JY+14+o,JX1-o,JB-o,15-o*.6),box(JX0+13+o,JY+2,JX1-13-o,JY+30,3))
    # the crate it stands on
    st=Pix(W,H);bw=(JX1-JX0)+(22 if side else 2);bx0=int(cx-bw/2);WD=['#4a2c28','#6e4430','#8f5f3c','#b8854e','#dcae70']
    st.part(ell(cx,JB+(26 if side else 40),bw/2+10,5),'#2f7a3c',ol=None)
    st.part(box(bx0,JB-3,bx0+bw,JB+6,1),lin(WD[1:],bx0,JB-4,bx0+bw*.6,JB+10,[.3,.6,.85]));yb=JB+6
    ye=JB+(28 if side else 42)
    y=yb
    while y<ye-4:st.part(box(bx0+3,y,bx0+bw-3,min(ye,y+12),1),lin(WD[1:],bx0,y,bx0+bw*.7,y+12,[.4,.7,.93]));y+=12
    for x in(bx0+3,bx0+bw-13):st.part(box(x,yb,x+10,ye,1),lin(WD[1:],x,0,x+10,ye,[.3,.6,.9]));st.px(WD[0],(int(x+4),yb+4),(int(x+4),ye-6))
    D.alpha_composite(pil(st))
    g=Pix(W,H);g.part(body(0),lin(['#8cc8d8','#b4e0e6','#d8f4f2'],JX0,JY,JX1,JB,[.4,.8]),'#1a3a5a');im=np.array(pil(g));m=im[...,3]>0;im[...,3]=np.where(m,120,0);ol=(im[...,:3]==hx('#1a3a5a')).all(-1)&m;im[ol,3]=255;D.alpha_composite(Image.fromarray(im))
    # the pile
    LS=[10,8,9,7,6,'dice',7,5,4,'honey',6,5,'crwn',4,3,2,'cbomb',3,1,'lucky',2,1,0,0] if not side else [10,9,8,7,'dice',6,5,'crwn',4,5,'cbomb',2,3,1,0,0]
    AR=[12,16,20,24,28,34,38,44,46,52,60];items=[((AR[l]/2-.4) if type(l) is int else 12.4,l) for l in LS]
    P=settle(JX0+4,JX1-4,JB-4,items)
    lay=Image.new('RGBA',(W,H))
    for l,dx,dy in(((4,-34,-10),(2,-8,-13),('kintsugi',22,-10),(3,48,-6)) if not side else ((3,-30,-6),('kintsugi',0,-11),(2,26,-8),(1,44,-4))):f=fruit(l) if type(l) is int else ic(l);put(lay,f,cx+dx-f.width//2,JY+dy-f.height//2+6)
    for q in P:f=fruit(q[5]) if type(q[5]) is int else ic(q[5]);put(lay,f,round(q[0]-f.width/2),round(q[1]-f.height/2))
    D.alpha_composite(lay)
    topy=min(q[1]-q[4] for q in P);print('top',topy,'mouth',JY)
    # the glass in front: rim, light down the left, a thin line of light down the right, juice on the inside
    f=Pix(W,H);GL=['#5aa8c4','#9ad8e4','#e0fbff'];
    f.part(D_(box(JX0+9,JY-1,JX1-9,JY+7,3),box(JX0+13,JY+7.5,JX1-13,JY+8)),lin(GL,JX0,JY,JX1,JY+10,[.35,.8]),'#1a3a5a')
    f.part(box(JX0+15,JY+11,JX1-15,JY+13,1),lin(GL,JX0,JY,JX1,JY+10,[.35,.8]),'#3a7a9a')
    D.alpha_composite(pil(f))
    h=np.zeros((H,W,4),np.uint8)
    def shine(x0,y0,x1,y1,a,w=0):
        for y in range(y0,y1):
            for x in range(x0,x1):h[y,x]=(255,255,255,a)
    shine(JX0+6,JY+34,JX0+10,JB-46,150);shine(JX0+6,JB-42,JX0+10,JB-34,150);shine(JX0+12,JY+38,JX0+14,JB-70,90);shine(JX1-7,JY+44,JX1-5,JB-20,110)
    for k in range(9):h[JY+20+k//2:JY+22+k//2,JX0+22-k]=(255,255,255,170)
    D.alpha_composite(Image.fromarray(h))
    # what falls in
    FALL=((ic('jar_moon'),278,-3,0),(ic('dice'),352,3,0)) if side else ()
    # who came to look
    fx,ko,ra=fr('SCP','m_tip'),fr('REGA','m_stand'),fr('SWNA','m_wave')
    ck_=Image.open('rkFS.png').convert('RGBA');cs=Image.open('rkSU.png').convert('RGBA')
    def shadow(x,y):
        s=Pix(W,H);s.part(ell(x+9,y+17,9,2),'#2f7a3c',ol=None);D.alpha_composite(pil(s))
    if side:
        T1=(('OVER',56,18,14,0),('RIPE',56,64,76,4))
        for im_,x,y in((fx,176,187),(ko,202,184),(ra,226,186)):shadow(x,y);put(D,im_,x,y)
        put(D,cs,JX0+4,JY-19)
    else:
        T1=(('OVER',53,16,20,0),('RIPE',53,38,82,4))
        for im_,x,y in((fx,5,396),(ko,183,384),(ra,186,403)):shadow(x,y);put(D,im_,x,y)
        put(D,cs,JX0+4,JY-20)
    for s,HT,x,y,i0 in T1:put(D,word_im(s,HT,KIND[i0:i0+4],i0),x-5,y-14)
    t=text('by Dante Ghetsis','#fff2d8','#2a1a3a',20,1)
    if side:put(D,t,56,148);b=bar(188);put(D,b,26,168)
    else:put(D,t,(W-t.width)//2,146);b=bar(142);put(D,b,int(cx-71),JB+17)
    return D
def D_(a,*b):return D(a,*b) if 0 else a
if __name__=='__main__':
    import sys
    for s in(0,1):scene(s).save(f'f2_{"us"[s]}.png')
    a,b=Image.open('f2_u.png'),Image.open('f2_s.png');a.resize((a.width*4,a.height*4),0).save('a.png');b.resize((b.width*4,b.height*4),0).save('b.png')
