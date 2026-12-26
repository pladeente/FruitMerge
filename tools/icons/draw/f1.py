from kit import *
from kit import _in,_sh
import json
# Batch 12 (26 Dec 2026): the user's last 11 faults. Coin, The Syrup and The Tide are the version before, as asked
P={r['id']:r for r in json.load(open(HERE+'/../page/icons.json'))}
def load(k,f):
    I(k);g=P[k]['b'] if P[k].get('w')==12 and f=='g' else P[k][f]
    for y in range(24):
        for x in range(24):G[y][x]=g[y*24+x]
for k in('coin','sticky','tide'):load(k,'g' if P[k].get('w')==12 else 'b')
load('b_negative','g');s(0,2,'k');s(23,2,'k')
load('masks','g')
for y in(7,8,9):s(0,y,'k')
load('mirror','g');s(9,0,'.kkkk./kpmmmk/kmmmZk');s(9,3,'.kkkk.')
for y in(9,10,11):s(0,y,'k');s(23,y,'k')
def fx(t):return [(24-a,b_) for a,b_ in pts(t)]
I('wilt') # the drought sun, half up over the horizon: no mouth, two slanted burning eyes well apart
for a0,R,w in((-62,16.4,3),(62,16.4,3),(-31,18,3.1),(31,18,3.1),(0,19.4,3.3)):
    a=math.radians(a0-90);c,n=math.cos(a),math.sin(a);f=lambda u,v:(12+u*c-v*n,20.4+u*n+v*c)
    p([f(9,-w),f(12.6,-w*.8),f(R,w*.35),f(13.4,w*.45),f(12.4,w),f(9,w)],'RMoO','d')
e(12,20.4,10,12,'oYya')
for y in range(20,24):
    for x in range(24):G[y][x]='.'
s(4,12,'kk...../kwkk.../kwwwkk./.kwwwwk/..kkkkk');s(13,12,'.....kk/...kkwk/.kkwwwk/kwwwwk./kkkkk..')
b(1,20,22,3,'FfeE','v')
I('mould') # three worms standing up out of the top of an apple
def worm(x,y,top,d): # body 3 wide, a ring now and then, the head turned to d
    b(x-1,top+3,3,y-top-3,'ZmpA','h')
    for q in range(top+7,y,3):s(x-1,q,'mmZ')
    e(x+.5+d*.5,top+2.4,2.6,2.5,'ZmpA');s(x+(1 if d>0 else -2),top+1,'w0/w0' if d>0 else '0w/0w')
worm(12,13,1,1);worm(5,14,5,-1);worm(19,14,4,1)
p('7.4,11.4 10,10.6 12,12 14,10.6 16.6,11.4 20.6,12.8 21.6,16 19.8,20.2 16,23 12,22.2 8,23 4.2,20.2 2.4,16 3.4,12.8','jGgl','o')
for x in(5,12,19):s(x-2,12 if x!=12 else 12,'.000.')
I('drop') # a fat drop of water, lit from inside at the lower right
p('12,.8 13.2,4 16.2,8.4 19,12.6 19.8,16 18.4,19.8 15.4,22.2 12,23 8.6,22.2 5.6,19.8 4.2,16 5,12.6 7.8,8.4 10.8,4','XBbbx','o')
for y in range(24):
    for x in range(24):
        if G[y][x]=='w':G[y][x]='b'
s(7,12,'.ww/ww./ww./ww./.w.');s(8,18,'w');s(13,19,'...x/.xx./xx..')
I('tb_gm') # a game pad from the front
p('5.4,5.6 9,5 15,5 18.6,5.6 21,8.4 22.8,15 22.4,19 20,20 17.6,18 15.6,15.4 8.4,15.4 6.4,18 4,20 1.6,19 1.2,15 3,8.4','WVPv','d')
s(5,7,'.kkk./.kIk./kkIkk/kIIIk/kkIkk/.kIk./.kkk.') if 0 else s(4,8,'..kk../..II../kIIIIk/kIIIIk/..II../..kk..'.replace('k','0'))
s(17,7,'yy/yy');s(15,9,'bb/bb');s(19,9,'rr/rr');s(17,11,'gg/gg')
b(10,7,4,2,'k','f',0);s(11,7,'xx')
I('tb_ss') # headphones with a note between them
ring(12,12.4,10.8,8.2,'WVPv',1.02)
for y in range(13,24):
    for x in range(24):G[y][x]='.'
for t in(0,1):
    b(2 if t==0 else 17,12,5,9,'WVPv','h');b(7 if t==0 else 15,13,2,7,'I','f') if 0 else None
s(1,12,'k/k/k/k/k/k/k/k');s(22,12,'k/k/k/k/k/k/k/k')
s(9,8,'..kkkk../..kaykk./..kykyyk/..kykkyk/..kyk.k./.kkyk.../kayyk.../kyyYk.../kyYYk.../.kkk....')
save('f1.json')
