"""Lou's frames by name, 136x114"""
import lou
from lou import *
import ticket as TI
S_=lou.rest
def sheet():
    """her ticket, 24x24, as it is in the bag"""
    a=Art(24,24)
    for y,r in enumerate(TI.ICON.split('\n')):
        for x,c in enumerate(r):
            if c in TI.PAL: a.g[y,x]=TI.PAL[c]
    return a
def tick(x,y):
    """held up by its corner, over the hand, two toes on it"""
    def f(a):
        over(a,sheet(),x,y)
        for q in((x+9,y+24.6,x+7,y+21.6),(x+14.4,y+24.6,x+16.4,y+21.8)): a.part(limb(a,*q,2.2,1.7)|a.ell(q[2],q[3],3,2.7),F[2],[(a.ell(q[2]-.9,q[3]-.9,1.5,1.3),F[3])]);a.put(F[4],(int(q[2]-1.4),int(q[3]-1.4)))
    return f
def zap(x,y):
    return lambda a:(tongue(a,[(49,62),((41+x)/2-1,(50+y)/2-3),(x,y)],3,2.2),fly(a,x,y-1))
def lick(k):
    """out it comes, over the lip: k 0 the tip, 1 half, 2 a plate for what she hands over (its corner at SPIT)"""
    def f(a):
        if k==0: a.part([(58,78),(68,76),(79,77.6),(79,86),(74,91),(66,92),(60,88)],PK[1],[([(58,77,1),(70,77,1),(68,86),(62,90,1)],PK[2])]);return
        y=94 if k==1 else 104
        a.part([(58,77,1),(79,76,1),(80,86),(82,y-6),(90 if k==2 else 84,y-2),(91 if k==2 else 84,y+4),(80,y+8),(56,y+8),(45 if k==2 else 54,y+4),(46 if k==2 else 54,y-2),(56,y-6),(58,86)],PK[1],[([(57,76,1),(70,76,1),(69,y-4),(74,y),(60,y+3),(46,y+1,1),(52,y-8,1)],PK[2]),([(59,77,1),(62,77,1),(61.6,88),(60,y-5,1),(58,y-5,1)],PK[3])]);a.line([(69,80),(69.6,88),(69,y-3)],PK[0])
    return f
SPIT=[56,80]
def yank(k):
    """her tongue, from down where she went, round the stick"""
    def f(a):
        if k==0: tongue(a,[(74,118),(84,96),(100,80),(117,74)],4,3)
        else: tongue(a,[(74,120),(84,108),(96,100)] if k==1 else [(74,122),(80,116)],4,3)
    return f
def left(**k): return S_(bodyon=0,keep=1,**k)
def tug(rot,dx,dy,k):
    a=Art(136,114);o=sub(a,rot,119,80,dx,dy);plunger(a,poly=1);a.tf=o;yank(k)(a);rolls(a);spider(a,24,109,2);return a
