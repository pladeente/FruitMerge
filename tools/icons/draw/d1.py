from kit import *
from kit import _in,_sh
# Batch 11 (26 Dec 2026): five bosses drawn again from their jar pictures, three curses, the Greenhouse and three jars
def fx(t):return [(24-a,b_) for a,b_ in pts(t)]
def mir(f):f(pts,1);f(fx,0)
I('b_ice') # the mountain with a face, a smaller peak at each side
p('12,0.6 17,7.6 20,14 22,22.6 2,22.6 4,14 7,7.6','LUuS','d')
p('12,0.6 17,7.6 18.4,11 16,9.6 14.6,12 12.6,9.4 11,12.4 9,9.6 5.8,11 7,7.6','usSw','d')
for q in(pts,fx):p(q('5,10.6 11,13.6 11,16 8,16.4 5.4,14.4'),'0','f',0)
s(6,13,'bb/.xbb');s(14,13,'..bb/bbx.')
p('8.4,18 15.6,18 16.4,22.6 7.6,22.6','0','f',0)
for q in(pts,fx):p(q('0.8,22.8 4.6,14.6 8.4,22.8'),'uSw','d');s(0,0,'')
for x,h in((9,3),(11,2),(12,3),(14,2)):
    for y in range(h):G[18+y][x]='x' if y<h-1 else 'w'
I('wilt') # an angry sun in a ring of flames
for k in range(10):
    a=math.radians(k*36-90);c,n=math.cos(a),math.sin(a);R=12.6 if k%2==0 else 11.4;f=lambda u,v:(12+u*c-v*n,12.2+u*n+v*c)
    p([f(5,-3.2),f(8.4,-2.4),f(R,1.4),f(8.6,2.4),f(5,3.2)],'RMoO','d')
e(12,12.2,7.6,7.4,'oYya')
s(6,8,'kk..../kwwk../.kwwwk/..kkww/....kk');s(12,8,'....kk/..kwwk/kwwwk./wwkk../kk....')
s(9,15,'.kkkk./k....k')
I('dark') # the beast of the dark, wide horns, and the bulb it has hold of
for i,q in enumerate((lambda t:pts(t),lambda t:[(22-a,b_) for a,b_ in pts(t)])):p(q('8.6,8.4 3.6,8 1,5 1.4,0.8 4.2,4.4 9.6,5'),'VPv','d')
p('4,10 6.4,6.6 9,5.4 13,5.4 15.6,6.6 18,10 18,15 16.8,20 13,22.8 9,22.8 5.2,20 4,15','0WWV','d')
s(5,9,'yy......yy/yyyy..yyyy/.yky..yky.')
p('5,14.6 17,14.6 15.6,18.6 11,20.4 6.4,18.6','0','f',0)
s(6,15,'S.S.S.S.S.S/.S.S.S.S.S.')
e(19.6,15.4,3.3,3.4,'fYya');b(18,10,3,2,'LUuS','h');s(18,14,'w/w');s(20,15,'M/M')
l('13.6,22.2 17.6,22.4 21,20',2.2,'WVP',1,0,1)
I('king') # the Melon Queen: ruff, crown, lashes and red lips
for k in range(11):
    a=math.radians(-20+k*22);e(12+9*math.cos(a),14+8*math.sin(a),2.5,2.5,'usSw')
e(12,14.4,7.6,7.8,'jGgl')
for t in('5.6,11 5.4,17','18.4,11 18.6,17','12,18.6 12,22','8,19 9,21.6','16,19 15,21.6'):l(t,1,'j',o=0)
p('5,1.6 8.4,4.4 12,0.8 15.6,4.4 19,1.6 18.2,8.4 5.8,8.4','fYya','d');b(6,7,12,2,'fYy','h');s(11,4,'rr/rR');s(7,7,'b...rr...b')
s(6,10,'.VVV....VVV./kkkkk..kkkkk/.wkw....wkw./.ww......ww.') 
s(6,14,'pp........pp');s(9,16,'.RR.RR./rrrrrrr/.rhrrr.'.replace('/','/'))
s(11,14,'GG')
I('queen') # the Orchard Queen: a face of bark under a mane of leaves
for t in('8,8 1.4,3.4','7,12 0.8,10','7,15 1.6,17','9,18 4.4,22.4'):
    P=pts(t);leaf(*P[0],*P[1],5,'jGgl');leaf(24-P[0][0],P[0][1],24-P[1][0],P[1][1],5,'jGg')
p('4.4,7 19.6,7 19,13 16.4,18.6 12,23 7.6,18.6 5,13','KNne','d')
p('3.6,6.4 8,5.4 12,8 16,5.4 20.4,6.4 19.4,9.6 15.6,10 12.8,12 11.2,12 8.4,10 4.6,9.6','KNneE','v')
s(6,11,'rrr......rrr/.yyr....ryy.') ;s(6,13,'..kk....kk..')
l('12,12 12,16.4',1.6,'Nn',0);s(9,18,'kkkkkk/.kyyk.');s(8,15,'N/.N');s(15,14,'K/K')
p('7,1 9.6,3 12,0.6 14.4,3 17,1 16.4,6 7.6,6','fYya','d');s(11,3,'rR')
I('ice') # fruit caught in a block of ice
p('4,1.6 20,1.6 22,4 22,17 20,18.6 4,18.6 2,17 2,4','Bbx','d')
for x,h in((4,3),(9,2),(13,4),(18,3)):p([(x-1.4,17.6),(x+2.6,17.6),(x+.6,19.4+h)],'bx','h')
b(3,15,18,3,'b','f',0)
ink('B');apple(12,10.8,5.6);leaf(12.4,5.2,16.4,3.4,2.6,rib=0);ink()
p('3,5 20.6,5 21,6.4 3,6.4','w','f',0) if 0 else s(4,2,'wwwwwwwwwwwwwwww')
s(3,4,'w/w/w/w');s(18,12,'.w/w')
I('bramble') # thorns crossing, with blackberries on them
def th(x,y,a,b_):p([(x-b_*1.7,y+a*1.7),(x+a*4,y+b_*4),(x+b_*1.7,y-a*1.7)],'gl','d')
def stem(P):
    l(P,3.2,'G',1,0,1);l([(a-.5,b_-.7) for a,b_ in pts(P)],1.3,'g',o=0,c=1)
