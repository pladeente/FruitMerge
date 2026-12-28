"""The Swindler's poses: rabbit.py draws him, this file has his other arms, the cups on the move, and every frame by name"""
from rabbit import *
def reach(a,dx,dy=0,y0=74,y1=98):
    """an arm that goes further: the shoulder stays, the paw end moves by dx, dy"""
    if dx or dy: a.tf=lambda x,y:(x+dx*min(1,max(0,(y-y0)/(y1-y0))),y+dy*min(1,max(0,(y-y0)/(y1-y0))))
def near_arm(a,dx=0,dy=0): reach(a,dx,dy);sleeve(a,1);paw_near(a);a.tf=None
def paw_far_top(a,cuff=1):
    """the far palm on top of the third cup"""
    if cuff: a.part([(112.6,94.4,1),(105.4,85.8,1),(100.4,90,1),(106,100,1)],S[2],[([(108,98,1),(101.4,89,1),(100,91,1),(105,102,1)],S[1])]);a.put(G[1],(105,95),(105,96))
    if a.k!=1:
        a.part([(110.8,80.6,1),(104.2,79.6,1),(101.6,92.4,1),(108.2,94,1)],S[2],[([(107,79,1),(112,79,1),(110,95,1),(104.6,95,1)],S[1]),([(100,88,1),(111,90,1),(111,95,1),(100,95,1)],S[1])]);a.part(a.ell(105.6,86.6,1.1,1.1),G[1],ol=L)
    a.part([(104.6,88),(100.2,84),(93.2,83.6),(87.6,86.6),(86.8,91),(92.2,93),(100.2,94),(104.2,93)],F[2],[([(86,82,1),(97,82,1),(93,87),(86,91,1)],F[3]),([(104.6,84,1),(106,95,1),(88,96,1),(94,92),(101,90)],F[1])])
    fingers(a,[(90.2,89.6,89.2,94),(94.8,90.6,94.8,95.6),(99.6,90.6,100.6,94.4)],2.25)
def far_arm(a,dx=0,dy=0,lift=0):
    reach(a,dx,dy);sleeve(a,0);(paw_far if lift else paw_far_top)(a);a.tf=None
def down(a):
    """both arms hang behind the table"""
    a.part([(41,72),(33,75),(27,84),(24,96),(24,112,1),(38,112,1),(41,92),(44,78)],S[3],[([(43,74,1),(38,84),(34,98),(34,113,1),(40,113,1),(46,80,1)],S[2])])
    a.part([(95,71),(102,74),(109,83),(112,95),(112,112,1),(98,112,1),(96,92),(93,78)],S[2],[([(106,80,1),(112,90,1),(114,113,1),(105,113,1),(107,95)],S[1])])
def near_hat(a,x=0,y=0):
    """the near arm up, the paw on the brim of his hat"""
    a.tf=lambda X,Y:(X+x*min(1,max(0,(76-Y)/30)),Y+y*min(1,max(0,(76-Y)/30)))
    s=a.part([(42,71),(34,74),(26,80),(20,82),(17.6,76),(21,64),(27,50,1),(17.4,46,1),(11,58),(6.6,72),(7,84),(12,92),(20,94),(30,91),(40,85),(46,78)],S[3],[([(28,49,1),(22,64),(19,76),(21,83),(28,81),(42,72,1),(48,78,1),(34,90),(20,95),(10,92,1),(16,84),(14,74),(18,60),(23,48,1)],S[2]),([(10,88,1),(18,90),(30,87),(44,78,1),(46,84,1),(22,98,1)],S[1])])
    for q in([(14,80),(18,84)],[(12,75),(16,77)],[(36,78),(37,82)]): a.line(q,S[1],on=s)
    g=a.part([(9.6,58,1),(12.6,52,1),(24.6,57.6,1),(22,64,1)],R[2],[([(9,57,1),(13,51,1),(17,54,1),(14,61,1)],R[3]),([(20,56,1),(26,57,1),(23,66,1),(18,63,1)],R[1])]);a.line([(11.4,55.4),(23,60.8)],G[2],on=g)
    a.part([(16.4,46.6,1),(28.4,51,1),(30,45.6,1),(18.6,41,1)],S[3],[([(24,49,1),(30,51,1),(31,45,1),(26,43,1)],S[1])]);a.put(G[2],(23,46))
    a.part([(19,42),(20,35),(25,30.6),(32,31),(35.4,35.6),(34,41.4),(29,45),(22.6,45)],F[3],[([(18,30,1),(30,29,1),(27,36),(20,42,1)],F[4]),([(35,32,1),(37,42,1),(28,47,1),(24,45,1),(31,40)],F[2])])
    fingers(a,[(30,33.4,37.6,30),(31.4,37.4,40,34.6),(30.4,41,38,39.6)],2.25);a.tf=None
