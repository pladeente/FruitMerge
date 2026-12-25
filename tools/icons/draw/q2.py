from kit import *
from hand import half
# Puns, batch 2, 2 of 4
I('scales') # a fish with gold scales, on scales
p('5,15 19,15 21,22.8 3,22.8','HRrh','h');e(12,19,3.4,3.2,'w','f');s(12,17,'r/r');s(12,19,'k')
b(2,13,20,2,'LUuS','h')
p('16,6 21.4,1.6 22.4,5 21,8 22.4,11.6 17,10','fYy','d');p('8,4 11,1 15,2 15,5','fYy','d')
e(9.6,7.6,8,5,'fYya','o');s(4,6,'wk/kk');l('8.4,4.4 9.4,7.4 8.4,10.8',1,'f',o=0,c=1)
s(11,5,'Y.Y/.Y.Y/Y.Y.Y/.Y.Y') if 0 else s(10,5,'.f..f./f..f..f/.f..f../f..f..f') 
I('lay') # she is laying it away
b(3,15,18,7,'WVP','h');b(11,15,3,7,'Yya','h',0);b(2,13,20,3,'WVP','h');b(11,13,3,3,'Yya','h',0)
half('''......kk..kk .....krrkkrr .....krrrrrr ......kkrrrr ......kwwwww ......kwkwww ......kwwwwy ......kwwwyY ...kkkwwwwwr ..kwwkwwwwwr .kwwwkwwwwww .kswwwkwwwww .kkswwwwwwww ..kkkkkkkkkk'''+' ............'*0,{'w':'s','s':'d','y':'Y','r':'R'},16)
I('headline') # head line news
b(2,1,20,21,'Ccw','h');s(3,3,'k..k.kkk.k.k.k.kkk/kk.k.k...k.k.k.k../k.kk.kk..k.k.k.kkk/k..k.k...k.k.k...k/k..k.kkk.kkkkk.kkk');b(4,9,17,1,'r','f',0)
b(4,11,9,10,'XBbx','d') if 0 else b(5,12,8,8,'B','f');star(9,16.2,4,1.8,'Yya','d',o=0)
for i,w in enumerate((6,6,5,6,4)):s(15,11+i*2,'d'*w)
I('smoothie') # smooth
l('14,7 16,1.6 20,1.6',1.8,'HRr',c=0)
p('5,7 19,7 17.4,22.8 6.6,22.8','MoOa','h');b(4,5,16,3,'usSw','h')
p('6.4,17 17.8,17 17.4,22 6.8,22','Zmp','h',0)
b(5,11,6,4,'0','f',0);b(13,11,6,4,'0','f',0);s(4,10,'k'*16);s(11,11,'kk');s(6,11,'bb/b');s(14,11,'bb/b')
cherry(6,4,3) if 0 else e(6,4.6,3,3,'HRrh')
I('keep') # keep the sake
p('5.6,1 10.4,1 11,3 10,6 13.6,10.4 14,17 12,22.8 4,22.8 2,17 2.4,10.4 6,6 5,3','usSw','o')
b(5,1,6,2,'XBb','h') if 0 else None
s(4,12,'.rr.rr./rrrrrrR/rrrrrRR/.rrrRR./..rRR../...R...');s(6,6,'bbbB');s(5,7,'bbbbBB') if 0 else None
p('15.6,15.6 22.8,15.6 22,22.8 16.4,22.8','usSw','h');b(16,15,6,1,'x','f',0);s(17,19,'bbbBB')
save('q2.json')
