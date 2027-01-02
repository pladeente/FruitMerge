"""What the player sees of batch 12: the gifs and the sheet, put together from the same strips the game gets."""
from stage import *
from stage import FR
import batch12 as b
P=b.P;Pic.P=P;pi=math.pi
ITEMS=dict(plus1='Plus One',soup='Primordial Soup',suspen='Suspension Bridge',gparty='Garden Party',fchain='Food Chain',hmirror='House of Mirrors')
OPEN={('plus1','rest'),('plus1','act'),('gparty','edge'),('hmirror','act'),('hmirror','glass')}|{k for k in P if k[0]=='soup'}
AIR={('plus1','plates'),('hmirror','glass')}|{('soup',k) for k in('restl','restr','actl','actr','tail','wing','horn','leaf')}
HALVES=dict(plus1=['room','stow'],soup=['chim','splice'],suspen=['pogo','power'],gparty=['picnic','amph'],fchain=['zoo','feast'],hmirror=['dolls','disco']);NEAR=dict(plus1=['wine'],soup=['slow'],fchain=['echo','recess'],hmirror=['cmir'])
CL=(0,0,0,0)
hop=lambda t,t0:[3,4,3,1][int(t-t0)] if 0<=t-t0<4 else 0
def merge(p,t,t0,l,x,fl,top=59):
    """two of size l become one of l+1 at step t0"""
    if t<t0:
        p.fruit(l,x,fl-AR[l]/2)
        if t>=t0-7:p.fruit(l,x,min(fl-AR[l]*1.45,top+AR[l]/2+1.9*(t-t0+7)**2))
    else:p.fruit(l+1,x,fl-AR[l+1]/2-hop(t,t0))