FR={
'rest':lambda:S_(),'rest2':lambda:S_(dy=1,fy=1),'blink':lambda:S_(e='blink'),'lookl':lambda:S_(e='left'),'lookr':lambda:S_(e='right'),
'fly1':lambda:S_('shut','left',extra=lambda a:fly(a,9,34)),'fly2':lambda:S_('shut','left',rot=1,extra=lambda a:fly(a,15,27,1)),'fly3':lambda:S_('shut','left',rot=0,extra=lambda a:fly(a,11,40)),
'zap1':lambda:S_('a','wide',rot=0,dx=-1,extra=zap(12,40)),'zap2':lambda:S_('a','wide',rot=2,extra=zap(27,49)),'gulp1':lambda:S_('puff','blink',rot=3,dy=1),'gulp2':lambda:S_('shut','happy',rot=4),
'say1':lambda:S_('a',rot=0),'say2':lambda:S_('o',rot=2),'say3':lambda:S_('shut',rot=3),
'tip1':lambda:S_('a',rot=0,near='point'),'tip2':lambda:S_('o',rot=2,near='point',hp=(1,-3,8)),'tip3':lambda:S_('shut','blink',near='point',hp=(0,2,-4)),
'laugh1':lambda:S_('a','happy',rot=-5,dy=2,dx=-1,fy=2),'laugh2':lambda:S_('grin','happy',rot=-1,dy=3,fy=-1),
'open1':lambda:S_('shut','right',rot=4,fy=3),'open2':lambda:S_('o','wide',rot=1,fy=-9,dy=-1),'open3':lambda:S_('shut','blink',rot=5,fy=5,dy=2),'open':lambda:S_('grin','rest',rot=6,dy=5,fy=1),'openb':lambda:S_('grin','blink',rot=6,dy=5,fy=1),
'show1':lambda:S_('a',rot=3,dy=4,fy=1),'show2':lambda:S_('o',rot=5,dy=5,fy=1),'show3':lambda:S_('shut',rot=6,dy=5,fy=1),
'yes1':lambda:S_('a','happy',rot=-3,dy=-1,fy=-9),'yes2':lambda:S_('grin','happy',rot=2,dy=2,fy=1),
'no1':lambda:S_('frown','left',rot=-1,dy=1),'no2':lambda:S_('frown','right',rot=6,dy=1),'no3':lambda:S_('frown','rest',rot=3,dy=3,fy=3),'no4':lambda:S_('frown','blink',rot=3,dy=3,fy=3),
'hup1':lambda:S_('puff','wide',rot=4,dy=2),'hup2':lambda:S_('puff','blink',rot=-4,dy=-1),'hup3':lambda:S_('puff','wide',rot=5,dy=3),
'spit1':lambda:S_('spit','blink',rot=5,dy=1,extra=lick(0)),'spit2':lambda:S_('spit','wide',rot=3,extra=lick(1)),'spit':lambda:S_('spit','rest',rot=3,extra=lick(2)),'spitb':lambda:S_('spit','blink',rot=3,extra=lick(2)),
'tick1':lambda:S_('shut','left',rot=0,near='hold',hp=(1,15),extra=tick(4,58)),'tick2':lambda:S_('grin','rest',rot=1,near='hold',hp=(1,8),extra=tick(4,50)),'tickb':lambda:S_('grin','blink',rot=1,near='hold',hp=(1,8),extra=tick(4,50)),
'ticks1':lambda:S_('a','rest',rot=-2,near='hold',hp=(1,7),extra=tick(4,49)),'ticks2':lambda:S_('o','rest',rot=0,near='hold',hp=(1,8),extra=tick(4,50)),'ticks3':lambda:S_('shut','rest',rot=1,near='hold',hp=(1,8),extra=tick(4,50)),
'rise1':lambda:S_('puff','wide',sink=70),'rise2':lambda:S_('shut','wide',sink=26),'rise3':lambda:S_('a','happy',rot=1,dy=-1,fy=-3),
'bye1':lambda:S_('a','happy',rot=-1,near='open',hp=(2,0,-8)),'bye2':lambda:S_('grin','happy',rot=2,near='open',hp=(1,-1,10)),'let1':lambda:S_('shut','right',rot=4,let=1,near='open',hp=(1,0,0)),'let2':lambda:S_('grin','blink',rot=3,dy=1,let=1,near='open',hp=(1,0,0)),'bye3':lambda:S_('shut','rest',keep=1,sink=30,pl=1,near='open',hp=(0,0,0),let=1),'bye4':lambda:S_('shut','blink',keep=1,sink=74,pl=1,near='open',let=1),
'gone1':lambda:left(),'gone2':lambda:left(sp=(1,0)),'yank1':lambda:left(extra=yank(0),sp=(2,0)),'yank2':lambda:tug(-38,-10,26,1),'yank3':lambda:tug(-62,-26,62,2),
'web1':lambda:left(pl=0),'web2':lambda:left(pl=0,sp=(1,0)),'web3':lambda:left(pl=0,sp=(1,1)),'webb':lambda:left(pl=0,sp=(0,1)),
}
def sheetof(FR,N,k,c,out):
    w,h=136*k+4,114*k+4;I=Image.new('RGB',(c*w,-(-len(N)//c)*h),'#3a3040');bad=[]
    from concurrent.futures import ProcessPoolExecutor
    for i,n in enumerate(N):
        g=FR[n]();f=g.g!=None;I.paste(img(g,k,'#5a4a60'),(i%c*w,i//c*h));e=[(x,y) for y in range(114) for x in(0,135) if f[y,x]]+[(x,0) for x in range(136) if f[0,x]]
        if e: bad.append((n,len(e),e[:3]))
        ImageDraw.Draw(I).text((i%c*w+3,i//c*h+2),n,fill='#fff')
    I.save(out);print('edge',bad)
if __name__=='__main__':
    import sys
    N=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else list(FR);sheetof(FR,N,int(sys.argv[3]) if len(sys.argv)>3 else 3,int(sys.argv[4]) if len(sys.argv)>4 else 5,sys.argv[1])
