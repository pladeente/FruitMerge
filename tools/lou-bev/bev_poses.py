"""Bev's frames by name, 136x114"""
import bev
from bev import *
S_=bev.rest
def air(x,y,r=8.6): return lambda a:fruit(a,x,y,r)
def crumb(a): fruit(a,78,99,6.4)
def peck(**k): return lambda a:(chick(a,k.get('x',48),k['y'],k.get('e','rest'),k.get('bill',0),k.get('load',0),k.get('face',1)),table(a),crumb(a) if k.get('left',1) else None)
def lone(**k): return S_(bodyon=0,keep=1,extra=peck(**k) if k else crumb)
def toss(i,item):
    """she flicks it up off the fork, swallows it whole, and down it goes. item: the game draws it, TOSS says where; else the quandong"""
    l=None if item else 'fruit';z=[dict(m='grin',e='right',rot=3,f=(-3,2,-4),load=l),dict(m='o',e='up',rot=-6,f=(-4,-5,-16),load=None,extra=None if item else air(98,24)),dict(m='up',e='up',rot=-24,dx=-4,dy=4,n=(-3,4,-10),f=(-2,2,-4),load=None,extra=None if item else air(110,26)),
      dict(m='up',e='up',rot=-24,dx=-4,dy=4,n=(-3,4,-10),f=(-1,3,0),load=None,mid=None,extra=None if item else air(102,68,8)),dict(m='shut',e='blink',rot=-20,dx=-3,dy=3,n=(-2,4,-8),f=(0,3,0),load=None),
      dict(m='shut',e='wide',rot=-14,dx=-2,dy=-1,n=(-1,2,-4),f=(0,2,0),load=None,mid=lambda a:bulge(a,66,77,19,11),sp=2),dict(m='shut',e='blink',rot=-6,dy=-2,f=(0,1,0),load=None,sp=5,extra=None),dict(m='shut',e='happy',rot=3,dy=1,f=(0,1,0),load=None,sw=3),dict(m='o',e='wide',rot=-4,f=(0,1,0),load=None,sw=-4)][i]
    return S_(**z)
TOSS=[[103,33],[86,12],[98,14],[90,56]]     # the 24x24 icon's corner in eat1 to eat4
FR={
'rest':lambda:S_(),'rest2':lambda:S_(dy=1),'blink':lambda:S_(e='blink'),'lookl':lambda:S_(e='left'),'lookr':lambda:S_(e='right'),
**{'toss%d'%(i+1):(lambda i=i:toss(i,0)) for i in range(4)},**{'eat%d'%(i+1):(lambda i=i:toss(i,1)) for i in range(9)},
'say1':lambda:S_('a',rot=-4,sw=-1),'say2':lambda:S_('o',rot=-2,sw=1),'say3':lambda:S_('shut',rot=0),
'tip1':lambda:S_('a',rot=-4,n=(0,-7,-3)),'tip2':lambda:S_('o',rot=-2,n=(0,-11,4)),'tip3':lambda:S_('shut','blink',rot=0,n=(0,-5,0)),
'laugh1':lambda:S_('a','happy',rot=-12,dy=3,dx=-2,sw=3,n=(-1,2,-4)),'laugh2':lambda:S_('grin','happy',rot=-6,dy=4,sw=-3),
'thump1':lambda:S_('o','wide',rot=-5,dy=-1,n=(0,-10,0),f=(0,-10,0)),'thump2':lambda:S_('a','rest',rot=3,dy=3,n=(0,3,0),f=(0,3,0),tab=2,sw=3),
'open1':lambda:S_('shut','down' if 0 else 'left',rot=3,dy=1),'open2':lambda:S_('grin','blink',rot=6,dy=4),'open':lambda:S_('grin','rest',rot=8,dy=6,dx=1),'openb':lambda:S_('grin','blink',rot=8,dy=6,dx=1),
'show1':lambda:S_('a',rot=3,dy=5),'show2':lambda:S_('o',rot=5,dy=5),'show3':lambda:S_('shut',rot=7,dy=6),
'yes1':lambda:S_('a','happy',rot=-7,n=(0,-7,-3),f=(0,-7,3)),'yes2':lambda:S_('grin','happy',rot=1,dy=2,n=(0,2,0),f=(0,2,0),sw=3),
'no1':lambda:S_('frown','left',rot=-5),'no2':lambda:S_('frown','right',rot=5,sw=2),'no3':lambda:S_('frown','rest',rot=2,dy=3),'no4':lambda:S_('frown','blink',rot=2,dy=3),
'rise1':lambda:S_('shut','wide',sink=72),'rise2':lambda:S_('shut','rest',sink=28),
'bye1':lambda:S_('a','happy',rot=-5,f=(-2,-8,-12),load=None),'bye2':lambda:S_('grin','happy',rot=0,f=(1,-7,10),load=None),'bye3':lambda:S_('shut','rest',sink=30,keep=1,extra=crumb),'bye4':lambda:S_('shut','blink',sink=70,keep=1,extra=crumb),
'left':lambda:lone(),'ch1':lambda:lone(y=88,e='left'),'ch2':lambda:lone(y=78,e='left'),'ch3':lambda:lone(y=77,e='right'),'ch4':lambda:lone(y=82,x=52,e='right',bill=1),
'ch5':lambda:lone(y=78,x=50,load=1,left=0),'chb':lambda:lone(y=78,x=50,load=1,left=0,e='blink'),'ch6':lambda:lone(y=92,x=48,load=1,left=0),'bare':lambda:S_(bodyon=0,keep=1),
}
if __name__=='__main__':
    import sys
    from lou_poses import sheetof
    N=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else list(FR);sheetof(FR,N,int(sys.argv[3]) if len(sys.argv)>3 else 3,int(sys.argv[4]) if len(sys.argv)>4 else 5,sys.argv[1])
