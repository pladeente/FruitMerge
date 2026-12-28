"""The title, one drawing for any height: fruit letters (as the old logo has them) or bone letters. Shapes are on a 100-high box, y down."""
from pk import *
def sc(f,k,dx,dy,a=0,px=0,py=0):
    ca,sa=math.cos(a),math.sin(a)
    def g(x,y):
        u,v=(x-dx)/k-px,(y-dy)/k-py;return f(u*ca+v*sa+px,-u*sa+v*ca+py)*k
    return g
def rnd(f,r):return lambda x,y:f(x,y)-r
S=27  # stroke
def lE(w=66):return rnd(U(box(4,4,S-4,96),box(4,4,w-4,S-5),box(4,39,w-12,61),box(4,77,w-4,96)),4)
def lP(w=70,leg=False):
    bowl=D(ell(w-33,33,33,33),ell(w-35,33,9,8))
    f=U(rnd(box(4,4,S-4,96),4),I(bowl,box(S-8,-2,w+4,70)),rnd(D(box(4,4,w-34,62),box(S-2,25,w-34,41)),4))
    hole=box(S,25,w-34,41,3)
    f=D(U(f),U(hole,ell(w-35,33,9,8)))
    if leg:f=U(f,rnd(poly((S+2,58),(S+27,56),(w-2,92),(w-4,96),(w-24,96)),4))
    return f
LET={
'O':(92,D(ell(46,50,46,49),ell(46,50,15,17))),
'V':(86,rnd(poly((4,4),(27,4),(43,58),(59,4),(82,4),(55,96),(31,96)),4)),
'E':(66,lE()),'R':(74,lP(72,True)),'P':(70,lP()),
'I':(32,rnd(curve((9,2,),(23,1),(26,20),(29,50),(27,82),(21,98),(10,98),(5,82),(3,50),(5,20)),1))}
FR={
'melon':['#12402c','#1f6a38','#3f9c40','#7bc950','#c4ee7c'],
'grape':['#2c1560','#4c2a96','#7446c4','#a478e6','#dcc6ff'],
'orange':['#8c3208','#cc5a08','#f6860c','#ffb03a','#ffe08a'],
'straw':['#5c0f2c','#a01c34','#dc3448','#fb6262','#ffb0a4'],
'blue':['#142060','#234498','#3c6cd0','#6fa0f2','#c4dcff'],
'banana':['#7a4410','#c4840c','#f4be1c','#ffde54','#fff6b0'],
'peach':['#a03c4c','#e06a5c','#ff9c78','#ffc49a','#ffe8cc'],
'lime':['#24601c','#4c9428','#86c838','#b8ec5e','#ecffb0']}
KIND=['melon','grape','orange','straw','blue','banana','peach','lime']
TILT=[-.05,.03,-.02,.04,-.03,.05,-.03,.05];BOB=[0,3,-2,2,-1,1,-2,1]
def h2(x,y,s=0):
    v=np.sin(np.floor(x)*127.1+np.floor(y)*311.7+s*74.7)*43758.5453;return v-np.floor(v)