# ---- plus one: two charms are sold, two more plates on the stack. A merge, and the glasses touch
def g_pl():
    F=[];W,H=130,190;fl=H-6
    for t in range(84):
        p=Pic(W,H);p.floor(52,10,120);p.floor(fl)
        q=('act',t-24) if 24<=t<36 else ('act',t-62) if 62<=t<74 else ('rest',t//2)
        p.part('plus1',q[0],q[1],65,51);n=2 if t<8 else 3 if t<46 else 4 if t<52 else 5
        p.part('plus1','plates',n-1,65,51-(2 if t in(8,46,52) else 0))
        merge(p,t,24,4,46,fl);merge(p,t,62,3,92,fl);F.append(p.im)
    return F
# ---- primordial soup: two sizes merge, the pot takes the two colours of the new double and shows a piece of it
PAIR=[('#5fd8ff','#ffb03a'),('#ff5fa0','#35c2b4'),('#9a6ede','#ffd43b'),('#7bc950','#e63946')]
def pot(p,name,k,x,y,c,sh=None):
    p.part('soup',name,k,x,y).part('soup',name+'l',k,x,y,col=c[0]).part('soup',name+'r',k,x,y,col=c[1])
    if sh:p.part('soup',sh,k,x,y)
def g_so():
    F=[];W,H=130,190;fl=H-6;T0=(14,40,66,92);S=('tail','wing','horn','leaf')
    for t in range(114):
        p=Pic(W,H);p.floor(52,10,120);p.floor(fl);n=sum(t>=a for a in T0)
        q=next((('act',t-a,S[i]) for i,a in enumerate(T0) if a<=t<a+14),('rest',t*2//3%6,None))
        pot(p,q[0],q[1],65,51,PAIR[max(0,n-1)],q[2])
        L=[(4,0),(5,26),(6,52),(7,78)];l=3+n
        # the pile grows by one size each time, and the other fruit is one size smaller
        if n<4:
            a=T0[n];p.fruit(l,65,fl-AR[l]/2-(hop(t,T0[n-1]) if n else 0))
            if t>=a-7:p.fruit(l-1,65,min(fl-AR[l]-AR[l-1]*.45,59+AR[l-1]/2+1.9*(t-a+7)**2))
        else:p.fruit(l,65,fl-AR[l]/2-hop(t,T0[3]))
        F.append(p.im)
    return F
# ---- suspension bridge: a fruit lands, the bridge in the pile springs up (stood in for by a jump), and so does the one on the rim
def g_su():
    F=[];W,H=130,190;fl=H-6
    for t in range(72):
        p=Pic(W,H);p.floor(54,10,120);p.floor(fl);a=20
        q=('act',t-a) if a<=t<a+16 else ('rest',t//3)
        p.part('suspen',q[0],q[1],65,53)
        up=lambda s:max(0,46*math.sin(pi*(t-a-3)/s)) if 0<=t-a-3<=s else 0
        p.fruit(6,25,fl-19);p.fruit(5,61,fl-17-(up(12)*.25 if t<a+16 else 0))
        if t<a+16:
            if t>=a-6:p.fruit(3,61,min(fl-46,72+1.9*(t-a+6)**2)-up(12))
            p.fruit(3,90,fl-12-up(14)*.7)
        else:p.fruit(4,92,fl-14-hop(t,a+16))
        F.append(p.im)
    return F
# ---- garden party: a gingham edge along the floor, a merge that touches it opens the curtain
def g_gp():
    F=[];W,H=130,190;fl=H-6
    for t in range(74):
        p=Pic(W,H);p.floor(54,10,120);p.floor(fl)
        q=('act',t-14) if 14<=t<30 else ('act',t-46) if 46<=t<62 else ('rest',t//2)
        p.part('gparty',q[0],q[1],65,53);
        for x in range(8,138,16):p.part('gparty','edge',0,x,fl-1)
        merge(p,t,14,4,42,fl);merge(p,t,46,5,90,fl)
        F.append(p.im)
    return F
# ---- food chain: five rings, five bowls
def g_fc():
    F=[];W,H=130,190;fl=H-6;T0=(8,28,48,68,88)
    for t in range(118):
        p=Pic(W,H);p.floor(54,10,120);p.floor(fl);n=sum(t>=a+14 for a in T0)
        q=next((('act%d'%(i+1),t-a) for i,a in enumerate(T0) if a<=t<a+14),('bowls',n))
        p.part('fchain',q[0],q[1],65,53)
        # what the pets can eat now: one size bigger each time
        x=24
        for i in range(5):
            if t>=T0[i]+7:p.fruit(i,x+AR[i]/2,fl-AR[i]/2-hop(t,T0[i]+7))
            x+=AR[i]+(1 if i<4 else 0)
        F.append(p.im)
    return F
# ---- house of mirrors: the last fruit merged, bent three ways. The game does the bending, this is a stand-in
def bent(l):
    o=Image.new('RGBA',P['hmirror','glass']['f'][0].size);o.alpha_composite(P['hmirror','glass']['f'][0]);ox,oy=35,46;f=FR[l]
    def put(im,cx,cy):o.alpha_composite(im,(round(ox+cx-im.width/2),round(oy+cy-im.height/2)))
    def sz(w,h):
        """smaller or longer, with hard edges"""
        g=f.resize((w,h),Image.BOX);px=g.load()
        for x in range(w):
            for y in range(h):r_,g_,b_,a=px[x,y];px[x,y]=(r_,g_,b_,255 if a>120 else 0)
        return g
    put(sz(7,19),-21.5,-20.5);put(sz(17,9),0,-16.5)
    g=sz(11,15);w=Image.new('RGBA',(17,16))
    for y in range(16):w.paste(g.crop((0,y,11,y+1)),(3+round(1.6*math.sin(y*.75)),y))
    put(w,22,-20);a=P['hmirror','glass']['f'][0].getchannel('A');z=Image.new('RGBA',o.size);z.paste(o,(0,0),a);return z
def g_hm():
    F=[];W,H=130,190;fl=H-6;T0=(16,46)
    for t in range(76):
        p=Pic(W,H);p.floor(54,10,120);p.floor(fl);n=sum(t>=a+5 for a in T0);p.im.alpha_composite(bent((4,5,6)[n]),(65-35,54-46))
        q=next((('act',t-a) for a in T0 if a<=t<a+14),('rest',t//2))
        p.part('hmirror',q[0],q[1],65,53);merge(p,t,16,4,44,fl);merge(p,t,46,5,90,fl);F.append(p.im)
    return F
GIF=dict(plus1=g_pl,soup=g_so,suspen=g_su,gparty=g_gp,fchain=g_fc,hmirror=g_hm)
def clear(w,h,f):
    p=Pic(w,h,CL);f(p);bb=p.im.getbbox();return p.im.crop(bb)
SHEET=dict(plus1=lambda:[clear(80,70,lambda p:p.part('plus1','rest',0,40,60).part('plus1','plates',1,40,60)),clear(80,70,lambda p:p.part('plus1','act',5,40,60).part('plus1','plates',4,40,60))],
 soup=lambda:[clear(150,70,lambda p:[pot(p,'rest',0,30,60,PAIR[0]),pot(p,'rest',3,80,60,PAIR[1])]),clear(200,70,lambda p:[pot(p,'act',6,30+n*48,60,PAIR[n],s) for n,s in enumerate(('tail','wing','horn'))])],
 suspen=lambda:[clear(90,70,lambda p:p.part('suspen','rest',0,45,60)),clear(90,70,lambda p:p.part('suspen','act',7,45,60))],
 gparty=lambda:[clear(90,70,lambda p:p.part('gparty','rest',0,45,60)),clear(90,70,lambda p:p.part('gparty','act',8,45,60))],
 fchain=lambda:[clear(90,70,lambda p:p.part('fchain','bowls',1,45,60)),clear(90,70,lambda p:p.part('fchain','act5',8,45,60))],
 hmirror=lambda:[clear(90,70,lambda p:[p.im.alpha_composite(bent(4),(10,15)),p.part('hmirror','rest',0,45,60)]),clear(90,70,lambda p:[p.im.alpha_composite(bent(5),(10,15)),p.part('hmirror','act',6,45,60)])])
