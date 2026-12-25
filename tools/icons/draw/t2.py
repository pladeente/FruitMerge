from kit import *
from kit import _in,_sh,_rank,seal
# Tools again, batch 2
I('cash')    # the drawer is open and full
b(5,1,11,5,'LUu','h');b(6,2,9,2,'j','f',0);s(7,2,'l.l.l');b(9,6,3,2,'U','f')
p('4,7 20,7 22,15 2,15','HRrh','d');
for y,x0 in((9,6),(12,5)):
    for k in range(4):b(x0+k*4-(k>2),y,2,2,'cw','h',0)
b(1,15,22,3,'HRr','h');b(3,18,18,5,'0','f');b(3,20,18,3,'KNne','h')
for x in(6.4,12,17.6):e(x,18.8,2.3,1.6,'fYya')
I('stopw')   # time flies
for sx in(-1,1):p([(12+sx*x,y) for x,y in((6,9),(8,4.6),(11.6,2.6),(11.4,6),(10.8,9.4),(9.6,12.4),(7,14))],'usSw','d')
b(10,2,4,3,'fYya','h');b(8,1,8,2,'Yya','h');e(12,14,9,8.8,'fYya');e(12,14,6.6,6.4,'usSw','d')
p('12,14 12,7.8 15.4,8.6 18,12','r','f',0);l('12,14 12,9',1.2,'k',o=0);s(11,13,'kk/kk')
I('sling')   # loaded and pulled back
l('4.6,3 5,8.6 12,14.6 19,8.6 19.4,3',3.2,'KNne',c=1);b(10,13,4,10,'KNne','h');b(10,18,4,3,'Rr','h',0)
l('4.4,3.6 8,8.4',1.6,'HRr');l('19.6,3.6 16,8.4',1.6,'HR');cherry(12,7.6,4.6);s(12,1,'.G/G')
I('moon')    # one small step
e(18.6,5.6,4.6,4.4,'fYya');m=_in(lambda X,Y:math.hypot(X-20.4,Y-4.4)<=3.4);[G[y].__setitem__(x,'.') for x,y in m if G[y][x]!='k']
p('3,2 13,2 13,11 19,13.4 21.6,17 21.6,20 3,20','dsSw','d');b(3,2,10,3,'XBb','h');b(3,8,10,2,'XBb','h',0);b(2,19,21,4,'LUuS','h')
for x in(5,10,15,20):b(x,21,1,2,'L','f',0)
s(14,14,'yy/YY')
I('reach')   # a grabber, for the shelf you can not get to
l('7,17 14.6,9.4',2.4,'LUuS');e(17.6,6.4,3.6,3.5,'MoOa')
l('14,10 11.6,5.6 14,1.6',2.2,'IDds',c=1);l('14,10 18.4,12.4 22.4,10',2.2,'IDd',c=1)
l('9.4,15.6 12.4,18.6 9.4,20',1.6,'IDd',c=1);l('2.6,21.4 8,16',4.6,'HRrh')
I('tilt')    # somebody leaned on the jar
q=math.radians(-22);R_=lambda u,v:(12.2+u*math.cos(q)-v*math.sin(q),13+u*math.sin(q)+v*math.cos(q))
p([R_(-7.6,-5),R_(7.6,-5),R_(7.6,6.4),R_(6,8),R_(-6,8),R_(-7.6,6.4)],'bxw','d')
for u,v,r,c in((-3.8,-1.4,2.5,'fYya'),(1.2,.6,2.4,'jGgl'),(2,4.9,2.3,'WVPv'),(-3.2,4,2.9,'HRrh')):x,y=R_(u,v);e(x,y,r,r,c)
p([R_(-8.4,-9),R_(8.4,-9),R_(8.4,-5.4),R_(-8.4,-5.4)],'KNne','d')
for u in(4.6,5.6):l([R_(u,-3),R_(u,-.6 if u<5 else -2)],1,'w',o=0)
I('tdrop')   # one parachute, two for the price
for a in(4,12,20):l([(a,9),(12,16)],1,'nE' if 0 else 'E',o=1)
p('1,9.6 1.8,5.6 5.6,2 12,.8 18.4,2 22.2,5.6 23,9.6 19,8.6 15.6,9.8 12,8.6 8.4,9.8 5,8.6','HRrh','h')
p('8.4,9.6 9,4 12,.8 15,4 15.6,9.6 12,8.6','sw','h',0)
cherry(8,19.4,3.6);cherry(16,19.4,3.6)
I('knife')   # one clean cut
apple(9.6,14.6,8,stem=0);e(9.8,15,6.2,6,'Ccw','d',0);s(8,13,'N.N/N.N');l('9.4,8.4 8.6,4.4',1.8,'KN')
p('7.6,17.6 9,13 16,5.6 19,8.4 12.4,15.6','LuSw','d');l('17.6,7 21.4,3',3.4,'KNne');s(19,4,'y')
I('harvest') # a sickle and a fat ear of wheat
l('5.6,8 11,2.8 18,4 20.8,10 17,15.4',3.6,'LUuSw',c=1);l('16.6,15.6 20.6,21.4',3.2,'KNne')
l('7,23 7,8',1.4,'fY')
for k in range(4):
    y=19-k*3.8
    for sx in(-1,1):leaf(7,y,7+sx*4.4,y-3.8,3,'fYya',rib=0)
leaf(7,7,7,1.6,3.2,'fYya',rib=0)
I('cyclone') # from above, eye and all
m=_in(lambda X,Y:math.hypot(X-12,Y-12)<=10.8+.8*math.sin(3*math.atan2(Y-12,X-12)))
def sw(x,y):
    r=math.hypot(x-12,y-12);a=math.atan2(y-12,x-12);v=(a/(2*math.pi)*2+r/7.4)%1
    return 'z' if r<2.2 else 'w' if v<.3 else 'q' if v<.5 else 't' if v<.8 else 'T'
lay(m,sw)
I('bloom')   # a hibiscus, wide open
leaf(9,17,1.4,22,4.4);leaf(15,17,22.6,22,4.4)
for k in (2,3,1,4,0):
    a=math.radians(-90+72*k);X,Y=12+5.9*math.cos(a),12+5.8*math.sin(a);e(X,Y,4.7,4.5,'mpA','d')
    l([(12+2*math.cos(a),12+2*math.sin(a)),(12+5.4*math.cos(a),12+5.2*math.sin(a))],1,'m',o=0)
e(12,12,2.6,2.5,'HZm','d',0);l('12,12 17,5.6',1.8,'Yya');s(16,3,'y.y/.a/y.y')
I('mesh')    # the fine one: a tea strainer, gold rim
l('17,8 22.8,3',2.2,'fYya');e(6.8,6,3,2.9,'HRrh');e(13.4,5.6,3,2.9,'HRrh')if 0 else straw(13.4,5.6,3.4)
p('1.6,9 18.4,9 15.6,15 10,22.6 4.4,15','LUuSw','d');b(1,8,18,3,'fYya','h')
for x,y in((6,13),(10,13),(14,13),(8,15),(12,15),(10,17),(7,17) if 0 else (10,19)):
    if G[y][x] not in'.k':G[y][x]='L'
save('t2.json')
