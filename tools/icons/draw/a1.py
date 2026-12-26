from kit import *
from kit import _in,_sh
# Batch 9 (26 Dec 2026): the weakest of the older unmarked ones. Eight bosses drawn from their pictures in the jar, six buttons and tickets with firmer shapes
def fx(t):return [(24-a,b_) for a,b_ in pts(t)]
I('b_storm') # the thunderbird, front on: feather crown, glare, the bolt on its breast
p('8,12 16,12 20,13.4 23,17 23,22.8 1,22.8 1,17 4,13.4','zXUu','d')
for t in('7,5.4 5.6,0.8 9.6,4','10,4 12,0.4 14,4','17,5.4 18.4,0.8 14.4,4'):p(t,'XUu','d')
s(6,1,'y');s(11,1,'yy');s(17,1,'y')
p('6.6,5 9,3.2 15,3.2 17.4,5 18.6,9 17.4,13 14.6,15.6 9.4,15.6 6.6,13 5.4,9','XUuS','d')
s(6,6,'kkk......kkk/.kkkk..kkkk./.yykk..kkyy./..yy....yy..')
p('9.8,9 14.2,9 13.8,11.4 12,14 10.2,11.4','fYya','d')
p('13.6,15.8 9,19.8 11.6,19.8 10.4,23 15.4,18.8 12.8,18.8 14.6,15.8','Yya','d')
for x in(3,6):l([(x,17.4),(x,22)],1,'z',0);l([(24-x,17.4),(24-x,22)],1,'z',0)
I('tide') # the sea serpent, jaws open, its neck coming up out of the water
p('15,8 22,8 22.6,13 19.4,17 19,22 9.6,22 11,17.6 14.6,14','JTtq','d')
p('18.6,9 20,9 20.4,13 17,17.4 16.4,22 14.4,22 15,17 18.4,13','c','f',0) if 0 else None
p('13.6,4 13.8,0.6 16.4,3.6','CcwS'[:3],'d');p('17.6,4 19.6,0.6 20.8,5','Ccw','d')
p('2.6,13 11,12 15,11 15.6,13.4 11,16 5,15.6','JTt','v')
p('1,10 1.4,6.4 5,5.4 9,4.8 12,3 17,3 21,5 22.4,9 20,12.6 14.6,12.6 12,10','JTtq','d')
p('1.6,10 12,10 14,11.6 12,13 3,13.4','H','f')
s(1,10,'ww.ww.ww.ww/.w..w..w..w');s(4,12,'w..w..w/ww.ww.ww'.replace('ww.ww.ww','')) 
s(3,7,'k');s(11,5,'kkk../kyykk/.kyk.');s(17,6,'T/.T');s(19,8,'T');s(15,14,'T');s(17,17,'T')
p('1,20.6 5,19.8 9,21 13,19.8 17,21 21,19.8 23,20.6 23,23 1,23','XBbx','v')
I('audit') # her bun with the pencil through it, looking over red half glasses
l('5.4,1.8 18.6,5',1.6,'Yy');s(4,1,'p')
e(12,4,4.2,3.4,'IDds');p('3,23 3.6,20.4 8,18.8 16,18.8 20.4,20.4 21,23','zXU','d')
p('9,18 15,18 14.6,21 12,23 9.4,21','sw','h')
p('3.4,13 4.6,8.4 8,6 16,6 19.4,8.4 20.6,13 20,16.4 4,16.4','IDds','d')
p('6,11.6 8,9.4 16,9.4 18,11.6 17.6,16.6 15,19.6 9,19.6 6.4,16.6','neEi','d')
s(7,10,'kkk....kkk/.wk....kw./.wk....kw.')
s(6,13,'RrrrrRrrrrrR/RxxxR..RxxxR/.RRR....RRR.');s(11,14,'En/En');s(10,17,'RRRR')
s(5,14,'y/./y/./y');s(18,14,'y/./y/./y')
def face(f):
    p(f('1,1 6.6,1 8.8,3.4 9,6 10.8,7 9.2,8.8 11,12.4 11,13.8 9,14.2 10.2,15.4 8.4,16.6 10.4,17.8 10.4,20.4 8.4,23 1,23'),'NneE','d')
