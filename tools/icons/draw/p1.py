from kit import *
from kit import _in,_sh
from hand import half
# The pun list, 1 of 3 (the user, 25 Dec)
I('cpult') # a cat in the cat-apult
b(17,8,4,11,'KNne','h');b(15,6,8,2,'HRrh','h')
b(2,18,20,2,'KNne','h')
l('7.6,11 17.4,18.6',2.4,'nEc' if 0 else 'fYya')
for x in(5.5,18.5):e(x,20.8,2.6,2.6,'KNne','o');s(int(x),20,'E')
p('1,9 13,9 11,12.6 3,12.6','LUuS','h')
s(1,0,'''.kk.....kk./kOok...koMk/kOpokkkopMk/kOooMoMooMk/kOwkooowkMk/kOkkomokkMk/kOockckcoMk/kOooccccoMk/kOooooooMMk/kkaakkkaakk'''.replace('ccccoMk','cccooMk'))
s(3,10,'oo...oo')
I('bfly') # butter, fly
from hand import half as _h
_h('''....kkkk.... .kkkZZZZkk.. kZZZppppZZk. kZwZpppppmZk kZZppppppmmZ kZwZpppppmmZ kZZZpppmmmmZ .kZwZppmmmmm .kZZZZmmmmmm ..kkZZZZmmmm ....kkkZZZZm .....kppkkZZ ....kppppmkk ....kZpmmmZk ....kkkkkkkk '''+' '.join(['............']*9),{})
for y,x in((3,11),(4,11),(5,11),(6,11),(7,11),(8,11),(9,11),(10,11),(11,11),(12,11),(13,11)):s(x,y,'kk')
s(8,0,'k');s(9,1,'k');s(10,2,'k');s(15,0,'k');s(14,1,'k');s(13,2,'k');s(8,0,'k')
p('5,14 22.8,14 19,17 1.4,17','ya','f');b(2,17,17,5,'Yy','v',2)
p('12.6,14 22.8,14 19,17 9,17','w','f',0);p('19,17 22.8,14 22.8,19 19,22.6','u','f',0);b(9,17,10,5,'S','f',0)
b(9,18,10,3,'b','f',0);s(19,16,'..B/.BB/BBB/BB./B..');s(9,16,'k/.k/k/.k/k/.k')
s(5,17,'f/f/f/f/f')
I('bprey') # bird of pray
half('''.......kkkkk .....kkyaaaa ....kyykkkkk .....kkYyyyy ......kkkkkk .....kSuuuuu ....kSuuUUUU ....kuuUUUUU ....kuUUUUUU ....kUkwwkwy ....kUwkkwyy ....kkUwwwyY .....kkUwwwY ...kkuukwwkS ..kuuUUkwkSu ..kuUUkwwkSu ..kuUUkwkSuu ..kuUUkkkSuU ..kuUUUkSuuU ..kuUUUkSuUU ..kUUUUUkuUU ...kUUUUUkUU ....kkkkkkkk ............''',{'S':'u','u':'U','U':'L','y':'Y'})
for y in range(13,22):G[y][12]='k'
I('crowbar') # a crow, on a bar
l('2,20.4 18,20.4 21,18 21,8.6 18.4,6.4',2.9,'HRrh',c=0);s(17,6,'k/k')
p('8,6 13,6 15,10 18,15 17.4,17.4 12,18.4 8.4,16.4 6.8,11','0zLU','o');p('10.4,10 14,11 17.6,16.6 12.4,15.8 10.4,13','0zL','d')
e(9.4,5.4,4.4,4,'0zLU','o');p('6,3.6 6,7.8 1.2,7 1.2,5.4','IDd','v');s(8,4,'yy/yk')
s(9,18,'Y..Y');s(9,19,'YYk.YY'.replace('k','.'))
I('fknox') # Fort Knocks
p('1,22.8 1,1 6,1 6,4 9,4 9,1 15,1 15,4 18,4 18,1 23,1 23,22.8','IDds','h')
s(2,8,'DDD/..k/DDDD'[:0] if 0 else 'D');s(1,8,'DDD');s(20,8,'III');s(1,16,'DDD');s(20,16,'III');s(3,12,'D');s(20,12,'I')
p('5,22.8 5,10 8,6.4 16,6.4 19,10 19,22.8','KNne','h')
for x in(8,15):s(x,7,'/'.join('K'*15))
e(12,16,5.4,5.6,'fYya');e(12,16.4,3,3.2,'n','f');e(12,10.4,2.8,2.6,'fYya')
for y in range(14,20):s(12,y,'n')
I('hfund') # a hedge, for funds
T=[(10,1,4,2)];m=set()
def box(x,y,w,h):m.update((i,j) for i in range(x,x+w) for j in range(y,y+h))
box(11,1,2,18);box(5,3,14,3);box(4,4,4,5);box(17,4,3,3);box(5,8,14,3);box(16,9,4,5);box(4,12,3,3);box(5,13,14,3)
import random;R=random.Random(4)
def f(x,y):
    x,y=int(x),int(y);u=(x,y-1) in m;d=(x,y+1) in m;r=(x+1,y) in m
    if not u:return 'l'
    if not d or not r:return 'j' if R.random()<.5 else 'G'
    return 'G' if R.random()<.1 else 'g'
lay(m,f);pot(12,18,12,5)
save('p1.json')
