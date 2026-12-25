# 24x24 icon kit (25 Dec 2026): parts laid back to front, each shaded in flat bands from the upper left, each with its own k line.
# I('id') starts an icon, then e (ellipse), p (polygon), b (box), l (thick line), blob (foliage), leaf, s (cells by hand), apple, lemon, bloom, grass...
# A ramp is letters dark to light. Shading s: o round, d diagonal, h across, v down, b bevel, f flat. How to use it: ../README.md
import math,json,re
from PIL import Image,ImageDraw
import os
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.join(HERE,'../../..');S=os.environ.get('ICON_OUT','/tmp/icons')+'/';os.makedirs(S,exist_ok=True)   # sheets and json go to ICON_OUT, never the repo
src=open(os.path.join(ROOT,'icons24.js')).read()
PAL=dict(re.findall(r"'?([^\s,{'])'?:'(#[0-9a-f]{6})'",re.search(r'PXP24=\{(.*?)\};',src).group(1)))
RED='HRrhi';GOLD='fYya';ORG='MoOa';GRN='jGgl';DG='JjGg';TEAL='Ttqx';BLU='XBbx';PUR='WVPv';PNK='ZmpA';WOOD='KNneE';BARK='KNne';STL='LUuSw';STN='IDds';CRM='nCcw';WHT='usSw';BLK='0IDd';YEL='Yyya';GLS='Bbxw'
OC=['k'];ALL={};M=None;cur=None
class _C:
    def __getitem__(s,i):return ALL[cur][i]
    def __setitem__(s,i,v):ALL[cur][i]=v
G=_C()
def I(id):
    global M,cur
    ALL[id]=[['.']*24 for _ in range(24)];M=set();cur=id
def _in(f):
    o=set()
    for y in range(24):
        for x in range(24):
            n=sum(f(x+a,y+b) for a in(.2,.5,.8) for b in(.2,.5,.8))
            if n>=5:o.add((x,y))
    return o
def _box(m):
    X=[a for a,_ in m];Y=[b for _,b in m];return min(X),min(Y),max(X)+1,max(Y)+1
TH={1:[],2:[.45],3:[.25,.78],4:[.12,.42,.86],5:[-.02,.3,.66,.93]}
def band(r,v):
    t=TH[len(r)];i=0
    while i<len(t) and v>t[i]:i+=1
    return r[i]
def _sph(u,v):
    d=u*u+v*v;z=math.sqrt(max(0,1-d));return -.5*u-.58*v+.64*z
def lay(m,shade,o=1,on=0):
    """o=1 outline over everything, o=2 joined (outline on empty cells only), o=0 none. on=1 paint only on the last part"""
    global M
    if on:m=m&M;o=0
    if not m:print('empty part in',cur);return
    for x,y in m:G[y][x]=shade(x+.5,y+.5)
    if o:
        for x,y in m:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                q=(x+a,y+b)
                if q in m or not(0<=q[0]<24 and 0<=q[1]<24):continue
                c=G[q[1]][q[0]]
                if c=='.':G[q[1]][q[0]]='k'
                elif o==1 and c!='k':G[q[1]][q[0]]=OC[0]
    if not on:M=m if o!=2 else M|m
# how much of a surface each tone covers, dark to light, measured on the 232 the user passed (shade.py): one main colour, a narrow light cap against the outline, a dark crescent, the deepest at the lower right
SHARE={1:[1],2:[.36,.64],3:[.3,.54,.16],4:[.09,.24,.52,.15],5:[.07,.2,.42,.2,.11]}
def _tones(r):
    """(letters, shares, glint colour)"""
    if len(r)>3 and r.endswith('Sw') and r[0]!='L':return r,{4:[.1,.17,.28,.45],5:[.06,.12,.2,.27,.35]}[len(r)],''
    if r in('nCcw','nEcw'):return r,[.08,.22,.42,.28],''
    g='' if set(r)&set('nNKc') else 'w'
    if len(r)>4 and r[-1]=='w':r=r[:-1]
    if len(r)==5 and r[-1]=='i':r=r[:-1]
    if r in('MoOa','MoO','MoOy'):r='fMoO'
    if r=='LUuS':return r,[.1,.2,.33,.37],g
    return r,SHARE[len(r)],g
