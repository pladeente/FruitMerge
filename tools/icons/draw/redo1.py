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
I('mintc')   # a peppermint in its twist of wrapper
q_=math.radians(-38);R_=lambda x,y:(12+x*math.cos(q_)-y*math.sin(q_),12+x*math.sin(q_)+y*math.cos(q_))
for sx in(-1,1):
    p([R_(sx*5,-1.8),R_(sx*13,-6),R_(sx*11.8,-2.6),R_(sx*13.4,0),R_(sx*11.8,2.6),R_(sx*13,6),R_(sx*5,1.8)],'Bbxw' if sx<0 else 'XBbx','d')
    for v in(-3,0,3):l([R_(sx*8.4,v*.4),R_(sx*11.4,v)],1,'X' if sx>0 else 'B',o=0)
e(12,12,7.2,7.2,'usSw')
m=_in(lambda X,Y:1.6<math.hypot(X-12,Y-12)<=7.2 and int(((math.atan2(Y-12,X-12)+math.hypot(X-12,Y-12)*.13)%(2*math.pi))/(math.pi/4))%2==0);lay(m,lambda x,y:'gGj'[0 if x+y<19 else 1 if x+y<28 else 2],0)
s(8,7,'ww/w')
save('redo1.json')