def letter(p,ch,kind,x,y,k,i,mode='fruit',ol=OL):
    w,f=LET[ch];F=sc(f,k,x,y,TILT[i],w/2,50);r=max(4,11*k);T=lambda g:sc(g,k,x,y,TILT[i],w/2,50)
    if mode=='bone':
        B=['#3a2648','#6e5468','#a88c88','#dcc6a4','#fff4d8'];p.part(F,lit(B,r,k=1.5),ol);return F
    R=FR[kind]
    if kind=='melon':
        p.part(F,lit(R,r*1.1),ol)
        # the cut face: pale rind, red flesh, seeds
        p.paint(T(D(ell(46,50,36,39),ell(46,50,15,17))),'#e8f8d0');p.paint(T(D(ell(46,50,32.5,35.5),ell(46,50,15,17))),lin(['#a81e38','#d8304a','#f8566a','#ff8f94'],14,14,78,86,[.2,.45,.75]))
        for a in range(8):
            t=a*math.pi/4+.35;p.paint(T(ell(46+24*math.cos(t),50+27*math.sin(t),2.6,4.6,t+math.pi/2)),'#33131f')
        # stripes on the rind
        for a in range(12):
            t=a*math.pi/6+.1;p.paint(T(D(I(ell(46,50,46,49),seg(46+36*math.cos(t),50+39*math.sin(t),46+50*math.cos(t),50+53*math.sin(t),2.4)),ell(46,50,37,40))),R[0])
    elif kind=='grape':
        p.part(F,R[1],ol)
        q=13.5;c=0
        for row in range(9):
            for col in range(9):
                cx=col*q-6+(row%2)*q/2;cy=row*q*.87-1
                if f(cx,cy)<5.5:
                    B=I(T(ell(cx,cy,7.6,7.6)),F);p.paint(B,R[0]);G=T(ell(cx-.3,cy-.3,6.4,6.4));p.paint(I(G,F),lit(R[1:],6*k,k=1.6,lift=.06));p.paint(I(T(ell(cx-2.2,cy-2.6,1.9,1.6)),F),'#f4eaff')
    else:
        p.part(F,lit(R,r),ol)
        X,Y=p.X,p.Y;M=F(X,Y)
        if kind=='orange' or kind=='lime':
            q=(M<-2.2)&(h2(X,Y,i)>.955);p.c[q]=R[1]
            e=(M<-3)&np.roll(q,1,0)&np.roll(q,0,1);p.c[e]=R[4] if kind=='lime' else R[3]
        if kind=='straw':
            n=max(5,7.5)
            for a in range(0,9):
                for b in range(0,12):
                    cx=8+a*10.5+(b%2)*5;cy=9+b*9
                    if f(cx,cy)<-5.5:p.paint(T(ell(cx,cy,1.5,2.6)),'#ffd43b');p.paint(T(ell(cx+1.2,cy+2.6,1.4,1.2)),R[1])
        if kind=='blue':
            q=(M<-2)&(h2(X/2,Y/2,3)>.93);p.c[q]=R[3];q=(M<-2)&(h2(X/2,Y/2,9)>.95);p.c[q]=R[1]
        if kind=='banana':
            for cx,cy,a,b in((19,24,3.4,2.4),(10,43,2.2,3.2),(20,62,2.6,3.8),(12,78,3.4,2.2),(18,81,1.6,1.6),(15,34,1.4,1.4)):p.paint(T(ell(cx,cy,a,b)),'#8a4a14');p.paint(T(ell(cx+.6,cy+.6,a*.5,b*.5)),'#5c2c10')
            p.paint(T(box(0,-4,40,7)),'#5c3a16');p.paint(T(box(0,93,40,102)),'#4a2a14')
        if kind=='peach':
            for j in(0,1):
                q=(M<-1.5)&(np.hypot((X-x)/k-60,(Y-y)/k-38)<22+5*j)&((np.floor(X)+np.floor(Y))%2>0 if j else True);v=np.isin(p.c.astype(str),R[2:4]);p.c[q&v]='#ff8466'
    # one glint
    gx,gy={'O':(18,22),'V':(13,13),'E':(11,12),'R':(11,12),'P':(11,12),'I':(12,16)}[ch]
    if kind!='grape':p.paint(T(ell(gx,gy,2.4,5.5,.2)),'#ffffff')
    return F
LEAF=['#1c4a2c','#2f7a34','#62b43e','#b0e25e']
def leaf(p,x,y,l,w,a,ol=OL):
    ca,sa=math.cos(a),math.sin(a);Q=lambda t,s:(x+ca*l*t-sa*w*s,y+sa*l*t+ca*w*s)
    f=curve(Q(0,0),Q(.35,-.5),Q(.75,-.35),Q(1,0),Q(.7,.4),Q(.3,.45));p.part(f,lin(LEAF,*Q(.3,-.6),*Q(.6,.6),[.25,.5,.78]),ol);p.paint(seg(*Q(.1,0),*Q(.85,0),.45),LEAF[0])