th(4.6,17,-.9,-.3);th(16,5.4,-.4,-.9)
stem('2.4,22 6,14 13,8 21.6,3')
th(7,8,.6,-.8);th(14.4,14.8,-.7,.7);th(4.4,5.4,-.8,.6)
stem('2.4,2.4 7.6,9 14.6,15 21.6,21.6')
def bry(x,y):
    for a,b_ in((-1.8,-1.5),(1.8,-1.5),(-1.9,1),(1.9,1),(0,3),(0,0)):e(x+a,y+b_,1.6,1.6,'WVP' ,o=2)
    s(int(x)-1,int(y)-1,'v');s(int(x)-2,int(y)-4,'gGgG')
bry(18.6,10.6);bry(8.6,19)
I('pest') # a striped beetle, seen from above
for t in('8,10 4,8.6 2.4,5.4','7.4,14 1.8,14','8,17.4 4.2,19 3.4,22.4'):
    P=pts(t);l(P,1.8,'IDd');l([(24-a,b_) for a,b_ in P],1.8,'IDd')
for t in('10.6,4 8.4,1 6,1.4','13.4,4 15.6,1 18,1.4'):l(t,1,'k',o=0,c=1)
e(12,5.6,3.6,3,'MoOa');e(12,14.6,6.2,8,'fYya')
for x in(8,10,13,15):
    for y in range(9,22):
        if G[y][x] not in 'k.':G[y][x]='k'
for y in range(7,23):G[y][11]=G[y][12] if 0 else G[y][11]
s(10,5,'k..k')
I('green') # the glasshouse with the crop up against the panes
p('12,1.4 22.6,9.6 22.6,19 1.4,19 1.4,9.6','Bbx','d')
blob('6,16.4,3.4 12,14.6,4 18,16.4,3.4','jGgl')
for x,y in((4.9,14.4),(12,12.6),(18.9,14.4)):e(x,y,2.3,2.3,'HRrh')
b(1,18,22,5,'KNne','v')
for x in(5,11,17):s(x,20,'N')
def w(x,y,c='S'):
    if G[y][x] not in 'k.':G[y][x]=c
l('1.8,9.6 12,1.8 22.2,9.6',1.8,'uSw')
for x in(8,15):
    for y in range(5,18):w(x,y,'w' if x<9 else 'S')
for x in range(2,22):w(x,10,'S')
for x in(1,21):b(x,10,2,8,'uSw','h',0)
s(4,12,'w/w')
def jar(id,lid,glass='bxw'):
    I(id);p('5,6 19,6 22,9 22,20 20,22.6 4,22.6 2,20 2,9',glass,'h');b(6,5,12,2,glass,'h',0);b(5,1,14,4,lid,'h')
jar('jar_graft','jGgl') # two fruit on one branch, bound with a bandage
l('12,22 12,15.6',3,'KNne');l('12,16.4 7,12.4',2.2,'Nn');l('12,16.4 17,12.4',2.2,'Nn')
b(10,15,4,4,'sw','h');s(10,16,'ss');s(12,18,'ss')
e(7.2,10.8,3.4,3.4,'HRrh');e(17,10.8,3.4,3.4,'fYya');leaf(9,8.6,11.8,6.6,2.4,rib=0)if 0 else None
I('jar_blend') # a blender with a strawberry in the pink
l('17,5.4 21.6,5.4 21.4,11.6 16.4,13.4',2.2,'LUu',1,0,0)
p('3,4 18,4 16,16 5,16','bxw','h');p('3.8,8.6 17.2,8.6 16,16 5,16','ZmpA','h',0)
s(4,8,'AAAAAAAAAAAAA');straw(10.4,10.4,3.7);s(8,10,'.a..a/..a../.a..a');p('6.8,7.6 8.4,5.4 10.4,6.4 12.4,5.4 14,7.6 10.4,9','jGg','d')
b(3,1,15,3,'0ID','h');b(8,0,5,1,'I','f') if 0 else None
p('5,16 16,16 18.6,23 2.4,23','LUuS','h');e(10.4,19.6,1.7,1.7,'HRr');s(14,19,'y')
jar('jar_market','HRrh') # an awning for a lid, coins inside
for x in range(5,19):
    for y in range(1,5):G[y][x]='hrwwrrwwrrSSRR'[x-5]
for x,n in((7,3),(12,5),(17,2)):
    for i in range(n):b(x-2,19-i*2 if 0 else 20-i*2-1,4,1,'fYya','h')
save('d1.json')
