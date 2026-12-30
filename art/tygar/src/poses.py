"""Tygar's frames by name"""
from tygar import *
FR={
'rest':lambda:S_(),'rest2':lambda:S_(dy=1,fy=1,tl=1),'blink':lambda:S_(e='blink'),'lookl':lambda:S_(e='left'),'lookr':lambda:S_(e='right'),
'flip1':lambda:S_('shut','right',fy=4,dy=1),'flip2':lambda:S_('shut','right',fy=-2,th=1,cl=(120,46,1)),'flip3':lambda:S_('rest','right',th=1,cl=(121,24,2)),'flip4':lambda:S_('rest','right',th=2,cl=(121,7,3)),'flip5':lambda:S_('rest','right',th=2,cl=(120,32,1)),'flip6':lambda:S_('rest','right',fy=4,dy=1,th=0,cn=None),
'say1':lambda:S_('a',hd=dict(rot=-5)),'say2':lambda:S_('o',hd=dict(rot=-3)),'say3':lambda:S_('shut',hd=dict(rot=-2)),
'tip1':lambda:S_('a','left',near='hat',hp=(0,-1),hd=dict(rot=-5)),'tip2':lambda:S_('o',near='hat',hd=dict(rot=-3)),'tip3':lambda:S_('shut','blink',near='hat',hp=(0,2),hd=dict(rot=-1,dy=1)),
'laugh1':lambda:S_('a','happy',hd=dict(rot=-10,dy=2,dx=-1),fy=1,tl=3),'laugh2':lambda:S_('grin','happy',dy=2,hd=dict(rot=-6),fy=3),
'open1':lambda:S_('shut','down',hd=dict(rot=0,dy=1)),'open2':lambda:S_('rest','down',near='grip',far='grip',cs=0,cy=6,dy=1),'open3':lambda:S_('rest','rest',near='grip',far='grip',cs=0),
'open4':lambda:S_('grin','down',near='grip',far='grip',cs=1,hd=dict(rot=-2)),'open5':lambda:S_('grin','rest',near='grip',far='grip',cs=2,hd=dict(rot=-5,dy=-1)),
'open':lambda:S_('rest','rest',near='grip',far='grip',cs=3),'openb':lambda:S_('rest','blink',near='grip',far='grip',cs=3),
'rem1':lambda:S_('rest','rest',near='grip',far='grip',cs=3,rem=(30,101),rc=2),'rem2':lambda:S_('rest','down',near='grip',far='grip',cs=3,rem=(30,96),rc=2),'rem3':lambda:S_('rest','down',near='grip',far='grip',cs=3,rem=(30,96),re=1,rc=2),
'show1':lambda:S_('a','rest',near='grip',far='grip',cs=3,hd=dict(rot=-5,dy=-2)),'show2':lambda:S_('o','rest',near='grip',far='grip',cs=3),'show3':lambda:S_('shut','rest',near='grip',far='grip',cs=3,hd=dict(rot=-2)),
'deal1':lambda:S_('rest','right',fx=-6,fy=-1),'deal2':lambda:S_('grin','blink',fx=-15,fy=-6,bite=1,hd=dict(rot=-1)),'deal3':lambda:S_('rest','wide',fx=-6,fy=-1),
'no1':lambda:S_('shut','left',hd=dict(rot=-5)),'no2':lambda:S_('frown','rest',hd=dict(rot=-1,dy=1),fy=3,dy=1),'no3':lambda:S_('frown','blink',hd=dict(rot=0,dy=2),fy=4,dy=2,tl=2),
'eye1':lambda:S_('rest','rest',near='eyes',hp=(4,8),hd=dict(rot=-1)),'eye2':lambda:S_('rest','rest',near='eyes',hp=(-6,14),hd=dict(rot=-5)),
'bye1':lambda:S_('rest','blink',near='hat',hp=(1,1),hd=dict(rot=-4,dy=1)),'bye2':lambda:S_('grin','rest',near='hat',hp=(0,-1),hd=dict(rot=-5)),
'bye3':lambda:sunk(24),'bye4':lambda:sunk(54),'bye5':lambda:swim(0,77),'bye6':lambda:swim(12,78),'bye7':lambda:swim(24,77),'bye8':lambda:swim(31,90),'bye9':lambda:swim(35,103),
'bye10':lambda:lone_((44,113,0)),'bye11':lambda:lone_((66,111,1)),'bye12':lambda:lone_((88,113,0)),'bye13':lambda:lone_((104,112,0)),
'late1':lambda:S_('frown','dead',hd=dict(rot=1,dy=2),tl=-1),'late2':lambda:S_('grin','dead',hd=dict(rot=-2,dy=3),tl=3),
}
if __name__=='__main__':
    import sys
    N=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else list(FR);k=int(sys.argv[2]) if len(sys.argv)>2 else 3;c=int(sys.argv[3]) if len(sys.argv)>3 else 6
    w,h=136*k+4,114*k+4;I=Image.new('RGB',(c*w,-(-len(N)//c)*h),'#3a3040');bad=[]
    for i,n in enumerate(N):
        g=FR[n]();f=g.g!=None;I.paste(img(g,k),(i%c*w,i//c*h));e=[(x,y) for y in range(114) for x in(0,135) if f[y,x]]+[(x,0) for x in range(136) if f[0,x]]
        if e: bad.append((n,e[:4]))
        ImageDraw.Draw(I).text((i%c*w+3,i//c*h+2),n,fill='#fff')
    I.save('p.png');print('edge',bad)
