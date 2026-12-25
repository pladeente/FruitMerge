from kit import *
from kit import _in,_sh
# Fusions again, batch 3
def disc(cx,cy,R,cols,a0=0,o=1):
    m=_in(lambda x,y:math.hypot(x-cx,y-cy)<=R);n=len(cols);lay(m,lambda x,y:cols[int(((math.degrees(math.atan2(y-cy,x-cx))-a0)%360)/(360/n))%n],o)
I('sing')    # what falls in does not come out
e(12,12,8,8,'WVPv');e(12,12,6.4,6.4,'0','f',0)
l('1.8,17 6.4,16.4 12,14.4 18,10.6 22.4,6',3,'MoOa',c=1)
l('3,16.6 12,14.4 21.6,7',1,'a',o=0,c=1)
cherry(18.6,18.6,2.2);e(5,5,2,2,'jGgl');e(20,2.6,1,1,'Y') if 0 else None
I('wfort')   # round and round
p('9,16 15,16 18,22.6 6,22.6','KNne','h')
e(12,11.4,10.2,10.2,'fYya');disc(12,11.4,8.2,'rwbwywgw',22.5)
for k in range(8):
    a=math.radians(45*k+22.5);l([(12,11.4),(12+8.2*math.cos(a),11.4+8.2*math.sin(a))],1,'k',o=0)
e(12,11.4,2.2,2.2,'fYya');p('9.4,.8 14.6,.8 12,5.4','HRr','h')
I('hgard')   # watering it takes all day
for y,x0,w in((4,7,10),(10,4,16),(16,1,22)):
    b(x0,y,w,6 if y<16 else 7,'NneE','h')
b(11,5,2,18,'b','f',0)
for y,x0,w in((4,7,10),(10,4,16),(16,1,22)):
    b(x0,y-1,w,2,'jGgl','h');[s(x,y+1,'g/g/G' if (x//3)%2 else 'G') for x in range(x0,x0+w,3) if x not in(10,11,12,13)]
b(11,3,2,20,'bB','h',0);e(12,2.6,3,1.9,'jGgl')
I('mball')   # nobody will know
l('20.4,12 20.4,22',2,'fYy')
for t,c in(('9,9 4,1.4 2,3.4 5,10','HRrh'),('10,9 10,1 14,1 14,9','WVPv'),('15,9 19.6,1.4 22,4 18.6,10','Ttq')):p(t,c,'h')
p('1,8.4 6,9.4 12,8.4 18,9.4 23,8.4 22,14 18,17 14.4,16 12,13.4 9.6,16 6,17 2,14','fYya','d')
for x in(6.6,17.4):e(x,12.4,2.7,1.7,'0','f')
s(11,9,'rr/rr')
I('sporch')  # ripe, and restless
trunk(12,15,4,22.8,3,'0IDd')
blob('5,10,4.4 19,10,4.4 8,5.4,4.4 16,5.4,4.4 12,12,4.4','WVPv')
for x,y in((6,6),(18,6),(12,11)):
    m={(int(x)+a,y+c) for c,w in((-3,(-1,0,1)),(-2,(-2,-1,0,1,2)),(-1,(-2,-1,0,1,2)),(0,(-2,-1,0,1,2)),(1,(-2,0,2))) for a in w};lay(m,lambda X,Y:'s' if X>x+2 else 'w');s(int(x)-1,y-1,'k.k')
I('sthenge')
grass(20,3);b(2,8,5,13,'IDds','h');b(17,8,5,13,'IDds','h');p('1,3 23,3 22.4,8 1.6,8','IDds','v')
s(4,12,'I/.I');s(18,15,'.I/I');s(9,5,'II');apple(12,16,4,'fYya')
I('pkeg')    # keep away from the oranges
l('12,4 13.4,1.8 17,2.4',1.4,'nE',c=1);star(19,3.4,3.6,1.6,'oya',n=6)
p('5,5 19,5 21.4,9 21.4,18 19,22.4 5,22.4 2.6,18 2.6,9','KNne','h');b(4,8,17,2,'LUuS','h');b(4,18,17,2,'LUuS','h');[b(x,10,1,8,'K','f',0) for x in(6,18)]
e(12,14,3.6,3.6,'oO','d');[l([(12,14),(12+3*math.cos(a),14+3*math.sin(a))],1,'C',o=0) for a in(.5,2.6,4.7)]
I('tmach')   # last week, please
for sx in(-1,1):p([(12+sx*x,y) for x,y in((6,12),(10.8,17),(10.8,21.4),(6,18))],'HRr','h')
flame(9,23.4,4,5) if 0 else p('8,18 16,18 14,22 12,23.4 10,22','MoOa','v')
e(6,4,3.4,3,'HRrh');e(18,4,3.4,3,'HRr');b(11,1,2,3,'LU','h')
e(12,11.6,8.4,8.2,'fYya');e(12,11.6,6.2,6,'usSw','d');l('12,11.6 12,7.4',1.4,'k',o=0);l('12,11.6 8.8,11.6',1.4,'k',o=0);s(7,11,'k');s(9,10,'k');s(9,13,'k') 
I('slotm')   # so close
b(2,4,17,19,'HRrh','h');p('4,4 6,1 15,1 17,4','fYya','h');b(4,7,13,8,'fYy','h');b(5,8,3,6,'sw','v',0);b(9,8,3,6,'sw','v',0);b(13,8,3,6,'sw','v',0)
for x in(5,9):s(x,9,'..G/.G./rr./rrr/.r.' if 0 else '.G./.rr/rrr/rR.')
s(13,9,'.y./yyy/yyY/.Y.');s(8,7,'k/k/k/k/k/k/k/k') ;s(12,7,'k/k/k/k/k/k/k/k')
b(5,18,11,3,'0','f');s(9,19,'yy');l('20,15 21.4,7',1.6,'uS');e(21,5.4,2,2,'HRrh')
I('picnic')  # bread, fruit, sun
l('4.4,11 6,3.4 12,1.6 18,3.4 19.6,11',2,'Nne',c=1);l('13.4,12 18.6,5',3.6,'NneE');apple(8.4,10,3.6)
b(2,11,20,3,'NneE','h');p('3,14 21,14 19.6,22.6 4.4,22.6','KNneE','h')
for y in(16,18,20):
    for x in range(5+(y%4==0),20,3):s(x,y,'N')
p('10,11 22,11 21,19 17.6,16.4 15,19 12,15','w','f')
for y in range(11,19):
    for x in range(10,22):
        if G[y][x]=='w' and (x//2+y//2)%2:G[y][x]='r'
I('orchs')
p('8.6,9 12,8.4 15.4,12 15,15 14.4,19 10,22.6 4.6,22.4 1.4,19 1.6,14 5,10','fMoO','o')
l('9,15 20,3.4',2.2,'0I');l('6.4,18.4 9,15.6',1.6,'K',o=0);p('18,3 20.4,.8 23,3.4 20.6,5.8','KNn','d')
s(5,14,'K/K');s(11,18,'KK');l('13.4,22.6 22.4,12.4',2,'nE')
save('x3.json')
