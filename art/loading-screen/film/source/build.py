"""Splits the approved picture (the full jar) into its moving parts and bakes the film. Out: load-up.png, load-side.png (one sheet each: the backdrop and every part) and film.json"""
from s2 import *
import title as TT,json,sys
sys.path.insert(0,'/root/L')
BL={0:(102,79),1:(89,92)}   # spare cells left and right, above and below, for other screens
FPS=30
class PO(Pix):
    """a sheet whose cell 0,0 is the picture's corner"""
    def __init__(s,w,h,bx,by):super().__init__(w+2*bx,h+2*by);s.X=s.X-bx;s.Y=s.Y-by;s.o=(bx,by)
    def px(s,c,*P):return super().px(c,*[(int(x+s.o[0]),int(y+s.o[1])) for x,y in P])
def backdrop(side):
    W,H=(422,206) if side else (206,422);bx,by=BL[side];p=PO(W,H,bx,by);X,Y=p.X,p.Y;ck=(np.floor(X)+np.floor(Y))%2>0
    hz=128 if side else 290
    SK=['#2f8fc8','#4aa8d8','#6cc2e4','#98dcec','#c8f0ea','#fdf0c0','#ffdc94'];t=np.clip(Y/hz,0,.999)*7;i=t.astype(int);j=np.where((t-i>.86)&ck,np.minimum(6,i+1),i);p.c[:]=np.array(SK,object)[j]
    sx,sy=(332,96) if side else (103,250);a=np.arctan2(Y-sy,X-sx);d=np.hypot(X-sx,Y-sy)
    ray=(np.sin(a*14)>.35)&(Y<hz)&(d>48);UP=dict(zip(SK,['#46a0d4','#62b6e0','#86d0ea','#b0e6f0','#dcf8ee','#fffad8','#ffeab0']))
    for c,v in UP.items():p.c[ray&(p.c==c)]=v
    p.c[(d<56)&(Y<hz)&((d<53)|ck)]='#fff0b0';p.c[(d<46)]='#fffbe0'
    hill=lambda b,am,f,ph:(lambda x,y:b+am*np.sin(x*f+ph)-y)
    p.part(hill(hz-18,7,.03,1),lin(['#4a9a8c','#6cb89c'],0,hz-24,0,hz),'#3a8088');p.part(hill(hz-8,5,.045,3),lin(['#4a9a54','#74bc58'],0,hz-14,0,hz+6),'#2f6e50')
    ap=('#c8203a','#ff7a6a');og=('#e07a10','#ffc85a')
    def far(xs):
        for x in xs:k=(x-6)//17;tree(p,x,hz+2+(k%2)*2,.55,ap)
    far(range(6-17*7,6,17));far(range(6,W+10+17*6,17)) if 0 else (far(range(6,W+10,17)),far([x for x in range(6,W+125,17) if x>=W+10]))
    GR=['#2f7a3c','#4a9a40','#74bc4a','#a4dc5a'];p.part(hill(hz+6,2,.05,0),lin(GR,0,hz+4,0,H,[.35,.6,.9]),'#1f5a3c')
    r=np.random.default_rng(4)
    for _ in range(W*(H-hz)//190):
        x,y=int(r.integers(0,W-3)),int(r.integers(hz+12,H-2));c=GR[int(r.integers(0,2))];p.px(c,(x,y),(x+1,y-1)) if r.random()<.75 else p.px(['#ffffff','#ffd43b','#ff8fab'][int(r.integers(0,3))],(x,y),(x+1,y))
    r=np.random.default_rng(11)   # the spare edges' own grass
    for _ in range((W+2*bx)*(H+by-hz)//190):
        x,y=int(r.integers(-bx,W+bx-3)),int(r.integers(hz+12,H+by-2));c=GR[int(r.integers(0,2))];q=r.random();e=int(r.integers(0,3))
        if -2<=x<=W and y<=H:continue
        p.px(c,(x,y),(x+1,y-1)) if q<.75 else p.px(['#ffffff','#ffd43b','#ff8fab'][e],(x,y),(x+1,y))
    ex=((-46,176,1.35,1),(474,178,1.4,0)) if side else ((-30,352,1.7,1),(236,350,1.7,0))
    for x,y,s,k in ex:tree(p,x,y,s,ap if k==0 else og)
    for k,(x,y,s) in enumerate(((226,172,1.25),(414,176,1.35)) if side else ((10,338,1.7),(197,342,1.7))):tree(p,x,y,s,ap if k%2==0 else og)
    # the crate's and the characters' ground shade stays on the grass
    return p
def clouds(side):
    out=[]
    for x,y,s in(((30,16,.9),(236,24,1.0),(404,20,.8),(228,92,.7)) if side else ((22,22,1.1),(184,34,1.0),(16,150,.9),(196,164,.9))):
        p=PO(*((422,206) if side else (206,422)),40,40);f=U(ell(x,y,13*s,5*s),ell(x-9*s,y+2*s,9*s,4*s),ell(x+10*s,y+2*s,10*s,4*s),ell(x+3*s,y-4*s,7*s,5*s));p.part(I(f,lambda X,Y:Y-(y+4*s)),lin(['#a8cce0','#d8eef4','#ffffff'],x-4*s,y-6*s,x+4*s,y+5*s,[.35,.6]),ol=None);out.append(crop(pil(p),-40,-40))
    return out
def crop(im,ox=0,oy=0):
    b=im.getbbox();return im.crop(b),b[0]+ox,b[1]+oy
GEO={1:(258,406,30,176),0:(26,180,184,374)}
def jarback(side):
    W,H=(422,206) if side else (206,422);JX0,JX1,JY,JB=GEO[side];cx=(JX0+JX1)/2;D=Image.new('RGBA',(W+40,H+40));sh=lambda p:D.alpha_composite(pil(p))
    P_=lambda:PO(W,H,20,20)
    st=P_();bw=(JX1-JX0)+(22 if side else 2);bx0=int(cx-bw/2);WD=['#4a2c28','#6e4430','#8f5f3c','#b8854e','#dcae70']
    st.part(ell(cx,JB+(26 if side else 40),bw/2+10,5),'#2f7a3c',ol=None);st.part(box(bx0,JB-3,bx0+bw,JB+6,1),lin(WD[1:],bx0,JB-4,bx0+bw*.6,JB+10,[.3,.6,.85]));yb=JB+6;ye=JB+(28 if side else 42);y=yb
    while y<ye-4:st.part(box(bx0+3,y,bx0+bw-3,min(ye,y+12),1),lin(WD[1:],bx0,y,bx0+bw*.7,y+12,[.4,.7,.93]));y+=12
    for x in(bx0+3,bx0+bw-13):st.part(box(x,yb,x+10,ye,1),lin(WD[1:],x,0,x+10,ye,[.3,.6,.9]));st.px(WD[0],(int(x+4),yb+4),(int(x+4),ye-6))
    sh(st);g=P_();g.part(U(box(JX0,JY+14,JX1,JB,15),box(JX0+13,JY+2,JX1-13,JY+30,3)),lin(['#8cc8d8','#b4e0e6','#d8f4f2'],JX0,JY,JX1,JB,[.4,.8]),'#1a3a5a');im=np.array(pil(g));m=im[...,3]>0;im[...,3]=np.where(m,120,0);ol=(im[...,:3]==hx('#1a3a5a')).all(-1)&m;im[ol,3]=255;D.alpha_composite(Image.fromarray(im))
    return crop(D,-20,-20)
def jarfront(side):
    W,H=(422,206) if side else (206,422);JX0,JX1,JY,JB=GEO[side];f=Pix(W,H);GL=['#5aa8c4','#9ad8e4','#e0fbff']
    f.part(box(JX0+9,JY-1,JX1-9,JY+7,3),lin(GL,JX0,JY,JX1,JY+10,[.35,.8]),'#1a3a5a');f.part(box(JX0+15,JY+11,JX1-15,JY+13,1),lin(GL,JX0,JY,JX1,JY+10,[.35,.8]),'#3a7a9a');D=pil(f)
    h=np.zeros((H,W,4),np.uint8)
    def shine(x0,y0,x1,y1,a):h[y0:y1,x0:x1]=(255,255,255,a)
    shine(JX0+6,JY+34,JX0+10,JB-46,150);shine(JX0+6,JB-42,JX0+10,JB-34,150);shine(JX0+12,JY+38,JX0+14,JB-70,90);shine(JX1-7,JY+44,JX1-5,JB-20,110)
    for k in range(9):h[JY+20+k//2:JY+22+k//2,JX0+22-k]=(255,255,255,170)
    D.alpha_composite(Image.fromarray(h));return crop(D)
def letters(side):
    """(body, face) of each letter in place: the bodies are all under the faces, as in the title's own word()"""
    W,H=(422,206) if side else (206,422);out=[]
    for s,HT,x,y,i0 in((('OVER',56,18,14,0),('RIPE',56,64,76,4)) if side else (('OVER',53,16,20,0),('RIPE',53,38,82,4))):
        k=HT/100;cx=0
        for n,ch in enumerate(s):
            kinds=KIND[i0:i0+4];w=int(width(s,HT))+12;hh=HT+30;ol=OL;i=i0+n;q=Pix(w,hh);px_=5+cx;top=12;yy=top+BOB[i]*k*1.2;letter(q,ch,kinds[n],px_,yy,k,i,'fruit',ol)
            M=np.not_equal(q.c,None);G=M.copy()
            for _ in range(max(1,round(HT/40))):P=np.pad(G,1);G=G|P[2:,1:-1]|P[:-2,1:-1]|P[1:-1,2:]|P[1:-1,:-2]
            E=G.copy()
            for d in range(1,max(2,round(HT/14))+1):E|=np.pad(G,((d,0),(0,0)))[:hh]
            b=Pix(w,hh);b.c[E]=ol
            if ch in'RP':b.c[int(yy+18*k):int(yy+48*k),int(px_+24*k):int(px_+46*k)]=ol
            # leaves, crown and juice come from the title's own code: draw this one letter with the others left out
            face=one(w,hh,kinds,n,ch,px_,yy,k,i,HT,q)
            out.append((crop(pil(b),x-5,y-14),crop(pil(face),x-5,y-14)));cx+=(LET[ch][0]+5)*k
    return out
_src=open(TT.__file__).read();_a=_src.index("        kd=kinds[i-i0]");_b=_src.index("    return cx-gap*k\n");_body=_src[_a:_b]
_fn="def _one(p,q,kinds,i,i0,px_,yy,k,H,ch,mode='fruit',ol=OL,drip=True):\n    for _ in(0,):\n"+_body
exec(compile(_fn,'one','exec'),TT.__dict__)
def one(w,hh,kinds,n,ch,px_,yy,k,i,HT,q):
    p=Pix(w,hh);TT._one(p,q,kinds,i,i-n,px_,yy,k,HT,ch);return p
def pack(items,W):
    """shelves: tall first"""
    pos={};x=y=h=0
    for k,im in sorted(items.items(),key=lambda t:-t[1].height):
        if x+im.width+1>W:x=0;y+=h+1;h=0
        pos[k]=(x,y);x+=im.width+1;h=max(h,im.height)
    return pos,y+h
def runs(P):
    """[[frame, x, y]] without repeats"""
    o=[]
    for k,(x,y) in enumerate(P):
        if not o or o[-1][1:]!=[x,y]:o.append([k,x,y])
    return o
def build(side):
    W,H=(422,206) if side else (206,422);JX0,JX1,JY,JB=GEO[side];cx=(JX0+JX1)/2;bx,by=BL[side]
    S={};E=[]   # sprites, elements in drawing order
    def add(id,spr,x,y,**k):E.append(dict(id=id,s=spr,x=int(x),y=int(y),**k))
    S['bg']=pil(backdrop(side));add('bg','bg',-bx,-by)
    for k,(im,x,y) in enumerate(clouds(side)):S[f'c{k}']=im;add(f'c{k}',f'c{k}',x,y,k='cloud')
    S['jb'],x,y=jarback(side);add('jb','jb',x,y)
    # ---- the pour. one step of the pile's own physics is 1/56 s
    it,T=json.load(open(f'/root/L/traj{side}.json'));sp=62;t0=.42;n=len(it);AR_=[12,16,20,24,28,34,38,44,46,52,60]
    top=-by-34;F=[]
    for q in range(n):
        ys=[T[k][q][1] for k in range(len(T))];xs=[T[k][q][0] for k in range(len(T))]
        # the first knock: where it stops falling freely
        c=next(k for k in range(1,400) if T[k][q][2]<T[k-1][q][2]*.9 or abs(xs[k]-xs[k-1])>.05)
        v=max(6.5,ys[c]-ys[c-1]);path=[];y_=ys[c];k=c
        back=[]
        while y_>top:y_-=v;back.append(y_)
        F.append((c,len(back),back[::-1],xs,ys))
    lead=max(b-c for c,b,*_ in F);END=112;print('lead',lead)
    def neck(x,y,r):   # they go in by the mouth
        lo,hi=JX0+15+r,JX1-15-r;m=min(max(x,lo),hi);u=min(1,max(0,(y-(JY+8))/22));return m+(x-m)*u
    N=lead+END;pile=[]
    for q,(c,b,back,xs,ys) in enumerate(F):
        rad,l=it[q];im=fruit(l) if type(l) is int else ic(l);S[f'i{l}']=im;pts=[]
        for g in range(N):
            k=g-lead
            if k>=c:x,y=xs[k],ys[k]
            elif k>=c-b:x,y=xs[c],back[k-(c-b)]
            else:x,y=xs[c],(back[0] if back else ys[c])-3
            x=neck(x,y,rad) if y<JY+30 else x;pts.append((round(x-im.width/2),round(y-im.height/2)))
        fx,fy=round(xs[-1]-im.width/2),round(ys[-1]-im.height/2)
        # on the film's own clock
        L_=[];m=int((N/sp)*FPS)+1
        for f_ in range(m):
            g=min(N-1,int(f_/FPS*sp));L_.append((pts[g][0]-fx,pts[g][1]-fy))
        L_.append((0,0));pile.append((q,l,fx,fy,runs(L_)))
    t1=t0+N/sp
    # the four that end up on the rim fall last, and are behind the pile
    rim=((3,-30,-6),('kintsugi',0,-11),(2,26,-8),(1,44,-4)) if side else ((4,-34,-10),(2,-8,-13),('kintsugi',22,-10),(3,48,-6))
    for q,(l,dx,dy) in enumerate(rim):
        im=fruit(l) if type(l) is int else ic(l);S[f'i{l}']=im;x,y=int(cx+dx-im.width//2),int(JY+dy-im.height//2+6);P=[];yy=0.;v=9.
        d=y-top;fall=[-d+k*15 for k in range(int(d/15)+1)];P=fall+[0,-5,-8,-9,-9,-8,-5,0,-2,-3,-2,0]
        add(f'r{q}',f'i{l}',x,y,k='rim',f=runs([(0,a) for a in P]),t=round(t1-.62+q*.13,3))
    melon=0
    for q,l,x,y,R in pile:
        add(f'p{q}',f'i{l}',x,y,k='pile',f=R,t=t0)
        if l==10:melon=t0+next(a for a,b,c in R if abs(c)<=2)/FPS
    S['jf'],x,y=jarfront(side);add('jf','jf',x,y)
    b=Pix(142,12)
    Bf=bar(188 if side else 142,0);w=Bf.width;S['bf']=Bf;X,Y=(26,168) if side else (int(cx-71),JB+17);a=np.array(Bf);a[3:9,4]=hx('#1b1029')+(255,);S['bf']=Image.fromarray(a);add('bar','bf',X,Y)
    fl=np.zeros((6,w-8,4),np.uint8)
    for j,c in enumerate(('#ff8fab','#ff8fab','#e63946','#e63946','#a3202c','#a3202c')):fl[j,:]=hx(c)+(255,)
    fl[:,-1]=hx('#fff2d8')+(255,);S['bl']=Image.fromarray(fl);add('fill','bl',X+4,Y+3,k='fill')
    add('cast','',0,0,k='cast')
    # Cocky flies in and lands. every frame stands on the same spot
    bw,bh,ax,ay=40,36,18,30;fr_=[]
    for k,a_ in(('rkSU',1),('rkSD',1),('rkF0',.73),('rkF1',.73)):
        im=Image.open(f'b_{k}.png').convert('RGBA');c=Image.new('RGBA',(bw,bh));c.alpha_composite(im,(ax-11,ay-im.height) if a_==1 else (ax-im.width//2,max(0,ay-8-int(im.height*a_))));fr_.append(c)
    st=Image.new('RGBA',(bw*4,bh))
    for k,c in enumerate(fr_):st.alpha_composite(c,(k*bw,0))
    S['bird']=st;px,py=JX0+4,JY-(19 if side else 20);n_=int(.95*FPS);path=[]
    for k in range(n_+1):u=k/n_;e=1-(1-u)**2;path.append((round((W+60-px)*(1-e)),round((-34 if not side else -26)*math.sin(math.pi*min(1,u*1.0))*(1-u*.2)-24*(1-e))))
    add('bird','bird',px+11-ax,py+20-ay,k='bird',f=runs(path),t=round(t1-.72,3),w=bw)
    # the name
    L=letters(side)
    for j,z in((0,'body'),(1,'face')):
        for q,pr in enumerate(L):
            im,x,y=pr[j];S[f'{z[0]}{q}']=im;add(f'{z}{q}',f'{z[0]}{q}',x,y,k='letter',n=q)
    t=text('by Dante Ghetsis','#fff2d8','#2a1a3a',20,1);S['cr']=t;add('credit','cr',*((56,148) if side else ((W-t.width)//2,146)),k='credit')
    # where each drip lets go: the lowest cell of the letter
    TIP=[]
    for q,n_ in((0,'dr'),(3,'dr'),(5,'dy'),(6,'dp')):
        im,x,y=L[q][1];a=np.array(im)[...,3]>0;xs=np.where(a[-1])[0];TIP.append([n_,int(x+round(xs.mean()))-2,int(y+im.height-3)])
    # small lights and juice
    E.append(E.pop(next(i for i,e in enumerate(E) if e['id']=='bird')))   # in front of the title as he flies in
    g=Image.new('RGBA',(9*4,9))
    for k,l_ in enumerate((1,3,4,2)):
        for a_ in range(-l_,l_+1):g.putpixel((k*9+4+a_,4),(255,255,255,255));g.putpixel((k*9+4,4+a_),(255,255,255,255))
        if l_>2:
            for a_,b_ in((1,1),(-1,1),(1,-1),(-1,-1)):g.putpixel((k*9+4+a_,4+b_),(255,246,192,255))
    S['gl']=g
    for n_,c in(('dr','#fb6262'),('dy','#ffde54'),('dp','#ffc49a')):
        p=Pix(5,7);p.part(U(ell(2.5,4.2,1.5,1.6),seg(2.5,2,2.5,4,.4,1)),c);p.px('#ffffff',(2,3));S[n_]=pil(p)
    # one sheet
    pos,h=pack({k:v for k,v in S.items() if k!='bg'},S['bg'].width);hh=S['bg'].height+1+h;A=Image.new('RGBA',(S['bg'].width,hh));A.paste(S['bg'],(0,0));SP={'bg':[0,0,S['bg'].width,S['bg'].height]}
    for k,(x,y) in pos.items():A.paste(S[k],(x,y+S['bg'].height+1));SP[k]=[x,y+S['bg'].height+1,S[k].width,S[k].height]
    A.save(f"out/load-{'side' if side else 'up'}.png",optimize=True)
    fr_ends=[(L[q][1][1],L[q][1][2],L[q][1][0].width,L[q][1][0].height) for q in range(8)]
    print(side,A.size,'pour ends',round(t1,2),'melon',round(melon,2),len(E));
    return dict(W=W,H=H,bx=bx,by=by,A=list(A.size),S=SP,E=E,t1=round(t1,2),melon=round(melon,2),tip=TIP,floor=(166 if side else JY-3))
def still(d,side):
    A=Image.open(f"out/load-{'side' if side else 'up'}.png");D=Image.new('RGBA',(d['W']+2*d['bx'],d['H']+2*d['by']))
    for e in d['E']:
        if e['id'] in('cast',) :
            C=Image.open('out/cast.png')
            SL=((176,187),(202,184),(226,186)) if side else ((5,396),(183,384),(186,403))
            for k,(x,y) in enumerate(SL):
                s=PO(d['W'],d['H'],d['bx'],d['by']);s.part(ell(x+9,y+17,9,2),'#2f7a3c',ol=None);D.alpha_composite(pil(s));D.alpha_composite(C.crop((0,k*17,18,k*17+17)),(x+d['bx'],y+d['by']))
            continue
        x,y,w,h=d['S'][e['s']];im=A.crop((x,y,x+(e.get('w') or w),y+h))
        if e['id']=='fill':v=int((w)*.62);im=im.crop((w-v-1,0,w,h))
        D.alpha_composite(im,(e['x']+d['bx'],e['y']+d['by']))
    return D
if __name__=='__main__':
    R={}
    for s in(0,1):
        R['side' if s else 'up']=d=build(s);D=still(d,s);D.save(f"still_{s}.png");c=np.array(D.crop((d['bx'],d['by'],d['bx']+d['W'],d['by']+d['H'])).convert('RGB')).astype(int);o=np.array(Image.open(f"/root/L/f2_{'us'[s]}.png").convert('RGB')).astype(int);q=np.abs(c-o).sum(-1)>12;ys,xs=np.where(q);print('cells that differ from the picture',q.sum(),(xs.min(),ys.min(),xs.max(),ys.max()) if q.any() else '')
        Image.fromarray((q*255).astype(np.uint8)).save(f'diff_{s}.png')
    json.dump(R,open('film.json','w'),separators=(',',':'))
