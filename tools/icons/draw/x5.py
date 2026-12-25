from kit import *
from kit import _in,_sh
from x3 import disc
# Fusions again, batch 5
I('carnival')# hold on
l('10.6,17 6.4,22',2,'LUu');l('13.4,17 17.6,22',2,'LU');b(3,21,18,2,'KNne','h')
ring(12,10.6,8.4,7,'fYya')
for k in range(4):q=math.radians(45*k);l([(12-7*math.cos(q),10.6-7*math.sin(q)),(12+7*math.cos(q),10.6+7*math.sin(q))],1,'Y',o=0)
for k,c in enumerate((RED,ORG,GOLD,GRN,'Ttqx',BLU,PUR,PNK)):q=math.radians(45*k);e(12+8.2*math.cos(q),10.6+8.2*math.sin(q),2.5,2.4,c)
e(12,10.6,2.4,2.4,'HRrh')
I('citblast')# half an orange, all of the bang
star(12,12,12,8,'HRr','d',n=8);star(12,12,10.4,7.6,'Yy','d',n=8,a0=-67.5)
e(12,12,7,7,'oO','d');e(12,12,5.6,5.6,'C','f',0)
for a in range(0,360,60):q=math.radians(a+30);p([(12+.9*math.cos(q),12+.9*math.sin(q)),(12+5*math.cos(q-.38),12+5*math.sin(q-.38)),(12+5*math.cos(q+.38),12+5*math.sin(q+.38))],'o','f',0)
I('fondue')  # one more dip
b(6,20,12,3,'LUu','h');flame(12,20,5,4) if 0 else p('9.6,20 10,17.6 12,16 14,17.6 14.4,20','MoOa','v')
p('2,9 22,9 20.6,14 16.6,17.4 7.4,17.4 3.4,14','HRrh','h');e(12,9,10,3,'Yya','h')
p('5,10.6 8,11.6 8,15 6.4,15.6 5,13','Yy','f');p('13,11.4 16,11.4 15.6,14 13.6,14','Yy','f')
l('14,8 20.4,1.4',1.4,'uS');b(9,4,6,5,'KNneE','d') if 0 else straw(11.6,5.4,3.6);leaf(11.6,2.6,8,1.4,2.4,rib=0)
I('play')    # last one down is a rotten egg
grass(21,2)
b(2,6,2,16,'HRr','h');b(8,6,2,16,'HRr','h');[b(3,y,6,1,'r','f') for y in(11,15,19)]
p('9,8.4 12,8.4 16,16 22.6,18.4 22.4,21.4 15,20 11.6,14.4','fYya','d') if 0 else l('9,9 12.4,10 16,17.4 22,20',3.6,'fYya',c=1)
p('5.8,1 11,6 .9,6','XBbx','h')
I('skyscr')
b(1,12,7,11,'WVP','h');b(16,9,7,14,'WVP','h');b(6,5,11,18,'XBb','h');b(8,3,7,3,'XBb','h');l('11.5,3 11.5,1',1,'S')
for y in range(7,21,3):[s(x,y,'aa') for x in(8,11,14) if (x+y)%5]
for x,y in((3,14),(3,17),(20,11),(20,14),(20,17)):s(x,y,'y')
b(10,20,4,3,'k','f',0);s(11,20,'yy/yy')
I('aval')    # do not yodel
p('1,14 7,5 9,7 14,1 18,7 20,6 23,13 23,17 1,17','LUu','d');p('14,1 18,7 16,8.4 14,6.6 12,9.4 9.4,7.4','sw','d',0)
for x,y,r in((4.4,18.4,3.6),(19.4,18.4,3.8),(9.4,16,3.6),(15,17,3.4),(11.6,20.4,3)):e(x,y,r,r,'usSw','d')
p('17,12 21,8.4 22,13','jGg','h') if 0 else None
I('gfin')    # save the biggest one
l('8,13 8,23',1.4,'nE');b(4,7,8,11,'HRrh','h');b(4,10,8,2,'y','f',0);b(4,14,8,2,'y','f',0);p('8,.9 13,7 3,7','XBbx','h')
for cx,cy,c in((17.6,6,'y'),(18.4,16.6,'m')):
    for k in range(8):
        q=math.radians(45*k);r=4.4 if k%2==0 else 3.4;l([(cx+1.6*math.cos(q),cy+1.6*math.sin(q)),(cx+r*math.cos(q),cy+r*math.sin(q))],1.2,c)
    e(cx,cy,1.2,1.2,'w','f',0)
I('bigbang') # everything, all at once
star(12,12,12,7.4,'WVPv','d',n=12);star(12,12,9,6,'ZmpA','d',n=12,a0=-75,o=0)
e(12,12,6,6,'MoO','d',0);e(12,12,4.4,4.4,'Yya','d',0);e(11.6,11.6,2.4,2.4,'w','f',0)
for x,y in((2,5),(20,2),(3,20),(21,19)):s(x,y,'a') if G[y][x]=='.' else None
I('fknox')
b(6,8,12,15,'IDds','h');b(1,5,6,18,'IDds','h');b(17,5,6,18,'IDds','h')
for x in(1,5,17,21):b(x,3,2,3,'Dds','h')
for x in(8,11,14):b(x,6,2,3,'Dds','h')
p('8,22.9 8,13 10,11 14,11 16,13 16,22.9','fYya','h');b(11,16,2,3,'k','f',0);l('12,6 12,1.4',1,'n') if 0 else None
for x in(3,19):b(x,10,2,4,'0','f',0)
I('gdig')    # he was only after worms
p('1,22.6 3,18.4 8,16.6 16,16.6 21,18.4 23,22.6','KNne','d')
e(12,13.4,7,7.6,'0IDd');p('4,8.4 5.6,4.4 9,2.2 15,2.2 18.4,4.4 20,8.4','fYya','o');b(3,8,18,2,'fYya','h')
e(12,5,2.2,2.2,'usSw');s(8,12,'kw....kw/kk....kk');e(12,14.4,2,1.7,'ZmpA');s(11,17,'ww')
for x in(5.4,18.6):e(x,18.4,2.5,2.2,'mpA')
e(12,20.8,3,2,'fYya')
save('x5.json')
