from kit import *
from kit import _in,_sh,seal
# Orchard again, batch 4
I('fore')    # sunny spells: the sun is an orange slice
for a in range(180,361,36):
    q=math.radians(a);l([(13+8*math.cos(q),10.4+7*math.sin(q)),(13+10.4*math.cos(q),10.4+9.6*math.sin(q))],1.8,'yO')
e(13,10.4,7.2,6.8,'Mo');e(13,10.4,5.8,5.4,'c','f',0);e(13,10.4,4.8,4.4,'O','f',0)
for a in(0,60,120):
    q=math.radians(a);l([(13-5*math.cos(q),10.4-4.6*math.sin(q)),(13+5*math.cos(q),10.4+4.6*math.sin(q))],1,'c',o=0)
blob('6,17.6,4.6 12,16.4,5.2 18,18,4.6 12,19.4,3.6','usSw')
I('dew')     # a cherry seen through a drop
p('1,17 6,12 15,11 22.8,14 20,20.4 12,23 5,21.6','jGg','d');l('2,17 11,17.4 21,14.6',1,'l',o=0)
p('12,.8 15,5 18.6,10 18.8,14.4 15.6,18 12,18.8 8.4,18 5.2,14.4 5.4,10 9,5','Bbxw','o');cherry(12,13,3.2)
s(8,9,'w/w')
I('crop')    # the carousel, one fruit after another
b(2,18,20,5,'HRrh','h');b(3,20,18,1,'y','f',0);b(11,6,2,13,'Yya','h')
for x in(5,18):b(x,7,1,6,'S','f')
cherry(5.6,14,2.7);e(18.4,13.6,2.9,2.5,'fYya')
p('12,1 15,3 23,8.6 1,8.6 9,3','HRrh','h');p('12,1 14,3.4 15.6,8.6 8.4,8.6 10,3.4','cw','h',0);b(1,8,22,2,'Yya','h')
I('rgard')   # the rocks are coming up nicely
for x,y in((6,8),(18,8)):
    leaf(x,y,x-4,y-5.6,3.4);leaf(x,y,x+4,y-5.6,3.4);leaf(x,y+1,x,y-6.8,3)
for x in(6,18):p([(x-4.6,12),(x-3,8.6),(x+1.4,7.6),(x+4.4,10),(x+4.8,14),(x+3,18),(x-3.6,18)],'IDds','d')
p('1,15.6 6,14.6 12,16 18,14.6 23,15.6 23,23 1,23','KNn','v');s(5,19,'EE');s(13,20,'E');s(18,18,'EE');s(9,18,'K')
I('weed')    # out it comes, root and all
for t in('11,14 7,9.6 1.6,8.6 3,12 6,12.4','13,14 17,9.6 22.4,8.6 21,12 18,12.4'):p(t,'jGgl' if t[0:2]=='11' else 'jGg','d')
l('12,8 12,14',2,'jG');star(12,5.8,6.8,4.7,'MYya','o',n=9);e(12,5.6,1.8,1.6,'Y','f',0)
p('9.4,14 14.6,14 14,17.4 12.4,20 11.4,23.4 10.4,18.4','neEc','h');l('13.6,17 17.4,18 19,21',1.4,'eE',c=1);l('10.4,17 6.6,18 5,20.6',1.4,'eE',c=1)
I('hothouse') # the hothouse got a bit too hot (the user: put it on fire)
for x,y,w_,h in((5.4,12,6,9),(18.4,12,6,9.4),(12,10,8,10.4)):flame(x,y,w_,h)
p('12,6.6 22.6,12.4 22.6,22 1.4,22 1.4,12.4','uSw','f');p('12,8.8 20.8,13.6 20.8,20 3.2,20 3.2,13.6','yOo','v',0)
apple(12,16.6,3.9);b(1,20,22,3,'MoO','h') if 0 else b(1,20,22,3,'XBb','h');s(5,14,'a/a');s(18,14,'a/a')
I('second')  # another one, just the same
for x in(2,12):
    b(x,9,10,10,'eE','h');b(x,8,10,4,'cw','h',0);b(x,14,10,2,'Rr','h',0);cherry(x+5.4,5.4,2.4);p([(x+3,11.6),(x+5,11.6),(x+4.6,13.6),(x+3.4,13.6)],'w','f',0)
p('1,19 23,19 20,23 4,23','LUuS','h')
I('hive')    # someone is in
for y,r,h in((4,4.6,3),(8,7.6,3),(12.4,9.6,3.2),(17,10.6,3.4)):e(12,y,r,h*.8,'fYya','h')
b(1,20,22,3,'KNne','h');e(12,15.4,4,4.2,'0','f');e(12,16.4,2.8,2.7,'Yya');s(10,16,'k..k');s(10,18,'KKKK');s(10,12,'k..k/.kk.')if 0 else None
I('ghour')   # a gold watch, set at sunset
b(10,2,4,4,'fYy','h');b(9,1,6,2,'Yya','h')
e(12,14,9.6,9,'fYya');e(12,14,7.4,6.9,'oO','v')
e(12,16,4.4,4.6,'ya','f',0);m=_in(lambda X,Y:math.hypot((X-12)/7.4,(Y-14)/6.9)<=1 and Y>16);lay(m,lambda x,y:'x' if y<17 else 'b' if y<18 else 'B',0)
l('11.5,13.5 11.5,9.5',1,'k',o=0);l('11.5,13.5 14.5,15',1,'k',o=0)
I('hotbed')  # something very hot is growing
b(1,16,22,7,'NneE','h');l('1.6,19.4 22.4,19.4',1,'K',o=0);b(3,14,18,3,'KN','h')
l('12,14 12,10',2,'jG');flame(12,13,10,12.4);leaf(12,14.6,4,10,3.6);leaf(12,14.6,20,10,3.6)
save('o4.json')
