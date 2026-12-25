from kit import *
from kit import _in,_sh,seal
# Redraws after the user's "too basic" (25 Dec): real things with their own outline and detail; the finish is set cell by cell
I('ripen')   # a truss of tomatoes ripening from green to red
l('3,2 9,3.4 14,5 18,9 20,13',2,'JjGg',c=1);l('9,3.4 7,8',1.6,'jG');l('16,7 15.6,11',1.6,'jG')
e(6.6,10.4,5.6,5.2,'jGgl');e(17.4,8.6,0.1,.1,'k') if 0 else None
e(17.4,12.6,5.6,5.2,'cMoOa'[1:]);e(9.6,18.2,5.8,5,'HRrhi')
for x,y in((7,6),(17,8),(10,14)):
    s(x-3,y-1,'k..k..k/.kGkGk./kGgGgGk/.kkGkk.'.replace('.', '.'));s(x-2,y+3,'k.k.k'[:1])
s(3,8,'l/l');s(4,8,'ll');s(13,11,'aa/a');s(6,17,'iw/i/i');s(13,20,'h');s(3,2,'G')
I('lead')    # a cast iron scale weight: ring, neck, stepped shoulders, a cast band, chips
ring(12,4.4,4,2,'IDds',1)
p('10,7 14,7 14.6,10 9.4,10','IDds','h');p('8,9.4 16,9.4 18.6,12 5.4,12','IDds','v');p('5,11.6 19,11.6 22,20 2,20','0IDds','h');b(1,19,22,4,'0IDds','h')
for y in(14,):l([(4.2,y+.5),(19.8,y+.5)],1,'I',o=0);l([(4.2,y-.5),(19.8,y-.5)],1,'s',o=0)
s(9,16,'IIIIII/IddddI/IddddI'.replace('d','D'));s(9,19,'k'[:0]);s(6,16,'s/s/d');s(18,17,'0/00');s(3,20,'ww/s');s(17,21,'0.0');s(7,12,'s');s(13,21,'I');s(20,19,'k')
I('shatter') # a geode knocked in two, crystals inside
p('2,9 5,4 9.4,2 11,5 9.6,9 11.6,12 9.4,16 11,21 7,22.6 3,20 1,15','0IDds','o')
p('22,8 19,3.4 14.6,2 15.4,6 13.6,9.6 16,13 14,17 15.6,22 19,21 22,18 23,13','0IDd','o')
p('9.4,4.4 10,6 8.4,9 10.4,12 8,16 9.4,20 6.4,18 5,13 6,8','WVPv','h');p('15.8,4.4 16.4,6.4 14.8,9.6 17.2,13 15.2,17 16.6,20.4 19,17 20,12 18.6,7','WVPv','h')
for P_ in('5.6,13 9.6,11.6 8.6,14','6,9 8.6,7 8,9.6','7,17 9.4,15.4 8.6,18'):p(P_,'vw','f',0)
for P_ in('19.6,13 16.6,12 17.4,14.4','18.4,8 16,8.6 17.6,10','18,17.4 15.8,17 17,19'):p(P_,'AZ'[:0]+'Pv','f',0)
s(4,6,'ss/s');s(2,13,'d/d');s(4,18,'II/.I');s(20,10,'I/.I');s(19,18,'I');s(11,1,'v');s(11,22,'k'[:0])
I('swap')    # an apple and a lemon trading places
l('13.4,2.6 18.6,2.8 20.4,7',2,'XBbx',c=1);p('16.6,7 23.4,7 20.2,11.4','XBb','d')
l('10.6,21.4 5.4,21.2 3.6,17',2,'XBbx',c=1);p('.6,17 7.4,17 3.8,12.6','Bbx','d')
apple(6.8,7,5.2);e(16.6,16.8,5.6,4.6,'fYyaw');s(21,15,'k');p('20.6,14.6 23.4,16.8 20.6,19','Yy','d');s(13,14,'w/w');s(15,18,'Y.Y/.Y');s(18,15,'Y');s(17,19,'f.f')
I('sleight') # a magician's hat, upside down, with a cherry coming out and the wand on the brim
l('15.6,8.4 21.4,1.8',2.2,'0ID');l('20,3.4 21.6,1.6',2.2,'usSw')

p('5.6,12 18.4,12 17.4,20.4 6.6,20.4','0IDd','h');e(12,20.4,5.4,2.4,'0IDd','h');p('5.8,13.4 18.2,13.4 17.9,16.6 6.1,16.6','HRrh','h',0)
e(12,11.6,11,3.4,'0IDds','h');e(12,11,7.4,1.7,'0','f',0);l('1.6,12.6 6,14 12,14.4 18,14 22.4,12.6',1,'D',o=0,c=1);l('9,7 10.4,2.6',1.4,'jG');leaf(10.2,3,15,1.6,3.2);e(9,8.4,3.3,3.1,'HRrh');s(7,6,'i/i');s(7,11,'000000')
s(8,18,'d/d/D');s(2,10,'s');s(16,10,'.')if 0 else None;s(2,4,'.y./yay/.y.');s(17,6,'y')if 0 else None
I('mintc')   # a peppermint in its twist of wrapper
q_=math.radians(-38);R_=lambda x,y:(12+x*math.cos(q_)-y*math.sin(q_),12+x*math.sin(q_)+y*math.cos(q_))
for sx in(-1,1):
    p([R_(sx*5,-1.8),R_(sx*13,-6),R_(sx*11.8,-2.6),R_(sx*13.4,0),R_(sx*11.8,2.6),R_(sx*13,6),R_(sx*5,1.8)],'Bbxw' if sx<0 else 'XBbx','d')
    for v in(-3,0,3):l([R_(sx*8.4,v*.4),R_(sx*11.4,v)],1,'X' if sx>0 else 'B',o=0)
e(12,12,7.2,7.2,'usSw')
m=_in(lambda X,Y:1.6<math.hypot(X-12,Y-12)<=7.2 and int(((math.atan2(Y-12,X-12)+math.hypot(X-12,Y-12)*.13)%(2*math.pi))/(math.pi/4))%2==0);lay(m,lambda x,y:'gGj'[0 if x+y<19 else 1 if x+y<28 else 2],0)
s(8,7,'ww/w')
save('redo1.json')