def rub(a,k=0):
    """paws rubbed together over the cups"""
    reach(a,20,-9+k,74,96);sleeve(a,1);a.tf=None;reach(a,-22,-9-k,74,96);sleeve(a,0);a.tf=None
    a.part([(75+k,84),(80,80.6),(86,82),(89,87),(86,92),(80,93),(75,90)],F[2],[([(84,80,1),(92,84,1),(88,95,1),(80,94,1),(86,89)],F[1])]);
    a.part([(52,88),(56,83),(63,81.4),(69,84),(70,89),(66,93),(59,94),(53,92)],F[3],[([(50,82,1),(64,80,1),(62,86),(52,92,1)],F[4]),([(69,82,1),(72,92,1),(56,96,1),(64,90)],F[2])])
    fingers(a,[(66,84+k,74,81+k),(67,88+k,76,86+k),(66,91.6+k,74,91+k)],2.25)
def legs(a,x,y):
    """the little feet under a cup that walks"""
    for d in(-4,3): a.part([(x+d-2,y-1,1),(x+d-2.6,y+1.4),(x+d+2.6,y+1.4),(x+d+2,y-1,1)],Y[3],[([(x+d,y-2,1),(x+d+3,y-2,1),(x+d+3,y+2,1),(x+d,y+2,1)],Y[2])])
CU=((66,107),(40,107),(95.6,107))
def S_(m='rest',e='rest',near=(0,0),far=(0,0),lift=0,cups=CU,kids=(),hd={},dy=0,tilt={},paw=None):
    """near, far: where the arms go ((dx, dy), 'hat', 'rub' or 'down'). cups: back to front, (x, y). kids: (x, y) of babies."""
    a=Art(136,114);b=a
    if dy: b=Art(136,114)
    body(b)
    if near=='down': down(b)
    head(b,m=m,e=e,**hd)
    if dy:
        a.g[dy:]=b.g[:114-dy]
    table(a)
    for i,c in enumerate(cups):
        if i in kids: baby(a,*kids[i])
        if i==len(cups)-1 and lift: continue
        cup(a,c[0],c[1],tilt=tilt.get(i,0))
    if near=='hat': near_hat(a,*(paw or hd.get('hat',(0,0,0))[:2]))
    elif near=='rub': rub(a,hd.get('dy',0)%2)
    elif near!='down': near_arm(a,*near)
    if near not in('rub','down') and far!='down':
        if lift: reach(a,*far);sleeve(a,0);a.tf=None;x,y=far;cup(a,95.6+x,93.2+y,tilt=16);reach(a,*far);paw_far(a);a.tf=None
        else: far_arm(a,*far)
    return a
def tab(cups,kid=None,feet=None):
    """the table on its own, after he has gone"""
    a=Art(136,114);table(a)
    if kid: baby(a,*kid)
    if feet: legs(a,*feet)
    for c in cups: cup(a,c[0],c[1],tilt=c[2] if len(c)>2 else 0)
    return a