def _rank(m,val,r,sh):
    """gives each cell its tone by its place in the order, so the shares hold on any shape"""
    L=sorted(m,key=lambda q:val(q[0]+.5,q[1]+.5));n=len(L);T={};i=0;c=0
    cut=[];acc=0
    for q in sh:acc+=q;cut.append(acc*n)
    for k,q in enumerate(L):
        while i<len(r)-1 and k>=cut[i]-.001:i+=1
        T[q]=r[i]
    return T
def _sh(s,r,m):
    x0,y0,x1,y1=_box(m);w=max(1,x1-x0);h=max(1,y1-y0)
    if s in('o','d','h','v') and len(r)>1:
        r,sh,g=_tones(r);cx,cy=(x0+x1)/2,(y0+y1)/2;R=(w+h)/4+.6
        if s=='o':val=lambda x,y:-.5*(x-cx)/(w/2+.6)-.58*(y-cy)/(h/2+.6)+.16*math.sqrt(max(0,1-((x-cx)/(w/2+.6))**2-((y-cy)/(h/2+.6))**2))
        elif s=='d':val=lambda x,y:-(x-x0)/w-(y-y0)/h
        elif s=='h':val=lambda x,y:-(x-x0)
        else:val=lambda x,y:-(y-y0)
        if s in 'hv':   # whole columns or rows, no ragged edge
            k0,k1=(x0,x1) if s=='h' else (y0,y1);C=[sum(sh[:i+1]) for i in range(len(sh))];N=k1-k0;L=[];
            for k in range(N):
                q=1-(k+.5)/N;i=0
                while i<len(r)-1 and q>C[i]:i+=1
                L.append(r[i])
            if len(r)>2 and N>4 and r[-1] not in L:L[0]=r[-1]
            T={(x,y):L[(x-x0) if s=='h' else (y-y0)] for x,y in m}
        else:T=_rank(m,val,r,sh)
        if s=='o' and g and len(m)>=26 and len(r)>2:
            gx,gy=int(cx-.42*w*.62),int(cy-.46*h*.62)
            for a,b in(((0,0),) if len(m)<34 else ((0,0),(1,0),(0,1)) if len(m)<130 else ((1,0),(0,1),(1,1),(0,2))):
                q=(gx+a,gy+b)
                if q in T:T[q]=g
        return lambda x,y:T.get((int(x),int(y)),r[0])
    if s=='b':
        def f(x,y):
            a,b=int(x),int(y);n=len(r)
            if (a,b-1) not in m or (a-1,b) not in m:return r[-1]
            if (a,b+1) not in m or (a+1,b) not in m:return r[0]
            return r[n//2]
        return f
    return lambda x,y:r[0]
def e(cx,cy,rx,ry,r,s='o',o=1,on=0,rot=0):
    c,q=math.cos(math.radians(rot)),math.sin(math.radians(rot))
    def f(x,y):
        a=(x-cx)*c+(y-cy)*q;b=-(x-cx)*q+(y-cy)*c;return (a/rx)**2+(b/ry)**2<=1
    m=_in(f)
    if m:lay(m,_sh(s,r,m),o,on)
def pts(t):return [tuple(map(float,a.split(','))) for a in t.split()] if isinstance(t,str) else t
def inpoly(P):
    def f(x,y):
        c=False;j=len(P)-1
        for i in range(len(P)):
            (a,b),(u,v)=P[i],P[j]
            if (b>y)!=(v>y) and x<(u-a)*(y-b)/(v-b)+a:c=not c
            j=i
        return c
    return f
def p(t,r,s='d',o=1,on=0):
    m=_in(inpoly(pts(t)))
    if m:lay(m,_sh(s,r,m),o,on)
    else:print('empty poly',cur,t)
def b(x,y,w,h,r,s='b',o=1,on=0):
    m={(i,j) for i in range(x,x+w) for j in range(y,y+h) if 0<=i<24 and 0<=j<24};lay(m,_sh(s,r,m),o,on)
def _near(P,x,y):
    B=(9e9,0,0)
    for (a,b_),(u,v) in zip(P,P[1:]):
        dx,dy=u-a,v-b_;L=dx*dx+dy*dy or 1;t=max(0,min(1,((x-a)*dx+(y-b_)*dy)/L));X,Y=a+dx*t,b_+dy*t;d=math.hypot(x-X,y-Y)
        if d<B[0]:B=(d,x-X,y-Y)
    return B
def curve(P,n=8):
    P=pts(P);Q=[P[0]]+P+[P[-1]];o=[]
    for i in range(1,len(Q)-2):
        a,b_,c,d=Q[i-1:i+3]
        for k in range(n):
            t=k/n;o.append(tuple(.5*(2*b_[j]+(c[j]-a[j])*t+(2*a[j]-5*b_[j]+4*c[j]-d[j])*t*t+(3*b_[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return o+[P[-1]]
def l(t,w,r,o=1,on=0,c=0):
    """a thick line; c=1 bends smoothly through the points"""
    P=curve(t) if c else pts(t);m=_in(lambda x,y:_near(P,x,y)[0]<=w/2)
    def f(x,y):
        d,a,b_=_near(P,x,y);return band(r,.52-(a*.75+b_*.75)/(w/2+.01)*.6)
    if m:lay(m,f if len(r)>1 else lambda x,y:r[0],o,on)
    else:print('empty line',cur,t)
def blob(L,r,o=1):
    """foliage and clouds: overlapping round lobes 'x,y,r', the later ones in front, each lit alone"""
    L=pts(L);f=lambda x,y:any(math.hypot(x-a,y-b_)<=c for a,b_,c in L);m=_in(f)
    x0,y0,x1,y1=_box(m)
    def sh(x,y):
        c=[q for q in L if math.hypot(x-q[0],y-q[1])<=q[2]] or [min(L,key=lambda q:math.hypot(x-q[0],y-q[1])-q[2])]
        a,b_,R=c[-1];v=_sph((x-a)/(R+.5),(y-b_)/(R+.5));g=1-((x-x0)/(x1-x0)*.4+(y-y0)/(y1-y0)*.6)
        return band(r,v*.6+g*.42)
    lay(m,sh,o)
def leaf(x0,y0,x1,y1,w,r='jGgl',o=1,rib=1,bend=0):
    """a leaf from its stalk to its tip, w wide: light on the upper half, a rib in the darkest shade"""
    dx,dy=x1-x0,y1-y0;L=math.hypot(dx,dy);nx,ny=-dy/L,dx/L
    if nx*.6+ny*.8>0:nx,ny=-nx,-ny
    def uv(x,y):
        t=((x-x0)*dx+(y-y0)*dy)/L/L;return t,(x-x0)*nx+(y-y0)*ny-bend*4*t*(1-t)
    hw=lambda t:w/2*math.sin(math.pi*max(0,min(1,t))**.8)**.85 if 0<t<1 else 0
    m=_in(lambda x,y:abs(uv(x,y)[1])<=hw(uv(x,y)[0]))|{(int(x0+dx*t),int(y0+dy*t)) for t in(.15,.3,.5,.7,.85) if bend==0}
    def f(x,y):
        t,v=uv(x,y)
        if rib and abs(v)<.5 and t<.82 and w>3:return r[0]
        q=v/(w/2);return r[-1] if q>.45 and t>.25 and t<.8 else r[2] if q>0 else r[1]
    lay(m,f,o)
def s(x,y,t):
    """hand-placed cells: rows by '/', '.' skips, '_' clears"""
    for j,row in enumerate(t.split('/')):
        for i,c in enumerate(row):
            if c=='.':continue
            if 0<=x+i<24 and 0<=y+j<24:G[y+j][x+i]='.' if c=='_' else c
            else:print('off grid',cur,x+i,y+j)
def dots(t,c):
    for q in t.split():
        a,b_=map(int,q.split(','));G[b_][a]=c
def mirror(a=12):
    for y in range(24):
        for x in range(a):G[y][23-x]=G[y][x]
def shift(dx,dy):
    N=[['.']*24 for _ in range(24)]
    for y in range(24):
        for x in range(24):
            if G[y][x]!='.':
                if 0<=x+dx<24 and 0<=y+dy<24:N[y+dy][x+dx]=G[y][x]
                else:print('shift cuts',cur)
    G[:]=N
# ---- fruit, drawn at the size asked
def cherry(x,y,r,ramp=RED):
    e(x,y,r,r,ramp)
def apple(x,y,r,ramp=RED,stem=1):
    P=[(x+r*a,y+r*b_) for a,b_ in((-.0,-.62),(-.45,-.92),(-.9,-.62),(-1.05,0),(-.82,.62),(-.42,1),(0,.86),(.42,1),(.82,.62),(1.05,0),(.9,-.62),(.45,-.92))]
    p(P,ramp,'o')
    if stem:l([(x,y-r*.5),(x+.4,y-r*1.25)],1,'N')
def lemon(x,y,rx,ry,ramp=GOLD,rot=-20):
    c,q=math.cos(math.radians(rot)),math.sin(math.radians(rot))
    def f(X,Y):
        a=(X-x)*c+(Y-y)*q;b_=-(X-x)*q+(Y-y)*c;return (a/rx)**2+(b_/ry)**2<=1 or abs(a)<=rx*1.28 and abs(b_)<=ry*.32
    m=_in(f);lay(m,_sh('o',ramp,m))
def pear(x,y,r,ramp='2gl'+'a'):
    m=_in(lambda X,Y:math.hypot(X-x,Y-y-r*.45)<=r or math.hypot(X-x,Y-y+r*.75)<=r*.62 or abs(X-x)<=r*.62-(-(Y-y)+0)*0 and -r*.75<=Y-y<=0);lay(m,_sh('o',ramp,m))
def straw(x,y,r,cap=1):
    P=[(x-r*.95,y-r*.55),(x-r*.45,y-r*.95),(x+r*.45,y-r*.95),(x+r*.95,y-r*.55),(x+r*.85,y+r*.1),(x+r*.45,y+r*.8),(x,y+r*1.15),(x-r*.45,y+r*.8),(x-r*.85,y+r*.1)];p(P,RED,'o')
def ink(c='k'):OC[0]=c
def bloom(x,y,r,ramp,core='Yya',n=5,a0=-90,pr=.52,cr=.27,line=None):
    ink(line or ramp[0]);r2=ramp[1:] if len(ramp)>3 else ramp
    for k in range(n):
        a=math.radians(a0+360/n*k);e(x+r*.56*math.cos(a),y+r*.56*math.sin(a),r*pr,r*pr,r2,'d')
    e(x,y,r*cr+.3,r*cr+.3,core);ink()
def grass(y,h,x0=1,x1=23,soil=0):
    """a strip of turf: tufts along the top, h rows, soil rows below"""
    import random;R=random.Random(cur)
    m={(x,j) for x in range(x0,x1) for j in range(y,y+h+soil)}|{(x,y-1) for x in range(x0,x1) if R.random()<.35}
    def f(X,Y):
        x,j=int(X),int(Y);d=j-y
        if d<0:return 'l'
        if d<h:return ('l' if R.random()<.35 else 'g') if d==0 else ('g' if R.random()<.35 else 'G') if d<h-1 or h<3 else ('j' if R.random()<.7 else 'G')
        q=(d-h)/max(1,soil);c=R.random();return ('G' if d==h and c<.35 else 'n' if q<.5 else 'N') if c<.8 else ('e' if q<.4 else 'K' if q>.6 else 'N')
    lay(m,f)
def trunk(x,y,w,y2=23,fl=2.5,ramp=BARK):p([(x-w/2,y),(x+w/2,y),(x+w/2+.3,y2-3),(x+w/2+fl,y2),(x-w/2-fl,y2),(x-w/2-.3,y2-3)],ramp,'h')
def pot(x,y,w,h,ramp='FMoO'):
    p([(x-w*.4,y+2),(x+w*.4,y+2),(x+w*.3,y+h),(x-w*.3,y+h)],ramp,'h');b(round(x-w/2),y,w,2,ramp,'h')
def bone(x,y):s(x,y,'.kk....kk./kcEk..kEEk/kEEEkkEEEek/.kEEEEEEek./kEEEkkEEeek/keek..keek/.kk....kk.')
def ring(x,y,R,r,ramp,sq=1,s='o',o=1):
    m=_in(lambda X,Y:r<=math.hypot(X-x,(Y-y)/sq)<=R);lay(m,_sh(s,ramp,m),o)
def star(cx,cy,R,r,ramp,s='d',n=5,a0=-90,o=1):p([(cx+(R if i%2==0 else r)*math.cos(math.radians(a0+180/n*i)),cy+(R if i%2==0 else r)*math.sin(math.radians(a0+180/n*i))) for i in range(2*n)],ramp,s,o)
def flame(x,y,w,h,ramp='RMoO',core='Oya'):
    """a flame standing on (x,y)"""
    q=lambda k:[(x+a*w*k,y-b_*h*k) for a,b_ in((-.3,0),(-.5,.28),(-.34,.55),(-.2,.42),(.05,1),(.3,.62),(.34,.5),(.5,.3),(.3,0))]
    p(q(1),ramp,'d');p(q(.55),core,'v',0)
# ---- checks and sheets
def seal(ids=None):
    """closes every outline: colour on the grid's edge becomes line, see-through cells beside colour become line"""
    for id in ids or ALL:
        g=ALL[id]
        for y in range(24):
            for x in range(24):
                if (x in(0,23) or y in(0,23)) and g[y][x]!='.':g[y][x]='k'
        F=[(x+a,y+b_) for y in range(24) for x in range(24) if g[y][x] not in '.k' for a,b_ in((1,0),(-1,0),(0,1),(0,-1)) if g[y+b_][x+a]=='.']
        for x,y in F:g[y][x]='k'
def sub(f,id,new):
    t=open(f).read();i=t.index("\nI('"+id+"')")+1;j=t.find("\nI('",i);j=j if j>0 else t.index("\nsave(",i);open(f,'w').write(t[:i]+new.strip()+t[j:])
def subs(f,text):
    import re as _r
    for b_ in _r.split(r"\n(?=I\(')",'\n'+text):
        m=_r.match(r"\s*I\('(\w+)'\)",b_)
        if m:sub(f,m.group(1),b_)
def check(ids=None):
    bad=0
    for id in ids or ALL:
        g=ALL[id];gap=[];C=[(x,y) for y in range(24) for x in range(24) if g[y][x]!='.']
        for x,y in C:
            c=g[y][x]
            if c not in PAL:print('BAD LETTER',id,c,x,y);bad+=1
            if c!='k':
                for a,b_ in((1,0),(-1,0),(0,1),(0,-1)):
                    X,Y=x+a,y+b_
                    if not(0<=X<24 and 0<=Y<24) or g[Y][X]=='.':gap.append('ABCDEFGHIJKLMNOPQRSTUVWX'[x]+str(y+1));break
        x0,y0,x1,y1=_box(C);L=max(x1-x0,y1-y0);cx,cy=(x0+x1)/2,(y0+y1)/2;seen=set();n=0;sm=[]
        for q in C:
            if q in seen:continue
            st=[q];seen.add(q);k=0;n+=1
            while st:
                u=st.pop();k+=1
                for a in(-1,0,1):
                    for b_ in(-1,0,1):
                        v=(u[0]+a,u[1]+b_)
                        if v not in seen and 0<=v[0]<24 and 0<=v[1]<24 and g[v[1]][v[0]]!='.':seen.add(v);st.append(v)
            if k<5:sm.append(q)
        w=[]
        if gap:w.append('open '+' '.join(gap))
        if L<21:w.append(f'small {x1-x0}x{y1-y0}')
        if abs(cx-12)>1 or abs(cy-12)>1:w.append(f'off centre {cx-12:+} {cy-12:+}')
        if sm:w.append('specks '+str(sm))
        if w:print(id,'; '.join(w));bad+=1
    print(len(ids or ALL),'checked,',bad,'to look at')
def clear(ids=None):
    """how cleanly an icon reads, against the 232 the user passed (their means: 31 patches of 10 cells, 10 lone cells, 33 inner dark cells, 2 dark lumps). Prints what is far over"""
    for id in ids or ALL:
        g=ALL[id];at=lambda x,y:g[y][x] if 0<=x<24 and 0<=y<24 else '.';seen=set();sz=[]
        for y in range(24):
            for x in range(24):
                c=at(x,y)
                if c in '.k' or (x,y) in seen:continue
                q=[(x,y)];seen.add((x,y));n=0
                while q:
                    a,b_=q.pop();n+=1
                    for u,v in((1,0),(-1,0),(0,1),(0,-1)):
                        if (a+u,b_+v) not in seen and at(a+u,b_+v)==c:seen.add((a+u,b_+v));q.append((a+u,b_+v))
                sz.append(n)
        lone=sz.count(1);ink=sum(at(x,y)=='k' and all(at(x+u,y+v)!='.' for u in(-1,0,1) for v in(-1,0,1)) for y in range(24) for x in range(24));lump=sum(all(at(x+u,y+v)=='k' for u in(0,1) for v in(0,1)) for y in range(23) for x in range(23))
        w=[n for n,o in((f'{len(sz)} patches',len(sz)>45),(f'{lone} lone cells',lone>18),(f'{ink} inner dark',ink>55),(f'{lump} dark lumps',lump>5)) if o]
        print(id.ljust(10),len(sz),lone,ink,lump,'  LOOK: '+', '.join(w) if w else '')
def rows(t):
    """a whole icon by hand: 24 rows of 24 letters"""
    R=[r for r in t.strip().split('\n')]
    for i,r in enumerate(R):
        if len(r)!=24:print('ROW',cur,i+1,len(r))
    for y,r in enumerate(R):
        for x,c in enumerate(r[:24]):G[y][x]=c
def rgb(h):return tuple(int(h[i:i+2],16) for i in(1,3,5))
def img(g,bg):
    im=Image.new('RGB',(24,24),bg)
    for y in range(24):
        for x in range(24):
            if g[y][x]!='.':im.putpixel((x,y),rgb(PAL.get(g[y][x],'#ff00ff')))
    return im
def sheet(ids,out,sc=7,cols=6,grid=0):
    pad=8;W=24*sc+pad;H=24*sc+30;n=len(ids);R=(n+cols-1)//cols;o=Image.new('RGB',(cols*W+pad,R*H),(241,226,198));d=ImageDraw.Draw(o)
    for i,id in enumerate(ids):
        x=pad+i%cols*W;y=i//cols*H+2;o.paste(img(ALL[id],(241,226,198)).resize((24*sc,24*sc),0),(x,y))
        q=y+24*sc+1;o.paste(img(ALL[id],(241,226,198)).resize((24,24),0),(x,q));o.paste(img(ALL[id],(42,32,54)).resize((24,24),0),(x+28,q));d.text((x+58,q+6),f'{id}',fill=(0,0,0))
    o.save(S+out)
def save(f):json.dump({k:''.join(''.join(r) for r in g) for k,g in ALL.items()},open(S+f,'w'))
