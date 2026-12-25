from kit import *
from kit import _in,_sh,seal
I('reaper')
e(12,9.6,10.4,9,'usSw');b(6,16,12,7,'usSw','h');p('4.4,8.4 10.4,9.4 10,13.4 5.6,13.6','0I','f',0);p('19.6,8.4 13.6,9.4 14,13.4 18.4,13.6','0I','f',0);s(8,11,'t/q');s(15,11,'t/q');p('12,13.4 13.6,16.4 10.4,16.4','k','f',0);b(6,18,12,1,'k','f',0)
for x in(8,11,13,15):s(x,19,'k/k/k')
s(5,4,'www/w')
I('monarch')
p('11.6,11 9,3 3,1.4 1,5 3,12 9,14','MoOa','d');p('11.6,13 4,14 3,19 6.4,22.6 10,20','MoOa','d')
for a in('11.4,11 4,3.6','11,12 2.4,8','11,14 6,21','11,13.4 4,16.4'):l(a,1.1,'k',o=0)
dots('2,4 2,6 3,2 5,2 3,10 4,18 4,20 6,21','w');mirror();l('12,7 12,20',2.6,'0IDd');l('11.4,7 9,2',1,'I',0);l('12.6,7 15,2',1,'I',0);s(8,1,'k');s(15,1,'k')
def jar(lid,ins=None,glass='Bbxw',body=None):
    b(5,1,14,4,lid,'h');b(6,5,12,2,glass[1:],'h')
    m=_in(lambda X,Y:7<=Y<=23 and 2<=X<=22 and not(Y<9 and(X<4 or X>20))and not(Y>21 and(X<3.6 or X>20.4)));lay(m,_sh('h',body,m) if body else (lambda x,y:'w' if x<5 else 'x' if x>18 else 'S'))
    global IN;IN=_in(lambda X,Y:9<=Y<=21.9 and 3.9<=X<=20.1)
    if ins:ins()
    if not body:s(3,9,'w/w/w/w/w')
def fill(y,ramp,sh='h'):
    m={(x,j) for x,j in IN if j>=y};lay(m,_sh(sh,ramp,m),0)
def clip():
    for y in range(24):
        for x in range(24):pass
I('jar_classic')
def f():
    for x,y,r in((8,18,RED),(16,18,ORG),(12,12.4,'jGgl')):e(x,y,3.6,3.6,r);s(int(x)-2,int(y)-2,'w')
jar('HRrh',f)
I('jar_green')
def f():
    fill(18,'KNn','v');l('12,19 12,12',1.6,'jG');leaf(12,17,7,14.6,3);leaf(12,17,17,14.6,3);bloom(12,11.4,2.9,'ZmpA','fYy',5) if 0 else e(12,11.6,3,2.8,'ZmpA');s(11,11,'yy')
jar('jGgl',f)
I('jar_terra')
def f():
    fill(18,'KNn','v');s(6,18,'E..e.E..e.E');e(8.4,17,2.6,2.4,'IDds');l('15,18 15,10.6',2.6,'jGg');l('15,15 18.4,14.6 18.4,12.6',1.8,'jGg');l('15,14 11.8,13.6 11.8,11.6',1.8,'jGg');s(14,9,'mm')
jar('Ttqx',f)
I('jar_kennel')
def f():
    e(12,17.4,4,3.4,'KNne')
    for x,y in((6.8,14),(10,11.4),(14,11.4),(17.2,14)):e(x,y,1.6,2,'KNne')
