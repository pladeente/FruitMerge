# The animated icons (26 Dec 2026, the user: "make those special items an animation"): the seven rarest skip tickets.
# python3 anim.py : every frame is drawn whole with its parts in a new place; frame 0 has to be the still icon on the audit page. Writes ICON_OUT/anim.png (a sheet) and .gif; with --write also PXA24 in icons24.js and `a` on the page's icons.json
from kit import *
from kit import _in,_sh,PAL,HERE
import z1,json,sys
from PIL import Image,ImageDraw
pg={r['id']:r['g'] for r in json.load(open(HERE+'/../page/icons.json'))}
fx=lambda t:[(24-a,b_) for a,b_ in pts(t)]
A={}
def spk(x,y,n):
    """a sparkle with its own dark line: n 1 a dot, 2 a cross, 3 a big cross"""
    if not n:return
    c={(x,y)}|{(x+a*i,y+b_*i) for i in range(1,n) for a,b_ in((1,0),(-1,0),(0,1),(0,-1))}
    for q in c:
        for a,b_ in((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=q[0]+a,q[1]+b_
            if (X,Y) not in c and 0<=X<24 and 0<=Y<24 and G[Y][X]=='.':G[Y][X]='k'
    for q in c:G[q[1]][q[0]]='w' if q==(x,y) else 'y'
def sweep(k,ok):
    """a band of light, two cells wide, going down to the right"""
    for y in range(24):
        for x in range(24):
            if ok(x,y) and G[y][x]!='k' and k<=x+y<=k+1:G[y][x]='w'
def amb(drip=0,drop=0,s1=0,s2=0,up=0):
    for f in(pts,fx):l(f('9.6,4.4 5.4,3.6 3.4,6.4 5.4,10.6'),2.2,'fMo',1,0,1)
    p('9,3 15,3 14.4,7 18.4,10 19.6,13.4 17,18.4 14,21 15.4,23 8.6,23 10,21 7,18.4 4.4,13.4 5.6,10 9.6,7','fMoO','o')
    b(8,2,8,2,'MoO','h');s(5,12,'kkkkkkkkkkkkkk/yykyykyykyykyy/kkkkkkkkkkkkkk')
    p('9,1.2 15,1.2 16,3 16,7.4 14.4,7.4 14.4,4.6 12.4,4.6 12.4,9.4 10.8,9.4 10.8,4.4 8,4','Yya','d')
    if drip: # the middle run of nectar gets longer, a bead at its end
        for y in range(9,9+drip):
            G[y][10]=G[y][13]='k';G[y][11]='y';G[y][12]='Y'
        y=9+drip;s(10,y,'kyYk/.kk.')
    if drop:s(10,drop,'.kk./kayk/kyYk/.kk.')
    spk(3,18,s1);spk(20,19,s2)
A['sk_amb']=(110,[dict(),dict(drip=1),dict(drip=3,s1=1),dict(drip=5,s1=2),dict(drip=7,s1=3),dict(drip=3,drop=16,s1=2,s2=1),dict(drip=1,drop=18,s1=1,s2=2),dict(s2=3),dict(s2=2),dict(s2=1)],amb,[0,0,0,1,2,3,4,5,6,7,8,9])
def dbl(t=0,g=0,s1=0):
    x=8.4+t*5.2;y=8.4+t*5.2;e(x,y,7.4,7.4,'fYya')
    if t<.9:e(x,y,5,5,'fYy',o=0)
    e(14,14,9,9,'fYya')
    if g:sweep(g,lambda x,y:math.hypot(x+.5-14,y+.5-14)<9)
    s(7,13,'F.F/.F./F.F');s(12,9,'.FFFFF./FFFFFFF/FF...FF/....FFF/...FFF./..FFF../.FFF.../FFFFFFF/FFFFFFF')
    spk(20,3,s1);spk(3,20,s1)
A['sk_dbl']=(100,[dict(),dict(t=.25),dict(t=.5),dict(t=1),dict(t=1,g=18),dict(t=1,g=23),dict(t=1,g=28),dict(t=1,g=33),dict(t=.5,s1=1),dict(t=0,s1=3),dict(s1=2),dict(s1=1)],dbl,[0,0,0,0,1,2,3,4,5,6,7,8,9,10,11])
def juice(a=0,c=0,d=0):
    """a: left glove up, c: right glove up, d: a drop out of the straw"""
    l('12,5 12,2 15.6,2',1.8,'HRr')
    l([(9,15),(4.6,12-a)],2.4,'MoO');l([(15,15),(19.4,11-c)],2.4,'MoO')
    p('8,5 16,5 17,8 17,20 7,20 7,8','MoOa','h');b(7,8,10,1,'M','f',0);e(12,13.4,3.4,3.4,'w','f',0);e(12,13.6,2.4,2.4,'fMoO','o',0);s(12,10,'gG')
    b(8,20,3,3,'KNn','h');b(13,20,3,3,'KNn','h')
    e(3.8,9.4-a,3.2,3.6,'HRrh');e(20,7.4-c,3.2,3.6,'HRrh')
    b(3,13-a,3,1,'w','f');b(18,11-c,3,1,'w','f')
    if d:s(*d,'.k./kOk/kok/.k.')
A['sk_juice']=(90,[dict(),dict(a=2,c=-2),dict(a=4,c=-4),dict(a=5,c=-5,d=(17,1)),dict(a=3,c=-3,d=(19,3)),dict(a=1,c=-1),dict(a=-2,c=1),dict(a=-4,c=2),dict(a=-5,c=3),dict(a=-3,c=2),dict(a=-1,c=1)],juice,[0,0,1,2,3,4,5,6,7,8,9,10])
def seed(h=(0,0,0)):
    p('3,2 17,2 17.6,21.4 2.4,21.4','jGgl','h');b(3,1,14,3,'jG','h');b(5,7,10,11,'Cc','h',0);apple(10,13,3.8)
    for (x,y),q in zip(((19,14),(21,18),(18,20)),h):e(x,y-q,2,2.3,'KNne')
A['sk_seed']=(90,[dict(),dict(h=(3,1,0)),dict(h=(5,4,2)),dict(h=(6,5,4)),dict(h=(4,5,5)),dict(h=(2,3,4)),dict(h=(0,1,2)),dict(h=(1,1,1))],seed,[0,0,0,0,1,2,3,4,5,6,7])
def fine(g=0,w=0,s1=0):
    p([(7,13),(3.4-w,22.8),(7.4-w,21),(9.6-w*.6,23),(12,15)],'XBb','h');p([(17,13),(20.6-w,22.8),(16.6-w,21),(14.4-w*.6,23),(12,15)],'zXB','h')
    star(12,9,8.6,7,'XBbx','d',n=12);e(12,9,5.4,5.4,'fYya')
    if g:sweep(g,lambda x,y:math.hypot(x+.5-12,y+.5-9)<5.4)
    star(12,9,3.6,1.6,'f','f',o=0);spk(20,3,s1)
A['sk_fine']=(110,[dict(),dict(g=13,w=1),dict(g=16,w=1),dict(g=19),dict(g=22,w=-1),dict(g=25,w=-1,s1=1),dict(s1=2),dict(s1=3),dict(s1=1)],fine,[0,0,0,0,1,2,3,4,5,6,7,8])
def rare(g=0,s1=0):
    z1.fr(z1.WD,nail=None)
    for u in(0,1):
        for v in(0,1):
            for j,q in enumerate(('SSsssd','Ssdddd','ssdD','sdD','sd','dd')):
                for i,c in enumerate(q):G[22-j if v else 1+j][22-i if u else 1+i]=c
    z1.mark(8,8,('..bxxb..','.bwwbbb.','bxwbbbbB','bxbbbbBB','bbbbbBBB','.bbbBBB.','..bBBX..','...BX...'))
    if g:sweep(g,lambda x,y:8<=x<16 and 8<=y<16 and G[y][x] in 'bxwBX')
    if s1:
        for i in range(1,s1):
            for a,b_ in((1,0),(-1,0),(0,1),(0,-1)):G[8+b_*i][15+a*i]='x'
        G[8][15]='w'
A['crate_rare']=(100,[dict(),dict(g=18),dict(g=20),dict(g=22),dict(g=24),dict(g=26,s1=1),dict(s1=2),dict(s1=4),dict(s1=3),dict(s1=1)],rare,[0,0,0,0,0,1,2,3,4,5,6,7,8,9])
def curse(ey='r',jaw=0,gl=0):
    z1.fr(z1.CU,nail=None);z1.rows(6,6,['0'*12]*12)
    z1.rows(7,7,('..dddddD..','.dddddddD.','ddddddddDD','dkkkddkkkD','dkrkddkrkD','dkkkddkkkD','.ddd00dDD.'))
    if jaw:z1.rows(7,14,('...0000...','..d0dD0D..','..ddddDD..'))
    else:z1.rows(7,14,('..ddddDD..','..d0dD0D..','..d0dD0D..'))
    for x in(8,13):
        if gl:s(x,10,'RrR/rhr/RrR' if gl>1 else 'kRk/RrR/kRk')
        G[11][x+1]=ey
A['crate_curse']=(110,[dict(),dict(ey='k'),dict(ey='r',gl=1),dict(ey='y',gl=2),dict(ey='a',gl=2,jaw=1),dict(ey='y',gl=2),dict(ey='y',gl=1,jaw=1)],curse,[0,0,0,0,1,0,2,3,4,5,4,5,6,2])
def main():
    L='ABCDEFGHIJKLMNOPQRSTUVWX';out={};sheet={}
    for k,(ms,F,f,q) in A.items():
        gs=[]
        for i,a in enumerate(F):I(k);f(**a);gs.append(''.join(''.join(r) for r in ALL[k]))
        if gs[0]!=pg[k]:print('FRAME 0 IS NOT THE STILL ICON',k,sum(a!=c for a,c in zip(gs[0],pg[k])))
        for i,g in enumerate(gs): # closed outline, known letters
            bad=[(x%24,x//24) for x in range(576) if g[x] not in '.k' and any(not(0<=x%24+a<24 and 0<=x//24+b_<24) or g[(x//24+b_)*24+x%24+a]=='.' for a,b_ in((1,0),(-1,0),(0,1),(0,-1)))]
            if bad:print(k,i,'open at',bad[:8])
            assert all(c=='.' or c in PAL for c in g)
        out[k]={'t':ms,'q':q,'f':[''.join(L[x%24]+L[x//24].lower()+g[x] for x in range(576) if g[x]!=gs[0][x]) for g in gs[1:]]};sheet[k]=gs
    if '--write' in sys.argv:
        F=HERE+'/../../../icons24.js';t=open(F).read();i=t.index('const PXA24={')
        t=t[:i]+'const PXA24={\n'+',\n'.join("%s:{t:%d,q:%s,f:[%s]}"%(k,v['t'],json.dumps(v['q'],separators=(',',':')),','.join("'"+f+"'" for f in v['f'])) for k,v in out.items())+'};\n';open(F,'w').write(t)
        F=HERE+'/../page/icons.json';R=json.load(open(F))
        for r in R:
            if r['id'] in out:r['a']=out[r['id']]
        open(F,'w').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in R)+'\n]\n')
    def im(g,z,bg='#c8f2e8'):
        m=Image.new('RGB',(24,24),bg);[m.putpixel((x%24,x//24),tuple(int(PAL[c][i:i+2],16) for i in(1,3,5))) for x,c in enumerate(g) if c!='.'];return m.resize((24*z,24*z),0)
    N=max(len(v) for v in sheet.values());W=Image.new('RGB',(N*124,len(sheet)*124),'#40305a')
    for j,(k,gs) in enumerate(sheet.items()):
        for i,g in enumerate(gs):W.paste(im(g,5),(i*124+2,j*124+2))
    W.save(S+'anim.png')
    T=[];step=50
    for n in range(0,96):
        W=Image.new('RGB',(len(sheet)*156+12,168),'#1d6b62')
        for j,(k,gs) in enumerate(sheet.items()):q=A[k][3];W.paste(im(gs[q[n*step//A[k][0]%len(q)]],6),(j*156+12,12))
        T.append(W)
    T[0].save(S+'anim.gif',save_all=True,append_images=T[1:],duration=step,loop=0)
    print({k:sum(map(len,v['f'])) for k,v in out.items()})
if __name__=='__main__':main()