I('vise') # two cliffs with faces, closing in
face(pts);face(fx)
for a in(0,1):
    def c(x,y,q):G[y][23-x if a else x]=q
    for x in range(4,9):c(x,7,'k')
    for x in(4,5,6,7):c(x,8,'0' if x in(4,7) else 'y')
    for x in(5,6,7):c(x,9,'K' if x!=6 else 'Y')
    for x in range(5,9):c(x,16,'k')
    for x,y in((2,4),(3,4),(4,4),(2,12),(3,12),(3,13),(2,19),(3,19),(4,19)):c(x,y,'N')
I('b_reaper') # the scythe over the hood, a skull with lit eyes
b(20,3,2,20,'KNn','h')
p('3.6,12 6,7.4 10.6,5.4 15.4,7.4 18,12 18.4,18 19,23 1.4,23 2.6,18','0WVP','d')
e(10.8,13.8,5.6,6.2,'0','f',0)
s(7,9,'.wcccC../wcccccC./cccccccC/kkkcckkk/kqkcckqk/ckkcckkC/.cckkcC./..cccC../..ckck../..cCcC..')
p('1,8.6 4,3.8 10,1.2 21,1.2 21,4.6 12,4.6 6,6','UuSw','v')
b(19,1,4,4,'fYya','b')
I('slime') # the stump that got up: cut top with its rings, green eyes deep in the bark
p('4,9 6,10 6,14 4.4,19.4 1.4,19 1,14','KNne','d');p(fx('4,9 6,10 6,14 4.4,19.4 1.4,19 1,14'),'KNne','d')
b(5,19,5,4,'KNn','h');b(14,19,5,4,'KNn','h')
p('5.4,4 18.6,4 19,12 20,20 4,20 5,12','KNne','d')
e(12,4,7,3,'E','f');e(12,4,4.4,1.7,'e','f',0);e(12,4,2,.8,'n','f',0)
s(5,9,'kk..........kk/kkkk......kkkk/klggkk..kkggGk/.klgkk..kkgGk./..kkk....kkk..')
s(7,16,'kkkkkkkkkk/k.k.k.k.k.');s(10,8,'NK');s(12,13,'K/K')
p('5,4 8,1.6 9.6,3 8.6,5 8.6,8 7,8 7,5.6','Yya','d')
I('whale') # the sky whale with its island
p('17,15 19.6,10 17,5 20.4,6.6 22.4,3.4 23,8 22,14 20,18','zXB','d')
p('1,15 2.6,12 7,10.4 14,10.6 19,13.4 21.6,13 20.6,18 16,21.4 9,22 3.6,21 1,18','zXBb','d')
p('1,17.6 6,18.4 12,18.4 18.6,17.6 15,21 9,22 4,21','uSw','v',0)
for x in(5,8,11,14):l([(x,19.6),(x,20.6)],1,'u',0)
s(5,14,'kk/ky');l('1,17.4 7,17.6',1,'z',0)
p('9.6,16 13,16.4 12,20.6 9,19.4','zXB','d')
p('4.6,11 6,8.6 15,8.6 16.4,11 11,12','JjGg','v')
b(10,5,2,4,'KN','h');blob('7,5.4,2.8 14.4,5.4,2.8 10.8,3.6,3.2','jGgl')
I('swarm') # one fly close up, the rest behind it
for q in('9,11 4.4,8.6 3,5','15,11 19.6,8.6 21,5','9.4,14 7,20 7.4,23','14.6,14 17,20 16.6,23'):l(q,1,'k',0)
e(12,16.4,3.4,6,'zXBb','d')
for y in(15,18):l([(9,y),(15,y)],1,'z',0)
p('10.6,9.6 1.6,14 1,18.4 4,21.4 7.6,19.4 11,13','uSw','d');p(fx('10.6,9.6 1.6,14 1,18.4 4,21.4 7.6,19.4 11,13'),'uSw','d')
for q in('3,18 9.6,12.4','5.4,19.6 10,13'):l(q,1,'u',0);l(fx(q),1,'u',0)
e(12,10.4,3.4,3,'0IDds');e(12,5.6,3,2.8,'0ID')
e(8.6,5,2.5,2.9,'HRrh');e(15.4,5,2.5,2.9,'HRrh');s(10,1,'k..k')
for x,y in((1,1),(20,1),(1,8) if 0 else (20,1)):s(x,y,'w.w/.k./.k.')
I('sk_dbl') # two for one
e(8.4,8.4,7.4,7.4,'fYya');e(8.4,8.4,5,5,'fYy',o=0)
e(14,14,9,9,'fYya')
s(7,13,'F.F/.F./F.F');s(12,9,'.FFFFF./FFFFFFF/FF...FF/....FFF/...FFF./..FFF../.FFF.../FFFFFFF/FFFFFFF')
I('sk_amb') # an amphora running over with ambrosia
for f in(pts,fx):l(f('9.6,4.4 5.4,3.6 3.4,6.4 5.4,10.6'),2.2,'fMo',1,0,1)
p('9,3 15,3 14.4,7 18.4,10 19.6,13.4 17,18.4 14,21 15.4,23 8.6,23 10,21 7,18.4 4.4,13.4 5.6,10 9.6,7','fMoO','o')
b(8,2,8,2,'MoO','h')
s(5,12,'kkkkkkkkkkkkkk/yykyykyykyykyy/kkkkkkkkkkkkkk')
p('9,1.2 15,1.2 16,3 16,7.4 14.4,7.4 14.4,4.6 12.4,4.6 12.4,9.4 10.8,9.4 10.8,4.4 8,4','Yya','d')
def spk():
    b(1,8,6,8,'LUuS','h');p('6,8 12.4,2 13,2 13,22 12.4,22 6,16','LUuSw','h')
