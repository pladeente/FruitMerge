from kit import *
from kit import _in,_sh
from hand import half
# The last round (the user, 25 Dec: "just make sure the pun isn't a stretch"): the named object always stays in the picture
I('pouch') # "make it look like a regular pouch again": the velvet one
p('6,1.6 9,3.4 12,1.6 15,3.4 18,1.6 16,8 8,8','WVPv','h')
p('8.4,8.6 15.6,8.6 20.6,12.6 22,18 19,22 5,22 2,18 3.4,12.6','WVPv','o')
b(7,7,10,3,'fYya','h');star(12,16.4,5,2.4,'fYya')
I('cata') # open at the good bits
b(1,5,22,17,'HRrh','h');p('2,4 5,3 11.6,5 11.6,20.6 5,19 2,20','Ccw','h');p('22,4 19,3 12.4,5 12.4,20.6 19,19 22,20','cCn' if 0 else 'Ccw','h')
s(4,6,'.g../rrr./rwr./rrR.');s(4,12,'.gg./ooo./ooM./.M..');s(14,7,'.pp./pyyp/.pp./.g..');s(14,13,'bbb/xbB/xbB/bBB')
for x,y in((8,8),(8,14),(18,8),(18,14)):s(x,y,'dd/.')
s(8,9,'rr');s(18,9,'rr');s(8,15,'rr');s(18,15,'rr')
I('clean') # a regular broom
l('14,9 21.4,1.8',2.6,'KNne')
p('7.6,7.6 15.4,15.8 14.6,19 11,22.8 1.2,12.6 4.6,9','fYya','d')
for t in('3.6,12.6 7.4,9.6','5.8,15.4 10,11.6','8,18 12.2,14','10.4,20.6 13.8,16.6'):l(t,1,'f',o=0)
p('8.4,7 11,5 18,12 16,15.2','HRrh','d')
I('key') # a regular key, every cell by hand
s(4,0,'/'.join(['....kkkkkkk....','..kkaaayyyykk..','.kaaayyyyyyYYk.','kaaayyyyyyyyYYk','kaayyykkkyyYYYk','kaayyk...kyYYYk','kayyyk...kyYYYk','kyyyyk...kYYYfk','kyyyyykkkYYYYfk','.kyyyyyyYYYYfk.','..kkyyyYYYfkk..','...kkkkkkkkk...','...kayyyYYfk...','....kkkkkkk....','.....kayYkkkk..','.....kayyYYYfk.','.....kayyYYYfk.','.....kayYkkkk..','.....kayYkkkkk.','.....kayyYYYYfk','.....kayyYYYYfk','.....kayYkkkkk.','.....kayYk.....','......kkk......']))
I('haggle') # full price
l('5.4,11 2.4,8 2.6,3.6 6,2.4 8.6,5',1.3,'ne',c=1)
p('8.4,5 22.6,5 22.6,20.6 8.4,20.6 2.6,14.4 2.6,11','fYya','d');s(5,12,'kk/kk')
s(12,7,'...G.../..GGGG./.GGgGGG/.GG.G../.GGGGG./...GgGG/.GG.GGG/..GGGG./...G...'.replace('g','G'))
I('whet') # sparks
b(2,17,20,5,'KNne','v');b(4,13,16,4,'LUuS','v');s(5,14,'SSSSSS')
l('16,7 21.6,3.6',3.2,'KNn');p('1.6,12.4 3,9.6 15,4.6 17,8.6 8,12.6','UuSw','v')
for x,y,r in((4.4,4.4,2.6),(9,2.8,1.8)):star(x,y,r+.6,1.1,'oya','d',n=4)
I('pufv') # puffballs on a vine
l('12,22.8 10.6,18 13.4,14 12,9',1.9,'jGg',c=1);l('11,18.6 6,17.4 5,14',1.5,'jG',c=1);l('13,15 18,15.4 19,12',1.5,'jG',c=1)
leaf(11.4,20,5,22.4,3);leaf(12,19.4,19,20.6,3.4)
for x,y,r in((5.2,11,3.9),(18.6,9.4,3.9),(12,6.4,4.4)):e(x,y,r,r,'nCcw','o');s(int(x)+1,int(y)+1,'n./.n')
s(11,3,'KK')
for x,y in((9,0),(13,0),(15,1)):pass
I('eden') # the apple, and whose idea it was
apple(11.4,13.6,8.4);leaf(11.8,4.6,5.6,2.4,3.6)
l('3,19.4 8,20.4 15,19.4 20.4,15.6',3,'jGgl',c=1);l('2.6,11.6 8,14.6 14,14 19,10.6 19.4,6.4',3,'jGgl',c=1)
e(19,4.6,3.6,2.9,'jGgl');s(20,4,'yk');s(17,4,'yk');s(18,8,'r/rr') if 0 else None
for x,y in((6,13),(11,14),(16,12),(8,20),(13,19),(18,17)):s(x,y,'j')
s(22,6,'r') if 0 else None
I('fdeck') # the box is full: three cards on their way out
p('1,5 7.6,3 10,12 4,12','sw','d');p('23,5 16.4,3 14,12 20,12','usw','d')
s(4,6,'rr/rR');s(18,6,'bb/bB')
b(8,1,8,11,'sw','h');e(12,5.6,2.2,2.4,'Gg','d',0)
b(3,11,18,12,'WVP','h');b(4,11,16,1,'v','f',0)
s(7,12,'....kk/...kryk/..krryyk/.krrryyYk/krrrryyyYk/kbbbbgggGk/.kbbbggGk/..kbbggk/...kbgk/....kk')
I('skyscr') # it does
blob('16,12,2.4 19.6,11,2.8 21.6,12.4,1.8','usSw')
b(5,14,14,9,'zXBb','h');b(8,5,8,18,'zXBb','h');b(10,3,4,2,'zXB','h');l('12,3 12,1',1,'I');s(11,1,'rr')
for y in(7,10,13,16,19):s(9,y,'yy.yy' if y not in(10,19) else 'yy.zz')
for y in(16,19):s(6,y,'y');s(17,y,'y')
blob('3,10.4,2.2 6.6,9.2,2.8 10,10.6,2','usSw')
I('bigbang')
star(12,12,11.9,8.6,'HRrh','d',n=12);e(12,12,9.6,7,'Yya','d',0)
s(4,9,'kkk.kkk.k..k.kkk/k.k.k.k.kk.k.k../kk..kkk.k.kk.k.k/k.k.k.k.k..k.k.k/kkk.k.k.k..k.kkk')
I('carnival')
p('10.6,12 13.4,12 18.6,22.8 5.4,22.8','LUu','h') if 0 else None
l('12,12 7,22',1.8,'KNn');l('12,12 17,22',1.8,'KNn');b(3,21,18,2,'KNne','h')
ring(12,10.6,8.4,7.2,'uS',1,'d',0)
for k in range(6):
    a=math.radians(60*k);l([(12,10.6),(12+7.6*math.cos(a),10.6+7.6*math.sin(a))],1,'U',o=0)
