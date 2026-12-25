from kit import *
from kit import _in,_sh,seal
# Orchard again, batch 1 (25 Dec): the first 232 are the standard, clarity first, a little wit
I('prosp')   # the pick has struck a golden apple
l('4,21 15,9',2.6,'KNneE');p('5,4 10,1.6 16,3 21,8 22.6,14 20,18 19,12 15.6,8 11,5.4','LUuSw','d')
l('16.4,14 15.4,11',1.6,'Nn');e(17,17.8,5.6,4.9,'fYya');s(16,13,'kkk/.k');s(13,16,'w/w')
I('vine')    # half apple, half lemon, held together with a plaster
l('12,6 12.6,2',2,'jGg');leaf(12.8,4,20,1.6,4.6);e(12,14,10,8.8,'HRrhi');m=_in(lambda X,Y:math.hypot((X-12)/10,(Y-14)/8.8)<=1 and X>12);lay(m,_sh('d','fYya',m),0);l('12.5,5.6 12.5,23',1,'k',o=0)
b(5,12,14,5,'Ec','v');b(10,12,4,5,'c','f',0);s(6,13,'n.n/.../n.n'.replace('...','.'));s(15,13,'n.n/./n.n');s(11,13,'n/./n');s(12,13,'n/./n')
I('srain')   # a cloud raining cherries and strawberries
blob('6,8,4.8 12,5.8,5.2 18,8.4,4.6 12,9.4,4','LUuSw')
for x,y in((4.6,18),(19.4,18)):e(x,y,2.9,2.8,'HRrh');s(int(x)-1,int(y)-2,'i');l([(x,y-3),(x+1,y-4.4)],1,'G',o=0)
straw(12,19.4,3.4)
I('lateh')   # a banana gone spotty, already half peeled
p('9,13 8.6,6 10.4,1.6 13,1 15.4,3 16,8 15.6,13','Ecw','h');s(12,1,'N')
p('8,12 16.4,12 16,20 13.6,23 10.6,23 8.4,20','fYya','h')
p('9.6,11.4 5,10 1.4,13 1,19 3.4,17.6 5,14.6 9.6,16.4','fYya','d');p('14.6,11.4 19,10 22.6,13 23,19 20.6,17.6 19,14.6 14.6,16.4','Yy','d')
p('9.4,10.6 14.8,10.6 14.4,17.6 12,20 9.8,17.6','fYya','h')
s(10,13,'NN/N');s(12,16,'N/NN');s(3,13,'NN');s(20,13,'N/NN');s(11,20,'NN')
I('bhedge')  # a bramble stem, all thorns, and the one berry worth it
for x,y,u,v in((5.4,18,1,14.4),(8,14,12.4,17.6),(9,10,4.4,7),(12.4,7.4,15,12),(14.4,5.4,11.6,1)):
    dx,dy=u-x,v-y;n=math.hypot(dx,dy);p([(x-dy/n*1.9,y+dx/n*1.9),(x+dy/n*1.9,y-dx/n*1.9),(u,v)],'HRr','d')
l('3.4,23 5.4,17.6 9.6,10.4 14.4,5.4 19.6,5 20,9',2.8,'JjGgl',c=1);leaf(18,5,23,.8,4)
e(18.6,16.2,5,6.4,'WVP')
for x,y in((15,12),(19,11),(17,15),(21,15),(15,18),(19,19)):s(x,y,'vP/P.')
p('15,9.6 18.4,8 22.4,9.6 18.6,12','jGg','d')
I('podt')    # a pea pod, but the peas are cherries
l('2.4,5 5,7.4',2,'jG');p('3,7 8,5 15,8 20.4,14 22.6,21 16,20.6 9,17.4 4.4,13','jGgl','d');p('5.4,8.6 10,8.4 15.6,12 20,18.6 15,17.4 9.6,14','jJ','f')
for x,y in((8.2,10.4),(12.8,13.2),(17.2,16.8)):e(x,y,2.7,2.7,'HRrh');s(int(x)-1,int(y)-1,'w')
I('mutag')   # a drum of something green that is getting out
b(4,5,16,18,'fYya','h');l('4,20.5 20,20.5',1,'f',o=0)
b(3,2,18,4,'Ggl','h');p('4,5 20,5 20,8 18.4,12 16.6,8.6 14,7.6 8.4,7.6 7.2,12.6 5,12.6 4,8','Ggl','h')
p('12.6,9.4 17.6,18.4 7.6,18.4','0','f');p('12.6,11.6 15.8,17.4 9.4,17.4','a','f',0);apple(12.7,15.6,1.9,'j',0)if 0 else s(12,13,'j/jjj/.j'[:1]);s(11,14,'jjjj/jjjj/.jj.')
I('bbrush')  # the flower really is a brush
l('2.4,21.6 9,15',2.2,'NnE')
q=math.radians(-45);R_=lambda u,v:(13.6+u*math.cos(q)-v*math.sin(q),10.4+u*math.sin(q)+v*math.cos(q))
P=[R_(-7+i*1.75,5.6 if i%2 else 3.8) for i in range(9)]+[R_(9.4,2.4),R_(8,0),R_(9.4,-2.4)]+[R_(7-i*1.75,-(5.6 if i%2 else 3.8)) for i in range(9)]
p(P,'HRrh','d');l([R_(-7,0),R_(6,0)],1.6,'G',on=1)
leaf(8,16,7.4,8.6,3.8);leaf(8,16,15.4,17.4,3.8)

I('tstem')   # one stem, two apricots pressed together
l('12,6 12,1.6',2.2,'NnE');leaf(12.6,4,21,2.6,5);leaf(11.4,4,3,2.6,5)
e(17,14.6,6.2,7.4,'MoOa');e(7.4,14.6,6.6,7.6,'MoOac'[:4]);l('8.4,8 6.6,14 8,21',1.2,'o',on=1,c=1);s(4,11,'c/cc/c')
I('dfield')  # a dandelion clock that took off with a cherry in the basket
star(12,8.4,8.6,7.2,'dsSw',n=13)
for a in range(0,360,40):
    q=math.radians(a+8);l([(12+2.6*math.cos(q),8.4+2.6*math.sin(q)),(12+5.4*math.cos(q),8.4+5.4*math.sin(q))],.8,'d',o=0)
e(12,8.4,2,1.9,'KNn','o',0)
l('7.4,14.6 9.4,19',1,'n');l('16.6,14.6 14.6,19',1,'n');cherry(12,18.4,2.2);b(8,19,8,4,'NneE','h');b(8,19,8,1,'E','f',0)
save('o1.json')