LK=dict(rot=-1,dy=1)
FR={
'rest':lambda:S_(),'rest2':lambda:S_(hd=dict(dy=1,ne=1)),'blink':lambda:S_(e='blink'),'lookl':lambda:S_(e='left',hd=dict(ca=-4)),
'chew1':lambda:S_('shut',hd=dict(ca=-9)),'chew2':lambda:S_('rest',hd=dict(ca=7,dy=1)),'ear1':lambda:S_(hd=dict(ne=-7,fe=-5,dy=2)),'ear2':lambda:S_(e='left',hd=dict(ne=5,fe=5)),
'g1':lambda:S_('rest','down',lift=1,kids={2:(92,107)},hd=LK),'g2':lambda:S_('rest','rest',lift=1,kids={2:(92,107)}),'g3':lambda:S_('o','wide',lift=1,kids={2:(92,107)},hd=dict(ne=3,fe=-4,dy=1,ca=8)),
'g4':lambda:S_('grin','left',hd=dict(ca=-5)),'g5':lambda:S_('shut','down',lift=1,hd=LK),'g6':lambda:S_('o','wide',lift=1,hd=dict(ne=3,fe=-4,dy=1,ca=8)),
'g7':lambda:S_('frown','left',kids={0:(53,105)},hd=LK),'g8':lambda:S_('frown','blink',kids={0:(53,105)},hd=dict(rot=0,dy=2,ne=-8,fe=8)),
'say1':lambda:S_('a',hd=dict(rot=-6,ca=5)),'say2':lambda:S_('o',hd=dict(ca=2)),'say3':lambda:S_('shut',hd=dict(ca=-4)),
'tip1':lambda:S_('a','left',near='hat',hd=dict(rot=-6,ca=5,hat=(-1,-1,-3))),'tip2':lambda:S_('o','rest',near='hat',hd=dict(hat=(0,0,0),ca=2)),'tip3':lambda:S_('shut','blink',near='hat',hd=dict(rot=-1,hat=(0,1,2),ca=-4)),
'laugh1':lambda:S_('grin','happy',near='rub',hd=dict(rot=-7,dy=2,ca=6,ne=-3)),'laugh2':lambda:S_('a','happy',near='rub',hd=dict(rot=-3,dy=1,ca=-2,ne=3)),
'open1':lambda:S_('grin','left',near='rub',hd=dict(rot=-5)),'open2':lambda:S_('grin','down',near='rub',hd=dict(rot=-3,dy=1)),
'o0':lambda:S_('rest','down',hd=LK),'o1':lambda:S_('rest','down',near=(15,0),cups=((52,103),(56,109),(95.6,107)),hd=LK),
'o3':lambda:S_('rest','down',far=(-15,0),cups=((82,103),(40,107),(80,109)),hd=dict(rot=1,dy=1)),
'openb':lambda:S_('rest','blink',hd=LK),
'show1':lambda:S_('a','rest',hd=dict(rot=-3,dy=1,ca=5)),'show2':lambda:S_('o','rest',hd=dict(rot=-2,dy=1)),'show3':lambda:S_('shut','rest',hd=dict(rot=-2,dy=1,ca=-4)),
'won1':lambda:S_('o','wide',hd=dict(rot=-7,dy=4,ne=6,fe=-8,ca=12)),'won2':lambda:S_('frown','left',hd=dict(rot=-2,dy=1,ne=-6,fe=6)),'won3':lambda:S_('frown','blink',hd=dict(rot=0,dy=2,ne=-8,fe=8)),
'none1':lambda:S_('shut','left',hd=dict(rot=-6)),'none2':lambda:S_('frown','rest',hd=dict(rot=-1,dy=1)),
'bye1':lambda:S_('rest','happy',near='hat',paw=(-3,0),hd=dict(rot=-3,dy=3,hat=(-7,-5,-14))),'bye2':lambda:S_('grin','rest',near='hat',paw=(-8,9),hd=dict(rot=-2,dy=6,hat=(-20,-1,-36),kid=1)),'bye3':lambda:S_('o','wide',near='hat',paw=(-8,9),hd=dict(rot=-3,dy=6,hat=(-20,-1,-36),kid=1,ne=4,fe=-5)),
'bye4':lambda:S_('o','wide',near='down',dy=14,hd=dict(rot=-4)),'bye5':lambda:S_('rest','left',near='down',dy=42,hd=dict(rot=-4)),'bye6':lambda:S_('rest','left',near='down',dy=76,hd=dict(rot=-4)),'bye7':lambda:S_('rest','left',near='down',dy=88,hd=dict(rot=-4,ne=-14,fe=-14)),
'bye8':lambda:tab(CU),'bye9':lambda:tab(((66,107),(40,107),(97,101,14)),kid=(94,107)),'bye10':lambda:tab(((66,107),(40,107),(100,105.4)),feet=(100,107)),'bye11':lambda:tab(((66,107),(40,107),(107,104.6,4)),feet=(107,106.6)),
}
if __name__=='__main__':
    import sys
    from concurrent.futures import ProcessPoolExecutor
    N=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else list(FR);k=int(sys.argv[2]) if len(sys.argv)>2 else 3;c=int(sys.argv[3]) if len(sys.argv)>3 else 6
    W_,H_=136*k+6,114*k+6;I=Image.new('RGB',(c*W_,-(-len(N)//c)*H_),'#3a3040');bad=[]
    def one(n): return FR[n]()
    with ProcessPoolExecutor() as X:
        for i,(n,g) in enumerate(zip(N,X.map(__import__('draw1').one,N))):
            f=g!=None;I.paste(img(g,k),(i%c*W_,i//c*H_));e=[(x,y) for y in range(114) for x in(0,135) if f[y,x]]+[(x,0) for x in range(136) if f[0,x]]
            if e: bad.append((n,e[:4]))
            ImageDraw.Draw(I).text((i%c*W_+3,i//c*H_+2),n,fill='#fff')
    I.save('/tmp/claude-0/s/835132922996/scratchpad/rp.png');print('edge',bad)