def word(p,s,x,y,H,kinds,i0=0,gap=5,mode='fruit',ol=OL,drip=True):
    """letters from x, top y, height H. returns the right edge"""
    k=H/100;FS=[];pos=[]
    cx=x
    for n,ch in enumerate(s):pos.append(cx);cx+=(LET[ch][0]+gap)*k
    lay=[]
    for n,ch in enumerate(s):
        i=i0+n;q=Pix(p.w,p.h);yy=y+BOB[i]*k*1.2;F=letter(q,ch,kinds[n],pos[n],yy,k,i,mode,ol);lay.append((q,F,i,pos[n],yy,ch))
    # a dark body behind all of it: thick edge and a drop below
    M=np.zeros((p.h,p.w),bool)
    for q,*_ in lay:M|=np.not_equal(q.c,None)
    G=M.copy()
    for _ in range(max(1,round(H/40))):
        P=np.pad(G,1);G=G|P[2:,1:-1]|P[:-2,1:-1]|P[1:-1,2:]|P[1:-1,:-2]
    E=G.copy()
    for d in range(1,max(2,round(H/14))+1):E|=np.pad(G,((d,0),(0,0)))[:p.h]
    p.c[E]=ol
    for q,F,i,px_,yy,ch in lay:
        if ch in 'RP':p.c[int(yy+18*k):int(yy+48*k),int(px_+24*k):int(px_+46*k)]=ol
    for q,F,i,px_,yy,ch in lay:
        kd=kinds[i-i0]
        if mode=='fruit':
            if kd=='straw':
                for a in(-2.6,-2.0,-1.2,-.5):leaf(q,px_+30*k,yy+4*k,20*k+2,10*k+2,a,ol)
            if kd=='blue':
                for a in range(-2,3):q.part(poly((px_+(38+a*8-5)*k,yy+5*k),(px_+(38+a*9)*k,yy-9*k),(px_+(38+a*8+5)*k,yy+5*k)),FR['blue'][1 if a%2 else 2],ol)
            if kd=='peach':
                q.part(seg(px_+34*k,yy+3*k,px_+38*k,yy-9*k,max(1,2*k)),'#7a4a24',ol);leaf(q,px_+38*k,yy-5*k,30*k,14*k,-.45,ol)
            if kd=='orange':
                q.part(ell(px_+24*k,yy+1*k,5*k,3.4*k),'#2f7a34',ol);leaf(q,px_+26*k,yy-1*k,24*k,12*k,-.5,ol)
        p.over(q)
        if mode=='fruit' and drip and kd in('melon','straw','banana','peach'):
            R=FR[kd] if kd!='melon' else FR['straw'];top={'melon':80}.get(kd,91);spots={'melon':((36,22),(52,33)),'straw':((13,17),(66,27)),'banana':((15,16),),'peach':((14,24),)}[kd]
            for a,l in spots:
                X=px_+a*k;Y=yy+top*k;L_=(l+(0 if kd=='melon' else 5))*k;L_=L_*(.62 if H<44 else 1);rr=max(1.5,4.6*k)
                q2=Pix(p.w,p.h);fl=poly((X-rr*2.6,Y),(X+rr*2.6,Y),(X+rr*.9,Y+8*k),(X-rr*.9,Y+8*k));B=U(fl,seg(X,Y,X,Y+L_,rr*.85,rr*.75),ell(X,Y+L_,rr*1.2,rr*1.45))
                q2.part(B,lit(R[1:],rr*1.6),ol);cut=int(round(Y+(1 if kd=='melon' else 5)*k));keep=q2.c.copy();keep[:cut]=None
                # no line where the juice leaves the letter
                if kd=='melon':keep[keep==ol]=None
                q2.c=keep;q2.px('#ffffff' if kd!='banana' else R[4],(int(X-rr*.45),int(Y+L_)));p.over(q2)
    return cx-gap*k
def width(s,H,gap=5):return (sum(LET[c][0]+gap for c in s)-gap)*H/100
if __name__=='__main__':
    p=Pix(210,60);w=width('OVERRIPE',36);print(w);word(p,'OVERRIPE',(210-w)/2,12,36,KIND)
    a=p.img(5,'#3a2a50');a.save('t1.png')
    p=Pix(210,150);w=width('OVER',58);word(p,'OVER',(210-w)/2,12,58,KIND[:4]);w=width('RIPE',58);word(p,'RIPE',(210-w)/2,80,58,KIND[4:],4);p.img(5,'#78b8e0').save('t2.png')
    p=Pix(210,60);w=width('OVERRIPE',36);word(p,'OVERRIPE',(210-w)/2,12,36,KIND,mode='bone',ol='#0a0412');p.img(5,'#143038').save('t3.png')