def arc(r0,r1,a=48):
    m=_in(lambda x,y:r0<=math.hypot(x-10,y-12)<=r1 and abs(math.degrees(math.atan2(y-12,x-10)))<=a);lay(m,_sh('v','Yya',m))
I('snd_on');spk();arc(5.2,7,36);arc(9.4,11.4,44)
I('snd_off');spk();m=_in(lambda x,y:min(abs((x-18.5)-(y-12)),abs((x-18.5)+(y-12)))<=1.7 and abs(x-18.5)<=3.6 and abs(y-12)<=3.6);lay(m,_sh('d','HRrh',m))
I('tb_op') # a real cog: eight square teeth
def cog(x,y):
    d=math.hypot(x-12,y-12)
    if d<3.3:return False
    if d<=7.8:return True
    for k in range(4):
        a=math.pi/4*k;u=(x-12)*math.cos(a)+(y-12)*math.sin(a);v=-(x-12)*math.sin(a)+(y-12)*math.cos(a)
        if abs(v)<=(2.7 if k%2 else 2.05) and (d<=10.3 if k%2 else abs(u)<=11):return True
    return False
m=_in(cog);lay(m,_sh('d','LUuS',m))
I('tb_bg') # the view
b(1,2,22,20,'b','f');b(1,2,22,5,'x','f',0,1) if 0 else p('0,0 24,0 24,9 0,9','x','f',0,1)
for q,r in(('0,14 5,10 9,12 14,15 24,11.6 24,24 0,24','jG'),('0,19 7,15.4 13,17 24,19 24,24 0,24','Ggl')):p(q,r,'v',0,1)
e(17,7,3.4,3.4,'Yya','o',0);s(3,5,'.www../wwwwww')
s(18,13,'.k./kjk/kjk') if 0 else None
save('a1.json')