jar('KNne',f)
I('jar_quarry')
def f():e(8,18.4,4,3.2,'0IDds');e(16,18,3.8,3.6,'IDds');e(12,13.4,3.8,3.2,'IDds');s(11,13,'I/.I');s(16,18,'II')
jar('IDds',f)
I('jar_jester')
jar('fYya',body='WVPv')
for i,(x,y) in enumerate([(x,y) for y in range(8,23,5) for x in range(2,22,5)]):
    if (i//4+i%4)%2:
        for j in range(5):
            for k in range(5):
                if y+j<23 and x+k<22 and G[y+j][x+k]!='k':G[y+j][x+k]='r' if j<3 else 'R'
s(3,9,'v/v/v');[s(x,4,'a') for x in(6,10,14)]
I('jar_relay')
def f():l('7,21 17,10.4',4,'HRrh');l('10,18 13,14.8',3.9,'uSw'[1:],0);e(7.4,20.2,1.7,1.7,'H') if 0 else None
jar('MoOa',f)
I('jar_hard')
def f():
    e(12,14,5.4,4.6,'usSw');b(9,17,6,4,'uSw','h');s(8,13,'kkk..kkk/kkk..kkk');s(11,16,'kk');s(10,19,'k.k'[:1]);s(13,19,'k')
jar('IDds',f,body='0ID')
I('jar_rand')
def f():b(6,12,10,9,'HRrh','b');p('6,12 9,8.6 18.4,8.6 16,12','h','f');p('16,12 18.8,8.6 18.8,17.6 16,21','R','f');dots('8,14 13,14 8,18 13,18 11,16 12,10','w');s(17,14,'w')
jar('fYya',f)
I('jar_market')
def f():
    for x,y in((7.4,20),(12,20.2),(16.6,20),(9.6,17.6),(14.4,17.6),(12,15)):e(x,y,2.9,1.7,'fYya')
    e(12,11.6,2.6,2.2,'fYya')
jar('HRrh',f)
for x in(7,11,15):b(x,1,2,4,'w','f',0)
I('jar_graft')
def f():
    l('12,21.6 12,15',2.6,'KNne');l('12,16 7.6,11',1.8,'KNn');l('12,16 16.4,11',1.8,'KNn');b(10,15,4,3,'uSw','v');e(7.6,11,2.5,2.4,'HRrh');e(16.4,11,2.5,2.4,'fYya')
jar('jGgl',f)
I('jar_blend')
p('4,1 20,1 18,16 6,16','Bbxw','h');p('5,6 19,6 17.8,15.6 6.2,15.6','ZmpA','h',0);e(10,9,2,1.8,'HRr');s(14,10,'A.A/.A');p('6,16 18,16 20,23 4,23','LUuS','h');b(8,18,8,3,'0I','f');s(9,19,'r.g.y') ;l('20,4 22.6,6 22,12 18.6,13.4',1.8,'Bb',c=1);b(3,1,18,2,'IDd','h')
I('jar_kit')
def f():l('7,20.6 14,12.6',2.4,'NneE');p('10,9.4 13.6,8.6 18.6,13.6 17.4,16.4 14.6,14.6','LUuS','d');l('17.6,21 12.6,17',2,'HRr') ;
jar('LUuS',f)
I('jar_bare')
def f():
    b(6,11,12,10,'NneE','h');l('6,14.5 18,14.5',1,'N',o=0);l('6,17.6 18,17.6',1,'N',o=0);b(6,11,2,10,'nE','h',0);b(16,11,2,10,'Nn','h',0);b(10,14,4,4,'fYy','b')
jar('KNne',f)
I('jar_see')
R_=lambda P,a=.26:[((x-12)*math.cos(a)-(y-12)*math.sin(a)+12.4,(x-12)*math.sin(a)+(y-12)*math.cos(a)+12) for x,y in P]
p(R_([(6.4,1.4),(17.6,1.4),(17.6,5),(6.4,5)]),'jGgl','h');p(R_([(5,5.6),(19,5.6),(20.6,8),(20.6,20),(19,21.6),(5,21.6),(3.4,20),(3.4,8)]),'S','f');p(R_([(18,8),(20,8),(20,20),(18,20)]),'x','f',0);p(R_([(4,8.6),(5.6,8.6),(5.6,17),(4,17)]),'w','f',0)
for x,y,r,c in((16.4,17.4,3.1,RED),(16,12,2.4,'WVPv'),(10.6,18.2,2.5,ORG)):q=R_([(x,y)])[0];e(q[0],q[1],r,r,c);s(int(q[0]-1.4),int(q[1]-1.4),'w')
I('jar_clock')
def f():e(12,15,5.8,5.8,'fYya');e(12,15,4.4,4.4,'w','f',0);l('12,15 12,11.6',1.1,'k',o=0);l('12,15 14.6,16.4',1.1,'r',o=0);s(12,10,'d')
jar('fYya',f)
I('jar_giant')
b(3,1,18,3,'HRrh','h');m=_in(lambda X,Y:4<=Y<=23 and 1<=X<=23 and not(Y<6 and(X<3 or X>21))and not(Y>21 and(X<3 or X>21)));lay(m,lambda x,y:'w' if x<4 else 'x' if x>19 else 'S');e(12,14,8,7.6,'jGgl')
for t in('8,8 6,14 8,20.6','12,7 12,21','16,8 18,14 16,20.6'):l(t,1.6,'j',on=1,c=1)
s(2,6,'w/w/w/w')
I('jar_moon')
def f():
    e(12,15,5.4,5.4,'usSw');e(10,13.6,1.4,1.2,'u','f',0);e(14,16.6,1.7,1.5,'u','f',0);s(10,18,'u');dots('5,10 18,10 5,19 19,19','a')
jar('XBbx',f,body='zX')
I('jar_hour')
b(5,1,14,3,'KNne','h');p('4,4 20,4 20,8.6 15,13.4 20,18 20,23 4,23 4,18 9,13.4 4,8.6','Bbxw','h');p('5,7 19,7 18.6,8.6 14,12.6 10,12.6 5.4,8.6','fYya','h',0);l('12,12 12,18',1.1,'y',o=0);p('12,17 19,22.6 5,22.6','fYya','h',0);s(5,5,'w')
save('b9b.json')