for k,c in enumerate(('HRrh','XBbx','jGgl','WVPv','fMoO','fYya')):
    a=math.radians(60*k);e(12+8.4*math.cos(a),10.6+8.4*math.sin(a),2.6,2.4,c,'d')
e(12,10.6,2,2,'Yya','d')
I('bag0') # nothing in it but a moth
p('7,7 9,8.6 15,8.6 17,7 16,12 8,12','KNneE','h');p('8,7 16,7 15,9 9,9','K','f',0) if 0 else None
p('7,12 17,12 21.4,17 20.6,21 18,22.8 6,22.8 3.4,21 2.6,17','KNneE','o');b(7,11,10,1,'Y','f',0);s(7,10,'kkkkkkkkkk')
s(9,8,'KKKKKK');l('15,12.6 16.4,16',1.2,'Y',o=0)
s(11,0,'.kk.k.kk./kSwkkwSk./kswknswdk/.kskksdk./..k.k.k..'[:200])
I('glut') # the great grub, reared up
for x,y in((3.4,21),(3,16.6),(4,12),(7,8)):
    l([(x,y),(x-3 if x<6 else x-2,y-2.4)],1,'y',o=0);e(x,y,3,2.9,'HRrh');s(int(x),int(y),'yy')
l('9.6,6.6 7.6,2.4 9.6,1.4',1.8,'KN',c=1);l('19.4,6.6 21.4,2.4 19.4,1.4',1.8,'KN',c=1)
e(14.6,12,8,8,'HRrh')
p('10,5.4 14.6,10 19.2,5.4 19.4,8 14.6,13 9.8,8','fMoO','d',0)
s(8,10,'kkk..../kyyk.../.kyyk../..kkk..');s(15,10,'....kkk/...kyyk/..kyyk./..kkk..')
s(10,12,'r') if 0 else None
p('10,16 13.6,16.6 13,19.6 14,22.8 9.4,20.6 8.6,18','fYyc'[:0]+'nEc','d');p('19.2,16 15.6,16.6 16.2,19.6 15.2,22.8 19.8,20.6 20.6,18','nnE','d')
I('spawn') # Famine
half('''............ ....kkkkk... ...kEeeeek.. ..kEkkkkeekk ..keyyykkeee ..knykyyknee ..kNkkkkknee .kEeeennnnnn kEeennnnnnnn kccccccccccc kkccccccckkk .kkkkkkkkEEE .knkcccccccc kennkccccccc kennkccccccc kennnkcccccc kennnkkccccc kknnnnkccccc .knkknnkkccc kEekkneknkcc kekekekekkkk kkkkkkkkkkkk ............ ............''',{'E':'n','e':'n','n':'N','c':'E'},16)
for x,y,h in((15,11,8),(17,12,6),(19,10,9),(21,13,5)):s(x,y,'/'.join('l'+'g'*0 for _ in range(h)));s(x+1,y,'/'.join('g' for _ in range(h-1)))
s(14,10,'llllllll')
save('s1.json')
