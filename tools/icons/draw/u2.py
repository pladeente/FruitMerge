from kit import *
from kit import _in,_sh
# Upgrades again, batch 2
def yy(A,B,f):
    m=_in(lambda x,y:math.hypot(x-12,y-12)<=10.7);T={}
    def side(x,y):
        if math.hypot(x-12,y-6.7)<=5.35:return 0
        if math.hypot(x-12,y-17.3)<=5.35:return 1
        return 0 if x<12 else 1
    a={q for q in m if side(q[0]+.5,q[1]+.5)==0};d=m-a;lay(d,_sh('d',B,d));lay(a,_sh('d',A,a))
I('yin')     # half a plum, half its pip
yy('dsSw','0IDd',0);e(12,6.7,1.9,1.9,'0','f',0);e(12,17.3,1.9,1.9,'w','f',0)
I('tang')    # one half still has its peel on
yy('fMoO','oOaC',0);e(12,6.7,1.9,1.9,'a','f',0);e(12,17.3,1.9,1.9,'M','f',0)
for t in('13.6,17 9,21','14,18.4 13,22.4','15,18 18.6,20','15.4,16.6 21,14','14.6,15 19.4,8.4'):l(t,1,'o',o=0)
for x,y in((4,9),(7,13),(5,14),(9,3),(7,17),(6,6)):s(x,y,'M')
leaf(13,2.6,20.6,1.6,4)
I('taste')   # and what does chef recommend
l('12,3 12,5',2,'fY');e(12,2.8,2,1.9,'fYya')
p('2.4,16 3.6,11 7,7 12,5.4 17,7 20.4,11 21.6,16','LUuSw','o');b(1,16,22,3,'fYya','h');b(3,19,18,3,'LUuS','h')
s(6,9,'.ww/ww./w..')
I('haggle')  # that is my final offer
l('7,8 3,5 3.4,1.6 8,1.4 9.4,6',1.2,'nE',c=1)
p('5,10.6 10,5 22,5 22,22 10,22 5,16.4','fYya','d');e(8.4,13.4,1.7,1.7,'k','f',0)
s(12,7,'...K.../.KKKKK./KK.K.KK/KK.K.../.KKKKK./...K.KK/KK.K.KK/KK.K.KK/.KKKKK./...K...' if 0 else '...K.../..KKKKK/.KK.K../.KK.K../..KKKK./...K.KK/...K.KK/.KKKKK./...K...')
s(12,17,'rrrrrrrr/.rrrrrr.')
I('vault')
b(1,1,22,20,'LUuS','d');b(3,21,4,2,'IDd','h');b(17,21,4,2,'IDd','h')
e(12.4,11,8.4,8.4,'LUu');e(12.4,11,6.6,6.6,'usSw')
for a in(0,60,120):
    c,q=math.cos(math.radians(a+90)),math.sin(math.radians(a+90));l([(12.4-6*c,11-6*q),(12.4+6*c,11+6*q)],1.4,'Y')
e(12.4,11,2.6,2.6,'fYya');b(1,6,3,3,'IDd','h');b(1,14,3,3,'IDd','h')
I('lunch')   # the lid never quite shuts
l('8,5.6 8,2.4 16,2.4 16,5.6',1.8,'LUuS')
b(2,6,20,5,'HRrh','h');b(3,11,18,3,'Cc','h');s(3,12,'gllggllgggllggllgg');b(2,14,20,8,'HRrh','h')
b(10,9,4,4,'fYy','h');b(10,14,4,3,'fYy','h')
for x in(4,17):b(x,18,3,2,'LU','f',0) if 0 else None
I('whet')    # one more pass
b(1,19,22,3,'KNne','v');p('3,14 21,14 22,19 2,19','LUuS','v')
p('3.4,14.4 3.6,10.6 14.6,2 18,6.4 7,14.4','LuSw','d');s(4,13,'k') if 0 else None
l('17,4.6 22,1.4',3.6,'KNne') if 0 else l('16.6,4 21.6,8.6',3.8,'KNne')
star(5,5,4,1.3,'Yya',n=4)
I('fuse')    # it goes round a few times first
for R in(9.6,6.2,2.8):ring(11,13.4,R,max(R-2.3,0),'KNne',.93)
l('19.8,12 20.4,7.4',2.4,'Nne') if 0 else None
star(19,5.6,5,2.3,'MoOa',n=8);e(19,5.6,1.7,1.7,'aw','f',0)
for t in('4,9 5,10','3,14 4.6,14','6,20 7,18.6','12,22 12,20.6','18,18 16.8,17','8,12 9,12.4','11,19 11,18','15,14 14,13.6'):l(t,1,'K',o=0)
I('drum')
e(12,12,10.8,10.8,'KNne');e(12,12,7.4,7.4,'nCcw')
for k in range(6):
    a=math.radians(60*k+30);e(12+9.1*math.cos(a),12+9.1*math.sin(a),2.2,2.2,'fYya')
I('crowbar') # and the nail it pulled
l('4.4,20 17,5.6',3.8,'HRrh');l('16.4,6 18.6,2.8 21.6,5 21,8.4',3.4,'HRrh',c=1);p('1.4,18.6 5.4,15.6 9,19 6,22.6 5,20.4 3.4,21.6','HRrh','d')
l('14,20.6 20.4,15.4',1.8,'LuS');l('19,12.8 22,17',2.2,'LUuS')
I('trellis') # grapes, right on time
for x in(4,12,20):b(x-1,1,2,22,'Nne','h')
for y in(4,18):b(1,y,22,2,'Nne','v')
for x,y in((8.6,9.4),(15,9.4),(11.8,9.6),(10,13),(13.6,13),(11.8,16.6)):e(x,y,2.4,2.4,'WVPv')
leaf(12,6,3,8.6,6);leaf(12,6,21,8.6,6);leaf(12,5.6,15,.8,4);l('18,8 20.4,11 19,13',1,'G')
save('u2.json')
